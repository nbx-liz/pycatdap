"""Tests for the pysubgroup interop measure ``AICMeasure`` (H-0018, H-0030).

``AICMeasure`` bridges pycatdap's ΔAIC to the binary-target quality functions
of pysubgroup 0.x and 2, so AIC can be used as the interestingness measure of
their searches.

pysubgroup is an **optional** dependency:

- the cross-tests run with the installed version and are skipped without one.
  ``PYCATDAP_PYSUBGROUP_MAJOR`` names the version that must be installed (CI
  sets it); a test that would be skipped for that version fails instead;
- the ImportError-fallback test runs in any environment by masking
  ``pysubgroup`` in ``sys.modules`` and forcing the bridge module to
  re-import.
"""

from __future__ import annotations

import ast
import doctest
import itertools
import os
import sys
import warnings
from importlib import metadata
from pathlib import Path
from typing import Any
from unittest import mock

import numpy as np
import pandas as pd
import pytest

import pycatdap
import pycatdap.measures

# ---------- lazy import contract (runs without pysubgroup) ----------


def test_measures_import_does_not_require_pysubgroup() -> None:
    """Importing ``pycatdap.measures`` must not eagerly import pysubgroup;
    the standard table measures stay available regardless."""
    assert callable(pycatdap.measures.aic)
    assert "aic" in pycatdap.measures.list_measures()


def test_measures_getattr_raises_attributeerror_for_unknown() -> None:
    """PEP 562 ``__getattr__`` must reject unknown names (not return None)."""
    with pytest.raises(AttributeError):
        _ = pycatdap.measures.does_not_exist  # type: ignore[attr-defined]


def test_aicmeasure_raises_importerror_without_pysubgroup() -> None:
    """When pysubgroup is unimportable, accessing ``AICMeasure`` must
    surface a clear ImportError telling the user to ``pip install
    pysubgroup``. We mask pysubgroup and drop the cached bridge module so
    its top-level import re-runs."""
    with mock.patch.dict(sys.modules):
        sys.modules["pysubgroup"] = None  # type: ignore[assignment]
        sys.modules.pop("pycatdap.measures._pysubgroup", None)
        with pytest.raises(ImportError, match="pip install pysubgroup$"):
            _ = pycatdap.measures.AICMeasure


# ---------- the two APIs of pysubgroup ----------


def _installed_major() -> int | None:
    try:
        return int(metadata.version("pysubgroup").split(".")[0])
    except metadata.PackageNotFoundError:
        return None


def _pysubgroup(major: int | None = None) -> Any:
    """Return pysubgroup, or skip when it (or this major version) is missing.

    The version that CI asks for must not be skipped.
    """
    installed = _installed_major()
    if installed is None or major not in (None, installed):
        expected = os.environ.get("PYCATDAP_PYSUBGROUP_MAJOR")
        if expected and major in (None, int(expected)):
            pytest.fail(f"pysubgroup {expected} is expected, found {installed}")
        pytest.skip(f"needs pysubgroup {'' if major is None else major}".rstrip())
    return pytest.importorskip("pysubgroup")


def _quality(df: pd.DataFrame, conditions: dict[str, str]) -> float:
    """Evaluate ``AICMeasure`` on one subgroup with the installed API."""
    ps = _pysubgroup()
    qf = pycatdap.measures.AICMeasure()
    if _installed_major() == 0:
        target = ps.BinaryTarget("target", True)
        qf.calculate_constant_statistics(df, target)
        subgroup = ps.Conjunction(
            [ps.EqualitySelector(name, value) for name, value in conditions.items()]
        )
        quality = qf.evaluate(subgroup, target, df)
    else:
        coverage = _coverage(df, conditions)
        quality = qf.evaluate(coverage, ps.BinaryTarget().fit(df, "target", True))
    assert isinstance(quality, float)
    return quality


def _coverage(df: pd.DataFrame, conditions: dict[str, str]) -> Any:
    coverage = np.ones(len(df), dtype=bool)
    for name, value in conditions.items():
        coverage &= (df[name] == value).to_numpy()
    return coverage


def _search(
    df: pd.DataFrame, algorithm: str, *, depth: int, size: int
) -> list[tuple[float, tuple[str, ...]]]:
    """Search all equality conditions; return ``(quality, conditions)`` rows."""
    ps = _pysubgroup()
    pairs = [
        (name, value)
        for name in df.columns.drop("target")
        for value in sorted(df[name].unique())
    ]
    limits = {"result_set_size": size, "depth": depth}
    beam = {"beam_width": size} if algorithm == "BeamSearch" else {}
    qf = pycatdap.measures.AICMeasure()
    if _installed_major() == 0:
        task = ps.SubgroupDiscoveryTask(
            df,
            ps.BinaryTarget("target", True),
            [ps.EqualitySelector(name, value) for name, value in pairs],
            qf=qf,
            **limits,
        )
        found = getattr(ps, algorithm)(**beam).execute(task).to_descriptions()
        rows = [
            (q, tuple(sorted(f"{c.attribute_name}={c.attribute_value}" for c in sg)))
            for q, sg in ((q, sg.selectors) for q, sg in found)
        ]
        # 0.x also reports the subgroup without a condition.
        return [(q, conditions) for q, conditions in rows if conditions]
    task = ps.SubgroupDiscoveryTask(
        df,
        ps.BinaryTarget().fit(df, "target", True),
        [ps.Condition(name, "eq", value) for name, value in pairs],
        qf,
        **limits,
    )
    return [
        (q, tuple(sorted(f"{c.feature}={c.value}" for c in rule.conditions)))
        for q, rule in getattr(ps, algorithm)(**beam).execute(task)
    ]


