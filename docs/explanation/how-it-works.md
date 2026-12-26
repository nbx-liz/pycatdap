# How the calculation works

This page follows a result from the data to the ΔAIC: how the score of a column is computed, how a numeric column gets its bins, how combinations are searched, and what changes for a numeric response. [AIC foundations](aic-foundations.md) gives the reasons behind the formulas.

## The score of one categorical column

The question is whether the response is distributed differently within the categories of the column. Two models answer it differently:

- **Without the column**: one distribution of the response for all rows.
- **With the column**: a separate distribution for each category.

The second model always fits at least as well. It also has more parameters, and AIC charges 2 for each of them. ΔAIC is the AIC of the second model minus that of the first.

```python
import numpy as np
import pycatdap

titanic = pycatdap.datasets.load_titanic()
table = titanic.groupby(["Survived", "Sex"]).size().unstack(fill_value=0)


def fit(counts):
    """Log-likelihood of one distribution: the sum of n * ln(share)."""
    counts = np.asarray(counts, dtype=float)
    counts = counts[counts > 0]
    return float((counts * np.log(counts / counts.sum())).sum())


rows, columns = table.shape
without = -2 * fit(table.sum(axis=1)) + 2 * (rows - 1)
with_sex = -2 * sum(fit(table[c]) for c in table) + 2 * (rows - 1) * columns
print("by hand: ", round(with_sex - without, 3))

result = pycatdap.target_summary(titanic, target="Survived", explanatory="Sex")
print("pycatdap:", round(result.delta_aic, 3))
```

```text title="Output"
by hand:  -432.469
pycatdap: -432.469
```

An empty cell adds nothing to the sum, but its parameter still costs 2. A column with many rare categories therefore needs a strong relation to get a negative ΔAIC.

`catdap1` computes this for every pair of columns, and `catdap2` and `target_analysis` compute it for every column against one response.

## The bins of a numeric column

For a categorical response, the bins are chosen by the same score:

1. **Start fine.** Cut the range into bins of equal width. The width is the smallest gap between two distinct values, so that each value of a rounded measurement gets its own bin. If that gives more than about 256 bins, the width is 1/256 of the range. `catdap2` lets you set the width with `accuracy`. Empty bins are dropped.
2. **Merge the best pair.** For each pair of neighbours, compute how the AIC changes if they become one bin. Merge the pair with the largest drop. If several pairs are equal, the one with the lowest values wins.
3. **Repeat** until no merge lowers the AIC.
4. **Place the boundaries** halfway between the neighbouring values that were observed.

A short version of the search gives the same boundaries as the package:

```python
iris = pycatdap.datasets.load_iris()
bins = iris.groupby(["Petal.Length", "Species"]).size().unstack(fill_value=0)
values = [[v] for v in bins.index]
counts = [row for row in bins.to_numpy()]
penalty = 2 * (bins.shape[1] - 1)

while len(counts) > 1:
    pairs = range(len(counts) - 1)
    change = [
        -2 * (fit(counts[i] + counts[i + 1]) - fit(counts[i]) - fit(counts[i + 1]))
        - penalty
        for i in pairs
    ]
    best = int(np.argmin(change))
    if change[best] >= 0:
        break
    counts[best : best + 2] = [counts[best] + counts[best + 1]]
    values[best : best + 2] = [values[best] + values[best + 1]]

by_hand = [round((a[-1] + b[0]) / 2, 2) for a, b in zip(values, values[1:])]
result = pycatdap.target_summary(iris, target="Species", explanatory="Petal.Length")
print("by hand: ", by_hand)
print("pycatdap:", [round(b, 2) for b in result.intervals])
```

```text title="Output"
by hand:  [2.45, 4.75, 5.15]
pycatdap: [2.45, 4.75, 5.15]
```

Two consequences matter in practice:

