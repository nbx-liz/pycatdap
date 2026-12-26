# Analyse several classes or numeric predictions

`error_analysis` works for two classes, several classes and numbers. This guide shows what differs when the model does more than answer yes or no, and which functions answer the questions that remain.

`error_analysis` finds out the kind of task from the values. Class labels stored as numbers can look like a numeric prediction, so state the kind with `task="classification"` or `task="regression"` if there is any doubt.

## Several classes

The example uses a rule in place of a model. It calls every penguin with a short bill `Adelie` and separates the others by the length of the flipper.

```python
import numpy as np
import pandas as pd

import pycatdap
from pycatdap import error

penguins = pycatdap.datasets.load_penguins().dropna()
penguins = penguins[penguins["sex"] != "_"].reset_index(drop=True)  # one odd row
truth = penguins["species"]
guess = pd.Series(
    np.select(
        [penguins["culmen_length_mm"] < 43, penguins["flipper_length_mm"] < 205],
        ["Adelie", "Chinstrap"],
        "Gentoo",
    )
)
features = penguins.drop(columns="species")
result = pycatdap.error_analysis(features, truth, guess, task="classification")
print("label:", result.label_kind)
print("wrong:", result.n_incorrect, "of", result.n_rows)
```

```text title="Output"
label: error_label
wrong: 28 of 333
```

With more than two classes, the label is `correct` or `incorrect`. It does not say which class was missed.

### See which classes are confused

```python
print(pd.crosstab(truth, guess, colnames=["guess"]).to_string())
```

```text title="Output"
guess      Adelie  Chinstrap  Gentoo
species
Adelie        138          7       1
Chinstrap       4         56       8
Gentoo          7          1     111
```

`error.plot_confusion(truth, guess)` draws this table. With `normalize="true"`, the figure shows the share of each true class instead of the counts. The figures on this page need `pip install "pycatdap[plot]"`.

### Analyse one class at a time

`multiclass_confusion_label` gives one label per class. For each class, it treats that class as positive and all others as negative. It covers the classes that occur in the truth. If the model knows more classes, name them all with `classes`.

```python
labels = error.multiclass_confusion_label(truth, guess)
for name, label in labels.items():
    print(f"{name:10}", label.value_counts().sort_index().to_dict())
```

```text title="Output"
Adelie     {'TP': 138, 'FP': 11, 'FN': 8, 'TN': 176}
Chinstrap  {'TP': 56, 'FP': 8, 'FN': 12, 'TN': 257}
Gentoo     {'TP': 111, 'FP': 9, 'FN': 8, 'TN': 205}
```

Each label works as a response. This asks what separates the missed `Adelie` penguins from the recognised ones:

```python
is_adelie = truth == "Adelie"
adelie = features[is_adelie].assign(outcome=labels["Adelie"][is_adelie].astype(str))
ranking = pycatdap.target_analysis(adelie, response="outcome").ranking
print(ranking.head(3)[["variable", "delta_aic"]].round(1).to_string(index=False))
```

```text title="Output"
         variable  delta_aic
 culmen_length_mm      -60.0
flipper_length_mm      -19.0
      body_mass_g      -17.1
```

