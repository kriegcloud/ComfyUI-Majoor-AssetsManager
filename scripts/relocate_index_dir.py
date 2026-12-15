#!/usr/bin/env python3
"""Move the Majoor index directory to persistent storage, reversibly.

The index directory holds the asset database, collections and the indexed
folder registrations (``custom_roots.json``, per-user copies under ``users/``).
Keeping it in temporary storage (for example ComfyUI's ``temp/``) risks losing
all of it when that storage is cleared.

  plan      show where the index lives now, what would be copied, and blockers
  apply     copy to --to, verify, then point the override file at the copy
  rollback  point the override file back at the recorded previous location

ComfyUI must be stopped for ``apply`` and ``rollback``: the running server keeps
the database open and only reads the override file at startup. ``apply`` never
deletes or modifies the source directory, so ``rollback`` is a pointer switch.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import sqlite3
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

EXT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OVERRIDE_FILE = EXT_ROOT / ".mjr_index_directory_override"
ENV_NAMES = ("MJR_AM_INDEX_DIRECTORY", "MAJOOR_INDEX_DIRECTORY")
MANIFEST = "relocation.json"
SQLITE_SUFFIXES = (".sqlite", ".db")
SKIP_SUFFIXES = ("-wal", "-shm", "-journal")
# Atomic-write temporaries (custom_roots.json.tmp_<hex>, pointer.tmp-<pid>);
# other names that merely contain ".tmp" are real files and are copied.
_TRANSIENT_TMP_RE = re.compile(r"\.tmp[-_][0-9A-Za-z]+$")


def _now() -> str:
    return datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")


def _read_override(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8").strip()
    except FileNotFoundError:
        return ""


def _write_override(path: Path, value: str) -> None:
    if not value:
        path.unlink(missing_ok=True)
        return
    tmp = path.with_name(path.name + f".tmp-{os.getpid()}")
    tmp.write_text(value + "\n", encoding="utf-8")
    tmp.replace(path)


def _current_index_dir(override_file: Path, output_dir: Path | None) -> tuple[Path | None, str]:
    for name in ENV_NAMES:
        if os.environ.get(name):
            return Path(os.environ[name]).expanduser().resolve(), f"env {name}"
    raw = _read_override(override_file)
    if raw:
        return Path(raw).expanduser().resolve(), f"override file {override_file}"
    if output_dir is not None:
        return (output_dir / "_mjr_index").resolve(), "default (<output>/_mjr_index)"
    return None, "unknown (pass --output-dir)"


def _temp_roots(comfy_temp: Path | None) -> list[Path]:
    roots = [Path(tempfile.gettempdir()).resolve()]
    if comfy_temp is not None:
        roots.append(comfy_temp.resolve())
    return roots


def _is_within(path: Path, root: Path) -> bool:
    try:
        path.resolve().relative_to(root.resolve())
        return True
    except ValueError:
        return False


def _open_holders(directory: Path) -> list[str]:
    """PIDs (Linux /proc) holding files in *directory* open."""
    holders: list[str] = []
    proc = Path("/proc")
    if not proc.is_dir():
        return holders
    target = str(directory.resolve())
    for pid_dir in proc.iterdir():
        if not pid_dir.name.isdigit() or pid_dir.name == str(os.getpid()):
            continue
        try:
            for fd in (pid_dir / "fd").iterdir():
                try:
                    if os.readlink(fd).startswith(target + os.sep):
                        holders.append(pid_dir.name)
                        break
                except OSError:
                    continue
        except OSError:
            continue
    return holders


def _inventory(src: Path) -> list[dict]:
    items = []
    for path in sorted(src.rglob("*")):
        if not path.is_file() or path.name.endswith(SKIP_SUFFIXES) or _TRANSIENT_TMP_RE.search(path.name):
            continue
        rel = path.relative_to(src).as_posix()
        items.append({"path": rel, "bytes": path.stat().st_size, "sqlite": path.suffix in SQLITE_SUFFIXES})
    return items


def _sqlite_summary(db: Path) -> dict:
    con = sqlite3.connect(f"file:{db}?mode=ro", uri=True)
    try:
        check = con.execute("PRAGMA quick_check").fetchone()[0]
        tables = [r[0] for r in con.execute("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'")]
        counts = {}
        for name in tables:
            try:
                counts[name] = con.execute(f'SELECT COUNT(*) FROM "{name}"').fetchone()[0]
            except sqlite3.DatabaseError:
                counts[name] = None
        return {"quick_check": check, "counts": counts}
    finally:
        con.close()


def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def _copy(src: Path, dst: Path, items: list[dict]) -> list[dict]:
    copied = []
    for item in items:
        s = src / item["path"]
        d = dst / item["path"]
        d.parent.mkdir(parents=True, exist_ok=True)
        if item["sqlite"]:
            source = sqlite3.connect(f"file:{s}?mode=ro", uri=True)
            target = sqlite3.connect(str(d))
            try:
                source.backup(target)  # consistent copy including committed WAL pages
            finally:
                target.close()
                source.close()
            before, after = _sqlite_summary(s), _sqlite_summary(d)
            if after["quick_check"] != "ok" or before["counts"] != after["counts"]:
                raise SystemExit(f"verification failed for {item['path']}: {before} vs {after}")
            copied.append(dict(item, counts=after["counts"]))
        else:
            shutil.copy2(s, d)
            if _sha256(s) != _sha256(d):
                raise SystemExit(f"checksum mismatch for {item['path']}")
            copied.append(dict(item, sha256=_sha256(d)))
    return copied


def _blockers(src: Path | None, dst: Path | None, source_kind: str, comfy_temp: Path | None) -> list[str]:
    out = []
    if any(os.environ.get(n) for n in ENV_NAMES):
        out.append(f"{source_kind} takes precedence over the override file; unset it first")
    if src is None or not src.is_dir():
        out.append(f"current index directory not found: {src}")
    if dst is not None:
        if any(_is_within(dst, r) for r in _temp_roots(comfy_temp)):
            out.append(f"target is inside temporary storage: {dst}")
        if src is not None and (_is_within(dst, src) or _is_within(src, dst)):
            out.append("target and current index overlap")
        if dst.exists() and any(dst.iterdir()):
            out.append(f"target is not empty: {dst}")
    if src is not None and src.is_dir():
        holders = _open_holders(src)
        if holders:
            out.append(f"index files are open by PID(s) {', '.join(holders)}; stop ComfyUI first")
    return out


def cmd_plan(args) -> int:
    src, kind = _current_index_dir(args.override_file, args.output_dir)
    dst = args.to.resolve() if args.to else None
    print(f"current index: {src} ({kind})")
    if src is not None and any(_is_within(src, r) for r in _temp_roots(args.comfy_temp)):
        print("  WARNING: the current index is inside temporary storage")
    if src is not None and src.is_dir():
        items = _inventory(src)
        total = sum(i["bytes"] for i in items)
        print(f"  {len(items)} files, {total} bytes (WAL/SHM are folded into the database copies)")
        regs = [i["path"] for i in items if i["path"].endswith("custom_roots.json")]
        print(f"  indexed-folder registrations: {regs or 'none'}")
        if dst is not None:
            probe = dst
            while not probe.exists() and probe != probe.parent:
                probe = probe.parent
            free = shutil.disk_usage(probe).free
            print(f"target: {dst} (free {free} bytes)")
    blockers = _blockers(src, dst, kind, args.comfy_temp)
    for b in blockers:
        print(f"BLOCKER: {b}")
    return 1 if blockers else 0


def cmd_apply(args) -> int:
    src, kind = _current_index_dir(args.override_file, args.output_dir)
    dst = args.to.resolve()
    blockers = _blockers(src, dst, kind, args.comfy_temp)
    if blockers:
        for b in blockers:
            print(f"BLOCKER: {b}", file=sys.stderr)
        return 1
    if src is None:
        return 1
    dst.mkdir(parents=True, exist_ok=True)
    copied = _copy(src, dst, _inventory(src))
    previous_override = _read_override(args.override_file)
    manifest = {
        "relocated_at": _now(),
        "source": str(src),
        "source_kind": kind,
        "target": str(dst),
        "override_file": str(args.override_file),
        "previous_override": previous_override,
        "files": copied,
    }
    (dst / MANIFEST).write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    if args.override_file.exists():
        shutil.copy2(args.override_file, args.override_file.with_name(args.override_file.name + f".bak-{_now()}"))
    _write_override(args.override_file, str(dst))
    print(f"copied {len(copied)} files to {dst}; override now points there.")
    print(f"source left untouched at {src}; rollback: {Path(__file__).name} rollback")
    return 0


def cmd_rollback(args) -> int:
    current, _kind = _current_index_dir(args.override_file, args.output_dir)
    manifest_path = (current / MANIFEST) if current else None
    if manifest_path is None or not manifest_path.is_file():
        print(f"no {MANIFEST} in the current index directory {current}", file=sys.stderr)
        return 1
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    holders = _open_holders(current) if current else []
    if holders:
        print(f"index files are open by PID(s) {', '.join(holders)}; stop ComfyUI first", file=sys.stderr)
        return 1
    source = Path(manifest["source"])
    if not source.is_dir():
        print(f"recorded source no longer exists: {source}", file=sys.stderr)
        return 1
    _write_override(args.override_file, manifest.get("previous_override", ""))
    print(f"override restored to {manifest.get('previous_override') or '(none: default location)'}.")
    print(f"the relocated copy remains at {current}; changes made there since apply are not copied back.")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("command", choices=("plan", "apply", "rollback"))
    parser.add_argument("--to", type=Path, help="new index directory (plan/apply)")
    parser.add_argument("--override-file", type=Path, default=DEFAULT_OVERRIDE_FILE)
    parser.add_argument("--output-dir", type=Path, help="ComfyUI output directory, for the default location")
    parser.add_argument("--comfy-temp", type=Path, help="ComfyUI temp directory, to flag temporary storage")
    args = parser.parse_args(argv)
    if args.command == "apply" and not args.to:
        parser.error("apply needs --to")
    return {"plan": cmd_plan, "apply": cmd_apply, "rollback": cmd_rollback}[args.command](args)


if __name__ == "__main__":
    raise SystemExit(main())
