"""Edge and error branches of the analysis core."""

from __future__ import annotations

import dataclasses
import sys
from collections.abc import Callable
from pathlib import Path
from types import MappingProxyType
from typing import Any

import numpy as np
import pandas as pd
import pytest

import pycatdap
from pycatdap._aic import compute_aic_twoway
from pycatdap._aic_regression import compute_delta_aic_regression
from pycatdap._pooling import _auto_accuracy, equal_pooling, unequal_pooling
from pycatdap._target_pair import _freedman_diaconis_bins, _jsonable
from pycatdap.eda import _detect_kind
from pycatdap.error import abs_residual_pool, residual_label
from pycatdap.error._enumerate import enumerate_cells


def _frame() -> pd.DataFrame:
    x = np.linspace(0.0, 10.0, 200)
    return pd.DataFrame(
        {
            "num": x,
            "cat": np.where(x < 5.0, "low", "high").astype(object),
            "label": np.where(x < 5.0, "no", "yes").astype(object),
            "y": np.where(x < 5.0, 1.0, 9.0) + np.tile([0.0, 0.5], 100),
        }
    )


def test_compute_aic_rejects_mismatched_marginal() -> None:
    with pytest.raises(ValueError, match=r"marginal_f length \(3\)"):
        compute_aic_twoway(np.ones((2, 2)), np.ones(3))


def test_regression_aic_of_no_observations() -> None:
    delta, r_squared = compute_delta_aic_regression(
        np.array([]), np.array([], dtype=np.intp), "aic"
    )

    assert (delta, r_squared) == (float("inf"), 0.0)


def test_result_reprs_report_counts() -> None:
    df = _frame()[["label", "cat"]]

    one = pycatdap.catdap1(df, response_names=["label"])
    two = pycatdap.catdap2(df, pool=[2, 2], response_name="label")

    assert repr(one) == "Catdap1Result(responses=1, variables=2)"
    assert repr(two) == (
        f"Catdap2Result(base_aic={two.base_aic:.2f}, variables=1, "
        f"subsets={len(two.subsets)})"
    )


def test_catdap2_rejects_empty_data_without_response_name() -> None:
    with pytest.raises(ValueError, match="data must not be empty"):
        pycatdap.catdap2(pd.DataFrame())


def test_catdap2_with_only_a_response_column() -> None:
    result = pycatdap.catdap2(_frame()[["label"]])

    assert result.aic.empty
    assert result.aic_order == []


@pytest.mark.parametrize(
    ("series", "kind"),
    [
        (pd.Series(pd.to_datetime(["2020-01-01"])), "datetime"),
        (pd.Series(pd.to_timedelta([1, 2, 3], unit="D")), "other"),
    ],
)
def test_detect_kind_non_tabular_dtypes(series: pd.Series, kind: str) -> None:
    assert _detect_kind(series) == kind


@pytest.mark.parametrize("target", ["label", "y"])
def test_plot_target_cannot_auto_dispatch_datetime(target: str) -> None:
    df = _frame()
    df["when"] = pd.date_range("2020-01-01", periods=len(df))

    with pytest.raises(ValueError, match="cannot auto-dispatch"):
        pycatdap.plot_target(df, target, "when")


def test_auto_accuracy_with_no_positive_gap() -> None:
    assert _auto_accuracy(np.array([1.0, np.nan])) == 1.0


def test_auto_accuracy_with_infinite_range_uses_min_gap() -> None:
    assert _auto_accuracy(np.array([0.0, 2.0, np.inf])) == 2.0


@pytest.mark.parametrize("pooling", [equal_pooling, unequal_pooling])
def test_pooling_of_no_values(pooling: Callable[..., Any]) -> None:
    result = pooling(np.array([]), np.array([], dtype=object), 1.0)

    assert result.codes.size == 0
    assert result.boundaries == []


@pytest.mark.parametrize("max_candidates", [2, 6, 7, 8, 11])
def test_enumeration_stops_at_the_candidate_cap(max_candidates: int) -> None:
    rows = [(a, b, c) for a in "xy" for b in "xy" for c in "xy"] * 5
    frame = pd.DataFrame(rows, columns=["a", "b", "c"])
    errors = np.arange(len(frame)) % 3 == 0
    kwargs: dict[str, Any] = {"max_vars": 3, "min_support": 1}

    full, n_full, _, _ = enumerate_cells(frame, ["a", "b", "c"], errors, **kwargs)
    cells, n_evaluated, n_pruned, truncated = enumerate_cells(
        frame, ["a", "b", "c"], errors, max_candidates=max_candidates, **kwargs
    )

    assert n_full == 26
    assert (n_evaluated, n_pruned, truncated) == (
        max_candidates,
        26 - max_candidates,
        True,
    )
    assert {c.conditions for c in cells} <= {c.conditions for c in full}


