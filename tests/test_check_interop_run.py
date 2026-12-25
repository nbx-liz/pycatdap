"""The CI job for pysubgroup fails when a test it relies on did not pass."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path
from xml.sax.saxutils import quoteattr

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import check_interop_run  # noqa: E402

BRIDGE = check_interop_run.BRIDGE
GUIDE = check_interop_run.GUIDE
EMPTY = (BRIDGE, "test_aicmeasure_empty_subgroup_is_nan")
OTHER_VERSION = (BRIDGE, "test_version_2_rejects_other_and_unfitted_targets")
OTHER_PAGE = ("tests.test_doc_snippets", "test_page_examples[docs/faq.md]")


@pytest.fixture(scope="module")
def bridge() -> set[tuple[str, str]]:
    return check_interop_run.bridge_tests()


def _report(
    tests: set[tuple[str, str]], outcomes: dict[tuple[str, str], str] | None = None
) -> str:
    cases = []
    for test in sorted(tests):
        names = f"classname={quoteattr(test[0])} name={quoteattr(test[1])}"
        outcome = (outcomes or {}).get(test)
        cases.append(f"<testcase {names}>{f'<{outcome}/>' if outcome else ''}")
        cases.append("</testcase>")
    return f"<testsuites><testsuite>{''.join(cases)}</testsuite></testsuites>"


def test_the_list_has_every_test_of_the_bridge(bridge: set[tuple[str, str]]) -> None:
    source = (ROOT / "tests/test_measures_pysubgroup.py").read_text(encoding="utf-8")
    functions = {
        line.removeprefix("def ").split("(")[0]
        for line in source.splitlines()
        if line.startswith("def test_")
    }
    assert {name.split("[")[0] for _, name in bridge} == functions
    assert len(bridge) > len(functions)  # each case of a parametrized test


def test_the_list_ignores_options_in_the_environment(
    bridge: set[tuple[str, str]], monkeypatch: pytest.MonkeyPatch
) -> None:
    test = f"tests/test_measures_pysubgroup.py::{EMPTY[1]}"
    monkeypatch.setenv("PYTEST_ADDOPTS", f"--deselect={test}")
    assert EMPTY in bridge
    assert check_interop_run.bridge_tests() == bridge


@pytest.mark.parametrize("major", ["0", "2"])
def test_a_complete_run_passes(bridge: set[tuple[str, str]], major: str) -> None:
    report = _report(bridge | {GUIDE, OTHER_PAGE}, {OTHER_PAGE: "skipped"})
    assert check_interop_run.problems(report, major, bridge) == []


@pytest.mark.parametrize("major", ["0", "2"])
@pytest.mark.parametrize("outcome", ["skipped", "failure", "error", "absent"])
def test_each_required_test_that_did_not_pass_is_reported(
    bridge: set[tuple[str, str]], outcome: str, major: str
) -> None:
    tests = bridge | {GUIDE}
    for test in tests - {OTHER_VERSION}:
        if outcome == "absent":
            report = _report(tests - {test})
        else:
            report = _report(tests, {test: outcome})
        found = check_interop_run.problems(report, major, bridge)
        assert found == [f"did not pass: {test[0]}::{test[1]}"]


def test_only_the_tests_of_the_other_version_may_be_missing(
    bridge: set[tuple[str, str]],
) -> None:
    skipped = _report(bridge | {GUIDE}, {OTHER_VERSION: "skipped"})
    absent = _report((bridge | {GUIDE}) - {OTHER_VERSION})
    for report in (skipped, absent):
        assert check_interop_run.problems(report, "0", bridge) == []
        assert len(check_interop_run.problems(report, "2", bridge)) == 1


def test_the_command_fails_for_a_deselected_test(
    bridge: set[tuple[str, str]], tmp_path: Path
) -> None:
    path = tmp_path / "report.xml"
    command = [sys.executable, check_interop_run.__file__, str(path), "2"]
    for tests, code in ((bridge | {GUIDE}, 0), ((bridge | {GUIDE}) - {EMPTY}, 1)):
        path.write_text(_report(tests), encoding="utf-8")
        assert subprocess.run(command, check=False).returncode == code
