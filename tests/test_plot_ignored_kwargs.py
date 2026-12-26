"""Plot functions that ignore keyword arguments say so (H-0036, #250)."""

from __future__ import annotations

import importlib.util
import os
import re
import sys
import warnings
from collections.abc import Callable, Iterator
from contextlib import contextmanager
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
import pytest

import pycatdap
from pycatdap.plot import plotly as plotly_backend

pytest.importorskip("matplotlib").use("Agg")

import matplotlib.pyplot as plt  # noqa: E402

from pycatdap.plot import matplotlib as mpl_backend  # noqa: E402

_UNKNOWN = "not_an_argument"
_MARK = "kwargs-probe"

_DF = pd.DataFrame(
    {
        "cat": ["a", "b"] * 20,
        "res": ["y", "y", "n", "n"] * 10,
        "num": np.arange(40.0),
        "val": np.tile([1.0, 3.0, 2.0, 5.0], 10),
    }
)
_TABLE = pd.DataFrame([[30, 10], [5, 25]], index=["no", "yes"], columns=["a", "b"])
_Y = np.tile([0, 0, 1, 1], 10)
_P = np.tile([0, 1, 1, 1], 10)
_PROBA = np.linspace(0.05, 0.95, 40)
_MULTI_Y = np.tile([0, 1, 2, 0], 10)
_MULTI_PROBA = np.tile(
    [[0.7, 0.2, 0.1], [0.2, 0.7, 0.1], [0.1, 0.2, 0.7], [0.4, 0.3, 0.3]], (10, 1)
)
_TRUE = np.arange(40.0)
_PRED = _TRUE + np.tile([1.0, -5.0], 20)


def _catdap() -> Any:
    return pycatdap.catdap1(_DF[["cat", "res"]], response_names=["res"])


# Each entry calls one function of a backend module with valid input.
_CALLS: dict[str, Callable[..., Any]] = {
    "aic_comparison_plot": lambda m, **kw: m.aic_comparison_plot(
        _catdap(), "res", **kw
    ),
    "aic_heatmap": lambda m, **kw: m.aic_heatmap(_catdap(), **kw),
    "association_plot": lambda m, **kw: m.association_plot(_TABLE, **kw),
    "barplot_twoway": lambda m, **kw: m.barplot_twoway(_TABLE, **kw),
    "calibration_curve": lambda m, **kw: m.calibration_curve(_Y, _PROBA, **kw),
    "mosaic_plot": lambda m, **kw: m.mosaic_plot(_TABLE, **kw),
    "multiclass_calibration_curve": lambda m, **kw: m.multiclass_calibration_curve(
        _MULTI_Y, _MULTI_PROBA, **kw
    ),
    "plot_confusion": lambda m, **kw: m.plot_confusion(_Y, _P, **kw),
    "plot_confusion_by_slice": lambda m, **kw: m.plot_confusion_by_slice(
        _DF, _Y, _P, "cat", **kw
    ),
    "plot_missing": lambda m, **kw: m.plot_missing(_DF, **kw),
    "plot_target": lambda m, **kw: m.plot_target(_DF, "res", "cat", **kw),
    "plot_variable": lambda m, **kw: m.plot_variable(_DF, "cat", **kw),
    "regression_calibration_curve": lambda m, **kw: m.regression_calibration_curve(
        _TRUE, _PRED, **kw
    ),
    "residual_by_category": lambda m, **kw: m.residual_by_category(
        _DF, _TRUE, _PRED, "cat", **kw
    ),
    "residual_plot": lambda m, **kw: m.residual_plot(_TRUE, _PRED, **kw),
    "residual_pool_plot": lambda m, **kw: m.residual_pool_plot(_TRUE, _PRED, **kw),
}

_MPL_IGNORING = ("plot_confusion_by_slice", "residual_by_category")

_IGNORING = [("plotly", name) for name in plotly_backend.__all__] + [
    ("matplotlib", name) for name in _MPL_IGNORING
]


@pytest.fixture(autouse=True)
def _close_figures() -> Iterator[None]:
    yield
    plt.close("all")


def _backend(name: str) -> Any:
    if name == "plotly":
        pytest.importorskip("plotly.graph_objects")
        return plotly_backend
    return mpl_backend


@contextmanager
def _record() -> Iterator[list[warnings.WarningMessage]]:
    """Record the FutureWarnings about ignored arguments, and only those."""
    ours: list[warnings.WarningMessage] = []
    with warnings.catch_warnings(record=True) as caught:
        warnings.simplefilter("always")
        yield ours
    ours.extend(
        w
        for w in caught
        if issubclass(w.category, FutureWarning) and "ignores" in str(w.message)
    )


