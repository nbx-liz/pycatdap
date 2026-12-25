#!/usr/bin/env python3
"""Fail when a pysubgroup test that CI relies on did not pass.

pytest exits with 0 when tests are skipped, so the CI job for one pysubgroup
version reads the JUnit report of its run: every test of the bridge must have
passed, except those for the other version, and so must the guide.

Usage:
    python scripts/check_interop_run.py REPORT.xml MAJOR
"""

from __future__ import annotations

import sys
import xml.etree.ElementTree as ET
from pathlib import Path

BRIDGE = "tests.test_measures_pysubgroup"
GUIDE = "test_page_examples[docs/interop/pysubgroup.md]"
# A module that is skipped as a whole reports no tests, so name some.
REQUIRED = {
    (BRIDGE, "test_expected_pysubgroup_is_installed"),
    ("tests.test_doc_snippets", GUIDE),
}
OTHER_VERSION = {"0": {(BRIDGE, "test_version_2_rejects_other_and_unfitted_targets")}}


def problems(report: str, major: str) -> list[str]:
    """Return one message per required test that did not pass."""
    passed, other = set(), set()
    for case in ET.fromstring(report).iter("testcase"):
        test = (case.get("classname", ""), case.get("name", ""))
        bad = any(case.find(tag) is not None for tag in ("skipped", "failure", "error"))
        (other if bad else passed).add(test)
    bridge = {test for test in other if test[0] == BRIDGE}
    unmet = (bridge - OTHER_VERSION.get(major, set())) | (REQUIRED - passed)
    return [f"did not pass: {module}::{name}" for module, name in sorted(unmet)]


def main() -> int:
    """Check the report named on the command line."""
    path, major = sys.argv[1:]
    found = problems(Path(path).read_text(encoding="utf-8"), major)
    print("\n".join(found) or f"the tests for pysubgroup {major} passed")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
