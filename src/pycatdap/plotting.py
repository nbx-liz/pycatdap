"""Deprecated v0.2 import path; use ``pycatdap.plot.matplotlib`` instead.

This shim re-exports the matplotlib backend functions so that existing v0.2
user code continues to work. Importing it emits a ``DeprecationWarning`` once
per process (H-0026). It is kept throughout v1.x and may be removed in v2.0.

>>> from pycatdap.plot.matplotlib import mosaic_plot  # canonical
>>> from pycatdap.plot import mosaic_plot  # backend dispatcher
"""

from __future__ import annotations

import warnings

from pycatdap.plot.matplotlib import (
    aic_comparison_plot,
    barplot_twoway,
    mosaic_plot,
)

# Emitted at import time: the module is cached in ``sys.modules``, so this runs
# once per process, and ``stacklevel=2`` attributes it to the importing file.
warnings.warn(
    "pycatdap.plotting is deprecated and may be removed in v2.0; "
    "import from pycatdap.plot.matplotlib instead.",
    DeprecationWarning,
    stacklevel=2,
)

__all__ = [
    "aic_comparison_plot",
    "barplot_twoway",
    "mosaic_plot",
]
