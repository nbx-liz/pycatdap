# AIC Foundations

CATDAP applies Akaike's Information Criterion (AIC) to contingency-table models.

## The two-way AIC

Given a response variable $E$ and an explanatory variable $F$, the AIC for the contingency-table model is:

$$
AIC(E; F) = -2 \sum_{i,j} n_{EF}(i,j) \ln \frac{n_{EF}(i,j)}{n_F(j)} + 2 (C_E - 1) C_F
$$

where:

- $n_{EF}(i, j)$ — cross-tab frequency for response category $i$ and explanatory category $j$
- $n_F(j)$ — marginal frequency of explanatory category $j$
- $C_E$, $C_F$ — number of categories for $E$ and $F$

## Base AIC (no explanatory model)

$$
AIC(E; \phi) = -2 \sum_i n_E(i) \ln \frac{n_E(i)}{n} + 2 (C_E - 1)
$$

## ΔAIC (the value pycatdap reports)

$$
\Delta AIC = AIC(E; F) - AIC(E; \phi)
$$

Interpretation:

- $\Delta AIC < 0$ → the model that uses $F$ is the better one
- $\Delta AIC \geq 0$ → the gain in fit does not pay for the extra parameters

[Interpret ΔAIC values](../how-to/interpret-delta-aic.md) shows how to read the size, and when a negative value is not enough.

## Zero-frequency convention

CATDAP follows the convention $0 \cdot \ln(0) = 0$. The internal `_safe_xlogy` helper uses `scipy.special.xlogy` when available and falls back to a vectorized `np.where` implementation otherwise. This guarantees numerical stability even on sparse contingency tables.

## Why AIC over other association measures

Unlike Cramér's V or mutual information, AIC explicitly trades **information gain** against **model complexity** (the $2(C_E - 1)C_F$ penalty). This makes it especially well-suited to:

- Variable selection — variables with different numbers of categories share one scale, and there is no threshold to choose
- Comparing models with different numbers of parameters
- Bins of a numeric column — the AIC of different bin counts can be compared directly

[How the calculation works](how-it-works.md) shows the formulas at work on data.

## References

- Akaike, H. (1973). Information theory and an extension of the maximum likelihood principle. In *2nd International Symposium on Information Theory* (pp. 267–281). Akadémiai Kiadó.
- Sakamoto, Y., & Akaike, H. (1978). Analysis of cross-classified data by AIC. *Annals of the Institute of Statistical Mathematics*, 30, 185–197.
- Katsura, K., & Sakamoto, Y. (1980). *CATDAP, A Categorical Data Analysis Program Package*. Computer Science Monographs, No. 14. The Institute of Statistical Mathematics.
- Sakamoto, Y., Ishiguro, M., & Kitagawa, G. (1983). *Information Statistics* (in Japanese). Kyoritsu Shuppan.
- The R package [`catdap`](https://cran.r-project.org/package=catdap).