- **The search is greedy.** It never splits a bin again, so another set of bins can have a lower AIC.
- **The bins are fitted to the data.** The penalty counts the bins that remain, not the search that found them. On a column with many distinct values, a negative ΔAIC can come from chance alone. [Interpret ΔAIC values](../how-to/interpret-delta-aic.md#allow-for-optimised-bins) shows how large the effect is and how to check a result.

If you pass `bins`, there is no search. An integer gives bins of equal width, and a list gives the boundaries.

## Combinations of columns

`catdap2` also scores several columns together. A combination is treated as one column whose categories are the combinations found in the data. The search has two steps:

1. Rank all columns by their own ΔAIC. Explanatory columns with a `pool` of 1, or 0, which means the same, are binned here, once, and keep these bins. By default, `pool` is 2 for every column, and each distinct number counts as a category.
2. Score **every** combination of two or more of the best `nvar` columns.

Within the best `nvar` columns, nothing is missed. A column outside them is never tried in a combination, even if it would be useful together with another. Without `nvar`, all columns take part, and the number of combinations doubles with each column: 10 columns give 1,013 combinations, 20 give 1,048,555.

```python
search = pycatdap.catdap2(titanic, response_name="Survived")
for subset in sorted(search.subsets, key=lambda s: s.aic)[:3]:
    print(round(subset.aic, 1), subset.n_categories, subset.variables)
```

```text title="Output"
-646.0 14 ('Sex', 'Class', 'Age')
-591.7 8 ('Sex', 'Class')
-450.7 4 ('Sex', 'Age')
```

A combination of several columns has many categories, so its penalty is high. This is what keeps the largest combination from winning every time.

## A numeric response

This section is about a response with at least three different numbers. One with fewer, such as 0 and 1, is treated as categories.

For such a response, there are no counts to compare. The model with the column predicts the response by the mean of each category or bin. The model without it uses the overall mean. The errors are assumed to be normal with one common variance.

With $n$ rows that have a response, $k$ categories or bins, the residual sum of squares $RSS$ around the group means and $TSS$ around the overall mean:

$$
\Delta AIC = n \ln \frac{RSS}{TSS} + p(k + 1) - p(2)
$$

The `criterion` argument sets the price $p(m)$ of $m$ parameters:

| `criterion` | $p(m)$ | Use |
|---|---|---|
| `"bic"` (default) | $m \ln n$ | stricter, fewer false finds on large data |
| `"aic"` | $2m$ | the same price as for a categorical response |
| `"aicc"` | $2m + \frac{2m(m+1)}{n-m-1}$ | AIC with a correction for few rows |

```python
penguins = pycatdap.datasets.load_penguins()
data = penguins[["body_mass_g", "species"]].dropna()
mass = data["body_mass_g"]
rss = ((mass - mass.groupby(data["species"]).transform("mean")) ** 2).sum()
tss = ((mass - mass.mean()) ** 2).sum()
n, k = len(data), data["species"].nunique()
print("by hand: ", round(n * np.log(rss / tss) + (k + 1 - 2) * np.log(n), 3))

result = pycatdap.target_summary(
    penguins, target="body_mass_g", explanatory="species"
)
print("pycatdap:", round(result.delta_aic, 3))
```

```text title="Output"
by hand:  -367.153
pycatdap: -367.153
```

A numeric column gets up to ten bins with about equal numbers of rows; repeated values can make them fewer. They do not depend on the response, so the warning about fitted bins does not apply here.

Two limits apply. If the group means fit every value exactly, $RSS$ counts as $10^{-10}$, so that the logarithm exists. If there are too few rows for the correction of `"aicc"` ($n \le m + 1$), ΔAIC is infinite or not a number.

Do not compare this ΔAIC with that of a categorical response. The two come from different models. To treat a numeric response as categories, pass `target_bins` to `target_summary`. Its score and the bins of a numeric column are then those of a categorical response, and the warning applies again.

## Missing values

A row is used only if it has what the calculation needs:

| Calculation | A missing response | A missing value in the column |
|---|---|---|
| `catdap1`, `catdap2`, `target_summary` with a categorical response | row left out | row left out |
| `target_summary` with a numeric response | row left out | kept as the group `_missing_` |

The rows are dropped for each column separately. Columns with many missing values are therefore scored on fewer rows, and their ΔAIC tends to be closer to zero. The [FAQ](../faq.md#how-are-missing-values-handled) shows how to keep missing values as a category of their own.

## Related pages

- [AIC foundations](aic-foundations.md): the formulas and their sources
- [Choose bins for a numeric column](../how-to/choose-binning.md)
- [Move from the R package](../how-to/migrate-from-r.md): where the R package searches differently