def test_every_public_function_has_a_case() -> None:
    assert set(_CALLS) == set(plotly_backend.__all__) == set(mpl_backend.__all__)


@pytest.mark.parametrize(("backend", "name"), _IGNORING)
def test_unknown_argument_warns_once(backend: str, name: str) -> None:
    module = _backend(backend)
    with _record() as ours:
        figure = _CALLS[name](module, **{_UNKNOWN: 1})

    assert figure is not None
    assert len(ours) == 1
    message = str(ours[0].message)
    assert message == (
        f"{name} ({backend} backend) ignores the keyword argument '{_UNKNOWN}'. "
        "pycatdap 2.0 will raise a TypeError."
    )
    assert ours[0].filename == __file__


def test_all_ignored_names_are_listed_in_order() -> None:
    with _record() as ours:
        _CALLS["residual_by_category"](mpl_backend, zeta=1, alpha=1)

    assert [str(w.message) for w in ours] == [
        "residual_by_category (matplotlib backend) ignores the keyword arguments "
        "'alpha', 'zeta'. pycatdap 2.0 will raise a TypeError."
    ]


@pytest.mark.parametrize("kind", ["stacked", "mosaic"])
def test_internal_plot_calls_warn_once(kind: str) -> None:
    pytest.importorskip("plotly.graph_objects")
    with _record() as ours:
        pycatdap.plot_target(
            _DF, "res", "cat", kind=kind, backend="plotly", not_an_argument=1
        )

    assert len(ours) == 1
    assert ours[0].filename == __file__


def _result(y_true: Any, y_pred: Any, **kwargs: Any) -> Any:
    features = _DF[["cat", "val"]]
    return pycatdap.error_analysis(features, y_true, y_pred, **kwargs)


# Calls that reach a Plotly function through another pycatdap module.
_INDIRECT: dict[str, Callable[..., Any]] = {
    "plot.aic_comparison_plot": lambda **kw: pycatdap.plot.aic_comparison_plot(
        _catdap(), "res", **kw
    ),
    "plot.aic_heatmap": lambda **kw: pycatdap.plot.aic_heatmap(_catdap(), **kw),
    "plot.association_plot": lambda **kw: pycatdap.plot.association_plot(_TABLE, **kw),
    "plot.barplot_twoway": lambda **kw: pycatdap.plot.barplot_twoway(_TABLE, **kw),
    "plot.mosaic_plot": lambda **kw: pycatdap.plot.mosaic_plot(_TABLE, **kw),
    "plot.plot_missing": lambda **kw: pycatdap.plot.plot_missing(_DF, **kw),
    "plot.plot_pair": lambda **kw: pycatdap.plot.plot_pair(_DF, "cat", "res", **kw),
    "plot.plot_target": lambda **kw: pycatdap.plot.plot_target(_DF, "res", "cat", **kw),
    "plot.plot_variable": lambda **kw: pycatdap.plot.plot_variable(_DF, "cat", **kw),
    "error.calibration_curve": lambda **kw: pycatdap.error.calibration_curve(
        _Y, _PROBA, **kw
    ),
    "error.multiclass_calibration_curve": lambda **kw: (
        pycatdap.error.multiclass_calibration_curve(_MULTI_Y, _MULTI_PROBA, **kw)
    ),
    "error.plot_confusion": lambda **kw: pycatdap.error.plot_confusion(_Y, _P, **kw),
    "error.plot_confusion_by_slice": lambda **kw: (
        pycatdap.error.plot_confusion_by_slice(_DF, _Y, _P, "cat", **kw)
    ),
    "error.regression_calibration_curve": lambda **kw: (
        pycatdap.error.regression_calibration_curve(_TRUE, _PRED, **kw)
    ),
    "error.residual_by_category": lambda **kw: pycatdap.error.residual_by_category(
        _DF, _TRUE, _PRED, "cat", **kw
    ),
    "error.residual_plot": lambda **kw: pycatdap.error.residual_plot(
        _TRUE, _PRED, **kw
    ),
    "error.residual_pool_plot": lambda **kw: pycatdap.error.residual_pool_plot(
        _TRUE, _PRED, **kw
    ),
    "result.plot_confusion": lambda **kw: _result(_Y, _P).plot_confusion(**kw),
    "result.residual_plot": lambda **kw: _result(
        _TRUE, _PRED, task="regression"
    ).residual_plot(**kw),
    "result.calibration_curve": lambda **kw: _result(
        _Y, _P, y_proba=_PROBA
    ).calibration_curve(**kw),
}


