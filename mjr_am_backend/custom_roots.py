"""
Custom roots persistence and resolution.

Custom roots allow browsing/staging files from arbitrary folders on disk.
Persistence is stored under the Majoor index directory so it survives restarts
without relying on ComfyUI internal userdata routes.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import sys
import threading
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from uuid import uuid4

from mjr_am_shared.runtime_env import get_env

from .config import INDEX_DIR, OUTPUT_ROOT
from .library_roots import library_root_problem
from .shared import Result, get_logger

logger = get_logger(__name__)

_LOCK = threading.Lock()
_STORE_PATH = Path(INDEX_DIR) / "custom_roots.json"
_USER_STORES_DIR = Path(INDEX_DIR) / "users"
_DEFAULT_MAX_STORE_BYTES = 1024 * 1024  # 1MB
_USER_SEGMENT_RE = re.compile(r"[^A-Za-z0-9._-]+")

# Offline / existence probe cache.  Keyed on normcase(normpath(str(path))).
# Tuple = (exists, is_dir, monotonic_timestamp).
_OFFLINE_LOCK = threading.Lock()
_OFFLINE_CACHE: dict[str, tuple[bool, bool, float]] = {}
try:
    _OFFLINE_TTL = float(get_env("MJR_CUSTOM_ROOT_OFFLINE_TTL", "8.0"))
except Exception as _e:
    logger.debug("MJR_CUSTOM_ROOT_OFFLINE_TTL parse error, using default: %s", _e)
    _OFFLINE_TTL = 8.0
if _OFFLINE_TTL < 0:
    _OFFLINE_TTL = 0.0
try:
    _MAX_STORE_BYTES = int(get_env("MJR_CUSTOM_ROOTS_MAX_BYTES", str(_DEFAULT_MAX_STORE_BYTES)))
except Exception as _e:
    logger.debug("MJR_CUSTOM_ROOTS_MAX_BYTES parse error, using default: %s", _e)
    _MAX_STORE_BYTES = _DEFAULT_MAX_STORE_BYTES
_MAX_STORE_BYTES = max(1024, int(_MAX_STORE_BYTES or _DEFAULT_MAX_STORE_BYTES))


def _utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _effective_user_id(user_id: str | None = None) -> str:
    uid = str(user_id or "").strip()
    if uid:
        return uid
    try:
        from mjr_am_backend.routes.core.security import _current_user_id

        return str(_current_user_id() or "").strip()
    except Exception:
        return ""


def _safe_user_store_segment(user_id: str | None) -> str:
    raw = _effective_user_id(user_id)
    if not raw:
        return ""
    cleaned = _USER_SEGMENT_RE.sub("_", raw).strip("._-")
    if not cleaned:
        cleaned = hashlib.sha256(raw.encode("utf-8", errors="ignore")).hexdigest()[:24]
    if len(cleaned) > 80:
        digest = hashlib.sha256(raw.encode("utf-8", errors="ignore")).hexdigest()[:16]
        cleaned = f"{cleaned[:48]}_{digest}"
    return cleaned


def _store_path_for_user(user_id: str | None = None) -> Path:
    segment = _safe_user_store_segment(user_id)
    if not segment:
        return _STORE_PATH
    return _USER_STORES_DIR / segment / _STORE_PATH.name

def _is_symlink_like(path: Path) -> bool:
    """
    Best-effort detection for symlinks/junctions/reparse points.

    On Windows we also accept other reparse-point flavours (mount points,
    OneDrive placeholders, Dev Drive virtualisation) since any of those can
    redirect access outside the user-declared root.  See FILE_ATTRIBUTE_*
    constants in winnt.h:

      FILE_ATTRIBUTE_REPARSE_POINT          = 0x00000400
      FILE_ATTRIBUTE_OFFLINE                = 0x00001000
      FILE_ATTRIBUTE_RECALL_ON_OPEN         = 0x00040000
      FILE_ATTRIBUTE_RECALL_ON_DATA_ACCESS  = 0x00400000
    """
    try:
        if path.is_symlink():
            return True
    except Exception:
        logger.debug("_is_symlink_like: suppressed exception", exc_info=True)
    try:
        st = path.lstat()
        # Windows: reparse points cover symlinks/junctions + cloud placeholders.
        if sys.platform == "win32" and hasattr(st, "st_file_attributes"):
            attrs = int(getattr(st, "st_file_attributes", 0))
            mask = 0x400 | 0x1000 | 0x40000 | 0x400000
            if attrs & mask:
                return True
    except Exception:
        logger.debug("_is_symlink_like: suppressed exception", exc_info=True)
    # Detect symlink/junction traversal in parent segments.
    # If canonical real path differs from normalized absolute path,
    # a link-like indirection is involved.
    try:
        abs_norm = os.path.normcase(os.path.normpath(os.path.abspath(str(path))))
        real_norm = os.path.normcase(os.path.normpath(os.path.realpath(str(path))))
        if abs_norm and real_norm and abs_norm != real_norm:
            return True
    except Exception:
        logger.debug("_is_symlink_like: suppressed exception", exc_info=True)
    return False


def _path_is_relative_to(path: Path, root: Path) -> bool:
    try:
        if hasattr(path, "is_relative_to"):
            return path.is_relative_to(root)  # type: ignore[attr-defined]
        path.relative_to(root)
        return True
    except Exception:
        return False


def _normalize_dir_path(path: str) -> Path | None:
    if not path or "\x00" in path:
        return None
    try:
        p = Path(path).expanduser()
        allow_symlinks = get_env("MJR_ALLOW_SYMLINKS", "").strip().lower() in ("1", "true", "yes", "on")
        if not allow_symlinks and _is_symlink_like(p):
            return None
        resolved = p.resolve(strict=False)
        return resolved
    except (OSError, RuntimeError, ValueError):
        return None


def _canonical_path_key(path_value: str) -> str:
    """
    Build a normalized path key for duplicate detection across case/format variants.

    Example on Windows:
      D:\\Images == d:\\images == D:/Images
    """
    try:
        expanded = os.path.expanduser(str(path_value or "").strip())
        absolute = os.path.abspath(expanded)
        normalized = os.path.normpath(absolute)
        return os.path.normcase(normalized)
    except Exception:
        return str(path_value or "").strip().lower()


def _read_store(*, user_id: str | None = None) -> dict[str, Any]:
    return _read_store_at(_store_path_for_user(user_id))


def _read_store_at(store_path: Path) -> dict[str, Any]:
    if not store_path.exists():
        return {"version": 1, "roots": []}
    try:
        try:
            if store_path.stat().st_size > _MAX_STORE_BYTES:
                logger.warning("Custom roots store too large, ignoring: %s", store_path)
                return {"version": 1, "roots": []}
        except Exception:
            logger.debug("_read_store: suppressed exception", exc_info=True)
        raw = store_path.read_text(encoding="utf-8")
        data = json.loads(raw) if raw else {}
        if not isinstance(data, dict):
            return {"version": 1, "roots": []}
        roots = data.get("roots")
        if not isinstance(roots, list):
            roots = []
        return {"version": int(data.get("version") or 1), "roots": roots}
    except Exception as exc:
        logger.warning("Failed to read custom roots store: %s", exc)
        return {"version": 1, "roots": []}


def _write_store(data: dict, *, user_id: str | None = None) -> Result[bool]:
    return _write_store_at(_store_path_for_user(user_id), data)


def _write_store_at(store_path: Path, data: dict) -> Result[bool]:
    try:
        store_path.parent.mkdir(parents=True, exist_ok=True)
        # Atomic write to prevent corruption on crash/interruption.
        payload = json.dumps(data, ensure_ascii=False, indent=2)
        tmp = store_path.with_name(store_path.name + f".tmp_{uuid4().hex}")
        tmp.write_text(payload, encoding="utf-8")
        tmp.replace(store_path)
        return Result.Ok(True)
    except Exception as exc:
        logger.warning("Failed to persist custom roots store: %s", exc)
        return Result.Err("STORE_WRITE_FAILED", "Failed to persist custom roots")


def list_custom_roots(*, user_id: str | None = None) -> Result[list[dict[str, Any]]]:
    """List configured custom root directories (id/path/label/created_at)."""
    # Rows written before identity capture are reported as ``legacy`` and need
    # confirmation: a directory existing at the stored path is not evidence that
    # the original drive is mounted (an empty mount point or a different volume
    # also exists). ``adopt_legacy_roots`` adopts them only on positive evidence.
    with _LOCK:
        store = _read_store(user_id=user_id)
        roots = store.get("roots") or []
        cleaned: list[dict[str, Any]] = []
        for r in roots:
            normalized_row = _normalize_custom_root_row(r)
            if normalized_row is None:
                continue
            cleaned.append(normalized_row)
        return Result.Ok(cleaned)


def _normalize_custom_root_row(row: Any) -> dict[str, Any] | None:
    if not isinstance(row, dict):
        return None
    rid = str(row.get("id") or "").strip()
    path = str(row.get("path") or "").strip()
    if not rid or not path:
        return None
    normalized = _normalize_dir_path(path)
    if not normalized:
        return {
            "id": rid,
            "path": path,
            "label": str(row.get("label") or "").strip() or path,
            "created_at": row.get("created_at"),
            "offline": True,
            "invalid": True,
        }
    return _normalized_root_payload(row, rid=rid, normalized=normalized)


def _normalized_root_payload(row: dict[str, Any], *, rid: str, normalized: Path) -> dict[str, Any]:
    exists, is_dir = _path_exists_and_is_dir(normalized)
    offline = not (exists and is_dir)
    current: dict[str, Any] | None = None
    if offline:
        identity_status = IDENTITY_OFFLINE
    else:
        current = _cached_drive_identity(normalized)
        identity_status = compare_drive_identity(row.get("identity"), current)
        if identity_status == IDENTITY_OFFLINE:
            offline = True
    needs_confirmation = identity_status in _BLOCKING_IDENTITY_STATES
    payload: dict[str, Any] = {
        "id": rid,
        "path": str(normalized),
        "label": str(row.get("label") or "").strip() or normalized.name or str(normalized),
        "created_at": row.get("created_at"),
        "offline": bool(offline or needs_confirmation),
        "identity_status": identity_status,
        "needs_confirmation": needs_confirmation,
        # Only a drive that may be confirmed carries a token; a ``changed``
        # drive cannot be confirmed (it would reassign the original index).
        "confirmable": identity_status in _CONFIRMABLE_IDENTITY_STATES,
    }
    if needs_confirmation and current is not None:
        payload["identity_token"] = identity_token(current)
        payload["drive"] = _drive_description(current)
    if row.get("prune_hold"):
        payload["prune_hold"] = True
    return payload


def _path_exists_and_is_dir(path: Path) -> tuple[bool, bool]:
    """
    Existence/dir check with a small TTL cache.

    `list_custom_roots` is called from /list (every grid render) and the
    underlying `Path.exists()` / `is_dir()` syscalls hit the disk for every
    custom root.  When a root points to a slow / disconnected drive (network
    mount, removed USB key) each stat can take several seconds and blocks the
    whole listing.  Cache positive *and* negative results for a few seconds
    so the panel stays responsive — staleness is bounded by `_OFFLINE_TTL`.
    """
    now = time.monotonic()
    key = os.path.normcase(os.path.normpath(str(path)))
    with _OFFLINE_LOCK:
        cached = _OFFLINE_CACHE.get(key)
        if cached and (now - cached[2]) < _OFFLINE_TTL:
            return cached[0], cached[1]
    try:
        exists = path.exists()
        is_dir = path.is_dir() if exists else False
    except Exception:
        exists, is_dir = False, False
    with _OFFLINE_LOCK:
        # Trim cache if it grows beyond a sensible bound — custom roots are
        # typically <50 per user, so 512 leaves headroom for edge cases.
        if len(_OFFLINE_CACHE) > 512:
            _OFFLINE_CACHE.clear()
        _OFFLINE_CACHE[key] = (exists, is_dir, now)
    return exists, is_dir


def invalidate_offline_cache(path: str | Path | None = None) -> None:
    """
    Drop a single entry (or all entries) from the offline cache.  Called by
    the add/remove handlers so freshly-added roots don't pick up a stale
    "missing" entry from a previous probe.
    """
    with _OFFLINE_LOCK:
        if path is None:
            _OFFLINE_CACHE.clear()
            return
        key = os.path.normcase(os.path.normpath(str(path)))
        _OFFLINE_CACHE.pop(key, None)


def add_custom_root(path: str, label: str | None = None, *, user_id: str | None = None) -> Result[dict[str, Any]]:
    """Add a custom root directory, or return the existing one if present."""
    normalized = _normalize_dir_path(path)
    validation = _validate_new_root_path(normalized)
    if validation is not None:
        return validation
    if normalized is None:
        return Result.Err("INVALID_INPUT", "Invalid path")

    payload = _new_root_payload(normalized, label=label)
    resolved = payload["resolved"]
    normalized_key = payload["normalized_key"]
    root_id = payload["root_id"]
    created_at = payload["created_at"]
    safe_label = payload["safe_label"]

    output_root, input_root = _resolve_builtin_roots()
    overlap_err = _check_builtin_root_overlap(normalized, output_root, input_root)
    if overlap_err is not None:
        return overlap_err

    with _LOCK:
        store = _read_store(user_id=user_id)
        roots = store.get("roots") or []
        existing_result = _find_existing_or_overlap_root(
            roots=roots,
            normalized=normalized,
            normalized_key=normalized_key,
            fallback_id=root_id,
            resolved=resolved,
            safe_label=safe_label,
            created_at=created_at,
        )
        if existing_result is not None:
            return existing_result

        new_row = _root_row(root_id, resolved, safe_label, created_at)
        _stamp_identity(new_row, probe_drive_identity(normalized))
        roots.append(new_row)
        store["roots"] = roots
        write_result = _write_store(store, user_id=user_id)
        if not write_result.ok:
            return write_result  # type: ignore[return-value]

    invalidate_offline_cache(resolved)
    invalidate_identity_cache()
    return Result.Ok(_root_row(root_id, resolved, safe_label, created_at))


def _validate_new_root_path(normalized: Path | None) -> Result[dict[str, Any]] | None:
    if not normalized:
        return Result.Err("INVALID_INPUT", "Invalid path")
    if not normalized.exists():
        return Result.Err("DIR_NOT_FOUND", f"Directory not found: {normalized}")
    if not normalized.is_dir():
        return Result.Err("NOT_A_DIRECTORY", f"Not a directory: {normalized}")
    problem = library_root_problem(normalized)
    if problem:
        return Result.Err("FORBIDDEN", problem)
    return None


def _new_root_payload(normalized: Path, *, label: str | None) -> dict[str, str]:
    resolved = str(normalized)
    return {
        "resolved": resolved,
        "normalized_key": _canonical_path_key(resolved),
        "root_id": str(uuid4()),
        "created_at": _utc_now_iso(),
        "safe_label": (label or "").strip() or normalized.name or resolved,
    }


def _root_row(root_id: str, resolved: str, safe_label: str, created_at: str) -> dict[str, Any]:
    return {"id": root_id, "path": resolved, "label": safe_label, "created_at": created_at}


def _resolve_builtin_roots() -> tuple[Path | None, Path | None]:
    output_root: Path | None = None
    input_root: Path | None = None
    try:
        if OUTPUT_ROOT:
            output_root = Path(OUTPUT_ROOT).resolve()
    except Exception:
        output_root = None
    try:
        from mjr_am_backend.adapters.comfy_core import get_input_directory

        input_root = Path(str(get_input_directory() or "")).resolve()
    except Exception:
        input_root = None
    return output_root, input_root


def _check_builtin_root_overlap(
    normalized: Path,
    output_root: Path | None,
    input_root: Path | None,
) -> Result[dict[str, Any]] | None:
    if output_root and (_path_is_relative_to(normalized, output_root) or _path_is_relative_to(output_root, normalized)):
        return Result.Err("OVERLAP", f"Root overlaps with output: {output_root}")
    if input_root and (_path_is_relative_to(normalized, input_root) or _path_is_relative_to(input_root, normalized)):
        return Result.Err("OVERLAP", f"Root overlaps with input: {input_root}")
    return None


def _find_existing_or_overlap_root(
    *,
    roots: list[Any],
    normalized: Path,
    normalized_key: str,
    fallback_id: str,
    resolved: str,
    safe_label: str,
    created_at: str,
) -> Result[dict[str, Any]] | None:
    for root in roots:
        if not isinstance(root, dict):
            continue
        existing_path = root.get("path")
        same_path = existing_path and _canonical_path_key(str(existing_path)) == normalized_key
        if same_path:
            existing_id = str(root.get("id") or "")
            return Result.Ok(
                {
                    "id": existing_id or fallback_id,
                    "path": resolved,
                    "label": str(root.get("label") or safe_label),
                    "created_at": root.get("created_at") or created_at,
                    "already_exists": True,
                }
            )
        overlap = _existing_root_overlap(normalized, existing_path)
        if overlap:
            return Result.Err("OVERLAP", f"Root overlaps with existing: {overlap}")
    return None


def _existing_root_overlap(normalized: Path, existing_path: Any) -> Path | None:
    if not existing_path:
        return None
    try:
        existing_resolved = Path(str(existing_path)).expanduser().resolve(strict=False)
        if _path_is_relative_to(normalized, existing_resolved) or _path_is_relative_to(existing_resolved, normalized):
            return existing_resolved
    except Exception:
        return None
    return None


def remove_custom_root(root_id: str, *, user_id: str | None = None) -> Result[bool]:
    """Remove a custom root by id."""
    rid = str(root_id or "").strip()
    if not rid:
        return Result.Err("INVALID_INPUT", "Missing root_id")

    removed_path: str | None = None
    with _LOCK:
        store = _read_store(user_id=user_id)
        roots = store.get("roots") or []
        kept = []
        for r in roots:
            if isinstance(r, dict) and str(r.get("id") or "") == rid:
                removed_path = str(r.get("path") or "")
                continue
            kept.append(r)
        if len(kept) == len(roots):
            return Result.Err("NOT_FOUND", f"Custom root not found: {rid}")
        store["roots"] = kept
        write_result = _write_store(store, user_id=user_id)
        if not write_result.ok:
            return write_result

    if removed_path:
        invalidate_offline_cache(removed_path)
    return Result.Ok(True)


def resolve_custom_root(root_id: str, *, user_id: str | None = None) -> Result[Path]:
    """Resolve a custom root id to a validated directory path."""
    rid = str(root_id or "").strip()
    if not rid:
        logger.info("resolve_custom_root: missing root_id (user=%r)", user_id)
        return Result.Err("INVALID_INPUT", "Missing root_id")

    roots_result = list_custom_roots(user_id=user_id)
    if not roots_result.ok:
        logger.warning(
            "resolve_custom_root: list failed for rid=%s user=%r code=%s err=%s",
            rid, user_id, roots_result.code, roots_result.error,
        )
        return Result.Err(roots_result.code, roots_result.error or "Failed to list custom roots")
    root_row = _find_custom_root_row_by_id(roots_result.data or [], rid)
    if root_row is not None:
        resolved = _resolve_custom_root_path_from_row(root_row)
        if not resolved.ok:
            # Surfacing the failure (offline / invalid) at warn level lets
            # operators correlate "viewer 404" reports with the actual root
            # state without enabling debug logging.
            logger.warning(
                "resolve_custom_root: rid=%s user=%r code=%s err=%s path=%r",
                rid, user_id, resolved.code, resolved.error, root_row.get("path"),
            )
        return resolved
    logger.info("resolve_custom_root: rid=%s not found (user=%r)", rid, user_id)
    return Result.Err("NOT_FOUND", f"Custom root not found: {rid}")


def _find_custom_root_row_by_id(rows: list[dict[str, Any]], rid: str) -> dict[str, Any] | None:
    for row in rows:
        if str(row.get("id") or "") == rid:
            return row
    return None


def _resolve_custom_root_path_from_row(row: dict[str, Any]) -> Result[Path]:
    if row.get("needs_confirmation"):
        return Result.Err(
            "IDENTITY_UNVERIFIED",
            f"A different or unidentified drive is mounted at {row.get('path')}; confirm it before indexing",
        )
    normalized = _normalize_dir_path(str(row.get("path") or ""))
    if not normalized:
        return Result.Err("INVALID_INPUT", "Invalid stored path")
    try:
        if not normalized.exists() or not normalized.is_dir():
            return Result.Err("OFFLINE", f"Custom root is offline: {normalized}")
    except Exception:
        return Result.Err("OFFLINE", f"Custom root is offline: {normalized}")
    return Result.Ok(normalized)


# ---------------------------------------------------------------------------
# Drive identity (D24)
#
# A registration stores the identity of the volume that held the folder when it
# was added. An existing directory at the same mount path does not prove that
# the original media returned, so rows whose current identity differs or cannot
# be established are reported as needing confirmation and are not resolved,
# scanned or watched until the user confirms them.
# ---------------------------------------------------------------------------

IDENTITY_VERIFIED = "verified"
IDENTITY_LEGACY = "legacy"
IDENTITY_OFFLINE = "offline"
IDENTITY_CHANGED = "changed"
IDENTITY_UNCERTAIN = "uncertain"
_BLOCKING_IDENTITY_STATES = frozenset({IDENTITY_CHANGED, IDENTITY_UNCERTAIN, IDENTITY_LEGACY})
# A ``changed`` drive is positively different from the registered one. Confirming
# it in place would reassign the folder's index (ratings, tags, collections) to
# another volume and let a scan prune the originals, so it is never confirmable.
_CONFIRMABLE_IDENTITY_STATES = frozenset({IDENTITY_UNCERTAIN, IDENTITY_LEGACY})

# Filesystems whose non-root inode numbers are not stable across mounts (Linux
# exfat/vfat derive them from iunique(); FUSE block filesystems may too). For
# them the folder is identified by its path relative to the mount point.
_UNSTABLE_INODE_FS = frozenset({"exfat", "vfat", "msdos", "fat", "umsdos", "fuseblk", "fuse.exfat", "fuse.exfat-fuse"})
# Network and FUSE filesystems carry no UUID and usually get a new device
# number on each mount; their mount source (server:/export, //host/share)
# identifies them instead.
_NETWORK_FS_PREFIXES = ("nfs", "cifs", "smb", "fuse.sshfs", "fuse.rclone", "9p", "afs", "ceph", "glusterfs")

_MOUNTINFO_PATH = Path("/proc/self/mountinfo")
_BY_UUID_DIR = Path("/dev/disk/by-uuid")


def _decode_mountinfo_field(value: str) -> str:
    # mountinfo escapes space, tab, newline and backslash as octal sequences.
    return re.sub(r"\\([0-7]{3})", lambda m: chr(int(m.group(1), 8)), value)


def _mount_for_device(path: Path, dev: int) -> tuple[str, str, str]:
    """Return (mount_point, fs_type, source) for the mount holding *path*."""
    try:
        text = _MOUNTINFO_PATH.read_text(encoding="utf-8", errors="replace")
    except Exception:
        return "", "", ""
    want = f"{os.major(dev)}:{os.minor(dev)}" if hasattr(os, "major") else ""
    best: tuple[str, str, str] = ("", "", "")
    fallback: tuple[str, str, str] = ("", "", "")
    path_text = str(path)
    for line in text.splitlines():
        left, sep, right = line.partition(" - ")
        if not sep:
            continue
        fields = left.split()
        tail = right.split()
        if len(fields) < 5 or len(tail) < 2:
            continue
        mount_point = _decode_mountinfo_field(fields[4])
        inside = path_text == mount_point or path_text.startswith(mount_point.rstrip("/") + "/")
        if not inside:
            continue
        entry = (mount_point, tail[0], _decode_mountinfo_field(tail[1]))
        if len(mount_point) >= len(fallback[0]):
            fallback = entry
        if (not want or fields[2] == want) and len(mount_point) >= len(best[0]):
            best = entry
    # Nested btrfs subvolumes report an st_dev that no mountinfo line carries.
    return best if best[0] else fallback


def _fs_uuid_for_source(source: str) -> str:
    if not source.startswith("/dev/"):
        return ""
    try:
        target = os.path.realpath(source)
        for entry in _BY_UUID_DIR.iterdir():
            if os.path.realpath(str(entry)) == target:
                return entry.name
    except Exception:
        return ""
    return ""


_IDENTITY_LOCK = threading.Lock()
_IDENTITY_CACHE: dict[str, tuple[dict[str, Any] | None, float]] = {}


def invalidate_identity_cache() -> None:
    with _IDENTITY_LOCK:
        _IDENTITY_CACHE.clear()


def _cached_drive_identity(path: Path) -> dict[str, Any] | None:
    now = time.monotonic()
    key = os.path.normcase(os.path.normpath(str(path)))
    with _IDENTITY_LOCK:
        cached = _IDENTITY_CACHE.get(key)
        if cached and (now - cached[1]) < _OFFLINE_TTL:
            return cached[0]
    identity = probe_drive_identity(path)
    with _IDENTITY_LOCK:
        if len(_IDENTITY_CACHE) > 512:
            _IDENTITY_CACHE.clear()
        _IDENTITY_CACHE[key] = (identity, now)
    return identity


def probe_drive_identity(path: str | Path) -> dict[str, Any] | None:
    """Best-effort identity of the volume holding *path*, or None when absent.

    ``fs_uuid`` is the stable key where the platform exposes it (Linux block
    devices). ``dev``/``ino`` identify the mounted filesystem and the folder
    inode; on Windows ``st_dev`` is the volume serial number.
    """
    try:
        p = Path(path)
        st = p.stat()
    except Exception:
        return None
    if not p.is_dir():
        return None
    mount_point, fs_type, source = ("", "", "")
    if sys.platform.startswith("linux"):
        mount_point, fs_type, source = _mount_for_device(p, st.st_dev)
    rel_path = ""
    if mount_point:
        try:
            rel_path = Path(os.path.relpath(str(p), mount_point)).as_posix()
        except ValueError:
            rel_path = ""
    return {
        "fs_uuid": _fs_uuid_for_source(source) if source else "",
        "dev": int(st.st_dev),
        "ino": int(st.st_ino),
        "mount_point": mount_point,
        "rel_path": rel_path,
        "fs_type": fs_type,
        "source": source,
    }


def _fs_has_unstable_inodes(fs_type: str) -> bool:
    return str(fs_type or "").strip().lower() in _UNSTABLE_INODE_FS


def _is_network_fs(fs_type: str) -> bool:
    value = str(fs_type or "").strip().lower()
    return any(value == prefix or value.startswith(prefix) for prefix in _NETWORK_FS_PREFIXES)


def identity_token(identity: dict[str, Any] | None) -> str:
    """Short fingerprint of a probed identity, echoed back by a confirmation."""
    if not isinstance(identity, dict):
        return ""
    fields = {k: identity.get(k) for k in ("fs_uuid", "dev", "ino", "mount_point", "rel_path", "fs_type", "source")}
    return hashlib.sha256(json.dumps(fields, sort_keys=True, default=str).encode("utf-8")).hexdigest()[:24]


def _drive_description(identity: dict[str, Any]) -> dict[str, str]:
    return {k: str(identity.get(k) or "") for k in ("fs_uuid", "fs_type", "source", "mount_point")}


def compare_drive_identity(stored: Any, current: dict[str, Any] | None) -> str:
    """Classify a stored identity against the current probe.

    verified  - same filesystem (UUID, or device number when no UUID exists) and same folder inode
    changed   - a different filesystem or a recreated folder is mounted at the path
    uncertain - the evidence cannot decide (for example no UUID is readable now)
    legacy    - the registration predates identity capture
    offline   - nothing is mounted at the path
    """
    if current is None:
        return IDENTITY_OFFLINE
    if not isinstance(stored, dict) or not stored:
        return IDENTITY_LEGACY
    stored_uuid = str(stored.get("fs_uuid") or "")
    current_uuid = str(current.get("fs_uuid") or "")
    same_ino = _int_or(stored.get("ino"), -1) == _int_or(current.get("ino"), -2)
    same_dev = _int_or(stored.get("dev"), -1) == _int_or(current.get("dev"), -2)
    same_folder = _same_folder(stored, current, same_ino=same_ino)
    if stored_uuid:
        if not current_uuid:
            return IDENTITY_UNCERTAIN
        return IDENTITY_VERIFIED if stored_uuid == current_uuid and same_folder else IDENTITY_CHANGED
    if current_uuid:
        # Registered on a filesystem without a UUID; a UUID-bearing volume is there now.
        return IDENTITY_CHANGED
    if same_dev:
        return IDENTITY_VERIFIED if same_folder else IDENTITY_CHANGED
    if _same_network_source(stored, current) and same_folder:
        return IDENTITY_VERIFIED
    # Device numbers of UUID-less filesystems may shift between boots.
    return IDENTITY_UNCERTAIN


def _int_or(value: Any, default: int) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def _same_folder(stored: dict[str, Any], current: dict[str, Any], *, same_ino: bool) -> bool:
    """Is the registered folder the one probed now, on the same filesystem?"""
    fs_type = str(current.get("fs_type") or stored.get("fs_type") or "")
    if not _fs_has_unstable_inodes(fs_type):
        return same_ino
    stored_rel = str(stored.get("rel_path") or "")
    current_rel = str(current.get("rel_path") or "")
    if stored_rel and current_rel:
        return stored_rel == current_rel
    # Identity captured before rel_path existed: the UUID (or device) match
    # plus the unchanged registered path is the available evidence.
    return True


def _same_network_source(stored: dict[str, Any], current: dict[str, Any]) -> bool:
    fs_type = str(current.get("fs_type") or "")
    source = str(current.get("source") or "")
    if not fs_type or not source or not _is_network_fs(fs_type):
        return False
    return fs_type == str(stored.get("fs_type") or "") and source == str(stored.get("source") or "")


def _stamp_identity(row: dict[str, Any], identity: dict[str, Any] | None) -> None:
    if identity is not None:
        row["identity"] = dict(identity, captured_at=_utc_now_iso())


def _directory_is_empty(path: Path) -> bool:
    try:
        with os.scandir(path) as entries:
            return next(entries, None) is None
    except OSError:
        return True


def confirm_custom_root_identity(
    root_id: str,
    *,
    prior_max_id: int | None = None,
    expected_token: str | None = None,
    expected_status: str | None = None,
    user_id: str | None = None,
) -> Result[dict[str, Any]]:
    """Accept the drive now mounted at a root's path as its identity (D24).

    The confirmation is bound to what the user was shown: ``expected_token``
    must match a fresh probe and ``expected_status`` the current state, so a
    drive swapped between the prompt and the click is refused. A ``changed``
    drive (positively different from the registered one) is never accepted in
    place, and an empty folder (typically a bare mount point) is never adopted.
    The original index rows are kept: after a confirmation the root is put on a
    prune hold, so no scan deletes rows for files missing from this drive
    until the registered files are seen again.
    """
    rid = str(root_id or "").strip()
    if not rid:
        return Result.Err("INVALID_INPUT", "Missing root_id")
    token = str(expected_token or "").strip()
    if not token:
        return Result.Err("INVALID_INPUT", "Confirmation must name the drive that was shown")
    with _LOCK:
        store = _read_store(user_id=user_id)
        roots = store.get("roots") or []
        for row in roots:
            if not isinstance(row, dict) or str(row.get("id") or "") != rid:
                continue
            return _confirm_row(
                store, row, token=token, expected_status=expected_status, user_id=user_id, prior_max_id=prior_max_id
            )
    return Result.Err("NOT_FOUND", f"Custom root not found: {rid}")


def _confirm_row(
    store: dict[str, Any],
    row: dict[str, Any],
    *,
    token: str,
    prior_max_id: int | None,
    expected_status: str | None,
    user_id: str | None,
) -> Result[dict[str, Any]]:
    normalized = _normalize_dir_path(str(row.get("path") or ""))
    identity = probe_drive_identity(normalized) if normalized else None
    if identity is None or normalized is None:
        return Result.Err("OFFLINE", f"Custom root is offline: {row.get('path')}")
    status = compare_drive_identity(row.get("identity"), identity)
    if status == IDENTITY_VERIFIED:
        invalidate_identity_cache()
        return Result.Ok(_normalize_custom_root_row(row) or {})
    if status == IDENTITY_CHANGED:
        return Result.Err(
            "IDENTITY_CHANGED",
            (
                f"A different drive is mounted at {normalized}. The folder's index entries, ratings and tags "
                "are kept for the original drive. Reconnect the original drive, or remove this folder and add "
                "it again to index the new drive."
            ),
        )
    if identity_token(identity) != token or (expected_status and expected_status != status):
        return Result.Err("IDENTITY_MOVED", "The drive at this folder changed after it was shown; check it again")
    if _directory_is_empty(normalized):
        return Result.Err(
            "EMPTY_FOLDER",
            f"{normalized} is empty; it may be a mount point without its drive. Nothing was confirmed.",
        )
    previous = row.get("identity")
    _stamp_identity(row, identity)
    row["prune_hold"] = {
        "prior_max_id": prior_max_id,
        "since": _utc_now_iso(),
        "reason": status,
        "previous_identity": previous if isinstance(previous, dict) else None,
    }
    write_result = _write_store(store, user_id=user_id)
    if not write_result.ok:
        return write_result  # type: ignore[return-value]
    invalidate_offline_cache(str(normalized))
    invalidate_identity_cache()
    return Result.Ok(_normalize_custom_root_row(row) or {})


# ---------------------------------------------------------------------------
# Legacy adoption and prune policy (D24: keep the original index on mismatch)
# ---------------------------------------------------------------------------

EVIDENCE_MATCH = "match"
EVIDENCE_NONE = "none"
EVIDENCE_MISMATCH = "mismatch"
_EVIDENCE_SAMPLE = 25


def classify_sample_evidence(root: Path, filepaths: list[str]) -> str:
    """Judge whether indexed files of a root are present under *root* now.

    ``match`` needs at least one sampled file present and at least half of
    the sample present; an empty folder never matches.
    """
    sample = [fp for fp in filepaths if fp][:_EVIDENCE_SAMPLE]
    if not sample:
        return EVIDENCE_NONE
    if _directory_is_empty(root):
        return EVIDENCE_MISMATCH
    root_key = _canonical_path_key(str(root)).rstrip(os.sep) + os.sep
    present = 0
    for fp in sample:
        if not _canonical_path_key(fp).startswith(root_key):
            continue
        try:
            os.stat(fp)
            present += 1
        except OSError:
            continue
    return EVIDENCE_MATCH if present and present * 2 >= len(sample) else EVIDENCE_MISMATCH


def adopt_legacy_roots(
    sample_fn: Any,
    *,
    user_id: str | None = None,
) -> Result[list[str]]:
    """Adopt pre-identity rows whose indexed files are present on the drive now.

    ``sample_fn(root_id)`` returns indexed file paths for that root (newest
    first). Rows without evidence stay ``legacy`` and need confirmation.
    """
    candidates: list[tuple[str, Path]] = []
    with _LOCK:
        for row in _read_store(user_id=user_id).get("roots") or []:
            if not isinstance(row, dict) or isinstance(row.get("identity"), dict) and row.get("identity"):
                continue
            normalized = _normalize_dir_path(str(row.get("path") or ""))
            if normalized is not None and str(row.get("id") or ""):
                candidates.append((str(row.get("id")), normalized))
    evidence: dict[str, Path] = {}
    for rid, path in candidates:
        try:
            paths = [str(p) for p in (sample_fn(rid) or [])]
        except Exception:
            logger.debug("adopt_legacy_roots: sample failed for %s", rid, exc_info=True)
            continue
        if classify_sample_evidence(path, paths) == EVIDENCE_MATCH:
            evidence[rid] = path
    if not evidence:
        return Result.Ok([])
    adopted: list[str] = []
    with _LOCK:
        store = _read_store(user_id=user_id)
        for row in store.get("roots") or []:
            if not isinstance(row, dict):
                continue
            rid = str(row.get("id") or "")
            path = evidence.get(rid)
            if path is None or (isinstance(row.get("identity"), dict) and row.get("identity")):
                continue
            identity = probe_drive_identity(path)
            if identity is None:
                continue
            _stamp_identity(row, identity)
            adopted.append(rid)
        if adopted:
            write_result = _write_store(store, user_id=user_id)
            if not write_result.ok:
                return write_result  # type: ignore[return-value]
    if adopted:
        invalidate_identity_cache()
    return Result.Ok(adopted)


PRUNE_ALLOW = "allow"
PRUNE_HOLD = "hold"
PRUNE_BLOCK = "block"


def _store_paths() -> list[Path]:
    paths = [_STORE_PATH]
    try:
        if _USER_STORES_DIR.is_dir():
            paths.extend(sorted(_USER_STORES_DIR.glob(f"*/{_STORE_PATH.name}")))
    except OSError:
        logger.debug("_store_paths: suppressed exception", exc_info=True)
    return paths


def _find_raw_row(root_id: str) -> tuple[Path, dict[str, Any], dict[str, Any]] | None:
    for store_path in _store_paths():
        store = _read_store_at(store_path)
        for row in store.get("roots") or []:
            if isinstance(row, dict) and str(row.get("id") or "") == root_id:
                return store_path, store, row
    return None


def custom_root_prune_policy(root_id: str | None) -> str:
    """May a scan of this custom root delete index rows for missing files?

    ``block`` unless the registered drive is verified now; ``hold`` after an
    unverified drive was confirmed, until the registered files are seen again.
    """
    rid = str(root_id or "").strip()
    if not rid:
        return PRUNE_BLOCK
    with _LOCK:
        found = _find_raw_row(rid)
    if found is None:
        return PRUNE_BLOCK
    _store_path, _store, row = found
    normalized = _normalize_dir_path(str(row.get("path") or ""))
    current = probe_drive_identity(normalized) if normalized else None
    if compare_drive_identity(row.get("identity"), current) != IDENTITY_VERIFIED:
        return PRUNE_BLOCK
    return PRUNE_HOLD if row.get("prune_hold") else PRUNE_ALLOW


def release_prune_hold(root_id: str, *, present_ids: set[int] | None = None,
                       missing_ids: set[int] | None = None) -> bool:
    """Clear a root's prune hold once its registered files were seen again."""
    rid = str(root_id or "").strip()
    with _LOCK:
        found = _find_raw_row(rid) if rid else None
        if found is None:
            return False
        store_path, store, row = found
        if present_ids is not None:
            cutoff = (row.get("prune_hold") or {}).get("prior_max_id")
            # Older holds without a watermark must stay in place.
            if type(cutoff) is not int or cutoff < 0:
                return False
            seen = sum(0 < key <= cutoff for key in present_ids)
            missing = sum(0 < key <= cutoff for key in missing_ids or ())
            if cutoff and (not seen or seen < missing):
                return False
        if not row.pop("prune_hold", None):
            return False
        return bool(_write_store_at(store_path, store).ok)


