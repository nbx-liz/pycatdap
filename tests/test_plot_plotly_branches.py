"""Branch tests for the Plotly plotting backend."""

from __future__ import annotations

import sys
from typing import Any

import numpy as np
import pandas as pd
import pytest

pytest.importorskip("plotly.graph_objects")

from pycatdap import target_summary  # noqa: E402
from pycatdap.catdap1 import catdap1  # noqa: E402
from pycatdap.catdap2 import catdap2  # noqa: E402
from pycatdap.plot import plotly as ply  # noqa: E402


def _frame(missing_x: bool = False) -> pd.DataFrame:
    x = np.linspace(0.0, 10.0, 200)
    y = np.where(x < 5.0, 1.0, 9.0) + np.tile([0.0, 0.5], 100)
    cat = np.where(x < 5.0, "low", "high").astype(object)
    xs = x.copy()
    if missing_x:
        xs[:10] = np.nan
        cat[:10] = None
    return pd.DataFrame(
        {
            "num": xs,
            "cat": cat,
            "y": y,
            "label": np.where(x < 5.0, "no", "yes").astype(object),
        }
    )


def _types(fig: Any) -> list[str]:
    return [t.type for t in fig.data]


def test_import_error_names_plotly_extra(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setitem(sys.modules, "plotly.graph_objects", None)
    monkeypatch.setitem(sys.modules, "plotly", None)

    with pytest.raises(ImportError, match=r"pycatdap\[plotly\]"):
        ply.plot_missing(pd.DataFrame({"a": [1]}))


@pytest.mark.parametrize("response", [None, "cat"])
def test_aic_comparison_catdap1(response: str | None) -> None:
    result = catdap1(_frame()[["label", "cat"]], response_names=["label", "cat"])

    fig = ply.aic_comparison_plot(result, response=response)

    name = response or "label"
    assert fig.layout.title.text == f"AIC Comparison (response: {name})"
    assert len(fig.data[0].y) == 1


def test_aic_comparison_catdap2_values() -> None:
    result = catdap2(_frame()[["label", "cat"]], pool=[2, 2], response_name="label")

    fig = ply.aic_comparison_plot(result)

    assert list(fig.data[0].x) == pytest.approx(list(result.aic["aic"]))


@pytest.mark.parametrize(
    ("column", "kind", "trace", "ytitle"),
    [
        ("num", "auto", "histogram", "Frequency"),
        ("cat", "auto", "bar", "Count"),
        ("num", "bar", "bar", "Count"),
    ],
)
def test_plot_variable_dispatch(
    column: str, kind: str, trace: str, ytitle: str
) -> None:
    fig = ply.plot_variable(_frame(), column, kind=kind)

    assert _types(fig) == [trace]
    assert fig.layout.yaxis.title.text == ytitle


@pytest.mark.parametrize(
    ("column", "kind", "error", "match"),
    [
        ("nope", "auto", KeyError, "not found"),
        ("num", "pie", ValueError, "got 'pie'"),
    ],
)
def test_plot_variable_rejections(
    column: str, kind: str, error: type[Exception], match: str
) -> None:
    with pytest.raises(error, match=match):
        ply.plot_variable(_frame(), column, kind=kind)


@pytest.mark.parametrize(
    ("target", "explanatory", "error"),
    [("nope", "num", "target column"), ("label", "nope", "explanatory column")],
)
def test_plot_target_missing_column(target: str, explanatory: str, error: str) -> None:
    with pytest.raises(KeyError, match=error):
        ply.plot_target(_frame(), target, explanatory)


@pytest.mark.parametrize(
    ("kind", "trace"),
    [("auto", "box"), ("box", "box"), ("violin", "violin"), ("hist", "histogram")],
)
def test_categorical_target_continuous_explanatory(kind: str, trace: str) -> None:
    fig = ply.plot_target(_frame(), "label", "num", kind=kind)

    assert _types(fig) == [trace, trace]
    assert [t.name for t in fig.data] == ["no", "yes"]
    assert fig.layout.title.text == "num by label"
    assert fig.layout.barmode == ("overlay" if kind == "hist" else None)


def test_categorical_target_unsupported_kind() -> None:
    with pytest.raises(ValueError, match="unsupported kind 'scatter'"):
        ply.plot_target(_frame(), "label", "num", kind="scatter")


@pytest.mark.parametrize(
    ("kind", "trace", "n_traces"), [("stacked", "bar", 2), ("mosaic", "scatter", 4)]
)
def test_categorical_pair(kind: str, trace: str, n_traces: int) -> None:
    fig = ply.plot_target(_frame(), "label", "cat", kind=kind)

    assert _types(fig) == [trace] * n_traces
    assert fig.layout.title.text == "label × cat"


def test_mosaic_rejects_empty_table() -> None:
    with pytest.raises(ValueError, match="sum must be positive"):
        ply.mosaic_plot(pd.DataFrame(np.zeros((2, 2))))


@pytest.mark.parametrize("kind", ["box", "violin"])
@pytest.mark.parametrize(
    ("explanatory", "missing"),
    [("cat", False), ("cat", True), ("num", False), ("num", True)],
)
def test_regression_distribution_kinds(
    kind: str, explanatory: str, missing: bool
) -> None:
    df = _frame(missing_x=missing)

    fig = ply.plot_target(df, "y", explanatory, kind=kind)

    names = [t.name for t in fig.data]
    assert set(_types(fig)) == {kind}
    assert ("_missing_" in names) is missing
    # every row lands in exactly one group
    assert sum(len(t.y) for t in fig.data) == len(df)
    expected = 2 if explanatory == "cat" else 10
    assert len(names) == expected + int(missing)


@pytest.mark.parametrize("kind", ["box", "violin"])
def test_regression_distribution_single_bin(kind: str) -> None:
    x = np.full(30, 1.5)
    x[:2] = [2.5, 3.5]
    df = pd.DataFrame({"x": x, "y": np.arange(30.0)})

    fig = ply.plot_target(df, "y", "x", kind=kind)

    assert [t.name for t in fig.data] == ["[1.5, 3.5]"]
    assert len(fig.data[0].y) == 30


def test_regression_bin_means() -> None:
    df = _frame()
    summary = target_summary(df, "y", "num", bins=4)

    fig = ply.plot_target(df, "y", "num", kind="bin_means", bins=4)

    assert _types(fig) == ["bar"]
    assert list(fig.data[0].y) == pytest.approx(
        summary.bin_stats["target_mean"].tolist()
    )
    assert f"ΔAIC={summary.delta_aic:.2f}" in fig.layout.title.text


def test_regression_scatter_overlays_bin_means() -> None:
    df = _frame(missing_x=True)

    fig = ply.plot_target(df, "y", "num", kind="scatter", bins=2)

    points, means = fig.data
    assert points.type == "scattergl"
    assert len(points.x) == 190
    assert means.name == "bin mean"
    assert means.y[0] < means.y[1]


@pytest.mark.parametrize("bins", [[], [2.0, 2.0 + 1e-12]], ids=["none", "empty-bin"])
def test_regression_scatter_without_overlay(bins: list[float]) -> None:
    fig = ply.plot_target(_frame(), "y", "num", kind="scatter", bins=bins)

    assert _types(fig) == ["scattergl"]


def test_regression_scatter_rejects_categorical_explanatory() -> None:
    with pytest.raises(ValueError, match="requires a continuous explanatory"):
        ply.plot_target(_frame(), "y", "cat", kind="scatter")


def test_regression_hist_groups_include_missing() -> None:
    fig = ply.plot_target(_frame(missing_x=True), "y", "cat", kind="hist")

    assert [t.name for t in fig.data] == ["_missing_", "high", "low"]
    assert [len(t.x) for t in fig.data] == [10, 100, 90]
    assert fig.layout.barmode == "overlay"


def test_regression_unsupported_kind() -> None:
    with pytest.raises(ValueError, match="not supported for a continuous target"):
        ply.plot_target(_frame(), "y", "cat", kind="stacked")


@pytest.mark.parametrize(
    ("table", "stars", "bound"),
    [
        (pd.DataFrame(np.zeros((2, 2))), 0, 1.0),
        (pd.DataFrame(np.full((2, 2), np.nan)), 0, 1.0),
        (pd.DataFrame([[-3.0, 2.0], [np.nan, -1.0]]), 2, 3.0),
    ],
    ids=["all-zero", "all-nan", "mixed"],
)
def test_aic_heatmap_scaling(table: pd.DataFrame, stars: int, bound: float) -> None:
    fig = ply.aic_heatmap(table)

    assert (fig.data[0].zmin, fig.data[0].zmax) == (-bound, bound)
    assert len(fig.layout.annotations) == stars


def test_aic_heatmap_accepts_result_without_threshold() -> None:
    result = catdap1(_frame()[["label", "cat"]])

    fig = ply.aic_heatmap(result, threshold=None)

    assert len(fig.layout.annotations) == 0
    assert list(fig.data[0].x) == [str(c) for c in result.aic.columns]


def test_aic_heatmap_rejects_other_types() -> None:
    with pytest.raises(TypeError, match="got list"):
        ply.aic_heatmap([[1.0]])  # type: ignore[arg-type]


@pytest.mark.parametrize(
    ("table", "error", "match"),
    [
        (
            lambda: target_summary(_frame(), "y", "cat"),
            TypeError,
            "does not support RegressionTargetSummary",
        ),
        (lambda: pd.DataFrame(np.zeros((2, 2))), ValueError, "must be positive"),
        (lambda: [1, 2], TypeError, "got list"),
    ],
    ids=["regression-summary", "empty-table", "list"],
)
def test_association_plot_rejections(
    table: Any, error: type[Exception], match: str
) -> None:
    with pytest.raises(error, match=match):
        ply.association_plot(table())


@pytest.mark.parametrize(
    ("table", "threshold", "stars"),
    [
        (pd.DataFrame([[5, 5], [5, 5]]), 2.0, 0),
        (pd.DataFrame([[50, 0], [0, 50]]), 2.0, 4),
        (pd.DataFrame([[50, 0], [0, 50]]), None, 0),
    ],
    ids=["independent", "associated", "no-threshold"],
)
def test_association_plot_stars(
    table: pd.DataFrame, threshold: float | None, stars: int
) -> None:
    fig = ply.association_plot(table, threshold=threshold)

    assert len(fig.layout.annotations) == stars


def test_association_plot_uses_summary_residuals() -> None:
    summary = target_summary(_frame(), "label", "cat")

    fig = ply.association_plot(summary)

    assert np.allclose(fig.data[0].z, summary.pearson_residuals.to_numpy())


@pytest.mark.parametrize(
    ("normalize", "expected"),
    [("true", [[0.5, 0.5], [0.0, 1.0]]), (None, [[1.0, 1.0], [0.0, 2.0]])],
)
def test_confusion_values_and_annotations(
    normalize: str | None, expected: list[list[float]]
) -> None:
    fig = ply.plot_confusion(
        np.array([0, 0, 1, 1]), np.array([0, 1, 1, 1]), normalize=normalize
    )

    assert np.allclose(fig.data[0].z, expected)
    fmt = "{:.2f}" if normalize else "{:.0f}"
    assert [a.text for a in fig.layout.annotations] == [
        fmt.format(v) for row in expected for v in row
    ]


def test_confusion_without_values() -> None:
    fig = ply.plot_confusion(np.array([0, 1]), np.array([0, 1]), show_values=False)

    assert len(fig.layout.annotations) == 0


@pytest.mark.parametrize(
    ("kwargs", "error", "match"),
    [
        ({"var": "nope"}, KeyError, "not in df.columns"),
        ({"var": "g", "y_true": [0]}, ValueError, "length must equal"),
        ({"var": "empty"}, ValueError, "no non-NA categories"),
    ],
)
def test_confusion_by_slice_rejections(
    kwargs: dict[str, Any], error: type[Exception], match: str
) -> None:
    df = pd.DataFrame({"g": ["a", "b"], "empty": [None, None]})
    args: dict[str, Any] = {"y_true": [0, 1], "y_pred": [0, 1], **kwargs}

    with pytest.raises(error, match=match):
        ply.plot_confusion_by_slice(df, **args)


@pytest.mark.parametrize("labels", [None, [0, 1]])
def test_confusion_by_slice_grid(labels: list[int] | None) -> None:
    df = pd.DataFrame({"g": list("abcd") * 3})
    y = np.tile([0, 0, 0, 0, 1, 1, 1, 1], 2)[:12]

    fig = ply.plot_confusion_by_slice(df, y, y, "g", labels=labels, n_cols=3)

    assert _types(fig) == ["heatmap"] * 4
    assert [a.text for a in fig.layout.annotations] == [f"g = {c}" for c in "abcd"]
    assert (fig.layout.height, fig.layout.width) == (700, 1050)


@pytest.mark.parametrize(
    ("kind", "color_by", "traces", "title"),
    [
        ("scatter_pred_resid", None, ["scatter"], "Residuals vs predictions"),
        ("scatter_pred_resid", [1, 2, 3], ["scatter"], "Residuals vs predictions"),
        ("scatter_true_pred", None, ["scatter", "scatter"], "Predictions vs truth"),
        ("histogram", None, ["histogram"], "Residual histogram"),
    ],
)
def test_residual_plot_kinds(
    kind: str, color_by: list[int] | None, traces: list[str], title: str
) -> None:
    color = None if color_by is None else np.array(color_by)

    fig = ply.residual_plot(
        np.array([1.0, 2.0, 3.0]), np.array([1.0, 1.0, 5.0]), kind=kind, color_by=color
    )

    assert _types(fig) == traces
    assert fig.layout.title.text == title
    if color_by is not None:
        assert list(fig.data[0].marker.color) == color_by


@pytest.mark.parametrize(
    ("kwargs", "match"),
    [({"color_by": np.arange(2)}, "color_by length"), ({"kind": "qq"}, "'qq'")],
)
def test_residual_plot_rejections(kwargs: dict[str, Any], match: str) -> None:
    with pytest.raises(ValueError, match=match):
        ply.residual_plot(np.arange(3.0), np.arange(3.0), **kwargs)


@pytest.mark.parametrize(
    ("series", "bins", "labels"),
    [
        (pd.Series(list("bbaa") * 5), None, ["a", "b"]),
        (
            pd.Series(pd.Categorical(list("bbaa") * 5, categories=["b", "z", "a"])),
            None,
            ["b", "a"],
        ),
        (pd.Series(np.arange(20.0)), 2, ["[0.00, 9.50)", "[9.50, 19.00)"]),
        (pd.Series(np.full(20, 3.0)), None, ["[3.00, 3.00]"]),
    ],
    ids=["object", "categorical", "equal-width", "constant-auto"],
)
def test_residual_by_category_groups(
    series: pd.Series, bins: int | None, labels: list[str]
) -> None:
    df = pd.DataFrame({"v": series})

    fig = ply.residual_by_category(df, np.arange(20.0), np.zeros(20), "v", bins=bins)

    assert [t.name for t in fig.data] == labels
    assert sum(len(t.y) for t in fig.data) == 20


@pytest.mark.parametrize(
    ("var", "y_true", "error", "match"),
    [
        ("nope", [1.0, 2.0], KeyError, "not in df.columns"),
        ("nan", [1.0, 2.0], ValueError, "no finite values"),
        ("none", [1.0, 2.0], ValueError, "no non-NA categories"),
    ],
)
def test_residual_by_category_rejections(
    var: str, y_true: list[float], error: type[Exception], match: str
) -> None:
    df = pd.DataFrame({"nan": [np.nan, np.nan], "none": [None, None]})

    with pytest.raises(error, match=match):
        ply.residual_by_category(df, y_true, [0.0, 0.0], var)


def test_residual_by_category_length_must_match_frame() -> None:
    df = pd.DataFrame({"x": [1.0, 2.0]})

    with pytest.raises(ValueError, match=r"does not match len\(df\)"):
        ply.residual_by_category(df, [1.0], [0.0], "x")


@pytest.mark.parametrize(
    ("abs_values", "has_lines"),
    [(np.arange(40.0), True), (np.full(40, 2.0), False)],
    ids=["spread", "constant"],
)
def test_residual_pool_plot_boundaries(
    abs_values: np.ndarray[Any, Any], has_lines: bool
) -> None:
    fig = ply.residual_pool_plot(abs_values, np.zeros(40))

    assert _types(fig) == ["histogram"]
    assert bool(fig.layout.shapes) is has_lines


@pytest.mark.parametrize("strategy", ["aic", "quantile", "equal_width"])
def test_calibration_curve_traces(strategy: str) -> None:
    proba = np.linspace(0.05, 0.95, 100)
    y = (proba > 0.5).astype(int)

    fig = ply.calibration_curve(y, proba, strategy=strategy)

    assert [t.name for t in fig.data] == ["perfect", "model"]
    assert fig.layout.title.text == f"Reliability diagram ({strategy})"


def test_regression_calibration_reference_spans_data() -> None:
    y = np.arange(100.0)

    fig = ply.regression_calibration_curve(y, y, n_quantiles=4)

    perfect, model = fig.data
    assert list(perfect.x) == pytest.approx([min(model.x), max(model.x)])
    assert list(model.x) == pytest.approx([12.0, 37.0, 62.0, 87.0])


def test_multiclass_calibration_one_trace_per_class() -> None:
    y = np.array([0, 1, 2] * 20)
    proba = np.eye(3)[y] * 0.7 + 0.1

    fig = ply.multiclass_calibration_curve(y, proba)

    assert [t.name for t in fig.data] == ["perfect", "class 0", "class 1", "class 2"]
