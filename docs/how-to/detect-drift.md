# Detect drift between training and production data

`detect_drift` treats "training or production" as the response and measures how well each column predicts it. A column that predicts it well has a different distribution in the two datasets.

```python
import pycatdap
from pycatdap.error import compare_cohorts, detect_drift

df = pycatdap.datasets.load_german_credit().drop(columns="class")
train = df.iloc[:500]
prod = df.iloc[500:].assign(duration=lambda d: d["duration"] + 6)  # simulated drift

report = detect_drift(train, prod)
drifted = report.drift_ranking.query("delta_aic < 0")
print(drifted.round(1).to_string(index=False))
```

```text title="Output"
     variable  delta_aic
     duration     -339.1
          age      -16.5
credit_amount       -6.6
```

!!! warning "Filter on `delta_aic < 0`"

    `drift_ranking` lists every column, with the strongest evidence of drift first.
    A value of zero or more means that there is **no** evidence of drift.

    Before version 1.1.0 the order was by the absolute value of ΔAIC, which put
    columns without evidence near the top.

## See what changed

```python
comparison = compare_cohorts(train, prod)
shift = comparison.distributions["duration"]
print(shift.round(2).to_string(index=False))
```

```text title="Output"
       value  prop_a  prop_b  diff
       < 9.5    0.15    0.00  0.15
 [9.5, 13.5]    0.26    0.08  0.18
[13.5, 15.5]    0.05    0.06 -0.00
[15.5, 16.5]    0.00    0.02 -0.02
[16.5, 18.5]    0.12    0.15 -0.03
[18.5, 21.5]    0.03    0.09 -0.06
  [21.5, 25]    0.16    0.11  0.05
  [25, 26.5]    0.00    0.01 -0.01
  [26.5, 29]    0.02    0.04 -0.02
    [29, 35]    0.04    0.23 -0.19
  [35, 40.5]    0.09    0.05  0.04
[40.5, 46.5]    0.02    0.09 -0.07
[46.5, 49.5]    0.05    0.01  0.04
  [49.5, 57]    0.00    0.06 -0.05
    [57, 63]    0.01    0.00  0.01
       >= 63    0.00    0.02 -0.02
```

`prop_a` is the share of training rows in each bin, and `prop_b` the share of production rows. Both use the same bins.

`comparison.to_html("drift.html")` writes the full comparison as a self-contained page. It needs the `plotly` extra.

## Track the error rate as well

Drift does not always harm a model. If you have labels for production, pass them with the predictions to get the error rate:

```python
import numpy as np

y_true = np.array(["good", "bad"] * 250)
y_pred = np.array(["good"] * 500)
report = detect_drift(train, prod, y_true=y_true, y_pred=y_pred)
print(report.error_rate_prod)
```

```text title="Output"
0.5
```

## Set a threshold

ΔAIC grows with the number of rows, so with enough rows a harmless difference also falls below zero. For an alert, combine it with the size of the change:

```python
alerts = comparison.summary.query("delta_aic < 0 and max_abs_diff > 0.1")
print(alerts["variable"].tolist())
```

```text title="Output"
['duration']
```

`max_abs_diff` is the largest difference between the two shares in any one bin or category.
