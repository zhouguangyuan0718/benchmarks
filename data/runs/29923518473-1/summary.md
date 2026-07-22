# LLGo binary-size CI
All values are ELF file sizes in bytes, collected by Bent `benchsize`.

| Benchmark | Go | LLGoNoLTO | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14639564 | 14955536 | 16255744 | 12421416 | 12421480 |
| Gorm_schema | 9421659 | 8271280 | 8762976 | 7649528 | 6055640 |
| K8s_workqueue | 10168201 | 12401024 | 13470344 | 12870024 | 12870024 |
| Toml | 7213510 | 7099152 | 7520008 | 5710608 | 5710544 |
| Uber_zap | 8729830 | 13312016 | 14451840 | 10522040 | 10522040 |
