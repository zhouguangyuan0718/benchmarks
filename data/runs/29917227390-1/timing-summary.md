## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by real time (slowest first).

| Benchmark | Configuration | Real | User | Sys |
| --- | --- | ---: | ---: | ---: |
| Hugo_hugolib | LLGoFullLTONoGlobalDCE | 674015.1 ms | 736479.6 ms | 9955.5 ms |
| Hugo_hugolib | LLGoFullLTOGlobalDCE | 664625.4 ms | 726492.1 ms | 9663.9 ms |
| Hugo_hugolib | LLGoFullLTOGlobalDCEPlugin | 661838.4 ms | 723680.7 ms | 9788.9 ms |
| Hugo_hugolib | LLGoNoLTO | 617918.0 ms | 653353.6 ms | 25651.2 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 169339.4 ms | 179482.6 ms | 5262.9 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 137804.0 ms | 151099.4 ms | 2915.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 132881.5 ms | 146765.8 ms | 3030.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 122728.7 ms | 136231.9 ms | 3044.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 117884.8 ms | 129922.1 ms | 3292.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 117770.6 ms | 127984.9 ms | 3058.7 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 93945.8 ms | 105018.2 ms | 2389.7 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 91260.2 ms | 102079.4 ms | 2400.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 81986.7 ms | 93848.6 ms | 2359.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 74702.3 ms | 76835.0 ms | 3459.8 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 71067.5 ms | 75507.9 ms | 3314.0 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 67917.0 ms | 74356.7 ms | 1866.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 62587.0 ms | 69175.6 ms | 1869.4 ms |
| Aws_restjson | LLGoNoLTO | 59222.1 ms | 72054.5 ms | 3686.4 ms |
| Toml | LLGoFullLTONoGlobalDCE | 56743.0 ms | 62367.7 ms | 1564.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 48560.2 ms | 54889.4 ms | 1768.0 ms |
| Uber_zap | LLGoNoLTO | 33697.9 ms | 45016.0 ms | 2778.6 ms |
| Gorm_schema | LLGoNoLTO | 31109.9 ms | 37185.7 ms | 2335.7 ms |
| Hugo_hugolib | Go | 24094.8 ms | 82960.7 ms | 3712.7 ms |
| K8s_workqueue | LLGoNoLTO | 20783.7 ms | 31276.1 ms | 2378.0 ms |
| Toml | LLGoNoLTO | 15411.2 ms | 20820.8 ms | 1578.7 ms |
| Aws_restjson | Go | 3324.9 ms | 7280.5 ms | 590.2 ms |
| Gorm_schema | Go | 2150.8 ms | 5227.4 ms | 344.0 ms |
| Uber_zap | Go | 1964.8 ms | 5174.7 ms | 358.8 ms |
| K8s_workqueue | Go | 973.2 ms | 2162.4 ms | 226.6 ms |
| Toml | Go | 806.2 ms | 1594.9 ms | 142.5 ms |

### Configuration totals

| Configuration | Total real | Cases |
| --- | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1199764.3 ms | 6 |
| LLGoFullLTOGlobalDCE | 1124400.8 ms | 6 |
| LLGoFullLTOGlobalDCEPlugin | 1123492.7 ms | 6 |
| LLGoNoLTO | 778142.7 ms | 6 |
| Go | 33314.6 ms | 6 |

Dependency download details are in `download-timings.log`.
