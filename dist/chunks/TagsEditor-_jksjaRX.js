import { C as e, Gt as t, Lt as n, O as r, Rt as i, Sn as a, T as o, Yn as s, an as c, c as l, ct as u, dr as d, f, fn as p, fr as m, h, m as g, pr as _, r as v, un as y, v as b, w as x, y as S } from "./client-Bh3d_v6Q.js";
import { t as C } from "./floatingViewerManager-DOxcI5-u.js";
import { A as ee, N as te, a as w, d as T, i as ne, k as E, m as D, n as O, o as re, p as k, r as A, t as j, v as ie, y as M } from "./generationSectionState-CrozV9nZ.js";
import { n as N, t as ae } from "./events-CKNQKBLk.js";
import { $ as oe, B as se, C as P, D as ce, E as F, H as le, J as ue, K as I, M as L, O as R, P as z, Q as B, S as de, T as V, V as fe, W as H, X as U, b as pe, gt as W, ht as G, j as me, k as K, mt as he, ot as ge, pt as q, st as J, y as _e } from "./mjr-primevue-DzKZkDgl.js";
import { n as ve, r as ye } from "./mjr-vue-vendor-CNnEdoRW.js";
import { t as be } from "./viewerOpenRequest-C4oY5rzd.js";
//#region ui/features/status/AssetStatusDotTheme.ts
function Y(e) {
	return String(e || "").trim().toLowerCase();
}
function xe({ dot: e = null, asset: t = null, scope: n = "" } = {}) {
	let r = Y(n);
	if (r) return r === "custom";
	let i = Y(t?.type || t?.scope);
	if (i) return i === "custom";
	try {
		let t = Y(e?.closest?.(".mjr-grid")?.dataset?.mjrScope);
		if (t) return t === "custom";
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}
function Se(e, t = {}) {
	let n = Y(e);
	return xe(t) ? n === "pending" || n === "info" ? "var(--mjr-browser-status-info, #4DB6AC)" : n === "success" ? "var(--mjr-browser-status-success, #2E7D32)" : n === "warning" ? "var(--mjr-browser-status-warning, #FFB74D)" : n === "error" ? "var(--mjr-browser-status-error, #EF5350)" : "var(--mjr-browser-status-neutral, #90A4AE)" : n === "pending" || n === "info" ? "var(--mjr-status-info, #64B5F6)" : n === "success" ? "var(--mjr-status-success, #4CAF50)" : n === "warning" ? "var(--mjr-status-warning, #FFA726)" : n === "error" ? "var(--mjr-status-error, #f44336)" : "var(--mjr-status-neutral, #666)";
}
//#endregion
//#region ui/stores/useRuntimeStore.ts
var Ce = ve("mjr-runtime", () => {
	let e = J(null), t = J(null), n = J(!1), r = J(0), i = J(null), a = J(null), o = J(null), s = J(null), c = J(null), l = J([]), u = V(() => !!i.value), d = V(() => {
		let e = s.value, t = c.value;
		return !t || t <= 0 || e == null ? 0 : Math.round(e / t * 100);
	});
	function f(t) {
		e.value = t;
	}
	function p(e) {
		t.value = e;
	}
	function m(e, t) {
		n.value = !!e, r.value = Math.max(0, Number(t || 0) || 0);
	}
	function h() {
		return {
			active: n.value,
			queueLength: r.value
		};
	}
	function g(e = {}) {
		e.active_prompt_id !== void 0 && (i.value = e.active_prompt_id), e.queue_remaining !== void 0 && (a.value = e.queue_remaining), e.progress_node !== void 0 && (o.value = e.progress_node), e.progress_value !== void 0 && (s.value = e.progress_value), e.progress_max !== void 0 && (c.value = e.progress_max), e.cached_nodes !== void 0 && (l.value = e.cached_nodes ?? []);
	}
	function _() {
		i.value = null, a.value = null, o.value = null, s.value = null, c.value = null, l.value = [];
	}
	return {
		comfyApp: e,
		comfyApi: t,
		enrichmentActive: n,
		enrichmentQueueLength: r,
		activePromptId: i,
		queueRemaining: a,
		progressNode: o,
		progressValue: s,
		progressMax: c,
		cachedNodes: l,
		isExecuting: u,
		progressPercent: d,
		setComfyApp: f,
		setComfyApi: p,
		setEnrichmentState: m,
		getEnrichmentState: h,
		applyExecutionStatus: g,
		resetExecution: _
	};
});
//#endregion
//#region ui/stores/getOptionalRuntimeStore.ts
function we() {
	try {
		return ye() ? Ce() : null;
	} catch {
		return null;
	}
}
//#endregion
//#region ui/stores/runtimeEnrichmentState.ts
var Te = Symbol.for("majoor.assets_manager.runtime_state");
function Ee() {
	return {
		api: null,
		assetsDeletedHandler: null,
		enrichmentActive: !1,
		enrichmentQueueLength: 0
	};
}
function De() {
	try {
		let e = typeof globalThis < "u" ? globalThis : {};
		return (!e[Te] || typeof e[Te] != "object") && (e[Te] = Ee()), e[Te];
	} catch {
		return Ee();
	}
}
function Oe(e, t) {
	let n = we();
	if (n) {
		n.setEnrichmentState(e, t);
		return;
	}
	let r = De();
	r.enrichmentActive = !!e, r.enrichmentQueueLength = Math.max(0, Number(t || 0) || 0);
}
function ke() {
	let e = we();
	if (e) return e.getEnrichmentState();
	let t = De();
	return {
		active: !!t.enrichmentActive,
		queueLength: Math.max(0, Number(t.enrichmentQueueLength || 0) || 0)
	};
}
//#endregion
//#region ui/components/Badges.ts
function Ae({ ext: e = "", filename: t = "", count: n = 0, paths: r = [] } = {}) {
	let i = String(e || "").trim(), a = String(t || "").trim(), o = Math.max(0, Number(n) || 0), s = Array.isArray(r) ? r.map((e) => String(e || "").trim()).filter(Boolean) : [];
	if (o < 2) return `${i} file`;
	let c = [`${i}+ name collision in current view (${o})`];
	if (a && c.push(`Name: ${a}`), s.length) {
		c.push("Paths:");
		for (let e of s.slice(0, 4)) c.push(`- ${e}`);
		s.length > 4 && c.push(`- ... +${s.length - 4} more`);
	}
	return c.push("Click to select collisions in current view"), c.join("\n");
}
function je(e, t, n = null) {
	if (e) try {
		let r = e.dataset?.mjrExt || "", i = e.dataset?.mjrBadgeBg || "var(--mjr-badge-image, #607D8B)";
		e.textContent = String(r || "") + (t ? "+" : ""), e.title = t ? Ae({
			ext: r,
			filename: n?.filename || "",
			count: n?.count,
			paths: n?.paths
		}) : `${r} file`, e.style.background = t ? "var(--mjr-badge-duplicate-alert, #ff1744)" : i, e.style.cursor = t ? "pointer" : "default";
	} catch (e) {
		console.debug?.(e);
	}
}
function Me(e) {
	return e === !0 ? !0 : e === !1 ? !1 : e === 1 || e === "1" ? !0 : e === 0 || e === "0" ? !1 : null;
}
function Ne(e, t = []) {
	if (!e || typeof e != "object") return null;
	for (let n of t) if (e[n] != null) return e[n];
	return null;
}
function Pe(e) {
	return typeof e == "string" && e.trim().length > 0;
}
function Fe(e) {
	if (Array.isArray(e)) return e.some((e) => String(e ?? "").trim().length > 0);
	if (e && typeof e == "object") return Object.keys(e).length > 0;
	if (typeof e != "string") return !1;
	let t = e.trim();
	if (!t || t === "[]" || t === "[ ]" || /^(null|none)$/i.test(t)) return !1;
	if (t.startsWith("[") && t.endsWith("]") || t.startsWith("{") && t.endsWith("}")) try {
		let e = JSON.parse(t);
		return Array.isArray(e) ? e.some((e) => String(e ?? "").trim().length > 0) : e && typeof e == "object" ? Object.keys(e).length > 0 : !!e;
	} catch (e) {
		console.debug?.(e);
	}
	return !0;
}
function Ie(e) {
	let t = Ne(e, [
		"auto_tags",
		"autoTags",
		"ai_auto_tags",
		"aiAutoTags",
		"suggested_tags",
		"suggestedTags"
	]), n = Ne(e, [
		"enhanced_caption",
		"enhancedCaption",
		"enhanced_prompt",
		"enhancedPrompt",
		"ai_enhanced_prompt",
		"aiEnhancedPrompt"
	]), r = Me(Ne(e, [
		"has_ai_auto_tags",
		"hasAiAutoTags",
		"ai_has_auto_tags",
		"aiHasAutoTags"
	])), i = Me(Ne(e, [
		"has_ai_enhanced_caption",
		"hasAiEnhancedCaption",
		"ai_has_enhanced_caption",
		"aiHasEnhancedCaption"
	])), a = Me(Ne(e, [
		"has_ai_vector",
		"hasAiVector",
		"has_vector_embedding",
		"hasVectorEmbedding",
		"vector_indexed",
		"vectorIndexed"
	])), o = Me(Ne(e, [
		"has_ai_info",
		"hasAiInfo",
		"ai_indexed",
		"aiIndexed"
	])), s = r === !0 || r === null && Fe(t), c = i === !0 || i === null && Pe(n), l = a === !0 || o === !0;
	return {
		hasAiInfo: o === !0 || s || c || l,
		hasAutoTags: s,
		hasEnhancedPrompt: c,
		hasVectorIndexed: l
	};
}
function Le(e) {
	let t = document.createElement("span");
	t.className = "mjr-workflow-dot mjr-asset-status-dot";
	let n = Me(e?.has_workflow ?? e?.hasWorkflow), r = Me(e?.has_generation_data ?? e?.hasGenerationData), i = ke(), a = i.queueLength, o = i.active || a > 0, s = "Pending: parsing metadata...", c = n === !0 || r === !0, l = n === !1 || r === !1, u = n === null || r === null;
	n === !0 && r === !0 ? s = "Complete: workflow + generation data detected" : c ? s = n === !0 ? "Partial: workflow only (generation data missing)" : "Partial: generation data only (workflow missing)" : l && !c && !u ? s = "None: no workflow or generation data found" : u && (s = "Pending: metadata not parsed yet");
	let d = u ? "pending" : n === !0 && r === !0 ? "success" : c ? "warning" : "error";
	o && d !== "success" && (d = "pending", s = a > 0 ? `Pending: database metadata enrichment in progress (${a} queued)` : "Pending: database metadata enrichment in progress"), Re(t, d, s, { asset: e });
	let f = Ie(e);
	if (f.hasAiInfo) {
		let e = [];
		f.hasVectorIndexed && e.push("vector indexed"), f.hasAutoTags && e.push("AI tag suggestions"), f.hasEnhancedPrompt && e.push("enhanced prompt"), t.textContent = "";
		let n = document.createElement("i");
		n.className = "pi pi-sparkles", n.setAttribute("aria-hidden", "true"), n.style.fontSize = "11px", n.style.lineHeight = "1", t.appendChild(n);
		try {
			t.dataset.mjrAi = "1";
		} catch (e) {
			console.debug?.(e);
		}
		t.title = `${s}\nAI: ${e.length ? e.join(", ") : "indexed"}\nClick to rescan this file`;
	} else {
		try {
			t.dataset.mjrAi = "0";
		} catch (e) {
			console.debug?.(e);
		}
		t.textContent = "●", t.title = `${s}\nClick to rescan this file`;
	}
	return t;
}
function Re(e, t, n = "", r = {}) {
	if (!e) return;
	let i = String(t || "").toLowerCase(), a = Se(i, {
		dot: e,
		...r || {}
	});
	try {
		e.dataset.mjrStatus = i || "neutral";
	} catch (e) {
		console.debug?.(e);
	}
	if (e.style.cssText = `
        color: ${a};
        margin-left: 4px;
        font-size: 12px;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: color 0.25s ease, opacity 0.25s ease;
    `, n) try {
		e.title = String(n);
	} catch (e) {
		console.debug?.(e);
	}
}
function ze(e) {
	let t = Math.max(0, Math.min(5, Number(e) || 0));
	if (t <= 0) return null;
	let n = document.createElement("div");
	n.className = "mjr-rating-badge", n.title = `Rating: ${t} star${t > 1 ? "s" : ""}`, n.style.cssText = "\n        position: absolute;\n        top: 6px;\n        right: 6px;\n        background: rgba(0, 0, 0, 0.55);\n        border: 1px solid rgba(255, 255, 255, 0.12);\n        padding: 2px 6px;\n        border-radius: 6px;\n        font-size: 13px;\n        letter-spacing: 1px;\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        pointer-events: none;\n        z-index: 10;\n        text-shadow: 0 2px 6px rgba(0,0,0,0.6);\n        box-shadow: 0 6px 18px rgba(0,0,0,0.25);\n    ";
	for (let e = 1; e <= t; e++) {
		let r = document.createElement("span");
		r.textContent = "★", r.style.color = "var(--mjr-rating-color, var(--mjr-star-active, #FFD45A))", r.style.marginRight = e < t ? "2px" : "0", n.appendChild(r);
	}
	return n;
}
function Be(e) {
	if (Array.isArray(e)) return e.map((e) => String(e ?? "").trim()).filter(Boolean);
	if (typeof e == "string") {
		let t = e.trim();
		if (!t) return [];
		try {
			let e = JSON.parse(t);
			if (Array.isArray(e)) return e.map((e) => String(e ?? "").trim()).filter(Boolean);
		} catch {}
		return t.split(",").map((e) => e.trim()).filter(Boolean);
	}
	return [];
}
function Ve(e) {
	let t = Number(e) / 1e3;
	return t >= 60 ? "#FF9800" : t >= 30 ? "#FFC107" : t >= 10 ? "#8BC34A" : "#4CAF50";
}
function He(e) {
	let t = e / 1e3;
	if (t >= 60) {
		let e = (t / 60).toFixed(1);
		return {
			text: `${e}m`,
			title: `Generation time: ${e} minutes (${t.toFixed(1)}s)`
		};
	}
	let n = t.toFixed(1);
	return {
		text: `${n}s`,
		title: `Generation time: ${n} seconds`
	};
}
function Ue(e, { maxMs: t = 864e5 } = {}) {
	let n;
	if (e == null) return 0;
	if (typeof e == "string") {
		let t = e.trim().toLowerCase();
		if (!t) return 0;
		let r = t.match(/^(-?\d+(?:[.,]\d+)?)\s*(s|sec|secs|second|seconds)$/i);
		if (r) n = Number(r[1].replace(",", ".")) * 1e3;
		else {
			let e = t.match(/^(-?\d+(?:[.,]\d+)?)\s*(ms|msec|millisecond|milliseconds)$/i);
			n = Number(e ? e[1].replace(",", ".") : t.replace(",", "."));
		}
	} else n = Number(e);
	return !Number.isFinite(n) || n <= 0 || n >= Number(t) ? 0 : n;
}
function We(e) {
	let t = document.createElement("div");
	t.className = "mjr-tags-badge";
	let n = Be(e);
	return n.length === 0 ? (t.style.display = "none", t) : (t.textContent = n.join(", "), t.title = `Tags: ${n.join(", ")}`, t.style.cssText = "\n        position: absolute;\n        bottom: 6px;\n        left: 6px;\n        padding: 3px 6px;\n        border-radius: 4px;\n        background: rgba(0,0,0,0.8);\n        color: var(--mjr-tag-color, #90CAF9);\n        font-size: 9px;\n        max-width: 80%;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        pointer-events: none;\n        z-index: 10;\n        box-shadow: 0 2px 4px rgba(0,0,0,0.3);\n    ", t);
}
//#endregion
//#region ui/features/viewer/studio/studioViewerState.ts
var X = ge({
	open: !1,
	assets: [],
	index: 0,
	session: 0,
	compare: ""
});
function Ge(e = "") {
	let t = String(e || "").trim().toLowerCase();
	return t === "ab" ? "wipe" : t === "sidebyside" ? "side" : "";
}
function Ke(e, t = 0, n = "") {
	let r = (Array.isArray(e) ? e : []).filter(Boolean);
	return r.length ? (X.assets = r, X.index = Math.max(0, Math.min(Number(t) || 0, r.length - 1)), X.compare = r.length > 1 ? Ge(n) : "", X.session += 1, X.open = !0, !0) : !1;
}
function qe() {
	X.open = !1;
}
function Je(e) {
	let t = X.assets.length;
	t && (X.index = (Math.floor(e) % t + t) % t);
}
function Ye(e) {
	Je(X.index + e);
}
//#endregion
//#region ui/features/contextmenu/gridContextMenuState.ts
function Xe() {
	return {
		open: !1,
		x: 0,
		y: 0,
		items: [],
		title: ""
	};
}
var Z = ge({
	portalOwnerId: "",
	mountedPortalIds: [],
	main: Xe(),
	submenu: Xe(),
	tags: {
		open: !1,
		x: 0,
		y: 0,
		asset: null,
		assets: null,
		onChanged: null
	}
}), Ze = 1;
function Qe(e) {
	e && (e.open = !1, e.x = 0, e.y = 0, e.items = [], e.title = "");
}
function $e(e = "") {
	try {
		window.dispatchEvent(new CustomEvent("mjr-close-all-menus", { detail: { source: String(e || "") } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function et() {
	let e = `mjr-grid-context-menu-portal-${Ze++}`;
	return Z.mountedPortalIds.push(e), Z.portalOwnerId ||= e, e;
}
function tt(e) {
	let t = Z.mountedPortalIds.filter((t) => t !== e);
	Z.mountedPortalIds.splice(0, Z.mountedPortalIds.length, ...t), Z.portalOwnerId === e && (Z.portalOwnerId = Z.mountedPortalIds[0] || "");
}
function nt(e) {
	return String(Z.portalOwnerId || "") === String(e || "");
}
function rt({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	$e("grid"), ct(), ot(), Z.main.open = !0, Z.main.x = Number(e) || 0, Z.main.y = Number(t) || 0, Z.main.items = Array.isArray(n) ? n.filter(Boolean) : [], Z.main.title = String(r || "");
}
function it() {
	Qe(Z.main), ot();
}
function at({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	Z.submenu.open = !0, Z.submenu.x = Number(e) || 0, Z.submenu.y = Number(t) || 0, Z.submenu.items = Array.isArray(n) ? n.filter(Boolean) : [], Z.submenu.title = String(r || "");
}
function ot() {
	Qe(Z.submenu);
}
function st({ x: e = 0, y: t = 0, asset: n = null, assets: r = null, onChanged: i = null } = {}) {
	it();
	let a = Array.isArray(r) && r.length > 1 ? r : null;
	Z.tags.open = !!(n || a), Z.tags.x = Number(e) || 0, Z.tags.y = Number(t) || 0, Z.tags.asset = a ? a[0] || null : n || null, Z.tags.assets = a, Z.tags.onChanged = typeof i == "function" ? i : null;
}
function ct() {
	Z.tags.open = !1, Z.tags.x = 0, Z.tags.y = 0, Z.tags.asset = null, Z.tags.assets = null, Z.tags.onChanged = null;
}
function lt() {
	it(), ct();
}
//#endregion
//#region ui/features/dnd/utils/constants.ts
var ut = "application/x-mjr-asset", dt = "application/x-mjr-assets", ft = "application/x-comfy-asset-info", Q = /* @__PURE__ */ new Set([
	".png",
	".jpg",
	".jpeg",
	".webp",
	".gif",
	".bmp",
	".tif",
	".tiff",
	".avif",
	".jxl"
]), pt = /* @__PURE__ */ new Set([
	".mp4",
	".mov",
	".mkv",
	".webm",
	".avi",
	".m4v"
]), mt = /* @__PURE__ */ new Set([
	".wav",
	".mp3",
	".flac",
	".ogg",
	".m4a",
	".aac",
	".opus"
]), ht = /* @__PURE__ */ new Set([
	".obj",
	".fbx",
	".glb",
	".gltf",
	".stl",
	".ply",
	".splat",
	".ksplat",
	".spz"
]), gt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && Q.has(e.slice(t).toLowerCase());
}, _t = (e) => e ? String(e.kind || "").toLowerCase() === "image" || gt(e.filename) : !1, vt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && pt.has(e.slice(t).toLowerCase());
}, yt = (e) => e ? String(e.kind || "").toLowerCase() === "video" || vt(e.filename) : !1, bt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && mt.has(e.slice(t).toLowerCase());
}, xt = (e) => e ? String(e.kind || "").toLowerCase() === "audio" || bt(e.filename) : !1, St = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && ht.has(e.slice(t).toLowerCase());
}, Ct = (e) => e ? String(e.kind || "").toLowerCase() === "model3d" || St(e.filename) : !1, wt = (e) => _t(e) || yt(e) || xt(e) || Ct(e) || String(e?.kind || "").toLowerCase() === "workflow", Tt = {
	mp4: "video/mp4",
	mov: "video/quicktime",
	webm: "video/webm",
	mkv: "video/x-matroska",
	glb: "model/gltf-binary",
	gltf: "model/gltf+json",
	obj: "model/obj",
	stl: "model/stl",
	ply: "application/ply"
}, Et = (e) => Tt[String(e || "").split(".").pop()?.toLowerCase()] ?? "application/octet-stream", Dt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : pt.has(`.${r}`) : !1;
}, Ot = (e, t, n) => {
	if (!e || e.type !== "combo" || !e.options) return !1;
	let r = Array.isArray(e.options.values) && e.options.values || e.options.values && Array.isArray(e.options.values.values) && e.options.values.values || null;
	return Array.isArray(r) ? r.some((e) => n(typeof e == "string" ? e : e?.content ?? e?.value ?? e?.text, t)) : !1;
}, kt = (e, t) => Ot(e, t, Dt), At = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : Q.has(`.${r}`) : !1;
}, jt = (e, t) => Ot(e, t, At), Mt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : mt.has(`.${r}`) : !1;
}, Nt = (e, t) => Ot(e, t, Mt), Pt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : ht.has(`.${r}`) : !1;
}, Ft = (e, t) => Ot(e, t, Pt), It = /* @__PURE__ */ new WeakMap(), Lt = (e) => {
	if (!e || typeof e != "object") return {
		node: null,
		prev: null
	};
	let t = It.get(e);
	return t || (t = {
		node: null,
		prev: null
	}, It.set(e, t)), t;
}, Rt = (e, t, n) => {
	let r = e?.canvas?.canvas || document.querySelector("canvas"), i = e?.canvas?.graph, a = e?.canvas?.ds;
	if (!r || !i || !a) return null;
	let o = r.getBoundingClientRect();
	if (t < o.left || t > o.right || n < o.top || n > o.bottom) return null;
	let s = Number(a.scale) || 1, c = a.offset || [0, 0], l = Array.isArray(c) ? Number(c[0]) || 0 : Number(c?.x) || 0, u = Array.isArray(c) ? Number(c[1]) || 0 : Number(c?.y) || 0, d = (t - o.left) / s - l, f = (n - o.top) / s - u;
	if (typeof i.getNodeOnPos == "function") return i.getNodeOnPos(d, f);
	let p = i._nodes || [];
	for (let e = p.length - 1; e >= 0; e--) {
		let t = p[e];
		if (!t?.pos || !t?.size) continue;
		let n = t.size[0], r = t.size[1];
		if (t.flags && t.flags.collapsed && (r = 30), d >= t.pos[0] && f >= t.pos[1] && d <= t.pos[0] + n && f <= t.pos[1] + r) return t;
	}
	return null;
}, zt = (e, t, n) => {
	let r = Lt(e);
	t && r.node !== t && (Bt(e, n), r.node = t, r.prev = {
		color: t.color,
		bgcolor: t.bgcolor
	}, t.bgcolor = "#3355ff", t.color = "#a9c4ff", n(e));
}, Bt = (e, t) => {
	let n = Lt(e);
	if (n.node) {
		try {
			n.prev && (n.node.color = n.prev.color, n.node.bgcolor = n.prev.bgcolor);
		} catch (e) {
			console.debug?.(e);
		}
		n.node = null, n.prev = null, t(e);
	}
}, Vt = (e, t) => {
	if (!e || e.type !== "combo" || !e.options) return;
	let n = e.options.values, r = e.options;
	if (typeof n != "function") {
		if (!Array.isArray(n)) {
			if (n && typeof n == "object" && Array.isArray(n.values)) r = n, n = n.values;
			else return;
		}
		n.some((e) => typeof e == "string" ? e === t : (e?.content ?? e?.value ?? e?.text) === t) || (n.length === 0 || typeof n[0] == "string" ? n.unshift(t) : n.unshift({
			content: t,
			text: t,
			value: t
		}), r.values = n);
	}
}, Ht = /* @__PURE__ */ new Set([
	"number",
	"int",
	"float",
	"boolean",
	"toggle",
	"checkbox",
	"button",
	"hidden"
]), Ut = [
	"output",
	"save",
	"export",
	"folder",
	"dir"
], Wt = ["file", "path"], Gt = [
	"path",
	"file",
	"input",
	"src",
	"source"
], Kt = (e, t, n) => {
	let r = e?.widgets;
	if (!Array.isArray(r) || !r.length) return null;
	let i = String(t || "").toLowerCase().replace(/^\./, ""), a = String(e?.type || "").toLowerCase(), o = n.knownNodeIncludes.some((e) => a.includes(e)), s = [];
	for (let e of r) {
		if (!e) continue;
		let t = String(e?.type || "").toLowerCase(), r = e?.value;
		if (Ht.has(t) || typeof r == "number" || typeof r == "boolean") continue;
		let a = t === "text" || t === "string" || t === "combo", c = typeof e?.callback == "function" && typeof r == "string";
		if (!a && !c) continue;
		let l = String(e?.name || e?.label || "").toLowerCase().trim(), u = 0;
		n.exactNames.has(l) && (u += 100), l === "file" && o && t === "combo" && n.comboChecker(e, i) && (u += 100);
		let d = n.mediaTerms.some((e) => l.includes(e)), f = Gt.some((e) => l.includes(e));
		d && f && (u += 80), Wt.some((e) => l.includes(e)) && (u += 35);
		for (let { terms: e, score: t } of n.extraTerms) e.some((e) => l.includes(e)) && (u += t);
		Ut.some((e) => l.includes(e)) && (u -= 90), n.exactSingleNames.has(l) && (typeof r == "string" && r.trim() === "" || n.looksLikeFn(r, i) ? u += 25 : u -= 10), o && (u += 15);
		let p = typeof r == "string" && r.trim() === "";
		p && (u += 3), t === "combo" && n.comboChecker(e, i) && (u += 12), s.push({
			w: e,
			score: u,
			emptyValue: p,
			combo: t === "combo"
		});
	}
	if (!s.length) return null;
	s.sort((e, t) => t.score === e.score ? t.emptyValue === e.emptyValue ? t.combo === e.combo ? 0 : t.combo ? 1 : -1 : t.emptyValue ? 1 : -1 : t.score - e.score);
	let c = s[0];
	if (!c || c.score < 20) return null;
	try {
		c.w[n.scoreKey] = c.score;
	} catch (e) {
		console.debug?.(e);
	}
	return c.w;
}, qt = {
	exactNames: /* @__PURE__ */ new Set([
		"video_path",
		"input_video",
		"source_video",
		"video",
		"driven_video",
		"footage",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"video_directory"
	]),
	knownNodeIncludes: [
		"loadvideo",
		"vhs_loadvideo",
		"videoloader",
		"sadtalker",
		"wav2lip",
		"reactor",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"video",
		"footage",
		"clip",
		"movie"
	],
	extraTerms: [{
		terms: [
			"media",
			"clip",
			"footage",
			"drive"
		],
		score: 45
	}],
	exactSingleNames: /* @__PURE__ */ new Set(["video"]),
	looksLikeFn: Dt,
	comboChecker: kt,
	scoreKey: "__mjrVideoPickScore"
}, Jt = {
	exactNames: /* @__PURE__ */ new Set([
		"image",
		"image_path",
		"input_image",
		"source_image",
		"ref_image",
		"pose_image",
		"hint_image",
		"target_image",
		"ipadapter_image",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"image_directory"
	]),
	knownNodeIncludes: [
		"loadimage",
		"loadimagemask",
		"imageloader",
		"reactor",
		"roop",
		"ipadapter",
		"controlnet",
		"instantid",
		"pulid",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"image",
		"img",
		"mask",
		"frame",
		"photo",
		"picture",
		"face",
		"ipadapter"
	],
	extraTerms: [{
		terms: [
			"media",
			"source",
			"first",
			"last",
			"target",
			"reference"
		],
		score: 35
	}],
	exactSingleNames: /* @__PURE__ */ new Set(["image", "face"]),
	looksLikeFn: At,
	comboChecker: jt,
	scoreKey: "__mjrImagePickScore"
}, Yt = {
	exactNames: /* @__PURE__ */ new Set([
		"audio_path",
		"input_audio",
		"source_audio",
		"audio",
		"driven_audio",
		"voice",
		"bgm",
		"soundtrack",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"audio_directory"
	]),
	knownNodeIncludes: [
		"loadaudio",
		"vhs_loadaudioupload",
		"vhs_loadaudio",
		"audioloader",
		"inputaudio",
		"sadtalker",
		"wav2lip",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"audio",
		"sound",
		"music",
		"voice",
		"speech",
		"wav",
		"mp3"
	],
	extraTerms: [{
		terms: [
			"media",
			"track",
			"drive"
		],
		score: 45
	}],
	exactSingleNames: /* @__PURE__ */ new Set(["audio", "voice"]),
	looksLikeFn: Mt,
	comboChecker: Nt,
	scoreKey: "__mjrAudioPickScore"
}, Xt = {
	exactNames: /* @__PURE__ */ new Set([
		"model_path",
		"input_model",
		"source_model",
		"mesh_path",
		"input_mesh",
		"geometry_path",
		"scene_path",
		"point_cloud_path",
		"splat_path",
		"model",
		"mesh",
		"geometry",
		"input_path",
		"directory",
		"folder_path",
		"folder",
		"path",
		"model_directory"
	]),
	knownNodeIncludes: [
		"load3d",
		"loadmodel",
		"loadmesh",
		"loadobj",
		"loadgltf",
		"loadglb",
		"loadstl",
		"loadply",
		"pointcloud",
		"meshloader",
		"modelloader",
		"tripo3d",
		"unique3d",
		"multiimageloader",
		"ltxdirector",
		"ltxsequencer",
		"ltxkeyframer"
	],
	mediaTerms: [
		"model",
		"mesh",
		"geometry",
		"scene",
		"object",
		"point",
		"cloud",
		"splat"
	],
	extraTerms: [{
		terms: ["asset", "resource"],
		score: 30
	}],
	exactSingleNames: /* @__PURE__ */ new Set([
		"model",
		"mesh",
		"geometry"
	]),
	looksLikeFn: Pt,
	comboChecker: Ft,
	scoreKey: "__mjrModel3DPickScore"
}, Zt = (e, t, n) => {
	let r = String(t?.kind || "").toLowerCase();
	return Kt(e, n, r === "model3d" ? Xt : r === "audio" ? Yt : r === "image" ? Jt : qt);
}, Qt = (e, t, n, r) => {
	if (!t || !t.inputs || !t.inputs.length) return null;
	let i = e?.canvas?.canvas || document.querySelector("canvas"), a = e?.canvas?.ds;
	if (!i || !a) return null;
	let o = i.getBoundingClientRect(), s = Number(a.scale) || 1, c = a.offset || [0, 0], l = Array.isArray(c) ? Number(c[0]) || 0 : Number(c?.x) || 0, u = Array.isArray(c) ? Number(c[1]) || 0 : Number(c?.y) || 0, d = (n - o.left) / s - l, f = (r - o.top) / s - u, p = t.pos[0], m = t.pos[1], h = t.constructor.title_height || 30;
	for (let e = 0; e < t.inputs.length; e++) {
		let n = t.inputs[e], r = m + h + e * 20 + 10, i = d - p, a = f - r;
		if (Math.abs(i) <= 18 && Math.abs(a) <= 12) return {
			index: e,
			input: n
		};
	}
	return null;
}, $t = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas");
	return t ? t.getBoundingClientRect() : null;
}, en = (e, t) => {
	let n = $t(e);
	if (!n) return !1;
	let r = t.clientX, i = t.clientY;
	return r >= n.left && r <= n.right && i >= n.top && i <= n.bottom;
}, tn = (e) => {
	try {
		e?.graph?.setDirtyCanvas?.(!0, !0);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e?.canvas?.setDirty?.(!0, !0);
	} catch (e) {
		console.debug?.(e);
	}
}, nn = (e) => {
	let t = String(e?.filename || ""), n = t.lastIndexOf(".");
	return n >= 0 ? t.slice(n).toLowerCase() : "";
}, rn = (e) => {
	let t = String(e?.kind || "").toLowerCase(), n = nn(e);
	return t === "image" || Q.has(n) ? ["LoadImage"] : t === "video" || pt.has(n) ? [
		"LoadVideo",
		"VHS_LoadVideo",
		"VideoLoader"
	] : t === "audio" || mt.has(n) ? [
		"LoadAudio",
		"VHS_LoadAudioUpload",
		"VHS_LoadAudio",
		"AudioLoader"
	] : t === "model3d" || ht.has(n) ? [
		"Load3D",
		"LoadModel",
		"LoadMesh",
		"LoadGLB",
		"LoadOBJ",
		"LoadSTL",
		"LoadPLY"
	] : [];
}, an = (e, t) => {
	if (e) {
		e.type === "combo" && Vt(e, t), e.value = t;
		try {
			e.callback?.(e.value);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			typeof e.onchange == "function" && e.onchange(t);
		} catch (e) {
			console.debug?.(e);
		}
	}
}, on = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas"), n = t?.getBoundingClientRect?.(), r = n ? Number(n.width || n.right - n.left) : 0, i = n ? Number(n.height || n.bottom - n.top) : 0, a = Number(r || t?.width || 800), o = Number(i || t?.height || 600);
	if (!n) return [Math.max(0, a / 2), Math.max(0, o / 2)];
	let s = n && Number(n.left) || 0, c = n && Number(n.top) || 0;
	return sn(e, s + Math.max(0, a / 2), c + Math.max(0, o / 2));
}, sn = (e, t, n) => {
	let r = (e?.canvas?.canvas || document.querySelector("canvas"))?.getBoundingClientRect?.(), i = e?.canvas?.ds || {}, a = Number(i.scale) || 1, o = i.offset || [0, 0], s = Array.isArray(o) ? Number(o[0]) || 0 : Number(o?.x) || 0, c = Array.isArray(o) ? Number(o[1]) || 0 : Number(o?.y) || 0;
	return !r || !Number.isFinite(Number(t)) || !Number.isFinite(Number(n)) ? on(e) : [(Number(t) - r.left) / a - s, (Number(n) - r.top) / a - c];
}, cn = (e, t = null) => {
	if (Number.isFinite(Number(t?.clientX)) && Number.isFinite(Number(t?.clientY))) return sn(e, t.clientX, t.clientY);
	try {
		let n = e?.canvas?.convertEventToCanvasOffset?.(t);
		if (Array.isArray(n)) return [Number(n[0]) || 0, Number(n[1]) || 0];
	} catch (e) {
		console.debug?.(e);
	}
	return sn(e, t?.clientX, t?.clientY);
}, ln = ({ app: e, payload: t, relativePath: n, event: r = null, droppedExt: i = "", position: a = null }) => {
	let o = e?.graph ?? e?.canvas?.graph ?? null;
	if (!o || typeof o.add != "function") return !1;
	let s = null;
	for (let n of rn(t)) try {
		if (s = p(n, e), s) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!s) return !1;
	s.pos = Array.isArray(a) ? [Number(a[0]) || 0, Number(a[1]) || 0] : cn(e, r), o.add(s);
	let c = Zt(s, t, i);
	return c && an(c, n), tn(e), !0;
}, un = ({ app: e, items: t = [], event: n = null, gap: r = 90 }) => {
	let i = Array.isArray(t) ? t.filter(Boolean) : [];
	if (!i.length) return 0;
	let a = cn(e, n), o = 0;
	for (let t of i) ln({
		app: e,
		payload: t.payload,
		relativePath: t.relativePath,
		event: n,
		droppedExt: t.droppedExt,
		position: [a[0] + o * Number(r || 90), a[1]]
	}) && (o += 1);
	return o;
}, dn = an, fn = ({ app: e, payload: t, relativePath: n, targetNode: r, inputSlotIndex: i, event: a = null }) => {
	let o = e?.graph ?? e?.canvas?.graph ?? null;
	if (!o || typeof o.add != "function" || !r) return !1;
	let s = null;
	for (let n of rn(t)) try {
		if (s = p(n, e), s) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!s) return !1;
	let c = Number(r.pos[0]) || 0, l = Number(r.pos[1]) || 0, u = Array.isArray(s.size) && Number(s.size[0]) || 220;
	s.pos = [c - u - 60, l + Number(i) * 20], o.add(s);
	let d = nn(t), f = Zt(s, t, d);
	f && an(f, n);
	try {
		s.connect(0, r, i);
	} catch (e) {
		console.debug?.(e);
	}
	return tn(e), !0;
}, pn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => {
	let a = {
		index: !!r,
		files: [{
			filename: n.filename,
			subfolder: n.subfolder || "",
			dest_subfolder: "",
			type: n.type || "output",
			root_id: m(n) || void 0
		}]
	};
	return i && (a.purpose = i), e(t, a);
}, mn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => {
	let a = await pn({
		post: e,
		endpoint: t,
		payload: n,
		index: r,
		purpose: i
	});
	if (!a?.ok) return console.warn("Majoor: stage-to-input failed", a?.error || a), null;
	let o = Array.isArray(a.data?.staged) ? a.data.staged[0] : null;
	return o ? {
		relativePath: (o?.subfolder ? `${o.subfolder}/${o.name}` : o?.name) || null,
		absPath: o?.path || null,
		name: o?.name || null,
		subfolder: o?.subfolder || ""
	} : null;
}, hn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => (await mn({
	post: e,
	endpoint: t,
	payload: n,
	index: r,
	purpose: i
}))?.relativePath || null, $ = ge({
	open: !1,
	mode: "workflow",
	title: "",
	sourceAsset: null,
	workflow: null,
	items: [],
	resolve: null
});
function gn({ title: e = "Select workflow", sourceAsset: t = null } = {}) {
	return vn(null), $.open = !0, $.mode = "workflow", $.title = String(e || "Select workflow"), $.sourceAsset = t || null, $.workflow = null, $.items = [], new Promise((e) => {
		$.resolve = e;
	});
}
function _n({ title: e = "Select asset", workflow: t = null, items: n = [] } = {}) {
	return vn(null), $.open = !0, $.mode = "asset", $.title = String(e || "Select asset"), $.sourceAsset = null, $.workflow = t || null, $.items = Array.isArray(n) ? n.filter(Boolean) : [], new Promise((e) => {
		$.resolve = e;
	});
}
function vn(e = null) {
	let t = $.resolve;
	if ($.open = !1, $.mode = "workflow", $.title = "", $.sourceAsset = null, $.workflow = null, $.items = [], $.resolve = null, typeof t == "function") try {
		t(e || null);
	} catch (e) {
		console.debug?.(e);
	}
}
//#endregion
//#region ui/utils/format.ts
function yn(e) {
	if (!e) return null;
	let t = Number(e);
	if (!isNaN(t)) return /* @__PURE__ */ new Date(t * 1e3);
	let n = new Date(e);
	return isNaN(n.getTime()) ? null : n;
}
function bn(e) {
	let t = yn(e);
	return t ? `${t.getDate().toString().padStart(2, "0")}/${(t.getMonth() + 1).toString().padStart(2, "0")}` : "";
}
function xn(e) {
	let t = yn(e);
	return t ? `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}` : "";
}
function Sn(e) {
	return e ? e < 60 ? `${Math.round(e)}s` : `${Math.floor(e / 60)}m ${Math.round(e % 60)}s` : "";
}
//#endregion
//#region \0plugin-vue:export-helper
var Cn = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, wn = {
	version: 1,
	parser_family_version: "geninfo-catalog-v1",
	sections: [
		{
			key: "file_info",
			title: "File Info",
			searchField: "file",
			aliases: [
				"filename",
				"path",
				"size",
				"resolution"
			]
		},
		{
			key: "prompt",
			title: "Prompt",
			searchField: "prompt",
			aliases: [
				"positive",
				"negative",
				"text"
			]
		},
		{
			key: "model",
			title: "Models",
			searchField: "model",
			aliases: [
				"checkpoint",
				"ckpt",
				"vae",
				"clip"
			]
		},
		{
			key: "sampler",
			title: "Sampling",
			searchField: "sampler",
			aliases: [
				"sampling",
				"scheduler",
				"steps",
				"cfg",
				"seed",
				"denoise"
			]
		},
		{
			key: "lora",
			title: "LoRAs",
			searchField: "lora",
			aliases: ["loras", "lycoris"]
		},
		{
			key: "control",
			title: "Control",
			searchField: "control",
			aliases: [
				"controlnet",
				"adapter",
				"ipadapter"
			]
		},
		{
			key: "upscale",
			title: "Upscaling",
			searchField: "upscale",
			aliases: [
				"upscaler",
				"upscaling",
				"scale"
			]
		},
		{
			key: "workflow_nodes",
			title: "Workflow Nodes",
			searchField: "node",
			aliases: [
				"nodes",
				"workflow_node",
				"workflow_nodes"
			]
		},
		{
			key: "tags",
			title: "Tags",
			searchField: "tag",
			aliases: ["tags", "rating"]
		}
	]
};
function Tn() {
	let e = {};
	for (let t of wn.sections) {
		e[t.key] = t.searchField, e[t.searchField] = t.searchField;
		for (let n of t.aliases || []) e[String(n).toLowerCase()] = t.searchField;
	}
	return e;
}
function En(e) {
	let t = String(e || "").trim().toLowerCase();
	return Tn()[t] || "";
}
function Dn(e) {
	let t = String(e || "").trim().toLowerCase();
	return t && wn.sections.find((e) => e.key === t) || null;
}
//#endregion
//#region ui/vue/components/panel/sidebar/SidebarFileInfoSection.vue?vue&type=script&setup=true&lang.ts
var On = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "rgba(255, 255, 255, 0.03)",
		border: "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))",
		"border-radius": "8px",
		padding: "10px"
	}
}, kn = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "6px"
} }, An = ["title"], jn = ["title"], Mn = /* @__PURE__ */ z({
	__name: "SidebarFileInfoSection",
	props: { asset: {} },
	setup(e) {
		let t = e;
		function n(e) {
			let t = Number(e);
			if (!Number.isFinite(t) || t < 0) return "N/A";
			if (t === 0) return "0 bytes";
			let n = [
				"B",
				"KB",
				"MB",
				"GB"
			], r = 0, i = t;
			for (; i >= 1024 && r < n.length - 1;) i /= 1024, r += 1;
			return r === 0 ? `${Math.round(i)} bytes` : `${i.toFixed(1)} ${n[r]}`;
		}
		function r(e) {
			let t = e?.metadata_raw;
			if (t && typeof t == "object") return t;
			if (typeof t != "string" || !t.trim()) return {};
			try {
				let e = JSON.parse(t);
				return e && typeof e == "object" ? e : {};
			} catch {
				return {};
			}
		}
		function i(...e) {
			return e.find((e) => e != null && e !== "");
		}
		function a(e) {
			if (e == null) return !1;
			let t = String(e).trim();
			return t !== "" && t.toUpperCase() !== "N/A";
		}
		function o(e, t) {
			let n = i(e.bits_per_raw_sample, e.bits_per_sample, t.bits_per_channel, t.bitsperchannel, t.bit_depth), r = String(i(e.pix_fmt, t.pixel_format, t.pix_fmt) || ""), a = Number(r.match(/(?:p|gray|gbrp)(\d+)(?:le|be)?$/i)?.[1]), o = Number(n) || (a >= 8 ? a : 0), s = String(i(e.sample_fmt, t.sample_format) || "").toLowerCase(), c = s.includes("flt") || s.includes("dbl") || /(?:16|32)f\b/i.test(r);
			return o > 0 ? `${o}-bit ${c ? "float" : "fixed"}` : r ? `8-bit ${c ? "float" : "fixed"}` : c ? "float" : "N/A";
		}
		function s(e, t) {
			let n = e?.[t] ?? e?.file_info?.[t];
			return n != null && n !== "" ? n : t === "workflow_id" ? e?.user_metadata?.workflow?.id ?? e?.metadata?.workflow_id ?? "" : "";
		}
		let c = V(() => {
			let e = t.asset || {}, c = r(e), l = c?.raw_ffprobe && typeof c.raw_ffprobe == "object" ? c.raw_ffprobe : {}, u = l?.video_stream && typeof l.video_stream == "object" ? l.video_stream : {}, d = l?.format && typeof l.format == "object" ? l.format : {}, f = [];
			e.width && e.height && f.push({
				label: "Dimensions",
				value: `${e.width} x ${e.height}`,
				tooltip: "Image/video resolution in pixels"
			}), e.duration && e.duration > 0 && f.push({
				label: "Duration",
				value: Sn(e.duration),
				tooltip: "Video duration"
			});
			let p = k(e);
			p != null && f.push({
				label: "FPS",
				value: T(p),
				tooltip: "Native frame rate"
			});
			let m = D(e, p);
			f.push({
				label: "Frames",
				value: m == null ? "N/A" : String(Math.max(0, Math.floor(m))),
				tooltip: "Total frame count"
			}), f.push({
				label: "Bits / Channel",
				value: o(u, c),
				tooltip: "Channel precision and numeric representation"
			}), f.push({
				label: "Pixel Aspect",
				value: String(i(u.sample_aspect_ratio, c.pixel_aspect_ratio) || "N/A"),
				tooltip: "Pixel sample aspect ratio"
			}), f.push({
				label: "Codec ID",
				value: String(i(u.codec_tag_string, u.codec_tag, c.codec_id) || "N/A"),
				tooltip: "Container codec identifier"
			}), f.push({
				label: "Codec Name",
				value: String(i(u.codec_long_name, u.codec_name, c.codec_name) || "N/A"),
				tooltip: "Video codec name"
			}), f.push({
				label: "Encoder",
				value: String(i(u.tags?.encoder, d.tags?.encoder, c.encoder) || "N/A"),
				tooltip: "Encoder recorded in file metadata"
			}), f.push({
				label: "Pixel Format",
				value: String(i(u.pix_fmt, c.pixel_format, c.pix_fmt) || "N/A"),
				tooltip: "Stored pixel format"
			}), f.push({
				label: "Color Space",
				value: String(i(u.color_space, c.color_space, c.colorspace) || "N/A"),
				tooltip: "Encoded color space"
			});
			let h = Ue(e.generation_time_ms ?? e.metadata?.generation_time_ms ?? 0);
			h > 0 && f.push({
				label: "Generation Time",
				value: `${(Number(h) / 1e3).toFixed(1)}s`,
				tooltip: "Time taken to generate this asset (workflow execution time)",
				valueStyle: `color: ${Ve(h)}; font-weight: 600;`
			});
			let g = e.generation_time || e.file_creation_time || e.mtime || e.created_at;
			if (g) {
				let e = bn(g), t = xn(g);
				e && f.push({
					label: "Date",
					value: e,
					tooltip: "File creation/generation date"
				}), t && f.push({
					label: "Time",
					value: t,
					tooltip: "File creation/generation time"
				});
			}
			f.push({
				label: "File Size",
				value: n(i(e.size_bytes, e.size, e.file_info?.size_bytes, e.file_info?.size)),
				tooltip: "File size on disk"
			}), e.id != null && f.push({
				label: "Asset ID",
				value: String(e.id),
				tooltip: "Internal database asset identifier"
			});
			let _ = String(s(e, "job_id") || "").trim();
			_ && f.push({
				label: "Job ID",
				value: _,
				tooltip: "Workflow execution job identifier (prompt_id)"
			});
			let v = String(s(e, "source_node_id") || "").trim();
			v && f.push({
				label: "Source Node",
				value: v,
				tooltip: "ComfyUI node id that produced this file"
			});
			let y = String(s(e, "source_node_type") || "").trim();
			y && f.push({
				label: "Node Type",
				value: y,
				tooltip: "ComfyUI node class that produced this file"
			});
			let b = String(s(e, "workflow_id") || "").trim();
			return b && f.push({
				label: "Workflow ID",
				value: b,
				tooltip: "ComfyUI workflow identifier (from workflow.id in extra_data)"
			}), f.filter((e) => a(e.value));
		});
		return (e, t) => c.value.length ? (H(), K("div", On, [t[0] ||= F("div", { style: {
			"font-size": "12px",
			"font-weight": "700",
			color: "#607d8b",
			"margin-bottom": "8px",
			"text-transform": "uppercase",
			"letter-spacing": "0.4px"
		} }, " File Info ", -1), F("div", kn, [(H(!0), K(P, null, I(c.value, (e) => (H(), K("div", {
			key: e.label,
			style: {
				display: "flex",
				gap: "10px",
				"align-items": "flex-start",
				"justify-content": "space-between"
			}
		}, [F("div", {
			title: e.tooltip || "",
			style: {
				"font-size": "12px",
				opacity: "0.68",
				"min-width": "92px"
			}
		}, W(e.label), 9, An), F("div", {
			style: G(e.valueStyle || "font-size: 12px; text-align: right; word-break: break-word"),
			title: String(e.value || "")
		}, W(e.value), 13, jn)]))), 128))])])) : R("", !0);
	}
}), Nn = ["title"], Pn = ["src"], Fn = {
	key: 1,
	style: {
		width: "100%",
		height: "100%",
		display: "flex",
		"flex-direction": "column",
		"align-items": "center",
		"justify-content": "center",
		gap: "4px",
		background: "linear-gradient(135deg, rgba(0,188,212,0.28), rgba(156,39,176,0.20))",
		color: "white",
		padding: "6px",
		"text-align": "center"
	}
}, In = { style: {
	"font-size": "8px",
	"font-weight": "700",
	"max-width": "54px",
	"white-space": "nowrap",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, Ln = ["src"], Rn = {
	key: 3,
	style: {
		position: "absolute",
		bottom: "0",
		left: "0",
		right: "0",
		background: "rgba(0,0,0,0.7)",
		color: "white",
		"font-size": "8px",
		padding: "2px",
		"text-align": "center",
		"white-space": "nowrap",
		overflow: "hidden",
		"text-overflow": "ellipsis"
	}
}, zn = {
	key: 4,
	title: "Video file",
	style: {
		position: "absolute",
		color: "white",
		opacity: "0.7",
		"font-size": "16px",
		"pointer-events": "none"
	}
}, Bn = /* @__PURE__ */ z({
	__name: "GenerationInputThumb",
	props: { inputFile: {} },
	setup(e) {
		let n = e, r = J(0), i = J(!1), o = null;
		function l() {
			return o ||= import("./floatingViewerManager-DOxcI5-u.js").then((e) => e.n), o;
		}
		function d() {
			return (Array.isArray(n.inputFile?.previewCandidates) ? n.inputFile.previewCandidates : [])[r.value] || "";
		}
		function f() {
			let e = Array.isArray(n.inputFile?.previewCandidates) ? n.inputFile.previewCandidates : [];
			r.value < e.length - 1 && (r.value += 1);
		}
		async function p(e) {
			e?.stopPropagation?.();
			let t = String(n.inputFile?.filepath || n.inputFile?.filename || "").trim();
			if (t) try {
				await navigator.clipboard.writeText(t), i.value = !0, setTimeout(() => {
					i.value = !1;
				}, 350);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function m(e) {
			e?.stopPropagation?.(), b();
		}
		function h() {
			let e = n.inputFile || {}, t = String(e.filepath || "").trim();
			return {
				filename: e.filename || "",
				name: e.filename || "",
				filepath: t,
				path: t,
				subfolder: e.subfolder || "",
				type: e.type || "input",
				source: e.type || "input",
				kind: g(e),
				root_id: e.root_id || "",
				preview_url: d()
			};
		}
		function g(e = n.inputFile || {}) {
			let t = String(e.kind || "").trim().toLowerCase();
			if (t === "image" || t === "video" || t === "audio" || t === "model3d") return t;
			if (e.isVideo) return "video";
			if (e.isAudio) return "audio";
			let r = String(e.filename || "").toLowerCase();
			return /\.(mp4|mov|webm|mkv|avi|m4v)$/i.test(r) ? "video" : /\.(wav|mp3|flac|ogg|m4a|aac|opus)$/i.test(r) ? "audio" : /\.(glb|gltf|obj|stl|ply|fbx)$/i.test(r) ? "model3d" : "image";
		}
		function _(e, t, n, { disabled: r = !1 } = {}) {
			return {
				id: `mjr-generation-source-${String(e).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
				type: "item",
				label: e,
				iconClass: t,
				rightHint: "",
				tone: String(e).toLowerCase().includes("floating") ? "floating-viewer" : "",
				disabled: r,
				action: n
			};
		}
		function v() {
			return {
				id: "mjr-generation-source-separator",
				type: "separator"
			};
		}
		function y() {
			return w(d()) || !!n.inputFile?.filename || !!n.inputFile?.filepath;
		}
		function b() {
			let e = h();
			if (be({
				asset: e,
				index: 0
			})) return;
			let t = d();
			if (w(t)) try {
				window.open(t, "_blank", "noopener,noreferrer");
			} catch (e) {
				console.debug?.(e);
			}
		}
		async function x() {
			try {
				let { floatingViewerManager: e } = await l();
				await e.openAssets({
					assets: [h()],
					index: 0
				});
			} catch (e) {
				console.debug?.(e), t(c("toast.viewerOpenFailed", "Failed to open viewer."), "error");
			}
		}
		async function C() {
			let e = await u(h());
			if (!e?.ok) {
				t(e?.error || c("toast.openFolderFailed", "Failed to open folder."), "error");
				return;
			}
			t(c("toast.openedInFolder", "Opened in folder"), "info", 1600);
		}
		async function ee() {
			let e = h(), n = {
				filename: e.filename,
				subfolder: e.subfolder,
				type: e.type || "input",
				root_id: e.root_id || void 0,
				kind: e.kind
			}, r = await mn({
				post: S,
				endpoint: s.STAGE_TO_INPUT,
				payload: n,
				index: !1
			});
			if (!r?.relativePath) {
				t(c("toast.loadAssetFailed", "Failed to load asset."), "error");
				return;
			}
			if (!un({
				app: a(),
				items: [{
					payload: n,
					relativePath: r.relativePath,
					droppedExt: String(n.filename || "").split(".").pop() || ""
				}],
				event: null
			})) {
				t(c("toast.loadAssetFailed", "Failed to load asset."), "error");
				return;
			}
			let i = e.kind ? e.kind.charAt(0).toUpperCase() + e.kind.slice(1) : "Asset";
			t(c("toast.assetLoadedToCanvas", "{kind} loader added to canvas.", { kind: i }), "success", 1800);
		}
		function te(e) {
			e?.preventDefault?.(), e?.stopPropagation?.();
			let t = g(), r = t === "video" ? c("ctx.loadVideo", "Load video") : t === "audio" ? c("ctx.loadAudio", "Load audio") : t === "model3d" ? c("ctx.loadModel3d", "Load 3D model") : c("ctx.loadImage", "Load image");
			rt({
				x: e?.clientX || 0,
				y: e?.clientY || 0,
				items: [
					_(c("ctx.openInViewer", "Open in viewer"), "pi pi-eye", b, { disabled: !y() }),
					_(c("ctx.openInFloatingViewer", "Open in Floating Viewer"), "pi pi-window-maximize", x, { disabled: !y() }),
					_(c("ctx.openInFolder", "Open in folder"), "pi pi-folder-open", C, { disabled: !n.inputFile?.filepath }),
					v(),
					_(r, "pi pi-plus-circle", ee, { disabled: !n.inputFile?.filename }),
					_(c("ctx.copyPath", "Copy path"), "pi pi-copy", p, { disabled: !(n.inputFile?.filepath || n.inputFile?.filename) })
				]
			});
		}
		function T(e) {
			e.target?.play?.().catch?.(() => {});
		}
		function ne(e) {
			try {
				e.target?.pause?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function E() {
			return !!n.inputFile?.isAudio;
		}
		return (t, n) => (H(), K("div", {
			title: `${e.inputFile.filename} (click to copy, double-click to open in new tab)`,
			style: G({
				width: "64px",
				height: "64px",
				background: "#222",
				borderRadius: "4px",
				overflow: "hidden",
				position: "relative",
				cursor: "pointer",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				outline: i.value ? "2px solid rgba(76, 175, 80, 0.9)" : "",
				outlineOffset: i.value ? "1px" : ""
			}),
			onClick: p,
			onDblclick: m,
			onContextmenu: te
		}, [e.inputFile.isVideo ? (H(), K("video", {
			key: 0,
			src: d(),
			muted: "",
			loop: "",
			playsinline: "",
			preload: "metadata",
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: f,
			onMouseover: T,
			onMouseout: ne
		}, null, 40, Pn)) : E() ? (H(), K("div", Fn, [n[0] ||= F("div", { style: {
			"font-size": "18px",
			"line-height": "1"
		} }, "♪", -1), F("div", In, W(e.inputFile.filename), 1)])) : (H(), K("img", {
			key: 2,
			src: d(),
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: f
		}, null, 40, Ln)), e.inputFile.role && e.inputFile.role !== "secondary" ? (H(), K("div", Rn, W(e.inputFile.roleLabel), 1)) : e.inputFile.isVideo ? (H(), K("div", zn, " Play ")) : R("", !0)], 44, Nn));
	}
}), Vn = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "12px"
	}
}, Hn = {
	key: 0,
	style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		padding: "10px 12px",
		background: "linear-gradient(135deg, rgba(33, 150, 243, 0.18) 0%, rgba(0, 188, 212, 0.10) 100%)",
		borderLeft: "3px solid #2196F3",
		border: "1px solid rgba(33, 150, 243, 0.45)",
		boxShadow: "0 0 0 1px rgba(33, 150, 243, 0.15) inset",
		borderRadius: "6px",
		fontSize: "11px",
		color: "var(--fg-color, #ccc)"
	}
}, Un = { style: { opacity: "0.85" } }, Wn = { style: {
	display: "flex",
	"align-items": "center",
	gap: "8px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, Gn = ["title"], Kn = ["title"], qn = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, Jn = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.6px"
} }, Yn = { style: {
	"font-size": "11px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"font-weight": "600"
} }, Xn = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, Zn = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, Qn = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9E9E9E",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, $n = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, er = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, tr = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, nr = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(92px,1fr))",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, rr = { style: {
	"font-size": "9px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.55)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, ir = { style: {
	"font-size": "12px",
	color: "var(--fg-color,#eee)",
	"font-weight": "650",
	"word-break": "break-word"
} }, ar = {
	key: 1,
	style: {
		border: "1px solid rgba(76,175,80,0.36)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.10)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, or = ["title"], sr = {
	key: 2,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px"
	}
}, cr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, lr = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, ur = { style: {
	display: "flex",
	"align-items": "center",
	gap: "5px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, dr = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "#A7FFEB",
		background: "rgba(0,150,136,0.16)",
		border: "1px solid rgba(0,150,136,0.30)",
		"border-radius": "4px",
		padding: "2px 6px",
		"font-weight": "700"
	}
}, fr = {
	key: 1,
	style: {
		"font-size": "10px",
		color: "#FFE082",
		background: "rgba(255,193,7,0.14)",
		border: "1px solid rgba(255,193,7,0.30)",
		"border-radius": "4px",
		padding: "2px 6px",
		"font-weight": "700"
	}
}, pr = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "flex-start",
	"min-width": "0"
} }, mr = { style: {
	"min-width": "0",
	flex: "1"
} }, hr = ["title", "onClick"], gr = {
	key: 1,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.58)",
		"margin-top": "7px",
		display: "flex",
		gap: "6px",
		"flex-wrap": "wrap"
	}
}, _r = { key: 0 }, vr = { key: 1 }, yr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, br = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#FFB300",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, xr = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(100px,1fr))",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, Sr = { style: {
	"font-size": "9px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.55)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Cr = { style: {
	"font-size": "12px",
	color: "var(--fg-color,#eee)",
	"font-weight": "650",
	"word-break": "break-word"
} }, wr = {
	key: 1,
	style: {
		border: "1px solid rgba(76,175,80,0.34)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.09)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Tr = ["title"], Er = {
	key: 2,
	style: {
		border: "1px solid rgba(33,150,243,0.32)",
		"border-radius": "6px",
		background: "rgba(33,150,243,0.08)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Dr = ["title"], Or = {
	key: 3,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, kr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Ar = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#FFCA28",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, jr = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "#FFE082",
		background: "rgba(255,193,7,0.14)",
		border: "1px solid rgba(255,193,7,0.30)",
		"border-radius": "4px",
		padding: "2px 6px",
		"font-weight": "700"
	}
}, Mr = ["title", "onClick"], Nr = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px",
		"margin-top": "8px"
	}
}, Pr = ["title", "onClick"], Fr = { style: {
	border: "1px solid rgba(255,179,0,0.30)",
	"border-radius": "6px",
	background: "rgba(0,0,0,0.16)",
	overflow: "hidden"
} }, Ir = ["title"], Lr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Rr = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"margin-bottom": "10px"
} }, zr = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#4CAF50",
	"letter-spacing": "0.4px"
} }, Br = ["onClick"], Vr = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#F44336",
	"letter-spacing": "0.4px",
	"margin-top": "4px"
} }, Hr = ["onClick"], Ur = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, Wr = ["title"], Gr = ["title"], Kr = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#F44336",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, qr = ["title"], Jr = ["title"], Yr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between"
} }, Xr = ["title"], Zr = { style: {
	display: "flex",
	"align-items": "center",
	gap: "10px"
} }, Qr = { style: {
	flex: "1",
	height: "8px",
	background: "rgba(255,255,255,0.1)",
	"border-radius": "4px",
	overflow: "hidden"
} }, $r = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.65)",
		border: "1px dashed rgba(255,255,255,0.25)",
		"border-radius": "4px",
		padding: "6px 8px",
		background: "rgba(255,255,255,0.04)"
	}
}, ei = { style: {
	"font-size": "10px",
	"font-weight": "600",
	color: "rgba(0, 188, 212, 0.75)",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-top": "8px",
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px"
} }, ti = ["title"], ni = { style: {
	display: "flex",
	"align-items": "center",
	gap: "6px"
} }, ri = ["title"], ii = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, ai = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, oi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, si = ["onClick"], ci = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "5px"
	}
}, li = ["onClick"], ui = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, di = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, fi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, pi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(130px, 1fr))",
	gap: "8px"
} }, mi = ["onClick"], hi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, gi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(220px, 1fr))",
	gap: "10px"
} }, _i = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, vi = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "4px"
} }, yi = ["onClick"], bi = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, xi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Si = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "5px"
} }, Ci = ["onClick"], wi = { style: {
	display: "grid",
	"grid-template-columns": "auto 1fr",
	gap: "8px 12px",
	"align-items": "start"
} }, Ti = ["title"], Ei = ["title"], Di = ["title", "onClick"], Oi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, ki = ["title", "onClick"], Ai = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, ji = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, Mi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Ni = ["title", "onClick"], Pi = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#26A69A",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, Fi = ["title"], Ii = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#E91E63",
	"text-transform": "uppercase",
	"letter-spacing": "1px"
} }, Li = ["title"], Ri = ["title"], zi = { style: {
	display: "flex",
	gap: "8px",
	"flex-wrap": "wrap"
} }, Bi = /* @__PURE__ */ z({
	__name: "SidebarGenerationSection",
	props: { asset: {} },
	setup(e) {
		let t = e, r = J(0), a = J(0), o = J(""), s = J(c("action.copy", "Copy")), l = J(c("action.generate", "Generate")), u = J(!1), d = J(p()), f = 0;
		function p() {
			return {
				scoreText: "...",
				scoreColor: "#888",
				qualityText: c("status.loading", "Loading"),
				qualityColor: "#888",
				qualityBackground: "rgba(127,127,127,0.3)",
				fillWidth: "0%",
				fillColor: "#666",
				aiStatusVisible: !1,
				aiStatusText: c("sidebar.generation.aiDisabledEnv", "AI features are disabled (enable vector search env var).")
			};
		}
		function m(e, t) {
			let n = String(e || "").trim().replace(/^#/, "");
			return /^[0-9a-fA-F]{6}$/.test(n) ? `rgba(${Number.parseInt(n.slice(0, 2), 16)}, ${Number.parseInt(n.slice(2, 4), 16)}, ${Number.parseInt(n.slice(4, 6), 16)}, ${t})` : `rgba(255,255,255,${t})`;
		}
		function h(e, { emphasis: t = !1, startAlpha: n = .16, endAlpha: r = .08 } = {}) {
			return {
				background: t ? `linear-gradient(135deg, ${m(e, n)} 0%, ${m(e, r)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				borderLeft: `3px solid ${e}`,
				border: t ? `1px solid ${m(e, .45)}` : "1px solid var(--border-color, rgba(255,255,255,0.12))",
				boxShadow: t ? `0 0 0 1px ${m(e, .15)} inset` : "none",
				borderRadius: "6px",
				padding: "12px"
			};
		}
		function g() {
			return {
				background: "linear-gradient(135deg, rgba(233, 30, 99, 0.15) 0%, rgba(156, 39, 176, 0.15) 100%)",
				border: "2px solid #E91E63",
				borderRadius: "8px",
				padding: "12px 16px",
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "12px"
			};
		}
		function _() {
			return {
				display: "inline-flex",
				alignItems: "center",
				borderRadius: "999px",
				border: "1px solid rgba(0, 188, 212, 0.55)",
				background: "rgba(0, 188, 212, 0.16)",
				color: "#4DD0E1",
				fontSize: "9px",
				fontWeight: "700",
				lineHeight: "1",
				padding: "2px 6px",
				letterSpacing: "0.2px",
				textTransform: "uppercase",
				whiteSpace: "nowrap"
			};
		}
		let v = V(() => j(t.asset)), y = V(() => ne()), b = V(() => v.value.kind === "full" || v.value.kind === "caption-only"), x = V(() => re(o.value) || v.value.emptyCaptionText), S = V(() => y.value && v.value.isImageAsset && !!t.asset?.id), C = V(() => y.value && !!re(x.value) && x.value !== v.value.emptyCaptionText), ee = V(() => v.value.branchCards.filter((e) => e.modelFields.length || e.loras.length)), te = V(() => v.value.branchCards.filter((e) => e.samplingFields.length));
		V(() => v.value.branchCards.filter((e) => e.loras.length));
		let w = V(() => {
			let e = [], t = (e, t) => Dn(e)?.title || t;
			return !ee.value.length && v.value.modelFields.length && e.push({
				key: "model",
				title: t("model", c("sidebar.generation.modelLora", "Model & LoRA")),
				accent: "#9C27B0",
				emphasis: !0,
				fields: v.value.modelFields
			}), !te.value.length && v.value.samplingFields.length && e.push({
				key: "sampling",
				title: t("sampler", c("sidebar.generation.sampling", "Sampling")),
				accent: "#FF9800",
				emphasis: !0,
				fields: v.value.samplingFields
			}), (v.value.ttsFields.length || v.value.workflowType.toLowerCase() === "tts") && e.push({
				key: "tts",
				title: "TTS",
				accent: "#26A69A",
				emphasis: !0,
				fields: v.value.ttsFields
			}), v.value.ttsEngineFields.length && e.push({
				key: "tts-engine",
				title: "TTS Engine",
				accent: "#00897B",
				emphasis: !1,
				fields: v.value.ttsEngineFields
			}), v.value.ttsRuntimeFields.length && e.push({
				key: "tts-runtime",
				title: "TTS Runtime",
				accent: "#00796B",
				emphasis: !1,
				fields: v.value.ttsRuntimeFields
			}), v.value.audioFields.length && e.push({
				key: "audio",
				title: c("sidebar.generation.audio", "Audio"),
				accent: "#00BCD4",
				emphasis: !1,
				fields: v.value.audioFields
			}), v.value.imageFields.length && e.push({
				key: "image",
				title: c("sidebar.generation.image", "Image"),
				accent: "#2196F3",
				emphasis: !1,
				fields: v.value.imageFields
			}), e;
		});
		function T(e, t, n = 450) {
			if (!e) return;
			let r = e.style.background;
			e.style.background = t, setTimeout(() => {
				e.style.background = r || "";
			}, n);
		}
		function E(e, t = !0) {
			return {
				background: t ? `linear-gradient(135deg, ${m(e, .16)} 0%, ${m(e, .08)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				border: `1px solid ${m(e, .42)}`,
				boxShadow: `0 0 0 1px ${m(e, .14)} inset`,
				borderRadius: "8px",
				padding: "12px",
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			};
		}
		function D(e) {
			return "#CE6DE0";
		}
		function k(e) {
			let t = String(e?.key || "").toLowerCase();
			return t.includes("high") ? "#FFC107" : t.includes("low") ? "#FFB300" : t.includes("base") ? "#FF9800" : t.includes("upscale") || t.includes("refine") ? "#FFCA28" : t.includes("pass") ? "#FDD835" : "#FF9800";
		}
		function ie(e) {
			return e === "high_noise" ? "#FF7043" : e === "low_noise" ? "#29B6F6" : "#AB47BC";
		}
		async function M(e, t = null, n = "rgba(76, 175, 80, 0.35)") {
			let r = String(e ?? "").trim();
			if (r && r !== "-") try {
				await navigator.clipboard.writeText(r), T(t, n);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function N() {
			d.value = {
				scoreText: "AI OFF",
				scoreColor: "#9E9E9E",
				qualityText: c("status.disabled", "Disabled"),
				qualityColor: "#BDBDBD",
				qualityBackground: "rgba(158,158,158,0.25)",
				fillWidth: "0%",
				fillColor: "#777",
				aiStatusVisible: !0,
				aiStatusText: c("sidebar.generation.aiDisabledSettings", "AI features are disabled in settings.")
			};
		}
		function ae() {
			d.value = p();
		}
		async function se() {
			f += 1;
			let e = f;
			if (!v.value.showAlignment || !t.asset?.id) {
				ae();
				return;
			}
			if (!y.value) {
				N();
				return;
			}
			ae();
			try {
				let n = await i(t.asset.id);
				if (e !== f) return;
				if (!n?.ok && (String(n?.code || "").toUpperCase() === "SERVICE_UNAVAILABLE" || /vector search is not enabled/i.test(String(n?.error || "")))) {
					N();
					return;
				}
				let r = n?.ok && n.data != null ? Number(n.data) : null;
				if (!Number.isFinite(r)) {
					d.value = {
						scoreText: "N/A",
						scoreColor: "#888",
						qualityText: c("status.na", "N/A"),
						qualityColor: "#888",
						qualityBackground: "rgba(127,127,127,0.3)",
						fillWidth: "0%",
						fillColor: "#666",
						aiStatusVisible: !1,
						aiStatusText: ""
					};
					return;
				}
				let a = Math.round(r * 100), o = O(r);
				d.value = {
					scoreText: `${a}%`,
					scoreColor: o,
					qualityText: A(r),
					qualityColor: o,
					qualityBackground: `${o}33`,
					fillWidth: `${a}%`,
					fillColor: o,
					aiStatusVisible: !1,
					aiStatusText: ""
				};
			} catch (t) {
				if (console.debug?.(t), e !== f) return;
				d.value = {
					scoreText: "-",
					scoreColor: "#888",
					qualityText: c("status.unavailable", "Unavailable"),
					qualityColor: "#888",
					qualityBackground: "rgba(127,127,127,0.3)",
					fillWidth: "0%",
					fillColor: "#666",
					aiStatusVisible: !1,
					aiStatusText: ""
				};
			}
		}
		async function le() {
			if (S.value && !u.value) {
				u.value = !0, l.value = c("status.generating", "Generating...");
				try {
					let e = await n(t.asset.id);
					e?.ok && (o.value = String(e?.data || "").trim());
				} catch (e) {
					console.debug?.(e);
				} finally {
					u.value = !1, l.value = c("action.generate", "Generate");
				}
			}
		}
		async function z() {
			if (C.value) try {
				await navigator.clipboard.writeText(x.value), s.value = c("viewer.copySuccessShort", "Copied!"), setTimeout(() => {
					s.value = c("action.copy", "Copy");
				}, 900);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return U(() => t.asset, () => {
			r.value = 0, a.value = 0, o.value = String(t.asset?.enhanced_caption || "").trim(), s.value = c("action.copy", "Copy"), l.value = c("action.generate", "Generate");
		}, { immediate: !0 }), U(() => [
			t.asset?.id,
			v.value.kind,
			v.value.showAlignment,
			y.value
		], () => {
			se();
		}, { immediate: !0 }), (e, t) => {
			let n = ue("MButton");
			return v.value.kind === "empty" ? R("", !0) : (H(), K("div", Vn, [
				v.value.workflowType ? (H(), K("div", Hn, [F("span", Un, W(q(c)("viewer.workflow", "Workflow")), 1), F("div", Wn, [F("span", {
					title: q(c)("sidebar.generation.workflowEngine", "Workflow engine: {value}", { value: v.value.workflowType }),
					style: {
						background: "#2196F3",
						color: "white",
						padding: "2px 8px",
						"border-radius": "999px",
						"font-weight": "bold",
						"font-size": "10px",
						"letter-spacing": "0.2px"
					}
				}, W(v.value.workflowLabel || v.value.workflowType), 9, Gn), v.value.workflowBadge ? (H(), K("span", {
					key: 0,
					title: q(c)("sidebar.generation.apiProvider", "API provider: {value}", { value: v.value.workflowBadge }),
					style: {
						background: "rgba(255,255,255,0.08)",
						color: "var(--fg-color, #eee)",
						padding: "2px 8px",
						"border-radius": "999px",
						border: "1px solid rgba(255,255,255,0.14)",
						"font-weight": "600",
						"font-size": "10px",
						"letter-spacing": "0.2px"
					}
				}, W(v.value.workflowBadge), 9, Kn)) : R("", !0)])])) : R("", !0),
				v.value.isOverride ? (H(), K("div", {
					key: 1,
					style: G(h("#00BCD4", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [F("div", qn, [F("span", Jn, W(q(c)("sidebar.generation.override", "Override")), 1), F("span", Yn, W(v.value.overrideLabel), 1)])], 4)) : R("", !0),
				v.value.isTruncated ? (H(), K("div", {
					key: 2,
					style: G(h("#FF9800", {
						emphasis: !0,
						startAlpha: .12,
						endAlpha: .08
					}))
				}, [F("div", Xn, W(q(c)("sidebar.generation.metadataTruncated", "Metadata Truncated")), 1), F("div", Zn, W(q(c)("sidebar.generation.metadataTruncatedBody", "Generation data is incomplete because it exceeded the size limit.")), 1)], 4)) : R("", !0),
				v.value.kind === "media-only" ? (H(), K("div", {
					key: 3,
					style: G(h("#9E9E9E", {
						emphasis: !0,
						startAlpha: .1,
						endAlpha: .06
					}))
				}, [F("div", Qn, W(q(c)("sidebar.generation.generationData", "Generation Data")), 1), F("div", $n, W(v.value.mediaOnlyMessage), 1)], 4)) : R("", !0),
				v.value.kind === "full" ? (H(), K(P, { key: 4 }, [
					v.value.ltxDirector ? (H(), K("div", {
						key: 0,
						style: G(h("#26C6DA", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						F("div", er, [F("div", tr, W(v.value.ltxDirector.title || "LTX Director"), 1), t[8] ||= F("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#26C6DA",
							background: "rgba(38,198,218,0.14)",
							border: "1px solid rgba(38,198,218,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Director ", -1)]),
						v.value.ltxDirector.fields.length ? (H(), K("div", nr, [(H(!0), K(P, null, I(v.value.ltxDirector.fields, (e) => (H(), K("div", {
							key: `ltx-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [F("div", rr, W(e.label), 1), F("div", ir, W(e.value), 1)]))), 128))])) : R("", !0),
						v.value.ltxDirector.globalPrompt ? (H(), K("div", ar, [t[9] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#66BB6A",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Global Prompt ", -1), F("div", {
							title: q(c)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[0] ||= (e) => M(v.value.ltxDirector.globalPrompt, e.currentTarget)
						}, W(v.value.ltxDirector.globalPrompt), 9, or)])) : R("", !0),
						v.value.ltxDirector.segments.length ? (H(), K("div", sr, [(H(!0), K(P, null, I(v.value.ltxDirector.segments, (e) => (H(), K("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(38,198,218,0.30)",
								"border-radius": "6px",
								background: "rgba(38,198,218,0.075)",
								padding: "10px"
							}
						}, [F("div", cr, [F("div", lr, W(e.label), 1), F("div", ur, [e.inLabel ? (H(), K("span", dr, " in " + W(e.inLabel), 1)) : R("", !0), e.outLabel ? (H(), K("span", fr, " out " + W(e.outLabel), 1)) : R("", !0)])]), F("div", pr, [e.filename ? (H(), ce(Bn, {
							key: 0,
							"input-file": {
								filename: e.filename,
								filepath: e.filepath || e.filename,
								role: e.type || "segment",
								roleLabel: e.type || "segment",
								isVideo: e.isVideo,
								isAudio: e.isAudio,
								previewCandidates: e.previewCandidates
							}
						}, null, 8, ["input-file"])) : R("", !0), F("div", mr, [e.prompt ? (H(), K("div", {
							key: 0,
							title: q(c)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: (t) => M(e.prompt, t.currentTarget)
						}, W(e.prompt), 9, hr)) : R("", !0), e.filename || e.type ? (H(), K("div", gr, [e.type ? (H(), K("span", _r, W(e.type), 1)) : R("", !0), e.filename ? (H(), K("span", vr, W(e.filename), 1)) : R("", !0)])) : R("", !0)])])]))), 128))])) : R("", !0)
					], 4)) : R("", !0),
					v.value.ideogram ? (H(), K("div", {
						key: 1,
						style: G(h("#FFB300", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						F("div", yr, [F("div", br, W(v.value.ideogram.title || "Ideogram 4"), 1), t[10] ||= F("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#FFCA28",
							background: "rgba(255,179,0,0.14)",
							border: "1px solid rgba(255,179,0,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Prompt JSON ", -1)]),
						v.value.ideogram.fields.length ? (H(), K("div", xr, [(H(!0), K(P, null, I(v.value.ideogram.fields, (e) => (H(), K("div", {
							key: `ideogram-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [F("div", Sr, W(e.label), 1), F("div", Cr, W(e.value), 1)]))), 128))])) : R("", !0),
						v.value.ideogram.highLevelDescription ? (H(), K("div", wr, [t[11] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#81C784",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " High Level Description ", -1), F("div", {
							title: q(c)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[1] ||= (e) => M(v.value.ideogram.highLevelDescription, e.currentTarget)
						}, W(v.value.ideogram.highLevelDescription), 9, Tr)])) : R("", !0),
						v.value.ideogram.background ? (H(), K("div", Er, [t[12] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#64B5F6",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Background ", -1), F("div", {
							title: q(c)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[2] ||= (e) => M(v.value.ideogram.background, e.currentTarget)
						}, W(v.value.ideogram.background), 9, Dr)])) : R("", !0),
						v.value.ideogram.elements.length ? (H(), K("div", Or, [(H(!0), K(P, null, I(v.value.ideogram.elements, (e) => (H(), K("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(255,179,0,0.30)",
								"border-radius": "6px",
								background: "rgba(255,179,0,0.075)",
								padding: "10px"
							}
						}, [
							F("div", kr, [F("div", Ar, W(e.label), 1), e.bbox ? (H(), K("span", jr, " bbox " + W(e.bbox), 1)) : R("", !0)]),
							e.description ? (H(), K("div", {
								key: 0,
								title: q(c)("action.clickToCopy", "Click to copy"),
								style: {
									"font-size": "12px",
									color: "var(--fg-color,#eee)",
									"line-height": "1.45",
									"white-space": "pre-wrap",
									"word-break": "break-word",
									cursor: "pointer"
								},
								onClick: (t) => M(e.description, t.currentTarget)
							}, W(e.description), 9, Mr)) : R("", !0),
							e.palette.length ? (H(), K("div", Nr, [(H(!0), K(P, null, I(e.palette, (t) => (H(), K("span", {
								key: `${e.key}-${t}`,
								title: t,
								style: G({
									width: "18px",
									height: "18px",
									borderRadius: "4px",
									border: "1px solid rgba(255,255,255,0.28)",
									background: t
								}),
								onClick: (e) => M(t, e.currentTarget)
							}, null, 12, Pr))), 128))])) : R("", !0)
						]))), 128))])) : R("", !0),
						F("details", Fr, [t[13] ||= F("summary", { style: {
							cursor: "pointer",
							padding: "8px 10px",
							"font-size": "10px",
							"font-weight": "800",
							color: "#FFCA28",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px"
						} }, " JSON sent to text encoder ", -1), F("pre", {
							title: q(c)("action.clickToCopy", "Click to copy"),
							style: {
								margin: "0",
								padding: "10px",
								"max-height": "260px",
								overflow: "auto",
								"font-size": "11px",
								"line-height": "1.35",
								color: "rgba(255,255,255,0.9)",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[3] ||= (e) => M(v.value.ideogram.json, e.currentTarget)
						}, W(v.value.ideogram.json), 9, Ir)])
					], 4)) : R("", !0),
					!v.value.ltxDirector && !v.value.ideogram && v.value.promptTabs.length ? (H(), K("div", {
						key: 2,
						style: G(h("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [
						F("div", Lr, W(q(c)("sidebar.generation.promptPipeline", "Prompt Pipeline ({count} variants)", { count: v.value.promptTabs.length })), 1),
						F("div", Rr, [(H(!0), K(P, null, I(v.value.promptTabs, (e, t) => (H(), ce(n, {
							key: e.label,
							type: "button",
							severity: "secondary",
							text: "",
							rounded: "",
							style: G({
								appearance: "none",
								border: r.value === t ? "1px solid #4CAF50" : "1px solid var(--border-color, rgba(255,255,255,0.12))",
								borderRadius: "999px",
								background: r.value === t ? "#4CAF5033" : "rgba(127,127,127,0.12)",
								color: r.value === t ? "#4CAF50" : "var(--fg-color, #ddd)",
								fontSize: "11px",
								padding: "4px 10px",
								cursor: "pointer",
								fontWeight: r.value === t ? "700" : "500",
								boxShadow: r.value === t ? "0 0 0 1px #4CAF5055 inset" : "none"
							}),
							onClick: (e) => r.value = t
						}, {
							default: B(() => [me(W(e.label), 1)]),
							_: 2
						}, 1032, ["style", "onClick"]))), 128))]),
						(H(!0), K(P, null, I(v.value.promptTabs, (e, t) => oe((H(), K("div", {
							key: `${e.label}-panel`,
							style: {
								display: "flex",
								"flex-direction": "column",
								gap: "8px",
								border: "1px solid rgba(76, 175, 80, 0.35)",
								"border-radius": "6px",
								background: "linear-gradient(135deg, rgba(76, 175, 80, 0.12) 0%, rgba(33, 150, 243, 0.08) 100%)",
								"box-shadow": "0 0 0 1px rgba(76, 175, 80, 0.12) inset",
								padding: "10px"
							}
						}, [
							F("div", zr, W(q(c)("sidebar.generation.positive", "POSITIVE")), 1),
							F("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => M(e.positive, t.currentTarget)
							}, W(e.positive), 9, Br),
							e.negative ? (H(), K(P, { key: 0 }, [F("div", Vr, W(q(c)("sidebar.generation.negative", "NEGATIVE")), 1), F("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => M(e.negative, t.currentTarget)
							}, W(e.negative), 9, Hr)], 64)) : R("", !0)
						])), [[pe, r.value === t]])), 128))
					], 4)) : !v.value.ltxDirector && !v.value.ideogram && v.value.positivePrompt ? (H(), K("div", {
						key: 3,
						style: G(h("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", Ur, [F("span", null, W(q(c)("sidebar.generation.positivePrompt", "Positive Prompt")), 1), v.value.positivePromptOverride ? (H(), K("span", {
						key: 0,
						style: G(_()),
						title: q(c)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, W(q(c)("sidebar.generation.override", "override")), 13, Wr)) : R("", !0)]), F("div", {
						title: q(c)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[4] ||= (e) => M(v.value.positivePrompt, e.currentTarget)
					}, W(v.value.positivePrompt), 9, Gr)], 4)) : R("", !0),
					!v.value.ltxDirector && !v.value.ideogram && !v.value.promptTabs.length && v.value.negativePrompt ? (H(), K("div", {
						key: 4,
						style: G(h("#F44336", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", Kr, [F("span", null, W(q(c)("sidebar.generation.negativePrompt", "Negative Prompt")), 1), v.value.negativePromptOverride ? (H(), K("span", {
						key: 0,
						style: G(_()),
						title: q(c)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, W(q(c)("sidebar.generation.override", "override")), 13, qr)) : R("", !0)]), F("div", {
						title: q(c)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[5] ||= (e) => M(v.value.negativePrompt, e.currentTarget)
					}, W(v.value.negativePrompt), 9, Jr)], 4)) : R("", !0)
				], 64)) : R("", !0),
				b.value ? (H(), K("div", {
					key: 5,
					style: {
						background: "linear-gradient(135deg, rgba(0, 188, 212, 0.14) 0%, rgba(33, 150, 243, 0.10) 100%)",
						border: "1px solid rgba(0, 188, 212, 0.40)",
						"border-radius": "6px",
						padding: "12px",
						display: "flex",
						"flex-direction": "column",
						gap: "10px"
					},
					class: he({ "mjr-ai-disabled-block": !y.value })
				}, [
					v.value.showAlignment ? (H(), K(P, { key: 0 }, [
						F("div", Yr, [F("span", { title: q(c)("sidebar.generation.promptAlignmentTooltip", "How closely the generated image matches the prompt (SigLIP2 score)") }, W(q(c)("sidebar.generation.promptAlignment", "Prompt Alignment")), 9, Xr)]),
						F("div", Zr, [
							F("div", Qr, [F("div", { style: G({
								height: "100%",
								width: d.value.fillWidth,
								background: d.value.fillColor,
								borderRadius: "4px",
								transition: "width 0.6s ease, background 0.4s ease"
							}) }, null, 4)]),
							F("span", { style: G({
								fontSize: "13px",
								fontWeight: "700",
								color: d.value.scoreColor,
								minWidth: "60px",
								textAlign: "right",
								fontFamily: "'Consolas', 'Monaco', monospace"
							}) }, W(d.value.scoreText), 5),
							F("span", { style: G({
								fontSize: "9px",
								fontWeight: "700",
								padding: "2px 6px",
								borderRadius: "3px",
								background: d.value.qualityBackground,
								color: d.value.qualityColor,
								textTransform: "uppercase",
								letterSpacing: "0.5px"
							}) }, W(d.value.qualityText), 5)
						]),
						d.value.aiStatusVisible ? (H(), K("div", $r, W(d.value.aiStatusText), 1)) : R("", !0)
					], 64)) : R("", !0),
					F("div", ei, [F("span", { title: q(c)("sidebar.generation.aiCaptionTooltip", "AI caption generated by Florence-2") }, W(v.value.captionLabel), 9, ti), F("div", ni, [L(n, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !S.value || u.value,
						style: G([{
							border: "1px solid rgba(0,188,212,0.45)",
							background: "rgba(0,188,212,0.12)",
							color: "#00BCD4",
							"border-radius": "4px",
							"font-size": "10px",
							"font-weight": "600",
							padding: "2px 8px",
							cursor: "pointer"
						}, {
							opacity: S.value ? "1" : "0.6",
							cursor: S.value ? "pointer" : "default"
						}]),
						onClick: de(le, ["stop"])
					}, {
						default: B(() => [me(W(l.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"]), L(n, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !C.value,
						style: G([{
							border: "1px solid rgba(0,188,212,0.45)",
							background: "rgba(0,188,212,0.12)",
							color: "#00BCD4",
							"border-radius": "4px",
							"font-size": "10px",
							"font-weight": "600",
							padding: "2px 8px",
							cursor: "pointer"
						}, {
							opacity: C.value ? "1" : "0.6",
							cursor: C.value ? "pointer" : "default"
						}]),
						onClick: de(z, ["stop"])
					}, {
						default: B(() => [me(W(s.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"])])]),
					F("div", {
						title: y.value ? q(c)("sidebar.generation.copyCaptionTooltip", "Click to copy caption") : q(c)("sidebar.generation.aiCaptionDisabled", "AI caption controls are disabled"),
						style: G({
							marginTop: "4px",
							padding: "8px",
							borderRadius: "6px",
							border: "1px solid rgba(0, 188, 212, 0.30)",
							background: "rgba(0, 188, 212, 0.08)",
							color: "rgba(230, 250, 255, 0.95)",
							fontSize: "11px",
							lineHeight: "1.45",
							whiteSpace: "pre-wrap",
							wordBreak: "break-word",
							cursor: C.value ? "copy" : "default"
						}),
						onClick: z
					}, W(x.value), 13, ri)
				], 2)) : R("", !0),
				ee.value.length ? (H(), K("div", {
					key: 6,
					style: G(h("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [F("div", ii, W(q(c)("sidebar.generation.models", "Models")), 1), F("div", ai, [(H(!0), K(P, null, I(ee.value, (e) => (H(), K("div", {
					key: `models-top-${e.key}`,
					style: G(E(D(e), !0))
				}, [
					F("div", { style: G({
						fontSize: "10px",
						fontWeight: "800",
						color: D(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, W(e.label), 5),
					(H(!0), K(P, null, I(e.modelFields, (t) => (H(), K("div", {
						key: `model-top-${e.key}-${t.label}`,
						style: {
							display: "flex",
							"flex-direction": "column",
							gap: "3px",
							"min-width": "0"
						}
					}, [F("span", oi, W(t.label), 1), F("span", {
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.96))",
							"line-height": "1.35",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: (e) => M(t.value, e.currentTarget)
					}, W(t.value || "-"), 9, si)]))), 128)),
					e.loras.length ? (H(), K("div", ci, [t[14] ||= F("span", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.58)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "LoRA", -1), (H(!0), K(P, null, I(e.loras, (t, n) => (H(), K("span", {
						key: `model-top-${e.key}-lora-${n}`,
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.92))",
							"line-height": "1.35",
							"word-break": "break-word",
							padding: "6px 8px",
							"border-radius": "6px",
							background: "rgba(255,255,255,0.05)",
							border: "1px solid rgba(255,255,255,0.08)",
							cursor: "pointer"
						},
						onClick: (e) => M(t, e.currentTarget)
					}, W(t), 9, li))), 128))])) : R("", !0)
				], 4))), 128))])], 4)) : R("", !0),
				v.value.lyrics ? (H(), K("div", {
					key: 7,
					style: G(h("#00BCD4", { emphasis: !1 }))
				}, [F("div", ui, [F("span", null, W(q(c)("sidebar.generation.lyrics", "Lyrics")), 1)]), F("div", di, W(v.value.lyrics), 1)], 4)) : R("", !0),
				v.value.branchCards.length ? (H(), K(P, { key: 8 }, [
					R("", !0),
					te.value.length ? (H(), K("div", {
						key: 1,
						style: G(h("#FF9800", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", fi, W(q(c)("sidebar.generation.sampling", "Sampling")), 1), F("div", pi, [(H(!0), K(P, null, I(te.value, (e) => (H(), K("div", {
						key: `sampling-${e.key}`,
						style: G(E(k(e), !0))
					}, [F("div", { style: G({
						fontSize: "10px",
						fontWeight: "800",
						color: k(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, W(e.label), 5), (H(!0), K(P, null, I(e.samplingFields, (t) => (H(), K("div", {
						key: `sampling-row-${e.key}-${t.label}`,
						style: {
							display: "grid",
							"grid-template-columns": "minmax(48px,0.8fr) minmax(0,1fr)",
							gap: "8px",
							"font-size": "11px",
							color: "rgba(255,255,255,0.72)",
							"align-items": "start"
						}
					}, [F("span", null, W(t.label), 1), F("span", {
						style: {
							color: "var(--fg-color, #ddd)",
							"word-break": "break-word",
							"text-align": "right",
							cursor: "pointer"
						},
						onClick: (e) => M(t.value, e.currentTarget)
					}, W(t.value), 9, mi)]))), 128))], 4))), 128))])], 4)) : R("", !0),
					R("", !0)
				], 64)) : v.value.modelGroups.length ? (H(), K("div", {
					key: 9,
					style: G(h("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [F("div", hi, W(q(c)("sidebar.generation.models", "Models")), 1), F("div", gi, [(H(!0), K(P, null, I(v.value.modelGroups, (e) => (H(), K("div", {
					key: `model-group-${e.key}`,
					style: G(E(ie(e.key), !0))
				}, [
					F("div", _i, [F("div", { style: G({
						fontSize: "10px",
						fontWeight: "800",
						color: ie(e.key),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, W(e.label), 5), F("span", { style: G({
						fontSize: "9px",
						fontWeight: "700",
						color: "#fff",
						background: m(ie(e.key), .22),
						border: `1px solid ${m(ie(e.key), .48)}`,
						borderRadius: "999px",
						padding: "2px 8px",
						letterSpacing: "0.4px",
						textTransform: "uppercase"
					}) }, W(e.loras?.length || 0) + " LoRA ", 5)]),
					F("div", vi, [t[15] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.58)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, " UNet ", -1), F("div", {
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.96))",
							"line-height": "1.45",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: (t) => M(e.model, t.currentTarget)
					}, W(e.model || "-"), 9, yi)]),
					e.loras?.length ? (H(), K("div", bi, [F("div", xi, W(q(c)("sidebar.generation.loraStack", "LoRA Stack")), 1), F("div", Si, [(H(!0), K(P, null, I(e.loras, (t, n) => (H(), K("div", {
						key: `${e.key}-lora-${n}`,
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.92))",
							"line-height": "1.4",
							"word-break": "break-word",
							padding: "6px 8px",
							"border-radius": "6px",
							background: "rgba(255,255,255,0.05)",
							border: "1px solid rgba(255,255,255,0.08)",
							cursor: "pointer"
						},
						onClick: (e) => M(t, e.currentTarget)
					}, W(t), 9, Ci))), 128))])])) : R("", !0)
				], 4))), 128))])], 4)) : R("", !0),
				(H(!0), K(P, null, I(w.value, (e) => (H(), K("div", {
					key: e.key,
					style: G(h(e.accent, { emphasis: e.emphasis }))
				}, [F("div", { style: G({
					fontSize: "11px",
					fontWeight: "600",
					color: e.accent,
					textTransform: "uppercase",
					letterSpacing: "0.5px",
					marginBottom: "10px"
				}) }, W(e.title), 5), F("div", wi, [(H(!0), K(P, null, I(e.fields, (t) => (H(), K(P, { key: `${e.key}-${t.label}` }, [F("div", {
					title: t.label,
					style: {
						"font-size": "11px",
						color: "var(--mjr-muted, rgba(127,127,127,0.9))",
						"font-weight": "500",
						display: "flex",
						"align-items": "center",
						gap: "6px"
					}
				}, [F("span", null, W(t.label) + ":", 1), t.override ? (H(), K("span", {
					key: 0,
					style: G(_()),
					title: q(c)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
				}, W(q(c)("sidebar.generation.override", "override")), 13, Ei)) : R("", !0)], 8, Ti), F("div", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.95))",
						"word-break": "break-word",
						"white-space": "pre-wrap",
						cursor: "pointer"
					},
					onClick: (e) => M(t.value, e.currentTarget)
				}, W(t.value), 9, Di)], 64))), 128))])], 4))), 128)),
				v.value.notesFields.length ? (H(), K("div", {
					key: 10,
					style: G(h("#4CAF50", { emphasis: !1 }))
				}, [F("div", Oi, W(q(c)("sidebar.generation.notes", "Notes")), 1), (H(!0), K(P, null, I(v.value.notesFields, (e) => (H(), K("div", {
					key: e.label,
					title: `${e.label}: ${e.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.5",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: (t) => M(e.value, t.currentTarget)
				}, W(e.value), 9, ki))), 128))], 4)) : R("", !0),
				v.value.moduleBlocks.length ? (H(), K("div", {
					key: 11,
					style: G(h("#26C6DA", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [F("div", Ai, W(q(c)("sidebar.generation.modules", "Modules")), 1), F("div", ji, [(H(!0), K(P, null, I(v.value.moduleBlocks, (e) => (H(), K("div", {
					key: `module-${e.key}-${e.title}`,
					style: G(E(e.accent, !1))
				}, [F("div", { style: G({
					fontSize: "10px",
					fontWeight: "800",
					color: e.accent,
					letterSpacing: "0.6px",
					textTransform: "uppercase"
				}) }, W(e.title), 5), (H(!0), K(P, null, I(e.fields, (t) => (H(), K("div", {
					key: `module-${e.key}-${t.label}`,
					style: {
						display: "flex",
						"flex-direction": "column",
						gap: "3px",
						"min-width": "0"
					}
				}, [F("span", Mi, W(t.label), 1), F("span", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.35",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: (e) => M(t.value, e.currentTarget)
				}, W(t.value), 9, Ni)]))), 128))], 4))), 128))])], 4)) : R("", !0),
				v.value.ttsInstruction ? (H(), K("div", {
					key: 12,
					style: G(h("#26A69A", { emphasis: !1 }))
				}, [F("div", Pi, [F("span", null, W(q(c)("sidebar.generation.ttsInstruction", "TTS Instruction")), 1)]), F("div", {
					title: q(c)("action.clickToCopy", "Click to copy"),
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.5",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: t[6] ||= (e) => M(v.value.ttsInstruction, e.currentTarget)
				}, W(v.value.ttsInstruction), 9, Fi)], 4)) : R("", !0),
				v.value.seed !== null && v.value.seed !== void 0 && v.value.seed !== "" ? (H(), K("div", {
					key: 13,
					style: G(g())
				}, [F("div", Ii, W(q(c)("sidebar.generation.seed", "SEED")), 1), F("div", {
					title: q(c)("sidebar.generation.copySeedTooltip", "Click to copy seed: {seed}", { seed: v.value.seed }),
					style: {
						"font-size": "18px",
						"font-weight": "700",
						color: "#fff",
						"font-family": "'Consolas', 'Monaco', monospace",
						"letter-spacing": "1px",
						cursor: "pointer",
						padding: "4px 8px",
						"border-radius": "4px",
						transition: "background 0.2s"
					},
					onClick: t[7] ||= (e) => M(v.value.seed, e.currentTarget, "rgba(76, 175, 80, 0.4)")
				}, W(v.value.seed), 9, Li)], 4)) : R("", !0),
				v.value.inputFiles.length ? (H(), K("div", {
					key: 14,
					style: G(h("#4CAF50", {
						emphasis: !0,
						startAlpha: .16,
						endAlpha: .1
					}))
				}, [F("div", {
					title: q(c)("tooltip.generationInputs", "Input files used in generation"),
					style: {
						"font-size": "11px",
						"font-weight": "600",
						color: "#4CAF50",
						"text-transform": "uppercase",
						"letter-spacing": "0.5px",
						"margin-bottom": "8px"
					}
				}, W(q(c)("sidebar.generation.sourceFiles", "Source Files")), 9, Ri), F("div", zi, [(H(!0), K(P, null, I(v.value.inputFiles, (e) => (H(), ce(Bn, {
					key: e.id,
					"input-file": e
				}, null, 8, ["input-file"]))), 128))])], 4)) : R("", !0)
			]));
		};
	}
}), Vi = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "var(--comfy-menu-bg, rgba(0,0,0,0.2))",
		border: "1px solid var(--border-color, rgba(255,255,255,0.14))",
		"border-radius": "8px",
		padding: "12px",
		"min-width": "300px"
	}
}, Hi = { style: { "margin-bottom": "12px" } }, Ui = { style: {
	"font-size": "16px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.94)",
	"line-height": "1.25",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, Wi = ["title"], Gi = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "6px",
		"margin-top": "8px",
		"min-width": "0"
	},
	"aria-label": "Workflow metadata badges"
}, Ki = ["title"], qi = { style: {
	overflow: "hidden",
	"text-overflow": "ellipsis",
	"white-space": "nowrap"
} }, Ji = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "8px",
	"margin-bottom": "10px"
} }, Yi = { style: {
	padding: "4px 9px",
	"border-radius": "999px",
	background: "rgba(33,150,243,0.14)",
	border: "1px solid rgba(33,150,243,0.30)",
	"font-size": "11px",
	"font-weight": "700",
	color: "#90CAF9",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Xi = {
	key: 0,
	style: {
		padding: "4px 9px",
		"border-radius": "999px",
		background: "rgba(255,255,255,0.06)",
		border: "1px solid rgba(255,255,255,0.12)",
		"font-size": "11px",
		"font-weight": "600",
		color: "rgba(255,255,255,0.82)"
	}
}, Zi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(2, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, Qi = {
	key: 0,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, $i = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, ea = {
	key: 1,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ta = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, na = {
	key: 2,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ra = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, ia = {
	key: 3,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, aa = { style: {
	"font-size": "12px",
	"font-weight": "650",
	color: "rgba(255,255,255,0.84)",
	"margin-top": "3px"
} }, oa = {
	key: 0,
	style: {
		"font-size": "11px",
		color: "rgba(255,255,255,0.54)",
		"margin-top": "2px"
	}
}, sa = {
	key: 0,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(244,67,54,0.08)",
		border: "1px solid rgba(244,67,54,0.25)"
	}
}, ca = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, la = {
	key: 1,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.035)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ua = {
	key: 0,
	style: {
		"font-size": "12px",
		"line-height": "1.45",
		color: "rgba(255,255,255,0.82)",
		"white-space": "pre-wrap"
	}
}, da = { class: "mjr-workflow-actions" }, fa = {
	key: 2,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(76,175,80,0.07)",
		border: "1px solid rgba(76,175,80,0.22)"
	}
}, pa = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, ma = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.62)"
} }, ha = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, ga = {
	key: 0,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, _a = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, va = {
	key: 1,
	style: {
		"font-size": "12px",
		color: "rgba(255,255,255,0.78)"
	}
}, ya = {
	key: 2,
	style: {
		"margin-top": "7px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.58)"
	}
}, ba = {
	key: 3,
	style: {
		"margin-top": "8px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.62)"
	}
}, xa = { key: 0 }, Sa = { style: {
	display: "grid",
	"grid-template-columns": "repeat(3, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, Ca = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, wa = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Ta = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Ea = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Da = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Oa = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, ka = {
	key: 3,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.03)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, Aa = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-bottom": "8px",
	"min-width": "0"
} }, ja = { style: {
	"min-width": "0",
	flex: "1 1 auto"
} }, Ma = ["title"], Na = ["title"], Pa = { style: {
	display: "flex",
	gap: "8px",
	"align-items": "center"
} }, Fa = ["placeholder"], Ia = {
	key: 4,
	class: "mjr-workflow-tree-wrap"
}, La = { class: "mjr-workflow-tree-node" }, Ra = { class: "mjr-workflow-tree-node-name" }, za = {
	key: 0,
	class: "mjr-workflow-tree-node-type"
}, Ba = { class: "mjr-menu-item-hint" }, Va = {
	key: 0,
	class: "mjr-section-hint"
}, Ha = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-top": "8px"
} }, Ua = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"align-items": "center"
} }, Wa = {
	key: 5,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit, minmax(180px, 1fr))",
		gap: "8px",
		"align-items": "stretch",
		"margin-top": "10px",
		"margin-bottom": "10px"
	}
}, Ga = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "2px",
	"min-width": "0"
} }, Ka = { style: {
	"font-size": "13px",
	"font-weight": "600"
} }, qa = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, Ja = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "stretch",
	"margin-top": "10px"
} }, Ya = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	gap: "10px",
	"margin-top": "8px",
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, Xa = ["open"], Za = { style: {
	background: "rgba(0,0,0,0.5)",
	padding: "10px",
	"border-radius": "6px",
	"font-size": "11px",
	overflow: "auto",
	"max-height": "180px",
	margin: "10px 0 0 0",
	color: "#90CAF9",
	"font-family": "'Consolas', 'Monaco', monospace"
} }, Qa = 1, $a = 8, eo = 250, to = /*#__PURE__*/ Cn(/* @__PURE__ */ z({
	__name: "SidebarWorkflowSection",
	props: { asset: {} },
	setup(n) {
		let i = n, a = Object.freeze({
			nodeColors: !0,
			showLinks: !0,
			showGroups: !0,
			renderBypassState: !0,
			renderErrorState: !0,
			showViewport: !0,
			showNodeLabels: !1,
			size: "comfortable"
		}), o = Object.freeze({
			zoom: 1,
			centerX: null,
			centerY: null,
			hoveredNodeId: null
		}), s = Object.freeze([
			{
				key: "compact",
				label: "Compact",
				height: 120
			},
			{
				key: "comfortable",
				label: "Comfort",
				height: 160
			},
			{
				key: "expanded",
				label: "Expanded",
				height: 220
			}
		]), l = J(null), u = J(""), d = J(!1), p = J(!1), m = J(null), x = J(!1), S = J(null), te = J([]), w = J(null), T = J(!1), ne = J(!1), D = J(ye()), O = J({ ...o }), re = J("crosshair"), k = J(""), A = null, j = null, N = null;
		function ae(e, t, n) {
			let r = Number(e);
			return Number.isFinite(r) ? Math.max(t, Math.min(n, r)) : t;
		}
		function se(e) {
			e && typeof e == "object" && (O.value = {
				...O.value,
				zoom: ae(e.zoom ?? O.value.zoom, Qa, $a),
				centerX: Number.isFinite(Number(e.centerX)) ? Number(e.centerX) : null,
				centerY: Number.isFinite(Number(e.centerY)) ? Number(e.centerY) : null
			});
		}
		function z() {
			O.value = { ...o }, k.value = "";
		}
		function de(e) {
			let t = e?.metadata_raw ?? null;
			if (!t) return null;
			if (typeof t == "object") return t;
			if (typeof t == "string") {
				let e = t.trim();
				if (!e) return null;
				try {
					let t = JSON.parse(e);
					return t && typeof t == "object" ? t : null;
				} catch {
					return null;
				}
			}
			return null;
		}
		function pe(e) {
			try {
				let t = Object.entries(e || {});
				if (!t.length) return !1;
				let n = 0;
				for (let [, e] of t.slice(0, 50)) if (e && typeof e == "object" && (e.inputs && typeof e.inputs == "object" && (n += 1), n >= 2)) return !0;
			} catch {
				return !1;
			}
			return !1;
		}
		function ge(e) {
			let t = de(e), n = e?.workflow || e?.Workflow || e?.comfy_workflow || t?.workflow || t?.Workflow || t?.comfy_workflow || null;
			if (!n) return null;
			if (typeof n == "object") return n;
			if (typeof n == "string") {
				let e = n.trim();
				if (!e) return null;
				try {
					return JSON.parse(e);
				} catch {
					return null;
				}
			}
			return null;
		}
		function ve(e) {
			let t = de(e), n = e?.prompt || e?.Prompt || t?.prompt || t?.Prompt || null;
			if (!n) return null;
			if (typeof n == "object") return pe(n) ? n : null;
			if (typeof n == "string") {
				let e = n.trim();
				if (!e) return null;
				try {
					let t = JSON.parse(e);
					return pe(t) ? t : null;
				} catch {
					return null;
				}
			}
			return null;
		}
		function ye() {
			try {
				let e = E?.()?.workflowMinimap;
				if (e && typeof e == "object") return {
					...a,
					...e
				};
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = localStorage?.getItem?.(_);
				if (!e) return { ...a };
				let t = JSON.parse(e);
				if (!t || typeof t != "object") return { ...a };
				let n = {
					...a,
					...t
				};
				try {
					let e = E();
					e.workflowMinimap = {
						...e.workflowMinimap,
						...n
					}, ee(e), localStorage?.removeItem?.(_);
				} catch (e) {
					console.debug?.(e);
				}
				return n;
			} catch {
				return { ...a };
			}
		}
		function be(e) {
			try {
				let t = E();
				t.workflowMinimap = {
					...t.workflowMinimap,
					...e
				}, ee(t);
			} catch (e) {
				console.debug?.(e);
			}
		}
		let Y = V(() => {
			let e = ge(i.asset) || ge(m.value), t = ve(i.asset) || ve(m.value);
			return !e && !t ? null : e || M(t);
		}), xe = V(() => String(i.asset?.filepath || i.asset?.path || i.asset?.file_info?.filepath || "").trim()), Se = V(() => {
			if (xe.value.toLowerCase().endsWith(".json")) return !0;
			let e = String(i.asset?.kind || "").trim().toLowerCase(), t = String(i.asset?.source || "").trim().toLowerCase();
			return e === "workflow" || t === "workflow";
		}), Ce = V(() => String(i.asset?.display_name || i.asset?.name || i.asset?.filename || i.asset?.title || "Workflow").trim()), we = V(() => String(i.asset?.task || i.asset?.workflow_task || "").trim()), Te = V(() => String(i.asset?.model_family || i.asset?.workflow_model_family || "").trim()), Ee = V(() => String(i.asset?.provider || i.asset?.workflow_provider || "").trim()), De = V(() => String(i.asset?.runs_on || i.asset?.runsOn || "").trim().toLowerCase()), Oe = V(() => {
			let e = De.value, t = Ee.value;
			return e === "api" && t ? `API · ${t}` : e ? t && t.toLowerCase() !== e ? `${e} · ${t}` : e : t;
		}), ke = V(() => String(i.asset?.notes || "").trim()), Ae = V(() => [
			i.asset?.detected_task ? `detected: ${i.asset.detected_task}` : "",
			i.asset?.detected_model_family ? i.asset.detected_model_family : "",
			i.asset?.detected_provider ? i.asset.detected_provider : ""
		].filter(Boolean).join(" · ")), je = V(() => Ke(i.asset?.missing_nodes || i.asset?.missingNodes)), Me = V(() => Ke(i.asset?.missing_models || i.asset?.missingModels)), Ne = V(() => Ke(i.asset?.tags || i.asset?.workflow_tags || i.asset?.tags_json)), Pe = V(() => Ne.value.slice(0, 3)), Fe = V(() => Math.max(0, Ne.value.length - Pe.value.length)), Ie = V(() => Ke(S.value?.missing_nodes)), Le = V(() => Ke(S.value?.missing_models)), Re = V(() => Ke(S.value?.warnings)), ze = V(() => {
			let e = S.value;
			return e ? `${Number(e.node_count || 0)} nodes | ${Number(e.subgraph_count || 0)} subgraphs | ${Array.isArray(e.required_nodes) ? e.required_nodes.length : 0} node types` : "";
		}), Be = V(() => {
			let e = te.value?.[0];
			return e ? String(e.filename || "").replace(/\.json$/i, "") : "";
		}), Ve = V(() => {
			let e = w.value;
			return e ? `${Number(e.changed?.length || 0)} changed | ${Number(e.added?.length || 0)} added | ${Number(e.removed?.length || 0)} removed` : "";
		}), He = V(() => {
			let e = Number(i.asset?.usage_count || i.asset?.usageCount || 0);
			return !Number.isFinite(e) || e <= 0 ? "" : `${Math.floor(e)} use${e === 1 ? "" : "s"}`;
		}), Ue = V(() => qe(i.asset?.last_loaded_at || i.asset?.lastLoadedAt)), We = V(() => qe(i.asset?.mtime || i.asset?.modified_at || i.asset?.updated_at)), X = V(() => {
			let e = [];
			i.asset?.favorite && e.push({
				key: "favorite",
				label: "Favorite",
				icon: "pi pi-star-fill",
				tone: "favorite"
			}), He.value && e.push({
				key: "usage",
				label: He.value,
				icon: "pi pi-play-circle",
				tone: "usage"
			}), Ue.value && e.push({
				key: "last-loaded",
				label: `Loaded ${Ue.value}`,
				icon: "pi pi-clock",
				tone: "loaded"
			});
			for (let t of Pe.value) e.push({
				key: `tag-${t}`,
				label: t,
				icon: "pi pi-tag",
				tone: "tag"
			});
			return Fe.value && e.push({
				key: "tags-more",
				label: `+${Fe.value} tags`,
				icon: "pi pi-tags",
				tone: "tag"
			}), e;
		});
		function Ge(e) {
			let t = "display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:750;line-height:1.1;overflow:hidden";
			return e === "favorite" ? `${t};background:rgba(255,193,7,0.15);border:1px solid rgba(255,193,7,0.34);color:#ffe082` : e === "usage" ? `${t};background:rgba(33,150,243,0.14);border:1px solid rgba(33,150,243,0.30);color:#90caf9` : e === "loaded" ? `${t};background:rgba(76,175,80,0.13);border:1px solid rgba(76,175,80,0.28);color:#a5d6a7` : `${t};background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);color:rgba(255,255,255,0.82)`;
		}
		function Ke(e) {
			if (Array.isArray(e)) return e.map((e) => String(e || "").trim()).filter(Boolean);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return Ke(e);
				} catch {
					return t.split(/[,\n]/).map((e) => e.trim()).filter(Boolean);
				}
			}
			return [];
		}
		function qe(e) {
			let t = Number(e);
			if (!Number.isFinite(t) || t <= 0) return "";
			let n = t > 1e10 ? t : t * 1e3;
			try {
				return new Date(n).toLocaleString();
			} catch {
				return "";
			}
		}
		async function Je() {
			if (Y.value) return;
			let e = xe.value;
			if (e && !p.value) {
				p.value = !0;
				try {
					let t = await f(e, { timeoutMs: 25e3 });
					if (!t?.ok) return;
					let n = t?.data?.workflow || t?.workflow || null, r = t?.data?.prompt || t?.prompt || null;
					if (!n && !r) return;
					m.value = {
						workflow: n,
						prompt: r
					};
				} catch (e) {
					console.debug?.(e);
				} finally {
					p.value = !1;
				}
			}
		}
		let Ye = V(() => i.asset?.has_generation_data ? "Complete" : "Partial"), Xe = V(() => Y.value ? JSON.stringify(Y.value, null, 2) : ""), Z = V(() => String(i.asset?.category || i.asset?.subfolder || i.asset?.folder || "").trim().replace(/^\/+|\/+$/g, "")), Ze = V(() => Z.value ? Z.value.split(/[\\/]+/).filter(Boolean) : []), Qe = V(() => Ze.value.at(-1) || Z.value || "Root"), $e = V(() => Ze.value.slice(-1));
		function et(e, t) {
			let n = e?.id ?? e?.key ?? t + 1;
			return String(e?.title || e?._meta?.title || e?.type || e?.class_type || e?.name || `Node ${n}`);
		}
		function tt(e) {
			return String(e?.type || e?.class_type || e?.name || "").trim();
		}
		function nt() {
			u.value = Z.value;
		}
		async function rt() {
			if (!Se.value) return;
			let e = String(i.asset?.filepath || i.asset?.path || i.asset?.file_info?.filepath || "").trim();
			if (!e) {
				t(c("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let n = String(u.value || "").trim();
			if (n !== Z.value) {
				d.value = !0;
				try {
					let r = await b({
						filepath: e,
						category: n
					}, { timeoutMs: 3e4 });
					if (!r?.ok) {
						t(r?.error || c("toast.workflowMoveFailed", "Failed to move workflow."), "error");
						return;
					}
					u.value = String(r?.data?.workflow?.category || n || "").trim(), t(c("toast.workflowCategoryUpdated", "Workflow category updated"), "success", 1800);
				} catch {
					t(c("toast.workflowMoveFailed", "Failed to move workflow."), "error");
				} finally {
					d.value = !1;
				}
			}
		}
		async function it() {
			let n = xe.value;
			if (!n) {
				t(c("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let r = await g({
				filepath: n,
				limit: 12
			}, { timeoutMs: 15e3 });
			if (!r?.ok) {
				t(r?.error || c("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				return;
			}
			let a = Array.isArray(r.data) ? r.data : [];
			if (!a.length) {
				t(c("toast.workflowThumbnailNoCandidates", "No linked outputs are available for this workflow yet."), "warning", 2600);
				return;
			}
			let o = await _n({
				title: c("ctx.setWorkflowThumbnail", "Set workflow thumbnail"),
				workflow: i.asset,
				items: a
			});
			if (!o?.filepath) return;
			let s = await e({
				filepath: n,
				source_filepath: o.filepath
			}, { timeoutMs: 3e4 });
			if (!s?.ok) {
				t(s?.error || c("toast.workflowSaveFailed", "Failed to save workflow."), "error");
				return;
			}
			t(c("toast.workflowUpdated", "Workflow updated"), "success", 1800), window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-thumbnail-sidebar" } }));
		}
		async function at() {
			if (await Je(), !Y.value) {
				t(c("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				return;
			}
			try {
				await C.openAssets({
					assets: [{
						...i.asset,
						workflow: Y.value,
						Workflow: Y.value
					}],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e), t(c("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			}
		}
		async function ot() {
			let e = xe.value;
			if (!e) {
				t(c("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			x.value = !0, S.value = null, te.value = [], w.value = null;
			try {
				let [n, i] = await Promise.all([r(e, { timeoutMs: 2e4 }), h(e, { timeoutMs: 15e3 })]);
				if (!n?.ok) {
					t(n?.error || c("toast.workflowLoadFailed", "Failed to load workflow."), "error");
					return;
				}
				S.value = n.data || {}, te.value = Array.isArray(i?.data?.versions) ? i.data.versions : [];
				let a = te.value[0];
				if (a?.filepath) {
					let t = await v(e, a.filepath, { timeoutMs: 15e3 });
					t?.ok && (w.value = t.data || null);
				}
			} catch (e) {
				console.debug?.(e), t(c("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			} finally {
				x.value = !1;
			}
		}
		let st = V(() => (Array.isArray(Y.value?.nodes) ? Y.value.nodes : []).slice(0, eo).map((e, t) => {
			let n = e?.id ?? e?.key ?? t + 1, r = tt(e);
			return {
				key: String(n),
				label: et(e, t),
				icon: "pi pi-circle-fill",
				data: {
					id: n,
					type: r
				}
			};
		})), ct = V(() => Math.max(0, Number(lt.value.nodes || 0) - st.value.length)), lt = V(() => {
			let e = Y.value;
			return e ? {
				nodes: Array.isArray(e?.nodes) ? e.nodes.length : 0,
				links: Array.isArray(e?.links) && e.links.length || Array.isArray(e?.extra?.links) && e.extra.links.length || 0,
				groups: Array.isArray(e?.groups) && e.groups.length || Array.isArray(e?.extra?.groups) && e.extra.groups.length || Array.isArray(e?.extra?.groupNodes) && e.extra.groupNodes.length || Array.isArray(e?.extra?.group_nodes) && e.extra.group_nodes.length || 0,
				source: e?.extra?.synthetic ? "Synthetic" : "Embedded"
			} : {
				nodes: 0,
				links: 0,
				groups: 0,
				source: ""
			};
		}), ut = V(() => {
			let e = String(D.value?.size || "comfortable");
			return s.find((t) => t.key === e) || s[1];
		}), dt = V(() => `${ut.value.height}px`), ft = V(() => [
			{
				key: "showNodeLabels",
				label: "Node Labels",
				iconClass: "pi pi-tag"
			},
			{
				key: "nodeColors",
				label: "Node Colors",
				iconClass: "pi pi-palette"
			},
			{
				key: "showLinks",
				label: "Show Links",
				iconClass: "pi pi-share-alt"
			},
			{
				key: "showGroups",
				label: "Show Frames/Groups",
				iconClass: "pi pi-th-large"
			},
			{
				key: "renderBypassState",
				label: "Render Bypass State",
				iconClass: "pi pi-ban"
			},
			{
				key: "renderErrorState",
				label: "Render Error State",
				iconClass: "pi pi-exclamation-triangle"
			},
			{
				key: "showViewport",
				label: "Show Viewport",
				iconClass: "pi pi-window-maximize"
			}
		]);
		function Q() {
			let e = l.value, t = Y.value;
			if (!e || !t) return;
			let n = Math.max(1, e.clientWidth || 320), r = Math.max(1, e.clientHeight || 120), i = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
			e.width = Math.floor(n * i), e.height = Math.floor(r * i);
			let a = e.getContext("2d");
			a && a.setTransform(i, 0, 0, i, 0, 0), j = ie(e, t, {
				...D.value,
				view: O.value
			}) || null, se(j?.resolvedView);
		}
		function pt(e) {
			y(e);
		}
		function mt(e) {
			let t = l.value;
			if (!t) return null;
			let n = t.getBoundingClientRect?.();
			return n ? {
				x: Number(e?.clientX) - n.left,
				y: Number(e?.clientY) - n.top
			} : null;
		}
		function ht(e) {
			let t = mt(e);
			return !t || !j?.canvasToWorld ? null : {
				local: t,
				world: j.canvasToWorld(t.x, t.y)
			};
		}
		function gt(e) {
			let t = mt(e), n = t && j?.hitTestNode ? j.hitTestNode(t.x, t.y) : null, r = n?.id !== null && n?.id !== void 0 ? String(n.id) : null, i = O.value.hoveredNodeId !== null && O.value.hoveredNodeId !== void 0 ? String(O.value.hoveredNodeId) : null;
			k.value = n?.label || "", r !== i && (O.value = {
				...O.value,
				hoveredNodeId: r
			}, Q());
		}
		function _t(e) {
			e && (pt(e), O.value = {
				...O.value,
				centerX: Number(e.x),
				centerY: Number(e.y)
			}, Q());
		}
		function vt(e) {
			if (Number(e?.button ?? 0) !== 0) return;
			let t = ht(e);
			t && (N = e.pointerId ?? 1, re.value = "grabbing", l.value?.setPointerCapture?.(N), _t(t.world), gt(e), e.preventDefault?.(), e.stopPropagation?.());
		}
		function yt(e) {
			if (N !== null && e.pointerId === N) {
				let t = ht(e);
				t && _t(t.world), e.preventDefault?.(), e.stopPropagation?.();
				return;
			}
			gt(e);
		}
		function bt(e) {
			N !== null && e?.pointerId === N && (l.value?.releasePointerCapture?.(N), N = null, re.value = "crosshair"), e?.type === "pointerleave" && (k.value = "", O.value.hoveredNodeId !== null && (O.value = {
				...O.value,
				hoveredNodeId: null
			}, Q()));
		}
		function xt(e) {
			let t = ht(e), n = j?.resolvedView;
			if (!t || !n) return;
			let r = ae(Number(e?.deltaY) || 0, -240, 240), i = Math.exp(-r * .0025), a = ae((Number(O.value.zoom) || 1) * i, Qa, $a);
			if (Math.abs(a - (Number(O.value.zoom) || 1)) < .001) {
				e.preventDefault?.(), e.stopPropagation?.();
				return;
			}
			let o = Math.max(1, Number(j?.bounds?.width || 1) / a), s = Math.max(1, Number(j?.bounds?.height || 1) / a), c = ae((Number(t.world.x) - Number(n.viewMinX || 0)) / Math.max(1, Number(n.visibleW || 1)), 0, 1), l = ae((Number(t.world.y) - Number(n.viewMinY || 0)) / Math.max(1, Number(n.visibleH || 1)), 0, 1);
			O.value = {
				...O.value,
				zoom: a,
				centerX: Number(t.world.x) + (.5 - c) * o,
				centerY: Number(t.world.y) + (.5 - l) * s
			}, Q(), gt(e), e.preventDefault?.(), e.stopPropagation?.();
		}
		function St(e) {
			let t = ht(e);
			z(), t && pt(t.world), Q(), e.preventDefault?.(), e.stopPropagation?.();
		}
		function Ct(e) {
			D.value = {
				...D.value,
				[e]: !D.value?.[e]
			}, be(D.value);
		}
		function wt(e) {
			s.some((t) => t.key === e) && (D.value = {
				...D.value,
				size: e
			}, be(D.value));
		}
		return le(() => {
			l.value && typeof ResizeObserver == "function" && (A = new ResizeObserver(() => Q()), A.observe(l.value)), nt(), Je(), Q();
		}), U(Y, () => {
			z(), Q();
		}, { flush: "post" }), U(xe, () => {
			m.value = null, Je();
		}, { immediate: !0 }), U(Z, () => {
			nt();
		}), U(D, () => {
			Q();
		}, {
			deep: !0,
			flush: "post"
		}), U(T, () => {
			Q();
		}, { flush: "post" }), fe(() => {
			try {
				A?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			A = null, N = null;
		}), (e, t) => {
			let n = ue("MButton"), r = ue("MTree");
			return Y.value ? (H(), K("div", Vi, [
				t[18] ||= F("div", { style: {
					"font-size": "13px",
					"font-weight": "600",
					color: "var(--fg-color, #eaeaea)",
					"margin-bottom": "12px",
					"text-transform": "uppercase",
					"letter-spacing": "0.5px"
				} }, " ComfyUI Workflow ", -1),
				F("div", Hi, [
					F("div", Ui, W(Ce.value), 1),
					xe.value ? (H(), K("div", {
						key: 0,
						style: {
							"font-size": "11px",
							color: "rgba(255,255,255,0.48)",
							"margin-top": "4px",
							overflow: "hidden",
							"text-overflow": "ellipsis",
							"white-space": "nowrap"
						},
						title: xe.value
					}, W(xe.value), 9, Wi)) : R("", !0),
					X.value.length ? (H(), K("div", Gi, [(H(!0), K(P, null, I(X.value, (e) => (H(), K("span", {
						key: e.key,
						style: G(Ge(e.tone)),
						title: e.label
					}, [F("i", {
						class: he(e.icon),
						style: {
							"font-size": "10px",
							flex: "0 0 auto"
						}
					}, null, 2), F("span", qi, W(e.label), 1)], 12, Ki))), 128))])) : R("", !0)
				]),
				F("div", Ji, [F("div", Yi, W(Ye.value), 1), lt.value.source ? (H(), K("div", Xi, W(lt.value.source), 1)) : R("", !0)]),
				F("div", Zi, [
					we.value ? (H(), K("div", Qi, [t[3] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Task", -1), F("div", $i, W(we.value), 1)])) : R("", !0),
					Te.value ? (H(), K("div", ea, [t[4] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Model", -1), F("div", ta, W(Te.value), 1)])) : R("", !0),
					Oe.value ? (H(), K("div", na, [t[5] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Runs on", -1), F("div", ra, W(Oe.value), 1)])) : R("", !0),
					He.value || We.value ? (H(), K("div", ia, [
						t[6] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "rgba(255,255,255,0.55)",
							"text-transform": "uppercase",
							"letter-spacing": "0.4px"
						} }, "Library", -1),
						F("div", aa, W(He.value || We.value), 1),
						He.value && We.value ? (H(), K("div", oa, W(We.value), 1)) : R("", !0)
					])) : R("", !0)
				]),
				je.value.length || Me.value.length ? (H(), K("div", sa, [
					t[7] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#ef9a9a",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px",
						"margin-bottom": "6px"
					} }, "Missing dependencies", -1),
					je.value.length ? (H(), K("div", {
						key: 0,
						style: G({
							display: "flex",
							flexWrap: "wrap",
							gap: "5px",
							marginBottom: Me.value.length ? "7px" : "0"
						})
					}, [(H(!0), K(P, null, I(je.value, (e) => (H(), K("span", {
						key: `node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, W(e), 1))), 128))], 4)) : R("", !0),
					Me.value.length ? (H(), K("div", ca, [(H(!0), K(P, null, I(Me.value, (e) => (H(), K("span", {
						key: `model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, W(e), 1))), 128))])) : R("", !0)
				])) : R("", !0),
				ke.value || Ae.value ? (H(), K("div", la, [ke.value ? (H(), K("div", ua, W(ke.value), 1)) : R("", !0), Ae.value ? (H(), K("div", {
					key: 1,
					style: G({
						fontSize: "11px",
						color: "rgba(255,255,255,0.48)",
						marginTop: ke.value ? "7px" : "0"
					})
				}, W(Ae.value), 5)) : R("", !0)])) : R("", !0),
				F("div", da, [
					L(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						style: {
							"border-radius": "9px",
							border: "1px solid rgba(255,255,255,0.12)",
							background: "rgba(33,150,243,0.14)",
							color: "rgba(255,255,255,0.92)",
							"font-size": "12px",
							"font-weight": "750",
							display: "inline-flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "7px"
						},
						onClick: it
					}, {
						default: B(() => [t[8] ||= F("i", { class: "pi pi-image" }, null, -1), F("span", null, W(q(c)("ctx.setWorkflowThumbnail", "Set workflow thumbnail")), 1)]),
						_: 1
					}),
					L(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						style: {
							"border-radius": "9px",
							border: "1px solid rgba(255,255,255,0.12)",
							background: "rgba(255,255,255,0.06)",
							color: "rgba(255,255,255,0.92)",
							"font-size": "12px",
							"font-weight": "750",
							display: "inline-flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "7px"
						},
						onClick: at
					}, {
						default: B(() => [t[9] ||= F("i", { class: "pi pi-search" }, null, -1), F("span", null, W(q(c)("ctx.inspect", "Inspect")), 1)]),
						_: 1
					}),
					L(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						disabled: x.value,
						style: {
							"border-radius": "9px",
							border: "1px solid rgba(255,255,255,0.12)",
							background: "rgba(76,175,80,0.12)",
							color: "rgba(255,255,255,0.92)",
							"font-size": "12px",
							"font-weight": "750",
							display: "inline-flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "7px"
						},
						onClick: ot
					}, {
						default: B(() => [F("i", { class: he(x.value ? "pi pi-spin pi-spinner" : "pi pi-check-circle") }, null, 2), F("span", null, W(x.value ? "Checking" : "Validate"), 1)]),
						_: 1
					}, 8, ["disabled"])
				]),
				S.value ? (H(), K("div", fa, [
					F("div", pa, [t[10] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#a5d6a7",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Workflow diagnostics", -1), F("div", ma, W(ze.value), 1)]),
					Ie.value.length || Le.value.length ? (H(), K("div", ha, [Ie.value.length ? (H(), K("div", ga, [(H(!0), K(P, null, I(Ie.value, (e) => (H(), K("span", {
						key: `diag-node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, " Missing node: " + W(e), 1))), 128))])) : R("", !0), Le.value.length ? (H(), K("div", _a, [(H(!0), K(P, null, I(Le.value, (e) => (H(), K("span", {
						key: `diag-model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, " Missing model: " + W(e), 1))), 128))])) : R("", !0)])) : (H(), K("div", va, " No missing dependencies detected by the current ComfyUI runtime. ")),
					Re.value.length ? (H(), K("div", ya, W(Re.value.join(" | ")), 1)) : R("", !0),
					Be.value || Ve.value ? (H(), K("div", ba, [me(" Latest version: " + W(Be.value || "none"), 1), Ve.value ? (H(), K("span", xa, " | Diff: " + W(Ve.value), 1)) : R("", !0)])) : R("", !0)
				])) : R("", !0),
				F("div", Sa, [
					F("div", Ca, [t[11] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Nodes", -1), F("div", wa, W(lt.value.nodes), 1)]),
					F("div", Ta, [t[12] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Links", -1), F("div", Ea, W(lt.value.links), 1)]),
					F("div", Da, [t[13] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Groups", -1), F("div", Oa, W(lt.value.groups), 1)])
				]),
				Se.value ? (H(), K("div", ka, [F("div", Aa, [F("div", ja, [t[14] ||= F("div", { style: {
					"font-size": "10px",
					"font-weight": "700",
					color: "rgba(255,255,255,0.55)",
					"text-transform": "uppercase",
					"letter-spacing": "0.4px"
				} }, "Category", -1), F("div", {
					title: Z.value || "Root",
					style: {
						"font-size": "12px",
						color: "rgba(255,255,255,0.8)",
						"margin-top": "2px",
						overflow: "hidden",
						"text-overflow": "ellipsis",
						"white-space": "nowrap",
						"max-width": "100%"
					}
				}, W(Qe.value), 9, Ma)]), $e.value.length ? (H(), K("div", {
					key: 0,
					title: Z.value,
					style: {
						display: "flex",
						"flex-wrap": "wrap",
						gap: "4px",
						"justify-content": "flex-end",
						"min-width": "0",
						"max-width": "45%"
					}
				}, [(H(!0), K(P, null, I($e.value, (e) => (H(), K("span", {
					key: e,
					style: {
						padding: "3px 7px",
						"border-radius": "999px",
						background: "rgba(33,150,243,0.12)",
						border: "1px solid rgba(33,150,243,0.22)",
						"font-size": "10px",
						"font-weight": "700",
						color: "#90CAF9",
						"text-transform": "uppercase",
						"letter-spacing": "0.3px",
						"max-width": "100%",
						overflow: "hidden",
						"text-overflow": "ellipsis",
						"white-space": "nowrap"
					}
				}, W(e), 1))), 128))], 8, Na)) : R("", !0)]), F("div", Pa, [oe(F("input", {
					"onUpdate:modelValue": t[0] ||= (e) => u.value = e,
					type: "text",
					placeholder: q(c)("dialog.workflowCategory", "Workflow category"),
					style: {
						flex: "1",
						"min-width": "0",
						padding: "9px 10px",
						"border-radius": "8px",
						border: "1px solid rgba(255,255,255,0.12)",
						background: "rgba(0,0,0,0.22)",
						color: "rgba(255,255,255,0.92)",
						"font-size": "12px"
					}
				}, null, 8, Fa), [[_e, u.value]]), L(n, {
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: d.value,
					style: G({
						padding: "8px 12px",
						borderRadius: "8px",
						border: "1px solid rgba(255,255,255,0.12)",
						background: d.value ? "rgba(255,255,255,0.06)" : "rgba(33,150,243,0.16)",
						color: "rgba(255,255,255,0.92)",
						cursor: d.value ? "wait" : "pointer",
						fontSize: "12px",
						fontWeight: "700",
						whiteSpace: "nowrap"
					}),
					onClick: rt
				}, {
					default: B(() => [me(W(d.value ? "Saving..." : "Move"), 1)]),
					_: 1
				}, 8, ["disabled", "style"])])])) : R("", !0),
				st.value.length ? (H(), K("div", Ia, [
					t[15] ||= F("div", { class: "mjr-section-title" }, " Workflow Nodes ", -1),
					L(r, {
						value: st.value,
						class: "mjr-workflow-tree",
						"scroll-height": "180px",
						pt: {
							wrapper: { class: "mjr-workflow-tree-scroll" },
							rootChildren: { class: "mjr-workflow-tree-list" },
							nodeContent: { class: "mjr-workflow-tree-node-content" },
							nodeToggleButton: { class: "mjr-workflow-tree-toggle" },
							nodeIcon: { class: "mjr-workflow-tree-icon" },
							nodeLabel: { class: "mjr-workflow-tree-label" }
						}
					}, {
						default: B(({ node: e }) => [F("span", La, [
							F("span", Ra, W(e.label), 1),
							e.data?.type ? (H(), K("span", za, W(e.data.type), 1)) : R("", !0),
							F("span", Ba, "#" + W(e.data?.id), 1)
						])]),
						_: 1
					}, 8, ["value"]),
					ct.value ? (H(), K("div", Va, " +" + W(ct.value) + " more nodes ", 1)) : R("", !0)
				])) : R("", !0),
				F("div", Ha, [F("div", Ua, [(H(!0), K(P, null, I(q(s), (e) => (H(), ce(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					title: `${e.label} minimap`,
					style: G({
						appearance: "none",
						border: D.value.size === e.key ? "1px solid rgba(33,150,243,0.55)" : "1px solid rgba(255,255,255,0.12)",
						borderRadius: "999px",
						padding: "4px 10px",
						background: D.value.size === e.key ? "rgba(33,150,243,0.18)" : "rgba(255,255,255,0.04)",
						color: D.value.size === e.key ? "#90CAF9" : "rgba(255,255,255,0.78)",
						fontSize: "11px",
						fontWeight: D.value.size === e.key ? "700" : "600",
						cursor: "pointer"
					}),
					onClick: (t) => wt(e.key)
				}, {
					default: B(() => [me(W(e.label), 1)]),
					_: 2
				}, 1032, [
					"title",
					"style",
					"onClick"
				]))), 128))]), L(n, {
					type: "button",
					class: "mjr-btn mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: q(c)("tooltip.minimapSettings", "Minimap settings"),
					style: {
						width: "28px",
						height: "28px",
						"border-radius": "8px",
						display: "inline-flex",
						"align-items": "center",
						"justify-content": "center",
						border: "1px solid var(--mjr-border, rgba(255,255,255,0.12))",
						background: "rgba(255,255,255,0.06)",
						color: "rgba(255,255,255,0.9)",
						cursor: "pointer"
					},
					onClick: t[1] ||= (e) => T.value = !T.value
				}, {
					default: B(() => [...t[16] ||= [F("i", { class: "pi pi-sliders-h" }, null, -1)]]),
					_: 1
				}, 8, ["title"])]),
				T.value ? (H(), K("div", Wa, [(H(!0), K(P, null, I(ft.value, (e) => (H(), ce(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					style: G({
						display: "flex",
						alignItems: "center",
						gap: "10px",
						padding: "9px 10px",
						borderRadius: "10px",
						border: D.value?.[e.key] ? "1px solid rgba(76,175,80,0.40)" : "1px solid rgba(255,255,255,0.12)",
						background: D.value?.[e.key] ? "rgba(76,175,80,0.10)" : "rgba(255,255,255,0.04)",
						cursor: "pointer",
						color: "rgba(255,255,255,0.92)",
						textAlign: "left"
					}),
					onClick: (t) => Ct(e.key)
				}, {
					default: B(() => [
						F("span", { style: G({
							width: "22px",
							height: "22px",
							borderRadius: "6px",
							display: "inline-flex",
							alignItems: "center",
							justifyContent: "center",
							background: D.value?.[e.key] ? "rgba(76,175,80,0.95)" : "rgba(255,255,255,0.08)",
							border: D.value?.[e.key] ? "1px solid rgba(76,175,80,0.35)" : "1px solid rgba(255,255,255,0.12)",
							flex: "0 0 auto"
						}) }, [F("i", {
							class: "pi pi-check",
							style: G({
								fontSize: "12px",
								opacity: D.value?.[e.key] ? "1" : "0"
							})
						}, null, 4)], 4),
						F("i", {
							class: he(e.iconClass),
							style: {
								"font-size": "18px",
								opacity: "0.9",
								width: "18px"
							}
						}, null, 2),
						F("div", Ga, [F("div", Ka, W(e.label), 1), F("div", qa, W(D.value?.[e.key] ? "On" : "Off"), 1)])
					]),
					_: 2
				}, 1032, ["style", "onClick"]))), 128))])) : R("", !0),
				F("div", Ja, [F("canvas", {
					ref_key: "canvasRef",
					ref: l,
					style: G({
						width: "100%",
						height: dt.value,
						cursor: re.value,
						touchAction: "none",
						borderRadius: "10px",
						marginTop: "0",
						background: "linear-gradient(180deg, rgba(7, 12, 18, 0.95) 0%, rgba(10, 16, 24, 0.92) 100%)",
						border: "1px solid var(--mjr-border, rgba(255,255,255,0.12))",
						boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03)"
					}),
					onPointerdown: vt,
					onPointermove: yt,
					onPointerup: bt,
					onPointercancel: bt,
					onPointerleave: bt,
					onWheel: xt,
					onDblclick: St
				}, null, 36)]),
				F("div", Ya, [F("span", null, W(k.value || "Click/drag to navigate | wheel to zoom"), 1), F("span", null, W(Math.round((O.value.zoom || 1) * 100)) + "% | " + W(ut.value.label), 1)]),
				F("details", {
					open: ne.value,
					style: { "margin-top": "10px" },
					onToggle: t[2] ||= (e) => ne.value = e.target.open
				}, [t[17] ||= F("summary", { style: {
					cursor: "pointer",
					color: "var(--mjr-muted, rgba(255,255,255,0.65))",
					"font-size": "12px",
					"user-select": "none"
				} }, " Show raw JSON ", -1), F("pre", Za, W(Xe.value), 1)], 40, Xa)
			])) : R("", !0);
		};
	}
}), [["__scopeId", "data-v-0f75ddd5"]]), no = [
	"aria-busy",
	"aria-disabled",
	"aria-label",
	"aria-valuenow",
	"tabindex"
], ro = /* @__PURE__ */ z({
	__name: "RatingEditor",
	props: {
		asset: {},
		modelValue: {},
		disabled: { type: Boolean },
		size: {}
	},
	emits: ["update:modelValue", "rating-change"],
	setup(e, { emit: n }) {
		function r(e) {
			return Math.max(0, Math.min(5, Number(e) || 0));
		}
		let i = e, a = n, o = r(i.asset?.rating ?? i.modelValue), s = J(o), l = J(0), u = J(!1), f = o, p = o, m = null, h = V(() => l.value > 0 ? l.value : s.value), g = (e) => e <= h.value ? "#FFD45A" : "#555", _ = (e) => e <= h.value ? "scale(1.1)" : "scale(1)", v = V(() => {
			let e = i.size;
			return typeof e == "number" ? `${Math.max(8, e)}px` : String(e || "").trim() || "16px";
		}), y = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), b = (e) => new Promise((t) => setTimeout(t, e));
		function S(e) {
			if (u.value) return;
			let t = r(e);
			f = t, p = t, t !== s.value && (s.value = t);
		}
		function C(e = null) {
			s.value = f, p = f, a("update:modelValue", f), e && t(e, "error");
		}
		async function ee() {
			if (u.value) return;
			u.value = !0;
			let e = Date.now();
			try {
				let n = 0;
				for (; n < 10;) {
					if (Date.now() - e > 3e4) {
						C(c("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					n > 0 && await b(y(n)), n += 1;
					let o = r(p), l = typeof AbortController < "u" ? new AbortController() : null;
					m = l;
					let u = null;
					try {
						u = await x(i.asset, o, l ? { signal: l.signal } : {});
					} catch (e) {
						console.error("Failed to update rating:", e);
					}
					if (!u?.ok) {
						if (u?.code === "ABORTED" && p !== o) continue;
						C(u?.error || c("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					try {
						let e = u?.data?.asset_id ?? null;
						e != null && !d(i.asset.id) && (i.asset.id = e);
					} catch (e) {
						console.debug?.(e);
					}
					f = o, s.value = o;
					try {
						i.asset.rating = o;
					} catch (e) {
						console.debug?.(e);
					}
					if (a("update:modelValue", o), a("rating-change", {
						assetId: i.asset?.id,
						rating: o
					}), te(ae, {
						assetId: i.asset?.id == null ? "" : String(i.asset.id),
						rating: o
					}), p === o) {
						t(c("toast.ratingSetN", { n: o }), "success", 1e3);
						break;
					}
				}
				n >= 10 && C(c("toast.ratingUpdateFailed", "Rating update failed"));
			} finally {
				m = null, u.value = !1;
			}
		}
		function w(e) {
			if (i.disabled) return;
			let t = r(e);
			p = t, s.value = t, l.value = 0, a("update:modelValue", t);
			try {
				m?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			ee();
		}
		function T(e) {
			w(e);
		}
		function ne(e) {
			i.disabled || (l.value = e);
		}
		function E() {
			l.value = 0;
		}
		function D(e) {
			if (i.disabled) return;
			let t = null;
			switch (e.key) {
				case "ArrowRight":
				case "ArrowUp":
					e.preventDefault(), t = Math.min(5, s.value + 1);
					break;
				case "ArrowLeft":
				case "ArrowDown":
					e.preventDefault(), t = Math.max(0, s.value - 1);
					break;
				case "Home":
					e.preventDefault(), t = 0;
					break;
				case "End":
					e.preventDefault(), t = 5;
					break;
				default: e.key >= "0" && e.key <= "5" && (e.preventDefault(), t = parseInt(e.key, 10));
			}
			t !== null && t !== s.value && w(t);
		}
		return fe(() => {
			try {
				m?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
		}), U(() => i.modelValue, (e) => {
			S(e);
		}), U(() => i.asset?.rating, (e) => {
			S(e);
		}), (t, n) => {
			let r = ue("MButton");
			return H(), K("div", {
				class: "mjr-rating-editor",
				style: G({
					display: "inline-flex",
					gap: "2px",
					pointerEvents: e.disabled ? "none" : "auto",
					opacity: e.disabled ? .6 : 1
				}),
				"aria-busy": u.value,
				"aria-disabled": e.disabled,
				role: "slider",
				"aria-label": q(c)("rating.label", "Rating"),
				"aria-valuemin": 0,
				"aria-valuemax": 5,
				"aria-valuenow": s.value,
				tabindex: e.disabled ? -1 : 0,
				onKeydown: D
			}, [(H(), K(P, null, I(5, (t) => L(r, {
				key: t,
				type: "button",
				class: "mjr-rating-star",
				severity: "secondary",
				text: "",
				rounded: "",
				style: G({
					color: g(t),
					transform: _(t),
					fontSize: v.value,
					background: "none",
					border: "none",
					cursor: e.disabled ? "default" : "pointer",
					padding: "0",
					transition: "all 0.15s ease"
				}),
				"aria-label": q(c)("rating.setN", { n: t }),
				"aria-pressed": t <= s.value,
				disabled: e.disabled,
				onClick: (e) => T(t),
				onMouseenter: (e) => ne(t),
				onMouseleave: E
			}, {
				default: B(() => [...n[0] ||= [me(" ★ ", -1)]]),
				_: 1
			}, 8, [
				"style",
				"aria-label",
				"aria-pressed",
				"disabled",
				"onClick",
				"onMouseenter"
			])), 64))], 44, no);
		};
	}
}), io = ["aria-busy"], ao = ["aria-label"], oo = {
	key: 0,
	class: "mjr-tags-empty"
}, so = { class: "mjr-tags-input-wrap" }, co = ["aria-selected", "onMouseenter"], lo = 100, uo = 200, fo = /* @__PURE__ */ z({
	__name: "TagsEditor",
	props: {
		asset: {},
		modelValue: { default: void 0 },
		disabled: {
			type: Boolean,
			default: !1
		},
		autofocus: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["update:modelValue", "tags-change"],
	setup(e, { emit: n }) {
		function r(e) {
			try {
				let t = String(e ?? "").trim();
				if (!t || t.length > lo) return null;
				for (let e = 0; e < t.length; e += 1) {
					let n = t.charCodeAt(e);
					if (n <= 31 || n === 127) return null;
				}
				return /[;,]/.test(t) ? null : t;
			} catch {
				return null;
			}
		}
		function i(e) {
			try {
				return String(e ?? "").replace(/[\x00-\x1f\x7f]/g, "").trim() || null;
			} catch {
				return null;
			}
		}
		function a(e) {
			let t = i(e);
			return t ? t.toLowerCase() : "";
		}
		function s(e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let r of Array.isArray(e) ? e : []) {
				let e = i(r);
				if (!e) continue;
				let a = e.toLowerCase();
				if (!n.has(a) && (n.add(a), t.push(e), t.length >= uo)) break;
			}
			return t;
		}
		function u(e) {
			if (Array.isArray(e)) return s(e);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return s(e);
				} catch {
					return s(t.split(","));
				}
			}
			return [];
		}
		function f(e, t) {
			if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
			for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
			return !0;
		}
		let p = e, m = n, h = u(p.asset?.tags ?? p.modelValue ?? []), g = J([...h]), _ = J(null), v = J(""), y = J(!1), b = J(-1), x = J(null), S = J([]), C = J(!1), ee = (e) => e?.$el || e || null, w = !1, T = !1, ne = null, E = [...h], D = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), O = (e) => new Promise((t) => setTimeout(t, e)), re = () => setTimeout(() => y.value = !1, 200), k = V(() => {
			let e = v.value.toLowerCase().trim();
			if (!e) return [];
			let t = new Set(g.value.map((e) => a(e)).filter(Boolean));
			return S.value.filter((n) => {
				let r = a(n);
				return n.toLowerCase().includes(e) && (!r || !t.has(r));
			}).slice(0, 10);
		}), A = V(() => k.value.length > 0);
		function j(e) {
			if (w) return;
			let t = u(e);
			E = [...t], f(t, g.value) || (g.value = [...t]);
		}
		function ie(e) {
			let t = [...e], n = p.asset?.id == null ? "" : String(p.asset.id);
			m("update:modelValue", t), m("tags-change", {
				assetId: p.asset?.id,
				tags: t
			}), te(N, {
				assetId: n,
				tags: t
			});
		}
		async function M() {
			if (p.disabled) return;
			if (w) {
				T = !0;
				try {
					ne?.abort?.();
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
			w = !0, C.value = !0;
			let e = 0;
			for (; e < 10;) {
				e > 0 && await O(D(e)), e += 1;
				let n = u(g.value), r = typeof AbortController < "u" ? new AbortController() : null;
				ne = r;
				let i = null;
				try {
					i = await o(p.asset, n, r ? { signal: r.signal } : {});
				} catch (e) {
					console.error("Failed to update tags:", e);
				}
				if (!i?.ok) {
					if (i?.code === "ABORTED") {
						if (T) {
							T = !1;
							continue;
						}
						break;
					}
					let e = [...E];
					g.value = e, m("update:modelValue", e), t(i?.error || c("toast.tagsUpdateFailed", "Failed to update tags"), "error"), w = !1, ne = null, C.value = !1;
					return;
				}
				try {
					let e = i?.data?.asset_id ?? null;
					e != null && !d(p.asset.id) && (p.asset.id = e);
				} catch (e) {
					console.debug?.(e);
				}
				let a = u(Array.isArray(i?.data?.tags) ? i.data.tags : n);
				E = [...a];
				try {
					p.asset.tags = [...a];
				} catch (e) {
					console.debug?.(e);
				}
				if (T || (g.value = [...a]), ie(a), t(c("toast.tagsUpdated", "Tags updated"), "success", 1e3), !T) break;
				T = !1;
			}
			if (e >= 10) {
				let e = [...E];
				g.value = e;
				try {
					p.asset.tags = [...e];
				} catch (e) {
					console.debug?.(e);
				}
				m("update:modelValue", e), t(c("toast.tagsUpdateFailed", "Failed to update tags"), "error");
			}
			w = !1, ne = null, C.value = !1;
		}
		le(async () => {
			try {
				await se(), p.autofocus && ee(_.value)?.focus();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = await l();
				e?.ok && Array.isArray(e?.data) && (S.value = s(e.data));
			} catch (e) {
				console.warn("Failed to load available tags:", e);
			}
		}), fe(() => {
			try {
				ne?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
		});
		function ae(e) {
			if (p.disabled) return;
			let n = r(e);
			if (!n) return;
			let i = a(n);
			if (i && !g.value.some((e) => a(e) === i)) {
				if (g.value.length >= uo) {
					t(c("toast.maxTagsReached", "Maximum number of tags reached"), "warning");
					return;
				}
				g.value = [...g.value, n], M();
			}
		}
		function ce(e) {
			if (p.disabled || e < 0 || e >= g.value.length) return;
			let t = [...g.value];
			t.splice(e, 1), g.value = t, M();
		}
		function R(e) {
			if (e.key === "Enter" || e.key === ",") {
				e.preventDefault();
				let t = (y.value && A.value && b.value >= 0 ? k.value[b.value] : null) || v.value.trim();
				t && (ae(t), v.value = "", y.value = !1, b.value = -1, x.value = null);
				return;
			}
			if (e.key === "Escape") {
				y.value = !1, b.value = -1, x.value = null;
				return;
			}
			if (e.key === "ArrowDown") {
				e.preventDefault(), A.value && (b.value = Math.min(b.value + 1, k.value.length - 1));
				return;
			}
			if (e.key === "ArrowUp") {
				e.preventDefault(), b.value = Math.max(b.value - 1, 0);
				return;
			}
			if (e.key === "Tab" && A.value) {
				e.preventDefault();
				let t = k.value[b.value] || k.value[0];
				t && (v.value = t);
			}
		}
		function z(e) {
			ae(e), v.value = "", y.value = !1, b.value = -1, x.value = null, ee(_.value)?.focus();
		}
		function de(e) {
			let t = e?.value ?? x.value;
			t && z(t);
		}
		return U(() => p.modelValue, (e) => {
			j(e);
		}), U(() => p.asset?.tags, (e) => {
			j(e);
		}), (t, n) => {
			let r = ue("MButton"), i = ue("MInputText"), a = ue("MListbox");
			return H(), K("div", {
				class: he(["mjr-tags-editor", { "is-disabled": e.disabled }]),
				"aria-busy": C.value
			}, [F("div", {
				class: "mjr-tags-display",
				role: "list",
				"aria-label": q(c)("tags.label", "Tags")
			}, [g.value.length === 0 ? (H(), K("span", oo, W(q(c)("msg.noTagsYet", "No tags yet...")), 1)) : (H(!0), K(P, { key: 1 }, I(g.value, (t, i) => (H(), K("div", {
				key: t,
				class: "mjr-tag-chip",
				role: "listitem"
			}, [me(W(t) + " ", 1), L(r, {
				type: "button",
				class: "mjr-tag-chip-remove",
				severity: "secondary",
				text: "",
				rounded: "",
				"aria-label": q(c)("tags.remove", "Remove tag"),
				disabled: e.disabled,
				onClick: (e) => ce(i)
			}, {
				default: B(() => [...n[4] ||= [me(" x ", -1)]]),
				_: 1
			}, 8, [
				"aria-label",
				"disabled",
				"onClick"
			])]))), 128))], 8, ao), F("div", so, [L(i, {
				ref_key: "inputRef",
				ref: _,
				modelValue: v.value,
				"onUpdate:modelValue": n[0] ||= (e) => v.value = e,
				type: "text",
				class: "mjr-tag-input",
				placeholder: q(c)("sidebar.addTag", "Add tag..."),
				disabled: e.disabled,
				"aria-label": q(c)("tags.addLabel", "Add tag"),
				"aria-autocomplete": A.value ? "list" : "none",
				"aria-expanded": y.value,
				"aria-haspopup": A.value ? "listbox" : void 0,
				onFocus: n[1] ||= (e) => y.value = v.value.length > 0,
				onInput: n[2] ||= (e) => y.value = v.value.length > 0,
				onKeydown: R,
				onBlur: re
			}, null, 8, [
				"modelValue",
				"placeholder",
				"disabled",
				"aria-label",
				"aria-autocomplete",
				"aria-expanded",
				"aria-haspopup"
			]), oe(L(a, {
				modelValue: x.value,
				"onUpdate:modelValue": n[3] ||= (e) => x.value = e,
				options: k.value,
				class: "mjr-tags-dropdown",
				"scroll-height": "150px",
				"aria-label": q(c)("tags.suggestions", "Tag suggestions"),
				onChange: de
			}, {
				option: B(({ option: e, index: t }) => [F("div", {
					class: he(["mjr-tag-suggestion", { "is-active": t === b.value }]),
					"aria-selected": t === b.value,
					onMouseenter: (e) => b.value = t
				}, W(e), 43, co)]),
				_: 1
			}, 8, [
				"modelValue",
				"options",
				"aria-label"
			]), [[pe, y.value && A.value]])])], 10, io);
		};
	}
});
//#endregion
export { Ue as $, ft as A, st as B, zt as C, Zt as D, Rt as E, ot as F, Ye as G, qe as H, Z as I, ze as J, X as K, nt as L, dt as M, et as N, Et as O, lt as P, Ve as Q, rt as R, tn as S, Qt as T, Je as U, tt as V, Ke as W, Le as X, We as Y, He as Z, mn as _, Mn as a, dn as b, Cn as c, xn as d, je as et, vn as f, hn as g, $ as h, Bi as i, ut as j, wt as k, bn as l, gn as m, ro as n, Oe as nt, Tn as o, _n as p, Re as q, to as r, En as s, fo as t, ke as tt, Sn as u, un as v, Bt as w, en as x, fn as y, at as z };
