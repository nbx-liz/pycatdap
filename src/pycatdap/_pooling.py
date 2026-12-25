"""Continuous variable categorization (pooling) via AIC minimization.

Converts continuous variables into categorical ones by finding AIC-optimal
bin boundaries.  There is one algorithm: start from fine bins and merge the
adjacent pair that lowers the AIC most, until no merge lowers it.  ``pool=1`` of
:func:`pycatdap.catdap2` selects it, and ``pool=0`` is an alias (H-0029).

Input arrays are never mutated.
"""

from __future__ import annotations

import warnings
from dataclasses import dataclass

import numpy as np
import numpy.typing as npt

from pycatdap._aic import _safe_xlogy

#: Upper bound on the number of fine bins the auto-accuracy heuristic may imply.
#: Without it, high-cardinality continuous data (e.g. all-unique floats whose
#: smallest gap is ~1e-7) produces millions of initial bins, blowing up memory
#: and the greedy AIC merge. Its worst case is still ~O(n_bins^3), when most pairs
#: are equal on paper, for example in long runs of one response class (#214).
#: Only the auto path (``accuracy=None``) is capped — an explicit
#: ``accuracy`` is honoured verbatim. Mirrors the calibration module's bounded
#: grid (``_AIC_INIT_BINS``, H-0013 §B-bis). See issue #164 / H-0024.
_MAX_AUTO_BINS = 256

# ---------------------------------------------------------------------------
# Result container
# ---------------------------------------------------------------------------


@dataclass(frozen=True)
class PoolingResult:
    """Result of AIC-optimal binning.

    Attributes
    ----------
    codes : ndarray of int
        Bin assignment for each observation (0-indexed).
    boundaries : list[float]
        Sorted internal bin boundary values.  ``len(boundaries) == n_bins - 1``
        where *n_bins* is the number of distinct bins.
    """

    codes: npt.NDArray[np.intp]
    boundaries: list[float]


# ---------------------------------------------------------------------------
# Internal helpers
# ---------------------------------------------------------------------------


def _auto_accuracy(values: npt.NDArray[np.float64]) -> float:
    """Guess accuracy from the smallest non-zero gap between sorted values.

    The result is widened if the smallest gap would imply more than
    :data:`_MAX_AUTO_BINS` fine bins over the value range, bounding the cost of
    the downstream greedy merge on high-cardinality continuous data (issue
    #164). When this cap is applied a :class:`UserWarning` is emitted; pass an
    explicit ``accuracy`` for finer control.
    """
    sorted_vals = np.sort(np.unique(values))
    if len(sorted_vals) <= 1:
        return 1.0
    diffs = np.diff(sorted_vals)
    positive_diffs = diffs[diffs > 0]
    if len(positive_diffs) == 0:
        return 1.0
    min_gap = float(np.min(positive_diffs))

    value_range = float(sorted_vals[-1] - sorted_vals[0])
    # Guard against non-finite ranges (e.g. ``inf`` in the data): never derive a
    # non-finite accuracy from the cap; fall back to the finite min-gap (the
    # downstream behaviour for such inputs is then unchanged from before #164).
    if np.isfinite(value_range):
        capped_accuracy = value_range / _MAX_AUTO_BINS
        if capped_accuracy > min_gap:
            # stacklevel=3: _auto_accuracy <- optimal_binning <- caller, so the
            # warning points at the user's optimal_binning(...) call site.
            warnings.warn(
                "Auto-detected accuracy "
                f"({min_gap:.3g}) would create more than {_MAX_AUTO_BINS} "
                "initial bins for this high-cardinality continuous data; "
                f"widening accuracy to {capped_accuracy:.3g} to bound cost. "
                "Pass an explicit accuracy= for finer control.",
                UserWarning,
                stacklevel=3,
            )
            return capped_accuracy
    return min_gap


