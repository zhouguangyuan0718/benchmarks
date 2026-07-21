# LLGo binary-size CI baseline

Measured locally with the LLGo revision pinned in
[`llgo-version.env`](llgo-version.env). Values are `benchsize` `total-bytes`.

| Benchmark | Go | LLGo no LTO | Full LTO, no GlobalDCE | Full LTO + GlobalDCE | Full LTO + GlobalDCE + plugin |
| --- | ---: | ---: | ---: | ---: | ---: |
| bloom_bloom | 5,443,585 | 5,122,696 | 4,702,944 | 3,353,688 | 3,353,688 |
| cespare_mph | 4,399,243 | 4,685,320 | 4,273,160 | 2,793,472 | 2,793,472 |
| methodbyname fixture | 2,676,360 | 1,162,448 | 1,195,768 | 1,031,152 | 807,112 |
| semver | 4,986,481 | 4,783,320 | 4,373,992 | 3,050,816 | 3,050,816 |
| toml | 7,196,414 | 6,565,536 | 6,086,976 | 4,650,888 | 4,650,888 |
| uber_zap | 8,704,142 | 12,101,344 | 11,563,056 | 8,543,184 | 8,543,184 |

The five Bent suites provide representative real-world dependencies. The local
fixture intentionally models a package-global name slice passed to
`reflect.Value.MethodByName`; it keeps the plugin column meaningful. In this
run the plugin reduced the fixture by 224,040 bytes (21.73%) relative to full
LTO + GlobalDCE without the plugin, and removed both unused methods.
