"""Branch tests for the matplotlib plotting backend."""

from __future__ import annotations

import sys
from collections.abc import Iterator
from typing import Any

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402
import pandas as pd  # noqa: E402
import pytest  # noqa: E402

from pycatdap import target_summary  # noqa: E402
from pycatdap.catdap1 import catdap1  # noqa: E402
from pycatdap.catdap2 import catdap2  # noqa: E402
from pycatdap.plot import matplotlib as mpl  # noqa: E402


@pytest.fixture(autouse=True)
def _close_figures() -> Iterator[None]:
    yield
    plt.close("all")


@pytest.fixture()
def axes() -> Any:
    _, ax = plt.subplots()
    return ax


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


def _star_count(ax: Any) -> int:
    return sum(t.get_text() == "*" for t in ax.texts)


def _tick_texts(ax: Any) -> list[str]:
    return [t.get_text() for t in ax.get_xticklabels()]


def test_import_error_names_plot_extra(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setitem(sys.modules, "matplotlib.pyplot", None)

    with pytest.raises(ImportError, match=r"pycatdap\[plot\]"):
        mpl.plot_missing(pd.DataFrame({"a": [1]}))


@pytest.mark.parametrize("response", [None, "cat"])
def test_aic_comparison_catdap1_on_given_axes(response: str | None, axes: Any) -> None:
    result = catdap1(_frame()[["label", "cat"]], response_names=["label", "cat"])

    out = mpl.aic_comparison_plot(result, response=response, ax=axes)

    name = response or "label"
    assert out is axes
    assert out.get_title() == f"AIC Comparison (response: {name})"
    assert len(out.patches) == 1


def test_aic_comparison_catdap2_bar_widths_are_aic_values() -> None:
    result = catdap2(_frame()[["label", "cat"]], pool=[2, 2], response_name="label")

    ax = mpl.aic_comparison_plot(result)

    assert [p.get_width() for p in ax.patches] == pytest.approx(list(result.aic["aic"]))


def test_mosaic_falls_back_to_rectangles_without_statsmodels(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setitem(sys.modules, "statsmodels.graphics.mosaicplot", None)
    table = pd.DataFrame(
        {"p": [30, 10], "q": [20, 40]},
        index=pd.Index(["a", "b"], name="Y"),
    )
    table.columns.name = "X"

    ax = mpl.mosaic_plot(table)

    rects = [(p.get_x(), p.get_y(), p.get_width(), p.get_height()) for p in ax.patches]
    expected = [
        (0.0, 0.0, 0.4, 0.75),
        (0.0, 0.75, 0.4, 0.25),
        (0.4, 0.0, 0.6, 1 / 3),
        (0.4, 1 / 3, 0.6, 2 / 3),
    ]
    assert np.allclose(rects, expected)
    assert (ax.get_xlabel(), ax.get_ylabel()) == ("X", "Y")
    assert ax.get_title() == "Mosaic Plot"


@pytest.mark.parametrize(
    ("column", "kind", "n_patches", "ylabel"),
    [("num", "auto", 10, "Frequency"), ("cat", "auto", 2, "Count")],
)
def test_plot_variable_draws_on_given_axes(
    column: str, kind: str, n_patches: int, ylabel: str, axes: Any
) -> None:
    out = mpl.plot_variable(_frame(), column, kind=kind, ax=axes)

    assert out is axes
    assert len(out.patches) == n_patches
    assert (out.get_xlabel(), out.get_ylabel()) == (column, ylabel)


@pytest.mark.parametrize(
    ("target", "explanatory", "error"),
    [("nope", "num", "target column"), ("label", "nope", "explanatory column")],
)
def test_plot_target_missing_column(target: str, explanatory: str, error: str) -> None:
    with pytest.raises(KeyError, match=error):
        mpl.plot_target(_frame(), target, explanatory)


@pytest.mark.parametrize(
    ("kind", "title", "xlabel", "ylabel"),
    [
        ("auto", "num by label", "label", "num"),
        ("violin", "num by label", "label", "num"),
        ("box", "num by label", "label", "num"),
        ("hist", "num by label", "num", "Frequency"),
    ],
)
def test_categorical_target_continuous_explanatory(
    kind: str, title: str, xlabel: str, ylabel: str, axes: Any
) -> None:
    out = mpl.plot_target(_frame(), "label", "num", kind=kind, ax=axes)

    assert out is axes
    assert (out.get_title(), out.get_xlabel(), out.get_ylabel()) == (
        title,
        xlabel,
        ylabel,
    )
    if kind == "hist":
        assert [t.get_text() for t in out.get_legend().get_texts()] == ["no", "yes"]
    else:
        assert _tick_texts(out) == ["no", "yes"]


def test_categorical_target_unsupported_kind() -> None:
    with pytest.raises(ValueError, match="unsupported kind 'scatter'"):
        mpl.plot_target(_frame(), "label", "num", kind="scatter")


@pytest.mark.parametrize(
    ("kind", "title"),
    [("stacked", "label × cat"), ("mosaic", "Mosaic: label × cat")],
)
def test_categorical_pair_titles(kind: str, title: str) -> None:
    ax = mpl.plot_target(_frame(), "label", "cat", kind=kind)

    assert ax.get_title() == title


@pytest.mark.parametrize("kind", ["box", "violin"])
@pytest.mark.parametrize(
    ("explanatory", "missing"),
    [("cat", False), ("cat", True), ("num", False), ("num", True)],
)
def test_regression_distribution_kinds(
    kind: str, explanatory: str, missing: bool
) -> None:
    df = _frame(missing_x=missing)

    ax = mpl.plot_target(df, "y", explanatory, kind=kind)

    labels = _tick_texts(ax)
    assert ax.get_title() == f"y by {explanatory}"
    assert ("_missing_" in labels) is missing
    if explanatory == "cat":
        assert [lbl for lbl in labels if lbl != "_missing_"] == ["high", "low"]
    else:
        # decile bins, plus the missing pseudo-bin
        assert len(labels) == 10 + int(missing)
        assert ax.get_xticklabels()[0].get_rotation() == 45


@pytest.mark.parametrize("kind", ["box", "violin"])
def test_regression_distribution_single_bin(kind: str) -> None:
    x = np.full(30, 1.5)
    x[:2] = [2.5, 3.5]
    df = pd.DataFrame({"x": x, "y": np.arange(30.0)})

    ax = mpl.plot_target(df, "y", "x", kind=kind)

    assert _tick_texts(ax) == ["[1.5, 3.5]"]


@pytest.mark.parametrize("bins", [2, 8])
def test_regression_bin_means_heights(bins: int, axes: Any) -> None:
    df = _frame()
    summary = target_summary(df, "y", "num", bins=bins)

    out = mpl.plot_target(df, "y", "num", kind="bin_means", bins=bins, ax=axes)

    assert [p.get_height() for p in out.patches] == pytest.approx(
        summary.bin_stats["target_mean"].tolist()
    )
    assert out.get_ylabel() == "mean(y)"
    rotation = out.get_xticklabels()[0].get_rotation()
    assert rotation == (45 if bins > 6 else 0)


def test_regression_scatter_overlays_bin_means() -> None:
    df = _frame(missing_x=True)

    ax = mpl.plot_target(df, "y", "num", kind="scatter", bins=2)

    assert len(ax.collections[0].get_offsets()) == 190
    (line,) = ax.get_lines()
    assert len(line.get_xdata()) == 2
    assert line.get_ydata()[0] < line.get_ydata()[1]


def test_regression_scatter_without_bins_has_no_overlay() -> None:
    ax = mpl.plot_target(_frame(), "y", "num", kind="scatter", bins=[])

    assert len(ax.get_lines()) == 0
    assert ax.get_title().startswith("y vs num")


def test_regression_scatter_skips_overlay_when_bins_are_empty() -> None:
    # A boundary beyond the data leaves fewer observed bins than intervals.
    df = _frame()
    ax = mpl.plot_target(df, "y", "num", kind="scatter", bins=[2.0, 2.0 + 1e-12])

    assert len(ax.get_lines()) == 0


def test_regression_scatter_rejects_categorical_explanatory() -> None:
    with pytest.raises(ValueError, match="requires a continuous explanatory"):
        mpl.plot_target(_frame(), "y", "cat", kind="scatter")


def test_regression_hist_draws_one_histogram_per_group() -> None:
    ax = mpl.plot_target(_frame(missing_x=True), "y", "cat", kind="hist")

    # The missing pseudo-group is drawn; matplotlib legends omit "_" labels.
    counts = [sum(p.get_height() for p in c) for c in ax.containers]
    assert counts == [10, 100, 90]
    assert ax.get_xlabel() == "y"


def test_regression_unsupported_kind() -> None:
    with pytest.raises(ValueError, match="not supported for a continuous target"):
        mpl.plot_target(_frame(), "y", "cat", kind="stacked")


@pytest.mark.parametrize(
    ("table", "stars"),
    [
        (pd.DataFrame(np.zeros((2, 2))), 0),
        (pd.DataFrame(np.full((2, 2), np.nan)), 0),
        (pd.DataFrame(np.arange(-7.0, 7.0).reshape(2, 7)), 7),
    ],
    ids=["all-zero", "all-nan", "wide"],
)
def test_aic_heatmap_scaling(table: pd.DataFrame, stars: int, axes: Any) -> None:
    out = mpl.aic_heatmap(table, ax=axes)

    norm = out.get_images()[0].norm
    finite = table.to_numpy()[np.isfinite(table.to_numpy())]
    bound = float(np.abs(finite).max()) if finite.size else 0.0
    assert (norm.vmin, norm.vmax) == (-(bound or 1.0), bound or 1.0)
    assert _star_count(out) == stars


def test_aic_heatmap_accepts_result_and_disables_threshold() -> None:
    result = catdap1(_frame()[["label", "cat"]])

    ax = mpl.aic_heatmap(result, threshold=None)

    assert _star_count(ax) == 0
    assert _tick_texts(ax) == [str(c) for c in result.aic.columns]


def test_aic_heatmap_rejects_other_types() -> None:
    with pytest.raises(TypeError, match="got list"):
        mpl.aic_heatmap([[1.0]])  # type: ignore[arg-type]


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
        mpl.association_plot(table())


def test_association_plot_wide_table_and_no_threshold(axes: Any) -> None:
    table = pd.DataFrame(np.arange(1, 15).reshape(2, 7))

    out = mpl.association_plot(table, threshold=None, ax=axes)

    assert _star_count(out) == 0
    assert (out.get_xlabel(), out.get_ylabel()) == ("", "")
    assert out.get_xticklabels()[0].get_rotation() == 45


@pytest.mark.parametrize(
    "table",
    [pd.DataFrame([[5, 5], [5, 5]]), pd.DataFrame([[50, 0], [0, 50]])],
    ids=["independent", "associated"],
)
def test_association_plot_star_per_strong_cell(table: pd.DataFrame) -> None:
    ax = mpl.association_plot(table)

    assert _star_count(ax) == (0 if table.iloc[0, 1] else 4)


def test_plot_missing_many_columns_rotates_ticks(axes: Any) -> None:
    df = pd.DataFrame({f"c{i}": [1.0, np.nan] for i in range(7)})

    out = mpl.plot_missing(df, ax=axes)

    assert [p.get_height() for p in out.patches] == [1] * 7
    assert out.get_xticklabels()[0].get_rotation() == 45


@pytest.mark.parametrize(
    ("normalize", "expected"),
    [
        ("true", [[0.5, 0.5], [0.0, 1.0]]),
        ("pred", [[1.0, 1 / 3], [0.0, 2 / 3]]),
        ("all", [[0.25, 0.25], [0.0, 0.5]]),
        (None, [[1.0, 1.0], [0.0, 2.0]]),
    ],
)
def test_confusion_matrix_normalisation(
    normalize: str | None, expected: list[list[float]], axes: Any
) -> None:
    out = mpl.plot_confusion(
        np.array([0, 0, 1, 1]), np.array([0, 1, 1, 1]), normalize=normalize, ax=axes
    )

    assert np.allclose(out.get_images()[0].get_array(), expected)
    fmt = ".2f" if normalize else ".0f"
    assert [t.get_text() for t in out.texts] == [
        format(v, fmt) for row in expected for v in row
    ]


def test_confusion_all_normalisation_of_empty_counts_stays_zero() -> None:
    matrix, labels = mpl._build_confusion_matrix(
        np.array([0]), np.array([0]), [1, 2], "all"
    )

    assert labels == ["1", "2"]
    assert matrix.sum() == 0.0


def test_confusion_rejects_unknown_normalize() -> None:
    with pytest.raises(ValueError, match="unknown normalize='rows'"):
        mpl.plot_confusion(np.array([0]), np.array([0]), normalize="rows")


def test_confusion_many_classes_without_values() -> None:
    y = np.arange(7)

    ax = mpl.plot_confusion(y, y, show_values=False)

    assert len(ax.texts) == 0
    assert ax.get_xticklabels()[0].get_rotation() == 45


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
        mpl.plot_confusion_by_slice(df, **args)


def test_confusion_by_slice_hides_unused_panels() -> None:
    df = pd.DataFrame({"g": list("abcd") * 3})
    y = np.tile([0, 0, 0, 0, 1, 1, 1, 1], 2)[:12]

    fig = mpl.plot_confusion_by_slice(df, y, y, "g", n_cols=3)

    titles = [ax.get_title() for ax in fig.axes if ax.get_title()]
    assert titles == ["g = a", "g = b", "g = c", "g = d"]
    assert sum(not ax.axison for ax in fig.axes) == 2


def test_residual_values_length_mismatch() -> None:
    with pytest.raises(ValueError, match="same length"):
        mpl.residual_plot(np.array([1.0, 2.0]), np.array([1.0]))


@pytest.mark.parametrize(
    ("color_by", "n_axes"),
    [(np.arange(4.0), 2), (np.array(list("abab")), 1), (None, 1)],
    ids=["numeric", "string", "none"],
)
def test_residual_scatter_colorbar_only_for_numeric(
    color_by: Any, n_axes: int, axes: Any
) -> None:
    y = np.arange(4.0)

    out = mpl.residual_plot(y, y[::-1], color_by=color_by, ax=axes)

    assert len(out.figure.axes) == n_axes
    assert out.get_title() == "Residuals vs predictions"


def test_residual_color_by_length_mismatch() -> None:
    with pytest.raises(ValueError, match="color_by length"):
        mpl.residual_plot(np.arange(3.0), np.arange(3.0), color_by=np.arange(2))


@pytest.mark.parametrize(
    ("kind", "title"),
    [
        ("scatter_true_pred", "Predictions vs truth"),
        ("histogram", "Residual histogram"),
    ],
)
def test_residual_plot_other_kinds(kind: str, title: str) -> None:
    ax = mpl.residual_plot(np.arange(5.0), np.zeros(5), kind=kind)

    assert ax.get_title() == title


def test_residual_plot_unknown_kind() -> None:
    with pytest.raises(ValueError, match="unknown kind='qq'"):
        mpl.residual_plot(np.arange(3.0), np.arange(3.0), kind="qq")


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
        (pd.Series(np.full(20, 3.0)), 4, ["[3]"]),
        (pd.Series(np.full(20, 3.0)), None, ["[3.00, 3.00]"]),
    ],
    ids=["object", "categorical", "equal-width", "constant-int", "constant-auto"],
)
def test_residual_by_category_groups(
    series: pd.Series, bins: int | None, labels: list[str], axes: Any
) -> None:
    df = pd.DataFrame({"v": series})

    out = mpl.residual_by_category(
        df, np.arange(20.0), np.zeros(20), "v", bins=bins, ax=axes
    )

    assert _tick_texts(out) == labels
    assert out.get_title() == "Residuals by v"


