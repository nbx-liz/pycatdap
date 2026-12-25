# Interpret ΔAIC values

Use this guide when you have a ΔAIC from pycatdap and need to decide what it means.

## Read the sign first

ΔAIC compares two models of the response: one that uses the explanatory variable, and one that does not.

- **Below zero**: the variable improves the model. More negative is better.
- **Zero or above**: the improvement in fit does not pay for the extra parameters. Treat the variable as uninformative.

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

For a numeric column, pycatdap chooses the bin boundaries that lower the AIC. The boundaries come from the same data that the ΔAIC then describes, and the penalty does not count that search. The ΔAIC of a numeric column is therefore somewhat optimistic, most of all when the result has many bins. [Choose bins for a numeric column](choose-binning.md) shows how to check this.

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

- [AIC foundations](../explanation/aic-foundations.md) gives the formulas.
- [FAQ](../faq.md) covers p-values and causal claims.

[^ba]: Burnham, K. P., & Anderson, D. R. (2002). *Model Selection and Multimodel Inference* (2nd ed.). Springer.
