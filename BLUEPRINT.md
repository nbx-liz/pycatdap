# pycatdap 仕様書 (BLUEPRINT)

> 関連ドキュメント:
> - [HISTORY.md](HISTORY.md) — 仕様変更の Proposal / Decision / Migration
> - [PLAN.md](PLAN.md) — 全体開発計画・リリース計画・Issue マップ
> - [CHANGELOG.md](CHANGELOG.md) — リリース履歴

## 1. 概要

CATDAP（CATegorical Data Analysis Program）は、赤池弘次のAIC（赤池情報量規準）をカテゴリカルデータの分析に適用した手法であり、統計数理研究所の坂元慶行・桂光一により1980年に開発された。著者らの実装は R のパッケージ `catdap` で、`pycatdap` はその計算を Python で実装したものである。

`pycatdap` は次の用途に使う（[H-0001](HISTORY.md) 以降）:

1. **CATDAP コア機能**:
   - **CATDAP-01**: 全カテゴリカル変数ペア間の関連度をAICで評価
   - **CATDAP-02**: 指定した目的変数に対する最適な説明変数の部分集合探索（連続変数の最適カテゴリ化を含む）
2. **AIC ベース EDA**（H-0001 / H-0002 以降）: 列の要約、目的変数に対する順位付け、データ品質の検査
3. **ML 誤差分析**（H-0001 / H-0002 以降）: 誤差ラベル、較正、誤差が集まるスライスの探索、集団の比較

---

## 2. 数理的基礎

### 2.1 AIC統計量（分割表モデル）

目的変数 $E$、説明変数 $F$ に対し、分割表の度数を用いたAICは次式で定義される：

$$
AIC(E; F) = -2 \sum_{i,j} n_{EF}(i,j) \ln \frac{n_{EF}(i,j)}{n_F(j)} + 2(C_E - 1) C_F
$$

ここで：
- $n_{EF}(i,j)$: 目的変数のカテゴリ $i$、説明変数のカテゴリ $j$ のクロス度数
- $n_F(j)$: 説明変数のカテゴリ $j$ の周辺度数
- $C_E$: 目的変数のカテゴリ数
- $C_F$: 説明変数のカテゴリ数

### 2.2 ベースAIC（説明変数なしモデル）

$$
AIC(E; \phi) = -2 \sum_i n_E(i) \ln \frac{n_E(i)}{n} + 2(C_E - 1)
$$

### 2.3 出力AIC値

R版CATDAPに倣い、出力されるAIC値は差分形式とする：

$$
\Delta AIC = AIC(E; F) - AIC(E; \phi)
$$

- $\Delta AIC < 0$ → $F$ を使うモデルの方が良い
- $\Delta AIC \geq 0$ → $F$ を使わないモデルが同じか、より良い

ベースAICも別途出力し、ユーザーが絶対AICを復元できるようにする。

### 2.4 数値の目的変数（H-0005）

異なる値が 3 つ以上ある数値の目的変数を、`target_bins` を指定せずに分析するときの計算である。値が 2 つ以下の数値の
目的変数 (0 と 1 など) と、`target_bins` で区切った目的変数は、カテゴリとして §2.1 の AIC で計算する。

説明変数の区間ごとの平均で目的変数を説明する。誤差は、分散が共通の正規分布とする。
ΔAIC は次の関数のとおりに計算する。`groups` は、空でない区間ごとの目的変数の値である。有限の浮動小数点数であれば、
値の大きさに制限はない（ΔAIC だけの説明で、区間ごとの標準偏差には当てはまらない）。

```python
import math
from fractions import Fraction  # 丸め誤差のない計算


def delta_aic(groups: list[list[float]], criterion: str = "bic") -> float:
    y = [value for group in groups for value in group]
    n = len(y)

    def penalty(m: int) -> float:  # m はパラメータの数
        if criterion == "bic":
            return m * math.log(n)
        if criterion == "aic":
            return 2 * m
        if n <= m + 1:  # aicc の補正を計算できない
            return math.inf
        return 2 * m + 2 * m * (m + 1) / (n - m - 1)

    def squares_around_means(parts: list[list[float]]) -> Fraction:
        squares = Fraction(0)
        for part in parts:
            exact = [Fraction(float(value)) for value in part]
            mean = sum(exact) / len(exact)
            squares += sum((value - mean) ** 2 for value in exact)
        return squares

    residual = squares_around_means(groups)
    total = squares_around_means([y])
    # 残差平方和の全平方和に対する比率。下限は 1e-12。値が全て同じときは 1
    share = max(float(residual / total), 1e-12) if total else 1.0

    # パラメータは、区間ごとの平均と、共通の分散
    return n * math.log(share) + penalty(len(groups) + 1) - penalty(2)
```

- 行数 `n` に数えるのは、目的変数が欠損でない行である。説明変数の欠損は `_missing_` という 1 つの区間にする。
- 上の関数は平方和を誤差なく計算する。パッケージは浮動小数点数のまま、丸め誤差が小さくなる手順で計算する。値が
  ばらつきに比べて大きくても、桁を失わない（#254）。二乗が浮動小数点数の範囲を外れないように、先に 2 の累乗を掛けて
  絶対値の最大を 1 程度にする。
- 残差平方和の下限は「全平方和 × `1e-12`」とする。区間の平均が全ての値と一致しても、対数を計算できる。ΔAIC は
  残差平方和と全平方和の比だけで決まるので、目的変数の単位によらない（H-0035）。
- 目的変数の値が全て同じとき（全平方和が 0）は、比を 1 とする。ΔAIC は罰則の差だけになり、決定係数は 0 になる。
- `"aicc"` は、行数がパラメータの数に比べて少ないと ΔAIC が無限大になる。行数が 3 以下では NaN になる。

目的変数がカテゴリのときの ΔAIC とは計算式が違うので、両者の大きさは比較しない。

---

## 3. パッケージ構成

### 3.1 パッケージ構成（v0.3 以降、H-0001/H-0002 で拡張）

`src/pycatdap/` の全てのファイルを示す（ビルドが作る `_version.py` と型の目印 `py.typed` を除く）。一覧と
実際のファイルが一致することを `tests/test_blueprint.py` が確かめる。

