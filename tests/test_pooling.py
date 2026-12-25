"""Tests for continuous variable pooling."""

from __future__ import annotations

import warnings
from collections.abc import Callable

import numpy as np
import pandas as pd
import pytest

from pycatdap import _pooling
from pycatdap._aic import _safe_xlogy
from pycatdap._pooling import (
    _MAX_AUTO_BINS,
    PoolingResult,
    _auto_accuracy,
    _merge_greedily,
    equal_pooling,
    optimal_binning,
    unequal_pooling,
)
from pycatdap.datasets import load_german_credit, load_iris

# ---------------------------------------------------------------------------
# Helper to create response arrays aligned with continuous values
# ---------------------------------------------------------------------------


def _make_bimodal_data(
    n: int = 200,
    seed: int = 42,
) -> tuple[np.ndarray, np.ndarray]:
    """Two groups: values < 5 map to response 'a', values >= 5 to 'b'."""
    rng = np.random.default_rng(seed)
    values = np.concatenate([rng.uniform(0, 5, n // 2), rng.uniform(5, 10, n // 2)])
    response = np.array(["a"] * (n // 2) + ["b"] * (n // 2))
    return values, response


def _make_monotone_data(
    n: int = 300,
    seed: int = 42,
) -> tuple[np.ndarray, np.ndarray]:
    """Monotonically related: low values → 'x', mid → 'y', high → 'z'."""
    rng = np.random.default_rng(seed)
    values = rng.uniform(0, 30, n)
    response = np.where(values < 10, "x", np.where(values < 20, "y", "z"))
    return values, response


# ---------------------------------------------------------------------------
# PoolingResult
# ---------------------------------------------------------------------------


class TestPoolingResult:
    """Tests for the PoolingResult container."""

    def test_result_fields(self) -> None:
        values, response = _make_bimodal_data()
        result = optimal_binning(values, response)
        assert isinstance(result, PoolingResult)
        assert isinstance(result.codes, np.ndarray)
        assert isinstance(result.boundaries, list)

    def test_codes_length_matches_input(self) -> None:
        values, response = _make_bimodal_data()
        result = optimal_binning(values, response)
        assert len(result.codes) == len(values)

    def test_codes_are_nonnegative_ints(self) -> None:
        values, response = _make_bimodal_data()
        result = optimal_binning(values, response)
        assert np.all(result.codes >= 0)
        assert result.codes.dtype == np.intp or np.issubdtype(
            result.codes.dtype, np.integer
        )

    def test_boundaries_sorted(self) -> None:
        values, response = _make_bimodal_data()
        result = optimal_binning(values, response)
        assert result.boundaries == sorted(result.boundaries)

    def test_boundaries_within_data_range(self) -> None:
        values, response = _make_bimodal_data()
        result = optimal_binning(values, response)
        if result.boundaries:
            assert result.boundaries[0] >= values.min()
            assert result.boundaries[-1] <= values.max()


# ---------------------------------------------------------------------------
# equal_pooling
# ---------------------------------------------------------------------------


class TestEqualPooling:
    """Tests for the alias of unequal_pooling (H-0029)."""

    def test_returns_pooling_result(self) -> None:
        values, response = _make_bimodal_data()
        result = equal_pooling(values, response, accuracy=1.0)
        assert isinstance(result, PoolingResult)

    def test_bimodal_finds_split(self) -> None:
        """Bimodal data should find at least one boundary near 5."""
        values, response = _make_bimodal_data()
        result = equal_pooling(values, response, accuracy=1.0)
        assert len(result.boundaries) >= 1
        # At least one boundary near the split point
        near_five = any(3.0 <= b <= 7.0 for b in result.boundaries)
        assert near_five

    def test_all_same_value_single_bin(self) -> None:
        """All identical values should produce a single bin."""
        values = np.full(50, 3.0)
        response = np.array(["a"] * 25 + ["b"] * 25)
        result = equal_pooling(values, response, accuracy=1.0)
        assert len(set(result.codes)) == 1

    def test_input_not_mutated(self) -> None:
        values, response = _make_bimodal_data()
        v_copy, r_copy = values.copy(), response.copy()
        equal_pooling(values, response, accuracy=1.0)
        np.testing.assert_array_equal(values, v_copy)
        np.testing.assert_array_equal(response, r_copy)


# ---------------------------------------------------------------------------
# unequal_pooling
# ---------------------------------------------------------------------------


class TestUnequalPooling:
    """Tests for the greedy merge behind pool=0 and pool=1."""

    def test_returns_pooling_result(self) -> None:
        values, response = _make_bimodal_data()
        result = unequal_pooling(values, response, accuracy=1.0)
        assert isinstance(result, PoolingResult)

    def test_bimodal_finds_two_groups(self) -> None:
        """Clear bimodal structure should produce ~2 bins."""
        values, response = _make_bimodal_data()
        result = unequal_pooling(values, response, accuracy=1.0)
        n_bins = len(set(result.codes))
        # Should collapse to a small number of bins
        assert 2 <= n_bins <= 5

    def test_monotone_preserves_ordering(self) -> None:
        """Monotone response should produce ordered bins."""
        values, response = _make_monotone_data()
        result = unequal_pooling(values, response, accuracy=1.0)
        # Boundaries should be sorted
        assert result.boundaries == sorted(result.boundaries)

    def test_all_same_value_single_bin(self) -> None:
        values = np.full(50, 7.0)
        response = np.array(["a"] * 25 + ["b"] * 25)
        result = unequal_pooling(values, response, accuracy=1.0)
        assert len(set(result.codes)) == 1

    def test_input_not_mutated(self) -> None:
        values, response = _make_bimodal_data()
        v_copy, r_copy = values.copy(), response.copy()
        unequal_pooling(values, response, accuracy=1.0)
        np.testing.assert_array_equal(values, v_copy)
        np.testing.assert_array_equal(response, r_copy)


# ---------------------------------------------------------------------------
# One algorithm under both names (H-0029)
# ---------------------------------------------------------------------------

#: Boundaries before the two implementations became one.
_PINNED = [
    (load_iris, "Species", "Sepal.Length", [4.85, 5.45, 5.85, 7.05]),
    (load_iris, "Species", "Sepal.Width", [2.45, 2.85, 2.95, 3.35]),
    (load_iris, "Species", "Petal.Length", [2.45, 4.75, 5.15]),
    (load_iris, "Species", "Petal.Width", [0.8, 1.35, 1.75]),
    (
        load_german_credit,
        "class",
        "duration",
        [7.5, 9.5, 11.5, 12.5, 15.5, 34.5, 43.5],
    ),
    (
        load_german_credit,
        "class",
        "age",
        [25.5, 34.5, 36.5, 48.5, 52.5, 53.5, 61.5, 67.5, 69.0],
    ),
]


@pytest.mark.parametrize("method", ["top_down", "bottom_up"])
@pytest.mark.parametrize(
    ("load", "response", "column", "expected"),
    _PINNED,
    ids=[case[2] for case in _PINNED],
)
def test_both_methods_keep_the_pinned_boundaries(
    load: Callable[[], pd.DataFrame],
    response: str,
    column: str,
    expected: list[float],
    method: str,
) -> None:
    df = load()
    result = optimal_binning(
        df[column].to_numpy(float), df[response].to_numpy(object), method=method
    )
    assert result.boundaries == pytest.approx(expected)
    codes = np.digitize(df[column], result.boundaries)
    np.testing.assert_array_equal(result.codes, codes)


def test_the_merge_exists_once(monkeypatch: pytest.MonkeyPatch) -> None:
    """equal_pooling and top_down return what unequal_pooling returns."""
    values, response = _make_bimodal_data()
    marker = PoolingResult(codes=np.array([7]), boundaries=[42.0])
    monkeypatch.setattr(_pooling, "unequal_pooling", lambda *args: marker)
    assert equal_pooling(values, response, 1.0) is marker
    for method in ("top_down", "bottom_up"):
        assert optimal_binning(values, response, method, 1.0) is marker


# ---------------------------------------------------------------------------
# The merge makes the choices of a direct search
# ---------------------------------------------------------------------------


def _merge_directly(freq: np.ndarray) -> list[int]:
    """Evaluate the formula for the whole table and every pair, at each step."""

    def aic(table: np.ndarray) -> float:
        share = table / table.sum(axis=0)
        loglik = float(np.sum(_safe_xlogy(table, share)))
        return -2.0 * loglik + 2.0 * (table.shape[0] - 1) * table.shape[1]

    first = list(range(freq.shape[1]))
    current = aic(freq)
    while freq.shape[1] > 1:
        best, change, kept = -1, 0.0, freq
        for i in range(freq.shape[1] - 1):
            merged = np.delete(freq, i + 1, axis=1).copy()
            merged[:, i] = freq[:, i] + freq[:, i + 1]
            if aic(merged) - current < change:
                best, change, kept = i, aic(merged) - current, merged
        if best < 0:
            break
        freq = kept
        current += change
        del first[best + 1]
    return first


def _random_table(kind: str, rng: np.random.Generator) -> np.ndarray:
    bins, classes = int(rng.integers(2, 60)), int(rng.integers(2, 6))
    rows = int(rng.choice([20, 60, 300, 5_000, 200_000]))
    x = rng.integers(0, bins, rows)
    if kind in ("trend", "mirrored"):
        y = (rng.random(rows) < 0.2 + 0.6 * x / bins) * rng.integers(1, classes, rows)
    elif kind == "noise":
        y = rng.integers(0, classes, rows)
    elif kind == "separated":  # merges inside a class are equal on paper
        y = x * classes // bins
    else:
        y = x % classes
    freq = np.zeros((classes, bins))
    np.add.at(freq, (y, x), 1)
    freq = freq[:, freq.sum(axis=0) > 0]
    if kind == "mirrored":  # each merge has a twin, equal except for rounding
        freq = np.hstack([freq, freq[:, ::-1]])
    return freq


@pytest.mark.parametrize(
    "kind", ["trend", "noise", "separated", "alternating", "mirrored"]
)
def test_merges_equal_those_of_a_direct_search(kind: str) -> None:
    rng = np.random.default_rng(0)
    for _ in range(40):
        freq = _random_table(kind, rng)
        before = freq.copy()
        assert _merge_greedily(freq).tolist() == _merge_directly(freq)
        np.testing.assert_array_equal(freq, before)


def test_a_tie_survives_the_rounding_of_many_classes() -> None:
    """Column sums over 1,179,648 classes are off by more than 1e-11 of the AIC."""
    m = 589_824
    values = np.repeat([0.0, 1.0, 2.0], [3 * m, 2 * m, 3 * m])
    response = np.concatenate(
        [
            np.repeat(np.arange(m), 3),
            np.arange(2 * m),
            np.repeat(np.arange(m, 2 * m), 3),
        ]
    )
    result = optimal_binning(values, response, accuracy=1.0)
    # Both merges give the same AIC, and the first pair wins
    assert result.boundaries == [1.5]
    assert np.bincount(result.codes).tolist() == [5 * m, 3 * m]


def test_each_step_starts_from_the_aic_of_its_table(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    steps = []
    best_merge = _pooling._best_merge

    def checked(
        terms: np.ndarray, pair_terms: np.ndarray, current: float, tolerance: float
    ) -> tuple[int, float]:
        steps.append(current)
        assert current == pytest.approx(_pooling._aic_of_terms(terms), abs=1e-8)
        return best_merge(terms, pair_terms, current, tolerance)

    monkeypatch.setattr(_pooling, "_best_merge", checked)
    _merge_greedily(_random_table("trend", np.random.default_rng(1)))
    assert len(steps) > 5


def test_few_pairs_need_the_full_sum(monkeypatch: pytest.MonkeyPatch) -> None:
    """The cost of the merge was one full table for each pair, at each step."""
    calls = []
    full_sum = _pooling._aic_of_terms

    def counted(terms: np.ndarray) -> float:
        calls.append(terms.shape[1])
        return full_sum(terms)

    monkeypatch.setattr(_pooling, "_aic_of_terms", counted)
    age = load_german_credit()["age"].to_numpy(float)
    response = load_german_credit()["class"].to_numpy(object)
    assert len(optimal_binning(age, response).boundaries) == 9
    # 53 bins become 10: a direct search evaluates 1,342 pairs
    assert len(calls) < 100


# ---------------------------------------------------------------------------
# optimal_binning (dispatch)
# ---------------------------------------------------------------------------


class TestOptimalBinning:
    """Tests for the public dispatch function."""

    def test_default_is_bottom_up(self) -> None:
        """Default method should be 'bottom_up' (unequal pooling)."""
        values, response = _make_bimodal_data()
        result_default = optimal_binning(values, response, accuracy=1.0)
        result_bu = unequal_pooling(values, response, accuracy=1.0)
        np.testing.assert_array_equal(result_default.codes, result_bu.codes)
        assert result_default.boundaries == result_bu.boundaries

    def test_top_down_dispatches(self) -> None:
        values, response = _make_bimodal_data()
        result = optimal_binning(values, response, method="top_down", accuracy=1.0)
        assert isinstance(result, PoolingResult)

    def test_invalid_method_raises(self) -> None:
        values, response = _make_bimodal_data()
        with pytest.raises(ValueError, match="method"):
            optimal_binning(values, response, method="invalid", accuracy=1.0)

    def test_auto_accuracy(self) -> None:
        """When accuracy is None, should auto-detect from data."""
        values, response = _make_bimodal_data()
        result = optimal_binning(values, response)
        assert isinstance(result, PoolingResult)
        assert len(result.codes) == len(values)

    def test_codes_cover_all_observations(self) -> None:
        values, response = _make_monotone_data()
        result = optimal_binning(values, response, accuracy=1.0)
        # Every observation must be assigned a bin
        assert not np.any(np.isnan(result.codes.astype(float)))
        assert len(result.codes) == len(values)


# ---------------------------------------------------------------------------
# Auto-accuracy initial-bin cap (issue #164, H-0024)
# ---------------------------------------------------------------------------


class TestAutoAccuracyCap:
    """The auto path bounds the initial bin count to avoid an O(n^3) blow-up.

    Only ``accuracy=None`` (auto) is affected; an explicit ``accuracy`` is
    honoured verbatim.
    """

    def test_low_cardinality_returns_min_gap_uncapped(self) -> None:
        # 51 integers 0..50: range 50 / gap 1 = 50 fine bins < the cap.
        values = np.arange(51, dtype=float)
        assert _auto_accuracy(values) == 1.0

    def test_low_cardinality_emits_no_warning(self) -> None:
        values = np.arange(51, dtype=float)
        with warnings.catch_warnings():
            warnings.simplefilter("error", UserWarning)
            _auto_accuracy(values)  # must not warn

    def test_high_cardinality_caps_accuracy(self) -> None:
        # 2000 evenly spaced points over [0, 1000]: ~2000 fine bins > cap, so
        # accuracy widens to range / _MAX_AUTO_BINS.
        values = np.linspace(0.0, 1000.0, 2000)
        value_range = float(values.max() - values.min())
        assert _auto_accuracy(values) == pytest.approx(value_range / _MAX_AUTO_BINS)

    def test_high_cardinality_warns(self) -> None:
        values = np.linspace(0.0, 1000.0, 2000)
        with pytest.warns(UserWarning, match="accuracy"):
            _auto_accuracy(values)

    def test_optimal_binning_high_cardinality_bounded(self) -> None:
        # Regression for #164: all-unique floats hung before the cap.
        rng = np.random.default_rng(0)
        values = rng.normal(size=5000)  # all-unique → no finite precision
        response = rng.choice(["a", "b"], 5000).astype(object)
        with pytest.warns(UserWarning):
            result = optimal_binning(values, response)
        assert len(result.codes) == 5000
        # Final bins are bounded by the capped initial grid.
        assert len(set(result.codes.tolist())) <= _MAX_AUTO_BINS

    def test_explicit_accuracy_bypasses_cap_and_does_not_warn(self) -> None:
        rng = np.random.default_rng(0)
        values = rng.normal(size=300)  # all-unique, but accuracy is explicit
        response = rng.choice(["a", "b"], 300).astype(object)
        with warnings.catch_warnings(record=True) as caught:
            warnings.simplefilter("always")
            optimal_binning(values, response, accuracy=0.5)
        assert not any("accuracy" in str(w.message).lower() for w in caught)

    def test_warning_points_at_caller_not_pooling_internals(self) -> None:
        values = np.linspace(0.0, 1000.0, 2000)
        response = np.array(["a", "b"] * 1000, dtype=object)
        with pytest.warns(UserWarning) as record:
            optimal_binning(values, response)
        # stacklevel must blame this call site (test file), not src/_pooling.py.
        assert record[0].filename.endswith("test_pooling.py")

    def test_single_unique_value_returns_default_no_warning(self) -> None:
        values = np.array([5.0, 5.0, 5.0])
        with warnings.catch_warnings():
            warnings.simplefilter("error", UserWarning)
            assert _auto_accuracy(values) == 1.0
