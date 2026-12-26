# Glossary

The terms of the documentation and of the reports, in alphabetical order.

| Term | Meaning |
|---|---|
| **AIC** | Akaike's information criterion: a score for a statistical model that adds a charge of 2 for each parameter to the misfit. Lower is better. |
| **Base AIC** | The AIC of the model that uses no explanatory variable. `catdap2` returns it as `base_aic`. |
| **BIC** | Like AIC, but the charge for each parameter grows with the number of rows. The default for a numeric response. |
| **Bin** | A range of values of a numeric column that is treated as one category, for example `(2.45, 4.75]`. The upper end belongs to the bin. |
| **Boundary** | The value between two bins. Results give the boundaries inside the range as `intervals`. |
| **Calibration** | Whether predicted probabilities come true: of the cases predicted with 70 %, 70 % should happen. |
| **CATDAP** | Categorical Data Analysis Program, the method and program of Katsura and Sakamoto (1980). CATDAP-01 scores pairs of variables, and CATDAP-02 scores combinations against one response. |
| **Cohort** | One of two data sets that are compared, for example last year and this year. |
| **Confusion matrix** | A table of the true classes against the predicted classes. |
| **Contingency table** | A table that counts the rows for each combination of categories. |
| **ΔAIC** | The AIC of the model with a variable minus the base AIC. Negative means that the variable helps. |
| **Drift** | A change of the data between the training of a model and its use. |
| **Error slice** | A group of rows, defined by one or more conditions, in which a model is wrong more often. |
| **Expected calibration error** | The mean gap between predicted probability and observed share, over all bins, weighted by their size. |
| **Expected count** | The count that a cell would have if the two variables were unrelated. |
| **Explanatory variable** | The column that is used to explain or predict the response. |
| **`_missing_`** | The name of the group of rows with a missing value, in the results that keep these rows. |
| **Measure** | A score for the relation in a contingency table. ΔAIC is the default. Cramér's V and mutual information are included too. |
| **One-vs-rest** | Several classes treated as several yes/no questions: this class, or any other? |
| **Pearson residual** | The count minus the expected count, divided by the root of the expected count. Beyond about ±2, the cell stands out. |
| **Pooling** | The original CATDAP term for the choice of bins. Hence the argument `pool`. |
| **Residual** | For a numeric prediction, the true value minus the prediction. Positive means that the prediction was too low. |
| **Response** | The column to be explained. Some functions call it `target`. |
| **Subset** | A combination of explanatory variables that `catdap2` scores together. |
| **Suite** | A list of data checks that run together and pass or fail. |
| **Support** | The number of rows in an error slice. `min_support` sets the smallest number that is searched. |

## Related pages

- [Read a report](../how-to/read-reports.md)
- [How the calculation works](how-it-works.md)
- [AIC foundations](aic-foundations.md)
