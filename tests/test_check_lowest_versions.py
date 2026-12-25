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
        [*DECLARED, 'scipy>=1.10; os_name != "extra"'],
        [*DECLARED, "numpy>=1.24"],
    ],
    ids=[
        "none",
        "numpy missing",
        "pandas missing",
        "one more",
        "one more with a marker",
        "numpy twice",
    ],
)
def test_other_requirements_than_numpy_and_pandas_are_a_problem(
    declared: list[str],
) -> None:
    found = check_lowest_versions.problems(declared, {**LOWEST, "scipy": "1.10"})
    assert found[0].startswith("required: ")
    assert "extra ==" not in "".join(found)


@pytest.mark.parametrize(
    "bounds",
    [
        "",
        ">2.2",
        "==2.2.1",
        "~=2.2.1",
        "<3,>=2.2.1",
        "!=2.2.2,>=2.2.1",
        ">=2.0,>=2.2.1",
        ">=2.2.1,>=2.2.1",
        ">=2.2.1,>=2.2.1.0",
        '>=2.2.1; python_version >= "3.10"',
    ],
)
def test_other_bounds_than_one_minimum_are_a_problem(bounds: str) -> None:
    found = check_lowest_versions.problems([DECLARED[0], f"pandas{bounds}"], LOWEST)
    assert len(found) == 1
    assert found[0].startswith("not a single minimum version: pandas")


def test_a_package_that_is_not_installed_is_a_problem() -> None:
    found = check_lowest_versions.problems(DECLARED, {"numpy": "1.24.0"})
    assert found == ["not installed: pandas>=2.2.1"]


@pytest.mark.parametrize(
    ("bounds", "installed", "code"),
    [
        (">=2.2.1", "2.2.1", 0),
        (">=2.2.1", "2.3.3", 1),
        (">=2.2.1,<3", "2.2.1", 1),
        (">=2.2.1,>=2.2.1", "2.2.1", 1),
        (">=2.2.1,>=2.2.1.0", "2.2.1", 1),
    ],
)
def test_the_exit_code_follows_the_metadata_and_the_installed_versions(
    bounds: str,
    installed: str,
    code: int,
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
) -> None:
    metadata = check_lowest_versions.metadata
    declared = [DECLARED[0], f"pandas{bounds}", DECLARED[2]]
    versions = {**LOWEST, "pandas": installed}
    monkeypatch.setattr(metadata, "requires", lambda _: declared)
    monkeypatch.setattr(metadata, "version", versions.__getitem__)
    assert check_lowest_versions.main() == code
    assert ("at the declared minimum" in capsys.readouterr().out) == (code == 0)
