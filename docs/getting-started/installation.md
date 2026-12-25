# Installation

```bash
pip install pycatdap
```

pycatdap supports Python 3.10 to 3.13. It needs only NumPy 1.24 or later and pandas 2.2.1 or later.

## Optional extras

| Command | Adds | Needed for |
|---|---|---|
| `pip install "pycatdap[plot]"` | matplotlib, statsmodels | static figures |
| `pip install "pycatdap[plotly]"` | Plotly, Jinja2 | interactive figures, `to_html()` |
| `pip install "pycatdap[data]"` | scikit-learn | the `fetch_*` datasets, which download data |
| `pip install "pycatdap[all]"` | all of the above | |
| `pip install "pycatdap[tutorial]"` | seaborn | no page of this site; kept for existing installations |

SciPy is used when it is installed. The results are the same without it.

pysubgroup is not an extra. See [pysubgroup interoperability](../how-to/pysubgroup.md).

## Check the installation

```python
import pycatdap

print(pycatdap.__version__)
```

## Install from source

```bash
git clone https://github.com/nbx-liz/pycatdap.git
cd pycatdap
uv sync --all-groups
```

[Contributing](../project/contributing.md) describes the development workflow (in Japanese).