```
pycatdap/
├── __init__.py             # 公開 API
├── catdap1.py              # CATDAP-01（§5.5）
├── catdap2.py              # CATDAP-02（§5.6）
├── _aic.py                 # AIC の計算（§5.1）
├── _aic_regression.py      # 数値の目的変数の AIC（§2.4、H-0005）
├── _contingency.py         # 分割表の構築（§5.2）
├── _pooling.py             # 数値の列の区間分け（§5.3）
├── _subset_search.py       # 変数の組み合わせの探索（§5.4）
├── _target_pair.py         # target_summary と、グラフの群の作成（§5.12、H-0004 / H-0005）
├── _association.py         # association_matrix（§5.12、H-0006）
├── _quality.py             # 品質の警告（profile と quality_report が使う、H-0008）
├── _io.py                  # ファイルの書き出し
├── _jsonsafe.py            # NaN と無限大を JSON の null にする（§5.7.1）
├── eda.py                  # describe（§5.12）
├── profile.py              # ワンコール EDA レポート（§5.9、H-0007）
├── quality_report.py       # データ品質の検査（§5.12、H-0008）
├── target_analysis.py      # 目的変数に対する順位付け（§5.12、H-0008）
├── datasets.py             # サンプルデータ
├── plotting.py             # v0.2 互換の shim（非推奨、H-0026）
├── data/                   # 同梱データ
│   ├── __init__.py
│   ├── german_credit.csv
│   ├── heart_disease.csv
│   ├── iris.csv
│   ├── penguins.csv
│   └── titanic.csv
├── templates/              # HTML レポートの jinja2 テンプレート
│   ├── __init__.py
│   ├── cohort_comparison.html.j2
│   ├── error_analysis.html.j2
│   ├── profile.html.j2
│   ├── quality_report.html.j2
│   ├── suite_result.html.j2
│   └── target_analysis.html.j2
├── plot/                   # 可視化（§5.7）
│   ├── __init__.py         # backend を選ぶ
│   ├── _colors.py          # Plotly が受け付ける色の書き方を読む
│   ├── _contrast.py        # セルの色に合わせて文字を黒か白にする
│   ├── _kwargs.py          # 使わない引数を警告する（H-0036）
│   ├── matplotlib.py
│   └── plotly.py
├── error/                  # モデルの誤差分析（§5.8、H-0002）
│   ├── __init__.py
│   ├── _backend.py         # backend の選択
│   ├── _describe.py        # スライスの説明文
│   ├── _divexplorer.py     # DivExplorer の列の形（H-0019）
│   ├── _enumerate.py       # 候補の列挙と枝刈り
│   ├── _labels.py          # 誤差ラベル
│   ├── _result.py          # ErrorAnalysisResult / Slice
│   ├── _slice.py           # ErrorSlice / SliceDiscoveryResult
│   ├── analysis.py         # error_analysis
│   ├── calibration.py      # 確率と予測値の較正
│   ├── cohorts.py          # compare_cohorts / detect_drift
│   ├── confusion.py        # 混同行列
│   ├── discovery.py        # discover_error_slices
│   └── residual.py         # 残差
├── suite/                  # CI で使う検査（§5.10、H-0008）
│   ├── __init__.py
│   ├── _base.py            # Check / CheckResult / SuiteResult
│   ├── _checks.py          # 4 つの検査
│   └── _suites.py          # AICIndependenceSuite
└── measures/               # 関連度の指標（§5.11、H-0008）
    ├── __init__.py
    ├── _aic.py
    ├── _cramers_v.py
    ├── _mutual_info.py
    ├── _pysubgroup.py      # AICMeasure（H-0018 / H-0030）
    └── _registry.py
```

### 3.2 アーキテクチャ図（視覚版）

4 つの図で構成を示す。公開サイトの Architecture ページは、下の各図をこのファイルから取り込む。図を直す
ときは、ここだけを直す。

#### A. モジュールの依存関係

<!-- --8<-- [start:diagram-modules] -->
```mermaid
graph TD
    subgraph onecall["One-call reports"]
        profile[profile]
        quality[quality_report]
        target[target_analysis]
        error[error/]
        suite[suite/]
    end

    subgraph building["Building blocks"]
        catdap1[catdap1]
        catdap2[catdap2]
        pair["target_summary<br/>association_matrix"]
        eda["describe"]
        measures[measures/]
    end

    subgraph core["Private core"]
        aic["_aic<br/>_aic_regression"]
        pooling[_pooling]
        contingency[_contingency]
        search[_subset_search]
    end

    profile --> catdap2
    profile --> pair
    profile --> eda
    quality --> profile
    target --> profile
    target --> pair
    error --> target
    error --> measures
    error --> pooling
    error --> contingency
    suite --> pair

    catdap1 --> aic
    catdap1 --> contingency
    catdap2 --> aic
    catdap2 --> contingency
    catdap2 --> pooling
    catdap2 --> search
    pair --> aic
    pair --> pooling
    pair --> eda
    pair --> measures
    measures --> aic
    pooling --> aic
    search --> aic
    search --> contingency
```
<!-- --8<-- [end:diagram-modules] -->

**読み方**: 矢印は import を表す。主な依存だけを示し、`error/` と `suite/` から core や `describe` への
直接の import の一部、`plot/`、`datasets` は省いた。`plot/` 自体は `import pycatdap` で読み込まれるが、
matplotlib や Plotly は図を描くときに初めて読み込む。そのため、どちらもなくても分析は動く。

#### B. `profile()` の流れ

<!-- --8<-- [start:diagram-profile] -->
```mermaid
flowchart LR
    DF[DataFrame] --> P["profile(df, response)"]
    P --> O[overview]
    P --> V["variables<br/>one card per column,<br/>delta AIC against the response"]
    P --> A["association<br/>association_matrix"]
    P -->|only with a response| S["top_subsets<br/>catdap2"]
    P --> Q[quality_warnings]
    O --> R[ProfileResult]
    V --> R
    A --> R
    S --> R
    Q --> R
    R --> Out["show / to_html /<br/>to_dict / to_plotly_json"]
```
<!-- --8<-- [end:diagram-profile] -->

**読み方**: `response` を渡さない場合、変数の組の探索(`catdap2`)は行わず、列ごとの ΔAIC も計算しない。

#### C. 誤差分析の流れ

<!-- --8<-- [start:diagram-error] -->
```mermaid
flowchart LR
    Input["df, y_true, y_pred"] --> EA["error_analysis"]
    EA -->|one or two classes| CL["confusion_label<br/>TP / FP / FN / TN"]
    EA -->|more classes| EL["error_label<br/>correct / incorrect"]
    EA -->|regression| RL["residual_label<br/>bins of the residual"]
    CL --> TA["target_analysis<br/>label as the response"]
    EL --> TA
    RL --> TA
    TA --> R["ErrorAnalysisResult<br/>feature_ranking, top_slices<br/>(one variable each)"]

    Input --> DS["discover_error_slices"]
    DS --> B["bins against the error"]
    B --> E["combinations of conditions<br/>with enough rows"]
    E --> SR["SliceDiscoveryResult<br/>(several variables)"]
```
<!-- --8<-- [end:diagram-error] -->

**読み方**: 2 つの入口は独立している。`error_analysis` は 1 変数ずつの順位を返し、
`discover_error_slices` は複数の条件の組を探す。後者が探索を打ち切る基準は行数であり、ΔAIC ではない。
行数は条件を加えると同じか減るかのどちらかだが、ΔAIC は良くなることもあるためである。

#### D. 外部との境界

