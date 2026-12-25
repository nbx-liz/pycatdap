"""Data-quality and independence checks that can gate a CI run.

Run the preset :class:`AICIndependenceSuite`, or single checks on their own, and
assert on the result's ``passed`` flag.
"""

from __future__ import annotations

from pycatdap.suite._base import (
    Check,
    CheckResult,
    Severity,
    SuiteResult,
)
from pycatdap.suite._checks import (
    ConstantColumnCheck,
    HighCardinalityCheck,
    IndependenceCheck,
    PoolingSuggestionCheck,
)
from pycatdap.suite._suites import AICIndependenceSuite

__all__ = [
    "AICIndependenceSuite",
    "Check",
    "CheckResult",
    "ConstantColumnCheck",
    "HighCardinalityCheck",
    "IndependenceCheck",
    "PoolingSuggestionCheck",
    "Severity",
    "SuiteResult",
]
