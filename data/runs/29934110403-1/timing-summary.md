## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by real time (slowest first).

| Benchmark | Configuration | Real | User | Sys |
| --- | --- | ---: | ---: | ---: |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 191917.6 ms | 190055.4 ms | 3594.7 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 176312.1 ms | 178798.1 ms | 5650.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 176256.5 ms | 179023.4 ms | 5299.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 149302.6 ms | 144581.8 ms | 2750.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 140061.6 ms | 135939.7 ms | 3147.7 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 134829.1 ms | 145586.3 ms | 3298.7 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 123005.1 ms | 134966.0 ms | 2983.7 ms |
| Aws_restjson | LLGoNoLTO | 114712.4 ms | 125288.4 ms | 6438.6 ms |
| Toml | LLGoNoLTO | 108802.3 ms | 100202.1 ms | 8101.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 94274.4 ms | 103433.6 ms | 2402.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 93379.6 ms | 106356.6 ms | 2401.1 ms |
| Toml | LLGoFullLTONoGlobalDCE | 81458.5 ms | 85935.4 ms | 3457.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 69319.9 ms | 72302.7 ms | 1844.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 66739.2 ms | 73075.1 ms | 1928.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 66634.5 ms | 71300.9 ms | 1863.1 ms |
| Uber_zap | LLGoNoLTO | 64461.5 ms | 62165.2 ms | 3499.4 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 57397.0 ms | 54583.9 ms | 1518.1 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 55121.7 ms | 56662.5 ms | 1617.5 ms |
| Gorm_schema | LLGoNoLTO | 50375.8 ms | 51747.0 ms | 2876.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 44845.0 ms | 41672.7 ms | 1482.6 ms |
| Toml | LLGoFullLTOGlobalDCE | 40624.5 ms | 45718.3 ms | 1389.1 ms |
| K8s_workqueue | LLGoNoLTO | 39984.1 ms | 43017.5 ms | 3047.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 32394.2 ms | 35413.1 ms | 1350.2 ms |
| Dustin_humanize | LLGoNoLTO | 18138.3 ms | 16651.8 ms | 1447.6 ms |
| Gorm_schema | Go | 4900.9 ms | 6028.4 ms | 318.6 ms |
| Uber_zap | Go | 4629.0 ms | 5890.6 ms | 384.9 ms |
| Aws_restjson | Go | 3196.0 ms | 7052.6 ms | 540.1 ms |
| Toml | Go | 1508.0 ms | 1895.5 ms | 235.5 ms |
| K8s_workqueue | Go | 938.3 ms | 2153.9 ms | 196.3 ms |
| Dustin_humanize | Go | 741.3 ms | 680.5 ms | 106.3 ms |

### Configuration totals

| Configuration | Total real | Cases |
| --- | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 672403.1 ms | 6 |
| LLGoFullLTOGlobalDCEPlugin | 617850.8 ms | 6 |
| LLGoFullLTOGlobalDCE | 503619.3 ms | 6 |
| LLGoNoLTO | 396474.4 ms | 6 |
| Go | 15913.5 ms | 6 |

Dependency download details are in `download-timings.log`.