def _initial_bins(
    values: npt.NDArray[np.float64],
    accuracy: float,
) -> tuple[npt.NDArray[np.intp], npt.NDArray[np.float64]]:
    """Divide the value range into fine-grained bins of width *accuracy*.

    The first bin is centred on the smallest value. Values on an evenly spaced
    scale of step *accuracy* therefore sit in the middle of their own bin.

    Returns
    -------
    bin_codes : ndarray of int
        Bin index for each observation.
    edges : ndarray of float
        Bin edge values (length = n_bins + 1).
    """
    vmin, vmax = float(values.min()), float(values.max())

    # The tolerance keeps two values one step apart in separate bins when the
    # subtraction rounds down (4.4 - 4.3 < 0.1).
    if vmax - vmin < accuracy * (1.0 - 1e-9):
        # All values in a single bin
        return np.zeros(len(values), dtype=np.intp), np.array([vmin, vmax + accuracy])

    n_bins = int(np.floor((vmax - vmin) / accuracy + 0.5)) + 1
    edges: npt.NDArray[np.float64] = (
        vmin - accuracy / 2.0 + accuracy * np.arange(n_bins + 1, dtype=np.float64)
    )
    # np.digitize returns 1-based indices; subtract 1, clip to valid range
    codes = np.clip(np.digitize(values, edges[1:-1]), 0, n_bins - 1).astype(np.intp)
    return codes, edges


def _build_bin_freq_table(
    bin_codes: npt.NDArray[np.intp],
    response_codes: npt.NDArray[np.intp],
    n_bins: int,
    n_resp_cats: int,
) -> npt.NDArray[np.float64]:
    """Build a (n_resp_cats, n_bins) frequency table from bin and response codes."""
    freq = np.zeros((n_resp_cats, n_bins), dtype=np.float64)
    np.add.at(freq, (response_codes, bin_codes), 1)
    return freq


def _cell_terms(freq: npt.NDArray[np.float64]) -> npt.NDArray[np.float64]:
    """Return ``n_ij * ln(n_ij / n_j)`` for each cell of a (response x bins) table."""
    marg_f = freq.sum(axis=0)
    ratio = np.where(marg_f > 0, freq / marg_f, 0.0)
    return _safe_xlogy(freq, ratio)


def _bin_aic(freq: npt.NDArray[np.float64]) -> float:
    """Compute AIC(E; F) for a frequency table (response x bins).

    AIC = -2 * sum(n_ij * ln(n_ij / n_j)) + 2 * (C_E - 1) * C_F
    """
    return _aic_of_terms(_cell_terms(freq))


def _aic_of_terms(terms: npt.NDArray[np.float64]) -> float:
    """Return the AIC of a table from its cell terms."""
    c_e, c_f = terms.shape
    loglik = float(np.sum(terms))
    penalty = 2.0 * (c_e - 1) * c_f
    return float(-2.0 * loglik + penalty)


def _merge_bins(
    freq: npt.NDArray[np.float64],
    i: int,
) -> npt.NDArray[np.float64]:
    """Return a new frequency table with bins *i* and *i+1* merged."""
    new_freq: npt.NDArray[np.float64] = np.delete(freq, i + 1, axis=1).copy()
    new_freq[:, i] = freq[:, i] + freq[:, i + 1]
    return new_freq


