# LLGo binary-size CI

The workflow builds a small Bent subset in five configurations:

1. native Go;
2. LLGo without LTO;
3. LLGo full LTO with GlobalDCE disabled;
4. LLGo full LTO with GlobalDCE enabled;
5. LLGo full LTO, GlobalDCE, and the MethodByName LTO plugin.

The Bent suites are `toml`, `semver`, `bloom_bloom`, `cespare_mph`, `uber_zap`,
and `gorm_schema`. The GORM schema package is a real MethodByName consumer: its
package-global readonly `callbackTypes` slice supplies the callback names used
by `reflect.Value.MethodByName`. It therefore exercises the plugin through the
same `go test -c` path as every other result.

Bent is invoked with one `-a`. This still builds every benchmark/configuration
pair exactly once, but forces dependencies to be recompiled by the selected
LLGo revision instead of reusing potentially stale LLGo package archives. That
is required for the link-time plugin to see the current MethodByName metadata.

`llgo-version.env` is the source of truth for the pinned LLGo revision and is
the only normal push/pull-request trigger. Update `LLGO_COMMIT` to measure a
new LLGo version. The workflow stores a Markdown summary and TSV result as an
artifact.
