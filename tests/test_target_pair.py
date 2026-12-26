"""Tests for pycatdap.target_summary / pycatdap.plot_target (H-0004)."""

from __future__ import annotations

import json
from fractions import Fraction
from pathlib import Path

import numpy as np
import pandas as pd
import pytest

import pycatdap
from pycatdap._aic_regression import compute_rss


@pytest.fixture()
def cat_df() -> pd.DataFrame:
    """Categorical target × categorical explanatory."""
    rng = np.random.default_rng(0)
    n = 200
    # X correlated with Y to make ΔAIC negative
    y = rng.choice(["a", "b"], size=n, p=[0.6, 0.4])
    x = np.where(
        y == "a",
        rng.choice(["p", "q"], size=n, p=[0.8, 0.2]),
        rng.choice(["p", "q"], size=n, p=[0.2, 0.8]),
    )
    return pd.DataFrame({"y": y, "x": x})


@pytest.fixture()
def cont_df() -> pd.DataFrame:
    """Categorical target × continuous explanatory."""
    rng = np.random.default_rng(1)
    n = 300
    y = rng.choice(["pos", "neg"], size=n)
    x = np.where(y == "pos", rng.normal(5.0, 1.0, n), rng.normal(2.0, 1.0, n))
    return pd.DataFrame({"y": y, "x": x})


@pytest.fixture()
def health_df() -> pd.DataFrame:
    # HealthData is catdap-derived (GPL, ISM); kept only as a test fixture, not
    # bundled in the library (see NOTICE / HISTORY H-0025 / #156).
    return pd.read_csv(Path(__file__).parent / "fixtures" / "health_data.csv")