<!-- --8<-- [start:diagram-boundaries] -->
```mermaid
graph LR
    CSV["Bundled CSV files"] -->|"load_*"| Core[pycatdap]
    SK["scikit-learn, OpenML"] -->|"fetch_*"| Core
    Core -->|"show, to_html"| Browser["Jupyter, browser"]
    Core -->|"to_plotly_json"| Web["Web front ends"]
    Core -->|"to_divexplorer_format"| DE[DivExplorer]
    Core -->|"measures.AICMeasure"| PS[pysubgroup]
    R["R catdap 1.3.5"] -->|"reference values<br/>in the test suite"| Core
```
<!-- --8<-- [end:diagram-boundaries] -->

**読み方**: `fetch_*` はすべて scikit-learn を経由してデータを取得する。R との照合は
`docs/r_reference/*.csv` の値と `tests/test_against_r.py` で行う。

#### 拡張できる点

- **関連度の指標**: `measures.register(name, fn)` で登録した名前を `measure=` に渡す。
- **検査**: `AICIndependenceSuite(df, checks=[...])` に、`Check` を満たすオブジェクトを渡す。

描画の backend は matplotlib と Plotly に固定で、追加できない。

---

## 4. 依存ライブラリ

| ライブラリ | 用途 | 必須/任意 | Extras |
|-----------|------|----------|--------|
| numpy | 数値計算・配列操作 | 必須 | - |
| pandas | DataFrame入出力 | 必須 | - |
| scipy | `xlogy`。なければ自前の計算を使う | 任意 | - |
| matplotlib | グラフ | 任意 | `[plot]` |
| statsmodels | モザイクプロット（`graphics.mosaicplot`） | 任意 | `[plot]` |
| plotly | 対話的なグラフと HTML レポートの図 | 任意 | `[plotly]` |
| scikit-learn | OpenML のデータの取得 | 任意 | `[data]` |
| jinja2 | HTML レポート（`to_html()`） | 任意 | `[plotly]` |

`pycatdap[all]` で `[plot]` / `[plotly]` / `[data]` を一括導入できる。

---

## 5. モジュール別詳細設計

この章のコードは、引数と結果の型を示す。引数の名前、順序、既定値の有無と、結果の項目がコードと一致する
ことを `tests/test_blueprint.py` が確かめる（H-0034）。各引数の詳しい説明は docstring にあり、公開サイトの
API Reference に出る。

共通の規約:

- 入力の DataFrame と配列は変更しない。
- 結果は `frozen=True` の dataclass である（H-0009）。
- グラフの関数は `backend="matplotlib"` で `Axes` か `Figure` を、`backend="plotly"` で Plotly の `Figure` を返す。

### 5.1 `_aic.py` — AIC計算コア

```python
def compute_aic_twoway(
    cross_freq: npt.NDArray[np.float64],  # 形は (C_E, C_F)
    marginal_f: npt.NDArray[np.float64],  # 形は (C_F,)
) -> float: ...

def compute_base_aic(
    marginal_e: npt.NDArray[np.float64],  # 形は (C_E,)
    n: int,  # 総度数
) -> float: ...

def compute_delta_aic(
    cross_freq: npt.NDArray[np.float64],
    marginal_e: npt.NDArray[np.float64],
    marginal_f: npt.NDArray[np.float64],
    n: int,
) -> float: ...
```

それぞれ §2.1 の $AIC(E; F)$、§2.2 の $AIC(E; \phi)$、§2.3 の $\Delta AIC$ を返す。

- 度数 0 のセルは `0 * ln(0) = 0` とする。`scipy.special.xlogy` があれば使い、なければ自前で計算する。
- 観測が 1 件もないときは `ValueError` になる。

### 5.2 `_contingency.py` — 分割表構築

```python
def build_crosstab(
    data: pd.DataFrame,
    response: str,
    explanatory: str,
) -> tuple[NDArray[np.float64], NDArray[np.float64], NDArray[np.float64], int]: ...

def build_multidim_crosstab(
    data: pd.DataFrame,
    response: str,
    explanatory_set: list[str],
) -> tuple[NDArray[np.float64], NDArray[np.float64], NDArray[np.float64], int]: ...
```

どちらも `(cross_freq, marginal_e, marginal_f, n)` を返す。`build_multidim_crosstab` は、説明変数の水準の
組み合わせのうち、データにあるものを 1 つの列とする。使う列のどれかが欠損している行は除く。

### 5.3 `_pooling.py` — 連続変数のカテゴリ化

CATDAP-02の重要な機能。連続変数をAICで離散化する。アルゴリズムは1つで、`pool=0` は `pool=1` の
別名である（H-0029）。Rの `pool = 0`（等間隔）とは異なる。

```python
def optimal_binning(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    method: str = "bottom_up",
    accuracy: float | None = None,
) -> PoolingResult: ...

def unequal_pooling(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    accuracy: float,
) -> PoolingResult: ...

def equal_pooling(
    values: npt.NDArray[np.float64],
    response: npt.NDArray[np.object_],
    accuracy: float,
) -> PoolingResult: ...

class PoolingResult:
    codes: npt.NDArray[np.intp]  # 各行の区間の番号（0 から）
    boundaries: list[float]  # 区間の境界。昇順で、区間の数より 1 つ少ない
```

`optimal_binning` の `method` と `equal_pooling` は互換のために残した別名で、結果は `unequal_pooling` と同じである。

**アルゴリズム（ボトムアップ法）：**
1. 値の範囲を幅 `accuracy` の細かい区間に分ける。最初の区間は最小値を中心とする
2. 隣り合う区間の組ごとに、統合したときの $AIC(E; F)$ の変化を求める
3. AIC が最も下がる組を統合する。同じなら値の小さい方の組を選ぶ
4. どの組を統合しても AIC が下がらなくなるまで繰り返す
5. 境界を、その両側で最も近い観測値の中点に移す。各行の区間は変わらない

`accuracy=None` のときは、異なる値の間の最小の間隔を使う。ただし、最初の区間の数が約 256 を超えないように
幅を広げ、`UserWarning` を出す（H-0024）。明示した `accuracy` はそのまま使う。

区間は目的変数を見て選ぶので、その区間で求めた ΔAIC は、関係のない列でも負になりやすい。公開サイトの
「Interpret ΔAIC values」に、その大きさと確かめ方を示す。

### 5.4 `_subset_search.py` — 最適部分集合探索

```python
def search_best_subset(
    data: pd.DataFrame,
    response: str,
    explanatory_candidates: list[str],
    max_vars: int | None = None,
    nvar: int | None = None,
) -> list[SubsetResult]: ...

class SubsetResult:
    variables: tuple[str, ...]  # 説明変数の名前
    n_vars: int  # 変数の数
    n_categories: int  # データにある水準の組み合わせの数
    aic: float  # ΔAIC
```

