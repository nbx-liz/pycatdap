# Quickstart

This page gets you running CATDAP on real data in five minutes.

## 1. CATDAP-01: pairwise variable relevance

```python
import pycatdap

# Load the bundled Heart Disease dataset (303 rows, 14 columns; UCI, permissive)
df = pycatdap.datasets.load_heart_disease()

# CATDAP-01 operates on categorical variables; pick the coded-categorical columns
cat = df[["target", "sex", "cp", "exang", "thal"]]
result = pycatdap.catdap1(cat, response_names=["target"])

# AIC matrix (rows = response, columns = explanatory)
print(result.aic)

# Variables ranked by AIC (most informative first)
print(result.aic_order["target"])
```

A negative ΔAIC means that the model with the explanatory variable is better than the one without it, and more negative is better.

## 2. CATDAP-02: best explanatory subset

```python
# Find the best subset of explanatory variables for "target"
result = pycatdap.catdap2(
    df,
    # one entry per column: 1 = numeric, binned by AIC; 2 = categorical
    pool=[1, 2, 2, 1, 1, 2, 2, 1, 2, 1, 2, 2, 2, 2],
    response_name="target",
    nvar=6,  # shortlist top-6 candidates to keep the subset search tractable
)

print(f"Base AIC (no explanatory): {result.base_aic:.2f}")
print("Best subsets ranked by AIC:")
for subset in sorted(result.subsets, key=lambda s: s.aic)[:5]:
    print(f"  AIC={subset.aic:.2f}, vars={subset.variables}")
```

`subsets` is grouped by the number of variables, so sort it by `aic` to get the best combination overall.

## 3. Plot the result

```python
from pycatdap.plot.matplotlib import aic_comparison_plot
import matplotlib.pyplot as plt

aic_comparison_plot(result)
plt.show()
```

## What's next?

- [Interpret ΔAIC values](../how-to/interpret-delta-aic.md) explains what the numbers mean.
- The [tutorials](../tutorials/index.md) go through complete analyses, from data profiling to model errors.
- The [how-to guides](../how-to/index.md) solve single tasks.
