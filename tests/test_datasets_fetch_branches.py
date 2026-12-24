"""Offline tests of the sklearn-backed fetchers, using a fake ``sklearn``."""

from __future__ import annotations

import sys
import types
import warnings
from typing import Any

import pandas as pd
import pytest

from pycatdap import datasets

_UCI = (
    "age",
    "job",
    "marital",
    "education",
    "default",
    "balance",
    "housing",
    "loan",
    "contact",
    "day",
    "month",
    "duration",
    "campaign",
    "pdays",
    "previous",
    "poutcome",
)


class _FakeSklearn:
    """Records fetcher calls and serves canned bundles keyed by dataset name."""

    def __init__(self) -> None:
        self.calls: list[tuple[str, dict[str, Any]]] = []
        self.bundles: dict[str, types.SimpleNamespace] = {}

    def fetch_openml(self, *, name: str, **kwargs: Any) -> types.SimpleNamespace:
        self.calls.append((name, kwargs))
        return self.bundles[name]

    def fetch_california_housing(self, **kwargs: Any) -> types.SimpleNamespace:
        self.calls.append(("california", kwargs))
        return self.bundles["california"]


@pytest.fixture()
def fake(monkeypatch: pytest.MonkeyPatch) -> _FakeSklearn:
    state = _FakeSklearn()
    package = types.ModuleType("sklearn")
    module = types.ModuleType("sklearn.datasets")
    module.fetch_openml = state.fetch_openml  # type: ignore[attr-defined]
    module.fetch_california_housing = (  # type: ignore[attr-defined]
        state.fetch_california_housing
    )
    package.datasets = module  # type: ignore[attr-defined]
    monkeypatch.setitem(sys.modules, "sklearn", package)
    monkeypatch.setitem(sys.modules, "sklearn.datasets", module)
    return state


@pytest.mark.parametrize(
    ("loader", "bundle_name", "expected_kwargs"),
    [
        (datasets.fetch_california_housing, "california", {"as_frame": True}),
        (datasets.fetch_adult_income, "adult", {"version": 2, "as_frame": True}),
        (datasets.fetch_compas, "compas-two-years", {"version": 4, "as_frame": True}),
    ],
)
def test_frame_fetchers_return_bundle_frame(
    fake: _FakeSklearn,
    loader: Any,
    bundle_name: str,
    expected_kwargs: dict[str, Any],
) -> None:
    frame = pd.DataFrame({"a": [1, 2], "class": ["x", "y"]})
    fake.bundles[bundle_name] = types.SimpleNamespace(frame=frame)

    result = loader()

    pd.testing.assert_frame_equal(result, frame)
    assert fake.calls == [(bundle_name, expected_kwargs)]


def test_wine_quality_concatenates_and_tags_colours(fake: _FakeSklearn) -> None:
    red = pd.DataFrame({"alcohol": [9.4, 9.8]})
    white = pd.DataFrame({"alcohol": [8.8, 9.5, 10.1]})
    fake.bundles["wine-quality-red"] = types.SimpleNamespace(
        data=red, target=pd.Series([5, 6], name="class")
    )
    fake.bundles["wine-quality-white"] = types.SimpleNamespace(
        data=white, target=pd.Series([6, 6, 7], name="Class")
    )

    result = datasets.fetch_wine_quality()

    assert list(result.columns) == ["alcohol", "quality", "color"]
    assert result["quality"].tolist() == [5, 6, 6, 6, 7]
    assert result["color"].tolist() == ["red"] * 2 + ["white"] * 3
    assert list(result.index) == list(range(5))
    # the fetched frames are copied, not mutated
    assert list(red.columns) == ["alcohol"]


def _bank_bundle(columns: list[str]) -> types.SimpleNamespace:
    data = pd.DataFrame([list(range(len(columns)))], columns=columns)
    return types.SimpleNamespace(data=data, target=pd.Series(["no"], name="Class"))


@pytest.mark.parametrize(
    ("columns", "expected"),
    [
        ([f"V{i}" for i in range(1, 17)], list(_UCI)),
        (list(_UCI), list(_UCI)),
        (["age", "job"], ["age", "job"]),
    ],
    ids=["generic-renamed", "already-named", "other-names-kept"],
)
def test_bank_marketing_column_handling(
    fake: _FakeSklearn, columns: list[str], expected: list[str]
) -> None:
    fake.bundles["bank-marketing"] = _bank_bundle(columns)

    with warnings.catch_warnings():
        warnings.simplefilter("error", UserWarning)
        result = datasets.fetch_bank_marketing()

    assert list(result.columns) == [*expected, "y"]
    assert result["y"].tolist() == ["no"]
    assert result.iloc[0, 0] == 0


def test_bank_marketing_unexpected_column_count_warns(fake: _FakeSklearn) -> None:
    fake.bundles["bank-marketing"] = _bank_bundle(["V1", "V2", "V3"])

    with pytest.warns(UserWarning, match="does not match the expected 16"):
        result = datasets.fetch_bank_marketing()

    assert list(result.columns) == ["V1", "V2", "V3", "y"]


def test_mushroom_returns_a_copy_of_the_frame(fake: _FakeSklearn) -> None:
    frame = pd.DataFrame({"odor": ["n", "f"], "class": ["e", "p"]})
    fake.bundles["mushroom"] = types.SimpleNamespace(frame=frame)

    result = datasets.fetch_mushroom()

    pd.testing.assert_frame_equal(result, frame)
    assert result is not frame


@pytest.mark.parametrize(
    "loader_name",
    ["fetch_wine_quality", "fetch_bank_marketing", "fetch_mushroom"],
)
def test_d5_fetchers_report_missing_sklearn(
    loader_name: str, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setitem(sys.modules, "sklearn", None)
    monkeypatch.setitem(sys.modules, "sklearn.datasets", None)

    with pytest.raises(ImportError, match=r"pycatdap\[data\]"):
        getattr(datasets, loader_name)()