1. 説明変数を 1 つずつ使ったときの ΔAIC を求め、順位を付ける
2. 上位 `nvar` 個の変数の、2 個から `max_vars` 個までの**全ての組み合わせ**の ΔAIC を求める
3. 変数の数ごとに、ΔAIC の昇順に並べて返す。全体で最良の組は `min(subsets, key=lambda s: s.aic)` で得る

`nvar` と `max_vars` の既定は、全ての説明変数である。段階的に変数を足す方法ではないので、`nvar` 個の中の最良の
組を取りこぼさない。上位 `nvar` 個に入らない変数を含む組は調べない。

### 5.5 `catdap1.py` — CATDAP-01

```python
def catdap1(
    data: pd.DataFrame,
    response_names: list[str] | None = None,  # None なら全ての列を順に目的変数にする
) -> Catdap1Result: ...

class Catdap1Result:
    tway_tables: Mapping[tuple[str, str], pd.DataFrame]  # (目的変数, 説明変数) ごとの分割表
    aic: pd.DataFrame  # 行が目的変数、列が説明変数の ΔAIC。対角は NaN
    aic_order: Mapping[str, list[str]]  # 目的変数ごとの、ΔAIC の昇順の説明変数
    total: pd.Series  # 各列の、欠損でない行の数

    def to_plotly_json(self) -> dict[str, object]: ...
```

全ての列をカテゴリとして扱う。

### 5.6 `catdap2.py` — CATDAP-02

```python
def catdap2(
    data: pd.DataFrame,
    pool: list[int] | None = None,  # 列ごとの扱い。None なら全ての列が 2
    response_name: str | None = None,  # None なら最初の列
    accuracy: list[float] | None = None,  # 列ごとの最小の幅。None なら自動
    nvar: int | None = None,  # 2 個以上の組み合わせに使う上位の変数の数
) -> Catdap2Result: ...

class Catdap2Result:
    base_aic: float  # AIC(E; φ)
    aic: pd.DataFrame  # 変数を 1 つ使ったときの ΔAIC。昇順
    aic_order: list[str]  # ΔAIC の昇順の変数
    subsets: list[SubsetResult]  # 組み合わせの ΔAIC（§5.4）
    intervals: Mapping[str, list[float]]  # 区間に分けた列の境界
    tway_tables: Mapping[str, pd.DataFrame]  # 変数ごとの分割表

    def to_plotly_json(self) -> dict[str, object]: ...
```

| `pool` | 列の扱い |
|---|---|
| `2` | カテゴリ。区間に分けない |
| `1` | 数値。AIC で区間に分ける（§5.3） |
| `0` | `1` の別名 |

`base_aic` は、目的変数のある行だけで計算する。R の `pool` の負の値（目的変数の区間分け）、`additional.output`、
`pa1` から `pa3` に当たる引数はない。数値の目的変数は、先に `pandas.cut` などで区間に分けて渡す。

### 5.7 `plot/` — 可視化（H-0001 で拡張）

正規パスは `pycatdap.plot`（backend を選ぶ）、`pycatdap.plot.matplotlib`、`pycatdap.plot.plotly`。
`pycatdap.plotting` は v0.2 からの 3 関数（`mosaic_plot`、`barplot_twoway`、`aic_comparison_plot`）を
再エクスポートする shim で、v1.0 から import 時に `DeprecationWarning` をプロセスにつき 1 回発行し、
早くとも v2.0 で削除する（H-0026）。

```python
def plot_variable(
    df: pd.DataFrame,
    col: str,
    kind: str = "auto",  # auto / hist / bar
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def plot_missing(
    df: pd.DataFrame,
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def plot_target(
    df: pd.DataFrame,
    target: str,
    explanatory: str,
    *,
    kind: str = "auto",  # auto / stacked / mosaic / violin / box / hist / scatter / bin_means
    bins: int | list[float] | None = None,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def plot_pair(
    df: pd.DataFrame,
    x: str,
    y: str,
    *,
    kind: str = "auto",  # plot_target と同じ
    bins: int | list[float] | None = None,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def aic_heatmap(
    result: Catdap1Result | pd.DataFrame,
    *,
    threshold: float | None = 0.0,  # これより小さいセルに * を付ける。None なら付けない
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def association_plot(
    table: Any,  # TargetSummary か、度数の DataFrame
    *,
    threshold: float | None = 2.0,  # 絶対値がこれを超えるセルに印を付ける。None なら付けない
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def mosaic_plot(
    table: pd.DataFrame,
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def barplot_twoway(
    table: pd.DataFrame,
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def aic_comparison_plot(
    result: Catdap1Result | Catdap2Result,
    response: str | None = None,  # Catdap1Result のときに使う目的変数
    *,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...
```

- `plot_pair` は、どちらを目的変数にするかを型から決めて `plot_target` を呼ぶ。片方だけが連続なら離散の側、
  それ以外は `y` が目的変数になる。
- `aic_heatmap` は、0 を中心とする発散型の配色で `Catdap1Result` か ΔAIC の行列を描く。
- `association_plot` は、R の vcd の `assoc(shade=TRUE)` にならって Pearson 残差を描く。`RegressionTargetSummary`
  は `TypeError` になる。
- 数値の区間と、数値や日付の水準は、値の順に並べる（#242）。

#### 5.7.1 `.to_plotly_json()` 契約（DP-4、LizyStudio 消費面、H-0015）

LizyStudio（FastAPI + react-plotly.js）が依存する **バージョン付き data contract**。`tests/contract/test_plotly_json_contract.py` が全結果型で機械検証する。

**戻り形状は 2 種**:

- **FLAT** — 単一 Plotly figure spec `{"data": list, "layout": dict}`。`react-plotly.js` / `plotly.graph_objects.Figure(spec)` が直接消費可能。各 trace は `"type"` を持つ。
  - 該当: `Catdap1Result`、`Catdap2Result`、`DescribeResult`（`describe`）、`TargetSummary`、`RegressionTargetSummary`。
- **SECTIONED** — セクション名→spec のマッピング `{<section_name>: <FLAT-spec または name→FLAT-spec の dict>}`。各セクションのキーは **安定**（always-present + 発火条件つき conditional）。

**SECTIONED 各結果の安定キー**:

| 結果型 | always-present | conditional（発火条件） |
|---|---|---|
| `ProfileResult`（`profile`） | `association_heatmap` | `top_subsets`（`response=` 指定時） |
| `QualityReport`（`quality_report`） | `warnings_table` | — |
| `SuiteResult`（`suite` runner） | `checks_table` | — |
| `TargetAnalysisResult`（`target_analysis`） | `ranking`, `top_summaries` | — |
| `ErrorAnalysisResult`（`error_analysis`） | `feature_ranking`, `top_summaries` | `confusion`（二値分類のみ。それ以外は省略） |

`top_summaries` は `dict[col_name → FLAT spec]`（`top_k=0` で空 dict）。ネストした figure spec も FLAT 準拠。

