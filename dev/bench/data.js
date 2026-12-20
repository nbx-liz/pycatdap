window.BENCHMARK_DATA = {
  "lastUpdate": 1797757412542,
  "repoUrl": "https://github.com/nbx-liz/pycatdap",
  "entries": {
    "pycatdap benchmarks": [
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9552d6eaa7ea76a5c1454982cc8ad9071b852083",
          "message": "ci(bench): nightly non-blocking benchmark workflow (#161, H-0022) (#162)\n\n* docs(history): add proposal H-0022 for nightly benchmark CI (#161)\n\n* ci(bench): add nightly non-blocking benchmark workflow (#161, H-0022)\n\nPhase 2 of #29: continuous benchmarking on a GitHub-hosted runner, never\nblocking a PR or commit.\n\n- .github/workflows/benchmarks.yml: schedule (03:00 UTC) + workflow_dispatch +\n  pull_request (validate-only). Runs `make bench` with --benchmark-json and feeds\n  benchmark-action/github-action-benchmark.\n- History + dashboard stored in the gh-pages BRANCH (dev/bench/). The public\n  Pages site is served from the Actions artifact (mkdocs, build_type=workflow),\n  so creating gh-pages does not change Pages and the chart is not public — view\n  it via the branch. Raw output.json uploaded as an artifact each run.\n- Non-blocking: alert-threshold 150% (above +20% because hosted runners are\n  noisy), comment-on-alert true, fail-on-alert false.\n- PR runs are side-effect-free: auto-push / save-data-file / comment-on-alert are\n  disabled for pull_request events (safe for forks; self-validates this PR).\n- Scheduled workflows fire from the default branch (main), so the nightly cadence\n  activates once this file reaches main; until then trigger via workflow_dispatch.\n- make ci is unchanged (benchmarks stay outside testpaths). Ignore local\n  output.json / .benchmarks/ artifacts.\n\nPR-delta comments on src changes (Phase 3) remain in #161.\n\n* ci(bench): skip gh-pages fetch on PR validation runs (#161)\n\n---------\n\nCo-authored-by: nbx <nbx@gmail.com>",
          "timestamp": "2026-06-07T07:38:47Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/9552d6eaa7ea76a5c1454982cc8ad9071b852083"
        },
        "date": 1780818197034,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5369663444977186,
            "unit": "iter/sec",
            "range": "stddev: 0.01441036423141106",
            "extra": "mean: 650.6323340000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4309364836623382,
            "unit": "iter/sec",
            "range": "stddev: 0.02222127755412346",
            "extra": "mean: 698.8430383999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9336351768640024,
            "unit": "iter/sec",
            "range": "stddev: 0.007968370620367522",
            "extra": "mean: 1.0710821793999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17058717286215322,
            "unit": "iter/sec",
            "range": "stddev: 0.02311342295225814",
            "extra": "mean: 5.862105475000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.067350658926542,
            "unit": "iter/sec",
            "range": "stddev: 0.0008821621098171829",
            "extra": "mean: 164.8165824285692 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5271986021943644,
            "unit": "iter/sec",
            "range": "stddev: 0.012786060938303359",
            "extra": "mean: 395.6950589999934 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.035259383900839,
            "unit": "iter/sec",
            "range": "stddev: 0.003306776791192697",
            "extra": "mean: 491.3378647999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8057308496206101,
            "unit": "iter/sec",
            "range": "stddev: 0.007067273962949819",
            "extra": "mean: 1.2411092370000034 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3330473695143393,
            "unit": "iter/sec",
            "range": "stddev: 0.027867294424100218",
            "extra": "mean: 3.002575884199996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13694469896602748,
            "unit": "iter/sec",
            "range": "stddev: 0.05755982224507407",
            "extra": "mean: 7.3022176656 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08746965049464246,
            "unit": "iter/sec",
            "range": "stddev: 0.03439362015242657",
            "extra": "mean: 11.43253682099999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.230309366519872,
            "unit": "iter/sec",
            "range": "stddev: 0.0001347389864441045",
            "extra": "mean: 35.42292034482499 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.89600748166443,
            "unit": "iter/sec",
            "range": "stddev: 0.00021006815731180718",
            "extra": "mean: 55.87838522221015 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.432090471211909,
            "unit": "iter/sec",
            "range": "stddev: 0.0014843887847191017",
            "extra": "mean: 155.4704499999957 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1780906500403,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4016030183056793,
            "unit": "iter/sec",
            "range": "stddev: 0.006668161081215834",
            "extra": "mean: 713.4687831999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3120975540122783,
            "unit": "iter/sec",
            "range": "stddev: 0.008624133783932245",
            "extra": "mean: 762.1384529999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8891954139127645,
            "unit": "iter/sec",
            "range": "stddev: 0.01854242447712921",
            "extra": "mean: 1.1246121880000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17701558532924475,
            "unit": "iter/sec",
            "range": "stddev: 0.03753211709522367",
            "extra": "mean: 5.649220084999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.255602219697334,
            "unit": "iter/sec",
            "range": "stddev: 0.0014824158861224937",
            "extra": "mean: 190.27315199999842 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.225267903874943,
            "unit": "iter/sec",
            "range": "stddev: 0.00699634367775816",
            "extra": "mean: 449.3840935999941 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7744761694355622,
            "unit": "iter/sec",
            "range": "stddev: 0.002734949823635605",
            "extra": "mean: 563.5465932000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7080939659505466,
            "unit": "iter/sec",
            "range": "stddev: 0.01070848269610502",
            "extra": "mean: 1.4122419453999981 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2800646059687384,
            "unit": "iter/sec",
            "range": "stddev: 0.03965205526204517",
            "extra": "mean: 3.5706047057999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11765208496766008,
            "unit": "iter/sec",
            "range": "stddev: 0.0714706643761087",
            "extra": "mean: 8.499636876599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07377503880092635,
            "unit": "iter/sec",
            "range": "stddev: 0.03351431124908835",
            "extra": "mean: 13.554720082199992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.268392210494415,
            "unit": "iter/sec",
            "range": "stddev: 0.00025382311108583153",
            "extra": "mean: 42.97675537500112 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.076343574456997,
            "unit": "iter/sec",
            "range": "stddev: 0.0002080746314450648",
            "extra": "mean: 66.3290800625056 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.966744374097541,
            "unit": "iter/sec",
            "range": "stddev: 0.0012841599785115025",
            "extra": "mean: 167.59558266667796 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1780988077847,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.567054646288253,
            "unit": "iter/sec",
            "range": "stddev: 0.009779239137070853",
            "extra": "mean: 638.1398392000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4522841144634753,
            "unit": "iter/sec",
            "range": "stddev: 0.01088272272229371",
            "extra": "mean: 688.5705008000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9423177606286539,
            "unit": "iter/sec",
            "range": "stddev: 0.011595527079132441",
            "extra": "mean: 1.0612131510000027 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1745687902330202,
            "unit": "iter/sec",
            "range": "stddev: 0.017547872366022146",
            "extra": "mean: 5.728400813599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.099938761494767,
            "unit": "iter/sec",
            "range": "stddev: 0.0008012141289330147",
            "extra": "mean: 163.9360720000005 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.555584623626933,
            "unit": "iter/sec",
            "range": "stddev: 0.008732851494528468",
            "extra": "mean: 391.29989699999896 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.100235562714745,
            "unit": "iter/sec",
            "range": "stddev: 0.001321184694143462",
            "extra": "mean: 476.1370666000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8265180750840299,
            "unit": "iter/sec",
            "range": "stddev: 0.011251004977050245",
            "extra": "mean: 1.209894895399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3395702682619958,
            "unit": "iter/sec",
            "range": "stddev: 0.00847033384291585",
            "extra": "mean: 2.9448985775999943 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1385580068493054,
            "unit": "iter/sec",
            "range": "stddev: 0.0071194188259323925",
            "extra": "mean: 7.217193886800004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08767818336123691,
            "unit": "iter/sec",
            "range": "stddev: 0.03412706489698097",
            "extra": "mean: 11.405345795999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.186412041241308,
            "unit": "iter/sec",
            "range": "stddev: 0.0002615581238463586",
            "extra": "mean: 35.478087758627716 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.036027415663092,
            "unit": "iter/sec",
            "range": "stddev: 0.00032788059916291553",
            "extra": "mean: 55.444581944445616 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.559425021493189,
            "unit": "iter/sec",
            "range": "stddev: 0.0008534327036843699",
            "extra": "mean: 152.45238671427938 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781075626412,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5059686531516474,
            "unit": "iter/sec",
            "range": "stddev: 0.015441627280601349",
            "extra": "mean: 664.0244455999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4064963494179106,
            "unit": "iter/sec",
            "range": "stddev: 0.013001867618207432",
            "extra": "mean: 710.9865591999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8742993562113823,
            "unit": "iter/sec",
            "range": "stddev: 0.024853273724189204",
            "extra": "mean: 1.1437730028000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16020808773842013,
            "unit": "iter/sec",
            "range": "stddev: 0.018487372147264924",
            "extra": "mean: 6.2418821304000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.548923138381696,
            "unit": "iter/sec",
            "range": "stddev: 0.0037370507322316434",
            "extra": "mean: 180.21514716667042 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.3220061021131504,
            "unit": "iter/sec",
            "range": "stddev: 0.014442198920982046",
            "extra": "mean: 430.66208959999983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8794551528224803,
            "unit": "iter/sec",
            "range": "stddev: 0.004291751013803326",
            "extra": "mean: 532.0690938000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7578109084822336,
            "unit": "iter/sec",
            "range": "stddev: 0.023601775221526206",
            "extra": "mean: 1.319590400200005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.31812728229566556,
            "unit": "iter/sec",
            "range": "stddev: 0.05240968105123127",
            "extra": "mean: 3.1433959162000007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13339162268011318,
            "unit": "iter/sec",
            "range": "stddev: 0.07586098749766274",
            "extra": "mean: 7.496722657000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08383594139651608,
            "unit": "iter/sec",
            "range": "stddev: 0.07220243856421882",
            "extra": "mean: 11.928058340400009 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.085143666847802,
            "unit": "iter/sec",
            "range": "stddev: 0.0015681337331550007",
            "extra": "mean: 36.920609035720176 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.52399379388861,
            "unit": "iter/sec",
            "range": "stddev: 0.00035017190154247385",
            "extra": "mean: 57.06461733333552 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.371997379998068,
            "unit": "iter/sec",
            "range": "stddev: 0.001189853570162619",
            "extra": "mean: 156.9366621428685 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781165296651,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5444495800035651,
            "unit": "iter/sec",
            "range": "stddev: 0.013718174153237514",
            "extra": "mean: 647.4798614000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4362298996386844,
            "unit": "iter/sec",
            "range": "stddev: 0.023010731982609597",
            "extra": "mean: 696.2673596000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9313767691425344,
            "unit": "iter/sec",
            "range": "stddev: 0.019371025786226688",
            "extra": "mean: 1.0736793456000016 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1729176296585634,
            "unit": "iter/sec",
            "range": "stddev: 0.054864322204031805",
            "extra": "mean: 5.783100323400004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.947293567841943,
            "unit": "iter/sec",
            "range": "stddev: 0.001953926619282539",
            "extra": "mean: 168.14370916666613 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.541864238381351,
            "unit": "iter/sec",
            "range": "stddev: 0.011525163247030231",
            "extra": "mean: 393.41204179999636 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0093920826546605,
            "unit": "iter/sec",
            "range": "stddev: 0.005246541968745935",
            "extra": "mean: 497.6629541999955 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8099696679497027,
            "unit": "iter/sec",
            "range": "stddev: 0.021003113497344697",
            "extra": "mean: 1.2346141338000052 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33612389630505357,
            "unit": "iter/sec",
            "range": "stddev: 0.029839099560523143",
            "extra": "mean: 2.975093443199995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13932054300666571,
            "unit": "iter/sec",
            "range": "stddev: 0.03606546301411425",
            "extra": "mean: 7.177692380600007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08874371140431933,
            "unit": "iter/sec",
            "range": "stddev: 0.04812491815773372",
            "extra": "mean: 11.268404083799993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.562191418027428,
            "unit": "iter/sec",
            "range": "stddev: 0.00021082930719621714",
            "extra": "mean: 35.01131917240902 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.15999225191679,
            "unit": "iter/sec",
            "range": "stddev: 0.00012633813227897852",
            "extra": "mean: 55.06610278946841 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.561715089691955,
            "unit": "iter/sec",
            "range": "stddev: 0.0008768997383630215",
            "extra": "mean: 152.39918014284675 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781249269541,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.380170097898843,
            "unit": "iter/sec",
            "range": "stddev: 0.008911048408523038",
            "extra": "mean: 724.5483738000047 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3011208417275024,
            "unit": "iter/sec",
            "range": "stddev: 0.010016034308932113",
            "extra": "mean: 768.5681206000027 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9014440279118836,
            "unit": "iter/sec",
            "range": "stddev: 0.008541932068675671",
            "extra": "mean: 1.109331216399994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18104970800427103,
            "unit": "iter/sec",
            "range": "stddev: 0.021215142074419723",
            "extra": "mean: 5.523345003000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.1825023604678755,
            "unit": "iter/sec",
            "range": "stddev: 0.001059352450576013",
            "extra": "mean: 192.95697916666654 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.18619052215961,
            "unit": "iter/sec",
            "range": "stddev: 0.0086132776518995",
            "extra": "mean: 457.41667519999964 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7815235607591875,
            "unit": "iter/sec",
            "range": "stddev: 0.004260051127573428",
            "extra": "mean: 561.3173028000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7045461838884647,
            "unit": "iter/sec",
            "range": "stddev: 0.00958247809005471",
            "extra": "mean: 1.4193533693999938 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2825099498314916,
            "unit": "iter/sec",
            "range": "stddev: 0.03491786685237782",
            "extra": "mean: 3.5396983384000067 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11912929744658722,
            "unit": "iter/sec",
            "range": "stddev: 0.014460046621511576",
            "extra": "mean: 8.394240723600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07420215642578504,
            "unit": "iter/sec",
            "range": "stddev: 0.09963647601447301",
            "extra": "mean: 13.476697284399984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.114359100655346,
            "unit": "iter/sec",
            "range": "stddev: 0.00022092810016681845",
            "extra": "mean: 43.26315065216961 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.995573216814174,
            "unit": "iter/sec",
            "range": "stddev: 0.000291062816507777",
            "extra": "mean: 66.68634706666126 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.921993722094741,
            "unit": "iter/sec",
            "range": "stddev: 0.0008083639740584754",
            "extra": "mean: 168.86204999999185 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781334162086,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5533189698860184,
            "unit": "iter/sec",
            "range": "stddev: 0.017620650717333604",
            "extra": "mean: 643.7827769999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4504423840568708,
            "unit": "iter/sec",
            "range": "stddev: 0.007839743397810814",
            "extra": "mean: 689.4448280000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9407086094933184,
            "unit": "iter/sec",
            "range": "stddev: 0.010107761596527529",
            "extra": "mean: 1.0630284340000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17634741961864278,
            "unit": "iter/sec",
            "range": "stddev: 0.0029966188925201935",
            "extra": "mean: 5.6706245102 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.156843088557241,
            "unit": "iter/sec",
            "range": "stddev: 0.000318215797533035",
            "extra": "mean: 162.42090071428703 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5791877611276575,
            "unit": "iter/sec",
            "range": "stddev: 0.009595681076224785",
            "extra": "mean: 387.7189613999974 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.132667496114797,
            "unit": "iter/sec",
            "range": "stddev: 0.0028988025564256063",
            "extra": "mean: 468.8963478000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8284727388678352,
            "unit": "iter/sec",
            "range": "stddev: 0.018664488690290023",
            "extra": "mean: 1.2070403201999966 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3381943923924753,
            "unit": "iter/sec",
            "range": "stddev: 0.03171898957952835",
            "extra": "mean: 2.9568793052000046 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1388098242627804,
            "unit": "iter/sec",
            "range": "stddev: 0.027287403969778586",
            "extra": "mean: 7.204101044799995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0887158763051329,
            "unit": "iter/sec",
            "range": "stddev: 0.022517304284998287",
            "extra": "mean: 11.271939608200006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.326299418287988,
            "unit": "iter/sec",
            "range": "stddev: 0.00013520583016162489",
            "extra": "mean: 35.30288179310783 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.979742637499264,
            "unit": "iter/sec",
            "range": "stddev: 0.0002603721891410501",
            "extra": "mean: 55.618148722238125 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.478756234662739,
            "unit": "iter/sec",
            "range": "stddev: 0.0024991633310253746",
            "extra": "mean: 154.35061357144215 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781422052980,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3641465121433614,
            "unit": "iter/sec",
            "range": "stddev: 0.006103495914850314",
            "extra": "mean: 733.0590894000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.30475544121718,
            "unit": "iter/sec",
            "range": "stddev: 0.008696215827888378",
            "extra": "mean: 766.4271544000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8964391971919496,
            "unit": "iter/sec",
            "range": "stddev: 0.010849004536586089",
            "extra": "mean: 1.1155246257999978 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1812297496263203,
            "unit": "iter/sec",
            "range": "stddev: 0.035087491328688845",
            "extra": "mean: 5.517857868600004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.249855502320975,
            "unit": "iter/sec",
            "range": "stddev: 0.0006709182101167692",
            "extra": "mean: 190.48143316666474 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2179248528441513,
            "unit": "iter/sec",
            "range": "stddev: 0.007600591387873817",
            "extra": "mean: 450.87190339999665 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7912186026027705,
            "unit": "iter/sec",
            "range": "stddev: 0.0022166214800038854",
            "extra": "mean: 558.2791506000035 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7164445951046547,
            "unit": "iter/sec",
            "range": "stddev: 0.009872947814521674",
            "extra": "mean: 1.3957813442000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28484145647255305,
            "unit": "iter/sec",
            "range": "stddev: 0.019048537441384603",
            "extra": "mean: 3.5107249217999934 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11894578197096796,
            "unit": "iter/sec",
            "range": "stddev: 0.051397475386908226",
            "extra": "mean: 8.4071917762 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0751147342347893,
            "unit": "iter/sec",
            "range": "stddev: 0.04307933253333077",
            "extra": "mean: 13.312967291800003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.505896051485887,
            "unit": "iter/sec",
            "range": "stddev: 0.0001325452642481964",
            "extra": "mean: 42.542517750000286 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.096573317326463,
            "unit": "iter/sec",
            "range": "stddev: 0.0005475710525962592",
            "extra": "mean: 66.24019762499955 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.0275787525965505,
            "unit": "iter/sec",
            "range": "stddev: 0.0009045076054371309",
            "extra": "mean: 165.9040953333412 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781515662607,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.35374701487852,
            "unit": "iter/sec",
            "range": "stddev: 0.01865910901647196",
            "extra": "mean: 738.6904561999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2816275444373364,
            "unit": "iter/sec",
            "range": "stddev: 0.012834343660085363",
            "extra": "mean: 780.2578871999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8880279392501115,
            "unit": "iter/sec",
            "range": "stddev: 0.006485634763890429",
            "extra": "mean: 1.126090695800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17599369044654314,
            "unit": "iter/sec",
            "range": "stddev: 0.03632207643317729",
            "extra": "mean: 5.682021880799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.185316424903833,
            "unit": "iter/sec",
            "range": "stddev: 0.003199566800593483",
            "extra": "mean: 192.8522616666631 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.168075627108896,
            "unit": "iter/sec",
            "range": "stddev: 0.021125733441359904",
            "extra": "mean: 461.23852299999726 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7217340074227163,
            "unit": "iter/sec",
            "range": "stddev: 0.011802979906344914",
            "extra": "mean: 580.8098090000044 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6854859632035735,
            "unit": "iter/sec",
            "range": "stddev: 0.02085097820881598",
            "extra": "mean: 1.458819076800006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2733657091907924,
            "unit": "iter/sec",
            "range": "stddev: 0.023824183375820648",
            "extra": "mean: 3.6581032893999947 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11425638822259906,
            "unit": "iter/sec",
            "range": "stddev: 0.06373975550588866",
            "extra": "mean: 8.752245852999994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0715610474150019,
            "unit": "iter/sec",
            "range": "stddev: 0.04858774204370525",
            "extra": "mean: 13.974082774400006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.381397163480816,
            "unit": "iter/sec",
            "range": "stddev: 0.0002278274573594772",
            "extra": "mean: 42.76904382608455 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.102455009475404,
            "unit": "iter/sec",
            "range": "stddev: 0.001048708338140235",
            "extra": "mean: 66.21440020000666 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.882349896194873,
            "unit": "iter/sec",
            "range": "stddev: 0.00349973328027722",
            "extra": "mean: 170.00008800001373 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781599847889,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5650064311591707,
            "unit": "iter/sec",
            "range": "stddev: 0.00926867250850703",
            "extra": "mean: 638.9750100000028 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.448406973486431,
            "unit": "iter/sec",
            "range": "stddev: 0.01045697787115363",
            "extra": "mean: 690.4136877999974 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9389762712872669,
            "unit": "iter/sec",
            "range": "stddev: 0.00843103719029636",
            "extra": "mean: 1.064989638800003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17231263752217962,
            "unit": "iter/sec",
            "range": "stddev: 0.05068790742094373",
            "extra": "mean: 5.803404871400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.110871326340148,
            "unit": "iter/sec",
            "range": "stddev: 0.0007510408043570215",
            "extra": "mean: 163.64278457142842 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.552311663001765,
            "unit": "iter/sec",
            "range": "stddev: 0.012465601977800386",
            "extra": "mean: 391.80168100000117 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0798710404746763,
            "unit": "iter/sec",
            "range": "stddev: 0.004894437825780572",
            "extra": "mean: 480.79904020000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8212280331448217,
            "unit": "iter/sec",
            "range": "stddev: 0.012210688517978092",
            "extra": "mean: 1.217688583000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3361320633006676,
            "unit": "iter/sec",
            "range": "stddev: 0.03562172202603424",
            "extra": "mean: 2.9750211573999934 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13735003303688043,
            "unit": "iter/sec",
            "range": "stddev: 0.08664447781585327",
            "extra": "mean: 7.280668070399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08741614186906312,
            "unit": "iter/sec",
            "range": "stddev: 0.027817282992861094",
            "extra": "mean: 11.439534834400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.109896003857227,
            "unit": "iter/sec",
            "range": "stddev: 0.0002520312913289806",
            "extra": "mean: 35.5746602499981 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.864441917199652,
            "unit": "iter/sec",
            "range": "stddev: 0.00021796729896069697",
            "extra": "mean: 55.977119500005934 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.547163345564505,
            "unit": "iter/sec",
            "range": "stddev: 0.0009733149401585757",
            "extra": "mean: 152.737903000002 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781685196706,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3465210778238454,
            "unit": "iter/sec",
            "range": "stddev: 0.0130802315896136",
            "extra": "mean: 742.6545461999979 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2752761843952927,
            "unit": "iter/sec",
            "range": "stddev: 0.0129617646975131",
            "extra": "mean: 784.1438679999953 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8525861987061482,
            "unit": "iter/sec",
            "range": "stddev: 0.014719330083408914",
            "extra": "mean: 1.1729019323999865 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17238649397826217,
            "unit": "iter/sec",
            "range": "stddev: 0.021200909119176832",
            "extra": "mean: 5.800918487999991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.089776726637133,
            "unit": "iter/sec",
            "range": "stddev: 0.0010188709392472046",
            "extra": "mean: 196.47227249999824 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.111091206054358,
            "unit": "iter/sec",
            "range": "stddev: 0.016724579243743563",
            "extra": "mean: 473.68867679999767 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7040834235021598,
            "unit": "iter/sec",
            "range": "stddev: 0.00589906869159046",
            "extra": "mean: 586.8257305999975 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6947518075652708,
            "unit": "iter/sec",
            "range": "stddev: 0.013897818755067804",
            "extra": "mean: 1.4393629337999982 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2764955596045196,
            "unit": "iter/sec",
            "range": "stddev: 0.028223528343068367",
            "extra": "mean: 3.616694609599995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11662761045096583,
            "unit": "iter/sec",
            "range": "stddev: 0.0653534547013984",
            "extra": "mean: 8.57429896860001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07309171657064857,
            "unit": "iter/sec",
            "range": "stddev: 0.037510565085314675",
            "extra": "mean: 13.681440892599994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.630927565253607,
            "unit": "iter/sec",
            "range": "stddev: 0.0001907282136494098",
            "extra": "mean: 42.31742479166911 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.037151357557097,
            "unit": "iter/sec",
            "range": "stddev: 0.002583112690613982",
            "extra": "mean: 66.50195746666061 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.999437948655349,
            "unit": "iter/sec",
            "range": "stddev: 0.0011115441639002097",
            "extra": "mean: 166.68228066666302 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781770366358,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3741288570636636,
            "unit": "iter/sec",
            "range": "stddev: 0.0075513838713935095",
            "extra": "mean: 727.7337891999963 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.299959093537227,
            "unit": "iter/sec",
            "range": "stddev: 0.008365735644639657",
            "extra": "mean: 769.2549749999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8962399472437486,
            "unit": "iter/sec",
            "range": "stddev: 0.015102519032546767",
            "extra": "mean: 1.115772626599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1878357593712455,
            "unit": "iter/sec",
            "range": "stddev: 0.03522408673771772",
            "extra": "mean: 5.3237999162 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.16884026637034,
            "unit": "iter/sec",
            "range": "stddev: 0.000479460074715152",
            "extra": "mean: 193.46699616666996 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.180182269446909,
            "unit": "iter/sec",
            "range": "stddev: 0.008090183934669665",
            "extra": "mean: 458.67724639999494 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.765252845324037,
            "unit": "iter/sec",
            "range": "stddev: 0.0035254200438659205",
            "extra": "mean: 566.4910851999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7042965887367276,
            "unit": "iter/sec",
            "range": "stddev: 0.00889940869248152",
            "extra": "mean: 1.419856372999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27988526451310763,
            "unit": "iter/sec",
            "range": "stddev: 0.025958135811769652",
            "extra": "mean: 3.5728926341999965 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11777857297755866,
            "unit": "iter/sec",
            "range": "stddev: 0.06103813264388162",
            "extra": "mean: 8.490508712399992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07405310931628417,
            "unit": "iter/sec",
            "range": "stddev: 0.022270901669490535",
            "extra": "mean: 13.503821908800006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.66575361652939,
            "unit": "iter/sec",
            "range": "stddev: 0.0016131687493469678",
            "extra": "mean: 44.119424260869614 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.778067620784809,
            "unit": "iter/sec",
            "range": "stddev: 0.0015003093034121533",
            "extra": "mean: 67.66784573333098 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.978984139802795,
            "unit": "iter/sec",
            "range": "stddev: 0.000795416352945045",
            "extra": "mean: 167.25249250000238 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781858199909,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.374906503745425,
            "unit": "iter/sec",
            "range": "stddev: 0.014411993384030469",
            "extra": "mean: 727.322183199999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2965026911214605,
            "unit": "iter/sec",
            "range": "stddev: 0.015744569941712513",
            "extra": "mean: 771.3057650000025 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8788454924415716,
            "unit": "iter/sec",
            "range": "stddev: 0.006905026068077541",
            "extra": "mean: 1.1378564361999992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17593576671970815,
            "unit": "iter/sec",
            "range": "stddev: 0.03980651637438312",
            "extra": "mean: 5.683892585599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.165140856223285,
            "unit": "iter/sec",
            "range": "stddev: 0.0009033277755697676",
            "extra": "mean: 193.60556233333645 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.179366037134887,
            "unit": "iter/sec",
            "range": "stddev: 0.013967994087819928",
            "extra": "mean: 458.8490335999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7232128081946967,
            "unit": "iter/sec",
            "range": "stddev: 0.005817821197098235",
            "extra": "mean: 580.3113784000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6894571106906924,
            "unit": "iter/sec",
            "range": "stddev: 0.01631787948577744",
            "extra": "mean: 1.4504165443999966 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27904093434198585,
            "unit": "iter/sec",
            "range": "stddev: 0.02522644794205471",
            "extra": "mean: 3.583703596600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11667225835771232,
            "unit": "iter/sec",
            "range": "stddev: 0.06892477209631893",
            "extra": "mean: 8.571017773 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07399260082021465,
            "unit": "iter/sec",
            "range": "stddev: 0.23363317082346416",
            "extra": "mean: 13.514864850200018 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.5209004972287,
            "unit": "iter/sec",
            "range": "stddev: 0.0013298724359259786",
            "extra": "mean: 44.403197826084025 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.547882550021441,
            "unit": "iter/sec",
            "range": "stddev: 0.0013033956772792214",
            "extra": "mean: 68.73852579999871 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.7676558387081425,
            "unit": "iter/sec",
            "range": "stddev: 0.0034953925537055384",
            "extra": "mean: 173.38066416667175 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1781939112674,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.565150550665432,
            "unit": "iter/sec",
            "range": "stddev: 0.010365218747117329",
            "extra": "mean: 638.9161729999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4626342422930092,
            "unit": "iter/sec",
            "range": "stddev: 0.008059258450283194",
            "extra": "mean: 683.6979274000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9364197599770848,
            "unit": "iter/sec",
            "range": "stddev: 0.010752702810505499",
            "extra": "mean: 1.0678971575999967 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16947060273822329,
            "unit": "iter/sec",
            "range": "stddev: 0.07143495638174809",
            "extra": "mean: 5.900728408600005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.132677971769023,
            "unit": "iter/sec",
            "range": "stddev: 0.00022917241715682954",
            "extra": "mean: 163.06090171428676 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5878146593973796,
            "unit": "iter/sec",
            "range": "stddev: 0.00824698421195294",
            "extra": "mean: 386.4264376000051 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.1104491989227343,
            "unit": "iter/sec",
            "range": "stddev: 0.0017557328680348067",
            "extra": "mean: 473.83277480000174 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8362986508433582,
            "unit": "iter/sec",
            "range": "stddev: 0.010829531385051503",
            "extra": "mean: 1.1957450834000014 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.341468870373902,
            "unit": "iter/sec",
            "range": "stddev: 0.021047416680796443",
            "extra": "mean: 2.928524637999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13736898027340694,
            "unit": "iter/sec",
            "range": "stddev: 0.03449318161103714",
            "extra": "mean: 7.2796638514 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08681667557043067,
            "unit": "iter/sec",
            "range": "stddev: 0.12545354073634868",
            "extra": "mean: 11.5185244474 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.459855563095157,
            "unit": "iter/sec",
            "range": "stddev: 0.00019791701737338388",
            "extra": "mean: 35.13721275861756 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.084371459561332,
            "unit": "iter/sec",
            "range": "stddev: 0.00016732679292830679",
            "extra": "mean: 55.29636472221947 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.48502014681236,
            "unit": "iter/sec",
            "range": "stddev: 0.0009711008088068505",
            "extra": "mean: 154.20152557144158 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782029119324,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3617433173469353,
            "unit": "iter/sec",
            "range": "stddev: 0.02698088400602681",
            "extra": "mean: 734.3527868000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3092482119023718,
            "unit": "iter/sec",
            "range": "stddev: 0.012086330779651829",
            "extra": "mean: 763.7971096000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8936093878674715,
            "unit": "iter/sec",
            "range": "stddev: 0.017315680143044358",
            "extra": "mean: 1.1190571781999978 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18225969943172723,
            "unit": "iter/sec",
            "range": "stddev: 0.03787807288799207",
            "extra": "mean: 5.486676446399993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.281584481259652,
            "unit": "iter/sec",
            "range": "stddev: 0.0010040738321366852",
            "extra": "mean: 189.33712100000358 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.181003152836348,
            "unit": "iter/sec",
            "range": "stddev: 0.01057973066938427",
            "extra": "mean: 458.50460999999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7543363584356233,
            "unit": "iter/sec",
            "range": "stddev: 0.004550255417129796",
            "extra": "mean: 570.0161176000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6951835594530629,
            "unit": "iter/sec",
            "range": "stddev: 0.024902836771668452",
            "extra": "mean: 1.4384690006000027 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2807994578420214,
            "unit": "iter/sec",
            "range": "stddev: 0.03344046253381707",
            "extra": "mean: 3.561260437199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11646530717855726,
            "unit": "iter/sec",
            "range": "stddev: 0.020291917158618784",
            "extra": "mean: 8.586247907000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07369804560922408,
            "unit": "iter/sec",
            "range": "stddev: 0.06614307027815652",
            "extra": "mean: 13.568880853399993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.247906916837923,
            "unit": "iter/sec",
            "range": "stddev: 0.0009244642869287839",
            "extra": "mean: 43.01462508333268 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.083562787001613,
            "unit": "iter/sec",
            "range": "stddev: 0.001278047216529245",
            "extra": "mean: 66.29733400001214 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.066434304639651,
            "unit": "iter/sec",
            "range": "stddev: 0.0007488409252164399",
            "extra": "mean: 164.84147850001327 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782118981998,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3771057542704086,
            "unit": "iter/sec",
            "range": "stddev: 0.015673223225342977",
            "extra": "mean: 726.160643 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3082607583636257,
            "unit": "iter/sec",
            "range": "stddev: 0.013110960357160608",
            "extra": "mean: 764.3736109999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8745546214711685,
            "unit": "iter/sec",
            "range": "stddev: 0.022924852513870234",
            "extra": "mean: 1.1434391579999983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17060900144001023,
            "unit": "iter/sec",
            "range": "stddev: 0.019382344174929435",
            "extra": "mean: 5.861355447599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.290661155424849,
            "unit": "iter/sec",
            "range": "stddev: 0.0011319815293038473",
            "extra": "mean: 189.01229366666902 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1993573967703557,
            "unit": "iter/sec",
            "range": "stddev: 0.009019935812897461",
            "extra": "mean: 454.6782625999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7433359316511705,
            "unit": "iter/sec",
            "range": "stddev: 0.011970602829727455",
            "extra": "mean: 573.6129118000036 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6918809396544766,
            "unit": "iter/sec",
            "range": "stddev: 0.030869391117632674",
            "extra": "mean: 1.4453353787999959 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27913741104177786,
            "unit": "iter/sec",
            "range": "stddev: 0.041636555347878045",
            "extra": "mean: 3.582464981200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11620927793976907,
            "unit": "iter/sec",
            "range": "stddev: 0.10360064961347709",
            "extra": "mean: 8.605164903600013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07205384528982291,
            "unit": "iter/sec",
            "range": "stddev: 0.08694170683791803",
            "extra": "mean: 13.878509828000016 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.598606580946953,
            "unit": "iter/sec",
            "range": "stddev: 0.00029516531035849185",
            "extra": "mean: 42.37538333332699 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.159422441201901,
            "unit": "iter/sec",
            "range": "stddev: 0.0015534982999905692",
            "extra": "mean: 65.96557381250179 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.800561593551635,
            "unit": "iter/sec",
            "range": "stddev: 0.008932151209831821",
            "extra": "mean: 172.39710050000667 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782197742912,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.420988932967874,
            "unit": "iter/sec",
            "range": "stddev: 0.006273848850239575",
            "extra": "mean: 703.7352486000032 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.339609197373513,
            "unit": "iter/sec",
            "range": "stddev: 0.009482330048636443",
            "extra": "mean: 746.4863648000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9091176847555491,
            "unit": "iter/sec",
            "range": "stddev: 0.005837166614974198",
            "extra": "mean: 1.0999676023999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18393186420459104,
            "unit": "iter/sec",
            "range": "stddev: 0.06387003686661183",
            "extra": "mean: 5.4367958718000065 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.386738628419711,
            "unit": "iter/sec",
            "range": "stddev: 0.0005073251570050437",
            "extra": "mean: 185.64108433331702 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.263976906280032,
            "unit": "iter/sec",
            "range": "stddev: 0.005965132085477895",
            "extra": "mean: 441.70061859999805 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.788557775747502,
            "unit": "iter/sec",
            "range": "stddev: 0.009151044010943073",
            "extra": "mean: 559.1096991999962 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7204355769405347,
            "unit": "iter/sec",
            "range": "stddev: 0.012292953780224736",
            "extra": "mean: 1.38804916360001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28355417977562875,
            "unit": "iter/sec",
            "range": "stddev: 0.023120615462930507",
            "extra": "mean: 3.5266628789999914 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11916796512427062,
            "unit": "iter/sec",
            "range": "stddev: 0.07382256192668472",
            "extra": "mean: 8.391516956399993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07519502491653891,
            "unit": "iter/sec",
            "range": "stddev: 0.04099624829672298",
            "extra": "mean: 13.298752159600031 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.55566959291728,
            "unit": "iter/sec",
            "range": "stddev: 0.00017903059971028441",
            "extra": "mean: 42.452624666661144 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.202321136001707,
            "unit": "iter/sec",
            "range": "stddev: 0.00046955681653302385",
            "extra": "mean: 65.77942874998399 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.972201004871817,
            "unit": "iter/sec",
            "range": "stddev: 0.0008929603715213122",
            "extra": "mean: 167.4424553333438 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782284045429,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3646232768061917,
            "unit": "iter/sec",
            "range": "stddev: 0.010366185077730673",
            "extra": "mean: 732.8029772000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2752092586003052,
            "unit": "iter/sec",
            "range": "stddev: 0.010757504281077343",
            "extra": "mean: 784.1850215999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8641927368990213,
            "unit": "iter/sec",
            "range": "stddev: 0.022152040941214104",
            "extra": "mean: 1.1571492762000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17264452119483245,
            "unit": "iter/sec",
            "range": "stddev: 0.0576634677761352",
            "extra": "mean: 5.792248679999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.011949007677003,
            "unit": "iter/sec",
            "range": "stddev: 0.0014255868117947557",
            "extra": "mean: 199.52317919999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.106836376527973,
            "unit": "iter/sec",
            "range": "stddev: 0.017138133761704113",
            "extra": "mean: 474.64530760000514 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6946463747499843,
            "unit": "iter/sec",
            "range": "stddev: 0.007699824048259915",
            "extra": "mean: 590.0936118000033 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6741779234586026,
            "unit": "iter/sec",
            "range": "stddev: 0.01472650673652319",
            "extra": "mean: 1.4832879647999988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27527533085939926,
            "unit": "iter/sec",
            "range": "stddev: 0.04529770158047664",
            "extra": "mean: 3.6327265391999988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11260861688352351,
            "unit": "iter/sec",
            "range": "stddev: 0.07229345042403139",
            "extra": "mean: 8.880315092 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07052976979976075,
            "unit": "iter/sec",
            "range": "stddev: 0.034028689858146506",
            "extra": "mean: 14.178410093199995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.80126117502925,
            "unit": "iter/sec",
            "range": "stddev: 0.0011512886470885714",
            "extra": "mean: 43.85722317391583 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.860687430573774,
            "unit": "iter/sec",
            "range": "stddev: 0.0005008446742368728",
            "extra": "mean: 67.29163806666443 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.844935383946755,
            "unit": "iter/sec",
            "range": "stddev: 0.0036078979404643033",
            "extra": "mean: 171.0882900000096 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782370379112,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4086347096142884,
            "unit": "iter/sec",
            "range": "stddev: 0.008794847387200388",
            "extra": "mean: 709.9072549999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3176536689432194,
            "unit": "iter/sec",
            "range": "stddev: 0.009208638573423857",
            "extra": "mean: 758.9247642000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.898732924388321,
            "unit": "iter/sec",
            "range": "stddev: 0.006230567661939416",
            "extra": "mean: 1.1126776073999978 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1832863443128273,
            "unit": "iter/sec",
            "range": "stddev: 0.037344469719628653",
            "extra": "mean: 5.455943833400004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.267006662831878,
            "unit": "iter/sec",
            "range": "stddev: 0.0017821581858023662",
            "extra": "mean: 189.8611610000008 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2488936642956325,
            "unit": "iter/sec",
            "range": "stddev: 0.007609551755270321",
            "extra": "mean: 444.66308740000215 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7767169555171967,
            "unit": "iter/sec",
            "range": "stddev: 0.008128795949923722",
            "extra": "mean: 562.8358512000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7161978598482742,
            "unit": "iter/sec",
            "range": "stddev: 0.011148556014219673",
            "extra": "mean: 1.3962622007999983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28167188630106965,
            "unit": "iter/sec",
            "range": "stddev: 0.031770542911589615",
            "extra": "mean: 3.5502300677999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11684824797193774,
            "unit": "iter/sec",
            "range": "stddev: 0.0480781107709898",
            "extra": "mean: 8.558108635399993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07414043739266939,
            "unit": "iter/sec",
            "range": "stddev: 0.034845260047283576",
            "extra": "mean: 13.487916111199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.585665218000543,
            "unit": "iter/sec",
            "range": "stddev: 0.00017828559153556115",
            "extra": "mean: 42.39863454166226 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.3236444451531,
            "unit": "iter/sec",
            "range": "stddev: 0.00032192196946911184",
            "extra": "mean: 65.25862718749664 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.902629010006459,
            "unit": "iter/sec",
            "range": "stddev: 0.009307862810060644",
            "extra": "mean: 169.4160345000076 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782457199283,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3684097134701376,
            "unit": "iter/sec",
            "range": "stddev: 0.014467220304932813",
            "extra": "mean: 730.7752862000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2753465055494053,
            "unit": "iter/sec",
            "range": "stddev: 0.01215776555709689",
            "extra": "mean: 784.1006311999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8738436296609069,
            "unit": "iter/sec",
            "range": "stddev: 0.01774360817860788",
            "extra": "mean: 1.1443695028000007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17382031517685312,
            "unit": "iter/sec",
            "range": "stddev: 0.018618553807534476",
            "extra": "mean: 5.7530674650000035 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.141169254392623,
            "unit": "iter/sec",
            "range": "stddev: 0.0016861697911637061",
            "extra": "mean: 194.5082821666683 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1691763733621703,
            "unit": "iter/sec",
            "range": "stddev: 0.009684790895710074",
            "extra": "mean: 461.00446800000157 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.734852988495299,
            "unit": "iter/sec",
            "range": "stddev: 0.005466883106435996",
            "extra": "mean: 576.4177176000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6925105984031099,
            "unit": "iter/sec",
            "range": "stddev: 0.01884502663642581",
            "extra": "mean: 1.4440212211999977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2788761798732811,
            "unit": "iter/sec",
            "range": "stddev: 0.028678665920486075",
            "extra": "mean: 3.5858207769999977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11583066383616694,
            "unit": "iter/sec",
            "range": "stddev: 0.05460262714728211",
            "extra": "mean: 8.633292488200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07293356272520596,
            "unit": "iter/sec",
            "range": "stddev: 0.04332032445703162",
            "extra": "mean: 13.711108612199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.698412839239527,
            "unit": "iter/sec",
            "range": "stddev: 0.00037858785206318346",
            "extra": "mean: 44.055943782609575 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.72765542995456,
            "unit": "iter/sec",
            "range": "stddev: 0.0003558346400862156",
            "extra": "mean: 67.89947013331812 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.846889999888824,
            "unit": "iter/sec",
            "range": "stddev: 0.0013681604982913292",
            "extra": "mean: 171.03109516666373 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782542029164,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3992060293816089,
            "unit": "iter/sec",
            "range": "stddev: 0.007141075085071302",
            "extra": "mean: 714.6910312000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3166575193070502,
            "unit": "iter/sec",
            "range": "stddev: 0.010549740262399831",
            "extra": "mean: 759.4989474000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9105064895882949,
            "unit": "iter/sec",
            "range": "stddev: 0.00680845501595466",
            "extra": "mean: 1.0982898106000007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18677767581266091,
            "unit": "iter/sec",
            "range": "stddev: 0.0013291384338197023",
            "extra": "mean: 5.353958901400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.248480707200192,
            "unit": "iter/sec",
            "range": "stddev: 0.0006197543737695994",
            "extra": "mean: 190.53132816667073 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2152746375367527,
            "unit": "iter/sec",
            "range": "stddev: 0.00819360531009651",
            "extra": "mean: 451.41129820000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8022308515943022,
            "unit": "iter/sec",
            "range": "stddev: 0.000997934515093486",
            "extra": "mean: 554.8678733999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7208324518807885,
            "unit": "iter/sec",
            "range": "stddev: 0.009753044469714584",
            "extra": "mean: 1.3872849334000024 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2876039327590352,
            "unit": "iter/sec",
            "range": "stddev: 0.021759252951439698",
            "extra": "mean: 3.477003914400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11980497872025193,
            "unit": "iter/sec",
            "range": "stddev: 0.009680851071612321",
            "extra": "mean: 8.346898523599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07599723617963289,
            "unit": "iter/sec",
            "range": "stddev: 0.056349386301284235",
            "extra": "mean: 13.158373255000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.30332039146818,
            "unit": "iter/sec",
            "range": "stddev: 0.00013689434214284488",
            "extra": "mean: 42.91233966667344 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.048924776798337,
            "unit": "iter/sec",
            "range": "stddev: 0.0003860861518453042",
            "extra": "mean: 66.44993013333078 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.0743188784239095,
            "unit": "iter/sec",
            "range": "stddev: 0.0010443418363749975",
            "extra": "mean: 164.62751133333123 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782630397953,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5361538492145754,
            "unit": "iter/sec",
            "range": "stddev: 0.014651319529760265",
            "extra": "mean: 650.9764633999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4159178048251027,
            "unit": "iter/sec",
            "range": "stddev: 0.019050260451915785",
            "extra": "mean: 706.2556856000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9224227988412836,
            "unit": "iter/sec",
            "range": "stddev: 0.013143977945207523",
            "extra": "mean: 1.0841015651999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1709229434209456,
            "unit": "iter/sec",
            "range": "stddev: 0.053498736992913194",
            "extra": "mean: 5.850589628200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.957919055992594,
            "unit": "iter/sec",
            "range": "stddev: 0.004294609804726594",
            "extra": "mean: 167.84383785714243 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.517980017790997,
            "unit": "iter/sec",
            "range": "stddev: 0.013475466294006077",
            "extra": "mean: 397.143739400002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.044120353396025,
            "unit": "iter/sec",
            "range": "stddev: 0.0036953563245921014",
            "extra": "mean: 489.20798539999737 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7849378291271885,
            "unit": "iter/sec",
            "range": "stddev: 0.007312837103566059",
            "extra": "mean: 1.2739862482000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33334393627058917,
            "unit": "iter/sec",
            "range": "stddev: 0.02643677069118602",
            "extra": "mean: 2.9999045766000023 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13486703252741242,
            "unit": "iter/sec",
            "range": "stddev: 0.08960616520517552",
            "extra": "mean: 7.414710483799996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08344338950663079,
            "unit": "iter/sec",
            "range": "stddev: 0.16532643156693005",
            "extra": "mean: 11.984172813599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.904654400182665,
            "unit": "iter/sec",
            "range": "stddev: 0.000364497457216125",
            "extra": "mean: 35.83631553571414 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.61269026584664,
            "unit": "iter/sec",
            "range": "stddev: 0.000299538390583622",
            "extra": "mean: 56.77724327777077 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.333095574449979,
            "unit": "iter/sec",
            "range": "stddev: 0.0010943419432212925",
            "extra": "mean: 157.90066457142464 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0",
          "message": "Merge pull request #170 from nbx-liz/develop\n\nrelease: v0.14.0",
          "timestamp": "2026-06-07T14:20:01Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/7bb3b09dcb2dce345f7beeb5c0297df70b8f5cd0"
        },
        "date": 1782721003629,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5184273579099699,
            "unit": "iter/sec",
            "range": "stddev: 0.010666702090560436",
            "extra": "mean: 658.5761214000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4140392998218585,
            "unit": "iter/sec",
            "range": "stddev: 0.011928426929740062",
            "extra": "mean: 707.1939231999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.931840668260187,
            "unit": "iter/sec",
            "range": "stddev: 0.01441962555736024",
            "extra": "mean: 1.0731448348000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16958601035562856,
            "unit": "iter/sec",
            "range": "stddev: 0.05272760712414627",
            "extra": "mean: 5.896712812000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.092759684608835,
            "unit": "iter/sec",
            "range": "stddev: 0.0006751076739648198",
            "extra": "mean: 164.12923728571474 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.546151020345335,
            "unit": "iter/sec",
            "range": "stddev: 0.011462259746181442",
            "extra": "mean: 392.7496806000022 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.054393850708118,
            "unit": "iter/sec",
            "range": "stddev: 0.003223456228848803",
            "extra": "mean: 486.76158160000114 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.808177695884275,
            "unit": "iter/sec",
            "range": "stddev: 0.010246669142383515",
            "extra": "mean: 1.2373516432000031 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3295179047397038,
            "unit": "iter/sec",
            "range": "stddev: 0.02703556544412661",
            "extra": "mean: 3.034736460799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1340047017669567,
            "unit": "iter/sec",
            "range": "stddev: 0.06960110878045915",
            "extra": "mean: 7.462424727000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08504393324986148,
            "unit": "iter/sec",
            "range": "stddev: 0.031131768787302005",
            "extra": "mean: 11.758628296999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.20511024116295,
            "unit": "iter/sec",
            "range": "stddev: 0.000196440987588557",
            "extra": "mean: 35.45456803570955 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.951635439815345,
            "unit": "iter/sec",
            "range": "stddev: 0.0004065161422619944",
            "extra": "mean: 55.705231055554805 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.344566551861849,
            "unit": "iter/sec",
            "range": "stddev: 0.0011227971437725943",
            "extra": "mean: 157.61518014284906 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1782802848685,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4150536410779793,
            "unit": "iter/sec",
            "range": "stddev: 0.008715102485723838",
            "extra": "mean: 706.6869911999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3220466079054636,
            "unit": "iter/sec",
            "range": "stddev: 0.010996460848983355",
            "extra": "mean: 756.4029846000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9146379673531123,
            "unit": "iter/sec",
            "range": "stddev: 0.008268983987350305",
            "extra": "mean: 1.0933287658000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18290863600206406,
            "unit": "iter/sec",
            "range": "stddev: 0.05103525377178078",
            "extra": "mean: 5.467210416399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.300595208253089,
            "unit": "iter/sec",
            "range": "stddev: 0.00401434999911183",
            "extra": "mean: 188.65805833333363 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2584437422000274,
            "unit": "iter/sec",
            "range": "stddev: 0.007621177420242767",
            "extra": "mean: 442.78278060000105 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7687175593410434,
            "unit": "iter/sec",
            "range": "stddev: 0.007955709308948898",
            "extra": "mean: 565.3813943999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.713581006251513,
            "unit": "iter/sec",
            "range": "stddev: 0.01938263762496021",
            "extra": "mean: 1.4013825918000038 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27937259528184305,
            "unit": "iter/sec",
            "range": "stddev: 0.02997609533202591",
            "extra": "mean: 3.5794491545999962 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11601488045772779,
            "unit": "iter/sec",
            "range": "stddev: 0.07225541685540202",
            "extra": "mean: 8.619583936600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07331211544586401,
            "unit": "iter/sec",
            "range": "stddev: 0.06476880444455971",
            "extra": "mean: 13.640310253199988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.665720794477185,
            "unit": "iter/sec",
            "range": "stddev: 0.00018208933627597248",
            "extra": "mean: 42.25520991667272 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.301924915304642,
            "unit": "iter/sec",
            "range": "stddev: 0.00020861447768024262",
            "extra": "mean: 65.35125518749751 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.048974865661106,
            "unit": "iter/sec",
            "range": "stddev: 0.0010468015582352323",
            "extra": "mean: 165.31726816667933 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1782890191748,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.398533642287017,
            "unit": "iter/sec",
            "range": "stddev: 0.008725225122325764",
            "extra": "mean: 715.0346404000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.328474210058224,
            "unit": "iter/sec",
            "range": "stddev: 0.009114870813713824",
            "extra": "mean: 752.7432541999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9157644574920374,
            "unit": "iter/sec",
            "range": "stddev: 0.007062934821054733",
            "extra": "mean: 1.091983852200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17866673547003528,
            "unit": "iter/sec",
            "range": "stddev: 0.09418389239957861",
            "extra": "mean: 5.597012770000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.338372866459487,
            "unit": "iter/sec",
            "range": "stddev: 0.0006648058256081089",
            "extra": "mean: 187.32299616666145 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2481435248926442,
            "unit": "iter/sec",
            "range": "stddev: 0.007258848031932145",
            "extra": "mean: 444.81145839999385 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.797553846519073,
            "unit": "iter/sec",
            "range": "stddev: 0.005177129569557903",
            "extra": "mean: 556.311568600006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7205312236573345,
            "unit": "iter/sec",
            "range": "stddev: 0.006392976353545258",
            "extra": "mean: 1.3878649074000067 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28573888933482755,
            "unit": "iter/sec",
            "range": "stddev: 0.00974918835412327",
            "extra": "mean: 3.4996986316000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11902549299913988,
            "unit": "iter/sec",
            "range": "stddev: 0.05091069541283066",
            "extra": "mean: 8.401561504199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07264758831180602,
            "unit": "iter/sec",
            "range": "stddev: 0.09309248551001392",
            "extra": "mean: 13.765081859399993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.9903597963199,
            "unit": "iter/sec",
            "range": "stddev: 0.00022976783395979003",
            "extra": "mean: 43.49649195834123 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.89738452121943,
            "unit": "iter/sec",
            "range": "stddev: 0.00031844669514439057",
            "extra": "mean: 67.12587693333869 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.939102057004145,
            "unit": "iter/sec",
            "range": "stddev: 0.00217635895936834",
            "extra": "mean: 168.37562149999977 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1782974754154,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3490021592503665,
            "unit": "iter/sec",
            "range": "stddev: 0.0223984152337704",
            "extra": "mean: 741.2886577999956 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2944599083501616,
            "unit": "iter/sec",
            "range": "stddev: 0.015043333959149047",
            "extra": "mean: 772.5229600000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.857610237030765,
            "unit": "iter/sec",
            "range": "stddev: 0.020932323583701246",
            "extra": "mean: 1.1660308573999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1707048973210448,
            "unit": "iter/sec",
            "range": "stddev: 0.06699695466494943",
            "extra": "mean: 5.8580627485999965 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.037490855707369,
            "unit": "iter/sec",
            "range": "stddev: 0.003561502346157759",
            "extra": "mean: 198.51152659999798 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1640011757468747,
            "unit": "iter/sec",
            "range": "stddev: 0.0120805659751059",
            "extra": "mean: 462.1069577999947 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6690673814181898,
            "unit": "iter/sec",
            "range": "stddev: 0.007759686166399901",
            "extra": "mean: 599.1369858000041 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6709899948589234,
            "unit": "iter/sec",
            "range": "stddev: 0.011819631717963816",
            "extra": "mean: 1.490335187800008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2741616215392981,
            "unit": "iter/sec",
            "range": "stddev: 0.03541951757188716",
            "extra": "mean: 3.6474835332 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11355337348369036,
            "unit": "iter/sec",
            "range": "stddev: 0.12313128762783825",
            "extra": "mean: 8.806431454399984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07119541716650044,
            "unit": "iter/sec",
            "range": "stddev: 0.141035681729654",
            "extra": "mean: 14.045847890200013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.91051287317453,
            "unit": "iter/sec",
            "range": "stddev: 0.0005363233063453831",
            "extra": "mean: 41.82260770834034 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.46862967702324,
            "unit": "iter/sec",
            "range": "stddev: 0.0007049853856034595",
            "extra": "mean: 64.64696749999632 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.093240273792189,
            "unit": "iter/sec",
            "range": "stddev: 0.0011126742073098107",
            "extra": "mean: 164.11629200002645 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783060614176,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5439672100914963,
            "unit": "iter/sec",
            "range": "stddev: 0.008305413518470913",
            "extra": "mean: 647.6821485999949 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3949311357859724,
            "unit": "iter/sec",
            "range": "stddev: 0.03579539821556179",
            "extra": "mean: 716.8812670000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9308282433623478,
            "unit": "iter/sec",
            "range": "stddev: 0.015841011321574776",
            "extra": "mean: 1.0743120518000069 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17667548512869435,
            "unit": "iter/sec",
            "range": "stddev: 0.02466384601333734",
            "extra": "mean: 5.6600948302 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.1097750492634315,
            "unit": "iter/sec",
            "range": "stddev: 0.00040187434833853606",
            "extra": "mean: 163.67214700000383 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5447431020943267,
            "unit": "iter/sec",
            "range": "stddev: 0.010299942636263054",
            "extra": "mean: 392.9669753999917 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.079544022009042,
            "unit": "iter/sec",
            "range": "stddev: 0.0053695018244658025",
            "extra": "mean: 480.8746481999947 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8018082678971711,
            "unit": "iter/sec",
            "range": "stddev: 0.032968266158201164",
            "extra": "mean: 1.2471809534000045 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3335183396250241,
            "unit": "iter/sec",
            "range": "stddev: 0.059758219433777515",
            "extra": "mean: 2.9983358670000086 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13699843965681927,
            "unit": "iter/sec",
            "range": "stddev: 0.02816849705650151",
            "extra": "mean: 7.299353208000014 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08653798196626714,
            "unit": "iter/sec",
            "range": "stddev: 0.18731549492781452",
            "extra": "mean: 11.5556195936 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.38816867860001,
            "unit": "iter/sec",
            "range": "stddev: 0.00011806495458593019",
            "extra": "mean: 35.22594258620968 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.001119327598424,
            "unit": "iter/sec",
            "range": "stddev: 0.0002289503324896709",
            "extra": "mean: 55.55210105556322 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.598127517392387,
            "unit": "iter/sec",
            "range": "stddev: 0.0014327772075009093",
            "extra": "mean: 151.55814999998742 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783146231258,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5609025494051847,
            "unit": "iter/sec",
            "range": "stddev: 0.007455731854948521",
            "extra": "mean: 640.6549853999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4553266162950649,
            "unit": "iter/sec",
            "range": "stddev: 0.015710595063524704",
            "extra": "mean: 687.1309772000018 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.954295112963784,
            "unit": "iter/sec",
            "range": "stddev: 0.009670037642439148",
            "extra": "mean: 1.047893870999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.19510601546268616,
            "unit": "iter/sec",
            "range": "stddev: 0.014591402780011404",
            "extra": "mean: 5.1254185968 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.537796095711119,
            "unit": "iter/sec",
            "range": "stddev: 0.0006010510623917697",
            "extra": "mean: 152.95674342857117 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.7391057122575693,
            "unit": "iter/sec",
            "range": "stddev: 0.009613495006867388",
            "extra": "mean: 365.08266019999667 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.3895604652994398,
            "unit": "iter/sec",
            "range": "stddev: 0.0017278243404012974",
            "extra": "mean: 418.48700399999643 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9366837218188617,
            "unit": "iter/sec",
            "range": "stddev: 0.008222626890938646",
            "extra": "mean: 1.0675962191999986 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.38487537539212324,
            "unit": "iter/sec",
            "range": "stddev: 0.01897340994856302",
            "extra": "mean: 2.598243649599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.15644768742004886,
            "unit": "iter/sec",
            "range": "stddev: 0.01770349987997008",
            "extra": "mean: 6.391912954999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10040530453250798,
            "unit": "iter/sec",
            "range": "stddev: 0.17064266835716152",
            "extra": "mean: 9.959633155399995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 35.387812274465006,
            "unit": "iter/sec",
            "range": "stddev: 0.0003433468816269313",
            "extra": "mean: 28.25831651428692 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 22.497344310771567,
            "unit": "iter/sec",
            "range": "stddev: 0.0004030630841459677",
            "extra": "mean: 44.449690869566645 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.13182442018416,
            "unit": "iter/sec",
            "range": "stddev: 0.000611465089455839",
            "extra": "mean: 122.97363400000133 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783233889605,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.487923462645479,
            "unit": "iter/sec",
            "range": "stddev: 0.007812197222141856",
            "extra": "mean: 672.0775800000041 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3960148287442524,
            "unit": "iter/sec",
            "range": "stddev: 0.008373872372035109",
            "extra": "mean: 716.324769199997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9773201004079682,
            "unit": "iter/sec",
            "range": "stddev: 0.008397651815450586",
            "extra": "mean: 1.023206214199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.20682156378789568,
            "unit": "iter/sec",
            "range": "stddev: 0.06545798508412667",
            "extra": "mean: 4.835085769999992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.809684079895513,
            "unit": "iter/sec",
            "range": "stddev: 0.0006545290220772816",
            "extra": "mean: 172.1263989999926 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.454575945243269,
            "unit": "iter/sec",
            "range": "stddev: 0.006382507170929724",
            "extra": "mean: 407.40234659999146 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.9611164137934172,
            "unit": "iter/sec",
            "range": "stddev: 0.004395850600698427",
            "extra": "mean: 509.9136353999938 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7835034080759947,
            "unit": "iter/sec",
            "range": "stddev: 0.01042529175945426",
            "extra": "mean: 1.2763186345999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3026313221670801,
            "unit": "iter/sec",
            "range": "stddev: 0.018983882953994117",
            "extra": "mean: 3.3043506298000067 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12813984718912458,
            "unit": "iter/sec",
            "range": "stddev: 0.07193257460003781",
            "extra": "mean: 7.8039737204 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08037314754148896,
            "unit": "iter/sec",
            "range": "stddev: 0.016373627731470584",
            "extra": "mean: 12.441966385399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.361962259831454,
            "unit": "iter/sec",
            "range": "stddev: 0.000676860749925737",
            "extra": "mean: 36.54708644445589 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.423413459878724,
            "unit": "iter/sec",
            "range": "stddev: 0.0010542193603112603",
            "extra": "mean: 57.39403488889946 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.8899688239145,
            "unit": "iter/sec",
            "range": "stddev: 0.002458311828778565",
            "extra": "mean: 145.13853771429044 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783322219009,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.538865946276753,
            "unit": "iter/sec",
            "range": "stddev: 0.009791953172581722",
            "extra": "mean: 649.8291826000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.43846546032918,
            "unit": "iter/sec",
            "range": "stddev: 0.012334854508225279",
            "extra": "mean: 695.185270399999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9356673386176009,
            "unit": "iter/sec",
            "range": "stddev: 0.011735826083561945",
            "extra": "mean: 1.0687559121999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16640869174206135,
            "unit": "iter/sec",
            "range": "stddev: 0.024890272678658423",
            "extra": "mean: 6.0093014946 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.010112741051801,
            "unit": "iter/sec",
            "range": "stddev: 0.000578280937223221",
            "extra": "mean: 166.38622985714488 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.524408138779113,
            "unit": "iter/sec",
            "range": "stddev: 0.013859175141402228",
            "extra": "mean: 396.1324575999953 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.061022137506796,
            "unit": "iter/sec",
            "range": "stddev: 0.0017851401016608865",
            "extra": "mean: 485.1961469999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8091497855068546,
            "unit": "iter/sec",
            "range": "stddev: 0.012524598834608637",
            "extra": "mean: 1.2358651239999972 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3274043471872037,
            "unit": "iter/sec",
            "range": "stddev: 0.022400465704598915",
            "extra": "mean: 3.054327190800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13360921247489274,
            "unit": "iter/sec",
            "range": "stddev: 0.042822071339509236",
            "extra": "mean: 7.484513840599993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08506257080303233,
            "unit": "iter/sec",
            "range": "stddev: 0.037157366180478976",
            "extra": "mean: 11.756051933999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.603889533428354,
            "unit": "iter/sec",
            "range": "stddev: 0.0001497829696714179",
            "extra": "mean: 34.96028044827034 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.080030551063217,
            "unit": "iter/sec",
            "range": "stddev: 0.00020595969129872226",
            "extra": "mean: 55.309641052636046 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.382625079414416,
            "unit": "iter/sec",
            "range": "stddev: 0.006973635547394764",
            "extra": "mean: 156.67534714286344 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783407069978,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.391854506713697,
            "unit": "iter/sec",
            "range": "stddev: 0.007889507905475494",
            "extra": "mean: 718.4658994000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3090197115183178,
            "unit": "iter/sec",
            "range": "stddev: 0.01180198851790007",
            "extra": "mean: 763.9304368000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9001446029736224,
            "unit": "iter/sec",
            "range": "stddev: 0.006697182642935841",
            "extra": "mean: 1.110932617600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17988494979182332,
            "unit": "iter/sec",
            "range": "stddev: 0.012719232232616675",
            "extra": "mean: 5.559108758999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.289415798236041,
            "unit": "iter/sec",
            "range": "stddev: 0.00046840526362785395",
            "extra": "mean: 189.05679533333122 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.228920237495979,
            "unit": "iter/sec",
            "range": "stddev: 0.008440739328258456",
            "extra": "mean: 448.6477277999967 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.786235081052464,
            "unit": "iter/sec",
            "range": "stddev: 0.0017820899419984126",
            "extra": "mean: 559.8367261999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7138957863449323,
            "unit": "iter/sec",
            "range": "stddev: 0.011030850652145128",
            "extra": "mean: 1.400764676199995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28173740422314125,
            "unit": "iter/sec",
            "range": "stddev: 0.023874981019241803",
            "extra": "mean: 3.5494044631999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1167951760332871,
            "unit": "iter/sec",
            "range": "stddev: 0.029272143035372063",
            "extra": "mean: 8.561997455400007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07307281357891632,
            "unit": "iter/sec",
            "range": "stddev: 0.05721633004406516",
            "extra": "mean: 13.684980104400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.151213651972824,
            "unit": "iter/sec",
            "range": "stddev: 0.00025221838483437494",
            "extra": "mean: 43.19427979166809 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.007941527298593,
            "unit": "iter/sec",
            "range": "stddev: 0.00029966558506101977",
            "extra": "mean: 66.63138966666793 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.9295364426270964,
            "unit": "iter/sec",
            "range": "stddev: 0.0010440187153807098",
            "extra": "mean: 168.64724749999974 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783490151779,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.2804516955000136,
            "unit": "iter/sec",
            "range": "stddev: 0.01967788803250027",
            "extra": "mean: 780.9744041999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2224765992007387,
            "unit": "iter/sec",
            "range": "stddev: 0.018976285873631274",
            "extra": "mean: 818.0115682000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8104086692952639,
            "unit": "iter/sec",
            "range": "stddev: 0.025456861830886218",
            "extra": "mean: 1.2339453387999981 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16894858720977626,
            "unit": "iter/sec",
            "range": "stddev: 0.03337892335912065",
            "extra": "mean: 5.918960415800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 4.716530512080673,
            "unit": "iter/sec",
            "range": "stddev: 0.0045451393766261575",
            "extra": "mean: 212.02025459999732 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 1.9821587657579514,
            "unit": "iter/sec",
            "range": "stddev: 0.017307974553871737",
            "extra": "mean: 504.5004554000059 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.5683376413733305,
            "unit": "iter/sec",
            "range": "stddev: 0.009180952621315453",
            "extra": "mean: 637.6178022000033 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6316717478739986,
            "unit": "iter/sec",
            "range": "stddev: 0.02843129916690098",
            "extra": "mean: 1.5831007218000082 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.25880971658373214,
            "unit": "iter/sec",
            "range": "stddev: 0.040178184779487945",
            "extra": "mean: 3.8638425681999933 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11039154541491031,
            "unit": "iter/sec",
            "range": "stddev: 0.06554808263399373",
            "extra": "mean: 9.0586647396 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06769693870449048,
            "unit": "iter/sec",
            "range": "stddev: 0.0636626435430666",
            "extra": "mean: 14.771716700000024 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.9359342704031,
            "unit": "iter/sec",
            "range": "stddev: 0.00015090372673461143",
            "extra": "mean: 43.59970639131174 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.78157463752947,
            "unit": "iter/sec",
            "range": "stddev: 0.00030670777296088283",
            "extra": "mean: 67.65179113333868 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.758460725672425,
            "unit": "iter/sec",
            "range": "stddev: 0.005379922866868172",
            "extra": "mean: 173.65751850000302 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783579802373,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3735237721552762,
            "unit": "iter/sec",
            "range": "stddev: 0.010861630288290009",
            "extra": "mean: 728.0543812000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2965506431330218,
            "unit": "iter/sec",
            "range": "stddev: 0.011126320090401659",
            "extra": "mean: 771.277238799999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8932772955140584,
            "unit": "iter/sec",
            "range": "stddev: 0.023848361806364463",
            "extra": "mean: 1.1194732084000023 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17812497243805506,
            "unit": "iter/sec",
            "range": "stddev: 0.10260120408907047",
            "extra": "mean: 5.6140359563999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.1668563580381575,
            "unit": "iter/sec",
            "range": "stddev: 0.0008002895211606099",
            "extra": "mean: 193.54128133333623 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.168900807070144,
            "unit": "iter/sec",
            "range": "stddev: 0.011259827180700644",
            "extra": "mean: 461.06304020000266 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7055663204913212,
            "unit": "iter/sec",
            "range": "stddev: 0.005366356654439318",
            "extra": "mean: 586.3155176000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6838782789337202,
            "unit": "iter/sec",
            "range": "stddev: 0.017003465583998154",
            "extra": "mean: 1.462248518200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.276911472144368,
            "unit": "iter/sec",
            "range": "stddev: 0.04033376286681594",
            "extra": "mean: 3.611262445199992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11415256250729021,
            "unit": "iter/sec",
            "range": "stddev: 0.09164319410600007",
            "extra": "mean: 8.760206324200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07280416796528764,
            "unit": "iter/sec",
            "range": "stddev: 0.0729397909080469",
            "extra": "mean: 13.735477349000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.46406831983506,
            "unit": "iter/sec",
            "range": "stddev: 0.002526292261325116",
            "extra": "mean: 44.51553413043317 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.852174465869158,
            "unit": "iter/sec",
            "range": "stddev: 0.0008974357803684474",
            "extra": "mean: 67.3302082666775 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.883779451967152,
            "unit": "iter/sec",
            "range": "stddev: 0.0018504752580987469",
            "extra": "mean: 169.9587838333514 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783666201359,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5370737642191306,
            "unit": "iter/sec",
            "range": "stddev: 0.012181702596129223",
            "extra": "mean: 650.5868640000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4281826727593279,
            "unit": "iter/sec",
            "range": "stddev: 0.010327277802912782",
            "extra": "mean: 700.1905422000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9295257272348904,
            "unit": "iter/sec",
            "range": "stddev: 0.011865904079844674",
            "extra": "mean: 1.0758174525999977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16825513689144073,
            "unit": "iter/sec",
            "range": "stddev: 0.035343053308368635",
            "extra": "mean: 5.943354945799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.932669598783087,
            "unit": "iter/sec",
            "range": "stddev: 0.00367592352112137",
            "extra": "mean: 168.55818166666836 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5180871797347053,
            "unit": "iter/sec",
            "range": "stddev: 0.009225440468520488",
            "extra": "mean: 397.1268382000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0295436916478247,
            "unit": "iter/sec",
            "range": "stddev: 0.009559367385341204",
            "extra": "mean: 492.72159260000024 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8175684587470194,
            "unit": "iter/sec",
            "range": "stddev: 0.015210488438555369",
            "extra": "mean: 1.2231391625999977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3344589043618569,
            "unit": "iter/sec",
            "range": "stddev: 0.01603907849096664",
            "extra": "mean: 2.989903952200007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13619448314491328,
            "unit": "iter/sec",
            "range": "stddev: 0.033073830718630494",
            "extra": "mean: 7.3424413156000075 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08670030336963121,
            "unit": "iter/sec",
            "range": "stddev: 0.018709047940887236",
            "extra": "mean: 11.53398501659999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.054569897763006,
            "unit": "iter/sec",
            "range": "stddev: 0.0001392813942154078",
            "extra": "mean: 35.64481664285779 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.858358571989257,
            "unit": "iter/sec",
            "range": "stddev: 0.00020763561942737722",
            "extra": "mean: 55.9961877777779 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.403701002527333,
            "unit": "iter/sec",
            "range": "stddev: 0.0009203088601132194",
            "extra": "mean: 156.1596957142959 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783748714010,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4063668298810883,
            "unit": "iter/sec",
            "range": "stddev: 0.009171060289413916",
            "extra": "mean: 711.0520375999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3268597160493854,
            "unit": "iter/sec",
            "range": "stddev: 0.008428134325122547",
            "extra": "mean: 753.6591757999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9080608949573498,
            "unit": "iter/sec",
            "range": "stddev: 0.013516223984661733",
            "extra": "mean: 1.1012477308000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18607084968812274,
            "unit": "iter/sec",
            "range": "stddev: 0.017941059590279366",
            "extra": "mean: 5.374296950199996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.276778338127037,
            "unit": "iter/sec",
            "range": "stddev: 0.0004750615268270162",
            "extra": "mean: 189.50957116666464 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2165525949422493,
            "unit": "iter/sec",
            "range": "stddev: 0.00727863250413513",
            "extra": "mean: 451.1510362000024 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.771946508780737,
            "unit": "iter/sec",
            "range": "stddev: 0.003598065466211614",
            "extra": "mean: 564.3511217999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7032755004955837,
            "unit": "iter/sec",
            "range": "stddev: 0.015649644749270705",
            "extra": "mean: 1.4219178675999955 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2763040294942924,
            "unit": "iter/sec",
            "range": "stddev: 0.025229456977162213",
            "extra": "mean: 3.619201652000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1145719413585591,
            "unit": "iter/sec",
            "range": "stddev: 0.02014196961026703",
            "extra": "mean: 8.728140486599994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07351456505936695,
            "unit": "iter/sec",
            "range": "stddev: 0.03921823309296281",
            "extra": "mean: 13.6027466012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.15350572377221,
            "unit": "iter/sec",
            "range": "stddev: 0.0011234223782064206",
            "extra": "mean: 43.190003791662456 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.105122605364299,
            "unit": "iter/sec",
            "range": "stddev: 0.00021761695293076087",
            "extra": "mean: 66.20270660000263 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.02825096411,
            "unit": "iter/sec",
            "range": "stddev: 0.0008597829495339263",
            "extra": "mean: 165.88559533331212 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783836061201,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.828072018851028,
            "unit": "iter/sec",
            "range": "stddev: 0.0071831893373507615",
            "extra": "mean: 547.0244003999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.7158777164165246,
            "unit": "iter/sec",
            "range": "stddev: 0.01114054713701552",
            "extra": "mean: 582.7921129999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.118382182905637,
            "unit": "iter/sec",
            "range": "stddev: 0.01200759535079138",
            "extra": "mean: 894.1487224000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.23413904490680915,
            "unit": "iter/sec",
            "range": "stddev: 0.01723026136401018",
            "extra": "mean: 4.270966426800003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.590515204929146,
            "unit": "iter/sec",
            "range": "stddev: 0.005827145877277249",
            "extra": "mean: 131.743363 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.2514804749823067,
            "unit": "iter/sec",
            "range": "stddev: 0.007733354090035447",
            "extra": "mean: 307.55220820000204 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.881438630664155,
            "unit": "iter/sec",
            "range": "stddev: 0.0038935082012776685",
            "extra": "mean: 347.0488628000055 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.135337842624881,
            "unit": "iter/sec",
            "range": "stddev: 0.0076709790128164194",
            "extra": "mean: 880.7950924000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4738047227575493,
            "unit": "iter/sec",
            "range": "stddev: 0.010964006241865753",
            "extra": "mean: 2.1105741499999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.19384374695157078,
            "unit": "iter/sec",
            "range": "stddev: 0.02450688757493839",
            "extra": "mean: 5.158794213000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12199639813481315,
            "unit": "iter/sec",
            "range": "stddev: 0.023214394871752735",
            "extra": "mean: 8.1969633144 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 41.4443625595945,
            "unit": "iter/sec",
            "range": "stddev: 0.00015995493669723916",
            "extra": "mean: 24.12873399999964 msec\nrounds: 41"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 26.198298480286283,
            "unit": "iter/sec",
            "range": "stddev: 0.00015559936543408815",
            "extra": "mean: 38.17041785184946 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.622975903489278,
            "unit": "iter/sec",
            "range": "stddev: 0.0001786093437082459",
            "extra": "mean: 103.91795739999736 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1783923747912,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.568803842608804,
            "unit": "iter/sec",
            "range": "stddev: 0.008502431884819294",
            "extra": "mean: 637.4283214000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4580598576823496,
            "unit": "iter/sec",
            "range": "stddev: 0.008248981840624432",
            "extra": "mean: 685.8428991999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9331500504702589,
            "unit": "iter/sec",
            "range": "stddev: 0.0177239877096957",
            "extra": "mean: 1.0716390140000016 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17265313442193483,
            "unit": "iter/sec",
            "range": "stddev: 0.022501777164404695",
            "extra": "mean: 5.791959719399999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.082928682301353,
            "unit": "iter/sec",
            "range": "stddev: 0.001132232654501688",
            "extra": "mean: 164.39449683333626 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5627620805118108,
            "unit": "iter/sec",
            "range": "stddev: 0.010434102185750754",
            "extra": "mean: 390.2039941999959 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.1042110683083077,
            "unit": "iter/sec",
            "range": "stddev: 0.001983494979083378",
            "extra": "mean: 475.2374963999955 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8205189269914019,
            "unit": "iter/sec",
            "range": "stddev: 0.015737312818410412",
            "extra": "mean: 1.2187409298000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.34120703557568366,
            "unit": "iter/sec",
            "range": "stddev: 0.023223033788481996",
            "extra": "mean: 2.9307719235999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13764755138217497,
            "unit": "iter/sec",
            "range": "stddev: 0.02706987227319822",
            "extra": "mean: 7.264931268000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08714941373791614,
            "unit": "iter/sec",
            "range": "stddev: 0.08257098274031598",
            "extra": "mean: 11.474546495599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.879052516630818,
            "unit": "iter/sec",
            "range": "stddev: 0.00014435644156499754",
            "extra": "mean: 35.86922473077108 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.806007818264177,
            "unit": "iter/sec",
            "range": "stddev: 0.0006162407845563009",
            "extra": "mean: 56.16081999999286 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.462798661540691,
            "unit": "iter/sec",
            "range": "stddev: 0.001300115228391762",
            "extra": "mean: 154.7317272857153 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784007281178,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3700293968248924,
            "unit": "iter/sec",
            "range": "stddev: 0.014008705518459208",
            "extra": "mean: 729.9113451999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2912556529765074,
            "unit": "iter/sec",
            "range": "stddev: 0.013649806082574704",
            "extra": "mean: 774.4399783999967 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8888900931966937,
            "unit": "iter/sec",
            "range": "stddev: 0.015379858097737632",
            "extra": "mean: 1.1249984757999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1762884285724577,
            "unit": "iter/sec",
            "range": "stddev: 0.032171418796069946",
            "extra": "mean: 5.672522059999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.216594499023191,
            "unit": "iter/sec",
            "range": "stddev: 0.0008897627041613402",
            "extra": "mean: 191.69594266666698 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.199115280352976,
            "unit": "iter/sec",
            "range": "stddev: 0.009720218564686465",
            "extra": "mean: 454.72832140000037 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.749756353951668,
            "unit": "iter/sec",
            "range": "stddev: 0.0017860806338149595",
            "extra": "mean: 571.5081403999989 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6962994892781786,
            "unit": "iter/sec",
            "range": "stddev: 0.014597424099224699",
            "extra": "mean: 1.4361636270000049 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27936153932261343,
            "unit": "iter/sec",
            "range": "stddev: 0.02340491977040602",
            "extra": "mean: 3.579590814200003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11615190338435126,
            "unit": "iter/sec",
            "range": "stddev: 0.0575689955319566",
            "extra": "mean: 8.609415522800003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07240336598562526,
            "unit": "iter/sec",
            "range": "stddev: 0.08139722541287642",
            "extra": "mean: 13.811512577999991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.227870667524527,
            "unit": "iter/sec",
            "range": "stddev: 0.00019953015272452553",
            "extra": "mean: 43.0517292916619 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.949583301154437,
            "unit": "iter/sec",
            "range": "stddev: 0.001994087538923005",
            "extra": "mean: 66.89149656250137 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.918162360716862,
            "unit": "iter/sec",
            "range": "stddev: 0.005150350539567346",
            "extra": "mean: 168.97136966665963 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784093624881,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.9367470138715446,
            "unit": "iter/sec",
            "range": "stddev: 0.009901272538635132",
            "extra": "mean: 516.3296976000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.810264853923964,
            "unit": "iter/sec",
            "range": "stddev: 0.008941578365881591",
            "extra": "mean: 552.4053554000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1994814980217612,
            "unit": "iter/sec",
            "range": "stddev: 0.010626606698762467",
            "extra": "mean: 833.693559800001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.255816744927377,
            "unit": "iter/sec",
            "range": "stddev: 0.017407735272338555",
            "extra": "mean: 3.909048253600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.9648698344780176,
            "unit": "iter/sec",
            "range": "stddev: 0.006239406894608225",
            "extra": "mean: 125.55132987500173 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.4215002066648266,
            "unit": "iter/sec",
            "range": "stddev: 0.007121182907718831",
            "extra": "mean: 292.2694547999953 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.9305743833888487,
            "unit": "iter/sec",
            "range": "stddev: 0.0017046721081919133",
            "extra": "mean: 341.2300352000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1563963783520275,
            "unit": "iter/sec",
            "range": "stddev: 0.013056593766494996",
            "extra": "mean: 864.7553890000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4627394876404943,
            "unit": "iter/sec",
            "range": "stddev: 0.018776757197391157",
            "extra": "mean: 2.1610431500000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.18998676099978382,
            "unit": "iter/sec",
            "range": "stddev: 0.006853326042964838",
            "extra": "mean: 5.263524651600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12062413170317061,
            "unit": "iter/sec",
            "range": "stddev: 0.04671234196259007",
            "extra": "mean: 8.290215116000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 41.74637673455344,
            "unit": "iter/sec",
            "range": "stddev: 0.00014444536170023507",
            "extra": "mean: 23.954174666667562 msec\nrounds: 42"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 26.617428787352097,
            "unit": "iter/sec",
            "range": "stddev: 0.0005293099531976099",
            "extra": "mean: 37.569368851854456 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.860045877768217,
            "unit": "iter/sec",
            "range": "stddev: 0.0006427526816585912",
            "extra": "mean: 101.41940639999802 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784180700031,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3646712956098925,
            "unit": "iter/sec",
            "range": "stddev: 0.0116305875101597",
            "extra": "mean: 732.7771919999861 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2789775029565962,
            "unit": "iter/sec",
            "range": "stddev: 0.01907198811496585",
            "extra": "mean: 781.8745815999989 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8784195262673361,
            "unit": "iter/sec",
            "range": "stddev: 0.015010867789122567",
            "extra": "mean: 1.1384082094000063 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17015135510992443,
            "unit": "iter/sec",
            "range": "stddev: 0.03385466857630355",
            "extra": "mean: 5.8771203988000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.0425583181618565,
            "unit": "iter/sec",
            "range": "stddev: 0.002320135736561483",
            "extra": "mean: 198.31203466666616 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1327222077562973,
            "unit": "iter/sec",
            "range": "stddev: 0.014673738600039832",
            "extra": "mean: 468.8843190000057 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6976983492658504,
            "unit": "iter/sec",
            "range": "stddev: 0.004473222797909542",
            "extra": "mean: 589.032792799992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6764317971715986,
            "unit": "iter/sec",
            "range": "stddev: 0.015556175185983795",
            "extra": "mean: 1.4783456427999908 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2689768430407762,
            "unit": "iter/sec",
            "range": "stddev: 0.03302856901647382",
            "extra": "mean: 3.7177921663999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1136071901103575,
            "unit": "iter/sec",
            "range": "stddev: 0.18027270402794773",
            "extra": "mean: 8.802259778000007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07221418405272954,
            "unit": "iter/sec",
            "range": "stddev: 0.2814514112632692",
            "extra": "mean: 13.847695063200012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.84202276602889,
            "unit": "iter/sec",
            "range": "stddev: 0.0005745115997896764",
            "extra": "mean: 43.77895995652451 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.78083265136615,
            "unit": "iter/sec",
            "range": "stddev: 0.0006494726507795971",
            "extra": "mean: 67.65518719999666 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.798201197178036,
            "unit": "iter/sec",
            "range": "stddev: 0.001798669351108719",
            "extra": "mean: 172.46728183332038 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784267093806,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.1697421161339783,
            "unit": "iter/sec",
            "range": "stddev: 0.009224938921836751",
            "extra": "mean: 460.8842647999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.032738866115589,
            "unit": "iter/sec",
            "range": "stddev: 0.00866317645695686",
            "extra": "mean: 491.94710480000055 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.3555423416926617,
            "unit": "iter/sec",
            "range": "stddev: 0.012578558140309302",
            "extra": "mean: 737.7121091999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2966406914983471,
            "unit": "iter/sec",
            "range": "stddev: 0.013816379431433564",
            "extra": "mean: 3.3710816777999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.710320108919161,
            "unit": "iter/sec",
            "range": "stddev: 0.0059617744407722524",
            "extra": "mean: 114.80634322222254 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.721950059338593,
            "unit": "iter/sec",
            "range": "stddev: 0.009241890906806563",
            "extra": "mean: 268.67636160000075 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.2655468057775976,
            "unit": "iter/sec",
            "range": "stddev: 0.0010941618677235713",
            "extra": "mean: 306.2274282000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2032162124332506,
            "unit": "iter/sec",
            "range": "stddev: 0.06256152743752243",
            "extra": "mean: 831.1058226000057 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5099741873505237,
            "unit": "iter/sec",
            "range": "stddev: 0.09995955972628853",
            "extra": "mean: 1.9608835599999963 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.21119745789736663,
            "unit": "iter/sec",
            "range": "stddev: 0.15867242351226038",
            "extra": "mean: 4.734905476400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1336560430621328,
            "unit": "iter/sec",
            "range": "stddev: 0.16612285269491883",
            "extra": "mean: 7.481891406400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 43.446674434370216,
            "unit": "iter/sec",
            "range": "stddev: 0.0001290157014906537",
            "extra": "mean: 23.016721372094484 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 28.059012311742144,
            "unit": "iter/sec",
            "range": "stddev: 0.0000989402862841885",
            "extra": "mean: 35.63917321428737 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.786914260161163,
            "unit": "iter/sec",
            "range": "stddev: 0.00032411062922449414",
            "extra": "mean: 92.7049178181805 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784352650848,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.344838652503903,
            "unit": "iter/sec",
            "range": "stddev: 0.012814309531911254",
            "extra": "mean: 743.5836248 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2670578502515928,
            "unit": "iter/sec",
            "range": "stddev: 0.010251674021078891",
            "extra": "mean: 789.2299470000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8573012434006096,
            "unit": "iter/sec",
            "range": "stddev: 0.033476404970546304",
            "extra": "mean: 1.1664511251999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17752285747920715,
            "unit": "iter/sec",
            "range": "stddev: 0.07544731844332252",
            "extra": "mean: 5.633077420000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 4.716929004818407,
            "unit": "iter/sec",
            "range": "stddev: 0.011643119479453012",
            "extra": "mean: 212.0023428333321 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1324185737588266,
            "unit": "iter/sec",
            "range": "stddev: 0.010353205860586277",
            "extra": "mean: 468.95108319999963 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6499288762849285,
            "unit": "iter/sec",
            "range": "stddev: 0.007135690519908097",
            "extra": "mean: 606.0867316000042 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6586422438774986,
            "unit": "iter/sec",
            "range": "stddev: 0.02577759112820461",
            "extra": "mean: 1.5182749197999983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.25701846156304997,
            "unit": "iter/sec",
            "range": "stddev: 0.05937560576046647",
            "extra": "mean: 3.890771090599992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.10595098063542856,
            "unit": "iter/sec",
            "range": "stddev: 0.04528115531687348",
            "extra": "mean: 9.438326988599988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06698380138770434,
            "unit": "iter/sec",
            "range": "stddev: 0.09029724189682253",
            "extra": "mean: 14.928982519400005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.730229318879818,
            "unit": "iter/sec",
            "range": "stddev: 0.00019253329275549652",
            "extra": "mean: 42.140342875001124 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.278391150805298,
            "unit": "iter/sec",
            "range": "stddev: 0.0008330420985765472",
            "extra": "mean: 65.45191768750414 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.903758203081404,
            "unit": "iter/sec",
            "range": "stddev: 0.001978779062286447",
            "extra": "mean: 169.38363083333266 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784440624347,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3970051152979601,
            "unit": "iter/sec",
            "range": "stddev: 0.011584009678726843",
            "extra": "mean: 715.8169923999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.321940143558674,
            "unit": "iter/sec",
            "range": "stddev: 0.009579376952738887",
            "extra": "mean: 756.4639026000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9043463740621263,
            "unit": "iter/sec",
            "range": "stddev: 0.026239981470715847",
            "extra": "mean: 1.1057710062000012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18289462727445832,
            "unit": "iter/sec",
            "range": "stddev: 0.015234914755298173",
            "extra": "mean: 5.4676291748 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.253027026619158,
            "unit": "iter/sec",
            "range": "stddev: 0.0008704954820953765",
            "extra": "mean: 190.3664296666676 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.213820598895523,
            "unit": "iter/sec",
            "range": "stddev: 0.007224016330138511",
            "extra": "mean: 451.7077854000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7523578787476428,
            "unit": "iter/sec",
            "range": "stddev: 0.00413382817932122",
            "extra": "mean: 570.6596877999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7014143053620135,
            "unit": "iter/sec",
            "range": "stddev: 0.013288896025329752",
            "extra": "mean: 1.425690910999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2730390997714863,
            "unit": "iter/sec",
            "range": "stddev: 0.020941995771454853",
            "extra": "mean: 3.662479113200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11308528280239834,
            "unit": "iter/sec",
            "range": "stddev: 0.034764431262434954",
            "extra": "mean: 8.842883664600004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07114832680668676,
            "unit": "iter/sec",
            "range": "stddev: 0.029747544396483194",
            "extra": "mean: 14.055144300400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.969643932076202,
            "unit": "iter/sec",
            "range": "stddev: 0.00024752223941963556",
            "extra": "mean: 41.719434916669705 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.422698401674603,
            "unit": "iter/sec",
            "range": "stddev: 0.0002513274128945018",
            "extra": "mean: 64.83949656250942 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.06365448633766,
            "unit": "iter/sec",
            "range": "stddev: 0.0004996510789167801",
            "extra": "mean: 164.91704833333642 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784528557614,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.363518145001772,
            "unit": "iter/sec",
            "range": "stddev: 0.018865265249920292",
            "extra": "mean: 733.3969141999944 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2695058333526492,
            "unit": "iter/sec",
            "range": "stddev: 0.014068151758346957",
            "extra": "mean: 787.7080779999972 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.882745206040561,
            "unit": "iter/sec",
            "range": "stddev: 0.04481062760459397",
            "extra": "mean: 1.1328297148000046 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.19056798849915824,
            "unit": "iter/sec",
            "range": "stddev: 0.0238693834532901",
            "extra": "mean: 5.2474710357999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.4702672462867294,
            "unit": "iter/sec",
            "range": "stddev: 0.0009512739554906616",
            "extra": "mean: 182.8064251666698 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2857392245659867,
            "unit": "iter/sec",
            "range": "stddev: 0.007027554391970578",
            "extra": "mean: 437.495226599998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8188290309655588,
            "unit": "iter/sec",
            "range": "stddev: 0.003666345423325987",
            "extra": "mean: 549.8042878000092 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7247189401130364,
            "unit": "iter/sec",
            "range": "stddev: 0.012628801058491559",
            "extra": "mean: 1.3798452677999933 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2851893164074135,
            "unit": "iter/sec",
            "range": "stddev: 0.020806035822836678",
            "extra": "mean: 3.5064427118000028 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1169166162772069,
            "unit": "iter/sec",
            "range": "stddev: 0.02296728872477963",
            "extra": "mean: 8.553104185199993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07469992930568553,
            "unit": "iter/sec",
            "range": "stddev: 0.2519337177759339",
            "extra": "mean: 13.386893525800009 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 26.343452475633583,
            "unit": "iter/sec",
            "range": "stddev: 0.0015597676092441407",
            "extra": "mean: 37.96009657143275 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 16.376478170785607,
            "unit": "iter/sec",
            "range": "stddev: 0.0010794853535350207",
            "extra": "mean: 61.06319011763617 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.460919384195113,
            "unit": "iter/sec",
            "range": "stddev: 0.0009538412799195106",
            "extra": "mean: 154.7767338571394 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784613254167,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5246391440316769,
            "unit": "iter/sec",
            "range": "stddev: 0.018872410605233897",
            "extra": "mean: 655.8929067999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.429882373737856,
            "unit": "iter/sec",
            "range": "stddev: 0.01037068984702103",
            "extra": "mean: 699.3582258000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9338222849727199,
            "unit": "iter/sec",
            "range": "stddev: 0.013097659461794173",
            "extra": "mean: 1.070867568800003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17475247154625018,
            "unit": "iter/sec",
            "range": "stddev: 0.008892961914455086",
            "extra": "mean: 5.722379724599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.06338083166443,
            "unit": "iter/sec",
            "range": "stddev: 0.0011586237468836278",
            "extra": "mean: 164.92449142857066 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.548711562867538,
            "unit": "iter/sec",
            "range": "stddev: 0.00956113416617126",
            "extra": "mean: 392.35510780000027 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.070479138016607,
            "unit": "iter/sec",
            "range": "stddev: 0.00487164660970212",
            "extra": "mean: 482.9799931999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8221552825693184,
            "unit": "iter/sec",
            "range": "stddev: 0.013597707964349158",
            "extra": "mean: 1.2163152402000008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33137417017339144,
            "unit": "iter/sec",
            "range": "stddev: 0.02525095237240862",
            "extra": "mean: 3.017736715799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13549231114412524,
            "unit": "iter/sec",
            "range": "stddev: 0.040272869283517226",
            "extra": "mean: 7.3804926018 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0863319206053357,
            "unit": "iter/sec",
            "range": "stddev: 0.03596387325548624",
            "extra": "mean: 11.583201126400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.969573830530173,
            "unit": "iter/sec",
            "range": "stddev: 0.0002193343444289409",
            "extra": "mean: 35.75313682142881 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.751201747974207,
            "unit": "iter/sec",
            "range": "stddev: 0.0003964667511499116",
            "extra": "mean: 56.334214111116246 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.332071826022916,
            "unit": "iter/sec",
            "range": "stddev: 0.0005986590108247306",
            "extra": "mean: 157.92619342855525 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784699702905,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3640921285179715,
            "unit": "iter/sec",
            "range": "stddev: 0.011147878754234635",
            "extra": "mean: 733.0883149999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2917754980526623,
            "unit": "iter/sec",
            "range": "stddev: 0.01092332875637405",
            "extra": "mean: 774.1283230000022 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8838621245759254,
            "unit": "iter/sec",
            "range": "stddev: 0.006729533168452316",
            "extra": "mean: 1.131398181000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1732917821142052,
            "unit": "iter/sec",
            "range": "stddev: 0.04331791440836001",
            "extra": "mean: 5.770614092599994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.14594650448974,
            "unit": "iter/sec",
            "range": "stddev: 0.000693965232658301",
            "extra": "mean: 194.3277100000008 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.161415572304147,
            "unit": "iter/sec",
            "range": "stddev: 0.009997386883889972",
            "extra": "mean: 462.6597554000057 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6705152163271948,
            "unit": "iter/sec",
            "range": "stddev: 0.004616253790320679",
            "extra": "mean: 598.6177139999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6702906323837408,
            "unit": "iter/sec",
            "range": "stddev: 0.020662487760598165",
            "extra": "mean: 1.491890161799995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.25992634069700354,
            "unit": "iter/sec",
            "range": "stddev: 0.025620613229025032",
            "extra": "mean: 3.8472437895999976 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.10991930259429036,
            "unit": "iter/sec",
            "range": "stddev: 0.0893892858185123",
            "extra": "mean: 9.097583194199995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06637679968072946,
            "unit": "iter/sec",
            "range": "stddev: 0.07016322241512615",
            "extra": "mean: 15.065504887399992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.85772399419317,
            "unit": "iter/sec",
            "range": "stddev: 0.0005273191136903994",
            "extra": "mean: 43.7488876956447 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.811928544132543,
            "unit": "iter/sec",
            "range": "stddev: 0.0008438570055720023",
            "extra": "mean: 67.51315313333257 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.7625344382502455,
            "unit": "iter/sec",
            "range": "stddev: 0.0028538326049890234",
            "extra": "mean: 173.53475466667115 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784786285261,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3968018509144386,
            "unit": "iter/sec",
            "range": "stddev: 0.00852380672061673",
            "extra": "mean: 715.9211589999927 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3174146106930429,
            "unit": "iter/sec",
            "range": "stddev: 0.010465400731401207",
            "extra": "mean: 759.0624788000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9069605432046988,
            "unit": "iter/sec",
            "range": "stddev: 0.008941734962732331",
            "extra": "mean: 1.1025837976000048 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17295008910866985,
            "unit": "iter/sec",
            "range": "stddev: 0.10069534418762145",
            "extra": "mean: 5.782014945199995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.171810568277439,
            "unit": "iter/sec",
            "range": "stddev: 0.00239499797100779",
            "extra": "mean: 193.35588316666966 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1118133618411115,
            "unit": "iter/sec",
            "range": "stddev: 0.015188787659956399",
            "extra": "mean: 473.5266941999953 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7286017362542956,
            "unit": "iter/sec",
            "range": "stddev: 0.0021835345127140257",
            "extra": "mean: 578.5022536000099 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7113139529133994,
            "unit": "iter/sec",
            "range": "stddev: 0.01208922910867918",
            "extra": "mean: 1.4058489867999924 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2789142512224068,
            "unit": "iter/sec",
            "range": "stddev: 0.04324301932373491",
            "extra": "mean: 3.5853313182000077 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11525683749379793,
            "unit": "iter/sec",
            "range": "stddev: 0.09031748853490197",
            "extra": "mean: 8.676274846199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0723283384720569,
            "unit": "iter/sec",
            "range": "stddev: 0.3396602154345196",
            "extra": "mean: 13.82583951360001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.45286953114196,
            "unit": "iter/sec",
            "range": "stddev: 0.0001774971771458392",
            "extra": "mean: 42.638705625004526 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.15278327876297,
            "unit": "iter/sec",
            "range": "stddev: 0.00029483841126796994",
            "extra": "mean: 65.99447650000556 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.902228226021808,
            "unit": "iter/sec",
            "range": "stddev: 0.00345904132222829",
            "extra": "mean: 169.42753849998363 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784872475929,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.29489157197323,
            "unit": "iter/sec",
            "range": "stddev: 0.01631429725170181",
            "extra": "mean: 772.2654325999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2449387311557831,
            "unit": "iter/sec",
            "range": "stddev: 0.012822298677902754",
            "extra": "mean: 803.2523809999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8135704413962095,
            "unit": "iter/sec",
            "range": "stddev: 0.027016919956268204",
            "extra": "mean: 1.2291498672000045 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16609095781495994,
            "unit": "iter/sec",
            "range": "stddev: 0.042603824564566774",
            "extra": "mean: 6.0207973579999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.125917772831017,
            "unit": "iter/sec",
            "range": "stddev: 0.0021379863825223347",
            "extra": "mean: 195.08701549999805 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1761908776085535,
            "unit": "iter/sec",
            "range": "stddev: 0.010380260130875014",
            "extra": "mean: 459.51851480000414 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6972495805437033,
            "unit": "iter/sec",
            "range": "stddev: 0.009639904282282851",
            "extra": "mean: 589.1885385999956 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7034344061071346,
            "unit": "iter/sec",
            "range": "stddev: 0.0097828798817193",
            "extra": "mean: 1.4215966568000056 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2747633467045353,
            "unit": "iter/sec",
            "range": "stddev: 0.02458826793452422",
            "extra": "mean: 3.6394956314000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11517965050134442,
            "unit": "iter/sec",
            "range": "stddev: 0.07334910343261727",
            "extra": "mean: 8.6820892028 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06939452632466711,
            "unit": "iter/sec",
            "range": "stddev: 0.07993399085157159",
            "extra": "mean: 14.410358467200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.083735220362946,
            "unit": "iter/sec",
            "range": "stddev: 0.0025772971151254336",
            "extra": "mean: 43.32054541666489 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.21570858342496,
            "unit": "iter/sec",
            "range": "stddev: 0.0002115954529233199",
            "extra": "mean: 65.72155312499461 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.066224702093151,
            "unit": "iter/sec",
            "range": "stddev: 0.001275189484393906",
            "extra": "mean: 164.84717416665262 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1784958404710,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.542386306997415,
            "unit": "iter/sec",
            "range": "stddev: 0.00955045698762259",
            "extra": "mean: 648.3460047999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4384727074718064,
            "unit": "iter/sec",
            "range": "stddev: 0.009004537911236293",
            "extra": "mean: 695.1817680000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9362583745198552,
            "unit": "iter/sec",
            "range": "stddev: 0.00853163782243773",
            "extra": "mean: 1.0680812339999988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1732346403036096,
            "unit": "iter/sec",
            "range": "stddev: 0.03392665829742202",
            "extra": "mean: 5.772517541800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.0014157579829295,
            "unit": "iter/sec",
            "range": "stddev: 0.000258263130114276",
            "extra": "mean: 166.62734933333448 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5343181833012096,
            "unit": "iter/sec",
            "range": "stddev: 0.00898221776014794",
            "extra": "mean: 394.5834452000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.079555568497047,
            "unit": "iter/sec",
            "range": "stddev: 0.002250516324464244",
            "extra": "mean: 480.8719781999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8081622409245286,
            "unit": "iter/sec",
            "range": "stddev: 0.018409835377988935",
            "extra": "mean: 1.2373753057999977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3278097641793863,
            "unit": "iter/sec",
            "range": "stddev: 0.019172320440147182",
            "extra": "mean: 3.050549767800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.131817077687422,
            "unit": "iter/sec",
            "range": "stddev: 0.11921133477069482",
            "extra": "mean: 7.5862704404 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07972253545298523,
            "unit": "iter/sec",
            "range": "stddev: 0.20870322848943984",
            "extra": "mean: 12.543504723200005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.64095011141641,
            "unit": "iter/sec",
            "range": "stddev: 0.00018763443065631654",
            "extra": "mean: 36.17820646429136 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.466311676688733,
            "unit": "iter/sec",
            "range": "stddev: 0.0001553004563372445",
            "extra": "mean: 57.25307200000569 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.28398210322608,
            "unit": "iter/sec",
            "range": "stddev: 0.0005372479156134381",
            "extra": "mean: 159.1347625714304 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1785046178930,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4897360542239289,
            "unit": "iter/sec",
            "range": "stddev: 0.019650292805827817",
            "extra": "mean: 671.2598498000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4268088549035887,
            "unit": "iter/sec",
            "range": "stddev: 0.012294920673186835",
            "extra": "mean: 700.8647280000033 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.924934733835001,
            "unit": "iter/sec",
            "range": "stddev: 0.011767523300618919",
            "extra": "mean: 1.0811573654 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17174930579438966,
            "unit": "iter/sec",
            "range": "stddev: 0.010652566651431716",
            "extra": "mean: 5.822439836800004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.936754936327673,
            "unit": "iter/sec",
            "range": "stddev: 0.0011150058038831854",
            "extra": "mean: 168.44218950000567 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.503600179561838,
            "unit": "iter/sec",
            "range": "stddev: 0.012213492300674528",
            "extra": "mean: 399.4247995999956 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0221771144969463,
            "unit": "iter/sec",
            "range": "stddev: 0.005622278177947783",
            "extra": "mean: 494.5165252000038 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8009777595744645,
            "unit": "iter/sec",
            "range": "stddev: 0.014889917190812023",
            "extra": "mean: 1.2484741156000012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.32776640216006053,
            "unit": "iter/sec",
            "range": "stddev: 0.025654078920211217",
            "extra": "mean: 3.050953341800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13264815202060712,
            "unit": "iter/sec",
            "range": "stddev: 0.038998391923219626",
            "extra": "mean: 7.538740530999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08476972245294069,
            "unit": "iter/sec",
            "range": "stddev: 0.09545264185765359",
            "extra": "mean: 11.796664788599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.75741972062115,
            "unit": "iter/sec",
            "range": "stddev: 0.0001391050326770129",
            "extra": "mean: 36.0264033928591 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.559628229500046,
            "unit": "iter/sec",
            "range": "stddev: 0.00020216592781241167",
            "extra": "mean: 56.94881388889586 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.341916803348914,
            "unit": "iter/sec",
            "range": "stddev: 0.0019044786155748518",
            "extra": "mean: 157.68103414285406 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1785134110125,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3898670263402393,
            "unit": "iter/sec",
            "range": "stddev: 0.009070866496212726",
            "extra": "mean: 719.4932903999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3152456670189638,
            "unit": "iter/sec",
            "range": "stddev: 0.007986220399133066",
            "extra": "mean: 760.3142326000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8998713491726695,
            "unit": "iter/sec",
            "range": "stddev: 0.006087173359019391",
            "extra": "mean: 1.1112699619999986 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18337842263872328,
            "unit": "iter/sec",
            "range": "stddev: 0.02001593577752522",
            "extra": "mean: 5.453204284400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.245544057198659,
            "unit": "iter/sec",
            "range": "stddev: 0.0004952606567642109",
            "extra": "mean: 190.6379946666661 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2140472130397484,
            "unit": "iter/sec",
            "range": "stddev: 0.007210889622662216",
            "extra": "mean: 451.6615518000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7595205657236441,
            "unit": "iter/sec",
            "range": "stddev: 0.0030863112527775025",
            "extra": "mean: 568.3366363999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6986849380044274,
            "unit": "iter/sec",
            "range": "stddev: 0.010081914206434605",
            "extra": "mean: 1.4312602800000007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2697908046293452,
            "unit": "iter/sec",
            "range": "stddev: 0.02092628535829628",
            "extra": "mean: 3.7065755498000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11319544427361149,
            "unit": "iter/sec",
            "range": "stddev: 0.01781757804092764",
            "extra": "mean: 8.834277796400006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07144514299680572,
            "unit": "iter/sec",
            "range": "stddev: 0.08813749554612664",
            "extra": "mean: 13.996752725999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.920344194371737,
            "unit": "iter/sec",
            "range": "stddev: 0.00028212881409912674",
            "extra": "mean: 43.62936226086682 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.850477727395074,
            "unit": "iter/sec",
            "range": "stddev: 0.00031385782357970147",
            "extra": "mean: 67.3379010666622 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.952131541535151,
            "unit": "iter/sec",
            "range": "stddev: 0.0014124796637307443",
            "extra": "mean: 168.00703966668115 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1785217828968,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3523382633276404,
            "unit": "iter/sec",
            "range": "stddev: 0.008824785100110007",
            "extra": "mean: 739.4599614 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2868363861227055,
            "unit": "iter/sec",
            "range": "stddev: 0.011169688386095385",
            "extra": "mean: 777.0995681999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.875223167575952,
            "unit": "iter/sec",
            "range": "stddev: 0.010324406928986968",
            "extra": "mean: 1.1425657330000007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17324934047072915,
            "unit": "iter/sec",
            "range": "stddev: 0.03061822435572385",
            "extra": "mean: 5.772027745 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.0071213031665005,
            "unit": "iter/sec",
            "range": "stddev: 0.0017518475621509974",
            "extra": "mean: 199.71555300000432 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1363542800252873,
            "unit": "iter/sec",
            "range": "stddev: 0.009606458621782527",
            "extra": "mean: 468.0871563999972 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6924936629906253,
            "unit": "iter/sec",
            "range": "stddev: 0.003176052983541143",
            "extra": "mean: 590.8441619999962 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.678450880561219,
            "unit": "iter/sec",
            "range": "stddev: 0.013335997098220647",
            "extra": "mean: 1.4739460565999907 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2661392391189858,
            "unit": "iter/sec",
            "range": "stddev: 0.0504945578688019",
            "extra": "mean: 3.7574316485999986 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.10924087219149399,
            "unit": "iter/sec",
            "range": "stddev: 0.06057586607945498",
            "extra": "mean: 9.154082899000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06942750856992831,
            "unit": "iter/sec",
            "range": "stddev: 0.04785431013550585",
            "extra": "mean: 14.403512679599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.093711539045643,
            "unit": "iter/sec",
            "range": "stddev: 0.00022104745646855427",
            "extra": "mean: 43.30183125000294 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.983278107251403,
            "unit": "iter/sec",
            "range": "stddev: 0.0005199674681262563",
            "extra": "mean: 66.74106913333162 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.963156838222746,
            "unit": "iter/sec",
            "range": "stddev: 0.0010460515491853568",
            "extra": "mean: 167.69641099998958 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1785304587041,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3684855793483681,
            "unit": "iter/sec",
            "range": "stddev: 0.022496335299627218",
            "extra": "mean: 730.7347736000039 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3034365489387234,
            "unit": "iter/sec",
            "range": "stddev: 0.012904154197063578",
            "extra": "mean: 767.2026696000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.904690424956028,
            "unit": "iter/sec",
            "range": "stddev: 0.006831074269604252",
            "extra": "mean: 1.1053504849999982 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18720534245551962,
            "unit": "iter/sec",
            "range": "stddev: 0.04156143413504264",
            "extra": "mean: 5.341727895599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.255557487294094,
            "unit": "iter/sec",
            "range": "stddev: 0.0007573459642965327",
            "extra": "mean: 190.27477150000038 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.223835358786831,
            "unit": "iter/sec",
            "range": "stddev: 0.008331404897561557",
            "extra": "mean: 449.67357680000646 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7714478475952262,
            "unit": "iter/sec",
            "range": "stddev: 0.004357731487094425",
            "extra": "mean: 564.5099861999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7017306204909207,
            "unit": "iter/sec",
            "range": "stddev: 0.008656654918269153",
            "extra": "mean: 1.4250482604000012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27339820857858993,
            "unit": "iter/sec",
            "range": "stddev: 0.011237849428882488",
            "extra": "mean: 3.6576684434000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11291965355653527,
            "unit": "iter/sec",
            "range": "stddev: 0.03441518391819756",
            "extra": "mean: 8.855854304400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07227039323810687,
            "unit": "iter/sec",
            "range": "stddev: 0.09145071165768286",
            "extra": "mean: 13.836924848399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.12939283149613,
            "unit": "iter/sec",
            "range": "stddev: 0.000165963769265776",
            "extra": "mean: 41.44323095833139 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.467640802185384,
            "unit": "iter/sec",
            "range": "stddev: 0.0009706931349254349",
            "extra": "mean: 64.65110050000078 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.08472843175543,
            "unit": "iter/sec",
            "range": "stddev: 0.0011642089694290543",
            "extra": "mean: 164.34587199999365 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1785390283945,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5361430273917844,
            "unit": "iter/sec",
            "range": "stddev: 0.014046761423586697",
            "extra": "mean: 650.9810494000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4424888844460786,
            "unit": "iter/sec",
            "range": "stddev: 0.014493904140320101",
            "extra": "mean: 693.2462431999979 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.942239238942271,
            "unit": "iter/sec",
            "range": "stddev: 0.01161023042749222",
            "extra": "mean: 1.0613015873999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16847405478202274,
            "unit": "iter/sec",
            "range": "stddev: 0.05156539017808955",
            "extra": "mean: 5.935632054999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.0010014951375785,
            "unit": "iter/sec",
            "range": "stddev: 0.0017585516343800866",
            "extra": "mean: 166.6388519999984 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5309158995182957,
            "unit": "iter/sec",
            "range": "stddev: 0.01027506943197597",
            "extra": "mean: 395.1138796000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0644318503467405,
            "unit": "iter/sec",
            "range": "stddev: 0.003411031406520812",
            "extra": "mean: 484.39477420000117 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8133645783128296,
            "unit": "iter/sec",
            "range": "stddev: 0.01257038387016215",
            "extra": "mean: 1.2294609657999984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.32835670016892926,
            "unit": "iter/sec",
            "range": "stddev: 0.04794530290808485",
            "extra": "mean: 3.045468539199996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13435617238472858,
            "unit": "iter/sec",
            "range": "stddev: 0.047346283287097564",
            "extra": "mean: 7.442903308800004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08617914983420076,
            "unit": "iter/sec",
            "range": "stddev: 0.019269137739282106",
            "extra": "mean: 11.603734800399986 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.131393750895196,
            "unit": "iter/sec",
            "range": "stddev: 0.00017298313247223984",
            "extra": "mean: 35.54747442857068 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.770425911251934,
            "unit": "iter/sec",
            "range": "stddev: 0.0002394877688254115",
            "extra": "mean: 56.27327138888757 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.4448974270265476,
            "unit": "iter/sec",
            "range": "stddev: 0.0006879401092602776",
            "extra": "mean: 155.16150742857755 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1785478643467,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5350025924305761,
            "unit": "iter/sec",
            "range": "stddev: 0.01613305975119461",
            "extra": "mean: 651.4646977999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.444771047782205,
            "unit": "iter/sec",
            "range": "stddev: 0.01313937431719479",
            "extra": "mean: 692.1511899999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.951933246026864,
            "unit": "iter/sec",
            "range": "stddev: 0.008628611396619029",
            "extra": "mean: 1.0504938284000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18863931245475618,
            "unit": "iter/sec",
            "range": "stddev: 0.038236908091195745",
            "extra": "mean: 5.301121950600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.434509194969793,
            "unit": "iter/sec",
            "range": "stddev: 0.006457632025923787",
            "extra": "mean: 155.4120088571409 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.736426010084957,
            "unit": "iter/sec",
            "range": "stddev: 0.0147980817544474",
            "extra": "mean: 365.4401750000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.289046968580256,
            "unit": "iter/sec",
            "range": "stddev: 0.004884688791793745",
            "extra": "mean: 436.86303240000086 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9034250127626938,
            "unit": "iter/sec",
            "range": "stddev: 0.012386703940363336",
            "extra": "mean: 1.1068987308000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3651286672035894,
            "unit": "iter/sec",
            "range": "stddev: 0.02601749506807565",
            "extra": "mean: 2.7387605789999983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.15102820838852782,
            "unit": "iter/sec",
            "range": "stddev: 0.08869289216523334",
            "extra": "mean: 6.621279631600004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.09664787039708253,
            "unit": "iter/sec",
            "range": "stddev: 0.2414752196771623",
            "extra": "mean: 10.346839468799994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 35.15674370505907,
            "unit": "iter/sec",
            "range": "stddev: 0.0004798443895154731",
            "extra": "mean: 28.444044999995253 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 22.419747366506602,
            "unit": "iter/sec",
            "range": "stddev: 0.000338857530337167",
            "extra": "mean: 44.60353560869842 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 7.9484595529028095,
            "unit": "iter/sec",
            "range": "stddev: 0.0006965595642469226",
            "extra": "mean: 125.8105414444483 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "93dd3a250689f07bb28c41bee47ce4b1dad332b4",
          "message": "build(deps): bump actions/checkout from 6 to 7 (#172)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-30T03:14:38Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/93dd3a250689f07bb28c41bee47ce4b1dad332b4"
        },
        "date": 1785563945682,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3579746296400665,
            "unit": "iter/sec",
            "range": "stddev: 0.011670357364991907",
            "extra": "mean: 736.390782400001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2610651598121057,
            "unit": "iter/sec",
            "range": "stddev: 0.021220829543216038",
            "extra": "mean: 792.9804357999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8737951922930458,
            "unit": "iter/sec",
            "range": "stddev: 0.029176430448961746",
            "extra": "mean: 1.1444329389999992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.174785896968965,
            "unit": "iter/sec",
            "range": "stddev: 0.01864827740635757",
            "extra": "mean: 5.721285397399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.062556286766457,
            "unit": "iter/sec",
            "range": "stddev: 0.006042589233847744",
            "extra": "mean: 197.52866799999916 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1588833006180157,
            "unit": "iter/sec",
            "range": "stddev: 0.010387147186139872",
            "extra": "mean: 463.20243420000224 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6755695642643555,
            "unit": "iter/sec",
            "range": "stddev: 0.002772640234354519",
            "extra": "mean: 596.8119864000045 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6671905737056896,
            "unit": "iter/sec",
            "range": "stddev: 0.022036737771730333",
            "extra": "mean: 1.4988221348000024 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.26675446893568394,
            "unit": "iter/sec",
            "range": "stddev: 0.04349367424780827",
            "extra": "mean: 3.7487656870000023 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.10969878072904649,
            "unit": "iter/sec",
            "range": "stddev: 0.03941986458907832",
            "extra": "mean: 9.1158716018 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06930316757814102,
            "unit": "iter/sec",
            "range": "stddev: 0.0380222153617224",
            "extra": "mean: 14.429354890200011 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.01969376236774,
            "unit": "iter/sec",
            "range": "stddev: 0.00017892071942953952",
            "extra": "mean: 43.44106443478347 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.783057507564079,
            "unit": "iter/sec",
            "range": "stddev: 0.00020515169612526696",
            "extra": "mean: 67.64500506666687 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.876337524569346,
            "unit": "iter/sec",
            "range": "stddev: 0.0014520797051940102",
            "extra": "mean: 170.17402350000074 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1785650430112,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.8008962916771991,
            "unit": "iter/sec",
            "range": "stddev: 0.010960021642324746",
            "extra": "mean: 555.2790599999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.6700695586476288,
            "unit": "iter/sec",
            "range": "stddev: 0.01320207201571407",
            "extra": "mean: 598.7774549999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.110518462697378,
            "unit": "iter/sec",
            "range": "stddev: 0.006895910124441612",
            "extra": "mean: 900.4803014000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2306021580440648,
            "unit": "iter/sec",
            "range": "stddev: 0.012478874614920357",
            "extra": "mean: 4.3364728608000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.488079503935261,
            "unit": "iter/sec",
            "range": "stddev: 0.0063533983942015365",
            "extra": "mean: 133.54559062500115 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.2199077468095223,
            "unit": "iter/sec",
            "range": "stddev: 0.008440213901365954",
            "extra": "mean: 310.56790400000125 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7744639703425666,
            "unit": "iter/sec",
            "range": "stddev: 0.0009718973882913528",
            "extra": "mean: 360.42998239999804 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.092737487883674,
            "unit": "iter/sec",
            "range": "stddev: 0.01010145142203425",
            "extra": "mean: 915.1328759999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4386618814003587,
            "unit": "iter/sec",
            "range": "stddev: 0.019436271875245423",
            "extra": "mean: 2.2796601263999916 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17966576105658316,
            "unit": "iter/sec",
            "range": "stddev: 0.013652575894822123",
            "extra": "mean: 5.565890763599995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.11322339968481566,
            "unit": "iter/sec",
            "range": "stddev: 0.06311154862432877",
            "extra": "mean: 8.832096570000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 42.2645448595839,
            "unit": "iter/sec",
            "range": "stddev: 0.00006756810346480094",
            "extra": "mean: 23.660493761906444 msec\nrounds: 42"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 26.75900736284502,
            "unit": "iter/sec",
            "range": "stddev: 0.00007692962844911818",
            "extra": "mean: 37.37059400000404 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.554187837472687,
            "unit": "iter/sec",
            "range": "stddev: 0.00047495379932518034",
            "extra": "mean: 104.66614400000367 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1785738423114,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3846667127618435,
            "unit": "iter/sec",
            "range": "stddev: 0.009430821629146737",
            "extra": "mean: 722.1954502000045 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.308652997327031,
            "unit": "iter/sec",
            "range": "stddev: 0.009162636351819178",
            "extra": "mean: 764.1445074000018 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9004047749496722,
            "unit": "iter/sec",
            "range": "stddev: 0.008144573790711217",
            "extra": "mean: 1.1106116135999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18262599009840408,
            "unit": "iter/sec",
            "range": "stddev: 0.010744291325877866",
            "extra": "mean: 5.475671888000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.258773885596372,
            "unit": "iter/sec",
            "range": "stddev: 0.0004466516101843518",
            "extra": "mean: 190.15839466666762 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1952057894481967,
            "unit": "iter/sec",
            "range": "stddev: 0.01693101169847626",
            "extra": "mean: 455.53815719999875 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7422900004316182,
            "unit": "iter/sec",
            "range": "stddev: 0.004419233619315976",
            "extra": "mean: 573.9572629999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7049329696855445,
            "unit": "iter/sec",
            "range": "stddev: 0.013709472944947072",
            "extra": "mean: 1.418574592199991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27949411563058535,
            "unit": "iter/sec",
            "range": "stddev: 0.021801275092075967",
            "extra": "mean: 3.577892857399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11712223543414363,
            "unit": "iter/sec",
            "range": "stddev: 0.04050976330750559",
            "extra": "mean: 8.538088402200003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07195423836964021,
            "unit": "iter/sec",
            "range": "stddev: 0.1176240297478164",
            "extra": "mean: 13.897721978000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.49120486304472,
            "unit": "iter/sec",
            "range": "stddev: 0.00018854089590978227",
            "extra": "mean: 42.56912345833541 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.194089335153917,
            "unit": "iter/sec",
            "range": "stddev: 0.00029469480598848577",
            "extra": "mean: 65.81506649999369 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.0124112160516,
            "unit": "iter/sec",
            "range": "stddev: 0.0009741176277778041",
            "extra": "mean: 166.3226223333254 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1785822601254,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5230616215282144,
            "unit": "iter/sec",
            "range": "stddev: 0.015860535671396263",
            "extra": "mean: 656.5722527999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.406834310253991,
            "unit": "iter/sec",
            "range": "stddev: 0.015640781977044896",
            "extra": "mean: 710.8157603999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9047820569468077,
            "unit": "iter/sec",
            "range": "stddev: 0.017234186147971238",
            "extra": "mean: 1.1052385404000007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1668524222893109,
            "unit": "iter/sec",
            "range": "stddev: 0.03027247746434208",
            "extra": "mean: 5.9933202424 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.828001269878836,
            "unit": "iter/sec",
            "range": "stddev: 0.0015426994576945034",
            "extra": "mean: 171.5854121666638 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5240699487649865,
            "unit": "iter/sec",
            "range": "stddev: 0.013306677562620127",
            "extra": "mean: 396.1855338000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.951592985022272,
            "unit": "iter/sec",
            "range": "stddev: 0.007524617905189817",
            "extra": "mean: 512.4019238000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7986750009847038,
            "unit": "iter/sec",
            "range": "stddev: 0.015310314356761157",
            "extra": "mean: 1.2520737455999977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3170114799265782,
            "unit": "iter/sec",
            "range": "stddev: 0.02796864089361153",
            "extra": "mean: 3.154459896 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12859332576001334,
            "unit": "iter/sec",
            "range": "stddev: 0.06002175383095424",
            "extra": "mean: 7.776453358600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08373117457819988,
            "unit": "iter/sec",
            "range": "stddev: 0.08764688204074102",
            "extra": "mean: 11.942983065000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.921009593155095,
            "unit": "iter/sec",
            "range": "stddev: 0.00018508111998388768",
            "extra": "mean: 35.815323821426304 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.6955542533005,
            "unit": "iter/sec",
            "range": "stddev: 0.00021860277845206234",
            "extra": "mean: 56.5113692222149 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.370337205518268,
            "unit": "iter/sec",
            "range": "stddev: 0.0020177929420621236",
            "extra": "mean: 156.977561428578 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1785908984749,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3834891767483466,
            "unit": "iter/sec",
            "range": "stddev: 0.010518399655120468",
            "extra": "mean: 722.8101359999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.321066478600066,
            "unit": "iter/sec",
            "range": "stddev: 0.00682134453287452",
            "extra": "mean: 756.9641771999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9116264146434556,
            "unit": "iter/sec",
            "range": "stddev: 0.008587575508559896",
            "extra": "mean: 1.0969405711999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18961876712680112,
            "unit": "iter/sec",
            "range": "stddev: 0.011922400797314683",
            "extra": "mean: 5.273739594199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.313873498747573,
            "unit": "iter/sec",
            "range": "stddev: 0.0005208767552706403",
            "extra": "mean: 188.1866401666675 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.246524939309117,
            "unit": "iter/sec",
            "range": "stddev: 0.005254758106384746",
            "extra": "mean: 445.1319380000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8021670611251734,
            "unit": "iter/sec",
            "range": "stddev: 0.0034087695088895254",
            "extra": "mean: 554.8875138 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7181450909452883,
            "unit": "iter/sec",
            "range": "stddev: 0.003028224492561131",
            "extra": "mean: 1.3924762734000011 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28147247518292384,
            "unit": "iter/sec",
            "range": "stddev: 0.013845031801521109",
            "extra": "mean: 3.5527452528000056 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11617982280257147,
            "unit": "iter/sec",
            "range": "stddev: 0.05723476287817789",
            "extra": "mean: 8.607346575999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07351824365263984,
            "unit": "iter/sec",
            "range": "stddev: 0.05435384570518205",
            "extra": "mean: 13.60206596779999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.887632790340568,
            "unit": "iter/sec",
            "range": "stddev: 0.00033777511361692426",
            "extra": "mean: 41.86266629167079 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.34228793000071,
            "unit": "iter/sec",
            "range": "stddev: 0.0001909783967474614",
            "extra": "mean: 65.1793268750076 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.091544265010852,
            "unit": "iter/sec",
            "range": "stddev: 0.0011796498849019601",
            "extra": "mean: 164.16198528571613 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1785995535900,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4825248526026116,
            "unit": "iter/sec",
            "range": "stddev: 0.01672110154243759",
            "extra": "mean: 674.5249486000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3917143473568914,
            "unit": "iter/sec",
            "range": "stddev: 0.02054455475452774",
            "extra": "mean: 718.5382560000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9087484913375565,
            "unit": "iter/sec",
            "range": "stddev: 0.017012933053449072",
            "extra": "mean: 1.1004144816000008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16670793066933423,
            "unit": "iter/sec",
            "range": "stddev: 0.031490947423887326",
            "extra": "mean: 5.998514863600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.988420104783525,
            "unit": "iter/sec",
            "range": "stddev: 0.0016002192461456028",
            "extra": "mean: 166.988952428572 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.499125441048407,
            "unit": "iter/sec",
            "range": "stddev: 0.014613775991873868",
            "extra": "mean: 400.1399784 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0041772850701496,
            "unit": "iter/sec",
            "range": "stddev: 0.012649037414022086",
            "extra": "mean: 498.9578554000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8090267679410151,
            "unit": "iter/sec",
            "range": "stddev: 0.015590226349303673",
            "extra": "mean: 1.2360530449999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3187723530944066,
            "unit": "iter/sec",
            "range": "stddev: 0.03420988627268714",
            "extra": "mean: 3.1370349099999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12970253774777307,
            "unit": "iter/sec",
            "range": "stddev: 0.11788924949057164",
            "extra": "mean: 7.709949376200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08237921196492869,
            "unit": "iter/sec",
            "range": "stddev: 0.1256386680675086",
            "extra": "mean: 12.138984777199983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.10495673205441,
            "unit": "iter/sec",
            "range": "stddev: 0.0003601104624143556",
            "extra": "mean: 35.58091227585754 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.803433659828325,
            "unit": "iter/sec",
            "range": "stddev: 0.00023524529287861283",
            "extra": "mean: 56.16894016666012 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.494255326930428,
            "unit": "iter/sec",
            "range": "stddev: 0.0008852173466445108",
            "extra": "mean: 153.9822427142943 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786078695797,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.582127359812024,
            "unit": "iter/sec",
            "range": "stddev: 0.009458948134937046",
            "extra": "mean: 632.0603672000288 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4683773815272116,
            "unit": "iter/sec",
            "range": "stddev: 0.011036174970718961",
            "extra": "mean: 681.0238379999646 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9514209760463093,
            "unit": "iter/sec",
            "range": "stddev: 0.008513719423465642",
            "extra": "mean: 1.0510594417999528 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1792686350890822,
            "unit": "iter/sec",
            "range": "stddev: 0.015324655019804373",
            "extra": "mean: 5.578220637999948 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.131193337579365,
            "unit": "iter/sec",
            "range": "stddev: 0.00029413071503446315",
            "extra": "mean: 163.10038600002892 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5728733124220775,
            "unit": "iter/sec",
            "range": "stddev: 0.007905247101599787",
            "extra": "mean: 388.6705167999935 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.091730883292576,
            "unit": "iter/sec",
            "range": "stddev: 0.00586559261567738",
            "extra": "mean: 478.0729720000636 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8295316228106606,
            "unit": "iter/sec",
            "range": "stddev: 0.012711466971509464",
            "extra": "mean: 1.2054995524001242 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33264781719132197,
            "unit": "iter/sec",
            "range": "stddev: 0.02556856760239914",
            "extra": "mean: 3.0061823596000066 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13650174842815507,
            "unit": "iter/sec",
            "range": "stddev: 0.03316149095033538",
            "extra": "mean: 7.325913488399965 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08773246452591962,
            "unit": "iter/sec",
            "range": "stddev: 0.04583037001523848",
            "extra": "mean: 11.398289166999984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.81857357282674,
            "unit": "iter/sec",
            "range": "stddev: 0.00013325681193436742",
            "extra": "mean: 35.947206185179915 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.687467438256327,
            "unit": "iter/sec",
            "range": "stddev: 0.0004529309973583689",
            "extra": "mean: 56.537206555478605 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.435808787133135,
            "unit": "iter/sec",
            "range": "stddev: 0.002992100098752812",
            "extra": "mean: 155.38062628573763 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786162381544,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.176941680463843,
            "unit": "iter/sec",
            "range": "stddev: 0.008733002906934878",
            "extra": "mean: 459.3600319999979 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.034763103130982,
            "unit": "iter/sec",
            "range": "stddev: 0.00858499467786044",
            "extra": "mean: 491.45770260000035 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.3372925405292284,
            "unit": "iter/sec",
            "range": "stddev: 0.0402145191603463",
            "extra": "mean: 747.7795393999983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3009754364688292,
            "unit": "iter/sec",
            "range": "stddev: 0.032302415299850507",
            "extra": "mean: 3.322530276000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.857151009376814,
            "unit": "iter/sec",
            "range": "stddev: 0.0063011765463672174",
            "extra": "mean: 112.90312188889276 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.790536407616184,
            "unit": "iter/sec",
            "range": "stddev: 0.0074851835960469204",
            "extra": "mean: 263.8149044000045 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.265093422802288,
            "unit": "iter/sec",
            "range": "stddev: 0.0014432735477190794",
            "extra": "mean: 306.2699501999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2470095205932117,
            "unit": "iter/sec",
            "range": "stddev: 0.056045628654650334",
            "extra": "mean: 801.918496600004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5305448888288342,
            "unit": "iter/sec",
            "range": "stddev: 0.012216438308223953",
            "extra": "mean: 1.8848546486000033 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.21215412442500692,
            "unit": "iter/sec",
            "range": "stddev: 0.10553514518929832",
            "extra": "mean: 4.713554368600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.13384020755667855,
            "unit": "iter/sec",
            "range": "stddev: 0.28267500935975237",
            "extra": "mean: 7.471596303199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 46.202164361887036,
            "unit": "iter/sec",
            "range": "stddev: 0.00006614387764447151",
            "extra": "mean: 21.644007673911428 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 29.53168648616985,
            "unit": "iter/sec",
            "range": "stddev: 0.00021676877647403624",
            "extra": "mean: 33.86193336666755 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.210758488089892,
            "unit": "iter/sec",
            "range": "stddev: 0.00020957356237616902",
            "extra": "mean: 89.20003058333492 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786249316576,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3841840407977932,
            "unit": "iter/sec",
            "range": "stddev: 0.01153106671158395",
            "extra": "mean: 722.4472833999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.313734785565192,
            "unit": "iter/sec",
            "range": "stddev: 0.008712417387515794",
            "extra": "mean: 761.1886440000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9081323372673671,
            "unit": "iter/sec",
            "range": "stddev: 0.0057152304953700436",
            "extra": "mean: 1.1011610961999978 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18359608725119894,
            "unit": "iter/sec",
            "range": "stddev: 0.015178927494060933",
            "extra": "mean: 5.446739170599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.251486461469687,
            "unit": "iter/sec",
            "range": "stddev: 0.0005240562317014232",
            "extra": "mean: 190.42227516666563 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2097060816377536,
            "unit": "iter/sec",
            "range": "stddev: 0.010178367904592889",
            "extra": "mean: 452.54887440000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7387038868735818,
            "unit": "iter/sec",
            "range": "stddev: 0.006059638197981681",
            "extra": "mean: 575.1410620000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6960728612719468,
            "unit": "iter/sec",
            "range": "stddev: 0.013355055797140771",
            "extra": "mean: 1.4366312144000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2724365635363104,
            "unit": "iter/sec",
            "range": "stddev: 0.013039214070574063",
            "extra": "mean: 3.670579260799991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11248608180744621,
            "unit": "iter/sec",
            "range": "stddev: 0.048234354739492724",
            "extra": "mean: 8.889988734000008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07059364074187457,
            "unit": "iter/sec",
            "range": "stddev: 0.05358710580197798",
            "extra": "mean: 14.165581906399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.708197677458656,
            "unit": "iter/sec",
            "range": "stddev: 0.00025955323339286334",
            "extra": "mean: 42.17950320832623 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.309950202112342,
            "unit": "iter/sec",
            "range": "stddev: 0.00021603043782259302",
            "extra": "mean: 65.31699886666047 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.053156689607225,
            "unit": "iter/sec",
            "range": "stddev: 0.0013774455515567358",
            "extra": "mean: 165.20305871429335 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786336806754,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0359259202864157,
            "unit": "iter/sec",
            "range": "stddev: 0.007439788279546037",
            "extra": "mean: 491.17700699999887 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9046791335742903,
            "unit": "iter/sec",
            "range": "stddev: 0.006854686899185533",
            "extra": "mean: 525.0228148000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2095735163069643,
            "unit": "iter/sec",
            "range": "stddev: 0.00938033318691029",
            "extra": "mean: 826.7376777999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.23221489193482436,
            "unit": "iter/sec",
            "range": "stddev: 0.01542436376863104",
            "extra": "mean: 4.306356029399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.816267440906479,
            "unit": "iter/sec",
            "range": "stddev: 0.005269094459614699",
            "extra": "mean: 127.93830400000061 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.3337559669122645,
            "unit": "iter/sec",
            "range": "stddev: 0.00732378146999445",
            "extra": "mean: 299.9619678000016 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7114009487617805,
            "unit": "iter/sec",
            "range": "stddev: 0.004155905355161649",
            "extra": "mean: 368.81303020000473 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0708134945510808,
            "unit": "iter/sec",
            "range": "stddev: 0.00808923743688347",
            "extra": "mean: 933.8694414000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4261848888661971,
            "unit": "iter/sec",
            "range": "stddev: 0.031421904253045425",
            "extra": "mean: 2.3463994762 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1739694335552846,
            "unit": "iter/sec",
            "range": "stddev: 0.016547383697692836",
            "extra": "mean: 5.7481362074 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10955236097488466,
            "unit": "iter/sec",
            "range": "stddev: 0.03877458243358262",
            "extra": "mean: 9.128055215799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 36.951594962564705,
            "unit": "iter/sec",
            "range": "stddev: 0.00009876354490771907",
            "extra": "mean: 27.062431297298264 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.297262967362855,
            "unit": "iter/sec",
            "range": "stddev: 0.000529852205686092",
            "extra": "mean: 42.923497125001354 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.568101748881048,
            "unit": "iter/sec",
            "range": "stddev: 0.00029144877281150195",
            "extra": "mean: 116.71196600000637 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786422211560,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3837783934807504,
            "unit": "iter/sec",
            "range": "stddev: 0.007000751949944769",
            "extra": "mean: 722.6590649999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3051140017733074,
            "unit": "iter/sec",
            "range": "stddev: 0.01023483729767256",
            "extra": "mean: 766.2165900000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9011991497555174,
            "unit": "iter/sec",
            "range": "stddev: 0.014941910455200711",
            "extra": "mean: 1.1096326491999975 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18259845076793452,
            "unit": "iter/sec",
            "range": "stddev: 0.00984855578216748",
            "extra": "mean: 5.476497723800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.312458172969308,
            "unit": "iter/sec",
            "range": "stddev: 0.00031642386221610426",
            "extra": "mean: 188.2367761666662 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2395008431393717,
            "unit": "iter/sec",
            "range": "stddev: 0.00871734383907002",
            "extra": "mean: 446.5280747999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7820064197700818,
            "unit": "iter/sec",
            "range": "stddev: 0.001084564257326005",
            "extra": "mean: 561.165206199999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7125570182835309,
            "unit": "iter/sec",
            "range": "stddev: 0.007814198053457597",
            "extra": "mean: 1.4033964641999972 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2793494425460892,
            "unit": "iter/sec",
            "range": "stddev: 0.02762865633731656",
            "extra": "mean: 3.5797458225999947 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11548935501089462,
            "unit": "iter/sec",
            "range": "stddev: 0.049646993666610593",
            "extra": "mean: 8.658806691799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07309123936076534,
            "unit": "iter/sec",
            "range": "stddev: 0.03369980984674848",
            "extra": "mean: 13.681530218199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.43703721006837,
            "unit": "iter/sec",
            "range": "stddev: 0.00024545779220495206",
            "extra": "mean: 42.6675091666624 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.175071273824049,
            "unit": "iter/sec",
            "range": "stddev: 0.00024882764108246144",
            "extra": "mean: 65.89754881250087 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.953316508982646,
            "unit": "iter/sec",
            "range": "stddev: 0.0008113016112711268",
            "extra": "mean: 167.9735990000116 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786510149031,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.619990766409018,
            "unit": "iter/sec",
            "range": "stddev: 0.028691185912532047",
            "extra": "mean: 617.2874690000043 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.5946674305812543,
            "unit": "iter/sec",
            "range": "stddev: 0.00974851225447549",
            "extra": "mean: 627.0900006000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.035902301338239,
            "unit": "iter/sec",
            "range": "stddev: 0.009006394812997727",
            "extra": "mean: 965.3420006000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22338741170630738,
            "unit": "iter/sec",
            "range": "stddev: 0.043994897387732664",
            "extra": "mean: 4.476527984999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.993033057948603,
            "unit": "iter/sec",
            "range": "stddev: 0.008143567164437353",
            "extra": "mean: 142.99946699999566 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.0509651444189396,
            "unit": "iter/sec",
            "range": "stddev: 0.009118756255428608",
            "extra": "mean: 327.7651342000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.5940422225529023,
            "unit": "iter/sec",
            "range": "stddev: 0.011309279048996156",
            "extra": "mean: 385.4987367999968 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9835800381243038,
            "unit": "iter/sec",
            "range": "stddev: 0.04485096111817021",
            "extra": "mean: 1.0166940780000062 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4109694138472986,
            "unit": "iter/sec",
            "range": "stddev: 0.036496301275670225",
            "extra": "mean: 2.4332711055999994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.16993164142799147,
            "unit": "iter/sec",
            "range": "stddev: 0.16505375843977893",
            "extra": "mean: 5.884719241199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.11471652201830365,
            "unit": "iter/sec",
            "range": "stddev: 0.03524038862492968",
            "extra": "mean: 8.717140150399995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 38.12523441814819,
            "unit": "iter/sec",
            "range": "stddev: 0.0015283195012288045",
            "extra": "mean: 26.229346921050926 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.71646205937787,
            "unit": "iter/sec",
            "range": "stddev: 0.0018295312570637088",
            "extra": "mean: 42.16480508333594 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.843209688822734,
            "unit": "iter/sec",
            "range": "stddev: 0.0037260197741961483",
            "extra": "mean: 113.08111366667441 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786596811265,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.662434830193988,
            "unit": "iter/sec",
            "range": "stddev: 0.012957844954729413",
            "extra": "mean: 601.527339200004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.5656924022838798,
            "unit": "iter/sec",
            "range": "stddev: 0.012329876850575938",
            "extra": "mean: 638.6950581999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.0322946817534029,
            "unit": "iter/sec",
            "range": "stddev: 0.023201632348493425",
            "extra": "mean: 968.715636799999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21539739475165787,
            "unit": "iter/sec",
            "range": "stddev: 0.046011433827609936",
            "extra": "mean: 4.642581685599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.938909200680799,
            "unit": "iter/sec",
            "range": "stddev: 0.006076918051251384",
            "extra": "mean: 144.11487037499882 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.9337870737809837,
            "unit": "iter/sec",
            "range": "stddev: 0.008316161654003371",
            "extra": "mean: 340.85636579999914 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.5555787979768425,
            "unit": "iter/sec",
            "range": "stddev: 0.01309631729885268",
            "extra": "mean: 391.30078899999603 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0145667574752322,
            "unit": "iter/sec",
            "range": "stddev: 0.023535738271236506",
            "extra": "mean: 985.6423864000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.41371332948651557,
            "unit": "iter/sec",
            "range": "stddev: 0.054084555889392906",
            "extra": "mean: 2.417132658600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.16890747268148545,
            "unit": "iter/sec",
            "range": "stddev: 0.0830001265555604",
            "extra": "mean: 5.920401176600007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10603753987329227,
            "unit": "iter/sec",
            "range": "stddev: 0.059791058979684834",
            "extra": "mean: 9.430622411600012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.71673220223294,
            "unit": "iter/sec",
            "range": "stddev: 0.0006821403222655949",
            "extra": "mean: 26.513431615393156 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.706614524762443,
            "unit": "iter/sec",
            "range": "stddev: 0.000673452678253315",
            "extra": "mean: 42.18231999999252 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.618435692774307,
            "unit": "iter/sec",
            "range": "stddev: 0.00294740469770908",
            "extra": "mean: 116.03033724999534 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786683036046,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.9928011413872277,
            "unit": "iter/sec",
            "range": "stddev: 0.013723632921443333",
            "extra": "mean: 501.8062159999971 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8631338983920098,
            "unit": "iter/sec",
            "range": "stddev: 0.013891220581364482",
            "extra": "mean: 536.7300766 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1625221034309163,
            "unit": "iter/sec",
            "range": "stddev: 0.01604565759291673",
            "extra": "mean: 860.1986982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21487348277740348,
            "unit": "iter/sec",
            "range": "stddev: 0.048038966170690305",
            "extra": "mean: 4.653901389199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.506107924090157,
            "unit": "iter/sec",
            "range": "stddev: 0.010175090043120616",
            "extra": "mean: 133.2248363749997 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.250542767504877,
            "unit": "iter/sec",
            "range": "stddev: 0.008161934961949276",
            "extra": "mean: 307.640930000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.5683521688208337,
            "unit": "iter/sec",
            "range": "stddev: 0.0048116952940229695",
            "extra": "mean: 389.35470459999806 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9854696930346574,
            "unit": "iter/sec",
            "range": "stddev: 0.014845725476821043",
            "extra": "mean: 1.0147445498000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3986244056304521,
            "unit": "iter/sec",
            "range": "stddev: 0.053732728716374724",
            "extra": "mean: 2.5086271334 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1685759497765713,
            "unit": "iter/sec",
            "range": "stddev: 0.06339148141523714",
            "extra": "mean: 5.932044288200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10667371370173383,
            "unit": "iter/sec",
            "range": "stddev: 0.18401470957418137",
            "extra": "mean: 9.374380672600006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 36.90550183869347,
            "unit": "iter/sec",
            "range": "stddev: 0.00026951464252688163",
            "extra": "mean: 27.096230918923663 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.197310673141008,
            "unit": "iter/sec",
            "range": "stddev: 0.00010515888436108683",
            "extra": "mean: 43.10844537499984 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.333390548232662,
            "unit": "iter/sec",
            "range": "stddev: 0.00097493979558701",
            "extra": "mean: 119.99917611110631 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786765287396,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5728054246652865,
            "unit": "iter/sec",
            "range": "stddev: 0.011606794925612621",
            "extra": "mean: 635.806555800005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4729484315422128,
            "unit": "iter/sec",
            "range": "stddev: 0.007743577727628429",
            "extra": "mean: 678.9103939999961 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9542397696474362,
            "unit": "iter/sec",
            "range": "stddev: 0.01010287939309507",
            "extra": "mean: 1.0479546459999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1810035540634291,
            "unit": "iter/sec",
            "range": "stddev: 0.005838513495210233",
            "extra": "mean: 5.524753396000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.172313749140693,
            "unit": "iter/sec",
            "range": "stddev: 0.0004488425739813487",
            "extra": "mean: 162.01379914286105 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.593773613034078,
            "unit": "iter/sec",
            "range": "stddev: 0.008566632420827057",
            "extra": "mean: 385.53865880000444 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.1399092756788276,
            "unit": "iter/sec",
            "range": "stddev: 0.002153622157446203",
            "extra": "mean: 467.3095309999894 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8416863328698378,
            "unit": "iter/sec",
            "range": "stddev: 0.010577850448857475",
            "extra": "mean: 1.1880910512000014 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3379660731270438,
            "unit": "iter/sec",
            "range": "stddev: 0.024385376400096515",
            "extra": "mean: 2.9588768800000027 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13783841976862343,
            "unit": "iter/sec",
            "range": "stddev: 0.0310672496241341",
            "extra": "mean: 7.254871331799995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08855024249080208,
            "unit": "iter/sec",
            "range": "stddev: 0.023317295063084657",
            "extra": "mean: 11.293023845799997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.40120153496554,
            "unit": "iter/sec",
            "range": "stddev: 0.00012582237217652998",
            "extra": "mean: 35.209777965515684 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.91093800406369,
            "unit": "iter/sec",
            "range": "stddev: 0.0003313799353816809",
            "extra": "mean: 55.83180511110678 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.598674098436045,
            "unit": "iter/sec",
            "range": "stddev: 0.001336250391461181",
            "extra": "mean: 151.54559614286913 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786852328823,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.339828046891841,
            "unit": "iter/sec",
            "range": "stddev: 0.016447299640959145",
            "extra": "mean: 746.3644326000036 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2526638118306404,
            "unit": "iter/sec",
            "range": "stddev: 0.01914471895258506",
            "extra": "mean: 798.2987858000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8414676207490408,
            "unit": "iter/sec",
            "range": "stddev: 0.019657478884259297",
            "extra": "mean: 1.1883998568000038 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1697147310104974,
            "unit": "iter/sec",
            "range": "stddev: 0.03161038498007953",
            "extra": "mean: 5.8922404322 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.116597968280245,
            "unit": "iter/sec",
            "range": "stddev: 0.0008326881146175546",
            "extra": "mean: 195.44236350000213 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.123858297406264,
            "unit": "iter/sec",
            "range": "stddev: 0.020269539247503958",
            "extra": "mean: 470.8412049999936 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6460874801662086,
            "unit": "iter/sec",
            "range": "stddev: 0.006311072233451475",
            "extra": "mean: 607.5011274000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6595564444366689,
            "unit": "iter/sec",
            "range": "stddev: 0.024509816055780387",
            "extra": "mean: 1.5161704633999988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.26045677219384705,
            "unit": "iter/sec",
            "range": "stddev: 0.02972019841316648",
            "extra": "mean: 3.8394087110000044 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11156866752802522,
            "unit": "iter/sec",
            "range": "stddev: 0.08479532450088023",
            "extra": "mean: 8.963089926200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06956013620989644,
            "unit": "iter/sec",
            "range": "stddev: 0.055580851905595995",
            "extra": "mean: 14.376050055199983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.012122049503528,
            "unit": "iter/sec",
            "range": "stddev: 0.0005425190308763125",
            "extra": "mean: 43.45535791305149 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.76167854550866,
            "unit": "iter/sec",
            "range": "stddev: 0.0008088150731870252",
            "extra": "mean: 67.74297359999461 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.769398281491139,
            "unit": "iter/sec",
            "range": "stddev: 0.001812271750770486",
            "extra": "mean: 173.3283006666587 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1786938765089,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.026659653062355,
            "unit": "iter/sec",
            "range": "stddev: 0.00760538823654611",
            "extra": "mean: 493.4227601999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8912611539457551,
            "unit": "iter/sec",
            "range": "stddev: 0.008936720594489826",
            "extra": "mean: 528.7477077999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2232239467610473,
            "unit": "iter/sec",
            "range": "stddev: 0.005307700470049701",
            "extra": "mean: 817.5117913999983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22734079853298625,
            "unit": "iter/sec",
            "range": "stddev: 0.008888759024127202",
            "extra": "mean: 4.398682534999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.79598209544371,
            "unit": "iter/sec",
            "range": "stddev: 0.004941673198226141",
            "extra": "mean: 128.27120274999615 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.316187969450544,
            "unit": "iter/sec",
            "range": "stddev: 0.006862148684356102",
            "extra": "mean: 301.5510607999971 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.6985360186817178,
            "unit": "iter/sec",
            "range": "stddev: 0.003021717944766258",
            "extra": "mean: 370.57129979999957 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.068084805757555,
            "unit": "iter/sec",
            "range": "stddev: 0.009593145420513306",
            "extra": "mean: 936.2552436000016 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.42325363932432375,
            "unit": "iter/sec",
            "range": "stddev: 0.017004922393993344",
            "extra": "mean: 2.362649501600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17288413110074283,
            "unit": "iter/sec",
            "range": "stddev: 0.038699437812364554",
            "extra": "mean: 5.784220874600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10851644724009112,
            "unit": "iter/sec",
            "range": "stddev: 0.027033676045215144",
            "extra": "mean: 9.215192953999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 36.63473346327488,
            "unit": "iter/sec",
            "range": "stddev: 0.00007930353688224416",
            "extra": "mean: 27.296499945945214 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.32499607265216,
            "unit": "iter/sec",
            "range": "stddev: 0.00016119122146828017",
            "extra": "mean: 42.87246166666966 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.46760445868984,
            "unit": "iter/sec",
            "range": "stddev: 0.0010037141753528758",
            "extra": "mean: 118.0971554444486 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787024843631,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5063789203103934,
            "unit": "iter/sec",
            "range": "stddev: 0.019544826223271788",
            "extra": "mean: 663.8435963999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4395605244217462,
            "unit": "iter/sec",
            "range": "stddev: 0.013029136029208068",
            "extra": "mean: 694.6564475999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9175438303411636,
            "unit": "iter/sec",
            "range": "stddev: 0.011247833246288618",
            "extra": "mean: 1.0898661915999994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17081295024319715,
            "unit": "iter/sec",
            "range": "stddev: 0.12735546743311008",
            "extra": "mean: 5.854357053000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.05512554812361,
            "unit": "iter/sec",
            "range": "stddev: 0.0003170197943781893",
            "extra": "mean: 165.14934199999942 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5137654600999952,
            "unit": "iter/sec",
            "range": "stddev: 0.010403557604338693",
            "extra": "mean: 397.80958720000115 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0033449409743485,
            "unit": "iter/sec",
            "range": "stddev: 0.005327537425315794",
            "extra": "mean: 499.16516100000194 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7716471314127913,
            "unit": "iter/sec",
            "range": "stddev: 0.007380479767192821",
            "extra": "mean: 1.2959291356000022 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3186128870166488,
            "unit": "iter/sec",
            "range": "stddev: 0.029675871419467738",
            "extra": "mean: 3.138604999200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12957638359097762,
            "unit": "iter/sec",
            "range": "stddev: 0.07395462858980574",
            "extra": "mean: 7.7174556989999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08347005203665009,
            "unit": "iter/sec",
            "range": "stddev: 0.17512640630047777",
            "extra": "mean: 11.980344753600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.151486031368908,
            "unit": "iter/sec",
            "range": "stddev: 0.001023125707855636",
            "extra": "mean: 35.52210348276856 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.886861096077112,
            "unit": "iter/sec",
            "range": "stddev: 0.0002613168449959921",
            "extra": "mean: 55.906958444448186 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.535076295690728,
            "unit": "iter/sec",
            "range": "stddev: 0.0004413958347530618",
            "extra": "mean: 153.0204017142702 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787111358679,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5682023508048926,
            "unit": "iter/sec",
            "range": "stddev: 0.011526039364393545",
            "extra": "mean: 637.6728101999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4559549934819704,
            "unit": "iter/sec",
            "range": "stddev: 0.012504637024035667",
            "extra": "mean: 686.8344175999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9481493209653129,
            "unit": "iter/sec",
            "range": "stddev: 0.009174893079749943",
            "extra": "mean: 1.0546861954000009 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17395565167943144,
            "unit": "iter/sec",
            "range": "stddev: 0.05447690883542592",
            "extra": "mean: 5.7485916114 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.104370723740925,
            "unit": "iter/sec",
            "range": "stddev: 0.0003516711601747309",
            "extra": "mean: 163.8170493333296 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.56789768247429,
            "unit": "iter/sec",
            "range": "stddev: 0.008841711922864202",
            "extra": "mean: 389.4236156000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0835039853316553,
            "unit": "iter/sec",
            "range": "stddev: 0.006198364275342356",
            "extra": "mean: 479.96068499999467 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8169253422231182,
            "unit": "iter/sec",
            "range": "stddev: 0.01435033501207979",
            "extra": "mean: 1.2241020669999982 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3288229192002185,
            "unit": "iter/sec",
            "range": "stddev: 0.02772586427248292",
            "extra": "mean: 3.0411505452 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13373478525536758,
            "unit": "iter/sec",
            "range": "stddev: 0.061702000824701494",
            "extra": "mean: 7.477486116200003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08415583990214899,
            "unit": "iter/sec",
            "range": "stddev: 0.048661059481559646",
            "extra": "mean: 11.882716649999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.110166958559326,
            "unit": "iter/sec",
            "range": "stddev: 0.0014005392387229567",
            "extra": "mean: 35.57431734483198 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.824366693742675,
            "unit": "iter/sec",
            "range": "stddev: 0.0002671712232342084",
            "extra": "mean: 56.1029750555488 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.5030363192173475,
            "unit": "iter/sec",
            "range": "stddev: 0.001187877372155049",
            "extra": "mean: 153.7743218571401 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787197808389,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3634603555306772,
            "unit": "iter/sec",
            "range": "stddev: 0.009576185886887356",
            "extra": "mean: 733.4279987999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2923458299182624,
            "unit": "iter/sec",
            "range": "stddev: 0.01759569418786666",
            "extra": "mean: 773.7866883999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8859619462510822,
            "unit": "iter/sec",
            "range": "stddev: 0.012425202498324258",
            "extra": "mean: 1.1287166499999983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17997963278627518,
            "unit": "iter/sec",
            "range": "stddev: 0.016826018268448654",
            "extra": "mean: 5.556184244400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.227513557040193,
            "unit": "iter/sec",
            "range": "stddev: 0.0011506333841967123",
            "extra": "mean: 191.29553450000003 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1943359206113193,
            "unit": "iter/sec",
            "range": "stddev: 0.008627323716841339",
            "extra": "mean: 455.71873960000175 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7323979332923656,
            "unit": "iter/sec",
            "range": "stddev: 0.0035368949132840695",
            "extra": "mean: 577.2345838000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6914864539206713,
            "unit": "iter/sec",
            "range": "stddev: 0.010022639300669534",
            "extra": "mean: 1.4461599273999979 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2723188744080922,
            "unit": "iter/sec",
            "range": "stddev: 0.019979682995466153",
            "extra": "mean: 3.6721655895999987 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11204767526968926,
            "unit": "iter/sec",
            "range": "stddev: 0.045238986542296",
            "extra": "mean: 8.924772402400004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07036965963039658,
            "unit": "iter/sec",
            "range": "stddev: 0.03655351800073941",
            "extra": "mean: 14.210669843400012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.495535279999796,
            "unit": "iter/sec",
            "range": "stddev: 0.00019878204659173958",
            "extra": "mean: 42.56127762499773 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.158422813211542,
            "unit": "iter/sec",
            "range": "stddev: 0.0007964416267437197",
            "extra": "mean: 65.96992393749801 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.051114643670996,
            "unit": "iter/sec",
            "range": "stddev: 0.0011298107319540037",
            "extra": "mean: 165.2588091428616 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787284338298,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0187056788827977,
            "unit": "iter/sec",
            "range": "stddev: 0.034059766589025424",
            "extra": "mean: 495.36691280000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.7263574826569212,
            "unit": "iter/sec",
            "range": "stddev: 0.008400029708611789",
            "extra": "mean: 579.2543028000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1814941177448532,
            "unit": "iter/sec",
            "range": "stddev: 0.017044102341120984",
            "extra": "mean: 846.385932000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2817219906509373,
            "unit": "iter/sec",
            "range": "stddev: 0.18116451589802193",
            "extra": "mean: 3.5495986582 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.560722849403067,
            "unit": "iter/sec",
            "range": "stddev: 0.006047009333161948",
            "extra": "mean: 116.8125656666632 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.6400941822534487,
            "unit": "iter/sec",
            "range": "stddev: 0.008660772854888595",
            "extra": "mean: 274.7181666000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.065331173398778,
            "unit": "iter/sec",
            "range": "stddev: 0.0029729901834239856",
            "extra": "mean: 326.2290250000035 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2079293050387325,
            "unit": "iter/sec",
            "range": "stddev: 0.011952321373885454",
            "extra": "mean: 827.8630179999936 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.46660319857791727,
            "unit": "iter/sec",
            "range": "stddev: 0.10091271616999148",
            "extra": "mean: 2.1431486175999965 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.18845295894894007,
            "unit": "iter/sec",
            "range": "stddev: 0.33685043909927875",
            "extra": "mean: 5.306364015600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.125896892819599,
            "unit": "iter/sec",
            "range": "stddev: 0.11498000856701955",
            "extra": "mean: 7.943007786800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 43.4467352401556,
            "unit": "iter/sec",
            "range": "stddev: 0.00018359536404268808",
            "extra": "mean: 23.016689159091317 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 27.865953949512438,
            "unit": "iter/sec",
            "range": "stddev: 0.00018056279299533676",
            "extra": "mean: 35.886085285714636 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.395596083012284,
            "unit": "iter/sec",
            "range": "stddev: 0.001175561848178526",
            "extra": "mean: 96.19458009090275 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787370319163,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.372439223501182,
            "unit": "iter/sec",
            "range": "stddev: 0.01629141534439894",
            "extra": "mean: 728.6297148000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2931979032277479,
            "unit": "iter/sec",
            "range": "stddev: 0.013611881533865777",
            "extra": "mean: 773.2768492000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8773315100232167,
            "unit": "iter/sec",
            "range": "stddev: 0.02455070423934204",
            "extra": "mean: 1.1398199980000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17750194692806368,
            "unit": "iter/sec",
            "range": "stddev: 0.06381453134218305",
            "extra": "mean: 5.633741022599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.131995888811471,
            "unit": "iter/sec",
            "range": "stddev: 0.002533914165650218",
            "extra": "mean: 194.85596279999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.179100144090762,
            "unit": "iter/sec",
            "range": "stddev: 0.01351476006133027",
            "extra": "mean: 458.9050222000026 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.700016064267788,
            "unit": "iter/sec",
            "range": "stddev: 0.005843200909977079",
            "extra": "mean: 588.2297356000038 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6777032445442118,
            "unit": "iter/sec",
            "range": "stddev: 0.01361662935396996",
            "extra": "mean: 1.4755721004000037 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2644768442809893,
            "unit": "iter/sec",
            "range": "stddev: 0.033094066027969625",
            "extra": "mean: 3.7810493494000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1094558076435783,
            "unit": "iter/sec",
            "range": "stddev: 0.036112231601585165",
            "extra": "mean: 9.136107270400004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06843885969756446,
            "unit": "iter/sec",
            "range": "stddev: 0.10294351455650892",
            "extra": "mean: 14.611581847199995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.251186291516778,
            "unit": "iter/sec",
            "range": "stddev: 0.00021247283600983277",
            "extra": "mean: 43.00855824998706 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.932442390285763,
            "unit": "iter/sec",
            "range": "stddev: 0.0002579976358547091",
            "extra": "mean: 66.96828113333595 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.852758142563091,
            "unit": "iter/sec",
            "range": "stddev: 0.001327923643414153",
            "extra": "mean: 170.85961449998877 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787457189779,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0469104082494063,
            "unit": "iter/sec",
            "range": "stddev: 0.0070964683880905405",
            "extra": "mean: 488.5411672000032 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9065069629048852,
            "unit": "iter/sec",
            "range": "stddev: 0.00933749449539771",
            "extra": "mean: 524.5194585999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.222339108616787,
            "unit": "iter/sec",
            "range": "stddev: 0.009568967196591336",
            "extra": "mean: 818.103579400001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22777073906923043,
            "unit": "iter/sec",
            "range": "stddev: 0.01762638371718688",
            "extra": "mean: 4.3903795724000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.774077472382478,
            "unit": "iter/sec",
            "range": "stddev: 0.006606348211433794",
            "extra": "mean: 128.6326259999999 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.3566302155534316,
            "unit": "iter/sec",
            "range": "stddev: 0.00826631821185082",
            "extra": "mean: 297.91783299999963 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7230793049585995,
            "unit": "iter/sec",
            "range": "stddev: 0.006685243287868487",
            "extra": "mean: 367.2313171999974 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0710458341177926,
            "unit": "iter/sec",
            "range": "stddev: 0.013267705545409014",
            "extra": "mean: 933.6668591999967 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4242021988395757,
            "unit": "iter/sec",
            "range": "stddev: 0.022300959852985944",
            "extra": "mean: 2.357366375599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17350861643256546,
            "unit": "iter/sec",
            "range": "stddev: 0.02835617611051224",
            "extra": "mean: 5.763402536199996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.11055098101597793,
            "unit": "iter/sec",
            "range": "stddev: 0.015621135286555734",
            "extra": "mean: 9.045600417200006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 36.96948202531552,
            "unit": "iter/sec",
            "range": "stddev: 0.00007799960581727795",
            "extra": "mean: 27.049337594593073 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.361292998353658,
            "unit": "iter/sec",
            "range": "stddev: 0.00014121874272959482",
            "extra": "mean: 42.80584983333213 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.496042843436731,
            "unit": "iter/sec",
            "range": "stddev: 0.0005072046363761414",
            "extra": "mean: 117.70185466667095 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787543875702,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4038539418824783,
            "unit": "iter/sec",
            "range": "stddev: 0.016625373088605275",
            "extra": "mean: 712.324815400001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3303027585576468,
            "unit": "iter/sec",
            "range": "stddev: 0.011938467538455524",
            "extra": "mean: 751.7085818000027 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9123416354196049,
            "unit": "iter/sec",
            "range": "stddev: 0.01617898482233511",
            "extra": "mean: 1.0960806359999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.19015183811268632,
            "unit": "iter/sec",
            "range": "stddev: 0.02427383615192843",
            "extra": "mean: 5.2589552113999956 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.340970931260141,
            "unit": "iter/sec",
            "range": "stddev: 0.0009065985540689717",
            "extra": "mean: 187.23187466666502 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.240421255690524,
            "unit": "iter/sec",
            "range": "stddev: 0.01621020418060259",
            "extra": "mean: 446.34463160000166 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.799466901740194,
            "unit": "iter/sec",
            "range": "stddev: 0.00686167131622338",
            "extra": "mean: 555.7201407999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7251205350353722,
            "unit": "iter/sec",
            "range": "stddev: 0.015022421811160069",
            "extra": "mean: 1.3790810654000012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28275487677874206,
            "unit": "iter/sec",
            "range": "stddev: 0.027926560508537198",
            "extra": "mean: 3.536632193200006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11767035604784631,
            "unit": "iter/sec",
            "range": "stddev: 0.03758372298998399",
            "extra": "mean: 8.4983171088 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07551842807069127,
            "unit": "iter/sec",
            "range": "stddev: 0.06352465545934044",
            "extra": "mean: 13.241801048400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 25.452250441144965,
            "unit": "iter/sec",
            "range": "stddev: 0.0006254931464414854",
            "extra": "mean: 39.28925665384169 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 16.12112764015385,
            "unit": "iter/sec",
            "range": "stddev: 0.000646086082418861",
            "extra": "mean: 62.030400249994955 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.355319965256905,
            "unit": "iter/sec",
            "range": "stddev: 0.0033423924033432347",
            "extra": "mean: 157.34848999999582 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787629886789,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5626685518716652,
            "unit": "iter/sec",
            "range": "stddev: 0.00932648169267363",
            "extra": "mean: 639.9309686000038 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4553902159500756,
            "unit": "iter/sec",
            "range": "stddev: 0.00996253093705686",
            "extra": "mean: 687.1009499999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9396518907459912,
            "unit": "iter/sec",
            "range": "stddev: 0.01816397591414292",
            "extra": "mean: 1.064223900199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1767579615100339,
            "unit": "iter/sec",
            "range": "stddev: 0.028026525389642162",
            "extra": "mean: 5.6574537942000065 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.076278824904282,
            "unit": "iter/sec",
            "range": "stddev: 0.0004478658945157317",
            "extra": "mean: 164.57440957142921 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5511980236110103,
            "unit": "iter/sec",
            "range": "stddev: 0.008597298640056756",
            "extra": "mean: 391.9727087999945 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0852071647854875,
            "unit": "iter/sec",
            "range": "stddev: 0.009021945837183326",
            "extra": "mean: 479.56865720000224 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8251277564324458,
            "unit": "iter/sec",
            "range": "stddev: 0.011958806549126427",
            "extra": "mean: 1.211933536600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33177862086147875,
            "unit": "iter/sec",
            "range": "stddev: 0.030585217974620084",
            "extra": "mean: 3.0140579805999947 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13751584519759918,
            "unit": "iter/sec",
            "range": "stddev: 0.06784991163772026",
            "extra": "mean: 7.271889276199994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08739889167011315,
            "unit": "iter/sec",
            "range": "stddev: 0.01678636416027814",
            "extra": "mean: 11.441792691999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.4873062687089,
            "unit": "iter/sec",
            "range": "stddev: 0.0005528288353460767",
            "extra": "mean: 36.380429214280035 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.409709455317106,
            "unit": "iter/sec",
            "range": "stddev: 0.00036832494781018364",
            "extra": "mean: 57.43921244444373 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.5097994405656365,
            "unit": "iter/sec",
            "range": "stddev: 0.0008703915684890988",
            "extra": "mean: 153.61456357142546 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787716484358,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.947411221434792,
            "unit": "iter/sec",
            "range": "stddev: 0.00927691098239973",
            "extra": "mean: 339.28078740000274 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.7452384345848717,
            "unit": "iter/sec",
            "range": "stddev: 0.008952853013205475",
            "extra": "mean: 364.2670841999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.924322771085872,
            "unit": "iter/sec",
            "range": "stddev: 0.008227781851821119",
            "extra": "mean: 519.6633408000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3583106396847772,
            "unit": "iter/sec",
            "range": "stddev: 0.0475946827028197",
            "extra": "mean: 2.7908744236000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.410716695609153,
            "unit": "iter/sec",
            "range": "stddev: 0.015262960287456455",
            "extra": "mean: 96.05486627272857 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.74691379565723,
            "unit": "iter/sec",
            "range": "stddev: 0.004813002146960103",
            "extra": "mean: 210.66318939999746 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.909969859794024,
            "unit": "iter/sec",
            "range": "stddev: 0.007297486813866036",
            "extra": "mean: 255.75644719999957 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.5441528573318548,
            "unit": "iter/sec",
            "range": "stddev: 0.010197540645880947",
            "extra": "mean: 647.6042804000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5988131027767141,
            "unit": "iter/sec",
            "range": "stddev: 0.05681218668024174",
            "extra": "mean: 1.6699701382 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.24691035914581652,
            "unit": "iter/sec",
            "range": "stddev: 0.03914942773778104",
            "extra": "mean: 4.050052834799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1541935440298656,
            "unit": "iter/sec",
            "range": "stddev: 0.12584286222412386",
            "extra": "mean: 6.485355831800007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 49.173759544380914,
            "unit": "iter/sec",
            "range": "stddev: 0.0031023512500451475",
            "extra": "mean: 20.33604933333331 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 32.63667166522459,
            "unit": "iter/sec",
            "range": "stddev: 0.00012024817547138855",
            "extra": "mean: 30.64037933333538 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.241523249876533,
            "unit": "iter/sec",
            "range": "stddev: 0.0006068712301072868",
            "extra": "mean: 81.68918030769461 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787838840468,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4108471361848685,
            "unit": "iter/sec",
            "range": "stddev: 0.006456525633896761",
            "extra": "mean: 708.7940106000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3342353988568496,
            "unit": "iter/sec",
            "range": "stddev: 0.008668028286059427",
            "extra": "mean: 749.492931199984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9155850399135262,
            "unit": "iter/sec",
            "range": "stddev: 0.006466344529384941",
            "extra": "mean: 1.0921978368000054 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1857616858028965,
            "unit": "iter/sec",
            "range": "stddev: 0.06914762271204784",
            "extra": "mean: 5.383241413200006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.224365359638614,
            "unit": "iter/sec",
            "range": "stddev: 0.0014274901372314118",
            "extra": "mean: 191.41080899999943 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.206939751002148,
            "unit": "iter/sec",
            "range": "stddev: 0.008015755283533915",
            "extra": "mean: 453.1161303999852 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6686999842723151,
            "unit": "iter/sec",
            "range": "stddev: 0.004593871726725585",
            "extra": "mean: 599.2688975999954 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6865661325919737,
            "unit": "iter/sec",
            "range": "stddev: 0.014414134128446722",
            "extra": "mean: 1.4565239275999944 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2723739520495545,
            "unit": "iter/sec",
            "range": "stddev: 0.052073915760160384",
            "extra": "mean: 3.671423028799995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11344221680114175,
            "unit": "iter/sec",
            "range": "stddev: 0.04121197637348265",
            "extra": "mean: 8.815060461600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07192644807565177,
            "unit": "iter/sec",
            "range": "stddev: 0.10960239676727654",
            "extra": "mean: 13.903091654800004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.440735874548743,
            "unit": "iter/sec",
            "range": "stddev: 0.00023545478903539774",
            "extra": "mean: 42.660776750006825 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.183759044803082,
            "unit": "iter/sec",
            "range": "stddev: 0.0001920120007589915",
            "extra": "mean: 65.8598438666786 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.0302239346276405,
            "unit": "iter/sec",
            "range": "stddev: 0.002454260968496693",
            "extra": "mean: 165.83132083331975 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787929194225,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.523522392131694,
            "unit": "iter/sec",
            "range": "stddev: 0.016285825366038172",
            "extra": "mean: 656.3736806000022 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4434971736749735,
            "unit": "iter/sec",
            "range": "stddev: 0.01216535488444981",
            "extra": "mean: 692.7620075999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9295343331074215,
            "unit": "iter/sec",
            "range": "stddev: 0.009039888338469814",
            "extra": "mean: 1.0758074923999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16897837985898945,
            "unit": "iter/sec",
            "range": "stddev: 0.05473337058297349",
            "extra": "mean: 5.9179168413999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.038578521675546,
            "unit": "iter/sec",
            "range": "stddev: 0.0012678171965203302",
            "extra": "mean: 165.60188733333328 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5157328738945,
            "unit": "iter/sec",
            "range": "stddev: 0.012069587361951514",
            "extra": "mean: 397.49848259999965 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.9943099433600782,
            "unit": "iter/sec",
            "range": "stddev: 0.0044609069161433475",
            "extra": "mean: 501.4265727999969 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7727014423998375,
            "unit": "iter/sec",
            "range": "stddev: 0.024670721845469555",
            "extra": "mean: 1.2941609075999962 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.31473008282988413,
            "unit": "iter/sec",
            "range": "stddev: 0.05497606428721615",
            "extra": "mean: 3.177325761199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12771959904805313,
            "unit": "iter/sec",
            "range": "stddev: 0.07036375405087805",
            "extra": "mean: 7.829651889400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08099133096626815,
            "unit": "iter/sec",
            "range": "stddev: 0.3674942240851539",
            "extra": "mean: 12.347000451400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.551601973332332,
            "unit": "iter/sec",
            "range": "stddev: 0.00015465773031232325",
            "extra": "mean: 35.024304448276375 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.010998476890137,
            "unit": "iter/sec",
            "range": "stddev: 0.00021586374114003582",
            "extra": "mean: 55.52163036841612 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.522265758833006,
            "unit": "iter/sec",
            "range": "stddev: 0.0008808889625353052",
            "extra": "mean: 153.32095271427957 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1787996995200,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3830847204570558,
            "unit": "iter/sec",
            "range": "stddev: 0.013041246868929516",
            "extra": "mean: 723.0215077999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3086277808654412,
            "unit": "iter/sec",
            "range": "stddev: 0.011328875487058406",
            "extra": "mean: 764.1592320000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9039841569645871,
            "unit": "iter/sec",
            "range": "stddev: 0.009353002026583",
            "extra": "mean: 1.1062140771999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1816154795926525,
            "unit": "iter/sec",
            "range": "stddev: 0.026170496614721494",
            "extra": "mean: 5.506138586000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.216720742527395,
            "unit": "iter/sec",
            "range": "stddev: 0.002783915046021775",
            "extra": "mean: 191.6913036666633 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1796251872063657,
            "unit": "iter/sec",
            "range": "stddev: 0.012160962686484231",
            "extra": "mean: 458.7944780000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7481833728880203,
            "unit": "iter/sec",
            "range": "stddev: 0.004323595667837251",
            "extra": "mean: 572.0223721999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6881134450337105,
            "unit": "iter/sec",
            "range": "stddev: 0.032301318190433366",
            "extra": "mean: 1.4532487444000026 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2788299800863421,
            "unit": "iter/sec",
            "range": "stddev: 0.01697183164366503",
            "extra": "mean: 3.586414917399992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11343324710966858,
            "unit": "iter/sec",
            "range": "stddev: 0.06345134819385138",
            "extra": "mean: 8.815757509200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07239112525422174,
            "unit": "iter/sec",
            "range": "stddev: 0.11718748121943971",
            "extra": "mean: 13.813847988800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.102953018591066,
            "unit": "iter/sec",
            "range": "stddev: 0.0021819341023795232",
            "extra": "mean: 43.28450995832848 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.189118022504923,
            "unit": "iter/sec",
            "range": "stddev: 0.00023060038970825888",
            "extra": "mean: 65.8366074000052 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.045156655247008,
            "unit": "iter/sec",
            "range": "stddev: 0.001058029705027527",
            "extra": "mean: 165.42168500001253 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788080446590,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5369847661376803,
            "unit": "iter/sec",
            "range": "stddev: 0.015843276649319386",
            "extra": "mean: 650.6245358000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4277191357244992,
            "unit": "iter/sec",
            "range": "stddev: 0.013927798142559398",
            "extra": "mean: 700.4178727999943 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9207121741444322,
            "unit": "iter/sec",
            "range": "stddev: 0.013506994175825706",
            "extra": "mean: 1.0861157570000046 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16559271884753574,
            "unit": "iter/sec",
            "range": "stddev: 0.03376557162596165",
            "extra": "mean: 6.0389128637999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.974895420189511,
            "unit": "iter/sec",
            "range": "stddev: 0.001757926799253598",
            "extra": "mean: 167.36694614284684 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.527487955592273,
            "unit": "iter/sec",
            "range": "stddev: 0.016091227394087648",
            "extra": "mean: 395.64975880000475 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0354652495651915,
            "unit": "iter/sec",
            "range": "stddev: 0.0047521830060336875",
            "extra": "mean: 491.288171199983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7945790398036497,
            "unit": "iter/sec",
            "range": "stddev: 0.009016865452246352",
            "extra": "mean: 1.258528037999986 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3177028097274624,
            "unit": "iter/sec",
            "range": "stddev: 0.034053996322943786",
            "extra": "mean: 3.147595707000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.131561027738576,
            "unit": "iter/sec",
            "range": "stddev: 0.13466516984377885",
            "extra": "mean: 7.601035178800009 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08107628284598396,
            "unit": "iter/sec",
            "range": "stddev: 0.13128662684426415",
            "extra": "mean: 12.334063241399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.184987594274656,
            "unit": "iter/sec",
            "range": "stddev: 0.0005134163470423693",
            "extra": "mean: 35.47988079310471 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.887702364022726,
            "unit": "iter/sec",
            "range": "stddev: 0.00024964536251198815",
            "extra": "mean: 55.9043291111152 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.390187598918275,
            "unit": "iter/sec",
            "range": "stddev: 0.0009136936635381502",
            "extra": "mean: 156.48992842859246 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788168381490,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4823526375069425,
            "unit": "iter/sec",
            "range": "stddev: 0.007876488340946881",
            "extra": "mean: 674.6033127999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3985310612909536,
            "unit": "iter/sec",
            "range": "stddev: 0.007449773153173602",
            "extra": "mean: 715.035960000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9895993788110572,
            "unit": "iter/sec",
            "range": "stddev: 0.0065287958401128105",
            "extra": "mean: 1.0105099309999956 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22242002138520045,
            "unit": "iter/sec",
            "range": "stddev: 0.0102112180949059",
            "extra": "mean: 4.495998128999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.85914072019831,
            "unit": "iter/sec",
            "range": "stddev: 0.0007525635074316143",
            "extra": "mean: 170.67349083333738 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.4710783128598255,
            "unit": "iter/sec",
            "range": "stddev: 0.007876047095915096",
            "extra": "mean: 404.68163020000816 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.9805015722584165,
            "unit": "iter/sec",
            "range": "stddev: 0.0010649681837411832",
            "extra": "mean: 504.9225983999974 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7905113417254293,
            "unit": "iter/sec",
            "range": "stddev: 0.009086736884570056",
            "extra": "mean: 1.2650039881999988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2999731817256136,
            "unit": "iter/sec",
            "range": "stddev: 0.012759058311005078",
            "extra": "mean: 3.3336313408000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1265994630985437,
            "unit": "iter/sec",
            "range": "stddev: 0.06014777886924126",
            "extra": "mean: 7.898927653600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07987250734913624,
            "unit": "iter/sec",
            "range": "stddev: 0.087838682278212",
            "extra": "mean: 12.519952524199983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.510693210763076,
            "unit": "iter/sec",
            "range": "stddev: 0.0006873158474367668",
            "extra": "mean: 35.0745593103464 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.393072315528112,
            "unit": "iter/sec",
            "range": "stddev: 0.0006895562795314759",
            "extra": "mean: 54.36829599999795 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 7.3042121922643775,
            "unit": "iter/sec",
            "range": "stddev: 0.0009254519490171972",
            "extra": "mean: 136.9073041250175 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788251077830,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3731720426800846,
            "unit": "iter/sec",
            "range": "stddev: 0.008829260140975358",
            "extra": "mean: 728.2408677999683 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2828649259729732,
            "unit": "iter/sec",
            "range": "stddev: 0.018439283844582918",
            "extra": "mean: 779.5052930000111 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8777232059596591,
            "unit": "iter/sec",
            "range": "stddev: 0.006870317193941475",
            "extra": "mean: 1.1393113377999953 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17455140948091438,
            "unit": "iter/sec",
            "range": "stddev: 0.020260555794436638",
            "extra": "mean: 5.728971212399983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.113166653910948,
            "unit": "iter/sec",
            "range": "stddev: 0.0008393778002116587",
            "extra": "mean: 195.57351983337412 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.159087355674821,
            "unit": "iter/sec",
            "range": "stddev: 0.01072974033986126",
            "extra": "mean: 463.1586569999854 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6719637487761188,
            "unit": "iter/sec",
            "range": "stddev: 0.004419935678248334",
            "extra": "mean: 598.0990920000522 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.668450105719878,
            "unit": "iter/sec",
            "range": "stddev: 0.016183044691007266",
            "extra": "mean: 1.495997968199981 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.26649862873501007,
            "unit": "iter/sec",
            "range": "stddev: 0.032019882422487454",
            "extra": "mean: 3.7523645234000016 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1114289103575579,
            "unit": "iter/sec",
            "range": "stddev: 0.08803444023303983",
            "extra": "mean: 8.974331677400027 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07033593331472537,
            "unit": "iter/sec",
            "range": "stddev: 0.12035000779836184",
            "extra": "mean: 14.217483907199995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.906656953471536,
            "unit": "iter/sec",
            "range": "stddev: 0.00008270912664875398",
            "extra": "mean: 43.65543178261325 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.789523575548088,
            "unit": "iter/sec",
            "range": "stddev: 0.00021061191464638053",
            "extra": "mean: 67.61543026668733 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.869329652485356,
            "unit": "iter/sec",
            "range": "stddev: 0.0011780758200514254",
            "extra": "mean: 170.3772081666178 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788335036694,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5585600153179222,
            "unit": "iter/sec",
            "range": "stddev: 0.014929467587911792",
            "extra": "mean: 641.6178974000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.462708476310348,
            "unit": "iter/sec",
            "range": "stddev: 0.009579508464835094",
            "extra": "mean: 683.6632289999983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9461670460822704,
            "unit": "iter/sec",
            "range": "stddev: 0.00829270330797125",
            "extra": "mean: 1.0568958241999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17951800289398523,
            "unit": "iter/sec",
            "range": "stddev: 0.020180889860342346",
            "extra": "mean: 5.570471952000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.118420632852744,
            "unit": "iter/sec",
            "range": "stddev: 0.0011023491876509448",
            "extra": "mean: 163.4408714285708 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5772056711528153,
            "unit": "iter/sec",
            "range": "stddev: 0.008491616551036014",
            "extra": "mean: 388.01715020000245 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.1085449638621307,
            "unit": "iter/sec",
            "range": "stddev: 0.0038569807649966076",
            "extra": "mean: 474.2606949999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.833746551881265,
            "unit": "iter/sec",
            "range": "stddev: 0.009224727341461682",
            "extra": "mean: 1.1994052601999983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33903286946357525,
            "unit": "iter/sec",
            "range": "stddev: 0.013069272771554596",
            "extra": "mean: 2.9495665172 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13685330931855114,
            "unit": "iter/sec",
            "range": "stddev: 0.017119664864590357",
            "extra": "mean: 7.307094033599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08784221793856688,
            "unit": "iter/sec",
            "range": "stddev: 0.0731558356555826",
            "extra": "mean: 11.3840477104 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.435965096776773,
            "unit": "iter/sec",
            "range": "stddev: 0.00010651204014374984",
            "extra": "mean: 35.166733275859535 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.875442752990924,
            "unit": "iter/sec",
            "range": "stddev: 0.0002022535479054063",
            "extra": "mean: 55.9426702777854 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.585756341050585,
            "unit": "iter/sec",
            "range": "stddev: 0.0009276392188531611",
            "extra": "mean: 151.84284814285678 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788421985356,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5490614249993149,
            "unit": "iter/sec",
            "range": "stddev: 0.01293578261625292",
            "extra": "mean: 645.5521929999918 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4515964418880296,
            "unit": "iter/sec",
            "range": "stddev: 0.008447205415514577",
            "extra": "mean: 688.8967009999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9105393920102242,
            "unit": "iter/sec",
            "range": "stddev: 0.012980574103362348",
            "extra": "mean: 1.098250123799994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16753479153584444,
            "unit": "iter/sec",
            "range": "stddev: 0.010527641854857576",
            "extra": "mean: 5.9689094476000095 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.990561418625081,
            "unit": "iter/sec",
            "range": "stddev: 0.0006782734171638311",
            "extra": "mean: 166.9292625714393 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5378447688195265,
            "unit": "iter/sec",
            "range": "stddev: 0.010821999680765507",
            "extra": "mean: 394.0351325999927 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.097209180575458,
            "unit": "iter/sec",
            "range": "stddev: 0.0038452897635080875",
            "extra": "mean: 476.8241572000022 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8176288157499124,
            "unit": "iter/sec",
            "range": "stddev: 0.00808937047491394",
            "extra": "mean: 1.2230488710000031 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33618250265722893,
            "unit": "iter/sec",
            "range": "stddev: 0.027602845822074142",
            "extra": "mean: 2.974574798200007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13552320370085136,
            "unit": "iter/sec",
            "range": "stddev: 0.07474235810151711",
            "extra": "mean: 7.378810216200032 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08535905842480142,
            "unit": "iter/sec",
            "range": "stddev: 0.06435980413897308",
            "extra": "mean: 11.715218261000008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.348892696406015,
            "unit": "iter/sec",
            "range": "stddev: 0.00020453966144944825",
            "extra": "mean: 35.27474637931015 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.080985293641064,
            "unit": "iter/sec",
            "range": "stddev: 0.00042228139159824726",
            "extra": "mean: 55.306720499999074 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.354122474690366,
            "unit": "iter/sec",
            "range": "stddev: 0.007789717597871391",
            "extra": "mean: 157.37814371428678 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788508060965,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.8186546373050465,
            "unit": "iter/sec",
            "range": "stddev: 0.00975726757253201",
            "extra": "mean: 549.857009400003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.705073773397954,
            "unit": "iter/sec",
            "range": "stddev: 0.00979444631636443",
            "extra": "mean: 586.4848874000046 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1243010034870604,
            "unit": "iter/sec",
            "range": "stddev: 0.00658503199548801",
            "extra": "mean: 889.4415257999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.23444547089443854,
            "unit": "iter/sec",
            "range": "stddev: 0.009411393088295047",
            "extra": "mean: 4.2653841688000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.51749342803348,
            "unit": "iter/sec",
            "range": "stddev: 0.006149178775447115",
            "extra": "mean: 133.02306274999864 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.219448576556585,
            "unit": "iter/sec",
            "range": "stddev: 0.008476783816588401",
            "extra": "mean: 310.6121984000026 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.809931575019008,
            "unit": "iter/sec",
            "range": "stddev: 0.0012887169597984808",
            "extra": "mean: 355.8805520000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1085958699226726,
            "unit": "iter/sec",
            "range": "stddev: 0.008111925917831228",
            "extra": "mean: 902.0419677999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4523206387127959,
            "unit": "iter/sec",
            "range": "stddev: 0.020049170922277093",
            "extra": "mean: 2.2108210734000067 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.18224027115434316,
            "unit": "iter/sec",
            "range": "stddev: 0.1227715782875889",
            "extra": "mean: 5.487261370199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12295654132275449,
            "unit": "iter/sec",
            "range": "stddev: 0.0980691692871213",
            "extra": "mean: 8.1329548574 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 41.85075889640464,
            "unit": "iter/sec",
            "range": "stddev: 0.00018984845615827186",
            "extra": "mean: 23.894429309522245 msec\nrounds: 42"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 26.473447341656865,
            "unit": "iter/sec",
            "range": "stddev: 0.00017314502433014137",
            "extra": "mean: 37.773697814808806 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.66454666813998,
            "unit": "iter/sec",
            "range": "stddev: 0.00023722845791052018",
            "extra": "mean: 103.47096809999243 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788593455636,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3516125647262098,
            "unit": "iter/sec",
            "range": "stddev: 0.017607948252577055",
            "extra": "mean: 739.8569872000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2661597038169217,
            "unit": "iter/sec",
            "range": "stddev: 0.01200144943959413",
            "extra": "mean: 789.7897848000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8475060977161147,
            "unit": "iter/sec",
            "range": "stddev: 0.03175902608829092",
            "extra": "mean: 1.1799325133999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16994785085990063,
            "unit": "iter/sec",
            "range": "stddev: 0.11680299073562343",
            "extra": "mean: 5.884157963400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.181457437446479,
            "unit": "iter/sec",
            "range": "stddev: 0.0008252064583548118",
            "extra": "mean: 192.99589199999664 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1909715276979225,
            "unit": "iter/sec",
            "range": "stddev: 0.008484069046812261",
            "extra": "mean: 456.41852820000395 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7223641210849319,
            "unit": "iter/sec",
            "range": "stddev: 0.0026821695776682642",
            "extra": "mean: 580.5973242000022 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6919342979583027,
            "unit": "iter/sec",
            "range": "stddev: 0.01028817326274205",
            "extra": "mean: 1.4452239221999974 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2736837790139991,
            "unit": "iter/sec",
            "range": "stddev: 0.011834221728808233",
            "extra": "mean: 3.653851914799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11183679015716544,
            "unit": "iter/sec",
            "range": "stddev: 0.1315632483388515",
            "extra": "mean: 8.941601404999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07009728963702005,
            "unit": "iter/sec",
            "range": "stddev: 0.19275021955513547",
            "extra": "mean: 14.265886814999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.899830872801353,
            "unit": "iter/sec",
            "range": "stddev: 0.00021845543485721726",
            "extra": "mean: 43.66844478260853 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.795682441130495,
            "unit": "iter/sec",
            "range": "stddev: 0.0003442006080317487",
            "extra": "mean: 67.58728460000611 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.839613138944179,
            "unit": "iter/sec",
            "range": "stddev: 0.0011454673241021156",
            "extra": "mean: 171.24422049999075 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788680679218,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3717506534653232,
            "unit": "iter/sec",
            "range": "stddev: 0.012557303159890143",
            "extra": "mean: 728.9954609999967 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2932716923315803,
            "unit": "iter/sec",
            "range": "stddev: 0.00710857642962561",
            "extra": "mean: 773.2327290000029 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8763012438591042,
            "unit": "iter/sec",
            "range": "stddev: 0.009204036403023636",
            "extra": "mean: 1.141160082800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17491384182573205,
            "unit": "iter/sec",
            "range": "stddev: 0.017699561410189288",
            "extra": "mean: 5.717100428200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.199371219587382,
            "unit": "iter/sec",
            "range": "stddev: 0.0012794236889059091",
            "extra": "mean: 192.3309488333397 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2016670719238545,
            "unit": "iter/sec",
            "range": "stddev: 0.009407346662026063",
            "extra": "mean: 454.2012790000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7226349979341293,
            "unit": "iter/sec",
            "range": "stddev: 0.006667803292496386",
            "extra": "mean: 580.5060277999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6956018630505608,
            "unit": "iter/sec",
            "range": "stddev: 0.01289849766068123",
            "extra": "mean: 1.4376039701999956 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2764791853340941,
            "unit": "iter/sec",
            "range": "stddev: 0.022446262666793993",
            "extra": "mean: 3.6169088056000023 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11507465618077879,
            "unit": "iter/sec",
            "range": "stddev: 0.042930163194597776",
            "extra": "mean: 8.690010756400005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07147972807610078,
            "unit": "iter/sec",
            "range": "stddev: 0.027300936181116488",
            "extra": "mean: 13.989980473000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.63461225071916,
            "unit": "iter/sec",
            "range": "stddev: 0.00015241260578234325",
            "extra": "mean: 42.310827416666065 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.264764687437124,
            "unit": "iter/sec",
            "range": "stddev: 0.00026582978696478927",
            "extra": "mean: 65.51034493332206 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.005926407941553,
            "unit": "iter/sec",
            "range": "stddev: 0.0005361035758102719",
            "extra": "mean: 166.50220666668739 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788768082369,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.015949964689572,
            "unit": "iter/sec",
            "range": "stddev: 0.013376383232544309",
            "extra": "mean: 496.0440573999989 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8581854052310414,
            "unit": "iter/sec",
            "range": "stddev: 0.011992246476193475",
            "extra": "mean: 538.1594307999975 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.163900038680751,
            "unit": "iter/sec",
            "range": "stddev: 0.009018530783887339",
            "extra": "mean: 859.1803134000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2119349749927918,
            "unit": "iter/sec",
            "range": "stddev: 0.04372916185574558",
            "extra": "mean: 4.7184283765999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.770769276716953,
            "unit": "iter/sec",
            "range": "stddev: 0.007920771424906534",
            "extra": "mean: 128.687387874999 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.350904758559637,
            "unit": "iter/sec",
            "range": "stddev: 0.0071216556808316725",
            "extra": "mean: 298.4268644000025 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.700742699272941,
            "unit": "iter/sec",
            "range": "stddev: 0.0029546166970008795",
            "extra": "mean: 370.268519199999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0657391107774354,
            "unit": "iter/sec",
            "range": "stddev: 0.006285410125614111",
            "extra": "mean: 938.3159442000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4257149680546159,
            "unit": "iter/sec",
            "range": "stddev: 0.04440197433882171",
            "extra": "mean: 2.3489895235999967 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17413703996245938,
            "unit": "iter/sec",
            "range": "stddev: 0.06370155761907374",
            "extra": "mean: 5.742603642599994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10922089395710127,
            "unit": "iter/sec",
            "range": "stddev: 0.04771072655165411",
            "extra": "mean: 9.155757326000009 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 36.74928520455301,
            "unit": "iter/sec",
            "range": "stddev: 0.00012242588532847398",
            "extra": "mean: 27.211413621620753 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.41830046976809,
            "unit": "iter/sec",
            "range": "stddev: 0.0007070477898601949",
            "extra": "mean: 42.70164700000123 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.577515069924731,
            "unit": "iter/sec",
            "range": "stddev: 0.0007597817200921725",
            "extra": "mean: 116.58388144443974 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788854053647,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.8073363855456424,
            "unit": "iter/sec",
            "range": "stddev: 0.012628875633791507",
            "extra": "mean: 553.3004304000087 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.694656557158606,
            "unit": "iter/sec",
            "range": "stddev: 0.00961753887788431",
            "extra": "mean: 590.0900662000083 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1121176396064043,
            "unit": "iter/sec",
            "range": "stddev: 0.009764464500765136",
            "extra": "mean: 899.1854498000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.23254621750682977,
            "unit": "iter/sec",
            "range": "stddev: 0.020966172857080367",
            "extra": "mean: 4.300220449600005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.525472461413536,
            "unit": "iter/sec",
            "range": "stddev: 0.006283532073418986",
            "extra": "mean: 132.88202237500002 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.221882423313814,
            "unit": "iter/sec",
            "range": "stddev: 0.007475780781049579",
            "extra": "mean: 310.37755839999477 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7543602118472155,
            "unit": "iter/sec",
            "range": "stddev: 0.012404129222524419",
            "extra": "mean: 363.0607194000049 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.097718299712945,
            "unit": "iter/sec",
            "range": "stddev: 0.012939037880155461",
            "extra": "mean: 910.9805313999971 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4547470381611247,
            "unit": "iter/sec",
            "range": "stddev: 0.02127643525869112",
            "extra": "mean: 2.199024767799989 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1858368815473594,
            "unit": "iter/sec",
            "range": "stddev: 0.05783075481967709",
            "extra": "mean: 5.381063175799989 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1180246738688546,
            "unit": "iter/sec",
            "range": "stddev: 0.04709298750784108",
            "extra": "mean: 8.4728046028 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 40.568747158730346,
            "unit": "iter/sec",
            "range": "stddev: 0.0004914630528463933",
            "extra": "mean: 24.64951643903061 msec\nrounds: 41"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 25.890434540478502,
            "unit": "iter/sec",
            "range": "stddev: 0.0008595703664459094",
            "extra": "mean: 38.62430344444571 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.48238181045498,
            "unit": "iter/sec",
            "range": "stddev: 0.0008901838076415015",
            "extra": "mean: 105.45873600000277 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1788940670182,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.563044118126308,
            "unit": "iter/sec",
            "range": "stddev: 0.00977790697597395",
            "extra": "mean: 639.7772067999881 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.451178573764435,
            "unit": "iter/sec",
            "range": "stddev: 0.00815391698578834",
            "extra": "mean: 689.0950694000026 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9180657932588904,
            "unit": "iter/sec",
            "range": "stddev: 0.005774282086146398",
            "extra": "mean: 1.0892465521999952 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1716759254295002,
            "unit": "iter/sec",
            "range": "stddev: 0.05013825452685023",
            "extra": "mean: 5.8249285536 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.112933811378127,
            "unit": "iter/sec",
            "range": "stddev: 0.0005173109950664064",
            "extra": "mean: 163.5875719999912 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5698549168052818,
            "unit": "iter/sec",
            "range": "stddev: 0.009313590244406547",
            "extra": "mean: 389.1270256000098 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.1232281254164476,
            "unit": "iter/sec",
            "range": "stddev: 0.0008645540990983453",
            "extra": "mean: 470.98095019999846 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8366447445072945,
            "unit": "iter/sec",
            "range": "stddev: 0.005075037496851098",
            "extra": "mean: 1.195250441199994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.34113910666536623,
            "unit": "iter/sec",
            "range": "stddev: 0.012434177639705024",
            "extra": "mean: 2.931355510000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13977831947328526,
            "unit": "iter/sec",
            "range": "stddev: 0.01481028482497778",
            "extra": "mean: 7.154185311200012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08892866644899124,
            "unit": "iter/sec",
            "range": "stddev: 0.04564633894279517",
            "extra": "mean: 11.244967904400005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.335742935759114,
            "unit": "iter/sec",
            "range": "stddev: 0.00016574259425213472",
            "extra": "mean: 35.29111632142953 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.027010320234993,
            "unit": "iter/sec",
            "range": "stddev: 0.00025615644783310643",
            "extra": "mean: 55.47231527778725 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.557882574385812,
            "unit": "iter/sec",
            "range": "stddev: 0.000637148526769574",
            "extra": "mean: 152.48824428571848 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789027111708,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.336952773237445,
            "unit": "iter/sec",
            "range": "stddev: 0.01116253661756636",
            "extra": "mean: 747.9695768000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2560013704843886,
            "unit": "iter/sec",
            "range": "stddev: 0.02528880337203345",
            "extra": "mean: 796.1774751999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8535929035147243,
            "unit": "iter/sec",
            "range": "stddev: 0.008016321239986149",
            "extra": "mean: 1.1715186430000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1699375371066409,
            "unit": "iter/sec",
            "range": "stddev: 0.031013175875621267",
            "extra": "mean: 5.884515081399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.067587486952888,
            "unit": "iter/sec",
            "range": "stddev: 0.003030637480787011",
            "extra": "mean: 197.33255766666483 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.128576421171753,
            "unit": "iter/sec",
            "range": "stddev: 0.012535503002668586",
            "extra": "mean: 469.7975557999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6847167136749686,
            "unit": "iter/sec",
            "range": "stddev: 0.006128215885869961",
            "extra": "mean: 593.5716028000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6756893648682795,
            "unit": "iter/sec",
            "range": "stddev: 0.013973323974717221",
            "extra": "mean: 1.4799700158000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.26850838163794055,
            "unit": "iter/sec",
            "range": "stddev: 0.031841527051453156",
            "extra": "mean: 3.7242785267999947 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11168770235420716,
            "unit": "iter/sec",
            "range": "stddev: 0.02882334007594037",
            "extra": "mean: 8.953537219599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06971636728758934,
            "unit": "iter/sec",
            "range": "stddev: 0.08234292687055708",
            "extra": "mean: 14.343834007800007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.351957219777955,
            "unit": "iter/sec",
            "range": "stddev: 0.0002882839067077511",
            "extra": "mean: 42.82296299999425 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.055570048829495,
            "unit": "iter/sec",
            "range": "stddev: 0.00033126850702717227",
            "extra": "mean: 66.42060026665983 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.943941922901128,
            "unit": "iter/sec",
            "range": "stddev: 0.0027375430043399345",
            "extra": "mean: 168.2385213333172 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789113214572,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5468892265710252,
            "unit": "iter/sec",
            "range": "stddev: 0.012312818415465828",
            "extra": "mean: 646.4587010000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4376723905955007,
            "unit": "iter/sec",
            "range": "stddev: 0.012764209140267163",
            "extra": "mean: 695.5687585999954 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9065384919483652,
            "unit": "iter/sec",
            "range": "stddev: 0.00840094075903993",
            "extra": "mean: 1.1030971203999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1684293578059121,
            "unit": "iter/sec",
            "range": "stddev: 0.03847873557349838",
            "extra": "mean: 5.937207224600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.057381902398593,
            "unit": "iter/sec",
            "range": "stddev: 0.0007606183973742445",
            "extra": "mean: 165.08782442857392 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5353311362049133,
            "unit": "iter/sec",
            "range": "stddev: 0.009304127886965365",
            "extra": "mean: 394.42579539999656 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.095405969425732,
            "unit": "iter/sec",
            "range": "stddev: 0.003083855300462641",
            "extra": "mean: 477.2344903999965 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8217884607417902,
            "unit": "iter/sec",
            "range": "stddev: 0.014535608969350081",
            "extra": "mean: 1.2168581669999923 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33298381775698077,
            "unit": "iter/sec",
            "range": "stddev: 0.019601842077357125",
            "extra": "mean: 3.0031489420000073 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13956697032320323,
            "unit": "iter/sec",
            "range": "stddev: 0.038579979230134",
            "extra": "mean: 7.165019042 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08772030202595237,
            "unit": "iter/sec",
            "range": "stddev: 0.04380702447989479",
            "extra": "mean: 11.39986955019998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.333193062858253,
            "unit": "iter/sec",
            "range": "stddev: 0.00017330808282884413",
            "extra": "mean: 35.294292379311514 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.663331479359325,
            "unit": "iter/sec",
            "range": "stddev: 0.003031812379411152",
            "extra": "mean: 56.614461500004154 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.525892865297186,
            "unit": "iter/sec",
            "range": "stddev: 0.0011160168849721078",
            "extra": "mean: 153.2357365714217 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789199208634,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4836193378236953,
            "unit": "iter/sec",
            "range": "stddev: 0.010005732059600491",
            "extra": "mean: 674.0273427999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3918570305792564,
            "unit": "iter/sec",
            "range": "stddev: 0.009941856132643154",
            "extra": "mean: 718.4645966000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9579968409904698,
            "unit": "iter/sec",
            "range": "stddev: 0.01852875447357361",
            "extra": "mean: 1.0438447782000027 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1971621858961785,
            "unit": "iter/sec",
            "range": "stddev: 0.019920956459783198",
            "extra": "mean: 5.071966490199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.571188687584097,
            "unit": "iter/sec",
            "range": "stddev: 0.0010955714774129716",
            "extra": "mean: 179.49490783333033 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.361646927207671,
            "unit": "iter/sec",
            "range": "stddev: 0.009097492760032305",
            "extra": "mean: 423.4333203999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8908155432020493,
            "unit": "iter/sec",
            "range": "stddev: 0.0007834817030351367",
            "extra": "mean: 528.8723183999878 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7456687520710594,
            "unit": "iter/sec",
            "range": "stddev: 0.018187929270523585",
            "extra": "mean: 1.3410780553999984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.29504681409165007,
            "unit": "iter/sec",
            "range": "stddev: 0.029978393699670324",
            "extra": "mean: 3.3892926554000042 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12579121142997288,
            "unit": "iter/sec",
            "range": "stddev: 0.04899511732946377",
            "extra": "mean: 7.949680972399994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07908418870100647,
            "unit": "iter/sec",
            "range": "stddev: 0.0434753281247982",
            "extra": "mean: 12.644752591199984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 25.475420670115906,
            "unit": "iter/sec",
            "range": "stddev: 0.0007660613364357751",
            "extra": "mean: 39.25352256000451 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.90117156323982,
            "unit": "iter/sec",
            "range": "stddev: 0.000855626551401343",
            "extra": "mean: 62.88844793749604 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.384361842033079,
            "unit": "iter/sec",
            "range": "stddev: 0.0014242275313068634",
            "extra": "mean: 156.6327261428455 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789286778117,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3425715664922728,
            "unit": "iter/sec",
            "range": "stddev: 0.0163471210687972",
            "extra": "mean: 744.8392509999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2835899173356828,
            "unit": "iter/sec",
            "range": "stddev: 0.012171479725460047",
            "extra": "mean: 779.0650164000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8584147609251362,
            "unit": "iter/sec",
            "range": "stddev: 0.017329367145808752",
            "extra": "mean: 1.1649380293999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17425587902227144,
            "unit": "iter/sec",
            "range": "stddev: 0.05801960696981242",
            "extra": "mean: 5.738687300600006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.08657147115372,
            "unit": "iter/sec",
            "range": "stddev: 0.001063608249537103",
            "extra": "mean: 196.5960776666691 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.161362151603136,
            "unit": "iter/sec",
            "range": "stddev: 0.008765448442735383",
            "extra": "mean: 462.6711905999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7045605267345183,
            "unit": "iter/sec",
            "range": "stddev: 0.0033575489383562817",
            "extra": "mean: 586.6614791999979 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6837753010765978,
            "unit": "iter/sec",
            "range": "stddev: 0.022651099910324487",
            "extra": "mean: 1.4624687355999981 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2684566476972259,
            "unit": "iter/sec",
            "range": "stddev: 0.04080087007371915",
            "extra": "mean: 3.7249962277999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11153068592308889,
            "unit": "iter/sec",
            "range": "stddev: 0.057946602699644544",
            "extra": "mean: 8.966142292799992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07017300121977788,
            "unit": "iter/sec",
            "range": "stddev: 0.05938785986009956",
            "extra": "mean: 14.250494957000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.512648974859403,
            "unit": "iter/sec",
            "range": "stddev: 0.0002802858740923801",
            "extra": "mean: 42.53029937499756 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.251767532581535,
            "unit": "iter/sec",
            "range": "stddev: 0.0001832577543631102",
            "extra": "mean: 65.56617112500263 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.008520978016555,
            "unit": "iter/sec",
            "range": "stddev: 0.0007177908204022625",
            "extra": "mean: 166.43030849999718 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789375139173,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.7675648296707993,
            "unit": "iter/sec",
            "range": "stddev: 0.009343147340974835",
            "extra": "mean: 565.7501117999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.6434101441256843,
            "unit": "iter/sec",
            "range": "stddev: 0.014279037322043144",
            "extra": "mean: 608.4908283999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.0477988766301372,
            "unit": "iter/sec",
            "range": "stddev: 0.02290307102778095",
            "extra": "mean: 954.381630200001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1917897172467989,
            "unit": "iter/sec",
            "range": "stddev: 0.04400685381365232",
            "extra": "mean: 5.214043872399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.750749599618896,
            "unit": "iter/sec",
            "range": "stddev: 0.0025564394190778364",
            "extra": "mean: 148.13169785714666 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.864975809055327,
            "unit": "iter/sec",
            "range": "stddev: 0.010750059479526413",
            "extra": "mean: 349.0430868000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.320906684477016,
            "unit": "iter/sec",
            "range": "stddev: 0.007983305712064409",
            "extra": "mean: 430.8660949999961 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9042063121191233,
            "unit": "iter/sec",
            "range": "stddev: 0.02317516352544782",
            "extra": "mean: 1.105942290599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3686246687650321,
            "unit": "iter/sec",
            "range": "stddev: 0.017489040702356455",
            "extra": "mean: 2.712786432200005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1559223411719395,
            "unit": "iter/sec",
            "range": "stddev: 0.048223494168264415",
            "extra": "mean: 6.4134491085999965 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.09623567685077876,
            "unit": "iter/sec",
            "range": "stddev: 0.11804132826564913",
            "extra": "mean: 10.391156717800005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 33.82813046621446,
            "unit": "iter/sec",
            "range": "stddev: 0.00044886057110391756",
            "extra": "mean: 29.56119614705699 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 21.55498766610862,
            "unit": "iter/sec",
            "range": "stddev: 0.00044769339322092325",
            "extra": "mean: 46.39297481818196 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 7.845482638861698,
            "unit": "iter/sec",
            "range": "stddev: 0.0015008584086583664",
            "extra": "mean: 127.46188425000327 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789460958601,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3607515140173052,
            "unit": "iter/sec",
            "range": "stddev: 0.0110925113338448",
            "extra": "mean: 734.8880304000033 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2704000603490804,
            "unit": "iter/sec",
            "range": "stddev: 0.014868880020302337",
            "extra": "mean: 787.1536150000026 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8656573660416212,
            "unit": "iter/sec",
            "range": "stddev: 0.011357329113568354",
            "extra": "mean: 1.155191463999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17771682193150393,
            "unit": "iter/sec",
            "range": "stddev: 0.05624783699221094",
            "extra": "mean: 5.6269293426000075 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.175147908508943,
            "unit": "iter/sec",
            "range": "stddev: 0.0003696739992594847",
            "extra": "mean: 193.23119216666385 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1836682710184134,
            "unit": "iter/sec",
            "range": "stddev: 0.01122255219623026",
            "extra": "mean: 457.94501539999146 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.747850861544831,
            "unit": "iter/sec",
            "range": "stddev: 0.005577825771082953",
            "extra": "mean: 572.1311937999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.697749225597269,
            "unit": "iter/sec",
            "range": "stddev: 0.014312565851331793",
            "extra": "mean: 1.4331796629999929 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2791762597585272,
            "unit": "iter/sec",
            "range": "stddev: 0.016267786120130686",
            "extra": "mean: 3.58196646400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1170756049256519,
            "unit": "iter/sec",
            "range": "stddev: 0.03810813694197707",
            "extra": "mean: 8.541489071400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07301173670485368,
            "unit": "iter/sec",
            "range": "stddev: 0.024452999597637325",
            "extra": "mean: 13.696428069399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.974950021420614,
            "unit": "iter/sec",
            "range": "stddev: 0.00036125171474961603",
            "extra": "mean: 43.52566595651584 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.889399323308204,
            "unit": "iter/sec",
            "range": "stddev: 0.0003307512064384635",
            "extra": "mean: 67.16187659998998 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.996447524593106,
            "unit": "iter/sec",
            "range": "stddev: 0.0013231517965716227",
            "extra": "mean: 166.76540499999723 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789546983850,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.377530078535237,
            "unit": "iter/sec",
            "range": "stddev: 0.00829963604144342",
            "extra": "mean: 725.9369618000107 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2985275897750534,
            "unit": "iter/sec",
            "range": "stddev: 0.007835442554883462",
            "extra": "mean: 770.1030058000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8816682999657101,
            "unit": "iter/sec",
            "range": "stddev: 0.007928587133863938",
            "extra": "mean: 1.1342133998000066 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18016886110232105,
            "unit": "iter/sec",
            "range": "stddev: 0.05224682315952111",
            "extra": "mean: 5.550348677800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.209814476353095,
            "unit": "iter/sec",
            "range": "stddev: 0.0010599063682186023",
            "extra": "mean: 191.94541466666712 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.198108605445976,
            "unit": "iter/sec",
            "range": "stddev: 0.008033907005854496",
            "extra": "mean: 454.9365748000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7647425111408634,
            "unit": "iter/sec",
            "range": "stddev: 0.0013398051324729759",
            "extra": "mean: 566.6549050000071 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7031320256842145,
            "unit": "iter/sec",
            "range": "stddev: 0.010479798788111285",
            "extra": "mean: 1.4222080113999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2782221122475759,
            "unit": "iter/sec",
            "range": "stddev: 0.023862733002050697",
            "extra": "mean: 3.5942506219999872 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11526743291364472,
            "unit": "iter/sec",
            "range": "stddev: 0.02576278135937846",
            "extra": "mean: 8.675477320200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07207676577859108,
            "unit": "iter/sec",
            "range": "stddev: 0.08773792701737997",
            "extra": "mean: 13.874096446999976 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.14294273293659,
            "unit": "iter/sec",
            "range": "stddev: 0.00023375858900725435",
            "extra": "mean: 43.2097167391258 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.044722091334647,
            "unit": "iter/sec",
            "range": "stddev: 0.0004369916895211499",
            "extra": "mean: 66.46849266667232 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.986874525960849,
            "unit": "iter/sec",
            "range": "stddev: 0.0012555098199499614",
            "extra": "mean: 167.03206250000827 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789633770037,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3511679942027348,
            "unit": "iter/sec",
            "range": "stddev: 0.019593541216059284",
            "extra": "mean: 740.1004199999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2897653537501552,
            "unit": "iter/sec",
            "range": "stddev: 0.00950758025765849",
            "extra": "mean: 775.3348289999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.873806727065016,
            "unit": "iter/sec",
            "range": "stddev: 0.010933545123898712",
            "extra": "mean: 1.1444178317999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1797070016395545,
            "unit": "iter/sec",
            "range": "stddev: 0.018162239328639564",
            "extra": "mean: 5.564613459 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.164944410787879,
            "unit": "iter/sec",
            "range": "stddev: 0.0015617557075887835",
            "extra": "mean: 193.6129260000025 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.209383426395095,
            "unit": "iter/sec",
            "range": "stddev: 0.008728773848637373",
            "extra": "mean: 452.6149639999943 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.741023925168896,
            "unit": "iter/sec",
            "range": "stddev: 0.007895657687574446",
            "extra": "mean: 574.3746455999968 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7017175805084891,
            "unit": "iter/sec",
            "range": "stddev: 0.010348429572250344",
            "extra": "mean: 1.425074742000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27461040742494447,
            "unit": "iter/sec",
            "range": "stddev: 0.01915500299271232",
            "extra": "mean: 3.6415225824000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11332571718679152,
            "unit": "iter/sec",
            "range": "stddev: 0.057514143764855995",
            "extra": "mean: 8.8241224042 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07061419935829932,
            "unit": "iter/sec",
            "range": "stddev: 0.17493995612018715",
            "extra": "mean: 14.161457739200007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.47655352190245,
            "unit": "iter/sec",
            "range": "stddev: 0.0002609282553793548",
            "extra": "mean: 42.59569016666139 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.029734074408696,
            "unit": "iter/sec",
            "range": "stddev: 0.0005972128748077694",
            "extra": "mean: 66.53477666665518 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.947280492649047,
            "unit": "iter/sec",
            "range": "stddev: 0.0012565873972696588",
            "extra": "mean: 168.14407883334562 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789718595885,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5666685780441116,
            "unit": "iter/sec",
            "range": "stddev: 0.010686749105225248",
            "extra": "mean: 638.2970935999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.461706876796225,
            "unit": "iter/sec",
            "range": "stddev: 0.007274886400809617",
            "extra": "mean: 684.1316927999983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9241184173856702,
            "unit": "iter/sec",
            "range": "stddev: 0.00782734891367966",
            "extra": "mean: 1.0821124016000012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17386888693140315,
            "unit": "iter/sec",
            "range": "stddev: 0.005145520920414787",
            "extra": "mean: 5.751460296600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.159004367380904,
            "unit": "iter/sec",
            "range": "stddev: 0.0005523168844650484",
            "extra": "mean: 162.36390499999706 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.58473727465372,
            "unit": "iter/sec",
            "range": "stddev: 0.007982057892970542",
            "extra": "mean: 386.88651639999705 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.139588525255283,
            "unit": "iter/sec",
            "range": "stddev: 0.001807700477234607",
            "extra": "mean: 467.3795863999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8379443761603024,
            "unit": "iter/sec",
            "range": "stddev: 0.008157666614818235",
            "extra": "mean: 1.1933966363999986 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3434537987251641,
            "unit": "iter/sec",
            "range": "stddev: 0.01659586674731188",
            "extra": "mean: 2.9115997660000033 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.14010831339428792,
            "unit": "iter/sec",
            "range": "stddev: 0.019341332261810954",
            "extra": "mean: 7.137335221399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08827613708568498,
            "unit": "iter/sec",
            "range": "stddev: 0.08501113262962816",
            "extra": "mean: 11.328089708199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.19027564984396,
            "unit": "iter/sec",
            "range": "stddev: 0.00012125269754056621",
            "extra": "mean: 35.47322532142516 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.845689040689297,
            "unit": "iter/sec",
            "range": "stddev: 0.00015071987860254004",
            "extra": "mean: 56.03594222223288 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.561189601263528,
            "unit": "iter/sec",
            "range": "stddev: 0.0007715994197248108",
            "extra": "mean: 152.41138585713543 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789804504896,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3799553047214626,
            "unit": "iter/sec",
            "range": "stddev: 0.010185765935004143",
            "extra": "mean: 724.6611514000051 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3048954799403096,
            "unit": "iter/sec",
            "range": "stddev: 0.008241522109783392",
            "extra": "mean: 766.3449030000038 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.878401432593747,
            "unit": "iter/sec",
            "range": "stddev: 0.010094016765733843",
            "extra": "mean: 1.1384316588000047 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1778534023281539,
            "unit": "iter/sec",
            "range": "stddev: 0.016348125533330347",
            "extra": "mean: 5.6226082094000045 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.102325158147739,
            "unit": "iter/sec",
            "range": "stddev: 0.001321707884850326",
            "extra": "mean: 195.98907733332757 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.160198278032967,
            "unit": "iter/sec",
            "range": "stddev: 0.008738940971965406",
            "extra": "mean: 462.9204689999938 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7053680446355084,
            "unit": "iter/sec",
            "range": "stddev: 0.004468625957105707",
            "extra": "mean: 586.3836860000106 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6801574556728972,
            "unit": "iter/sec",
            "range": "stddev: 0.028654154841098057",
            "extra": "mean: 1.4702477957999804 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.26903630348894914,
            "unit": "iter/sec",
            "range": "stddev: 0.0367035414083771",
            "extra": "mean: 3.7169704870000033 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1121001982461357,
            "unit": "iter/sec",
            "range": "stddev: 0.04871204204053392",
            "extra": "mean: 8.920590825400007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06933364063445002,
            "unit": "iter/sec",
            "range": "stddev: 0.10855325886205629",
            "extra": "mean: 14.423012997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.97668312410685,
            "unit": "iter/sec",
            "range": "stddev: 0.0002744408718029127",
            "extra": "mean: 43.522382869562776 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.735797495435655,
            "unit": "iter/sec",
            "range": "stddev: 0.0007097422418512275",
            "extra": "mean: 67.86195320000463 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.920848387629165,
            "unit": "iter/sec",
            "range": "stddev: 0.0015390464070756016",
            "extra": "mean: 168.8947148333284 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789892559715,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.525370987689711,
            "unit": "iter/sec",
            "range": "stddev: 0.011738761982677093",
            "extra": "mean: 655.5782219999969 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.431202649252506,
            "unit": "iter/sec",
            "range": "stddev: 0.008554428977769138",
            "extra": "mean: 698.7130722000018 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9373946558229289,
            "unit": "iter/sec",
            "range": "stddev: 0.008352693155966357",
            "extra": "mean: 1.0667865383999982 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.19019189985506757,
            "unit": "iter/sec",
            "range": "stddev: 0.007146237399728521",
            "extra": "mean: 5.2578474728000115 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.402033256495909,
            "unit": "iter/sec",
            "range": "stddev: 0.0001483137164039203",
            "extra": "mean: 156.20037571428367 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.669277795491037,
            "unit": "iter/sec",
            "range": "stddev: 0.00920260965131597",
            "extra": "mean: 374.63316920000125 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.2962839542633517,
            "unit": "iter/sec",
            "range": "stddev: 0.003389683240648329",
            "extra": "mean: 435.48621159999357 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9045075154258693,
            "unit": "iter/sec",
            "range": "stddev: 0.015708721356777842",
            "extra": "mean: 1.1055740089999915 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3687574305862205,
            "unit": "iter/sec",
            "range": "stddev: 0.010770067288000356",
            "extra": "mean: 2.7118097618000037 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.15078488534204426,
            "unit": "iter/sec",
            "range": "stddev: 0.03757255367295126",
            "extra": "mean: 6.631964455399986 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.09546197962780544,
            "unit": "iter/sec",
            "range": "stddev: 0.18374907087971298",
            "extra": "mean: 10.475374635000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 35.29663346651305,
            "unit": "iter/sec",
            "range": "stddev: 0.00011425152218282113",
            "extra": "mean: 28.33131383333567 msec\nrounds: 36"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 22.244399953458082,
            "unit": "iter/sec",
            "range": "stddev: 0.00015719940302966358",
            "extra": "mean: 44.9551348695536 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 7.893450202798206,
            "unit": "iter/sec",
            "range": "stddev: 0.0007185021554100459",
            "extra": "mean: 126.68731344444318 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1789980107158,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.294358744277485,
            "unit": "iter/sec",
            "range": "stddev: 0.02879215428931446",
            "extra": "mean: 772.5833385999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2184410050897725,
            "unit": "iter/sec",
            "range": "stddev: 0.04020544130247534",
            "extra": "mean: 820.7209014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.814930719272025,
            "unit": "iter/sec",
            "range": "stddev: 0.019933082735549282",
            "extra": "mean: 1.2270981769999991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.15617630953584422,
            "unit": "iter/sec",
            "range": "stddev: 0.035482306905921586",
            "extra": "mean: 6.403019785599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.05792800945252,
            "unit": "iter/sec",
            "range": "stddev: 0.005967803255575379",
            "extra": "mean: 197.70941740000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1249437941210276,
            "unit": "iter/sec",
            "range": "stddev: 0.017445063609525274",
            "extra": "mean: 470.6006826000049 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6636491243575087,
            "unit": "iter/sec",
            "range": "stddev: 0.009379117306415765",
            "extra": "mean: 601.0882856000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.65787920587219,
            "unit": "iter/sec",
            "range": "stddev: 0.027646289410227516",
            "extra": "mean: 1.5200358835999992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2600794358852484,
            "unit": "iter/sec",
            "range": "stddev: 0.04074516402508346",
            "extra": "mean: 3.8449791180000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.10686904178623255,
            "unit": "iter/sec",
            "range": "stddev: 0.08602181409773722",
            "extra": "mean: 9.357246806799997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06624696825443384,
            "unit": "iter/sec",
            "range": "stddev: 0.1701462935859504",
            "extra": "mean: 15.095030404399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.2962259862347,
            "unit": "iter/sec",
            "range": "stddev: 0.0016137375721120791",
            "extra": "mean: 44.85063977273027 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.468443507758826,
            "unit": "iter/sec",
            "range": "stddev: 0.0019114738266318059",
            "extra": "mean: 69.11593492857345 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.702528366212849,
            "unit": "iter/sec",
            "range": "stddev: 0.004413323303028183",
            "extra": "mean: 175.3608111666646 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790065182666,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.031431632270187,
            "unit": "iter/sec",
            "range": "stddev: 0.009452358917287816",
            "extra": "mean: 492.2636746000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8657199054588047,
            "unit": "iter/sec",
            "range": "stddev: 0.009168285625566487",
            "extra": "mean: 535.986134400001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1920463519442277,
            "unit": "iter/sec",
            "range": "stddev: 0.00921263823633331",
            "extra": "mean: 838.8935533999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21560802312815502,
            "unit": "iter/sec",
            "range": "stddev: 0.06409741026096326",
            "extra": "mean: 4.6380463282 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.839580982706268,
            "unit": "iter/sec",
            "range": "stddev: 0.005959842268316739",
            "extra": "mean: 127.55783787500263 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.3353828082187813,
            "unit": "iter/sec",
            "range": "stddev: 0.007484035801685902",
            "extra": "mean: 299.8156606000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7195251945717613,
            "unit": "iter/sec",
            "range": "stddev: 0.002331709028379867",
            "extra": "mean: 367.71124680000185 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0577878350063767,
            "unit": "iter/sec",
            "range": "stddev: 0.01674740511255218",
            "extra": "mean: 945.3691627999973 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4171306212429714,
            "unit": "iter/sec",
            "range": "stddev: 0.06140791031172745",
            "extra": "mean: 2.397330593999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.16882167140233706,
            "unit": "iter/sec",
            "range": "stddev: 0.05932096866664925",
            "extra": "mean: 5.923410138599993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10315016655958598,
            "unit": "iter/sec",
            "range": "stddev: 0.23618630685178152",
            "extra": "mean: 9.694603831999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.314030725012884,
            "unit": "iter/sec",
            "range": "stddev: 0.00006826053927768597",
            "extra": "mean: 26.799570578947545 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 22.873429043603917,
            "unit": "iter/sec",
            "range": "stddev: 0.0034218719625510635",
            "extra": "mean: 43.71884941666101 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.197790772264103,
            "unit": "iter/sec",
            "range": "stddev: 0.0015138205128184881",
            "extra": "mean: 121.98408422221974 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790151710858,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.9601254517609878,
            "unit": "iter/sec",
            "range": "stddev: 0.015552395102298262",
            "extra": "mean: 510.171427600001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8678168189534163,
            "unit": "iter/sec",
            "range": "stddev: 0.011438558971916082",
            "extra": "mean: 535.3844069999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1568409249006157,
            "unit": "iter/sec",
            "range": "stddev: 0.019717204221047006",
            "extra": "mean: 864.4230839999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21355583210463494,
            "unit": "iter/sec",
            "range": "stddev: 0.07529350399275367",
            "extra": "mean: 4.682616204599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.693070068154409,
            "unit": "iter/sec",
            "range": "stddev: 0.007731573593736273",
            "extra": "mean: 129.98711712499755 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.324738385895016,
            "unit": "iter/sec",
            "range": "stddev: 0.00976947729163488",
            "extra": "mean: 300.7755450000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.6434476307131596,
            "unit": "iter/sec",
            "range": "stddev: 0.003624002095752271",
            "extra": "mean: 378.29385700000273 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0540125997328065,
            "unit": "iter/sec",
            "range": "stddev: 0.01231396451588081",
            "extra": "mean: 948.7552618000024 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4256643422584478,
            "unit": "iter/sec",
            "range": "stddev: 0.024915367244538876",
            "extra": "mean: 2.3492688974000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17153460394235556,
            "unit": "iter/sec",
            "range": "stddev: 0.08820288045724325",
            "extra": "mean: 5.829727512799991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10781234901328614,
            "unit": "iter/sec",
            "range": "stddev: 0.062008854344725445",
            "extra": "mean: 9.275375308600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.356394597043824,
            "unit": "iter/sec",
            "range": "stddev: 0.00014070322425889032",
            "extra": "mean: 26.769178631578495 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.58264642153022,
            "unit": "iter/sec",
            "range": "stddev: 0.00023581010135332266",
            "extra": "mean: 42.40406195833183 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.577032191617539,
            "unit": "iter/sec",
            "range": "stddev: 0.00044209660854963343",
            "extra": "mean: 116.59044499999835 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790237569978,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.824749501496675,
            "unit": "iter/sec",
            "range": "stddev: 0.01877276203814541",
            "extra": "mean: 354.0136920000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.728614591465393,
            "unit": "iter/sec",
            "range": "stddev: 0.013583873226218686",
            "extra": "mean: 366.4863491999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.9284288121971376,
            "unit": "iter/sec",
            "range": "stddev: 0.00883127503031846",
            "extra": "mean: 518.5568654000036 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.30990026432750284,
            "unit": "iter/sec",
            "range": "stddev: 0.05567392603325237",
            "extra": "mean: 3.2268446178000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 11.062539478306796,
            "unit": "iter/sec",
            "range": "stddev: 0.00646816651930327",
            "extra": "mean: 90.39515763636014 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.650328474184672,
            "unit": "iter/sec",
            "range": "stddev: 0.011014939897010075",
            "extra": "mean: 215.03857319999895 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.643077855346126,
            "unit": "iter/sec",
            "range": "stddev: 0.008631496906879203",
            "extra": "mean: 274.4931730000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.4423663081327938,
            "unit": "iter/sec",
            "range": "stddev: 0.015585981007453292",
            "extra": "mean: 693.3051572000068 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5549592299728914,
            "unit": "iter/sec",
            "range": "stddev: 0.020522915845545917",
            "extra": "mean: 1.8019341709999992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.2233417163815742,
            "unit": "iter/sec",
            "range": "stddev: 0.1759786971214954",
            "extra": "mean: 4.477443874800008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.14551482107149355,
            "unit": "iter/sec",
            "range": "stddev: 0.0730931999017787",
            "extra": "mean: 6.872152215400007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 51.16028948442401,
            "unit": "iter/sec",
            "range": "stddev: 0.00021182059784988019",
            "extra": "mean: 19.546410117645145 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 31.867847700390413,
            "unit": "iter/sec",
            "range": "stddev: 0.0010652164573663882",
            "extra": "mean: 31.379590156248582 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.055246900483539,
            "unit": "iter/sec",
            "range": "stddev: 0.0012941292027026999",
            "extra": "mean: 82.95143253846504 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790325357898,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.844616801622292,
            "unit": "iter/sec",
            "range": "stddev: 0.009972704318109598",
            "extra": "mean: 351.54119860000037 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.6443879338507976,
            "unit": "iter/sec",
            "range": "stddev: 0.007954385158970895",
            "extra": "mean: 378.15934159999927 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.8001259014535962,
            "unit": "iter/sec",
            "range": "stddev: 0.028850816543423766",
            "extra": "mean: 555.516699799999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3545075798986084,
            "unit": "iter/sec",
            "range": "stddev: 0.02906097806276127",
            "extra": "mean: 2.8208141565999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.806733140978105,
            "unit": "iter/sec",
            "range": "stddev: 0.005310534216695074",
            "extra": "mean: 92.5349027272724 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.693022543609615,
            "unit": "iter/sec",
            "range": "stddev: 0.00800937768522747",
            "extra": "mean: 213.08229199999857 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.8034613037505416,
            "unit": "iter/sec",
            "range": "stddev: 0.014058687639814882",
            "extra": "mean: 262.91841039999895 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.528896104419604,
            "unit": "iter/sec",
            "range": "stddev: 0.013180128932716759",
            "extra": "mean: 654.066680599999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.6116271544582864,
            "unit": "iter/sec",
            "range": "stddev: 0.03191305142247428",
            "extra": "mean: 1.6349830002000032 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.24213363226523946,
            "unit": "iter/sec",
            "range": "stddev: 0.05965234942738345",
            "extra": "mean: 4.129950848400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.15192981141321646,
            "unit": "iter/sec",
            "range": "stddev: 0.15131025249538835",
            "extra": "mean: 6.581986712799997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 47.12109846879089,
            "unit": "iter/sec",
            "range": "stddev: 0.003366958336433352",
            "extra": "mean: 21.221916137254677 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 32.05525444913466,
            "unit": "iter/sec",
            "range": "stddev: 0.0010297945582154317",
            "extra": "mean: 31.196133588232843 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.936388027975253,
            "unit": "iter/sec",
            "range": "stddev: 0.0010518236439260227",
            "extra": "mean: 83.77743733332939 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790411021718,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.021086554653017,
            "unit": "iter/sec",
            "range": "stddev: 0.008846763596957189",
            "extra": "mean: 494.7833618000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8824278407213406,
            "unit": "iter/sec",
            "range": "stddev: 0.009391157500768101",
            "extra": "mean: 531.2288621999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2151572588183912,
            "unit": "iter/sec",
            "range": "stddev: 0.010530038406123085",
            "extra": "mean: 822.9387536000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2233007425580996,
            "unit": "iter/sec",
            "range": "stddev: 0.0043671595149134676",
            "extra": "mean: 4.478265448399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.776124444119126,
            "unit": "iter/sec",
            "range": "stddev: 0.006643071821789189",
            "extra": "mean: 128.598764999996 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.318481306534188,
            "unit": "iter/sec",
            "range": "stddev: 0.008660562350117997",
            "extra": "mean: 301.34266480000065 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.6695993375775986,
            "unit": "iter/sec",
            "range": "stddev: 0.0019329453955887908",
            "extra": "mean: 374.5880461999974 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.054369198698426,
            "unit": "iter/sec",
            "range": "stddev: 0.010369454702661348",
            "extra": "mean: 948.4343826000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4251627550470579,
            "unit": "iter/sec",
            "range": "stddev: 0.01629546638782064",
            "extra": "mean: 2.3520404553999983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17359420602512224,
            "unit": "iter/sec",
            "range": "stddev: 0.024642939989673943",
            "extra": "mean: 5.760560924800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10820490373237959,
            "unit": "iter/sec",
            "range": "stddev: 0.019203580873176196",
            "extra": "mean: 9.241725333200003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.51000918812845,
            "unit": "iter/sec",
            "range": "stddev: 0.00008386702382886358",
            "extra": "mean: 26.659550921050965 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.815795869477835,
            "unit": "iter/sec",
            "range": "stddev: 0.0005209483803406026",
            "extra": "mean: 41.988939000001814 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.557664448380393,
            "unit": "iter/sec",
            "range": "stddev: 0.0005187021683874233",
            "extra": "mean: 116.85431299999829 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790499716309,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5754319389790656,
            "unit": "iter/sec",
            "range": "stddev: 0.00945540073670367",
            "extra": "mean: 634.746557599965 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4606199282927816,
            "unit": "iter/sec",
            "range": "stddev: 0.009730592784930797",
            "extra": "mean: 684.6408026000518 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9390085389323857,
            "unit": "iter/sec",
            "range": "stddev: 0.010492581391228856",
            "extra": "mean: 1.064953041999979 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17393281663879498,
            "unit": "iter/sec",
            "range": "stddev: 0.06480409403205419",
            "extra": "mean: 5.7493463241999505 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.1245892682000616,
            "unit": "iter/sec",
            "range": "stddev: 0.001592053825319854",
            "extra": "mean: 163.2762551428836 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.590379830083328,
            "unit": "iter/sec",
            "range": "stddev: 0.01029152493882285",
            "extra": "mean: 386.04377179999574 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.1244991090226413,
            "unit": "iter/sec",
            "range": "stddev: 0.002163512237131484",
            "extra": "mean: 470.699185400008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.830483416681629,
            "unit": "iter/sec",
            "range": "stddev: 0.02261388915747824",
            "extra": "mean: 1.2041179630000443 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3419020407722566,
            "unit": "iter/sec",
            "range": "stddev: 0.010946024402009733",
            "extra": "mean: 2.924814364200029 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13837287038347404,
            "unit": "iter/sec",
            "range": "stddev: 0.06765125454106528",
            "extra": "mean: 7.226850156599994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08773897928853178,
            "unit": "iter/sec",
            "range": "stddev: 0.12592003428497822",
            "extra": "mean: 11.397442825400049 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.262965535312,
            "unit": "iter/sec",
            "range": "stddev: 0.0017757215958925684",
            "extra": "mean: 35.38199127584794 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.118459696760898,
            "unit": "iter/sec",
            "range": "stddev: 0.00021936198526097643",
            "extra": "mean: 55.19232963157312 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.440075617563625,
            "unit": "iter/sec",
            "range": "stddev: 0.0008058177740977467",
            "extra": "mean: 155.2776798571683 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790587635642,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0381412661188323,
            "unit": "iter/sec",
            "range": "stddev: 0.022957939680725178",
            "extra": "mean: 490.6431249999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.988951697123807,
            "unit": "iter/sec",
            "range": "stddev: 0.012663474348287868",
            "extra": "mean: 502.77741860000157 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.3508028184380831,
            "unit": "iter/sec",
            "range": "stddev: 0.007579410293377782",
            "extra": "mean: 740.3004986000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.27887168354645325,
            "unit": "iter/sec",
            "range": "stddev: 0.1294652462236599",
            "extra": "mean: 3.585878592200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.793654084152497,
            "unit": "iter/sec",
            "range": "stddev: 0.0062031894954391945",
            "extra": "mean: 113.71836899999879 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.798548129721762,
            "unit": "iter/sec",
            "range": "stddev: 0.007976904887858634",
            "extra": "mean: 263.2584781999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.2007668320357943,
            "unit": "iter/sec",
            "range": "stddev: 0.0024819621310717774",
            "extra": "mean: 312.4251319999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2090604867834889,
            "unit": "iter/sec",
            "range": "stddev: 0.03660365259631742",
            "extra": "mean: 827.0884797999969 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.48657674382127963,
            "unit": "iter/sec",
            "range": "stddev: 0.05800624858391385",
            "extra": "mean: 2.0551742612 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.19845774429637134,
            "unit": "iter/sec",
            "range": "stddev: 0.09420684401805393",
            "extra": "mean: 5.038856022200008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12771435180029603,
            "unit": "iter/sec",
            "range": "stddev: 0.15623071209745848",
            "extra": "mean: 7.829973576999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 45.54426630904905,
            "unit": "iter/sec",
            "range": "stddev: 0.00042594601978420435",
            "extra": "mean: 21.956660652173316 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 29.117409957469057,
            "unit": "iter/sec",
            "range": "stddev: 0.0007528379851731192",
            "extra": "mean: 34.34371399999761 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.80880594992897,
            "unit": "iter/sec",
            "range": "stddev: 0.0016778732374540686",
            "extra": "mean: 92.51715727273015 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790674449548,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4682448068957654,
            "unit": "iter/sec",
            "range": "stddev: 0.01074569039866497",
            "extra": "mean: 681.0853308000105 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3814552123881703,
            "unit": "iter/sec",
            "range": "stddev: 0.009061702243044253",
            "extra": "mean: 723.8743543999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9753008757411326,
            "unit": "iter/sec",
            "range": "stddev: 0.012622803847486961",
            "extra": "mean: 1.0253246201999957 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.20617821614899667,
            "unit": "iter/sec",
            "range": "stddev: 0.028781556322954725",
            "extra": "mean: 4.8501729168 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.556657023894214,
            "unit": "iter/sec",
            "range": "stddev: 0.0028664812464801264",
            "extra": "mean: 179.96431949999683 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.37739085360195,
            "unit": "iter/sec",
            "range": "stddev: 0.008340648045682601",
            "extra": "mean: 420.62919460000217 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8862577507189564,
            "unit": "iter/sec",
            "range": "stddev: 0.004114379668846143",
            "extra": "mean: 530.1502403999905 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7544169855381274,
            "unit": "iter/sec",
            "range": "stddev: 0.022141626415838788",
            "extra": "mean: 1.325526889200006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.29584117456643905,
            "unit": "iter/sec",
            "range": "stddev: 0.01940500229863718",
            "extra": "mean: 3.380192096199994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12270432710923927,
            "unit": "iter/sec",
            "range": "stddev: 0.04092749266716301",
            "extra": "mean: 8.149671845799991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07746291673943682,
            "unit": "iter/sec",
            "range": "stddev: 0.07492539288066553",
            "extra": "mean: 12.909402874199987 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 26.062069947028572,
            "unit": "iter/sec",
            "range": "stddev: 0.0005920812027858825",
            "extra": "mean: 38.369937692305726 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 16.395420508298752,
            "unit": "iter/sec",
            "range": "stddev: 0.0008150338471716601",
            "extra": "mean: 60.992641176469796 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.572361096651003,
            "unit": "iter/sec",
            "range": "stddev: 0.0008948902592917488",
            "extra": "mean: 152.15232171427064 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790760373428,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3278994222971936,
            "unit": "iter/sec",
            "range": "stddev: 0.017949605063613393",
            "extra": "mean: 753.0690828000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2397015322161995,
            "unit": "iter/sec",
            "range": "stddev: 0.01305068680075929",
            "extra": "mean: 806.6457724000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8387950678720525,
            "unit": "iter/sec",
            "range": "stddev: 0.010901242876771983",
            "extra": "mean: 1.1921863137999964 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16859355039119486,
            "unit": "iter/sec",
            "range": "stddev: 0.016290057902712506",
            "extra": "mean: 5.931425002200006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 4.978667158027901,
            "unit": "iter/sec",
            "range": "stddev: 0.0016334152389565198",
            "extra": "mean: 200.85697000000096 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.100262897089731,
            "unit": "iter/sec",
            "range": "stddev: 0.012275392219743624",
            "extra": "mean: 476.13086979999935 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6446556842983067,
            "unit": "iter/sec",
            "range": "stddev: 0.006849573168917425",
            "extra": "mean: 608.0300025999975 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6646789062891526,
            "unit": "iter/sec",
            "range": "stddev: 0.015064230831116595",
            "extra": "mean: 1.5044858359999977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.26669858585039374,
            "unit": "iter/sec",
            "range": "stddev: 0.017585267326899294",
            "extra": "mean: 3.7495511901999974 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11115994468513159,
            "unit": "iter/sec",
            "range": "stddev: 0.04820411619805637",
            "extra": "mean: 8.996046218200007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06957019365651278,
            "unit": "iter/sec",
            "range": "stddev: 0.21049525468729885",
            "extra": "mean: 14.373971775000019 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.441609217946667,
            "unit": "iter/sec",
            "range": "stddev: 0.001770130375271572",
            "extra": "mean: 42.65918737500366 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.272108784254181,
            "unit": "iter/sec",
            "range": "stddev: 0.00038773994441465115",
            "extra": "mean: 65.47884212499966 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.908779988639963,
            "unit": "iter/sec",
            "range": "stddev: 0.0007419982032835006",
            "extra": "mean: 169.2396741666755 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790848324848,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5478692400434542,
            "unit": "iter/sec",
            "range": "stddev: 0.013794942197042016",
            "extra": "mean: 646.0494039999958 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4565291654913546,
            "unit": "iter/sec",
            "range": "stddev: 0.013517381534530854",
            "extra": "mean: 686.5636636000033 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9373018113397787,
            "unit": "iter/sec",
            "range": "stddev: 0.010167058017761887",
            "extra": "mean: 1.0668922090000024 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1734741823492595,
            "unit": "iter/sec",
            "range": "stddev: 0.03436833133826849",
            "extra": "mean: 5.76454655359999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.086680329356923,
            "unit": "iter/sec",
            "range": "stddev: 0.003283406860030788",
            "extra": "mean: 164.29316899999793 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5306547830357355,
            "unit": "iter/sec",
            "range": "stddev: 0.01664919553426917",
            "extra": "mean: 395.15464799999904 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.064104111053281,
            "unit": "iter/sec",
            "range": "stddev: 0.011664982003521512",
            "extra": "mean: 484.47168660001125 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8172044046721816,
            "unit": "iter/sec",
            "range": "stddev: 0.021893927389329246",
            "extra": "mean: 1.2236840554000026 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3349808864197295,
            "unit": "iter/sec",
            "range": "stddev: 0.020431724854866107",
            "extra": "mean: 2.985244951400017 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13629163952200127,
            "unit": "iter/sec",
            "range": "stddev: 0.056746036491488364",
            "extra": "mean: 7.3372072088000095 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08724472193119708,
            "unit": "iter/sec",
            "range": "stddev: 0.049984471810847884",
            "extra": "mean: 11.462011430199983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.577249377033652,
            "unit": "iter/sec",
            "range": "stddev: 0.0013611166982864865",
            "extra": "mean: 34.99287096551911 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.352397667410155,
            "unit": "iter/sec",
            "range": "stddev: 0.006834154996737693",
            "extra": "mean: 57.62892363158077 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.117558154149981,
            "unit": "iter/sec",
            "range": "stddev: 0.02965818752850237",
            "extra": "mean: 163.4639140000047 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1790933342544,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3677232575021048,
            "unit": "iter/sec",
            "range": "stddev: 0.013518607676729058",
            "extra": "mean: 731.1420600000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.294839768016122,
            "unit": "iter/sec",
            "range": "stddev: 0.016450545365942697",
            "extra": "mean: 772.296329400001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8579664153789525,
            "unit": "iter/sec",
            "range": "stddev: 0.02680105512319309",
            "extra": "mean: 1.1655467884000017 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17110265781578468,
            "unit": "iter/sec",
            "range": "stddev: 0.02868542820662024",
            "extra": "mean: 5.844444573599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.034610221548959,
            "unit": "iter/sec",
            "range": "stddev: 0.004456776386108266",
            "extra": "mean: 198.6251082000024 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1284535048341526,
            "unit": "iter/sec",
            "range": "stddev: 0.013385570385761086",
            "extra": "mean: 469.8246862000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6957119198158457,
            "unit": "iter/sec",
            "range": "stddev: 0.006909751353783066",
            "extra": "mean: 589.7228109999958 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6898227861252543,
            "unit": "iter/sec",
            "range": "stddev: 0.016448054023938848",
            "extra": "mean: 1.4496476777999987 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2800556419411179,
            "unit": "iter/sec",
            "range": "stddev: 0.052587092062543896",
            "extra": "mean: 3.570718993799994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11792865964599979,
            "unit": "iter/sec",
            "range": "stddev: 0.0958038035979475",
            "extra": "mean: 8.479702923800005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07537748003601875,
            "unit": "iter/sec",
            "range": "stddev: 0.11723335530123778",
            "extra": "mean: 13.266561836799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.710197651684922,
            "unit": "iter/sec",
            "range": "stddev: 0.0007616561582830788",
            "extra": "mean: 42.17594533333369 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.43459695796686,
            "unit": "iter/sec",
            "range": "stddev: 0.0002446065759705234",
            "extra": "mean: 64.78951168749703 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.071926012728035,
            "unit": "iter/sec",
            "range": "stddev: 0.0009442364550056317",
            "extra": "mean: 164.6923888571418 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791017892312,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.361468973722496,
            "unit": "iter/sec",
            "range": "stddev: 0.016178779438538834",
            "extra": "mean: 734.5007629999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.267018826525042,
            "unit": "iter/sec",
            "range": "stddev: 0.015983313272353725",
            "extra": "mean: 789.254255000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8646848065651397,
            "unit": "iter/sec",
            "range": "stddev: 0.012963194264313914",
            "extra": "mean: 1.1564907726000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16944074120766198,
            "unit": "iter/sec",
            "range": "stddev: 0.035678546482477196",
            "extra": "mean: 5.901768328399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.024286340043509,
            "unit": "iter/sec",
            "range": "stddev: 0.001177882882323953",
            "extra": "mean: 199.03324219999377 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1207285651519605,
            "unit": "iter/sec",
            "range": "stddev: 0.009698299905707593",
            "extra": "mean: 471.53606380001065 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6625200993651086,
            "unit": "iter/sec",
            "range": "stddev: 0.006421578358505093",
            "extra": "mean: 601.4964873999929 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6626918606787146,
            "unit": "iter/sec",
            "range": "stddev: 0.0295522907524892",
            "extra": "mean: 1.5089969551999958 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2703773972003338,
            "unit": "iter/sec",
            "range": "stddev: 0.07762056098250855",
            "extra": "mean: 3.6985340134000126 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11292751129068657,
            "unit": "iter/sec",
            "range": "stddev: 0.0927220886803757",
            "extra": "mean: 8.855238095399988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07001954580020653,
            "unit": "iter/sec",
            "range": "stddev: 0.13345125832074922",
            "extra": "mean: 14.281726460400012 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.220773086876306,
            "unit": "iter/sec",
            "range": "stddev: 0.0001685653709597307",
            "extra": "mean: 43.06488833333333 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.070027673027708,
            "unit": "iter/sec",
            "range": "stddev: 0.0003498693036367962",
            "extra": "mean: 66.35687881249197 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.902167884363673,
            "unit": "iter/sec",
            "range": "stddev: 0.0018538456719497368",
            "extra": "mean: 169.42927066667343 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791105896611,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 3.028147945126697,
            "unit": "iter/sec",
            "range": "stddev: 0.010142490522819056",
            "extra": "mean: 330.23485580000624 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.8627015987607987,
            "unit": "iter/sec",
            "range": "stddev: 0.007318990808717504",
            "extra": "mean: 349.3203763999986 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.955079009061565,
            "unit": "iter/sec",
            "range": "stddev: 0.01519700067141825",
            "extra": "mean: 511.48828019998973 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.35610926480572874,
            "unit": "iter/sec",
            "range": "stddev: 0.033909569051404756",
            "extra": "mean: 2.808126883600005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.953022061210833,
            "unit": "iter/sec",
            "range": "stddev: 0.006237735549403491",
            "extra": "mean: 91.29900354546098 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.833843507972764,
            "unit": "iter/sec",
            "range": "stddev: 0.007021251585646341",
            "extra": "mean: 206.87471539999933 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 4.170611512551942,
            "unit": "iter/sec",
            "range": "stddev: 0.0031959462432640494",
            "extra": "mean: 239.77299179997544 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.636861222711544,
            "unit": "iter/sec",
            "range": "stddev: 0.009906804066307364",
            "extra": "mean: 610.9253406000107 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.6556009720054898,
            "unit": "iter/sec",
            "range": "stddev: 0.007030158596417973",
            "extra": "mean: 1.525318055799994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.26378649473281857,
            "unit": "iter/sec",
            "range": "stddev: 0.045562203901176546",
            "extra": "mean: 3.7909446463999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1668491898640829,
            "unit": "iter/sec",
            "range": "stddev: 0.13785053700805427",
            "extra": "mean: 5.993436353000038 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 54.12173244074023,
            "unit": "iter/sec",
            "range": "stddev: 0.0005929001626211232",
            "extra": "mean: 18.476866037038537 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 34.36947847883108,
            "unit": "iter/sec",
            "range": "stddev: 0.00008408641287972254",
            "extra": "mean: 29.09558260000722 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.951727147784323,
            "unit": "iter/sec",
            "range": "stddev: 0.00040384508979835593",
            "extra": "mean: 77.20977971428867 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791194866540,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3708935684786234,
            "unit": "iter/sec",
            "range": "stddev: 0.008521395491516943",
            "extra": "mean: 729.4512302000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2843227233645411,
            "unit": "iter/sec",
            "range": "stddev: 0.006986960453283008",
            "extra": "mean: 778.6204991999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8633746037617784,
            "unit": "iter/sec",
            "range": "stddev: 0.029870337822801348",
            "extra": "mean: 1.1582457900000023 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17887614365411855,
            "unit": "iter/sec",
            "range": "stddev: 0.0764916778377554",
            "extra": "mean: 5.590460413399993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.294254684169845,
            "unit": "iter/sec",
            "range": "stddev: 0.000456735603190114",
            "extra": "mean: 188.88399966666944 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.211664489879397,
            "unit": "iter/sec",
            "range": "stddev: 0.010746838904766466",
            "extra": "mean: 452.1481465999983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.756380361929286,
            "unit": "iter/sec",
            "range": "stddev: 0.006131393256088792",
            "extra": "mean: 569.3527562000043 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6974250413706352,
            "unit": "iter/sec",
            "range": "stddev: 0.014580402427902393",
            "extra": "mean: 1.433845848200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2787484093950247,
            "unit": "iter/sec",
            "range": "stddev: 0.05270464366839072",
            "extra": "mean: 3.587464417000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11650005826195872,
            "unit": "iter/sec",
            "range": "stddev: 0.015108812258012444",
            "extra": "mean: 8.5836866944 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07075130496607678,
            "unit": "iter/sec",
            "range": "stddev: 0.19768923971732877",
            "extra": "mean: 14.13401492000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.980902066050785,
            "unit": "iter/sec",
            "range": "stddev: 0.00037802038986377214",
            "extra": "mean: 43.51439282608838 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.971755543618677,
            "unit": "iter/sec",
            "range": "stddev: 0.00040186030202965425",
            "extra": "mean: 66.79243440000087 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.921463528555635,
            "unit": "iter/sec",
            "range": "stddev: 0.001277806844380086",
            "extra": "mean: 168.87716950000708 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791280366074,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4002219022383091,
            "unit": "iter/sec",
            "range": "stddev: 0.008673262151194471",
            "extra": "mean: 714.172516799988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3255145542121256,
            "unit": "iter/sec",
            "range": "stddev: 0.00797811957726612",
            "extra": "mean: 754.4240059999879 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9101444810895235,
            "unit": "iter/sec",
            "range": "stddev: 0.007428226377199526",
            "extra": "mean: 1.0987266535999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18510625837212247,
            "unit": "iter/sec",
            "range": "stddev: 0.014021051846173877",
            "extra": "mean: 5.402302487199984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.269782422655682,
            "unit": "iter/sec",
            "range": "stddev: 0.0006660958949852707",
            "extra": "mean: 189.76115516664058 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.216434374244681,
            "unit": "iter/sec",
            "range": "stddev: 0.008019196553388234",
            "extra": "mean: 451.1750998000025 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7689157826699382,
            "unit": "iter/sec",
            "range": "stddev: 0.0035666971488134153",
            "extra": "mean: 565.3180382000073 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7055502533587354,
            "unit": "iter/sec",
            "range": "stddev: 0.008308006847898957",
            "extra": "mean: 1.4173334857999862 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2788693329079024,
            "unit": "iter/sec",
            "range": "stddev: 0.02227652849833887",
            "extra": "mean: 3.585908818200005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11587675776148852,
            "unit": "iter/sec",
            "range": "stddev: 0.03905644632188596",
            "extra": "mean: 8.6298583022 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07333296837636741,
            "unit": "iter/sec",
            "range": "stddev: 0.10315527309862635",
            "extra": "mean: 13.636431500599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.197224308896832,
            "unit": "iter/sec",
            "range": "stddev: 0.00021670992094412062",
            "extra": "mean: 43.108605869559575 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.808449443957166,
            "unit": "iter/sec",
            "range": "stddev: 0.0030202990982835525",
            "extra": "mean: 67.52901468749428 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.0139855112795635,
            "unit": "iter/sec",
            "range": "stddev: 0.0012713386824323534",
            "extra": "mean: 166.27908366663746 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791366948604,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.7587434670575264,
            "unit": "iter/sec",
            "range": "stddev: 0.018368210748410184",
            "extra": "mean: 362.48386700000026 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.6566199054310844,
            "unit": "iter/sec",
            "range": "stddev: 0.010682896216342923",
            "extra": "mean: 376.4181688000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.7982035375550423,
            "unit": "iter/sec",
            "range": "stddev: 0.029504934681031887",
            "extra": "mean: 556.1105731999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3273238401925273,
            "unit": "iter/sec",
            "range": "stddev: 0.08240344997538321",
            "extra": "mean: 3.055078418399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.65169618152281,
            "unit": "iter/sec",
            "range": "stddev: 0.006326003827206749",
            "extra": "mean: 93.88176145454383 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.315768610259288,
            "unit": "iter/sec",
            "range": "stddev: 0.022921904838477978",
            "extra": "mean: 231.70843720000107 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.5346000261066863,
            "unit": "iter/sec",
            "range": "stddev: 0.015271095403117121",
            "extra": "mean: 282.91744260000087 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.364412520241692,
            "unit": "iter/sec",
            "range": "stddev: 0.03729640626499501",
            "extra": "mean: 732.9161709999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.558499885535222,
            "unit": "iter/sec",
            "range": "stddev: 0.05292106179824682",
            "extra": "mean: 1.7905106624000098 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.23634120201794453,
            "unit": "iter/sec",
            "range": "stddev: 0.11949975329298927",
            "extra": "mean: 4.231170830399998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.131487560586485,
            "unit": "iter/sec",
            "range": "stddev: 0.20755554920785038",
            "extra": "mean: 7.605282169200007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 48.31307708485232,
            "unit": "iter/sec",
            "range": "stddev: 0.0004199487159347164",
            "extra": "mean: 20.698329734694788 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 30.624230161186173,
            "unit": "iter/sec",
            "range": "stddev: 0.0003394554089930053",
            "extra": "mean: 32.65388206451708 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.103434494649571,
            "unit": "iter/sec",
            "range": "stddev: 0.0056966382492667535",
            "extra": "mean: 90.06222358333105 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791454050327,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.8086974421592346,
            "unit": "iter/sec",
            "range": "stddev: 0.009184696881669861",
            "extra": "mean: 356.03692480000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.6707840969945096,
            "unit": "iter/sec",
            "range": "stddev: 0.012847058880937607",
            "extra": "mean: 374.4218789999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.9107005695796428,
            "unit": "iter/sec",
            "range": "stddev: 0.00440421409207316",
            "extra": "mean: 523.3682430000016 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3298537512137816,
            "unit": "iter/sec",
            "range": "stddev: 0.030788913215012773",
            "extra": "mean: 3.0316465898000047 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.782383034098098,
            "unit": "iter/sec",
            "range": "stddev: 0.004788582365705549",
            "extra": "mean: 92.74387645454722 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.437660767962615,
            "unit": "iter/sec",
            "range": "stddev: 0.007357583395568078",
            "extra": "mean: 225.34394859999907 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.6607832651995804,
            "unit": "iter/sec",
            "range": "stddev: 0.010242334200132097",
            "extra": "mean: 273.1655844000045 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.4736852442156825,
            "unit": "iter/sec",
            "range": "stddev: 0.010471316296423935",
            "extra": "mean: 678.5709526000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5784581794057928,
            "unit": "iter/sec",
            "range": "stddev: 0.021810550133909788",
            "extra": "mean: 1.7287334428000065 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.23927403078004725,
            "unit": "iter/sec",
            "range": "stddev: 0.05753243116397659",
            "extra": "mean: 4.179308538999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.14838805158256832,
            "unit": "iter/sec",
            "range": "stddev: 0.04792952793884516",
            "extra": "mean: 6.739087071599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 52.40921228250328,
            "unit": "iter/sec",
            "range": "stddev: 0.000336345820155615",
            "extra": "mean: 19.080614961538892 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 33.42820845525142,
            "unit": "iter/sec",
            "range": "stddev: 0.0004971699336646454",
            "extra": "mean: 29.914854735294814 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.479027566286007,
            "unit": "iter/sec",
            "range": "stddev: 0.001619620668138584",
            "extra": "mean: 80.13444915384692 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791540574755,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.8608967149232125,
            "unit": "iter/sec",
            "range": "stddev: 0.018221944578158733",
            "extra": "mean: 349.5407558000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.774188617311574,
            "unit": "iter/sec",
            "range": "stddev: 0.007417532054020634",
            "extra": "mean: 360.46575700000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.952313586443324,
            "unit": "iter/sec",
            "range": "stddev: 0.010588304777480559",
            "extra": "mean: 512.2127956000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3592286143778089,
            "unit": "iter/sec",
            "range": "stddev: 0.028237581812870307",
            "extra": "mean: 2.7837426084000017 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 11.32118731450088,
            "unit": "iter/sec",
            "range": "stddev: 0.004983857392537613",
            "extra": "mean: 88.32995800000039 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.754177814813549,
            "unit": "iter/sec",
            "range": "stddev: 0.007893595595277459",
            "extra": "mean: 210.3413121999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.936610812570672,
            "unit": "iter/sec",
            "range": "stddev: 0.004692497948665791",
            "extra": "mean: 254.0256193999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.5547380944425477,
            "unit": "iter/sec",
            "range": "stddev: 0.017331882536104057",
            "extra": "mean: 643.1951487999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.6323786439758226,
            "unit": "iter/sec",
            "range": "stddev: 0.027837911178863736",
            "extra": "mean: 1.5813310736000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.24338108816890308,
            "unit": "iter/sec",
            "range": "stddev: 0.029444786465289613",
            "extra": "mean: 4.108782681200003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.14860150823839646,
            "unit": "iter/sec",
            "range": "stddev: 0.2546029517230183",
            "extra": "mean: 6.729406799799994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 52.752768558355925,
            "unit": "iter/sec",
            "range": "stddev: 0.00032271224792427015",
            "extra": "mean: 18.956351056604444 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 33.50425360789969,
            "unit": "iter/sec",
            "range": "stddev: 0.0004227446766686399",
            "extra": "mean: 29.846956500001493 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.378508651142026,
            "unit": "iter/sec",
            "range": "stddev: 0.0013380418219570542",
            "extra": "mean: 80.78517599999749 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791624689620,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.9965230471273405,
            "unit": "iter/sec",
            "range": "stddev: 0.011018073131276323",
            "extra": "mean: 500.87075199999873 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8865563129324512,
            "unit": "iter/sec",
            "range": "stddev: 0.00935317893551603",
            "extra": "mean: 530.0663400000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2067613545044686,
            "unit": "iter/sec",
            "range": "stddev: 0.008302050451564713",
            "extra": "mean: 828.6642560000018 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22339093148501601,
            "unit": "iter/sec",
            "range": "stddev: 0.023238630609495898",
            "extra": "mean: 4.476457452200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.892062502499133,
            "unit": "iter/sec",
            "range": "stddev: 0.0009257927683108235",
            "extra": "mean: 126.709589499999 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.261698776261276,
            "unit": "iter/sec",
            "range": "stddev: 0.010309240884227812",
            "extra": "mean: 306.5887038000028 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.6720566295673573,
            "unit": "iter/sec",
            "range": "stddev: 0.002558686307135231",
            "extra": "mean: 374.2435654000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0519102853933966,
            "unit": "iter/sec",
            "range": "stddev: 0.01548576286913851",
            "extra": "mean: 950.6514138000057 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.41727471580092396,
            "unit": "iter/sec",
            "range": "stddev: 0.019940963228283873",
            "extra": "mean: 2.396502740599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.16929452512647697,
            "unit": "iter/sec",
            "range": "stddev: 0.037839887779379355",
            "extra": "mean: 5.906865560199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10611800357670362,
            "unit": "iter/sec",
            "range": "stddev: 0.03113692770434605",
            "extra": "mean: 9.423471666399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.32665658312031,
            "unit": "iter/sec",
            "range": "stddev: 0.00006475644832484571",
            "extra": "mean: 26.79050554054218 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.566646835658695,
            "unit": "iter/sec",
            "range": "stddev: 0.0001708788433649501",
            "extra": "mean: 42.43285041667022 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.475321301407853,
            "unit": "iter/sec",
            "range": "stddev: 0.0008945362452956471",
            "extra": "mean: 117.98962711111471 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791712015553,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3482551151815512,
            "unit": "iter/sec",
            "range": "stddev: 0.011212804198571756",
            "extra": "mean: 741.6993926000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.26693010898844,
            "unit": "iter/sec",
            "range": "stddev: 0.01150444635161747",
            "extra": "mean: 789.3095229999972 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8795036630839423,
            "unit": "iter/sec",
            "range": "stddev: 0.02348054777073848",
            "extra": "mean: 1.1370049290000026 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17578217283237454,
            "unit": "iter/sec",
            "range": "stddev: 0.06234247098465015",
            "extra": "mean: 5.688859023000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.024508345828948,
            "unit": "iter/sec",
            "range": "stddev: 0.0016496720694553926",
            "extra": "mean: 199.02444800000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.135925694159334,
            "unit": "iter/sec",
            "range": "stddev: 0.010637232073558408",
            "extra": "mean: 468.1810807999966 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.6509382048045063,
            "unit": "iter/sec",
            "range": "stddev: 0.009398517142764544",
            "extra": "mean: 605.7161903999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6596073691013953,
            "unit": "iter/sec",
            "range": "stddev: 0.013209405685417909",
            "extra": "mean: 1.5160534081999912 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2671478615303979,
            "unit": "iter/sec",
            "range": "stddev: 0.045524079920836104",
            "extra": "mean: 3.743245385800003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11219751153458639,
            "unit": "iter/sec",
            "range": "stddev: 0.1364897642614856",
            "extra": "mean: 8.912853648200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07060456693218471,
            "unit": "iter/sec",
            "range": "stddev: 0.05841896118797027",
            "extra": "mean: 14.163389755799994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.125695904348625,
            "unit": "iter/sec",
            "range": "stddev: 0.00029325953123142596",
            "extra": "mean: 43.24194195652106 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.954028564650809,
            "unit": "iter/sec",
            "range": "stddev: 0.00030157306773328314",
            "extra": "mean: 66.87161226666754 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.943051628938958,
            "unit": "iter/sec",
            "range": "stddev: 0.0020336355724815307",
            "extra": "mean: 168.26372416665927 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791800457859,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0309315258194465,
            "unit": "iter/sec",
            "range": "stddev: 0.008294712901441214",
            "extra": "mean: 492.38489199999833 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.857413917728508,
            "unit": "iter/sec",
            "range": "stddev: 0.014806371936423058",
            "extra": "mean: 538.3829583999955 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.197511221911792,
            "unit": "iter/sec",
            "range": "stddev: 0.016031238363100206",
            "extra": "mean: 835.0652433999983 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2214213398876385,
            "unit": "iter/sec",
            "range": "stddev: 0.06712288109766276",
            "extra": "mean: 4.516276527400004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.794164570365286,
            "unit": "iter/sec",
            "range": "stddev: 0.00573315698716681",
            "extra": "mean: 128.3011143749988 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.289044712717739,
            "unit": "iter/sec",
            "range": "stddev: 0.012710143947373983",
            "extra": "mean: 304.0396489999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.6418220492391216,
            "unit": "iter/sec",
            "range": "stddev: 0.008560772366868126",
            "extra": "mean: 378.5266309999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.046016390717013,
            "unit": "iter/sec",
            "range": "stddev: 0.014535557690785959",
            "extra": "mean: 956.0079639999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.42467528102400187,
            "unit": "iter/sec",
            "range": "stddev: 0.019132940029386307",
            "extra": "mean: 2.354740303199992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1715101167191729,
            "unit": "iter/sec",
            "range": "stddev: 0.047828291468393916",
            "extra": "mean: 5.830559847600005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10736049738381086,
            "unit": "iter/sec",
            "range": "stddev: 0.06770573567423224",
            "extra": "mean: 9.314412883400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.40576465377501,
            "unit": "iter/sec",
            "range": "stddev: 0.000571750674211494",
            "extra": "mean: 26.73384728947332 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.31853804157587,
            "unit": "iter/sec",
            "range": "stddev: 0.0017682576456315294",
            "extra": "mean: 42.88433512499997 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.562962223884119,
            "unit": "iter/sec",
            "range": "stddev: 0.0009321219420672528",
            "extra": "mean: 116.78201700000083 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791886372645,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3816385235124828,
            "unit": "iter/sec",
            "range": "stddev: 0.006022707272524259",
            "extra": "mean: 723.7783131999976 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2903392038770076,
            "unit": "iter/sec",
            "range": "stddev: 0.014987693012157653",
            "extra": "mean: 774.9900157999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8785083241124413,
            "unit": "iter/sec",
            "range": "stddev: 0.024247649733272626",
            "extra": "mean: 1.1382931413999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1838632960278782,
            "unit": "iter/sec",
            "range": "stddev: 0.06948920729918026",
            "extra": "mean: 5.438823417200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.208136441362685,
            "unit": "iter/sec",
            "range": "stddev: 0.0006407557771687888",
            "extra": "mean: 192.00725850000092 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1889862141054373,
            "unit": "iter/sec",
            "range": "stddev: 0.00720562992151584",
            "extra": "mean: 456.83247959999846 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.781695687635137,
            "unit": "iter/sec",
            "range": "stddev: 0.002402475808452114",
            "extra": "mean: 561.2630748000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7101249563298198,
            "unit": "iter/sec",
            "range": "stddev: 0.007005775392410074",
            "extra": "mean: 1.4082028677999971 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28067197621197626,
            "unit": "iter/sec",
            "range": "stddev: 0.017912475616019493",
            "extra": "mean: 3.5628779670000057 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11664984179960586,
            "unit": "iter/sec",
            "range": "stddev: 0.07657516041878511",
            "extra": "mean: 8.5726648624 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07374690026877602,
            "unit": "iter/sec",
            "range": "stddev: 0.07296834500465925",
            "extra": "mean: 13.559891959600014 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.409043769799123,
            "unit": "iter/sec",
            "range": "stddev: 0.00017095559916010684",
            "extra": "mean: 42.718532624990736 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.23943431993023,
            "unit": "iter/sec",
            "range": "stddev: 0.00023439357054513938",
            "extra": "mean: 65.61923356250787 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.082451560161965,
            "unit": "iter/sec",
            "range": "stddev: 0.0006139298441176709",
            "extra": "mean: 164.40739233332616 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1791966481148,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.58627106372046,
            "unit": "iter/sec",
            "range": "stddev: 0.01855166385995453",
            "extra": "mean: 386.65707319999854 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.4483956400827305,
            "unit": "iter/sec",
            "range": "stddev: 0.020857228568190535",
            "extra": "mean: 408.4307224 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.709328113622341,
            "unit": "iter/sec",
            "range": "stddev: 0.011216932946305611",
            "extra": "mean: 585.0251874000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2886087944053799,
            "unit": "iter/sec",
            "range": "stddev: 0.03624294490952748",
            "extra": "mean: 3.4648978803999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 9.647414625628796,
            "unit": "iter/sec",
            "range": "stddev: 0.010807267965256311",
            "extra": "mean: 103.65471359999958 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.099035669476377,
            "unit": "iter/sec",
            "range": "stddev: 0.016803524545973114",
            "extra": "mean: 243.9598189999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.081502244250981,
            "unit": "iter/sec",
            "range": "stddev: 0.007865282072512875",
            "extra": "mean: 324.5170442000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2769172479922937,
            "unit": "iter/sec",
            "range": "stddev: 0.02049425096886735",
            "extra": "mean: 783.136104999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5051629815273522,
            "unit": "iter/sec",
            "range": "stddev: 0.06390743949479726",
            "extra": "mean: 1.9795591453999974 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.22295647481208927,
            "unit": "iter/sec",
            "range": "stddev: 0.17038790531875006",
            "extra": "mean: 4.485180351199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.13182470422364032,
            "unit": "iter/sec",
            "range": "stddev: 0.34127197231521605",
            "extra": "mean: 7.5858315472000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 48.62563758618411,
            "unit": "iter/sec",
            "range": "stddev: 0.00020394528382516286",
            "extra": "mean: 20.565283040815647 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 30.66051406416644,
            "unit": "iter/sec",
            "range": "stddev: 0.0012448824503136946",
            "extra": "mean: 32.61523919355026 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.939561984933743,
            "unit": "iter/sec",
            "range": "stddev: 0.009074732046607725",
            "extra": "mean: 91.41133816666762 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792051516968,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3643441626902348,
            "unit": "iter/sec",
            "range": "stddev: 0.007325168514954558",
            "extra": "mean: 732.9528922000037 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2700057409872858,
            "unit": "iter/sec",
            "range": "stddev: 0.022955369136776656",
            "extra": "mean: 787.3980154000037 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8956238145425792,
            "unit": "iter/sec",
            "range": "stddev: 0.007632011080875241",
            "extra": "mean: 1.1165402078 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18304242123589937,
            "unit": "iter/sec",
            "range": "stddev: 0.04997077638427663",
            "extra": "mean: 5.463214446400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.229289798447606,
            "unit": "iter/sec",
            "range": "stddev: 0.0007888570898784282",
            "extra": "mean: 191.23055683333234 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.190823836453404,
            "unit": "iter/sec",
            "range": "stddev: 0.008389590191732363",
            "extra": "mean: 456.44929700000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7403812210387966,
            "unit": "iter/sec",
            "range": "stddev: 0.005292459954855557",
            "extra": "mean: 574.5867559999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7016912718633571,
            "unit": "iter/sec",
            "range": "stddev: 0.009728325854088497",
            "extra": "mean: 1.4251281726000058 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27665899715084685,
            "unit": "iter/sec",
            "range": "stddev: 0.02935538325707596",
            "extra": "mean: 3.6145580310000014 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11379418018395522,
            "unit": "iter/sec",
            "range": "stddev: 0.05561607173665556",
            "extra": "mean: 8.787795635799995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07273782260730963,
            "unit": "iter/sec",
            "range": "stddev: 0.05164178230818047",
            "extra": "mean: 13.7480057026 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.421349949950503,
            "unit": "iter/sec",
            "range": "stddev: 0.0003601050751136489",
            "extra": "mean: 42.69608720833418 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.782088693907252,
            "unit": "iter/sec",
            "range": "stddev: 0.00537736743003403",
            "extra": "mean: 67.64943849999838 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.982784931224387,
            "unit": "iter/sec",
            "range": "stddev: 0.0011948033108231879",
            "extra": "mean: 167.146238999995 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792137494838,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.047664355508182,
            "unit": "iter/sec",
            "range": "stddev: 0.006419510579772474",
            "extra": "mean: 488.3612869999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9021934624232653,
            "unit": "iter/sec",
            "range": "stddev: 0.0070843040740282736",
            "extra": "mean: 525.7088828000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2261612822625192,
            "unit": "iter/sec",
            "range": "stddev: 0.006082110709838636",
            "extra": "mean: 815.553397799998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.232735767770339,
            "unit": "iter/sec",
            "range": "stddev: 0.007066642738521263",
            "extra": "mean: 4.296718160600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.002371174600313,
            "unit": "iter/sec",
            "range": "stddev: 0.00017534205553681442",
            "extra": "mean: 124.96296137500096 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.36037581883993,
            "unit": "iter/sec",
            "range": "stddev: 0.006822010693241908",
            "extra": "mean: 297.58576239999854 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.693680448638799,
            "unit": "iter/sec",
            "range": "stddev: 0.010852633092977858",
            "extra": "mean: 371.23928360000207 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0757850061497367,
            "unit": "iter/sec",
            "range": "stddev: 0.008376828384427881",
            "extra": "mean: 929.5537624000048 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.43363171524432037,
            "unit": "iter/sec",
            "range": "stddev: 0.009549307681100664",
            "extra": "mean: 2.3061043850000034 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17744017885692367,
            "unit": "iter/sec",
            "range": "stddev: 0.01725739744370484",
            "extra": "mean: 5.6357021642000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.11050515198711965,
            "unit": "iter/sec",
            "range": "stddev: 0.018480110729714585",
            "extra": "mean: 9.049351835800007 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.07955890272995,
            "unit": "iter/sec",
            "range": "stddev: 0.00014135250241825291",
            "extra": "mean: 26.96903710810799 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.714247561730666,
            "unit": "iter/sec",
            "range": "stddev: 0.0002458347533517883",
            "extra": "mean: 42.16874254166806 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.52167262697209,
            "unit": "iter/sec",
            "range": "stddev: 0.0010280982293905574",
            "extra": "mean: 117.3478545555579 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792222635214,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4236742673184815,
            "unit": "iter/sec",
            "range": "stddev: 0.008627472079337709",
            "extra": "mean: 702.4078631999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3679268197212617,
            "unit": "iter/sec",
            "range": "stddev: 0.011998593041805786",
            "extra": "mean: 731.0332582000016 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9457922141443298,
            "unit": "iter/sec",
            "range": "stddev: 0.009067452316733967",
            "extra": "mean: 1.0573146882000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.19454640810186927,
            "unit": "iter/sec",
            "range": "stddev: 0.07724750999704591",
            "extra": "mean: 5.1401617215999975 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.448388775229603,
            "unit": "iter/sec",
            "range": "stddev: 0.0009504186457074584",
            "extra": "mean: 183.5404999999947 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.332110294314894,
            "unit": "iter/sec",
            "range": "stddev: 0.00968986663190243",
            "extra": "mean: 428.796186200006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8176839585114355,
            "unit": "iter/sec",
            "range": "stddev: 0.011018153405139206",
            "extra": "mean: 550.1506438000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7357934125573617,
            "unit": "iter/sec",
            "range": "stddev: 0.007269267588096836",
            "extra": "mean: 1.3590771308 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28834111829968706,
            "unit": "iter/sec",
            "range": "stddev: 0.028299869563365394",
            "extra": "mean: 3.4681144537999984 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11935304928937349,
            "unit": "iter/sec",
            "range": "stddev: 0.07744383445601254",
            "extra": "mean: 8.378503992599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07615028261386876,
            "unit": "iter/sec",
            "range": "stddev: 0.17841650951036175",
            "extra": "mean: 13.13192762619999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 25.234484777212632,
            "unit": "iter/sec",
            "range": "stddev: 0.00044948247539601077",
            "extra": "mean: 39.628310576922296 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 16.003920784547415,
            "unit": "iter/sec",
            "range": "stddev: 0.0009963056320194197",
            "extra": "mean: 62.48468818750652 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.464166451503538,
            "unit": "iter/sec",
            "range": "stddev: 0.0013682664250088993",
            "extra": "mean: 154.69898671427376 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792309828881,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.961625906892292,
            "unit": "iter/sec",
            "range": "stddev: 0.010399974327173322",
            "extra": "mean: 337.6523677999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.602917038732854,
            "unit": "iter/sec",
            "range": "stddev: 0.048036601668046075",
            "extra": "mean: 384.18435359999705 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.8779350559195682,
            "unit": "iter/sec",
            "range": "stddev: 0.015431635910007473",
            "extra": "mean: 532.4997777999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3261488908206083,
            "unit": "iter/sec",
            "range": "stddev: 0.051309916929908966",
            "extra": "mean: 3.0660843196000016 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 11.1777690026647,
            "unit": "iter/sec",
            "range": "stddev: 0.007046204383722251",
            "extra": "mean: 89.46329090908992 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.743728065469826,
            "unit": "iter/sec",
            "range": "stddev: 0.010046986181928027",
            "extra": "mean: 210.8046638000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.7808434402336237,
            "unit": "iter/sec",
            "range": "stddev: 0.00373420757300098",
            "extra": "mean: 264.4912479999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.497033235373473,
            "unit": "iter/sec",
            "range": "stddev: 0.01764862543380746",
            "extra": "mean: 667.9878418000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.550603195673175,
            "unit": "iter/sec",
            "range": "stddev: 0.08865415482135246",
            "extra": "mean: 1.816189967400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.2360681758752268,
            "unit": "iter/sec",
            "range": "stddev: 0.08367977462219013",
            "extra": "mean: 4.236064417799997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1475881666293501,
            "unit": "iter/sec",
            "range": "stddev: 0.2045012649537568",
            "extra": "mean: 6.775610964199993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 51.13461494190977,
            "unit": "iter/sec",
            "range": "stddev: 0.00008346974728077674",
            "extra": "mean: 19.556224313726148 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 32.621178216935895,
            "unit": "iter/sec",
            "range": "stddev: 0.00033478178081093314",
            "extra": "mean: 30.654931999998436 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.220110265475645,
            "unit": "iter/sec",
            "range": "stddev: 0.0011214000710260772",
            "extra": "mean: 81.83232215385225 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792398834615,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.1777176686856525,
            "unit": "iter/sec",
            "range": "stddev: 0.010211815547647999",
            "extra": "mean: 459.1963478000082 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.944802454916992,
            "unit": "iter/sec",
            "range": "stddev: 0.0381469864062189",
            "extra": "mean: 514.1910415999973 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.3280891569073032,
            "unit": "iter/sec",
            "range": "stddev: 0.0307683143962704",
            "extra": "mean: 752.9614971999933 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2942509835340882,
            "unit": "iter/sec",
            "range": "stddev: 0.01298933779312041",
            "extra": "mean: 3.39845932880001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.79192884051921,
            "unit": "iter/sec",
            "range": "stddev: 0.006411994247613502",
            "extra": "mean: 113.74068400000208 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.723527222032806,
            "unit": "iter/sec",
            "range": "stddev: 0.008896072394158527",
            "extra": "mean: 268.5625592000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.2291142354043445,
            "unit": "iter/sec",
            "range": "stddev: 0.0008172303837333372",
            "extra": "mean: 309.6824475999938 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.171977078104758,
            "unit": "iter/sec",
            "range": "stddev: 0.04502262620484798",
            "extra": "mean: 853.259008800012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5189821629358627,
            "unit": "iter/sec",
            "range": "stddev: 0.004907395234209987",
            "extra": "mean: 1.9268484958000045 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.21203625876222884,
            "unit": "iter/sec",
            "range": "stddev: 0.014498580238061486",
            "extra": "mean: 4.716174515800009 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1297233223501254,
            "unit": "iter/sec",
            "range": "stddev: 0.18883590112344126",
            "extra": "mean: 7.708714068400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 45.68511488877537,
            "unit": "iter/sec",
            "range": "stddev: 0.00041872577695015737",
            "extra": "mean: 21.88896760869689 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 29.366039824144345,
            "unit": "iter/sec",
            "range": "stddev: 0.00035050550164055975",
            "extra": "mean: 34.052940266661835 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.079249282921197,
            "unit": "iter/sec",
            "range": "stddev: 0.00023465811584839007",
            "extra": "mean: 90.25882299999448 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792484247565,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3702280548408028,
            "unit": "iter/sec",
            "range": "stddev: 0.02365742764320035",
            "extra": "mean: 729.8055214000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3232144043858227,
            "unit": "iter/sec",
            "range": "stddev: 0.00887745361552708",
            "extra": "mean: 755.735424800001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9109204900796606,
            "unit": "iter/sec",
            "range": "stddev: 0.007607087065219283",
            "extra": "mean: 1.0977906534000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18614242196275987,
            "unit": "iter/sec",
            "range": "stddev: 0.08463592642412059",
            "extra": "mean: 5.372230518199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.27478524265731,
            "unit": "iter/sec",
            "range": "stddev: 0.0003537107910845038",
            "extra": "mean: 189.58117800000215 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2276665342841517,
            "unit": "iter/sec",
            "range": "stddev: 0.008146511239315058",
            "extra": "mean: 448.9002212000031 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7816029721607232,
            "unit": "iter/sec",
            "range": "stddev: 0.0027608379631371372",
            "extra": "mean: 561.292283200001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.707393658613774,
            "unit": "iter/sec",
            "range": "stddev: 0.009466642041682266",
            "extra": "mean: 1.4136400401999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28186796963208355,
            "unit": "iter/sec",
            "range": "stddev: 0.027540689665183575",
            "extra": "mean: 3.5477603266000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11562299157349865,
            "unit": "iter/sec",
            "range": "stddev: 0.10713684132297349",
            "extra": "mean: 8.648798879800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07478169173071553,
            "unit": "iter/sec",
            "range": "stddev: 0.023104158193410055",
            "extra": "mean: 13.372256990400018 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.366311315148618,
            "unit": "iter/sec",
            "range": "stddev: 0.0005767851202066132",
            "extra": "mean: 42.79665654166346 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.135413636973112,
            "unit": "iter/sec",
            "range": "stddev: 0.00025929479362430546",
            "extra": "mean: 66.07021281249814 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.993606416252792,
            "unit": "iter/sec",
            "range": "stddev: 0.0012137278009823076",
            "extra": "mean: 166.84445566667705 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792570923222,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.537098588886201,
            "unit": "iter/sec",
            "range": "stddev: 0.01079533243148256",
            "extra": "mean: 650.5763567999963 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.431777877947762,
            "unit": "iter/sec",
            "range": "stddev: 0.021022188790683613",
            "extra": "mean: 698.4323583999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9078679798894225,
            "unit": "iter/sec",
            "range": "stddev: 0.028108776263344706",
            "extra": "mean: 1.1014817375999968 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16522673881370908,
            "unit": "iter/sec",
            "range": "stddev: 0.07435540231926549",
            "extra": "mean: 6.052289158400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.924863570092092,
            "unit": "iter/sec",
            "range": "stddev: 0.0018610249981068242",
            "extra": "mean: 168.78025766666838 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.4915174072419632,
            "unit": "iter/sec",
            "range": "stddev: 0.01067358074941982",
            "extra": "mean: 401.3618356000052 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.015548562399291,
            "unit": "iter/sec",
            "range": "stddev: 0.011532370271631736",
            "extra": "mean: 496.1428460000036 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7975552238566276,
            "unit": "iter/sec",
            "range": "stddev: 0.01745531284249788",
            "extra": "mean: 1.2538316721999991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3262565261454244,
            "unit": "iter/sec",
            "range": "stddev: 0.05526737070325486",
            "extra": "mean: 3.06507278740001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1352818952311745,
            "unit": "iter/sec",
            "range": "stddev: 0.12021259166653757",
            "extra": "mean: 7.391972135599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08572713130522712,
            "unit": "iter/sec",
            "range": "stddev: 0.0878321681754494",
            "extra": "mean: 11.664918500999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.643062783187368,
            "unit": "iter/sec",
            "range": "stddev: 0.00011872934844437854",
            "extra": "mean: 34.912467551723225 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.133990380872184,
            "unit": "iter/sec",
            "range": "stddev: 0.0002023417310718047",
            "extra": "mean: 55.14506068420575 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.440481068899093,
            "unit": "iter/sec",
            "range": "stddev: 0.002470375251183843",
            "extra": "mean: 155.2679045714415 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792657379505,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0238259016689017,
            "unit": "iter/sec",
            "range": "stddev: 0.009915903929541059",
            "extra": "mean: 494.11364839997987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.887169227947016,
            "unit": "iter/sec",
            "range": "stddev: 0.010823391369182127",
            "extra": "mean: 529.8941849999665 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2127998899414434,
            "unit": "iter/sec",
            "range": "stddev: 0.011337087753745893",
            "extra": "mean: 824.5383333999825 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2175415474407758,
            "unit": "iter/sec",
            "range": "stddev: 0.03677051705253821",
            "extra": "mean: 4.596823051799992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.943101088653621,
            "unit": "iter/sec",
            "range": "stddev: 0.0005350575363110736",
            "extra": "mean: 125.8954140000128 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.2553508969328413,
            "unit": "iter/sec",
            "range": "stddev: 0.011435162673372672",
            "extra": "mean: 307.1865465999963 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.614280593910808,
            "unit": "iter/sec",
            "range": "stddev: 0.011071166034863614",
            "extra": "mean: 382.51441040001737 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0154365737806599,
            "unit": "iter/sec",
            "range": "stddev: 0.02933731134535429",
            "extra": "mean: 984.7980915999642 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4182140947488024,
            "unit": "iter/sec",
            "range": "stddev: 0.021355267849606403",
            "extra": "mean: 2.3911197937999757 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1716079833604834,
            "unit": "iter/sec",
            "range": "stddev: 0.041119917025876744",
            "extra": "mean: 5.827234726599977 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10762497272916348,
            "unit": "iter/sec",
            "range": "stddev: 0.062339753410337054",
            "extra": "mean: 9.291523841000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.75774682498444,
            "unit": "iter/sec",
            "range": "stddev: 0.00007035055832535378",
            "extra": "mean: 26.484631210522775 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.784676962674435,
            "unit": "iter/sec",
            "range": "stddev: 0.0001241598932259349",
            "extra": "mean: 42.04387562502158 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.57276462454957,
            "unit": "iter/sec",
            "range": "stddev: 0.0004125706512177744",
            "extra": "mean: 116.64848433331878 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792743641181,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.41303280301307,
            "unit": "iter/sec",
            "range": "stddev: 0.010099419124644852",
            "extra": "mean: 707.6976541999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.316395736276352,
            "unit": "iter/sec",
            "range": "stddev: 0.01748820684311754",
            "extra": "mean: 759.6499840000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9089578622843643,
            "unit": "iter/sec",
            "range": "stddev: 0.023724756158915637",
            "extra": "mean: 1.1001610102000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.189279472267432,
            "unit": "iter/sec",
            "range": "stddev: 0.019058587558438683",
            "extra": "mean: 5.283193090200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.333481945474145,
            "unit": "iter/sec",
            "range": "stddev: 0.0005910412029341553",
            "extra": "mean: 187.49477550000412 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.242670290892417,
            "unit": "iter/sec",
            "range": "stddev: 0.007610854716887496",
            "extra": "mean: 445.89702020000175 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7826270920072231,
            "unit": "iter/sec",
            "range": "stddev: 0.006217666034303387",
            "extra": "mean: 560.9698206000047 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7142015557332227,
            "unit": "iter/sec",
            "range": "stddev: 0.01246409541099834",
            "extra": "mean: 1.400164970199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2752306934447447,
            "unit": "iter/sec",
            "range": "stddev: 0.02186500466652933",
            "extra": "mean: 3.6333157013999964 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11537437440369512,
            "unit": "iter/sec",
            "range": "stddev: 0.0159202827092685",
            "extra": "mean: 8.667435946400008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07310486605632767,
            "unit": "iter/sec",
            "range": "stddev: 0.09918019446502377",
            "extra": "mean: 13.67897999060001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.04298146967342,
            "unit": "iter/sec",
            "range": "stddev: 0.00026264399469642274",
            "extra": "mean: 41.59217945833168 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.47540739754701,
            "unit": "iter/sec",
            "range": "stddev: 0.00023611581282486076",
            "extra": "mean: 64.61865425000113 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.1569870291414786,
            "unit": "iter/sec",
            "range": "stddev: 0.0010971734496299176",
            "extra": "mean: 162.41710357142634 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792828734421,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3715777090451062,
            "unit": "iter/sec",
            "range": "stddev: 0.012173885791101364",
            "extra": "mean: 729.0873812000058 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2966155669417088,
            "unit": "iter/sec",
            "range": "stddev: 0.010193050106042519",
            "extra": "mean: 771.238619600004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8976509211288284,
            "unit": "iter/sec",
            "range": "stddev: 0.006354007811109399",
            "extra": "mean: 1.1140187978 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17942221942604578,
            "unit": "iter/sec",
            "range": "stddev: 0.03076954691534956",
            "extra": "mean: 5.573445714799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.165214325906888,
            "unit": "iter/sec",
            "range": "stddev: 0.0023658839949383895",
            "extra": "mean: 193.60280849999847 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.187836768654429,
            "unit": "iter/sec",
            "range": "stddev: 0.009601619468615662",
            "extra": "mean: 457.0724901999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7239150139618622,
            "unit": "iter/sec",
            "range": "stddev: 0.007957949136876584",
            "extra": "mean: 580.0749989999929 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6965499283572741,
            "unit": "iter/sec",
            "range": "stddev: 0.006837610862672578",
            "extra": "mean: 1.435647265600005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2708966048484787,
            "unit": "iter/sec",
            "range": "stddev: 0.02959155184533502",
            "extra": "mean: 3.6914453046000064 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11409271734255892,
            "unit": "iter/sec",
            "range": "stddev: 0.041949642910520606",
            "extra": "mean: 8.764801323800004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0704629764799097,
            "unit": "iter/sec",
            "range": "stddev: 0.06278697769089653",
            "extra": "mean: 14.191850102799993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.513013512458443,
            "unit": "iter/sec",
            "range": "stddev: 0.0004844409872452236",
            "extra": "mean: 42.52964000000029 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.22773385290298,
            "unit": "iter/sec",
            "range": "stddev: 0.0004111732192127608",
            "extra": "mean: 65.66965312500272 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.99322895181575,
            "unit": "iter/sec",
            "range": "stddev: 0.000544208068507788",
            "extra": "mean: 166.8549638333161 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1792915958691,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3976098802026877,
            "unit": "iter/sec",
            "range": "stddev: 0.008859927182941206",
            "extra": "mean: 715.5072485999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.29871827345513,
            "unit": "iter/sec",
            "range": "stddev: 0.009251261184523617",
            "extra": "mean: 769.9899357999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8965864096529029,
            "unit": "iter/sec",
            "range": "stddev: 0.008425455750398528",
            "extra": "mean: 1.1153414654000073 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18736984756618208,
            "unit": "iter/sec",
            "range": "stddev: 0.04699006652064632",
            "extra": "mean: 5.337038018599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.232183382879163,
            "unit": "iter/sec",
            "range": "stddev: 0.0008426615740467895",
            "extra": "mean: 191.12479949999775 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.22647635157672,
            "unit": "iter/sec",
            "range": "stddev: 0.007772752906419033",
            "extra": "mean: 449.14018480000095 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7751441694698296,
            "unit": "iter/sec",
            "range": "stddev: 0.0020934663301314218",
            "extra": "mean: 563.3345263999956 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7030250909403267,
            "unit": "iter/sec",
            "range": "stddev: 0.009333148871228497",
            "extra": "mean: 1.4224243386000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2769032580929568,
            "unit": "iter/sec",
            "range": "stddev: 0.0360932860697922",
            "extra": "mean: 3.6113695696000034 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11576858930367029,
            "unit": "iter/sec",
            "range": "stddev: 0.05841842470731276",
            "extra": "mean: 8.637921616 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07262520247679137,
            "unit": "iter/sec",
            "range": "stddev: 0.0776756066380314",
            "extra": "mean: 13.769324778399994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.652361213694217,
            "unit": "iter/sec",
            "range": "stddev: 0.00047817828877138127",
            "extra": "mean: 42.27907695833011 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.30751956277604,
            "unit": "iter/sec",
            "range": "stddev: 0.0005699109325988038",
            "extra": "mean: 65.32737037499814 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.092218137450895,
            "unit": "iter/sec",
            "range": "stddev: 0.0018146654200872424",
            "extra": "mean: 164.14382699999967 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793003764682,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.8006271455569363,
            "unit": "iter/sec",
            "range": "stddev: 0.008702779087123367",
            "extra": "mean: 357.06288200000245 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.588392449004666,
            "unit": "iter/sec",
            "range": "stddev: 0.010310279902705645",
            "extra": "mean: 386.3401782000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.7477804335911236,
            "unit": "iter/sec",
            "range": "stddev: 0.004149136912530176",
            "extra": "mean: 572.1542482000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.33385257421976045,
            "unit": "iter/sec",
            "range": "stddev: 0.13290403958467062",
            "extra": "mean: 2.9953341002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.303006822392597,
            "unit": "iter/sec",
            "range": "stddev: 0.00844110266899089",
            "extra": "mean: 97.05904472727282 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.416536160084156,
            "unit": "iter/sec",
            "range": "stddev: 0.013056407681165208",
            "extra": "mean: 226.42178480000155 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.449528447701927,
            "unit": "iter/sec",
            "range": "stddev: 0.015287951745801625",
            "extra": "mean: 289.89469580000105 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.3696210785779699,
            "unit": "iter/sec",
            "range": "stddev: 0.04917242723058537",
            "extra": "mean: 730.1289499999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5658703206803734,
            "unit": "iter/sec",
            "range": "stddev: 0.0415811695293236",
            "extra": "mean: 1.7671893425999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.2305140743998258,
            "unit": "iter/sec",
            "range": "stddev: 0.07560920692637217",
            "extra": "mean: 4.338129906400004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.13887789960799762,
            "unit": "iter/sec",
            "range": "stddev: 0.24673117433638928",
            "extra": "mean: 7.2005697294000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 48.92114029594928,
            "unit": "iter/sec",
            "range": "stddev: 0.0007199757448944554",
            "extra": "mean: 20.441060734694304 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 31.40951746737943,
            "unit": "iter/sec",
            "range": "stddev: 0.0005920567280527881",
            "extra": "mean: 31.837483687501944 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.503989276413147,
            "unit": "iter/sec",
            "range": "stddev: 0.0020496012061242165",
            "extra": "mean: 86.92636753846071 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793090706762,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4043678579461274,
            "unit": "iter/sec",
            "range": "stddev: 0.0072659156917598946",
            "extra": "mean: 712.0641463999959 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.317577286676422,
            "unit": "iter/sec",
            "range": "stddev: 0.008316502836332527",
            "extra": "mean: 758.9687604000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9086608707952288,
            "unit": "iter/sec",
            "range": "stddev: 0.0077214342507586076",
            "extra": "mean: 1.100520592600003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17989364069487795,
            "unit": "iter/sec",
            "range": "stddev: 0.07720813574871305",
            "extra": "mean: 5.558840190999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.32478726276837,
            "unit": "iter/sec",
            "range": "stddev: 0.0008281698862136874",
            "extra": "mean: 187.8009299999898 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.242610145889191,
            "unit": "iter/sec",
            "range": "stddev: 0.00786603587145864",
            "extra": "mean: 445.9089788000142 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8030385849110429,
            "unit": "iter/sec",
            "range": "stddev: 0.003001357615695825",
            "extra": "mean: 554.6193012000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7191561263109086,
            "unit": "iter/sec",
            "range": "stddev: 0.00475940953302567",
            "extra": "mean: 1.3905186418000084 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.28312314426726254,
            "unit": "iter/sec",
            "range": "stddev: 0.023370084608193096",
            "extra": "mean: 3.5320319806000042 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11876634877015993,
            "unit": "iter/sec",
            "range": "stddev: 0.052407490220116565",
            "extra": "mean: 8.419893432400022 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07570833929336637,
            "unit": "iter/sec",
            "range": "stddev: 0.04685181950986667",
            "extra": "mean: 13.208584540799995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.54128520425606,
            "unit": "iter/sec",
            "range": "stddev: 0.0002975121500593725",
            "extra": "mean: 42.47856441666187 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.164415876236454,
            "unit": "iter/sec",
            "range": "stddev: 0.00020505702125365563",
            "extra": "mean: 65.943852249994 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.067894537082903,
            "unit": "iter/sec",
            "range": "stddev: 0.0006135081498738069",
            "extra": "mean: 164.80180957145356 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793179416110,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0579403270353835,
            "unit": "iter/sec",
            "range": "stddev: 0.006979530034077703",
            "extra": "mean: 485.92273879999937 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9120395000378005,
            "unit": "iter/sec",
            "range": "stddev: 0.006677603721170393",
            "extra": "mean: 523.0017476 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.229252846848673,
            "unit": "iter/sec",
            "range": "stddev: 0.0070589034810696035",
            "extra": "mean: 813.5022851999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22998803523262826,
            "unit": "iter/sec",
            "range": "stddev: 0.008539660251122783",
            "extra": "mean: 4.348052275800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.987732982850945,
            "unit": "iter/sec",
            "range": "stddev: 0.0001763502539725473",
            "extra": "mean: 125.19196649999742 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.3527603376107105,
            "unit": "iter/sec",
            "range": "stddev: 0.006677633948616931",
            "extra": "mean: 298.2617005999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7353980970154677,
            "unit": "iter/sec",
            "range": "stddev: 0.0008761016206439914",
            "extra": "mean: 365.57750080000346 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0771707356436386,
            "unit": "iter/sec",
            "range": "stddev: 0.006996945905589918",
            "extra": "mean: 928.3579352000061 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4341343527492357,
            "unit": "iter/sec",
            "range": "stddev: 0.010100483555908838",
            "extra": "mean: 2.3034343946000035 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1775678608660305,
            "unit": "iter/sec",
            "range": "stddev: 0.011350182114976003",
            "extra": "mean: 5.631649754199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.11202135723094138,
            "unit": "iter/sec",
            "range": "stddev: 0.07324979943965246",
            "extra": "mean: 8.926869167799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 36.52839763835295,
            "unit": "iter/sec",
            "range": "stddev: 0.00007773062261127348",
            "extra": "mean: 27.375961297301778 msec\nrounds: 37"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.203946903968124,
            "unit": "iter/sec",
            "range": "stddev: 0.00013006466059738798",
            "extra": "mean: 43.096116541664266 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.375462132756976,
            "unit": "iter/sec",
            "range": "stddev: 0.0005693336706168987",
            "extra": "mean: 119.39639677778915 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793266099173,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.746351617981429,
            "unit": "iter/sec",
            "range": "stddev: 0.023744504291897575",
            "extra": "mean: 364.1194351999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.610683417901692,
            "unit": "iter/sec",
            "range": "stddev: 0.0150824485465228",
            "extra": "mean: 383.04146460000084 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.7725012712095498,
            "unit": "iter/sec",
            "range": "stddev: 0.019307852721065718",
            "extra": "mean: 564.1744896000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.29712239660326567,
            "unit": "iter/sec",
            "range": "stddev: 0.051261123620029325",
            "extra": "mean: 3.3656163636 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.073581214785646,
            "unit": "iter/sec",
            "range": "stddev: 0.00849608554282415",
            "extra": "mean: 99.26956250000103 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.38168385725241,
            "unit": "iter/sec",
            "range": "stddev: 0.012784762553983737",
            "extra": "mean: 228.22276380000233 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.332884915887172,
            "unit": "iter/sec",
            "range": "stddev: 0.01439239473837901",
            "extra": "mean: 300.04036299999655 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.336888239303324,
            "unit": "iter/sec",
            "range": "stddev: 0.013652397971445046",
            "extra": "mean: 748.0056826000038 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5348669120732887,
            "unit": "iter/sec",
            "range": "stddev: 0.061351299598060786",
            "extra": "mean: 1.8696239708000064 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.21773568311312427,
            "unit": "iter/sec",
            "range": "stddev: 0.10884894953907767",
            "extra": "mean: 4.592724470799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1349332292380681,
            "unit": "iter/sec",
            "range": "stddev: 0.1700279897609123",
            "extra": "mean: 7.411072911000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 52.16372278172515,
            "unit": "iter/sec",
            "range": "stddev: 0.0003513504760358482",
            "extra": "mean: 19.17041090384631 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 33.58623867012537,
            "unit": "iter/sec",
            "range": "stddev: 0.0003403531713398868",
            "extra": "mean: 29.774099142857885 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.964191605236588,
            "unit": "iter/sec",
            "range": "stddev: 0.0012469987082686508",
            "extra": "mean: 83.58274699999886 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793353286882,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.8672545399414493,
            "unit": "iter/sec",
            "range": "stddev: 0.0044451232355091404",
            "extra": "mean: 348.76568720000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.721098265387921,
            "unit": "iter/sec",
            "range": "stddev: 0.008047865480329297",
            "extra": "mean: 367.49867239999855 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.8326665931603607,
            "unit": "iter/sec",
            "range": "stddev: 0.013862087182713928",
            "extra": "mean: 545.6529866000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3254814165802268,
            "unit": "iter/sec",
            "range": "stddev: 0.11963204004033427",
            "extra": "mean: 3.072372028199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.482060719697992,
            "unit": "iter/sec",
            "range": "stddev: 0.005681377619712745",
            "extra": "mean: 95.40108827272772 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.400583755741601,
            "unit": "iter/sec",
            "range": "stddev: 0.01283219688642441",
            "extra": "mean: 227.24257860000137 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.878351415418975,
            "unit": "iter/sec",
            "range": "stddev: 0.003918796383048",
            "extra": "mean: 257.8415137999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.5292392859087902,
            "unit": "iter/sec",
            "range": "stddev: 0.01439291104269339",
            "extra": "mean: 653.9198993999975 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.567725445695385,
            "unit": "iter/sec",
            "range": "stddev: 0.061138630055151695",
            "extra": "mean: 1.761414795799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.23581570711266178,
            "unit": "iter/sec",
            "range": "stddev: 0.08747032330723785",
            "extra": "mean: 4.2405996286 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.15007849196527592,
            "unit": "iter/sec",
            "range": "stddev: 0.27062671069097677",
            "extra": "mean: 6.663179959399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 49.934513681633156,
            "unit": "iter/sec",
            "range": "stddev: 0.00029464711032393183",
            "extra": "mean: 20.026228880002463 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 31.113014864635215,
            "unit": "iter/sec",
            "range": "stddev: 0.0006637205772045284",
            "extra": "mean: 32.14089037500045 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.568360265900273,
            "unit": "iter/sec",
            "range": "stddev: 0.002674273183388362",
            "extra": "mean: 86.44267441667353 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793438618782,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3766677788077293,
            "unit": "iter/sec",
            "range": "stddev: 0.007730741045671526",
            "extra": "mean: 726.3916650000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.288769523903308,
            "unit": "iter/sec",
            "range": "stddev: 0.01263902474671201",
            "extra": "mean: 775.9339288000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8826925192193847,
            "unit": "iter/sec",
            "range": "stddev: 0.007227140055904571",
            "extra": "mean: 1.1328973320000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17211045028056499,
            "unit": "iter/sec",
            "range": "stddev: 0.11093602795747445",
            "extra": "mean: 5.8102224378 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.192375450810263,
            "unit": "iter/sec",
            "range": "stddev: 0.0008973417731485878",
            "extra": "mean: 192.59007933333314 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1649061725443253,
            "unit": "iter/sec",
            "range": "stddev: 0.015300080016814146",
            "extra": "mean: 461.91378299999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.740623381684785,
            "unit": "iter/sec",
            "range": "stddev: 0.005986667418882451",
            "extra": "mean: 574.5068177999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7066054658412684,
            "unit": "iter/sec",
            "range": "stddev: 0.008814719831453845",
            "extra": "mean: 1.4152169044000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27258375164785903,
            "unit": "iter/sec",
            "range": "stddev: 0.044644247857132155",
            "extra": "mean: 3.668597243800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11317500714215277,
            "unit": "iter/sec",
            "range": "stddev: 0.08303365516370075",
            "extra": "mean: 8.835873089399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06932220739744403,
            "unit": "iter/sec",
            "range": "stddev: 0.09116229436981528",
            "extra": "mean: 14.425391768999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.820038008282857,
            "unit": "iter/sec",
            "range": "stddev: 0.0038233130362939583",
            "extra": "mean: 43.82113647825809 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.08159081245822,
            "unit": "iter/sec",
            "range": "stddev: 0.0003944375544852119",
            "extra": "mean: 66.30600262499797 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.979380626117283,
            "unit": "iter/sec",
            "range": "stddev: 0.0019219803288473638",
            "extra": "mean: 167.24140216665737 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793527779528,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.9310392936048735,
            "unit": "iter/sec",
            "range": "stddev: 0.018134308974826836",
            "extra": "mean: 341.175910599992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.7543055552327282,
            "unit": "iter/sec",
            "range": "stddev: 0.017693391006917546",
            "extra": "mean: 363.06792399999495 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.8624015287783917,
            "unit": "iter/sec",
            "range": "stddev: 0.01771275836714654",
            "extra": "mean: 536.9411399999933 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3067473409842179,
            "unit": "iter/sec",
            "range": "stddev: 0.1429559415430654",
            "extra": "mean: 3.2600119589999963 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 11.23506393346823,
            "unit": "iter/sec",
            "range": "stddev: 0.002742426651768135",
            "extra": "mean: 89.00705914285822 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.133491214510361,
            "unit": "iter/sec",
            "range": "stddev: 0.06131041672699402",
            "extra": "mean: 241.92624300000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.6936750721804907,
            "unit": "iter/sec",
            "range": "stddev: 0.006359793666282615",
            "extra": "mean: 270.73307220000515 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.4293073568773165,
            "unit": "iter/sec",
            "range": "stddev: 0.018084281232265485",
            "extra": "mean: 699.6395807999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5828011569172259,
            "unit": "iter/sec",
            "range": "stddev: 0.016118038008077793",
            "extra": "mean: 1.715851089399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.23724445300575978,
            "unit": "iter/sec",
            "range": "stddev: 0.055517494706865074",
            "extra": "mean: 4.215061668799995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1522615600696762,
            "unit": "iter/sec",
            "range": "stddev: 0.4366780931367489",
            "extra": "mean: 6.567645829600008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 51.87823099334429,
            "unit": "iter/sec",
            "range": "stddev: 0.0017563289953032015",
            "extra": "mean: 19.275907849060907 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 34.00697333392295,
            "unit": "iter/sec",
            "range": "stddev: 0.0002942873255519514",
            "extra": "mean: 29.4057336470597 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.134654772968709,
            "unit": "iter/sec",
            "range": "stddev: 0.009801938654384295",
            "extra": "mean: 82.40860730769292 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793616038930,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3739616734968443,
            "unit": "iter/sec",
            "range": "stddev: 0.011884117517225762",
            "extra": "mean: 727.8223398000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.299461815985839,
            "unit": "iter/sec",
            "range": "stddev: 0.00947944108015092",
            "extra": "mean: 769.5493532 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8869536004409854,
            "unit": "iter/sec",
            "range": "stddev: 0.0067214916535919935",
            "extra": "mean: 1.1274546938000014 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16640294230349179,
            "unit": "iter/sec",
            "range": "stddev: 0.20462381168652183",
            "extra": "mean: 6.009509123800006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 4.768674667666424,
            "unit": "iter/sec",
            "range": "stddev: 0.00526411067754211",
            "extra": "mean: 209.70187100001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.026879658358999,
            "unit": "iter/sec",
            "range": "stddev: 0.015586217804380445",
            "extra": "mean: 493.36920220000593 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.610046110690203,
            "unit": "iter/sec",
            "range": "stddev: 0.004700625559877351",
            "extra": "mean: 621.1002239999914 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6414497576547064,
            "unit": "iter/sec",
            "range": "stddev: 0.027650749732226594",
            "extra": "mean: 1.5589685522000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.25922369354960423,
            "unit": "iter/sec",
            "range": "stddev: 0.0827825893903448",
            "extra": "mean: 3.8576720604 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1106970300051431,
            "unit": "iter/sec",
            "range": "stddev: 0.13449199791831803",
            "extra": "mean: 9.033666033799994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06789418507593996,
            "unit": "iter/sec",
            "range": "stddev: 0.10333696571825988",
            "extra": "mean: 14.728801868400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.98334362612292,
            "unit": "iter/sec",
            "range": "stddev: 0.0002346523416649481",
            "extra": "mean: 43.50977021739334 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.848927384019218,
            "unit": "iter/sec",
            "range": "stddev: 0.0002590843874304818",
            "extra": "mean: 67.34493166666198 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.834242138903623,
            "unit": "iter/sec",
            "range": "stddev: 0.0009051119433547659",
            "extra": "mean: 171.40186783332942 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793701878402,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.9851171563199017,
            "unit": "iter/sec",
            "range": "stddev: 0.008448946766445833",
            "extra": "mean: 334.99522719999885 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.813547710303134,
            "unit": "iter/sec",
            "range": "stddev: 0.006693526357371329",
            "extra": "mean: 355.4231536000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.902774144388265,
            "unit": "iter/sec",
            "range": "stddev: 0.017336538460670094",
            "extra": "mean: 525.5484488000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3467151581895183,
            "unit": "iter/sec",
            "range": "stddev: 0.05329583647006817",
            "extra": "mean: 2.8842119428000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 11.251246458790975,
            "unit": "iter/sec",
            "range": "stddev: 0.005319201013928821",
            "extra": "mean: 88.87904141666603 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.758409759786201,
            "unit": "iter/sec",
            "range": "stddev: 0.011633776744699448",
            "extra": "mean: 210.1542428000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 4.012939646842838,
            "unit": "iter/sec",
            "range": "stddev: 0.0031264511645859275",
            "extra": "mean: 249.19387979999783 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.5643677641815579,
            "unit": "iter/sec",
            "range": "stddev: 0.015930303223360757",
            "extra": "mean: 639.2358771999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.633912127735526,
            "unit": "iter/sec",
            "range": "stddev: 0.005918643174496678",
            "extra": "mean: 1.5775057082000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.25353769011360755,
            "unit": "iter/sec",
            "range": "stddev: 0.07776202900614068",
            "extra": "mean: 3.9441867580000065 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.15967508153507515,
            "unit": "iter/sec",
            "range": "stddev: 0.16861031798778764",
            "extra": "mean: 6.262717954400006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 53.224053519199636,
            "unit": "iter/sec",
            "range": "stddev: 0.00016264298665193044",
            "extra": "mean: 18.788497566035023 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 33.52509252402909,
            "unit": "iter/sec",
            "range": "stddev: 0.0005844967212784241",
            "extra": "mean: 29.828403882353214 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.809003387786294,
            "unit": "iter/sec",
            "range": "stddev: 0.0012434534403069817",
            "extra": "mean: 78.07008630769238 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793788413741,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.8051825906917196,
            "unit": "iter/sec",
            "range": "stddev: 0.007507376479827425",
            "extra": "mean: 553.9605828000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.6914901266371543,
            "unit": "iter/sec",
            "range": "stddev: 0.009727925499967467",
            "extra": "mean: 591.1947011999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1021867104600533,
            "unit": "iter/sec",
            "range": "stddev: 0.009931000406756426",
            "extra": "mean: 907.2872958000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.23179365677864386,
            "unit": "iter/sec",
            "range": "stddev: 0.02250383973644612",
            "extra": "mean: 4.314181906000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.56545401485821,
            "unit": "iter/sec",
            "range": "stddev: 0.0004160483562961022",
            "extra": "mean: 132.1797737500017 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.1862950506297905,
            "unit": "iter/sec",
            "range": "stddev: 0.008274348241327409",
            "extra": "mean: 313.84413060000327 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.6895882674031597,
            "unit": "iter/sec",
            "range": "stddev: 0.013177255677637091",
            "extra": "mean: 371.80412040000306 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0690594410953478,
            "unit": "iter/sec",
            "range": "stddev: 0.02233118821987237",
            "extra": "mean: 935.4016825999963 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.43493552809400027,
            "unit": "iter/sec",
            "range": "stddev: 0.008936346361774393",
            "extra": "mean: 2.299191340799999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17686830489906133,
            "unit": "iter/sec",
            "range": "stddev: 0.03442047353674397",
            "extra": "mean: 5.653924260599996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.11132949459248974,
            "unit": "iter/sec",
            "range": "stddev: 0.07163564203174387",
            "extra": "mean: 8.982345636800005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 39.82533122596831,
            "unit": "iter/sec",
            "range": "stddev: 0.002344219229977608",
            "extra": "mean: 25.109646780487914 msec\nrounds: 41"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 25.98510307821211,
            "unit": "iter/sec",
            "range": "stddev: 0.0003897107109914384",
            "extra": "mean: 38.48358796153771 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.397038763422163,
            "unit": "iter/sec",
            "range": "stddev: 0.0004383181988164439",
            "extra": "mean: 106.41650259999835 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793874392828,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.733748441515976,
            "unit": "iter/sec",
            "range": "stddev: 0.008085113471364445",
            "extra": "mean: 365.7981052000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.5181822313605657,
            "unit": "iter/sec",
            "range": "stddev: 0.017661862037016397",
            "extra": "mean: 397.11184820000227 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.6982426873372625,
            "unit": "iter/sec",
            "range": "stddev: 0.020411878924177194",
            "extra": "mean: 588.8439900000023 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2874648956450265,
            "unit": "iter/sec",
            "range": "stddev: 0.027618492398345733",
            "extra": "mean: 3.4786856244000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 9.96701066257581,
            "unit": "iter/sec",
            "range": "stddev: 0.010294593675286014",
            "extra": "mean: 100.33098527272634 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.311257662064055,
            "unit": "iter/sec",
            "range": "stddev: 0.01548156986876438",
            "extra": "mean: 231.9508780000035 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.2968042933971278,
            "unit": "iter/sec",
            "range": "stddev: 0.006741257763152866",
            "extra": "mean: 303.32404079999833 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.3056472082322144,
            "unit": "iter/sec",
            "range": "stddev: 0.02085332809647604",
            "extra": "mean: 765.903678799998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5259298199866703,
            "unit": "iter/sec",
            "range": "stddev: 0.050490066746026956",
            "extra": "mean: 1.9013943724 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.21702712348358258,
            "unit": "iter/sec",
            "range": "stddev: 0.06515741407410337",
            "extra": "mean: 4.607718998199997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12897473316009447,
            "unit": "iter/sec",
            "range": "stddev: 0.0881367134881613",
            "extra": "mean: 7.753456630599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 50.46616651865321,
            "unit": "iter/sec",
            "range": "stddev: 0.0008726893359673705",
            "extra": "mean: 19.815255823530443 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 32.29570501826449,
            "unit": "iter/sec",
            "range": "stddev: 0.0010328791644393322",
            "extra": "mean: 30.96386963636374 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 12.061223591111268,
            "unit": "iter/sec",
            "range": "stddev: 0.000894221456864093",
            "extra": "mean: 82.91032766666955 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1793961024260,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3930930222831182,
            "unit": "iter/sec",
            "range": "stddev: 0.008721992607964803",
            "extra": "mean: 717.8271544000097 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2999217185581176,
            "unit": "iter/sec",
            "range": "stddev: 0.014781259274288902",
            "extra": "mean: 769.2770924000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.905139454996947,
            "unit": "iter/sec",
            "range": "stddev: 0.009900878773821741",
            "extra": "mean: 1.104802132399999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17609591288114462,
            "unit": "iter/sec",
            "range": "stddev: 0.04538097981376445",
            "extra": "mean: 5.678723507200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.211399115290445,
            "unit": "iter/sec",
            "range": "stddev: 0.0035517151770121168",
            "extra": "mean: 191.8870495000012 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2260992917289615,
            "unit": "iter/sec",
            "range": "stddev: 0.0073326669676201245",
            "extra": "mean: 449.2162607999944 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7565262193842501,
            "unit": "iter/sec",
            "range": "stddev: 0.008065689942852606",
            "extra": "mean: 569.3054786000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6896711559471262,
            "unit": "iter/sec",
            "range": "stddev: 0.021574936125404405",
            "extra": "mean: 1.4499663953999913 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2726191451390058,
            "unit": "iter/sec",
            "range": "stddev: 0.016686930302387246",
            "extra": "mean: 3.668120958599991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11313273328820547,
            "unit": "iter/sec",
            "range": "stddev: 0.037843007930280656",
            "extra": "mean: 8.839174754599991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07008670516258951,
            "unit": "iter/sec",
            "range": "stddev: 0.029824489678294677",
            "extra": "mean: 14.268041245200015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.580002428737437,
            "unit": "iter/sec",
            "range": "stddev: 0.00019976598642905898",
            "extra": "mean: 42.408816666671726 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.003808693392175,
            "unit": "iter/sec",
            "range": "stddev: 0.002848399128530082",
            "extra": "mean: 66.6497434375053 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.9330147916155305,
            "unit": "iter/sec",
            "range": "stddev: 0.001586352681072002",
            "extra": "mean: 168.54837466665154 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794044635131,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3601637704426113,
            "unit": "iter/sec",
            "range": "stddev: 0.0103084659912217",
            "extra": "mean: 735.2055845999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2807987157517289,
            "unit": "iter/sec",
            "range": "stddev: 0.013393652757383192",
            "extra": "mean: 780.7628066000035 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.883544026348986,
            "unit": "iter/sec",
            "range": "stddev: 0.012226328259356331",
            "extra": "mean: 1.1318055130000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17545774349910156,
            "unit": "iter/sec",
            "range": "stddev: 0.04738837181098847",
            "extra": "mean: 5.6993779816 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.145924860968587,
            "unit": "iter/sec",
            "range": "stddev: 0.0012833260282109021",
            "extra": "mean: 194.3285273333307 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.1770683434059244,
            "unit": "iter/sec",
            "range": "stddev: 0.010979442317723827",
            "extra": "mean: 459.3333061999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7375782648820295,
            "unit": "iter/sec",
            "range": "stddev: 0.0062850141540361695",
            "extra": "mean: 575.5136445999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6879846402794756,
            "unit": "iter/sec",
            "range": "stddev: 0.024513004721659386",
            "extra": "mean: 1.453520822200008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.2759024585737881,
            "unit": "iter/sec",
            "range": "stddev: 0.03420824912231778",
            "extra": "mean: 3.6244693330000075 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11339601017223641,
            "unit": "iter/sec",
            "range": "stddev: 0.05759288642159023",
            "extra": "mean: 8.818652424199996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06898842661168474,
            "unit": "iter/sec",
            "range": "stddev: 0.1841134123615215",
            "extra": "mean: 14.495184904400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.815666254626365,
            "unit": "iter/sec",
            "range": "stddev: 0.0007023109947577726",
            "extra": "mean: 43.82953313043088 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.830675170947801,
            "unit": "iter/sec",
            "range": "stddev: 0.00035621475560758495",
            "extra": "mean: 67.42781353332626 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.785654952996063,
            "unit": "iter/sec",
            "range": "stddev: 0.003270965052192673",
            "extra": "mean: 172.8412786666714 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794131787862,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.7852294180419293,
            "unit": "iter/sec",
            "range": "stddev: 0.010057880122672471",
            "extra": "mean: 560.1520957999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.6813414184903834,
            "unit": "iter/sec",
            "range": "stddev: 0.008130881848956113",
            "extra": "mean: 594.763198599999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1064104461772362,
            "unit": "iter/sec",
            "range": "stddev: 0.008234062154325544",
            "extra": "mean: 903.8237152000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.23624432769744402,
            "unit": "iter/sec",
            "range": "stddev: 0.004225803228580776",
            "extra": "mean: 4.232905863800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.549358135216973,
            "unit": "iter/sec",
            "range": "stddev: 0.0004743842459192875",
            "extra": "mean: 132.4615923749999 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.163306238788745,
            "unit": "iter/sec",
            "range": "stddev: 0.008027142208251977",
            "extra": "mean: 316.12494159999756 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7622122284831496,
            "unit": "iter/sec",
            "range": "stddev: 0.002046750810780082",
            "extra": "mean: 362.0286629999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0905861046732708,
            "unit": "iter/sec",
            "range": "stddev: 0.005936678348395205",
            "extra": "mean: 916.9381451999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4487285920481417,
            "unit": "iter/sec",
            "range": "stddev: 0.010869972733019784",
            "extra": "mean: 2.2285185693999976 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1825527358638186,
            "unit": "iter/sec",
            "range": "stddev: 0.03458868121079875",
            "extra": "mean: 5.4778691498 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.11699941554296822,
            "unit": "iter/sec",
            "range": "stddev: 0.055003540873146135",
            "extra": "mean: 8.547051242599997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 39.706522027933765,
            "unit": "iter/sec",
            "range": "stddev: 0.001424826999586966",
            "extra": "mean: 25.184779449998018 msec\nrounds: 40"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 25.38893742906443,
            "unit": "iter/sec",
            "range": "stddev: 0.00013877293517100932",
            "extra": "mean: 39.38723323077052 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.397986912107644,
            "unit": "iter/sec",
            "range": "stddev: 0.00022784123420713543",
            "extra": "mean: 106.40576640000177 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794222052366,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4688157116937104,
            "unit": "iter/sec",
            "range": "stddev: 0.006550179705709621",
            "extra": "mean: 680.8206039999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3851196278692401,
            "unit": "iter/sec",
            "range": "stddev: 0.008585960523248367",
            "extra": "mean: 721.9593021999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9669103534668065,
            "unit": "iter/sec",
            "range": "stddev: 0.007930610396515067",
            "extra": "mean: 1.0342220417999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.20864018461695977,
            "unit": "iter/sec",
            "range": "stddev: 0.038659723670871234",
            "extra": "mean: 4.792940544200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.706005544873695,
            "unit": "iter/sec",
            "range": "stddev: 0.001090202756588467",
            "extra": "mean: 175.25394816666542 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.4208266396145364,
            "unit": "iter/sec",
            "range": "stddev: 0.008163769673949614",
            "extra": "mean: 413.0820371999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.919656829245109,
            "unit": "iter/sec",
            "range": "stddev: 0.002176730012472016",
            "extra": "mean: 520.9264410000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.767218152997728,
            "unit": "iter/sec",
            "range": "stddev: 0.006586109892225785",
            "extra": "mean: 1.3034102440000026 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.29524721191805914,
            "unit": "iter/sec",
            "range": "stddev: 0.018120258664648527",
            "extra": "mean: 3.3869921870000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.12255201288368714,
            "unit": "iter/sec",
            "range": "stddev: 0.02753470390958775",
            "extra": "mean: 8.159800695799992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07647357075556593,
            "unit": "iter/sec",
            "range": "stddev: 0.018547945939458903",
            "extra": "mean: 13.076413068200003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 27.325140895132815,
            "unit": "iter/sec",
            "range": "stddev: 0.000813405186706393",
            "extra": "mean: 36.59633462962751 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 17.47814250069807,
            "unit": "iter/sec",
            "range": "stddev: 0.0014692347283969188",
            "extra": "mean: 57.214317823536476 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.9457376539739215,
            "unit": "iter/sec",
            "range": "stddev: 0.0022759435117470444",
            "extra": "mean: 143.97318899999942 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794307877909,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.8854954532372632,
            "unit": "iter/sec",
            "range": "stddev: 0.010547825747654114",
            "extra": "mean: 530.3645777999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.7203214382622707,
            "unit": "iter/sec",
            "range": "stddev: 0.01732587084733948",
            "extra": "mean: 581.2867163999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1861160347103978,
            "unit": "iter/sec",
            "range": "stddev: 0.013480356306988543",
            "extra": "mean: 843.0878352000022 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2388980287558499,
            "unit": "iter/sec",
            "range": "stddev: 0.021929526148317616",
            "extra": "mean: 4.1858863600000005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.557497345334549,
            "unit": "iter/sec",
            "range": "stddev: 0.005238400790839831",
            "extra": "mean: 132.3189350000007 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.094152533038917,
            "unit": "iter/sec",
            "range": "stddev: 0.01888368104095077",
            "extra": "mean: 323.1902724000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.727358673782783,
            "unit": "iter/sec",
            "range": "stddev: 0.0050997430475729294",
            "extra": "mean: 366.6551120000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.059681007350303,
            "unit": "iter/sec",
            "range": "stddev: 0.024777056563381156",
            "extra": "mean: 943.6802141999948 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.427636120772139,
            "unit": "iter/sec",
            "range": "stddev: 0.005994818334876698",
            "extra": "mean: 2.3384367021999966 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17746766132774153,
            "unit": "iter/sec",
            "range": "stddev: 0.04202386342164639",
            "extra": "mean: 5.634829424800006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10887955654278522,
            "unit": "iter/sec",
            "range": "stddev: 0.05289617139330178",
            "extra": "mean: 9.184460625600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 40.91662272487372,
            "unit": "iter/sec",
            "range": "stddev: 0.00030878699856039927",
            "extra": "mean: 24.43994478048863 msec\nrounds: 41"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 25.430489403067273,
            "unit": "iter/sec",
            "range": "stddev: 0.0013491850884539002",
            "extra": "mean: 39.32287673077129 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 9.30040160082747,
            "unit": "iter/sec",
            "range": "stddev: 0.0004845513088148137",
            "extra": "mean: 107.52223860000072 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794392905389,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.375182605066158,
            "unit": "iter/sec",
            "range": "stddev: 0.01783600722355419",
            "extra": "mean: 727.1761555999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3091968352451813,
            "unit": "iter/sec",
            "range": "stddev: 0.012686003227516262",
            "extra": "mean: 763.8270832000018 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9035591589221735,
            "unit": "iter/sec",
            "range": "stddev: 0.008143429734101752",
            "extra": "mean: 1.1067343960000002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17887320386715413,
            "unit": "iter/sec",
            "range": "stddev: 0.02016695217180296",
            "extra": "mean: 5.590552292799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.26757705457588,
            "unit": "iter/sec",
            "range": "stddev: 0.0008926685936660172",
            "extra": "mean: 189.8406021666664 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.213942464108415,
            "unit": "iter/sec",
            "range": "stddev: 0.009015609923443356",
            "extra": "mean: 451.68292139999835 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7627340345577331,
            "unit": "iter/sec",
            "range": "stddev: 0.004098159098421361",
            "extra": "mean: 567.3005571999965 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7056732316767937,
            "unit": "iter/sec",
            "range": "stddev: 0.014513561696727961",
            "extra": "mean: 1.4170864858000045 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27917570642117384,
            "unit": "iter/sec",
            "range": "stddev: 0.021303582858768502",
            "extra": "mean: 3.581973563600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11543742537030909,
            "unit": "iter/sec",
            "range": "stddev: 0.02557984352759334",
            "extra": "mean: 8.6627018646 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07135242076646908,
            "unit": "iter/sec",
            "range": "stddev: 0.033824254296967435",
            "extra": "mean: 14.014941459 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 22.938440840340945,
            "unit": "iter/sec",
            "range": "stddev: 0.0004059792337152842",
            "extra": "mean: 43.59494208696778 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 14.832744123172482,
            "unit": "iter/sec",
            "range": "stddev: 0.00044321514914130456",
            "extra": "mean: 67.41840833334058 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.912118335588698,
            "unit": "iter/sec",
            "range": "stddev: 0.0012691572071805936",
            "extra": "mean: 169.14411100000848 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794480281552,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5443199446822122,
            "unit": "iter/sec",
            "range": "stddev: 0.008916676479014085",
            "extra": "mean: 647.5342130000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4337342449610548,
            "unit": "iter/sec",
            "range": "stddev: 0.008983651686536217",
            "extra": "mean: 697.4793296000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9518869156379517,
            "unit": "iter/sec",
            "range": "stddev: 0.009587956818440128",
            "extra": "mean: 1.050544958200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.19108284606110776,
            "unit": "iter/sec",
            "range": "stddev: 0.04001058603421368",
            "extra": "mean: 5.233332141599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.428239522166407,
            "unit": "iter/sec",
            "range": "stddev: 0.0012523899188346954",
            "extra": "mean: 155.5635872857124 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.7172534672353974,
            "unit": "iter/sec",
            "range": "stddev: 0.00874433876847216",
            "extra": "mean: 368.0186673999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.3313332672919245,
            "unit": "iter/sec",
            "range": "stddev: 0.0015046975462733186",
            "extra": "mean: 428.939102800004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9137771779663183,
            "unit": "iter/sec",
            "range": "stddev: 0.012460306170921658",
            "extra": "mean: 1.0943586949999968 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3742195549580732,
            "unit": "iter/sec",
            "range": "stddev: 0.017312935296466322",
            "extra": "mean: 2.6722280724000056 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.15316742931299868,
            "unit": "iter/sec",
            "range": "stddev: 0.02294818906335387",
            "extra": "mean: 6.528803182800002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.09631783889197292,
            "unit": "iter/sec",
            "range": "stddev: 0.02614503210817994",
            "extra": "mean: 10.382292745600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 34.20826513145918,
            "unit": "iter/sec",
            "range": "stddev: 0.00040290162575905985",
            "extra": "mean: 29.232701400000646 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 21.61374446855273,
            "unit": "iter/sec",
            "range": "stddev: 0.00033812288395756453",
            "extra": "mean: 46.26685586363651 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 7.87045815634329,
            "unit": "iter/sec",
            "range": "stddev: 0.000923435299471736",
            "extra": "mean: 127.05740633333245 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794566326930,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.8937541109022449,
            "unit": "iter/sec",
            "range": "stddev: 0.011098858035489366",
            "extra": "mean: 528.0516589999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.73323080108414,
            "unit": "iter/sec",
            "range": "stddev: 0.03566106567553521",
            "extra": "mean: 576.9572057999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1959545707662709,
            "unit": "iter/sec",
            "range": "stddev: 0.012030833661321974",
            "extra": "mean: 836.1521620000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21894341242794674,
            "unit": "iter/sec",
            "range": "stddev: 0.05790376684247949",
            "extra": "mean: 4.567390216999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.97418060793831,
            "unit": "iter/sec",
            "range": "stddev: 0.00030810862614218695",
            "extra": "mean: 125.4047342499991 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.3211297093710264,
            "unit": "iter/sec",
            "range": "stddev: 0.009639610868177198",
            "extra": "mean: 301.10236200000315 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.670793678192272,
            "unit": "iter/sec",
            "range": "stddev: 0.0009320041417850292",
            "extra": "mean: 374.4205357999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0554461008460254,
            "unit": "iter/sec",
            "range": "stddev: 0.013322463956974761",
            "extra": "mean: 947.4666676000027 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.41512034524865665,
            "unit": "iter/sec",
            "range": "stddev: 0.034771768695684054",
            "extra": "mean: 2.4089399892000016 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17194111816504157,
            "unit": "iter/sec",
            "range": "stddev: 0.025020898385298716",
            "extra": "mean: 5.8159444969999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10557692321308888,
            "unit": "iter/sec",
            "range": "stddev: 0.2797741719665831",
            "extra": "mean: 9.4717668366 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.268846209207894,
            "unit": "iter/sec",
            "range": "stddev: 0.0004405740782260189",
            "extra": "mean: 26.832062210526207 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.151885297426592,
            "unit": "iter/sec",
            "range": "stddev: 0.002021547942255405",
            "extra": "mean: 43.19302670833262 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.304024754673813,
            "unit": "iter/sec",
            "range": "stddev: 0.0012668665100865058",
            "extra": "mean: 120.42353311111735 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794650112349,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3719208276596166,
            "unit": "iter/sec",
            "range": "stddev: 0.01015286399380641",
            "extra": "mean: 728.9050358000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2982782205158114,
            "unit": "iter/sec",
            "range": "stddev: 0.0067093957786378495",
            "extra": "mean: 770.2509247999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8962697517153905,
            "unit": "iter/sec",
            "range": "stddev: 0.010499832766270898",
            "extra": "mean: 1.1157355228000028 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17578597861741832,
            "unit": "iter/sec",
            "range": "stddev: 0.04053137331585814",
            "extra": "mean: 5.688735858599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.280355414808985,
            "unit": "iter/sec",
            "range": "stddev: 0.001298960913346959",
            "extra": "mean: 189.38119149999957 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.2056527295714448,
            "unit": "iter/sec",
            "range": "stddev: 0.008466649867758459",
            "extra": "mean: 453.3805283999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.7395668518688157,
            "unit": "iter/sec",
            "range": "stddev: 0.0049971682407585856",
            "extra": "mean: 574.8557457999965 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.6993222158314595,
            "unit": "iter/sec",
            "range": "stddev: 0.01144785644147995",
            "extra": "mean: 1.4299560022000009 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.27298612248179055,
            "unit": "iter/sec",
            "range": "stddev: 0.03523446648013778",
            "extra": "mean: 3.663189875400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.11312848867450499,
            "unit": "iter/sec",
            "range": "stddev: 0.026865431523477996",
            "extra": "mean: 8.839506403000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.06980086257450098,
            "unit": "iter/sec",
            "range": "stddev: 0.03528113533414455",
            "extra": "mean: 14.326470520799996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.211017768775843,
            "unit": "iter/sec",
            "range": "stddev: 0.0012014909220189884",
            "extra": "mean: 43.082988000001876 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.0421234812508,
            "unit": "iter/sec",
            "range": "stddev: 0.0008497888660430173",
            "extra": "mean: 66.47997546665844 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.9547785364416965,
            "unit": "iter/sec",
            "range": "stddev: 0.0014650108585860563",
            "extra": "mean: 167.9323578333367 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794738566928,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0583803652045507,
            "unit": "iter/sec",
            "range": "stddev: 0.0074404129826757025",
            "extra": "mean: 485.818858799999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.902782248660648,
            "unit": "iter/sec",
            "range": "stddev: 0.013869791878833138",
            "extra": "mean: 525.5462104000031 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2291883973654252,
            "unit": "iter/sec",
            "range": "stddev: 0.008659185296330647",
            "extra": "mean: 813.5449391999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22294187963024698,
            "unit": "iter/sec",
            "range": "stddev: 0.060554799192860345",
            "extra": "mean: 4.485473979400001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.865692683898258,
            "unit": "iter/sec",
            "range": "stddev: 0.0037699031196774552",
            "extra": "mean: 127.13438475000238 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.344528520473266,
            "unit": "iter/sec",
            "range": "stddev: 0.007338247630232263",
            "extra": "mean: 298.9958058000042 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.702450659007224,
            "unit": "iter/sec",
            "range": "stddev: 0.0072840303211981145",
            "extra": "mean: 370.03450799999484 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0673611862376253,
            "unit": "iter/sec",
            "range": "stddev: 0.010526903545919432",
            "extra": "mean: 936.8899795999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.42239084866504967,
            "unit": "iter/sec",
            "range": "stddev: 0.013598634311766864",
            "extra": "mean: 2.367475533999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1734811001340215,
            "unit": "iter/sec",
            "range": "stddev: 0.04892501984448621",
            "extra": "mean: 5.7643166848000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.10724917786995669,
            "unit": "iter/sec",
            "range": "stddev: 0.17147350721569218",
            "extra": "mean: 9.324080798200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 36.51537841612257,
            "unit": "iter/sec",
            "range": "stddev: 0.0001581104544920776",
            "extra": "mean: 27.38572194444168 msec\nrounds: 36"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.15765690364255,
            "unit": "iter/sec",
            "range": "stddev: 0.00018714791807320603",
            "extra": "mean: 43.18226166666742 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.305235506589344,
            "unit": "iter/sec",
            "range": "stddev: 0.0015595719343494039",
            "extra": "mean: 120.40597755555558 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794825855756,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0395903620634135,
            "unit": "iter/sec",
            "range": "stddev: 0.006166020826220182",
            "extra": "mean: 490.29453099999927 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.8992981889587035,
            "unit": "iter/sec",
            "range": "stddev: 0.007338890834178401",
            "extra": "mean: 526.5102687999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2217395893913519,
            "unit": "iter/sec",
            "range": "stddev: 0.008553218547318699",
            "extra": "mean: 818.5050306000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22482561633650971,
            "unit": "iter/sec",
            "range": "stddev: 0.013329702300737885",
            "extra": "mean: 4.447891731799997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.853933564577513,
            "unit": "iter/sec",
            "range": "stddev: 0.003789644329712685",
            "extra": "mean: 127.32473374999742 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.3309597491527594,
            "unit": "iter/sec",
            "range": "stddev: 0.007879105874751735",
            "extra": "mean: 300.2137747999967 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.705291393112137,
            "unit": "iter/sec",
            "range": "stddev: 0.005079911833434762",
            "extra": "mean: 369.6459473999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0725372180635975,
            "unit": "iter/sec",
            "range": "stddev: 0.0066668351192354924",
            "extra": "mean: 932.3685771999976 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4298634275384919,
            "unit": "iter/sec",
            "range": "stddev: 0.018915354733482808",
            "extra": "mean: 2.3263202588000014 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.17591851068802666,
            "unit": "iter/sec",
            "range": "stddev: 0.010195929248629483",
            "extra": "mean: 5.684450124600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1098704358185759,
            "unit": "iter/sec",
            "range": "stddev: 0.0259246325314443",
            "extra": "mean: 9.101629501600002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.42548641054958,
            "unit": "iter/sec",
            "range": "stddev: 0.0002464089396071656",
            "extra": "mean: 26.71975960526508 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.75038518547771,
            "unit": "iter/sec",
            "range": "stddev: 0.0001271523020742535",
            "extra": "mean: 42.10458029166849 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.51024786459989,
            "unit": "iter/sec",
            "range": "stddev: 0.0007547226471165097",
            "extra": "mean: 117.5053906666695 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1794915242639,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5698960683558403,
            "unit": "iter/sec",
            "range": "stddev: 0.008132609235352849",
            "extra": "mean: 636.9848425999976 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4609413222037129,
            "unit": "iter/sec",
            "range": "stddev: 0.0086829465559594",
            "extra": "mean: 684.4901878000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.945765324476676,
            "unit": "iter/sec",
            "range": "stddev: 0.009861364503671045",
            "extra": "mean: 1.0573447493999992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17149635697867288,
            "unit": "iter/sec",
            "range": "stddev: 0.027146318999861942",
            "extra": "mean: 5.831027653400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.1296537066499015,
            "unit": "iter/sec",
            "range": "stddev: 0.0006106702483289753",
            "extra": "mean: 163.14135314285798 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.5659860979061047,
            "unit": "iter/sec",
            "range": "stddev: 0.01019336283867404",
            "extra": "mean: 389.71372479999786 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.113433252143268,
            "unit": "iter/sec",
            "range": "stddev: 0.0016979755177550767",
            "extra": "mean: 473.1637486000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8326762600309988,
            "unit": "iter/sec",
            "range": "stddev: 0.009280531261873542",
            "extra": "mean: 1.200946932200003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3379026620206008,
            "unit": "iter/sec",
            "range": "stddev: 0.025636585009272503",
            "extra": "mean: 2.9594321454000068 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13820705892915044,
            "unit": "iter/sec",
            "range": "stddev: 0.02131875744614267",
            "extra": "mean: 7.235520441199992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08630966910121712,
            "unit": "iter/sec",
            "range": "stddev: 0.027978562392887804",
            "extra": "mean: 11.586187392600005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 28.172004886935486,
            "unit": "iter/sec",
            "range": "stddev: 0.0008078685588833642",
            "extra": "mean: 35.49623124138179 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 18.051824097261655,
            "unit": "iter/sec",
            "range": "stddev: 0.00030278041017583215",
            "extra": "mean: 55.3960638333327 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.55752699693972,
            "unit": "iter/sec",
            "range": "stddev: 0.0009415056333567273",
            "extra": "mean: 152.49651285716124 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795000460117,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.163600297221902,
            "unit": "iter/sec",
            "range": "stddev: 0.008745937781955218",
            "extra": "mean: 462.19257840000125 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.012908400731618,
            "unit": "iter/sec",
            "range": "stddev: 0.008136847756568429",
            "extra": "mean: 496.79359460000114 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2659997061857744,
            "unit": "iter/sec",
            "range": "stddev: 0.007799739752107106",
            "extra": "mean: 789.8895988000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21842058961027783,
            "unit": "iter/sec",
            "range": "stddev: 0.03517141381241017",
            "extra": "mean: 4.578322958400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.367292820225881,
            "unit": "iter/sec",
            "range": "stddev: 0.0064437214543972485",
            "extra": "mean: 119.51296811111295 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.5902990369905,
            "unit": "iter/sec",
            "range": "stddev: 0.008512580375410944",
            "extra": "mean: 278.52833140000257 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.9146098005418333,
            "unit": "iter/sec",
            "range": "stddev: 0.0029821759809104155",
            "extra": "mean: 343.0991001999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1468529491838275,
            "unit": "iter/sec",
            "range": "stddev: 0.008809476048307759",
            "extra": "mean: 871.9513697999929 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.47940104654943666,
            "unit": "iter/sec",
            "range": "stddev: 0.024653625939941824",
            "extra": "mean: 2.085936205599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.19458529064512428,
            "unit": "iter/sec",
            "range": "stddev: 0.06679941480270403",
            "extra": "mean: 5.139134601 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1251762302789731,
            "unit": "iter/sec",
            "range": "stddev: 0.02981361046605736",
            "extra": "mean: 7.98873714099999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.712117570882015,
            "unit": "iter/sec",
            "range": "stddev: 0.0013971490589500815",
            "extra": "mean: 26.51667592307551 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 24.166043189198124,
            "unit": "iter/sec",
            "range": "stddev: 0.00014440054950067645",
            "extra": "mean: 41.3803779199975 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.701799898854635,
            "unit": "iter/sec",
            "range": "stddev: 0.0009165964392067972",
            "extra": "mean: 114.91875377778153 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795086785517,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0835756827025222,
            "unit": "iter/sec",
            "range": "stddev: 0.004892206876873527",
            "extra": "mean: 479.9441692000073 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9483757739253469,
            "unit": "iter/sec",
            "range": "stddev: 0.005852548731327234",
            "extra": "mean: 513.2480158000135 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2385568435833112,
            "unit": "iter/sec",
            "range": "stddev: 0.0055428293208788495",
            "extra": "mean: 807.3912837999956 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2673848424600827,
            "unit": "iter/sec",
            "range": "stddev: 0.006163016783040836",
            "extra": "mean: 3.7399277789999927 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.665165609655725,
            "unit": "iter/sec",
            "range": "stddev: 0.004622005361288649",
            "extra": "mean: 115.40460333333789 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.6950536242255865,
            "unit": "iter/sec",
            "range": "stddev: 0.005898593687623826",
            "extra": "mean: 270.6320669999968 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.268670450473414,
            "unit": "iter/sec",
            "range": "stddev: 0.0002744165430001396",
            "extra": "mean: 305.9347876000061 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2788589523615734,
            "unit": "iter/sec",
            "range": "stddev: 0.006705357188206006",
            "extra": "mean: 781.9470616000103 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5356926925158048,
            "unit": "iter/sec",
            "range": "stddev: 0.01961785379646063",
            "extra": "mean: 1.8667419100000076 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.21877541949411416,
            "unit": "iter/sec",
            "range": "stddev: 0.012956563700547069",
            "extra": "mean: 4.570897417599985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.13800014450972203,
            "unit": "iter/sec",
            "range": "stddev: 0.007416993972227138",
            "extra": "mean: 7.2463692233999835 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 45.92337061055635,
            "unit": "iter/sec",
            "range": "stddev: 0.00011405596152598214",
            "extra": "mean: 21.775405130435512 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 28.97340412444098,
            "unit": "iter/sec",
            "range": "stddev: 0.00015799528753425416",
            "extra": "mean: 34.514411758625 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.697320181256279,
            "unit": "iter/sec",
            "range": "stddev: 0.00024598073333371604",
            "extra": "mean: 93.48135636364222 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795172361830,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 3.0869755230129843,
            "unit": "iter/sec",
            "range": "stddev: 0.02602750633705736",
            "extra": "mean: 323.9416680000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.942064421973933,
            "unit": "iter/sec",
            "range": "stddev: 0.010240955965765543",
            "extra": "mean: 339.89738380000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.8572370020253444,
            "unit": "iter/sec",
            "range": "stddev: 0.025013919223003937",
            "extra": "mean: 538.4342433999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3239654893611327,
            "unit": "iter/sec",
            "range": "stddev: 0.08970768867156709",
            "extra": "mean: 3.0867485360000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 11.977140955766155,
            "unit": "iter/sec",
            "range": "stddev: 0.006039711995999336",
            "extra": "mean: 83.49237966666578 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 5.15700453019647,
            "unit": "iter/sec",
            "range": "stddev: 0.00780170475085008",
            "extra": "mean: 193.91101833333124 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 4.3329212147535285,
            "unit": "iter/sec",
            "range": "stddev: 0.001799474547883262",
            "extra": "mean: 230.79117999999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.6550988717005646,
            "unit": "iter/sec",
            "range": "stddev: 0.016844402106137288",
            "extra": "mean: 604.193511999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.6517925217220374,
            "unit": "iter/sec",
            "range": "stddev: 0.05584159276735724",
            "extra": "mean: 1.5342305514000032 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.26776706417107565,
            "unit": "iter/sec",
            "range": "stddev: 0.06796903835730081",
            "extra": "mean: 3.7345892523999993 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1756945694665283,
            "unit": "iter/sec",
            "range": "stddev: 0.13512231209501815",
            "extra": "mean: 5.6916955546 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 54.02433747781215,
            "unit": "iter/sec",
            "range": "stddev: 0.0003791834653796176",
            "extra": "mean: 18.510176092593472 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 34.121642084437845,
            "unit": "iter/sec",
            "range": "stddev: 0.0014015424604116185",
            "extra": "mean: 29.306913117645028 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 13.05002416171783,
            "unit": "iter/sec",
            "range": "stddev: 0.003171097816149042",
            "extra": "mean: 76.62821061538676 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795257863365,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4901450941045682,
            "unit": "iter/sec",
            "range": "stddev: 0.0088072022199454",
            "extra": "mean: 671.0755911999981 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.400771442766422,
            "unit": "iter/sec",
            "range": "stddev: 0.007733185208709996",
            "extra": "mean: 713.8923378000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9434383382983861,
            "unit": "iter/sec",
            "range": "stddev: 0.006622818869950051",
            "extra": "mean: 1.0599526851999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18120341852169328,
            "unit": "iter/sec",
            "range": "stddev: 0.08712655262427253",
            "extra": "mean: 5.5186596818 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.833005355594287,
            "unit": "iter/sec",
            "range": "stddev: 0.0006586965154921076",
            "extra": "mean: 171.43821049999985 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.433999817929983,
            "unit": "iter/sec",
            "range": "stddev: 0.008550420992438678",
            "extra": "mean: 410.84637420000263 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.085146890710357,
            "unit": "iter/sec",
            "range": "stddev: 0.003547618871521779",
            "extra": "mean: 479.582519799996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8211994149165072,
            "unit": "iter/sec",
            "range": "stddev: 0.016476406200620422",
            "extra": "mean: 1.2177310185999972 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3475102663870294,
            "unit": "iter/sec",
            "range": "stddev: 0.011775315698380496",
            "extra": "mean: 2.877612826799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1403014977608596,
            "unit": "iter/sec",
            "range": "stddev: 0.07069633581281456",
            "extra": "mean: 7.127507660000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08796117677834936,
            "unit": "iter/sec",
            "range": "stddev: 0.050317483579234594",
            "extra": "mean: 11.3686519056 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.851371790946843,
            "unit": "iter/sec",
            "range": "stddev: 0.0010524431232464852",
            "extra": "mean: 41.92630967999776 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.655227063492363,
            "unit": "iter/sec",
            "range": "stddev: 0.0014398531277332064",
            "extra": "mean: 63.876428999996904 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.038419230144223,
            "unit": "iter/sec",
            "range": "stddev: 0.00198817834212965",
            "extra": "mean: 165.6062558571502 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795344504744,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.082680575248542,
            "unit": "iter/sec",
            "range": "stddev: 0.008557606305246669",
            "extra": "mean: 480.15044259999513 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.951160821277631,
            "unit": "iter/sec",
            "range": "stddev: 0.009232493205986974",
            "extra": "mean: 512.5154159999965 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2437377481011098,
            "unit": "iter/sec",
            "range": "stddev: 0.009666986514263511",
            "extra": "mean: 804.0280208000127 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2625248132205377,
            "unit": "iter/sec",
            "range": "stddev: 0.025397014906330867",
            "extra": "mean: 3.8091637423999827 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.56628216937659,
            "unit": "iter/sec",
            "range": "stddev: 0.006241112180273171",
            "extra": "mean: 116.7367570000061 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.646576290965343,
            "unit": "iter/sec",
            "range": "stddev: 0.008707261813618306",
            "extra": "mean: 274.229830999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.1185072464729737,
            "unit": "iter/sec",
            "range": "stddev: 0.002238184006293869",
            "extra": "mean: 320.6662422000136 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.231829345681512,
            "unit": "iter/sec",
            "range": "stddev: 0.01046756822365823",
            "extra": "mean: 811.8007607999857 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.500235739694029,
            "unit": "iter/sec",
            "range": "stddev: 0.017477208061299387",
            "extra": "mean: 1.9990574855999967 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.20373492134545013,
            "unit": "iter/sec",
            "range": "stddev: 0.03384947340525539",
            "extra": "mean: 4.9083387049999825 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12880038752848544,
            "unit": "iter/sec",
            "range": "stddev: 0.07068114782704196",
            "extra": "mean: 7.763951795399999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 44.806000100893954,
            "unit": "iter/sec",
            "range": "stddev: 0.00007828415220943588",
            "extra": "mean: 22.318439444453965 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 28.42615125027653,
            "unit": "iter/sec",
            "range": "stddev: 0.00011887032955736692",
            "extra": "mean: 35.178874241382644 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.391288807265608,
            "unit": "iter/sec",
            "range": "stddev: 0.0002497467190532245",
            "extra": "mean: 96.23445354543492 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795434952645,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.435178336009196,
            "unit": "iter/sec",
            "range": "stddev: 0.018238958793955044",
            "extra": "mean: 696.7775187999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3497498505362633,
            "unit": "iter/sec",
            "range": "stddev: 0.016139834036891402",
            "extra": "mean: 740.8780223999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8967484963246353,
            "unit": "iter/sec",
            "range": "stddev: 0.02319010794677895",
            "extra": "mean: 1.1151398681999978 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1644093169624183,
            "unit": "iter/sec",
            "range": "stddev: 0.05563543831422546",
            "extra": "mean: 6.082380357 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.603176150688881,
            "unit": "iter/sec",
            "range": "stddev: 0.0007008253321925301",
            "extra": "mean: 178.47020566666552 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.3367543700837223,
            "unit": "iter/sec",
            "range": "stddev: 0.014742759746952312",
            "extra": "mean: 427.94399480000607 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.8961559938319983,
            "unit": "iter/sec",
            "range": "stddev: 0.009772414801289073",
            "extra": "mean: 527.3827698000048 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7570945401415398,
            "unit": "iter/sec",
            "range": "stddev: 0.02790642421673814",
            "extra": "mean: 1.3208390062000035 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.31523640524179597,
            "unit": "iter/sec",
            "range": "stddev: 0.032856029552165426",
            "extra": "mean: 3.1722224444000036 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1282970669919529,
            "unit": "iter/sec",
            "range": "stddev: 0.0375862615582037",
            "extra": "mean: 7.794410452599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.07961026022023686,
            "unit": "iter/sec",
            "range": "stddev: 0.2874263789325289",
            "extra": "mean: 12.561194967000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.890097024920365,
            "unit": "iter/sec",
            "range": "stddev: 0.0007462802669805525",
            "extra": "mean: 41.85834820833397 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.392528905733112,
            "unit": "iter/sec",
            "range": "stddev: 0.000859802928809508",
            "extra": "mean: 64.96658256250143 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.829807191457592,
            "unit": "iter/sec",
            "range": "stddev: 0.0022241763672597643",
            "extra": "mean: 171.53225949998804 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795526565452,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.3911636257461681,
            "unit": "iter/sec",
            "range": "stddev: 0.016927670597795534",
            "extra": "mean: 718.822704599998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2707062517694938,
            "unit": "iter/sec",
            "range": "stddev: 0.03249641925542332",
            "extra": "mean: 786.9639411999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.8676659166184202,
            "unit": "iter/sec",
            "range": "stddev: 0.02076284469717397",
            "extra": "mean: 1.1525173235999973 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16960976932862548,
            "unit": "iter/sec",
            "range": "stddev: 0.014731457178205296",
            "extra": "mean: 5.8958867991999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.321084952549027,
            "unit": "iter/sec",
            "range": "stddev: 0.006153497917758003",
            "extra": "mean: 187.93159833333561 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.244009126311507,
            "unit": "iter/sec",
            "range": "stddev: 0.02008374559861841",
            "extra": "mean: 445.6309862000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.905794561541625,
            "unit": "iter/sec",
            "range": "stddev: 0.008620204367450592",
            "extra": "mean: 524.7155281999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7533500904469399,
            "unit": "iter/sec",
            "range": "stddev: 0.03754991937414577",
            "extra": "mean: 1.3274041016000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.32661645760833485,
            "unit": "iter/sec",
            "range": "stddev: 0.017539973757150502",
            "extra": "mean: 3.061695075999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1359803300275301,
            "unit": "iter/sec",
            "range": "stddev: 0.06344414880547931",
            "extra": "mean: 7.3540048019999915 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08381389512772618,
            "unit": "iter/sec",
            "range": "stddev: 0.08426064806138639",
            "extra": "mean: 11.931195877200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 23.967675291028712,
            "unit": "iter/sec",
            "range": "stddev: 0.0005927579789826623",
            "extra": "mean: 41.72286163999843 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.36887077450613,
            "unit": "iter/sec",
            "range": "stddev: 0.0007340726128848695",
            "extra": "mean: 65.0665891249993 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.831795312336042,
            "unit": "iter/sec",
            "range": "stddev: 0.00494164257399927",
            "extra": "mean: 171.47378233332233 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795608864077,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4031033682027845,
            "unit": "iter/sec",
            "range": "stddev: 0.016228445908618543",
            "extra": "mean: 712.7058652000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.2900218670600467,
            "unit": "iter/sec",
            "range": "stddev: 0.02562137472425017",
            "extra": "mean: 775.1806582 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.828997509316609,
            "unit": "iter/sec",
            "range": "stddev: 0.01854164421352701",
            "extra": "mean: 1.2062762418000006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.16610463170719272,
            "unit": "iter/sec",
            "range": "stddev: 0.040091568054917204",
            "extra": "mean: 6.020301720200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.5358389628577624,
            "unit": "iter/sec",
            "range": "stddev: 0.002231740301122761",
            "extra": "mean: 180.64109283333826 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.301519850981565,
            "unit": "iter/sec",
            "range": "stddev: 0.013813105936895251",
            "extra": "mean: 434.4954919999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0459076570871613,
            "unit": "iter/sec",
            "range": "stddev: 0.0020151684321614775",
            "extra": "mean: 488.78061359999947 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.813572221240771,
            "unit": "iter/sec",
            "range": "stddev: 0.015739963273891117",
            "extra": "mean: 1.2291471782000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.34721936111057405,
            "unit": "iter/sec",
            "range": "stddev: 0.011616715466511615",
            "extra": "mean: 2.8800237314000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1443351816884096,
            "unit": "iter/sec",
            "range": "stddev: 0.03923886802570601",
            "extra": "mean: 6.928317741399996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.09026240901264596,
            "unit": "iter/sec",
            "range": "stddev: 0.018196049359197615",
            "extra": "mean: 11.078809118200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 25.517037850812795,
            "unit": "iter/sec",
            "range": "stddev: 0.0005146181145365839",
            "extra": "mean: 39.18950176923248 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 16.071657219454657,
            "unit": "iter/sec",
            "range": "stddev: 0.0006698285519623426",
            "extra": "mean: 62.221336999989354 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.291611895302031,
            "unit": "iter/sec",
            "range": "stddev: 0.000831974976505145",
            "extra": "mean: 158.94178099998564 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795694334980,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0476030047274887,
            "unit": "iter/sec",
            "range": "stddev: 0.006545127256375995",
            "extra": "mean: 488.37591940000493 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.911356410583282,
            "unit": "iter/sec",
            "range": "stddev: 0.009093038922842404",
            "extra": "mean: 523.1886603999897 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2219375381743625,
            "unit": "iter/sec",
            "range": "stddev: 0.008773733021959744",
            "extra": "mean: 818.3724362000135 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.257305907662023,
            "unit": "iter/sec",
            "range": "stddev: 0.021720124902272684",
            "extra": "mean: 3.8864245639999924 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.481848481883691,
            "unit": "iter/sec",
            "range": "stddev: 0.006494474527623605",
            "extra": "mean: 117.89882855557859 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.628947263729677,
            "unit": "iter/sec",
            "range": "stddev: 0.008597785701910705",
            "extra": "mean: 275.5620094000051 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.141074012397489,
            "unit": "iter/sec",
            "range": "stddev: 0.0012094740538095509",
            "extra": "mean: 318.36244420001094 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2327930691428064,
            "unit": "iter/sec",
            "range": "stddev: 0.014877751829618016",
            "extra": "mean: 811.166143800051 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5002542517722127,
            "unit": "iter/sec",
            "range": "stddev: 0.02417645999949079",
            "extra": "mean: 1.9989835098000186 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.2026089647205794,
            "unit": "iter/sec",
            "range": "stddev: 0.02544354427731455",
            "extra": "mean: 4.935615762999987 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1264646334366843,
            "unit": "iter/sec",
            "range": "stddev: 0.03339481116926659",
            "extra": "mean: 7.907349057399983 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 45.93624370928066,
            "unit": "iter/sec",
            "range": "stddev: 0.0002156595074926284",
            "extra": "mean: 21.76930282608124 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 29.01343217461021,
            "unit": "iter/sec",
            "range": "stddev: 0.00023028488795060105",
            "extra": "mean: 34.46679434483125 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.46403612949269,
            "unit": "iter/sec",
            "range": "stddev: 0.0006161505934522233",
            "extra": "mean: 95.56541927273346 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795780320665,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4847072241432948,
            "unit": "iter/sec",
            "range": "stddev: 0.006142886714426412",
            "extra": "mean: 673.5334642000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.372420035267299,
            "unit": "iter/sec",
            "range": "stddev: 0.019688646313644604",
            "extra": "mean: 728.6399019999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9189819164705089,
            "unit": "iter/sec",
            "range": "stddev: 0.03379216725307759",
            "extra": "mean: 1.0881606940000013 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18001423346549958,
            "unit": "iter/sec",
            "range": "stddev: 0.04942656503923748",
            "extra": "mean: 5.5551162858 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.786435075892855,
            "unit": "iter/sec",
            "range": "stddev: 0.0006170252037404712",
            "extra": "mean: 172.81797633332965 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.435242933138121,
            "unit": "iter/sec",
            "range": "stddev: 0.007859000124887",
            "extra": "mean: 410.63664999999503 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.059022205069924,
            "unit": "iter/sec",
            "range": "stddev: 0.003259477816204276",
            "extra": "mean: 485.6674190000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8128698738688043,
            "unit": "iter/sec",
            "range": "stddev: 0.004334738366822989",
            "extra": "mean: 1.2302092033999998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33706896814841353,
            "unit": "iter/sec",
            "range": "stddev: 0.03058231817252435",
            "extra": "mean: 2.966751894999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13830747300575028,
            "unit": "iter/sec",
            "range": "stddev: 0.02102891077430575",
            "extra": "mean: 7.230267304199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0863733685286346,
            "unit": "iter/sec",
            "range": "stddev: 0.06853977114149508",
            "extra": "mean: 11.577642704400011 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.42034353636708,
            "unit": "iter/sec",
            "range": "stddev: 0.0002010670517870798",
            "extra": "mean: 40.94946488000005 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.709876735977062,
            "unit": "iter/sec",
            "range": "stddev: 0.0003099826533244437",
            "extra": "mean: 63.654223187500136 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 5.973347325302487,
            "unit": "iter/sec",
            "range": "stddev: 0.0018402760561600153",
            "extra": "mean: 167.41032214284652 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795865284188,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4894459621139184,
            "unit": "iter/sec",
            "range": "stddev: 0.0078611616364597",
            "extra": "mean: 671.3905877999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3665575054062973,
            "unit": "iter/sec",
            "range": "stddev: 0.04608913348376307",
            "extra": "mean: 731.7657662000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9336662705340392,
            "unit": "iter/sec",
            "range": "stddev: 0.011268889052517743",
            "extra": "mean: 1.0710465094000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17740139776220362,
            "unit": "iter/sec",
            "range": "stddev: 0.036278215738168286",
            "extra": "mean: 5.636934165199998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.8151811734182495,
            "unit": "iter/sec",
            "range": "stddev: 0.000926064775975145",
            "extra": "mean: 171.963687833338 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.461088095441862,
            "unit": "iter/sec",
            "range": "stddev: 0.010007008984430047",
            "extra": "mean: 406.3243415999949 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.080437735017595,
            "unit": "iter/sec",
            "range": "stddev: 0.0016358588599129024",
            "extra": "mean: 480.66807439999764 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8193678011558692,
            "unit": "iter/sec",
            "range": "stddev: 0.012849240118819943",
            "extra": "mean: 1.2204531329999981 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33718964387763567,
            "unit": "iter/sec",
            "range": "stddev: 0.02332209430922484",
            "extra": "mean: 2.9656901335999946 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13946024008711302,
            "unit": "iter/sec",
            "range": "stddev: 0.018764102711347704",
            "extra": "mean: 7.170502498600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08701132419342696,
            "unit": "iter/sec",
            "range": "stddev: 0.11416927278666192",
            "extra": "mean: 11.492756940200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.480840471200636,
            "unit": "iter/sec",
            "range": "stddev: 0.0007905136685901417",
            "extra": "mean: 40.84827076000124 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.652125056296153,
            "unit": "iter/sec",
            "range": "stddev: 0.00075349087674417",
            "extra": "mean: 63.889088312500064 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.112547349680267,
            "unit": "iter/sec",
            "range": "stddev: 0.003017225029069211",
            "extra": "mean: 163.59791471428156 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1795952209399,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.0452769896601044,
            "unit": "iter/sec",
            "range": "stddev: 0.009089134884961523",
            "extra": "mean: 488.93133059996217 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9069570367871904,
            "unit": "iter/sec",
            "range": "stddev: 0.007723651386607781",
            "extra": "mean: 524.395663200039 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2265246674249881,
            "unit": "iter/sec",
            "range": "stddev: 0.008347539162407658",
            "extra": "mean: 815.3117720000182 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2401791656413502,
            "unit": "iter/sec",
            "range": "stddev: 0.032379581411024365",
            "extra": "mean: 4.163558472399973 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.187487637405281,
            "unit": "iter/sec",
            "range": "stddev: 0.006673537624452485",
            "extra": "mean: 122.13758900000154 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.5091845902318224,
            "unit": "iter/sec",
            "range": "stddev: 0.008950565931646202",
            "extra": "mean: 284.966485599989 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.9374766496308924,
            "unit": "iter/sec",
            "range": "stddev: 0.0011617642394277296",
            "extra": "mean: 340.42823800000406 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1614135156753989,
            "unit": "iter/sec",
            "range": "stddev: 0.013177016811768551",
            "extra": "mean: 861.019771600013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4721245203962737,
            "unit": "iter/sec",
            "range": "stddev: 0.025805422191902246",
            "extra": "mean: 2.1180852863999915 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.19469227330437733,
            "unit": "iter/sec",
            "range": "stddev: 0.01764630773556586",
            "extra": "mean: 5.136310666200006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12190727040399348,
            "unit": "iter/sec",
            "range": "stddev: 0.03361872177941002",
            "extra": "mean: 8.202956203400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 43.03632554218664,
            "unit": "iter/sec",
            "range": "stddev: 0.00022029382532499846",
            "extra": "mean: 23.236184488374676 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 27.366725060541164,
            "unit": "iter/sec",
            "range": "stddev: 0.00023369661667398478",
            "extra": "mean: 36.54072592857866 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.173521196032226,
            "unit": "iter/sec",
            "range": "stddev: 0.0009651798186935486",
            "extra": "mean: 98.29438409092911 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796043718402,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.1422798412855144,
            "unit": "iter/sec",
            "range": "stddev: 0.007495388752049948",
            "extra": "mean: 466.79242399999976 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9686504921861878,
            "unit": "iter/sec",
            "range": "stddev: 0.009708721625374825",
            "extra": "mean: 507.96218220000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2587685752869144,
            "unit": "iter/sec",
            "range": "stddev: 0.014348270766027422",
            "extra": "mean: 794.4272041999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2223090258146348,
            "unit": "iter/sec",
            "range": "stddev: 0.032275072788568455",
            "extra": "mean: 4.498242913599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.277382732635742,
            "unit": "iter/sec",
            "range": "stddev: 0.005356630573514185",
            "extra": "mean: 120.81113466666693 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.5085171080736024,
            "unit": "iter/sec",
            "range": "stddev: 0.0066521950914634215",
            "extra": "mean: 285.020699399999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.9709631231650437,
            "unit": "iter/sec",
            "range": "stddev: 0.0012116356881038087",
            "extra": "mean: 336.5911855999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1622184126789492,
            "unit": "iter/sec",
            "range": "stddev: 0.01034982656848902",
            "extra": "mean: 860.4234703999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4700714977967837,
            "unit": "iter/sec",
            "range": "stddev: 0.02309731040895686",
            "extra": "mean: 2.127335957799997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.19289774616993285,
            "unit": "iter/sec",
            "range": "stddev: 0.029166607218663362",
            "extra": "mean: 5.184093748400005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12065725910025883,
            "unit": "iter/sec",
            "range": "stddev: 0.03977835913016393",
            "extra": "mean: 8.287938972400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.323526240246146,
            "unit": "iter/sec",
            "range": "stddev: 0.00009710648516309853",
            "extra": "mean: 26.79275247368495 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.536906238707786,
            "unit": "iter/sec",
            "range": "stddev: 0.00044065488993209103",
            "extra": "mean: 42.486467416666805 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.529461500665013,
            "unit": "iter/sec",
            "range": "stddev: 0.0006683306259350997",
            "extra": "mean: 117.2406956666647 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796157075806,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.853862660016996,
            "unit": "iter/sec",
            "range": "stddev: 0.017763756041234906",
            "extra": "mean: 350.40228600000137 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.627287085855234,
            "unit": "iter/sec",
            "range": "stddev: 0.017349549976246933",
            "extra": "mean: 380.62075719999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.7206763733937194,
            "unit": "iter/sec",
            "range": "stddev: 0.03796773107135348",
            "extra": "mean: 581.1668105999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.29443661589107345,
            "unit": "iter/sec",
            "range": "stddev: 0.07748402651790179",
            "extra": "mean: 3.3963167147999997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.631405842443964,
            "unit": "iter/sec",
            "range": "stddev: 0.00832436212911049",
            "extra": "mean: 94.06093745454443 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.658073022527654,
            "unit": "iter/sec",
            "range": "stddev: 0.011693506740299967",
            "extra": "mean: 214.68104840000137 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.517898766384033,
            "unit": "iter/sec",
            "range": "stddev: 0.021326450808925018",
            "extra": "mean: 284.26059600000286 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.4311743056900914,
            "unit": "iter/sec",
            "range": "stddev: 0.008489388359947728",
            "extra": "mean: 698.7269098000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5599054695470478,
            "unit": "iter/sec",
            "range": "stddev: 0.038087103679863635",
            "extra": "mean: 1.7860157730000026 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.23322030478558584,
            "unit": "iter/sec",
            "range": "stddev: 0.13790294761433491",
            "extra": "mean: 4.2877913264000025 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.14624061517589348,
            "unit": "iter/sec",
            "range": "stddev: 0.24863776123983725",
            "extra": "mean: 6.838045633199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 49.61542386297639,
            "unit": "iter/sec",
            "range": "stddev: 0.0001763481683522723",
            "extra": "mean: 20.15502281632651 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 31.653402289256462,
            "unit": "iter/sec",
            "range": "stddev: 0.000189699933025579",
            "extra": "mean: 31.592180545451562 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.262369076332131,
            "unit": "iter/sec",
            "range": "stddev: 0.006848340621886867",
            "extra": "mean: 88.79126524999965 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796262174696,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.142614721611871,
            "unit": "iter/sec",
            "range": "stddev: 0.008227266075298958",
            "extra": "mean: 466.71946660000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.981241009410625,
            "unit": "iter/sec",
            "range": "stddev: 0.008329068086750099",
            "extra": "mean: 504.73415160000036 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.256017352739848,
            "unit": "iter/sec",
            "range": "stddev: 0.012496251900200655",
            "extra": "mean: 796.1673442000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22276134178633478,
            "unit": "iter/sec",
            "range": "stddev: 0.01629732189309945",
            "extra": "mean: 4.489109250200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.357940332407741,
            "unit": "iter/sec",
            "range": "stddev: 0.005628635954426284",
            "extra": "mean: 119.64670244444322 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.567591746274566,
            "unit": "iter/sec",
            "range": "stddev: 0.00907952361318358",
            "extra": "mean: 280.30113060000303 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.9679611097228595,
            "unit": "iter/sec",
            "range": "stddev: 0.0022582439737232384",
            "extra": "mean: 336.93163860000084 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1680317165612972,
            "unit": "iter/sec",
            "range": "stddev: 0.008305138623602026",
            "extra": "mean: 856.1411354 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.47582509164336956,
            "unit": "iter/sec",
            "range": "stddev: 0.022609618260843473",
            "extra": "mean: 2.1016125832000028 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1940895393410032,
            "unit": "iter/sec",
            "range": "stddev: 0.010635207381353104",
            "extra": "mean: 5.152261185200004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1215511124458104,
            "unit": "iter/sec",
            "range": "stddev: 0.013796294309172523",
            "extra": "mean: 8.226991755799991 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.85662054821264,
            "unit": "iter/sec",
            "range": "stddev: 0.000384688326294271",
            "extra": "mean: 26.415458789472268 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.95255767202242,
            "unit": "iter/sec",
            "range": "stddev: 0.00012891032453592142",
            "extra": "mean: 41.74919495833388 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.700503036403907,
            "unit": "iter/sec",
            "range": "stddev: 0.0014749800014245058",
            "extra": "mean: 114.93588311111263 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796356730691,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.1087628580703246,
            "unit": "iter/sec",
            "range": "stddev: 0.014220106800963014",
            "extra": "mean: 474.21169059999215 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9465246716783362,
            "unit": "iter/sec",
            "range": "stddev: 0.015258513663787021",
            "extra": "mean: 513.7361034000037 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2241496130351284,
            "unit": "iter/sec",
            "range": "stddev: 0.01500339383795134",
            "extra": "mean: 816.8936128000098 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21196951007386122,
            "unit": "iter/sec",
            "range": "stddev: 0.06632835340377198",
            "extra": "mean: 4.717659627799998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.103202385582827,
            "unit": "iter/sec",
            "range": "stddev: 0.009515542071447496",
            "extra": "mean: 123.40799999999932 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.458417805851196,
            "unit": "iter/sec",
            "range": "stddev: 0.011556271025405632",
            "extra": "mean: 289.1495637999924 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7814421980731114,
            "unit": "iter/sec",
            "range": "stddev: 0.0013717595742350581",
            "extra": "mean: 359.5257167999989 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.0950592634980418,
            "unit": "iter/sec",
            "range": "stddev: 0.01396842816281972",
            "extra": "mean: 913.192585400003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4652384704701586,
            "unit": "iter/sec",
            "range": "stddev: 0.03937350548111384",
            "extra": "mean: 2.1494353185999957 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.18979963830639088,
            "unit": "iter/sec",
            "range": "stddev: 0.09136512331578815",
            "extra": "mean: 5.2687139392 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12247177232349656,
            "unit": "iter/sec",
            "range": "stddev: 0.048012601402711554",
            "extra": "mean: 8.165146801000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 38.65698723591943,
            "unit": "iter/sec",
            "range": "stddev: 0.00031471461678155135",
            "extra": "mean: 25.868544641027185 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 24.34271037873767,
            "unit": "iter/sec",
            "range": "stddev: 0.0004643016249223847",
            "extra": "mean: 41.080059879998316 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.746798031703614,
            "unit": "iter/sec",
            "range": "stddev: 0.0012131469921884384",
            "extra": "mean: 114.32755122221907 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796470518673,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4390600042553228,
            "unit": "iter/sec",
            "range": "stddev: 0.022801026416256667",
            "extra": "mean: 694.8980564000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4096899094138806,
            "unit": "iter/sec",
            "range": "stddev: 0.01804002489412072",
            "extra": "mean: 709.3758658000035 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9309825131381645,
            "unit": "iter/sec",
            "range": "stddev: 0.020331456870805308",
            "extra": "mean: 1.0741340313999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17121838391463146,
            "unit": "iter/sec",
            "range": "stddev: 0.10649873912078703",
            "extra": "mean: 5.840494327399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.554280611584075,
            "unit": "iter/sec",
            "range": "stddev: 0.002539360649040142",
            "extra": "mean: 180.04131766666376 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.356694590231212,
            "unit": "iter/sec",
            "range": "stddev: 0.011016435114687494",
            "extra": "mean: 424.32311939999465 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 1.9870510061682696,
            "unit": "iter/sec",
            "range": "stddev: 0.0060099509540079655",
            "extra": "mean: 503.25834459999606 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.7858039371425114,
            "unit": "iter/sec",
            "range": "stddev: 0.018610412651854234",
            "extra": "mean: 1.2725820687999971 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3428858629848639,
            "unit": "iter/sec",
            "range": "stddev: 0.020303811940447614",
            "extra": "mean: 2.9164223666 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13905438024928493,
            "unit": "iter/sec",
            "range": "stddev: 0.05584232019018057",
            "extra": "mean: 7.191431138000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.087505309275915,
            "unit": "iter/sec",
            "range": "stddev: 0.0832963106912757",
            "extra": "mean: 11.427878014199996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.017899952878725,
            "unit": "iter/sec",
            "range": "stddev: 0.0005378726387663907",
            "extra": "mean: 41.63561351999647 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.49119418993137,
            "unit": "iter/sec",
            "range": "stddev: 0.0008148267796849182",
            "extra": "mean: 64.55280256250084 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.053450490791668,
            "unit": "iter/sec",
            "range": "stddev: 0.0003643079985912605",
            "extra": "mean: 165.19504066666948 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796556603753,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5654038142917395,
            "unit": "iter/sec",
            "range": "stddev: 0.011452791685779395",
            "extra": "mean: 638.8128039999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4436134196856465,
            "unit": "iter/sec",
            "range": "stddev: 0.018775947782397797",
            "extra": "mean: 692.7062233999976 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.914199371571563,
            "unit": "iter/sec",
            "range": "stddev: 0.009818638479235338",
            "extra": "mean: 1.0938533006 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.17203966083193026,
            "unit": "iter/sec",
            "range": "stddev: 0.038145741285801775",
            "extra": "mean: 5.812613179800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 6.577628251039617,
            "unit": "iter/sec",
            "range": "stddev: 0.0005220654359008637",
            "extra": "mean: 152.03048300000026 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.766297544610398,
            "unit": "iter/sec",
            "range": "stddev: 0.00942019211561721",
            "extra": "mean: 361.49401280000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.367950333268501,
            "unit": "iter/sec",
            "range": "stddev: 0.0013140776271015199",
            "extra": "mean: 422.3061548000004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.9318734854047049,
            "unit": "iter/sec",
            "range": "stddev: 0.014685356533185",
            "extra": "mean: 1.0731070426000031 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.3837954250861195,
            "unit": "iter/sec",
            "range": "stddev: 0.027442052254144228",
            "extra": "mean: 2.6055547685999927 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.15622332735666314,
            "unit": "iter/sec",
            "range": "stddev: 0.03047520284643508",
            "extra": "mean: 6.401092697999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.09730787397520542,
            "unit": "iter/sec",
            "range": "stddev: 0.02103753763531088",
            "extra": "mean: 10.276660656 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 34.35834751823335,
            "unit": "iter/sec",
            "range": "stddev: 0.00028625097794593684",
            "extra": "mean: 29.105008600000865 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 21.602639536185425,
            "unit": "iter/sec",
            "range": "stddev: 0.00015764841330199748",
            "extra": "mean: 46.2906395454571 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 7.521504720042068,
            "unit": "iter/sec",
            "range": "stddev: 0.00045062726479343343",
            "extra": "mean: 132.95212025000325 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796647634690,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.102176285946248,
            "unit": "iter/sec",
            "range": "stddev: 0.004627724754183481",
            "extra": "mean: 475.69749820000095 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9569855660662578,
            "unit": "iter/sec",
            "range": "stddev: 0.011943972082922841",
            "extra": "mean: 510.98997220000086 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.1995836747930295,
            "unit": "iter/sec",
            "range": "stddev: 0.022574592903394763",
            "extra": "mean: 833.6225483999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21142852527505332,
            "unit": "iter/sec",
            "range": "stddev: 0.03657884479664034",
            "extra": "mean: 4.729730762200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 7.977092873742555,
            "unit": "iter/sec",
            "range": "stddev: 0.011015920863538364",
            "extra": "mean: 125.35895166666616 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.499584097177326,
            "unit": "iter/sec",
            "range": "stddev: 0.009796372168536663",
            "extra": "mean: 285.7482410000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.7996579319705854,
            "unit": "iter/sec",
            "range": "stddev: 0.014717557911359034",
            "extra": "mean: 357.1864935999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1314779116552631,
            "unit": "iter/sec",
            "range": "stddev: 0.0187302636695845",
            "extra": "mean: 883.7998423999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.46678461483006695,
            "unit": "iter/sec",
            "range": "stddev: 0.018253306214088976",
            "extra": "mean: 2.1423156810000052 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.19188315768482758,
            "unit": "iter/sec",
            "range": "stddev: 0.0992762316941114",
            "extra": "mean: 5.2115048139999995 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12057589100058586,
            "unit": "iter/sec",
            "range": "stddev: 0.05128141435755446",
            "extra": "mean: 8.293531913400011 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.68730189855691,
            "unit": "iter/sec",
            "range": "stddev: 0.00038514716422801234",
            "extra": "mean: 26.5341361578949 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.637928302469362,
            "unit": "iter/sec",
            "range": "stddev: 0.000692260365404374",
            "extra": "mean: 42.304891833331006 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.649483337816912,
            "unit": "iter/sec",
            "range": "stddev: 0.0017759269100318306",
            "extra": "mean: 115.61384200000033 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796738437249,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.834964564856579,
            "unit": "iter/sec",
            "range": "stddev: 0.02040984833380428",
            "extra": "mean: 352.73809499999516 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.642098245995189,
            "unit": "iter/sec",
            "range": "stddev: 0.019068869165089552",
            "extra": "mean: 378.4870610000098 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.6261213710615545,
            "unit": "iter/sec",
            "range": "stddev: 0.031955460198758744",
            "extra": "mean: 614.9602470000048 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2640862639365667,
            "unit": "iter/sec",
            "range": "stddev: 0.07872429682526046",
            "extra": "mean: 3.786641474999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.84806718798144,
            "unit": "iter/sec",
            "range": "stddev: 0.008763484130605086",
            "extra": "mean: 92.1823199166667 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.574063742348379,
            "unit": "iter/sec",
            "range": "stddev: 0.015657416491676145",
            "extra": "mean: 218.62397559999636 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.3206027599836103,
            "unit": "iter/sec",
            "range": "stddev: 0.016079064908807256",
            "extra": "mean: 301.15014420000534 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2920591247805948,
            "unit": "iter/sec",
            "range": "stddev: 0.030020633214721492",
            "extra": "mean: 773.9583900000014 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.554911856384042,
            "unit": "iter/sec",
            "range": "stddev: 0.044612193623929854",
            "extra": "mean: 1.8020880046000003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.2172182253852738,
            "unit": "iter/sec",
            "range": "stddev: 0.13368494127289685",
            "extra": "mean: 4.603665269000004 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12346128609269975,
            "unit": "iter/sec",
            "range": "stddev: 0.2297372147724046",
            "extra": "mean: 8.099705030199988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 49.20679119554796,
            "unit": "iter/sec",
            "range": "stddev: 0.0004469998827209673",
            "extra": "mean: 20.322398102042392 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 30.56735388282888,
            "unit": "iter/sec",
            "range": "stddev: 0.0018735319066219248",
            "extra": "mean: 32.714640718761956 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.887734328465486,
            "unit": "iter/sec",
            "range": "stddev: 0.0065722558594520425",
            "extra": "mean: 91.84647327273089 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796832085777,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.1169148237639175,
            "unit": "iter/sec",
            "range": "stddev: 0.006686672665352568",
            "extra": "mean: 472.385562600001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9575885803077282,
            "unit": "iter/sec",
            "range": "stddev: 0.00852036339577003",
            "extra": "mean: 510.8325671999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2022507945945378,
            "unit": "iter/sec",
            "range": "stddev: 0.0576310654390681",
            "extra": "mean: 831.773207800002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.22806094224411047,
            "unit": "iter/sec",
            "range": "stddev: 0.007214357693136555",
            "extra": "mean: 4.384792898599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.299519630258951,
            "unit": "iter/sec",
            "range": "stddev: 0.004946936299862087",
            "extra": "mean: 120.48890111111159 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.524890643757407,
            "unit": "iter/sec",
            "range": "stddev: 0.007673417881449562",
            "extra": "mean: 283.69674440000097 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.985192161455422,
            "unit": "iter/sec",
            "range": "stddev: 0.0009994778262490693",
            "extra": "mean: 334.9868102000016 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1763744956002313,
            "unit": "iter/sec",
            "range": "stddev: 0.008924282848034412",
            "extra": "mean: 850.0694326000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.48437580142095427,
            "unit": "iter/sec",
            "range": "stddev: 0.015854710930637703",
            "extra": "mean: 2.0645127132000027 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1954736176250968,
            "unit": "iter/sec",
            "range": "stddev: 0.07266180266213294",
            "extra": "mean: 5.115779879400003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12350195773515091,
            "unit": "iter/sec",
            "range": "stddev: 0.017933430752749727",
            "extra": "mean: 8.097037636800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 38.2930654457947,
            "unit": "iter/sec",
            "range": "stddev: 0.0001256494960373795",
            "extra": "mean: 26.114388815790637 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 24.2001252834445,
            "unit": "iter/sec",
            "range": "stddev: 0.0001239418727091066",
            "extra": "mean: 41.32210012499845 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.729930952094744,
            "unit": "iter/sec",
            "range": "stddev: 0.0004896802716377218",
            "extra": "mean: 114.5484432222285 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1796924944555,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.5215119264987202,
            "unit": "iter/sec",
            "range": "stddev: 0.007824947862439185",
            "extra": "mean: 657.2409868000079 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.4359783468411584,
            "unit": "iter/sec",
            "range": "stddev: 0.00765601159310383",
            "extra": "mean: 696.3893307999967 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9512129648663641,
            "unit": "iter/sec",
            "range": "stddev: 0.008136104850412154",
            "extra": "mean: 1.0512892873999988 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.18271371255770377,
            "unit": "iter/sec",
            "range": "stddev: 0.024735664042968206",
            "extra": "mean: 5.473042969800008 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.692335137536797,
            "unit": "iter/sec",
            "range": "stddev: 0.00394751885556283",
            "extra": "mean: 175.6748286666626 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.471328040077503,
            "unit": "iter/sec",
            "range": "stddev: 0.009500924142604651",
            "extra": "mean: 404.6407372000033 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.1300666567467577,
            "unit": "iter/sec",
            "range": "stddev: 0.0029782298805469307",
            "extra": "mean: 469.4688763999977 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8387732664116468,
            "unit": "iter/sec",
            "range": "stddev: 0.009274140128585023",
            "extra": "mean: 1.1922173011999972 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.350197136463524,
            "unit": "iter/sec",
            "range": "stddev: 0.012059032331519918",
            "extra": "mean: 2.8555344857999954 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.14354773236917678,
            "unit": "iter/sec",
            "range": "stddev: 0.03907208019311191",
            "extra": "mean: 6.966323908399994 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.09064438661435904,
            "unit": "iter/sec",
            "range": "stddev: 0.08180615736703664",
            "extra": "mean: 11.03212275300001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.441364407066697,
            "unit": "iter/sec",
            "range": "stddev: 0.0002360920744006421",
            "extra": "mean: 40.914246166669464 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.636240869125729,
            "unit": "iter/sec",
            "range": "stddev: 0.00023948580509486532",
            "extra": "mean: 63.95399050001416 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.127346471160696,
            "unit": "iter/sec",
            "range": "stddev: 0.0009947687468322998",
            "extra": "mean: 163.20278357142928 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797015933322,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.103550630312583,
            "unit": "iter/sec",
            "range": "stddev: 0.012624282250230932",
            "extra": "mean: 475.3867035999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.934037812357019,
            "unit": "iter/sec",
            "range": "stddev: 0.017277752029046585",
            "extra": "mean: 517.0529726000012 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2307329622427632,
            "unit": "iter/sec",
            "range": "stddev: 0.01952092530321526",
            "extra": "mean: 812.5239436000002 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21557403811361314,
            "unit": "iter/sec",
            "range": "stddev: 0.06256519000123426",
            "extra": "mean: 4.638777511199999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.274556362993428,
            "unit": "iter/sec",
            "range": "stddev: 0.006932056899391588",
            "extra": "mean: 120.85240055555522 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.5493801918266383,
            "unit": "iter/sec",
            "range": "stddev: 0.009500921442194412",
            "extra": "mean: 281.7393307999964 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.8372056686173326,
            "unit": "iter/sec",
            "range": "stddev: 0.004787208897612503",
            "extra": "mean: 352.4594677999971 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1686922248642464,
            "unit": "iter/sec",
            "range": "stddev: 0.011183169646796243",
            "extra": "mean: 855.6572712000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.47268851010710994,
            "unit": "iter/sec",
            "range": "stddev: 0.020505667801706765",
            "extra": "mean: 2.1155580865999952 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.19027678785412086,
            "unit": "iter/sec",
            "range": "stddev: 0.03580360016785734",
            "extra": "mean: 5.255501794399999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1165615966229734,
            "unit": "iter/sec",
            "range": "stddev: 0.12131911096066722",
            "extra": "mean: 8.5791549616 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 38.24502451327707,
            "unit": "iter/sec",
            "range": "stddev: 0.00013040352484783185",
            "extra": "mean: 26.147192026320756 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 24.253360067780743,
            "unit": "iter/sec",
            "range": "stddev: 0.00019504573716159915",
            "extra": "mean: 41.23140039999839 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.683573281528496,
            "unit": "iter/sec",
            "range": "stddev: 0.0015154481518400292",
            "extra": "mean: 115.15996555555968 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797097661905,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 3.2575627665141624,
            "unit": "iter/sec",
            "range": "stddev: 0.008136342144671427",
            "extra": "mean: 306.97796839999967 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 3.045382331355369,
            "unit": "iter/sec",
            "range": "stddev: 0.005461272678094845",
            "extra": "mean: 328.36599519999936 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 2.0111030473297644,
            "unit": "iter/sec",
            "range": "stddev: 0.009352768308948564",
            "extra": "mean: 497.2395628000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.34938491836072416,
            "unit": "iter/sec",
            "range": "stddev: 0.010496748835744309",
            "extra": "mean: 2.862172771200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 12.390640469327542,
            "unit": "iter/sec",
            "range": "stddev: 0.004754442729687337",
            "extra": "mean: 80.70607830769151 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 5.30519041580427,
            "unit": "iter/sec",
            "range": "stddev: 0.004692088236737612",
            "extra": "mean: 188.49464800000013 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 4.542483278235592,
            "unit": "iter/sec",
            "range": "stddev: 0.0015361351309154093",
            "extra": "mean: 220.1439033999975 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.7825371113023325,
            "unit": "iter/sec",
            "range": "stddev: 0.0037840285368601965",
            "extra": "mean: 560.9981378000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.7150505967585612,
            "unit": "iter/sec",
            "range": "stddev: 0.006147725552870154",
            "extra": "mean: 1.3985024339999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.2914805338702123,
            "unit": "iter/sec",
            "range": "stddev: 0.027193506426552758",
            "extra": "mean: 3.430760835800001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.18760198416483642,
            "unit": "iter/sec",
            "range": "stddev: 0.009485170727941899",
            "extra": "mean: 5.3304340274 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 54.19140338646525,
            "unit": "iter/sec",
            "range": "stddev: 0.00010937699299210681",
            "extra": "mean: 18.45311133333296 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 34.878493999724746,
            "unit": "iter/sec",
            "range": "stddev: 0.00009045339516795665",
            "extra": "mean: 28.67096268571377 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 13.228320974988433,
            "unit": "iter/sec",
            "range": "stddev: 0.00023875169325953668",
            "extra": "mean: 75.59538371428687 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797181646410,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4910290965540065,
            "unit": "iter/sec",
            "range": "stddev: 0.008342416915028801",
            "extra": "mean: 670.6777234000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.3885850009186198,
            "unit": "iter/sec",
            "range": "stddev: 0.0160996243223792",
            "extra": "mean: 720.1575699999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9467844654030212,
            "unit": "iter/sec",
            "range": "stddev: 0.007663781258971296",
            "extra": "mean: 1.0562065987999987 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1791556675073252,
            "unit": "iter/sec",
            "range": "stddev: 0.021360800822279424",
            "extra": "mean: 5.581738015400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.751441709340027,
            "unit": "iter/sec",
            "range": "stddev: 0.000778235491347803",
            "extra": "mean: 173.8694488333342 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.423327878512734,
            "unit": "iter/sec",
            "range": "stddev: 0.009616137751719243",
            "extra": "mean: 412.6556744000027 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.0585550889844932,
            "unit": "iter/sec",
            "range": "stddev: 0.0021580686578533768",
            "extra": "mean: 485.7776240000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8151490703381448,
            "unit": "iter/sec",
            "range": "stddev: 0.016314059090402195",
            "extra": "mean: 1.2267694785999992 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.34221488757434004,
            "unit": "iter/sec",
            "range": "stddev: 0.019259759537003786",
            "extra": "mean: 2.9221405506000027 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.1412414853081171,
            "unit": "iter/sec",
            "range": "stddev: 0.024203728014331582",
            "extra": "mean: 7.080072811599996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.0880850517941308,
            "unit": "iter/sec",
            "range": "stddev: 0.12677329973905177",
            "extra": "mean: 11.352664040399997 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.247847812918014,
            "unit": "iter/sec",
            "range": "stddev: 0.0006914136299881315",
            "extra": "mean: 41.24077352000086 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.67970595816137,
            "unit": "iter/sec",
            "range": "stddev: 0.0006524747008547135",
            "extra": "mean: 63.77670618749676 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.111916467187153,
            "unit": "iter/sec",
            "range": "stddev: 0.0012373629629777209",
            "extra": "mean: 163.61480157143302 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797273554100,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.1571465273674337,
            "unit": "iter/sec",
            "range": "stddev: 0.010338104587311844",
            "extra": "mean: 463.5753701999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9804384701308835,
            "unit": "iter/sec",
            "range": "stddev: 0.013290495836210886",
            "extra": "mean: 504.9386865999992 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.257317483396014,
            "unit": "iter/sec",
            "range": "stddev: 0.010591014270759777",
            "extra": "mean: 795.3440663999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.21286400377543493,
            "unit": "iter/sec",
            "range": "stddev: 0.0209325981737626",
            "extra": "mean: 4.697835154200002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.301794654018732,
            "unit": "iter/sec",
            "range": "stddev: 0.006995213388940291",
            "extra": "mean: 120.45588233333622 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.521737189222609,
            "unit": "iter/sec",
            "range": "stddev: 0.011506503393027938",
            "extra": "mean: 283.9507738000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.9104014609637963,
            "unit": "iter/sec",
            "range": "stddev: 0.0014032266257609349",
            "extra": "mean: 343.5952095999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.1396664851551785,
            "unit": "iter/sec",
            "range": "stddev: 0.009808895391642475",
            "extra": "mean: 877.4496863999985 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.45387530023760303,
            "unit": "iter/sec",
            "range": "stddev: 0.09246080245761415",
            "extra": "mean: 2.2032483360000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.18884675978454474,
            "unit": "iter/sec",
            "range": "stddev: 0.04139210924926677",
            "extra": "mean: 5.295298691600005 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1174927900548208,
            "unit": "iter/sec",
            "range": "stddev: 0.04949826770088458",
            "extra": "mean: 8.5111605532 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 37.204384570794424,
            "unit": "iter/sec",
            "range": "stddev: 0.00012004282799446004",
            "extra": "mean: 26.878552394735852 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 23.469447969404015,
            "unit": "iter/sec",
            "range": "stddev: 0.0008573459450224387",
            "extra": "mean: 42.608586333332234 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 8.471765272460555,
            "unit": "iter/sec",
            "range": "stddev: 0.0022176550510377307",
            "extra": "mean: 118.03915333333572 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797374582588,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.8620500938892404,
            "unit": "iter/sec",
            "range": "stddev: 0.01714043284797781",
            "extra": "mean: 349.3998941999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.757493634685797,
            "unit": "iter/sec",
            "range": "stddev: 0.013691368507397083",
            "extra": "mean: 362.64816260000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.7911478946958534,
            "unit": "iter/sec",
            "range": "stddev: 0.01651898875396515",
            "extra": "mean: 558.3011893999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.30248163963201935,
            "unit": "iter/sec",
            "range": "stddev: 0.0677604384484171",
            "extra": "mean: 3.3059857821999996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 11.419432587179852,
            "unit": "iter/sec",
            "range": "stddev: 0.007656401958793825",
            "extra": "mean: 87.5700252499989 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.789548370159088,
            "unit": "iter/sec",
            "range": "stddev: 0.009091535746048447",
            "extra": "mean: 208.7879529999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.8239043030687907,
            "unit": "iter/sec",
            "range": "stddev: 0.010309868629093564",
            "extra": "mean: 261.51282060000085 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.5280239449395738,
            "unit": "iter/sec",
            "range": "stddev: 0.0288715887196679",
            "extra": "mean: 654.4400061999979 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5964279283412351,
            "unit": "iter/sec",
            "range": "stddev: 0.042825680875929036",
            "extra": "mean: 1.6766485143999972 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.24802858530517125,
            "unit": "iter/sec",
            "range": "stddev: 0.046733367029562746",
            "extra": "mean: 4.0317933466 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.15376422917324206,
            "unit": "iter/sec",
            "range": "stddev: 0.2140293531946334",
            "extra": "mean: 6.503463161600001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 49.498048653772265,
            "unit": "iter/sec",
            "range": "stddev: 0.00011649474504014426",
            "extra": "mean: 20.20281662000002 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 31.629325684403476,
            "unit": "iter/sec",
            "range": "stddev: 0.00047083783299101394",
            "extra": "mean: 31.616228874999486 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.890954568238861,
            "unit": "iter/sec",
            "range": "stddev: 0.001187906028909744",
            "extra": "mean: 84.09753769230886 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797429670265,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.807911745325648,
            "unit": "iter/sec",
            "range": "stddev: 0.02250526468954622",
            "extra": "mean: 356.1365493999972 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.57170656100451,
            "unit": "iter/sec",
            "range": "stddev: 0.022639716279342324",
            "extra": "mean: 388.8468517999968 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.6992613201269247,
            "unit": "iter/sec",
            "range": "stddev: 0.03655456546907611",
            "extra": "mean: 588.4910037999958 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.28667933286176583,
            "unit": "iter/sec",
            "range": "stddev: 0.05808622721471207",
            "extra": "mean: 3.4882179681999985 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.355023135494037,
            "unit": "iter/sec",
            "range": "stddev: 0.009592098842260905",
            "extra": "mean: 96.57148872727171 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.373913996519867,
            "unit": "iter/sec",
            "range": "stddev: 0.01739776652215138",
            "extra": "mean: 228.62818080000125 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.364267712146873,
            "unit": "iter/sec",
            "range": "stddev: 0.01590137727309687",
            "extra": "mean: 297.24150559999885 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.3610161406826558,
            "unit": "iter/sec",
            "range": "stddev: 0.01941007222525789",
            "extra": "mean: 734.7451438000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5376109228666595,
            "unit": "iter/sec",
            "range": "stddev: 0.036535189239323786",
            "extra": "mean: 1.8600812547999965 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.2153636367001128,
            "unit": "iter/sec",
            "range": "stddev: 0.275615794982229",
            "extra": "mean: 4.6433094059999975 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.13495911370072128,
            "unit": "iter/sec",
            "range": "stddev: 0.36337583849299715",
            "extra": "mean: 7.4096515054000065 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 50.9436231375659,
            "unit": "iter/sec",
            "range": "stddev: 0.0007477593398727985",
            "extra": "mean: 19.629542196079072 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 32.57988277006008,
            "unit": "iter/sec",
            "range": "stddev: 0.0009432520192476152",
            "extra": "mean: 30.693787545453343 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 11.537239403470519,
            "unit": "iter/sec",
            "range": "stddev: 0.002532235155519751",
            "extra": "mean: 86.67584723076735 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797499292279,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.099427037137546,
            "unit": "iter/sec",
            "range": "stddev: 0.008158926691693496",
            "extra": "mean: 476.3204351999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.9387965520421966,
            "unit": "iter/sec",
            "range": "stddev: 0.012810619420812294",
            "extra": "mean: 515.7838757999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.2324010134384522,
            "unit": "iter/sec",
            "range": "stddev: 0.009105580172288397",
            "extra": "mean: 811.4241948 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.2610507463665236,
            "unit": "iter/sec",
            "range": "stddev: 0.023215009134916753",
            "extra": "mean: 3.830672824800003 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 8.598050124448159,
            "unit": "iter/sec",
            "range": "stddev: 0.006812516706938025",
            "extra": "mean: 116.30543966666886 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 3.6680185403313232,
            "unit": "iter/sec",
            "range": "stddev: 0.010092398351074682",
            "extra": "mean: 272.62675719999834 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.104743976953029,
            "unit": "iter/sec",
            "range": "stddev: 0.0014787803433718538",
            "extra": "mean: 322.08774939999785 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.2192474200810575,
            "unit": "iter/sec",
            "range": "stddev: 0.010192997379779448",
            "extra": "mean: 820.1780733999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.4953777720339579,
            "unit": "iter/sec",
            "range": "stddev: 0.02473182798505015",
            "extra": "mean: 2.0186614266000023 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.20277126056741052,
            "unit": "iter/sec",
            "range": "stddev: 0.024552191057975407",
            "extra": "mean: 4.931665351400002 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.12590348590142242,
            "unit": "iter/sec",
            "range": "stddev: 0.04416753881662516",
            "extra": "mean: 7.9425918420000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 44.70752462570895,
            "unit": "iter/sec",
            "range": "stddev: 0.00025698685054106077",
            "extra": "mean: 22.367599377777953 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 28.30704349043285,
            "unit": "iter/sec",
            "range": "stddev: 0.0002483250857038604",
            "extra": "mean: 35.32689665517268 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.124956469130597,
            "unit": "iter/sec",
            "range": "stddev: 0.00042839581006156327",
            "extra": "mean: 98.76585672727019 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797585220149,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 3.152596072386094,
            "unit": "iter/sec",
            "range": "stddev: 0.009245638542232915",
            "extra": "mean: 317.1988980000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.9034193380822324,
            "unit": "iter/sec",
            "range": "stddev: 0.014318645329517665",
            "extra": "mean: 344.42148500000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.9405521203625888,
            "unit": "iter/sec",
            "range": "stddev: 0.012549905362069382",
            "extra": "mean: 515.3172592000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.3154236803084969,
            "unit": "iter/sec",
            "range": "stddev: 0.0896199322003063",
            "extra": "mean: 3.170339015200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 12.081761083003396,
            "unit": "iter/sec",
            "range": "stddev: 0.004836278445798354",
            "extra": "mean: 82.76939041666687 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 5.191597452822934,
            "unit": "iter/sec",
            "range": "stddev: 0.008008898950065697",
            "extra": "mean: 192.61894033333604 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 4.281926390862678,
            "unit": "iter/sec",
            "range": "stddev: 0.0030120337925323617",
            "extra": "mean: 233.53974560000097 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.5956611374659504,
            "unit": "iter/sec",
            "range": "stddev: 0.05101356364203998",
            "extra": "mean: 626.6994767999975 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.6454501988286094,
            "unit": "iter/sec",
            "range": "stddev: 0.04637451957221485",
            "extra": "mean: 1.5493062080000015 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.26746884524762843,
            "unit": "iter/sec",
            "range": "stddev: 0.0683817860444085",
            "extra": "mean: 3.738753195999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.17464143945180277,
            "unit": "iter/sec",
            "range": "stddev: 0.05108113385362509",
            "extra": "mean: 5.726017852000001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 54.99082263348637,
            "unit": "iter/sec",
            "range": "stddev: 0.00035029418064631476",
            "extra": "mean: 18.184852528302702 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 35.18269048715185,
            "unit": "iter/sec",
            "range": "stddev: 0.00039125188698289274",
            "extra": "mean: 28.42306788234924 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 13.296251215709388,
            "unit": "iter/sec",
            "range": "stddev: 0.0006421181049158435",
            "extra": "mean: 75.209168642851 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797670735891,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 1.4895972499856371,
            "unit": "iter/sec",
            "range": "stddev: 0.009068635387329315",
            "extra": "mean: 671.3223994000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 1.405933396716073,
            "unit": "iter/sec",
            "range": "stddev: 0.011060366307181489",
            "extra": "mean: 711.2712467999997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 0.9462455495876515,
            "unit": "iter/sec",
            "range": "stddev: 0.011011508221864015",
            "extra": "mean: 1.0568081407999999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.1798769605312381,
            "unit": "iter/sec",
            "range": "stddev: 0.04471691678383012",
            "extra": "mean: 5.559355667599999 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 5.719229339870791,
            "unit": "iter/sec",
            "range": "stddev: 0.0006831071149097951",
            "extra": "mean: 174.84873233333076 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 2.410354129696339,
            "unit": "iter/sec",
            "range": "stddev: 0.00753659738125901",
            "extra": "mean: 414.87679660000083 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 2.048371436901866,
            "unit": "iter/sec",
            "range": "stddev: 0.004924727370581298",
            "extra": "mean: 488.1927086000019 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 0.8050920610816255,
            "unit": "iter/sec",
            "range": "stddev: 0.005146898617976109",
            "extra": "mean: 1.2420939769999961 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.33264504027167036,
            "unit": "iter/sec",
            "range": "stddev: 0.026165084365535614",
            "extra": "mean: 3.006207455200001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.13547965122849653,
            "unit": "iter/sec",
            "range": "stddev: 0.08520014257967204",
            "extra": "mean: 7.3811822729999905 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.08571192156300511,
            "unit": "iter/sec",
            "range": "stddev: 0.05246126358167018",
            "extra": "mean: 11.66698846280001 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 24.131169011618184,
            "unit": "iter/sec",
            "range": "stddev: 0.0007662887676709142",
            "extra": "mean: 41.440180519996375 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 15.638253786606358,
            "unit": "iter/sec",
            "range": "stddev: 0.0007224737857207379",
            "extra": "mean: 63.945758499997396 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 6.115208049100128,
            "unit": "iter/sec",
            "range": "stddev: 0.00131075039242643",
            "extra": "mean: 163.52673400002362 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "nbx-liz",
            "username": "nbx-liz",
            "email": "nobuyuki.tachibana.0305@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24529c169c190ccabdcfa10d9a64965b0b073380",
          "message": "feat(policy): promote managed Git safeguards\n\nPromote the independently reviewed policy-only patch to the default branch for Issue #147 acceptance.",
          "timestamp": "2026-08-01T22:48:30Z",
          "url": "https://github.com/nbx-liz/pycatdap/commit/24529c169c190ccabdcfa10d9a64965b0b073380"
        },
        "date": 1797757412055,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100]",
            "value": 2.910943593642877,
            "unit": "iter/sec",
            "range": "stddev: 0.01683621213639145",
            "extra": "mean: 343.53121859999976 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[1000]",
            "value": 2.746065470758192,
            "unit": "iter/sec",
            "range": "stddev: 0.01577499607996312",
            "extra": "mean: 364.1573774000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[10000]",
            "value": 1.8430837264309057,
            "unit": "iter/sec",
            "range": "stddev: 0.022734019145793823",
            "extra": "mean: 542.5689487999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap1.py::test_catdap1_categorical[100000]",
            "value": 0.28168424675693526,
            "unit": "iter/sec",
            "range": "stddev: 0.07201027874434113",
            "extra": "mean: 3.550074281799996 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-5]",
            "value": 10.943268617235082,
            "unit": "iter/sec",
            "range": "stddev: 0.008719547103501195",
            "extra": "mean: 91.38037591666641 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[100-10]",
            "value": 4.586440975024467,
            "unit": "iter/sec",
            "range": "stddev: 0.01819616859621388",
            "extra": "mean: 218.03398439999881 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-5]",
            "value": 3.1680198563577266,
            "unit": "iter/sec",
            "range": "stddev: 0.04382585395787078",
            "extra": "mean: 315.6545871999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[1000-10]",
            "value": 1.4091007370817652,
            "unit": "iter/sec",
            "range": "stddev: 0.025593196292482138",
            "extra": "mean: 709.6724696000024 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-5]",
            "value": 0.5593216017019722,
            "unit": "iter/sec",
            "range": "stddev: 0.03443634386493301",
            "extra": "mean: 1.7878801693999975 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_catdap2.py::test_catdap2_mixed[10000-10]",
            "value": 0.22392408795568836,
            "unit": "iter/sec",
            "range": "stddev: 0.09338908864951276",
            "extra": "mean: 4.4657991426 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_discovery.py::test_discover_error_slices_adult_like",
            "value": 0.1394031485443683,
            "unit": "iter/sec",
            "range": "stddev: 0.4099708992519531",
            "extra": "mean: 7.173439125599998 sec\nrounds: 5"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[1000]",
            "value": 50.05893653852224,
            "unit": "iter/sec",
            "range": "stddev: 0.0002737976899070085",
            "extra": "mean: 19.976453139999535 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[10000]",
            "value": 32.303168422894615,
            "unit": "iter/sec",
            "range": "stddev: 0.00020839396889987789",
            "extra": "mean: 30.95671566666686 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/bench_pooling.py::test_optimal_binning_bottom_up[100000]",
            "value": 10.995019374419167,
            "unit": "iter/sec",
            "range": "stddev: 0.003444980664517783",
            "extra": "mean: 90.95027175000563 msec\nrounds: 12"
          }
        ]
      }
    ]
  }
}