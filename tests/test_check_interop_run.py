"""The CI job for pysubgroup fails when a test it relies on did not pass."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parent.parent / "scripts" / "check_interop_run.py"
OTHER_VERSION = "test_version_2_rejects_other_and_unfitted_targets"
GUIDE = "test_page_examples[docs/interop/pysubgroup.md]"
CASES = {
    "test_expected_pysubgroup_is_installed": "test_measures_pysubgroup",
    "test_aicmeasure_empty_subgroup_is_nan": "test_measures_pysubgroup",
    OTHER_VERSION: "test_measures_pysubgroup",
    GUIDE: "test_doc_snippets",
    "test_page_examples[docs/faq.md]": "test_doc_snippets",
}


def _check(
    tmp_path: Path,
    major: str,
    outcomes: dict[str, str] | None = None,
    missing: tuple[str, ...] = (),
) -> subprocess.CompletedProcess[str]:
    cases = "".join(
        f'<testcase classname="tests.{module}" name="{name}">'
        f"{f'<{outcomes[name]}/>' if outcomes and name in outcomes else ''}</testcase>"
        for name, module in CASES.items()
        if name not in missing
    )
    report = tmp_path / "report.xml"
    report.write_text(f"<testsuites><testsuite>{cases}</testsuite></testsuites>")
    return subprocess.run(
        [sys.executable, str(SCRIPT), str(report), major],
        capture_output=True,
        text=True,
        check=False,
    )


@pytest.mark.parametrize("major", ["0", "2"])
def test_a_complete_run_passes(tmp_path: Path, major: str) -> None:
    assert _check(tmp_path, major).returncode == 0


@pytest.mark.parametrize("major", ["0", "2"])
@pytest.mark.parametrize("outcome", ["skipped", "failure", "error"])
@pytest.mark.parametrize("name", ["test_aicmeasure_empty_subgroup_is_nan", GUIDE])
def test_a_required_test_that_did_not_pass_is_reported(
    tmp_path: Path, name: str, outcome: str, major: str
) -> None:
    result = _check(tmp_path, major, {name: outcome})
    assert result.returncode == 1
    assert f"::{name}\n" in result.stdout


@pytest.mark.parametrize("name", ["test_expected_pysubgroup_is_installed", GUIDE])
def test_a_module_that_did_not_run_is_reported(tmp_path: Path, name: str) -> None:
    result = _check(tmp_path, "2", missing=(name,))
    assert result.returncode == 1
    assert f"::{name}\n" in result.stdout


def test_only_the_tests_of_the_other_version_may_be_skipped(tmp_path: Path) -> None:
    assert _check(tmp_path, "0", {OTHER_VERSION: "skipped"}).returncode == 0
    assert _check(tmp_path, "2", {OTHER_VERSION: "skipped"}).returncode == 1


def test_other_pages_may_be_skipped(tmp_path: Path) -> None:
    outcomes = {"test_page_examples[docs/faq.md]": "skipped"}
    assert _check(tmp_path, "2", outcomes).returncode == 0
