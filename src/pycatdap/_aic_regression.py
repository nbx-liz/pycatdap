"""Gaussian regression AIC for piecewise-constant models (H-0005).

Extends the categorical CATDAP AIC machinery to continuous targets without
discretizing Y. The model assumes y_j = mean(bin(j)) + epsilon_j with iid
Gaussian errors of shared variance.

Reference implementation: nbx-liz/AdvancedCATDAP scoring.py:Scorer. See
``docs/research/h0005-continuous-target.md`` for the derivation, cross-pair
comparability proof, and cross-check verdict.

The formulas:

    RSS    = sum_i sum_{j in bin i} (y_j - mean_i)^2          (within-bin SS)
    AIC    = n * log(RSS / n)  +  penalty(k_means + 1, n)
    AIC_0  = n * log(TSS / n)  +  penalty(2, n)               (null: y = mean)
    dAIC   = AIC - AIC_0

The ``+ 1`` in ``k_means + 1`` counts the shared variance parameter; matches
AdvancedCATDAP's convention. Penalty depends on ``criterion``:

    "bic":  log(n) * k     (Schwarz 1978; recommended for changepoint
                            structures per Yao 1988)
    "aic":  2 * k          (classical AIC; Akaike 1973)
    "aicc": 2k + 2k(k+1) / (n - k - 1)
                           (Hurvich and Tsai 1989 small-sample correction;
                            here k includes the variance parameter, matching
                            AdvancedCATDAP)

The "model-independent constant" n*log(2*pi) + n that appears in the full
Gaussian AIC cancels in dAIC, so it is dropped here.

RSS / TSS is taken as at least ``MIN_RSS_SHARE``, so dAIC does not depend on
the unit of y (H-0035).
"""

from __future__ import annotations

import math
import sys
from typing import Literal

import numpy as np
import numpy.typing as npt

Criterion = Literal["aic", "aicc", "bic"]

# Floor of RSS / TSS: a perfect fit would otherwise take the log of 0. It is a
# share of the TSS, not a fixed number, so that the result does not depend on the
# unit of y (H-0035).
MIN_RSS_SHARE = 1e-12

# Stands in for the log of the TSS of a constant response, which would be -inf.
_LOG_TSS_OF_A_CONSTANT = math.log(sys.float_info.min)


def _penalty(k: int, n: int, criterion: Criterion) -> float:
    """AIC-family complexity penalty for *k* parameters on *n* observations.

    Parameters
    ----------
    k : int
        Total parameter count (including the variance parameter).
    n : int
        Sample size.
    criterion : {"aic", "aicc", "bic"}
        Penalty family.

    Returns
    -------
    float
        The additive penalty. For AICc with ``n <= k + 1`` returns ``inf``.

    Examples
    --------
    >>> round(_penalty(3, 100, "aic"), 4)
    6.0
    >>> round(_penalty(3, 100, "bic"), 4)
    13.8155
    >>> round(_penalty(3, 100, "aicc"), 4)
    6.25
    """
    if criterion == "aic":
        return 2.0 * k
    if criterion == "bic":
        return float(np.log(n)) * k
    if criterion == "aicc":
        if n <= k + 1:
            return float("inf")
        return 2.0 * k + 2.0 * k * (k + 1) / (n - k - 1)
    msg = f"unknown criterion: {criterion!r} (expected 'aic', 'aicc', or 'bic')"
    raise ValueError(msg)


