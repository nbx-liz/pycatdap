# plot.matplotlib

!!! warning "`pycatdap.plotting` is deprecated"

    The v0.2 import path `pycatdap.plotting` emits a `DeprecationWarning` and may
    be removed in v2.0. Only the import changes; the functions are the same
    objects:

    ```python
    # before (deprecated)
    from pycatdap.plotting import mosaic_plot

    # after
    from pycatdap.plot.matplotlib import mosaic_plot
    ```

    `aic_comparison_plot` and `barplot_twoway` move in the same way. To choose
    the backend per call, use the dispatcher instead:
    `from pycatdap.plot import mosaic_plot`, then
    `mosaic_plot(table, backend="plotly")`.

::: pycatdap.plot.matplotlib
