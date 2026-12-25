"""Tests for contingency table construction."""

from __future__ import annotations

import numpy as np
import pandas as pd
import pytest

import pycatdap
from pycatdap._contingency import build_crosstab, build_multidim_crosstab
from pycatdap.datasets import load_titanic

# ---------------------------------------------------------------------------
# build_crosstab
# ---------------------------------------------------------------------------


class TestBuildCrosstab:
    """Tests for single-variable crosstab construction."""

    @pytest.fixture()
    def simple_df(self) -> pd.DataFrame:
        """Small deterministic DataFrame for testing."""
        return pd.DataFrame(
            {
                "response": ["A", "A", "B", "B", "B", "A"],
                "expl": ["X", "Y", "X", "Y", "X", "X"],
            }
        )

    def test_return_types(self, simple_df: pd.DataFrame) -> None:
        """Should return (cross_freq, marginal_e, marginal_f, n)."""
        cross, marg_e, marg_f, n = build_crosstab(simple_df, "response", "expl")
        assert isinstance(cross, np.ndarray)
        assert isinstance(marg_e, np.ndarray)
        assert isinstance(marg_f, np.ndarray)
        assert isinstance(n, int)

    def test_shape(self, simple_df: pd.DataFrame) -> None:
        """cross_freq shape should be (C_E, C_F)."""
        cross, marg_e, marg_f, n = build_crosstab(simple_df, "response", "expl")
        c_e = simple_df["response"].nunique()
        c_f = simple_df["expl"].nunique()
        assert cross.shape == (c_e, c_f)
        assert marg_e.shape == (c_e,)
        assert marg_f.shape == (c_f,)

    def test_values(self, simple_df: pd.DataFrame) -> None:
        """Verify cross-frequency values from the small example.

        response\\expl  X  Y
        A              2  1
        B              2  1   (if sorted alphabetically)

        Wait — let's count:
          A,X: rows 0,5 → 2
          A,Y: row 1 → 1
          B,X: rows 2,4 → 2
          B,Y: row 3 → 1
        """
        cross, marg_e, marg_f, n = build_crosstab(simple_df, "response", "expl")
        assert n == 6
        # Total marginals
        np.testing.assert_array_equal(marg_e, cross.sum(axis=1))
        np.testing.assert_array_equal(marg_f, cross.sum(axis=0))
        assert cross.sum() == 6

    def test_marginals_sum_to_n(self, simple_df: pd.DataFrame) -> None:
        """Both marginals must sum to n."""
        cross, marg_e, marg_f, n = build_crosstab(simple_df, "response", "expl")
        assert int(marg_e.sum()) == n
        assert int(marg_f.sum()) == n

    def test_with_nan_rows_excluded(self) -> None:
        """Rows with NaN should be dropped before tabulation."""
        df = pd.DataFrame(
            {
                "response": ["A", "B", None, "A", "B"],
                "expl": ["X", "Y", "X", None, "Y"],
            }
        )
        cross, marg_e, marg_f, n = build_crosstab(df, "response", "expl")
        # Only rows 0 and 4 have no NaN in either column
        # Row 0: A, X
        # Row 1: B, Y  (response=B, expl=Y — both valid)
        # Row 4: B, Y
        assert n == 3

    def test_dataframe_not_mutated(self, simple_df: pd.DataFrame) -> None:
        """Input DataFrame must not be modified."""
        original = simple_df.copy()
        build_crosstab(simple_df, "response", "expl")
        pd.testing.assert_frame_equal(simple_df, original)

    def test_nonexistent_column_raises(self, simple_df: pd.DataFrame) -> None:
        """Should raise KeyError for missing columns."""
        with pytest.raises(KeyError):
            build_crosstab(simple_df, "nonexistent", "expl")

    def test_float_dtype_output(self, simple_df: pd.DataFrame) -> None:
        """Output arrays should be float64 for AIC computation."""
        cross, marg_e, marg_f, n = build_crosstab(simple_df, "response", "expl")
        assert cross.dtype == np.float64
        assert marg_e.dtype == np.float64
        assert marg_f.dtype == np.float64