def test_residual_by_category_many_groups_rotates_ticks() -> None:
    df = pd.DataFrame({"v": [f"g{i}" for i in range(7)]})

    ax = mpl.residual_by_category(df, np.arange(7.0), np.zeros(7), "v")

    assert ax.get_xticklabels()[0].get_rotation() == 45


@pytest.mark.parametrize(
    ("var", "y_true", "error", "match"),
    [
        ("nope", [1.0, 2.0], KeyError, "not in df.columns"),
        ("x", [1.0], ValueError, "same length"),
        ("x", [1.0, 2.0, 3.0], ValueError, "same length"),
        ("nan", [1.0, 2.0], ValueError, "no finite values"),
        ("none", [1.0, 2.0], ValueError, "no non-NA categories"),
    ],
)
def test_residual_by_category_rejections(
    var: str, y_true: list[float], error: type[Exception], match: str
) -> None:
    df = pd.DataFrame({"x": [1.0, 2.0], "nan": [np.nan, np.nan], "none": [None, None]})

    with pytest.raises(error, match=match):
        mpl.residual_by_category(df, y_true, [0.0, 0.0], var)


def test_residual_by_category_length_must_match_frame() -> None:
    df = pd.DataFrame({"x": [1.0, 2.0]})

    with pytest.raises(ValueError, match=r"does not match len\(df\)"):
        mpl.residual_by_category(df, [1.0], [0.0], "x")


