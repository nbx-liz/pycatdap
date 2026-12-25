#!/usr/bin/env python3
"""Fail unless the required dependencies are installed at their declared minimum.

The CI job for the lowest versions relies on the installer to choose them. An
option that has no effect there would test newer versions without a word (#213).

Usage:
    python scripts/check_lowest_versions.py
"""

from __future__ import annotations

import re
import sys
from collections.abc import Mapping, Sequence
from importlib import metadata

from packaging.requirements import Requirement
from packaging.version import Version

# Change this together with the required dependencies in pyproject.toml.
REQUIRED = ("numpy", "pandas")

# The whole text of a requirement, because packaging can merge repeated bounds.
MINIMUM = re.compile(r"([A-Za-z0-9._-]+)>=([0-9]+(?:\.[0-9]+)*)")


def problems(declared: Sequence[str], installed: Mapping[str, str]) -> list[str]:
    """Return one message per requirement that is missing or not at its minimum."""
    # No extra is requested, so the marker of an optional dependency is false.
    required = [
        text
        for text in declared
        if (marker := Requirement(text).marker) is None
        or marker.evaluate({"extra": ""})
    ]
    names = sorted(Requirement(text).name for text in required)
    found = []
    if names != sorted(REQUIRED):
        found.append(f"required: {names}, expected: {sorted(REQUIRED)}")
    for text in required:
        match = MINIMUM.fullmatch(text)
        if match is None:
            found.append(f"not a single minimum version: {text}")
        elif (version := installed.get(match[1])) is None:
            found.append(f"not installed: {text}")
        elif Version(version) != Version(match[2]):
            found.append(f"{text}: {version} is installed")
    return found


def main() -> int:
    """Check the environment that runs this script."""
    declared = metadata.requires("pycatdap") or []
    installed = {name: metadata.version(name) for name in REQUIRED}
    found = problems(declared, installed)
    versions = ", ".join(f"{name} {version}" for name, version in installed.items())
    print("\n".join(found) or f"at the declared minimum: {versions}")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
