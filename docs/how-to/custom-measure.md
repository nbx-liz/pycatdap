# Use another association measure

ΔAIC is the default everywhere. `association_matrix` and `discover_error_slices` also accept other measures.

## Use a built-in measure

```python
import pycatdap

df = pycatdap.datasets.load_titanic()
print(pycatdap.measures.list_measures())
print(pycatdap.association_matrix(df, measure="cramers_v").round(2).to_string())
```

```text title="Output"
['aic', 'cramers_v', 'mutual_info']
          Class   Sex   Age  Survived
Class       NaN  0.40  0.23      0.29
Sex        0.40   NaN  0.11      0.46
Age        0.23  0.11   NaN      0.10
Survived   0.29  0.46  0.10       NaN
```

The scales differ:

| Measure | Range | Stronger association |
|---|---|---|
| `aic` | unbounded, depends on the number of rows | more negative |
| `cramers_v` | 0 to 1 | larger |
| `mutual_info` | 0 and up, in nats | larger |

Cramér's V and mutual information do not penalise extra categories. A column with many categories can score high on them by chance.

Each measure is also a function. It takes the counts of one pair, with the response in the rows:

```python
import pandas as pd

counts = pd.crosstab(df["Survived"], df["Sex"]).to_numpy(dtype=float)
print("aic", round(pycatdap.measures.aic(counts), 1))
print("cramers_v", round(pycatdap.measures.cramers_v(counts), 2))
print("mutual_info", round(pycatdap.measures.mutual_info(counts), 2))
```

```text title="Output"
aic -432.5
cramers_v 0.46
mutual_info 0.1
```

## Register your own

A measure takes a two-way frequency table as a NumPy array, with the response in the rows, and returns a number.

```python
def goodman_kruskal_lambda(table):
    """Share of prediction errors removed by knowing the column category."""
    total = table.sum()
    baseline = table.sum(axis=1).max()
    return float((table.max(axis=0).sum() - baseline) / (total - baseline))


pycatdap.measures.register("gk_lambda", goodman_kruskal_lambda)
matrix = pycatdap.association_matrix(df, measure="gk_lambda")
print(matrix.loc["Survived"].round(2).to_dict())
```

```text title="Output"
{'Class': 0.11, 'Sex': 0.31, 'Age': 0.01, 'Survived': nan}
```

The registration lasts for the current process. Registering the same name again replaces the earlier function without a warning.

## Use it for error slices

`discover_error_slices` takes a registered name or a function. Larger must mean more interesting. The name `"aic"` is handled for you.

```python
import numpy as np
from pycatdap.error import discover_error_slices

y_pred = np.where(df["Sex"] == "Female", "Yes", "No")
found = discover_error_slices(
    df.drop(columns="Survived"), df["Survived"], y_pred, measure="cramers_v", max_vars=2
)
print(found.measure, "|", found.slices[0].description)
```

```text title="Output"
cramers_v | Class = 3rd × Sex = Female
```

To use ΔAIC inside pysubgroup, see [pysubgroup interoperability](pysubgroup.md).
