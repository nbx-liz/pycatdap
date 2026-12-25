"""Checks on repository settings that no other test would notice."""

from __future__ import annotations

import re
from pathlib import Path

import yaml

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