@pytest.mark.parametrize("name", list(_INDIRECT))
def test_warning_points_at_the_caller(name: str) -> None:
    pytest.importorskip("plotly.graph_objects")
    with _record() as ours:
        _INDIRECT[name](backend="plotly", not_an_argument=1)

    assert len(ours) == 1
    assert ours[0].filename == __file__


@pytest.mark.parametrize("name", _MPL_IGNORING)
def test_matplotlib_warning_points_at_the_caller(name: str) -> None:
    with _record() as ours:
        _INDIRECT[f"error.{name}"](backend="matplotlib", not_an_argument=1)

    assert len(ours) == 1
    assert ours[0].filename == __file__


@pytest.mark.parametrize(("backend", "name"), _IGNORING)
def test_no_warning_without_extra_arguments(backend: str, name: str) -> None:
    module = _backend(backend)
    with _record() as ours:
        _CALLS[name](module)

    assert ours == []


# An argument that each of the other matplotlib functions hands to matplotlib.
_FORWARDED = sorted(set(mpl_backend.__all__) - set(_MPL_IGNORING))


@pytest.mark.parametrize("name", _FORWARDED)
def test_matplotlib_still_receives_arguments(name: str) -> None:
    if name == "mosaic_plot":
        # Only the statsmodels mosaic takes arguments; the fallback drops them.
        pytest.importorskip("statsmodels")
        with _record() as ours:
            ax = _CALLS[name](mpl_backend, horizontal=False)
        plain = _CALLS[name](mpl_backend)
        assert [p.get_xy() for p in ax.patches] != [p.get_xy() for p in plain.patches]
    else:
        with _record() as ours:
            ax = _CALLS[name](mpl_backend, gid=_MARK)
        assert ax.figure.findobj(lambda artist: artist.get_gid() == _MARK)

    assert ours == []


# Kinds of the matplotlib plot_target that use none of the extra arguments.
_TARGET_KINDS_IGNORING = [
    ("cat", "num", "violin"),
    ("cat", "num", "box"),
    ("cat", "num", "hist"),
    ("num", "cat", "violin"),
    ("num", "cat", "box"),
    ("num", "cat", "hist"),
    ("num", "val", "violin"),
    ("num", "val", "box"),
]


@pytest.mark.parametrize(("target", "explanatory", "kind"), _TARGET_KINDS_IGNORING)
def test_matplotlib_target_kinds_that_ignore_arguments_warn(
    target: str, explanatory: str, kind: str
) -> None:
    with _record() as ours:
        pycatdap.plot_target(_DF, target, explanatory, kind=kind)
    assert ours == []

    with _record() as ours:
        ax = pycatdap.plot_target(_DF, target, explanatory, kind=kind, gid=_MARK)

    assert not ax.figure.findobj(lambda artist: artist.get_gid() == _MARK)
    assert [str(w.message) for w in ours] == [
        f"plot_target with kind='{kind}' (matplotlib backend) ignores the keyword "
        "argument 'gid'. pycatdap 2.0 will raise a TypeError."
    ]
    assert ours[0].filename == __file__


@pytest.mark.parametrize(
    ("target", "explanatory", "kind"),
    [
        ("cat", "res", "stacked"),
        ("num", "val", "scatter"),
        ("num", "val", "bin_means"),
    ],
)
def test_matplotlib_target_kinds_that_use_arguments_do_not_warn(
    target: str, explanatory: str, kind: str
) -> None:
    with _record() as ours:
        ax = pycatdap.plot_target(_DF, target, explanatory, kind=kind, gid=_MARK)

    assert ax.figure.findobj(lambda artist: artist.get_gid() == _MARK)
    assert ours == []