# ---------------------------------------------------------------------------
# Batch validation and registration (D23)
# ---------------------------------------------------------------------------

CANDIDATE_OK = "ok"


def _candidate_items(items: Any) -> list[dict[str, str]]:
    out: list[dict[str, str]] = []
    if not isinstance(items, list):
        return out
    for item in items[:200]:
        if isinstance(item, str):
            out.append({"path": item.strip(), "label": ""})
        elif isinstance(item, dict):
            out.append(
                {
                    "path": str(item.get("path") or "").strip(),
                    "label": str(item.get("label") or "").strip(),
                }
            )
    return out


def validate_custom_root_candidates(items: Any, *, user_id: str | None = None) -> Result[list[dict[str, Any]]]:
    """Classify each candidate folder without changing any state."""
    candidates = _candidate_items(items)
    output_root, input_root = _resolve_builtin_roots()
    with _LOCK:
        existing = [r for r in (_read_store(user_id=user_id).get("roots") or []) if isinstance(r, dict)]
    return Result.Ok(_classify_candidates(candidates, existing, output_root, input_root))


def _classify_candidates(
    candidates: list[dict[str, str]],
    existing: list[dict[str, Any]],
    output_root: Path | None,
    input_root: Path | None,
) -> list[dict[str, Any]]:
    results: list[dict[str, Any]] = []
    accepted: list[tuple[int, Path]] = []
    for index, cand in enumerate(candidates):
        row = _classify_one_candidate(cand, existing, output_root, input_root)
        row["index"] = index
        if row["status"] == CANDIDATE_OK:
            normalized = Path(row["path"])
            for prior_index, prior in accepted:
                if _canonical_path_key(str(prior)) == _canonical_path_key(str(normalized)):
                    row.update(status="duplicate_in_selection", message=f"Same folder as entry {prior_index + 1}")
                    break
                if _path_is_relative_to(normalized, prior) or _path_is_relative_to(prior, normalized):
                    row.update(status="overlap_in_selection", message=f"Overlaps entry {prior_index + 1}: {prior}")
                    break
            else:
                accepted.append((index, normalized))
        results.append(row)
    return results