# ---------- AICMeasure behaviour (needs pysubgroup) ----------


def _binary_frame(separating: bool) -> pd.DataFrame:
    """Build a frame where column ``a`` either separates ``target``
    strongly (``separating=True``) or is independent of it."""
    rng = np.random.RandomState(0)
    n = 400
    a = rng.choice(["x", "y"], n)
    if separating:
        target = ((a == "x") & (rng.rand(n) < 0.85)) | (
            (a == "y") & (rng.rand(n) < 0.15)
        )
    else:
        target = rng.rand(n) < 0.5
    return pd.DataFrame({"a": a, "target": target})


def _informative_and_noise(seed: int) -> pd.DataFrame:
    """Build a frame where ``a`` is informative about ``target``, ``b`` is not."""
    rng = np.random.RandomState(seed)
    n = 600
    a = rng.choice(["x", "y"], n)
    b = rng.choice(["p", "q"], n)
    target = ((a == "x") & (rng.rand(n) < 0.85)) | ((a == "y") & (rng.rand(n) < 0.15))
    return pd.DataFrame({"a": a, "b": b, "target": target})


def test_expected_pysubgroup_is_installed() -> None:
    expected = os.environ.get("PYCATDAP_PYSUBGROUP_MAJOR")
    if not expected:
        pytest.skip("PYCATDAP_PYSUBGROUP_MAJOR is not set")
    assert _installed_major() == int(expected)


def test_aicmeasure_accessible_via_measures_namespace() -> None:
    ps = _pysubgroup()
    base = ps.SimplePositivesQF if _installed_major() == 0 else ps.QualityFunction
    assert isinstance(pycatdap.measures.AICMeasure(), base)


def test_aicmeasure_has_no_optimistic_estimate() -> None:
    """The ΔAIC of a subgroup does not bound that of its refinements, so
    ``AICMeasure`` gives a search nothing to prune with."""
    ps = _pysubgroup()
    bounded = (
        ps.BoundedInterestingnessMeasure
        if _installed_major() == 0
        else ps.BoundedQualityFunction
    )
    qf = pycatdap.measures.AICMeasure()
    assert not isinstance(qf, bounded)
    assert not hasattr(qf, "optimistic_estimate")


def test_aicmeasure_quality_positive_for_informative_selector() -> None:
    """An informative selector (ΔAIC < 0) maps to positive quality
    (pysubgroup maximises; quality = -ΔAIC)."""
    assert _quality(_binary_frame(separating=True), {"a": "x"}) > 0


def test_aicmeasure_quality_not_positive_for_noise_selector() -> None:
    """A noise selector (independent of target, ΔAIC > 0) must not map to
    positive quality."""
    assert _quality(_binary_frame(separating=False), {"a": "x"}) <= 0


def test_aicmeasure_empty_subgroup_is_nan() -> None:
    """A selector covering zero rows yields NaN (StandardQF convention)."""
    quality = _quality(_binary_frame(separating=True), {"a": "no_such_value"})
    assert np.isnan(quality)


def test_aicmeasure_evaluate_emits_no_runtime_warning() -> None:
    """Degenerate contingency tables must not leak numpy RuntimeWarnings."""
    # ``a`` is constant, so a selector on it covers ALL rows -> the
    # out-subgroup column is all-zero (the degenerate path that triggers
    # numpy's divide warning unless suppressed in evaluate()).
    df = pd.DataFrame({"a": ["x"] * 100, "target": [True] * 30 + [False] * 70})
    with warnings.catch_warnings():
        warnings.simplefilter("error", RuntimeWarning)
        quality = _quality(df, {"a": "x"})
    assert quality == pytest.approx(-2.0)


@pytest.mark.parametrize(
    "conditions",
    [{"a": "x"}, {"a": "y"}, {"b": "p"}, {"a": "x", "b": "q"}, {"a": "y", "b": "p"}],
    ids=lambda c: "&".join(f"{k}={v}" for k, v in c.items()),
)
def test_aicmeasure_is_the_negated_delta_aic(conditions: dict[str, str]) -> None:
    df = _informative_and_noise(seed=3)
    inside = _coverage(df, conditions)
    positive = df["target"].to_numpy()
    table = np.array(
        [
            [np.sum(row & inside), np.sum(row & ~inside)]
            for row in (positive, ~positive)
        ],
        dtype=np.float64,
    )
    assert _quality(df, conditions) == -pycatdap.measures.aic(table)