def group_moments(
    y: npt.NDArray[np.float64],
    group_idx: npt.NDArray[np.intp],
    n_groups: int,
) -> tuple[npt.NDArray[np.intp], npt.NDArray[np.float64], npt.NDArray[np.float64]]:
    """Count, mean and sum of squared deviations of each group.

    The group means are computed in two steps: a rounded mean, and the mean of
    the deviations from it. The squares use the deviations, not the values. The
    plain formulas lose the digits of a small spread at a high level, for
    example of times in seconds (#254).

    Parameters
    ----------
    y : ndarray of float64
    group_idx : ndarray of intp
        Non-negative group code per observation, below *n_groups*.
    n_groups : int

    Returns
    -------
    counts : ndarray of intp
    means : ndarray of float64
        NaN for a group without observations.
    squares : ndarray of float64
        0 for a group without observations.

    Examples
    --------
    >>> import numpy as np
    >>> y = np.array([1.0, 3.0, 5.0]) + 1e9
    >>> counts, means, squares = group_moments(y, np.array([0, 0, 2]), 3)
    >>> counts.tolist(), (means - 1e9).tolist(), squares.tolist()
    ([2, 0, 1], [2.0, nan, 5.0], [2.0, 0.0, 0.0])
    """
    counts = np.bincount(group_idx, minlength=n_groups)
    divisor = np.where(counts > 0, counts, np.nan)
    means = np.bincount(group_idx, weights=y, minlength=n_groups) / divisor
    rest = y - means[group_idx]
    shift = np.bincount(group_idx, weights=rest, minlength=n_groups) / divisor
    # Not y - (means + shift): that sum is rounded to the digits of the level.
    rest = (rest - shift[group_idx]) ** 2
    squares = np.bincount(group_idx, weights=rest, minlength=n_groups)
    return counts, means + shift, squares.astype(np.float64)


def _compute_tss(y: npt.NDArray[np.float64]) -> float:
    """Total sum of squared deviations of a non-empty *y*; 0 if constant."""
    # Compared, not computed: the rounded mean of equal values can differ from
    # them and leave a tiny positive sum.
    if np.isfinite(y[0]) and y.min() == y.max():
        return 0.0
    # In two steps, as in group_moments. np.sum adds in pairs, so small squares
    # are not lost beside a large one, as they would be in np.bincount.
    rest = y - np.mean(y)
    return float(np.sum((rest - np.mean(rest)) ** 2))


def _fit(
    y: npt.NDArray[np.float64], group_idx: npt.NDArray[np.intp]
) -> tuple[float, int, float]:
    """RSS / TSS, number of non-empty groups and log(TSS) of a non-empty *y*.

    The share is at least ``MIN_RSS_SHARE``. For a constant *y* it is 1, and
    log(TSS) is a fixed finite number.
    """
    # The largest absolute value becomes 0.5 to 1, so that no square overflows and
    # none above the floor underflows. A power of two leaves the digits unchanged.
    # The exponent of 0, inf and NaN is 0.
    _, exponent = math.frexp(float(np.abs(y).max()))
    y = np.ldexp(y, -exponent)
    rss, k_means = compute_rss(y, group_idx)
    tss = _compute_tss(y)
    if tss == 0.0:
        return 1.0, k_means, _LOG_TSS_OF_A_CONSTANT
    log_tss = math.log(tss) + 2 * exponent * math.log(2)
    return max(rss / tss, MIN_RSS_SHARE), k_means, log_tss


def compute_rss(
    y: npt.NDArray[np.float64],
    group_idx: npt.NDArray[np.intp],
) -> tuple[float, int]:
    """Within-group residual sum of squares and number of non-empty groups.

    Vectorized via :func:`numpy.bincount` with weights, equivalent to
    ``sum_i sum_{j in bin i} (y_j - mean_i)^2`` but O(N) and without
    materializing per-bin arrays.

    Parameters
    ----------
    y : ndarray of float64
        Target values, length n.
    group_idx : ndarray of intp
        Non-negative group code per observation, length n. Empty groups (no
        observations) are skipped automatically.

    Returns
    -------
    rss : float
        Within-group sum of squared deviations, without a floor.
    k_means : int
        Count of non-empty groups (one mean parameter per group).

    Examples
    --------
    >>> import numpy as np
    >>> y = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0])
    >>> idx = np.array([0, 0, 0, 1, 1, 1], dtype=np.intp)
    >>> rss, k = compute_rss(y, idx)
    >>> round(rss, 6), k
    (4.0, 2)
    """
    if len(y) == 0:
        return 0.0, 0
    minlength = int(group_idx.max()) + 1 if len(group_idx) > 0 else 1
    counts, _, squares = group_moments(y, group_idx, minlength)
    k_means = int(np.count_nonzero(counts))
    return float(np.sum(squares)), k_means


