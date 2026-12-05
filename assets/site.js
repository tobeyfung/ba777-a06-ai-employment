// Dashboard page tabs
document.querySelectorAll(".dash-tabs button").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".dash-tabs button").forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
}));

// Industry explorer. All numbers are copied from the team notebook's query outputs (cells noted below).
const YEARS = [2023, 2024, 2025];

const VIEWS = {
  industries: {
    label: "Industries",
    intro: "16 U.S. industries from the BLS job openings survey, grouped by how exposed the industry is to AI.",
    source: "BLS Job Openings and Labor Turnover Survey, and LM AIIE industry AI exposure scores.",
    tiers: true,
    // cell 164 (openings) and cell 179 (tier, capital spending)
    items: [
      ["Construction", "Low", 386.3, 300.1, 239.6, -37.99, 1.18],
      ["Nondurable goods manufacturing", "Low", 223.0, 165.3, 139.4, -37.48, 4.98],
      ["Mining and logging", "Low", 30.4, 23.6, 19.1, -37.26, 14.44],
      ["Transportation, warehousing & utilities", "Moderate", 476.5, 325.4, 313.2, -34.26, 14.99],
      ["Wholesale trade", "Moderate", 263.9, 162.3, 176.7, -33.06, 0.68],
      ["Durable goods manufacturing", "Moderate", 380.8, 317.3, 267.0, -29.88, 4.64],
      ["Other services", "Moderate", 352.1, 293.2, 273.3, -22.37, 19.58],
      ["Accommodation and food services", "Low", 1093.9, 875.3, 849.7, -22.33, 6.08],
      ["Professional and business services", "Moderate", 1597.5, 1310.3, 1243.9, -22.13, 9.11],
      ["Retail trade", "Moderate", 713.2, 513.3, 563.8, -20.94, 4.56],
      ["Health care and social assistance", "High", 1755.3, 1569.6, 1409.1, -19.73, 4.98],
      ["Finance and insurance", "High", 336.3, 309.7, 270.5, -19.55, 2.10],
      ["Arts, entertainment & recreation", "Moderate", 179.3, 144.8, 144.8, -19.24, 6.31],
      ["Educational services", "High", 177.3, 172.8, 143.3, -19.22, 3.07],
      ["Information", "High", 137.6, 122.8, 120.1, -12.72, 11.66],
      ["Real estate and rental", "Moderate", 131.7, 127.0, 117.4, -10.82, 6.67],
    ].map(([name, tier, o23, o24, o25, chg, capex]) => ({ name, tier, openings: { 2023: o23, 2024: o24, 2025: o25 }, chg, capex })),
    metrics: [
      { id: "openings", label: "Average monthly job openings", unit: "k", yearly: true, get: (d, y) => d.openings[y], fmt: v => v.toLocaleString("en-US", { minimumFractionDigits: 1 }) + "k" },
      { id: "chg", label: "Change in job openings, 2023 to 2025", get: d => d.chg, fmt: v => pct(v) },
      { id: "capex", label: "Capital spending, % of revenue", get: d => d.capex, fmt: v => v.toFixed(2) + "%" },
    ],
  },
  sectors: {
    label: "Stock market sectors",
    intro: "S&P 500 companies grouped by market sector. Stock returns show how company value moved each year.",
    source: "S&P 500 stock prices from Kaggle and Layoffs.fyi, matched on company name. Layoffs cover only the 31 matched companies.",
    // cell 106 (returns) and cell 183 (layoffs at matched companies)
    items: [
      ["Information Technology", 68, 3.94, 1.79, 2.10, 117468],
      ["Communication Services", 20, 2.95, 3.29, 1.77, 490],
      ["Utilities", 31, -0.02, 2.11, 1.42, 0],
      ["Industrials", 78, 2.25, 1.81, 1.35, 200],
      ["Consumer Discretionary", 47, 3.62, 2.06, 1.24, 32214],
      ["Financials", 76, 1.82, 2.51, 1.09, 6635],
      ["Health Care", 58, 0.63, 0.08, 1.01, 119],
      ["Energy", 21, 0.36, 1.19, 0.71, 0],
      ["Materials", 24, 1.38, 0.30, 0.68, 0],
      ["Consumer Staples", 31, -0.28, 0.08, 0.18, 0],
      ["Real Estate", 30, 1.18, 0.81, -0.08, 0],
    ].map(([name, n, r23, r24, r25, laid]) => ({ name, n, ret: { 2023: r23, 2024: r24, 2025: r25 }, laid })),
    metrics: [
      { id: "ret", label: "Average monthly stock return", yearly: true, get: (d, y) => d.ret[y], fmt: v => pct(v) },
      { id: "laid", label: "Employees laid off at matched companies, 2023–2025", get: d => d.laid, fmt: v => v ? v.toLocaleString("en-US") : "none matched" },
      { id: "n", label: "Companies in the sector", get: d => d.n, fmt: v => String(v) },
    ],
  },
  layoffs: {
    label: "Layoffs by industry",
    intro: "The 10 industries with the most employees laid off, as tracked by Layoffs.fyi (mostly tech and venture-backed companies).",
    source: "Layoffs.fyi via Kaggle. Headcounts are a lower bound because some events have no headcount.",
    // cell 168
    items: [
      ["Hardware", 68, 87602, 22.0, 36, 14],
      ["Other", 199, 78003, 26.2, 108, 45],
      ["Retail", 183, 57991, 32.0, 110, 25],
      ["Consumer", 182, 51391, 32.3, 81, 44],
      ["Transportation", 139, 34328, 38.7, 75, 18],
      ["Finance", 268, 32616, 33.7, 172, 29],
      ["Food", 125, 30461, 42.9, 73, 10],
      ["Healthcare", 188, 22721, 40.1, 126, 9],
      ["Sales", 43, 17288, 22.1, 23, 11],
      ["Infrastructure", 40, 15347, 31.7, 22, 2],
    ].map(([name, events, laid, cut, e23, e25]) => ({ name, events, laid, cut, ev: { 2023: e23, 2025: e25 } })),
    metrics: [
      { id: "laid", label: "Employees laid off, 2023–2025", get: d => d.laid, fmt: v => v.toLocaleString("en-US") },
      { id: "ev", label: "Layoff events in the year", yearly: [2023, 2025], get: (d, y) => d.ev[y], fmt: v => String(v) },
      { id: "cut", label: "Average share of workforce cut", get: d => d.cut, fmt: v => v.toFixed(1) + "%" },
    ],
  },
};

