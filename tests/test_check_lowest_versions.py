"""The CI job for the lowest versions fails when it has other versions (#213)."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import check_lowest_versions  # noqa: E402

DECLARED = [
    "numpy>=1.24",
    "pandas>=2.2.1",
    'matplotlib>=3.7; extra == "plot"',
]
LOWEST = {"numpy": "1.24.0", "pandas": "2.2.1"}


def test_the_declared_minimum_is_accepted() -> None:
    assert check_lowest_versions.problems(DECLARED, LOWEST) == []


@pytest.mark.parametrize(
    ("name", "version"),
    [("numpy", "1.24.1"), ("numpy", "2.2.6"), ("pandas", "2.2.10"), ("pandas", "2.2")],
)
def test_another_version_is_a_problem(name: str, version: str) -> None:
    found = check_lowest_versions.problems(DECLARED, {**LOWEST, name: version})
    assert len(found) == 1
    assert found[0].startswith(f"{name}>=")
    assert found[0].endswith(f": {version} is installed")


@pytest.mark.parametrize(
    "declared",
    [
        [],
        DECLARED[1:],
        [DECLARED[0], DECLARED[2]],
        [*DECLARED, "scipy>=1.10"],
        [*DECLARED, "numpy>=1.24"],
    ],
    ids=["none", "numpy missing", "pandas missing", "one more", "numpy twice"],
)
def test_other_requirements_than_numpy_and_pandas_are_a_problem(
    declared: list[str],
) -> None:
    found = check_lowest_versions.problems(declared, {**LOWEST, "scipy": "1.10"})
    assert len(found) == 1
    assert found[0].startswith("required: ")


@pytest.mark.parametrize("pandas", ["pandas", "pandas>2.2", "pandas==2.2.1"])
def test_a_requirement_without_a_minimum_is_a_problem(pandas: str) -> None:
    found = check_lowest_versions.problems([DECLARED[0], pandas], LOWEST)
    assert found == [f"no single minimum version: {pandas}"]


def test_a_package_that_is_not_installed_is_a_problem() -> None:
    found = check_lowest_versions.problems(DECLARED, {"numpy": "1.24.0"})
    assert found == ["not installed: pandas>=2.2.1"]


@pytest.mark.parametrize(("pandas", "code"), [("2.2.1", 0), ("2.3.3", 1)])
def test_the_exit_code_follows_the_installed_versions(
    pandas: str,
    code: int,
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
) -> None:
    metadata = check_lowest_versions.metadata
    monkeypatch.setattr(metadata, "requires", lambda name: DECLARED)
    monkeypatch.setattr(metadata, "version", {**LOWEST, "pandas": pandas}.__getitem__)
    assert check_lowest_versions.main() == code
    assert pandas in capsys.readouterr().out
