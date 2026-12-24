# pycatdap

<!-- snippet: requires=plotly,jinja2 -->

**Find out which variables matter, and where a model fails, with one criterion: AIC.**

pycatdap is a Python implementation of CATDAP (CATegorical Data Analysis Program), the method that Katsura and Sakamoto published at the Institute of Statistical Mathematics in 1980. It adds data profiling and error analysis for machine learning models.

```bash
pip install "pycatdap[plotly]"
```

## At a glance

=== "Rank variables"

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

=== "Create a report"

    ```python
    import pycatdap

    df = pycatdap.datasets.load_titanic()
    pycatdap.profile(df, response="Survived").to_html("titanic.html")
    ```

=== "Analyse model errors"

    ```python
    import numpy as np
    import pycatdap

    df = pycatdap.datasets.load_titanic()
    y_pred = np.where(df["Sex"] == "Female", "Yes", "No")  # your model here
    result = pycatdap.error_analysis(df.drop(columns="Survived"), df["Survived"], y_pred)
    print(result.n_incorrect, "errors in", result.n_rows, "rows")
    ```

    ```text title="Output"
    493 errors in 2201 rows
    ```

=== "Classic CATDAP"

    ```python
    import pycatdap

    df = pycatdap.datasets.load_titanic()
    print(pycatdap.catdap1(df, response_names=["Survived"]).aic_order["Survived"])
    ```

    ```text title="Output"
    ['Sex', 'Class', 'Age']
    ```

A ΔAIC below zero means that the variable helps to explain the response. More negative is better. [Interpret ΔAIC values](how-to/interpret-delta-aic.md) explains the details.

## Find your way

- **[Getting started](getting-started/installation.md)**: install pycatdap and run a first analysis.
- **[Tutorials](tutorials/index.md)**: complete analyses in notebooks.
- **[How-to guides](how-to/index.md)**: short recipes for one task.
- **[API reference](reference/index.md)**: every public function and class.
- **[Explanation](explanation/index.md)**: the statistics and the design.
- **[FAQ](faq.md)**: short answers to common questions.

## Why AIC

Cramér's V and mutual information tend to grow when a column has more categories. AIC charges for every extra parameter, so columns with different numbers of categories can be compared directly, and so can different ways to bin a numeric column. [AIC foundations](explanation/aic-foundations.md) gives the formulas.

## Citation

Cite the software with [`CITATION.cff`](https://github.com/nbx-liz/pycatdap/blob/main/CITATION.cff), and the original method with the [references](explanation/aic-foundations.md#references).
