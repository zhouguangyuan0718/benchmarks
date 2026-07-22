## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by real time (slowest first).

| Benchmark | Configuration | Real | User | Sys |
| --- | --- | ---: | ---: | ---: |
| Hugo_hugolib | LLGoFullLTOGlobalDCE | 741295.9 ms | 803376.3 ms | 13472.3 ms |
| Hugo_hugolib | LLGoFullLTONoGlobalDCE | 705569.1 ms | 767437.8 ms | 11269.3 ms |
| Hugo_hugolib | LLGoFullLTOGlobalDCEPlugin | 670617.7 ms | 737403.9 ms | 9184.8 ms |
| Hugo_hugolib | LLGoNoLTO | 458610.7 ms | 510371.5 ms | 14379.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 143916.6 ms | 157213.4 ms | 2656.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 140739.5 ms | 151599.2 ms | 4568.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 124728.4 ms | 139695.9 ms | 2779.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 122301.7 ms | 136888.9 ms | 2563.3 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 107841.8 ms | 120513.8 ms | 2344.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 96789.8 ms | 108535.1 ms | 2343.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 95097.0 ms | 106843.2 ms | 2209.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 91718.8 ms | 103110.1 ms | 2212.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 81196.6 ms | 93600.5 ms | 2197.7 ms |
| Toml | LLGoNoLTO | 81081.8 ms | 79792.2 ms | 5860.4 ms |
| Uber_zap | LLGoNoLTO | 80116.2 ms | 91453.2 ms | 4236.3 ms |
| Aws_restjson | LLGoNoLTO | 65480.2 ms | 78329.5 ms | 3328.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 64390.7 ms | 71300.7 ms | 1623.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 59241.6 ms | 66025.5 ms | 1603.8 ms |
| Toml | LLGoFullLTONoGlobalDCE | 52781.9 ms | 58612.2 ms | 1391.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 47204.5 ms | 53841.1 ms | 1534.3 ms |
| Toml | LLGoFullLTOGlobalDCE | 39646.9 ms | 45309.0 ms | 1291.2 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 39405.1 ms | 45272.5 ms | 1197.4 ms |
| Gorm_schema | LLGoNoLTO | 28185.9 ms | 34687.5 ms | 1919.4 ms |
| Hugo_hugolib | Go | 21624.9 ms | 73836.0 ms | 4285.1 ms |
| K8s_workqueue | LLGoNoLTO | 20877.6 ms | 32076.4 ms | 2089.8 ms |
| Aws_restjson | Go | 2939.4 ms | 6836.8 ms | 570.3 ms |
| Gorm_schema | Go | 2092.7 ms | 5139.3 ms | 382.0 ms |
| Uber_zap | Go | 1911.9 ms | 5075.3 ms | 390.9 ms |
| K8s_workqueue | Go | 1204.2 ms | 2096.9 ms | 266.8 ms |
| Toml | Go | 838.0 ms | 1667.9 ms | 189.6 ms |

### Configuration totals

| Configuration | Total real | Cases |
| --- | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1171289.8 ms | 6 |
| LLGoFullLTOGlobalDCE | 1137828.3 ms | 6 |
| LLGoFullLTOGlobalDCEPlugin | 1115365.5 ms | 6 |
| LLGoNoLTO | 734352.5 ms | 6 |
| Go | 30611.1 ms | 6 |

Dependency download details are in `download-timings.log`.
