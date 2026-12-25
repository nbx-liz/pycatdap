#!/usr/bin/env python3
"""Fail when a pysubgroup test that CI relies on did not pass.

pytest exits with 0 when tests are skipped or deselected. So the CI job for one
pysubgroup version compares the JUnit report of its run with a separate list of
the tests of the bridge: each must have passed, except those for the other
version, and so must the guide.

Usage:
    python scripts/check_interop_run.py REPORT.xml MAJOR
"""

from __future__ import annotations

import os
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRIDGE = "tests.test_measures_pysubgroup"
GUIDE = (
    "tests.test_doc_snippets",
    "test_page_examples[docs/interop/pysubgroup.md]",
)
OTHER_VERSION = {"0": {(BRIDGE, "test_version_2_rejects_other_and_unfitted_targets")}}

Test = tuple[str, str]


def bridge_tests() -> set[Test]:
    """List the tests of the bridge; an empty or failed collection raises."""
    path = BRIDGE.replace(".", "/") + ".py"
    # Without the options of the project and of the environment, which could
    # deselect a test here as well as in the run.
    env = {k: v for k, v in os.environ.items() if k != "PYTEST_ADDOPTS"}
    command = [sys.executable, "-m", "pytest", "--collect-only", "-q", "-o", "addopts="]
    listing = subprocess.run(
        [*command, path],
        cwd=ROOT,
        env=env,
        stdout=subprocess.PIPE,
        text=True,
        check=True,
    ).stdout
    prefix = f"{path}::"
    return {
        (BRIDGE, line.removeprefix(prefix))
        for line in listing.splitlines()
        if line.startswith(prefix)
    }


def problems(report: str, major: str, bridge: set[Test]) -> list[str]:
    """Return one message per required test that did not pass."""
    passed = {
        (case.get("classname", ""), case.get("name", ""))
        for case in ET.fromstring(report).iter("testcase")
        if all(case.find(tag) is None for tag in ("skipped", "failure", "error"))
    }
    required = (bridge - OTHER_VERSION.get(major, set())) | {GUIDE}
    return [f"did not pass: {m}::{name}" for m, name in sorted(required - passed)]


def main() -> int:
    """Check the report named on the command line."""
    path, major = sys.argv[1:]
    report = Path(path).read_text(encoding="utf-8")
    found = problems(report, major, bridge_tests())
    print("\n".join(found) or f"the tests for pysubgroup {major} passed")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
