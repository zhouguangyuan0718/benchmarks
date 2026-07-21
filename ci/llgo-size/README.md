# LLGo binary-size CI

The workflow builds a small Bent subset in five configurations:

1. native Go;
2. LLGo without LTO;
3. LLGo full LTO with GlobalDCE disabled;
4. LLGo full LTO with GlobalDCE enabled;
5. LLGo full LTO, GlobalDCE, and the MethodByName LTO plugin.

The five Bent suites are `toml`, `semver`, `bloom_bloom`, `cespare_mph`, and
`uber_zap`. A small local `methodbyname` fixture is built with the same matrix
as a plugin-specific guard: it contains a package-global readonly name slice
and verifies that the plugin configuration can remove methods not named by
`MethodByName`.

`llgo-version.env` is the source of truth for the pinned LLGo revision and is
the only normal push/pull-request trigger. Update `LLGO_COMMIT` to measure a
new LLGo version. The workflow stores a Markdown summary and TSV result as an
artifact. The currently pinned local baseline is in [baseline.md](baseline.md).