def _classify_one_candidate(
    cand: dict[str, str],
    existing: list[dict[str, Any]],
    output_root: Path | None,
    input_root: Path | None,
) -> dict[str, Any]:
    raw = cand.get("path") or ""
    base = {"input": raw, "path": raw, "label": cand.get("label") or ""}
    if not raw:
        return dict(base, status="invalid", message="Empty path")
    if not os.path.isabs(os.path.expanduser(raw)):
        return dict(base, status="invalid", message="Use an absolute path")
    normalized = _normalize_dir_path(raw)
    if normalized is None:
        return dict(base, status="invalid", message="Invalid path or symlinked folder")
    base["path"] = str(normalized)
    base["label"] = base["label"] or normalized.name or str(normalized)
    validation = _validate_new_root_path(normalized)
    if validation is not None:
        status = {"DIR_NOT_FOUND": "not_found", "NOT_A_DIRECTORY": "not_a_directory"}.get(
            str(validation.code), "invalid"
        )
        return dict(base, status=status, message=validation.error)
    builtin = _check_builtin_root_overlap(normalized, output_root, input_root)
    if builtin is not None:
        return dict(base, status="overlap_builtin", message=builtin.error)
    key = _canonical_path_key(str(normalized))
    for root in existing:
        existing_path = root.get("path")
        if existing_path and _canonical_path_key(str(existing_path)) == key:
            return dict(
                base,
                status="already_registered",
                message="Already indexed",
                existing_id=str(root.get("id") or ""),
            )
        overlap = _existing_root_overlap(normalized, existing_path)
        if overlap:
            return dict(base, status="overlap_existing", message=f"Overlaps indexed folder: {overlap}")
    return dict(base, status=CANDIDATE_OK, message="")


