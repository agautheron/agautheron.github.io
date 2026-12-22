import { n as e, r as t, t as n } from "./hbi_common.js";
import { n as r, r as i } from "./hbi_openalex.js";
// src/plugins/charts/js/charts_utils.js
var a = "hbi-plugin-charts", o = [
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
function s(e) {
	if (e === void 0) throw Error("hbi_config is not defined");
	if (e.plugins === void 0) throw Error("'plugins' key in hbi_config is not defined");
	if (e.plugins.charts === void 0) throw Error("'charts' key in hbi_config['plugins'] is not defined");
	return e.plugins.charts.doit == "undefined" && (e.plugins.charts.doit = !0), e.plugins.charts.debug == "undefined" && (e.plugins.charts.debug = !1), e.plugins.charts.debug && console.log("Info: Debug mode is activated for HBI plugin charts"), e.plugins.charts.maxCategories === void 0 && (e.plugins.charts.maxCategories = 8), e.plugins.charts.renameThematiques === void 0 && (e.plugins.charts.renameThematiques = {}), e.plugins.charts.renameDomaines === void 0 && (e.plugins.charts.renameDomaines = {}), e.plugins.charts.show === void 0 && (e.plugins.charts.show = o.map((e) => e.key)), !0;
}
function c(e, t, n = "hbi-charts-error") {
	e.innerHTML = `<div class=${n}>HBI Charts Plugin: ${t}</div>`;
}
function l(e, t, n = "") {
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
// src/plugins/charts/js/charts_render_metrics.js
function u(e) {
	var n = e.years, r = e.total;
	e.statistics.types;
	var i = e.totalCitation, a = e.authorHindex, o = [];
	for (var s in e.statistics.types) e.statistics.types[s] !== 0 && o.push(e.statistics.types[s] + "\xA0" + (t[s].label_en || s));
	var c = o.join(" · ");
	let l = document.createElement("div");
	return l.className = "hbi-charts-metrics", l.appendChild(d(r, "Publications", `${Math.min(...n)}–${Math.max(...n)}`)), l.appendChild(d(i, "Citations", "OpenAlex")), l.appendChild(d(a, "Indice h", "OpenAlex")), l.appendChild(d(c, "", "", "hbi-charts-metric-label")), l;
}
function d(e, t, n = "", r = "") {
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
// src/plugins/charts/js/charts_render_citations.js
function f(e, t = 3) {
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
function p(e) {
	let t = "hc-cit", n = document.createElement("div"), r = l(t, "", "hbi-charts-card--full");
	n.appendChild(r);
	let i = r.querySelector(`#${t}`).getContext("2d");
	var a = Object.keys(e.citations.data), o = Object.values(e.citations.data), s = f(o, 3), c = (/* @__PURE__ */ new Date()).getFullYear();
	let u = "#1A56A4", d = "#1a1a2e";
	return setTimeout(() => window.applyChartTheme && window.applyChartTheme(), 0), new Chart(i, {
		data: {
			labels: a.map(String),
			datasets: [{
				label: "Citations",
				type: "bar",
				data: o,
				backgroundColor: a.map(function(e) {
					return e === c ? `${u}35` : `${u}82`;
				}),
				borderColor: a.map(function(e) {
					return e === c ? "{linkColor}" : "transparent";
				}),
				borderWidth: a.map(function(e) {
					return e === c ? 1.5 : .5;
				}),
				borderRadius: 2,
				borderSkipped: !1
			}, {
				label: "3-year moving average",
				type: "line",
				data: s,
				borderColor: d,
				backgroundColor: d,
				pointBackgroundColor: d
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
					ticks: { color: d },
					title: {
						display: !0,
						text: "Source: OpenAlex",
						color: d
					}
				},
				y: {
					beginAtZero: !0,
					ticks: { color: d },
					grid: { color: "rgba(128, 128, 128, 0.2)" },
					title: {
						display: !1,
						text: ["Citations / year", "Source: OpenAlex"],
						color: d
					}
				}
			}
		}
	}), n;
}
// src/plugins/charts/js/charts_render.js
function m(e, t, n, r = !0) {
	var i;
	if (n.showSet.metrics) {
		(i = t.querySelector("#hbi-charts-spinner")).remove();
		let n = document.createElement("div");
		n.className = "hbi-charts-section-title", n.textContent = "Bibliometric indicators", t.appendChild(n), t.appendChild(u(e)), t.appendChild(i);
	}
	if (n.showSet.citations) {
		(i = t.querySelector("#hbi-charts-spinner")).remove();
		let n = document.createElement("div");
		n.className = "hbi-charts-section-title", n.textContent = "Citations per year", t.appendChild(n), t.appendChild(p(e)), t.appendChild(i);
	}
	(i = t.querySelector("#hbi-charts-spinner")).remove();
}
// src/plugins/charts/js/charts_process.js
function h(e) {
	e.sort((e, t) => t - e);
	let t = 0;
	for (let n = 0; n < e.length && e[n] >= n + 1; n++) t = n + 1;
	return t;
}
async function g(e, t, n) {
	let i = await Promise.allSettled(e.filter(Boolean).map(r)), a = i.filter((e) => e.status === "fulfilled").map((e) => e.value);
	if (n && console.log(`[hbi-charts] OpenAlex: ${a.length} publications found out of ${i.length} DOI`), i.length > 0 && a.length === 0) throw i[0].reason;
	return a;
}
async function _(t, n = !0) {
	var r = {}, i = [], a = {}, o = [], s = 0;
	for (var c in e) for (var l in a[c] = e[c].length, e[c]) o.push(e[c][l].publicationDateY_i), i.push(e[c][l].doiId_s), s++;
	n && (console.log("[hbi-charts] publication types statistics: ", a), console.log("[hbi-charts] publications years extract: ", o), console.log("[hbi-charts] total number of publications: ", s)), r.total = s, r.statistics = { types: a }, r.years = o, n && console.log("[hbi-charts] doi list of publications: ", i);
	var u = await g(i, t, n), d = [], f = [];
	for (var c in u) d.push(u[c].counts_by_year), f.push(u[c].cited_by_count);
	d = d.flat();
	let p = {};
	d.forEach((e) => {
		let t = e.year, n = e.cited_by_count;
		p[t] = (p[t] || 0) + n;
	}), n && (console.log("[hbi-charts]  citations count per year: ", p), console.log("[hbi-charts]  citations count per article: ", f));
	var m = Object.values(p).reduce((e, t) => e + t, 0);
	return r.citations = {
		data: p,
		total: m,
		average: Object.keys(p).length > 0 ? (m / Object.keys(p).length).toFixed(1) : 0,
		source: "OpenAlex"
	}, r.totalCitation = m, r.authorHindex = h(f), r;
}
// src/plugins/charts/js/main.js
async function v(e, t = !1) {
	var r = document.getElementById(a);
	if (!r) throw Error("HBI CHARTS: No HAL charts div on this page");
	t && (console.log("HBI CHARTS DEBUG: target container"), console.log(r));
	let i = n("hbi-charts-spinner");
	r.appendChild(i);
	try {
		m(await _(e, t), r, e, t);
	} catch (e) {
		t && console.error("[hbi-charts]", e), i.style.display = "none", c(r, e.message, "hbi-charts-error");
	}
}
function y(e) {
	try {
		s(e);
	} catch (e) {
		return console.error("HBI CHARTS PLUGIN CONFIG ERROR:", e), -1;
	}
	let t = e.plugins.charts.debug;
	if (!e.plugins.charts.doit) return t && console.warn("HBI: Charts plugin execution skipped because 'doit' is false."), 0;
	e.plugins.charts.showSet = {}, o.forEach(function(t) {
		e.plugins.charts.showSet[t.key] = e.plugins.charts.show.indexOf(t.key) !== -1;
	}), t && (console.log("HBI CHARTS PLUGIN INFO: config"), console.log(e.plugins.charts)), i(e), document.addEventListener("hbiMainDone", () => {
		v(e.plugins.charts, t);
	});
}
export { y as hbi_plugin_charts_start };
