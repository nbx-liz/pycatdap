"""Checks on repository settings that no other test would notice."""

from __future__ import annotations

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
