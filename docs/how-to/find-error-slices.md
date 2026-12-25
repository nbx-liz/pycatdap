# Find the slices where a model fails

Use `discover_error_slices` to search combinations of conditions for groups with a high error rate.

```python
import numpy as np
import pycatdap
from pycatdap.error import discover_error_slices

df = pycatdap.datasets.load_german_credit()
y_true = df["class"]
X = df.drop(columns="class")
y_pred = np.where(X["checking_status"] == "<0", "bad", "good")  # stand-in for a model

found = discover_error_slices(X, y_true, y_pred, max_vars=2, top_k=3, min_support=50)
print(f"overall error rate: {found.base_error_rate:.0%}")
for s in found.slices:
    print(f"{s.error_metric:.0%} of {s.size} rows: {s.description}")
```

```text title="Output"
overall error rate: 30%
73% of 67 rows: checking_status = <0 × credit_history = critical/other existing credit
49% of 160 rows: checking_status = <0 × credit_history = existing paid
39% of 146 rows: checking_status = 0<=X<200 × credit_history = existing paid
```

The bundled data keeps the level names of the original file, and many of them are wrong. In `checking_status`, `<0` means "no checking account" and `0<=X<200` means "below 0 DM". The names of `credit_history` are mixed up as well. See the notes of [`load_german_credit`](../reference/datasets.md) before you interpret a slice.

Slices are ordered by the measure for the **combination of variables**, not by error rate. A listed slice can therefore have an error rate below the overall one. Filter when you want only the bad ones:

```python
worse = [s for s in found.slices if s.error_metric > found.base_error_rate]
print(len(worse), "of", len(found.slices))
```

```text title="Output"
3 of 3
```

## Keep the search small

The number of combinations grows quickly with the number of columns. These arguments limit it:

| Argument | Effect |
|---|---|
| `columns` | Search only these columns. Start with the top of `error_analysis(...).feature_ranking`. |
| `max_vars` | Largest number of conditions per slice. Start with 2. |
| `min_support` | Smallest slice size, as a count or a fraction of the rows. |
| `max_candidates` | Hard limit on candidates. When it is reached, `truncated` is `True` and a warning is emitted. |

Check `found.truncated` before you rely on a result from a wide table.

## Regression models

Pass numeric predictions. The rows with the largest absolute residuals become the errors.

```python
iris = pycatdap.datasets.load_iris()
features = iris.drop(columns="Petal.Width")
predicted = 0.4 * iris["Petal.Length"] - 0.3
r = discover_error_slices(features, iris["Petal.Width"], predicted, max_vars=1, top_k=1)
print(r.label_kind, "|", r.slices[0].description)
```

```text title="Output"
abs_residual_pool | Species = virginica
```

## Export to DivExplorer

```python
table = found.to_divexplorer_format(schema="divexplorer")
print(list(table.columns))
```

```text title="Output"
['support', 'itemset', 'error', 'error_div', 'error_t', 'length', 'support_count']
```

[DivExplorer interoperability](../interop/divexplorer.md) explains how the columns correspond.

## Confirm before you act

The search tests many combinations and reports the most extreme ones. Some of them are extreme by chance. Measure the error rate of a slice on new data before you change the model because of it.