def test_mosaic_without_statsmodels_warns(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setitem(sys.modules, "statsmodels.graphics.mosaicplot", None)
    with _record() as ours:
        pycatdap.plot.mosaic_plot(_TABLE)
    assert ours == []

    with _record() as ours:
        pycatdap.plot.mosaic_plot(_TABLE, horizontal=False)

    assert [str(w.message) for w in ours] == [
        "mosaic_plot without statsmodels (matplotlib backend) ignores the keyword "
        "argument 'horizontal'. pycatdap 2.0 will raise a TypeError."
    ]
    assert ours[0].filename == __file__


def test_label_of_multiclass_calibration_curve_warns() -> None:
    with _record() as ours:
        ax = _CALLS["multiclass_calibration_curve"](mpl_backend, label="mine")

    assert "mine" not in [line.get_label() for line in ax.lines]
    assert [str(w.message) for w in ours] == [
        "multiclass_calibration_curve (matplotlib backend) ignores the keyword "
        "argument 'label'. pycatdap 2.0 will raise a TypeError."
    ]


def test_a_directory_named_like_the_package_is_user_code() -> None:
    from pycatdap.plot._kwargs import warn_ignored_kwargs

    package = os.path.dirname(pycatdap.__file__)
    filename = os.path.join(f"{package}_analysis", "report.py")
    code = compile("warn('f', {'x': 1}, backend='plotly')", filename, "exec")
    with _record() as ours:
        exec(code, {"warn": warn_ignored_kwargs})

    assert [w.filename for w in ours] == [filename]


_CALLER_SOURCE = """\
import pycatdap.plot
from pycatdap.plot import matplotlib as backend


def direct(df):
    return backend.plot_target(df, "cat", "num", kind="box", gid="x")


def dispatched(df):
    return pycatdap.plot.plot_target(df, "cat", "num", kind="box", gid="x")
"""


@pytest.mark.parametrize(("function", "line"), [("direct", 6), ("dispatched", 10)])
def test_a_caller_named_like_the_import_system_is_reported(
    tmp_path: Path, function: str, line: int
) -> None:
    # ``warnings.warn`` skips a frame whose path has "importlib" and "_bootstrap".
    path = tmp_path / "importlib_notes" / "_bootstrap_analysis.py"
    path.parent.mkdir()
    path.write_text(_CALLER_SOURCE, encoding="utf-8")
    spec = importlib.util.spec_from_file_location("bootstrap_analysis", path)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)

    with _record() as ours:
        getattr(module, function)(_DF)

    assert [(w.filename, w.lineno) for w in ours] == [(str(path), line)]


def test_default_filter_shows_the_warning_once_per_line() -> None:
    # The helper alone: pandas and matplotlib enter ``catch_warnings`` while they
    # draw, which makes Python forget the locations that it has already shown.
    from pycatdap.plot._kwargs import warn_ignored_kwargs

    with warnings.catch_warnings(record=True) as caught:
        warnings.simplefilter("default")
        for _ in range(3):
            warn_ignored_kwargs("f", {"x": 1}, backend="plotly")
        assert len(caught) == 1
        warn_ignored_kwargs("f", {"x": 1}, backend="plotly")

    assert [w.filename for w in caught] == [__file__, __file__]
    assert caught[0].lineno != caught[1].lineno


def test_module_filter_matches_the_calling_module() -> None:
    with warnings.catch_warnings(record=True) as caught:
        warnings.simplefilter("always")
        warnings.filterwarnings("ignore", module=re.escape(__name__))
        pycatdap.plot_target(_DF, "cat", "num", kind="box", gid=_MARK)

    assert [w for w in caught if "ignores" in str(w.message)] == []


def test_warning_without_a_frame_outside_the_package(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    from pycatdap.plot import _kwargs

    # Every path starts with the empty prefix, so no frame is outside.
    monkeypatch.setattr(_kwargs, "_PACKAGE_PREFIX", "")
    with _record() as ours:
        _kwargs.warn_ignored_kwargs("f", {"x": 1}, backend="plotly")

    assert [(w.filename, w.lineno) for w in ours] == [("sys", 1)]


def test_import_error_of_a_mosaic_callback_does_not_warn() -> None:
    pytest.importorskip("statsmodels")

    def labelizer(_key: Any) -> str:
        raise ImportError("raised by the callback")

    with _record() as ours:
        ax = pycatdap.plot.mosaic_plot(_TABLE, labelizer=labelizer)

    assert ours == []
    assert ax.get_title() == "Mosaic Plot"
    # Only the fallback names the axes.
    assert (ax.get_xlabel(), ax.get_ylabel()) == ("Explanatory", "Response")


def test_import_error_of_a_table_label_gives_the_mosaic_fallback() -> None:
    class Label:
        def __str__(self) -> str:
            raise ImportError("raised by the label")

    table = pd.DataFrame([[30]], index=[Label()], columns=["a"])
    with _record() as ours:
        ax = pycatdap.plot.mosaic_plot(table)

    assert ours == []
    assert len(ax.patches) == 1
    assert (ax.get_xlabel(), ax.get_ylabel()) == ("Explanatory", "Response")


@pytest.mark.parametrize("backend", ["matplotlib", "plotly"])
def test_invalid_input_keeps_its_exception(backend: str) -> None:
    module = _backend(backend)
    with _record() as ours, pytest.raises(KeyError):
        module.residual_by_category(_DF, _TRUE, _PRED, "absent", not_an_argument=1)

    assert len(ours) == 1
