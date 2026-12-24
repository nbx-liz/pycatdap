"""Regression tests for HTML escaping and continuous-target plots (#190)."""

from __future__ import annotations

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import pytest

import pycatdap

HOSTILE = "<img src=x onerror=alert(1)>"


@pytest.fixture
def frame() -> pd.DataFrame:
    rng = np.random.default_rng(0)
    group = rng.choice(["a", "b"], 120)
    return pd.DataFrame(
        {
            HOSTILE: group,
            "label": np.where(rng.random(120) < 0.8, group, "a"),
            "y": rng.normal(size=120) + (group == "a"),
            "x": rng.uniform(0, 8, 120),
        }
    )


@pytest.mark.parametrize("target", ["label", "y"])
def test_target_summary_html_escapes_column_names(
    frame: pd.DataFrame, target: str
) -> None:
    summary = pycatdap.target_summary(frame, target=target, explanatory=HOSTILE)
    html = summary.to_html()
    assert HOSTILE not in html
    assert "&lt;img src=x" in html


@pytest.mark.parametrize("kind", ["box", "violin"])
def test_regression_box_uses_the_given_bins(frame: pd.DataFrame, kind: str) -> None:
    ax = pycatdap.plot_target(
        frame, target="y", explanatory="x", kind=kind, bins=[2.0, 4.0, 6.0]
    )
    assert len(ax.get_xticklabels()) == 4
    plt.close(ax.figure)


def test_regression_hist_legend_names_the_missing_group(frame: pd.DataFrame) -> None:
    data = frame.assign(label=frame["label"].where(frame.index >= 20))
    ax = pycatdap.plot_target(data, target="y", explanatory="label", kind="hist")
    legend = ax.get_legend()
    assert legend is not None
    assert [t.get_text() for t in legend.get_texts()] == ["(missing)", "a", "b"]
    plt.close(ax.figure)