def test_enumeration_skips_candidates_with_an_infrequent_parent() -> None:
    # (a=x, b=x, c=x) has two frequent pairs but the third pair is empty.
    rows = [("x", "x", "y")] * 5 + [("x", "y", "x")] * 5
    frame = pd.DataFrame(rows, columns=["a", "b", "c"])
    errors = np.zeros(len(frame), dtype=bool)

    cells, n_evaluated, n_pruned, truncated = enumerate_cells(
        frame, ["a", "b", "c"], errors, max_vars=3, min_support=1
    )

    # 5 single + 8 pair + 2 triple cells; the other 2 triples are never generated.
    assert (n_evaluated, n_pruned, truncated) == (15, 2, False)
    assert max(len(c.conditions) for c in cells) == 3
    assert all(c.size == 5 or c.size == 10 for c in cells)


@pytest.mark.parametrize("func", [abs_residual_pool, residual_label])
def test_residual_labels_of_empty_input(func: Callable[..., pd.Series]) -> None:
    labels = func([], [])

    assert labels.empty
    assert labels.name == "residual_label"


def test_multiclass_absent_class_is_all_true_negative() -> None:
    tables = pycatdap.error.multiclass_confusion_label(
        [0, 1], [0, 1], classes=[0, 1, 2]
    )

    assert tables[2].tolist() == ["TN", "TN"]


def test_many_distinct_labels_with_probabilities_are_regression() -> None:
    truth = np.arange(30)
    pred = np.linspace(0.0, 1.0, 30)

    result = pycatdap.error_analysis(_frame().iloc[:30][["cat"]], truth, pred)

    assert result.task == "regression"


def test_confusion_analysis_without_false_positives() -> None:
    df = _frame()[["cat"]]
    truth = np.where(df["cat"] == "low", 1, 0)
    pred = truth.copy()
    pred[:40] = 0

    result = pycatdap.error_analysis(df, truth, pred, positive=1)

    assert result.label_kind == "confusion_label"
    assert {s.error_category for s in result.top_slices} == {"FN"}


def _classification_result() -> Any:
    df = _frame()[["cat"]]
    truth = np.where(df["cat"] == "low", 1, 0)
    pred = truth.copy()
    pred[:40] = 0
    return pycatdap.error_analysis(df, truth, pred)


def test_result_freezes_numpy_columns_and_leaves_extension_columns() -> None:
    result = _classification_result()
    confusion = pd.DataFrame(
        {"kind": pd.Categorical(["a", "b"]), "count": [1, 2]}, index=["TP", "FN"]
    )

    replaced = dataclasses.replace(result, confusion=confusion)

    assert replaced.confusion is not None
    assert not replaced.confusion["count"].values.flags.writeable
    assert replaced.confusion["kind"].tolist() == ["a", "b"]


def test_crosstab_confusion_is_summed_per_row_in_plotly_json() -> None:
    confusion = pd.DataFrame([[3, 1], [2, 4]], index=["TP", "other"])
    result = dataclasses.replace(_classification_result(), confusion=confusion)

    bar = result.to_plotly_json()["confusion"]["data"][0]

    assert bar["x"] == ["TP", "other"]
    assert bar["y"] == [4, 6]
    assert bar["marker"]["color"] == ["#1a7f37", "#cf222e"]


@pytest.mark.parametrize(
    ("changes", "match"),
    [
        ({"n_incorrect": None}, "needs overall_error_rate"),
        ({"n_rows": 0}, "needs a positive n_total"),
    ],
)
def test_divexplorer_schema_requires_totals(
    changes: dict[str, Any], match: str
) -> None:
    result = dataclasses.replace(_classification_result(), **changes)

    with pytest.raises(ValueError, match=match):
        result.to_divexplorer_format(schema="divexplorer")


def test_divexplorer_schema_accepts_explicit_overall_rate() -> None:
    result = _classification_result()

    frame = result.to_divexplorer_format(
        schema="divexplorer", overall_error_rate=0.5, n_total=400
    )

    first = result.top_slices[0]
    assert frame["error_div"].iloc[0] == pytest.approx(first.error_rate - 0.5)
    assert frame["support"].iloc[0] == pytest.approx(first.n_in_slice / 400)


def test_to_divexplorer_format_unknown_schema() -> None:
    with pytest.raises(ValueError, match="got 'other'"):
        _classification_result().to_divexplorer_format(schema="other")


def test_residual_plot_needs_retained_labels() -> None:
    result = pycatdap.error_analysis(_frame()[["cat"]], _frame()["y"], _frame()["num"])
    stripped = dataclasses.replace(result, y_true=None, y_pred=None)

    with pytest.raises(ValueError, match="residual_plot requires y_true / y_pred"):
        stripped.residual_plot()