All three columns are numeric and got automatic bins, which makes values like these [look better than they are](interpret-delta-aic.md#allow-for-optimised-bins). The bill (`culmen`) is far ahead of the others, because the rule uses its length. Restrict the rows to one true class, as here. Otherwise the ranking also contains everything that separates the species from each other.

### Check the probabilities of each class

Pass one column of probabilities per class, and name the classes in the order of the columns.

```python
rng = np.random.default_rng(0)
classes = ["Adelie", "Chinstrap", "Gentoo"]
scores = np.stack([(guess == c).to_numpy() * 2.0 for c in classes], axis=1)
scores += rng.normal(0, 0.5, scores.shape)
probabilities = np.exp(scores) / np.exp(scores).sum(axis=1, keepdims=True)

tables = error.multiclass_calibration_table(
    truth, probabilities, classes=classes, strategy="quantile", n_bins=3
)
print(tables["Gentoo"][["n", "prob_pred", "prob_true"]].round(2).to_string(index=False))
overall = error.multiclass_expected_calibration_error(
    truth, probabilities, classes=classes, strategy="equal_width"
)
print("expected calibration error:", round(overall, 3))
```

```text title="Output"
  n  prob_pred  prob_true
111       0.07       0.03
111       0.21       0.11
111       0.79       0.94
expected calibration error: 0.102
```

`prob_pred` is the mean predicted probability in a bin, and `prob_true` the share of rows that really belong to the class. These probabilities are too cautious: the highest group is right more often than it claims, and the lower ones are right less often. The single number is the mean over the classes, so a rare class counts as much as a common one. `multiclass_calibration_curve` draws one curve per class.

!!! warning "The order of the columns"

    Without `classes`, the columns are taken in sorted order of the labels. A wrong order gives wrong numbers without an error. For a scikit-learn model, pass `classes=list(model.classes_)`.

## Numeric predictions

The error is the residual: the true value minus the prediction. A positive residual means that the prediction was too low. The example predicts the body mass from the flipper length alone.

```python
mass = penguins["body_mass_g"]
length = penguins["flipper_length_mm"]
slope, start = np.polyfit(length, mass, 1)
predicted = slope * length + start
features = penguins.drop(columns="body_mass_g")

result = pycatdap.error_analysis(features, mass, predicted, task="regression")
print("mean absolute error:", round(result.mae), "g")
ranking = result.feature_ranking.head(3)
print(ranking[["variable", "delta_aic"]].round(1).to_string(index=False))
```

```text title="Output"
mean absolute error: 312 g
         variable  delta_aic
              sex      -45.1
flipper_length_mm      -37.8
  culmen_depth_mm      -34.3
```

### Find where the predictions are too high or too low

The ranking names the columns. The mean residual per group gives the direction:

```python
by_sex = pycatdap.target_summary(
    features.assign(residual=mass - predicted), target="residual", explanatory="sex"
)
print(by_sex.bin_stats.round(0).to_string())
```

```text title="Output"
        count  target_mean  target_std
bin
MALE      168        161.0       396.0
FEMALE    165       -164.0       312.0
```

The model has no information about the sex, so it predicts too little for the males and too much for the females. `residual_by_category` draws the groups as box plots.

### Find where the errors are large in either direction

A group can have a mean residual of zero and still have large errors. Use the size of the error as the response:

```python
sized = features.assign(error_size=(mass - predicted).abs())
ranking = pycatdap.target_analysis(sized, response="error_size").ranking
print(ranking.head(3)[["variable", "delta_aic"]].round(1).to_string(index=False))
```

```text title="Output"
variable  delta_aic
     sex        0.5
 species        4.9
  island        9.0
```

No column is below zero. The mean error does differ a little between the groups, but not enough to justify the extra parameters. `abs_residual_pool` sorts the sizes into bins if you need a label instead of a number, and [`discover_error_slices`](find-error-slices.md#regression-models) searches groups defined by several columns.

### Check whether the level is right

Sort the predictions, cut them at their quartiles and compare the means. Equal predictions stay together, so the groups differ a little in size:

```python
table = error.regression_calibration_table(mass, predicted, n_quantiles=4)
print(table[["n", "pred_mean", "actual_mean", "ci_low", "ci_high"]].round(0).to_string(index=False))
gap = error.regression_calibration_error(mass, predicted, n_quantiles=4)
print("mean gap:", round(gap), "g")
```

```text title="Output"
   n  pred_mean  actual_mean  ci_low  ci_high
74.0     3376.0       3476.0  3392.0   3559.0
87.0     3792.0       3740.0  3653.0   3826.0
85.0     4375.0       4234.0  4135.0   4333.0
87.0     5165.0       5270.0  5181.0   5360.0
mean gap: 99 g
```

`ci_low` and `ci_high` are an approximate 95 % confidence interval for the actual mean. If it leaves out `pred_mean`, that is a sign that the predictions of the group are off. Here that is the case for the lightest, the third and the heaviest group. The predictions are too low at both ends and too high in between, which suggests that a straight line does not fit. The line was fitted to the same penguins. Use rows that the model has not seen to judge how it does on new data. `regression_calibration_curve` draws the table.

## Which function for which question

| Question | Two classes | Several classes | Numbers |
|---|---|---|---|
| Which columns go with the errors? | `error_analysis` | `error_analysis` | `error_analysis` |
| What kind of error is each row? | `confusion_label` | `multiclass_confusion_label` | `residual_label`, `abs_residual_pool` |
| What do the errors look like? | `plot_confusion` | `plot_confusion` | `residual_plot`, `residual_by_category` |
| Can the values be trusted? | `calibration_table` | `multiclass_calibration_table` | `regression_calibration_table` |
| In which groups do errors concentrate? | `discover_error_slices` | `discover_error_slices` | `discover_error_slices` |

All functions except `error_analysis` are in `pycatdap.error`.

## Related pages

- [Model errors](../tutorials/model-errors.ipynb) introduces the analysis step by step.
- [Use pycatdap with scikit-learn](scikit-learn.md)
- [`error` reference](../reference/error.md)
