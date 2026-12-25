"""pysubgroup interop: AIC as an interestingness measure (H-0018, H-0030).

:class:`AICMeasure` bridges pycatdap's ΔAIC to pysubgroup's quality-function
interface for binary targets, so AIC can drive pysubgroup's subgroup
discovery. pysubgroup 0.x and 2 have different interfaces; the base class of
``AICMeasure`` is chosen on import by what the installed version offers.

pysubgroup is an **optional** dependency. Importing this module raises a
clear :class:`ImportError` with the install command when pysubgroup is absent
or offers neither interface; :mod:`pycatdap.measures` only imports it lazily
(via ``__getattr__``) so the package never hard-depends on pysubgroup.

Scope
-----
``AICMeasure`` implements ``evaluate`` only and deliberately does **not**
provide ``optimistic_estimate``: the ΔAIC of a subgroup does not bound that
of its refinements (HISTORY H-0014 §C), so it cannot tell a search what to
prune. The measure is meant for ``BeamSearch`` in both versions, ``SimpleDFS``
in 0.x and ``DFS`` in 2, which work without an estimate.
"""

from __future__ import annotations

from typing import Any

import numpy as np

from pycatdap.measures._aic import aic

# pysubgroup is intentionally NOT a pycatdap extra: 0.x pins ``numpy<2.0.0``
# and 2 pins ``scikit-learn<1.8``, and uv's universal lock would propagate
# those caps to every install. Users opt in explicitly. See HISTORY H-0018.
_INSTALL = "Install it explicitly with: pip install pysubgroup"

try:
    import pysubgroup as _ps
except ImportError as exc:  # pragma: no cover - exercised via sys.modules mask
    msg = f"AICMeasure requires pysubgroup. {_INSTALL}"
    raise ImportError(msg) from exc


def _quality(n_total: int, pos_total: int, n_sg: int, pos_sg: int) -> float:
    """Return ``-ΔAIC`` of target against subgroup membership.

    Parameters
    ----------
    n_total, pos_total : int
        Rows and positive rows of the dataset.
    n_sg, pos_sg : int
        Rows and positive rows of the subgroup.

    Returns
    -------
    float
        ``-ΔAIC``; ``nan`` for an empty subgroup or inconsistent counts.
    """
    if n_sg == 0:
        return float("nan")
    # Rows = target (positive, negative); columns = subgroup membership
    # (in, out). All cells are non-negative for any 0 < n_sg <= n_total with
    # consistent counts.
    table = np.array(
        [
            [pos_sg, pos_total - pos_sg],
            [n_sg - pos_sg, (n_total - n_sg) - (pos_total - pos_sg)],
        ],
        dtype=np.float64,
    )
    # Defensive: a negative cell means the upstream counts are inconsistent
    # (e.g. positives outside their containing set). `aic` would return a
    # silent garbage value, so treat it like an unusable subgroup instead.
    if np.any(table < 0):
        return float("nan")
    # A whole-dataset / degenerate split has an all-zero column; the
    # 0·ln0=0 convention in `aic` handles it, but numpy's eager divide
    # warns — suppress locally rather than leak a RuntimeWarning.
    with np.errstate(divide="ignore", invalid="ignore"):
        return -aic(table)


# Chosen by the classes on offer: pysubgroup 0.9 has no ``__version__``.
_Bridge: Any
if hasattr(_ps, "QualityFunction"):

    class _CoverageBridge(_ps.QualityFunction):
        """``evaluate`` for pysubgroup 2: a coverage mask and a fitted target."""

        target_type = _ps.BinaryTarget

        def evaluate(self, coverage: Any, target: Any) -> float:
            """Return ``-ΔAIC`` for the rows that ``coverage`` marks."""
            # ``_mask`` rejects other targets, unfitted ones and other masks.
            mask = self._mask(coverage, target)
            return _quality(
                int(target.n_samples_),
                int(target.n_positives_),
                int(np.count_nonzero(mask)),
                int(np.count_nonzero(mask & target.positives_)),
            )

    _Bridge = _CoverageBridge
elif hasattr(_ps, "SimplePositivesQF"):

    class _StatisticsBridge(_ps.SimplePositivesQF):
        """``evaluate`` for pysubgroup 0.x: the counts of ``SimplePositivesQF``."""

        def evaluate(
            self,
            subgroup: Any,
            target: Any,
            data: Any,
            statistics: Any = None,
        ) -> float:
            """Return ``-ΔAIC`` for the subgroup, from cached counts if given."""
            statistics = self.ensure_statistics(subgroup, target, data, statistics)
            # ``dataset_statistics`` is the attribute pysubgroup's own
            # ``SimplePositivesQF`` / ``StandardQF`` populate in
            # ``calculate_constant_statistics``.
            dataset = self.dataset_statistics
            return _quality(
                int(dataset.size_sg),
                int(dataset.positives_count),
                int(statistics.size_sg),
                int(statistics.positives_count),
            )

    _Bridge = _StatisticsBridge
else:
    msg = (
        "AICMeasure supports pysubgroup 0.x and 2, but the installed pysubgroup "
        f"has neither the 0.x nor the 2 API. {_INSTALL}"
    )
    raise ImportError(msg)


class AICMeasure(_Bridge):
    """ΔAIC as a pysubgroup quality function for binary targets.

    Works with pysubgroup 0.x and 2, with the same qualities. From the rows
    and positives of the dataset and of the subgroup it forms the 2×2
    contingency table of *target* (positive / negative) against *subgroup
    membership* (in / out) and scores it with :func:`pycatdap.measures.aic`.

    pysubgroup **maximises** quality, whereas ΔAIC is negative for an
    informative split, so the returned quality is ``-ΔAIC`` — higher means
    more informative. An empty subgroup has the quality ``nan``.

    Notes
    -----
    pysubgroup calls ``evaluate``, whose arguments depend on its version:

    * 0.x: ``evaluate(subgroup, target, data, statistics=None)``
    * 2: ``evaluate(coverage, target)`` with a Boolean mask of the rows and a
      fitted ``BinaryTarget``. Another kind of target raises ``TypeError``
      and an unfitted one ``ValueError``.

    Use ``BeamSearch`` with both versions, or an exhaustive search:
    ``SimpleDFS`` with 0.x, ``DFS`` with 2. ``Apriori`` and ``DFS`` of 0.x
    need ``optimistic_estimate``, which this class does not provide.

    Examples
    --------
    With pysubgroup 2:

    >>> import pysubgroup as ps                          # doctest: +SKIP
    >>> import pycatdap                                  # doctest: +SKIP
    >>> task = ps.SubgroupDiscoveryTask(                 # doctest: +SKIP
    ...     df, ps.BinaryTarget().fit(df, "y", True),
    ...     ps.generate_conditions(df.drop(columns="y")),
    ...     pycatdap.measures.AICMeasure(),
    ... )
    >>> rows = ps.BeamSearch().execute(task)             # doctest: +SKIP

    With pysubgroup 0.x:

    >>> task = ps.SubgroupDiscoveryTask(                 # doctest: +SKIP
    ...     df, ps.BinaryTarget("y", True),
    ...     ps.create_selectors(df, ignore=["y"]),
    ...     qf=pycatdap.measures.AICMeasure(),
    ... )
    >>> result = ps.BeamSearch().execute(task)           # doctest: +SKIP
    """


__all__ = ["AICMeasure"]
