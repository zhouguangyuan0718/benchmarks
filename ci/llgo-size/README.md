# LLGo binary-size CI

The workflow builds a small Bent subset in five configurations:

1. native Go;
2. LLGo without LTO;
3. LLGo full LTO with GlobalDCE disabled;
4. LLGo full LTO with GlobalDCE enabled;
5. LLGo full LTO, GlobalDCE, and the MethodByName LTO plugin.

The Bent suites are `toml`, `aws_restjson`, `hugo_hugolib`, `k8s_workqueue`,
`uber_zap`, and `gorm_schema`. These cover widely used AWS SDK, Hugo,
Kubernetes, Uber, and GORM code. The GORM schema package is a real MethodByName consumer: its
package-global readonly `callbackTypes` slice supplies the callback names used
by `reflect.Value.MethodByName`. It therefore exercises the plugin through the
same `go test -c` path as every other result.

Every benchmark/configuration pair is built exactly once. LLGo's package cache
separates archives that contain LTO plugin markers from ordinary archives, so
the plugin configuration does not require a forced `-a` rebuild.

`llgo-version.env` is the source of truth for the pinned LLGo revision and is
the only normal push/pull-request trigger. Update `LLGO_COMMIT` to measure a
new LLGo version. The workflow stores a Markdown summary and TSV result as an
artifact.
