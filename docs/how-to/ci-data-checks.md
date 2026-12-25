# Check data quality in CI

Use a suite to stop a pipeline when the data no longer meets your expectations.

## Run the default checks

```python
import pycatdap

df = pycatdap.datasets.load_titanic()
result = pycatdap.suite.AICIndependenceSuite(df, response="Survived").run()
print(result.summary())
assert result.passed, result.summary()
```

```text title="Output"
AICIndependenceSuite: all 4 checks passed (2201 rows × 4 cols)
```

The default suite has four checks:

| Check | Fails when | Severity |
|---|---|---|
| `ConstantColumnCheck` | a column has one value or none | warning |
| `HighCardinalityCheck` | a column has more than 50 values and they are more than 50% of the rows | info |
| `IndependenceCheck` | a column does not inform the response (ΔAIC above 0) | warning |
| `PoolingSuggestionCheck` | a numeric column gains more than 5 from automatic bins compared with 4 equal-width bins | info |

`passed` is `False` only when a check of severity `warning` fails. A failed `info` check is advice: it appears in `failures` and in the summary, but it does not block.

## Scan the data without a response

`quality_report` looks at each column on its own: missing values, constant columns, identifiers and columns with too many categories. It is fast, and `quality_thresholds` changes the limits.

```python
penguins = pycatdap.datasets.load_penguins()
print(pycatdap.quality_report(penguins).passed)

strict = pycatdap.quality_report(penguins, quality_thresholds={"high_missing": 0.02})
print(strict.passed)
for kind, warnings in strict.by_kind().items():
    print(kind, [warning.column for warning in warnings])
```

```text title="Output"
True
False
high_missing ['sex']
```

By default, a column fails when more than half of its values are missing. `by_kind()` groups the warnings by their cause. `profile` accepts the same argument.

## Choose the checks and limits

```python
from pycatdap.suite import (
    AICIndependenceSuite,
    ConstantColumnCheck,
    HighCardinalityCheck,
)

credit = pycatdap.datasets.load_german_credit()
checks = [ConstantColumnCheck(), HighCardinalityCheck(max_categories=1000)]
result = AICIndependenceSuite(credit, checks=checks).run()
print(result.passed, len(result.failures))
```

```text title="Output"
True 0
```

## Write your own check

A check is any object with a `name` and a `run` method that returns a `CheckResult`. Use the severity `warning` for a check that must block:

```python
from dataclasses import dataclass

from pycatdap.suite import CheckResult


@dataclass(frozen=True)
class MinimumRowsCheck:
    minimum: int
    name: str = "MinimumRowsCheck"

    def run(self, df, *, response=None):
        return CheckResult(
            name=self.name,
            passed=len(df) >= self.minimum,
            severity="warning",
            message=f"{len(df)} rows, at least {self.minimum} expected",
            metric=float(len(df)),
            affected_columns=(),
        )


result = AICIndependenceSuite(credit, checks=[MinimumRowsCheck(5000)]).run()
print(result.passed, "|", result.failures[0].message)
```

```text title="Output"
False | 1000 rows, at least 5000 expected
```

## Run it with pytest

```python
def test_training_data():
    df = pycatdap.datasets.load_titanic()  # replace with your own loader
    result = AICIndependenceSuite(df, response="Survived").run()
    assert result.passed, result.summary()


test_training_data()
```

`result.to_html("suite.html")` writes a report that you can keep as a build artifact, and `result.to_dict()` gives JSON-ready values.
