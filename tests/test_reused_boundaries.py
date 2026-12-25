"""Boundaries that lie outside the range of the data (#228)."""

from __future__ import annotations

from typing import Any

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import pytest

import pycatdap

INSIDE = [3.0, 6.0]
OUTSIDE = {
    "above": [3.0, 6.0, 99.0],
    "below": [-99.0, 3.0, 6.0],
    "both sides": [-99.0, 3.0, 6.0, 99.0],
    "infinite": [-np.inf, 3.0, 6.0, np.inf],
}


@pytest.fixture()
def frame() -> pd.DataFrame:
    rng = np.random.default_rng(0)
    x = rng.uniform(0, 8, 200)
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
@pytest.mark.parametrize("bins", [[99.0], [-99.0], [-99.0, 99.0]])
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
def test_nan_and_duplicate_boundaries_are_rejected(
    frame: pd.DataFrame, target: str, bins: list[float]
) -> None:
    with pytest.raises(ValueError, match="bins must"):
        pycatdap.target_summary(frame, target, "x", bins=bins)


def _matplotlib_groups(ax: Any, kind: str) -> list[str]:
    if kind == "scatter":
        return [f"{v:.6f}" for v in ax.lines[0].get_xdata()]
    return [t.get_text() for t in ax.get_xticklabels()]


@pytest.mark.parametrize("kind", ["box", "violin", "scatter"])
@pytest.mark.parametrize("case", OUTSIDE)
@pytest.mark.parametrize("data", ["frame", "frame_with_missing"])
def test_matplotlib_plot_ignores_outside_boundaries(
    kind: str, case: str, data: str, request: pytest.FixtureRequest
) -> None:
    df = request.getfixturevalue(data)
    groups = []
    for bins in (OUTSIDE[case], INSIDE):
        ax = pycatdap.plot_target(df, "y", "x", kind=kind, bins=bins)
        groups.append(_matplotlib_groups(ax, kind))
        plt.close(ax.figure)
    assert groups[0] == groups[1]
    assert len(groups[0]) >= 3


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


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
@pytest.mark.parametrize("kind", ["box", "violin"])
@pytest.mark.parametrize("bins", [[], [99.0]])
def test_one_bin_and_the_missing_rows_are_separate_groups(
    frame_with_missing: pd.DataFrame, backend: str, kind: str, bins: list[float]
) -> None:
    if backend == "plotly":
        pytest.importorskip("plotly")
    result = pycatdap.plot_target(
        frame_with_missing, "y", "x", kind=kind, bins=bins, backend=backend
    )
    if backend == "plotly":
        assert [len(trace.y) for trace in result.data] == [180, 20]
    else:
        assert len(result.get_xticklabels()) == 2
        plt.close(result.figure)
