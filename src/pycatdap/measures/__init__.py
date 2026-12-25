"""Pluggable association measures over 2D contingency tables.

Ships :func:`aic`, :func:`cramers_v` and :func:`mutual_info`, plus a registry
(:func:`register`, :func:`get`, :func:`list_measures`) for custom measures.
"""

from __future__ import annotations

from typing import Any

from pycatdap.measures._aic import aic
from pycatdap.measures._cramers_v import cramers_v
from pycatdap.measures._mutual_info import mutual_info
from pycatdap.measures._registry import Measure, get, list_measures, register

# Pre-register the standard measures so `get("aic")` etc. work on import.
register("aic", aic)
register("cramers_v", cramers_v)
register("mutual_info", mutual_info)


__all__ = [
    "AICMeasure",
    "Measure",
    "aic",
    "cramers_v",
    "get",
    "list_measures",
    "mutual_info",
    "register",
]


def __getattr__(name: str) -> Any:
    """Lazily expose the optional pysubgroup bridge (PEP 562).

    ``AICMeasure`` lives in :mod:`pycatdap.measures._pysubgroup`, which
    imports pysubgroup at module load. Resolving it lazily keeps
    ``import pycatdap.measures`` free of any hard dependency on pysubgroup;
    accessing ``AICMeasure`` without pysubgroup installed raises the
    bridge module's ``ImportError`` telling the user to
    ``pip install 'pysubgroup<2'``.
    """
    if name == "AICMeasure":
        from pycatdap.measures._pysubgroup import AICMeasure

        return AICMeasure
    msg = f"module {__name__!r} has no attribute {name!r}"
    raise AttributeError(msg)
