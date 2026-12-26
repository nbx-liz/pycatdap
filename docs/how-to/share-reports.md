# Share results as HTML or JSON

<!-- snippet: requires=plotly,jinja2 -->

Result objects can be written as a self-contained HTML page or converted for a web application.

## Write an HTML report

This needs the `plotly` extra (`pip install "pycatdap[plotly]"`).

```python
from pathlib import Path

import pycatdap

df = pycatdap.datasets.load_titanic()
report = pycatdap.profile(df, response="Survived")
report.to_html("titanic.html")
print(Path("titanic.html").stat().st_size > 0)
```

```text title="Output"
True
```

The page contains its own scripts and opens without a network connection. Called without a path, `to_html()` returns the HTML as a string.

These results have `to_html`: `profile`, `describe`, `quality_report`, `target_summary`, `target_analysis`, `error_analysis`, `compare_cohorts` and suite results.

Send [Read a report](read-reports.md) along with it if the reader does not know pycatdap.

!!! warning "Reports contain your data"

    A report shows column names, category labels and counts. Check it before you
    send it to someone who may not see the source data.

## Return JSON from an API

`to_dict()` returns plain Python values. `to_plotly_json()` returns figure specifications for a Plotly renderer such as `react-plotly.js`. A result with several figures returns them by name.

```python
import json

analysis = pycatdap.target_analysis(df, response="Survived")
payload = json.dumps(analysis.to_dict())
figures = analysis.to_plotly_json()
print(sorted(figures), "|", sorted(figures["ranking"]))
```

```text title="Output"
['ranking', 'top_summaries'] | ['data', 'layout']
```

## Save a figure

```python
ax = pycatdap.plot_target(df, target="Survived", explanatory="Class")
ax.figure.savefig("class.png", dpi=150)

figure = pycatdap.plot_target(
    df, target="Survived", explanatory="Class", backend="plotly"
)
figure.write_html("class.html", include_plotlyjs="cdn")
```

`include_plotlyjs="cdn"` keeps the file small but loads Plotly from the network. Leave it out for a file that works offline.