function pct(v) { return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2) + "%"; }

const state = { view: "industries", metric: 0, year: 2023, tier: "All", picked: {} };
for (const k in VIEWS) state.picked[k] = new Set(VIEWS[k].items.map(d => d.name));

const $ = s => document.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = null;

function yearsFor(m) { return m.yearly === true ? YEARS : m.yearly || null; }

function renderControls() {
  const v = VIEWS[state.view];
  $("#x-tabs").innerHTML = Object.entries(VIEWS).map(([k, o]) =>
    `<button type="button" role="tab" aria-selected="${k === state.view}" data-view="${k}">${o.label}</button>`).join("");
  $("#x-intro").textContent = v.intro;
  $("#x-source").textContent = "Source: " + v.source;
  $("#x-md-list").innerHTML = v.metrics.map((m, i) =>
    `<label class="x-opt" style="--i:${i}"><input type="radio" name="x-metric" value="${i}"${i === state.metric ? " checked" : ""}><span class="box round" aria-hidden="true"></span><span class="x-opt-name">${m.label}</span></label>`).join("");
  $("#x-md-label").textContent = v.metrics[state.metric].label;
  $("#x-tiers").hidden = !v.tiers;
  $("#x-tiers").innerHTML = ["All", "High", "Moderate", "Low"].map(t =>
    `<button type="button" aria-pressed="${state.tier === t}" data-tier="${t}">${t === "All" ? "All tiers" : t}</button>`).join("");
  const picked = state.picked[state.view];
  $("#x-dd-list").innerHTML = v.items.map((d, i) =>
    `<label class="x-opt" style="--i:${i}"><input type="checkbox" value="${d.name}"${picked.has(d.name) ? " checked" : ""}><span class="box" aria-hidden="true"></span><span class="x-opt-name">${d.name}</span>${d.tier ? `<em class="tier t-${d.tier}">${d.tier}</em>` : ""}</label>`).join("");
  renderDropLabel();
  renderYears();
  slideMarker($("#x-tabs"), '[aria-selected="true"]');
  slideMarker($("#x-tiers"), '[aria-pressed="true"]');
}

