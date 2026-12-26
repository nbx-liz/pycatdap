"""Checks on repository settings that no other test would notice."""

from __future__ import annotations

import itertools
import re
import sys
from pathlib import Path

import markdown
import yaml

if sys.version_info >= (3, 11):
    import tomllib
else:  # pytest installs it on Python 3.10
    import tomli as tomllib

ROOT = Path(__file__).parents[1]
HEADINGS = {"h1", "h2", "h3", "h4", "h5", "h6"}


def test_dependabot_never_changes_the_public_minimum_versions() -> None:
    """Python updates move ``uv.lock`` only, not ``pyproject.toml`` (#205)."""
    config = yaml.safe_load(
        (ROOT / ".github" / "dependabot.yml").read_text(encoding="utf-8")
    )
    python_updates = [
        entry
        for entry in config["updates"]
        if entry["package-ecosystem"] != "github-actions"
    ]
    assert [
        (
            entry["package-ecosystem"],
            entry.get("versioning-strategy"),
            entry.get("target-branch"),
        )
        for entry in python_updates
    ] == [("uv", "lockfile-only", "develop")]


def test_installation_page_names_the_minimum_versions() -> None:
    """The page states each minimum version that ``pyproject.toml`` declares."""
    project = (ROOT / "pyproject.toml").read_text(encoding="utf-8")
    block = re.search(r"^dependencies = \[\n(.*?)^\]", project, re.M | re.S)
    assert block is not None
    declared = re.findall(r'^    "(\w+)>=([\d.]+)",$', block[1], re.M)
    assert len(declared) == len(block[1].splitlines()) == 2
    page = (ROOT / "docs/getting-started/installation.md").read_text(encoding="utf-8")
    stated = re.findall(r"(\w+) ([\d.]+) or later", page)
    assert [(name.lower(), version) for name, version in stated] == declared


def _first_cells(page: str, heading: str) -> list[str]:
    """Return the first cell of each row of the only table under ``heading``.

    The library that builds the site reads the page, so a table that the site
    would not show as a table is not found.
    """
    reader = markdown.Markdown(extensions=["tables", "fenced_code"])
    lines = (ROOT / page).read_text(encoding="utf-8").splitlines()
    for step in reader.preprocessors:
        lines = step.run(lines)
    blocks = list(reader.parser.parseDocument(lines).getroot())
    level, _, title = heading.partition(" ")
    titles = [(block.tag, block.text) for block in blocks]
    start = titles.index((f"h{len(level)}", title)) + 1
    section = itertools.takewhile(lambda x: x.tag not in HEADINGS, blocks[start:])
    (table,) = [block for block in section if block.tag == "table"]
    return [row[0].text or "" for row in table.iterfind("tbody/tr")]


def test_pages_list_the_extras_that_exist() -> None:
    """Both tables of extras name each extra of ``pyproject.toml`` once (#239)."""
    project = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    declared = sorted(project["project"]["optional-dependencies"])
    commands = _first_cells(
        "docs/getting-started/installation.md", "## Optional extras"
    )
    assert sorted(commands) == [
        f'`pip install "pycatdap[{extra}]"`' for extra in declared
    ]
    names = _first_cells("docs/faq.md", "### Which extras do I need?")
    assert sorted(names) == sorted(["none", *(f"`{extra}`" for extra in declared)])
