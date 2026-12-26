"""Tests for ``scripts/check_extras_tables.py``."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).parents[1] / "scripts" / "check_extras_tables.py"
PROJECT = """
[project.optional-dependencies]
plot = ["matplotlib"]
all = ["matplotlib"]
"""
PAGES = {
    "getting-started/installation/index.html": (
        '<h2 id="optional-extras">Optional extras</h2>',
        ['pip install "pycatdap[plot]"', 'pip install "pycatdap[all]"'],
        '<h2 id="next">Next</h2>',
    ),
    "faq/index.html": (
        '<h3 id="which-extras-do-i-need">Which extras do I need?</h3>',
        ["none", "plot", "all"],
        '<h3 id="next">Next</h3>',
    ),
}


def _table(names: list[str]) -> str:
    rows = "".join(
        f"<tr><td><code>{name}</code></td><td>adds <code>x</code></td><td>y</td></tr>"
        for name in names
    )
    head = "<thead><tr><th>Extra</th><th>Adds</th><th>For</th></tr></thead>"
    return f"<table>{head}<tbody>{rows}</tbody></table>"


def _run(root: Path, changed: str = "", body: str = "") -> tuple[int, str]:
    """Check a site in which the section of the page ``changed`` holds ``body``."""
    other = _table(["a table of another section"])
    for page, (heading, names, following) in PAGES.items():
        section = body if page == changed else _table(names)
        path = root / page
        path.parent.mkdir(parents=True)
        path.write_text(other + heading + section + following + other, "utf-8")
    project = root / "pyproject.toml"
    project.write_text(PROJECT, encoding="utf-8")
    result = subprocess.run(
        [sys.executable, str(SCRIPT), str(root), str(project)],
        capture_output=True,
        text=True,
        check=False,
    )
    return result.returncode, result.stdout + result.stderr


def test_tables_that_agree(tmp_path: Path) -> None:
    """Tables of other sections and later cells do not count."""
    assert _run(tmp_path) == (
        0,
        "Both tables of extras agree with the project file\n",
    )


@pytest.mark.parametrize("page", PAGES)
def test_tables_that_differ(tmp_path: Path, page: str) -> None:
    """A removed extra, a missing row, a repeated row or no table is reported."""
    names = PAGES[page][1]
    table = _table(names)
    bodies = {
        "removed extra": _table([*names, names[-1].replace("all", "tutorial")]),
        "missing row": _table(names[:-1]),
        "repeated row": _table([*names, names[-1]]),
        "code": "<pre><code>| Extra | Adds |</code></pre>",
        "comment": f"<!-- {table} -->",
        "two tables": table + table,
        "nothing": "",
    }
    for name, body in bodies.items():
        root = tmp_path / name
        root.mkdir()
        code, output = _run(root, page, body)
        assert (code, output.startswith(f"{page}#")) == (1, True), (name, output)


def test_page_that_was_not_built(tmp_path: Path) -> None:
    """A missing page is reported, not skipped."""
    project = tmp_path / "pyproject.toml"
    project.write_text(PROJECT, encoding="utf-8")
    result = subprocess.run(
        [sys.executable, str(SCRIPT), str(tmp_path), str(project)],
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == 1
    assert result.stdout.count("no page was built") == 2
