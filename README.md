# pycatdap

[![PyPI version](https://img.shields.io/pypi/v/pycatdap.svg)](https://pypi.org/project/pycatdap/)
[![Python versions](https://img.shields.io/pypi/pyversions/pycatdap.svg)](https://pypi.org/project/pycatdap/)
[![CI](https://github.com/nbx-liz/pycatdap/actions/workflows/ci.yml/badge.svg)](https://github.com/nbx-liz/pycatdap/actions/workflows/ci.yml)
[![Docs](https://github.com/nbx-liz/pycatdap/actions/workflows/docs.yml/badge.svg)](https://nbx-liz.github.io/pycatdap/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/nbx-liz/pycatdap/blob/main/LICENSE)

<!-- snippet: requires=plotly,jinja2 -->

**Find out which variables matter, and where a model fails, with one criterion: AIC.**

pycatdap is a Python implementation of CATDAP (CATegorical Data Analysis Program), the method that Katsura and Sakamoto published at the Institute of Statistical Mathematics in 1980. It adds data profiling and error analysis for machine learning models.

**Documentation**: <https://nbx-liz.github.io/pycatdap/>

## What it does

- **Ranks variables.** ΔAIC weighs how well a variable explains the response against the number of parameters it needs. Below zero means that the variable helps.
- **Bins numeric columns.** Bin boundaries come from the data and the response, not from equal widths or quantiles.
- **Finds the best combination.** CATDAP-02 searches sets of explanatory variables, not only single ones.
- **Explains model errors.** You pass the true values and the predictions, so it works with any library.

It needs only NumPy and pandas. Plots and HTML reports are optional extras.

## Installation

```bash
pip install pycatdap                  # calculations only
pip install "pycatdap[plot]"          # + matplotlib figures
pip install "pycatdap[plotly]"        # + interactive figures and HTML reports
```

pycatdap supports Python 3.10 to 3.13.

## Rank variables

```python
import pycatdap

df = pycatdap.datasets.load_titanic()
result = pycatdap.target_analysis(df, response="Survived")
print(result.ranking[["variable", "delta_aic"]].round(1).to_string(index=False))
```

```text title="Output"
variable  delta_aic
     Sex     -432.5
   Class     -174.9
     Age      -17.6
```

## Find the best combination of variables

```python
heart = pycatdap.datasets.load_heart_disease()
numeric = {"age", "trestbps", "chol", "thalach", "oldpeak"}
result = pycatdap.catdap2(
    heart,
    pool=[1 if column in numeric else 2 for column in heart.columns],
    response_name="target",
    nvar=6,  # search among the six best single variables
)
best = sorted(result.subsets, key=lambda subset: subset.aic)
for subset in best[:3]:
    print(f"{subset.aic:.1f}  {', '.join(subset.variables)}")
```

```text title="Output"
-141.8  thal, cp, ca
-137.4  thal, ca, exang
-130.2  thal, ca
```

## Create a report

```python
report = pycatdap.profile(df, response="Survived")
report.to_html("titanic.html")  # self-contained page; report.show() in Jupyter
```

## Find where a model fails

```python
import numpy as np

credit = pycatdap.datasets.load_german_credit()
X, y_true = credit.drop(columns="class"), credit["class"]
y_pred = np.where(X["checking_status"] == "<0", "bad", "good")  # your model here

found = pycatdap.error.discover_error_slices(X, y_true, y_pred, max_vars=2, top_k=2)
print(f"overall error rate: {found.base_error_rate:.0%}")
for s in found.slices:
    print(f"{s.error_metric:.0%} of {s.size} rows: {s.description}")
```

```text title="Output"
overall error rate: 30%
73% of 67 rows: checking_status = <0 × credit_history = critical/other existing credit
49% of 160 rows: checking_status = <0 × credit_history = existing paid
```

Many level names in this dataset are wrong: `<0` really means "no checking account". The notes of [`load_german_credit`](https://nbx-liz.github.io/pycatdap/reference/datasets/) explain this.

`pycatdap.error_analysis(X, y_true, y_pred)` gives a full report with the confusion matrix, residuals and calibration.

## Where to go next

| I want to | Read |
|---|---|
| start with a small example | [Quickstart](https://nbx-liz.github.io/pycatdap/getting-started/quickstart/) |
| work through a complete analysis | [Tutorials](https://nbx-liz.github.io/pycatdap/tutorials/) |
| solve one task, such as drift detection or CI checks | [How-to guides](https://nbx-liz.github.io/pycatdap/how-to/) |
| look up a function | [API reference](https://nbx-liz.github.io/pycatdap/reference/) |
| understand the statistics | [AIC foundations](https://nbx-liz.github.io/pycatdap/explanation/aic-foundations/) |
| move from 0.14 to 1.0 | [Upgrading to 1.0](https://nbx-liz.github.io/pycatdap/project/upgrading-to-1.0/) |

## How it compares

| Tool | Use it for | pycatdap differs in |
|---|---|---|
| ydata-profiling | a broad overview of a dataset | ranking by AIC against a response |
| DivExplorer, pysubgroup | subgroup discovery with many measures | AIC-based bins and measure; it can [export to DivExplorer](https://nbx-liz.github.io/pycatdap/interop/divexplorer/) and [serve pysubgroup](https://nbx-liz.github.io/pycatdap/interop/pysubgroup/) |
| R `catdap` | the original program | Python API and model error analysis; the AIC values [match those of R](https://nbx-liz.github.io/pycatdap/faq/) for the same bins |

## Stability

pycatdap follows Semantic Versioning. [Versioning and deprecations](https://nbx-liz.github.io/pycatdap/project/versioning/) defines the public API and lists what is deprecated. The [changelog](https://github.com/nbx-liz/pycatdap/blob/main/CHANGELOG.md) records every release (in Japanese).

## Contributing

Bug reports and questions are welcome in [GitHub issues](https://github.com/nbx-liz/pycatdap/issues). To work on the code:

```bash
git clone https://github.com/nbx-liz/pycatdap.git
cd pycatdap
uv sync --all-groups
make ci
```

See [CONTRIBUTING.md](https://github.com/nbx-liz/pycatdap/blob/main/CONTRIBUTING.md) for the workflow. The specification ([BLUEPRINT.md](https://github.com/nbx-liz/pycatdap/blob/main/BLUEPRINT.md)) and the design decisions ([HISTORY.md](https://github.com/nbx-liz/pycatdap/blob/main/HISTORY.md)) are in Japanese.

## Citation

Cite the software with [`CITATION.cff`](https://github.com/nbx-liz/pycatdap/blob/main/CITATION.cff), and the original method as:

```bibtex
@techreport{katsura1980catdap,
  title       = {CATDAP, A Categorical Data Analysis Program Package},
  author      = {Katsura, Koichi and Sakamoto, Yosiyuki},
  institution = {The Institute of Statistical Mathematics},
  type        = {Computer Science Monographs},
  number      = {14},
  year        = {1980}
}
```

## License

[MIT](https://github.com/nbx-liz/pycatdap/blob/main/LICENSE)
