"""D24 safeguards: a drive that is not proven to be the registered one never
loses the folder's index rows, ratings or tags to a scan prune."""

from __future__ import annotations

import asyncio
import json
from pathlib import Path

import pytest
from mjr_am_backend import custom_roots as cr
from mjr_am_backend import deps
from mjr_am_backend.features.index import scan_prune


@pytest.fixture
def store(monkeypatch, tmp_path: Path) -> Path:
    path = tmp_path / "index" / "custom_roots.json"
    monkeypatch.setattr(cr, "_STORE_PATH", path)
    monkeypatch.setattr(cr, "_USER_STORES_DIR", tmp_path / "index" / "users")
    monkeypatch.setattr(cr, "_effective_user_id", lambda _uid=None: "")
    monkeypatch.setattr(cr, "_resolve_builtin_roots", lambda: (None, None))
    cr.invalidate_offline_cache()
    cr.invalidate_identity_cache()
    return path


async def _services(tmp_path: Path, monkeypatch):
    monkeypatch.setattr(deps, "WATCHER_ENABLED", False)
    res = await deps.build_services(str(tmp_path / "safeguards.sqlite"))
    assert res.ok, res.error
    return res.data


async def _close(services):
    worker = services.get("rating_tags_sync")
    if worker is not None:
        try:
            worker.stop()
        except Exception:
            pass
    await services["db"].aclose()


async def _scan(index, root: Path, rid: str) -> dict:
    res = await index.scan_directory(
        directory=str(root), recursive=True, incremental=True, source="custom", root_id=rid
    )
    assert res.ok, res.error
    return res.data


async def _rows(index) -> dict[str, int]:
    res = await index.db.aquery(
        "SELECT a.filename AS name, COALESCE(m.rating, 0) AS rating "
        "FROM assets a LEFT JOIN asset_metadata m ON m.asset_id = a.id",
        (),
    )
    assert res.ok, res.error
    return {str(r["name"]): int(r["rating"]) for r in res.data or []}


async def _rate_all(index, rating: int) -> None:
    ids = await index.db.aquery("SELECT id FROM assets", ())
    for row in ids.data or []:
        await index.db.aexecute(
            "INSERT INTO asset_metadata(asset_id, rating) VALUES(?, ?) "
            "ON CONFLICT(asset_id) DO UPDATE SET rating = excluded.rating",
            (int(row["id"]), rating),
        )


def _fake_identity(monkeypatch, **override):
    real = cr.probe_drive_identity

    def probe(p):
        ident = real(p)
        return dict(ident, **override) if ident is not None else None

    monkeypatch.setattr(cr, "probe_drive_identity", probe)
    cr.invalidate_identity_cache()


@pytest.mark.asyncio
async def test_prune_runs_for_verified_drive(store, tmp_path: Path, monkeypatch):
    root = tmp_path / "drive"
    root.mkdir()
    (root / "keep.png").write_bytes(b"x")
    (root / "gone.png").write_bytes(b"y")
    rid = cr.add_custom_root(str(root)).data["id"]
    services = await _services(tmp_path, monkeypatch)
    try:
        index = services["index"]
        await _scan(index, root, rid)
        (root / "gone.png").unlink()
        stats = await _scan(index, root, rid)
        assert stats["pruned"] == 1
        assert set(await _rows(index)) == {"keep.png"}
    finally:
        await _close(services)


@pytest.mark.asyncio
@pytest.mark.parametrize("state", ["changed", "uncertain", "legacy", "unknown_root"])
async def test_prune_keeps_rows_and_ratings_when_drive_is_unverified(store, tmp_path: Path, monkeypatch, state):
    root = tmp_path / "drive"
    root.mkdir()
    for name in ("a.png", "b.png"):
        (root / name).write_bytes(name.encode())
    rid = cr.add_custom_root(str(root)).data["id"]
    services = await _services(tmp_path, monkeypatch)
    try:
        index = services["index"]
        await _scan(index, root, rid)
        await _rate_all(index, 5)
        # Another volume's content at the same path: the originals are absent.
        for name in ("a.png", "b.png"):
            (root / name).unlink()
        (root / "other.png").write_bytes(b"z")
        if state == "changed":
            _fake_identity(monkeypatch, fs_uuid="OTHER", ino=1)
        elif state == "uncertain":
            data = json.loads(store.read_text())
            data["roots"][0]["identity"]["fs_uuid"] = "ORIG"
            store.write_text(json.dumps(data))
            _fake_identity(monkeypatch, fs_uuid="")
        elif state == "legacy":
            data = json.loads(store.read_text())
            data["roots"][0].pop("identity")
            store.write_text(json.dumps(data))
        else:
            store.write_text(json.dumps({"version": 1, "roots": []}))
        res = await scan_prune.prune_missing_assets_after_scan(
            index._scanner, directory=str(root), recursive=True, source="custom", root_id=rid
        )
        assert res.ok and res.data == 0
        rows = await _rows(index)
        assert rows["a.png"] == 5 and rows["b.png"] == 5
    finally:
        await _close(services)


