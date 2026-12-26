# Move from the R package `catdap`

pycatdap computes the same ΔAIC as the R package [`catdap`](https://cran.r-project.org/package=catdap) and adds functions around it. This guide maps the calls and results of the R package, version 1.3.7, to pycatdap and names what differs.

## What stays the same

The two packages define ΔAIC in the same way. For categorical columns, and for a numeric column with a given set of bins, the test suite of pycatdap compares the values with those of the R package to four decimal places.

## What differs

- **The default of `pool`.** The manual of the R package names `1` as the default, which bins the column. pycatdap uses `2`, which treats every column as categorical.
- **The search for bins.** Both packages lower the AIC, but they search in different ways, so the boundaries of a numeric column can differ. The ΔAIC of a numeric column then differs too.
- **`pool = 0`.** In R, it keeps the bins equally wide. In pycatdap, `0` means the same as `1`.
- **The order of the combinations.** R returns them sorted by AIC. pycatdap groups them by the number of variables; sort them yourself, as shown below.

## Pairs of categorical columns: `catdap1`

```r
# R
result <- catdap1(df, response.names = "Survived")
result$aic
```

```python
import pycatdap

df = pycatdap.datasets.load_titanic()
result = pycatdap.catdap1(df, response_names=["Survived"])
print(result.aic.round(1).to_string())
```

```text title="Output"
          Class    Sex   Age  Survived
response
Survived -174.9 -432.5 -17.6       NaN
```

`catdap1` draws no figure. `pycatdap.plot.aic_comparison_plot(result, "Survived")` draws the ΔAIC of one response, and the other functions of [`pycatdap.plot`](../reference/plot.md) draw more. Figures need `pip install "pycatdap[plot]"`.

| R | pycatdap |
|---|---|
| `response.names = NULL` | `response_names=None`: every column is a response |
| `result$tway.table` | `result.tway_tables[(response, explanatory)]` |
| `result$aic` | `result.aic`, one row per response |
| `result$aic.order` (column numbers) | `result.aic_order[response]` (column names) |
| `result$total` (rows per category) | `df[column].value_counts()`. In pycatdap, `result.total` is the number of rows without a missing value |

For a table of counts, which R passes to `catdap1c`, make one row per case first:

```python
import pandas as pd

counts = pd.DataFrame(
    {
        "answer": ["yes", "no", "yes", "no"],
        "group": ["a", "a", "b", "b"],
        "n": [30, 10, 12, 28],
    }
)
rows = counts.loc[counts.index.repeat(counts["n"]), ["answer", "group"]]
pairs = pycatdap.catdap1(rows.reset_index(drop=True))
print(len(rows), "rows, delta AIC", round(pairs.aic.loc["answer", "group"], 1))
```

```text title="Output"
80 rows, delta AIC -14.8
```

## Combinations of columns: `catdap2`

```r
# R
result <- catdap2(iris, pool = c(1, 1, 1, 1, 2), response.name = "Species",
                  accuracy = c(0.1, 0.1, 0.1, 0.1, 0), nvar = 3)
```

```python
iris = pycatdap.datasets.load_iris()
result = pycatdap.catdap2(
    iris,
    pool=[1, 1, 1, 1, 2],
    response_name="Species",
    accuracy=[0.1, 0.1, 0.1, 0.1, 0.0],
    nvar=3,
)
best = min(result.subsets, key=lambda s: s.aic)
print(best.variables, round(best.aic, 1))
```

```text title="Output"
('Petal.Length',) -282.9
```

| R argument | pycatdap |
|---|---|
| `pool`: `1` | `1`: numeric, the bins can differ in width |
| `pool`: `0` | no direct match. Cut the column into equally wide bins with `pandas.cut` and use `2` |
| `pool`: `2` | `2`: categorical |
| `pool`: negative, for the response | cut the response first, or use `target_summary` with `target_bins` |
| `accuracy` | `accuracy`, one value per column. `None` takes the smallest gap in the data, but makes at most about 256 bins |
| `nvar` | `nvar`: the best columns that take part in combinations |
| `additional.output`: more combinations to report | `result.subsets` holds every combination that was searched |
| `missingmark` | replace the code by a missing value first: `df["x"].mask(df["x"] >= 300)` |
| `pa1`, `pa2`, `pa3` | not needed |
| `print.level`, `plot`, `gray.shade` | nothing is printed or drawn. Use the results and the functions of `pycatdap.plot` |

| R result | pycatdap |
|---|---|
| `aic`, `aic.order` | `aic` (a sorted table), `aic_order` (names) |
| `base.aic` | `base_aic` |
| `subset` | `subsets`, with `variables`, `n_vars`, `n_categories` and `aic` |
| `interval`, with both ends of the range | `intervals`: only the boundaries inside the range |
| `tway.table` | `tway_tables` |
| `ctable` | [make the table](#the-table-of-the-best-combination) from the columns |

### Get the same bins as in R

The `interval` component of the R result starts with the smallest value and ends with the largest. Leave out these two:

```r
# R: Petal.Length is column 3
ends <- result$interval[[3]]
ends[-c(1, length(ends))]
```

Cut the column with these boundaries and an open end on both sides. `right=False` puts a value that is equal to a boundary into the upper bin, as R does.

```python
edges = [-float("inf"), 2.5, 5.0, float("inf")]
length = pd.cut(iris["Petal.Length"], edges, right=False)
same = pycatdap.target_summary(
    iris.assign(length=length), target="Species", explanatory="length"
)
print(round(same.delta_aic, 1))
```

```text title="Output"
-267.5
```

The boundaries here are only an example. `target_summary` also takes boundaries as `bins=[2.5, 5.0]`, but it puts a value that is equal to a boundary into the lower bin. The result then differs if such values exist, as they do here at 5.0.

### The table of the best combination

```python
titanic = pycatdap.catdap2(df, response_name="Survived")
best = min(titanic.subsets, key=lambda s: s.aic)
table = pd.crosstab(df["Survived"], [df[name] for name in best.variables])
print(best.variables, table.shape)
```

```text title="Output"
('Sex', 'Class', 'Age') (2, 14)
```

Bin the numeric columns before you build the table. `pandas.cut` drops the values outside the boundaries it gets, so add an open end on both sides:

```python
cuts = result.intervals["Petal.Length"]
edges = [-float("inf"), *cuts, float("inf")]
length = pd.cut(iris["Petal.Length"], edges)
print(pd.crosstab(iris["Species"], length).to_numpy().sum(), "of", len(iris), "rows")
```

```text title="Output"
150 of 150 rows
```

## Figures

| R | pycatdap |
|---|---|
| the mosaic plots of `catdap1` and `catdap2` | `pycatdap.plot_target(df, target, explanatory, kind="mosaic")` |
| `Barplot2WayTable(result)` | `pycatdap.plot_target(df, target, explanatory, kind="stacked")` for each column |

## The bundled data

The R package contains `HealthData`, `HelloGoodbye`, `JNcharacter` and `MissingHealthData`. pycatdap does not contain them, because their licence, the GPL, does not fit the MIT licence of pycatdap. Export a data set from R with `write.csv` if you need it. The data that pycatdap contains is listed in the [reference](../reference/datasets.md).

## What pycatdap adds

- a [numeric response](../explanation/how-it-works.md#a-numeric-response) without bins
- the analysis of [model errors](../tutorials/model-errors.ipynb) and of [drift](detect-drift.md)
- [reports in HTML](share-reports.md) and [checks for CI](ci-data-checks.md)

## Related pages

- [How the calculation works](../explanation/how-it-works.md)
- [Choose bins for a numeric column](choose-binning.md)
- The [manual of the R package](https://cran.r-project.org/package=catdap)
