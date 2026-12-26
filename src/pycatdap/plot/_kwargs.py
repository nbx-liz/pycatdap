"""Warn about keyword arguments that a plot function ignores (H-0036)."""

from __future__ import annotations

import inspect
import os
import warnings
from collections.abc import Mapping
from typing import Any

# With the separator, so that a sibling such as ``pycatdap_analysis`` is outside.
_PACKAGE_PREFIX = os.path.dirname(os.path.dirname(__file__)) + os.sep


def _caller_stacklevel() -> int:
    """``stacklevel`` of the first frame outside pycatdap, seen from the caller.

    ``warnings.warn(skip_file_prefixes=...)`` needs Python 3.12.
    """
    frame = inspect.currentframe()
    frame = frame.f_back if frame is not None else None
    level = 1
    while frame is not None and frame.f_code.co_filename.startswith(_PACKAGE_PREFIX):
        frame = frame.f_back
        level += 1
    return level


def warn_ignored_kwargs(
    function: str, kwargs: Mapping[str, Any], *, backend: str
) -> None:
    """Emit one ``FutureWarning`` that names the ignored keyword arguments.

    Parameters
    ----------
    function : str
        Name of the plot function.
    kwargs : Mapping
        Keyword arguments that the function does not use. Nothing happens if
        it is empty.
    backend : str
        Name of the plotting backend.
    """
    if not kwargs:
        return
    plural = "s" if len(kwargs) > 1 else ""
    names = ", ".join(repr(name) for name in sorted(kwargs))
    warnings.warn(
        f"{function} ({backend} backend) ignores the keyword argument{plural} "
        f"{names}. pycatdap 2.0 will raise a TypeError.",
        FutureWarning,
        stacklevel=_caller_stacklevel(),
    )