@pytest.mark.asyncio
async def test_prune_skips_empty_custom_root(store, tmp_path: Path, monkeypatch):
    root = tmp_path / "drive"
    root.mkdir()
    (root / "a.png").write_bytes(b"x")
    rid = cr.add_custom_root(str(root)).data["id"]
    services = await _services(tmp_path, monkeypatch)
    try:
        index = services["index"]
        await _scan(index, root, rid)
        (root / "a.png").unlink()
        res = await scan_prune.prune_missing_assets_after_scan(
            index._scanner, directory=str(root), recursive=True, source="custom", root_id=rid
        )
        assert res.ok and res.data == 0
        assert "a.png" in await _rows(index)
    finally:
        await _close(services)


@pytest.mark.asyncio
async def test_prune_hold_after_confirmation_keeps_rows_until_files_return(store, tmp_path: Path, monkeypatch):
    root = tmp_path / "drive"
    root.mkdir()
    for name in ("a.png", "b.png", "c.png"):
        (root / name).write_bytes(name.encode())
    rid = cr.add_custom_root(str(root)).data["id"]
    services = await _services(tmp_path, monkeypatch)
    try:
        index = services["index"]
        await _scan(index, root, rid)
        await _rate_all(index, 4)

        # The drive comes back unidentifiable; the user confirms it.
        data = json.loads(store.read_text())
        data["roots"][0]["identity"]["fs_uuid"] = "ORIG"
        store.write_text(json.dumps(data))
        _fake_identity(monkeypatch, fs_uuid="")
        row = cr.list_custom_roots().data[0]
        stash = tmp_path / "stash"
        stash.mkdir()
        for name in ("a.png", "b.png", "c.png"):
            (root / name).rename(stash / name)
        for i in range(6):
            (root / f"new-{i}.png").write_bytes(b"n")
        before = await index.db.aquery("SELECT MAX(id) AS last_id FROM assets WHERE root_id = ?", (rid,))
        cr.invalidate_identity_cache()
        row = cr.list_custom_roots().data[0]
        confirmed = cr.confirm_custom_root_identity(
            rid, prior_max_id=before.data[0]["last_id"], expected_token=row["identity_token"], expected_status=row["identity_status"]
        )
        assert confirmed.ok and confirmed.data["prune_hold"]

        # It was in fact a different drive: nothing is pruned, ratings stay.
        stats = await _scan(index, root, rid)
        assert stats["pruned"] == 0
        assert len(await _rows(index)) == 9
        assert (await _scan(index, root, rid))["pruned"] == 0
        rows = await _rows(index)
        assert all(rows[n] == 4 for n in ("a.png", "b.png", "c.png"))
        assert cr.custom_root_prune_policy(rid) == cr.PRUNE_HOLD

        # The registered files are seen again: the hold is released, and only a
        # later scan may prune.
        for name in ("a.png", "b.png", "c.png"):
            (stash / name).rename(root / name)
        stats = await _scan(index, root, rid)
        assert stats["pruned"] == 0
        assert cr.custom_root_prune_policy(rid) == cr.PRUNE_ALLOW
        (root / "c.png").unlink()
        stats = await _scan(index, root, rid)
        assert stats["pruned"] == 1
    finally:
        await _close(services)


def test_probe_records_mount_relative_path(tmp_path: Path):
    ident = cr.probe_drive_identity(tmp_path)
    assert ident is not None
    if ident["mount_point"]:
        expected = Path(tmp_path).relative_to(ident["mount_point"]).as_posix() or "."
        assert ident["rel_path"] == expected


def test_exfat_drive_verifies_after_remount_with_new_inodes(store, tmp_path: Path, monkeypatch):
    root = tmp_path / "t7" / "pics"
    root.mkdir(parents=True)
    _fake_identity(monkeypatch, fs_uuid="1234-ABCD", fs_type="exfat", rel_path="pics", ino=1001)
    rid = cr.add_custom_root(str(root)).data["id"]
    # Replug: exfat hands out a fresh inode number for the same folder.
    _fake_identity(monkeypatch, fs_uuid="1234-ABCD", fs_type="exfat", rel_path="pics", ino=2002)
    row = cr.list_custom_roots().data[0]
    assert row["identity_status"] == cr.IDENTITY_VERIFIED and not row["needs_confirmation"]
    assert cr.resolve_custom_root(rid).ok
    # A different folder on the same stick is still a change.
    _fake_identity(monkeypatch, fs_uuid="1234-ABCD", fs_type="exfat", rel_path="other", ino=2002)
    assert cr.list_custom_roots().data[0]["identity_status"] == cr.IDENTITY_CHANGED


def test_batch_add_invalidates_identity_cache(store, tmp_path: Path, monkeypatch):
    folder = tmp_path / "f"
    folder.mkdir()
    cr._IDENTITY_CACHE["sentinel"] = (None, 0.0)
    assert cr.add_custom_roots_batch([str(folder)]).ok
    assert "sentinel" not in cr._IDENTITY_CACHE


