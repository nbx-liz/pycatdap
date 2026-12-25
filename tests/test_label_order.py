"""Bins and numeric categories are listed from low to high (#242)."""

from __future__ import annotations

import re
from typing import Any

import numpy as np
import pandas as pd
import pytest

import pycatdap
from pycatdap._target_pair import labels_in_order

EDGES = [-15, 0, 5, 10, 100]
TABLES = ["counts", "row_prop", "col_prop", "expected", "pearson_residuals"]


@pytest.fixture
def df() -> pd.DataFrame:
    rng = np.random.default_rng(0)
    n = 600
    return pd.DataFrame(
        {
            "y": rng.choice(["a", "b"], n),
            "x": rng.integers(-20, 120, n),
            "month": rng.integers(3, 13, n),
            "z": rng.normal(size=n) * 10,
        }
    )


def _lower_edges(labels: Any) -> list[float]:
    return [float(str(label).strip("([").split(",")[0]) for label in labels]


@pytest.mark.parametrize("table", TABLES)
@pytest.mark.parametrize("bins", [EDGES, 7, None], ids=["edges", "number", "automatic"])
def test_bins_run_from_low_to_high(df: pd.DataFrame, table: str, bins: Any) -> None:
    summary = pycatdap.target_summary(df, "y", "x", bins=bins)

    lower = _lower_edges(getattr(summary, table).columns)

    assert len(lower) > 2
    assert lower == sorted(lower)


def test_cells_and_delta_aic_do_not_depend_on_the_order(df: pd.DataFrame) -> None:
    summary = pycatdap.target_summary(df, "y", "x", bins=EDGES)

    # The first edge is widened, so the lowest bin holds -20 to -15.
    codes = np.digitize(df["x"], [-14.5, 0.5, 5.5, 10.5, 100.5])
    expected = pd.crosstab(df["y"], codes).to_numpy()
    assert summary.counts.to_numpy().tolist() == expected.tolist()
    direct = pycatdap.catdap1(df.assign(x=codes)[["y", "x"]]).aic.loc["y", "x"]
    assert summary.delta_aic == pytest.approx(direct)


def test_numeric_categories_run_from_low_to_high(df: pd.DataFrame) -> None:
    df["month"] = df["month"].astype("category")

    counts = pycatdap.target_summary(df, "y", "month").counts

    assert list(counts.columns) == [str(m) for m in range(3, 13)]


def test_rows_of_a_binned_target_run_from_low_to_high(df: pd.DataFrame) -> None:
    summary = pycatdap.target_summary(
        df, "z", "y", target_bins=[-50, -10, -5, 5, 10, 50]
    )

    assert _lower_edges(summary.counts.index) == [-50, -10, -5, 5, 10]


def test_missing_target_is_not_a_category(df: pd.DataFrame) -> None:
    df.loc[:99, "z"] = np.nan

    counts = pycatdap.target_summary(df, "z", "y", target_bins=3).counts

    assert "nan" not in counts.index
    assert int(counts.to_numpy().sum()) == 500


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
@pytest.mark.parametrize("kind", ["box", "violin", "hist"])
def test_groups_in_a_chart_run_from_low_to_high(
    df: pd.DataFrame, backend: Any, kind: str
) -> None:
    pytest.importorskip(backend)
    df["month"] = df["month"].astype(float)
    df.loc[:49, "month"] = np.nan
    df["month"] = df["month"].astype("category")

    chart = pycatdap.plot_target(df, "z", "month", kind=kind, backend=backend)

    if backend == "plotly":
        labels = [trace.name for trace in chart.data]
    elif kind == "hist":
        labels = chart.get_legend_handles_labels()[1]
    else:
        labels = [tick.get_text() for tick in chart.get_xticklabels()]
    assert labels[:-1] == [f"{m}.0" for m in range(3, 13)]
    assert "missing" in labels[-1]


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
def test_stacked_chart_runs_from_low_to_high(df: pd.DataFrame, backend: Any) -> None:
    pytest.importorskip(backend)

    chart = pycatdap.plot_target(
        df, "y", "x", kind="stacked", bins=EDGES, backend=backend
    )

    if backend == "plotly":
        labels = list(chart.data[0].x)
    else:
        labels = [tick.get_text() for tick in chart.get_xticklabels()]
    assert _lower_edges(labels) == sorted(_lower_edges(labels))


def test_html_report_runs_from_low_to_high(df: pd.DataFrame) -> None:
    pytest.importorskip("jinja2")
    pytest.importorskip("plotly")
    report = pycatdap.target_analysis(df[["y", "x"]], "y")

    labels = re.findall(r"\(-?[\d.]+, -?[\d.]+\]", report.to_html())

    one_table = labels[: len(set(labels))]
    assert len(one_table) == len(set(one_table)) > 2
    assert _lower_edges(one_table) == sorted(_lower_edges(one_table))


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
def test_numeric_target_groups_run_from_low_to_high(
    df: pd.DataFrame, backend: Any
) -> None:
    pytest.importorskip(backend)

    df["month"] = df["month"].astype("category")

    chart = pycatdap.plot_target(df, "month", "z", kind="box", backend=backend)

    if backend == "plotly":
        labels = [trace.name for trace in chart.data]
    else:
        labels = [tick.get_text() for tick in chart.get_xticklabels()]
    assert labels == [str(m) for m in range(3, 13)]


@pytest.mark.parametrize(
    ("values", "expected"),
    [
        (pd.Series([10, 2, None, 2]), ["2.0", "10.0"]),
        (pd.Series(["b", "a", None]), ["a", "b"]),
        (pd.Series([10, "b", 2], dtype=object), ["10", "2", "b"]),
        (pd.Series([True, False]), ["False", "True"]),
        (
            pd.Series(["low", "high"]).astype(
                pd.CategoricalDtype(["low", "mid", "high"], ordered=True)
            ),
            ["low", "high"],
        ),
        (pd.Series(["b", "a"]).astype(pd.CategoricalDtype(["b", "a"])), ["a", "b"]),
        (pd.Series([10, 2]).astype("category"), ["2", "10"]),
        (pd.Series(pd.cut([7, 50, 1], [0, 5, 10, 100])), None),
        (pd.Series([], dtype=float), []),
    ],
    ids=["number", "text", "mixed", "bool", "ordered", "unordered", "codes"]
    + ["intervals", "empty"],
)
def test_labels_in_order(values: pd.Series, expected: list[str] | None) -> None:
    if expected is None:
        expected = ["(0, 5]", "(5, 10]", "(10, 100]"]
    assert labels_in_order(values) == expected


def test_base_aic_leaves_out_rows_without_a_response(df: pd.DataFrame) -> None:
    """The null model covers the rows that have a response (#241)."""
    data = df[["y", "month"]].copy()
    data.loc[:99, "y"] = None

    result = pycatdap.catdap2(data, response_name="y")
    complete = pycatdap.catdap2(data.dropna(), response_name="y")

    assert result.base_aic == pytest.approx(complete.base_aic)
    counts = data["y"].value_counts().to_numpy()
    by_hand = -2 * (counts * np.log(counts / counts.sum())).sum() + 2
    assert result.base_aic == pytest.approx(by_hand)
