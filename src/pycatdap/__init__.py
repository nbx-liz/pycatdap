"""pycatdap: AIC-based categorical data analysis (CATDAP) in Python.

Rank and select explanatory variables with :func:`catdap1` and :func:`catdap2`,
and use the same criterion for EDA, data-quality checks, ML error analysis and
plotting. CATDAP was developed by Sakamoto & Katsura (1980) at the Institute of
Statistical Mathematics, Japan.
"""

from __future__ import annotations

from pycatdap import datasets, error, measures, suite
from pycatdap._association import association_matrix
from pycatdap._target_pair import (
    RegressionTargetSummary,
    TargetSummary,
    target_summary,
)
from pycatdap._version import (
    __version__,
    __version_tuple__,
)
from pycatdap.catdap1 import Catdap1Result, catdap1
from pycatdap.catdap2 import Catdap2Result, catdap2
from pycatdap.eda import DescribeResult, describe
from pycatdap.error import ErrorAnalysisResult, Slice, error_analysis
from pycatdap.plot import (
    aic_heatmap,
    association_plot,
    plot_missing,
    plot_pair,
    plot_target,
    plot_variable,
)
from pycatdap.profile import (
    ProfileResult,
    QualityWarning,
    VariableCard,
    profile,
)
from pycatdap.quality_report import QualityReport, quality_report
from pycatdap.target_analysis import TargetAnalysisResult, target_analysis

__all__ = [
    "__version__",
    "__version_tuple__",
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
]