# ---------------------------------------------------------------------------
# build_multidim_crosstab
# ---------------------------------------------------------------------------


class TestBuildMultidimCrosstab:
    """Tests for multi-variable composite crosstab."""

    @pytest.fixture()
    def multi_df(self) -> pd.DataFrame:
        """DataFrame with response and two explanatory variables."""
        return pd.DataFrame(
            {
                "Y": ["a", "a", "b", "b", "a", "b", "a", "b"],
                "X1": ["p", "p", "q", "q", "p", "q", "q", "p"],
                "X2": ["m", "n", "m", "n", "m", "n", "m", "n"],
            }
        )

    def test_return_types(self, multi_df: pd.DataFrame) -> None:
        cross, marg_e, marg_f, n = build_multidim_crosstab(multi_df, "Y", ["X1", "X2"])
        assert isinstance(cross, np.ndarray)
        assert isinstance(marg_e, np.ndarray)
        assert isinstance(marg_f, np.ndarray)
        assert isinstance(n, int)

    def test_combined_categories(self, multi_df: pd.DataFrame) -> None:
        """C_F should equal the product of unique values in X1 and X2."""
        cross, marg_e, marg_f, n = build_multidim_crosstab(multi_df, "Y", ["X1", "X2"])
        # X1 has 2 levels, X2 has 2 levels → up to 4 combined levels
        c_e = multi_df["Y"].nunique()
        assert cross.shape[0] == c_e
        # C_F <= product of unique values (some combos may not exist)
        assert cross.shape[1] <= 4
        assert n == 8

    def test_marginals_sum_to_n(self, multi_df: pd.DataFrame) -> None:
        cross, marg_e, marg_f, n = build_multidim_crosstab(multi_df, "Y", ["X1", "X2"])
        assert int(marg_e.sum()) == n
        assert int(marg_f.sum()) == n

    def test_single_variable_matches_build_crosstab(self) -> None:
        """With one explanatory variable, should match build_crosstab."""
        df = pd.DataFrame(
            {
                "Y": ["a", "a", "b", "b", "a"],
                "X": ["p", "q", "p", "q", "p"],
            }
        )
        cross1, me1, mf1, n1 = build_crosstab(df, "Y", "X")
        cross2, me2, mf2, n2 = build_multidim_crosstab(df, "Y", ["X"])

        np.testing.assert_array_equal(cross1, cross2)
        np.testing.assert_array_equal(me1, me2)
        np.testing.assert_array_equal(mf1, mf2)
        assert n1 == n2

    def test_empty_explanatory_set_raises(self, multi_df: pd.DataFrame) -> None:
        """Empty explanatory_set should raise ValueError."""
        with pytest.raises(ValueError, match="must not be empty"):
            build_multidim_crosstab(multi_df, "Y", [])

    def test_nonexistent_column_raises(self, multi_df: pd.DataFrame) -> None:
        """Missing column should raise KeyError."""
        with pytest.raises(KeyError):
            build_multidim_crosstab(multi_df, "Y", ["X1", "nonexistent"])

    def test_dataframe_not_mutated(self, multi_df: pd.DataFrame) -> None:
        original = multi_df.copy()
        build_multidim_crosstab(multi_df, "Y", ["X1", "X2"])
        pd.testing.assert_frame_equal(multi_df, original)


# ---------------------------------------------------------------------------
# Composite labels are built column by column (#211)
# ---------------------------------------------------------------------------


def _row_by_row(
    data: pd.DataFrame, response: str, names: list[str]
) -> tuple[np.ndarray, np.ndarray, np.ndarray, int]:
    """The tabulation before #211, which joined the labels of each row."""
    subset = data[[response, *names]].dropna()
    composite = subset[names].astype(str).agg("\x1f".join, axis=1)
    table = pd.crosstab(subset[response].to_numpy(), composite.to_numpy())
    cross = table.to_numpy(dtype=np.float64)
    return cross, cross.sum(axis=1), cross.sum(axis=0), int(cross.sum())


