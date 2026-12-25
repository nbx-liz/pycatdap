"""ML error analysis: label errors, then find where they concentrate.

Covers error and residual labelling, error-slice discovery, cohort and drift
comparison, and confusion, residual and calibration diagnostics.
"""

from __future__ import annotations

from pycatdap.error._labels import (
    _detect_task,  # noqa: F401  (kept importable, not public)
    abs_residual_pool,
    confusion_label,
    error_label,
    multiclass_confusion_label,
    residual_label,
)
from pycatdap.error._result import ErrorAnalysisResult, Slice
from pycatdap.error._slice import ErrorSlice, SliceDiscoveryResult
from pycatdap.error.analysis import error_analysis
from pycatdap.error.calibration import (
    brier_score,
    calibration_curve,
    calibration_table,
    expected_calibration_error,
    maximum_calibration_error,
    multiclass_calibration_curve,
    multiclass_calibration_table,
    multiclass_expected_calibration_error,
    regression_calibration_curve,
    regression_calibration_error,
    regression_calibration_table,
)
from pycatdap.error.cohorts import (
    CohortComparison,
    DriftReport,
    compare_cohorts,
    detect_drift,
)
from pycatdap.error.confusion import (
    confusion_aic,
    plot_confusion,
    plot_confusion_by_slice,
)
from pycatdap.error.discovery import discover_error_slices
from pycatdap.error.residual import (
    residual_by_category,
    residual_plot,
    residual_pool_plot,
)

__all__ = [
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
]
