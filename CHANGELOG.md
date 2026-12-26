# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.3.0] — 2026-12-27

数値の目的変数の ΔAIC が、値の単位によって変わる不具合を直した。グラフ関数が使わない引数を渡されると、警告を出す
ようになった。更新の前に確認する点は 2 つある。区間の平均が全ての値とほぼ一致する列などで、ΔAIC と決定係数の値が
変わる。警告に出た引数は、pycatdap 2.0 でエラーになる。

### Deprecated

- グラフ関数が使わないキーワード引数を渡されると、その名前を示す `FutureWarning` を出すようになった
  (#250, H-0036)。図はこれまでどおり描く。pycatdap 2.0 では `TypeError` になる。
  - 対象は、Plotly 版の全ての関数と、matplotlib 版の `plot_confusion_by_slice`、`residual_by_category`。
    matplotlib 版の `plot_target` のバイオリン図・箱ひげ図・ヒストグラム、statsmodels がないときの `mosaic_plot`、
    `multiclass_calibration_curve` の `label=` も対象になる。
  - 警告に出た引数を、呼び出しから外す。`backend=` を切り替えるコードでは、matplotlib だけの引数
    (`ax=` など) を Plotly に渡さない。

### Fixed

- 数値の目的変数の ΔAIC と決定係数が、値の単位によって変わる不具合を直した (#255, H-0035)。残差平方和の下限を、
  固定値 `1e-10` から「全平方和 × `1e-12`」に変えた。値がとても小さい目的変数で、関連があっても ΔAIC が
  「関連なし」になることがなくなった。値を大きくするなどの調整は不要になった。
  - 値が変わるのは、残差平方和が全平方和の `1e-12` 倍以下の列 (区間の平均が全ての値と一致する列や、1 つの区間が他から大きく離れた列) と、
    残差平方和か全平方和が `1e-10` より小さい目的変数である。
  - 絶対値が約 `1e154` を超える目的変数でも、ΔAIC と決定係数を計算できるようになった。以前は ΔAIC が無限大や NaN になった。
  - 例: 6 行で、3 つの区間の平均が全ての値と一致する列 (値が 0, 0, 1, 1, 2, 2) の ΔAIC は、AIC 基準で
    -142.47 から -161.79 に変わる。
  - 決定係数の上限は `1 - 1e-12` になる。下限に当たらない列の値は変わらない。

## [1.2.0] — 2026-12-26

数値の区間の並び順、欠損のある目的変数、値の大きい数値の目的変数などの不具合を直し、ドキュメントを
再構成した。更新の前に確認する点は 3 つある。`target_summary` の表の列と行の順序が変わることがある。
目的変数に欠損があると、`catdap2` の `base_aic` の値が変わる。extra の `tutorial` はなくなった。

### Added

- 事例のチュートリアル
  [Case study: credit risk](https://nbx-liz.github.io/pycatdap/tutorials/credit-risk-case/)
  を追加した (#229)。German Credit を使い、変数の順位付けから、偶然による見かけの関連の見分け方、
  組み合わせの安定性の確認、結論までを 1 本で示す。

### Documentation

- `load_german_credit` の説明に、多くの水準名が誤っていること (Grömping, 2019) と、不良債権の割合が
  実際より高いことを追記した (#229)。返すデータは変わらない。
- チュートリアルの間のリンク切れを直し、公開するサイトのリンク切れを CI で検査するようにした (#232)。
- README と手引き、チュートリアルで German Credit の水準名を使う箇所に、名前の誤りの注記を加えた (#232)。
- ドキュメントの構成を見直した (#233)。
  - DivExplorer と pysubgroup のページを手引きに移した。元の URL は新しいページに転送する。
  - Architecture のページと `BLUEPRINT.md` §3.2 の図を、公開済みのパッケージに合わせて書き直した。
  - チュートリアル 01〜09 を、学ぶ順に並べた 4 本 (最初の分析、数値の列と区間、変数の組み合わせ、変数どうしの
    関連) にまとめた。元の URL は対応するページに転送する。
  - 旧版の誤った説明を除いた。ΔAIC が向きで変わる、部分集合が AIC の順に並ぶ、年齢の区間が自動で最適になる、の 3 点。
  - チュートリアル 10〜14 を 2 本 (モデルの誤差、確率と誤差の群とドリフト) にまとめた。低く予測した群の残差が
    0 の線の下に出るという誤りも除いた。
- `BLUEPRINT.md` を公開済みのコードに合わせ、引数、結果の項目、モジュールの一覧がコードと一致することを
  テストで確かめるようにした (H-0034)。目的変数が数値のときの ΔAIC の計算方法も加えた。
- 数値の列を自動で区間に分けると、目的変数と無関係な列でも ΔAIC が負になりやすいことを
  [Interpret ΔAIC values](https://nbx-liz.github.io/pycatdap/how-to/interpret-delta-aic/) に書いた。
  以前の説明は、この影響を小さく書いていた。
- ロードマップ、クイックスタート、`PLAN.md`、`CONTRIBUTING.md` の古い記述を直した。
- 5 つのページを追加した (#252)。
  - [Read a report](https://nbx-liz.github.io/pycatdap/how-to/read-reports/) と
    [Glossary](https://nbx-liz.github.io/pycatdap/explanation/glossary/): レポートの読み方と用語集。
  - [Analyse several classes or numeric predictions](https://nbx-liz.github.io/pycatdap/how-to/multiclass-and-regression/):
    多クラスの分類と回帰の誤差の調べ方。
  - [Move from the R package](https://nbx-liz.github.io/pycatdap/how-to/migrate-from-r/): R の `catdap` との対応表。
  - [How the calculation works](https://nbx-liz.github.io/pycatdap/explanation/how-it-works/): 計算の仕組み。

### Removed

- extra の `tutorial` を削除した (H-0033, #239)。入るのは seaborn だけで、チュートリアルはもう使わない。
  `pip install "pycatdap[tutorial]"` は成功するが、pip が警告し、seaborn は入らない。seaborn が必要な場合は
  `pip install seaborn` で入れる。

### Fixed

- 数値の目的変数の値が、ばらつきに比べて大きいとき (秒で表した時刻など) に、`target_summary` の ΔAIC、
  R²、`target_std` が誤っていたのを直した (#254)。値に定数を足しても結果は変わらない。
- `plot_confusion` と `plot_confusion_by_slice` で、薄い色のセルの値が白い文字になって読めない
  ことがあったのを直した (#235)。文字の色を、セルの実際の色に合わせて決める。
- `target_summary` と `plot_target` の `bins` に、データの範囲外の境界を渡しても `ValueError` に
  ならないようにした (#228)。範囲外の境界は集計に影響しない。あるデータで求めた境界を別のデータに
  使う手順([ビンの選び方](https://nbx-liz.github.io/pycatdap/how-to/choose-binning/))が、範囲の
  違うデータでも動く。`intervals` は渡した境界を全て返す。境界の NaN と重複は、値の種類が少なく
  区間に分けない列でも `ValueError` になる。
- `plot_target` の箱ひげ図とバイオリン図で、連続変数が 1 つの区間だけになり欠損もあるときに、
  欠損の行を別の群として描くようにした (#228)。
- `target_summary` の 5 つの表と、それを描く `plot_target` の図で、数値の区間を小さい順に並べるように
  した (#242)。これまでは区間の名前を文字として並べていたため、`(10, 100]` が `(5, 10]` より前に出ていた。
  数値や日付のカテゴリの水準、`target_bins` で区切った目的変数の行も値の順に並べる。文字の水準の順序、
  各セルの値、ΔAIC は変わらない。**表の列や行を位置で参照しているコードは、ラベルで参照するように直す。**
- `target_bins` を使うとき、目的変数の欠損が pandas 2 で `nan` という水準に数えられないようにした (#242)。
- `catdap2` の `base_aic` を、目的変数に欠損があるときに正しく計算するようにした (#241)。これまでは
  欠損の行も件数に含めていた。ΔAIC と変数の順位は変わらない。

## [1.1.0] — 2026-12-25

pysubgroup 2 に対応し、連続変数の区間分割と部分集合の探索を速くした。更新の前に確認する点は 2 つある。
必要な pandas が 2.2.1 以上になり、`detect_drift` の `drift_ranking` の行の順序が変わる。

### Added

- `pycatdap.measures.AICMeasure` が pysubgroup 2 でも使えるようになった (H-0030, #195)。0.x での値と
  使い方は変わらない。どちらの版でも同じ品質値(`-ΔAIC`)を返す。

### Changed

- `detect_drift` の `drift_ranking` を ΔAIC の昇順にした (H-0028, #187)。差の証拠が強い列が先頭に
  なり、証拠のない列(ΔAIC が 0 以上)が証拠のある列より上に来ることはない。列と値は変わらない。
  `head(n)`、行番号、index のラベルで行を取るコードは結果が変わる。以前の順序は
  `drift_ranking.sort_values("delta_aic", key=abs, ascending=False, ignore_index=True)` で得られる。
- `catdap2` の `pool=0` を `pool=1` の別名と定義した (H-0029, #186)。結果は変わらない。R の
  `pool = 0` は等間隔の区間を保つが、pycatdap の `pool=0` は保たない。`pool=1` を既定とする
  説明も直した(`pool` を省略すると全ての列をカテゴリとして扱う)。
- `catdap2` の部分集合の探索と `discover_error_slices` を速くした (#211)。列の組み合わせの集計で、
  行ごとの処理をなくした。結果は変わらない。組み合わせる列の全てに値がある行が 1 つもないときの
  `ValueError` は、理由が分かる文にした。
- 連続変数の区間分割 (`optimal_binning`、`catdap2` の `pool=0` と `pool=1`) を速くした (#214)。
  区間を統合するたびに全ての組の表を計算し直す処理をなくした。結果は変わらない。
- 必要な pandas を 2.0 以上から 2.2.1 以上に上げた (H-0031, #213)。pandas 2.2.0 以前では、
  `target_analysis`、`error_analysis`、`compare_cohorts` の結果の表を文字列の列で絞り込むと
  `ValueError` になる。値のない数値列を含む `association_matrix` も、2.0.0、2.0.3、2.1.0 で
  `IndexError` になることを確認した。1.0.0 でも同じなので、pandas を 2.2.1 以上に上げる。
- 開発: CI の `Quality (lowest-direct deps)` が、`uv.lock` の版ではなく宣言した最低バージョンの
  numpy と pandas を試すようにした (H-0031, #213)。
- 開発: Dependabot の Python 依存の更新対象を `uv.lock` だけにした (#205)。`pyproject.toml` の下限は
  自動では上げない。

## [1.0.0] — 2026-12-25

公開 API を確定した最初の安定版。数値列の自動ビンと ΔAIC が 0.14 と変わりうる。変更点と対応は
[移行ガイド](https://nbx-liz.github.io/pycatdap/project/upgrading-to-1.0/)を参照。

### Added

- ドキュメントを拡充した。how-to ガイド 9 件、FAQ、v1.0 移行ガイド、バージョニング方針を追加し、
  API reference が全ての公開名を網羅するようにした。README と docs のコード例は CI で実行する。
- 全ての公開関数とクラスの docstring に実行例を追加した。例は doctest として CI で実行する。
- `CITATION.cff` を追加した。原典の引用を Katsura & Sakamoto (1980) に訂正した。

### Changed

- PyPI の `Development Status` を `4 - Beta` に変更した。
- 開発: twine を 7.0.0 に更新した (#180)。Dependabot の対象を `develop` に変更した (#177)。
  GitHub Actions を更新した (#171, #172, #176)。Git hook による保護を追加した。
- 開発: カバレッジの基準を 96%(分岐を含む)に引き上げた。CI に Windows / macOS、最新の依存版、
  pysubgroup 連携、workflow の検査、CodeQL を追加した。
- v1.0 の公開 API を確定 (H-0027)。`pycatdap.error.__all__` から `_detect_task`、
  `pycatdap.plot.__all__` から `_resolve_pair_response` / `_resolve_target_kind` を外し、
  `pycatdap.datasets` と両 plot backend に `__all__` を追加した。名前を指定した import は
  従来どおり動作する。`from pycatdap.datasets import *` は loader だけを取り込む。

### Security

- ドキュメントサイトから、第三者のスクリプト `polyfill.io` の読み込みを削除した (#182)。Python パッケージには
  影響しない。

### Deprecated

- `pycatdap.plotting` を非推奨化 (#33, H-0026)。import 時に `DeprecationWarning` を
  プロセスにつき 1 回発行する。関数の挙動は不変で、旧パスは v1.x の間は動作し、早くとも
  v2.0 で削除する。
  - 移行: `from pycatdap.plotting import mosaic_plot` を
    `from pycatdap.plot.matplotlib import mosaic_plot` に置き換える
    (`aic_comparison_plot` / `barplot_twoway` も同様)。backend を切り替える場合は
    `pycatdap.plot` の dispatcher を使う。
  - 警告をエラーにする設定 (`-W error` 等) では、旧パスの import が例外になる。

### Fixed

- 連続変数の自動ビニングが、最小の 2 水準を必ず同じビンに入れていた不具合を修正 (#185)。
  0/1 の列が応答を完全に予測する場合でも ΔAIC が 0 になっていた。初期ビンの幅を仕様
  (BLUEPRINT §5.3) どおり `accuracy` に揃え、各水準が別のビンから始まるようにした。
  - **数値への影響**: `catdap2` (`pool` 0 / 1)、`target_summary`、`target_analysis`、`profile`、
    `error_analysis`、slice discovery、AIC calibration の自動ビンと ΔAIC が変わりうる。整数で
    コード化した列で差が大きい。同梱データの数値列 28 件では 7 件が変化した
    (例: heart の `cp` は -35.84 → -82.54、`restecg` は 0.00 → -6.11、`chol` は
    -54.83 → -43.08)。R との照合テストの結果は変わらない。
  - 境界値は、隣り合う観測値の中点になる (例: 1.0033 → 0.5)。観測値と境界が一致しない
    ため、`catdap2` と `target_summary` の区間の解釈も一致する。
- 回帰の `error_analysis` / `residual_label` / `abs_residual_pool` / `discover_error_slices` が、
  残差に浮動小数点の誤差があるだけで `MemoryError` になる不具合を修正 (#188)。150 行のデータで
  12 億個の初期ビンを作っていた。残差に欠損や無限大がある場合は、内容の分かる
  `ValueError` を送出する。
- `target_summary(...).to_html()` の見出しで列名を escape するよう修正 (#190)。HTML を含む列名が
  そのまま出力されていた。
- 連続目的変数の `plot_target` を修正 (#190)。matplotlib の `box` / `violin` が `bins=` を無視して
  いた。`hist` の凡例に欠損値の群が表示されなかった。
- ドキュメントサイトのチュートリアルに、実行結果の表とグラフが表示されていなかった問題を修正。
  サイトのビルド時に notebook を実行する。
- `error_analysis` に `y_true` / `y_pred` / `y_proba` を列名で渡したとき、その列自体を要因の候補から
  除くよう修正 (#192)。これらの列が `feature_ranking` の上位を占め、本来の要因を隠していた。
- `AICMeasure` のエラー文と文書を、`pysubgroup<2` を案内するよう修正 (#195)。API が変わった
  pysubgroup 2 を入れた環境で、インストール済みなのに再インストールを促していた。
- Windows で、他のプログラムが開いているレポートを `to_html(path)` で上書きすると
  `PermissionError` になる不具合を修正 (#194)。最長 2 秒待って再試行する。書き込みに失敗したときは
  一時ファイルを残さない。
- 箱ひげ図が、対応下限の matplotlib 3.7 / 3.8 で `TypeError` になる不具合を修正 (#192)。

## [0.14.0] — 2026-06-07

### Added

- パフォーマンスベンチマーク基盤 (Phase 1) を追加 (#29, H-0021)。`benchmarks/` に
  `pytest-benchmark` ベースの計測スイートを置き、`make bench` で実行する。`catdap1` /
  `catdap2` / `optimal_binning` / `discover_error_slices` の hot path を固定 seed の合成
  データでスケーリング計測し、ベースラインを `docs/performance.md` に記録。
  - `pytest-benchmark` は dev 専用の `bench` dependency-group (利用者向け extra でも
    `dev` でもない)。`py-cpuinfo` のみに依存し numpy/pandas の version cap を持たないため
    uv の universal lock を汚染しない。wheel/sdist には含まれない。
  - `benchmarks/` は `testpaths` 外のため `make ci` / `make test` では収集・実行されない。
  - `discover_error_slices` ベンチは OOM 回避のため強くバウンド (`max_vars=2`、
    `max_candidates` 上限、5k 行 subsample、`slow` マーク)。Adult Income は実 fetch せず
    形状を模倣した合成データを使用 (network 計測ノイズ回避)。
- nightly 非ブロッキング ベンチマーク CI (Phase 2) を追加 (#161, H-0022)。
  `.github/workflows/benchmarks.yml` が schedule (03:00 UTC) / `workflow_dispatch` で
  `make bench` を実行し、`github-action-benchmark` で履歴を `gh-pages` ブランチ
  (`dev/bench/`) に蓄積。回帰時 (≥1.5×) は**コミットコメント**で警告するのみで PR/コミットを
  ブロックしない (`fail-on-alert: false`)。`output.json` は artifact 保存。`make ci` の
  挙動・時間は不変。
  - Pages は docs サイト (Actions デプロイ) が使用中のため、チャートは `gh-pages` ブランチ
    保存のみで公開 URL には載せない (docs サイトと非競合)。
  - scheduled workflow は default branch (`main`) 定義で発火するため、nightly 自動実行は
    本ワークフローが main に乗る次回リリース以降に有効化。それまでは `workflow_dispatch` で検証。
- ベンチマーク PR-delta コメント (Phase 3) を追加 (#161, H-0023)。`src/pycatdap/**` を変更する
  PR で非 slow subset を実行し、`gh-pages` の baseline と比較した delta を **PR コメント
  (レビューコメント)** として投稿 (`comment-always`、`pull-requests: write` 必須)。履歴は書き換えず (`auto-push` /
  `save-data-file: false`)、PR を**ブロックしない** (`fail-on-alert: false`)。same-repo PR
  限定 (fork PR は read-only token のため検証のみ)。これで #161 (Phase 2+3) 完了。

### Changed

- `optimal_binning` の auto-accuracy (`accuracy=None`) が初期ビン数を上限化 (#164, H-0024)。
  最小ギャップが範囲に対し `_MAX_AUTO_BINS=256` を超える初期ビンを生む高カーディナリティ連続
  データでは accuracy を `range/256` に広げ `UserWarning` を出す。これにより従来ハング/OOM して
  いた全ユニーク連続 float (例: 10万行 >200s 未完了) が短時間で完了 (実測 0.245s)。
  **明示 `accuracy` は従来通り verbatim** (R 厳密照合・既存挙動に影響なし)。細かい制御は
  明示 `accuracy=` を渡す。catdap2 / target_pair の auto パスも同経路で恩恵。

### Removed

- **BREAKING**: `pycatdap.datasets.load_hello_goodbye` と同梱データ
  `hello_goodbye.csv.gz` を削除 (#156, H-0025)。HelloGoodbye は R `catdap` 由来で
  **GPL (>=2)・Copyright ISM** のため、MIT 配布物 (wheel) に同梱すると下流 (LizyStudio 等
  permissive) へ GPL が伝播する。再構成不可 (13954×56 匿名) なため除去。tutorial 04 は
  同形状の**合成データ**に書き換え。GPL 化は下流非互換、ISM 許諾は取得不可のため同梱解除を選択。
- **BREAKING**: `pycatdap.datasets.load_health_data` と同梱データ `health_data.csv` を
  配布物から除去 (#156, H-0025)。HealthData も catdap 由来 (GPL/ISM)。R bit-exact 照合の
  土台のため、**非配布の test fixture** (`tests/fixtures/health_data.csv`、wheel/sdist 除外、
  `NOTICE` で帰属明記) として保持し検証は CI で継続。tutorial 01 / quickstart / README の
  デモは permissive な `load_heart_disease` (UCI) に差替。wheel・sdist に catdap GPL データは
  含まれない (`uv build` で確認)。

## [0.13.0] — 2026-06-07

### Added

- D5 データセット fetcher を追加 (#25, H-0017)。スライス発見・全カテゴリカル CATDAP
  のデモ/検証用 UCI 3 データセットを download-on-demand で取得する。既存 D4 fetcher と
  同じ `sklearn.datasets.fetch_openml` ラッパ流儀で、新規依存なし (既存 `[data]` extra)。
  - `pycatdap.datasets.fetch_wine_quality()` — UCI Wine Quality (red+white 結合、
    6,497 行)。`color ∈ {red, white}` 列を付与、target は `quality`。
  - `pycatdap.datasets.fetch_bank_marketing()` — UCI Bank Marketing (45,211 行)。
    OpenML の generic 列 `V1..V16` を UCI 公式名 (`age`, `job`, ...) に rename、
    target は `y`。
  - `pycatdap.datasets.fetch_mushroom()` — UCI Mushroom (8,124 行、全列カテゴリカル)。
    target は `class`。
- pysubgroup interop measure `pycatdap.measures.AICMeasure` を追加 (#31, H-0018)。
  ΔAIC を pysubgroup の binary-target quality function として公開し、
  `pysubgroup.BeamSearch` / `SimpleDFS` で AIC をスコアに subgroup discovery を実行できる。
  pysubgroup は optional 依存で、pycatdap の extra には含めず明示インストール
  (`pip install pysubgroup`) する (pysubgroup が `numpy<2.0.0` を pin しており、extra 化
  すると uv の universal lock がその制約を全 install に伝播させ numpy 2.x を壊すため)。
  `pycatdap.measures` の import は pysubgroup を必須としない (lazy export)。ΔAIC に健全な
  上界がないため `optimistic_estimate` は提供せず、Apriori / DFS は対象外
  (BeamSearch / SimpleDFS 専用)。ガイド: `docs/interop/pysubgroup.md`。
- `to_divexplorer_format()` に `schema="divexplorer"` を追加 (#32, H-0019)。
  `ErrorAnalysisResult` / `SliceDiscoveryResult` の両方で、DivExplorer 0.2.x の実カラム
  `support / itemset / error / error_div / error_t / length / support_count` を直接出力できる。
  既定 `schema="native"` は従来出力のまま不変 (後方互換)。`support` / `error_div` 算出のため
  `SliceDiscoveryResult` に additive フィールド `n_total` / `base_error_rate` を追加
  (引数 `n_total=` / `overall_error_rate=` で上書き可)。`error_t` は pycatdap 独自統計
  (measure_value / pearson_residual) で DivExplorer の t 値とは異なる旨を docs に明記。
  divexplorer は heavyweight (sklearn 等を pull) なため pyproject に含めず、cross-test は
  明示 `pip install divexplorer` でローカル検証。ガイド: `docs/interop/divexplorer.md`。

## [0.12.3] — 2026-06-05

### Changed

- R catdap 1.3.5 との strict 数値照合を実稼働化 (#10, #30)。`generate_reference.R`
  が catdap 1.3.5 の実 API と不整合で実行できなかった問題を修正し、参照 CSV を
  生成・コミット。照合は AIC エンジンの厳密一致を検証する: (1) catdap1 のカテゴリ
  列、(2) catdap2 のカテゴリ (`pool=2`) 単変数、(3) 連続変数を R の選んだカット点で
  ビン化した場合の AIC 等価。連続変数の binning 選択は pycatdap が AIC 貪欲マージ
  (より AIC 最適) を採用しており R の粗い split とは設計が異なるため、選択そのものは
  照合対象外とする (CONTRIBUTING の「R版との照合」参照)。

## [0.12.2] — 2026-06-03

### Changed

- 開発品質ゲートを整備 (#34)。ユーザー向け API への影響はなし。
  - `mypy --strict` を `IPython.*` の `follow_imports = "skip"` 化により、IPython
    のインストール有無にかかわらず同一結果 (0 エラー) に統一。
  - ruff に pydocstyle (`D`, numpy convention) を追加し、public モジュールの
    docstring 規約を強制。既存の docstring 違反 17 件を修正。
  - pre-commit に `mypy --strict` のローカルフックを追加。
  - `make test` / `make ci` を develop CI と同じく slow テスト除外に変更し、
    ローカルでネットワーク依存の D4 fetcher がハングする問題を解消。フル実行は
    `make test-all` に分離。

### Documentation

- DivExplorer 相互運用ガイド `docs/interop/divexplorer.md` を追加 (#32)。pycatdap の
  `to_divexplorer_format()` 出力と DivExplorer の実スキーマ (0.1.x / 0.2.x 両世代を
  ソース照合) の対応表、AIC↔divergence のセマンティクス対応、DivExplorer 0.2.x 形式
  へ整形する adapter レシピを記載。実スキーマ完全互換 (データ契約変更) は v0.13.0
  (#32) で対応予定。
- 公開 Roadmap ページ `docs/project/roadmap.md` を実態へ更新。v0.3.0〜v0.12.0 を
  依然「planned」と誤記していたのを released に修正し、v0.12.2 housekeeping /
  v0.13.0 / v0.14.0 / v1.0.0 の計画を反映 (PLAN.md と整合)。
- チュートリアル名から内部フェーズ呼称を除去し公開名に統一 (#144)。PLAN.md を
  v0.12.1 出荷実態へ整合 (#143)。

## [0.12.1] — 2026-05-30

### Added

- `pycatdap.error.discover_error_slices` に `max_candidates` パラメータ
  (デフォルト 200,000) と `SliceDiscoveryResult.truncated` フィールドを追加。
  support 枝刈りはセルの**サイズ**を制限するが**個数**は制限しないため、大規模・
  高カーディナリティデータで候補が組合せ爆発しメモリ/時間を使い尽くす恐れがあった
  (2026-05-30 の OOM インシデント)。上限到達時は探索を打ち切り `truncated=True` を
  立てて警告する (サイレント打ち切りなし)。閾値未満では結果は従来と完全一致
  (HISTORY H-0016)。

### Fixed

- `discover_error_slices`: `category` dtype で渡された**数値列**(例
  `read_csv(dtype="category")`)が連続値として AIC binning されず、生の
  高カーディナリティカテゴリ扱いになって候補が組合せ爆発する不具合を修正
  (H-0016 follow-up、2026-05-30 OOM の根本トリガー)。`_is_continuous` が
  数値カテゴリの `category` dtype を連続値として検出するようになった。文字列
  カテゴリは従来どおりカテゴリ変数のまま。

### CI

- `actions/upload-pages-artifact` を v3→v5、`actions/deploy-pages` を v4→v5 に
  更新 (Dependabot #136 / #137 を develop へ統合)。

## [0.12.0] — 2026-05-30

このリリースは **H-0015 Phase M** に対応し、v0.12.0 の LizyStudio 統合
イネーブルメントと、誤差分析 arc の積み残しを解消する。BLUEPRINT.md §5.7 / §5.8、
HISTORY.md H-0015、Issue #21 を参照。

### Added

- **回帰スライス探索**: `pycatdap.error.discover_error_slices` が回帰タスクに対応
  (設計 D1)。`|y_true - y_pred|` を `abs_residual_pool` で AIC binning し、
  最大平均 |residual| のビンを binary `high_residual` 誤差カテゴリとして
  既存の 2 カテゴリ機構(support 枝刈り・measures・ΔAIC scoring)を共有再利用する。
  新パラメータ `n_bins`(回帰のみ)。従来の `NotImplementedError` を解消。
- **回帰 / 多クラス calibration reliability plot**:
  `pycatdap.error.regression_calibration_curve`(`pred_mean × actual_mean`、
  軸は `[0,1]` 非クランプ)/ `pycatdap.error.multiclass_calibration_curve`
  (one-vs-rest をクラスごとに `[0,1]` 正方形へオーバーレイ)。matplotlib / plotly
  両 backend。既存の二値 `calibration_curve` は無変更。
- **多クラス confusion ラベル**: `pycatdap.error.multiclass_confusion_label`
  — クラスごとの one-vs-rest TP/FP/FN/TN を `Mapping[class, pd.Series]` で返す
  (二値 `confusion_label` コアを再利用、二値 API は無変更)。
- **`.to_plotly_json()` 契約テスト**: 全結果型の FLAT / SECTIONED 形状・安定キー・
  JSON 安全性(`allow_nan=False`)・`plotly.graph_objects.Figure(spec)` 互換を
  検証する契約スイート(`tests/contract/`)。契約は BLUEPRINT §5.7.1 に明文化。

### Fixed

- `DescribeResult.to_plotly_json()` が NaN セル(カテゴリ列の mean/std)を含み
  `json.dumps(allow_nan=False)` を壊していたのを修正。非有限値を `None` に置換する
  共有ヘルパ `pycatdap._jsonsafe.scalar_to_json` を抽出(`profile.py` も再利用)。

## [0.11.0] — 2026-05-29

このリリースは **H-0014 Phase L** に対応し、ML 誤差分析 arc を完成させる。
**多変数サブグループの自動発見**(`discover_error_slices`)・**コホート比較**
(`compare_cohorts`)・**ドリフト検出**(`detect_drift`)を追加し、さらに
Phase K で先送りした **回帰 / multi-class calibration** を同梱する。
BLUEPRINT.md §5.8 / Issue #20 を参照。

主要な追加:
- `pycatdap.error.discover_error_slices` — 予測誤差が集中する多変数コホートを
  AIC で自動発見。**support(Apriori, anti-monotone)ベースの健全な枝刈り**
  (ΔAIC は健全な上界を持たないため不採用 — HISTORY H-0014 §C)。pluggable
  measure(`"aic"`/`"cramers_v"`/`"mutual_info"`/callable, FR-9)。
- `pycatdap.error.compare_cohorts` / `detect_drift` — コホート間の分布差・関係性
  シフトを ΔAIC で定量化。Sweetviz 風 `to_html` レポート。
- `pycatdap.error.regression_calibration_table` / `regression_calibration_error`
  — 回帰の predicted-vs-actual 分位 calibration。
- `pycatdap.error.multiclass_calibration_table` /
  `multiclass_expected_calibration_error` — one-vs-rest の多クラス calibration。

### Added — Phase L slice discovery & drift (`pycatdap.error`)

- `discover_error_slices(df, y_true, y_pred, *, max_vars=3, measure="aic",
  top_k=10, min_support=30, columns=None) -> SliceDiscoveryResult` —
  多変数サブグループ発見(分類のみ)。連続列は誤差ラベルに対して AIC binning。
  `SliceDiscoveryResult` は `to_divexplorer_format()` / `to_dict()` を提供。
- `ErrorSlice` / `SliceDiscoveryResult` — 多変数スライスの不変コンテナ
  (単変数 `Slice` とは別型、後方互換)。
- `compare_cohorts(df_a, df_b, *, response=None) -> CohortComparison` —
  `summary`(特徴別 ΔAIC + 最大分布差)・`distributions`・任意の
  `response_delta`。`to_html(path=)` / `to_dict()`。
- `detect_drift(df_train, df_prod, *, y_true=None, y_pred=None) -> DriftReport`
  — 特徴を |ΔAIC| 降順でランク。`y_true`/`y_pred` 指定時は prod 誤差率を併記。

### Added — calibration follow-up (`pycatdap.error`)

- `regression_calibration_table(y_true, y_pred, *, n_quantiles=10)` /
  `regression_calibration_error(...)` — 回帰 calibration(純 numpy)。
- `multiclass_calibration_table(y_true, y_proba, *, classes=None,
  strategy="aic", n_bins=10)` / `multiclass_expected_calibration_error(...)`
  — one-vs-rest。既存の二値 calibration コアを再利用(二値パスは無変更)。

### Changed

- `error/_backend.py` を新設し、`confusion.py` / `residual.py` /
  `calibration.py` に重複していた plot backend dispatch を集約(挙動不変)。

### Docs

- Notebook 14(Phase L)を追加し、mkdocs nav に登録。

## [0.10.0] — 2026-05-29

このリリースは **H-0013 Phase K** に対応し、ML 誤差分析 arc に
**キャリブレーション診断**(二値分類)を追加する。pycatdap 固有の
**AIC 最適 binning** を確率軸に適用し、reliability diagram・Brier
score・ECE/MCE を提供する。`error_analysis()` に `y_proba=` を渡せば
`ErrorAnalysisResult.calibration_curve()` で 1 メソッド可視化できる。
BLUEPRINT.md §5.8 / Issue #19 を参照。

主要な追加:
- `pycatdap.error.calibration_curve / calibration_table` — reliability
  diagram(Wilson 95% CI)と背後の per-bin テーブル。
- `pycatdap.error.brier_score / expected_calibration_error /
  maximum_calibration_error` — スカラーメトリクス。
- `ErrorAnalysisResult.y_proba` フィールド + `calibration_curve()`
  delegation メソッド。`error_analysis(..., y_proba=)` で populate。

### Added — Phase K calibration (`pycatdap.error`)

- `calibration_curve(y_true, y_proba, *, strategy="aic"|"equal_width"|"quantile",
  n_bins=10, backend="matplotlib"|"plotly", **kwargs) -> Axes | Figure` —
  reliability diagram。`y = x` 完全校正線 + Wilson 95% 二項信頼区間。
  matplotlib は `ax=` 受け入れ `Axes`、plotly は `Figure` を返す。
  `strategy="aic"`(既定)は確率軸を `_pooling.optimal_binning` で AIC 最適
  binning(初期グリッドは有界化、連続確率でもビン爆発しない)。
- `calibration_table(y_true, y_proba, *, strategy="aic", n_bins=10) -> pd.DataFrame`
  — `bin_low/bin_high/n/prob_pred/prob_true/ci_low/ci_high`。占有ビンのみ。
  メトリクスと diagram の single source of truth。
- `brier_score(y_true, y_proba) -> float` — `mean((y_proba - y_true)**2)`。
  sklearn `brier_score_loss`(二値)と一致。
- `expected_calibration_error(...) / maximum_calibration_error(...) -> float`
  — ビン重み付き平均ギャップ / 最悪ビンギャップ。空ビンは除外。
- `ErrorAnalysisResult.y_proba`(既定 `None`、`__post_init__` freeze)+
  `ErrorAnalysisResult.calibration_curve(*, strategy, n_bins, backend, **kwargs)`
  delegation。`error_analysis(..., y_proba=)` で保持。

### Notes

- Wilson 信頼区間は pure-numpy(scipy 非依存)。
- スコープは**二値分類のみ**。回帰 calibration(predicted-vs-actual quantiles)と
  multi-class(one-vs-rest)は v0.11.0 へ defer。
- 破壊的変更なし。`y_proba` 追加は既存コンストラクタ・`error_analysis()` 呼び出しに
  無影響(`to_dict()` / `to_plotly_json()` スキーマ不変)。

## [0.9.0] — 2026-05-29

このリリースは **H-0012 Phase I+J** に対応し、ML 誤差分析 arc の
**可視化レイヤー**(classification confusion + regression residual)
と、`ErrorAnalysisResult` への delegation メソッドを追加する。
v0.8.0 で出荷した `error_analysis()` の結果を、直接 1 メソッド呼び出し
で可視化できるようになる。BLUEPRINT.md §5.8 / Issue #18 を参照。

主要な追加:
- `pycatdap.error.plot_confusion / plot_confusion_by_slice / confusion_aic`
  — Phase I 分類エラー可視化 + ΔAIC スコア。
- `pycatdap.error.residual_plot / residual_by_category / residual_pool_plot`
  — Phase J 回帰残差可視化(scatter / box / AIC pooling histogram)。
- `ErrorAnalysisResult.y_true / .y_pred` — 生ラベルを result に保持
  (H-0009 immutable pattern で `__post_init__` 内 freeze)。
- `ErrorAnalysisResult.plot_confusion() / .residual_plot()` — 直接呼び
  delegation メソッド。binary + multi-class + regression dispatch。

### Added — Phase I classification visualisation (`pycatdap.error`)

- `plot_confusion(y_true, y_pred, *, labels=None, normalize=None,
  backend="matplotlib"|"plotly", **kwargs)` — N×N confusion matrix
  heatmap、多クラス対応、4 normalize モード(`"true"`/`"pred"`/`"all"`/`None`)
  サポート。matplotlib backend は `ax=` 受け入れ、`Axes` を返す。plotly
  backend は `Figure` を返す。
- `plot_confusion_by_slice(df, y_true, y_pred, var, *, labels=None,
  n_cols=3, normalize="true", backend=..., **kwargs)` — `var` カテゴリ別
  small-multiples confusion グリッド。**matplotlib backend は `Figure` を
  返す**(H-0012 §F-bis 例外、multi-panel のため `Axes` 規約から逸脱)。
- `confusion_aic(y_true, y_pred) -> float` — 予測の情報量を ΔAIC で
  定量化。`pycatdap._aic.compute_delta_aic` の薄いラッパー。**負ほど
  informative**(`target_analysis` / `catdap1` の既存規約に従う)。
  Issue #18 本文は「positive when informative」だが、プロジェクト規約
  優先のため反転(H-0012 §A5 で理由明記)。

### Added — Phase J regression residual visualisation (`pycatdap.error`)

- `residual_plot(y_true, y_pred, *, kind="scatter_pred_resid"|
  "scatter_true_pred"|"histogram", color_by=None, backend=..., **kwargs)`
  — 3 種類の診断プロット。`color_by=` で散布図に第 3 変数の色分け追加。
- `residual_by_category(df, y_true, y_pred, var, *, bins=None,
  backend=..., **kwargs)` — `var` 別の残差 box plot。連続 var は
  `bins=None` で `_pooling.optimal_binning`(AIC ベース、残差符号を proxy
  response として使う)、`bins=int` で等幅 binning。Categorical dtype は
  declared order を honor。
- `residual_pool_plot(y_true, y_pred, *, n_bins=4, backend=..., **kwargs)`
  — |residual| ヒストグラム + `residual_label(method="aic_pool")` 由来の
  境界線オーバーレイ。AIC マージ後の bin 数は `n_bins=` より少ない場合あり。

### Added — `ErrorAnalysisResult` delegation (`pycatdap.error._result`)

- 新規フィールド `y_true: NDArray | None = None` / `y_pred: NDArray | None = None`
  — 生ラベルを result に保持。default `None` のため既存の直接構築は
  影響なし(cross-check Claim 3 mitigation)。
- `__post_init__` で `None` ガード付きの numpy buffer freeze
  (`writeable = False`)。`error_analysis()` ラッパーは `.copy()` で
  defensive copy してから渡すため、呼び出し側元配列の freeze は防ぐ。
- `ErrorAnalysisResult.plot_confusion(*, backend="matplotlib"|"plotly",
  **kwargs)` — 内部で `pycatdap.error.plot_confusion(self.y_true,
  self.y_pred, **kwargs)` を呼ぶ delegation。**binary AND multi-class**
  両方で動作(H-0012 §F-ter — Phase H wrapper が multi-class で
  `error_label` に fallback しても、`y_true`/`y_pred` は保持されているので
  N×N ヒートマップは描画可能)。regression / 不在ラベルで `ValueError`。
- `ErrorAnalysisResult.residual_plot(*, backend=..., **kwargs)` — 同様の
  delegation、regression 専用、classification / 不在ラベルで `ValueError`。

### Changed

- 既存 `target_analysis` / `error_analysis` / `confusion_label` 等の API
  には変更なし。Phase I+J は純粋な追加。

### Fixed — Issues closed

- Closes #18 (Phase I+J Classification & regression error visualization)

### Breaking changes

- なし。既存 v0.8.0 API は全て後方互換。`ErrorAnalysisResult` の
  コンストラクタ署名変更は default `None` フィールド追加のため非破壊。

## [0.8.0] — 2026-05-29

このリリースは **H-0011 Phase H** に対応し、ML 誤差分析 arc の
ワンコール入口となる **`error_analysis()`** と、Phase H デモ用に
**D4 fetch データセット**(scikit-learn 経由)を同梱する。
BLUEPRINT.md §5.8 / Issue #17 / Issue #24 を参照。

主要な追加:
- `pycatdap.error_analysis(df, y_true, y_pred)` — task auto-detect +
  Phase G ラベリング + `target_analysis` の合成によるワンコール ML
  誤差分析。`ErrorAnalysisResult` を返す。
- `pycatdap.ErrorAnalysisResult` / `pycatdap.Slice` — v0.6.1 H-0009
  immutable pattern(`tuple` / `MappingProxyType` / `__post_init__`
  numpy freeze)を最初から適用した frozen dataclass。
- `pycatdap.datasets.fetch_california_housing / fetch_adult_income /
  fetch_compas` — D4 ベンチマークデータセット。新規 `pycatdap[data]`
  extras(`scikit-learn>=1.3`)。

### Added — Phase H one-call wrapper (`pycatdap.error_analysis`)
- `error_analysis(df, y_true, y_pred, *, task="auto", top_k=5,
  positive=None, residual_method="aic_pool", n_bins=4, bins=None,
  criterion="bic")` — Phase G の `error_label` / `confusion_label` /
  `residual_label` と `target_analysis` を合成し、`feature_ranking`
  + `top_slices` + (binary 時)`confusion` を 1 つの結果に bundle。
- `y_true` / `y_pred` は列名(`str`)/`pd.Series`/`np.ndarray` の 3
  形式を受け入れ。
- Task dispatch: `auto` は `_detect_task` 経由、classification + binary
  → `confusion_label`、classification + 3+ unique → `error_label`
  (multiclass guard、H-0010 §C の `NotImplementedError` を回避)、
  regression → `residual_label`。
- Slice extraction: `top_k` 変数のみ走査、`|pearson_residual| >= 2.0`
  のセルを `Slice` として surfacing、`|residual|` 降順で `3 * top_k`
  までキャップ。多変数 subgroup discovery は Phase L(v0.11.0)で対応。
- 実装 safeguards(cross-check 2026-05-28 で抽出):
  - **F-1**: `__pycatdap_*_label__` 列が既存する場合に明示 `ValueError`
  - **F-2**: 完璧な分類器(`pd.crosstab` が FP/FN 行を drop する)で
    KeyError しないよう `confusion` を canonical TP/FP/FN/TN 順に
    reindex
  - **F-3**: `equal_pooling` boundaries が ascending sort であること
    を確認、residual-label slice 抽出で `bin_0` = under、最大番号 bin
    = over の前提を保証

### Added — `ErrorAnalysisResult` / `Slice` データクラス
- `ErrorAnalysisResult` フィールド:
  `task` / `label_kind` / `response_name` / `feature_ranking`(numpy
  buffer frozen)/ `top_summaries`(`MappingProxyType`)/ `top_slices`
  (`tuple[Slice, ...]`)/ `confusion`(`pd.DataFrame | None`、frozen)
  / `residual_pooling`(`MappingProxyType | None`、`dict` 入力は
  `__post_init__` で defensive copy)/ `n_rows` / `n_correct` /
  `n_incorrect` / `mae` / `rmse`。
- `Slice` フィールド:
  `variable` / `category` / `error_category` / `n_in_slice` /
  `n_error_in_slice` / `error_rate` / `pearson_residual` / `delta_aic`。
- 5-method serialisation contract:
  - `show()` — Jupyter / stdout 両対応サマリ
  - `to_dict()` — JSON-safe Python dict
  - `to_html(path=None)` — self-contained jinja2 + Plotly inline
    HTML(atomic write、`pycatdap[plotly]` 未導入時は明示 `ImportError`)
  - `to_plotly_json()` — `feature_ranking` / `confusion` / 各
    `top_summaries` を section dict として返す(DP-4、LizyStudio
    直接消費可)
  - `to_divexplorer_format()` — DivExplorer subgroup API 互換 flat
    DataFrame(Phase L で完全統合、Phase H はフォーマット互換のみ)

### Added — D4 fetch demo datasets (`pycatdap.datasets`)
- `fetch_california_housing()` — sklearn 同梱の California Housing
  (20,640 × 9)。回帰タスク、`MedHouseVal` がターゲット。
- `fetch_adult_income()` — OpenML id `adult` v2(~48,842 × 15)。
  binary classification、`class` がターゲット(`<=50K` / `>50K`)。
  Fairness 解析の文脈で広く利用。
- `fetch_compas()` — OpenML id `compas-two-years` v4(~5,278 × 14)。
  ProPublica COMPAS 二年再犯予測、fairness-critical な demo データ。
  docstring に ProPublica 経由のバイアス出典 disclaimer 明記。
- 共通: scikit-learn 未導入時は明示 `ImportError`(`pycatdap[data]`
  extras を案内)。HTTP/retry/checksum/cache は sklearn に委譲
  (`~/scikit_learn_data/`、`SCIKIT_LEARN_DATA` env で上書き可)。

### Added — Dependencies / extras
- 新規 `pycatdap[data]` extras: `scikit-learn>=1.3`。
- `pycatdap[all]` extras に `scikit-learn>=1.3` を統合。
- `[tool.mypy.overrides]` に `sklearn.*` を追加(stubs 未提供)。

### Added — Documentation
- Tutorial **Notebook 11** (`docs/tutorials/11-phase-h-error-analysis.ipynb`)
  — binary classification / multiclass / regression の 3 経路 +
  5-method serialisation + F-1 / F-2 / F-3 safeguards デモ。
- BLUEPRINT.md §5.8 を「Phase H 実装済 v0.8.0」に更新、データクラス
  契約を実装と一致させる(immutable パターンを正式記載)。
- README.md quickstart に `error_analysis()` セクション追加、Phase G
  セクションも v0.7.0 → v0.8.0 のブリッジ説明を加筆。

### Fixed — Issues closed
- Closes #17 (Phase H `error_analysis()` one-call wrapper)
- Closes #24 (Data D4: Adult Income / COMPAS / California Housing)

### Breaking changes
- なし。既存 v0.7.0 API は全て後方互換。

## [0.7.0] — 2026-05-28

このリリースは **H-0010 Phase G** に対応し、ML 誤差分析 arc の基盤となる
**誤差ラベリングユーティリティ** と、Phase G チュートリアル用に
**D3 demo データセット** を同梱する。BLUEPRINT.md §3.1 / §5.8 を参照。

主要な追加:
- `pycatdap.error.error_label / confusion_label / residual_label / abs_residual_pool`
  — 予測結果を categorical Series にラベル付け
- `pycatdap.error._detect_task` — task auto-detection ヒューリスティック
- `pycatdap.datasets.load_german_credit / load_heart_disease / load_penguins`
  — D3 demo データセット(UCI / Palmer Penguins)

### Added — Phase G error labeling (`pycatdap.error`)
- `error_label(y_true, y_pred)` — 任意 task で予測の正誤を
  `pd.Series("correct" | "incorrect")` で返す。
- `confusion_label(y_true, y_pred, *, positive=None)` — 二値分類で
  TP/FP/FN/TN を `pd.Series` で返す。`positive=None` の時は 2 ユニーク値の
  片方(大きい方)を自動選択。**multiclass は `NotImplementedError`**(H-0010 §C
  により one-vs-rest は v0.8.0+ 後続)。
- `residual_label(y_true, y_pred, *, method="aic_pool", n_bins=4)` —
  回帰残差を 3 つの method(`aic_pool` / `quantile` / `equal_width`)で
  ビン化。`aic_pool` は `pycatdap._pooling.equal_pooling` を再利用。
- `abs_residual_pool(y_true, y_pred, *, n_bins=4)` — `|y_true - y_pred|` を
  AIC pooling で binned categorical に。
- `_detect_task(y_true, y_pred)` — 文字列/object → classification、
  両方 int で <= 20 ユニーク → classification、float in [0,1] vs binary
  y_true → classification、それ以外 → regression。

Phase G は **意図的に新規 dataclass を導入していない**。H-0009 で対処した
shallow-freeze pattern の再発を防ぐため、すべて `pd.Series` で返す。
`ErrorAnalysisResult` は Phase H(v0.8.0)で v0.6.1 immutable pattern を
最初から適用して導入する。

### Added — D3 demo datasets (`pycatdap.datasets`)
- `load_german_credit()` — UCI Statlog German Credit(1000 × 21)。
  Binary classification benchmark。`class` ラベルは `"good"` / `"bad"`、
  700/300 split。Public domain via OpenML id `credit-g` v1。
- `load_heart_disease()` — UCI Cleveland Heart Disease processed
  subset(303 × 14)。Binary classification、`target` ラベルは 0/1。
  全列 numeric。CC BY 4.0 via OpenML id `heart-disease` v1。
- `load_penguins()` — Palmer Penguins(344 × 7)。3 クラス分類
  `species ∈ {Adelie, Chinstrap, Gentoo}`。CC0 1.0 via OpenML id
  `penguins` v1。

データセット issue は **独立リリースとして扱わず、それを使う Phase に同梱**
する方針(2026-05-28 architect レビュー、PLAN.md §3.3 で文書化)。D3 は
v0.5.0 → v0.6.0 と 2 回スリップしたが、Phase G が demo データを必要とする
ため自然な fold-in タイミングとして v0.7.0 にまとめた。

### Added — Tutorial
- `docs/tutorials/10-phase-g-error-labeling.ipynb` — German Credit と
  合成回帰データで Phase G API を体系的にデモ。Phase H への接続を解説。

### Changed
- BLUEPRINT.md §3.1 の `error/` ツリーを更新(`_labels.py` 実装済を反映)。
- BLUEPRINT.md §5.8 の Phase G セクションを「v0.7.0 で実装済」に格上げ。

### References
- HISTORY.md H-0010 (Phase G + D3 dataset folding decision)
- Issue #16 (Phase G)、Issue #23 (D3 datasets)

## [0.6.1] — 2026-05-28

### Changed — API hardening (breaking for callers that mutated result objects)
H-0009: 4 `@dataclass(frozen=True)` types shipped in v0.6.0 had mutable
internal fields (`list` / `dict` / `pd.DataFrame`) despite `frozen=True`.
This contradicted the "NEVER mutate" rule and allowed silent corruption
of result objects. Fixed in v0.6.1 before Phase G (v0.7.0) inherits the
same shallow-freeze pattern:

- `SuiteResult.checks` is now `tuple[CheckResult, ...]` instead of
  `list[CheckResult]`. Call `list(result.checks)` to get a mutable copy.
- `CheckResult.affected_columns` is now `tuple[str, ...]` instead of
  `list[str]`. Call `list(...)` to get a mutable copy.
- `TargetAnalysisResult.top_summaries` is now a read-only
  `Mapping[str, ...]` (`types.MappingProxyType`). Reads, iteration, and
  `.items()` work as before; `__setitem__` / `__delitem__` raise
  `TypeError`. Call `dict(...)` to get a mutable copy.
- `TargetAnalysisResult.ranking` is documented read-only and the
  underlying numpy buffer is frozen via `__post_init__` setting
  `.flags.writeable = False`. Element assignment (`df.values[i] = x`)
  raises; DataFrame-level operations (`drop`, `assign(inplace=False)`)
  still allocate new buffers and remain available. Call `.copy()`
  before mutating in place.

Pre-v0.6.0 result objects with the same pattern
(`QualityReport.warnings`, `ProfileResult.variables`,
`EDADescribe.summary`, etc.) are deferred to a follow-up issue for
staged migration before v1.0 — fixing them all together would inflate
this patch beyond a focused release.

### CI / Release infrastructure
- `auto-release.yml` now dispatches `release.yml` automatically via
  `workflow_dispatch` after creating the tag and GitHub Release.
  Previously the default `GITHUB_TOKEN`-pushed tag did not fire
  `release.yml`'s `push: tags: [v*]` trigger (recursive-trigger
  suppression), forcing a manual `gh workflow run "Release to PyPI"`
  step on every release from v0.3.0 through v0.6.0. The new step uses
  `workflow_dispatch`, which is exempt from the recursive-trigger
  restriction and works with `GITHUB_TOKEN` (no PAT required).
  Requires `permissions: actions: write` on `auto-release.yml`.

## [0.6.0] — 2026-05-28

このリリースは H-0008 Phase D に対応し、**target 駆動分析と CI 統合可能な
品質スイート** を追加する。v0.5.0 の flagship `profile()` を補完する 4 つの
新規公開 API（`quality_report` / `target_analysis` / `pycatdap.measures` /
`pycatdap.suite`）と、`association_matrix(measure=...)` の non-AIC 拡張を
含む。詳細は HISTORY.md H-0008 および以下の節を参照。

主要な追加:
- `pycatdap.quality_report(df).passed` — CI gate 用の高速データ品質スキャン
- `pycatdap.target_analysis(df, response)` — ΔAIC ランキング + 上位 K の TargetSummary
- `pycatdap.measures.{aic, cramers_v, mutual_info, register}` — pluggable interestingness 指標
- `pycatdap.association_matrix(df, measure="cramers_v")` — 非 AIC 関連度行列
- `pycatdap.suite.AICIndependenceSuite(df, response).run().passed` — deepchecks 風 CI スイート

### Added
- Tutorial Notebook 09 — `docs/tutorials/09-phase-d-target-analysis-and-suite.ipynb`
  walks through every Phase D API on the Titanic dataset:
  `quality_report` → `target_analysis` → `pycatdap.measures.*` →
  `pycatdap.suite.AICIndependenceSuite` with the
  `assert suite_result.passed, suite_result.summary()` CI idiom
  (H-0008 PR-D6).
- `pycatdap.suite` subpackage — deepchecks-style CI-integrable suite
  per Issue #15 (H-0008 PR-D5). Public API:
  - `pycatdap.suite.AICIndependenceSuite(df, response=...).run() ->
    SuiteResult` — default bundle of the 4 standard checks
  - Individual checks: `ConstantColumnCheck`, `HighCardinalityCheck`,
    `IndependenceCheck`, `PoolingSuggestionCheck` (all
    `@dataclass(frozen=True)` so thresholds are immutable; no
    `eval()` / string DSL anywhere — safe on untrusted DataFrames)
  - `SuiteResult` with `.passed` boolean for `assert suite_result.passed`,
    `.failures` (all non-passing checks including `"info"`-severity),
    `.summary()`, `.show()`, `.to_html(path)`, `.to_dict()`,
    `.to_plotly_json()`
- `association_matrix(df, measure=...)` extension — dispatch on any
  registered :mod:`pycatdap.measures` measure. ``measure="aic"``
  (default) keeps the existing :func:`target_summary`-based path;
  ``"cramers_v"`` / ``"mutual_info"`` / custom measures use a generic
  crosstab path with uniform ``pd.qcut`` binning of continuous columns
  (H-0008 PR-D5).
- `pycatdap.measures` subpackage with a pluggable interestingness-
  measure registry (BLUEPRINT §5.11, H-0008 PR-D4). Each measure has
  the uniform signature `Callable[[npt.NDArray[np.float64]], float]`.
  Standard measures shipped:
  - `pycatdap.measures.aic(cross_freq)` — ΔAIC (negative = informative)
  - `pycatdap.measures.cramers_v(cross_freq)` — Cramér's V (0..1,
    pure-numpy, no scipy dependency)
  - `pycatdap.measures.mutual_info(cross_freq)` — mutual information
    in nats (pure-numpy)
  - `pycatdap.measures.register(name, fn)` / `get(name)` /
    `list_measures()` for custom measures (pysubgroup / DivExplorer
    interop, Issues #31 / #32)
- `pycatdap.target_analysis(df, response)` — target-driven ΔAIC ranking
  of every non-response column. Keeps the full `TargetSummary` /
  `RegressionTargetSummary` for the top-K most informative columns
  (`top_k=5` by default). Exposes `.show()`, `.to_html(path)`,
  `.to_dict()`, and `.to_plotly_json()` matching the
  `ProfileResult` 4-method contract; HTML report embeds each top-K
  cross-tab inline via Plotly (H-0008 PR-D3).
- `pycatdap.TargetAnalysisResult` re-export.
- `pycatdap.quality_report(df)` — focused data-quality scan returning
  a `QualityReport` dataclass. Shares the warning logic of `profile()`
  via the new `src/pycatdap/_quality.py` helper but skips
  `association_matrix` / `catdap2`, so it stays fast on wide CI frames.
  Exposes `.passed` (boolean for `assert qr.passed`), `.by_severity()`,
  `.by_kind()`, `.show()`, `.to_html(path)`, `.to_dict()`, and
  `.to_plotly_json()` (H-0008 PR-D2).
- `pycatdap.QualityReport` re-export.

### Changed
- Internal refactor: `_scan_quality` lifted from `pycatdap.profile`
  into `pycatdap._quality` so `quality_report` / `profile` /
  `pycatdap.suite` share one helper. Public surface unchanged
  (H-0008 PR-D1).
- `BLUEPRINT.md` §3.1 / §5.10 / §5.11 updated to reflect the shipped
  Phase D module structure and APIs (H-0008 PR-D6).
- `README.md` Quickstart now shows the target-analysis / quality
  report / suite / measures workflow (H-0008 PR-D6).
- `SuiteResult.warnings` → `SuiteResult.failures` (rename, H-0008
  PR-D6 quality pass). The previous name was misleading because the
  property returned ALL non-passing checks regardless of severity,
  including `"info"`-severity findings that do not flip `.passed`
  to `False`. The list semantics are unchanged. Pre-release rename;
  no users yet depend on `.warnings` since v0.6.0 is not yet
  published.

### Fixed
- `quality_report(df)` and `profile(df)` no longer raise
  `ZeroDivisionError` on a 0-row DataFrame — `_scan_quality` skips
  columns with `n_obs == 0` and returns an empty warnings list
  (H-0008 PR-D6 quality pass; caught by python-reviewer).
- `pycatdap.measures.cramers_v` no longer emits
  `RuntimeWarning: invalid value encountered in divide` on tables
  with an all-zero marginal row or column — switched to
  `np.divide(..., where=...)` for side-effect-free masked division.
  The returned numeric value is unchanged (H-0008 PR-D6 quality pass).

## [0.5.0] — 2026-05-28

このリリースは EDA レイヤの **フラッグシップ API** `pycatdap.profile()` を導入:
H-0007（Phase C）に対応し、`describe` + `association_matrix` + `target_summary` +
`catdap2` を 1 コールに統合、jinja2 + インライン Plotly による
self-contained HTML レポートを生成する。`ydata-profiling` / `skrub.TableReport`
の pycatdap 版に相当。詳細は HISTORY.md H-0007 および以下の節を参照。

### Added

- ワンコール EDA レポート API（H-0007 Phase C、Issue #14）:
  - `pycatdap.profile(df, *, response=None, bins=None, criterion="bic", top_k_subsets=5, quality_thresholds=None) -> ProfileResult`
    — `describe` + `association_matrix` + `target_summary` + `catdap2` を 1 コールに統合
  - `ProfileResult` frozen dataclass — `overview` / `variables` / `association` /
    `top_subsets` / `quality_warnings` / `response` / `n_rows` / `n_cols` を保持。
    `.show / .to_dict / .to_plotly_json / .to_html` を提供
  - `VariableCard` frozen dataclass — 列ごとの type / cardinality / missing /
    top / continuous 統計量 / ΔAIC vs response / AIC binning 境界
  - `QualityWarning` frozen dataclass — 4 種類の警告（`high_cardinality` /
    `constant` / `id_candidate` / `high_missing`、`quality_thresholds=` で上書き可）
  - `ProfileResult.to_html(path=None)` — jinja2 テンプレート（`src/pycatdap/templates/profile.html.j2`）
    で単一の self-contained HTML を生成。Plotly figure は `include_plotlyjs="inline"`
    で同梱（オフライン閲覧可）。`path` 指定時は `_io.atomic_write_text` 経由で原子的書き込み。
    `jinja2` が無い場合は `pycatdap[plotly]` extras を促す `ImportError`
  - チュートリアル `docs/tutorials/08-profile-titanic.ipynb`
    — Titanic データセットで `profile()` の全機能（quality thresholds の上書き、
    `to_html` / `to_dict` / `to_plotly_json` 各シリアライズ）をデモ
  - `BLUEPRINT.md` §3.1 / §5.9 — H-0007 で追加したモジュール（`profile.py` / `templates/`）と
    `ProfileResult` / `VariableCard` / `QualityWarning` の確定 API を反映
  - `README.md` Quickstart — v0.5+ One-call EDA report 節を `pycatdap.profile()` の
    動く例に置き換え（v0.3+ プレースホルダから昇格）

### Fixed

- `pycatdap.profile(df, quality_thresholds={})` が空 dict を `None` 同等に黙って
  落としていた falsy trap を修正（PR #75）。空 dict は「上書き無し」として明示的に
  扱う（`is not None` チェック、`feedback_python_falsy_or_default_trap`）
- `ProfileResult.to_dict()` が `+/-inf` をそのまま emit していたため、`json.dumps`
  の strict モードや JavaScript の `JSON.parse` で reject される RFC 8259 違反だった。
  `_scalar_to_json` ヘルパーで `NaN` と統一して `None` に変換（PR #75）

### Changed

- `ProfileResult.show()` の Jupyter 経路を `IPython.display.HTML` ラッパーを使わない
  形に変更し、`DescribeResult` / `TargetSummary` の慣習と揃えた（local mypy noise が
  5 errors → 3 errors に減少、機能変更なし、PR #75）
- `ProfileResult.to_html(path)` が `_io.atomic_write_text(..., encoding="utf-8")` を
  明示指定（PR #75、コードベース既存 3 call site と整合）

## [0.4.0] — 2026-05-27

このリリースは EDA レイヤを **ペア・全列ペア** まで広げる minor 拡張:
H-0004(`target_summary` / `plot_target`)+ H-0005(連続目的変数 Gaussian 回帰 AIC)
+ H-0006(Phase B 二変量 API: `plot_pair` / `aic_heatmap` / `association_matrix` /
`association_plot`)の 3 つの HISTORY エントリと、それを支える 5 本のチュートリアル
ノートブック(03 / 04 / 05 / 06 / 07)を含む。詳細は HISTORY.md および以下の各節を参照。

### Fixed

- `DescribeResult.to_html(path)` / `TargetSummary.to_html(path)` を atomic write
  化（`pycatdap._io.atomic_write_text` 経由）。同時に読み取るプロセス（mkdocs
  serve の watcher 等）が空ファイルや書き込み途中の状態を観測するリスクを排除

### Added

- Phase B 二変量 API（H-0006、Issue #13）— 段階的に追加:
  - `pycatdap.plot_pair(df, x, y, *, kind="auto", bins=None, backend=...)`
    — 対称ラッパー。dtype に基づき (target, explanatory) を決定し `plot_target` に委譲
    （連続 × カテゴリ → カテゴリが target、連続 × 連続 → `y` が target、両カテゴリ → `y` が target）
  - `pycatdap.association_matrix(df, *, measure="aic", bins=None, criterion="bic")`
    — 全列ペアの ΔAIC 行列を返す（非対称、対角 NaN）。`target_summary` を全 `(i, j)` ペアで
    呼び出し、`M.loc[i, j]` に `target=i, explanatory=j` の `delta_aic` を格納。
    `measure="cramers_v"` / `"mutual_info"` は H-0007 で別途追加予定
  - `pycatdap.aic_heatmap(result, *, threshold=0.0, backend=...)`
    — `Catdap1Result` または `pd.DataFrame` を受け取り、diverging colormap
    （`RdYlGn_r`、中心 0）で ΔAIC ヒートマップを描画。`threshold` 未満のセルに `*` 注釈
  - `pycatdap.association_plot(table, *, threshold=2.0, backend=...)`
    — vcd `assoc(shade=TRUE)` 風 Pearson 標準化残差ヒートマップ。
    `TargetSummary` または `pd.DataFrame`（クロス頻度表）を受け取り、
    diverging colormap（`RdBu_r`、中心 0）で描画。
    `RegressionTargetSummary` は `TypeError`（`plot_target(kind="scatter")` を推奨）
  - チュートリアル `docs/tutorials/07-bivariate-phase-b.ipynb`
    — Phase B の 4 つの API を Titanic データセットで通しデモ
- 目的変数 × 説明変数ペア分析 API（H-0004）:
  - `pycatdap.target_summary(df, target, explanatory, *, bins=None) -> TargetSummary`
    — counts / row_prop / col_prop / expected / pearson_residuals / delta_aic を保持し、
    `.show / .to_html / .to_dict / .to_plotly_json` を提供
  - `pycatdap.plot_target(df, target, explanatory, *, kind="auto", bins=None, backend=...)`
    — dtype 組合せで stacked / mosaic / violin / box / hist を自動選択（matplotlib/plotly 両対応）
  - 連続説明変数は `bins=None` で AIC 最適 binning、`bins=int` で等幅、`bins=list` で明示境界
- 連続目的変数サポート — Gaussian 回帰 AIC 拡張（H-0005、Issue #56）:
  - `pycatdap.RegressionTargetSummary` 新規 dataclass — 連続 target に対する
    per-X-bin `{count, target_mean, target_std}` + `delta_aic` + `r_squared` +
    `n_effective` + `intervals` + `criterion`、`.show / .to_html / .to_dict /
    .to_plotly_json` を提供
  - `target_summary` に `target_bins` / `criterion` パラメータ追加。連続 target
    かつ `target_bins=None` で `RegressionTargetSummary` を返し、`target_bins`
    指定で既存 `TargetSummary`(候補 (c) fallback)を返す
  - `criterion="bic"`(default、Yao 1988 推奨)/ `"aic"` / `"aicc"`(Hurvich-Tsai 系)
  - 欠損値ハンドリング戦略 **M2**: Y のみ dropna; X 欠損は明示的 `_missing_`
    pseudo-bin に集約。同一 Y 上の異なる X 候補で `AIC_null` が一致(R-1)
  - `plot_target` の `kind` に `"scatter"` / `"bin_means"` を追加、連続 target ×
    連続 X で散布図 + bin 平均線、連続 target × カテゴリ X で box / violin を自動選択
  - 参照実装: [`nbx-liz/AdvancedCATDAP`](https://github.com/nbx-liz/AdvancedCATDAP)
    `scoring.py:calc_score_reg_bincount_idx` から移植
  - 連続 target に対する従来の `ValueError` は廃止 — `RegressionTargetSummary`
    を返す挙動に変更
- チュートリアルノートブック 3 本を追加（Issue #27）:
  - `docs/tutorials/03-iris-pooling.ipynb` — iris での AIC 最適 binning
  - `docs/tutorials/04-hellogoodbye-multivariate.ipynb` — 56 binary 変数での `nvar` 利用例
  - `docs/tutorials/05-real-world-eda.ipynb` — seaborn Titanic（欠損あり）での実データ EDA
- `docs/tutorials/06-target-pair-titanic.ipynb` — `target_summary` / `plot_target`
  の全分岐デモ（cat × cat / multi-level / cat × continuous）、AIC 最適 binning
  と等幅 binning の比較、全 explanatory の ΔAIC ランキング、HTML / Plotly export。
  末尾に連続 target サポートの研究 Issue #56 へのリンク
- `pycatdap[tutorial]` extras（seaborn）— Notebook 05 用
- CI で nbmake によるノートブック実行検証（`notebooks` ジョブ）
- `[dependency-groups].notebooks` — Notebook 実行用開発依存（nbmake / seaborn / plotly / matplotlib / ipykernel）

### Changed

- `docs/tutorials/02-eda-titanic.ipynb` — 03/04/05 へのクロスリファレンスを追加、bundled clean 版と seaborn messy 版の関係を明示。さらに `target_summary` を使った single-pair drill-down teaser 節を追加し、06 へリンク
- `docs/tutorials/05-real-world-eda.ipynb` — クリーニング済み Titanic で `target_summary` を `sex` / `age`（連続）に適用する節を追加、AIC 最適 binning の効果を確認
- `docs/tutorials/06-target-pair-titanic.ipynb` — 末尾の「Coming soon: continuous targets」プレースホルダ節を H-0005 の動作デモ（連続 target = `fare`、`RegressionTargetSummary`、`plot_target` の box / scatter、`criterion="aic" / "aicc" / "bic"` 比較、`target_bins` fallback の対比）へ置換。Summary 表に regression-mode の 3 行を追加
- `docs/tutorials/01-basic-catdap.ipynb` — 解説文を英訳。v0.2 由来の日本語ナレーションを CONTRIBUTING.md の English-only ポリシーに揃える（PR #52）
- `BLUEPRINT.md` §3.1 / §5.7 — H-0004 / H-0005 / H-0006 で追加したモジュール（`_target_pair.py` / `_association.py`）と公開 API（4 関数 + 2 ペア API）を反映

## [0.3.0] — 2026-05-26

このリリースで pycatdap は「AIC ベース EDA + ML 誤差分析ライブラリ」として再定位された。詳細は HISTORY.md H-0001 / H-0002 / H-0003 を参照。

### Added

#### 公開 API
- `pycatdap.plot` — 描画バックエンドの選択機能（matplotlib / plotly 両対応）
- `pycatdap.plot.matplotlib.*`, `pycatdap.plot.plotly.*` — バックエンド別実装
- Plotly バックエンドの完全実装: `mosaic_plot`, `barplot_twoway`, `aic_comparison_plot`
- 結果オブジェクトの `.to_plotly_json()` メソッド（`Catdap1Result`, `Catdap2Result`）
- `pycatdap.describe(df) → DescribeResult` — 単変量サマリ
  - `.show()` / `.to_html()` / `.to_dict()` / `.to_plotly_json()` 各メソッド
  - 列分類: continuous / categorical / boolean / datetime / other（pandas 2.x の StringDtype に対応）
- `pycatdap.plot_variable(df, col, kind="auto"|"hist"|"bar", backend=...)` — 単変量プロット
- `pycatdap.plot_missing(df, backend=...)` — 欠損値パターンのバーチャート

#### サンプルデータセット
- `pycatdap.datasets.load_titanic()` — R `datasets::Titanic` 由来（2,201 × 4、全カテゴリカル）
- `pycatdap.datasets.load_iris()` — Fisher's iris（150 × 5、連続 4 列 + 種別）
- `pycatdap.datasets` を `__init__` から直接アクセス可能に

#### 任意依存
- `pycatdap[plotly]` extras（plotly + jinja2）
- `pycatdap[all]` extras（plot + plotly 一括）

#### ドキュメント・計画
- 戦略ドキュメント `HISTORY.md` — H-0001/H-0002/H-0003 accepted
- 全体開発計画 `PLAN.md` — v0.2.x〜v1.0 のロードマップ
- `BLUEPRINT.md` §3.2 — 5 つの Mermaid アーキテクチャ図
- ドキュメントサイト `mkdocs-material` + GitHub Pages
- mkdocstrings による API リファレンス自動生成
- mkdocs-jupyter による notebook 埋め込み
- 新規チュートリアル `02-eda-titanic.ipynb` — Phase A API の総覧
- README リフレッシュ（ポジショニング、比較表、quickstart、ロードマップ）
- CONTRIBUTING.md に R 参照 CSV 生成手順を追加

#### 品質・インフラ
- `tests/test_against_r.py` 2層化: property-based + 厳密数値比較（CSV reference があれば atol=1e-4）
- Makefile に `r-reference` / `test-slow` ターゲット追加
- `.github/workflows/docs.yml` — PR ビルド検証 + main push で Pages 自動デプロイ
- `pyproject.toml` の dependency-group: `docs` を追加

### Changed

- `pycatdap.plotting.*`(v0.2 互換)は `pycatdap.plot.matplotlib.*` への透過的な re-export shim に変更（既存ユーザー影響なし）
- `docs/tutorial.ipynb` を `docs/tutorials/01-basic-catdap.ipynb` に移動

### Migration

破壊的変更なし。`from pycatdap.plotting import mosaic_plot` は v1.0 まで動作し続ける。
新規ユーザーは canonical な `from pycatdap.plot import mosaic_plot`（`backend=...` で切替）を推奨。

## [0.2.0] — 2026-03-22

### Added
- コアAIC計算 (`_aic.py`): `compute_aic_twoway`, `compute_base_aic`, `compute_delta_aic`
- 分割表構築 (`_contingency.py`): `build_crosstab`, `build_multidim_crosstab`
- CATDAP-01 (`catdap1.py`): 全カテゴリカル変数ペアのΔAIC評価
- プーリング (`_pooling.py`): 等間隔・不等間隔の連続変数カテゴリ化
- CATDAP-02 (`catdap2.py`): 最適説明変数部分集合探索
- サンプルデータセット (`datasets.py`): HealthData (52例), HelloGoodbye (13,954例)
- 可視化 (`plotting.py`): `aic_comparison_plot`, `barplot_twoway`, `mosaic_plot`
- チュートリアルノートブック (`docs/tutorial.ipynb`) — 10項目の正当性検証付き
- R比較テスト (`tests/test_against_r.py`)
- Project scaffold with src layout
- CI/CD pipeline (GitHub Actions)
- PyPI trusted publishing via TestPyPI → PyPI
