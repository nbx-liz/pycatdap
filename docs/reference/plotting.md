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

::: pycatdap.plot.matplotlib.aic_comparison_plot
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.aic_heatmap
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.association_plot
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.barplot_twoway
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.calibration_curve
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.mosaic_plot
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.multiclass_calibration_curve
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.plot_confusion
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.plot_confusion_by_slice
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.plot_missing
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.plot_target
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.plot_variable
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.regression_calibration_curve
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.residual_by_category
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.residual_plot
    options:
      heading_level: 2

::: pycatdap.plot.matplotlib.residual_pool_plot
    options:
      heading_level: 2
