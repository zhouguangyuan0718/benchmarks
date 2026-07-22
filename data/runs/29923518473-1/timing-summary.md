## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by real time (slowest first).

| Benchmark | Configuration | Real | User | Sys |
| --- | --- | ---: | ---: | ---: |
| Aws_restjson | LLGoFullLTOGlobalDCE | 172405.9 ms | 180762.9 ms | 5305.8 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 167639.4 ms | 180212.3 ms | 3809.2 ms |
| Uber_zap | LLGoNoLTO | 143510.6 ms | 147737.0 ms | 10467.9 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 114711.7 ms | 124842.6 ms | 3007.5 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 112812.3 ms | 126229.0 ms | 2819.7 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 104516.4 ms | 116150.2 ms | 2532.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 91405.7 ms | 102115.7 ms | 2485.0 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 91371.0 ms | 102043.1 ms | 2396.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 84782.3 ms | 90281.1 ms | 3382.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 79910.0 ms | 91520.7 ms | 2464.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 79451.7 ms | 91502.8 ms | 2429.7 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 68754.4 ms | 73225.0 ms | 3262.3 ms |
| Aws_restjson | LLGoNoLTO | 60130.6 ms | 72901.3 ms | 3775.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 57927.3 ms | 64627.3 ms | 1682.2 ms |
| Toml | LLGoFullLTONoGlobalDCE | 51102.3 ms | 56473.5 ms | 1507.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 46736.0 ms | 53192.1 ms | 1700.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 41149.8 ms | 46820.9 ms | 1385.0 ms |
| Gorm_schema | LLGoNoLTO | 28633.6 ms | 34539.9 ms | 2226.7 ms |
| K8s_workqueue | LLGoNoLTO | 20267.0 ms | 31338.4 ms | 2372.3 ms |
| Toml | LLGoNoLTO | 14366.8 ms | 19388.4 ms | 1518.0 ms |
| Aws_restjson | Go | 2951.1 ms | 6966.6 ms | 507.3 ms |
| Gorm_schema | Go | 2098.3 ms | 5217.5 ms | 314.5 ms |
| Uber_zap | Go | 1936.6 ms | 5147.7 ms | 322.6 ms |
| K8s_workqueue | Go | 962.2 ms | 2195.2 ms | 320.9 ms |
| Toml | Go | 816.5 ms | 1608.9 ms | 159.8 ms |

### Configuration totals

| Configuration | Total real | Cases |
| --- | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 499411.5 ms | 5 |
| LLGoFullLTOGlobalDCE | 442798.7 ms | 5 |
| LLGoFullLTOGlobalDCEPlugin | 422466.2 ms | 5 |
| LLGoNoLTO | 266908.6 ms | 5 |
| Go | 8764.7 ms | 5 |

Dependency download details are in `download-timings.log`.
