"""Continuous variable categorization (pooling) via AIC minimization.

Converts continuous variables into categorical ones by finding AIC-optimal
bin boundaries.  Two methods are provided:

* **Equal pooling** (``pool=0``): top-down, equal-interval bins merged greedily.
* **Unequal pooling** (``pool=1``, default): bottom-up, fine bins merged until
  no merge improves AIC.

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
#: and the greedy AIC merge (which is ~O(n_bins^3); ~0.2s at 256 bins, ~36s at
#: 2048). Only the auto path (``accuracy=None``) is capped — an explicit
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


def _bin_aic(freq: npt.NDArray[np.float64]) -> float:
    """Compute AIC(E; F) for a frequency table (response x bins).

    AIC = -2 * sum(n_ij * ln(n_ij / n_j)) + 2 * (C_E - 1) * C_F
    """
    c_e, c_f = freq.shape
    marg_f = freq.sum(axis=0)
    ratio = np.where(marg_f > 0, freq / marg_f, 0.0)
    loglik = float(np.sum(_safe_xlogy(freq, ratio)))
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
# Equal pooling (pool=0, top-down)
# ---------------------------------------------------------------------------


def equal_pooling(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    accuracy: float,
) -> PoolingResult:
    """Equal-interval pooling (top-down greedy merge).

    Start with bins of width *accuracy*, then greedily merge adjacent
    bins when merging reduces AIC.

    Parameters
    ----------
    values : ndarray
        Continuous variable values.
    response : ndarray
        Response variable labels (categorical).
    accuracy : float
        Minimum bin width (observation precision).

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
        edges = np.concatenate(
            # Keep first edge, then non-empty right edges
            [edges[:1], edges[1:][nonempty]]
        )
        # Pad last edge if needed
        if len(edges) <= freq.shape[1]:
            edges = np.append(edges, edges[-1] + accuracy)

    # Greedy merge: merge the pair that most decreases AIC
    current_aic = _bin_aic(freq)
    changed = True
    while changed and freq.shape[1] > 1:
        changed = False
        best_delta = 0.0
        best_idx = -1
        best_freq: npt.NDArray[np.float64] | None = None

        for i in range(freq.shape[1] - 1):
            merged = _merge_bins(freq, i)
            new_aic = _bin_aic(merged)
            delta = new_aic - current_aic
            if delta < best_delta:
                best_delta = delta
                best_idx = i
                best_freq = merged

        if best_freq is not None:
            freq = best_freq
            # Remove the merged edge
            edges = np.delete(edges, best_idx + 1)
            current_aic += best_delta
            changed = True

    # Build boundaries (internal edges, excluding first and last)
    boundaries = _centre_boundaries(values, sorted(float(e) for e in edges[1:-1]))
    codes = _codes_from_boundaries(values, boundaries)
    return PoolingResult(codes=codes, boundaries=boundaries)


# ---------------------------------------------------------------------------
# Unequal pooling (pool=1, bottom-up) — default
# ---------------------------------------------------------------------------


def unequal_pooling(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    accuracy: float,
) -> PoolingResult:
    """Unequal-interval pooling (bottom-up greedy merge).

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

    # Bottom-up: iteratively merge best adjacent pair
    current_aic = _bin_aic(freq)
    while freq.shape[1] > 1:
        best_delta = 0.0
        best_idx = -1
        best_freq: npt.NDArray[np.float64] | None = None

        for i in range(freq.shape[1] - 1):
            merged = _merge_bins(freq, i)
            new_aic = _bin_aic(merged)
            delta = new_aic - current_aic
            if delta < best_delta:
                best_delta = delta
                best_idx = i
                best_freq = merged

        if best_freq is None:
            break  # No merge improves AIC

        freq = best_freq
        edges = np.delete(edges, best_idx + 1)
        current_aic += best_delta

    boundaries = _centre_boundaries(values, sorted(float(e) for e in edges[1:-1]))
    codes = _codes_from_boundaries(values, boundaries)
    return PoolingResult(codes=codes, boundaries=boundaries)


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
        ``'bottom_up'`` (default) uses unequal pooling;
        ``'top_down'`` uses equal pooling.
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

    if method == "bottom_up":
        return unequal_pooling(values, response, accuracy)
    if method == "top_down":
        return equal_pooling(values, response, accuracy)

    msg = f"method must be 'bottom_up' or 'top_down', got '{method}'"
    raise ValueError(msg)
