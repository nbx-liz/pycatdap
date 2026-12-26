"""Checks on repository settings that no other test would notice."""

from __future__ import annotations

import re
import sys
from pathlib import Path

import yaml

if sys.version_info >= (3, 11):
    import tomllib
else:  # pytest installs it on Python 3.10
    import tomli as tomllib

ROOT = Path(__file__).parents[1]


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
    """Return the first cell of each row of the only table under ``heading``."""
    text = (ROOT / page).read_text(encoding="utf-8")
    level = heading.split()[0]
    section = re.search(
        rf"^{re.escape(heading)}\n(.*?)(?=^{level} |\Z)", text, re.M | re.S
    )
    assert section is not None
    # Every line with a bar is a row, however it is spaced. An empty line would end
    # the table, so the rows have to follow each other. In a code block or in an HTML
    # block, the lines would not be a table. A link, or HTML in a cell, is harmless.
    code_or_html = r"^ *(```|~~~)|^(\t| {4,}).*\||^[^|\n]*<(?!\w+:)[a-z/!?]"
    assert not re.search(code_or_html, section[1], re.M | re.I)
    lines = section[1].splitlines()
    places = [i for i, line in enumerate(lines) if "|" in line]
    assert places == list(range(places[0], places[0] + len(places)))
    rows = [lines[i].strip() for i in places]
    assert re.fullmatch(r"[|\s:-]+", rows[1])
    return [row.removeprefix("|").split("|")[0].strip() for row in rows[2:]]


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
