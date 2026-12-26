# Choose bins for a numeric column

CATDAP works on categories, so a numeric column must be binned. This guide shows the three ways to do that and how to choose between them.

## Let pycatdap choose

With `bins=None`, the default, pycatdap starts from narrow bins and merges neighbours for as long as the AIC goes down.

```python
import pycatdap

iris = pycatdap.datasets.load_iris()
auto = pycatdap.target_summary(iris, target="Species", explanatory="Petal.Length")
print("delta AIC:", round(auto.delta_aic, 1))
print("boundaries:", [round(b, 2) for b in auto.intervals])
```

```text title="Output"
delta AIC: -282.9
boundaries: [2.45, 4.75, 5.15]
```

Use this for screening many columns, and when you want to see where the response changes.

## Set the boundaries yourself

Pass boundaries when they carry meaning, such as legal age limits, or when several datasets must share the same bins.

```python
heart = pycatdap.datasets.load_heart_disease()
for bins in (None, 4, [45, 55, 65]):
    r = pycatdap.target_summary(heart, target="target", explanatory="age", bins=bins)
    print(f"{str(bins):14} bins={len(r.intervals) + 1:2}  delta AIC={r.delta_aic:6.1f}")
```

```text title="Output"
None           bins= 9  delta AIC= -30.0
4              bins= 4  delta AIC= -18.7
[45, 55, 65]   bins= 4  delta AIC= -20.6
```

An integer gives that many bins of equal width. A list gives the interior boundaries.

## Check for too many bins

The automatic search optimises the bins on the data you give it. On a few hundred rows it can follow noise and return many bins. Check a result with these two steps:

1. Look at the number of bins. More than about ten bins on a few hundred rows is a warning sign.
2. Reuse the boundaries on rows that did not take part in the search.

```python
train = heart.sample(frac=0.5, random_state=0)
test = heart.drop(train.index)
for column in ("chol", "thalach"):
    fitted = pycatdap.target_summary(train, target="target", explanatory=column)
    checked = pycatdap.target_summary(
        test, target="target", explanatory=column, bins=fitted.intervals
    )
    print(
        f"{column:8} bins={len(fitted.intervals) + 1:2}  "
        f"train={fitted.delta_aic:6.1f}  test={checked.delta_aic:6.1f}"
    )
```

```text title="Output"
chol     bins=40  train= -39.0  test=  34.8
thalach  bins=22  train= -45.5  test= -27.9
```

A value that is negative on the training half and positive on the test half means that the bins do not carry over. Use fewer, wider bins for such a column.

## Control the smallest bin width

`catdap2` takes one `accuracy` value per column. It sets the width of the starting bins, so a larger value gives a coarser and faster search.

```python
r = pycatdap.catdap2(
    heart[["target", "chol"]],
    pool=[2, 1],
    response_name="target",
    accuracy=[0.0, 25.0],
)
print("bins:", len(r.intervals["chol"]) + 1)
print("delta AIC:", round(float(r.aic["aic"].iloc[0]), 1))
```

```text title="Output"
bins: 3
delta AIC: -3.5
```

With `accuracy=None`, pycatdap uses the smallest gap between two distinct values. If that would give more than about 256 starting bins, it uses 1/256 of the range and emits a `UserWarning`.

## The `pool` argument of `catdap2`

`pool` has one entry per column, in column order. The entry for the response is ignored.

| Value | Meaning |
|---|---|
| `2` | Categorical. Every distinct value is its own category. |
| `1` | Numeric. Bin with the search described above. |
| `0` | Alias of `1`, with the same result. |

Without `pool`, every column is treated as categorical (`2`).

In the R package, `pool = 0` keeps the bins equally wide. `pool=0` in pycatdap does not. For equally wide bins, cut the column first, for example with `pandas.cut`, and use `2`.

Use `2` for integer codes without an order, such as a region number. `target_summary` and `target_analysis` treat every numeric column with more than two values as numeric; convert such a column with `df["region"].astype(str)` first.

## Related pages

- [How the calculation works](../explanation/how-it-works.md#the-bins-of-a-numeric-column) shows the search step by step.
- [Move from the R package](migrate-from-r.md) compares the arguments.
