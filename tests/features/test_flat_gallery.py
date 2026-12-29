import pytest
from mjr_am_backend.features.browser.service import list_filesystem_browser_entries
from mjr_am_backend.routes.handlers.filesystem import _list_filesystem_assets


@pytest.fixture
def tree(tmp_path):
    for file in ("ref/a.png", "ref/two/a.png", "ref/two/three/b.mp4", "ref/two/three/z.wav",
                 "ref/notes.txt", "ref/.hidden/no.png", "reference/not-in-ref.png"):
        path = tmp_path / file
        path.parent.mkdir(parents=True, exist_ok=True)
        path.touch()
    (tmp_path / "ref/link").symlink_to(tmp_path / "reference", target_is_directory=True)
    (tmp_path / "ref/cycle").symlink_to(tmp_path / "ref", target_is_directory=True)
    (tmp_path / "ref/fake.png").symlink_to(tmp_path / "reference/not-in-ref.png")
    return tmp_path


@pytest.mark.parametrize("scope", ["input", "output", "custom"])
async def test_flat_gallery_pages(tree, scope):
    async def page(offset, **filters):
        result = await _list_filesystem_assets(tree, "ref", "*", 2, offset, scope,
            root_id="test" if scope == "custom" else None, filters={"flat": True, **filters}, sort="name_asc")
        assert result.ok
        return result.data

    first = await page(0)
    assert first["total"] == 4
    assert [x["subfolder"] for x in first["assets"]] == ["ref", "ref/two"]
    assert [x["filename"] for x in (await page(2))["assets"]] == ["b.mp4", "z.wav"]
    assert (await page(0, kind="video"))["total"] == 1
    assert (await page(0, flat_exclude=str(tree / "ref/two")))["total"] == 1
    (tree / "ref/two/new.jpg").touch()
    assert (await page(0))["total"] == 5


def test_flat_absolute_browser(tree, monkeypatch):
    monkeypatch.setattr("mjr_am_backend.features.browser.service._is_path_allowed_custom", lambda path: path == tree / "ref")
    folder = str(tree / "ref")
    normal = list_filesystem_browser_entries(folder, "*", 20, 0)
    assert any(a["kind"] == "folder" for a in normal.data["assets"])
    flat = list_filesystem_browser_entries(folder, "*", 20, 0, flat=True)
    assert len(flat.data["assets"]) == 4
    assert not any(a["kind"] == "folder" for a in flat.data["assets"])
    filtered = list_filesystem_browser_entries(folder, "b.mp4", 20, 0, flat=True)
    assert [a["subfolder"] for a in filtered.data["assets"]] == [str(tree / "ref/two/three")]