**JSON 安全性（hard requirement）**: 全 spec は `json.dumps(spec, allow_nan=False)` で round-trip する。NaN / ±Inf は RFC 8259 上無効でブラウザの `JSON.parse` を壊すため、非有限値は `None` に置換する（共有ヘルパ `pycatdap._jsonsafe.scalar_to_json`、heatmap z の None 置換と同方針）。

### 5.8 `error/` — ML 誤差分析サブモジュール（H-0002）

`y_true` と `y_pred` は同じ長さの配列か Series で、`error_analysis` では列名でもよい。分類か回帰かは
`task="auto"` のとき値から判定する。

#### 誤差ラベル（`error/`）

```python
def error_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
) -> pd.Series: ...

def confusion_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    positive: Any = None,  # 陽性とする水準。None なら自動
) -> pd.Series: ...

def multiclass_confusion_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    classes: list[Any] | None = None,  # None なら y_true にある全ての水準
) -> Mapping[Any, pd.Series]: ...

def residual_label(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    method: Literal["aic_pool", "quantile", "equal_width"] = "aic_pool",
    n_bins: int = 4,
) -> pd.Series: ...

def abs_residual_pool(
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    n_bins: int = 4,
) -> pd.Series: ...
```

| 関数 | 値 |
|---|---|
| `error_label` | `correct` / `incorrect` |
| `confusion_label` | `TP` / `FP` / `FN` / `TN`。水準が 3 つ以上なら `NotImplementedError` |
| `multiclass_confusion_label` | 水準ごとに、それを陽性としたときの `TP` / `FP` / `FN` / `TN`（one-vs-rest、H-0015） |
| `residual_label` | 残差 `y_true - y_pred` の区間 |
| `abs_residual_pool` | 残差の絶対値の区間 |

#### 1 回の呼び出しでの分析（`error/`）

```python
def error_analysis(
    df: pd.DataFrame,
    y_true: str | pd.Series | npt.NDArray[Any] | Sequence[Any],
    y_pred: str | pd.Series | npt.NDArray[Any] | Sequence[Any],
    *,
    task: Literal["auto", "classification", "regression"] = "auto",  # auto なら値から判定する
    top_k: int = 5,  # TargetSummary とスライスを残す変数の数
    positive: Any = None,  # confusion_label に渡す
    residual_method: Literal["aic_pool", "quantile", "equal_width"] = "aic_pool",  # residual_label の method
    n_bins: int = 4,  # residual_label の n_bins
    bins: int | None = None,  # 説明変数の区間分け
    criterion: Literal["aic", "aicc", "bic"] = "bic",  # 数値の目的変数のときの罰則
    y_proba: str | pd.Series | npt.NDArray[Any] | Sequence[Any] | None = None,  # 二値分類の確率。calibration_curve() に使う
) -> ErrorAnalysisResult: ...
```

誤差ラベルを目的変数として `target_analysis` を実行し、上位の変数について誤差が集まる水準を `Slice` にする。

実装 safeguards（H-0011 §F）:

- **F-1**: `df` に `__pycatdap_*_label__` 列が既存する場合は明示 `ValueError`
- **F-2**: `confusion` は canonical `["TP", "FP", "FN", "TN"]` 順に reindex
  （`pd.crosstab` が空行を drop する完璧モデル下での KeyError 防止）
- **F-3**: 残差の区間の境界は昇順なので、`bin_0` = over-prediction、`bin_{n-1}` = under-prediction となる
  （残差は `y_true - y_pred`）

#### 分類と回帰の可視化（`error/`）

```python
def plot_confusion(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    labels: list[Any] | None = None,
    normalize: NormalizeMode = None,  # true / pred / all / None
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def plot_confusion_by_slice(
    df: pd.DataFrame,
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    var: str,  # 図を分ける変数
    *,
    labels: list[Any] | None = None,
    n_cols: int = 3,
    normalize: NormalizeMode = "true",
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def confusion_aic(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
) -> float: ...

def residual_plot(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    kind: ResidualKind = "scatter_pred_resid",  # scatter_pred_resid / scatter_true_pred / histogram
    color_by: pd.Series | npt.NDArray[Any] | None = None,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def residual_by_category(
    df: pd.DataFrame,
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    var: str,
    *,
    bins: int | None = None,  # None なら自動
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def residual_pool_plot(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    n_bins: int = 4,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...
```

- `plot_confusion` は 3 つ以上の水準も描く。セルの値は、描かれるセルの色に合わせて黒か白にする（#235）。
- `plot_confusion_by_slice` は、matplotlib でも `Figure` を返す（H-0012 §F-bis）。
- `confusion_aic` は `y_true` と `y_pred` の表の ΔAIC で、負ほど予測に情報がある。

#### 較正（`error/`）

```python
def calibration_curve(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    strategy: Strategy = "aic",  # aic / equal_width / quantile
    n_bins: int = 10,  # aic では使わない
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def calibration_table(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    strategy: Strategy = "aic",
    n_bins: int = 10,
) -> pd.DataFrame: ...

def brier_score(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
) -> float: ...

def expected_calibration_error(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    strategy: Strategy = "aic",
    n_bins: int = 10,
) -> float: ...

def maximum_calibration_error(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    strategy: Strategy = "aic",
    n_bins: int = 10,
) -> float: ...

def multiclass_calibration_curve(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    classes: list[Any] | None = None,
    strategy: Strategy = "aic",
    n_bins: int = 10,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def multiclass_calibration_table(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    classes: list[Any] | None = None,
    strategy: Strategy = "aic",
    n_bins: int = 10,
) -> Mapping[Any, pd.DataFrame]: ...

def multiclass_expected_calibration_error(
    y_true: npt.NDArray[Any] | pd.Series,
    y_proba: npt.NDArray[Any] | pd.Series,
    *,
    classes: list[Any] | None = None,
    strategy: Strategy = "aic",
    n_bins: int = 10,
) -> float: ...

def regression_calibration_curve(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    n_quantiles: int = 10,
    backend: Backend = "matplotlib",
    **kwargs: Any,
) -> Any: ...

def regression_calibration_table(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    n_quantiles: int = 10,
) -> pd.DataFrame: ...

def regression_calibration_error(
    y_true: npt.NDArray[Any] | pd.Series,
    y_pred: npt.NDArray[Any] | pd.Series,
    *,
    n_quantiles: int = 10,
) -> float: ...
```

- 二値の表の列は `bin_low` / `bin_high` / `n` / `prob_pred` / `prob_true` / `ci_low` / `ci_high`。区間は
  Wilson の 95% 信頼区間である（H-0013）。
- 3 つ以上の水準では、水準ごとに二値の計算を行う（one-vs-rest）。誤差は水準の平均である（H-0014）。
- 回帰の表の列は `bin_low` / `bin_high` / `n` / `pred_mean` / `actual_mean` / `ci_low` / `ci_high`（H-0014）。

#### スライスの探索と集団の比較（`error/`）

