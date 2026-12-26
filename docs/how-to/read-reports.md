# Read a report

This guide explains the HTML reports of pycatdap to someone who did not run the analysis. It goes through each report in the order in which it is best read. [Share results](share-reports.md) shows how to create them, and the [glossary](../explanation/glossary.md) defines the terms.

## The one number to know: ΔAIC

Every ranking in the reports is sorted by ΔAIC. It says how much better the response can be predicted with a column than without it, after a charge for the added complexity.

- **Negative, shown in green**: the column helps. More negative means a stronger relation.
- **Positive, shown in red**: the data do not show that the column helps.

Three limits apply to every ranking:

- **Numeric columns look better than they are** if the response is a category. Their bins are chosen on the same data. A moderately negative value of a numeric column can be chance; see [how large the effect is](interpret-delta-aic.md#allow-for-optimised-bins).
- **The size depends on the number of rows.** The same relation gives about twice the ΔAIC on twice the rows. Compare values only within one report.
- **A relation is not a cause.** The report says which columns go together, not why.

## `profile`: what is in the data

1. **Overview**: rows, columns, missing cells and duplicate rows. Check first that the numbers match what you expect.
2. **Quality warnings**: columns to look at before any analysis. The section is missing if there are none.

    | Kind | Meaning |
    |---|---|
    | `high_missing` | more than half of the values are missing |
    | `constant` | the column has one value at most and carries no information |
    | `id_candidate` | every value of a text column is different, as in an identifier |
    | `high_cardinality` | more than 50 different values, in more than half of the rows |

3. **Variables**: one card per column with its type, missing values and basic statistics. If the report was made with a response, each card also shows the ΔAIC against it.
4. **Pairwise associations**: a coloured matrix. A cell answers this question: does the column of the matrix help to predict the row? The two directions differ, so the matrix is not symmetric.
5. **Top subsets**: the ranking against the response. Each entry is a single column.

## `target_analysis`: what goes with one response

1. **Response variable**: check the number of rows and of missing values.
2. **Ranking**: all columns, best first. `n_obs` is the number of rows that were used. Be careful when it is much smaller than the total, because the column then has many missing values.
3. **Top summaries**: tables for the best columns. Read them as described in [the next section](#the-tables-of-one-pair).

## The tables of one pair

`target_summary` and the summaries inside other reports show the same tables. The rows are the categories of the response, and the columns are the categories or bins of the other variable.

```python
import pycatdap

titanic = pycatdap.datasets.load_titanic()
summary = pycatdap.target_summary(titanic, target="Survived", explanatory="Class")
print(summary.counts.to_string())
print(summary.col_prop.round(2).to_string())
print(summary.pearson_residuals.round(1).to_string())
```

```text title="Output"
Class     1st  2nd  3rd  Crew
Survived
No        122  167  528   673
Yes       203  118  178   212
Class      1st   2nd   3rd  Crew
Survived
No        0.38  0.59  0.75  0.76
Yes       0.62  0.41  0.25  0.24
Class     1st  2nd  3rd  Crew
Survived
No       -6.6 -1.9  2.3   3.0
Yes       9.6  2.7 -3.3  -4.4
```

1. **Counts**: the number of rows in each cell. A share that comes from few rows is uncertain.
2. **Column proportions**: the answer to "how many of the first class survived?" The column adds up to 1. This is usually the table to quote: 62 % of the first class survived, but 24 % of the crew.
3. **Row proportions**: the answer to "how many of the survivors were in the first class?" The row adds up to 1. Do not mix up the two.
4. **Pearson residuals**: where the relation comes from. Above about 2, the cell has clearly more rows than it would have without a relation. Below −2, it has clearly fewer.

For a numeric response, one table gives the number of rows, the mean and the spread of the response in each bin.

## `error_analysis`: where a model is wrong

1. **Overview**: the share of correct predictions, or for numbers the mean absolute error (`MAE`) and the root mean square error (`RMSE`). `RMSE` is larger if a few errors are very large.
2. **Confusion**, for two classes only: how many predictions of each kind.

    | Label | Meaning |
    |---|---|
    | `TP` | positive, and predicted as positive |
    | `FP` | negative, but predicted as positive: a false alarm |
    | `FN` | positive, but predicted as negative: a miss |
    | `TN` | negative, and predicted as negative |

3. **Feature ranking**: the columns that go with the kind of outcome. A column can rank high because it is related to the truth and not to the errors. [Model errors](../tutorials/model-errors.ipynb) shows how to separate the two.
4. **Error slices**: single groups in which one kind of error is concentrated. `n_slice` is the size of the group, `n_error` the number of these errors in it, and `error_rate` their share. Look at the size before you act on a group.

For numeric predictions, the kinds of error are bins of the residual, from `bin_0` for predictions that are far too high to the last bin for predictions that are far too low.

## `compare_cohorts`: how two data sets differ

1. **Feature discriminativeness**: how well each column tells the two data sets apart. A negative value means that its distribution differs.
2. **Response-relationship shift**: how the relation of each column to the response differs between the data sets. The section exists only if the comparison was made with a response. The size also depends on the number of rows, so a shift between data sets of different size is no evidence by itself.
3. **Per-feature distributions**: the shares of each value in both data sets, to see what the difference is.

## `quality_report` and the suites: may the data be used?

`quality_report` shows the warnings of the table above and the status `passed` or `failed`. A finding of severity `info`, such as `high_cardinality`, is advice and does not change the status. A suite shows a list of checks, each with its own status. [Check data quality in CI](ci-data-checks.md) explains the checks and how to set their limits.

## Before you pass a result on

- Say how many rows the statement rests on.
- For a numeric column, check the relation on data that did not take part in the choice of the bins.
- Write "goes with", not "causes".
- Check that the report shows no category that the reader may not see.
