"""Boundaries that lie outside the range of the data (#228)."""

from __future__ import annotations

import ctypes
from collections.abc import Callable
from typing import Any

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import pytest

import pycatdap

INSIDE = [3.0, 6.0]
CONTAINERS: dict[str, Callable[[list[float]], Any]] = {
    "tuple": tuple,
    "iterator": iter,
    "numpy": np.array,
    "pandas": pd.Series,
    "ctypes": lambda b: (ctypes.c_double * len(b))(*b),
}

OUTSIDE = {
    "above": [3.0, 6.0, 99.0],
    "below": [-99.0, 3.0, 6.0],
    "both sides": [-99.0, 3.0, 6.0, 99.0],
    "infinite": [-np.inf, 3.0, 6.0, np.inf],
    "just outside": [-5e-10, 3.0, 6.0, 8 + 5e-10],
}


@pytest.fixture()
def frame() -> pd.DataFrame:
    rng = np.random.default_rng(0)
    x = rng.uniform(0, 8, 200)
    x[[50, 100]] = [0.0, 8.0]
    return pd.DataFrame(
        {
            "x": x,
            "label": np.where(x + rng.normal(size=200) > 4, "high", "low"),
            "y": x + rng.normal(size=200),
        }
    )


@pytest.fixture()
def frame_with_missing(frame: pd.DataFrame) -> pd.DataFrame:
    return frame.assign(x=frame["x"].where(frame.index >= 20))


def _table(summary: Any) -> pd.DataFrame:
    if isinstance(summary, pycatdap.TargetSummary):
        return summary.counts
    return summary.bin_stats


def test_boundaries_fitted_on_one_half_work_on_the_other() -> None:
    """The holdout check of docs/how-to/choose-binning.md, on German Credit."""
    df = pycatdap.datasets.load_german_credit()
    train = df.sample(frac=0.5, random_state=0)
    test = df.drop(train.index)
    column = "credit_amount"
    fitted = pycatdap.target_summary(train, target="class", explanatory=column)
    assert fitted.intervals is not None
    low, high = test[column].min(), test[column].max()
    inside = [b for b in fitted.intervals if low < b < high]
    assert len(inside) < len(fitted.intervals)

    checked = pycatdap.target_summary(
        test, target="class", explanatory=column, bins=fitted.intervals
    )
    expected = pycatdap.target_summary(
        test, target="class", explanatory=column, bins=inside
    )
    assert checked.delta_aic == expected.delta_aic
    assert int(checked.counts.to_numpy().sum()) == len(test)


@pytest.mark.parametrize("target", ["label", "y"])
@pytest.mark.parametrize("case", OUTSIDE)
@pytest.mark.parametrize("data", ["frame", "frame_with_missing"])
def test_an_outside_boundary_does_not_change_the_result(
    target: str, case: str, data: str, request: pytest.FixtureRequest
) -> None:
    df = request.getfixturevalue(data)
    result = pycatdap.target_summary(df, target, "x", bins=OUTSIDE[case])
    expected = pycatdap.target_summary(df, target, "x", bins=INSIDE)
    pd.testing.assert_frame_equal(_table(result), _table(expected))
    assert result.delta_aic == expected.delta_aic
    assert result.intervals == OUTSIDE[case]


@pytest.mark.parametrize("target", ["label", "y"])
@pytest.mark.parametrize("bins", [[99.0], [-99.0], [-99.0, 99.0], [-5e-10]])
def test_only_outside_boundaries_give_one_bin(
    frame: pd.DataFrame, target: str, bins: list[float]
) -> None:
    result = pycatdap.target_summary(frame, target, "x", bins=bins)
    expected = pycatdap.target_summary(frame, target, "x", bins=[])
    pd.testing.assert_frame_equal(_table(result), _table(expected))
    assert result.delta_aic == pytest.approx(0.0)


@pytest.mark.parametrize("target", ["label", "y"])
@pytest.mark.parametrize(
    "bins", [[3.0, np.nan], [np.nan], [3.0, 3.0], [3.0, 99.0, 99.0]]
)
@pytest.mark.parametrize("values", ["many", "two"])
def test_nan_and_duplicate_boundaries_are_rejected(
    frame: pd.DataFrame, target: str, bins: list[float], values: str
) -> None:
    """Two distinct values are not binned, but a wrong argument still fails."""
    if values == "two":
        frame = frame.assign(x=(frame["x"] > 4).astype(float))
    with pytest.raises(ValueError):
        pycatdap.target_summary(frame, target, "x", bins=bins)