def add_custom_roots_batch(items: Any, *, user_id: str | None = None) -> Result[dict[str, Any]]:
    """Revalidate candidates and register every valid one in a single store write."""
    candidates = _candidate_items(items)
    if not candidates:
        return Result.Err("INVALID_INPUT", "No folders supplied")
    output_root, input_root = _resolve_builtin_roots()
    added: list[dict[str, Any]] = []
    with _LOCK:
        store = _read_store(user_id=user_id)
        roots = store.get("roots") or []
        existing = [r for r in roots if isinstance(r, dict)]
        results = _classify_candidates(candidates, existing, output_root, input_root)
        for row in results:
            if row["status"] != CANDIDATE_OK:
                continue
            payload = _new_root_payload(Path(row["path"]), label=row.get("label") or None)
            new_row = _root_row(payload["root_id"], payload["resolved"], payload["safe_label"], payload["created_at"])
            _stamp_identity(new_row, probe_drive_identity(payload["resolved"]))
            roots.append(new_row)
            row["status"] = "added"
            row["id"] = new_row["id"]
            added.append(new_row)
        if added:
            store["roots"] = roots
            write_result = _write_store(store, user_id=user_id)
            if not write_result.ok:
                return write_result  # type: ignore[return-value]
    for row in added:
        invalidate_offline_cache(row["path"])
    if added:
        invalidate_identity_cache()
    return Result.Ok({"results": results, "added": [_public_row(r) for r in added]})


