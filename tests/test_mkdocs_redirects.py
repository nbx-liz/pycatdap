"""Tests for ``scripts/mkdocs_redirects.py``."""

from __future__ import annotations

import importlib.util
from pathlib import Path
from types import ModuleType
from typing import Any

import pytest

SCRIPT = Path(__file__).parents[1] / "scripts" / "mkdocs_redirects.py"


def _load() -> ModuleType:
    spec = importlib.util.spec_from_file_location("mkdocs_redirects", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def _config(site: Path) -> dict[str, Any]:
    return {"site_dir": str(site), "extra": {"redirects": {"old/page": "new/page"}}}


def test_the_old_address_leads_to_the_new_page(tmp_path: Path) -> None:
    _load().on_post_build(_config(tmp_path))
    html = (tmp_path / "old" / "page" / "index.html").read_text(encoding="utf-8")
    assert 'content="0; url=../../new/page/"' in html
    assert 'href="../../new/page/"' in html


def test_a_page_is_never_overwritten(tmp_path: Path) -> None:
    page = tmp_path / "old" / "page" / "index.html"
    page.parent.mkdir(parents=True)
    page.write_text("a real page", encoding="utf-8")
    with pytest.raises(ValueError, match="old/page"):
        _load().on_post_build(_config(tmp_path))
    assert page.read_text(encoding="utf-8") == "a real page"


def test_a_site_without_redirects_is_unchanged(tmp_path: Path) -> None:
    _load().on_post_build({"site_dir": str(tmp_path), "extra": {}})
    assert list(tmp_path.iterdir()) == []
