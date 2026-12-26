"""Plotly backend for pycatdap visualization.

Implements the same three primitives as the matplotlib backend:
``mosaic_plot``, ``barplot_twoway``, ``aic_comparison_plot``. All
functions return ``plotly.graph_objects.Figure`` objects suitable for
inline display in Jupyter, embedding in HTML reports, or JSON
serialization for web frontends (e.g. LizyStudio).

See :mod:`pycatdap.plot` for the canonical dispatcher.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import TYPE_CHECKING, Any

import numpy as np
import numpy.typing as npt
import pandas as pd

from pycatdap.plot._colors import parse_color
from pycatdap.plot._contrast import over, text_color
from pycatdap.plot._kwargs import warn_ignored_kwargs

if TYPE_CHECKING:
    import plotly.graph_objects as _go

    from pycatdap.catdap1 import Catdap1Result
    from pycatdap.catdap2 import Catdap2Result
    from pycatdap.error.calibration import Strategy

__all__ = [
    "aic_comparison_plot",
    "aic_heatmap",
    "association_plot",
    "barplot_twoway",
    "calibration_curve",
    "mosaic_plot",
    "multiclass_calibration_curve",
    "plot_confusion",
    "plot_confusion_by_slice",
    "plot_missing",
    "plot_target",
    "plot_variable",
    "regression_calibration_curve",
    "residual_by_category",
    "residual_plot",
    "residual_pool_plot",
]


def _import_plotly() -> Any:
    """Import plotly.graph_objects or raise with install instructions."""
    try:
        import plotly.graph_objects as go

        return go
    except ImportError:
        msg = (
            "plotly is required for the Plotly backend. "
            "Install it with: pip install 'pycatdap[plotly]'"
        )
        raise ImportError(msg) from None


_INFORMATIVE_COLOR = "#2ca02c"
_NONINFORMATIVE_COLOR = "#d62728"
_MOSAIC_PALETTE = [
    "#1f77b4",
    "#ff7f0e",
    "#2ca02c",
    "#d62728",
    "#9467bd",
    "#8c564b",
    "#e377c2",
    "#7f7f7f",
]


def aic_comparison_plot(
    result: Catdap1Result | Catdap2Result,
    response: str | None = None,
    **kwargs: Any,
) -> _go.Figure:
    """Horizontal bar chart of ΔAIC values per explanatory variable (Plotly).

    Parameters
    ----------
    result : Catdap1Result or Catdap2Result
        Analysis result.
    response : str or None
        Response variable name. Required for ``Catdap1Result`` when
        multiple responses are present. Ignored for ``Catdap2Result``.

    Returns
    -------
    plotly.graph_objects.Figure
        Horizontal bar chart; green bars indicate informative variables
        (ΔAIC < 0), red bars indicate non-informative (ΔAIC ≥ 0).
    """
    warn_ignored_kwargs("aic_comparison_plot", kwargs, backend="plotly")
    go = _import_plotly()

    from pycatdap.catdap1 import Catdap1Result

    if isinstance(result, Catdap1Result):
        if response is None:
            response = str(result.aic.index[0])
        row = result.aic.loc[response].dropna()
        variables = [str(v) for v in row.index]
        values = [float(v) for v in row.to_numpy()]
        title = f"AIC Comparison (response: {response})"
    else:
        variables = [str(v) for v in result.aic["variable"].tolist()]
        values = [float(v) for v in result.aic["aic"].to_numpy()]
        title = "AIC Comparison"

    colors = [_INFORMATIVE_COLOR if v < 0 else _NONINFORMATIVE_COLOR for v in values]
    fig = go.Figure(
        data=[
            go.Bar(
                x=values,
                y=variables,
                orientation="h",
                marker={"color": colors},
                name="ΔAIC",
            )
        ]
    )
    fig.update_layout(
        title=title,
        xaxis={"title": "ΔAIC", "zeroline": True, "zerolinecolor": "black"},
        yaxis={"title": "Variable", "automargin": True},
    )
    return fig


def barplot_twoway(
    table: pd.DataFrame,
    **kwargs: Any,
) -> _go.Figure:
    """Stacked proportional bar chart for a two-way frequency table (Plotly).

    Each column of ``table`` becomes a stacked bar of unit height, with
    each segment proportional to ``table.iloc[i, j] / table.iloc[:, j].sum()``.

    Parameters
    ----------
    table : DataFrame
        Cross-frequency table.

    Returns
    -------
    plotly.graph_objects.Figure
    """
    warn_ignored_kwargs("barplot_twoway", kwargs, backend="plotly")
    go = _import_plotly()

    proportions = table.div(table.sum(axis=0), axis=1)

    fig = go.Figure()
    for i, row_label in enumerate(proportions.index):
        fig.add_trace(
            go.Bar(
                x=[str(c) for c in proportions.columns],
                y=[float(v) for v in proportions.loc[row_label].to_numpy()],
                name=str(row_label),
                marker={"color": _MOSAIC_PALETTE[i % len(_MOSAIC_PALETTE)]},
            )
        )
    fig.update_layout(
        barmode="stack",
        yaxis={"title": "Proportion", "range": [0, 1]},
        xaxis={"title": str(table.columns.name or "")},
        legend={"title": {"text": str(table.index.name or "")}},
    )
    return fig


def mosaic_plot(
    table: pd.DataFrame,
    **kwargs: Any,
) -> _go.Figure:
    """Mosaic plot for a two-way frequency table (Plotly).

    Each column's width is proportional to its marginal total; each
    cell's height within a column is proportional to its conditional
    frequency.

    Parameters
    ----------
    table : DataFrame
        Cross-frequency table.

    Returns
    -------
    plotly.graph_objects.Figure
    """
    warn_ignored_kwargs("mosaic_plot", kwargs, backend="plotly")
    go = _import_plotly()

    total = float(table.to_numpy().sum())
    if total <= 0:
        msg = "mosaic_plot: table sum must be positive"
        raise ValueError(msg)

    col_totals = table.sum(axis=0).to_numpy(dtype=float)
    col_widths = col_totals / total

    fig = go.Figure()
    x_offset = 0.0
    seen_rows: set[str] = set()

    for j, col_label in enumerate(table.columns):
        col_total = float(col_totals[j])
        width = float(col_widths[j])
        y_offset = 0.0
        for i, row_label in enumerate(table.index):
            cell = float(table.iloc[i, j])  # type: ignore[arg-type]
            height = cell / col_total if col_total > 0 else 0.0
            color = _MOSAIC_PALETTE[i % len(_MOSAIC_PALETTE)]
            row_key = str(row_label)
            show_legend = row_key not in seen_rows
            seen_rows.add(row_key)
            fig.add_trace(
                go.Scatter(
                    x=[
                        x_offset,
                        x_offset + width,
                        x_offset + width,
                        x_offset,
                        x_offset,
                    ],
                    y=[
                        y_offset,
                        y_offset,
                        y_offset + height,
                        y_offset + height,
                        y_offset,
                    ],
                    fill="toself",
                    fillcolor=color,
                    line={"color": "white", "width": 1},
                    mode="lines",
                    name=row_key,
                    showlegend=show_legend,
                    hovertemplate=(
                        f"{table.columns.name or 'col'}={col_label}<br>"
                        f"{table.index.name or 'row'}={row_label}<br>"
                        f"freq=%{{customdata}}<extra></extra>"
                    ),
                    customdata=[cell] * 5,
                )
            )
            y_offset += height
        x_offset += width

    fig.update_layout(
        title="Mosaic Plot",
        xaxis={
            "title": str(table.columns.name or "Explanatory"),
            "range": [0, 1],
            "showgrid": False,
            "zeroline": False,
        },
        yaxis={
            "title": str(table.index.name or "Response"),
            "range": [0, 1],
            "showgrid": False,
            "zeroline": False,
        },
        legend={"title": {"text": str(table.index.name or "")}},
    )
    return fig


def _infer_plot_kind(series: pd.Series) -> str:
    """Infer 'hist' (continuous) or 'bar' (categorical) for plot_variable."""
    if (
        pd.api.types.is_numeric_dtype(series)
        and not pd.api.types.is_bool_dtype(series)
        and series.dropna().nunique() > 2
    ):
        return "hist"
    return "bar"


def plot_variable(
    df: pd.DataFrame,
    col: str,
    kind: str = "auto",
    **kwargs: Any,
) -> _go.Figure:
    """Plot a single variable (Plotly): histogram or bar chart.

    Parameters
    ----------
    df : DataFrame
        Source data.
    col : str
        Column name.
    kind : {'auto', 'hist', 'bar'}
        ``'auto'`` infers from dtype; otherwise explicit.

    Returns
    -------
    plotly.graph_objects.Figure
    """
    warn_ignored_kwargs("plot_variable", kwargs, backend="plotly")
    go = _import_plotly()

    if col not in df.columns:
        msg = f"plot_variable: column {col!r} not found in DataFrame"
        raise KeyError(msg)
    if kind not in {"auto", "hist", "bar"}:
        msg = f"plot_variable: kind must be 'auto', 'hist', or 'bar' (got {kind!r})"
        raise ValueError(msg)

    series = df[col].dropna()
    resolved_kind = _infer_plot_kind(series) if kind == "auto" else kind

    if resolved_kind == "hist":
        fig = go.Figure(
            data=[
                go.Histogram(
                    x=series.to_numpy(),
                    marker={"color": "#1f77b4"},
                    name=str(col),
                )
            ]
        )
        fig.update_layout(
            title=str(col),
            xaxis={"title": str(col)},
            yaxis={"title": "Frequency"},
        )
        return fig

    counts = series.value_counts().sort_index()
    fig = go.Figure(
        data=[
            go.Bar(
                x=[str(idx) for idx in counts.index],
                y=counts.to_numpy(),
                marker={"color": "#1f77b4"},
                name=str(col),
            )
        ]
    )
    fig.update_layout(
        title=str(col),
        xaxis={"title": str(col)},
        yaxis={"title": "Count"},
    )
    return fig


def plot_target(
    df: pd.DataFrame,
    target: str,
    explanatory: str,
    *,
    kind: str = "auto",
    bins: int | list[float] | None = None,
    **kwargs: Any,
) -> _go.Figure:
    """Plot a target × explanatory relationship (Plotly backend).

    Auto-dispatch mirrors the matplotlib backend; see
    :func:`pycatdap.plot.plot_target` for the dispatch table.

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

    Returns
    -------
    plotly.graph_objects.Figure
    """
    warn_ignored_kwargs("plot_target", kwargs, backend="plotly")
    go = _import_plotly()

    from pycatdap.eda import _detect_kind

    if target not in df.columns:
        msg = f"plot_target: target column not found: {target!r}"
        raise KeyError(msg)
    if explanatory not in df.columns:
        msg = f"plot_target: explanatory column not found: {explanatory!r}"
        raise KeyError(msg)

    target_kind = _detect_kind(df[target])
    expl_kind = _detect_kind(df[explanatory])
    from pycatdap.plot import _resolve_target_kind

    resolved = _resolve_target_kind(
        kind, target_kind, expl_kind, continuous_default="box"
    )

    # H-0005: continuous target → regression-mode plotting.
    if target_kind == "continuous":
        return _plot_target_regression_plotly(
            df,
            target=target,
            explanatory=explanatory,
            kind=resolved,
            bins=bins,
        )

    if resolved in {"stacked", "mosaic"}:
        from pycatdap._target_pair import _summary_categorical

        summary = _summary_categorical(
            df, target=target, explanatory=explanatory, bins=bins
        )
        if resolved == "stacked":
            fig = barplot_twoway(summary.counts)
        else:
            fig = mosaic_plot(summary.counts)
        fig.update_layout(title=f"{target} × {explanatory}")
        return fig

    from pycatdap._target_pair import labels_in_order

    work = df[[target, explanatory]].dropna()
    groups = labels_in_order(work[target], work[target].astype(str))

    fig = go.Figure()
    for g in groups:
        arr = work.loc[work[target].astype(str) == g, explanatory].to_numpy(dtype=float)
        if resolved == "violin":
            fig.add_trace(go.Violin(y=arr, name=str(g), box_visible=True))
        elif resolved == "box":
            fig.add_trace(go.Box(y=arr, name=str(g)))
        elif resolved == "hist":
            fig.add_trace(go.Histogram(x=arr, name=str(g), opacity=0.5))
        else:
            msg = f"plot_target: unsupported kind {resolved!r}"
            raise ValueError(msg)

    if resolved == "hist":
        fig.update_layout(barmode="overlay", xaxis={"title": str(explanatory)})
    else:
        fig.update_layout(
            xaxis={"title": str(target)}, yaxis={"title": str(explanatory)}
        )
    fig.update_layout(title=f"{explanatory} by {target}")
    return fig


def _plot_target_regression_plotly(
    df: pd.DataFrame,
    *,
    target: str,
    explanatory: str,
    kind: str,
    bins: int | list[float] | None,
) -> _go.Figure:
    """Continuous-target Plotly plotting (H-0005 regression mode)."""
    go = _import_plotly()
    from pycatdap._target_pair import (
        _summary_regression,
        boundaries_in_range,
        group_by_bin,
        labels_in_order,
    )
    from pycatdap.eda import _detect_kind

    expl_kind = _detect_kind(df[explanatory])
    work = df[df[target].notna()][[target, explanatory]]

    if kind in {"box", "violin"}:
        labels: list[str]
        y_groups: list[Any]
        if expl_kind == "continuous":
            summary = _summary_regression(
                work,
                target=target,
                explanatory=explanatory,
                bins=bins,
                criterion="bic",
            )
            labels = [str(idx) for idx in summary.bin_stats.index]
            y_arr = work[target].to_numpy(dtype=float)
            y_groups = [
                *group_by_bin(work[explanatory], y_arr, summary.intervals, labels)
            ]
        else:
            x_filled = (
                work[explanatory]
                .astype(object)
                .where(work[explanatory].notna(), "_missing_")
                .astype(str)
            )
            labels = labels_in_order(work[explanatory], x_filled)
            y_groups = [
                work.loc[x_filled == lbl, target].to_numpy(dtype=float)
                for lbl in labels
            ]

        fig = go.Figure()
        for label, arr in zip(labels, y_groups, strict=True):
            if kind == "violin":
                fig.add_trace(go.Violin(y=arr, name=label, box_visible=True))
            else:
                fig.add_trace(go.Box(y=arr, name=label))
        fig.update_layout(
            title=f"{target} by {explanatory}",
            xaxis={"title": str(explanatory)},
            yaxis={"title": str(target)},
        )
        return fig

    if kind == "bin_means":
        summary = _summary_regression(
            work,
            target=target,
            explanatory=explanatory,
            bins=bins,
            criterion="bic",
        )
        labels = [str(idx) for idx in summary.bin_stats.index]
        means = summary.bin_stats["target_mean"].to_list()
        fig = go.Figure(data=[go.Bar(x=labels, y=means)])
        fig.update_layout(
            title=f"mean({target}) by {explanatory} (ΔAIC={summary.delta_aic:.2f})",
            xaxis={"title": str(explanatory)},
            yaxis={"title": f"mean({target})"},
        )
        return fig

    if kind == "scatter":
        if expl_kind != "continuous":
            msg = "plot_target: kind='scatter' requires a continuous explanatory"
            raise ValueError(msg)
        import numpy as _np

        x = work[explanatory].to_numpy(dtype=float)
        y = work[target].to_numpy(dtype=float)
        mask = ~_np.isnan(x)
        fig = go.Figure()
        fig.add_trace(
            go.Scattergl(
                x=x[mask],
                y=y[mask],
                mode="markers",
                marker={"opacity": 0.4, "size": 6},
                name="points",
            )
        )
        summary = _summary_regression(
            work,
            target=target,
            explanatory=explanatory,
            bins=bins,
            criterion="bic",
        )
        inside = boundaries_in_range(x, summary.intervals or [])
        if inside:
            edges = [
                float(_np.nanmin(x)),
                *inside,
                float(_np.nanmax(x)),
            ]
            centers = [(edges[i] + edges[i + 1]) / 2 for i in range(len(edges) - 1)]
            bin_means_no_missing = [
                float(v)
                for label, v in summary.bin_stats["target_mean"].items()
                if str(label) != "_missing_"
            ]
            if len(centers) == len(bin_means_no_missing):
                fig.add_trace(
                    go.Scatter(
                        x=centers,
                        y=bin_means_no_missing,
                        mode="lines+markers",
                        line={"color": "red", "width": 2},
                        name="bin mean",
                    )
                )
        fig.update_layout(
            title=f"{target} vs {explanatory} (ΔAIC={summary.delta_aic:.2f})",
            xaxis={"title": str(explanatory)},
            yaxis={"title": str(target)},
        )
        return fig

    if kind == "hist":
        x_filled = (
            work[explanatory]
            .astype(object)
            .where(work[explanatory].notna(), "_missing_")
            .astype(str)
        )
        labels = labels_in_order(work[explanatory], x_filled)
        fig = go.Figure()
        for label in labels:
            fig.add_trace(
                go.Histogram(
                    x=work.loc[x_filled == label, target].to_numpy(dtype=float),
                    name=str(label),
                    opacity=0.5,
                )
            )
        fig.update_layout(
            barmode="overlay",
            title=f"{target} by {explanatory}",
            xaxis={"title": str(target)},
        )
        return fig

    msg = (
        f"plot_target: kind {kind!r} is not supported for a continuous target. "
        f"Use 'auto', 'box', 'violin', 'scatter', 'bin_means', or 'hist'."
    )
    raise ValueError(msg)


def _coerce_aic_dataframe(
    result: Catdap1Result | pd.DataFrame,
) -> pd.DataFrame:
    """Extract a ΔAIC DataFrame from a Catdap1Result or accept one directly."""
    if isinstance(result, pd.DataFrame):
        return result
    aic = getattr(result, "aic", None)
    if isinstance(aic, pd.DataFrame):
        return aic
    msg = (
        f"aic_heatmap: expected Catdap1Result or pd.DataFrame; "
        f"got {type(result).__name__}"
    )
    raise TypeError(msg)


def aic_heatmap(
    result: Catdap1Result | pd.DataFrame,
    *,
    threshold: float | None = 0.0,
    colorscale: str = "RdYlGn_r",
    **kwargs: Any,
) -> _go.Figure:
    """Diverging ΔAIC heatmap (H-0006, Plotly backend).

    Parameters
    ----------
    result : Catdap1Result or DataFrame
        ΔAIC values; ``Catdap1Result.aic`` is extracted automatically.
    threshold : float or None
        Cells with ΔAIC strictly less than ``threshold`` get a ``*``
        annotation. Pass ``None`` to disable.
    colorscale : str
        Plotly diverging colorscale name. Default ``'RdYlGn_r'`` paints
        informative cells green.

    Returns
    -------
    plotly.graph_objects.Figure
    """
    warn_ignored_kwargs("aic_heatmap", kwargs, backend="plotly")
    go = _import_plotly()

    aic_df = _coerce_aic_dataframe(result)
    data = aic_df.to_numpy(dtype=float)

    finite = data[np.isfinite(data)]
    if finite.size == 0:
        abs_max = 1.0
    else:
        abs_max = float(np.nanmax(np.abs(finite)))
        if abs_max == 0.0:
            abs_max = 1.0

    annotations: list[dict[str, Any]] = []
    if threshold is not None:
        n_rows, n_cols = data.shape
        for i in range(n_rows):
            for j in range(n_cols):
                value = data[i, j]
                if np.isfinite(value) and value < threshold:
                    annotations.append(
                        {
                            "x": str(aic_df.columns[j]),
                            "y": str(aic_df.index[i]),
                            "text": "*",
                            "showarrow": False,
                            "font": {"size": 14, "color": "black"},
                        }
                    )

    fig = go.Figure(
        data=[
            go.Heatmap(
                z=data,
                x=[str(c) for c in aic_df.columns],
                y=[str(r) for r in aic_df.index],
                colorscale=colorscale,
                zmid=0,
                zmin=-abs_max,
                zmax=abs_max,
                colorbar={"title": "ΔAIC"},
                hovertemplate=(
                    "Response: %{y}<br>Explanatory: %{x}<br>"
                    "ΔAIC: %{z:.3f}<extra></extra>"
                ),
            )
        ]
    )
    fig.update_layout(
        title="ΔAIC heatmap",
        xaxis={"title": "Explanatory"},
        yaxis={"title": "Response", "autorange": "reversed"},
        annotations=annotations,
    )
    return fig


def _coerce_residuals(table: Any) -> pd.DataFrame:
    """Extract Pearson residuals from a TargetSummary or compute from a crosstab.

    Mirrors the matplotlib backend's implementation. Rejects
    RegressionTargetSummary with a pointer to plot_target(kind="scatter").
    """
    from pycatdap._target_pair import RegressionTargetSummary, TargetSummary

    if isinstance(table, TargetSummary):
        return table.pearson_residuals
    if isinstance(table, RegressionTargetSummary):
        msg = (
            "association_plot does not support RegressionTargetSummary: "
            "Pearson standardized residuals are undefined for a continuous "
            "target. Use pycatdap.plot_target(df, target, explanatory, "
            'kind="scatter") instead.'
        )
        raise TypeError(msg)
    if isinstance(table, pd.DataFrame):
        observed = table.to_numpy(dtype=float)
        total = observed.sum()
        if total <= 0:
            msg = "association_plot: crosstab total must be positive"
            raise ValueError(msg)
        row_sum = observed.sum(axis=1, keepdims=True)
        col_sum = observed.sum(axis=0, keepdims=True)
        expected = row_sum @ col_sum / total
        residuals = np.divide(
            observed - expected,
            np.sqrt(expected),
            out=np.zeros_like(observed),
            where=expected > 0,
        )
        return pd.DataFrame(residuals, index=table.index, columns=table.columns)
    msg = (
        f"association_plot: expected TargetSummary or pd.DataFrame; "
        f"got {type(table).__name__}"
    )
    raise TypeError(msg)


def association_plot(
    table: Any,
    *,
    threshold: float | None = 2.0,
    colorscale: str = "RdBu_r",
    **kwargs: Any,
) -> _go.Figure:
    """vcd-style heatmap of Pearson standardized residuals (H-0006, Plotly).

    Parameters
    ----------
    table : TargetSummary or DataFrame
        :class:`TargetSummary` or a raw two-way contingency table.
    threshold : float or None
        Overlay ``*`` on cells whose ``|residual| > threshold``. ``None``
        disables the annotation.
    colorscale : str
        Plotly diverging colorscale. Default ``'RdBu_r'``.

    Returns
    -------
    plotly.graph_objects.Figure

    Raises
    ------
    TypeError
        If *table* is a :class:`RegressionTargetSummary` or unsupported.
    """
    warn_ignored_kwargs("association_plot", kwargs, backend="plotly")
    go = _import_plotly()

    residuals = _coerce_residuals(table)
    data = residuals.to_numpy(dtype=float)

    finite = data[np.isfinite(data)]
    abs_max = float(np.nanmax(np.abs(finite))) if finite.size else 1.0
    if abs_max == 0.0:
        abs_max = 1.0

    annotations: list[dict[str, Any]] = []
    if threshold is not None:
        n_rows, n_cols = data.shape
        for i in range(n_rows):
            for j in range(n_cols):
                value = data[i, j]
                if np.isfinite(value) and abs(value) > threshold:
                    annotations.append(
                        {
                            "x": str(residuals.columns[j]),
                            "y": str(residuals.index[i]),
                            "text": "*",
                            "showarrow": False,
                            "font": {"size": 14, "color": "black"},
                        }
                    )

    fig = go.Figure(
        data=[
            go.Heatmap(
                z=data,
                x=[str(c) for c in residuals.columns],
                y=[str(r) for r in residuals.index],
                colorscale=colorscale,
                zmid=0,
                zmin=-abs_max,
                zmax=abs_max,
                colorbar={"title": "Pearson residual"},
                hovertemplate=("%{y} × %{x}<br>residual: %{z:.3f}<extra></extra>"),
            )
        ]
    )
    fig.update_layout(
        title="Pearson standardized residuals",
        xaxis={"title": str(residuals.columns.name or "")},
        yaxis={"title": str(residuals.index.name or ""), "autorange": "reversed"},
        annotations=annotations,
    )
    return fig


def plot_missing(
    df: pd.DataFrame,
    **kwargs: Any,
) -> _go.Figure:
    """Bar chart of missing-value counts per column (Plotly).

    Parameters
    ----------
    df : DataFrame
        Source data.

    Returns
    -------
    plotly.graph_objects.Figure
    """
    warn_ignored_kwargs("plot_missing", kwargs, backend="plotly")
    go = _import_plotly()

    counts = df.isna().sum().astype(int)
    fig = go.Figure(
        data=[
            go.Bar(
                x=[str(c) for c in counts.index],
                y=counts.to_numpy(),
                marker={"color": "#d62728"},
                name="Missing",
            )
        ]
    )
    fig.update_layout(
        title="Missing values per column",
        xaxis={"title": "Variable"},
        yaxis={"title": "Missing count"},
    )
    return fig


# ---------------------------------------------------------------------------
# Phase I (H-0012): confusion matrix visualization
# ---------------------------------------------------------------------------


_WHITE = (1.0, 1.0, 1.0)
# The scale of plotly.js for a heatmap without one
_DEFAULT_SCALE = (
    (0.0, "rgb(5,10,172)"),
    (0.35, "rgb(106,137,247)"),
    (0.5, "rgb(190,190,190)"),
    (0.6, "rgb(220,170,132)"),
    (0.7, "rgb(230,145,90)"),
    (1.0, "rgb(178,10,28)"),
)
# The scale of plotly.js for a heatmap that asks for an automatic one
_DEFAULT_AUTOMATIC_SCALE = (
    (0.0, "rgb(220,220,220)"),
    (0.2, "rgb(245,195,157)"),
    (0.4, "rgb(245,160,105)"),
    (1.0, "rgb(178,10,28)"),
)


def _plot_background(fig: _go.Figure) -> list[float]:
    """RGB colour behind the cells, from the layout or its template."""
    shown = list(_WHITE)
    for name in ("paper_bgcolor", "plot_bgcolor"):
        # Both are white in plotly.js unless they are given.
        color = fig.layout[name] or fig.layout.template.layout[name] or "white"
        shown = over(parse_color(color) or [*_WHITE, 1.0], shown)
    return shown


def _shown_scale(fig: _go.Figure) -> list[tuple[float, str]]:
    """Colour scale of the heatmap of ``fig``, chosen in the way of plotly.js."""
    template = fig.layout.template
    defaults = template.data.heatmap[0] if template.data.heatmap else None
    scale = fig.data[0].colorscale
    if defaults is not None:
        scale = scale or defaults.colorscale
        if defaults.autocolorscale:
            # It wins over any scale of the trace. No count is negative.
            scale = template.layout.colorscale.sequential or _DEFAULT_AUTOMATIC_SCALE
    scale = scale or _DEFAULT_SCALE
    if defaults is not None and defaults.reversescale:
        return [(1.0 - stop, color) for stop, color in reversed(scale)]
    return list(scale)


def _cell_text_color(
    fig: _go.Figure, matrix: npt.NDArray[np.float64]
) -> Callable[[float], str]:
    """Return the rule for the text colour of a value in the heatmap of ``fig``."""
    low, high = float(np.nanmin(matrix)), float(np.nanmax(matrix))

    def position(value: float) -> float:
        # Plotly widens a range of zero width: its cells get the middle colour.
        return (value - low) / (high - low) if high > low else 0.5

    scale = _shown_scale(fig)
    parsed = [parse_color(color) for _, color in scale]
    colors = [color for color in parsed if color is not None]
    if len(colors) != len(parsed):
        # A colour in another form: assume the usual scale, from light to dark.
        return lambda value: "white" if position(value) > 0.5 else "black"
    stops = [stop for stop, _ in scale]
    background = _plot_background(fig)

    def shown(at: float) -> list[float]:
        # Plotly mixes the four channels first and then draws the result.
        rgba = [
            float(np.interp(at, stops, channel))
            for channel in zip(*colors, strict=True)
        ]
        return over(rgba, background)

    middle = shown(0.5)
    return lambda value: text_color(shown(position(value)), middle)


def plot_confusion(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    labels: list[Any] | None = None,
    normalize: str | None = None,
    colorscale: str = "Blues",
    show_values: bool = True,
    **kwargs: Any,
) -> _go.Figure:
    """Confusion matrix heatmap (Plotly backend).

    See :func:`pycatdap.plot.matplotlib.plot_confusion` for the parameter
    contract. ``cmap`` is renamed ``colorscale`` to match Plotly conventions.
    """
    warn_ignored_kwargs("plot_confusion", kwargs, backend="plotly")
    go = _import_plotly()
    from pycatdap.plot.matplotlib import _build_confusion_matrix

    y_true_arr = np.asarray(y_true)
    y_pred_arr = np.asarray(y_pred)
    matrix, label_strs = _build_confusion_matrix(
        y_true_arr, y_pred_arr, labels, normalize
    )

    heatmap = go.Heatmap(
        z=matrix,
        x=label_strs,
        y=label_strs,
        colorscale=colorscale,
        colorbar={"title": "proportion" if normalize else "count"},
        hovertemplate="True: %{y}<br>Predicted: %{x}<br>value: %{z}<extra></extra>",
    )

    fig = go.Figure(data=[heatmap])
    annotations: list[dict[str, Any]] = []
    if show_values and np.isfinite(matrix).any():
        fmt = "{:.2f}" if normalize else "{:.0f}"
        color_of = _cell_text_color(fig, matrix)
        for i, true_lbl in enumerate(label_strs):
            for j, pred_lbl in enumerate(label_strs):
                value = matrix[i, j]
                if not np.isfinite(value):
                    continue
                annotations.append(
                    {
                        "x": pred_lbl,
                        "y": true_lbl,
                        "text": fmt.format(value),
                        "showarrow": False,
                        "font": {"size": 12, "color": color_of(value)},
                    }
                )

    title_suffix = " (normalized)" if normalize else ""
    fig.update_layout(
        title=f"Confusion matrix{title_suffix}",
        xaxis={"title": "Predicted"},
        yaxis={"title": "True", "autorange": "reversed"},
        annotations=annotations,
    )
    return fig


def plot_confusion_by_slice(
    df: pd.DataFrame,
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    var: str,
    *,
    labels: list[Any] | None = None,
    n_cols: int = 3,
    normalize: str | None = "true",
    colorscale: str = "Blues",
    **kwargs: Any,
) -> _go.Figure:
    """Per-category small-multiples of confusion matrices (Plotly)."""
    warn_ignored_kwargs("plot_confusion_by_slice", kwargs, backend="plotly")
    go = _import_plotly()
    from plotly.subplots import make_subplots

    from pycatdap.plot.matplotlib import _build_confusion_matrix

    if var not in df.columns:
        msg = f"plot_confusion_by_slice: var={var!r} not in df.columns"
        raise KeyError(msg)
    y_true_arr = np.asarray(y_true)
    y_pred_arr = np.asarray(y_pred)
    if len(y_true_arr) != len(df) or len(y_pred_arr) != len(df):
        msg = (
            f"y_true / y_pred length must equal len(df) "
            f"(got {len(y_true_arr)} / {len(y_pred_arr)} vs {len(df)})"
        )
        raise ValueError(msg)

    if labels is None:
        labels = sorted(
            {*np.unique(y_true_arr).tolist(), *np.unique(y_pred_arr).tolist()}
        )

    categories = sorted(df[var].dropna().unique().tolist(), key=str)
    n_panels = len(categories)
    if n_panels == 0:
        msg = f"plot_confusion_by_slice: var={var!r} has no non-NA categories"
        raise ValueError(msg)

    n_cols = max(1, min(n_cols, n_panels))
    n_rows = (n_panels + n_cols - 1) // n_cols

    fig = make_subplots(
        rows=n_rows,
        cols=n_cols,
        subplot_titles=[f"{var} = {c}" for c in categories],
    )

    for idx, category in enumerate(categories):
        row = idx // n_cols + 1
        col = idx % n_cols + 1
        mask = (df[var] == category).to_numpy()
        matrix, label_strs = _build_confusion_matrix(
            y_true_arr[mask], y_pred_arr[mask], labels, normalize
        )
        fig.add_trace(
            go.Heatmap(
                z=matrix,
                x=label_strs,
                y=label_strs,
                colorscale=colorscale,
                showscale=(idx == 0),
                hovertemplate=(
                    f"{var} = {category}<br>True: %{{y}}<br>"
                    "Predicted: %{x}<br>value: %{z}<extra></extra>"
                ),
            ),
            row=row,
            col=col,
        )

    fig.update_layout(
        title=f"Confusion matrix by {var}",
        height=350 * n_rows,
        width=350 * n_cols,
    )
    fig.update_yaxes(autorange="reversed")
    return fig


# ---------------------------------------------------------------------------
# Phase J (H-0012): regression residual visualization
# ---------------------------------------------------------------------------


def residual_plot(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    kind: str = "scatter_pred_resid",
    color_by: pd.Series | npt.NDArray[Any] | None = None,
    **kwargs: Any,
) -> _go.Figure:
    """Residual diagnostic plot (Plotly backend).

    See :func:`pycatdap.plot.matplotlib.residual_plot` for the parameter
    contract.
    """
    warn_ignored_kwargs("residual_plot", kwargs, backend="plotly")
    go = _import_plotly()
    from pycatdap.plot.matplotlib import _residual_values

    yt, yp, residual = _residual_values(y_true, y_pred)

    color_arr: npt.NDArray[Any] | None = None
    if color_by is not None:
        color_arr = np.asarray(color_by)
        if color_arr.shape[0] != yt.shape[0]:
            msg = (
                f"color_by length ({color_arr.shape[0]}) does not match "
                f"y_true / y_pred length ({yt.shape[0]})"
            )
            raise ValueError(msg)

    fig = go.Figure()

    if kind == "scatter_pred_resid":
        marker: dict[str, Any] = {}
        if color_arr is not None:
            marker["color"] = color_arr.tolist()
            marker["colorbar"] = {"title": "color"}
            marker["colorscale"] = "Viridis"
            marker["showscale"] = True
        fig.add_trace(
            go.Scatter(x=yp, y=residual, mode="markers", marker=marker, name="residual")
        )
        fig.add_hline(y=0, line={"color": "black", "width": 1})
        fig.update_layout(
            title="Residuals vs predictions",
            xaxis={"title": "Predicted"},
            yaxis={"title": "Residual (y_true − y_pred)"},
        )
    elif kind == "scatter_true_pred":
        lo = float(min(yt.min(), yp.min()))
        hi = float(max(yt.max(), yp.max()))
        fig.add_trace(go.Scatter(x=yt, y=yp, mode="markers", name="prediction"))
        fig.add_trace(
            go.Scatter(
                x=[lo, hi],
                y=[lo, hi],
                mode="lines",
                line={"color": "black", "width": 1},
                name="y = x",
            )
        )
        fig.update_layout(
            title="Predictions vs truth",
            xaxis={"title": "True"},
            yaxis={"title": "Predicted"},
        )
    elif kind == "histogram":
        fig.add_trace(go.Histogram(x=residual, nbinsx=30))
        fig.add_vline(x=0, line={"color": "black", "width": 1})
        fig.update_layout(
            title="Residual histogram",
            xaxis={"title": "Residual (y_true − y_pred)"},
            yaxis={"title": "Count"},
        )
    else:
        msg = (
            f"unknown kind={kind!r}; expected one of "
            f"'scatter_pred_resid', 'scatter_true_pred', 'histogram'"
        )
        raise ValueError(msg)
    return fig


def residual_by_category(
    df: pd.DataFrame,
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    var: str,
    *,
    bins: int | None = None,
    **kwargs: Any,
) -> _go.Figure:
    """Box plot of residuals stratified by ``var`` (Plotly)."""
    warn_ignored_kwargs("residual_by_category", kwargs, backend="plotly")
    go = _import_plotly()
    from pycatdap.plot.matplotlib import (
        _bin_labels_from_edges,
        _equal_width_bin_labels,
        _ordered_categories,
        _residual_values,
    )

    if var not in df.columns:
        msg = f"residual_by_category: var={var!r} not in df.columns"
        raise KeyError(msg)
    yt, _yp, residual = _residual_values(y_true, y_pred)
    if len(yt) != len(df):
        msg = f"y_true / y_pred length ({len(yt)}) does not match len(df) ({len(df)})"
        raise ValueError(msg)

    series = df[var]
    is_continuous = pd.api.types.is_numeric_dtype(series) and not isinstance(
        series.dtype, pd.CategoricalDtype
    )
    if is_continuous:
        from pycatdap._pooling import optimal_binning

        values = series.to_numpy(dtype=np.float64)
        mask = np.isfinite(values)
        if not mask.any():
            msg = f"residual_by_category: var={var!r} has no finite values"
            raise ValueError(msg)
        if bins is None:
            response = np.where(residual >= 0, "pos", "neg").astype(object)
            pooling = optimal_binning(values[mask], response[mask])
            codes_masked = pooling.codes
            edges = list(pooling.boundaries)
            codes = np.full_like(values, fill_value=-1, dtype=np.intp)
            codes[mask] = codes_masked
            categories_str = _bin_labels_from_edges(values[mask], edges)
        else:
            categories_str, codes = _equal_width_bin_labels(values, mask, int(bins))
        categories = list(range(len(categories_str)))
        valid = codes >= 0
        groups = [
            (categories_str[k], residual[valid & (codes == k)]) for k in categories
        ]
    else:
        cats = _ordered_categories(series)
        if not cats:
            msg = f"residual_by_category: var={var!r} has no non-NA categories"
            raise ValueError(msg)
        groups = [(str(c), residual[(series == c).to_numpy()]) for c in cats]

    fig = go.Figure()
    for label, group_residuals in groups:
        fig.add_trace(go.Box(y=group_residuals, name=label, boxpoints="outliers"))
    fig.add_hline(y=0, line={"color": "black", "width": 1})
    fig.update_layout(
        title=f"Residuals by {var}",
        xaxis={"title": var},
        yaxis={"title": "Residual (y_true − y_pred)"},
    )
    return fig


def residual_pool_plot(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    n_bins: int = 4,
    **kwargs: Any,
) -> _go.Figure:
    """AIC-pooled |residual| histogram with boundary lines (Plotly)."""
    warn_ignored_kwargs("residual_pool_plot", kwargs, backend="plotly")
    go = _import_plotly()
    from pycatdap.error._labels import _residual_label_aic_pool
    from pycatdap.plot.matplotlib import _residual_values

    _, _, residual = _residual_values(y_true, y_pred)
    abs_resid = np.abs(residual)

    pooled = _residual_label_aic_pool(abs_resid, n_bins=n_bins)

    fig = go.Figure()
    fig.add_trace(go.Histogram(x=abs_resid, nbinsx=30, marker_color="#bcd2e8"))

    sorted_resid = np.sort(abs_resid)
    bin_codes = pooled.cat.codes.to_numpy()[np.argsort(abs_resid)]
    n_bins_actual = len(pooled.cat.categories)
    for k in range(1, n_bins_actual):
        switch = np.where(bin_codes == k)[0]
        if switch.size == 0:
            continue
        boundary = float(sorted_resid[switch[0]])
        fig.add_vline(
            x=boundary, line={"color": "#cf222e", "width": 1.5, "dash": "dash"}
        )

    fig.update_layout(
        title=f"AIC-pooled |residual| bins ({n_bins_actual} bins)",
        xaxis={"title": "|residual|"},
        yaxis={"title": "Count"},
    )
    return fig


# ---------------------------------------------------------------------------
# Phase K (H-0013): calibration reliability diagram
# ---------------------------------------------------------------------------


def calibration_curve(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    strategy: str = "aic",
    n_bins: int = 10,
    **kwargs: Any,
) -> _go.Figure:
    """Reliability diagram (Plotly backend).

    See :func:`pycatdap.error.calibration_curve` for the parameter contract.
    Wilson 95% CIs render as asymmetric ``error_y`` bars.
    """
    warn_ignored_kwargs("calibration_curve", kwargs, backend="plotly")
    go = _import_plotly()
    from pycatdap.error.calibration import _calibration_table

    table = _calibration_table(y_true, y_proba, strategy=strategy, n_bins=n_bins)

    fig = go.Figure()
    fig.add_trace(
        go.Scatter(
            x=[0.0, 1.0],
            y=[0.0, 1.0],
            mode="lines",
            line={"dash": "dash", "color": "black", "width": 1},
            name="perfect",
        )
    )

    if not table.empty:
        pred = table["prob_pred"].to_numpy(dtype=np.float64)
        obs = table["prob_true"].to_numpy(dtype=np.float64)
        upper = np.clip(table["ci_high"].to_numpy(dtype=np.float64) - obs, 0.0, None)
        lower = np.clip(obs - table["ci_low"].to_numpy(dtype=np.float64), 0.0, None)
        fig.add_trace(
            go.Scatter(
                x=pred.tolist(),
                y=obs.tolist(),
                mode="markers+lines",
                name="model",
                error_y={
                    "type": "data",
                    "symmetric": False,
                    "array": upper.tolist(),
                    "arrayminus": lower.tolist(),
                },
            )
        )

    fig.update_layout(
        title=f"Reliability diagram ({strategy})",
        xaxis={"title": "Mean predicted probability", "range": [0.0, 1.0]},
        yaxis={"title": "Observed frequency", "range": [0.0, 1.0]},
    )
    return fig


def regression_calibration_curve(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    n_quantiles: int = 10,
    **kwargs: Any,
) -> _go.Figure:
    """Regression calibration diagram (Plotly backend).

    Plots per-band ``pred_mean`` vs ``actual_mean`` with a ``y = x`` reference
    over the data range (not clamped to ``[0, 1]``) and a normal CI on the
    outcome mean. See :func:`pycatdap.error.regression_calibration_curve`.
    """
    warn_ignored_kwargs("regression_calibration_curve", kwargs, backend="plotly")
    go = _import_plotly()
    from pycatdap.error.calibration import regression_calibration_table

    table = regression_calibration_table(y_true, y_pred, n_quantiles=n_quantiles)

    fig = go.Figure()
    if not table.empty:
        pred = table["pred_mean"].to_numpy(dtype=np.float64)
        obs = table["actual_mean"].to_numpy(dtype=np.float64)
        upper = np.clip(table["ci_high"].to_numpy(dtype=np.float64) - obs, 0.0, None)
        lower = np.clip(obs - table["ci_low"].to_numpy(dtype=np.float64), 0.0, None)
        lo = float(min(pred.min(), obs.min()))
        hi = float(max(pred.max(), obs.max()))
        fig.add_trace(
            go.Scatter(
                x=[lo, hi],
                y=[lo, hi],
                mode="lines",
                line={"dash": "dash", "color": "black", "width": 1},
                name="perfect",
            )
        )
        fig.add_trace(
            go.Scatter(
                x=pred.tolist(),
                y=obs.tolist(),
                mode="markers+lines",
                name="model",
                error_y={
                    "type": "data",
                    "symmetric": False,
                    "array": upper.tolist(),
                    "arrayminus": lower.tolist(),
                },
            )
        )

    fig.update_layout(
        title="Regression calibration",
        xaxis={"title": "Mean predicted value"},
        yaxis={"title": "Mean actual value"},
    )
    return fig


def multiclass_calibration_curve(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    classes: list[Any] | None = None,
    strategy: Strategy = "aic",
    n_bins: int = 10,
    **kwargs: Any,
) -> _go.Figure:
    """Multi-class one-vs-rest reliability diagram (Plotly).

    Overlays one reliability curve per class on a shared ``[0, 1]`` square with
    a single ``y = x`` reference. See
    :func:`pycatdap.error.multiclass_calibration_curve`.
    """
    warn_ignored_kwargs("multiclass_calibration_curve", kwargs, backend="plotly")
    go = _import_plotly()
    from pycatdap.error.calibration import multiclass_calibration_table

    tables = multiclass_calibration_table(
        y_true, y_proba, classes=classes, strategy=strategy, n_bins=n_bins
    )

    fig = go.Figure()
    fig.add_trace(
        go.Scatter(
            x=[0.0, 1.0],
            y=[0.0, 1.0],
            mode="lines",
            line={"dash": "dash", "color": "black", "width": 1},
            name="perfect",
        )
    )
    for cls, table in tables.items():
        if table.empty:
            continue
        pred = table["prob_pred"].to_numpy(dtype=np.float64)
        obs = table["prob_true"].to_numpy(dtype=np.float64)
        fig.add_trace(
            go.Scatter(
                x=pred.tolist(),
                y=obs.tolist(),
                mode="markers+lines",
                name=f"class {cls}",
            )
        )

    fig.update_layout(
        title="Multi-class calibration (one-vs-rest)",
        xaxis={"title": "Mean predicted probability", "range": [0.0, 1.0]},
        yaxis={"title": "Observed frequency", "range": [0.0, 1.0]},
    )
    return fig
