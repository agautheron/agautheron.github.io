var e = "", t = 0, n = /* @__PURE__ */ new Map(), r = (e) => new Promise((t) => setTimeout(t, e));
function i(t) {
	e = t?.openalex?.apiKey || e;
}
async function a(e) {
	for (let n = 1;; n++) {
		let i = Math.max(Date.now(), t);
		t = i + 150, await r(i - Date.now());
		let a = await fetch(e, { signal: AbortSignal.timeout(15e3) });
		if (a.ok) return a.json();
		if (a.status !== 429 || n === 3) throw Error(`OpenAlex error: ${a.status}`);
		await r(1e3 * n);
	}
}
function o(t, r) {
	let i = new URLSearchParams({ select: r });
	e && i.set("api_key", e);
	let o = `https://api.openalex.org/${t}?${i}`;
	return n.has(o) || n.set(o, a(o)), n.get(o);
}
async function s(e) {
	if (!e) throw Error("No DOI for this publication");
	return o(`works/doi:${encodeURIComponent(String(e).trim().toLowerCase()).replace(/%2F/g, "/")}`, "id,cited_by_count,counts_by_year");
}
async function c(e) {
	let t = e.flat().filter(Boolean), n = /* @__PURE__ */ Error("No ISSN for this journal");
	for (let e of t) try {
		return await o(`sources/issn:${encodeURIComponent(e)}`, "id,display_name,summary_stats");
	} catch (e) {
		n = e;
	}
	throw n;
}
export { s as n, i as r, c as t };
