"""Error labeling utilities (H-0010, Phase G).

All public functions return a ``pd.Series`` with categorical dtype.
No result dataclass is introduced (Phase H introduces those).

Numerical conventions:
- AIC pooling reuses :mod:`pycatdap._pooling`
- Quantile / equal_width binning uses :func:`pandas.qcut` / :func:`pandas.cut`
- The "correct" / "incorrect" comparison uses element-wise equality
  on the underlying numpy array, so it works for any dtype
"""

from __future__ import annotations

from collections.abc import Mapping
from types import MappingProxyType
from typing import Any, Literal

import numpy as np
import numpy.typing as npt
import pandas as pd


def _as_arrays(y_true: Any, y_pred: Any) -> tuple[npt.NDArray[Any], npt.NDArray[Any]]:
    """Convert pd.Series / np.ndarray / list to (np.ndarray, np.ndarray).

    Validates equal length. Raises ``ValueError`` on mismatch.
    """
    y_true_arr = np.asarray(y_true)
    y_pred_arr = np.asarray(y_pred)
    if y_true_arr.shape[0] != y_pred_arr.shape[0]:
        msg = (
            f"y_true and y_pred must have the same length "
            f"(got {y_true_arr.shape[0]} and {y_pred_arr.shape[0]})"
        )
        raise ValueError(msg)
    return y_true_arr, y_pred_arr


def _detect_task(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
) -> Literal["classification", "regression"]:
    """Heuristic task detection (H-0010 §D).

    Rules
    -----
    1. Non-numeric (object / string) inputs → ``classification``.
    2. Both arrays integer dtype AND both have <= 20 unique values
       → ``classification``.
    3. ``y_pred`` is float in ``[0, 1]`` AND ``y_true`` has exactly
       2 unique integer-like values → ``classification`` (probability
       prediction against binary truth).
    4. Otherwise → ``regression``.
    """
    y_true_arr = np.asarray(y_true)
    y_pred_arr = np.asarray(y_pred)

    # Rule 1: non-numeric → classification
    if y_true_arr.dtype.kind in ("O", "U", "S"):
        return "classification"

    # Rule 2: both integer with low cardinality → classification
    if y_true_arr.dtype.kind in ("i", "u") and y_pred_arr.dtype.kind in ("i", "u"):
        n_unique_true = len(np.unique(y_true_arr))
        n_unique_pred = len(np.unique(y_pred_arr))
        if n_unique_true <= 20 and n_unique_pred <= 20:
            return "classification"

    # Rule 3: probability prediction against binary truth
    if y_pred_arr.dtype.kind == "f":
        finite = y_pred_arr[np.isfinite(y_pred_arr)]
        if len(finite) > 0 and finite.min() >= 0.0 and finite.max() <= 1.0:
            n_unique_true = len(np.unique(y_true_arr))
            if n_unique_true == 2:
                return "classification"

    return "regression"


def error_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
) -> pd.Series:
    """Categorize each prediction as ``"correct"`` or ``"incorrect"``.

    Parameters
    ----------
    y_true, y_pred : array-like
        Aligned ground-truth and predicted labels. Same length.

    Returns
    -------
    pd.Series
        Categorical Series with categories ``{"correct", "incorrect"}``.
        Even for empty input the categorical dtype is preserved.

    Examples
    --------
    >>> from pycatdap.error import error_label
    >>> labels = error_label([0, 1, 0, 1], [0, 1, 1, 1])
    >>> labels.tolist()
    ['correct', 'correct', 'incorrect', 'correct']
    """
    y_true_arr, y_pred_arr = _as_arrays(y_true, y_pred)
    correct = y_true_arr == y_pred_arr
    labels = np.where(correct, "correct", "incorrect")
    return pd.Series(
        pd.Categorical(labels, categories=["correct", "incorrect"]),
        name="error_label",
    )