// Slide a highlight from the previously selected button to the new one.
// The buttons are re-rendered on every change, so the last position is kept on the container.
function slideMarker(box, sel, animate = true) {
  const on = box.querySelector(sel); if (!on || box.hidden) return;
  const m = box.querySelector(".x-marker") || box.insertAdjacentElement("afterbegin", Object.assign(document.createElement("span"), { className: "x-marker" }));
  m.setAttribute("aria-hidden", "true");
  const to = { x: on.offsetLeft, w: on.offsetWidth }, from = (animate && box._marker) || to;
  m.style.transition = "none"; m.style.transform = `translateX(${from.x}px)`; m.style.width = from.w + "px";
  m.offsetWidth; // apply the start position before animating
  m.style.transition = ""; m.style.transform = `translateX(${to.x}px)`; m.style.width = to.w + "px";
  box._marker = to;
}
function slideAll(animate) {
  slideMarker($("#x-tabs"), '[aria-selected="true"]', animate);
  slideMarker($("#x-tiers"), '[aria-pressed="true"]', animate);
  slideMarker($("#x-years"), '[aria-pressed="true"]', animate);
}
// Widths change when the web fonts arrive or the window resizes: snap the markers into place.
addEventListener("resize", () => slideAll(false));
document.fonts?.ready.then(() => slideAll(false));

function renderDropLabel() {
  const v = VIEWS[state.view], n = state.picked[state.view].size;
  $("#x-dd-label").textContent = n === v.items.length ? `All ${v.label.toLowerCase()} (${n})` : `${n} of ${v.items.length} selected`;
}

function renderYears() {
  const ys = yearsFor(VIEWS[state.view].metrics[state.metric]);
  $("#x-years").hidden = !ys;
  if (!ys) return;
  if (!ys.includes(state.year)) state.year = ys[0];
  $("#x-years").innerHTML = ys.map(y => `<button type="button" aria-pressed="${y === state.year}" data-year="${y}">${y}</button>`).join("") +
    `<button type="button" class="play" data-play>${timer ? "Pause" : "Play ▸"}</button>`;
  slideMarker($("#x-years"), '[aria-pressed="true"]');
}

// Count the number shown next to a bar from its old value to the new one.
function tweenValue(el, from, to, fmt) {
  cancelAnimationFrame(el._raf);
  if (reduced || from === to || from == null) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 700;
  const tick = now => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (p < 1) el._raf = requestAnimationFrame(tick); else el.textContent = fmt(to);
  };
  el._raf = requestAnimationFrame(tick);
}

function renderChart() {
  const v = VIEWS[state.view], m = v.metrics[state.metric];
  const picked = state.picked[state.view];
  const rows = v.items.filter(d => picked.has(d.name) && (!v.tiers || state.tier === "All" || d.tier === state.tier));
  // Scale over all items and years of this metric so bars stay comparable while animating.
  const all = v.items.flatMap(d => (yearsFor(m) || [null]).map(y => m.get(d, y)));
  const lo = Math.min(0, ...all), hi = Math.max(0, ...all), span = hi - lo || 1;
  const zero = (0 - lo) / span * 100;
  const order = rows.map(d => [d, m.get(d, state.year)]).sort((a, b) => b[1] - a[1]);

  const chart = $("#x-chart");
  const rowVar = getComputedStyle(chart).getPropertyValue("--row").trim();
  const ROW = parseFloat(rowVar) * (rowVar.endsWith("rem") ? parseFloat(getComputedStyle(document.documentElement).fontSize) : 1) || 44;
  chart.style.height = Math.max(order.length, 1) * ROW + "px";
  chart.classList.toggle("has-neg", lo < 0);
  chart.classList.toggle("no-tier", !v.tiers);
  chart.style.setProperty("--zero", zero + "%");

  const seen = new Set();
  let entering = 0;
  order.forEach(([d, val], rank) => {
    let row = chart.querySelector(`[data-row="${CSS.escape(d.name)}"]:not(.leaving)`);
    const isNew = !row;
    if (isNew) {
      row = document.createElement("div");
      row.className = "x-row entering";
      row.dataset.row = d.name;
      row.innerHTML = `<span class="x-label" title="${d.name}">${d.name}</span><span>${d.tier ? `<em class="tier t-${d.tier}">${d.tier}</em>` : ""}</span>
        <span class="x-track"><span class="x-bar${d.tier ? " t-" + d.tier : ""}" style="left:${zero}%;width:0"></span></span><span class="x-val"></span>`;
      row.style.transform = `translateY(${rank * ROW}px)`;
      row.style.setProperty("--delay", (entering++ * 35) + "ms");
      chart.appendChild(row);
      row.getBoundingClientRect(); // commit the start state so the bar grows from zero
      row.classList.remove("entering");
    } else row.style.setProperty("--delay", "0ms");
    seen.add(row);
    row.style.transform = `translateY(${rank * ROW}px)`;
    const bar = row.querySelector(".x-bar");
    const w = Math.abs(val) / span * 100;
    bar.style.left = (val < 0 ? zero - w : zero) + "%";
    bar.style.width = w + "%";
    bar.classList.toggle("neg", val < 0);
    const el = row.querySelector(".x-val");
    tweenValue(el, isNew ? (m.yearly ? null : 0) : +row.dataset.v, val, m.fmt);
    row.dataset.v = val;
  });
  chart.querySelectorAll(".x-row").forEach(r => {
    if (seen.has(r) || r.classList.contains("leaving")) return;
    r.classList.add("leaving");
    setTimeout(() => r.remove(), reduced ? 0 : 350);
  });
  $("#x-empty").hidden = order.length > 0;

  const ys = yearsFor(m);
  $("#x-caption").textContent = `${m.label}${ys ? ", " + state.year : ""} · ${order.length} of ${v.items.length} shown`;
}

