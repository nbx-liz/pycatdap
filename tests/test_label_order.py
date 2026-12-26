"""Bins and numeric categories are listed from low to high (#242)."""

from __future__ import annotations

import re
from typing import Any

import numpy as np
import pandas as pd
import pytest
from pytest import approx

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


@pytest.mark.parametrize("bins", [EDGES, 7, None], ids=["edges", "number", "automatic"])
def test_values_belong_to_their_bin(df: pd.DataFrame, bins: Any) -> None:
    """Each table is computed again from the rows, bin by bin."""
    summary = pycatdap.target_summary(df, "y", "x", bins=bins)
    share_of_level = df["y"].value_counts(normalize=True)

    codes = pd.Series(-1, index=df.index)
    for k, label in enumerate(summary.counts.columns):
        low, high = (float(v) for v in str(label).strip("(]").split(", "))
        inside = df["y"][(df["x"] > low) & (df["x"] <= high)]
        codes[inside.index] = k
        for level in ["a", "b"]:
            count = (inside == level).sum()
            expected = share_of_level[level] * len(inside)
            cell = (level, label)
            assert summary.counts.loc[cell] == count
            assert summary.row_prop.loc[cell] == approx(count / sum(df["y"] == level))
            assert summary.col_prop.loc[cell] == approx(count / len(inside))
            assert summary.expected.loc[cell] == approx(expected)
            residual = (count - expected) / np.sqrt(expected)
            assert summary.pearson_residuals.loc[cell] == approx(residual)

    assert codes.min() == 0
    direct = pycatdap.catdap1(df.assign(x=codes)[["y", "x"]]).aic.loc["y", "x"]
    assert summary.delta_aic == approx(direct)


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


def test_target_outside_the_bins_is_not_lost_with_pandas_2() -> None:
    data = pd.DataFrame({"y": [-20.0, 0.0, 20.0], "x": ["p", "p", "q"]})

    counts = pycatdap.target_summary(data, "y", "x", target_bins=[-5, 5]).counts

    # pandas 3 leaves these rows out; pandas 2 names them "nan".
    names_missing = "nan" in pd.Series(pd.cut(data["y"], [-5, 5])).astype(str).tolist()
    assert int(counts.to_numpy().sum()) == (3 if names_missing else 1)
    assert float(str(counts.index[0]).strip("(").split(",")[0]) == -5


@pytest.mark.parametrize("flag", [False, np.False_])
def test_numbers_and_booleans_together_keep_the_text_order(flag: Any) -> None:
    """False is not a number between the others, although Python compares them."""
    x = pd.Series([2, 10, flag], dtype=object)
    df = pd.DataFrame({"y": ["a", "b", "a"], "x": x})
    counts = pycatdap.target_summary(df, "y", "x").counts
    assert list(counts.columns) == ["10", "2", "False"]


@pytest.mark.parametrize("values", [[2, 10, "2"], ["2", 10, 2]])
def test_a_number_and_a_text_with_the_same_label(values: list[Any]) -> None:
    data = pd.DataFrame({"y": ["a", "b", "a"], "x": pd.Series(values, dtype=object)})

    counts = pycatdap.target_summary(data, "y", "x").counts

    assert list(counts.columns) == ["10", "2"]  # a column with text: order of text