# ---------- searches ----------


def test_aicmeasure_beamsearch_ranks_informative_variable_top() -> None:
    """A beam search with ``AICMeasure`` ranks the informative variable above
    the noise variable."""
    rows = _search(_informative_and_noise(seed=1), "BeamSearch", depth=1, size=4)
    quality, conditions = rows[0]
    assert conditions[0].startswith("a=")
    assert quality > 0


def test_aicmeasure_consistent_with_native_discover_error_slices() -> None:
    """The variable AICMeasure+BeamSearch ranks highest must match the
    variable pycatdap's native slice discovery surfaces as most
    informative — both are driven by the same ΔAIC."""
    df = _informative_and_noise(seed=2)
    native = pycatdap.error.discover_error_slices(
        df[["a", "b"]],
        df["target"].astype(int),
        np.zeros(len(df), dtype=int),  # constant predictor -> error == target
        max_vars=1,
        top_k=3,
    )
    assert [cond[0] for cond in native.slices[0].conditions] == ["a"]

    _, conditions = _search(df, "BeamSearch", depth=1, size=3)[0]
    assert [c.split("=")[0] for c in conditions] == ["a"]


def _all_subgroups(df: pd.DataFrame, depth: int) -> dict[tuple[str, ...], float]:
    """List every subgroup with rows, with its ``-ΔAIC``, without pysubgroup."""
    positive = df["target"].to_numpy()
    masks = {
        (name, value): (df[name] == value).to_numpy()
        for name in df.columns.drop("target")
        for value in df[name].unique()
    }
    found = {}
    for size in range(1, depth + 1):
        for pairs in itertools.combinations(sorted(masks), size):
            inside = np.logical_and.reduce([masks[pair] for pair in pairs])
            if inside.any():
                table = [
                    [np.sum(row & inside), np.sum(row & ~inside)]
                    for row in (positive, ~positive)
                ]
                quality = -pycatdap.measures.aic(np.array(table, dtype=np.float64))
                found[tuple(f"{name}={value}" for name, value in pairs)] = quality
    return found


@pytest.mark.parametrize("algorithm", ["BeamSearch", "exhaustive"])
@pytest.mark.parametrize(
    ("dataset", "response", "label", "depth", "count"),
    [
        ("titanic", "Survived", "No", 1, 8),
        ("titanic", "Survived", "No", 2, 27),
        ("german_credit", "class", "bad", 1, 58),
        ("german_credit", "class", "bad", 2, 1585),
    ],
)
def test_searches_find_every_subgroup_with_its_quality(
    dataset: str, response: str, label: str, depth: int, count: int, algorithm: str
) -> None:
    """Criterion 4 of H-0030. Both versions are compared with one list that does
    not come from pysubgroup, so they also agree with each other."""
    _pysubgroup()
    if algorithm == "exhaustive":
        algorithm = "SimpleDFS" if _installed_major() == 0 else "DFS"
    df = getattr(pycatdap.datasets, f"load_{dataset}")().astype(str)
    target = df.pop(response) == label
    df = df.loc[:, df.nunique() < 8].assign(target=target)

    rows = _search(df, algorithm, depth=depth, size=5000)
    found = {conditions: q for q, conditions in rows if not np.isnan(q)}

    expected = _all_subgroups(df, depth)
    assert len(expected) == count
    assert sum(not np.isnan(q) for q, _ in rows) == count
    assert found.keys() == expected.keys()
    order = sorted(expected)
    np.testing.assert_allclose(
        [found[c] for c in order], [expected[c] for c in order], rtol=0, atol=5e-10
    )


def test_docstring_has_an_example_for_both_versions() -> None:
    """Read from the source, because the class needs pysubgroup."""
    source = Path(pycatdap.measures.__file__).with_name("_pysubgroup.py")
    (docstring,) = [
        ast.get_docstring(node) or ""
        for node in ast.parse(source.read_text(encoding="utf-8")).body
        if isinstance(node, ast.ClassDef) and node.name == "AICMeasure"
    ]
    tasks = [
        example.source
        for example in doctest.DocTestParser().get_examples(docstring)
        if "AICMeasure()" in example.source
    ]
    assert len(tasks) == 2
    assert 'ps.BinaryTarget().fit(df, "y", True)' in tasks[0]
    assert 'ps.BinaryTarget("y", True)' in tasks[1]


# ---------- the target checks of version 2 ----------


def test_version_2_rejects_other_and_unfitted_targets() -> None:
    ps = _pysubgroup(major=2)
    df = _binary_frame(separating=True)
    coverage = _coverage(df, {"a": "x"})
    qf = pycatdap.measures.AICMeasure()
    numeric = ps.NumericTarget().fit(df.assign(target=np.arange(len(df))), "target")
    with pytest.raises(TypeError, match="requires a BinaryTarget"):
        qf.evaluate(coverage, numeric)
    with pytest.raises(ValueError, match="fitted"):
        qf.evaluate(coverage, ps.BinaryTarget())