def confusion_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    positive: Any = None,
) -> pd.Series:
    """Label each prediction as ``"TP" | "FP" | "FN" | "TN"``.

    Binary classification only. For more than two classes use
    :func:`multiclass_confusion_label`.

    Parameters
    ----------
    y_true, y_pred : array-like
        Aligned ground-truth and predicted labels.
    positive : any, optional
        The label treated as the positive class. When ``None``, the
        function picks the larger of the two unique values (so
        ``{0, 1}`` defaults to ``positive=1`` and string ``{"ham",
        "spam"}`` defaults to ``positive="spam"``).

    Returns
    -------
    pd.Series
        Categorical Series with categories ``{"TP", "FP", "FN", "TN"}``.

    Raises
    ------
    NotImplementedError
        When ``y_true ∪ y_pred`` has more than 2 unique values.
    ValueError
        When ``positive`` is explicitly given but is not one of the
        unique values, or when the inputs have different lengths.

    Examples
    --------
    >>> from pycatdap.error import confusion_label
    >>> confusion_label([1, 1, 0, 0], [1, 0, 1, 0]).tolist()
    ['TP', 'FN', 'FP', 'TN']
    """
    y_true_arr, y_pred_arr = _as_arrays(y_true, y_pred)

    # Determine the universe of unique values (across both).
    combined = np.concatenate([y_true_arr, y_pred_arr])
    unique_values = np.unique(combined)

    if len(unique_values) > 2:
        msg = (
            f"confusion_label only supports binary classification in v0.7.0 "
            f"(got {len(unique_values)} unique values). Multiclass "
            f"(one-vs-rest) is deferred to a v0.8.0+ follow-up to Issue #16."
        )
        raise NotImplementedError(msg)

    if positive is None:
        # Pick the larger of the unique values as positive.
        # For {0, 1} → 1; for {"ham", "spam"} → "spam" (lexicographic).
        # When only one unique value exists, take it.
        positive = unique_values[-1] if len(unique_values) >= 1 else None

    if positive not in unique_values.tolist():
        msg = (
            f"positive={positive!r} is not present in y_true or y_pred "
            f"(unique values: {unique_values.tolist()})"
        )
        raise ValueError(msg)

    is_true_pos = y_true_arr == positive
    is_pred_pos = y_pred_arr == positive

    labels = np.empty(len(y_true_arr), dtype=object)
    labels[is_true_pos & is_pred_pos] = "TP"
    labels[~is_true_pos & is_pred_pos] = "FP"
    labels[is_true_pos & ~is_pred_pos] = "FN"
    labels[~is_true_pos & ~is_pred_pos] = "TN"

    return pd.Series(
        pd.Categorical(labels, categories=["TP", "FP", "FN", "TN"]),
        name="confusion_label",
    )


def multiclass_confusion_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    classes: list[Any] | None = None,
) -> Mapping[Any, pd.Series]:
    """One-vs-rest confusion labels for multi-class classification.

    For each class ``k`` the problem is reduced to binary — ``(y_true == k)``
    against ``(y_pred == k)`` — and labelled by the existing binary
    :func:`confusion_label` core (``positive=True``). On a 2-class problem the
    larger class's table is identical to ``confusion_label(positive=that
    class)``. The binary :func:`confusion_label` is unchanged and still raises
    for ``> 2`` classes; use this function for the multi-class case.

    Parameters
    ----------
    y_true, y_pred : array-like
        Aligned ground-truth and predicted labels.
    classes : list or None
        Class labels (and key order) to report. When ``None``, uses
        ``sorted(unique(y_true))`` — mirroring the multi-class calibration OvR
        convention. A class absent from both ``y_true`` and ``y_pred`` yields
        an all-``"TN"`` table rather than raising.

    Returns
    -------
    Mapping[class_label, pd.Series]
        Read-only mapping of class label to its OvR confusion-label Series
        (categorical, categories ``{"TP", "FP", "FN", "TN"}``).

    Examples
    --------
    >>> from pycatdap.error import multiclass_confusion_label
    >>> labels = multiclass_confusion_label(["a", "b", "c"], ["a", "c", "c"])
    >>> list(labels)
    ['a', 'b', 'c']
    >>> labels["c"].tolist()
    ['TN', 'FP', 'TP']
    """
    y_true_arr, y_pred_arr = _as_arrays(y_true, y_pred)
    resolved = (
        sorted(np.unique(y_true_arr).tolist()) if classes is None else list(classes)
    )

    tables: dict[Any, pd.Series] = {}
    for cls in resolved:
        is_true = y_true_arr == cls
        is_pred = y_pred_arr == cls
        if not bool(is_true.any()) and not bool(is_pred.any()):
            # Class never occurs in truth or prediction -> all true-negative.
            all_tn = np.full(len(y_true_arr), "TN", dtype=object)
            tables[cls] = pd.Series(
                pd.Categorical(all_tn, categories=["TP", "FP", "FN", "TN"]),
                name="confusion_label",
            )
        else:
            tables[cls] = confusion_label(is_true, is_pred, positive=True)
    return MappingProxyType(tables)


