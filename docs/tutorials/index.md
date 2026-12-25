# Tutorials

Work through these pages in order, or start with the question that you have. Every page runs on bundled or generated data.

1. **[Your first analysis](first-analysis.ipynb)**: Which facts about a person tell you most about survival on the Titanic? Look at the columns, compare them with the response, read ΔAIC and rank the variables.
2. **[Numeric columns and bins](numeric-columns.ipynb)**: How pycatdap turns measurements into bins, how to set your own, how to handle missing values, and what changes when the response is a number.
3. **[Combinations of variables](variable-combinations.ipynb)**: Find the variables that predict the response best together, keep the search small in a wide table, and avoid combinations that win by chance.
4. **[Associations between variables](associations.ipynb)**: Compare all pairs of columns at once, then look into one pair.

**Model errors and case study**

- **[ML error labelling](10-ml-error-labeling.ipynb)** — The ML-error building blocks: `error_label`, `confusion_label`, `residual_label`, and `abs_residual_pool` turn model predictions into CATDAP-ready categorical responses.
- **[One-call ML error analysis](11-ml-error-analysis-one-call.ipynb)** — The wrapper: `error_analysis(df, y_true, y_pred)` returns an `ErrorAnalysisResult` with ΔAIC feature ranking, single-variable slices, and confusion/residual summaries.
- **[ML error visualisation](12-ml-error-visualization.ipynb)** — The visualisation layer: `plot_confusion` / `plot_confusion_by_slice` / `confusion_aic` (classification) and `residual_plot` / `residual_by_category` / `residual_pool_plot` (regression), plus `ErrorAnalysisResult` delegation methods on both backends.
- **[ML calibration](13-ml-calibration.ipynb)** — The calibration toolkit: `calibration_curve` reliability diagram with **AIC-optimal probability binning** + Wilson CIs, `brier_score` / `expected_calibration_error` / `maximum_calibration_error`, and the `ErrorAnalysisResult.calibration_curve` delegation (binary classification). Requires `pycatdap[plot,plotly]`.
- **[ML slice discovery & drift](14-ml-slice-discovery-and-drift.ipynb)** — The subgroup toolkit: `discover_error_slices` finds multi-variable cohorts where model errors concentrate (support-pruned search, pluggable interestingness measure), plus `compare_cohorts` and `detect_drift` for distribution/relationship shifts between datasets.
- **[Case study: credit risk](15-credit-risk-case.ipynb)** — From a question to a checked conclusion on the bundled German Credit data: correct the level names, rank with `target_analysis`, separate signal from noise with shuffled outcomes and held-out rows, search combinations with `catdap2`, and test whether the choice is stable. Requires `pycatdap[plot]`.

For a single task, see the [how-to guides](../how-to/index.md).