def _best_merge(
    terms: npt.NDArray[np.float64],
    pair_terms: npt.NDArray[np.float64],
    current_aic: float,
    tolerance: float,
) -> tuple[int, float]:
    """Return the adjacent pair whose merge lowers the AIC most, and the change.

    The first pair wins a tie. The index is -1 when no merge lowers the AIC.

    Column sums give an estimate of every change at once. It only selects the
    pairs within *tolerance* of the lowest estimate. Those are decided by the sum
    over the whole table, in the order :func:`_bin_aic` uses, because the
    rounding of that sum decides between pairs that are equal on paper.

    Parameters
    ----------
    terms : ndarray, shape (C_E, C_F)
        Cell terms of the table.
    pair_terms : ndarray, shape (C_E, C_F - 1)
        Cell terms of the merged column of each adjacent pair.
    current_aic : float
        AIC of the table.
    tolerance : float
        Bound from :func:`_rounding_bound`.
    """
    c_e, c_f = terms.shape
    own = terms.sum(axis=0)
    estimate = -2.0 * (pair_terms.sum(axis=0) - own[:-1] - own[1:]) - 2.0 * (c_e - 1)
    lowest = float(estimate.min())
    best_idx, best_delta = -1, 0.0
    if lowest > tolerance:
        return best_idx, best_delta

    # The merged table for pair i: bins before i, the merged bin, bins after i + 1
    merged = terms[:, 1:].copy(order="C")
    done = 0
    for i in np.flatnonzero(estimate <= lowest + tolerance).tolist():
        merged[:, done:i] = terms[:, done:i]
        merged[:, i] = pair_terms[:, i]
        done = i
        delta = _aic_of_terms(merged) - current_aic
        if delta < best_delta:
            best_idx, best_delta = i, delta
    return best_idx, best_delta


def _rounding_bound(freq: npt.NDArray[np.float64]) -> float:
    """Bound how far rounding can move the estimates and AICs of two merges apart.

    A sum of *m* terms, in any order, is off by at most about ``m * eps / 2`` times
    the sum of their magnitudes. That sum is at most ``n * ln(C_E)`` for the cells
    of any table with these rows. The factor 8 covers both sums of both pairs, the
    factor 2 of the AIC, and the few operations after the sums.
    """
    c_e, c_f = freq.shape
    largest_loglik = float(freq.sum()) * np.log(max(c_e, 2))
    penalty = 2.0 * (c_e - 1) * c_f
    eps = float(np.finfo(np.float64).eps)
    return float(8.0 * eps * (freq.size + 4) * (largest_loglik + penalty))


def _merge_greedily(freq: npt.NDArray[np.float64]) -> npt.NDArray[np.intp]:
    """Merge adjacent bins while the AIC falls.

    Returns
    -------
    ndarray of int
        For each bin that remains, the index of its first initial bin.
    """
    first: npt.NDArray[np.intp] = np.arange(freq.shape[1], dtype=np.intp)
    tolerance = _rounding_bound(freq)

    current_aic = _bin_aic(freq)
    terms = _cell_terms(freq)
    pair_terms = _cell_terms(freq[:, :-1] + freq[:, 1:])
    while freq.shape[1] > 1:
        i, delta = _best_merge(terms, pair_terms, current_aic, tolerance)
        if i < 0:
            break  # No merge improves AIC
        current_aic += delta
        freq = _merge_bins(freq, i)
        first = np.delete(first, i + 1)
        terms = np.delete(terms, i + 1, axis=1)
        terms[:, i] = pair_terms[:, i]
        pair_terms = np.delete(pair_terms, i, axis=1)
        # Only the pairs that contain the merged bin change
        lo, hi = max(i - 1, 0), min(i + 1, freq.shape[1] - 1)
        pair_terms[:, lo:hi] = _cell_terms(
            freq[:, lo:hi] + freq[:, lo + 1 : hi + 1],
        )
    return first


def _encode_response(
    response: npt.NDArray[np.object_],
) -> tuple[npt.NDArray[np.intp], npt.NDArray[np.object_]]:
    """Encode response labels to integer codes."""
    uniq, codes = np.unique(response, return_inverse=True)
    return codes.astype(np.intp), uniq


def _centre_boundaries(
    values: npt.NDArray[np.float64],
    boundaries: list[float],
) -> list[float]:
    """Move each boundary to the midpoint of the observed values around it.

    Bin membership does not change. A boundary that equals an observed value
    would be ambiguous, because bin codes are left-closed and the interval
    labels built by :func:`pandas.cut` are right-closed.
    """
    if not boundaries:
        return []
    observed = np.unique(values)
    upper = np.searchsorted(observed, np.asarray(boundaries), side="left")
    midpoints = (observed[upper - 1] + observed[upper]) / 2.0
    return [float(b) for b in midpoints]


