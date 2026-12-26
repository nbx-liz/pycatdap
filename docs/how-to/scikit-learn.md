# Use pycatdap with scikit-learn

<!-- snippet: requires=sklearn -->

pycatdap does not provide scikit-learn estimators. It fits around a pipeline in two places: choosing features before training, and analysing errors afterwards.

This page needs scikit-learn (`pip install scikit-learn`).

## Choose features on the training data

Rank the features on the training split only. A ranking on all rows would leak information from the test split.

```python
import pycatdap
from sklearn.model_selection import train_test_split

df = pycatdap.datasets.load_heart_disease()
train, test = train_test_split(
    df, test_size=0.4, random_state=0, stratify=df["target"]
)
ranking = pycatdap.target_analysis(train, response="target").ranking
selected = ranking.loc[ranking["delta_aic"] < 0, "variable"].tolist()
print(len(selected), "of", len(df.columns) - 1, "features kept")
```

`delta_aic < 0` keeps the features that pay for their own parameters. Each feature is judged alone, so two copies of the same information both stay.

## Train and predict

```python
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(train[selected], train["target"])
y_pred = model.predict(test[selected])
y_proba = model.predict_proba(test[selected])[:, 1]
```

## Analyse the errors on the test data

```python
errors = pycatdap.error_analysis(
    test.drop(columns="target"),
    y_true=test["target"].to_numpy(),
    y_pred=y_pred,
    y_proba=y_proba,
    task="classification",
)
print(errors.n_incorrect, "errors in", errors.n_rows, "rows")
print(errors.feature_ranking.head(3))
```

Pass all columns, including those the model does not use. A column the model ignores and that still relates to the errors is a candidate for a new feature.

## Check the probabilities

```python
from pycatdap.error import calibration_table, expected_calibration_error

y_true = test["target"].to_numpy()
print(calibration_table(y_true, y_proba))
print("ECE:", round(expected_calibration_error(y_true, y_proba), 3))
```

For more than two classes, use `multiclass_calibration_table` and pass `classes=model.classes_.tolist()`, so that the columns of `predict_proba` match the labels.

## Use the bins as a transformer

To feed AIC-based bins into a pipeline, take the boundaries from the training split and apply them with `pandas.cut`:

```python
import numpy as np
import pandas as pd
from sklearn.preprocessing import FunctionTransformer

fitted = pycatdap.target_summary(train, target="target", explanatory="thalach")
edges = [-np.inf, *fitted.intervals, np.inf]
binner = FunctionTransformer(lambda X: X.apply(pd.cut, bins=edges, labels=False))
print(binner.fit_transform(test[["thalach"]]).nunique().item() <= len(edges) - 1)
```

## Practise on larger data

pycatdap can download larger data sets through scikit-learn. The first call needs a network connection; later calls read the cache of scikit-learn. This example is not run when the site is built.

<!-- snippet: skip -->
```python
houses = pycatdap.datasets.fetch_california_housing()  # numeric response: MedHouseVal
income = pycatdap.datasets.fetch_adult_income()  # two classes: class
compas = pycatdap.datasets.fetch_compas()  # two classes: two_year_recid
```

Each call returns one table with the features and the response. The COMPAS data is for the study of fairness, not for a comparison of models: read its [notes](../reference/datasets.md) first. The same page lists the other data sets.
