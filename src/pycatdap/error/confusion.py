"""Confusion visualization + AIC dispatchers.

Public API entries:

- :func:`plot_confusion` — single confusion-matrix heatmap, multi-class capable
- :func:`plot_confusion_by_slice` — small-multiples grid of confusion matrices,
  one per category of a slicing variable
- :func:`confusion_aic` — pycatdap ΔAIC of the predictions against the true
  labels (negative when informative; see H-0012 §F)

Backend dispatch mirrors :mod:`pycatdap.plot` — pass ``backend="matplotlib"``
or ``backend="plotly"``.
"""

from __future__ import annotations

from typing import Any, Literal

import numpy as np
import numpy.typing as npt
import pandas as pd

from pycatdap._aic import compute_delta_aic
from pycatdap.error._backend import Backend
from pycatdap.error._backend import get_backend_module as _get_backend_module

NormalizeMode = Literal["true", "pred", "all"] | None


def plot_confusion(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    labels: list[Any] | None = None,
    normalize: NormalizeMode = None,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Confusion matrix heatmap.

    Multi-class capable: any N×N matrix renders. For binary tasks this is
    the standard 2×2 confusion display; for multi-class it mirrors
    sklearn's ``ConfusionMatrixDisplay`` layout.

    Parameters
    ----------
    y_true, y_pred : array-like
        Aligned ground-truth and predicted labels.
    labels : list or None
        Class order. ``None`` uses sorted unique values from both inputs.
    normalize : {"true", "pred", "all", None}
        Per-row / per-column / total normalization, or raw counts.
    backend : {"matplotlib", "plotly"}
        Plotting backend.
    **kwargs
        Backend-specific keyword arguments (e.g. ``ax``, ``cmap``,
        ``colorscale``, ``show_values``).
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    matplotlib.axes.Axes | plotly.graph_objects.Figure
        Backend-specific figure object.

    Examples
    --------
    >>> import numpy as np
    >>> from pycatdap.error import plot_confusion
    >>> ax = plot_confusion(np.array([0, 0, 1, 1]), np.array([0, 1, 1, 1]))
    >>> [text.get_text() for text in ax.texts]
    ['1', '1', '0', '2']
    """
    return _get_backend_module(backend).plot_confusion(
        y_true, y_pred, labels=labels, normalize=normalize, **kwargs
    )


def plot_confusion_by_slice(
    df: pd.DataFrame,
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    var: str,
    *,
    labels: list[Any] | None = None,
    n_cols: int = 3,
    normalize: NormalizeMode = "true",
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Per-category small-multiples of confusion matrices.

    Returns ``matplotlib.figure.Figure`` (matplotlib) or
    ``plotly.graph_objects.Figure`` (plotly). The matplotlib path is an
    **intentional exception** to the project-wide ``Axes`` rule (multi-
    panel grid).

    Parameters
    ----------
    df : DataFrame
        Source frame. ``len(df)`` must equal ``len(y_true) == len(y_pred)``.
    y_true, y_pred : array-like
        Aligned labels.
    var : str
        Column in ``df`` to slice by. Continuous numeric columns must be
        pre-binned by the caller.
    labels : list or None
        Class order shared across panels.
    n_cols : int
        Grid column count.
    normalize : {"true", "pred", "all", None}
        Per-panel normalization (default ``"true"``).
    backend : {"matplotlib", "plotly"}
        Plotting backend.
    **kwargs
        Backend-specific keyword arguments.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    matplotlib.figure.Figure | plotly.graph_objects.Figure

    Examples
    --------
    >>> import pycatdap
    >>> from pycatdap.error import plot_confusion_by_slice
    >>> df = pycatdap.datasets.load_titanic()
    >>> pred = df["Sex"].map({"Female": "Yes", "Male": "No"})
    >>> fig = plot_confusion_by_slice(df, df["Survived"], pred, "Age")
    >>> [ax.get_title() for ax in fig.axes if ax.get_title()]
    ['Age = Adult', 'Age = Child']
    """
    return _get_backend_module(backend).plot_confusion_by_slice(
        df,
        y_true,
        y_pred,
        var,
        labels=labels,
        n_cols=n_cols,
        normalize=normalize,
        **kwargs,
    )


def confusion_aic(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
) -> float:
    r"""Return ΔAIC of the predictions against the true labels.

    Implements the sign convention of pycatdap's existing
    :func:`pycatdap._aic.compute_delta_aic`:

    .. math::

        \Delta AIC = AIC(y_{true} \sim y_{pred}) - AIC(y_{true} \sim \phi)

    A **negative** return value indicates that the predictions are
    informative about the true labels (matching the convention used by
    ``catdap1`` / ``target_analysis.ranking``).

    Parameters
    ----------
    y_true, y_pred : array-like
        Aligned labels (any dtype supported by :func:`pandas.crosstab`).

    Returns
    -------
    float
        ΔAIC value. Negative → predictions are informative; positive →
        predictions are uninformative (worse than chance under AIC).

    Examples
    --------
    >>> import numpy as np
    >>> from pycatdap.error import confusion_aic
    >>> y_true = np.array([0, 1] * 20)
    >>> bool(confusion_aic(y_true, y_true) < 0)  # informative predictions
    True
    """
    y_true_arr = np.asarray(y_true)
    y_pred_arr = np.asarray(y_pred)
    if y_true_arr.shape[0] != y_pred_arr.shape[0]:
        msg = (
            f"y_true and y_pred must have the same length "
            f"(got {y_true_arr.shape[0]} and {y_pred_arr.shape[0]})"
        )
        raise ValueError(msg)
    if y_true_arr.size == 0:
        msg = "confusion_aic requires at least one observation"
        raise ValueError(msg)

    classes = sorted({*np.unique(y_true_arr).tolist(), *np.unique(y_pred_arr).tolist()})
    cross = pd.crosstab(
        pd.Series(y_true_arr, name="y_true"),
        pd.Series(y_pred_arr, name="y_pred"),
        dropna=False,
    ).reindex(index=classes, columns=classes, fill_value=0)
    cross_freq = cross.to_numpy(dtype=np.int64)
    marginal_e = cross_freq.sum(axis=1)
    marginal_f = cross_freq.sum(axis=0)
    n = int(cross_freq.sum())
    return float(compute_delta_aic(cross_freq, marginal_e, marginal_f, n))


__all__ = ["confusion_aic", "plot_confusion", "plot_confusion_by_slice"]