@pytest.mark.parametrize(
    "factory",
    [
        _classification_result,
        lambda: pycatdap.error.compare_cohorts(_frame(), _frame()),
    ],
    ids=["error-analysis", "cohort-comparison"],
)
def test_to_html_without_jinja2(
    factory: Callable[[], Any], monkeypatch: pytest.MonkeyPatch
) -> None:
    result = factory()
    monkeypatch.setitem(sys.modules, "jinja2", None)

    with pytest.raises(ImportError, match="jinja2 is required"):
        result.to_html()


def test_cohort_comparison_keeps_a_read_only_mapping() -> None:
    comparison = pycatdap.error.compare_cohorts(_frame(), _frame())
    proxy = MappingProxyType(dict(comparison.distributions))

    replaced = dataclasses.replace(comparison, distributions=proxy)

    assert replaced.distributions is proxy


@pytest.mark.parametrize(
    ("target", "expected_boundary_text"),
    [("label", "bin boundaries: ["), ("y", "X bin boundaries: [")],
)
def test_target_summary_html_file_lists_boundaries(
    target: str, expected_boundary_text: str, tmp_path: Path
) -> None:
    summary = pycatdap.target_summary(_frame(), target, "num", bins=[2.5, 7.5])
    path = tmp_path / "summary.html"

    html = summary.to_html(path)

    assert f"{expected_boundary_text}2.500, 7.500]" in html
    assert path.read_text(encoding="utf-8") == html


@pytest.mark.parametrize(
    ("value", "expected"),
    [(np.int64(3), 3), (np.float32(0.5), 0.5), (np.bool_(True), True), ("a", "a")],
)
def test_jsonable_returns_python_primitives(value: Any, expected: Any) -> None:
    result = _jsonable(value)

    assert result == expected
    assert type(result) is type(expected)


@pytest.mark.parametrize("target", ["label", "y"])
def test_target_summary_rejects_single_integer_bin(target: str) -> None:
    with pytest.raises(ValueError, match="bins must be >= 2"):
        pycatdap.target_summary(_frame(), target, "num", bins=1)


@pytest.mark.parametrize(
    ("target_bins", "error"),
    [(1, "target_bins int must be >= 2"), ("thirds", "got 'thirds'")],
)
def test_target_summary_rejects_bad_target_bins(target_bins: Any, error: str) -> None:
    with pytest.raises(ValueError, match=error):
        pycatdap.target_summary(_frame(), "y", "cat", target_bins=target_bins)


@pytest.mark.parametrize(
    ("target_bins", "n_levels"), [("equal_width", 2), ("fd", 2), (3, 2)]
)
def test_target_summary_discretizes_target(target_bins: Any, n_levels: int) -> None:
    summary = pycatdap.target_summary(_frame(), "y", "cat", target_bins=target_bins)

    observed = summary.counts.loc[summary.counts.sum(axis=1) > 0]
    assert len(observed) >= n_levels
    assert int(summary.counts.to_numpy().sum()) == 200


@pytest.mark.parametrize(
    ("values", "expected"),
    [
        (np.array([1.0]), 2),
        (np.array([0.0] * 8 + [5.0]), 3),
        (np.arange(8.0), 2),
    ],
    ids=["one-value", "zero-iqr", "spread"],
)
def test_freedman_diaconis_bin_count(
    values: np.ndarray[Any, Any], expected: int
) -> None:
    assert _freedman_diaconis_bins(values) == expected


def test_target_summary_needs_a_complete_row() -> None:
    df = pd.DataFrame({"t": ["a", "b"], "x": [None, None]})

    with pytest.raises(ValueError, match="no non-null rows"):
        pycatdap.target_summary(df, "t", "x")


@pytest.mark.parametrize("passed_checks", [True, False])
def test_show_without_warnings_or_checks(
    passed_checks: bool,
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
) -> None:
    df = pd.DataFrame({"g": ["a", "b"] * 20})
    if passed_checks:
        monkeypatch.setitem(sys.modules, "IPython", None)
        monkeypatch.setitem(sys.modules, "IPython.display", None)
    else:
        import types

        package = types.ModuleType("IPython")
        module = types.ModuleType("IPython.display")
        module.display = lambda obj: None  # type: ignore[attr-defined]
        monkeypatch.setitem(sys.modules, "IPython", package)
        monkeypatch.setitem(sys.modules, "IPython.display", module)

    pycatdap.profile(df).show()
    pycatdap.quality_report(df).show()
    pycatdap.suite.AICIndependenceSuite(df, checks=[]).run().show()

    out = capsys.readouterr().out
    assert "ProfileResult — 40 rows × 1 cols\n" in out
    assert "0 warnings" in out
    assert "SuiteResult[AICIndependenceSuite]" in out
    assert "high_missing" not in out