def residual_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    method: Literal["aic_pool", "quantile", "equal_width"] = "aic_pool",
    n_bins: int = 4,
) -> pd.Series:
    """Bin regression residuals into categorical labels.

    Parameters
    ----------
    y_true, y_pred : array-like
        Aligned ground-truth and predicted values (numeric).
    method : {"aic_pool", "quantile", "equal_width"}, default "aic_pool"
        - ``"aic_pool"``: reuse the CATDAP-01 AIC-optimal pooling (see
          :mod:`pycatdap._pooling`). ``n_bins`` is the initial bin count;
          the AIC merge step may collapse it further.
        - ``"quantile"``: ``n_bins`` equal-frequency bins via
          :func:`pandas.qcut`.
        - ``"equal_width"``: ``n_bins`` equal-width bins via
          :func:`pandas.cut`.
    n_bins : int, default 4
        Target number of bins. For ``"aic_pool"`` this is the *initial*
        bin count before AIC-driven merging.

    Returns
    -------
    pd.Series
        Categorical Series whose categories are the bin labels.

    Raises
    ------
    ValueError
        On unknown ``method`` or length mismatch.

    Examples
    --------
    >>> from pycatdap.error import residual_label
    >>> y_true = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
    >>> y_pred = [1.5, 1.8, 3.9, 3.0, 5.1, 7.5, 6.0, 8.2]
    >>> labels = residual_label(y_true, y_pred, method="quantile", n_bins=2)
    >>> labels.value_counts(sort=False).tolist()
    [4, 4]
    """
    y_true_arr, y_pred_arr = _as_arrays(y_true, y_pred)
    residuals = y_true_arr.astype(np.float64) - y_pred_arr.astype(np.float64)

    if method == "aic_pool":
        return _residual_label_aic_pool(residuals, n_bins=n_bins)
    if method == "quantile":
        labels = pd.qcut(residuals, q=n_bins, duplicates="drop")
        return pd.Series(labels, name="residual_label").astype("category")
    if method == "equal_width":
        labels = pd.cut(residuals, bins=n_bins, duplicates="drop")
        return pd.Series(labels, name="residual_label").astype("category")

    msg = (
        f"unknown method={method!r}; expected one of "
        f"'aic_pool', 'quantile', 'equal_width'"
    )
    raise ValueError(msg)


def _residual_label_aic_pool(
    residuals: npt.NDArray[np.float64],
    *,
    n_bins: int,
) -> pd.Series:
    """AIC-driven binning of residuals.

    The quantile bins of the residuals serve as the "response", and AIC
    pooling merges neighbouring bins that do not differ enough.

    Pooling starts from the quantile bins themselves. Starting from one bin
    per distinct residual gives the same result, because merging two bins of
    the same quantile always lowers the AIC and is always preferred. That
    grid is unbounded, though: residuals that differ by floating-point noise
    asked for billions of bins (#188).
    """
    if len(residuals) == 0:
        return pd.Series(pd.Categorical([]), name="residual_label")
    if not np.isfinite(residuals).all():
        msg = "residuals must be finite; drop rows with missing or infinite values"
        raise ValueError(msg)

    from pycatdap._pooling import equal_pooling

    # Constant residuals give no quantile bin (code -1) or a single one.
    quantile_codes = pd.Series(
        pd.qcut(residuals, q=n_bins, labels=False, duplicates="drop")
    )
    if quantile_codes.nunique() < 2:
        return pd.Series(
            pd.Categorical(["bin_0"] * len(residuals), categories=["bin_0"]),
            name="residual_label",
        )
    codes = quantile_codes.to_numpy()
    result = equal_pooling(codes.astype(np.float64), codes, accuracy=1.0)

    # Build labels from the pooled bin codes.
    n_codes = int(result.codes.max()) + 1 if len(result.codes) > 0 else 0
    categories = [f"bin_{i}" for i in range(n_codes)]
    labels = np.array([f"bin_{c}" for c in result.codes], dtype=object)
    return pd.Series(
        pd.Categorical(labels, categories=categories),
        name="residual_label",
    )


def abs_residual_pool(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    n_bins: int = 4,
) -> pd.Series:
    """Bin absolute residuals ``|y_true - y_pred|`` via AIC pooling.

    Parameters
    ----------
    y_true, y_pred : array-like
        Aligned ground-truth and predicted numeric values.
    n_bins : int, default 4
        Initial quantile bin count used to seed the AIC pooling.

    Returns
    -------
    pd.Series
        Categorical Series whose labels reflect the AIC-pooled
        absolute-residual bins.

    Examples
    --------
    >>> import pycatdap
    >>> from pycatdap.error import abs_residual_pool
    >>> df = pycatdap.datasets.load_penguins().dropna()
    >>> pred = df.groupby("species")["body_mass_g"].transform("mean")
    >>> pooled = abs_residual_pool(df["body_mass_g"], pred)
    >>> len(pooled), bool(1 <= len(pooled.cat.categories) <= 4)
    (334, True)
    """
    y_true_arr, y_pred_arr = _as_arrays(y_true, y_pred)
    abs_resid = np.abs(y_true_arr.astype(np.float64) - y_pred_arr.astype(np.float64))
    return _residual_label_aic_pool(abs_resid, n_bins=n_bins)