def _public_row(row: dict[str, Any]) -> dict[str, Any]:
    return {k: row[k] for k in ("id", "path", "label", "created_at") if k in row}


# ---------------------------------------------------------------------------
# Storage location checks (D24: keep the index outside temporary storage)
# ---------------------------------------------------------------------------


def _comfy_temp_directory() -> Path | None:
    try:
        import folder_paths  # type: ignore

        temp = folder_paths.get_temp_directory()
        return Path(str(temp)).resolve(strict=False) if temp else None
    except Exception:
        return None


def storage_location_warnings(index_dir: str | Path | None = None) -> list[dict[str, str]]:
    """Report index/registration storage that lives in temporary locations."""
    warnings: list[dict[str, str]] = []
    try:
        target = Path(str(index_dir or INDEX_DIR)).resolve(strict=False)
    except Exception:
        return warnings
    temp_roots: list[tuple[str, Path]] = []
    comfy_temp = _comfy_temp_directory()
    if comfy_temp is not None:
        temp_roots.append(("comfy_temp", comfy_temp))
    for env_name in ("TMPDIR", "TEMP", "TMP"):
        value = os.environ.get(env_name)
        if value:
            temp_roots.append(("system_temp", Path(value).resolve(strict=False)))
    import tempfile

    temp_roots.append(("system_temp", Path(tempfile.gettempdir()).resolve(strict=False)))
    for kind, root in temp_roots:
        if _path_is_relative_to(target, root):
            warnings.append(
                {
                    "code": "INDEX_IN_TEMP",
                    "kind": kind,
                    "path": str(target),
                    "temp_root": str(root),
                    "message": (
                        f"The Majoor index and indexed-folder registrations are stored in temporary "
                        f"storage ({root}). Move the index directory to persistent storage."
                    ),
                }
            )
            break
    return warnings
