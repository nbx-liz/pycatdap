# pysubgroup interoperability

<!-- snippet: requires=pysubgroup -->

[pysubgroup](https://github.com/flemmerich/pysubgroup) is a popular Python library
for **subgroup discovery** — finding interpretable conditions (conjunctions of
selectors) under which a target behaves unusually. pycatdap exposes its
AIC-based interestingness as a pysubgroup-compatible quality function,
`pycatdap.measures.AICMeasure`, so you can drive pysubgroup's search with the
same ΔAIC criterion pycatdap's native `discover_error_slices` uses.

`AICMeasure` works with pysubgroup 0.x and with pysubgroup 2, and gives the same
qualities with both. The two versions differ in how you write a search, so this
page shows each example twice.

## Install

```bash
pip install pysubgroup
```

| | pysubgroup 0.x | pysubgroup 2 |
| --- | --- | --- |
| Python, among the versions that pycatdap supports | 3.10 to 3.13 | 3.11 to 3.13 |
| numpy | below 2 | 2 or later |
| scikit-learn | 1.7.1 or later | 1.5 to 1.7 |
| Tested with | 0.9.0 | 2.0.0 |

To stay on 0.x, install `"pysubgroup<2"`.

pysubgroup is **not** a pycatdap extra on purpose: its limits on numpy and
scikit-learn would apply to every pycatdap install. Installing pysubgroup
yourself keeps them to the environments that need it.

Importing `pycatdap.measures` never requires pysubgroup; only
`pycatdap.measures.AICMeasure` does. Accessing it without pysubgroup installed
raises an `ImportError` that gives the install command.

## Side-by-side example

A data set where column `a` is informative about the binary target and column
`b` is noise:

```python
import numpy as np
import pandas as pd
import pysubgroup as ps
import pycatdap

rng = np.random.RandomState(0)
n = 600
a = rng.choice(["x", "y"], n)
b = rng.choice(["p", "q"], n)
target = ((a == "x") & (rng.rand(n) < 0.85)) | ((a == "y") & (rng.rand(n) < 0.15))
df = pd.DataFrame({"a": a, "b": b, "target": target})
pairs = [("a", "x"), ("a", "y"), ("b", "p"), ("b", "q")]
```

A pysubgroup search driven by AIC, with pysubgroup 2:

<!-- snippet: if=pysubgroup>=2 -->
```python
task = ps.SubgroupDiscoveryTask(
    df,
    ps.BinaryTarget().fit(df, "target", True),
    [ps.Condition(column, "eq", value) for column, value in pairs],
    pycatdap.measures.AICMeasure(),        # <-- AIC as the quality function
    result_set_size=4,
    depth=2,
)
for quality, rule in ps.BeamSearch().execute(task):
    print(f"{quality:.3f}", sorted(f"{c.feature}={c.value}" for c in rule.conditions))
```

```text title="Output"
322.537 ['a=x']
322.537 ['a=y']
125.590 ['a=x', 'b=q']
108.472 ['a=y', 'b=p']
```

The same search with pysubgroup 0.x:

<!-- snippet: if=pysubgroup<2 -->
```python
task = ps.SubgroupDiscoveryTask(
    df,
    ps.BinaryTarget("target", True),
    [ps.EqualitySelector(column, value) for column, value in pairs],
    result_set_size=4,
    depth=2,
    qf=pycatdap.measures.AICMeasure(),     # <-- AIC as the quality function
)
for quality, subgroup in ps.BeamSearch().execute(task).to_descriptions():
    print(f"{quality:.3f}", sorted(str(s) for s in subgroup.selectors))
```

```text title="Output"
322.537 ["a=='y'"]
322.537 ["a=='x'"]
125.590 ["a=='x'", "b=='q'"]
108.472 ["a=='y'", "b=='p'"]
```

The informative column `a` tops the ranking; `b` only appears in conjunctions.
pysubgroup can also create the conditions for you: `ps.generate_conditions` in
2, `ps.create_selectors` in 0.x. With 0.x, a longer result list can also contain
the subgroup without a condition, which is the whole data set.

The same signal, via pycatdap's native API:

```python
from pycatdap.error import discover_error_slices

# Treat the binary outcome as an "error" label and discover the slices that
# concentrate it — driven by the same ΔAIC.
y_pred = np.zeros(n, dtype=int)
native = discover_error_slices(
    df.drop(columns="target"), target.astype(int), y_pred, max_vars=1
)
for s in native.slices:
    print(s.description, s.delta_aic)
```

Both routes surface column `a` as the most informative variable, because both
score candidate subgroups by ΔAIC.

## How the bridge works

For each candidate subgroup, `AICMeasure` takes the dataset totals `(N, P)`
(rows, positives) and the subgroup counts `(n, p)` from pysubgroup: from its
cached statistics in 0.x, from the fitted target and the coverage mask in 2. It
turns those into the 2×2 contingency table of **target** against
**subgroup membership**

|              | target = positive | target = negative      |
| ------------ | :---------------: | :--------------------: |
| in subgroup  | `p`               | `n − p`                |
| out subgroup | `P − p`           | `(N − n) − (P − p)`    |

and scores it with `pycatdap.measures.aic` (ΔAIC of the two-way model against
the null model).

pysubgroup **maximises** quality, while ΔAIC is **negative** for an informative
split, so the returned quality is `-ΔAIC` — higher means more informative. An
empty subgroup yields `nan` (matching pysubgroup's own `StandardQF`).

## Which searches to use

`AICMeasure` implements `evaluate` only; it deliberately does **not** provide
`optimistic_estimate`. The ΔAIC of a subgroup does not bound the ΔAIC of the
smaller subgroups inside it, so it cannot tell a search what to prune (pycatdap's
own slice discovery prunes by support, not ΔAIC — see HISTORY `H-0014 §C`). Use a
search that works without an estimate:

| Search | pysubgroup 0.x | pysubgroup 2 |
| --- | --- | --- |
| `BeamSearch` | ✅ | ✅ |
| `SimpleDFS` | ✅ exhaustive | not available |
| `DFS` | ❌ needs `optimistic_estimate` | ✅ exhaustive: without an estimate, nothing is pruned |
| `Apriori` | ❌ needs `optimistic_estimate` | ✅ exhaustive: without an estimate, nothing is pruned |

In pysubgroup 2 the target must be a fitted `BinaryTarget`. Another kind of
target raises a `TypeError`, and an unfitted one a `ValueError`.
