"""``AICMeasure`` against minimal fakes of ``pysubgroup`` 0.x and 2.

The real package is not part of the development environment (H-0018), so the
bridge arithmetic is checked here with stand-ins that mirror only the
attributes the bridge reads.
"""

from __future__ import annotations

import contextlib
import importlib
import sys
import types
import warnings
from collections.abc import Iterator
from typing import Any

import numpy as np
import pytest

import pycatdap.measures

_BRIDGE = "pycatdap.measures._pysubgroup"


class _FakePositivesQF:
    """Stand-in for ``pysubgroup.SimplePositivesQF``."""

    def __init__(self) -> None:
        self.dataset_statistics: Any = None

    def ensure_statistics(
        self, subgroup: Any, target: Any, data: Any, statistics: Any = None
    ) -> Any:
        return subgroup if statistics is None else statistics


def _stats(size: int, positives: int) -> types.SimpleNamespace:
    return types.SimpleNamespace(size_sg=size, positives_count=positives)


class _FakeBinaryTarget:
    """Stand-in for a fitted ``pysubgroup.BinaryTarget`` of version 2."""

    def __init__(self, positives: Any) -> None:
        self.positives_ = np.asarray(positives, dtype=bool)
        self.n_samples_ = len(self.positives_)
        self.n_positives_ = int(self.positives_.sum())


class _FakeQualityFunction:
    """Stand-in for ``pysubgroup.QualityFunction`` of version 2."""

    target_type: type = object

    def _mask(self, coverage: Any, target: Any) -> Any:
        if not isinstance(target, self.target_type):
            raise TypeError(f"requires a {self.target_type.__name__}")
        return np.asarray(coverage)


@contextlib.contextmanager
def _bridge_with(monkeypatch: pytest.MonkeyPatch, **names: Any) -> Iterator[Any]:
    """Yield an ``AICMeasure`` built on a fake pysubgroup with these names."""
    fake = types.ModuleType("pysubgroup")
    fake.__dict__.update(names)
    monkeypatch.setitem(sys.modules, "pysubgroup", fake)
    saved_module = sys.modules.pop(_BRIDGE, None)
    saved_attr = pycatdap.measures.__dict__.pop("_pysubgroup", None)
    try:
        yield pycatdap.measures.AICMeasure()
    finally:
        sys.modules.pop(_BRIDGE, None)
        pycatdap.measures.__dict__.pop("_pysubgroup", None)
        if saved_module is not None:
            sys.modules[_BRIDGE] = saved_module
        if saved_attr is not None:
            pycatdap.measures.__dict__["_pysubgroup"] = saved_attr


@pytest.fixture()
def measure(monkeypatch: pytest.MonkeyPatch) -> Iterator[Any]:
    with _bridge_with(monkeypatch, SimplePositivesQF=_FakePositivesQF) as instance:
        instance.dataset_statistics = _stats(100, 40)
        yield instance


@pytest.fixture()
def measure_2(monkeypatch: pytest.MonkeyPatch) -> Iterator[Any]:
    with _bridge_with(
        monkeypatch,
        QualityFunction=_FakeQualityFunction,
        BinaryTarget=_FakeBinaryTarget,
    ) as instance:
        yield instance


def test_quality_is_negated_delta_aic(measure: Any) -> None:
    # subgroup: 50 rows, 35 positive; complement: 50 rows, 5 positive
    n = 100.0
    cells = np.array([[35.0, 5.0], [15.0, 45.0]])
    rows = cells.sum(axis=1, keepdims=True)
    cols = cells.sum(axis=0, keepdims=True)
    g_statistic = 2.0 * np.sum(cells * np.log(cells * n / (rows @ cols)))
    expected_delta_aic = -g_statistic + 2.0  # one degree of freedom

    quality = measure.evaluate(_stats(50, 35), None, None)

    assert quality == pytest.approx(-expected_delta_aic)
    assert quality > 0


def test_cached_statistics_take_precedence(measure: Any) -> None:
    informative = measure.evaluate(_stats(50, 20), None, None, _stats(50, 35))
    # a subgroup with the base rate (20/50 = 40%) carries no information
    uninformative = measure.evaluate(_stats(50, 35), None, None, _stats(50, 20))

    assert informative > 0
    assert uninformative == pytest.approx(-2.0)


@pytest.mark.parametrize(
    "statistics",
    [_stats(0, 0), _stats(10, 45), _stats(120, 40)],
    ids=["empty-subgroup", "more-positives-than-rows", "larger-than-the-dataset"],
)
def test_unusable_subgroup_is_nan(measure: Any, statistics: Any) -> None:
    assert np.isnan(measure.evaluate(statistics, None, None))


def test_whole_dataset_subgroup_emits_no_runtime_warning(measure: Any) -> None:
    with warnings.catch_warnings():
        warnings.simplefilter("error", RuntimeWarning)
        quality = measure.evaluate(_stats(100, 40), None, None)

    assert quality == pytest.approx(-2.0)


@pytest.mark.parametrize(
    ("size", "positives"), [(50, 35), (50, 20), (100, 40), (1, 0), (0, 0)]
)
def test_version_2_scores_the_same_counts_alike(
    measure: Any, measure_2: Any, size: int, positives: int
) -> None:
    # 100 rows with 40 positives; the subgroup takes ``positives`` of them
    target = _FakeBinaryTarget(np.arange(100) < 40)
    coverage = np.zeros(100, dtype=bool)
    coverage[:positives] = True
    coverage[40 : 40 + size - positives] = True

    with warnings.catch_warnings():
        warnings.simplefilter("error", RuntimeWarning)
        quality = measure_2.evaluate(coverage, target)

    expected = measure.evaluate(_stats(size, positives), None, None)
    np.testing.assert_equal(quality, expected)
    assert np.isnan(quality) == (size == 0)


def test_version_2_accepts_binary_targets_only(measure_2: Any) -> None:
    with pytest.raises(TypeError, match="_FakeBinaryTarget"):
        measure_2.evaluate(np.ones(3, dtype=bool), object())


def test_bridge_import_error_names_pip_install(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setitem(sys.modules, "pysubgroup", None)
    monkeypatch.delitem(sys.modules, _BRIDGE, raising=False)

    with pytest.raises(ImportError, match="pip install pysubgroup$"):
        importlib.import_module(_BRIDGE)


def test_pysubgroup_without_a_known_api_is_reported(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """An importable pysubgroup may offer neither base class (H-0030)."""
    monkeypatch.setitem(sys.modules, "pysubgroup", types.ModuleType("pysubgroup"))
    monkeypatch.delitem(sys.modules, "pycatdap.measures._pysubgroup", raising=False)
    with pytest.raises(ImportError, match="neither the 0.x nor the 2 API"):
        _ = pycatdap.measures.AICMeasure
