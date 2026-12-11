import { n as e, r as t, t as n } from "./hbi_common.js";
//#region src/plugins/charts/js/charts_utils.js
var r = "hbi-plugin-charts", i = [
	{
		key: "metrics",
		label: "Indicateurs bibliométriques"
	},
	{
		key: "thematiques",
		label: "Thématiques scientifiques"
	},
	{
		key: "domaines",
		label: "Domaines d'application"
	},
	{
		key: "citations",
		label: "Citations par année"
	}
];
function a(e) {
	if (e === void 0) throw Error("hbi_config is not defined");
	if (e.plugins === void 0) throw Error("'plugins' key in hbi_config is not defined");
	if (e.plugins.charts === void 0) throw Error("'charts' key in hbi_config['plugins'] is not defined");
	return e.plugins.charts.doit == "undefined" && (e.plugins.charts.doit = !0), e.plugins.charts.debug == "undefined" && (e.plugins.charts.debug = !1), e.plugins.charts.debug && console.log("Info: Debug mode is activated for HBI plugin charts"), e.plugins.charts.maxCategories === void 0 && (e.plugins.charts.maxCategories = 8), e.plugins.charts.renameThematiques === void 0 && (e.plugins.charts.renameThematiques = {}), e.plugins.charts.renameDomaines === void 0 && (e.plugins.charts.renameDomaines = {}), e.plugins.charts.show === void 0 && (e.plugins.charts.show = i.map((e) => e.key)), !0;
}
function o(e, t, n = "hbi-charts-error") {
	e.innerHTML = `<div class=${n}>HBI Charts Plugin: ${t}</div>`;
}
function s(e, t, n = "") {
	let r = document.createElement("div");
	r.className = `hbi-charts-card ${n}`.trim();
	let i = document.createElement("div");
	i.className = "hbi-charts-card-title", i.textContent = t;
	let a = document.createElement("div");
	a.className = "hbi-charts-canvas-wrapper";
	let o = document.createElement("canvas");
	o.id = e, a.appendChild(o);
	let s = document.createElement("div");
	return s.className = "hbi-charts-legend", s.id = `${e}-legend`, r.appendChild(i), r.appendChild(a), r.appendChild(s), r;
}
//#endregion
//#region src/plugins/charts/js/charts_render_metrics.js
function c(e) {
	var n = e.years, r = e.total;
	e.statistics.types;
	var i = e.totalCitation, a = e.authorHindex, o = "OpenAlex", s = "OpenAlex", c = [];
	for (var u in e.statistics.types) c.push(e.statistics.types[u] + "\xA0" + (t[u].label_en || u));
	var d = c.join(" · ");
	let f = document.createElement("div");
	return f.className = "hbi-charts-metrics", f.appendChild(l(r, "Publications", `${Math.min(...n)}–${Math.max(...n)}`)), f.appendChild(l(i, "Citations", o)), f.appendChild(l(a, "Indice h", s)), f.appendChild(l(d, "", "", "hbi-charts-metric-label")), f;
}
function l(e, t, n = "", r = "") {
	let i = document.createElement("div");
	i.className = "hbi-charts-metric-card";
	let a = document.createElement("div");
	a.className = `hbi-charts-metric-value ${r}`.trim(), a.textContent = e;
	let o = document.createElement("div");
	if (o.className = "hbi-charts-metric-label", o.textContent = t, i.appendChild(a), i.appendChild(o), n !== void 0) {
		let e = document.createElement("div");
		e.className = "hbi-charts-metric-sub", e.textContent = n, i.appendChild(e);
	}
	return i;
}
//#endregion
//#region src/plugins/charts/js/charts_render_citations.js
function u(e, t = 3) {
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = 0;
		for (let n = 0; n < t; n++) {
			let t = r - n, a = t >= 0 ? e[t] : 0;
			i += a;
		}
		n.push((i / t).toFixed(1));
	}
	return n;
}
function d(e) {
	let t = "hc-cit", n = document.createElement("div"), r = s(t, "", "hbi-charts-card--full");
	n.appendChild(r);
	let i = r.querySelector(`#${t}`).getContext("2d");
	var a = Object.keys(e.citations.data), o = Object.values(e.citations.data), c = u(o, 3), l = (/* @__PURE__ */ new Date()).getFullYear();
	let d = "#1A56A4", f = "#1a1a2e";
	setTimeout(() => window.applyChartTheme && window.applyChartTheme(), 0);
	return new Chart(i, {
		data: {
			labels: a.map(String),
			datasets: [{
				label: "Citations",
				type: "bar",
				data: o,
				backgroundColor: a.map(function(e) {
					return e === l ? `${d}35` : `${d}82`;
				}),
				borderColor: a.map(function(e) {
					return e === l ? "{linkColor}" : "transparent";
				}),
				borderWidth: a.map(function(e) {
					return e === l ? 1.5 : .5;
				}),
				borderRadius: 2,
				borderSkipped: !1
			}, {
				label: "3-year moving average",
				type: "line",
				data: c,
				borderColor: f,
				backgroundColor: f,
				pointBackgroundColor: f
			}]
		},
		options: { scales: { y: { beginAtZero: !0 } } },
		options: {
			responsive: !0,
			maintainAspectRatio: !1,
			plugins: { legend: {
				display: !0,
				position: "right"
			} },
			scales: {
				x: {
					grid: { display: !1 },
					ticks: { color: f },
					title: {
						display: !0,
						text: "Source: OpenAlex",
						color: f
					}
				},
				y: {
					beginAtZero: !0,
					ticks: { color: f },
					grid: { color: "rgba(128, 128, 128, 0.2)" },
					title: {
						display: !1,
						text: ["Citations / year", "Source: OpenAlex"],
						color: f
					}
				}
			}
		}
	}), n;
}
//#endregion
//#region src/plugins/charts/js/charts_render.js
function f(e, t, n, r = !0) {
	var i;
	if (n.showSet.metrics) {
		i = t.querySelector("#hbi-charts-spinner"), i.remove();
		let n = document.createElement("div");
		n.className = "hbi-charts-section-title", n.textContent = "Bibliometric indicators", t.appendChild(n), t.appendChild(c(e)), t.appendChild(i);
	}
	if (n.showSet.citations) {
		i = t.querySelector("#hbi-charts-spinner"), i.remove();
		let n = document.createElement("div");
		n.className = "hbi-charts-section-title", n.textContent = "Citations per year", t.appendChild(n), t.appendChild(d(e)), t.appendChild(i);
	}
	i = t.querySelector("#hbi-charts-spinner"), i.remove();
}
//#endregion
//#region src/plugins/charts/js/charts_process.js
function p(e) {
	e.sort((e, t) => t - e);
	let t = 0;
	for (let n = 0; n < e.length && e[n] >= n + 1; n++) t = n + 1;
	return t;
}
async function m(e, t = !1) {
	let n = `https://api.openalex.org/works/https://doi.org/${e}`;
	t && console.log("[hbi-charts] citations count query openalex: ", n);
	let r = await fetch(n);
	if (!r.ok) throw Error(`OpenAlex error: ${r.status}`);
	return await r.json();
}
async function h(e, t, n) {
	// LOCAL PATCH: batch DOIs (50 per request) to avoid OpenAlex 429; reapply after upgrading the dist
	var r = e.filter(Boolean), i = [];
	for (let a = 0; a < r.length; a += 50) {
		let o = r.slice(a, a + 50).map((e) => encodeURIComponent(e)).join("|"), s = `https://api.openalex.org/works?filter=doi:${o}&per-page=50&select=cited_by_count,counts_by_year`;
		n && console.log("[hbi-charts] citations count query openalex: ", s);
		let c = await fetch(s);
		if (!c.ok) throw Error(`OpenAlex error: ${c.status}`);
		i.push(...(await c.json()).results);
	}
	return i;
}
async function g(t, n = !0) {
	var r = {}, i = [], a = {}, o = [], s = 0;
	for (var c in e) for (var l in a[c] = e[c].length, e[c]) o.push(e[c][l].publicationDateY_i), i.push(e[c][l].doiId_s), s++;
	n && (console.log("[hbi-charts] publication types statistics: ", a), console.log("[hbi-charts] publications years extract: ", o), console.log("[hbi-charts] total number of publications: ", s)), r.total = s, r.statistics = { types: a }, r.years = o, n && console.log("[hbi-charts] doi list of publications: ", i);
	var u = await h(i, t, n), d = [], f = [];
	for (var c in u) d.push(u[c].counts_by_year), f.push(u[c].cited_by_count);
	d = d.flat();
	let m = {};
	d.forEach((e) => {
		let t = e.year, n = e.cited_by_count;
		m[t] = (m[t] || 0) + n;
	}), n && (console.log("[hbi-charts]  citations count per year: ", m), console.log("[hbi-charts]  citations count per article: ", f));
	var g = Object.values(m).reduce((e, t) => e + t, 0);
	return r.citations = {
		data: m,
		total: g,
		average: Object.keys(m).length > 0 ? (g / Object.keys(m).length).toFixed(1) : 0,
		source: "OpenAlex"
	}, r.totalCitation = g, r.authorHindex = p(f), r;
}
//#endregion
//#region src/plugins/charts/js/main.js
async function _(e, t = !1) {
	var i = document.getElementById(r);
	if (!i) throw Error("HBI CHARTS: No HAL charts div on this page");
	t && (console.log("HBI CHARTS DEBUG: target container"), console.log(i));
	let a = n("hbi-charts-spinner");
	i.appendChild(a);
	try {
		f(await g(e, t), i, e, t);
	} catch (e) {
		t && console.error("[hbi-charts]", e), a.style.display = "none", o(i, e.message, "hbi-charts-error");
	}
}
function v(e) {
	try {
		a(e);
	} catch (e) {
		return console.error("HBI CHARTS PLUGIN CONFIG ERROR:", e), -1;
	}
	let t = e.plugins.charts.debug;
	if (!e.plugins.charts.doit) return t && console.warn("HBI: Charts plugin execution skipped because 'doit' is false."), 0;
	e.plugins.charts.showSet = {}, i.forEach(function(t) {
		e.plugins.charts.showSet[t.key] = e.plugins.charts.show.indexOf(t.key) !== -1;
	}), t && (console.log("HBI CHARTS PLUGIN INFO: config"), console.log(e.plugins.charts)), document.addEventListener("hbiMainDone", () => {
		_(e.plugins.charts, t);
	});
}
//#endregion
export { v as hbi_plugin_charts_start };