def compute_gaussian_aic(
    y: npt.NDArray[np.float64],
    group_idx: npt.NDArray[np.intp],
    criterion: Criterion = "bic",
) -> float:
    """AIC of a piecewise-constant Gaussian regression model.

    The constant ``n * log(2 * pi) + n`` from the full Gaussian AIC is
    dropped because it cancels in dAIC.

    Parameters
    ----------
    y : ndarray of float64
    group_idx : ndarray of intp
    criterion : {"aic", "aicc", "bic"}

    Returns
    -------
    float
        The RSS is taken as at least ``MIN_RSS_SHARE`` times the TSS. ``inf``
        for empty *y* and where the AICc penalty is ``inf``. For a constant
        *y*, whose likelihood has no upper bound, a tiny fixed TSS keeps the
        value finite, so only its difference from the null AIC has a meaning.

    Examples
    --------
    >>> import numpy as np
    >>> y = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0])
    >>> idx = np.array([0, 0, 0, 1, 1, 1], dtype=np.intp)
    >>> round(compute_gaussian_aic(y, idx, "aic"), 4)
    3.5672
    """
    n = len(y)
    if n == 0:
        return float("inf")
    share, k_means, log_tss = _fit(y, group_idx)
    k = k_means + 1  # +1 for shared variance parameter
    # A sum of logs: the TSS itself can be outside the range of a float.
    log_rss = log_tss + math.log(share)
    return n * (log_rss - math.log(n)) + _penalty(k, n, criterion)


def compute_gaussian_null_aic(
    y: npt.NDArray[np.float64],
    criterion: Criterion = "bic",
) -> float:
    """AIC of the null Gaussian model ``y = global mean + epsilon``.

    Two parameters: the global mean and the variance.

    Parameters
    ----------
    y : ndarray of float64
    criterion : {"aic", "aicc", "bic"}

    Returns
    -------
    float
        ``inf`` for empty *y* and where the AICc penalty is ``inf``. For a
        constant *y* the TSS is a tiny fixed number, as in
        :func:`compute_gaussian_aic`.

    Examples
    --------
    >>> import numpy as np
    >>> y = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0])
    >>> round(compute_gaussian_null_aic(y, "aic"), 4)
    10.4226
    """
    n = len(y)
    if n == 0:
        return float("inf")
    _, _, log_tss = _fit(y, np.zeros(n, dtype=np.intp))
    return n * (log_tss - math.log(n)) + _penalty(2, n, criterion)


def compute_delta_aic_regression(
    y: npt.NDArray[np.float64],
    group_idx: npt.NDArray[np.intp],
    criterion: Criterion = "bic",
) -> tuple[float, float]:
    """Delta-AIC and R-squared for a piecewise-constant Gaussian regression.

    ``delta_aic = compute_gaussian_aic(...) - compute_gaussian_null_aic(...)``
    ``r_squared = 1 - RSS / TSS``

    Both use RSS / TSS, taken as at least ``MIN_RSS_SHARE``, and as 1 for a
    constant *y*.

    Parameters
    ----------
    y : ndarray of float64
    group_idx : ndarray of intp
    criterion : {"aic", "aicc", "bic"}

    Returns
    -------
    delta_aic : float
        Negative when the binned model fits better than the null. Same sign
        convention as the categorical mode (more negative = more informative).
    r_squared : float
        Coefficient of determination, ``1 - RSS / TSS``. Clipped to
        ``[0, 1 - MIN_RSS_SHARE]``; 0 for a constant *y*.

    Examples
    --------
    >>> import numpy as np
    >>> y = np.array([1.0, 2.0, 3.0, 4.0, 5.0, 6.0])
    >>> idx = np.array([0, 0, 0, 1, 1, 1], dtype=np.intp)
    >>> delta, r2 = compute_delta_aic_regression(y, idx, "aic")
    >>> round(delta, 4), round(r2, 4)
    (-6.8554, 0.7714)
    """
    n = len(y)
    if n == 0:
        return float("inf"), 0.0
    share, k_means, _ = _fit(y, group_idx)
    r_squared = max(0.0, min(1.0, 1.0 - share))

    delta = (
        n * math.log(share)
        + _penalty(k_means + 1, n, criterion)
        - _penalty(2, n, criterion)
    )
    return delta, r_squared