@pytest.mark.parametrize(
    "levels",
    [
        pd.Index([10, 3, 4], dtype=object),
        pd.Index([10, 3, 4]),
        pd.Index([10.0, 3.0, 4.0]),
    ],
    ids=["object", "integer", "float"],
)
def test_numeric_levels_declared_in_another_order(levels: pd.Index) -> None:
    data = pd.DataFrame({"y": ["a", "b", "a"], "x": pd.Categorical(levels, levels)})

    counts = pycatdap.target_summary(data, "y", "x").counts

    assert [float(c) for c in counts.columns] == [3, 4, 10]


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
@pytest.mark.parametrize("kind", ["box", "violin", "hist"])
def test_each_group_in_a_chart_has_its_rows(backend: Any, kind: str) -> None:
    pytest.importorskip(backend)
    levels = ["z", "_missing_", "a"]
    data = pd.DataFrame(
        {
            "y": np.arange(1.0, 9.0),
            "date": pd.to_datetime(
                ["2026-01-02"] * 3 + ["2026-01-01"] * 3 + [None] * 2
            ),
            "text": pd.Categorical(["z", "z", "z", "a", "a", "a", "_missing_", None])
            .set_categories(levels)
            .as_ordered(),
        }
    )
    low, high, missing = [4.0, 5.0, 6.0], [1.0, 2.0, 3.0], [7.0, 8.0]

    for column, expected in [
        ("date", [low, high, missing]),
        ("text", [missing, low, high]),
    ]:
        chart = pycatdap.plot_target(data, "y", column, kind=kind, backend=backend)
        if backend == "plotly":
            groups = [list(t.x if kind == "hist" else t.y) for t in chart.data]
            assert groups == expected
        elif kind == "hist":
            sizes = [sum(p.get_height() for p in bars) for bars in chart.containers]
            assert sizes == [len(group) for group in expected]
        else:
            labels = [tick.get_text() for tick in chart.get_xticklabels()]
            assert labels.index("_missing_") == expected.index(missing)
            if kind == "box":
                medians = [line.get_ydata()[0] for line in chart.lines[5::7]]
                assert medians == [np.median(group) for group in expected]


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
        (pd.Series([10, 2, None, 2]), ["2.0", "10.0", "nan"]),
        (pd.Series([10, 2, 2], dtype=object), ["2", "10"]),
        (pd.Series(["b", "a", "b"]), ["a", "b"]),
        (pd.Series([10, "b", 2], dtype=object), ["10", "2", "b"]),
        (pd.Series([2, 10, "2"], dtype=object), ["10", "2"]),
        (pd.Series([(1,), 10, 2], dtype=object), ["(1,)", "10", "2"]),
        (pd.Series([True, False]), ["False", "True"]),
        (pd.Series(pd.Categorical(["b", "a"], ["b", "a"], ordered=True)), ["a", "b"]),
        (pd.Series([10, 2]).astype("category"), ["2", "10"]),
        (pd.Series(pd.cut([7, 50, 1], [0, 5, 10, 100])), None),
        (pd.Series([], dtype=float), []),
    ],
    ids=[
        "number",
        "objects",
        "text",
        "mixed",
        "same label",
        "no order",
        "bool",
        "ordered text",
    ]
    + ["codes", "intervals", "empty"],
)
def test_labels_in_order(values: pd.Series, expected: list[str] | None) -> None:
    if expected is None:
        expected = ["(0, 5]", "(5, 10]", "(10, 100]"]
    text = values.astype(object).where(values.notna(), "nan").astype(str)
    assert labels_in_order(values, text) == expected


def test_base_aic_leaves_out_rows_without_a_response(df: pd.DataFrame) -> None:
    """The null model covers the rows that have a response (#241)."""
    data = df[["y", "month"]].copy()
    data.loc[:99, "y"] = None

    result = pycatdap.catdap2(data, response_name="y")
    complete = pycatdap.catdap2(data.dropna(), response_name="y")

    assert result.base_aic == approx(complete.base_aic)
    counts = data["y"].value_counts().to_numpy()
    by_hand = -2 * (counts * np.log(counts / counts.sum())).sum() + 2
    assert result.base_aic == approx(by_hand)


def test_base_aic_of_a_complete_response() -> None:
    """120 and 80 rows, computed by hand: the value of version 1.1.0."""
    data = pd.DataFrame({"y": ["a"] * 120 + ["b"] * 80, "x": ["p", "q"] * 100})

    result = pycatdap.catdap2(data, response_name="y")

    by_hand = -2 * (120 * np.log(0.6) + 80 * np.log(0.4)) + 2
    assert result.base_aic == approx(by_hand)
    assert result.base_aic == approx(271.2046)


def test_base_aic_without_any_response() -> None:
    data = pd.DataFrame({"y": pd.Categorical([None], categories=["a"])})

    assert pycatdap.catdap2(data, response_name="y").base_aic == 0.0
