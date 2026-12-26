"""Warn about keyword arguments that a plot function ignores (H-0036)."""

from __future__ import annotations

import inspect
import os
import sys
import warnings
from collections.abc import Mapping
from typing import Any

# With the separator, so that a sibling such as ``pycatdap_analysis`` is outside.
_PACKAGE_PREFIX = os.path.dirname(os.path.dirname(__file__)) + os.sep


def _warn_at_caller(message: str) -> None:
    """Emit a ``FutureWarning`` at the first frame outside pycatdap.

    ``warnings.warn`` cannot do this: ``skip_file_prefixes`` needs Python 3.12,
    and ``stacklevel`` does not count a frame whose path contains both
    ``importlib`` and ``_bootstrap``, even if it is a file of the user. Like
    ``warnings.warn``, this uses the module name and the warning registry of the
    frame, and reports ``sys`` if there is no such frame.
    """
    frame = inspect.currentframe()
    while frame is not None and frame.f_code.co_filename.startswith(_PACKAGE_PREFIX):
        frame = frame.f_back
    if frame is None:
        namespace, filename, lineno = vars(sys), "sys", 1
    else:
        namespace = frame.f_globals
        filename, lineno = frame.f_code.co_filename, frame.f_lineno
    warnings.warn_explicit(
        message,
        FutureWarning,
        filename,
        lineno,
        module=namespace.get("__name__", "<string>"),
        registry=namespace.setdefault("__warningregistry__", {}),
    )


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
    _warn_at_caller(
        f"{function} ({backend} backend) ignores the keyword argument{plural} "
        f"{names}. pycatdap 2.0 will raise a TypeError."
    )
