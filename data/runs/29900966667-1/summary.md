# LLGo binary-size CI
All values are ELF file sizes in bytes, collected by Bent `benchsize`.

| Benchmark | Go | LLGoNoLTO | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14639564 | 14955472 | 16255744 | 12421480 | 12421480 |
| Gorm_schema | 9421659 | 8271272 | 8763040 | 7649528 | 6055640 |
| Hugo_hugolib | 53443378 | 53612032 | 58475592 | 57159336 | 57159336 |
| K8s_workqueue | 10168201 | 12401024 | 13470344 | 12870024 | 12870024 |
| Toml | 7213510 | 7099152 | 7519944 | 5710608 | 5710608 |
| Uber_zap | 8729830 | 13312080 | 14451840 | 10521976 | 10521976 |
