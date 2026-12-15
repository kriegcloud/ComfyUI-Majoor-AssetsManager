"""Indexed folders: batch intake (D23) and drive identity across restarts (D24)."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import textwrap
from pathlib import Path

import pytest
from mjr_am_backend import custom_roots as cr

from ..repo_root import REPO_ROOT


@pytest.fixture
def store(monkeypatch, tmp_path: Path) -> Path:
    path = tmp_path / "index" / "custom_roots.json"
    monkeypatch.setattr(cr, "_STORE_PATH", path)
    monkeypatch.setattr(cr, "_USER_STORES_DIR", tmp_path / "index" / "users")
    monkeypatch.setattr(cr, "_effective_user_id", lambda _uid=None: "")
    cr.invalidate_offline_cache()
    cr.invalidate_identity_cache()
    return path


def _dirs(tmp_path: Path, *names: str) -> list[Path]:
    out = []
    for name in names:
        d = tmp_path / name
        d.mkdir(parents=True, exist_ok=True)
        out.append(d)
    return out


def test_validate_classifies_mixed_selection_without_writing(store, monkeypatch, tmp_path: Path):
    output, inp, a, b, nested, registered = _dirs(
        tmp_path, "comfy/output", "comfy/input", "media/a", "media/b", "media/b/sub", "media/registered"
    )
    monkeypatch.setattr(cr, "_resolve_builtin_roots", lambda: (output, inp))
    assert cr.add_custom_root(str(registered), label="Reg").ok
    before = store.read_text()
    a_file = tmp_path / "media" / "file.txt"
    a_file.write_text("x")

    items = [
        {"path": str(a), "label": "Alpha"},
        str(a) + "/",  # same folder, different spelling
        str(b),
        str(nested),  # inside b, which is earlier in the selection
        str(registered),
        str(registered / ".." / "registered" / "deeper"),  # missing
        str(output / "sub"),
        str(output.parent),  # contains the output root
        str(a_file),
        "relative/path",
        "",
    ]
    (output / "sub").mkdir()
    res = cr.validate_custom_root_candidates(items)
    assert res.ok
    statuses = [row["status"] for row in res.data]
    assert statuses == [
        "ok",
        "duplicate_in_selection",
        "ok",
        "overlap_in_selection",
        "already_registered",
        "not_found",
        "overlap_builtin",
        "overlap_builtin",
        "not_a_directory",
        "invalid",
        "invalid",
    ]
    assert res.data[0]["label"] == "Alpha"
    assert res.data[2]["label"] == "b"
    assert store.read_text() == before


def test_existing_root_overlap_is_reported(store, monkeypatch, tmp_path: Path):
    parent, child = _dirs(tmp_path, "lib", "lib/child")
    monkeypatch.setattr(cr, "_resolve_builtin_roots", lambda: (None, None))
    assert cr.add_custom_root(str(child)).ok
    res = cr.validate_custom_root_candidates([str(parent)])
    assert res.data[0]["status"] == "overlap_existing"


def test_batch_adds_only_valid_folders_in_one_write(store, monkeypatch, tmp_path: Path):
    a, b, dup = _dirs(tmp_path, "a", "b", "dup")
    monkeypatch.setattr(cr, "_resolve_builtin_roots", lambda: (None, None))
    writes = []
    real_write = cr._write_store

    def counting_write(data, *, user_id=None):
        writes.append(len(data.get("roots") or []))
        return real_write(data, user_id=user_id)

    monkeypatch.setattr(cr, "_write_store", counting_write)
    res = cr.add_custom_roots_batch(
        [{"path": str(a), "label": "First"}, str(b), str(a), str(tmp_path / "missing")]
    )
    assert res.ok
    assert [r["status"] for r in res.data["results"]] == ["added", "added", "duplicate_in_selection", "not_found"]
    assert writes == [2]
    listed = cr.list_custom_roots().data
    assert {r["label"] for r in listed} == {"First", "b"}
    assert all(r["identity_status"] == cr.IDENTITY_VERIFIED for r in listed)
    stored = json.loads(store.read_text())["roots"]
    assert all(isinstance(r.get("identity"), dict) for r in stored)
    # A second batch with only conflicts changes nothing.
    before = store.read_text()
    res2 = cr.add_custom_roots_batch([str(a), str(dup / "..")])
    assert [r["status"] for r in res2.data["results"]] == ["already_registered", "overlap_existing"]
    assert store.read_text() == before


def test_batch_rejects_empty_input(store):
    assert cr.add_custom_roots_batch([]).code == "INVALID_INPUT"
    assert not store.exists()


def _write_legacy(store: Path, folder: Path, rid: str = "r1") -> None:
    store.parent.mkdir(parents=True, exist_ok=True)
    store.write_text(json.dumps({"version": 1, "roots": [{"id": rid, "path": str(folder), "label": "L"}]}))


def test_legacy_rows_are_not_adopted_by_listing(store, tmp_path: Path):
    (folder,) = _dirs(tmp_path, "legacy")
    (folder / "a.png").write_bytes(b"x")
    _write_legacy(store, folder)
    before = store.read_text()
    row = cr.list_custom_roots().data[0]
    assert row["identity_status"] == cr.IDENTITY_LEGACY
    assert row["needs_confirmation"] and row["confirmable"] and row["identity_token"]
    assert cr.resolve_custom_root("r1").code == "IDENTITY_UNVERIFIED"
    assert store.read_text() == before


def test_legacy_rows_adopt_identity_on_indexed_file_evidence(store, tmp_path: Path):
    (folder,) = _dirs(tmp_path, "legacy")
    files = [folder / f"{i}.png" for i in range(3)]
    for f in files:
        f.write_bytes(b"x")
    _write_legacy(store, folder)
    adopted = cr.adopt_legacy_roots(lambda rid: [str(f) for f in files] if rid == "r1" else [])
    assert adopted.ok and adopted.data == ["r1"]
    assert cr.list_custom_roots().data[0]["identity_status"] == cr.IDENTITY_VERIFIED
    stored = json.loads(store.read_text())
    assert stored["version"] == 1
    assert stored["roots"][0]["identity"]["ino"] == folder.stat().st_ino
    assert "prune_hold" not in stored["roots"][0]
    # Fields a pre-identity reader expects are untouched (rollback stays readable).
    assert {k: stored["roots"][0][k] for k in ("id", "path", "label")} == {"id": "r1", "path": str(folder), "label": "L"}


def test_legacy_row_on_empty_mount_point_is_not_adopted(store, tmp_path: Path):
    (mount_point,) = _dirs(tmp_path, "mnt")
    _write_legacy(store, mount_point)
    indexed = [str(mount_point / "a.png"), str(mount_point / "b.png")]
    assert cr.adopt_legacy_roots(lambda _rid: indexed).data == []
    assert cr.list_custom_roots().data[0]["identity_status"] == cr.IDENTITY_LEGACY
    assert "identity" not in json.loads(store.read_text())["roots"][0]
    # Confirming the empty folder is refused as well.
    row = cr.list_custom_roots().data[0]
    res = cr.confirm_custom_root_identity("r1", expected_token=row["identity_token"], expected_status="legacy")
    assert res.code == "EMPTY_FOLDER"


def test_legacy_row_on_different_volume_is_not_adopted(store, tmp_path: Path):
    (folder,) = _dirs(tmp_path, "mnt")
    (folder / "someone-else.png").write_bytes(b"x")
    _write_legacy(store, folder)
    indexed = [str(folder / f"orig-{i}.png") for i in range(4)]
    assert cr.adopt_legacy_roots(lambda _rid: indexed).data == []
    assert cr.list_custom_roots().data[0]["identity_status"] == cr.IDENTITY_LEGACY


def test_legacy_row_without_indexed_files_is_not_adopted(store, tmp_path: Path):
    (folder,) = _dirs(tmp_path, "mnt")
    (folder / "a.png").write_bytes(b"x")
    _write_legacy(store, folder)
    assert cr.adopt_legacy_roots(lambda _rid: []).data == []
    assert cr.list_custom_roots().data[0]["identity_status"] == cr.IDENTITY_LEGACY


@pytest.mark.parametrize(
    ("stored", "current", "expected"),
    [
        ({"fs_uuid": "U1", "dev": 1, "ino": 5}, {"fs_uuid": "U1", "dev": 9, "ino": 5}, "verified"),
        ({"fs_uuid": "U1", "dev": 1, "ino": 5}, {"fs_uuid": "U2", "dev": 1, "ino": 5}, "changed"),
        ({"fs_uuid": "U1", "dev": 1, "ino": 5}, {"fs_uuid": "U1", "dev": 1, "ino": 6}, "changed"),
        ({"fs_uuid": "U1", "dev": 1, "ino": 5}, {"fs_uuid": "", "dev": 1, "ino": 5}, "uncertain"),
        ({"fs_uuid": "", "dev": 1, "ino": 5}, {"fs_uuid": "", "dev": 1, "ino": 5}, "verified"),
        ({"fs_uuid": "", "dev": 1, "ino": 5}, {"fs_uuid": "", "dev": 2, "ino": 5}, "uncertain"),
        ({"fs_uuid": "", "dev": 1, "ino": 5}, {"fs_uuid": "", "dev": 1, "ino": 7}, "changed"),
        ({"fs_uuid": "", "dev": 1, "ino": 5}, {"fs_uuid": "U3", "dev": 1, "ino": 5}, "changed"),
        (None, {"fs_uuid": "U1", "dev": 1, "ino": 5}, "legacy"),
        # exFAT/FAT: inode numbers change on every mount; folder = mount-relative path.
        (
            {"fs_uuid": "U1", "dev": 1, "ino": 5, "fs_type": "exfat", "rel_path": "pics"},
            {"fs_uuid": "U1", "dev": 2, "ino": 991, "fs_type": "exfat", "rel_path": "pics"},
            "verified",
        ),
        (
            {"fs_uuid": "U1", "dev": 1, "ino": 5, "fs_type": "exfat", "rel_path": "pics"},
            {"fs_uuid": "U1", "dev": 1, "ino": 5, "fs_type": "exfat", "rel_path": "other"},
            "changed",
        ),
        (
            {"fs_uuid": "U1", "dev": 1, "ino": 5, "fs_type": "vfat", "rel_path": "dcim"},
            {"fs_uuid": "U1", "dev": 1, "ino": 77, "fs_type": "vfat", "rel_path": "dcim"},
            "verified",
        ),
        (
            {"fs_uuid": "U1", "dev": 1, "ino": 5, "fs_type": "exfat", "rel_path": "pics"},
            {"fs_uuid": "U2", "dev": 1, "ino": 5, "fs_type": "exfat", "rel_path": "pics"},
            "changed",
        ),
        # Identity captured before rel_path existed still verifies on the UUID.
        (
            {"fs_uuid": "U1", "dev": 1, "ino": 5, "fs_type": "exfat"},
            {"fs_uuid": "U1", "dev": 1, "ino": 8, "fs_type": "exfat", "rel_path": "pics"},
            "verified",
        ),
        # ext4 keeps the inode check: a recreated folder is a change.
        (
            {"fs_uuid": "U1", "dev": 1, "ino": 5, "fs_type": "ext4", "rel_path": "pics"},
            {"fs_uuid": "U1", "dev": 1, "ino": 8, "fs_type": "ext4", "rel_path": "pics"},
            "changed",
        ),
        # Network mounts: no UUID, new device number per mount; keyed on source.
        (
            {"fs_uuid": "", "dev": 40, "ino": 5, "fs_type": "nfs4", "source": "nas:/export/pics"},
            {"fs_uuid": "", "dev": 51, "ino": 5, "fs_type": "nfs4", "source": "nas:/export/pics"},
            "verified",
        ),
        (
            {"fs_uuid": "", "dev": 40, "ino": 5, "fs_type": "cifs", "source": "//nas/pics"},
            {"fs_uuid": "", "dev": 51, "ino": 5, "fs_type": "cifs", "source": "//other/pics"},
            "uncertain",
        ),
        (
            {"fs_uuid": "", "dev": 40, "ino": 5, "fs_type": "tmpfs", "source": "tmpfs"},
            {"fs_uuid": "", "dev": 51, "ino": 5, "fs_type": "tmpfs", "source": "tmpfs"},
            "uncertain",
        ),
        ({"fs_uuid": "U1", "dev": 1, "ino": 5}, None, "offline"),
    ],
)
def test_compare_drive_identity(stored, current, expected):
    assert cr.compare_drive_identity(stored, current) == expected


def test_unconfirmed_drive_blocks_resolution_and_path_access(store, monkeypatch, tmp_path: Path):
    from mjr_am_backend.routes.core import paths as core_paths

    (folder,) = _dirs(tmp_path, "drive")
    (folder / "x.png").write_bytes(b"")
    monkeypatch.setattr(cr, "_resolve_builtin_roots", lambda: (None, None))
    rid = cr.add_custom_root(str(folder)).data["id"]
    monkeypatch.setattr(core_paths, "list_custom_roots", cr.list_custom_roots)
    assert core_paths._is_path_allowed_custom(folder / "x.png")

    real_probe = cr.probe_drive_identity
    monkeypatch.setattr(
        cr, "probe_drive_identity", lambda p: dict(real_probe(p) or {}, fs_uuid="OTHER", ino=1)
    )
    cr.invalidate_identity_cache()
    original_identity = json.loads(store.read_text())["roots"][0]["identity"]
    row = cr.list_custom_roots().data[0]
    assert row["identity_status"] == cr.IDENTITY_CHANGED
    assert row["needs_confirmation"] and row["offline"] and not row["confirmable"]
    assert cr.resolve_custom_root(rid).code == "IDENTITY_UNVERIFIED"
    assert not core_paths._is_path_allowed_custom(folder / "x.png")

    # A positively different drive is never reassigned in place, even with its token.
    refused = cr.confirm_custom_root_identity(rid, expected_token=row["identity_token"], expected_status="changed")
    assert refused.code == "IDENTITY_CHANGED" and "kept" in refused.error
    assert json.loads(store.read_text())["roots"][0]["identity"] == original_identity
    assert "prune_hold" not in json.loads(store.read_text())["roots"][0]


def test_uncertain_confirmation_is_bound_to_the_shown_drive(store, monkeypatch, tmp_path: Path):
    (folder,) = _dirs(tmp_path, "drive")
    (folder / "x.png").write_bytes(b"")
    monkeypatch.setattr(cr, "_resolve_builtin_roots", lambda: (None, None))
    rid = cr.add_custom_root(str(folder)).data["id"]
    stored = json.loads(store.read_text())
    stored["roots"][0]["identity"].update(fs_uuid="ORIG")
    store.write_text(json.dumps(stored))

    real_probe = cr.probe_drive_identity
    shown = {"ino": None}

    def probe(p):
        ident = dict(real_probe(p) or {}, fs_uuid="")
        if shown["ino"] is not None:
            ident["ino"] = shown["ino"]
        return ident

    monkeypatch.setattr(cr, "probe_drive_identity", probe)
    cr.invalidate_identity_cache()
    row = cr.list_custom_roots().data[0]
    assert row["identity_status"] == cr.IDENTITY_UNCERTAIN and row["confirmable"]
    token = row["identity_token"]

    assert cr.confirm_custom_root_identity(rid).code == "INVALID_INPUT"
    assert cr.confirm_custom_root_identity(rid, expected_token=token, expected_status="legacy").code == "IDENTITY_MOVED"
    # The drive is swapped between the prompt and the click.
    shown["ino"] = 424242
    assert cr.confirm_custom_root_identity(rid, expected_token=token, expected_status="uncertain").code == "IDENTITY_MOVED"
    assert json.loads(store.read_text())["roots"][0]["identity"]["fs_uuid"] == "ORIG"

    shown["ino"] = None
    confirmed = cr.confirm_custom_root_identity(rid, expected_token=token, expected_status="uncertain")
    assert confirmed.ok and confirmed.data["identity_status"] == cr.IDENTITY_VERIFIED
    assert confirmed.data["prune_hold"] is True
    saved = json.loads(store.read_text())["roots"][0]
    assert saved["prune_hold"]["reason"] == "uncertain"
    assert saved["prune_hold"]["previous_identity"]["fs_uuid"] == "ORIG"
    assert cr.resolve_custom_root(rid).ok
    assert cr.custom_root_prune_policy(rid) == cr.PRUNE_HOLD
    assert cr.release_prune_hold(rid) and cr.custom_root_prune_policy(rid) == cr.PRUNE_ALLOW


def test_storage_location_warnings(monkeypatch, tmp_path: Path):
    temp = tmp_path / "comfy" / "temp"
    temp.mkdir(parents=True)
    monkeypatch.setattr(cr, "_comfy_temp_directory", lambda: temp.resolve())
    for env_name in ("TMPDIR", "TEMP", "TMP"):
        monkeypatch.delenv(env_name, raising=False)
    warned = cr.storage_location_warnings(temp / "_mjr_index")
    assert warned and warned[0]["code"] == "INDEX_IN_TEMP" and warned[0]["kind"] == "comfy_temp"
    assert cr.storage_location_warnings(tmp_path / "persistent" / "_mjr_index") == []


# ---------------------------------------------------------------------------
# Restart scenarios on real mounts (user + mount namespace, no root needed).
# Each phase is a fresh Python process reading the same on-disk registration
# store, which is what a ComfyUI restart does.
# ---------------------------------------------------------------------------

_PHASE = textwrap.dedent(
    """
    import json, os, subprocess, sys
    mount_src, mount_at, action, index_dir = sys.argv[1:5]
    if mount_src:
        subprocess.run(["mount", "--bind", mount_src, mount_at], check=True)
    os.environ["MJR_AM_INDEX_DIRECTORY"] = index_dir
    sys.path.insert(0, {repo!r})
    from mjr_am_backend import custom_roots as cr
    cr._effective_user_id = lambda _uid=None: ""
    cr._resolve_builtin_roots = lambda: (None, None)
    out = {{}}
    if action == "add":
        res = cr.add_custom_roots_batch([mount_at])
        out["add"] = [r["status"] for r in res.data["results"]]
    rows = cr.list_custom_roots().data
    if action == "confirm" and rows:
        res = cr.confirm_custom_root_identity(
            rows[0]["id"],
            expected_token=rows[0].get("identity_token"),
            expected_status=rows[0].get("identity_status"),
        )
        out["confirm"] = res.ok or res.code
        rows = cr.list_custom_roots().data
    if rows:
        out["status"] = rows[0]["identity_status"]
        out["resolve"] = cr.resolve_custom_root(rows[0]["id"]).code or "OK"
    print(json.dumps(out))
    """
)


def _unshare_available() -> bool:
    if not sys.platform.startswith("linux") or not shutil.which("unshare"):
        return False
    probe = subprocess.run(["unshare", "-rm", "true"], capture_output=True)
    return probe.returncode == 0


@pytest.mark.skipif(not _unshare_available(), reason="needs Linux user+mount namespaces")
def test_restart_with_missing_original_and_different_volume(tmp_path: Path):
    script = tmp_path / "phase.py"
    script.write_text(_PHASE.format(repo=str(REPO_ROOT)))
    index_dir = tmp_path / "index"
    mount_at = tmp_path / "mnt" / "drive"
    original = tmp_path / "volumes" / "original"
    other = tmp_path / "volumes" / "other"
    for d in (mount_at, original, other):
        d.mkdir(parents=True)

    def phase(src: Path | None, action: str = "list") -> dict:
        proc = subprocess.run(
            ["unshare", "-rm", sys.executable, str(script), str(src or ""), str(mount_at), action, str(index_dir)],
            capture_output=True,
            text=True,
            timeout=60,
        )
        assert proc.returncode == 0, proc.stderr
        return json.loads(proc.stdout.strip().splitlines()[-1])

    # Register while the original volume is mounted.
    assert phase(original, "add") == {"add": ["added"], "status": "verified", "resolve": "OK"}
    # Restart with the drive missing; the bare mount-point directory remains.
    assert phase(None) == {"status": "changed", "resolve": "IDENTITY_UNVERIFIED"}
    # Restart with the original volume back: resumes automatically.
    assert phase(original) == {"status": "verified", "resolve": "OK"}
    # Restart with a different volume at the same path: needs confirmation.
    assert phase(other) == {"status": "changed", "resolve": "IDENTITY_UNVERIFIED"}
    # Mount point gone entirely: kept as offline.
    mount_at.rmdir()
    assert phase(None) == {"status": "offline", "resolve": "OFFLINE"}
    mount_at.mkdir()
    # Confirming the other volume is refused: the original's index is not reassigned.
    assert phase(other, "confirm") == {"confirm": "IDENTITY_CHANGED", "status": "changed", "resolve": "IDENTITY_UNVERIFIED"}
    assert phase(original) == {"status": "verified", "resolve": "OK"}
    stored = json.loads((index_dir / "custom_roots.json").read_text())
    assert len(stored["roots"]) == 1 and "prune_hold" not in stored["roots"][0]

    # A pre-identity registration whose drive is absent (bare mount point) is
    # neither adopted nor resolved, so no scan can prune its rows.
    rid = stored["roots"][0]["id"]
    stored["roots"][0].pop("identity")
    (index_dir / "custom_roots.json").write_text(json.dumps(stored))
    assert phase(None) == {"status": "legacy", "resolve": "IDENTITY_UNVERIFIED"}
    assert phase(None, "confirm") == {"confirm": "EMPTY_FOLDER", "status": "legacy", "resolve": "IDENTITY_UNVERIFIED"}
    # ... nor when a different volume is mounted there.
    assert phase(other) == {"status": "legacy", "resolve": "IDENTITY_UNVERIFIED"}
    assert "identity" not in json.loads((index_dir / "custom_roots.json").read_text())["roots"][0]
    assert rid


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------


def _routes_app():
    from aiohttp import web
    from mjr_am_backend.routes.handlers import custom_roots as m

    app = web.Application()
    routes = web.RouteTableDef()
    m.register_custom_roots_routes(routes)
    app.add_routes(routes)
    return app, m


def _open_guards(monkeypatch, m, *, loopback=True):
    from mjr_am_backend.shared import Result

    monkeypatch.setattr(m, "_csrf_error", lambda _r: None)
    monkeypatch.setattr(m, "_require_write_access", lambda _r: Result.Ok({}))
    monkeypatch.setattr(m, "_require_authenticated_user", lambda _r: Result.Ok({"user_id": "u"}))
    monkeypatch.setattr(m, "_is_loopback_request", lambda _r: loopback)
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_a, **_k: (True, None))


async def _post(app, path, body, monkeypatch):
    from aiohttp.test_utils import make_mocked_request
    from mjr_am_backend.routes.handlers import custom_roots as m
    from mjr_am_backend.shared import Result

    async def read_json(_request):
        return Result.Ok(body)

    monkeypatch.setattr(m, "_read_json", read_json)
    req = make_mocked_request("POST", path, app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    return resp.status, json.loads(resp.text)


@pytest.mark.asyncio
@pytest.mark.parametrize(
    "path",
    [
        "/mjr/am/custom-roots/validate",
        "/mjr/am/custom-roots/batch",
        "/mjr/am/custom-roots/confirm-identity",
        "/mjr/sys/list-dirs",
    ],
)
async def test_new_routes_require_csrf(monkeypatch, path):
    app, m = _routes_app()
    monkeypatch.setattr(m, "_csrf_error", lambda _r: "bad")
    _status, payload = await _post(app, path, {}, monkeypatch)
    assert payload.get("code") == "CSRF"


@pytest.mark.asyncio
async def test_list_dirs_is_loopback_only_and_lists_directories(monkeypatch, tmp_path: Path):
    app, m = _routes_app()
    _open_guards(monkeypatch, m, loopback=False)
    status, payload = await _post(app, "/mjr/sys/list-dirs", {"path": str(tmp_path)}, monkeypatch)
    assert status == 403 and payload.get("code") == "FORBIDDEN"

    _open_guards(monkeypatch, m)
    for name in ("b", "A", ".hidden"):
        (tmp_path / name).mkdir()
    (tmp_path / "file.png").write_bytes(b"")
    try:
        (tmp_path / "link").symlink_to(tmp_path / "A")
    except OSError:
        pass
    _status, payload = await _post(app, "/mjr/sys/list-dirs", {"path": str(tmp_path)}, monkeypatch)
    assert payload["ok"] is True
    assert [e["name"] for e in payload["data"]["entries"]] == ["A", "b"]
    assert payload["data"]["parent"] == str(tmp_path.parent)
    _status, payload = await _post(app, "/mjr/sys/list-dirs", {"path": "relative"}, monkeypatch)
    assert payload.get("code") == "INVALID_INPUT"


@pytest.mark.asyncio
async def test_validate_and_batch_routes(monkeypatch, store, tmp_path: Path):
    app, m = _routes_app()
    _open_guards(monkeypatch, m)
    monkeypatch.setattr(cr, "_resolve_builtin_roots", lambda: (None, None))
    scans: list[str] = []

    async def fake_scan(path, rid):
        scans.append(rid)

    async def fake_watch(path, rid):
        return None

    monkeypatch.setattr(m, "_kickoff_custom_root_scan", fake_scan)
    monkeypatch.setattr(m, "_attach_custom_root_watcher", fake_watch)
    a, b = _dirs(tmp_path, "a", "b")
    _s, payload = await _post(app, "/mjr/am/custom-roots/validate", {"items": [str(a), str(a)]}, monkeypatch)
    assert [r["status"] for r in payload["data"]] == ["ok", "duplicate_in_selection"]
    assert not store.exists()
    _s, payload = await _post(app, "/mjr/am/custom-roots/batch", {"items": [str(a), str(b)]}, monkeypatch)
    assert payload["ok"] and len(payload["data"]["added"]) == 2
    assert len(scans) == 2


class _FakeProc:
    def __init__(self, code: int, out: bytes):
        self.returncode = code
        self._out = out

    async def communicate(self):
        return self._out, b""

    def kill(self):
        return None


@pytest.mark.asyncio
@pytest.mark.parametrize(
    ("code", "out", "expected"),
    [(0, b"/data/pics\n", "ok"), (1, b"", "CANCELLED"), (0, b"", "CANCELLED"), (2, b"", "NATIVE_DIALOG_ERROR")],
)
async def test_browse_folder_desktop_picker_without_tkinter(monkeypatch, code, out, expected):
    app, m = _routes_app()
    _open_guards(monkeypatch, m)
    monkeypatch.setattr(m, "tk", None)
    monkeypatch.setattr(m, "filedialog", None)
    monkeypatch.setattr(m, "_native_dialog_command", lambda _t: ["/usr/bin/kdialog"])
    monkeypatch.setattr(m, "get_env", lambda name, default=None: ":0" if name == "DISPLAY" else default)

    async def fake_exec(*_args, **_kwargs):
        return _FakeProc(code, out)

    monkeypatch.setattr(m.asyncio, "create_subprocess_exec", fake_exec)
    _s, payload = await _post(app, "/mjr/sys/browse-folder", {}, monkeypatch)
    if expected == "ok":
        assert payload["ok"] and payload["data"]["path"] == "/data/pics"
    else:
        assert payload.get("code") == expected
