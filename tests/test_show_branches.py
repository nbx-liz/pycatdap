"""Both display paths of every ``show()`` method: with and without IPython."""

from __future__ import annotations

import sys
import types
from collections.abc import Callable
from typing import Any

import numpy as np
import pandas as pd
import pytest

import pycatdap


def _frame() -> pd.DataFrame:
    rng = np.random.default_rng(0)
    x = np.array(["p"] * 40 + ["q"] * 40)
    y = np.where(x == "p", "a", "b").astype(object)
    y[:4] = "b"
    return pd.DataFrame({"Y": y, "X": x, "num": rng.normal(size=80)})


def _classification() -> Any:
    df = _frame()
    pred = np.where(df["X"] == "p", 1, 0)
    truth = pred.copy()
    truth[40:65] = 1
    return pycatdap.error_analysis(df[["X", "num"]], truth, pred)


def _regression() -> Any:
    df = _frame()
    truth = df["num"].to_numpy() + np.where(df["X"] == "p", 5.0, 0.0)
    return pycatdap.error_analysis(df[["X"]], truth, df["num"].to_numpy())


def _regression_summary() -> Any:
    return pycatdap.target_summary(_frame(), target="num", explanatory="X")


def _quality() -> Any:
    df = _frame()
    df["const"] = 1
    return pycatdap.quality_report(df)


def _suite() -> Any:
    return pycatdap.suite.AICIndependenceSuite(_frame(), response="Y").run()


def _profile() -> Any:
    df = _frame()
    df["const"] = "k"
    return pycatdap.profile(df, response="Y")


# (factory, text expected on stdout without IPython,
#  text expected among displayed strings or None, DataFrames displayed at least)
CASES: list[tuple[Callable[[], Any], str, str | None, int]] = [
    (
        lambda: pycatdap.target_summary(_frame(), target="Y", explanatory="X"),
        "TargetSummary: target=Y, explanatory=X",
        "TargetSummary: Y × X",
        4,
    ),
    (
        _regression_summary,
        "RegressionTargetSummary: target=num, explanatory=X",
        "RegressionTargetSummary: num × X",
        1,
    ),
    (_classification, "correct=55, incorrect=25", "--- Feature ranking ---", 2),
    (_regression, "MAE=", "--- Feature ranking ---", 1),
    (_quality, "QualityReport — 80 rows × 4 cols", None, 1),
    (_suite, "SuiteResult[AICIndependenceSuite]", None, 1),
    (_profile, "ProfileResult — 80 rows × 4 cols (response='Y')", None, 3),
    (
        lambda: pycatdap.target_analysis(_frame(), response="Y"),
        "TargetAnalysisResult — response='Y'",
        "--- top: X",
        1,
    ),
    (lambda: pycatdap.describe(_frame()), "num", None, 1),
]
IDS = [
    "target",
    "regression-target",
    "error-classification",
    "error-regression",
    "quality",
    "suite",
    "profile",
    "target-analysis",
    "describe",
]


@pytest.mark.parametrize(("factory", "text", "shown_text", "n_frames"), CASES, ids=IDS)
def test_show_without_ipython_prints(
    factory: Callable[[], Any],
    text: str,
    shown_text: str | None,
    n_frames: int,
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
) -> None:
    result = factory()
    monkeypatch.setitem(sys.modules, "IPython", None)
    monkeypatch.setitem(sys.modules, "IPython.display", None)
    capsys.readouterr()

    result.show()

    assert text in capsys.readouterr().out


@pytest.mark.parametrize(("factory", "text", "shown_text", "n_frames"), CASES, ids=IDS)
def test_show_with_ipython_displays_frames(
    factory: Callable[[], Any],
    text: str,
    shown_text: str | None,
    n_frames: int,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    result = factory()
    shown: list[Any] = []
    package = types.ModuleType("IPython")
    display_module = types.ModuleType("IPython.display")
    display_module.display = shown.append  # type: ignore[attr-defined]
    package.display = display_module  # type: ignore[attr-defined]
    monkeypatch.setitem(sys.modules, "IPython", package)
    monkeypatch.setitem(sys.modules, "IPython.display", display_module)

    result.show()

    frames = [obj for obj in shown if isinstance(obj, pd.DataFrame)]
    assert len(frames) >= n_frames
    if shown_text is not None:
        assert any(isinstance(o, str) and shown_text in o for o in shown)


def test_classification_show_prints_confusion_and_slices(
    monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    result = _classification()
    assert result.top_slices, "fixture must yield at least one slice"
    monkeypatch.setitem(sys.modules, "IPython.display", None)
    monkeypatch.setitem(sys.modules, "IPython", None)

    result.show()

    out = capsys.readouterr().out
    assert "Confusion:" in out
    assert "Top slices:" in out
    first = result.top_slices[0]
    assert f"{first.variable}={first.category} [{first.error_category}]" in out