function stop() { clearInterval(timer); timer = null; }

function play() {
  if (timer) { stop(); renderYears(); return; }
  const ys = yearsFor(VIEWS[state.view].metrics[state.metric]);
  let i = 0;
  const step = () => { state.year = ys[i]; renderYears(); renderChart(); if (++i >= ys.length) { stop(); renderYears(); } };
  timer = setInterval(step, 1500);
  step();
}

function setDrop(id, open) {
  const dd = document.getElementById(id);
  dd.classList.toggle("open", open);
  dd.querySelector(".x-dd-btn").setAttribute("aria-expanded", open);
}
const closeAll = except => ["x-dd", "x-md"].forEach(id => id !== except && setDrop(id, false));

document.addEventListener("click", e => {
  closeAll(e.target.closest(".x-dd")?.id);
  const b = e.target.closest("#explorer button");
  if (!b) return;
  const picked = state.picked[state.view];
  if (b.classList.contains("x-dd-btn")) { const dd = b.closest(".x-dd"); setDrop(dd.id, !dd.classList.contains("open")); return; }
  if (b.dataset.view) { stop(); closeAll(); state.view = b.dataset.view; state.metric = 0; state.tier = "All"; $("#x-chart").innerHTML = ""; renderControls(); }
  else if (b.dataset.tier) { state.tier = b.dataset.tier; renderControls(); }
  else if (b.dataset.year) { stop(); state.year = +b.dataset.year; renderYears(); }
  else if ("play" in b.dataset) { play(); return; }
  else if (b.id === "x-all" || b.id === "x-none") {
    VIEWS[state.view].items.forEach(d => b.id === "x-all" ? picked.add(d.name) : picked.delete(d.name));
    $("#x-dd-list").querySelectorAll("input").forEach(c => { c.checked = b.id === "x-all"; });
    renderDropLabel();
  }
  else return;
  renderChart();
});

document.addEventListener("keydown", e => {
  const dd = document.querySelector(".x-dd.open");
  if (e.key === "Escape" && dd) { setDrop(dd.id, false); dd.querySelector(".x-dd-btn").focus(); }
});

document.addEventListener("change", e => {
  if (e.target.name === "x-metric") {
    stop(); state.metric = +e.target.value;
    $("#x-md-label").textContent = VIEWS[state.view].metrics[state.metric].label;
    setTimeout(() => setDrop("x-md", false), 180); // let the radio tick show before closing
    renderYears(); renderChart();
  }
  else if (e.target.closest("#x-dd-list")) {
    const picked = state.picked[state.view];
    e.target.checked ? picked.add(e.target.value) : picked.delete(e.target.value);
    renderDropLabel(); renderChart();
  }
});

renderControls();
renderChart();
