import { n as e, t } from "./hbi_common.js";
// src/plugins/wordcloud/js/wordcloud_utils.js
var n = "hbi-plugin-wordcloud";
function r(e) {
	if (e === void 0) throw Error("hbi_config is not defined");
	return e.plugins === void 0 && (e.plugins = {}), e.plugins.wordcloud === void 0 && (e.plugins.wordcloud = {}), e.plugins.wordcloud.doit == "undefined" && (e.plugins.wordcloud.doit = !0), e.plugins.wordcloud.debug == "undefined" && (e.plugins.wordcloud.debug = !1), e.plugins.wordcloud.debug && console.log("Info: Debug mode is activated for HBI plugin wordcloud"), !0;
}
function i(t, n, r) {
	r && (console.log("INFO HBI WORDCLOUD: Raw data to be treated: "), console.log(e));
	var i = [];
	for (let t in e) for (let n in e[t]) e[t][n].en_keyword_s != null && i.push({ en_keyword_s: e[t][n].en_keyword_s });
	var o = document.createElement("div");
	o.classList = "hbi-cloud-word", r && (console.log("INFO HBI WORDCLOUD: Preprocessed data to be treated: "), console.log(i));
	let s = i.flatMap((e) => e.en_keyword_s).filter((e) => e != null && e !== ""), c = {};
	if (s.forEach((e) => c[e] ? c[e]++ : c[e] = 1), Object.keys(c).length === 0) document.getElementById("hbi-wordcloud-spinner").style.display = "none";
	else {
		var l = Object.entries(c).reduce((e, t) => e[1] > t[1] ? e : t)[1], u = Object.entries(c).reduce((e, t) => e[1] < t[1] ? e : t)[1], d = Object.keys(c).length, f = Array.from(Array(d).keys());
		f.sort(function(e, t) {
			return .5 - Math.random();
		});
		for (let e = 0; e < d; e++) {
			var p = Object.keys(c)[f[e]], m = Object.values(c)[f[e]], h = l === u ? 5 : Math.round((9 * m + l - 10 * u) / (l - u));
			o.appendChild(a(p, h, n));
		}
		t.appendChild(o), document.getElementById("hbi-wordcloud-spinner").style.display = "none";
	}
}
function a(e, t, n) {
	var r = document.createElement("a");
	return r.classList = "keyword keyword-" + t, r.setAttribute("href", `https://hal.science/search/?q=*&authIdHal_s=${n}&keyword_s=${e}`), r.setAttribute("target", "_blank"), r.innerText = e, r;
}
function o(e) {
	try {
		r(e);
	} catch (e) {
		return console.error("HBI WORCLOUD PLUGIN CONFIG ERROR:", e), -1;
	}
	let a = e.plugins.wordcloud.debug;
	if (!e.plugins.wordcloud.doit) return a && console.warn("HBI: Worcloud plugin execution skipped because 'doit' is false."), 0;
	a && (console.log("HBI WORDCLOUD PLUGIN INFO: config"), console.log(e.plugins.wordcloud));
	var o = document.getElementById(n);
	if (!o) throw Error("HBI WORDCLOUD: No HAL wordcloud div on this page");
	a && (console.log("HBI WORDCLOUD DEBUG: target container"), console.log(o)), function(e, n) {
		var r = t("hbi-wordcloud-spinner");
		e.appendChild(r);
	}(o, a), document.addEventListener("hbiMainDone", () => {
		i(o, e.id, a);
	});
}
export { o as hbi_plugin_wordcloud_start };