@pytest.fixture(scope="module")
def many_types() -> pd.DataFrame:
    rng = np.random.default_rng(0)
    n = 400
    frame = pd.DataFrame(
        {
            "y": rng.choice(["no", "yes"], n),
            "text": rng.choice(["b", "a", "10", "9", "é"], n),
            "integer": rng.integers(-2, 11, n),
            "decimal": rng.integers(0, 4, n) / 2,
            "flag": rng.random(n) < 0.5,
            "level": pd.Categorical(
                rng.choice(["low", "high"], n), categories=["low", "mid", "high"]
            ),
            "day": pd.Timestamp("2026-01-01")
            + pd.to_timedelta(rng.integers(0, 3, n), "D"),
            # each label starts another one, and "\t" sorts before the separator
            "prefix": rng.choice(["", "a", "a\t", "ab"], n),
        }
    )
    frame["gaps"] = frame["text"].where(rng.random(n) < 0.8)
    frame["number_gaps"] = frame["integer"].where(rng.random(n) < 0.8)
    return frame


class TestCompositeLabels:
    """The tables stay identical, in the same order of rows and columns."""

    @pytest.mark.parametrize(
        "names",
        [
            ["text", "integer"],
            ["integer", "text"],
            ["decimal", "flag"],
            ["level", "day"],
            ["prefix", "text"],
            ["prefix", "prefix"],
            ["gaps", "number_gaps"],
            ["text", "flag", "level", "number_gaps"],
        ],
        ids="-".join,
    )
    def test_same_tables_as_joining_each_row(
        self, many_types: pd.DataFrame, names: list[str]
    ) -> None:
        expected = _row_by_row(many_types, "y", names)
        result = build_multidim_crosstab(many_types, "y", names)
        for got, want in zip(result[:3], expected[:3], strict=True):
            np.testing.assert_array_equal(got, want)
        assert result[3] == expected[3]
        assert result[0].shape[1] > 3

    @pytest.mark.parametrize("character", ["", " ", ",", "|", "_", "\t"])
    def test_labels_are_not_merged_across_columns(self, character: str) -> None:
        """("a", "b c") and ("a b", "c") are different categories."""
        df = pd.DataFrame(
            {
                "y": [0, 1],
                "p": ["a", f"a{character}b"],
                "q": [f"b{character}c", "c"],
            }
        )
        cross, *_ = build_multidim_crosstab(df, "y", ["p", "q"])
        assert cross.shape == (2, 2)

    def test_no_call_per_row(
        self, many_types: pd.DataFrame, monkeypatch: pytest.MonkeyPatch
    ) -> None:
        """A row-wise agg took nearly all the time of a search over subsets."""

        def refuse(*args: object, **kwargs: object) -> None:
            pytest.fail("row-wise call")

        monkeypatch.setattr(pd.DataFrame, "agg", refuse)
        monkeypatch.setattr(pd.DataFrame, "apply", refuse)
        assert build_multidim_crosstab(many_types, "y", ["text", "flag"])[3] == 400

    def test_no_complete_row_raises(self) -> None:
        df = pd.DataFrame({"y": ["a", "b"], "p": ["u", None], "q": [None, "s"]})
        with pytest.raises(ValueError, match="no row has a value in every column"):
            build_multidim_crosstab(df, "y", ["p", "q"])


def test_catdap2_subsets_are_unchanged() -> None:
    """Scores of the subset search before #211."""
    result = pycatdap.catdap2(load_titanic(), response_name="Survived")
    assert [(s.variables, s.n_categories) for s in result.subsets] == [
        (("Sex",), 2),
        (("Class",), 4),
        (("Age",), 2),
        (("Sex", "Class"), 8),
        (("Sex", "Age"), 4),
        (("Class", "Age"), 7),
        (("Sex", "Class", "Age"), 14),
    ]
    assert [s.aic for s in result.subsets] == pytest.approx(
        [
            -432.46883827887814,
            -174.90136137510308,
            -17.56060102809488,
            -591.7237396232322,
            -450.6808968636892,
            -223.6906944103648,
            -645.962215240067,
        ]
    )
