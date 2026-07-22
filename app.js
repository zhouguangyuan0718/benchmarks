const state = { index: null, runs: new Map() };
const newerSelect = document.querySelector("#newer-run");
const baselineSelect = document.querySelector("#baseline-run");
const status = document.querySelector("#status");

const configs = [
  "Go",
  "LLGoNoLTO",
  "LLGoFullLTONoGlobalDCE",
  "LLGoFullLTOGlobalDCE",
  "LLGoFullLTOGlobalDCEPlugin",
];

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}

function formatBytes(value) {
  return Number(value).toLocaleString() + " B";
}

function formatDelta(value, base) {
  const delta = value - base;
  const percent = base ? (delta / base) * 100 : 0;
  const sign = delta > 0 ? "+" : "";
  const cls = delta > 0 ? "bad" : delta < 0 ? "good" : "flat";
  return '<span class="' + cls + '">' + sign + delta.toLocaleString() + " B (" + sign + percent.toFixed(2) + "%)</span>";
}

function shortSha(value) {
  return value ? value.slice(0, 10) : "—";
}

function dateLabel(value) {
  if (!value) return "unknown time";
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function runLabel(run) {
  const number = run.number == null ? run.key : "#" + run.number;
  return number + " · " + dateLabel(run.createdAt);
}

async function loadRun(meta) {
  if (!state.runs.has(meta.key)) {
    const response = await fetch("data/" + meta.path, { cache: "no-store" });
    if (!response.ok) throw new Error("Cannot load " + meta.path);
    state.runs.set(meta.key, await response.json());
  }
  return state.runs.get(meta.key);
}

function fillSelect(select, runs) {
  select.replaceChildren(...runs.map(function (run) {
    const option = document.createElement("option");
    option.value = run.key;
    option.textContent = runLabel(run);
    return option;
  }));
}

function renderMeta(newer, baseline) {
  const run = newer.run;
  const workflow = run.workflowUrl
    ? '<a href="' + escapeHtml(run.workflowUrl) + '">workflow #' + (run.number == null ? run.id : run.number) + '</a>'
    : "run " + (run.number == null ? run.id : run.number);
  document.querySelector("#run-meta").innerHTML =
    '<div><span class="label">Newer</span><strong>' + escapeHtml(dateLabel(run.createdAt)) + "</strong></div>" +
    '<div><span class="label">LLGo</span><code>' + escapeHtml(shortSha(run.llgoCommit)) + "</code></div>" +
    '<div><span class="label">Toolchain</span>' + escapeHtml(run.goVersion || "—") + " / LLVM " + escapeHtml(run.llvmVersion || "—") + "</div>" +
    '<div><span class="label">Link</span>' + workflow + "</div>" +
    '<div><span class="label">Baseline</span>' + (baseline ? escapeHtml(dateLabel(baseline.run.createdAt)) : "none") + "</div>";
}

function renderComparison(newer, baseline) {
  const head = document.querySelector("#comparison-head");
  const body = document.querySelector("#comparison-body");
  head.innerHTML = "<tr><th>Benchmark</th>" + configs.map(function (config) { return "<th>" + config + "</th>"; }).join("") + "</tr>";
  body.replaceChildren();
  const baselineByName = new Map((baseline && baseline.benchmarks || []).map(function (item) { return [item.name, item]; }));
  for (const benchmark of newer.benchmarks || []) {
    const old = baselineByName.get(benchmark.name);
    const row = document.createElement("tr");
    row.innerHTML = '<th scope="row">' + escapeHtml(benchmark.name) + "</th>" + configs.map(function (config) {
      const value = benchmark.values[config];
      const oldValue = old && old.values && old.values[config];
      return "<td><strong>" + formatBytes(value) + "</strong>" + (oldValue == null ? "" : "<small>" + formatDelta(value, oldValue) + "</small>") + "</td>";
    }).join("");
    body.appendChild(row);
  }
  document.querySelector("#table-note").textContent = baseline ? "positive change means larger" : "select a baseline for deltas";
}

function renderHistory(runs) {
  const body = document.querySelector("#history-body");
  body.replaceChildren();
  for (const run of runs) {
    const row = document.createElement("tr");
    const link = run.workflowUrl
      ? '<a href="' + escapeHtml(run.workflowUrl) + '">#' + escapeHtml(run.number == null ? run.id : run.number) + "</a>"
      : "#" + escapeHtml(run.number == null ? run.id : run.number);
    row.innerHTML =
      "<td>" + link + "<small>" + escapeHtml(dateLabel(run.createdAt)) + "</small></td>" +
      "<td><code>" + escapeHtml(shortSha(run.llgoCommit)) + "</code></td>" +
      "<td>" + escapeHtml(run.goVersion || "—") + "</td>" +
      "<td>" + escapeHtml(run.llvmVersion || "—") + "</td>" +
      "<td>" + escapeHtml(run.ref || "—") + "</td>";
    body.appendChild(row);
  }
}

async function update() {
  try {
    const newerMeta = state.index.runs.find(function (run) { return run.key === newerSelect.value; });
    const baselineMeta = state.index.runs.find(function (run) { return run.key === baselineSelect.value; });
    const newer = await loadRun(newerMeta);
    const baseline = baselineMeta ? await loadRun(baselineMeta) : null;
    renderMeta(newer, baseline);
    renderComparison(newer, baseline);
    status.textContent = state.index.runs.length + " run" + (state.index.runs.length === 1 ? "" : "s") + " published";
  } catch (error) {
    status.textContent = error.message;
    status.className = "status error";
  }
}

async function main() {
  try {
    const response = await fetch("data/index.json", { cache: "no-store" });
    if (!response.ok) throw new Error("No published benchmark results yet");
    state.index = await response.json();
    const runs = state.index.runs || [];
    if (!runs.length) throw new Error("No published benchmark results yet");
    fillSelect(newerSelect, runs);
    fillSelect(baselineSelect, runs);
    newerSelect.selectedIndex = 0;
    baselineSelect.selectedIndex = Math.min(1, runs.length - 1);
    renderHistory(runs);
    newerSelect.addEventListener("change", update);
    baselineSelect.addEventListener("change", update);
    await update();
  } catch (error) {
    status.textContent = error.message;
    status.className = "status error";
  }
}

main();