def test_equal_width_labels_without_finite_values() -> None:
    values = np.array([np.nan, np.nan])

    labels, codes = mpl._equal_width_bin_labels(values, np.isfinite(values), 3)

    assert labels == []
    assert codes.tolist() == [-1, -1]


@pytest.mark.parametrize(
    ("abs_values", "n_lines"),
    [(np.arange(40.0), 3), (np.full(40, 2.0), 0)],
    ids=["spread", "constant"],
)
def test_residual_pool_plot_boundaries(
    abs_values: np.ndarray[Any, Any], n_lines: int, axes: Any
) -> None:
    out = mpl.residual_pool_plot(abs_values, np.zeros(40), ax=axes, bins=5)

    assert len(out.get_lines()) <= n_lines
    assert bool(out.get_lines()) is bool(n_lines)
    assert len(out.patches) == 5


@pytest.mark.parametrize("strategy", ["aic", "quantile", "equal_width"])
def test_calibration_curve_on_given_axes(strategy: str, axes: Any) -> None:
    proba = np.linspace(0.05, 0.95, 100)
    y = (proba > 0.5).astype(int)

    out = mpl.calibration_curve(y, proba, strategy=strategy, ax=axes)

    assert out.get_title() == f"Reliability diagram ({strategy})"
    assert [t.get_text() for t in out.get_legend().get_texts()] == ["perfect", "model"]


@pytest.mark.parametrize("value", [0.0, 100.0])
def test_regression_calibration_constant_prediction_widens_reference(
    value: float, axes: Any
) -> None:
    pred = np.full(20, value)

    out = mpl.regression_calibration_curve(pred, pred, ax=axes)

    lo, hi = out.get_lines()[0].get_xdata()
    margin = max(abs(value) * 0.05, 1e-6)
    assert (lo, hi) == pytest.approx((value - margin, value + margin))


def test_multiclass_calibration_on_given_axes(axes: Any) -> None:
    y = np.array([0, 1, 2] * 20)
    proba = np.eye(3)[y] * 0.7 + 0.1

    with pytest.warns(FutureWarning, match="'label'"):
        out = mpl.multiclass_calibration_curve(y, proba, ax=axes, label="ignored")

    texts = [t.get_text() for t in out.get_legend().get_texts()]
    assert texts == ["perfect", "class 0", "class 1", "class 2"]
