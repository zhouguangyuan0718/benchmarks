#!/usr/bin/env bash
set -euo pipefail

run_dir=$1
bench_dir="$run_dir/bench"
result_dir="$run_dir/results"
mkdir -p "$result_dir"

configs=(
  Go
  LLGoNoLTO
  LLGoFullLTONoGlobalDCE
  LLGoFullLTOGlobalDCE
  LLGoFullLTOGlobalDCEPlugin
)

summary="$result_dir/summary.md"
tsv="$result_dir/total-bytes.tsv"

printf '%s\n' '# LLGo binary-size CI' > "$summary"
printf '%s\n\n' 'All values are ELF file sizes in bytes, collected by Bent `benchsize`.' >> "$summary"
printf 'benchmark' > "$tsv"
for config in "${configs[@]}"; do
  printf '\t%s' "$config" >> "$tsv"
done
printf '\n' >> "$tsv"

printf '| Benchmark |' >> "$summary"
for config in "${configs[@]}"; do
  printf ' %s |' "$config" >> "$summary"
done
printf '\n| --- |' >> "$summary"
for config in "${configs[@]}"; do
  printf ' ---: |' >> "$summary"
done
printf '\n' >> "$summary"

if ! find "$bench_dir" -maxdepth 1 -type f -name '*.Go.benchsize' -print -quit | grep -q .; then
  echo "missing Go benchsize output in $bench_dir" >&2
  exit 1
fi

mapfile -t benchmarks < <(find "$bench_dir" -maxdepth 1 -type f -name '*.Go.benchsize' -exec \
  awk '$4 == "total-bytes" { name=$1; sub(/^Benchmark/, "", name); print name }' {} + | sort -u)
if ((${#benchmarks[@]} == 0)); then
  echo "no total-bytes benchmark results found in $bench_dir" >&2
  exit 1
fi
for benchmark in "${benchmarks[@]}"; do
  printf '%s' "$benchmark" >> "$tsv"
  printf '| %s |' "$benchmark" >> "$summary"
  for config in "${configs[@]}"; do
    value=$(find "$bench_dir" -maxdepth 1 -type f -name "*.$config.benchsize" -exec \
      awk -v key="Benchmark$benchmark" '$1 == key && $4 == "total-bytes" { print $3; exit }' {} +)
    value=${value%%$'\n'*}
    if [[ -z "$value" ]]; then
      echo "missing total-bytes result for $benchmark ($config)" >&2
      exit 1
    fi
    printf '\t%s' "$value" >> "$tsv"
    printf ' %s |' "$value" >> "$summary"
  done
  printf '\n' >> "$tsv"
  printf '\n' >> "$summary"
done

cat "$summary"
