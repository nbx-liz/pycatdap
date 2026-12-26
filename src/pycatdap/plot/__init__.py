"""Visualization with a selectable matplotlib (default) or plotly backend.

Every function takes a ``backend`` keyword; the backend modules can also be
imported directly.

Examples
--------
>>> import pandas as pd
>>> from pycatdap.plot import barplot_twoway
>>> table = pd.DataFrame([[30, 10], [5, 25]], index=["no", "yes"])
>>> len(barplot_twoway(table, backend="matplotlib").patches)
4
>>> len(barplot_twoway(table, backend="plotly").data)
2
"""

from __future__ import annotations

from typing import TYPE_CHECKING, Any, Literal

if TYPE_CHECKING:
    import pandas as pd

    from pycatdap.catdap1 import Catdap1Result
    from pycatdap.catdap2 import Catdap2Result

Backend = Literal["matplotlib", "plotly"]


def _get_backend_module(backend: Backend) -> Any:
    """Resolve the backend submodule, raising a clear error for unknown names."""
    if backend == "matplotlib":
        from pycatdap.plot import matplotlib as _mpl

        return _mpl
    if backend == "plotly":
        from pycatdap.plot import plotly as _plotly

        return _plotly
    msg = f"Unknown plot backend: {backend!r}. Use 'matplotlib' (default) or 'plotly'."
    raise ValueError(msg)


