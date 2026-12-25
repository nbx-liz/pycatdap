# Architecture

This page shows how the parts of pycatdap fit together. Read it when you want to extend the package, contribute to it, or know what a one-call function runs. The full specification is [BLUEPRINT.md](https://github.com/nbx-liz/pycatdap/blob/main/BLUEPRINT.md) (Japanese).

## Modules

--8<-- "BLUEPRINT.md:diagram-modules"

An arrow means "imports". The diagram shows the main dependencies and leaves out `plot` and `datasets`.

- **One-call reports** combine several analyses into one result object.
- **Building blocks** answer one question each.
- **Private core** holds the numerical work. Names that start with an underscore are not part of the public API.

Only numpy and pandas are required. `plot` loads matplotlib or Plotly when you draw a figure, so every analysis runs without them. See [Installation](../getting-started/installation.md) for the extras.

## What `profile` runs

--8<-- "BLUEPRINT.md:diagram-profile"

Without a `response`, `profile` skips the search for variable combinations and the ΔAIC of each column.

## What error analysis runs

--8<-- "BLUEPRINT.md:diagram-error"

There are two independent entry points:

- `error_analysis` turns each prediction into a label and ranks the variables against that label, one variable at a time.
- `discover_error_slices` searches combinations of conditions. It drops a combination when it has too few rows. It does not drop one because of its ΔAIC, since adding a condition can improve the ΔAIC again.

## Connections to other tools

--8<-- "BLUEPRINT.md:diagram-boundaries"

The `fetch_*` functions download data through scikit-learn. The test suite compares the AIC values with those of R `catdap` 1.3.5.

## Extension points

| What you can add | How | Guide |
|---|---|---|
| An association measure | `pycatdap.measures.register(name, fn)`, then `measure=name` | [Use another measure](../how-to/custom-measure.md) |
| A data check | `AICIndependenceSuite(df, checks=[...])` with an object that has a `name` and a `run` method | [Check data in CI](../how-to/ci-data-checks.md) |

The plotting backends are fixed: matplotlib and Plotly.

## Result objects

The report results share the same four methods: `show()`, `to_html()`, `to_dict()` and `to_plotly_json()`. This holds for `describe`, `target_summary`, `target_analysis`, `profile`, `quality_report`, `error_analysis` and a suite run.

The other results have only some of them. For example, `catdap1` and `catdap2` results have `to_plotly_json()`, and `compare_cohorts` results have `to_dict()` and `to_html()`. The [API reference](../reference/index.md) lists the methods of each class.

The attributes of a result cannot be reassigned. The lists, dictionaries and tables inside it are ordinary Python objects, so copy them before you change them.

The analysis functions do not modify your DataFrame. A check that you write yourself receives the DataFrame itself and must not change it.

## See also

- [AIC foundations](aic-foundations.md)
- [Versioning](../project/versioning.md) for what stays compatible between releases
