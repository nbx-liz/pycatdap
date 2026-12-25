"""Tests for compare_cohorts + detect_drift (H-0014 PR-L4)."""

from __future__ import annotations

import dataclasses
import re
from pathlib import Path

import numpy as np
import pandas as pd
import pandas.testing as pdt
import pytest

import pycatdap
from pycatdap.error import (
    CohortComparison,
    DriftReport,
    compare_cohorts,
    detect_drift,
)

ROOT = Path(__file__).parents[1]


def _two_cohorts(
    seed: int = 0,
) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Cohort B shifts the 'region' distribution vs cohort A."""
    rng = np.random.default_rng(seed)
    a = pd.DataFrame(
        {
            "region": rng.choice(["north", "south"], size=300, p=[0.5, 0.5]),
            "plan": rng.choice(["basic", "pro"], size=300, p=[0.7, 0.3]),
        }
    )
    b = pd.DataFrame(
        {
            "region": rng.choice(["north", "south"], size=300, p=[0.1, 0.9]),
            "plan": rng.choice(["basic", "pro"], size=300, p=[0.7, 0.3]),
        }
    )
    return a, b


def test_compare_cohorts_returns_comparison() -> None:
    a, b = _two_cohorts()
    cmp = compare_cohorts(a, b)
    assert isinstance(cmp, CohortComparison)
    assert cmp.n_a == 300
    assert cmp.n_b == 300
    assert set(cmp.summary["variable"]) == {"region", "plan"}


def test_shifted_column_is_most_discriminative() -> None:
    a, b = _two_cohorts()
    cmp = compare_cohorts(a, b)
    # 'region' shifted hard, 'plan' did not → region has the lower (more
    # negative) ΔAIC and sorts first.
    assert cmp.summary.iloc[0]["variable"] == "region"
    region = cmp.summary[cmp.summary["variable"] == "region"].iloc[0]
    plan = cmp.summary[cmp.summary["variable"] == "plan"].iloc[0]
    assert region["delta_aic"] < plan["delta_aic"]
    assert region["max_abs_diff"] > plan["max_abs_diff"]


def test_distribution_proportions_sum_to_one() -> None:
    a, b = _two_cohorts()
    cmp = compare_cohorts(a, b)
    dist = cmp.distributions["region"]
    assert dist["prop_a"].sum() == pytest.approx(1.0)
    assert dist["prop_b"].sum() == pytest.approx(1.0)


def test_inputs_not_mutated() -> None:
    a, b = _two_cohorts()
    a0, b0 = a.copy(deep=True), b.copy(deep=True)
    compare_cohorts(a, b)
    pdt.assert_frame_equal(a, a0)
    pdt.assert_frame_equal(b, b0)


def test_comparison_is_frozen() -> None:
    a, b = _two_cohorts()
    cmp = compare_cohorts(a, b)
    with pytest.raises(dataclasses.FrozenInstanceError):
        cmp.n_a = 1  # type: ignore[misc]


def test_no_shared_columns_raises() -> None:
    a = pd.DataFrame({"x": [1, 2, 3]})
    b = pd.DataFrame({"y": [1, 2, 3]})
    with pytest.raises(ValueError, match="share no comparable columns"):
        compare_cohorts(a, b)


def test_continuous_column_binned() -> None:
    rng = np.random.default_rng(1)
    a = pd.DataFrame({"age": rng.integers(20, 40, size=300).astype(float)})
    b = pd.DataFrame({"age": rng.integers(50, 80, size=300).astype(float)})
    cmp = compare_cohorts(a, b)
    # age strongly separates the cohorts → negative ΔAIC
    assert cmp.summary.iloc[0]["variable"] == "age"
    assert cmp.summary.iloc[0]["delta_aic"] < 0


def test_response_delta_present_when_response_given() -> None:
    rng = np.random.default_rng(2)
    n = 300
    a = pd.DataFrame(
        {
            "feat": rng.choice(["x", "y"], size=n),
            "age": rng.integers(20, 70, size=n).astype(float),  # continuous
            "target": rng.integers(0, 2, size=n),
        }
    )
    b = pd.DataFrame(
        {
            "feat": rng.choice(["x", "y"], size=n),
            "age": rng.integers(20, 70, size=n).astype(float),
            "target": rng.integers(0, 2, size=n),
        }
    )
    cmp = compare_cohorts(a, b, response="target")
    assert cmp.response_delta is not None
    assert "shift" in cmp.response_delta.columns
    assert set(cmp.response_delta["variable"]) == {"feat", "age"}
    # response column itself is excluded from the feature comparison
    assert "target" not in set(cmp.summary["variable"])
    # to_html exercises the has_response branch
    pytest.importorskip("jinja2")
    assert "Response-relationship shift" in cmp.to_html()


def test_response_delta_ranks_by_the_size_of_the_shift() -> None:
    """A shift in either direction is a change, so its size ranks (H-0028)."""
    target = [0, 0, 0, 0, 1, 1, 1, 1]
    # y comes first in the input, so an unsorted table has the wrong order too
    a = pd.DataFrame({"target": target, "y": list("aaababbb"), "x": list("abababab")})
    b = pd.DataFrame({"target": target, "x": list("aaaabbbb"), "y": list("abababab")})
    table = compare_cohorts(a, b, response="target").response_delta
    assert table is not None
    # the input order and the signed order are both y, x
    assert table["variable"].tolist() == ["x", "y"]
    assert table["shift"].iloc[0] < 0 < table["shift"].iloc[1]


def test_response_not_in_both_cohorts_yields_no_response_delta() -> None:
    """HIGH regression: response present in only one cohort must NOT
    produce a garbage response_delta (it stays None)."""
    rng = np.random.default_rng(7)
    n = 200
    a = pd.DataFrame(
        {"feat": rng.choice(["x", "y"], size=n), "target": rng.integers(0, 2, size=n)}
    )
    b = pd.DataFrame({"feat": rng.choice(["x", "y"], size=n)})  # no 'target'
    cmp = compare_cohorts(a, b, response="target")
    assert cmp.response_delta is None
    # 'target' (only in A) is not a shared comparable column either
    assert "target" not in set(cmp.summary["variable"])


def test_interval_labels_sorted_numerically() -> None:
    rng = np.random.default_rng(8)
    a = pd.DataFrame({"age": rng.integers(0, 100, size=400).astype(float)})
    b = pd.DataFrame({"age": rng.integers(0, 100, size=400).astype(float)})
    dist = compare_cohorts(a, b).distributions["age"]
    leading = []
    for v in dist["value"]:
        m = re.search(r"-?\d+(?:\.\d+)?", str(v))
        if m:
            leading.append(float(m.group()))
    assert leading == sorted(leading)


def test_double_mappingproxy_not_rewrapped() -> None:
    from types import MappingProxyType

    a, b = _two_cohorts()
    cmp = compare_cohorts(a, b)
    # distributions is already a MappingProxyType after construction
    assert isinstance(cmp.distributions, MappingProxyType)


def test_to_dict_structure() -> None:
    a, b = _two_cohorts()
    d = compare_cohorts(a, b).to_dict()
    assert d["n_a"] == 300
    assert isinstance(d["summary"], list)
    assert "region" in d["distributions"]
    assert d["response_delta"] is None


def test_to_html_renders() -> None:
    pytest.importorskip("jinja2")
    a, b = _two_cohorts()
    html = compare_cohorts(a, b).to_html()
    assert "compare_cohorts" in html
    assert "region" in html


def test_to_html_writes_file(tmp_path: object) -> None:
    pytest.importorskip("jinja2")
    a, b = _two_cohorts()
    out = tmp_path / "cmp.html"  # type: ignore[operator]
    html = compare_cohorts(a, b).to_html(path=out)
    assert out.read_text(encoding="utf-8") == html  # type: ignore[attr-defined]


# ---------------------------------------------------------------------------
# detect_drift
# ---------------------------------------------------------------------------


def _german_cohorts() -> tuple[pd.DataFrame, pd.DataFrame]:
    """Two halves of German Credit, the second with a shifted ``duration``."""
    data = pycatdap.datasets.load_german_credit().drop(columns="class")
    prod = data.iloc[500:].assign(duration=lambda d: d["duration"] + 6)
    return data.iloc[:500], prod


def test_detect_drift_ranks_the_strongest_evidence_first() -> None:
    train, prod = _two_cohorts()
    report = detect_drift(train, prod)
    assert isinstance(report, DriftReport)
    assert report.n_train == 300
    assert report.n_prod == 300
    # strongest evidence of drift first; delta_aic ascending (H-0028)
    assert report.drift_ranking["delta_aic"].is_monotonic_increasing
    assert report.drift_ranking.iloc[0]["variable"] == "region"
    assert report.error_rate_prod is None


def test_detect_drift_never_ranks_missing_evidence_above_evidence() -> None:
    """A large positive delta AIC means no evidence of drift (#187)."""
    ranking = detect_drift(*_german_cohorts()).drift_ranking
    delta = ranking.set_index("variable")["delta_aic"]
    # the case of #187: the magnitude of `purpose` is larger
    assert delta["purpose"] > -delta["credit_amount"] > 0
    order = ranking["variable"].tolist()
    assert order.index("credit_amount") < order.index("purpose")


def test_detect_drift_ranking_matches_the_cohort_summary() -> None:
    train, prod = _german_cohorts()
    ranking = detect_drift(train, prod).drift_ranking
    summary = compare_cohorts(train, prod).summary[["variable", "delta_aic"]]
    pdt.assert_frame_equal(ranking, summary)
    assert ranking.index.tolist() == list(range(train.shape[1]))


def _published_migrations() -> dict[str, str]:
    """The code that H-0028 and the changelog give to restore the old order."""
    # one entry of each file only: another entry must not stand in for H-0028
    history = (ROOT / "HISTORY.md").read_text(encoding="utf-8")
    (entry,) = (
        part
        for part in re.split(r"^## ", history, flags=re.MULTILINE)
        if "\n- ID: `H-0028`\n" in part
    )
    snippet = re.search(r"### Migration\n\n```python\n(.*?)```", entry, re.DOTALL)
    changelog = (ROOT / "CHANGELOG.md").read_text(encoding="utf-8")
    (bullet,) = (
        part
        for part in re.split(r"^(?:- |#+ )", changelog, flags=re.MULTILINE)
        if "(H-0028, #187)" in part
    )
    line = re.search(r"`(drift_ranking\.sort_values\([^`]*\))`", bullet)
    assert snippet is not None
    assert line is not None
    return {"HISTORY.md": snippet[1], "CHANGELOG.md": f"previous = report.{line[1]}"}


@pytest.mark.parametrize("source", ["HISTORY.md", "CHANGELOG.md"])
def test_published_migration_restores_the_previous_ranking(source: str) -> None:
    """Run the published code and compare every row and label (H-0028)."""
    train, prod = _german_cohorts()
    report = detect_drift(train, prod)
    # the ranking as detect_drift built it before v1.1.0
    summary = compare_cohorts(train, prod).summary[["variable", "delta_aic"]]
    magnitude = summary["delta_aic"].abs()
    assert magnitude.is_unique
    before = summary.reindex(magnitude.sort_values(ascending=False).index)
    before = before.reset_index(drop=True)

    names = {
        "detect_drift": detect_drift,
        "train": train,
        "prod": prod,
        "report": report,
    }
    exec(_published_migrations()[source], names)
    previous = names["previous"]
    assert isinstance(previous, pd.DataFrame)
    pdt.assert_frame_equal(previous, before)
    assert previous.query("delta_aic < 0").index.tolist() == [0, 1, 3]


def test_detect_drift_reports_prod_error_rate() -> None:
    rng = np.random.default_rng(3)
    n = 300
    train = pd.DataFrame({"f": rng.choice(["a", "b"], size=n)})
    prod = pd.DataFrame({"f": rng.choice(["a", "b"], size=n)})
    y_true = rng.integers(0, 2, size=n)
    y_pred = np.where(rng.random(n) < 0.25, 1 - y_true, y_true)
    report = detect_drift(train, prod, y_true=y_true, y_pred=y_pred)
    assert report.error_rate_prod is not None
    assert 0.0 <= report.error_rate_prod <= 1.0


def test_drift_report_frozen_and_to_dict() -> None:
    train, prod = _two_cohorts()
    report = detect_drift(train, prod)
    with pytest.raises(dataclasses.FrozenInstanceError):
        report.n_train = 1  # type: ignore[misc]
    d = report.to_dict()
    assert d["n_train"] == 300
    assert isinstance(d["drift_ranking"], list)