def _codes_from_boundaries(
    values: npt.NDArray[np.float64],
    boundaries: list[float],
) -> npt.NDArray[np.intp]:
    """Assign bin codes from a sorted boundary list."""
    if not boundaries:
        return np.zeros(len(values), dtype=np.intp)
    return np.digitize(values, boundaries).astype(np.intp)


# ---------------------------------------------------------------------------
# Greedy merge (pool=1, and its alias pool=0)
# ---------------------------------------------------------------------------


def unequal_pooling(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    accuracy: float,
) -> PoolingResult:
    """Bin by a bottom-up greedy merge; the bins can differ in width.

    Start with fine bins of width *accuracy*, then iteratively merge the
    adjacent pair that yields the largest AIC decrease.  Stop when no
    merge improves AIC.

    Parameters
    ----------
    values : ndarray
        Continuous variable values.
    response : ndarray
        Response variable labels (categorical).
    accuracy : float
        Minimum bin width.

    Returns
    -------
    PoolingResult
    """
    values = np.asarray(values, dtype=np.float64)
    if len(values) == 0:
        return PoolingResult(codes=np.array([], dtype=np.intp), boundaries=[])

    resp_codes, _ = _encode_response(np.asarray(response))

    bin_codes, edges = _initial_bins(values, accuracy)
    n_bins = len(edges) - 1
    n_resp_cats = int(resp_codes.max()) + 1

    freq = _build_bin_freq_table(bin_codes, resp_codes, n_bins, n_resp_cats)

    # Remove empty bins
    nonempty = freq.sum(axis=0) > 0
    if not np.all(nonempty):
        freq = freq[:, nonempty]
        edges = np.concatenate([edges[:1], edges[1:][nonempty]])
        if len(edges) <= freq.shape[1]:
            edges = np.append(edges, edges[-1] + accuracy)

    inner_edges = edges[_merge_greedily(freq)[1:]]
    boundaries = _centre_boundaries(values, sorted(float(e) for e in inner_edges))
    codes = _codes_from_boundaries(values, boundaries)
    return PoolingResult(codes=codes, boundaries=boundaries)


def equal_pooling(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    accuracy: float,
) -> PoolingResult:
    """Alias of :func:`unequal_pooling` (H-0029).

    The name does not mean equally wide bins: the result is the same as that
    of :func:`unequal_pooling` for every input.
    """
    return unequal_pooling(values, response, accuracy)


# ---------------------------------------------------------------------------
# Public dispatch
# ---------------------------------------------------------------------------


def optimal_binning(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    method: str = "bottom_up",
    accuracy: float | None = None,
) -> PoolingResult:
    """Categorize a continuous variable via AIC-optimal binning.

    Parameters
    ----------
    values : ndarray
        Continuous variable values.
    response : ndarray
        Response variable labels (categorical).
    method : {'bottom_up', 'top_down'}
        Both give the same result; ``'top_down'`` is an alias (H-0029).
    accuracy : float or None
        Minimum bin width.  If ``None``, auto-detected from the data as the
        smallest non-zero gap between sorted values, capped at 1/256 of the
        value range to bound the size of the initial grid (a ``UserWarning`` is emitted
        when the cap applies — see issue #164). Pass an explicit value for finer
        control on high-cardinality continuous data.

    Returns
    -------
    PoolingResult
        Bin codes and boundary values.

    Raises
    ------
    ValueError
        If *method* is not ``'bottom_up'`` or ``'top_down'``.
    """
    values = np.asarray(values, dtype=np.float64)
    response = np.asarray(response)

    if accuracy is None:
        accuracy = _auto_accuracy(values)

    if method in ("bottom_up", "top_down"):
        return unequal_pooling(values, response, accuracy)

    msg = f"method must be 'bottom_up' or 'top_down', got '{method}'"
    raise ValueError(msg)