def test_unconfirmed_drive_is_not_used_to_attribute_files(store, tmp_path: Path, monkeypatch):
    from mjr_am_backend.features.assets import lookup_service

    assert lookup_service._custom_root_candidate({"id": "r", "path": str(tmp_path), "needs_confirmation": True}) is None
    assert lookup_service._custom_root_candidate({"id": "r", "path": str(tmp_path)})[0] == "r"


def test_relocation_inventory_keeps_names_containing_tmp(tmp_path: Path):
    import importlib.util

    from ..repo_root import REPO_ROOT

    spec = importlib.util.spec_from_file_location("relocate_index_dir", REPO_ROOT / "scripts" / "relocate_index_dir.py")
    mod = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(mod)
    for name in ("thumb.tmp.png", "my.tmpl.json", "custom_roots.json.tmp_ab12cd", "pointer.tmp-4242"):
        (tmp_path / name).write_text("x")
    names = {item["path"] for item in mod._inventory(tmp_path)}
    assert names == {"thumb.tmp.png", "my.tmpl.json"}


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------


class _HangingProc:
    def __init__(self):
        self.returncode = None
        self.killed = False
        self.waited = False

    async def communicate(self):
        await asyncio.sleep(3600)

    def kill(self):
        self.killed = True
        self.returncode = -9

    async def wait(self):
        self.waited = True
        return self.returncode


@pytest.mark.asyncio
async def test_desktop_picker_is_closed_when_request_is_cancelled(monkeypatch):
    from mjr_am_backend.routes.handlers import custom_roots as m

    proc = _HangingProc()

    async def fake_exec(*_a, **_k):
        return proc

    monkeypatch.setattr(m.asyncio, "create_subprocess_exec", fake_exec)
    task = asyncio.create_task(m._run_native_folder_dialog(["/usr/bin/kdialog"]))
    await asyncio.sleep(0.01)
    task.cancel()
    with pytest.raises(asyncio.CancelledError):
        await task
    assert proc.killed and proc.waited


@pytest.mark.asyncio
async def test_desktop_picker_timeout_waits_for_exit(monkeypatch):
    from mjr_am_backend.routes.handlers import custom_roots as m

    proc = _HangingProc()

    async def fake_exec(*_a, **_k):
        return proc

    monkeypatch.setattr(m.asyncio, "create_subprocess_exec", fake_exec)
    monkeypatch.setattr(m, "_NATIVE_DIALOG_TIMEOUT_S", 0.01)
    res = await m._run_native_folder_dialog(["/usr/bin/kdialog"])
    assert res.code == "CANCELLED" and proc.killed and proc.waited


@pytest.mark.asyncio
async def test_confirm_route_forwards_shown_identity_and_skips_scan_on_refusal(monkeypatch):
    from mjr_am_backend.shared import Result

    from .test_indexed_folders import _open_guards, _post, _routes_app

    app, m = _routes_app()
    _open_guards(monkeypatch, m)
    seen: dict = {}
    scans: list = []

    class DB:
        async def aquery(self, sql, params):
            assert "MAX(id)" in sql and params == ("r1",)
            return Result.Ok([{"last_id": 37}])

    async def services():
        return {"db": DB()}, None

    monkeypatch.setattr(m, "_require_services", services)

    def fake_confirm(rid, *, expected_token=None, expected_status=None, user_id=None, prior_max_id=None):
        assert prior_max_id == 37
        seen.update(rid=rid, token=expected_token, status=expected_status)
        return Result.Err("IDENTITY_CHANGED", "different drive")

    async def fake_scan(path, rid):
        scans.append((path, rid))

    async def fake_watch(path, rid):
        return None

    monkeypatch.setattr(m, "confirm_custom_root_identity", fake_confirm)
    monkeypatch.setattr(m, "_kickoff_custom_root_scan", fake_scan)
    monkeypatch.setattr(m, "_attach_custom_root_watcher", fake_watch)
    _s, payload = await _post(
        app,
        "/mjr/am/custom-roots/confirm-identity",
        {"id": "r1", "expected_token": "tok", "expected_status": "uncertain"},
        monkeypatch,
    )
    assert payload["code"] == "IDENTITY_CHANGED"
    assert seen == {"rid": "r1", "token": "tok", "status": "uncertain"}
    assert scans == []


@pytest.mark.asyncio
async def test_list_route_adopts_legacy_rows_from_indexed_evidence(store, tmp_path: Path, monkeypatch):
    from mjr_am_backend.routes.handlers import custom_roots as m
    from mjr_am_backend.shared import Result

    folder = tmp_path / "legacy"
    folder.mkdir()
    (folder / "a.png").write_bytes(b"x")
    store.parent.mkdir(parents=True, exist_ok=True)
    store.write_text(json.dumps({"version": 1, "roots": [{"id": "r1", "path": str(folder), "label": "L"}]}))

    class _DB:
        async def aquery(self, _sql, params):
            assert params == ("r1",)
            return Result.Ok([{"filepath": str(folder / "a.png")}])

    async def fake_services():
        return {"db": _DB()}, None

    monkeypatch.setattr(m, "_require_services", fake_services)
    await m._adopt_legacy_custom_roots()
    assert cr.list_custom_roots().data[0]["identity_status"] == cr.IDENTITY_VERIFIED
