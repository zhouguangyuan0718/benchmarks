## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by real time (slowest first).

| Benchmark | Configuration | Real | User | Sys |
| --- | --- | ---: | ---: | ---: |
| Uber_zap | LLGoFullLTONoGlobalDCE | 181698.6 ms | 185473.3 ms | 5324.6 ms |
| Uber_zap | LLGoNoLTO | 158103.1 ms | 149982.2 ms | 9525.9 ms |
| K8s_workqueue | LLGoNoLTO | 157581.2 ms | 145992.0 ms | 11422.1 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 146213.4 ms | 159408.9 ms | 3194.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 141783.3 ms | 146624.3 ms | 4160.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 127004.9 ms | 127673.5 ms | 3043.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 120980.5 ms | 132898.8 ms | 3376.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 108019.5 ms | 120029.7 ms | 2739.3 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 103972.4 ms | 108921.1 ms | 2895.2 ms |
| Toml | LLGoFullLTONoGlobalDCE | 103055.2 ms | 100341.7 ms | 3874.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 101578.3 ms | 106157.2 ms | 2791.7 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 99442.1 ms | 96130.8 ms | 4466.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 78628.1 ms | 75421.4 ms | 2047.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 74603.9 ms | 86091.2 ms | 2385.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 73855.3 ms | 68686.3 ms | 1895.2 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 64156.0 ms | 69904.1 ms | 1979.3 ms |
| Aws_restjson | LLGoNoLTO | 64111.4 ms | 76211.0 ms | 4238.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 62429.5 ms | 68796.6 ms | 1991.8 ms |
| Gorm_schema | LLGoNoLTO | 55114.0 ms | 50489.0 ms | 3344.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 38736.6 ms | 42300.1 ms | 1521.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 28303.1 ms | 32786.9 ms | 1351.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 27667.6 ms | 31882.5 ms | 1426.0 ms |
| Toml | LLGoNoLTO | 17058.3 ms | 20643.1 ms | 1738.8 ms |
| Dustin_humanize | LLGoNoLTO | 9762.1 ms | 12737.3 ms | 1319.7 ms |
| Aws_restjson | Go | 8484.8 ms | 8151.0 ms | 644.5 ms |
| Gorm_schema | Go | 6415.8 ms | 5939.5 ms | 387.7 ms |
| Uber_zap | Go | 3285.6 ms | 5541.7 ms | 422.0 ms |
| K8s_workqueue | Go | 1894.1 ms | 2405.8 ms | 340.7 ms |
| Toml | Go | 801.5 ms | 1516.6 ms | 177.4 ms |
| Dustin_humanize | Go | 325.7 ms | 536.2 ms | 102.0 ms |

### Configuration totals

| Configuration | Total real | Cases |
| --- | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 672950.8 ms | 6 |
| LLGoFullLTOGlobalDCEPlugin | 557754.5 ms | 6 |
| LLGoNoLTO | 461730.0 ms | 6 |
| LLGoFullLTOGlobalDCE | 451423.0 ms | 6 |
| Go | 21207.5 ms | 6 |

Dependency download details are in `download-timings.log`.