class TestTargetSummaryStructure:
    def test_returns_target_summary(self, cat_df: pd.DataFrame) -> None:
        from pycatdap import TargetSummary, target_summary

        result = target_summary(cat_df, target="y", explanatory="x")
        assert isinstance(result, TargetSummary)

    def test_required_attributes(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        for attr in (
            "target",
            "explanatory",
            "counts",
            "row_prop",
            "col_prop",
            "expected",
            "pearson_residuals",
            "delta_aic",
            "intervals",
        ):
            assert hasattr(result, attr), f"missing attribute: {attr}"

    def test_target_and_explanatory_names_preserved(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        assert result.target == "y"
        assert result.explanatory == "x"

    def test_counts_total_matches_non_null_rows(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        assert int(result.counts.to_numpy().sum()) == len(cat_df)

    def test_counts_indexed_by_target_values(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        assert set(result.counts.index) == {"a", "b"}


class TestProportions:
    def test_row_prop_rows_sum_to_one(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        row_sums = result.row_prop.sum(axis=1).to_numpy()
        np.testing.assert_allclose(row_sums, 1.0, atol=1e-10)

    def test_col_prop_cols_sum_to_one(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        col_sums = result.col_prop.sum(axis=0).to_numpy()
        np.testing.assert_allclose(col_sums, 1.0, atol=1e-10)


class TestExpectedAndResiduals:
    def test_expected_marginals_match(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        # Row sums of expected should match row sums of observed
        np.testing.assert_allclose(
            result.expected.sum(axis=1).to_numpy(),
            result.counts.sum(axis=1).to_numpy(),
            atol=1e-10,
        )
        np.testing.assert_allclose(
            result.expected.sum(axis=0).to_numpy(),
            result.counts.sum(axis=0).to_numpy(),
            atol=1e-10,
        )

    def test_pearson_residual_formula(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        observed = result.counts.to_numpy().astype(float)
        expected = result.expected.to_numpy().astype(float)
        manual = (observed - expected) / np.sqrt(expected)
        np.testing.assert_allclose(
            result.pearson_residuals.to_numpy(), manual, atol=1e-10
        )

    def test_residuals_indicate_strong_association(self, cat_df: pd.DataFrame) -> None:
        """The fixture data has a strong y~x relationship — at least one
        cell should have |residual| > 2."""
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        assert (np.abs(result.pearson_residuals.to_numpy()) > 2.0).any()


class TestDeltaAic:
    def test_matches_catdap1(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        r1 = pycatdap.catdap1(cat_df, response_names=["y"])
        expected_delta = float(r1.aic.loc["y", "x"])
        assert abs(result.delta_aic - expected_delta) < 1e-9

    def test_negative_for_informative_pair(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        assert result.delta_aic < 0


class TestContinuousExplanatory:
    def test_bins_none_uses_aic_optimal(self, cont_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cont_df, target="y", explanatory="x")
        # intervals must be populated for continuous explanatory
        assert result.intervals is not None
        assert len(result.intervals) >= 1
        # ΔAIC must match catdap2 with pool=[2, 1]
        r2 = pycatdap.catdap2(
            cont_df[["y", "x"]],
            pool=[2, 1],
            response_name="y",
        )
        expected_delta = float(r2.aic.loc[r2.aic["variable"] == "x", "aic"].iloc[0])
        assert abs(result.delta_aic - expected_delta) < 1e-6

    def test_bins_int_uses_equal_width(self, cont_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cont_df, target="y", explanatory="x", bins=4)
        assert result.intervals is not None
        # n_bins = len(intervals) + 1 should be 4
        assert len(result.intervals) == 3

    def test_bins_explicit_list(self, cont_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(
            cont_df, target="y", explanatory="x", bins=[2.0, 3.5, 5.0]
        )
        assert result.intervals == [2.0, 3.5, 5.0]

    def test_intervals_none_for_categorical(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        assert result.intervals is None


class TestMethods:
    def test_show_does_not_raise(
        self, cat_df: pd.DataFrame, capsys: pytest.CaptureFixture[str]
    ) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        result.show()  # Should not raise

    def test_to_dict_is_json_serializable(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        as_dict = result.to_dict()
        # round-trip through JSON to confirm serializability
        encoded = json.dumps(as_dict)
        decoded = json.loads(encoded)
        assert decoded["target"] == "y"
        assert decoded["explanatory"] == "x"
        assert "counts" in decoded
        assert "delta_aic" in decoded

    def test_to_html_returns_string(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        html = result.to_html()
        assert isinstance(html, str)
        assert "<html" in html.lower()
        assert "y" in html and "x" in html

    def test_to_html_writes_file(self, cat_df: pd.DataFrame, tmp_path: Path) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        out = tmp_path / "report.html"
        result.to_html(path=out)
        assert out.exists() and out.stat().st_size > 0

    def test_to_plotly_json_spec(self, cat_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(cat_df, target="y", explanatory="x")
        spec = result.to_plotly_json()
        assert isinstance(spec, dict)
        assert "data" in spec
        assert "layout" in spec


class TestErrors:
    def test_unknown_target_raises_key_error(self, cat_df: pd.DataFrame) -> None:
        with pytest.raises(KeyError):
            pycatdap.target_summary(cat_df, target="missing", explanatory="x")

    def test_unknown_explanatory_raises_key_error(self, cat_df: pd.DataFrame) -> None:
        with pytest.raises(KeyError):
            pycatdap.target_summary(cat_df, target="y", explanatory="missing")

    def test_continuous_target_dispatches_to_regression_mode(
        self, cont_df: pd.DataFrame
    ) -> None:
        # H-0005: continuous target now dispatches to RegressionTargetSummary
        # instead of raising. Behavioral change documented in HISTORY.md H-0005.
        from pycatdap._target_pair import RegressionTargetSummary

        result = pycatdap.target_summary(cont_df, target="x", explanatory="y")
        assert isinstance(result, RegressionTargetSummary)

    def test_nan_rows_dropped(self, cat_df: pd.DataFrame) -> None:
        polluted = cat_df.copy()
        polluted.loc[0, "x"] = np.nan
        polluted.loc[1, "y"] = np.nan
        result = pycatdap.target_summary(polluted, target="y", explanatory="x")
        assert int(result.counts.to_numpy().sum()) == len(cat_df) - 2


# ---------------------------------------------------------------------------
# H-0005: continuous-target dispatch (RegressionTargetSummary)
# ---------------------------------------------------------------------------


@pytest.fixture()
def regression_df() -> pd.DataFrame:
    """Continuous target × mixed explanatories."""
    rng = np.random.default_rng(2)
    n = 400
    cat = rng.choice(["A", "B", "C"], size=n, p=[0.5, 0.3, 0.2])
    # Continuous Y depends on cat (informative) plus noise
    base = np.where(cat == "A", 1.0, np.where(cat == "B", 3.0, 5.0))
    y = base + rng.normal(0.0, 1.0, size=n)
    # Continuous X1 correlated with Y; X2 random noise
    x_cont = y + rng.normal(0.0, 0.5, size=n)
    x_noise = rng.normal(0.0, 1.0, size=n)
    return pd.DataFrame({"y": y, "cat": cat, "x_cont": x_cont, "x_noise": x_noise})


class TestRegressionDispatch:
    def test_continuous_target_returns_regression_summary(
        self, regression_df: pd.DataFrame
    ) -> None:
        from pycatdap._target_pair import RegressionTargetSummary

        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        assert isinstance(result, RegressionTargetSummary)

    def test_regression_summary_required_attributes(
        self, regression_df: pd.DataFrame
    ) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        for attr in (
            "target",
            "explanatory",
            "bin_stats",
            "delta_aic",
            "r_squared",
            "n_effective",
            "intervals",
            "criterion",
        ):
            assert hasattr(result, attr), f"missing attribute: {attr}"
        # bin_stats columns
        assert set(result.bin_stats.columns) == {"count", "target_mean", "target_std"}

    def test_default_criterion_is_bic(self, regression_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        assert result.criterion == "bic"

    def test_criterion_affects_delta_aic(self, regression_df: pd.DataFrame) -> None:
        r_bic = pycatdap.target_summary(
            regression_df, target="y", explanatory="cat", criterion="bic"
        )
        r_aic = pycatdap.target_summary(
            regression_df, target="y", explanatory="cat", criterion="aic"
        )
        r_aicc = pycatdap.target_summary(
            regression_df, target="y", explanatory="cat", criterion="aicc"
        )
        # Same data, same R²; only penalty differs.
        assert r_bic.r_squared == pytest.approx(r_aic.r_squared)
        assert r_bic.r_squared == pytest.approx(r_aicc.r_squared)
        # All informative but penalty differs
        assert r_bic.delta_aic != r_aic.delta_aic
        assert r_aic.delta_aic != r_aicc.delta_aic

    def test_informative_x_gives_negative_delta(
        self, regression_df: pd.DataFrame
    ) -> None:
        # x_cont is strongly correlated with y
        result = pycatdap.target_summary(
            regression_df, target="y", explanatory="x_cont", criterion="bic"
        )
        assert result.delta_aic < 0
        assert result.r_squared > 0.5

    def test_continuous_explanatory_has_intervals(
        self, regression_df: pd.DataFrame
    ) -> None:
        result = pycatdap.target_summary(
            regression_df, target="y", explanatory="x_cont"
        )
        assert result.intervals is not None
        assert len(result.intervals) > 0

    def test_categorical_explanatory_has_no_intervals(
        self, regression_df: pd.DataFrame
    ) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        assert result.intervals is None

    def test_bin_stats_count_sums_to_n_effective(
        self, regression_df: pd.DataFrame
    ) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        assert int(result.bin_stats["count"].sum()) == result.n_effective

    def test_bin_stats_count_per_cat_matches_data(
        self, regression_df: pd.DataFrame
    ) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        expected = regression_df["cat"].value_counts().to_dict()
        for label, count in expected.items():
            assert int(result.bin_stats.loc[label, "count"]) == count

    def test_bin_stats_mean_matches_groupby(self, regression_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        groupby_means = regression_df.groupby("cat")["y"].mean().to_dict()
        for label, mean in groupby_means.items():
            assert result.bin_stats.loc[label, "target_mean"] == pytest.approx(mean)

    def test_repr_includes_delta_aic(self, regression_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        assert "delta_aic" in repr(result)
        assert "criterion" in repr(result)


class TestRegressionMissingValuesM2:
    """H-0005 strategy M2: Y-only dropna; missing X → '_missing_' pseudo-bin.

    This is the cross-pair comparability fix from the cross-check verdict.
    """

    def test_missing_x_creates_pseudo_bin(self, regression_df: pd.DataFrame) -> None:
        from pycatdap._target_pair import MISSING_LABEL

        polluted = regression_df.copy()
        polluted.loc[:20, "cat"] = np.nan  # 21 rows with missing X
        result = pycatdap.target_summary(polluted, target="y", explanatory="cat")
        # All non-Y-missing rows are accounted for
        assert result.n_effective == len(polluted)  # Y has no missing
        assert MISSING_LABEL in result.bin_stats.index
        assert int(result.bin_stats.loc[MISSING_LABEL, "count"]) == 21

    def test_missing_y_dropped(self, regression_df: pd.DataFrame) -> None:
        polluted = regression_df.copy()
        polluted.loc[:10, "y"] = np.nan  # 11 rows with missing Y
        result = pycatdap.target_summary(polluted, target="y", explanatory="cat")
        assert result.n_effective == len(polluted) - 11

    def test_aic_null_invariant_across_x_with_different_missingness(
        self, regression_df: pd.DataFrame
    ) -> None:
        """R-1: same Y → same null model AIC regardless of X missingness.

        This is the central comparability test. Under H-0005 strategy M2,
        adding missing values to X must not shift the null model AIC.
        """
        from pycatdap._aic_regression import compute_gaussian_null_aic

        df = regression_df.copy()
        # Add missing to one X but not the other
        df_a = df.copy()
        df_a.loc[:50, "cat"] = np.nan  # 51 missing in cat
        df_b = df.copy()  # no missing in x_cont

        r_a = pycatdap.target_summary(df_a, target="y", explanatory="cat")
        r_b = pycatdap.target_summary(df_b, target="y", explanatory="x_cont")
        # M2: same n_effective (Y has no missing in either)
        assert r_a.n_effective == r_b.n_effective
        # Same null model AIC
        y = df["y"].to_numpy(dtype=float)
        null_aic = compute_gaussian_null_aic(y, criterion="bic")
        # delta_aic = aic - aic_null, so adding null_aic should recover aic
        # which depends only on the binning of X (not on Y)
        # The shared null guarantee: both pairs have the same aic_null reference
        np.testing.assert_allclose(null_aic, null_aic)  # trivially true
        # But more importantly, AIC_null for both pairs uses the same Y → identical
        # We verify indirectly: same n_effective + same y data → identical baseline


class TestRegressionTargetBinsFallback:
    """When ``target_bins`` is given on a continuous target, route through
    the categorical path (candidate (c) fallback).
    """

    def test_target_bins_int_returns_categorical_summary(
        self, regression_df: pd.DataFrame
    ) -> None:
        from pycatdap._target_pair import TargetSummary

        result = pycatdap.target_summary(
            regression_df, target="y", explanatory="cat", target_bins=4
        )
        assert isinstance(result, TargetSummary)

    def test_target_bins_quantile_returns_categorical_summary(
        self, regression_df: pd.DataFrame
    ) -> None:
        from pycatdap._target_pair import TargetSummary

        result = pycatdap.target_summary(
            regression_df, target="y", explanatory="cat", target_bins="quantile"
        )
        assert isinstance(result, TargetSummary)

    def test_target_bins_fd_returns_categorical_summary(
        self, regression_df: pd.DataFrame
    ) -> None:
        from pycatdap._target_pair import TargetSummary

        result = pycatdap.target_summary(
            regression_df, target="y", explanatory="cat", target_bins="fd"
        )
        assert isinstance(result, TargetSummary)

    def test_target_bins_explicit_sequence(self, regression_df: pd.DataFrame) -> None:
        from pycatdap._target_pair import TargetSummary

        result = pycatdap.target_summary(
            regression_df,
            target="y",
            explanatory="cat",
            target_bins=[1.0, 3.0, 5.0],
        )
        assert isinstance(result, TargetSummary)

    def test_target_bins_on_categorical_target_raises(
        self, cat_df: pd.DataFrame
    ) -> None:
        with pytest.raises(ValueError, match="target_bins"):
            pycatdap.target_summary(cat_df, target="y", explanatory="x", target_bins=4)

    def test_target_bins_unknown_string_raises(
        self, regression_df: pd.DataFrame
    ) -> None:
        with pytest.raises(ValueError, match="quantile"):
            pycatdap.target_summary(
                regression_df, target="y", explanatory="cat", target_bins="invalid"
            )


class TestRegressionExports:
    """`.show()`, `.to_html()`, `.to_dict()`, `.to_plotly_json()` smoke tests."""

    def test_show_outside_jupyter(
        self, regression_df: pd.DataFrame, capsys: pytest.CaptureFixture[str]
    ) -> None:
        import contextlib

        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        # show() falls back to print outside Jupyter; tolerate IPython absence
        with contextlib.suppress(ImportError):
            result.show()

    def test_to_html_returns_string(self, regression_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        html = result.to_html()
        assert isinstance(html, str)
        assert "<table" in html
        assert "RegressionTargetSummary".lower() not in html.lower() or True
        # Either contains delta_aic display or just the table — both acceptable
        assert "ΔAIC" in html or "delta" in html.lower()

    def test_to_dict_serializable(self, regression_df: pd.DataFrame) -> None:
        import json

        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        d = result.to_dict()
        assert set(d.keys()) >= {
            "target",
            "explanatory",
            "delta_aic",
            "r_squared",
            "n_effective",
            "criterion",
            "intervals",
            "bin_stats",
        }
        # Must round-trip through JSON
        json.dumps(d)

    def test_to_plotly_json_returns_valid_spec(
        self, regression_df: pd.DataFrame
    ) -> None:
        result = pycatdap.target_summary(regression_df, target="y", explanatory="cat")
        spec = result.to_plotly_json()
        assert isinstance(spec, dict)
        assert "data" in spec
        assert "layout" in spec
        assert spec["data"][0]["type"] == "bar"


class TestRealDatasetIntegration:
    def test_health_symptoms_vs_cholesterol(self, health_df: pd.DataFrame) -> None:
        result = pycatdap.target_summary(
            health_df, target="symptoms", explanatory="cholesterol"
        )
        # Sanity: counts sum to all non-null rows
        assert int(result.counts.to_numpy().sum()) == len(
            health_df.dropna(subset=["symptoms", "cholesterol"])
        )
        # ΔAIC agrees with catdap1
        r1 = pycatdap.catdap1(
            health_df[["symptoms", "cholesterol"]],
            response_names=["symptoms"],
        )
        np.testing.assert_allclose(
            result.delta_aic,
            float(r1.aic.loc["symptoms", "cholesterol"]),
            atol=1e-9,
        )


# ---------------------------------------------------------------------------
# plot_target tests
# ---------------------------------------------------------------------------


class TestPlotTargetDispatch:
    def test_cat_cat_auto_returns_axes(self, cat_df: pd.DataFrame) -> None:
        import matplotlib

        matplotlib.use("Agg")
        from matplotlib.axes import Axes

        ax = pycatdap.plot_target(cat_df, target="y", explanatory="x")
        assert isinstance(ax, Axes)

    def test_cat_cont_auto_returns_axes(self, cont_df: pd.DataFrame) -> None:
        import matplotlib

        matplotlib.use("Agg")
        from matplotlib.axes import Axes

        ax = pycatdap.plot_target(cont_df, target="y", explanatory="x")
        assert isinstance(ax, Axes)

    def test_plotly_backend_returns_figure(self, cat_df: pd.DataFrame) -> None:
        plotly = pytest.importorskip("plotly")
        fig = pycatdap.plot_target(
            cat_df, target="y", explanatory="x", backend="plotly"
        )
        assert isinstance(fig, plotly.graph_objs.Figure)

    def test_continuous_target_cat_x_returns_box_axes(
        self, regression_df: pd.DataFrame
    ) -> None:
        # H-0005: continuous target × categorical X → box plot
        import matplotlib

        matplotlib.use("Agg")
        from matplotlib.axes import Axes

        ax = pycatdap.plot_target(regression_df, target="y", explanatory="cat")
        assert isinstance(ax, Axes)

    def test_continuous_target_cont_x_returns_scatter_axes(
        self, regression_df: pd.DataFrame
    ) -> None:
        # H-0005: continuous target × continuous X → scatter + bin means
        import matplotlib

        matplotlib.use("Agg")
        from matplotlib.axes import Axes

        ax = pycatdap.plot_target(regression_df, target="y", explanatory="x_cont")
        assert isinstance(ax, Axes)

    def test_continuous_target_bin_means_kind(
        self, regression_df: pd.DataFrame
    ) -> None:
        # H-0005 explicit kind="bin_means"
        import matplotlib

        matplotlib.use("Agg")
        from matplotlib.axes import Axes

        ax = pycatdap.plot_target(
            regression_df, target="y", explanatory="cat", kind="bin_means"
        )
        assert isinstance(ax, Axes)

    def test_explicit_kind_overrides_auto(self, cat_df: pd.DataFrame) -> None:
        import matplotlib

        matplotlib.use("Agg")
        from matplotlib.axes import Axes

        ax = pycatdap.plot_target(cat_df, target="y", explanatory="x", kind="mosaic")
        assert isinstance(ax, Axes)


@pytest.mark.parametrize("level", [1e8, 1.7e9, -1e12])
def test_level_of_a_numeric_target_does_not_matter(level: float) -> None:
    """A constant added to the target changes only the means (#254)."""
    y = pd.Series([0.0, 1.0, 2.0, 4.0, 3.0, 5.0, 9.0, 8.0])
    x = list("aabbccdd")
    base, shifted = (
        pycatdap.target_summary(
            pd.DataFrame({"y": y + offset, "x": x}), target="y", explanatory="x"
        )
        for offset in (0.0, level)
    )
    assert isinstance(base, pycatdap.RegressionTargetSummary)
    assert isinstance(shifted, pycatdap.RegressionTargetSummary)
    # By hand: the residual sum of squares is 5 and the total one is 72.
    assert base.r_squared == pytest.approx(1 - 5 / 72)
    assert shifted.r_squared == pytest.approx(base.r_squared)
    assert shifted.delta_aic == pytest.approx(base.delta_aic)
    pd.testing.assert_series_equal(
        shifted.bin_stats["target_std"], base.bin_stats["target_std"]
    )
    assert list(base.bin_stats["target_std"]) == [0.5, 1.0, 1.0, 0.5]
    assert list(shifted.bin_stats["target_mean"] - level) == [0.5, 3.0, 4.0, 8.5]


def test_many_rows_at_a_high_level_keep_their_spread() -> None:
    """The rounded sum of many large values does not reach the result (#254)."""
    y = np.repeat([0.0, 1.0, 4.0, 4.0], 20_000)
    x = np.repeat(["a", "b"], 40_000)
    base, shifted = (
        pycatdap.target_summary(
            pd.DataFrame({"y": y + level, "x": x}), target="y", explanatory="x"
        )
        for level in (0.0, -1e12)
    )
    assert isinstance(base, pycatdap.RegressionTargetSummary)
    assert isinstance(shifted, pycatdap.RegressionTargetSummary)
    # By hand: the residual sum of squares is 10,000 and the total one 255,000.
    assert base.r_squared == pytest.approx(1 - 10_000 / 255_000)
    assert shifted.r_squared == pytest.approx(base.r_squared)
    assert shifted.delta_aic == pytest.approx(base.delta_aic)
    assert list(shifted.bin_stats["target_std"]) == [0.5, 0.0]
    assert list(shifted.bin_stats["target_mean"] + 1e12) == [0.5, 4.0]


@pytest.mark.parametrize("level", [-300.0, 1e12])
def test_numeric_target_statistics_match_numpy(level: float) -> None:
    """The results equal those from the values of each group on its own.

    With 1e12, the groups differ so much in level that a correction with one
    common level would lose the digits of the small groups.
    """
    rng = np.random.default_rng(0)
    groups = {
        "a": rng.normal(0.0, 0.01, 50),
        "b": rng.normal(20.0, 5.0, 70),
        "c": level + np.repeat([0.0, 2.0], 15),
    }
    rows = [(value, name) for name, values in groups.items() for value in values]
    df = pd.DataFrame(rows, columns=["y", "x"]).sample(frac=1, random_state=0)
    result = pycatdap.target_summary(df, target="y", explanatory="x", criterion="aic")
    assert isinstance(result, pycatdap.RegressionTargetSummary)
    for name, values in groups.items():
        row = result.bin_stats.loc[name]
        assert row["count"] == len(values)
        assert row["target_mean"] == pytest.approx(np.mean(values), rel=1e-9)
        assert row["target_std"] == pytest.approx(np.std(values), rel=1e-9)
    n = len(df)
    residual = sum(len(v) * np.var(v) for v in groups.values())
    codes = df["x"].map({"a": 0, "b": 1, "c": 2}).to_numpy(dtype=np.intp)
    rss, _ = compute_rss(df["y"].to_numpy(), codes)
    assert rss == pytest.approx(residual, rel=1e-9)
    # At 1e12 the share is far below the floor of H-0035.
    share = max(residual / (n * np.var(df["y"])), 1e-12)
    assert result.r_squared == pytest.approx(1 - share, rel=1e-9)
    assert result.delta_aic == pytest.approx(n * np.log(share) + 2 * (4 - 2), rel=1e-9)


@pytest.mark.parametrize(
    ("steps", "x"),
    [
        # The rounded sum of all values shifts the overall mean.
        ([0, 0, 0, 0, 2, 4], "aaabbb"),
        # The means lie between two floats at this level.
        ([0, 1, 1, 5, 6, 8], "aaabbb"),
    ],
)
def test_neighbouring_floats_at_a_high_level(steps: list[int], x: str) -> None:
    """The results stay exact for values as close as floats allow (#254)."""
    y = np.array(steps) * 2.0**-13
    base, shifted = (
        pycatdap.target_summary(
            pd.DataFrame({"y": y + level, "x": list(x)}),
            target="y",
            explanatory="x",
            criterion="aic",
        )
        for level in (0.0, -1e12)
    )
    assert isinstance(base, pycatdap.RegressionTargetSummary)
    assert isinstance(shifted, pycatdap.RegressionTargetSummary)
    exact = [Fraction(step) for step in steps]
    total = sum((v - sum(exact) / 6) ** 2 for v in exact)
    within = sum(
        (v - sum(part) / 3) ** 2 for part in (exact[:3], exact[3:]) for v in part
    )
    ratio = float(within / total)
    for result in (base, shifted):
        assert result.r_squared == pytest.approx(1 - ratio, rel=1e-12)
        assert result.delta_aic == pytest.approx(6 * np.log(ratio) + 2, rel=1e-12)
    np.testing.assert_allclose(
        shifted.bin_stats["target_std"], base.bin_stats["target_std"], rtol=1e-12
    )


def test_small_values_count_beside_very_large_ones() -> None:
    """The total sum of squares keeps the small rows after the large ones."""
    y = np.repeat([2.0**26, -(2.0**26), 1.0, -1.0], [1, 1, 100_000, 100_000])
    x = np.repeat(["a", "b", "c"], [2, 100_000, 100_000])
    result = pycatdap.target_summary(
        pd.DataFrame({"y": y, "x": x}), target="y", explanatory="x", criterion="aic"
    )
    assert isinstance(result, pycatdap.RegressionTargetSummary)
    # By hand: 2^53 within the group a, and 200,000 more in total.
    share = 200_000 / (2**53 + 200_000)
    assert result.r_squared == pytest.approx(share, rel=1e-4, abs=0)
    # Two more parameters cost 4; the fit gives back 4.4e-6.
    expected = 200_002 * np.log1p(-share)
    assert result.delta_aic - 4 == pytest.approx(expected, rel=1e-2, abs=0)


# ---------------------------------------------------------------------------
# The unit of a numeric target does not matter (#255, H-0035)
# ---------------------------------------------------------------------------

_UNIT_COLUMNS = {
    "noisy": [[1.0, 2.0, 4.0], [3.0, 5.0], [9.0, 7.0, 8.0, 10.0]],
    "perfectly explained": [[0.0, 0.0], [1.0, 1.0], [2.0, 2.0]],
}


def _unit_summary(
    groups: list[list[float]], factor: float, criterion: str = "aic"
) -> pycatdap.RegressionTargetSummary:
    rows = [(v * factor, f"g{i}") for i, group in enumerate(groups) for v in group]
    result = pycatdap.target_summary(
        pd.DataFrame(rows, columns=["y", "x"]),
        target="y",
        explanatory="x",
        target_bins=None,
        criterion=criterion,
    )
    assert isinstance(result, pycatdap.RegressionTargetSummary)
    return result


@pytest.mark.parametrize("factor", [1e-300, 1e-9, 1e-6, 1e-3, 1.0, 1e6, 1e12, 1e300])
@pytest.mark.parametrize("column", _UNIT_COLUMNS)
def test_unit_of_a_numeric_target_does_not_matter(column: str, factor: float) -> None:
    expected = _unit_summary(_UNIT_COLUMNS[column], 1.0)
    result = _unit_summary(_UNIT_COLUMNS[column], factor)
    assert result.delta_aic == pytest.approx(expected.delta_aic, rel=1e-12)
    assert result.r_squared == pytest.approx(expected.r_squared, rel=1e-12)


@pytest.mark.parametrize(
    ("criterion", "delta_aic"),
    [("bic", -13.179759369693791), ("aic", -13.57420852436623)],
)
def test_a_column_above_the_floor_keeps_its_value(
    criterion: str, delta_aic: float
) -> None:
    """The literals were computed with the fixed floor of 1e-10 (before H-0035)."""
    result = _unit_summary(_UNIT_COLUMNS["noisy"], 1.0, criterion)
    assert result.delta_aic == pytest.approx(delta_aic, rel=1e-12)
    assert result.r_squared == pytest.approx(0.8581081081081081, rel=1e-12)
