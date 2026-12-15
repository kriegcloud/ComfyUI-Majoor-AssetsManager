"""Reversible index relocation (scripts/relocate_index_dir.py), disposable dirs only."""

from __future__ import annotations

import importlib.util
import json
import sqlite3
from pathlib import Path

import pytest

from ..repo_root import REPO_ROOT


@pytest.fixture
def tool(monkeypatch):
    for name in ("MJR_AM_INDEX_DIRECTORY", "MAJOOR_INDEX_DIRECTORY"):
        monkeypatch.delenv(name, raising=False)
    spec = importlib.util.spec_from_file_location("relocate_index_dir", REPO_ROOT / "scripts" / "relocate_index_dir.py")
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


def _make_index(root: Path) -> sqlite3.Connection:
    root.mkdir(parents=True)
    (root / "collections").mkdir()
    (root / "collections" / "c1.json").write_text('{"items": [1]}')
    (root / "users" / "default").mkdir(parents=True)
    (root / "users" / "default" / "custom_roots.json").write_text(
        json.dumps({"version": 1, "roots": [{"id": "r", "path": "/x", "label": "X"}]})
    )
    con = sqlite3.connect(str(root / "assets.sqlite"))
    con.execute("PRAGMA journal_mode=WAL")
    con.execute("CREATE TABLE assets (id INTEGER PRIMARY KEY, name TEXT)")
    con.executemany("INSERT INTO assets (name) VALUES (?)", [(f"a{i}",) for i in range(50)])
    con.commit()
    return con  # left open so committed rows still sit in the WAL


def test_apply_copies_verifies_and_rollback_restores_pointer(tool, tmp_path: Path):
    comfy_temp = tmp_path / "ComfyUI" / "temp"
    src = comfy_temp / "_mjr_index"
    con = _make_index(src)
    assert (src / "assets.sqlite-wal").exists()
    override = tmp_path / ".mjr_index_directory_override"
    override.write_text(f"{src}\n")
    dst = tmp_path / "persistent" / "majoor-index"
    common = ["--override-file", str(override), "--comfy-temp", str(comfy_temp)]

    assert tool.main(["plan", "--to", str(dst), *common]) == 0
    assert tool.main(["apply", "--to", str(dst), *common]) == 0
    con.close()

    assert override.read_text().strip() == str(dst.resolve())
    copied = sqlite3.connect(str(dst / "assets.sqlite"))
    assert copied.execute("SELECT COUNT(*) FROM assets").fetchone()[0] == 50
    copied.close()
    assert json.loads((dst / "users" / "default" / "custom_roots.json").read_text())["roots"][0]["id"] == "r"
    assert (dst / "collections" / "c1.json").exists()
    manifest = json.loads((dst / "relocation.json").read_text())
    assert manifest["previous_override"] == str(src)
    # Source untouched.
    assert (src / "assets.sqlite").exists() and (src / "users" / "default" / "custom_roots.json").exists()
    assert list(tmp_path.glob(".mjr_index_directory_override.bak-*"))

    assert tool.main(["rollback", *common]) == 0
    assert override.read_text().strip() == str(src)


def test_apply_refuses_temp_target_nonempty_target_and_env(tool, tmp_path: Path, monkeypatch):
    comfy_temp = tmp_path / "temp"
    src = tmp_path / "idx"
    _make_index(src).close()
    override = tmp_path / "override"
    override.write_text(str(src))
    common = ["--override-file", str(override), "--comfy-temp", str(comfy_temp)]

    assert tool.main(["apply", "--to", str(comfy_temp / "new"), *common]) == 1
    busy = tmp_path / "busy"
    busy.mkdir()
    (busy / "x").write_text("x")
    assert tool.main(["apply", "--to", str(busy), *common]) == 1
    assert tool.main(["apply", "--to", str(src / "inner"), *common]) == 1
    monkeypatch.setenv("MJR_AM_INDEX_DIRECTORY", str(src))
    assert tool.main(["apply", "--to", str(tmp_path / "ok"), *common]) == 1
    assert override.read_text() == str(src)
    assert not (tmp_path / "ok").exists()


def test_default_location_rollback_removes_override(tool, tmp_path: Path):
    output = tmp_path / "output"
    src = output / "_mjr_index"
    _make_index(src).close()
    override = tmp_path / "override"
    dst = tmp_path / "persist"
    common = ["--override-file", str(override), "--output-dir", str(output)]
    assert tool.main(["apply", "--to", str(dst), *common]) == 0
    assert override.read_text().strip() == str(dst.resolve())
    assert tool.main(["rollback", *common]) == 0
    assert not override.exists()