```python
def discover_error_slices(
    df: pd.DataFrame,
    y_true: pd.Series | npt.NDArray[Any] | list[Any],
    y_pred: pd.Series | npt.NDArray[Any] | list[Any],
    *,
    max_vars: int = 3,  # 1 つのスライスの条件の数の上限
    measure: MeasureArg = "aic",  # 登録名か、分割表を受け取る関数
    top_k: int = 10,
    min_support: int | float = 30,  # 最小の行数。0 より大きく 1 以下の float は割合
    columns: list[str] | None = None,  # None なら全ての列
    n_bins: int = 4,  # 回帰だけ。残差の絶対値の最初の区間の数
    max_candidates: int = 200000,  # 候補の数の上限（H-0016）
) -> SliceDiscoveryResult: ...

def compare_cohorts(
    df_a: pd.DataFrame,
    df_b: pd.DataFrame,
    *,
    response: str | None = None,
) -> CohortComparison: ...

def detect_drift(
    df_train: pd.DataFrame,
    df_prod: pd.DataFrame,
    *,
    y_true: Any = None,
    y_pred: Any = None,
) -> DriftReport: ...
```

- 分類では `error_label` を使う。回帰では残差の絶対値を区間に分け、最も大きい区間を `high_residual` とする（H-0015）。
- **枝刈りの設計判断（H-0014 §C、cross-check 済）**: ΔAIC は `2*(C_E-1)*C_F` の罰則が水準の組み合わせの数で
  増えるため健全な上界を持たない → ΔAIC 枝刈りは真の top-k を取りこぼす。代わりに
  **support（スライスの行数）= anti-monotone（Apriori）** で枝刈りし、`min_support` 未満の枝を健全に切る。
  正当性は `pruned == exhaustive ∩ {size≥min_support}` の不変条件テストで担保する。
- `max_candidates` を超えると探索を打ち切り、警告を出して `truncated=True` とする。

#### 結果の型（`error/`）

```python
class Slice:
    variable: str  # 説明変数
    category: str  # 水準か区間
    error_category: str  # incorrect / FP / FN / bin_<i> など
    n_in_slice: int  # スライスの行数
    n_error_in_slice: int  # そのうち error_category の行数
    error_rate: float  # n_error_in_slice / n_in_slice
    pearson_residual: float  # Pearson 残差
    delta_aic: float  # variable の ΔAIC

class ErrorSlice:
    conditions: tuple[tuple[str, str], ...]  # (変数, 水準) の組
    size: int  # 行数
    error_metric: float  # スライスの誤差の割合
    delta_aic: float  # 変数の組の ΔAIC
    measure_value: float  # 選んだ指標。大きいほど注目する。aic では -ΔAIC
    n_error_in_slice: int
    description: str  # conditions から作る説明文

    @classmethod
    def from_conditions(
        cls,
        conditions: tuple[tuple[str, str], ...],
        *,
        size: int,
        error_metric: float,
        delta_aic: float,
        measure_value: float,
        n_error_in_slice: int,
    ) -> ErrorSlice: ...

class SliceDiscoveryResult:
    slices: tuple[ErrorSlice, ...]  # measure_value の降順
    measure: str
    max_vars: int
    base_aic: float
    n_evaluated: int  # 行数を数えた候補の数
    n_pruned: int  # 枝刈りで省いた数
    label_kind: str = "error_label"
    truncated: bool = False  # max_candidates で打ち切ったか
    n_total: int = 0  # データの行数
    base_error_rate: float = 0.0  # 全体の誤差の割合

    def to_divexplorer_format(
        self,
        *,
        schema: Literal["native", "divexplorer"] = "native",
        n_total: int | None = None,
        overall_error_rate: float | None = None,
    ) -> pd.DataFrame: ...
    def to_dict(self) -> dict[str, Any]: ...

class CohortComparison:
    summary: pd.DataFrame  # variable / delta_aic / max_abs_diff。delta_aic の昇順
    distributions: Mapping[str, pd.DataFrame]  # 列ごとの value / prop_a / prop_b / diff
    n_a: int
    n_b: int
    response_delta: pd.DataFrame | None = None  # response が両方の集団にあるときだけ

    def to_dict(self) -> dict[str, Any]: ...
    def to_html(self, path: str | Path | None = None) -> str: ...

class DriftReport:
    drift_ranking: pd.DataFrame  # variable / delta_aic。delta_aic の昇順（H-0028）
    n_train: int
    n_prod: int
    error_rate_prod: float | None = None  # y_true と y_pred を渡したときだけ

    def to_dict(self) -> dict[str, Any]: ...

class ErrorAnalysisResult:
    task: Literal["classification", "regression"]
    label_kind: Literal["error_label", "confusion_label", "residual_label"]
    response_name: str  # 誤差ラベルの列の名前
    feature_ranking: pd.DataFrame  # 説明変数の順位
    top_summaries: Mapping[str, TargetSummary | RegressionTargetSummary]
    top_slices: tuple[Slice, ...]  # 誤差が集まる水準
    confusion: pd.DataFrame | None  # 二値分類だけ
    residual_pooling: Mapping[str, Any] | None  # 回帰だけ
    n_rows: int
    n_correct: int | None  # 分類だけ
    n_incorrect: int | None  # 分類だけ
    mae: float | None  # 回帰だけ
    rmse: float | None  # 回帰だけ
    y_true: npt.NDArray[Any] | None = None
    y_pred: npt.NDArray[Any] | None = None
    y_proba: npt.NDArray[Any] | None = None

    def show(self) -> None: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_divexplorer_format(
        self,
        *,
        schema: Literal["native", "divexplorer"] = "native",
        n_total: int | None = None,
        overall_error_rate: float | None = None,
    ) -> pd.DataFrame: ...
    def plot_confusion(
        self,
        *,
        backend: Literal["matplotlib", "plotly"] = "matplotlib",
        **kwargs: Any,
    ) -> Any: ...
    def residual_plot(
        self,
        *,
        backend: Literal["matplotlib", "plotly"] = "matplotlib",
        **kwargs: Any,
    ) -> Any: ...
    def calibration_curve(
        self,
        *,
        strategy: Literal["aic", "equal_width", "quantile"] = "aic",
        n_bins: int = 10,
        backend: Literal["matplotlib", "plotly"] = "matplotlib",
        **kwargs: Any,
    ) -> Any: ...
```

- `plot_confusion` は分類、`residual_plot` は回帰、`calibration_curve` は `y_proba` を渡した二値分類で使える。
  他の場合は `ValueError` になる。
- `to_divexplorer_format` の `schema="divexplorer"` は、DivExplorer 0.2.x の列の形にする（H-0019）。
- 結果の表は書き込めない（H-0009）。

### 5.9 `profile.py` — ワンコール EDA レポート（H-0001 / H-0007）

```python
def profile(
    df: pd.DataFrame,
    *,
    response: str | None = None,
    bins: int | None = None,
    criterion: Literal["aic", "aicc", "bic"] = "bic",
    top_k_subsets: int = 5,
    quality_thresholds: dict[str, float] | None = None,
) -> ProfileResult: ...
```

