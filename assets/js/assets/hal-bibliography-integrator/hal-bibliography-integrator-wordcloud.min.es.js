import { n as e, t } from "./hbi_common.js";
//#region src/plugins/wordcloud/js/wordcloud_utils.js
var n = "hbi-plugin-wordcloud";
function r(e) {
	if (e === void 0) throw Error("hbi_config is not defined");
	return e.plugins === void 0 && (e.plugins = {}), e.plugins.wordcloud === void 0 && (e.plugins.wordcloud = {}), e.plugins.wordcloud.doit == "undefined" && (e.plugins.wordcloud.doit = !0), e.plugins.wordcloud.debug == "undefined" && (e.plugins.wordcloud.debug = !1), e.plugins.wordcloud.debug && console.log("Info: Debug mode is activated for HBI plugin wordcloud"), !0;
}
//#endregion
//#region src/plugins/wordcloud/js/main.js
function i(e, n) {
	var r = t("hbi-wordcloud-spinner");
	e.appendChild(r);
}
function a(t, n, r) {
	r && (console.log("INFO HBI WORDCLOUD: Raw data to be treated: "), console.log(e));
	var i = [];
	for (let t in e) for (let n in e[t]) e[t][n].en_keyword_s != null && i.push({ en_keyword_s: e[t][n].en_keyword_s });
	var a = document.createElement("div");
	a.classList = "hbi-cloud-word", r && (console.log("INFO HBI WORDCLOUD: Preprocessed data to be treated: "), console.log(i));
	let s = i.flatMap((e) => e.en_keyword_s).filter((e) => e != null && e !== ""), c = {};
	s.forEach((e) => c[e] ? c[e]++ : c[e] = 1);
	var l = Object.entries(c).reduce((e, t) => e[1] > t[1] ? e : t)[1], u = Object.entries(c).reduce((e, t) => e[1] < t[1] ? e : t)[1], d = Object.keys(c).length, f = Array.from(Array(d).keys());
	f.sort(function(e, t) {
		return .5 - Math.random();
	});
	for (let e = 0; e < d; e++) {
		var p = Object.keys(c)[f[e]], m = (9 * Object.values(c)[f[e]] + l - 10 * u) / (l - u);
		a.appendChild(o(p, m, n));
	}
	t.appendChild(a), document.getElementById("hbi-wordcloud-spinner").style.display = "none";
}
function o(e, t, n) {
	var r = document.createElement("a");
	return r.classList = "keyword keyword-" + t, r.setAttribute("href", `https://hal.science/search/?q=*&authIdHal_s=${n}&keyword_s=${e}`), r.setAttribute("target", "_blank"), r.innerText = e, r;
}
function s(e) {
	try {
		r(e);
	} catch (e) {
		return console.error("HBI WORCLOUD PLUGIN CONFIG ERROR:", e), -1;
	}
	let t = e.plugins.wordcloud.debug;
	if (!e.plugins.wordcloud.doit) return t && console.warn("HBI: Worcloud plugin execution skipped because 'doit' is false."), 0;
	t && (console.log("HBI WORDCLOUD PLUGIN INFO: config"), console.log(e.plugins.wordcloud));
	var o = document.getElementById(n);
	if (!o) throw Error("HBI WORDCLOUD: No HAL wordcloud div on this page");
	t && (console.log("HBI WORDCLOUD DEBUG: target container"), console.log(o)), i(o, t), document.addEventListener("hbiMainDone", () => {
		a(o, e.id, t);
	});
}
//#endregion
export { s as hbi_plugin_wordcloud_start };
