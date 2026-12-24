"""Tests that pin the public API surface (H-0027).

Changing a name here is an API change: record it in HISTORY.md and
CHANGELOG.md first.
"""

from __future__ import annotations

import importlib

import pytest

PUBLIC_API: dict[str, set[str]] = {
    "pycatdap": {
        "Catdap1Result",
        "Catdap2Result",
        "DescribeResult",
        "ErrorAnalysisResult",
        "ProfileResult",
        "QualityReport",
        "QualityWarning",
        "RegressionTargetSummary",
        "Slice",
        "TargetAnalysisResult",
        "TargetSummary",
        "VariableCard",
        "__version__",
        "__version_tuple__",
        "aic_heatmap",
        "association_matrix",
        "association_plot",
        "catdap1",
        "catdap2",
        "datasets",
        "describe",
        "error",
        "error_analysis",
        "measures",
        "plot_missing",
        "plot_pair",
        "plot_target",
        "plot_variable",
        "profile",
        "quality_report",
        "suite",
        "target_analysis",
        "target_summary",
    },
    "pycatdap.datasets": {
        "fetch_adult_income",
        "fetch_bank_marketing",
        "fetch_california_housing",
        "fetch_compas",
        "fetch_mushroom",
        "fetch_wine_quality",
        "load_german_credit",
        "load_heart_disease",
        "load_iris",
        "load_penguins",
        "load_titanic",
    },
    "pycatdap.error": {
        "CohortComparison",
        "DriftReport",
        "ErrorAnalysisResult",
        "ErrorSlice",
        "Slice",
        "SliceDiscoveryResult",
        "abs_residual_pool",
        "brier_score",
        "calibration_curve",
        "calibration_table",
        "compare_cohorts",
        "confusion_aic",
        "confusion_label",
        "detect_drift",
        "discover_error_slices",
        "error_analysis",
        "error_label",
        "expected_calibration_error",
        "maximum_calibration_error",
        "multiclass_calibration_curve",
        "multiclass_calibration_table",
        "multiclass_confusion_label",
        "multiclass_expected_calibration_error",
        "plot_confusion",
        "plot_confusion_by_slice",
        "regression_calibration_curve",
        "regression_calibration_error",
        "regression_calibration_table",
        "residual_by_category",
        "residual_label",
        "residual_plot",
        "residual_pool_plot",
    },
    "pycatdap.measures": {
        "AICMeasure",
        "Measure",
        "aic",
        "cramers_v",
        "get",
        "list_measures",
        "mutual_info",
        "register",
    },
    "pycatdap.plot": {
        "Backend",
        "aic_comparison_plot",
        "aic_heatmap",
        "association_plot",
        "barplot_twoway",
        "mosaic_plot",
        "plot_missing",
        "plot_pair",
        "plot_target",
        "plot_variable",
    },
    "pycatdap.suite": {
        "AICIndependenceSuite",
        "Check",
        "CheckResult",
        "ConstantColumnCheck",
        "HighCardinalityCheck",
        "IndependenceCheck",
        "PoolingSuggestionCheck",
        "Severity",
        "SuiteResult",
    },
}

BACKEND_API = {
    "aic_comparison_plot",
    "aic_heatmap",
    "association_plot",
    "barplot_twoway",
    "calibration_curve",
    "mosaic_plot",
    "multiclass_calibration_curve",
    "plot_confusion",
    "plot_confusion_by_slice",
    "plot_missing",
    "plot_target",
    "plot_variable",
    "regression_calibration_curve",
    "residual_by_category",
    "residual_plot",
    "residual_pool_plot",
}
PUBLIC_API["pycatdap.plot.matplotlib"] = BACKEND_API
PUBLIC_API["pycatdap.plot.plotly"] = BACKEND_API

# Resolving this name imports the optional pysubgroup package.
OPTIONAL_NAMES = {("pycatdap.measures", "AICMeasure")}


@pytest.mark.parametrize("module_name", sorted(PUBLIC_API))
def test_public_names_match_the_pinned_list(module_name: str) -> None:
    module = importlib.import_module(module_name)
    assert len(module.__all__) == len(set(module.__all__))
    assert set(module.__all__) == PUBLIC_API[module_name]


@pytest.mark.parametrize("module_name", sorted(PUBLIC_API))
def test_all_has_no_private_names_and_resolves(module_name: str) -> None:
    module = importlib.import_module(module_name)
    for name in module.__all__:
        is_dunder = name.startswith("__") and name.endswith("__")
        assert is_dunder or not name.startswith("_"), name
        if (module_name, name) not in OPTIONAL_NAMES:
            assert hasattr(module, name), name


def test_datasets_star_import_exposes_only_loaders() -> None:
    namespace: dict[str, object] = {}
    exec("from pycatdap.datasets import *", namespace)  # noqa: S102
    namespace.pop("__builtins__")
    assert set(namespace) == PUBLIC_API["pycatdap.datasets"]


def test_private_helpers_stay_importable_by_name() -> None:
    from pycatdap.error import _detect_task
    from pycatdap.plot import _resolve_pair_response, _resolve_target_kind

    for helper in (_detect_task, _resolve_pair_response, _resolve_target_kind):
        assert callable(helper)
