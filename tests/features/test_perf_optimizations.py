"""Regression tests for backend performance optimizations."""

from __future__ import annotations

import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pytest
from aiohttp import web
from aiohttp.test_utils import make_mocked_request
from mjr_am_backend.features.index import searcher as searcher_mod
from mjr_am_backend.features.metadata import thumbnail_cache as thumb_mod
from mjr_am_backend.routes.handlers import viewer as viewer_mod
from mjr_am_backend.shared import Result


class _CaptureDB:
    def __init__(self, rows=None):
        self.calls: list[tuple[str, tuple]] = []
        self._rows = rows if rows is not None else []

    async def aquery(self, sql, params=()):
        self.calls.append((sql, tuple(params)))
        return Result.Ok(self._rows)


def test_source_filter_uses_indexable_equality():
    clauses, params = searcher_mod._build_filter_clauses({"source": "OUTPUT"})
    assert "AND a.source = ?" in clauses
    assert all("LOWER(a.source)" not in c for c in clauses)
    assert params == ["output"]


def test_positive_prompt_extract_prefers_denormalized_column():
    expr = searcher_mod._safe_positive_prompt_extract(250)
    denorm_idx = expr.index("m.positive_prompt")
    json_idx = expr.index("json_extract")
    assert denorm_idx < json_idx
    assert "INSTR(" in expr


@pytest.mark.asyncio
async def test_get_asset_filepath_queries_assets_pk_only():
    db = _CaptureDB(rows=[{"filepath": "/tmp/example.png"}])
    s = searcher_mod.IndexSearcher(db)
    res = await s.get_asset_filepath(42)
    assert res.ok
    assert res.data == "/tmp/example.png"
    assert len(db.calls) == 1
    sql, params = db.calls[0]
    assert "FROM assets" in sql
    assert "asset_metadata" not in sql
    assert "metadata_raw" not in sql
    assert params == (42,)


@pytest.mark.asyncio
async def test_viewer_asset_uses_fast_filepath_lookup(monkeypatch, tmp_path: Path):
    image = tmp_path / "fast.png"
    image.write_bytes(b"\x89PNG\r\n\x1a\n")

    calls = {"filepath": 0, "full": 0}

    class _FastIndex:
        async def get_asset_filepath(self, asset_id: int):
            calls["filepath"] += 1
            assert asset_id == 99
            return Result.Ok(str(image))

        async def get_asset(self, asset_id: int):
            calls["full"] += 1
            raise AssertionError("viewer_asset should not call full get_asset when get_asset_filepath exists")

    async def _require_services():
        return {"index": _FastIndex()}, None

    monkeypatch.setattr(viewer_mod, "_require_services", _require_services)
    monkeypatch.setattr(viewer_mod, "_is_path_allowed", lambda _p, *, must_exist=False: _p == image)

    app = web.Application()
    routes = web.RouteTableDef()
    viewer_mod.register_viewer_routes(routes)
    app.add_routes(routes)

    req = make_mocked_request("GET", "/mjr/am/viewer/asset/99", app=app, match_info={"asset_id": "99"})
    resp = await (await app.router.resolve(req)).handler(req)
    assert isinstance(resp, web.FileResponse)
    assert calls["filepath"] == 1
    assert calls["full"] == 0


def test_thumbnail_singleflight_deduplicates_concurrent_misses(monkeypatch, tmp_path: Path):
    cache_dir = tmp_path / "thumbs"
    cache_dir.mkdir()
    src = tmp_path / "sample.png"
    src.write_bytes(b"\x89PNG\r\n\x1a\n")

    monkeypatch.setattr(thumb_mod, "thumbnail_cache_dir", lambda: cache_dir)
    monkeypatch.setattr(thumb_mod, "_maybe_schedule_gc", lambda: None)

    gen_calls = 0
    gen_lock = threading.Lock()
    entered = threading.Event()
    release = threading.Event()

    def _fake_generate(_source: Path, target: Path, _size: int) -> bool:
        nonlocal gen_calls
        with gen_lock:
            gen_calls += 1
        entered.set()
        release.wait(timeout=2.0)
        target.write_bytes(b"\xff\xd8\xff\xd9")
        return True

    monkeypatch.setattr(thumb_mod, "_generate_image_thumb", _fake_generate)

    results: list[Result] = []
    errors: list[Exception] = []

    def _worker():
        try:
            results.append(thumb_mod.get_or_create_thumbnail(str(src), size=256))
        except Exception as exc:
            errors.append(exc)

    t1 = threading.Thread(target=_worker)
    t2 = threading.Thread(target=_worker)
    t1.start()
    assert entered.wait(timeout=2.0)
    t2.start()
    time.sleep(0.05)
    release.set()
    t1.join(timeout=2.0)
    t2.join(timeout=2.0)

    assert not errors
    assert len(results) == 2
    assert all(r.ok for r in results)
    assert gen_calls == 1
    assert sorted((r.data or {})["cache"] for r in results) == ["hit", "miss"]


def test_thumbnail_gc_scheduling_is_throttled(monkeypatch):
    spawned: list[object] = []

    class _FakeThread:
        def __init__(self, target=None, daemon=None):
            self.target = target
            self.daemon = daemon

        def start(self):
            spawned.append(self.target)

    monkeypatch.setattr(thumb_mod.threading, "Thread", _FakeThread)
    monkeypatch.setattr(thumb_mod, "_gc_last_scheduled_at", 0.0)
    thumb_mod._gc_running.clear()

    thumb_mod._maybe_schedule_gc()
    thumb_mod._maybe_schedule_gc()
    thumb_mod._maybe_schedule_gc()

    assert len(spawned) == 1


def test_thumbnail_executor_is_bounded():
    executor = thumb_mod.get_thumbnail_executor()
    assert isinstance(executor, ThreadPoolExecutor)
    assert 2 <= executor._max_workers <= 4


@pytest.mark.asyncio
async def test_index_service_search_scoped_forwards_cursor():
    from mjr_am_backend.features.index.service import IndexService

    captured: dict[str, object] = {}

    class _FakeSearcher:
        async def search_scoped(
            self,
            query,
            roots,
            limit=50,
            offset=0,
            filters=None,
            include_total=False,
            sort=None,
            cursor=None,
        ):
            captured.update(
                {
                    "query": query,
                    "roots": roots,
                    "limit": limit,
                    "offset": offset,
                    "sort": sort,
                    "cursor": cursor,
                }
            )
            return Result.Ok({"assets": [], "next_cursor": "tok-2"})

    svc = IndexService.__new__(IndexService)
    svc.searcher = _FakeSearcher()  # type: ignore[assignment]
    res = await svc.search_scoped(
        "*",
        roots=["/tmp/out"],
        limit=20,
        offset=0,
        sort="mtime_desc",
        cursor="tok-1",
    )
    assert res.ok
    assert captured["cursor"] == "tok-1"
    assert captured["offset"] == 0
