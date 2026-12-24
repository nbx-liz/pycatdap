"""``AICMeasure`` against a minimal fake ``pysubgroup``.

The real package pins ``numpy<2`` and cannot be installed alongside the
project, so the bridge arithmetic is checked here with a stand-in that
mirrors only the attributes the bridge reads.
"""

from __future__ import annotations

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


@pytest.fixture()
def measure(monkeypatch: pytest.MonkeyPatch) -> Iterator[Any]:
    fake = types.ModuleType("pysubgroup")
    fake.SimplePositivesQF = _FakePositivesQF  # type: ignore[attr-defined]
    monkeypatch.setitem(sys.modules, "pysubgroup", fake)
    saved_module = sys.modules.pop(_BRIDGE, None)
    saved_attr = pycatdap.measures.__dict__.pop("_pysubgroup", None)
    try:
        instance = pycatdap.measures.AICMeasure()
        instance.dataset_statistics = _stats(100, 40)
        yield instance
    finally:
        sys.modules.pop(_BRIDGE, None)
        pycatdap.measures.__dict__.pop("_pysubgroup", None)
        if saved_module is not None:
            sys.modules[_BRIDGE] = saved_module
        if saved_attr is not None:
            pycatdap.measures.__dict__["_pysubgroup"] = saved_attr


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
    [_stats(0, 0), _stats(10, 45)],
    ids=["empty-subgroup", "inconsistent-counts"],
)
def test_unusable_subgroup_is_nan(measure: Any, statistics: Any) -> None:
    assert np.isnan(measure.evaluate(statistics, None, None))


def test_whole_dataset_subgroup_emits_no_runtime_warning(measure: Any) -> None:
    with warnings.catch_warnings():
        warnings.simplefilter("error", RuntimeWarning)
        quality = measure.evaluate(_stats(100, 40), None, None)

    assert quality == pytest.approx(-2.0)


def test_bridge_import_error_names_pip_install(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setitem(sys.modules, "pysubgroup", None)
    monkeypatch.delitem(sys.modules, _BRIDGE, raising=False)

    with pytest.raises(ImportError, match="pip install 'pysubgroup<2'"):
        importlib.import_module(_BRIDGE)


def test_pysubgroup_2_is_reported_as_unsupported(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """pysubgroup 2 is importable but has no ``SimplePositivesQF`` (#195)."""
    monkeypatch.setitem(sys.modules, "pysubgroup", types.ModuleType("pysubgroup"))
    monkeypatch.delitem(sys.modules, "pycatdap.measures._pysubgroup", raising=False)
    with pytest.raises(ImportError, match="version 2 is not supported"):
        _ = pycatdap.measures.AICMeasure