@pytest.mark.parametrize("function", ["summary", "matplotlib", "plotly"])
@pytest.mark.parametrize("values", ["many", "two"])
@pytest.mark.parametrize("container", CONTAINERS)
@pytest.mark.parametrize("bins", [[3.0, np.nan], [3.0, 3.0]])
def test_wrong_boundaries_are_rejected_in_any_container(
    frame: pd.DataFrame, function: str, values: str, container: str, bins: list[float]
) -> None:
    """The check does not depend on the type that holds the boundaries."""
    if function == "plotly":
        pytest.importorskip("plotly")
    if values == "two":
        frame = frame.assign(x=(frame["x"] > 4).astype(float))
    held: Any = CONTAINERS[container](bins)
    with pytest.raises(ValueError):
        if function == "summary":
            pycatdap.target_summary(frame, "y", "x", bins=held)
        else:
            backend: Any = function
            pycatdap.plot_target(frame, "y", "x", bins=held, backend=backend)


@pytest.mark.parametrize("target", ["label", "y"])
def test_a_numpy_bin_count_is_ignored_for_two_values(
    frame: pd.DataFrame, target: str
) -> None:
    """Only a sequence is checked; a count has no effect on such a column."""
    frame = frame.assign(x=(frame["x"] > 4).astype(float))
    count: Any = np.int64(4)
    result = pycatdap.target_summary(frame, target, "x", bins=count)
    expected = pycatdap.target_summary(frame, target, "x")
    pd.testing.assert_frame_equal(_table(result), _table(expected))


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
@pytest.mark.parametrize("kind", ["box", "violin"])
@pytest.mark.parametrize("bins", [[np.nan], [0.5, 0.5]])
def test_plots_reject_wrong_boundaries_for_two_values(
    backend: Any, kind: str, bins: list[float]
) -> None:
    """Two distinct values are drawn without bins; the argument is still checked."""
    if backend == "plotly":
        pytest.importorskip("plotly")
    frame = pd.DataFrame(
        {"x": [0.0, 0.0, 1.0, 1.0, np.nan, np.nan], "y": [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]}
    )
    with pytest.raises(ValueError):
        pycatdap.plot_target(frame, "y", "x", kind=kind, bins=bins, backend=backend)


def _matplotlib_groups(
    monkeypatch: pytest.MonkeyPatch, *args: Any, kind: str, **kwargs: Any
) -> dict[str, list[float]]:
    """Return the values that reach the renderer for each group label."""
    if kind == "scatter":
        ax = pycatdap.plot_target(*args, kind=kind, **kwargs)
        lines = {"mean": [*ax.lines[0].get_xdata()]} if ax.lines else {}
        plt.close(ax.figure)
        return lines
    name = {"box": "boxplot", "violin": "violinplot"}[kind]
    original = getattr(matplotlib.axes.Axes, name)
    seen: list[list[float]] = []

    def spy(self: Any, data: Any, *a: Any, **k: Any) -> Any:
        seen.extend([*group] for group in data)
        return original(self, data, *a, **k)

    with monkeypatch.context() as patch:
        patch.setattr(matplotlib.axes.Axes, name, spy)
        ax = pycatdap.plot_target(*args, kind=kind, **kwargs)
    labels = [t.get_text() for t in ax.get_xticklabels()]
    plt.close(ax.figure)
    return dict(zip(labels, seen, strict=True))


