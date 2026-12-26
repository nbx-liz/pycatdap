# Interpret ΔAIC values

Use this guide when you have a ΔAIC from pycatdap and need to decide what it means.

## Read the sign first

ΔAIC compares two models of the response: one that uses the explanatory variable, and one that does not.

- **Below zero**: the variable improves the model. More negative is better.
- **Zero or above**: the improvement in fit does not pay for the extra parameters. The data do not show that the variable informs the response.

For a categorical column, you can use the sign as it is. For a numeric column with automatic bins, a negative value alone is not enough; see [Allow for optimised bins](#allow-for-optimised-bins).

```python
import pycatdap

df = pycatdap.datasets.load_titanic()
result = pycatdap.target_analysis(df, response="Survived")
print(result.ranking[["variable", "delta_aic"]].round(1).to_string(index=False))
```

```text title="Output"
variable  delta_aic
     Sex     -432.5
   Class     -174.9
     Age      -17.6
```

All three variables inform survival. `Sex` carries far more information than `Class`, and `Class` more than `Age`.

## Compare values only within one table

ΔAIC grows with the number of rows. The same relationship measured on ten times the data gives a value about ten times larger. Two rules follow:

- Compare variables that share the same response and the same rows.
- Do not compare a ΔAIC from one dataset with a ΔAIC from another.

```python
for n in (200, 2000):
    sample = df.sample(n, random_state=0)
    r = pycatdap.target_summary(sample, target="Survived", explanatory="Sex")
    print(n, round(r.delta_aic, 1))
```

```text title="Output"
200 -16.8
2000 -381.5
```

pycatdap drops rows with a missing value separately for each pair of variables. If one column has many missing values, its ΔAIC rests on fewer rows. Drop those rows from the whole table first when you need an exact comparison.

## Judge small differences with care

A difference of one or two between two variables is not a reason to prefer one of them. Differences above about 10 are usually clear. These are conventions from the model selection literature[^ba], not tests with a known error rate.

## Allow for optimised bins

For a numeric column and a categorical response, pycatdap chooses the bin boundaries that lower the AIC. The boundaries come from the same data that the ΔAIC then describes, and the penalty does not count that search. **The result is often negative even when the column has nothing to do with the response**:

```python
import numpy as np
import pandas as pd

rng = np.random.default_rng(0)
for decimals in (0, 1, 2):
    values, bins = [], []
    for _ in range(20):
        noise = pd.DataFrame(
            {
                "y": rng.choice(["a", "b"], 200),
                "x": (rng.normal(size=200) * 10).round(decimals),
            }
        )
        r = pycatdap.target_summary(noise, target="y", explanatory="x")
        values.append(r.delta_aic)
        bins.append(len(r.intervals) + 1)
    print(
        f"{decimals} decimals: median delta AIC {np.median(values):6.1f}, "
        f"median bins {np.median(bins):4.1f}, negative {sum(v < 0 for v in values)} of 20"
    )
```

```text title="Output"
0 decimals: median delta AIC  -13.1, median bins 13.0, negative 20 of 20
1 decimals: median delta AIC  -33.9, median bins 44.0, negative 20 of 20
2 decimals: median delta AIC  -37.7, median bins 43.0, negative 20 of 20
```

`x` is random here, so an honest answer would be zero or above. The more distinct values the column has, the more freedom the search has.

Before you conclude that a numeric column matters, do one of these:

- Reuse the boundaries on rows that did not take part in the search. [Choose bins for a numeric column](choose-binning.md#check-for-too-many-bins) shows how.
- Set the boundaries yourself, or ask for a small number of equally wide bins.

This does not concern a numeric response that `target_summary` analyses as a number, with a `RegressionTargetSummary` as the result. There, the column gets up to ten quantile bins that do not depend on the response. The caution does apply to a numeric response with only one or two distinct values, such as 0 and 1, and to one that you cut with `target_bins`: both are analysed as categories.

## Find out which categories matter

ΔAIC tells you that two variables are related, not how. Look at the standardised residuals next:

```python
summary = pycatdap.target_summary(df, target="Survived", explanatory="Class")
print(summary.pearson_residuals.round(1).to_string())
```

```text title="Output"
Class     1st  2nd  3rd  Crew
Survived
No       -6.6 -1.9  2.3   3.0
Yes       9.6  2.7 -3.3  -4.4
```

A residual above about 2 marks a cell with more rows than independence would give, and one below −2 marks a cell with fewer. First-class passengers survived more often than expected, and the crew less often.

## Related pages

- [How the calculation works](../explanation/how-it-works.md) repeats it by hand.
- [AIC foundations](../explanation/aic-foundations.md) gives the formulas.
- [Read a report](read-reports.md) goes through the HTML reports.
- [FAQ](../faq.md) covers p-values and causal claims.

[^ba]: Burnham, K. P., & Anderson, D. R. (2002). *Model Selection and Multimodel Inference* (2nd ed.). Springer.
