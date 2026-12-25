"""Regression tests for the initial pooling grid (#185).

The grid used to have one bin fewer than the number of distinct values on an
evenly spaced scale, so the two lowest values always shared a bin. A 0/1
column that predicted the response perfectly was reported as uninformative.
"""

from __future__ import annotations

import numpy as np
import pandas as pd
import pytest

import pycatdap
from pycatdap._pooling import _initial_bins, equal_pooling, unequal_pooling

POOLERS = [equal_pooling, unequal_pooling]


@pytest.mark.parametrize("n_levels", [2, 3, 5, 10])
@pytest.mark.parametrize(("start", "step"), [(0.0, 1.0), (4.3, 0.1), (-7.0, 2.5)])
def test_each_grid_value_gets_its_own_bin(
    n_levels: int, start: float, step: float
) -> None:
    levels = start + step * np.arange(n_levels)
    codes, edges = _initial_bins(np.repeat(levels, 3), step)
    assert codes.tolist() == np.repeat(np.arange(n_levels), 3).tolist()
    assert len(edges) == n_levels + 1
    assert np.diff(edges) == pytest.approx(step)


@pytest.mark.parametrize("accuracy", [0.3, 1.0, 2.0, 7.0])
def test_bins_are_accuracy_wide_and_cover_the_data(accuracy: float) -> None:
    values = np.random.default_rng(0).uniform(-3.0, 17.0, 200)
    codes, edges = _initial_bins(values, accuracy)
    assert np.diff(edges) == pytest.approx(accuracy)
    assert edges[0] <= values.min()
    assert edges[-1] >= values.max()
    assert codes.tolist() == (np.digitize(values, edges) - 1).tolist()


@pytest.mark.parametrize("pooler", POOLERS)
def test_perfect_binary_predictor_is_split(pooler) -> None:  # type: ignore[no-untyped-def]
    values = np.repeat([0.0, 1.0], 50)
    response = np.repeat(["a", "b"], 50).astype(object)
    result = pooler(values, response, 1.0)
    assert result.boundaries == [0.5]
    assert result.codes.tolist() == [0] * 50 + [1] * 50


@pytest.mark.parametrize("pool", [0, 1])
def test_catdap2_pooled_binary_column_matches_categorical(pool: int) -> None:
    df = pd.DataFrame({"y": ["a"] * 50 + ["b"] * 50, "x": [0] * 50 + [1] * 50})
    pooled = pycatdap.catdap2(df, pool=[2, pool], response_name="y")
    categorical = pycatdap.catdap2(df, pool=[2, 2], response_name="y")
    assert pooled.aic["aic"].iloc[0] == pytest.approx(categorical.aic["aic"].iloc[0])
    assert pooled.aic["aic"].iloc[0] < -100


@pytest.mark.parametrize("column", ["cp", "ca", "thal", "slope", "restecg"])
def test_pooling_is_never_worse_than_one_bin_per_level(column: str) -> None:
    # Merging accepts only steps that lower the AIC, so it cannot end above
    # its starting point of one bin per level.
    df = pycatdap.datasets.load_heart_disease()
    pooled = pycatdap.target_summary(df, "target", column).delta_aic
    categorical = pycatdap.catdap1(df[["target", column]], ["target"]).aic
    assert pooled <= categorical.loc["target", column] + 1e-9


@pytest.mark.parametrize("pooler", POOLERS)
def test_boundaries_lie_strictly_between_observed_values(pooler) -> None:  # type: ignore[no-untyped-def]
    # 3.5 sits exactly on an edge of the accuracy-wide grid (0.5, 1.5, ...).
    # Codes (left-closed) and pandas interval labels (right-closed) agree only
    # when no boundary equals an observed value.
    values = np.repeat([1.0, 2.0, 3.5], 40)
    response = np.repeat(["a", "b", "a"], 40).astype(object)
    result = pooler(values, response, 1.0)
    assert result.boundaries == [1.5, 2.75]
    assert result.codes.tolist() == [0] * 40 + [1] * 40 + [2] * 40


def test_target_summary_and_catdap2_agree_on_an_uneven_grid() -> None:
    df = pd.DataFrame(
        {"y": np.repeat(["a", "b", "a"], 40), "x": np.repeat([1.0, 2.0, 3.5], 40)}
    )
    summary = pycatdap.target_summary(df, "y", "x")
    catdap2 = pycatdap.catdap2(df, pool=[2, 1], response_name="y")
    assert summary.delta_aic == pytest.approx(catdap2.aic["aic"].iloc[0])
    assert summary.counts.shape == (2, 3)


class TestResidualGridIsBounded:
    """Residuals that differ by float noise must not explode the grid (#188)."""

    @staticmethod
    def _iris_regression() -> tuple[pd.DataFrame, pd.Series, pd.Series]:
        iris = pycatdap.datasets.load_iris()
        y_pred = 0.4 * iris["Petal.Length"] - 0.3
        return iris.drop(columns="Petal.Width"), iris["Petal.Width"], y_pred

    def test_error_analysis_completes(self) -> None:
        features, y_true, y_pred = self._iris_regression()
        gaps = np.diff(np.unique(y_true - y_pred))
        assert gaps.min() < 1e-12  # the condition that caused the failure
        result = pycatdap.error_analysis(features, y_true, y_pred)
        assert result.task == "regression"
        assert result.n_rows == 150

    def test_labels_follow_the_residual_order(self) -> None:
        _, y_true, y_pred = self._iris_regression()
        labels = pycatdap.error.residual_label(y_true, y_pred)
        means = (y_true - y_pred).groupby(labels, observed=True).mean()
        assert len(means) == 4
        assert means.is_monotonic_increasing

    def test_slice_discovery_completes(self) -> None:
        features, y_true, y_pred = self._iris_regression()
        found = pycatdap.error.discover_error_slices(
            features, y_true, y_pred, max_vars=1
        )
        assert found.label_kind == "abs_residual_pool"
        assert found.slices

    @pytest.mark.parametrize("seed", range(5))
    @pytest.mark.parametrize("n_rows", [12, 40, 120])
    def test_matches_pooling_from_one_bin_per_value(
        self, seed: int, n_rows: int
    ) -> None:
        # Integer residuals keep the exhaustive grid small enough to compare.
        rng = np.random.default_rng(seed)
        residuals = np.round(rng.normal(0, 40, n_rows))
        quantiles = pd.qcut(residuals, q=4, labels=False, duplicates="drop")
        exhaustive = equal_pooling(residuals, quantiles, 1.0)
        labels = pycatdap.error.residual_label(residuals, np.zeros(n_rows))
        assert labels.cat.codes.tolist() == exhaustive.codes.tolist()

    def test_constant_residuals_form_one_bin(self) -> None:
        labels = pycatdap.error.residual_label([1.0, 2.0, 3.0], [0.0, 1.0, 2.0])
        assert labels.tolist() == ["bin_0"] * 3

    @pytest.mark.parametrize("bad", [np.nan, np.inf])
    def test_non_finite_residuals_are_rejected(self, bad: float) -> None:
        with pytest.raises(ValueError, match="finite"):
            pycatdap.error.residual_label([1.0, bad, 3.0, 4.0], [0.0] * 4)
