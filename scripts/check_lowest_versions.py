#!/usr/bin/env python3
"""Fail unless the required dependencies are installed at their declared minimum.

The CI job for the lowest versions relies on the installer to choose them. An
option that has no effect there would test newer versions without a word (#213).

Usage:
    python scripts/check_lowest_versions.py
"""

from __future__ import annotations

import sys
from collections.abc import Mapping, Sequence
from importlib import metadata

from packaging.requirements import Requirement
from packaging.version import Version

# Change this together with the required dependencies in pyproject.toml.
REQUIRED = ("numpy", "pandas")


def problems(declared: Sequence[str], installed: Mapping[str, str]) -> list[str]:
    """Return one message per requirement that is missing or not at its minimum."""
    requirements = [Requirement(text) for text in declared]
    # No extra is requested, so the marker of an optional dependency is false.
    required = [
        r for r in requirements if r.marker is None or r.marker.evaluate({"extra": ""})
    ]
    names = sorted(r.name for r in required)
    found = []
    if names != sorted(REQUIRED):
        found.append(f"required: {names}, expected: {sorted(REQUIRED)}")
    for requirement in required:
        bounds = list(requirement.specifier)
        version = installed.get(requirement.name)
        if len(bounds) != 1 or bounds[0].operator != ">=":
            found.append(f"not a single minimum version: {requirement}")
        elif version is None:
            found.append(f"not installed: {requirement}")
        elif Version(version) != Version(bounds[0].version):
            found.append(f"{requirement}: {version} is installed")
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