含まれる要素:
- **Overview** — 行数 / 列数 / 欠損率 / 重複行 / メモリ / dtype カウント
- **Quality warnings** — `high_cardinality` / `constant` / `id_candidate` /
  `high_missing` の 4 種類（`quality_thresholds=` で上書き可）
- **Variables** — 列ごとの `VariableCard`（型推定 / カーディナリティ / 欠損 /
  top カテゴリ / 連続統計量 / ΔAIC vs response / AIC binning 境界）
- **Pairwise associations** — 全列ペアの ΔAIC ヒートマップ（H-0006 の
  `association_matrix` 結果）
- **Top subsets** — `response` 指定時のみ `catdap2(nvar=top_k_subsets)` を実行
- **HTML レポート** — jinja2 テンプレート（`src/pycatdap/templates/profile.html.j2`）
  で単一の self-contained HTML を生成、Plotly figure はインライン同梱
  （オフライン閲覧可、Issue #14）

```python
class ProfileResult:
    overview: dict[str, Any]
    variables: list[VariableCard]
    association: pd.DataFrame
    top_subsets: Catdap2Result | None
    quality_warnings: list[QualityWarning]
    response: str | None
    n_rows: int
    n_cols: int

    def show(self) -> None: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...

class VariableCard:
    name: str
    kind: str  # boolean / continuous / categorical / datetime / other
    n_obs: int
    n_missing: int
    n_unique: int
    top_value: Any
    top_freq: int | None
    stats: dict[str, float] | None
    delta_aic_vs_response: float | None
    intervals: list[float] | None

class QualityWarning:
    severity: WarningSeverity  # info / warning
    kind: WarningKind  # high_cardinality / constant / id_candidate / high_missing
    column: str
    message: str
    metric: float
```

### 5.10 `suite/` — CI 統合可能なテストスイート（H-0002 + H-0008 PR-D5）

deepchecks 風 API。CI/CD パイプラインに `assert` 1 行で組込可能。
全 `Check` は `@dataclass(frozen=True)` で **`eval()` / `exec()` / 文字列 DSL を一切使わない** — 信頼できない DataFrame に対しても安全。

```python
suite = pycatdap.suite.AICIndependenceSuite(df, response="symptoms")
result = suite.run()
assert result.passed, result.summary()
```

含まれる checks:

| Check | severity | response 必須 | デフォルト閾値 |
|---|---|---|---|
| `ConstantColumnCheck` | warning | no | n/a |
| `HighCardinalityCheck` | info | no | `max_categories=50`, `max_ratio=0.5` |
| `IndependenceCheck` | warning | **yes** | `delta_aic_max=0.0` |
| `PoolingSuggestionCheck` | info | **yes** | `min_improvement=5.0`, `fixed_bins=4` |

```python
class CheckResult:
    name: str
    passed: bool
    severity: Severity  # info / warning
    message: str
    metric: float | None
    affected_columns: tuple[str, ...]

class SuiteResult:
    suite_name: str
    checks: tuple[CheckResult, ...]
    n_rows: int
    n_cols: int
    response: str | None

    @property
    def passed(self) -> bool: ...
    @property
    def failures(self) -> list[CheckResult]: ...
    def summary(self) -> str: ...
    def show(self) -> None: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...
```

`SuiteResult.passed` は `"warning"`-severity の check が落ちたときのみ `False`。`"info"`-severity の発見（例: 高カーディナリティ）は advisory にとどまり `passed` を維持する。`failures` は `info` も含む。

### 5.11 `measures/` — Pluggable な関連度指標（H-0002 + H-0008 PR-D4）

pysubgroup 互換の interestingness measure 設計（DP-6）。
全 measure は **uniform signature** `Callable[[npt.NDArray[np.float64]], float]` — 2D 分割表を受け取りスカラー association score を返す。

```python
def aic(cross_freq: npt.NDArray[np.float64]) -> float: ...

def cramers_v(cross_freq: npt.NDArray[np.float64]) -> float: ...

def mutual_info(cross_freq: npt.NDArray[np.float64]) -> float: ...

def register(name: str, fn: Measure) -> None: ...

def get(name: str) -> Measure: ...

def list_measures() -> list[str]: ...
```

`aic` は ΔAIC で負ほど関連が強く、`cramers_v` は 0 から 1、`mutual_info` は 0 以上（単位は nat）である。
登録した名前は `association_matrix(df, measure="my_measure")` のように使う。

3 つの標準 measure は import 時に self-register されるので `measures.get("aic")` は追加設定なしで動作する。`unregister` 関数は意図的に提供しない — 名前付き measure の hot-swap は `association_matrix` を非決定的にするため。

`association_matrix` の dispatch:
- `measure="aic"`: `target_summary` を使う（数値の目的変数も §2.4 の AIC で動作）
- それ以外: 数値の列を `pd.qcut` で分け、欠損を `_missing_` という水準にして、分割表を measure に渡す

`AICMeasure`（H-0018、H-0030）は、pysubgroup の二値 target 用の品質関数である。品質値は、target と
部分集合の所属の 2×2 表に対する `-ΔAIC`。空の部分集合は `nan`。

- pysubgroup 0.x と 2 の両方で、同じ名前と同じ値で使える。基底クラスと `evaluate` の引数は、入っている
  pysubgroup の版で決まる（0.x は `SimplePositivesQF`、2 は `QualityFunction`）。
- `optimistic_estimate` は持たない。部分集合の ΔAIC は、それをさらに絞った部分集合の ΔAIC の上界に
  ならない（H-0014 §C）。枝刈り用の見積もりを必要としない探索で使う。
- pysubgroup は extra にせず、`AICMeasure` を参照したときだけ import する。ない場合は `ImportError`。

### 5.12 目的変数の分析と要約（H-0004 / H-0005 / H-0006 / H-0008）

```python
def describe(df: pd.DataFrame) -> DescribeResult: ...

def target_summary(
    df: pd.DataFrame,
    target: str,
    explanatory: str,
    *,
    bins: int | Iterable[float] | None = None,  # 説明変数の区間。数か、内側の境界
    target_bins: TargetBinsSpec = None,  # 数値の目的変数を区間に分けるとき
    criterion: Criterion = "bic",  # 数値の目的変数のときの罰則
) -> TargetSummary | RegressionTargetSummary: ...

def target_analysis(
    df: pd.DataFrame,
    response: str,
    *,
    top_k: int = 5,  # 要約を残す上位の列の数
    bins: int | None = None,
    criterion: Literal["aic", "aicc", "bic"] = "bic",
) -> TargetAnalysisResult: ...

def association_matrix(
    df: pd.DataFrame,
    *,
    measure: str = "aic",
    bins: int | None = None,  # aic では target_summary に渡す。他の指標では分位数の数（既定は 5）
    criterion: Criterion = "bic",
) -> pd.DataFrame: ...

def quality_report(
    df: pd.DataFrame,
    *,
    quality_thresholds: dict[str, float] | None = None,
) -> QualityReport: ...
```

