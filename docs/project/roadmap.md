# Roadmap

The full development plan lives in **[PLAN.md](https://github.com/nbx-liz/pycatdap/blob/main/PLAN.md)** (Japanese).

This page provides an English summary.

## Vision

`pycatdap` evolves from a CATDAP Python port to a complete **AIC-based EDA and ML error analysis library**, differentiating itself with:

- AIC-driven variable relevance ranking
- AIC-optimal continuous binning
- Subset search (CATDAP-02) as the primary mechanism
- Model-agnostic ML error analysis

## Release milestones

All planned features for exploratory analysis and model error analysis have
shipped. Version 1.0.0 fixed the public API. Later versions correct errors and
extend the documentation. The [changelog](changelog.md) lists the changes that
wait for the next release under "Unreleased".

| Version | Theme | Status |
|---|---|---|
| v0.2.0 | Core CATDAP-01/02 | ✅ released |
| v0.3.0 | Plotly backend + univariate EDA | ✅ released |
| v0.4.0 | Bivariate EDA (heatmap, association) | ✅ released |
| v0.5.0 | `profile()` + HTML report | ✅ released |
| v0.6.0 | `target_analysis()` + quality suite + measures | ✅ released |
| v0.7.0 | Error labeling utilities + datasets | ✅ released |
| v0.8.0 | `error_analysis()` one-call + datasets | ✅ released |
| v0.9.0 | Classification / regression error visualization | ✅ released |
| v0.10.0 | Calibration with AIC binning | ✅ released |
| v0.11.0 | Slice discovery, cohort comparison, drift | ✅ released |
| v0.12.0 | LizyStudio integration enablement (Plotly JSON contracts) | ✅ released |
| v0.12.1 | `discover_error_slices` candidate cap (OOM guard) | ✅ released |
| v0.12.2 | Housekeeping: quality gates ([#34](https://github.com/nbx-liz/pycatdap/issues/34)), DivExplorer interop docs | ✅ released |
| v0.12.3 | R numerical cross-validation enabled ([#10](https://github.com/nbx-liz/pycatdap/issues/10), [#30](https://github.com/nbx-liz/pycatdap/issues/30)) | ✅ released |
| v0.13.0 | Datasets D5 ([#25](https://github.com/nbx-liz/pycatdap/issues/25)) + interop: pysubgroup AICMeasure ([#31](https://github.com/nbx-liz/pycatdap/issues/31)), DivExplorer schema ([#32](https://github.com/nbx-liz/pycatdap/issues/32)) | ✅ released |
| v0.14.0 | Performance benchmarks ([#29](https://github.com/nbx-liz/pycatdap/issues/29)), `optimal_binning` bin cap ([#164](https://github.com/nbx-liz/pycatdap/issues/164)), GPL data un-bundled ([#156](https://github.com/nbx-liz/pycatdap/issues/156), breaking) | ✅ released |
| v1.0.0 | Stable public API and [versioning policy](versioning.md), corrected automatic bins ([#185](https://github.com/nbx-liz/pycatdap/issues/185)), complete reference and how-to guides | ✅ released |
| v1.1.0 | Faster `optimal_binning`, meaning of `pool=0` ([#186](https://github.com/nbx-liz/pycatdap/issues/186)), order of `drift_ranking` ([#187](https://github.com/nbx-liz/pycatdap/issues/187)), pysubgroup 0.x and 2 (H-0030, [#195](https://github.com/nbx-liz/pycatdap/issues/195)), pandas 2.2.1 as the minimum (H-0031, [#213](https://github.com/nbx-liz/pycatdap/issues/213)) | ✅ released |
| v1.2.0 | Order of bins ([#242](https://github.com/nbx-liz/pycatdap/issues/242)), `base_aic` with a missing response ([#241](https://github.com/nbx-liz/pycatdap/issues/241)), precision of a numeric response ([#254](https://github.com/nbx-liz/pycatdap/issues/254)), restructured documentation ([#233](https://github.com/nbx-liz/pycatdap/issues/233)) with new guides ([#252](https://github.com/nbx-liz/pycatdap/issues/252)) | ✅ released |
| v1.3.0 | ΔAIC of a numeric response independent of the unit (H-0035, [#255](https://github.com/nbx-liz/pycatdap/issues/255)), warning about keyword arguments that a plot function ignores (H-0036, [#250](https://github.com/nbx-liz/pycatdap/issues/250)) | ✅ released |

## Cross-cutting themes

- **Datasets** — ✅ all shipped: [#22](https://github.com/nbx-liz/pycatdap/issues/22), [#23](https://github.com/nbx-liz/pycatdap/issues/23), [#24](https://github.com/nbx-liz/pycatdap/issues/24), [#25](https://github.com/nbx-liz/pycatdap/issues/25); [#47](https://github.com/nbx-liz/pycatdap/issues/47) JNcharacter won't-do (GPL)
- **Documentation** — ✅ all closed: [#26](https://github.com/nbx-liz/pycatdap/issues/26), [#27](https://github.com/nbx-liz/pycatdap/issues/27), [#28](https://github.com/nbx-liz/pycatdap/issues/28)
- **Quality** — ✅ all closed: quality gates [#34](https://github.com/nbx-liz/pycatdap/issues/34), benchmarks [#29](https://github.com/nbx-liz/pycatdap/issues/29), R-test CI promotion [#30](https://github.com/nbx-liz/pycatdap/issues/30)
- **Interop** — ✅ all closed: DivExplorer [#32](https://github.com/nbx-liz/pycatdap/issues/32), pysubgroup [#31](https://github.com/nbx-liz/pycatdap/issues/31)

## Open work

- The [issue tracker](https://github.com/nbx-liz/pycatdap/issues) lists known errors and proposals.
- The use of pycatdap inside LizyStudio is planned in [LizyStudio#579](https://github.com/nbx-liz/LizyStudio/issues/579).
