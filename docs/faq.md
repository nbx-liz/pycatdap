# FAQ

## About the method

### What does a negative ΔAIC mean?

The explanatory variable improves the model of the response by more than its extra parameters cost. More negative is better. See [Interpret ΔAIC values](how-to/interpret-delta-aic.md).

### Is ΔAIC a p-value or a significance test?

No. It ranks models by expected predictive fit and has no fixed error rate. Do not report ΔAIC below zero as "statistically significant".

### Does a strong ΔAIC show that one variable causes the other?

No. It measures association in the data you passed. A common cause gives the same result.

### Does it matter which variable is the response?

For two categorical columns, ΔAIC is the same in both directions:

```python
import pycatdap

df = pycatdap.datasets.load_titanic()
m = pycatdap.association_matrix(df[["Survived", "Class"]])
print(round(m.loc["Survived", "Class"], 6) == round(m.loc["Class", "Survived"], 6))
```

```text title="Output"
True
```

It differs when a column is numeric, because a numeric explanatory variable is binned and a numeric response is modelled as a continuous value.

### Are the results the same as the R package `catdap`?

For categorical variables and for any fixed set of bins, yes. The test suite compares pycatdap with reference values from R to four decimal places. For numeric columns the **choice of bins** differs, because the two packages search in different ways. The ΔAIC of a given set of bins is the same. [Move from the R package](how-to/migrate-from-r.md) maps the calls and results.

## About the data

### How are missing values handled?

pycatdap drops the rows in which either variable of a pair is missing. With a continuous response, missing values of the explanatory variable form their own group, labelled `_missing_`. To treat missing values as a category elsewhere, fill them first: `df["x"].fillna("missing")`.

### My integer codes are treated as numbers. How do I stop that?

`target_summary`, `target_analysis` and `profile` treat a numeric column with more than two distinct values as continuous. Convert codes to text with `df["code"].astype(str)`. In `catdap2`, set `pool` to `2` for that column.

### Can the response be continuous?

Yes, in `target_summary`, `target_analysis`, `profile` and `plot_target`. These use a Gaussian model for the response, and return a `RegressionTargetSummary`. `catdap1` and `catdap2` need a categorical response.

```python
penguins = pycatdap.datasets.load_penguins()
r = pycatdap.target_summary(penguins, target="body_mass_g", explanatory="species")
print(type(r).__name__, r.delta_aic < 0)
```

```text title="Output"
RegressionTargetSummary True
```

### Why does binning give many bins, or a warning about accuracy?

See [Choose bins for a numeric column](how-to/choose-binning.md).

## About performance

### `catdap2` is slow with many columns. What can I do?

By default it searches every combination of the columns. Set `nvar` to keep only the best single variables for the search. `nvar=6` to `nvar=10` is a practical range. [Performance](performance.md) has measurements.

### `discover_error_slices` uses a lot of memory

Lower `max_vars`, raise `min_support`, or name the `columns` to search. See [Find the slices where a model fails](how-to/find-error-slices.md).

## About the package

### Which extras do I need?

| Extra | Adds |
|---|---|
| none | All calculations |
| `plot` | matplotlib and statsmodels, for static figures |
| `plotly` | Plotly and Jinja2, for interactive figures and HTML reports |
| `data` | scikit-learn, for the `fetch_*` datasets |
| `all` | Everything above |

### Can I use it in a commercial product?

Yes. pycatdap has the MIT licence and does not contain code or data from the GPL-licensed R package.

### How do I cite it?

Cite the software with the entry in [`CITATION.cff`](https://github.com/nbx-liz/pycatdap/blob/main/CITATION.cff), and the original method with the references in [AIC foundations](explanation/aic-foundations.md#references).

### Which parts of the API are stable?

See [Versioning and deprecations](project/versioning.md).
