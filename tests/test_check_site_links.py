"""Tests for ``scripts/check_site_links.py``."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).parents[1] / "scripts" / "check_site_links.py"


def _run(site: Path, *addresses: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(SCRIPT), str(site), *map(str, addresses)],
        capture_output=True,
        text=True,
        check=False,
    )


def _site(root: Path, link: str) -> Path:
    for name, body in (
        ("a", f'<p><a class="x" href="{link}">link</a></p>'),
        ("b c", "<p>target</p>"),
    ):
        (root / name).mkdir()
        (root / name / "index.html").write_text(body, encoding="utf-8")
    return root


@pytest.mark.parametrize(
    "link",
    [
        "../b%20c/",
        "../b%20c/index.html#part",
        "absent/../../b%20c/index.html",
        "#part",
        "https://example.com/missing.ipynb",
        "mailto:someone@example.com",
    ],
)
def test_good_links_pass(tmp_path: Path, link: str) -> None:
    result = _run(_site(tmp_path, link))
    assert result.returncode == 0, result.stdout + result.stderr


@pytest.mark.parametrize(
    "link",
    ["b.ipynb", "../reference/error.md", "../missing/", "../b%20c/index.html/"],
)
def test_a_missing_page_fails(tmp_path: Path, link: str) -> None:
    result = _run(_site(tmp_path, link))
    assert result.returncode == 1
    assert link in result.stdout


def test_a_directory_without_a_page_fails(tmp_path: Path) -> None:
    site = _site(tmp_path, "../empty/")
    (site / "empty").mkdir()
    assert _run(site).returncode == 1


def test_a_site_without_pages_fails(tmp_path: Path) -> None:
    assert _run(tmp_path).returncode == 1
    assert _run(tmp_path / "missing").returncode == 1


@pytest.mark.parametrize(
    ("listed", "code"),
    [("# comment\na/\nb c/\n", 0), ("a/\nold/page/\n", 1), ("# comment\n", 1)],
)
def test_every_listed_address_needs_a_page(
    tmp_path: Path, listed: str, code: int
) -> None:
    addresses = tmp_path / "addresses.txt"
    addresses.write_text(listed, encoding="utf-8")
    site = tmp_path / "site"
    site.mkdir()
    result = _run(_site(site, "#part"), addresses)
    assert result.returncode == code, result.stdout + result.stderr
    if "old/page/" in listed:
        assert "old/page/" in result.stdout


def test_the_home_page_is_a_published_page(tmp_path: Path) -> None:
    published = SCRIPT.with_name("published_pages.txt")
    for line in published.read_text(encoding="utf-8").splitlines():
        if line and not line.startswith("#"):
            page = tmp_path / line / "index.html"
            page.parent.mkdir(parents=True, exist_ok=True)
            page.write_text('<a href="#top">top</a>', encoding="utf-8")
    assert _run(tmp_path, published).returncode == 0
    (tmp_path / "index.html").unlink()
    result = _run(tmp_path, published)
    assert result.returncode == 1
    assert "./: this old address has no page" in result.stdout