`target_summary` の結果は、目的変数の型で決まる。

| 目的変数 | `target_bins` | 結果 | 説明変数の既定の区間 |
|---|---|---|---|
| カテゴリ、真偽値 | 指定すると `ValueError` | `TargetSummary` | AIC で選ぶ（§5.3） |
| 数値 | `None` | `RegressionTargetSummary`（§2.4） | 十分位 |
| 数値 | 指定する | `TargetSummary` | AIC で選ぶ |

- `bins` のデータの範囲外の境界は集計に影響しない。あるデータで求めた境界を、別のデータに使える（#228）。
- `target_analysis` は、目的変数以外の全ての列に `target_summary` を実行し、ΔAIC の昇順に並べる。
- `association_matrix` は、行を目的変数、列を説明変数とする。ΔAIC は目的変数で変わるので、対称ではない。
  対角は `NaN`。

```python
class DescribeResult:
    summary: pd.DataFrame
    n_rows: int
    n_cols: int

    def show(self) -> None: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...

class TargetSummary:
    target: str
    explanatory: str
    counts: pd.DataFrame  # 度数
    row_prop: pd.DataFrame  # 行ごとの割合
    col_prop: pd.DataFrame  # 列ごとの割合
    expected: pd.DataFrame  # 独立のときの期待度数
    pearson_residuals: pd.DataFrame  # (度数 - 期待度数) / √期待度数
    delta_aic: float
    intervals: list[float] | None  # 区間に分けたときの境界

    def show(self) -> None: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...

class RegressionTargetSummary:
    target: str
    explanatory: str
    bin_stats: pd.DataFrame  # 水準か区間ごとの目的変数の要約
    delta_aic: float
    r_squared: float  # 目的変数の変動のうち、区間で説明できる割合
    n_effective: int  # 計算に使った行の数
    intervals: list[float] | None
    criterion: Criterion

    def show(self) -> None: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...

class TargetAnalysisResult:
    response: str
    ranking: pd.DataFrame  # 説明変数の順位
    top_summaries: Mapping[str, TargetSummary | RegressionTargetSummary]  # 上位 top_k 個
    response_card: VariableCard
    n_rows: int
    n_cols: int

    def show(self) -> None: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...

class QualityReport:
    warnings: list[QualityWarning]  # 見つかった問題
    n_rows: int
    n_cols: int

    @property
    def passed(self) -> bool: ...
    def by_severity(self) -> dict[str, list[QualityWarning]]: ...
    def by_kind(self) -> dict[str, list[QualityWarning]]: ...
    def show(self) -> None: ...
    def to_html(self, path: str | Path | None = None) -> str: ...
    def to_dict(self) -> dict[str, Any]: ...
    def to_plotly_json(self) -> dict[str, Any]: ...
```

---

## 6. 公開API設計

公開する名前は、`pycatdap` と、その公開モジュール（`datasets` / `error` / `measures` / `plot` /
`plot.matplotlib` / `plot.plotly` / `suite`）の `__all__` にあるものである。公開 API の範囲と、変更の進め方は
[docs/project/versioning.md](docs/project/versioning.md) が定める。

```python
import pandas as pd

import pycatdap

df = pycatdap.datasets.load_titanic()

# CATDAP-01: 全てのペアの関連度
pairs = pycatdap.catdap1(df)
print(pairs.aic_order["Survived"])

# CATDAP-02: 目的変数に対する、説明変数の組み合わせ
search = pycatdap.catdap2(df, response_name="Survived")
best = min(search.subsets, key=lambda subset: subset.aic)
print(best.variables)

# 1 つの説明変数の表とグラフ
summary = pycatdap.target_summary(df, "Survived", "Class")
print(summary.delta_aic)
ax = pycatdap.plot_target(df, "Survived", "Class")
```

---

## 7. 実装計画

v0.2.0 から v1.2.0 までの計画は完了した。経緯と今後の計画は [PLAN.md](PLAN.md) にある。

---

## 8. 品質保証：R版との照合テスト戦略

R の catdap 1.3.5 の結果を `docs/r_reference/` の CSV に保存し、`tests/test_against_r.py` で比較する。許容する差は
AIC で `1e-4`。データは catdap の HealthData で、GPL のため配布物に含めない（`tests/fixtures/`、H-0025）。

| 参照データ | 検証する内容 |
|---|---|
| `health_catdap1.csv` | `catdap1` の、カテゴリの列の ΔAIC |
| `health_catdap2_aic.csv` | `catdap2` の、カテゴリの列の ΔAIC |
| `health_catdap2_fixed_partition.csv` | R が選んだ境界で数値の列を分けたときの ΔAIC |

数値の列の**区間の選び方**は R と異なるので、比較しない（§5.3）。R の結果を作り直す手順は
[CONTRIBUTING.md](CONTRIBUTING.md) にある。

照合するのは AIC の計算だけである。その他の機能は、手計算の値、性質、他の実装との比較でテストする。

---

## 9. 技術的注意事項

### 9.1 ゼロ度数セルの処理
分割表内にゼロ度数のセルがある場合、$0 \times \ln 0 = 0$ として処理する。
`scipy.special.xlogy(x, y)` は $x=0$ のとき自動的に0を返すため安全に使用可能。

### 9.2 計算量の制御
- CATDAP-02 は上位 `nvar` 個の変数の全ての組み合わせを調べる。変数が多いときは `nvar` で制限する（§5.4）
- 数値の列の自動の区間分けは、最初の区間を約 256 個までにする（§5.3、H-0024）
- `discover_error_slices` は、`min_support` による枝刈りと `max_candidates` で計算量を抑える（§5.8）

### 9.3 欠測値の扱い

欠損は pandas の `NaN` / `None` / `NaT` で表す。R の `missingmark` に当たる引数はない。

| 関数 | 欠損の扱い |
|---|---|
| `catdap1`、`catdap2` | 計算する変数のどれかが欠損している行を、その計算でだけ除く |
| `target_summary`（カテゴリの目的変数） | 目的変数か説明変数が欠損している行を除く |
| `target_summary`（数値の目的変数） | 目的変数が欠損している行を除く。説明変数の欠損は `_missing_` という群にする |
| `association_matrix(measure="aic")` | `target_summary` と同じ |
| `association_matrix` の他の指標 | 欠損を `_missing_` という水準にする |

行を除く範囲が変数ごとに違うので、欠損の多い列では ΔAIC の基礎となる行数が他の列と違う。

### 9.4 大規模データへの対応
- numpy の配列操作を中心にし、Python のループを最小にする
- 分割表は `pd.crosstab` で作る
- 処理時間は `benchmarks/` で測り、公開サイトの Performance に示す
