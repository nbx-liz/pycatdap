"""Regression tests for #213: filtering a result table by a text column.

The result tables are read-only (H-0009). pandas before 2.2.1 cannot compare a
read-only column of objects with a value, so this raised ``ValueError: buffer
source array is read-only`` with versions that pycatdap 1.0.0 allows. The minimum
is pandas 2.2.1 since H-0031.
"""

from __future__ import annotations

from collections.abc import Callable

import pandas as pd
import pytest

from pycatdap import target_analysis
from pycatdap.error import compare_cohorts, error_analysis

DATA = pd.DataFrame(
    {
        "region": ["n", "s", "n", "s", "n", "s", "e", "e"] * 10,
        "plan": ["a", "a", "b", "b", "a", "b", "a", "b"] * 10,
        "actual": ["yes", "no", "yes", "no", "yes", "no", "no", "yes"] * 10,
        "predicted": ["yes", "no", "yes", "yes", "yes", "no", "yes", "yes"] * 10,
    }
)
FEATURES = DATA[["region", "plan"]]


def _ranking() -> pd.DataFrame:
    return target_analysis(DATA, response="actual").ranking


def _feature_ranking() -> pd.DataFrame:
    return error_analysis(DATA, "actual", "predicted").feature_ranking


def _summary() -> pd.DataFrame:
    return compare_cohorts(FEATURES[:40], FEATURES[30:]).summary


@pytest.mark.parametrize("table", [_ranking, _feature_ranking, _summary])
def test_a_result_table_can_be_filtered_by_a_text_column(
    table: Callable[[], pd.DataFrame],
) -> None:
    result = table()
    selected = result[result["variable"] == "region"]
    assert selected["variable"].tolist() == ["region"]