def aic_comparison_plot(
    result: Catdap1Result | Catdap2Result,
    response: str | None = None,
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Horizontal bar chart of ΔAIC values per explanatory variable.

    Parameters
    ----------
    result : Catdap1Result or Catdap2Result
        Analysis result.
    response : str or None
        Response variable name (required for Catdap1Result with multiple
        responses; ignored for Catdap2Result).
    backend : {'matplotlib', 'plotly'}
        Plotting backend. Default 'matplotlib'.
    **kwargs
        Additional keyword arguments forwarded to the chosen backend's
        implementation.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        - matplotlib backend: ``matplotlib.axes.Axes``
        - plotly backend: ``plotly.graph_objs.Figure``

    Examples
    --------
    >>> import pycatdap
    >>> from pycatdap.plot import aic_comparison_plot
    >>> df = pycatdap.datasets.load_titanic()
    >>> result = pycatdap.catdap1(df, response_names=["Survived"])
    >>> ax = aic_comparison_plot(result, "Survived")
    >>> len(ax.patches)  # one bar per explanatory variable
    3
    """
    return _get_backend_module(backend).aic_comparison_plot(
        result, response=response, **kwargs
    )


def barplot_twoway(
    table: pd.DataFrame,
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Stacked proportional bar chart for a two-way frequency table.

    Parameters
    ----------
    table : DataFrame
        Cross-frequency table.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Additional keyword arguments forwarded to the chosen backend.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object.

    Examples
    --------
    >>> import pandas as pd
    >>> from pycatdap.plot import barplot_twoway
    >>> table = pd.DataFrame(
    ...     [[30, 10], [5, 25]], index=["no", "yes"], columns=["a", "b"]
    ... )
    >>> ax = barplot_twoway(table)
    >>> len(ax.patches)  # one bar segment per cell
    4
    """
    return _get_backend_module(backend).barplot_twoway(table, **kwargs)


def mosaic_plot(
    table: pd.DataFrame,
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Mosaic plot for a two-way frequency table.

    Parameters
    ----------
    table : DataFrame
        Cross-frequency table.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Additional keyword arguments forwarded to the chosen backend.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object.

    Examples
    --------
    >>> import pandas as pd
    >>> from pycatdap.plot import mosaic_plot
    >>> table = pd.DataFrame(
    ...     [[30, 10], [5, 25]], index=["no", "yes"], columns=["a", "b"]
    ... )
    >>> ax = mosaic_plot(table)
    >>> len(ax.patches)  # one tile per cell
    4
    """
    return _get_backend_module(backend).mosaic_plot(table, **kwargs)


def plot_variable(
    df: pd.DataFrame,
    col: str,
    kind: str = "auto",
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Plot a single variable: histogram for continuous, bar for categorical.

    Parameters
    ----------
    df : DataFrame
        Source data.
    col : str
        Column name.
    kind : {'auto', 'hist', 'bar'}
        ``'auto'`` (default) infers from dtype.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Forwarded to the chosen backend.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object.

    Examples
    --------
    >>> import pycatdap
    >>> df = pycatdap.datasets.load_titanic()
    >>> ax = pycatdap.plot_variable(df, "Class")
    >>> len(ax.patches)  # one bar per class
    4
    """
    return _get_backend_module(backend).plot_variable(df, col, kind=kind, **kwargs)


_VALID_TARGET_KINDS: frozenset[str] = frozenset(
    {"auto", "stacked", "mosaic", "violin", "box", "hist", "scatter", "bin_means"}
)


def _resolve_target_kind(
    kind: str,
    target_kind: str,
    expl_kind: str,
    *,
    continuous_default: str,
) -> str:
    """Resolve ``kind='auto'`` to a concrete kind based on dtype combination.

    Shared between matplotlib and plotly backends. The two backends differ
    only on ``continuous_default`` for the categorical-target case
    (matplotlib prefers ``violin``, plotly prefers ``box``).

    For continuous targets (H-0005 regression mode), the dispatch is:

    - continuous target × categorical / boolean explanatory -> ``box``
    - continuous target × continuous explanatory          -> ``scatter``
    """
    if kind not in _VALID_TARGET_KINDS:
        msg = (
            f"plot_target: kind must be one of {sorted(_VALID_TARGET_KINDS)}; "
            f"got {kind!r}"
        )
        raise ValueError(msg)
    if kind != "auto":
        return kind
    if target_kind == "continuous":
        if expl_kind in {"categorical", "boolean"}:
            return "box"
        if expl_kind == "continuous":
            return "scatter"
        msg = (
            f"plot_target: cannot auto-dispatch for target_kind='continuous', "
            f"explanatory_kind={expl_kind!r}; pass an explicit kind."
        )
        raise ValueError(msg)
    if expl_kind in {"categorical", "boolean"}:
        return "stacked"
    if expl_kind == "continuous":
        return continuous_default
    msg = (
        f"plot_target: cannot auto-dispatch for target_kind={target_kind!r}, "
        f"explanatory_kind={expl_kind!r}; pass an explicit kind."
    )
    raise ValueError(msg)


def plot_target(
    df: pd.DataFrame,
    target: str,
    explanatory: str,
    *,
    kind: str = "auto",
    bins: int | list[float] | None = None,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Plot a target × explanatory relationship.

    Auto-dispatch (``kind='auto'``):

    - categorical target × categorical explanatory -> stacked bar
    - categorical/boolean target × continuous explanatory -> violin (mpl) / box (plotly)
    - continuous target × categorical explanatory -> box
    - continuous target × continuous explanatory -> scatter

    Parameters
    ----------
    df : DataFrame
        Source data.
    target : str
        Target (response) column. Categorical, boolean, or continuous.
    explanatory : str
        Explanatory column. May be categorical or continuous.
    kind : str
        ``'auto'`` (dispatch by dtype), ``'stacked'``, ``'mosaic'``,
        ``'violin'``, ``'box'``, ``'hist'``, ``'scatter'`` or ``'bin_means'``.
    bins : int, sequence of float, or None
        Binning for continuous explanatory.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Forwarded to the chosen backend.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object.

    See Also
    --------
    pycatdap.target_summary : underlying cross-tabulation with proportions
        and Pearson residuals.

    Examples
    --------
    >>> import pycatdap
    >>> df = pycatdap.datasets.load_titanic()
    >>> ax = pycatdap.plot_target(df, "Survived", "Sex")
    >>> ax.get_title()
    'Survived × Sex'
    """
    from pycatdap._target_pair import _check_bins

    # Check here, because a column that is not binned never reaches the summary.
    return _get_backend_module(backend).plot_target(
        df,
        target=target,
        explanatory=explanatory,
        kind=kind,
        bins=_check_bins(bins),
        **kwargs,
    )


def _resolve_pair_response(
    df: pd.DataFrame,
    x: str,
    y: str,
) -> tuple[str, str]:
    """Decide which of (x, y) is the response (target) side.

    Returns ``(target, explanatory)``. Rule:

    - Both discrete (categorical / boolean / datetime / other) → ``y`` wins
      (seaborn / vcd ``y ~ x`` convention).
    - Mixed discrete/continuous → discrete side wins (Pearson residual
      interpretation is more natural with the discrete side as response).
    - Both continuous → ``y`` wins (H-0005 regression: ``y`` is target).
    """
    from pycatdap.eda import _detect_kind

    if x not in df.columns:
        msg = f"plot_pair: x column not found: {x!r}"
        raise KeyError(msg)
    if y not in df.columns:
        msg = f"plot_pair: y column not found: {y!r}"
        raise KeyError(msg)

    kind_x = _detect_kind(df[x])
    kind_y = _detect_kind(df[y])

    x_is_continuous = kind_x == "continuous"
    y_is_continuous = kind_y == "continuous"

    if x_is_continuous and not y_is_continuous:
        return y, x
    if y_is_continuous and not x_is_continuous:
        return x, y
    return y, x


def plot_pair(
    df: pd.DataFrame,
    x: str,
    y: str,
    *,
    kind: str = "auto",
    bins: int | list[float] | None = None,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Plot a symmetric x × y pair.

    Decides which side is the response based on dtypes, then delegates
    to :func:`plot_target`. The decision rule:

    - discrete × discrete → ``y`` is the response
    - discrete × continuous → discrete side is the response
    - continuous × continuous → ``y`` is the response (H-0005 regression
      mode; scatter plot)

    Parameters
    ----------
    df : DataFrame
        Source data.
    x, y : str
        The two variables to compare.
    kind : str
        Plot kind, forwarded to :func:`plot_target`. Default ``'auto'``.
    bins : int, sequence of float, or None
        Binning for continuous variables, forwarded to :func:`plot_target`.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Additional keyword arguments forwarded to :func:`plot_target`.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object (whatever :func:`plot_target`
        returns).

    See Also
    --------
    pycatdap.plot_target : the underlying target-aware dispatcher.

    Examples
    --------
    >>> import pycatdap
    >>> df = pycatdap.datasets.load_titanic()
    >>> ax = pycatdap.plot_pair(df, "Sex", "Survived")
    >>> ax.get_title()
    'Survived × Sex'
    """
    target, explanatory = _resolve_pair_response(df, x, y)
    return plot_target(
        df,
        target=target,
        explanatory=explanatory,
        kind=kind,
        bins=bins,
        backend=backend,
        **kwargs,
    )


def aic_heatmap(
    result: Catdap1Result | pd.DataFrame,
    *,
    threshold: float | None = 0.0,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Diverging ΔAIC heatmap.

    Parameters
    ----------
    result : Catdap1Result or DataFrame
        ΔAIC values. ``Catdap1Result.aic`` is extracted automatically.
        For a raw DataFrame, rows are responses and columns are
        explanatories. Diagonal cells are typically ``NaN``.
    threshold : float or None
        Annotate cells with ΔAIC strictly less than ``threshold`` (default
        ``0.0``: highlight informative cells). Pass ``None`` to disable.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Forwarded to the chosen backend.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object.

    See Also
    --------
    pycatdap.association_matrix : build the m × m ΔAIC matrix to feed in.
    pycatdap.catdap1 : produces a ``Catdap1Result`` whose ``.aic`` is the
        natural input for this function.

    Examples
    --------
    >>> import pycatdap
    >>> df = pycatdap.datasets.load_titanic()
    >>> ax = pycatdap.aic_heatmap(pycatdap.catdap1(df))
    >>> [label.get_text() for label in ax.get_xticklabels()]
    ['Class', 'Sex', 'Age', 'Survived']
    """
    return _get_backend_module(backend).aic_heatmap(
        result, threshold=threshold, **kwargs
    )


def association_plot(
    table: Any,
    *,
    threshold: float | None = 2.0,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """vcd-style heatmap of Pearson standardized residuals.

    Parameters
    ----------
    table : TargetSummary or DataFrame
        :class:`pycatdap.TargetSummary` (residuals from
        ``pearson_residuals``) or a raw two-way contingency table
        (residuals computed internally as ``(obs - exp) / sqrt(exp)``).
    threshold : float or None
        Annotate cells where ``|residual| > threshold`` with a ``*``
        overlay (default ``2.0``: conventional "strong" association
        cutoff). Pass ``None`` to disable.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Forwarded to the chosen backend.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object.

    Raises
    ------
    TypeError
        If *table* is a :class:`pycatdap.RegressionTargetSummary` (Pearson
        residuals are undefined for a continuous target; use
        :func:`pycatdap.plot_target` with ``kind="scatter"``) or an
        unsupported input type.

    See Also
    --------
    pycatdap.target_summary : computes ``pearson_residuals`` to feed in.

    Examples
    --------
    >>> import pycatdap
    >>> df = pycatdap.datasets.load_titanic()
    >>> summary = pycatdap.target_summary(df, "Survived", "Sex")
    >>> ax = pycatdap.association_plot(summary)
    >>> [label.get_text() for label in ax.get_xticklabels()]
    ['Female', 'Male']
    """
    return _get_backend_module(backend).association_plot(
        table, threshold=threshold, **kwargs
    )


def plot_missing(
    df: pd.DataFrame,
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any:
    """Bar chart of missing-value counts per column.

    Parameters
    ----------
    df : DataFrame
        Source data.
    backend : {'matplotlib', 'plotly'}
        Plotting backend.
    **kwargs
        Forwarded to the chosen backend.
        An argument that the backend ignores emits a ``FutureWarning``;
        pycatdap 2.0 will raise a ``TypeError``.

    Returns
    -------
    object
        Backend-specific figure/axes object.

    Examples
    --------
    >>> import pycatdap
    >>> ax = pycatdap.plot_missing(pycatdap.datasets.load_penguins())
    >>> labels = [label.get_text() for label in ax.get_xticklabels()]
    >>> len(labels), labels[-1]
    (7, 'sex')
    """
    return _get_backend_module(backend).plot_missing(df, **kwargs)


__all__ = [
    "Backend",
    "aic_comparison_plot",
    "aic_heatmap",
    "association_plot",
    "barplot_twoway",
    "mosaic_plot",
    "plot_missing",
    "plot_pair",
    "plot_target",
    "plot_variable",
]
