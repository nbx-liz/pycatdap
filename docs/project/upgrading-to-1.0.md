# Upgrading to 1.0

This page is for users of 0.14. Most code runs without changes. Check these five points.

## 1. Results for numeric columns can differ

A correction changes the bins that pycatdap chooses, and so the ΔAIC of numeric columns.

In 0.14 the two lowest values of a numeric column always shared a bin ([#185](https://github.com/nbx-liz/pycatdap/issues/185)). A 0/1 column that predicted the response perfectly had a ΔAIC of 0. Columns with few distinct values change most. In the bundled heart disease data, `ca` moves from −38.8 to −72.0 and `restecg` from 0 to −6.1. Most columns do not change. Some get a weaker value: `chol` moves from −54.8 to −43.1.

Not affected: categorical columns, `pool=2`, and bins that you pass yourself.

**What to do**: do not compare a ΔAIC stored from 0.14 with a new one for the same numeric column. Run the analysis again. If you test against stored values, update them.

## 2. Boundaries lie between the observed values

A boundary returned in `intervals` is now the midpoint between two neighbouring observed values, for example 0.5 instead of 1.0033 for a 0/1 column.

**What to do**: nothing, unless you compare boundaries exactly.

## 3. `error_analysis` no longer ranks the label columns

When you give `y_true`, `y_pred` or `y_proba` as a column name, that column is no longer a candidate cause ([#192](https://github.com/nbx-liz/pycatdap/issues/192)). In 0.14 it usually took the first place in `feature_ranking`.

**What to do**: nothing, unless your code expects those columns in the ranking.

## 4. `pycatdap.plotting` is deprecated

It still works, and emits a `DeprecationWarning` when it is imported.

```python
# before
from pycatdap.plotting import mosaic_plot

# after
from pycatdap.plot.matplotlib import mosaic_plot
```

`aic_comparison_plot` and `barplot_twoway` move in the same way.

## 5. `import *` brings in fewer names

`from pycatdap.datasets import *` no longer imports `pd` or `Path`. In `pycatdap.error` and `pycatdap.plot`, three private helpers are no longer exported.

**What to do**: import what you use by name.

## Also fixed

Error analysis for regression no longer runs out of memory when residuals differ only by rounding ([#188](https://github.com/nbx-liz/pycatdap/issues/188)). Missing or infinite residuals now raise a `ValueError` that says so.

## Upgrading from a version before 0.14

0.14 removed `load_health_data` and `load_hello_goodbye`, because their data has the GPL licence. Use `load_heart_disease` or another bundled dataset. The [changelog](changelog.md) lists the changes in every version.