@pytest.mark.parametrize("kind", ["box", "violin", "scatter"])
@pytest.mark.parametrize("case", OUTSIDE)
@pytest.mark.parametrize("data", ["frame", "frame_with_missing"])
def test_matplotlib_plot_ignores_outside_boundaries(
    kind: str,
    case: str,
    data: str,
    request: pytest.FixtureRequest,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    df = request.getfixturevalue(data)
    result, expected = (
        _matplotlib_groups(monkeypatch, df, "y", "x", kind=kind, bins=bins)
        for bins in (OUTSIDE[case], INSIDE)
    )
    assert result == expected
    assert sum(len(group) for group in result.values()) == (
        3 if kind == "scatter" else len(df)
    )


@pytest.mark.parametrize("kind", ["box", "violin", "scatter"])
@pytest.mark.parametrize("case", OUTSIDE)
@pytest.mark.parametrize("data", ["frame", "frame_with_missing"])
def test_plotly_plot_ignores_outside_boundaries(
    kind: str, case: str, data: str, request: pytest.FixtureRequest
) -> None:
    pytest.importorskip("plotly")
    df = request.getfixturevalue(data)
    figures = [
        pycatdap.plot_target(df, "y", "x", kind=kind, bins=bins, backend="plotly")
        for bins in (OUTSIDE[case], INSIDE)
    ]
    assert figures[0].to_json() == figures[1].to_json()
    assert len(figures[0].data) >= (2 if kind == "scatter" else 3)


@pytest.mark.parametrize("target", ["label", "y"])
@pytest.mark.parametrize("edge", ["min", "max"])
def test_a_boundary_at_the_edge_of_large_values(
    frame: pd.DataFrame, target: str, edge: str
) -> None:
    """Adding 1e-9 to a value of 1e12 has no effect."""
    df = frame.assign(x=1e12 + frame["x"].round())
    boundary = float(df["x"].agg(edge))
    result = pycatdap.target_summary(df, target, "x", bins=[boundary])
    table = _table(result)
    sizes = (
        table.sum(axis=0)
        if isinstance(result, pycatdap.TargetSummary)
        else table["count"]
    )
    at_or_below = int((df["x"] <= boundary).sum())
    expected = [n for n in (at_or_below, len(df) - at_or_below) if n]
    assert sorted(sizes) == sorted(expected)


def _group_values(
    monkeypatch: pytest.MonkeyPatch, backend: str, *args: Any, **kwargs: Any
) -> dict[str, list[float]]:
    if backend == "matplotlib":
        return _matplotlib_groups(monkeypatch, *args, **kwargs)
    pytest.importorskip("plotly")
    figure = pycatdap.plot_target(*args, backend="plotly", **kwargs)
    return {trace.name: [*trace.y] for trace in figure.data}


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
@pytest.mark.parametrize("kind", ["box", "violin"])
@pytest.mark.parametrize("bins", [[], [99.0]])
def test_one_bin_and_the_missing_rows_are_separate_groups(
    frame_with_missing: pd.DataFrame,
    backend: str,
    kind: str,
    bins: list[float],
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    df = frame_with_missing
    groups = _group_values(monkeypatch, backend, df, "y", "x", kind=kind, bins=bins)
    is_missing = df["x"].isna()
    assert [*groups.values()] == [
        df.loc[~is_missing, "y"].tolist(),
        df.loc[is_missing, "y"].tolist(),
    ]


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
@pytest.mark.parametrize("kind", ["box", "violin"])
@pytest.mark.parametrize("dtype", ["float64", "int64"])
def test_groups_when_few_values_remain_without_missing_targets(
    backend: str, kind: str, dtype: str, monkeypatch: pytest.MonkeyPatch
) -> None:
    """The column is continuous, but the rows with a target hold one value."""
    df = pd.DataFrame(
        {
            "x": pd.Series([1, 1, 1, 2, 3], dtype=dtype),
            "y": [4.0, 5.0, 6.0, np.nan, np.nan],
        }
    )
    groups = _group_values(monkeypatch, backend, df, "y", "x", kind=kind)
    assert groups == {str(df["x"].iloc[0]): [4.0, 5.0, 6.0]}


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
@pytest.mark.parametrize("bins", [[99.0], [-99.0]])
def test_scatter_without_a_boundary_in_range_has_no_bin_means(
    frame: pd.DataFrame, backend: str, bins: list[float]
) -> None:
    if backend == "plotly":
        pytest.importorskip("plotly")
    result = pycatdap.plot_target(
        frame, "y", "x", kind="scatter", bins=bins, backend=backend
    )
    if backend == "plotly":
        assert [trace.name for trace in result.data] == ["points"]
    else:
        assert not result.lines
        plt.close(result.figure)
