# Compare the errors of two models

Two models can have similar accuracy and still fail on different rows. This guide compares where each model fails.

`error_analysis` needs only the data, the true values and the predictions, so the models can come from any library. The two rules below stand in for real models.

```python
import numpy as np
import pycatdap

df = pycatdap.datasets.load_german_credit()
y_true = df["class"]
X = df.drop(columns="class")

no_funds = X["checking_status"].isin(["<0", "0<=X<200"])
pred_a = np.where(no_funds & (X["duration"] > 24), "bad", "good")
pred_b = np.where((X["checking_status"] == "<0") | (X["duration"] > 36), "bad", "good")

models = {"A": pred_a, "B": pred_b}
results = {
    name: pycatdap.error_analysis(X, y_true, pred, positive="bad")
    for name, pred in models.items()
}
for name, r in results.items():
    print(name, "accuracy:", round(r.n_correct / r.n_rows, 3))
```

```text title="Output"
A accuracy: 0.728
B accuracy: 0.685
```

The bundled data keeps the level names of the original file, and many of them are wrong. In `checking_status`, `<0` means "no checking account" and `0<=X<200` means "below 0 DM". See the notes of [`load_german_credit`](../reference/datasets.md).

## Compare the kinds of error

```python
for name, r in results.items():
    print(name, r.confusion["count"].to_dict())
```

```text title="Output"
A {'TP': 86, 'FP': 58, 'FN': 214, 'TN': 642}
B {'TP': 160, 'FP': 175, 'FN': 140, 'TN': 525}
```

Model A misses more bad credits (`FN`). Model B rejects more good ones (`FP`). Which is worse depends on the cost of each error, not on accuracy.

## Compare the variables linked to the errors

The ranking orders the variables by how strongly they relate to the type of outcome.

```python
for name, r in results.items():
    top = r.feature_ranking.head(3)
    print(name, dict(zip(top["variable"], top["delta_aic"].round(0).astype(int))))
```

```text title="Output"
A {'duration': -528, 'checking_status': -269, 'credit_amount': -221}
B {'checking_status': -918, 'duration': -226, 'credit_amount': -89}
```

A variable that the model itself uses is expected to rank high here, because the type of outcome (`TP`, `FP`, `FN`, `TN`) depends on the prediction. To see only where the model is wrong, use slices.

## Compare the worst slices

```python
from pycatdap.error import discover_error_slices

for name, pred in models.items():
    found = discover_error_slices(X, y_true, pred, max_vars=2, top_k=2, min_support=50)
    print(f"{name}: overall error rate {found.base_error_rate:.0%}")
    for s in found.slices:
        print(f"   {s.error_metric:.0%} of {s.size} rows: {s.description}")
```

```text title="Output"
A: overall error rate 27%
   44% of 160 rows: checking_status = <0 × credit_history = existing paid
   34% of 146 rows: checking_status = 0<=X<200 × credit_history = existing paid
B: overall error rate 32%
   52% of 188 rows: checking_status = <0 × duration ∈ [8.5, 27.5]
   34% of 174 rows: checking_status = 0<=X<200 × duration ∈ [8.5, 27.5]
```

## Test one model against the other

Label each row by which model is right, then ask what separates the labels:

```python
a_ok = pred_a == y_true.to_numpy()
b_ok = pred_b == y_true.to_numpy()
winner = np.select([a_ok & ~b_ok, ~a_ok & b_ok], ["only A", "only B"], "same")
comparison = pycatdap.target_analysis(X.assign(winner=winner), response="winner")
print(comparison.ranking.head(3)[["variable", "delta_aic"]].round(0).to_string(index=False))
```

```text title="Output"
       variable  delta_aic
checking_status     -451.0
  credit_amount      -39.0
       duration      -18.0
```

The top variables show where a choice between the models matters.

## Related pages

- [Find the slices where a model fails](find-error-slices.md)
- [Use pycatdap with scikit-learn](scikit-learn.md)
