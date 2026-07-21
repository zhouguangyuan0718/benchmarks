#!/usr/bin/env bash
set -euo pipefail

run_dir=$1
fixture_dir=$(cd "$(dirname "$0")/fixtures/methodbyname" && pwd)
bin_dir="$run_dir/testbin"
bench_dir="$run_dir/bench"
mkdir -p "$bin_dir" "$bench_dir"

build_fixture() {
  local config=$1
  shift
  local binary="$bin_dir/methodbyname_$config"
  "$@" -a -o "$binary" .
  "$run_dir/benchsize" "$binary" Methodbyname > "$bench_dir/manual.$config.benchsize"
}

(
  cd "$fixture_dir"
  build_fixture Go "$GOROOT/bin/go" build
  build_fixture LLGoNoLTO "$LLGO_BIN" build
  build_fixture LLGoFullLTONoGlobalDCE "$LLGO_BIN" build -lto=full -globaldce=false
  build_fixture LLGoFullLTOGlobalDCE "$LLGO_BIN" build -lto=full
  build_fixture LLGoFullLTOGlobalDCEPlugin "$LLGO_BIN" build -lto=full -lto-pass-plugin="$LLGO_LTO_PLUGIN"
)

plugin_binary="$bin_dir/methodbyname_LLGoFullLTOGlobalDCEPlugin"
globaldce_binary="$bin_dir/methodbyname_LLGoFullLTOGlobalDCE"
if "$plugin_binary" 2>&1 | grep -qx 'before-create'; then
  :
else
  echo "MethodByName plugin fixture produced unexpected output" >&2
  exit 1
fi
if nm -a "$plugin_binary" | grep -Eq 'UnusedHook|AnotherUnusedHook'; then
  echo "MethodByName plugin did not remove unused methods" >&2
  exit 1
fi
if [[ $(stat --format=%s "$plugin_binary") -ge $(stat --format=%s "$globaldce_binary") ]]; then
  echo "MethodByName plugin fixture did not reduce binary size" >&2
  exit 1
fi
