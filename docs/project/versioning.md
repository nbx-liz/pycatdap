# Versioning and deprecations

pycatdap follows [Semantic Versioning](https://semver.org/) from version 1.0.0.

## What is public

The public API is every name in `__all__` of these modules:

`pycatdap`, `pycatdap.datasets`, `pycatdap.error`, `pycatdap.measures`, `pycatdap.plot`, `pycatdap.plot.matplotlib`, `pycatdap.plot.plotly`, `pycatdap.suite`

The [API reference](../reference/index.md) lists all of them. A path or name that starts with `_` is private and can change in any release.

## What each release can change

| Release | Can contain |
|---|---|
| Major (2.0.0) | Removal or renaming of public names, changes of default values |
| Minor (1.1.0) | New functions, new keyword-only arguments, new fields on result objects, new keys in `to_dict()`, deprecations, end of support for an old Python version, a higher minimum version of a dependency |
| Patch (1.0.1) | Bug fixes |

A public name is removed only after at least one minor release in which it emits a `DeprecationWarning`.

## What is not covered

These can change in any release:

- the bin boundaries that pycatdap chooses for a numeric column, and the ΔAIC that follows from them
- the layout and style of figures and HTML reports
- the wording of messages

A correction to an AIC calculation is a bug fix. The changelog states its effect on the numbers.

If you need the same bins in every release, pass `bins=` with explicit boundaries, or pin the version.

## Deprecated

| Name | Deprecated in | Removed in | Use instead |
|---|---|---|---|
| `pycatdap.plotting` | 1.0.0 | 2.0.0 at the earliest | `pycatdap.plot.matplotlib` |
| Keyword arguments that a plot function ignores (`FutureWarning`) | 1.3.0 | 2.0.0 (`TypeError`) | Remove the argument from the call |

## Supported versions

Fixes go into the latest release. See the [security policy](https://github.com/nbx-liz/pycatdap/blob/main/SECURITY.md) for security reports.
