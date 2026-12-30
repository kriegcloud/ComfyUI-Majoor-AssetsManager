import { An as e, C as t, Cn as n, Fn as r, It as i, Lt as a, O as o, On as s, T as c, Vn as l, Wt as u, _r as d, c as f, cn as p, f as m, gr as h, h as g, in as _, ln as v, m as y, r as b, sn as x, v as S, w as C, y as w } from "./client-C2-JSb3c.mjs";
import { t as T } from "./floatingViewerManager-DncHDPVx.mjs";
import { F as ee, M as E, c as te, d as D, g as O, j as ne, l as re, n as k, o as A, s as ie, t as ae, u as j, v as M, y as N } from "./minimap-DIDaBCCr.mjs";
import { n as oe, t as se } from "./events-1iwo5blr.mjs";
import { $ as ce, B as le, C as P, D as ue, E as F, H as de, J as fe, K as I, M as L, O as R, P as pe, Q as z, S as me, T as B, V as he, W as V, X as H, b as ge, gt as U, ht as W, j as G, k as K, mt as _e, ot as ve, pt as q, st as J, y as ye } from "./mjr-primevue-DsQqTbK4.mjs";
import { n as be, r as Y } from "./mjr-vue-vendor-A1Iry7-T.mjs";
import { t as xe } from "./viewerOpenRequest-DXmC9c73.mjs";
// ui/features/status/AssetStatusDotTheme.ts
function Se(e) {
	return String(e || "").trim().toLowerCase();
}
function Ce({ dot: e = null, asset: t = null, scope: n = "" } = {}) {
	let r = Se(n);
	if (r) return r === "custom";
	let i = Se(t?.type || t?.scope);
	if (i) return i === "custom";
	try {
		let t = Se(e?.closest?.(".mjr-grid")?.dataset?.mjrScope);
		if (t) return t === "custom";
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}
function we(e, t = {}) {
	let n = Se(e);
	return Ce(t) ? n === "pending" || n === "info" ? "var(--mjr-browser-status-info, #4DB6AC)" : n === "success" ? "var(--mjr-browser-status-success, #2E7D32)" : n === "warning" ? "var(--mjr-browser-status-warning, #FFB74D)" : n === "error" ? "var(--mjr-browser-status-error, #EF5350)" : "var(--mjr-browser-status-neutral, #90A4AE)" : n === "pending" || n === "info" ? "var(--mjr-status-info, #64B5F6)" : n === "success" ? "var(--mjr-status-success, #4CAF50)" : n === "warning" ? "var(--mjr-status-warning, #FFA726)" : n === "error" ? "var(--mjr-status-error, #f44336)" : "var(--mjr-status-neutral, #666)";
}
// ui/stores/useRuntimeStore.ts
var Te = be("mjr-runtime", () => {
	let e = J(null), t = J(null), n = J(!1), r = J(0), i = J(null), a = J(null), o = J(null), s = J(null), c = J(null), l = J([]), u = B(() => !!i.value), d = B(() => {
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
// ui/stores/getOptionalRuntimeStore.ts
function Ee() {
	try {
		return Y() ? Te() : null;
	} catch {
		return null;
	}
}
// ui/stores/runtimeEnrichmentState.ts
var De = Symbol.for("majoor.assets_manager.runtime_state");
function Oe() {
	return {
		api: null,
		assetsDeletedHandler: null,
		enrichmentActive: !1,
		enrichmentQueueLength: 0
	};
}
function ke() {
	try {
		let e = typeof globalThis < "u" ? globalThis : {};
		return e[De] && typeof e[De] == "object" || (e[De] = Oe()), e[De];
	} catch {
		return Oe();
	}
}
function Ae(e, t) {
	let n = Ee();
	if (n) {
		n.setEnrichmentState(e, t);
		return;
	}
	let r = ke();
	r.enrichmentActive = !!e, r.enrichmentQueueLength = Math.max(0, Number(t || 0) || 0);
}
function je() {
	let e = Ee();
	if (e) return e.getEnrichmentState();
	let t = ke();
	return {
		active: !!t.enrichmentActive,
		queueLength: Math.max(0, Number(t.enrichmentQueueLength || 0) || 0)
	};
}
// ui/components/Badges.ts
function Me({ ext: e = "", filename: t = "", count: n = 0, paths: r = [] } = {}) {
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
function Ne(e, t, n = null) {
	if (e) try {
		let r = e.dataset?.mjrExt || "", i = e.dataset?.mjrBadgeBg || "var(--mjr-badge-image, #607D8B)";
		e.textContent = String(r || "") + (t ? "+" : ""), e.title = t ? Me({
			ext: r,
			filename: n?.filename || "",
			count: n?.count,
			paths: n?.paths
		}) : `${r} file`, e.style.background = t ? "var(--mjr-badge-duplicate-alert, #ff1744)" : i, e.style.cursor = t ? "pointer" : "default";
	} catch (e) {
		console.debug?.(e);
	}
}
function Pe(e) {
	return e === !0 ? !0 : e === !1 ? !1 : e === 1 || e === "1" ? !0 : e === 0 || e === "0" ? !1 : null;
}
function Fe(e, t = []) {
	if (!e || typeof e != "object") return null;
	for (let n of t) if (e[n] != null) return e[n];
	return null;
}
function Ie(e) {
	return typeof e == "string" && e.trim().length > 0;
}
function Le(e) {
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
function Re(e) {
	let t = Fe(e, [
		"auto_tags",
		"autoTags",
		"ai_auto_tags",
		"aiAutoTags",
		"suggested_tags",
		"suggestedTags"
	]), n = Fe(e, [
		"enhanced_caption",
		"enhancedCaption",
		"enhanced_prompt",
		"enhancedPrompt",
		"ai_enhanced_prompt",
		"aiEnhancedPrompt"
	]), r = Pe(Fe(e, [
		"has_ai_auto_tags",
		"hasAiAutoTags",
		"ai_has_auto_tags",
		"aiHasAutoTags"
	])), i = Pe(Fe(e, [
		"has_ai_enhanced_caption",
		"hasAiEnhancedCaption",
		"ai_has_enhanced_caption",
		"aiHasEnhancedCaption"
	])), a = Pe(Fe(e, [
		"has_ai_vector",
		"hasAiVector",
		"has_vector_embedding",
		"hasVectorEmbedding",
		"vector_indexed",
		"vectorIndexed"
	])), o = Pe(Fe(e, [
		"has_ai_info",
		"hasAiInfo",
		"ai_indexed",
		"aiIndexed"
	])), s = r === !0 || r === null && Le(t), c = i === !0 || i === null && Ie(n), l = a === !0 || o === !0;
	return {
		hasAiInfo: o === !0 || s || c || l,
		hasAutoTags: s,
		hasEnhancedPrompt: c,
		hasVectorIndexed: l
	};
}
function ze(e) {
	let t = document.createElement("span");
	t.className = "mjr-workflow-dot mjr-asset-status-dot";
	let n = Pe(e?.has_workflow ?? e?.hasWorkflow), r = Pe(e?.has_generation_data ?? e?.hasGenerationData), i = je(), a = i.queueLength, o = i.active || a > 0, s = "Pending: parsing metadata...", c = n === !0 || r === !0, l = n === !1 || r === !1, u = n === null || r === null;
	n === !0 && r === !0 ? s = "Complete: workflow + generation data detected" : c ? s = n === !0 ? "Partial: workflow only (generation data missing)" : "Partial: generation data only (workflow missing)" : l && !c && !u ? s = "None: no workflow or generation data found" : u && (s = "Pending: metadata not parsed yet");
	let d = u ? "pending" : n === !0 && r === !0 ? "success" : c ? "warning" : "error";
	o && d !== "success" && (d = "pending", s = a > 0 ? `Pending: database metadata enrichment in progress (${a} queued)` : "Pending: database metadata enrichment in progress"), Be(t, d, s, { asset: e });
	let f = Re(e);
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
function Be(e, t, n = "", r = {}) {
	if (!e) return;
	let i = String(t || "").toLowerCase(), a = we(i, {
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
function Ve(e) {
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
function He(e) {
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
function Ue(e) {
	let t = Number(e) / 1e3;
	return t >= 60 ? "#FF9800" : t >= 30 ? "#FFC107" : t >= 10 ? "#8BC34A" : "#4CAF50";
}
function We(e) {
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
function Ge(e, { maxMs: t = 864e5 } = {}) {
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
function Ke(e) {
	let t = document.createElement("div");
	t.className = "mjr-tags-badge";
	let n = He(e);
	return n.length === 0 ? (t.style.display = "none", t) : (t.textContent = n.join(", "), t.title = `Tags: ${n.join(", ")}`, t.style.cssText = "\n        position: absolute;\n        bottom: 6px;\n        left: 6px;\n        padding: 3px 6px;\n        border-radius: 4px;\n        background: rgba(0,0,0,0.8);\n        color: var(--mjr-tag-color, #90CAF9);\n        font-size: 9px;\n        max-width: 80%;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        pointer-events: none;\n        z-index: 10;\n        box-shadow: 0 2px 4px rgba(0,0,0,0.3);\n    ", t);
}
// ui/utils/copyFolderPath.ts
function qe(e) {
	let t = String(e ?? "").trim(), n = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
	if (n < 0) return "";
	let r = t.slice(0, n);
	return r === "" || /^[a-zA-Z]:$/.test(r) ? t.slice(0, n + 1) : r;
}
async function Je(e) {
	let t = qe(e);
	if (!t) return u(_("toast.noFilePath", "No file path available for this asset."), "error"), !1;
	try {
		return await navigator.clipboard.writeText(t), u(_("toast.folderPathCopied", "Folder path copied to clipboard"), "success", 2e3), !0;
	} catch (e) {
		return console.debug?.(e), u(_("toast.pathCopyFailed", "Failed to copy path"), "error"), !1;
	}
}
// ui/features/viewer/studio/studioViewerState.ts
var X = ve({
	open: !1,
	assets: [],
	index: 0,
	session: 0,
	compare: ""
});
function Ye(e = "") {
	let t = String(e || "").trim().toLowerCase();
	return t === "ab" ? "wipe" : t === "sidebyside" ? "side" : "";
}
function Xe(e, t = 0, n = "") {
	let r = (Array.isArray(e) ? e : []).filter(Boolean);
	return r.length ? (X.assets = r, X.index = Math.max(0, Math.min(Number(t) || 0, r.length - 1)), X.compare = r.length > 1 ? Ye(n) : "", X.session += 1, X.open = !0, !0) : !1;
}
function Ze() {
	X.open = !1;
}
function Qe(e) {
	let t = X.assets.length;
	t && (X.index = (Math.floor(e) % t + t) % t);
}
function $e(e) {
	Qe(X.index + e);
}
// ui/features/contextmenu/gridContextMenuState.ts
function et() {
	return {
		open: !1,
		x: 0,
		y: 0,
		items: [],
		title: ""
	};
}
var Z = ve({
	portalOwnerId: "",
	mountedPortalIds: [],
	main: et(),
	submenu: et(),
	tags: {
		open: !1,
		x: 0,
		y: 0,
		asset: null,
		assets: null,
		onChanged: null
	}
}), tt = 1;
function nt(e) {
	e && (e.open = !1, e.x = 0, e.y = 0, e.items = [], e.title = "");
}
function rt(e = "") {
	try {
		window.dispatchEvent(new CustomEvent("mjr-close-all-menus", { detail: { source: String(e || "") } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function it() {
	let e = `mjr-grid-context-menu-portal-${tt++}`;
	return Z.mountedPortalIds.push(e), Z.portalOwnerId ||= e, e;
}
function at(e) {
	let t = Z.mountedPortalIds.filter((t) => t !== e);
	Z.mountedPortalIds.splice(0, Z.mountedPortalIds.length, ...t), Z.portalOwnerId === e && (Z.portalOwnerId = Z.mountedPortalIds[0] || "");
}
function ot(e) {
	return String(Z.portalOwnerId || "") === String(e || "");
}
function st({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	rt("grid"), ft(), ut(), Z.main.open = !0, Z.main.x = Number(e) || 0, Z.main.y = Number(t) || 0, Z.main.items = Array.isArray(n) ? n.filter(Boolean) : [], Z.main.title = String(r || "");
}
function ct() {
	nt(Z.main), ut();
}
function lt({ x: e = 0, y: t = 0, items: n = [], title: r = "" } = {}) {
	Z.submenu.open = !0, Z.submenu.x = Number(e) || 0, Z.submenu.y = Number(t) || 0, Z.submenu.items = Array.isArray(n) ? n.filter(Boolean) : [], Z.submenu.title = String(r || "");
}
function ut() {
	nt(Z.submenu);
}
function dt({ x: e = 0, y: t = 0, asset: n = null, assets: r = null, onChanged: i = null } = {}) {
	ct();
	let a = Array.isArray(r) && r.length > 1 ? r : null;
	Z.tags.open = !!(n || a), Z.tags.x = Number(e) || 0, Z.tags.y = Number(t) || 0, Z.tags.asset = a ? a[0] || null : n || null, Z.tags.assets = a, Z.tags.onChanged = typeof i == "function" ? i : null;
}
function ft() {
	Z.tags.open = !1, Z.tags.x = 0, Z.tags.y = 0, Z.tags.asset = null, Z.tags.assets = null, Z.tags.onChanged = null;
}
function Q() {
	ct(), ft();
}
// ui/features/dnd/utils/constants.ts
var pt = "application/x-mjr-asset", mt = "application/x-mjr-assets", ht = "application/x-comfy-asset-info", gt = /* @__PURE__ */ new Set([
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
]), _t = /* @__PURE__ */ new Set([
	".mp4",
	".mov",
	".mkv",
	".webm",
	".avi",
	".m4v"
]), vt = /* @__PURE__ */ new Set([
	".wav",
	".mp3",
	".flac",
	".ogg",
	".m4a",
	".aac",
	".opus"
]), yt = /* @__PURE__ */ new Set([
	".obj",
	".fbx",
	".glb",
	".gltf",
	".stl",
	".ply",
	".splat",
	".ksplat",
	".spz"
]), bt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && gt.has(e.slice(t).toLowerCase());
}, xt = (e) => e ? String(e.kind || "").toLowerCase() === "image" || bt(e.filename) : !1, St = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && _t.has(e.slice(t).toLowerCase());
}, Ct = (e) => e ? String(e.kind || "").toLowerCase() === "video" || St(e.filename) : !1, wt = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && vt.has(e.slice(t).toLowerCase());
}, Tt = (e) => e ? String(e.kind || "").toLowerCase() === "audio" || wt(e.filename) : !1, Et = (e) => {
	if (!e) return !1;
	let t = e.lastIndexOf(".");
	return t !== -1 && yt.has(e.slice(t).toLowerCase());
}, Dt = (e) => e ? String(e.kind || "").toLowerCase() === "model3d" || Et(e.filename) : !1, Ot = (e) => xt(e) || Ct(e) || Tt(e) || Dt(e) || String(e?.kind || "").toLowerCase() === "workflow", kt = {
	mp4: "video/mp4",
	mov: "video/quicktime",
	webm: "video/webm",
	mkv: "video/x-matroska",
	glb: "model/gltf-binary",
	gltf: "model/gltf+json",
	obj: "model/obj",
	stl: "model/stl",
	ply: "application/ply"
}, At = (e) => kt[String(e || "").split(".").pop()?.toLowerCase()] ?? "application/octet-stream", jt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : _t.has(`.${r}`) : !1;
}, Mt = (e, t, n) => {
	if (!e || e.type !== "combo" || !e.options) return !1;
	let r = Array.isArray(e.options.values) && e.options.values || e.options.values && Array.isArray(e.options.values.values) && e.options.values.values || null;
	return Array.isArray(r) ? r.some((e) => n(typeof e == "string" ? e : e?.content ?? e?.value ?? e?.text, t)) : !1;
}, Nt = (e, t) => Mt(e, t, jt), Pt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : gt.has(`.${r}`) : !1;
}, Ft = (e, t) => Mt(e, t, Pt), It = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : vt.has(`.${r}`) : !1;
}, Lt = (e, t) => Mt(e, t, It), Rt = (e, t) => {
	if (typeof e != "string") return !1;
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = (n.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
	return r ? t && r === String(t).toLowerCase() ? !0 : yt.has(`.${r}`) : !1;
}, zt = (e, t) => Mt(e, t, Rt), Bt = /* @__PURE__ */ new WeakMap(), Vt = (e) => {
	if (!e || typeof e != "object") return {
		node: null,
		prev: null
	};
	let t = Bt.get(e);
	return t || (t = {
		node: null,
		prev: null
	}, Bt.set(e, t)), t;
}, Ht = (e, t, n) => {
	let r = e?.canvas?.canvas || document.querySelector("canvas"), i = e?.canvas?.subgraph ?? e?.canvas?.graph ?? e?.graph ?? null, a = e?.canvas?.ds;
	if (!r || !i || !a) return null;
	let o = r.getBoundingClientRect();
	if (t < o.left || t > o.right || n < o.top || n > o.bottom) return null;
	let s = Number(a.scale) || 1, c = a.offset || [0, 0], l = Number(c?.[0] ?? c?.x) || 0, u = Number(c?.[1] ?? c?.y) || 0, d = (t - o.left) / s - l, f = (n - o.top) / s - u;
	if (typeof i.getNodeOnPos == "function") return i.getNodeOnPos(d, f);
	let p = i._nodes || [];
	for (let e = p.length - 1; e >= 0; e--) {
		let t = p[e];
		if (!t?.pos || !t?.size) continue;
		let n = t.size[0], r = t.size[1];
		if (t.flags && t.flags.collapsed && (r = 30), d >= t.pos[0] && f >= t.pos[1] && d <= t.pos[0] + n && f <= t.pos[1] + r) return t;
	}
	return null;
}, Ut = (e, t, n) => {
	let r = Vt(e);
	t && r.node !== t && (Wt(e, n), r.node = t, r.prev = {
		color: t.color,
		bgcolor: t.bgcolor
	}, t.bgcolor = "#3355ff", t.color = "#a9c4ff", n(e));
}, Wt = (e, t) => {
	let n = Vt(e);
	if (n.node) {
		try {
			n.prev && (n.node.color = n.prev.color, n.node.bgcolor = n.prev.bgcolor);
		} catch (e) {
			console.debug?.(e);
		}
		n.node = null, n.prev = null, t(e);
	}
}, Gt = (e, t) => {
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
}, Kt = /* @__PURE__ */ new Set([
	"number",
	"int",
	"float",
	"boolean",
	"toggle",
	"checkbox",
	"button",
	"hidden"
]), qt = [
	"output",
	"save",
	"export",
	"folder",
	"dir"
], Jt = ["file", "path"], Yt = [
	"path",
	"file",
	"input",
	"src",
	"source"
], Xt = (e, t, n) => {
	let r = e?.widgets;
	if (!Array.isArray(r) || !r.length) return null;
	let i = String(t || "").toLowerCase().replace(/^\./, ""), a = String(e?.type || "").toLowerCase(), o = n.knownNodeIncludes.some((e) => a.includes(e)), s = [];
	for (let e of r) {
		if (!e) continue;
		let t = String(e?.type || "").toLowerCase(), r = e?.value;
		if (Kt.has(t) || typeof r == "number" || typeof r == "boolean") continue;
		let a = t === "text" || t === "string" || t === "combo", c = typeof e?.callback == "function" && typeof r == "string";
		if (!a && !c) continue;
		let l = String(e?.name || e?.label || "").toLowerCase().trim(), u = 0;
		n.exactNames.has(l) && (u += 100), l === "file" && o && t === "combo" && n.comboChecker(e, i) && (u += 100);
		let d = n.mediaTerms.some((e) => l.includes(e)), f = Yt.some((e) => l.includes(e));
		d && f && (u += 80), Jt.some((e) => l.includes(e)) && (u += 35);
		for (let { terms: e, score: t } of n.extraTerms) e.some((e) => l.includes(e)) && (u += t);
		qt.some((e) => l.includes(e)) && (u -= 90), n.exactSingleNames.has(l) && (typeof r == "string" && r.trim() === "" || n.looksLikeFn(r, i) ? u += 25 : u -= 10), o && (u += 15);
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
}, Zt = {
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
	looksLikeFn: jt,
	comboChecker: Nt,
	scoreKey: "__mjrVideoPickScore"
}, Qt = {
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
	looksLikeFn: Pt,
	comboChecker: Ft,
	scoreKey: "__mjrImagePickScore"
}, $t = {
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
	looksLikeFn: It,
	comboChecker: Lt,
	scoreKey: "__mjrAudioPickScore"
}, en = {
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
	looksLikeFn: Rt,
	comboChecker: zt,
	scoreKey: "__mjrModel3DPickScore"
}, tn = (e, t, n) => {
	let r = String(t?.kind || "").toLowerCase();
	return Xt(e, n, r === "model3d" ? en : r === "audio" ? $t : r === "image" ? Qt : Zt);
}, nn = (e, t, n, r) => {
	if (!t || !t.inputs || !t.inputs.length) return null;
	let i = e?.canvas?.canvas || document.querySelector("canvas"), a = e?.canvas?.ds;
	if (!i || !a) return null;
	let o = i.getBoundingClientRect(), s = Number(a.scale) || 1, c = a.offset || [0, 0], l = Number(c?.[0] ?? c?.x) || 0, u = Number(c?.[1] ?? c?.y) || 0, d = (n - o.left) / s - l, f = (r - o.top) / s - u, p = t.pos[0], m = t.pos[1], h = t.constructor.title_height || 30;
	for (let e = 0; e < t.inputs.length; e++) {
		let n = t.inputs[e], r = m + h + e * 20 + 10, i = d - p, a = f - r;
		if (Math.abs(i) <= 18 && Math.abs(a) <= 12) return {
			index: e,
			input: n
		};
	}
	return null;
}, rn = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas");
	return t ? t.getBoundingClientRect() : null;
}, an = (e, t) => {
	let n = rn(e);
	if (!n) return !1;
	let r = t.clientX, i = t.clientY;
	return r >= n.left && r <= n.right && i >= n.top && i <= n.bottom;
}, on = (e) => {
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
}, sn = (e) => {
	let t = String(e?.filename || ""), n = t.lastIndexOf(".");
	return n >= 0 ? t.slice(n).toLowerCase() : "";
}, cn = (e) => {
	let t = String(e?.kind || "").toLowerCase(), n = sn(e);
	return t === "image" || gt.has(n) ? ["LoadImage"] : t === "video" || _t.has(n) ? [
		"LoadVideo",
		"VHS_LoadVideo",
		"VideoLoader"
	] : t === "audio" || vt.has(n) ? [
		"LoadAudio",
		"VHS_LoadAudioUpload",
		"VHS_LoadAudio",
		"AudioLoader"
	] : t === "model3d" || yt.has(n) ? [
		"Load3D",
		"LoadModel",
		"LoadMesh",
		"LoadGLB",
		"LoadOBJ",
		"LoadSTL",
		"LoadPLY"
	] : [];
}, ln = (e, t) => {
	if (e) {
		e.type === "combo" && Gt(e, t), e.value = t;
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
}, un = (e) => {
	let t = e?.canvas?.canvas || document.querySelector("canvas"), n = t?.getBoundingClientRect?.(), r = n ? Number(n.width || n.right - n.left) : 0, i = n ? Number(n.height || n.bottom - n.top) : 0, a = Number(r || t?.width || 800), o = Number(i || t?.height || 600);
	if (!n) return [Math.max(0, a / 2), Math.max(0, o / 2)];
	let s = n && Number(n.left) || 0, c = n && Number(n.top) || 0;
	return dn(e, s + Math.max(0, a / 2), c + Math.max(0, o / 2));
}, dn = (e, t, n) => {
	let r = (e?.canvas?.canvas || document.querySelector("canvas"))?.getBoundingClientRect?.(), i = e?.canvas?.ds || {}, a = Number(i.scale) || 1, o = i.offset || [0, 0], s = Number(o?.[0] ?? o?.x) || 0, c = Number(o?.[1] ?? o?.y) || 0;
	return !r || !Number.isFinite(Number(t)) || !Number.isFinite(Number(n)) ? un(e) : [(Number(t) - r.left) / a - s, (Number(n) - r.top) / a - c];
}, fn = (e, t = null) => {
	if (Number.isFinite(Number(t?.clientX)) && Number.isFinite(Number(t?.clientY))) return dn(e, t.clientX, t.clientY);
	try {
		let n = e?.canvas?.convertEventToCanvasOffset?.(t);
		if (Array.isArray(n)) return [Number(n[0]) || 0, Number(n[1]) || 0];
	} catch (e) {
		console.debug?.(e);
	}
	return dn(e, t?.clientX, t?.clientY);
}, pn = ({ app: t, payload: n, relativePath: r, event: i = null, droppedExt: a = "", position: o = null }) => {
	let s = t?.canvas?.subgraph ?? t?.canvas?.graph ?? t?.graph ?? null;
	if (!s || typeof s.add != "function") return !1;
	let c = null;
	for (let r of cn(n)) try {
		if (c = e(r, t), c) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!c) return !1;
	c.pos = Array.isArray(o) ? [Number(o[0]) || 0, Number(o[1]) || 0] : fn(t, i), s.add(c);
	let l = tn(c, n, a);
	return l && ln(l, r), on(t), !0;
}, mn = ({ app: e, items: t = [], event: n = null, gap: r = 90 }) => {
	let i = Array.isArray(t) ? t.filter(Boolean) : [];
	if (!i.length) return 0;
	let a = fn(e, n), o = 0;
	for (let t of i) pn({
		app: e,
		payload: t.payload,
		relativePath: t.relativePath,
		event: n,
		droppedExt: t.droppedExt,
		position: [a[0] + o * Number(r || 90), a[1]]
	}) && (o += 1);
	return o;
}, hn = ln, gn = ({ app: t, payload: n, relativePath: r, targetNode: i, inputSlotIndex: a, event: o = null }) => {
	let s = t?.canvas?.subgraph ?? t?.canvas?.graph ?? t?.graph ?? null;
	if (!s || typeof s.add != "function" || !i) return !1;
	let c = null;
	for (let r of cn(n)) try {
		if (c = e(r, t), c) break;
	} catch (e) {
		console.debug?.(e);
	}
	if (!c) return !1;
	let l = Number(i.pos[0]) || 0, u = Number(i.pos[1]) || 0, d = Array.isArray(c.size) && Number(c.size[0]) || 220;
	c.pos = [l - d - 60, u + Number(a) * 20], s.add(c);
	let f = sn(n), p = tn(c, n, f);
	p && ln(p, r);
	try {
		c.connect(0, i, a);
	} catch (e) {
		console.debug?.(e);
	}
	return on(t), !0;
}, _n = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => {
	let a = {
		index: !!r,
		files: [{
			filename: n.filename,
			subfolder: n.subfolder || "",
			dest_subfolder: "",
			type: n.type || "output",
			root_id: d(n) || void 0
		}]
	};
	return i && (a.purpose = i), e(t, a);
}, vn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => {
	let a = await _n({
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
}, yn = async ({ post: e, endpoint: t, payload: n, index: r = !0, purpose: i = null }) => (await vn({
	post: e,
	endpoint: t,
	payload: n,
	index: r,
	purpose: i
}))?.relativePath || null, $ = ve({
	open: !1,
	mode: "workflow",
	title: "",
	sourceAsset: null,
	workflow: null,
	items: [],
	resolve: null
});
function bn({ title: e = "Select workflow", sourceAsset: t = null } = {}) {
	return Sn(null), $.open = !0, $.mode = "workflow", $.title = String(e || "Select workflow"), $.sourceAsset = t || null, $.workflow = null, $.items = [], new Promise((e) => {
		$.resolve = e;
	});
}
function xn({ title: e = "Select asset", workflow: t = null, items: n = [] } = {}) {
	return Sn(null), $.open = !0, $.mode = "asset", $.title = String(e || "Select asset"), $.sourceAsset = null, $.workflow = t || null, $.items = Array.isArray(n) ? n.filter(Boolean) : [], new Promise((e) => {
		$.resolve = e;
	});
}
function Sn(e = null) {
	let t = $.resolve;
	if ($.open = !1, $.mode = "workflow", $.title = "", $.sourceAsset = null, $.workflow = null, $.items = [], $.resolve = null, typeof t == "function") try {
		t(e || null);
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/grid/MediaBlobCache.ts
var Cn = "__MJR_MEDIA_BLOB_CACHE__", wn = 384, Tn = 3e5, En = 3e4, Dn = 15e3, On = 6, kn = 192, An = 3;
function jn() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = null, r = 0, i = [];
	function a() {
		try {
			let e = typeof navigator < "u" ? navigator : null, t = Number(e?.deviceMemory || 0) || 0;
			if (t > 0 && t <= 4 || e?.connection?.saveData === !0) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		return !1;
	}
	function o() {
		return a() ? kn : wn;
	}
	function s() {
		return a() ? An : On;
	}
	function c() {
		for (; i.length > 0;) {
			let e = i.shift();
			if (!e) break;
			if (e.signal?.aborted) e.resolve(!1);
			else {
				e.resolve(!0);
				return;
			}
		}
	}
	async function l(e, t = null) {
		if (t?.aborted || r >= s() && (!await new Promise((e) => {
			let n = {
				resolve: e,
				signal: t
			}, r = () => {
				let t = i.indexOf(n);
				t >= 0 && i.splice(t, 1), e(!1);
			};
			t && (t.addEventListener("abort", r, { once: !0 }), n.resolve = (n) => {
				t.removeEventListener("abort", r), e(n);
			}), i.push(n);
		}) || t?.aborted)) return null;
		r += 1;
		try {
			return await e();
		} finally {
			r = Math.max(0, r - 1), c();
		}
	}
	function u() {
		n ||= setInterval(d, Dn);
	}
	function d() {
		try {
			let t = Date.now();
			for (let [n, r] of e) r.refcount <= 0 && t >= r.expiresAt && (f(r), e.delete(n));
			e.size === 0 && n && (clearInterval(n), n = null);
		} catch (e) {
			console.debug?.(e);
		}
	}
	function f(e) {
		try {
			e?.blobUrl?.startsWith("blob:") && URL.revokeObjectURL(e.blobUrl);
		} catch (e) {
			console.debug?.(e);
		}
	}
	function m() {
		let t = null, n = Infinity;
		for (let [r, i] of e) i.refcount > 0 || i.expiresAt < n && (n = i.expiresAt, t = r);
		t && (f(e.get(t)), e.delete(t));
	}
	function h(e, t = Tn) {
		e.expiresAt = Date.now() + t;
	}
	function g() {
		for (; e.size > o();) {
			let t = e.size;
			if (m(), e.size === t) break;
		}
	}
	let _ = "";
	function v(e) {
		_ !== x() && (w(), _ = x());
		try {
			return String(e || "").trim();
		} catch {
			return "";
		}
	}
	function y(t) {
		try {
			let n = v(t);
			if (!n) return;
			let r = e.get(n);
			r ? (r.hasError = !0, h(r)) : (e.size >= o() && m(), e.set(n, {
				blobUrl: null,
				refcount: 0,
				expiresAt: Date.now() + En,
				hasError: !0
			}), g(), u());
		} catch (e) {
			console.debug?.(e);
		}
	}
	function b(t) {
		try {
			let n = v(t);
			return n ? !!e.get(n)?.hasError : !1;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	async function S(n, r = {}) {
		try {
			let i = v(n);
			if (!i) return null;
			let a = _, s = r?.signal || null;
			if (s?.aborted) return null;
			let c = e.get(i);
			if (c?.hasError) return null;
			if (c?.blobUrl) return c.refcount += 1, h(c), c.blobUrl;
			let d = t.get(i);
			if (d) {
				let t = await d, n = e.get(i);
				return !t || s?.aborted || x() !== a || n?.blobUrl !== t ? null : (n.refcount += 1, h(n), t);
			}
			let f = (async () => {
				let t = await l(async () => {
					if (s?.aborted || x() !== a) return null;
					let e = await p(n, {
						credentials: "same-origin",
						...s ? { signal: s } : {}
					});
					return s?.aborted || x() !== a ? null : e.ok ? e.blob() : (y(n), null);
				}, s);
				if (!t || s?.aborted || x() !== a) return null;
				let r = e.get(i);
				if (r?.blobUrl) return r.refcount += 1, r.blobUrl;
				let c = URL.createObjectURL(t);
				return e.size >= o() && m(), e.set(i, {
					blobUrl: c,
					refcount: 1,
					expiresAt: Date.now() + Tn,
					hasError: !1
				}), g(), u(), c;
			})();
			t.set(i, f);
			try {
				return await f;
			} finally {
				t.get(i) === f && t.delete(i);
			}
		} catch (e) {
			return String(e?.name || "") === "AbortError" || (console.debug?.(e), y(n)), null;
		}
	}
	function C(t) {
		try {
			let n = v(t);
			if (!n) return;
			let r = e.get(n);
			r && (r.refcount = Math.max(0, r.refcount - 1), r.refcount <= 0 && (h(r, En), u())), e.size > o() && g();
		} catch (e) {
			console.debug?.(e);
		}
	}
	function w() {
		try {
			n &&= (clearInterval(n), null), t.clear();
			for (let t of e.values()) f(t);
			e.clear();
		} catch (e) {
			console.debug?.(e);
		}
	}
	try {
		window.addEventListener("beforeunload", w, { once: !0 });
	} catch (e) {
		console.debug?.(e);
	}
	function T(t) {
		let n = e.get(v(t));
		return !!n?.blobUrl && !n.hasError;
	}
	return {
		markError: y,
		hasError: b,
		hasBlob: T,
		acquireUrl: S,
		releaseUrl: C,
		dispose: w
	};
}
function Mn() {
	try {
		if (window[Cn]) return window[Cn];
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window[Cn]?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	let e = jn();
	try {
		window[Cn] = e;
	} catch (e) {
		console.debug?.(e);
	}
	return e;
}
var Nn = Mn();
// ui/vue/composables/useProfileMedia.ts
function Pn(e, t) {
	if (!e || !e.startsWith("/mjr/am/")) return t(e), () => {};
	let n = x();
	if (!n && !e.startsWith("/mjr/am/thumbnail?")) return t(r(e)), () => {};
	let i = new AbortController(), a = !1;
	return t(""), Nn.acquireUrl(e, { signal: i.signal }).then((r) => {
		r && n === x() && (i.signal.aborted ? Nn.releaseUrl(e) : (a = !0, t(r)));
	}), () => {
		i.abort(), a && n === x() && Nn.releaseUrl(e);
	};
}
function Fn(e) {
	let t = J("");
	return H(e, (e, n, r) => {
		r(Pn(e, (e) => {
			t.value = e;
		}));
	}, { immediate: !0 }), t;
}
var In = /* @__PURE__ */ new WeakMap();
function Ln(e, t) {
	In.get(e)?.(), In.set(e, Pn(t, (t) => {
		t ? e.src = t : e.removeAttribute("src");
	}));
}
var Rn = {
	mounted(e, t) {
		Ln(e, t.value);
	},
	updated(e, t) {
		t.oldValue !== t.value && Ln(e, t.value);
	},
	beforeUnmount(e) {
		In.get(e)?.(), In.delete(e);
	}
};
// ui/utils/format.ts
function zn(e) {
	if (!e) return null;
	let t = Number(e);
	if (!isNaN(t)) return /* @__PURE__ */ new Date(t * 1e3);
	let n = new Date(e);
	return isNaN(n.getTime()) ? null : n;
}
function Bn(e) {
	let t = zn(e);
	return t ? `${t.getDate().toString().padStart(2, "0")}/${(t.getMonth() + 1).toString().padStart(2, "0")}` : "";
}
function Vn(e) {
	let t = zn(e);
	return t ? `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}` : "";
}
function Hn(e) {
	return e ? e < 60 ? `${Math.round(e)}s` : `${Math.floor(e / 60)}m ${Math.round(e % 60)}s` : "";
}
var Un = {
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
function Wn() {
	let e = {};
	for (let t of Un.sections) {
		e[t.key] = t.searchField, e[t.searchField] = t.searchField;
		for (let n of t.aliases || []) e[String(n).toLowerCase()] = t.searchField;
	}
	return e;
}
function Gn(e) {
	let t = String(e || "").trim().toLowerCase();
	return Wn()[t] || "";
}
function Kn(e) {
	let t = String(e || "").trim().toLowerCase();
	return t && Un.sections.find((e) => e.key === t) || null;
}
// ui/vue/components/panel/sidebar/SidebarFileInfoSection.vue?vue&type=script&setup=true&lang.ts
var qn = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "rgba(255, 255, 255, 0.03)",
		border: "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))",
		"border-radius": "8px",
		padding: "10px"
	}
}, Jn = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "6px"
} }, Yn = ["title"], Xn = ["title"], Zn = /* @__PURE__ */ pe({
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
		let c = B(() => {
			let e = t.asset || {}, c = r(e), l = c?.raw_ffprobe && typeof c.raw_ffprobe == "object" ? c.raw_ffprobe : {}, u = l?.video_stream && typeof l.video_stream == "object" ? l.video_stream : {}, d = l?.format && typeof l.format == "object" ? l.format : {}, f = [];
			e.width && e.height && f.push({
				label: "Dimensions",
				value: `${e.width} x ${e.height}`,
				tooltip: "Image/video resolution in pixels"
			}), e.duration && e.duration > 0 && f.push({
				label: "Duration",
				value: Hn(e.duration),
				tooltip: "Video duration"
			});
			let p = M(e);
			p != null && f.push({
				label: "FPS",
				value: O(p),
				tooltip: "Native frame rate"
			});
			let m = N(e, p);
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
			let h = Ge(e.generation_time_ms ?? e.metadata?.generation_time_ms ?? 0);
			h > 0 && f.push({
				label: "Generation Time",
				value: `${(Number(h) / 1e3).toFixed(1)}s`,
				tooltip: "Time taken to generate this asset (workflow execution time)",
				valueStyle: `color: ${Ue(h)}; font-weight: 600;`
			});
			let g = e.generation_time || e.file_creation_time || e.mtime || e.created_at;
			if (g) {
				let e = Bn(g), t = Vn(g);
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
		return (e, t) => c.value.length ? (V(), K("div", qn, [t[0] ||= F("div", { style: {
			"font-size": "12px",
			"font-weight": "700",
			color: "#607d8b",
			"margin-bottom": "8px",
			"text-transform": "uppercase",
			"letter-spacing": "0.4px"
		} }, " File Info ", -1), F("div", Jn, [(V(!0), K(P, null, I(c.value, (e) => (V(), K("div", {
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
		}, U(e.label), 9, Yn), F("div", {
			style: W(e.valueStyle || "font-size: 12px; text-align: right; word-break: break-word"),
			title: String(e.value || "")
		}, U(e.value), 13, Xn)]))), 128))])])) : R("", !0);
	}
}), Qn = ["title"], $n = ["src"], er = {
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
}, tr = { style: {
	"font-size": "8px",
	"font-weight": "700",
	"max-width": "54px",
	"white-space": "nowrap",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, nr = ["src"], rr = {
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
}, ir = {
	key: 4,
	title: "Video file",
	style: {
		position: "absolute",
		color: "white",
		opacity: "0.7",
		"font-size": "16px",
		"pointer-events": "none"
	}
}, ar = /* @__PURE__ */ pe({
	__name: "GenerationInputThumb",
	props: { inputFile: {} },
	setup(e) {
		let t = e, n = J(0), r = J(!1), i = null;
		function a() {
			return i ||= import("./floatingViewerManager-DncHDPVx.mjs").then((e) => e.n), i;
		}
		function o() {
			return (Array.isArray(t.inputFile?.previewCandidates) ? t.inputFile.previewCandidates : [])[n.value] || "";
		}
		function s() {
			let e = Array.isArray(t.inputFile?.previewCandidates) ? t.inputFile.previewCandidates : [];
			n.value < e.length - 1 && (n.value += 1);
		}
		async function c(e) {
			e?.stopPropagation?.();
			let n = String(t.inputFile?.filepath || t.inputFile?.filename || "").trim();
			if (n) try {
				await navigator.clipboard.writeText(n), r.value = !0, setTimeout(() => {
					r.value = !1;
				}, 350);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function d(e) {
			e?.stopPropagation?.(), y();
		}
		function f() {
			let e = t.inputFile || {}, n = String(e.filepath || "").trim();
			return {
				filename: e.filename || "",
				name: e.filename || "",
				filepath: n,
				path: n,
				subfolder: e.subfolder || "",
				type: e.type || "input",
				source: e.type || "input",
				kind: p(e),
				root_id: e.root_id || "",
				preview_url: o()
			};
		}
		function p(e = t.inputFile || {}) {
			let n = String(e.kind || "").trim().toLowerCase();
			if (n === "image" || n === "video" || n === "audio" || n === "model3d") return n;
			if (e.isVideo) return "video";
			if (e.isAudio) return "audio";
			let r = String(e.filename || "").toLowerCase();
			return /\.(mp4|mov|webm|mkv|avi|m4v)$/i.test(r) ? "video" : /\.(wav|mp3|flac|ogg|m4a|aac|opus)$/i.test(r) ? "audio" : /\.(glb|gltf|obj|stl|ply|fbx)$/i.test(r) ? "model3d" : "image";
		}
		function m(e, t, n, { disabled: r = !1 } = {}) {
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
		function h() {
			return {
				id: "mjr-generation-source-separator",
				type: "separator"
			};
		}
		function g() {
			return j(o()) || !!t.inputFile?.filename || !!t.inputFile?.filepath;
		}
		function y() {
			let e = f();
			if (xe({
				asset: e,
				index: 0
			})) return;
			let t = o();
			if (j(t)) try {
				window.open(t, "_blank", "noopener,noreferrer");
			} catch (e) {
				console.debug?.(e);
			}
		}
		async function b() {
			try {
				let { floatingViewerManager: e } = await a();
				await e.openAssets({
					assets: [f()],
					index: 0
				});
			} catch (e) {
				console.debug?.(e), u(_("toast.viewerOpenFailed", "Failed to open viewer."), "error");
			}
		}
		async function x() {
			let e = f(), t = {
				filename: e.filename,
				subfolder: e.subfolder,
				type: e.type || "input",
				root_id: e.root_id || void 0,
				kind: e.kind
			}, n = await vn({
				post: w,
				endpoint: v.STAGE_TO_INPUT,
				payload: t,
				index: !1
			});
			if (!n?.relativePath || !mn({
				app: l(),
				items: [{
					payload: t,
					relativePath: n.relativePath,
					droppedExt: String(t.filename || "").split(".").pop() || ""
				}],
				event: null
			})) {
				u(_("toast.loadAssetFailed", "Failed to load asset."), "error");
				return;
			}
			let r = e.kind ? e.kind.charAt(0).toUpperCase() + e.kind.slice(1) : "Asset";
			u(_("toast.assetLoadedToCanvas", "{kind} loader added to canvas.", { kind: r }), "success", 1800);
		}
		function S(e) {
			e?.preventDefault?.(), e?.stopPropagation?.();
			let n = p(), r = n === "video" ? _("ctx.loadVideo", "Load video") : n === "audio" ? _("ctx.loadAudio", "Load audio") : n === "model3d" ? _("ctx.loadModel3d", "Load 3D model") : _("ctx.loadImage", "Load image");
			st({
				x: e?.clientX || 0,
				y: e?.clientY || 0,
				items: [
					m(_("ctx.openInViewer", "Open in viewer"), "pi pi-eye", y, { disabled: !g() }),
					m(_("ctx.openInFloatingViewer", "Open in Floating Viewer"), "pi pi-window-maximize", b, { disabled: !g() }),
					m(_("ctx.copyFolderPath", "Copy folder path"), "pi pi-folder", () => Je(t.inputFile?.filepath), { disabled: !t.inputFile?.filepath }),
					h(),
					m(r, "pi pi-plus-circle", x, { disabled: !t.inputFile?.filename }),
					m(_("ctx.copyPath", "Copy path"), "pi pi-copy", c, { disabled: !(t.inputFile?.filepath || t.inputFile?.filename) })
				]
			});
		}
		function C(e) {
			e.target?.play?.().catch?.(() => {});
		}
		function T(e) {
			try {
				e.target?.pause?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function ee() {
			return !!t.inputFile?.isAudio;
		}
		return (t, n) => (V(), K("div", {
			title: `${e.inputFile.filename} (click to copy, double-click to open in new tab)`,
			style: W({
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
				outline: r.value ? "2px solid rgba(76, 175, 80, 0.9)" : "",
				outlineOffset: r.value ? "1px" : ""
			}),
			onClick: c,
			onDblclick: d,
			onContextmenu: S
		}, [e.inputFile.isVideo ? (V(), K("video", {
			key: 0,
			src: o(),
			muted: "",
			loop: "",
			playsinline: "",
			preload: "metadata",
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: s,
			onMouseover: C,
			onMouseout: T
		}, null, 40, $n)) : ee() ? (V(), K("div", er, [n[0] ||= F("div", { style: {
			"font-size": "18px",
			"line-height": "1"
		} }, "♪", -1), F("div", tr, U(e.inputFile.filename), 1)])) : (V(), K("img", {
			key: 2,
			src: o(),
			style: {
				width: "100%",
				height: "100%",
				"object-fit": "cover"
			},
			onError: s
		}, null, 40, nr)), e.inputFile.role && e.inputFile.role !== "secondary" ? (V(), K("div", rr, U(e.inputFile.roleLabel), 1)) : e.inputFile.isVideo ? (V(), K("div", ir, " Play ")) : R("", !0)], 44, Qn));
	}
}), or = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "12px"
	}
}, sr = {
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
}, cr = { style: { opacity: "0.85" } }, lr = { style: {
	display: "flex",
	"align-items": "center",
	gap: "8px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, ur = ["title"], dr = ["title"], fr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, pr = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.6px"
} }, mr = { style: {
	"font-size": "11px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"font-weight": "600"
} }, hr = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, gr = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, _r = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9E9E9E",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, vr = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, yr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, br = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, xr = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(92px,1fr))",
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
		border: "1px solid rgba(76,175,80,0.36)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.10)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Tr = ["title"], Er = {
	key: 2,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px"
	}
}, Dr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Or = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, kr = { style: {
	display: "flex",
	"align-items": "center",
	gap: "5px",
	"flex-wrap": "wrap",
	"justify-content": "flex-end"
} }, Ar = {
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
}, jr = {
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
}, Mr = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "flex-start",
	"min-width": "0"
} }, Nr = { style: {
	"min-width": "0",
	flex: "1"
} }, Pr = ["title", "onClick"], Fr = {
	key: 1,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.58)",
		"margin-top": "7px",
		display: "flex",
		gap: "6px",
		"flex-wrap": "wrap"
	}
}, Ir = { key: 0 }, Lr = { key: 1 }, Rr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "10px"
} }, zr = { style: {
	"font-size": "11px",
	"font-weight": "800",
	color: "#FFB300",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px"
} }, Br = {
	key: 0,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit,minmax(100px,1fr))",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, Vr = { style: {
	"font-size": "9px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.55)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Hr = { style: {
	"font-size": "12px",
	color: "var(--fg-color,#eee)",
	"font-weight": "650",
	"word-break": "break-word"
} }, Ur = {
	key: 1,
	style: {
		border: "1px solid rgba(76,175,80,0.34)",
		"border-radius": "6px",
		background: "rgba(76,175,80,0.09)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Wr = ["title"], Gr = {
	key: 2,
	style: {
		border: "1px solid rgba(33,150,243,0.32)",
		"border-radius": "6px",
		background: "rgba(33,150,243,0.08)",
		padding: "10px",
		"margin-bottom": "10px"
	}
}, Kr = ["title"], qr = {
	key: 3,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "8px",
		"margin-bottom": "10px"
	}
}, Jr = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Yr = { style: {
	"font-size": "10px",
	"font-weight": "800",
	color: "#FFCA28",
	"text-transform": "uppercase",
	"letter-spacing": "0.45px"
} }, Xr = {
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
}, Zr = ["title", "onClick"], Qr = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px",
		"margin-top": "8px"
	}
}, $r = ["title", "onClick"], ei = { style: {
	border: "1px solid rgba(255,179,0,0.30)",
	"border-radius": "6px",
	background: "rgba(0,0,0,0.16)",
	overflow: "hidden"
} }, ti = ["title"], ni = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, ri = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"margin-bottom": "10px"
} }, ii = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#4CAF50",
	"letter-spacing": "0.4px"
} }, ai = ["onClick"], oi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "#F44336",
	"letter-spacing": "0.4px",
	"margin-top": "4px"
} }, si = ["onClick"], ci = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, li = ["title"], ui = ["title"], di = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#F44336",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, fi = ["title"], pi = ["title"], mi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between"
} }, hi = ["title"], gi = { style: {
	display: "flex",
	"align-items": "center",
	gap: "10px"
} }, _i = { style: {
	flex: "1",
	height: "8px",
	background: "rgba(255,255,255,0.1)",
	"border-radius": "4px",
	overflow: "hidden"
} }, vi = {
	key: 0,
	style: {
		"font-size": "10px",
		color: "rgba(255,255,255,0.65)",
		border: "1px dashed rgba(255,255,255,0.25)",
		"border-radius": "4px",
		padding: "6px 8px",
		background: "rgba(255,255,255,0.04)"
	}
}, yi = { style: {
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
} }, bi = ["title"], xi = { style: {
	display: "flex",
	"align-items": "center",
	gap: "6px"
} }, Si = ["title"], Ci = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, wi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, Ti = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Ei = ["onClick"], Di = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "5px"
	}
}, Oi = ["onClick"], ki = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#00BCD4",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, Ai = { style: {
	"font-size": "12px",
	color: "var(--fg-color, rgba(255,255,255,0.9))",
	"line-height": "1.5",
	"white-space": "pre-wrap",
	"word-break": "break-word"
} }, ji = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#FF9800",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Mi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(130px, 1fr))",
	gap: "8px"
} }, Ni = ["onClick"], Pi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#9C27B0",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Fi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(220px, 1fr))",
	gap: "10px"
} }, Ii = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px"
} }, Li = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "4px"
} }, Ri = ["onClick"], zi = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, Bi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Vi = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "5px"
} }, Hi = ["onClick"], Ui = { style: {
	display: "grid",
	"grid-template-columns": "auto 1fr",
	gap: "8px 12px",
	"align-items": "start"
} }, Wi = ["title"], Gi = ["title"], Ki = ["title", "onClick"], qi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#4CAF50",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Ji = ["title", "onClick"], Yi = { style: {
	"font-size": "11px",
	"font-weight": "600",
	color: "#26C6DA",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "10px"
} }, Xi = { style: {
	display: "grid",
	"grid-template-columns": "repeat(auto-fit, minmax(190px, 1fr))",
	gap: "10px"
} }, Zi = { style: {
	"font-size": "10px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.58)",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, Qi = ["title", "onClick"], $i = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	"font-size": "11px",
	"font-weight": "600",
	color: "#26A69A",
	"text-transform": "uppercase",
	"letter-spacing": "0.5px",
	"margin-bottom": "8px"
} }, ea = ["title"], ta = { style: {
	"font-size": "11px",
	"font-weight": "700",
	color: "#E91E63",
	"text-transform": "uppercase",
	"letter-spacing": "1px"
} }, na = ["title"], ra = ["title"], ia = { style: {
	display: "flex",
	gap: "8px",
	"flex-wrap": "wrap"
} }, aa = /* @__PURE__ */ pe({
	__name: "SidebarGenerationSection",
	props: { asset: {} },
	setup(e) {
		let t = e, n = J(0), r = J(0), o = J(""), s = J(_("action.copy", "Copy")), c = J(_("action.generate", "Generate")), l = J(!1), u = J(f()), d = 0;
		function f() {
			return {
				scoreText: "...",
				scoreColor: "#888",
				qualityText: _("status.loading", "Loading"),
				qualityColor: "#888",
				qualityBackground: "rgba(127,127,127,0.3)",
				fillWidth: "0%",
				fillColor: "#666",
				aiStatusVisible: !1,
				aiStatusText: _("sidebar.generation.aiDisabledEnv", "AI features are disabled (enable vector search env var).")
			};
		}
		function p(e, t) {
			let n = String(e || "").trim().replace(/^#/, "");
			return /^[0-9a-fA-F]{6}$/.test(n) ? `rgba(${Number.parseInt(n.slice(0, 2), 16)}, ${Number.parseInt(n.slice(2, 4), 16)}, ${Number.parseInt(n.slice(4, 6), 16)}, ${t})` : `rgba(255,255,255,${t})`;
		}
		function m(e, { emphasis: t = !1, startAlpha: n = .16, endAlpha: r = .08 } = {}) {
			return {
				background: t ? `linear-gradient(135deg, ${p(e, n)} 0%, ${p(e, r)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				borderLeft: `3px solid ${e}`,
				border: t ? `1px solid ${p(e, .45)}` : "1px solid var(--border-color, rgba(255,255,255,0.12))",
				boxShadow: t ? `0 0 0 1px ${p(e, .15)} inset` : "none",
				borderRadius: "6px",
				padding: "12px"
			};
		}
		function h() {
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
		function g() {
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
		let v = B(() => A(t.asset)), y = B(() => re()), b = B(() => v.value.kind === "full" || v.value.kind === "caption-only"), x = B(() => D(o.value) || v.value.emptyCaptionText), S = B(() => y.value && v.value.isImageAsset && !!t.asset?.id), C = B(() => y.value && !!D(x.value) && x.value !== v.value.emptyCaptionText), w = B(() => v.value.branchCards.filter((e) => e.modelFields.length || e.loras.length)), T = B(() => v.value.branchCards.filter((e) => e.samplingFields.length));
		B(() => v.value.branchCards.filter((e) => e.loras.length));
		let ee = B(() => {
			let e = [], t = (e, t) => Kn(e)?.title || t;
			return !w.value.length && v.value.modelFields.length && e.push({
				key: "model",
				title: t("model", _("sidebar.generation.modelLora", "Model & LoRA")),
				accent: "#9C27B0",
				emphasis: !0,
				fields: v.value.modelFields
			}), !T.value.length && v.value.samplingFields.length && e.push({
				key: "sampling",
				title: t("sampler", _("sidebar.generation.sampling", "Sampling")),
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
				title: _("sidebar.generation.audio", "Audio"),
				accent: "#00BCD4",
				emphasis: !1,
				fields: v.value.audioFields
			}), v.value.imageFields.length && e.push({
				key: "image",
				title: _("sidebar.generation.image", "Image"),
				accent: "#2196F3",
				emphasis: !1,
				fields: v.value.imageFields
			}), e;
		});
		function E(e, t, n = 450) {
			if (!e) return;
			let r = e.style.background;
			e.style.background = t, setTimeout(() => {
				e.style.background = r || "";
			}, n);
		}
		function O(e, t = !0) {
			return {
				background: t ? `linear-gradient(135deg, ${p(e, .16)} 0%, ${p(e, .08)} 100%)` : "var(--comfy-menu-bg, rgba(0,0,0,0.3))",
				border: `1px solid ${p(e, .42)}`,
				boxShadow: `0 0 0 1px ${p(e, .14)} inset`,
				borderRadius: "8px",
				padding: "12px",
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			};
		}
		function ne(e) {
			return "#CE6DE0";
		}
		function k(e) {
			let t = String(e?.key || "").toLowerCase();
			return t.includes("high") ? "#FFC107" : t.includes("low") ? "#FFB300" : t.includes("base") ? "#FF9800" : t.includes("upscale") || t.includes("refine") ? "#FFCA28" : t.includes("pass") ? "#FDD835" : "#FF9800";
		}
		function ae(e) {
			return e === "high_noise" ? "#FF7043" : e === "low_noise" ? "#29B6F6" : "#AB47BC";
		}
		async function j(e, t = null, n = "rgba(76, 175, 80, 0.35)") {
			let r = String(e ?? "").trim();
			if (r && r !== "-") try {
				await navigator.clipboard.writeText(r), E(t, n);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function M() {
			u.value = {
				scoreText: "AI OFF",
				scoreColor: "#9E9E9E",
				qualityText: _("status.disabled", "Disabled"),
				qualityColor: "#BDBDBD",
				qualityBackground: "rgba(158,158,158,0.25)",
				fillWidth: "0%",
				fillColor: "#777",
				aiStatusVisible: !0,
				aiStatusText: _("sidebar.generation.aiDisabledSettings", "AI features are disabled in settings.")
			};
		}
		function N() {
			u.value = f();
		}
		async function oe() {
			d += 1;
			let e = d;
			if (!v.value.showAlignment || !t.asset?.id) N();
			else if (!y.value) M();
			else {
				N();
				try {
					let n = await a(t.asset.id);
					if (e !== d) return;
					if (!n?.ok && (String(n?.code || "").toUpperCase() === "SERVICE_UNAVAILABLE" || /vector search is not enabled/i.test(String(n?.error || "")))) {
						M();
						return;
					}
					let r = n?.ok && n.data != null ? Number(n.data) : null;
					if (!Number.isFinite(r)) {
						u.value = {
							scoreText: "N/A",
							scoreColor: "#888",
							qualityText: _("status.na", "N/A"),
							qualityColor: "#888",
							qualityBackground: "rgba(127,127,127,0.3)",
							fillWidth: "0%",
							fillColor: "#666",
							aiStatusVisible: !1,
							aiStatusText: ""
						};
						return;
					}
					let i = Math.round(r * 100), o = ie(r);
					u.value = {
						scoreText: `${i}%`,
						scoreColor: o,
						qualityText: te(r),
						qualityColor: o,
						qualityBackground: `${o}33`,
						fillWidth: `${i}%`,
						fillColor: o,
						aiStatusVisible: !1,
						aiStatusText: ""
					};
				} catch (t) {
					if (console.debug?.(t), e !== d) return;
					u.value = {
						scoreText: "-",
						scoreColor: "#888",
						qualityText: _("status.unavailable", "Unavailable"),
						qualityColor: "#888",
						qualityBackground: "rgba(127,127,127,0.3)",
						fillWidth: "0%",
						fillColor: "#666",
						aiStatusVisible: !1,
						aiStatusText: ""
					};
				}
			}
		}
		async function se() {
			if (S.value && !l.value) {
				l.value = !0, c.value = _("status.generating", "Generating...");
				try {
					let e = await i(t.asset.id);
					e?.ok && (o.value = String(e?.data || "").trim());
				} catch (e) {
					console.debug?.(e);
				} finally {
					l.value = !1, c.value = _("action.generate", "Generate");
				}
			}
		}
		async function le() {
			if (C.value) try {
				await navigator.clipboard.writeText(x.value), s.value = _("viewer.copySuccessShort", "Copied!"), setTimeout(() => {
					s.value = _("action.copy", "Copy");
				}, 900);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return H(() => t.asset, () => {
			n.value = 0, r.value = 0, o.value = String(t.asset?.enhanced_caption || "").trim(), s.value = _("action.copy", "Copy"), c.value = _("action.generate", "Generate");
		}, { immediate: !0 }), H(() => [
			t.asset?.id,
			v.value.kind,
			v.value.showAlignment,
			y.value
		], () => {
			oe();
		}, { immediate: !0 }), (e, t) => {
			let r = fe("MButton");
			return v.value.kind === "empty" ? R("", !0) : (V(), K("div", or, [
				v.value.workflowType ? (V(), K("div", sr, [F("span", cr, U(q(_)("viewer.workflow", "Workflow")), 1), F("div", lr, [F("span", {
					title: q(_)("sidebar.generation.workflowEngine", "Workflow engine: {value}", { value: v.value.workflowType }),
					style: {
						background: "#2196F3",
						color: "white",
						padding: "2px 8px",
						"border-radius": "999px",
						"font-weight": "bold",
						"font-size": "10px",
						"letter-spacing": "0.2px"
					}
				}, U(v.value.workflowLabel || v.value.workflowType), 9, ur), v.value.workflowBadge ? (V(), K("span", {
					key: 0,
					title: q(_)("sidebar.generation.apiProvider", "API provider: {value}", { value: v.value.workflowBadge }),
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
				}, U(v.value.workflowBadge), 9, dr)) : R("", !0)])])) : R("", !0),
				v.value.isOverride ? (V(), K("div", {
					key: 1,
					style: W(m("#00BCD4", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [F("div", fr, [F("span", pr, U(q(_)("sidebar.generation.override", "Override")), 1), F("span", mr, U(v.value.overrideLabel), 1)])], 4)) : R("", !0),
				v.value.isTruncated ? (V(), K("div", {
					key: 2,
					style: W(m("#FF9800", {
						emphasis: !0,
						startAlpha: .12,
						endAlpha: .08
					}))
				}, [F("div", hr, U(q(_)("sidebar.generation.metadataTruncated", "Metadata Truncated")), 1), F("div", gr, U(q(_)("sidebar.generation.metadataTruncatedBody", "Generation data is incomplete because it exceeded the size limit.")), 1)], 4)) : R("", !0),
				v.value.kind === "media-only" ? (V(), K("div", {
					key: 3,
					style: W(m("#9E9E9E", {
						emphasis: !0,
						startAlpha: .1,
						endAlpha: .06
					}))
				}, [F("div", _r, U(q(_)("sidebar.generation.generationData", "Generation Data")), 1), F("div", vr, U(v.value.mediaOnlyMessage), 1)], 4)) : R("", !0),
				v.value.kind === "full" ? (V(), K(P, { key: 4 }, [
					v.value.ltxDirector ? (V(), K("div", {
						key: 0,
						style: W(m("#26C6DA", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						F("div", yr, [F("div", br, U(v.value.ltxDirector.title || "LTX Director"), 1), t[8] ||= F("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#26C6DA",
							background: "rgba(38,198,218,0.14)",
							border: "1px solid rgba(38,198,218,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Director ", -1)]),
						v.value.ltxDirector.fields.length ? (V(), K("div", xr, [(V(!0), K(P, null, I(v.value.ltxDirector.fields, (e) => (V(), K("div", {
							key: `ltx-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [F("div", Sr, U(e.label), 1), F("div", Cr, U(e.value), 1)]))), 128))])) : R("", !0),
						v.value.ltxDirector.globalPrompt ? (V(), K("div", wr, [t[9] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#66BB6A",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Global Prompt ", -1), F("div", {
							title: q(_)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[0] ||= (e) => j(v.value.ltxDirector.globalPrompt, e.currentTarget)
						}, U(v.value.ltxDirector.globalPrompt), 9, Tr)])) : R("", !0),
						v.value.ltxDirector.segments.length ? (V(), K("div", Er, [(V(!0), K(P, null, I(v.value.ltxDirector.segments, (e) => (V(), K("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(38,198,218,0.30)",
								"border-radius": "6px",
								background: "rgba(38,198,218,0.075)",
								padding: "10px"
							}
						}, [F("div", Dr, [F("div", Or, U(e.label), 1), F("div", kr, [e.inLabel ? (V(), K("span", Ar, " in " + U(e.inLabel), 1)) : R("", !0), e.outLabel ? (V(), K("span", jr, " out " + U(e.outLabel), 1)) : R("", !0)])]), F("div", Mr, [e.filename ? (V(), ue(ar, {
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
						}, null, 8, ["input-file"])) : R("", !0), F("div", Nr, [e.prompt ? (V(), K("div", {
							key: 0,
							title: q(_)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: (t) => j(e.prompt, t.currentTarget)
						}, U(e.prompt), 9, Pr)) : R("", !0), e.filename || e.type ? (V(), K("div", Fr, [e.type ? (V(), K("span", Ir, U(e.type), 1)) : R("", !0), e.filename ? (V(), K("span", Lr, U(e.filename), 1)) : R("", !0)])) : R("", !0)])])]))), 128))])) : R("", !0)
					], 4)) : R("", !0),
					v.value.ideogram ? (V(), K("div", {
						key: 1,
						style: W(m("#FFB300", {
							emphasis: !0,
							startAlpha: .15,
							endAlpha: .08
						}))
					}, [
						F("div", Rr, [F("div", zr, U(v.value.ideogram.title || "Ideogram 4"), 1), t[10] ||= F("span", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "#FFCA28",
							background: "rgba(255,179,0,0.14)",
							border: "1px solid rgba(255,179,0,0.32)",
							"border-radius": "999px",
							padding: "2px 8px"
						} }, " Prompt JSON ", -1)]),
						v.value.ideogram.fields.length ? (V(), K("div", Br, [(V(!0), K(P, null, I(v.value.ideogram.fields, (e) => (V(), K("div", {
							key: `ideogram-field-${e.label}`,
							style: {
								border: "1px solid rgba(255,255,255,0.10)",
								"border-radius": "6px",
								background: "rgba(255,255,255,0.045)",
								padding: "7px 8px",
								"min-width": "0"
							}
						}, [F("div", Vr, U(e.label), 1), F("div", Hr, U(e.value), 1)]))), 128))])) : R("", !0),
						v.value.ideogram.highLevelDescription ? (V(), K("div", Ur, [t[11] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#81C784",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " High Level Description ", -1), F("div", {
							title: q(_)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[1] ||= (e) => j(v.value.ideogram.highLevelDescription, e.currentTarget)
						}, U(v.value.ideogram.highLevelDescription), 9, Wr)])) : R("", !0),
						v.value.ideogram.background ? (V(), K("div", Gr, [t[12] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "800",
							color: "#64B5F6",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px",
							"margin-bottom": "6px"
						} }, " Background ", -1), F("div", {
							title: q(_)("action.clickToCopy", "Click to copy"),
							style: {
								"font-size": "12px",
								color: "var(--fg-color,#eee)",
								"line-height": "1.45",
								"white-space": "pre-wrap",
								"word-break": "break-word",
								cursor: "pointer"
							},
							onClick: t[2] ||= (e) => j(v.value.ideogram.background, e.currentTarget)
						}, U(v.value.ideogram.background), 9, Kr)])) : R("", !0),
						v.value.ideogram.elements.length ? (V(), K("div", qr, [(V(!0), K(P, null, I(v.value.ideogram.elements, (e) => (V(), K("div", {
							key: e.key,
							style: {
								border: "1px solid rgba(255,179,0,0.30)",
								"border-radius": "6px",
								background: "rgba(255,179,0,0.075)",
								padding: "10px"
							}
						}, [
							F("div", Jr, [F("div", Yr, U(e.label), 1), e.bbox ? (V(), K("span", Xr, " bbox " + U(e.bbox), 1)) : R("", !0)]),
							e.description ? (V(), K("div", {
								key: 0,
								title: q(_)("action.clickToCopy", "Click to copy"),
								style: {
									"font-size": "12px",
									color: "var(--fg-color,#eee)",
									"line-height": "1.45",
									"white-space": "pre-wrap",
									"word-break": "break-word",
									cursor: "pointer"
								},
								onClick: (t) => j(e.description, t.currentTarget)
							}, U(e.description), 9, Zr)) : R("", !0),
							e.palette.length ? (V(), K("div", Qr, [(V(!0), K(P, null, I(e.palette, (t) => (V(), K("span", {
								key: `${e.key}-${t}`,
								title: t,
								style: W({
									width: "18px",
									height: "18px",
									borderRadius: "4px",
									border: "1px solid rgba(255,255,255,0.28)",
									background: t
								}),
								onClick: (e) => j(t, e.currentTarget)
							}, null, 12, $r))), 128))])) : R("", !0)
						]))), 128))])) : R("", !0),
						F("details", ei, [t[13] ||= F("summary", { style: {
							cursor: "pointer",
							padding: "8px 10px",
							"font-size": "10px",
							"font-weight": "800",
							color: "#FFCA28",
							"text-transform": "uppercase",
							"letter-spacing": "0.45px"
						} }, " JSON sent to text encoder ", -1), F("pre", {
							title: q(_)("action.clickToCopy", "Click to copy"),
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
							onClick: t[3] ||= (e) => j(v.value.ideogram.json, e.currentTarget)
						}, U(v.value.ideogram.json), 9, ti)])
					], 4)) : R("", !0),
					!v.value.ltxDirector && !v.value.ideogram && v.value.promptTabs.length ? (V(), K("div", {
						key: 2,
						style: W(m("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [
						F("div", ni, U(q(_)("sidebar.generation.promptPipeline", "Prompt Pipeline ({count} variants)", { count: v.value.promptTabs.length })), 1),
						F("div", ri, [(V(!0), K(P, null, I(v.value.promptTabs, (e, t) => (V(), ue(r, {
							key: e.label,
							type: "button",
							severity: "secondary",
							text: "",
							rounded: "",
							style: W({
								appearance: "none",
								border: n.value === t ? "1px solid #4CAF50" : "1px solid var(--border-color, rgba(255,255,255,0.12))",
								borderRadius: "999px",
								background: n.value === t ? "#4CAF5033" : "rgba(127,127,127,0.12)",
								color: n.value === t ? "#4CAF50" : "var(--fg-color, #ddd)",
								fontSize: "11px",
								padding: "4px 10px",
								cursor: "pointer",
								fontWeight: n.value === t ? "700" : "500",
								boxShadow: n.value === t ? "0 0 0 1px #4CAF5055 inset" : "none"
							}),
							onClick: (e) => n.value = t
						}, {
							default: z(() => [G(U(e.label), 1)]),
							_: 2
						}, 1032, ["style", "onClick"]))), 128))]),
						(V(!0), K(P, null, I(v.value.promptTabs, (e, t) => ce((V(), K("div", {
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
							F("div", ii, U(q(_)("sidebar.generation.positive", "POSITIVE")), 1),
							F("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => j(e.positive, t.currentTarget)
							}, U(e.positive), 9, ai),
							e.negative ? (V(), K(P, { key: 0 }, [F("div", oi, U(q(_)("sidebar.generation.negative", "NEGATIVE")), 1), F("div", {
								style: {
									"font-size": "12px",
									color: "var(--fg-color, #ddd)",
									"white-space": "pre-wrap",
									"line-height": "1.35",
									cursor: "pointer"
								},
								onClick: (t) => j(e.negative, t.currentTarget)
							}, U(e.negative), 9, si)], 64)) : R("", !0)
						])), [[ge, n.value === t]])), 128))
					], 4)) : !v.value.ltxDirector && !v.value.ideogram && v.value.positivePrompt ? (V(), K("div", {
						key: 3,
						style: W(m("#4CAF50", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", ci, [F("span", null, U(q(_)("sidebar.generation.positivePrompt", "Positive Prompt")), 1), v.value.positivePromptOverride ? (V(), K("span", {
						key: 0,
						style: W(g()),
						title: q(_)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, U(q(_)("sidebar.generation.override", "override")), 13, li)) : R("", !0)]), F("div", {
						title: q(_)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[4] ||= (e) => j(v.value.positivePrompt, e.currentTarget)
					}, U(v.value.positivePrompt), 9, ui)], 4)) : R("", !0),
					!v.value.ltxDirector && !v.value.ideogram && !v.value.promptTabs.length && v.value.negativePrompt ? (V(), K("div", {
						key: 4,
						style: W(m("#F44336", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", di, [F("span", null, U(q(_)("sidebar.generation.negativePrompt", "Negative Prompt")), 1), v.value.negativePromptOverride ? (V(), K("span", {
						key: 0,
						style: W(g()),
						title: q(_)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
					}, U(q(_)("sidebar.generation.override", "override")), 13, fi)) : R("", !0)]), F("div", {
						title: q(_)("action.clickToCopy", "Click to copy"),
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.9))",
							"line-height": "1.5",
							"white-space": "pre-wrap",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: t[5] ||= (e) => j(v.value.negativePrompt, e.currentTarget)
					}, U(v.value.negativePrompt), 9, pi)], 4)) : R("", !0)
				], 64)) : R("", !0),
				b.value ? (V(), K("div", {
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
					class: _e({ "mjr-ai-disabled-block": !y.value })
				}, [
					v.value.showAlignment ? (V(), K(P, { key: 0 }, [
						F("div", mi, [F("span", { title: q(_)("sidebar.generation.promptAlignmentTooltip", "How closely the generated image matches the prompt (SigLIP2 score)") }, U(q(_)("sidebar.generation.promptAlignment", "Prompt Alignment")), 9, hi)]),
						F("div", gi, [
							F("div", _i, [F("div", { style: W({
								height: "100%",
								width: u.value.fillWidth,
								background: u.value.fillColor,
								borderRadius: "4px",
								transition: "width 0.6s ease, background 0.4s ease"
							}) }, null, 4)]),
							F("span", { style: W({
								fontSize: "13px",
								fontWeight: "700",
								color: u.value.scoreColor,
								minWidth: "60px",
								textAlign: "right",
								fontFamily: "'Consolas', 'Monaco', monospace"
							}) }, U(u.value.scoreText), 5),
							F("span", { style: W({
								fontSize: "9px",
								fontWeight: "700",
								padding: "2px 6px",
								borderRadius: "3px",
								background: u.value.qualityBackground,
								color: u.value.qualityColor,
								textTransform: "uppercase",
								letterSpacing: "0.5px"
							}) }, U(u.value.qualityText), 5)
						]),
						u.value.aiStatusVisible ? (V(), K("div", vi, U(u.value.aiStatusText), 1)) : R("", !0)
					], 64)) : R("", !0),
					F("div", yi, [F("span", { title: q(_)("sidebar.generation.aiCaptionTooltip", "AI caption generated by Florence-2") }, U(v.value.captionLabel), 9, bi), F("div", xi, [L(r, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !S.value || l.value,
						style: W([{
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
						onClick: me(se, ["stop"])
					}, {
						default: z(() => [G(U(c.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"]), L(r, {
						type: "button",
						class: "mjr-ai-control",
						severity: "secondary",
						text: "",
						disabled: !C.value,
						style: W([{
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
						onClick: me(le, ["stop"])
					}, {
						default: z(() => [G(U(s.value), 1)]),
						_: 1
					}, 8, ["disabled", "style"])])]),
					F("div", {
						title: y.value ? q(_)("sidebar.generation.copyCaptionTooltip", "Click to copy caption") : q(_)("sidebar.generation.aiCaptionDisabled", "AI caption controls are disabled"),
						style: W({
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
						onClick: le
					}, U(x.value), 13, Si)
				], 2)) : R("", !0),
				w.value.length ? (V(), K("div", {
					key: 6,
					style: W(m("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [F("div", Ci, U(q(_)("sidebar.generation.models", "Models")), 1), F("div", wi, [(V(!0), K(P, null, I(w.value, (e) => (V(), K("div", {
					key: `models-top-${e.key}`,
					style: W(O(ne(e), !0))
				}, [
					F("div", { style: W({
						fontSize: "10px",
						fontWeight: "800",
						color: ne(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, U(e.label), 5),
					(V(!0), K(P, null, I(e.modelFields, (t) => (V(), K("div", {
						key: `model-top-${e.key}-${t.label}`,
						style: {
							display: "flex",
							"flex-direction": "column",
							gap: "3px",
							"min-width": "0"
						}
					}, [F("span", Ti, U(t.label), 1), F("span", {
						style: {
							"font-size": "12px",
							color: "var(--fg-color, rgba(255,255,255,0.96))",
							"line-height": "1.35",
							"word-break": "break-word",
							cursor: "pointer"
						},
						onClick: (e) => j(t.value, e.currentTarget)
					}, U(t.value || "-"), 9, Ei)]))), 128)),
					e.loras.length ? (V(), K("div", Di, [t[14] ||= F("span", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.58)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "LoRA", -1), (V(!0), K(P, null, I(e.loras, (t, n) => (V(), K("span", {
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
						onClick: (e) => j(t, e.currentTarget)
					}, U(t), 9, Oi))), 128))])) : R("", !0)
				], 4))), 128))])], 4)) : R("", !0),
				v.value.lyrics ? (V(), K("div", {
					key: 7,
					style: W(m("#00BCD4", { emphasis: !1 }))
				}, [F("div", ki, [F("span", null, U(q(_)("sidebar.generation.lyrics", "Lyrics")), 1)]), F("div", Ai, U(v.value.lyrics), 1)], 4)) : R("", !0),
				v.value.branchCards.length ? (V(), K(P, { key: 8 }, [
					R("", !0),
					T.value.length ? (V(), K("div", {
						key: 1,
						style: W(m("#FF9800", {
							emphasis: !0,
							startAlpha: .16,
							endAlpha: .1
						}))
					}, [F("div", ji, U(q(_)("sidebar.generation.sampling", "Sampling")), 1), F("div", Mi, [(V(!0), K(P, null, I(T.value, (e) => (V(), K("div", {
						key: `sampling-${e.key}`,
						style: W(O(k(e), !0))
					}, [F("div", { style: W({
						fontSize: "10px",
						fontWeight: "800",
						color: k(e),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, U(e.label), 5), (V(!0), K(P, null, I(e.samplingFields, (t) => (V(), K("div", {
						key: `sampling-row-${e.key}-${t.label}`,
						style: {
							display: "grid",
							"grid-template-columns": "minmax(48px,0.8fr) minmax(0,1fr)",
							gap: "8px",
							"font-size": "11px",
							color: "rgba(255,255,255,0.72)",
							"align-items": "start"
						}
					}, [F("span", null, U(t.label), 1), F("span", {
						style: {
							color: "var(--fg-color, #ddd)",
							"word-break": "break-word",
							"text-align": "right",
							cursor: "pointer"
						},
						onClick: (e) => j(t.value, e.currentTarget)
					}, U(t.value), 9, Ni)]))), 128))], 4))), 128))])], 4)) : R("", !0),
					R("", !0)
				], 64)) : v.value.modelGroups.length ? (V(), K("div", {
					key: 9,
					style: W(m("#9C27B0", {
						emphasis: !0,
						startAlpha: .18,
						endAlpha: .1
					}))
				}, [F("div", Pi, U(q(_)("sidebar.generation.models", "Models")), 1), F("div", Fi, [(V(!0), K(P, null, I(v.value.modelGroups, (e) => (V(), K("div", {
					key: `model-group-${e.key}`,
					style: W(O(ae(e.key), !0))
				}, [
					F("div", Ii, [F("div", { style: W({
						fontSize: "10px",
						fontWeight: "800",
						color: ae(e.key),
						letterSpacing: "0.6px",
						textTransform: "uppercase"
					}) }, U(e.label), 5), F("span", { style: W({
						fontSize: "9px",
						fontWeight: "700",
						color: "#fff",
						background: p(ae(e.key), .22),
						border: `1px solid ${p(ae(e.key), .48)}`,
						borderRadius: "999px",
						padding: "2px 8px",
						letterSpacing: "0.4px",
						textTransform: "uppercase"
					}) }, U(e.loras?.length || 0) + " LoRA ", 5)]),
					F("div", Li, [t[15] ||= F("div", { style: {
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
						onClick: (t) => j(e.model, t.currentTarget)
					}, U(e.model || "-"), 9, Ri)]),
					e.loras?.length ? (V(), K("div", zi, [F("div", Bi, U(q(_)("sidebar.generation.loraStack", "LoRA Stack")), 1), F("div", Vi, [(V(!0), K(P, null, I(e.loras, (t, n) => (V(), K("div", {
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
						onClick: (e) => j(t, e.currentTarget)
					}, U(t), 9, Hi))), 128))])])) : R("", !0)
				], 4))), 128))])], 4)) : R("", !0),
				(V(!0), K(P, null, I(ee.value, (e) => (V(), K("div", {
					key: e.key,
					style: W(m(e.accent, { emphasis: e.emphasis }))
				}, [F("div", { style: W({
					fontSize: "11px",
					fontWeight: "600",
					color: e.accent,
					textTransform: "uppercase",
					letterSpacing: "0.5px",
					marginBottom: "10px"
				}) }, U(e.title), 5), F("div", Ui, [(V(!0), K(P, null, I(e.fields, (t) => (V(), K(P, { key: `${e.key}-${t.label}` }, [F("div", {
					title: t.label,
					style: {
						"font-size": "11px",
						color: "var(--mjr-muted, rgba(127,127,127,0.9))",
						"font-weight": "500",
						display: "flex",
						"align-items": "center",
						gap: "6px"
					}
				}, [F("span", null, U(t.label) + ":", 1), t.override ? (V(), K("span", {
					key: 0,
					style: W(g()),
					title: q(_)("sidebar.generation.overrideTooltip", "This field was forced by Majoor Gen Info Override")
				}, U(q(_)("sidebar.generation.override", "override")), 13, Gi)) : R("", !0)], 8, Wi), F("div", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.95))",
						"word-break": "break-word",
						"white-space": "pre-wrap",
						cursor: "pointer"
					},
					onClick: (e) => j(t.value, e.currentTarget)
				}, U(t.value), 9, Ki)], 64))), 128))])], 4))), 128)),
				v.value.notesFields.length ? (V(), K("div", {
					key: 10,
					style: W(m("#4CAF50", { emphasis: !1 }))
				}, [F("div", qi, U(q(_)("sidebar.generation.notes", "Notes")), 1), (V(!0), K(P, null, I(v.value.notesFields, (e) => (V(), K("div", {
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
					onClick: (t) => j(e.value, t.currentTarget)
				}, U(e.value), 9, Ji))), 128))], 4)) : R("", !0),
				v.value.moduleBlocks.length ? (V(), K("div", {
					key: 11,
					style: W(m("#26C6DA", {
						emphasis: !0,
						startAlpha: .14,
						endAlpha: .08
					}))
				}, [F("div", Yi, U(q(_)("sidebar.generation.modules", "Modules")), 1), F("div", Xi, [(V(!0), K(P, null, I(v.value.moduleBlocks, (e) => (V(), K("div", {
					key: `module-${e.key}-${e.title}`,
					style: W(O(e.accent, !1))
				}, [F("div", { style: W({
					fontSize: "10px",
					fontWeight: "800",
					color: e.accent,
					letterSpacing: "0.6px",
					textTransform: "uppercase"
				}) }, U(e.title), 5), (V(!0), K(P, null, I(e.fields, (t) => (V(), K("div", {
					key: `module-${e.key}-${t.label}`,
					style: {
						display: "flex",
						"flex-direction": "column",
						gap: "3px",
						"min-width": "0"
					}
				}, [F("span", Zi, U(t.label), 1), F("span", {
					title: `${t.label}: ${t.value}`,
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.35",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: (e) => j(t.value, e.currentTarget)
				}, U(t.value), 9, Qi)]))), 128))], 4))), 128))])], 4)) : R("", !0),
				v.value.ttsInstruction ? (V(), K("div", {
					key: 12,
					style: W(m("#26A69A", { emphasis: !1 }))
				}, [F("div", $i, [F("span", null, U(q(_)("sidebar.generation.ttsInstruction", "TTS Instruction")), 1)]), F("div", {
					title: q(_)("action.clickToCopy", "Click to copy"),
					style: {
						"font-size": "12px",
						color: "var(--fg-color, rgba(255,255,255,0.9))",
						"line-height": "1.5",
						"white-space": "pre-wrap",
						"word-break": "break-word",
						cursor: "pointer"
					},
					onClick: t[6] ||= (e) => j(v.value.ttsInstruction, e.currentTarget)
				}, U(v.value.ttsInstruction), 9, ea)], 4)) : R("", !0),
				v.value.seed !== null && v.value.seed !== void 0 && v.value.seed !== "" ? (V(), K("div", {
					key: 13,
					style: W(h())
				}, [F("div", ta, U(q(_)("sidebar.generation.seed", "SEED")), 1), F("div", {
					title: q(_)("sidebar.generation.copySeedTooltip", "Click to copy seed: {seed}", { seed: v.value.seed }),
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
					onClick: t[7] ||= (e) => j(v.value.seed, e.currentTarget, "rgba(76, 175, 80, 0.4)")
				}, U(v.value.seed), 9, na)], 4)) : R("", !0),
				v.value.inputFiles.length ? (V(), K("div", {
					key: 14,
					style: W(m("#4CAF50", {
						emphasis: !0,
						startAlpha: .16,
						endAlpha: .1
					}))
				}, [F("div", {
					title: q(_)("tooltip.generationInputs", "Input files used in generation"),
					style: {
						"font-size": "11px",
						"font-weight": "600",
						color: "#4CAF50",
						"text-transform": "uppercase",
						"letter-spacing": "0.5px",
						"margin-bottom": "8px"
					}
				}, U(q(_)("sidebar.generation.sourceFiles", "Source Files")), 9, ra), F("div", ia, [(V(!0), K(P, null, I(v.value.inputFiles, (e) => (V(), ue(ar, {
					key: e.id,
					"input-file": e
				}, null, 8, ["input-file"]))), 128))])], 4)) : R("", !0)
			]));
		};
	}
}), oa = {
	key: 0,
	class: "mjr-sidebar-section",
	style: {
		background: "var(--comfy-menu-bg, rgba(0,0,0,0.2))",
		border: "1px solid var(--border-color, rgba(255,255,255,0.14))",
		"border-radius": "8px",
		padding: "12px",
		"min-width": "300px"
	}
}, sa = { style: { "margin-bottom": "12px" } }, ca = { style: {
	"font-size": "16px",
	"font-weight": "800",
	color: "rgba(255,255,255,0.94)",
	"line-height": "1.25",
	overflow: "hidden",
	"text-overflow": "ellipsis"
} }, la = ["title"], ua = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "6px",
		"margin-top": "8px",
		"min-width": "0"
	},
	"aria-label": "Workflow metadata badges"
}, da = ["title"], fa = { style: {
	overflow: "hidden",
	"text-overflow": "ellipsis",
	"white-space": "nowrap"
} }, pa = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "8px",
	"margin-bottom": "10px"
} }, ma = { style: {
	padding: "4px 9px",
	"border-radius": "999px",
	background: "rgba(33,150,243,0.14)",
	border: "1px solid rgba(33,150,243,0.30)",
	"font-size": "11px",
	"font-weight": "700",
	color: "#90CAF9",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, ha = {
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
}, ga = { style: {
	display: "grid",
	"grid-template-columns": "repeat(2, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, _a = {
	key: 0,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, va = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, ya = {
	key: 1,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ba = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, xa = {
	key: 2,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, Sa = { style: {
	"font-size": "13px",
	"font-weight": "750",
	color: "rgba(255,255,255,0.92)",
	"margin-top": "3px"
} }, Ca = {
	key: 3,
	style: {
		padding: "8px 10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.04)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, wa = { style: {
	"font-size": "12px",
	"font-weight": "650",
	color: "rgba(255,255,255,0.84)",
	"margin-top": "3px"
} }, Ta = {
	key: 0,
	style: {
		"font-size": "11px",
		color: "rgba(255,255,255,0.54)",
		"margin-top": "2px"
	}
}, Ea = {
	key: 0,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(244,67,54,0.08)",
		border: "1px solid rgba(244,67,54,0.25)"
	}
}, Da = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, Oa = {
	key: 1,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.035)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, ka = {
	key: 0,
	style: {
		"font-size": "12px",
		"line-height": "1.45",
		color: "rgba(255,255,255,0.82)",
		"white-space": "pre-wrap"
	}
}, Aa = { class: "mjr-workflow-actions" }, ja = {
	key: 2,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(76,175,80,0.07)",
		border: "1px solid rgba(76,175,80,0.22)"
	}
}, Ma = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "8px",
	"margin-bottom": "7px"
} }, Na = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.62)"
} }, Pa = {
	key: 0,
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "6px"
	}
}, Fa = {
	key: 0,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, Ia = {
	key: 1,
	style: {
		display: "flex",
		"flex-wrap": "wrap",
		gap: "5px"
	}
}, La = {
	key: 1,
	style: {
		"font-size": "12px",
		color: "rgba(255,255,255,0.78)"
	}
}, Ra = {
	key: 2,
	style: {
		"margin-top": "7px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.58)"
	}
}, za = {
	key: 3,
	style: {
		"margin-top": "8px",
		"font-size": "11px",
		color: "rgba(255,255,255,0.62)"
	}
}, Ba = { key: 0 }, Va = { style: {
	display: "grid",
	"grid-template-columns": "repeat(3, minmax(0, 1fr))",
	gap: "8px",
	"margin-bottom": "12px"
} }, Ha = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Ua = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Wa = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, Ga = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Ka = { style: {
	padding: "8px 10px",
	"border-radius": "10px",
	background: "rgba(255,255,255,0.04)",
	border: "1px solid rgba(255,255,255,0.10)"
} }, qa = { style: {
	"font-size": "18px",
	"font-weight": "700",
	color: "rgba(255,255,255,0.94)",
	"margin-top": "2px"
} }, Ja = {
	key: 3,
	style: {
		"margin-bottom": "12px",
		padding: "10px",
		"border-radius": "10px",
		background: "rgba(255,255,255,0.03)",
		border: "1px solid rgba(255,255,255,0.10)"
	}
}, Ya = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-bottom": "8px",
	"min-width": "0"
} }, Xa = { style: {
	"min-width": "0",
	flex: "1 1 auto"
} }, Za = ["title"], Qa = ["title"], $a = { style: {
	display: "flex",
	gap: "8px",
	"align-items": "center"
} }, eo = ["placeholder"], to = {
	key: 4,
	class: "mjr-workflow-tree-wrap"
}, no = { class: "mjr-workflow-tree-node" }, ro = { class: "mjr-workflow-tree-node-name" }, io = {
	key: 0,
	class: "mjr-workflow-tree-node-type"
}, ao = { class: "mjr-menu-item-hint" }, oo = {
	key: 0,
	class: "mjr-section-hint"
}, so = { style: {
	display: "flex",
	"align-items": "center",
	"justify-content": "space-between",
	gap: "10px",
	"margin-top": "8px"
} }, co = { style: {
	display: "flex",
	"flex-wrap": "wrap",
	gap: "6px",
	"align-items": "center"
} }, lo = {
	key: 5,
	style: {
		display: "grid",
		"grid-template-columns": "repeat(auto-fit, minmax(180px, 1fr))",
		gap: "8px",
		"align-items": "stretch",
		"margin-top": "10px",
		"margin-bottom": "10px"
	}
}, uo = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "2px",
	"min-width": "0"
} }, fo = { style: {
	"font-size": "13px",
	"font-weight": "600"
} }, po = { style: {
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, mo = { style: {
	display: "flex",
	gap: "10px",
	"align-items": "stretch",
	"margin-top": "10px"
} }, ho = { style: {
	display: "flex",
	"justify-content": "space-between",
	"align-items": "center",
	gap: "10px",
	"margin-top": "8px",
	"font-size": "11px",
	color: "rgba(255,255,255,0.58)"
} }, go = ["open"], _o = { style: {
	background: "rgba(0,0,0,0.5)",
	padding: "10px",
	"border-radius": "6px",
	"font-size": "11px",
	overflow: "auto",
	"max-height": "180px",
	margin: "10px 0 0 0",
	color: "#90CAF9",
	"font-family": "'Consolas', 'Monaco', monospace"
} }, vo = 1, yo = 8, bo = 250, xo = /* @__PURE__ */ pe({
	__name: "SidebarWorkflowSection",
	props: { asset: {} },
	setup(e) {
		let r = e, i = Object.freeze({
			nodeColors: !0,
			showLinks: !0,
			showGroups: !0,
			renderBypassState: !0,
			renderErrorState: !0,
			showViewport: !0,
			showNodeLabels: !1,
			size: "comfortable"
		}), a = Object.freeze({
			zoom: 1,
			centerX: null,
			centerY: null,
			hoveredNodeId: null
		}), c = Object.freeze([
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
		]), l = J(null), d = J(""), f = J(!1), p = J(!1), h = J(null), v = J(!1), x = J(null), C = J([]), w = J(null), ee = J(!1), te = J(!1), D = J(ve()), O = J({ ...a }), re = J("crosshair"), A = J(""), ie = null, j = null, M = null;
		function N(e, t, n) {
			let r = Number(e);
			return Number.isFinite(r) ? Math.max(t, Math.min(n, r)) : t;
		}
		function oe(e) {
			e && typeof e == "object" && (O.value = {
				...O.value,
				zoom: N(e.zoom ?? O.value.zoom, vo, yo),
				centerX: Number.isFinite(Number(e.centerX)) ? Number(e.centerX) : null,
				centerY: Number.isFinite(Number(e.centerY)) ? Number(e.centerY) : null
			});
		}
		function se() {
			O.value = { ...a }, A.value = "";
		}
		function le(e) {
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
		function me(e) {
			let t = le(e), n = e?.workflow || e?.Workflow || e?.comfy_workflow || t?.workflow || t?.Workflow || t?.comfy_workflow || null;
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
		function ge(e) {
			let t = le(e), n = e?.prompt || e?.Prompt || t?.prompt || t?.Prompt || null;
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
		function ve() {
			try {
				let e = ne?.()?.workflowMinimap;
				if (e && typeof e == "object") return {
					...i,
					...e
				};
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = localStorage?.getItem?.(n);
				if (!e) return { ...i };
				let t = JSON.parse(e);
				if (!t || typeof t != "object") return { ...i };
				let r = {
					...i,
					...t
				};
				try {
					let e = ne();
					e.workflowMinimap = {
						...e.workflowMinimap,
						...r
					}, E(e), localStorage?.removeItem?.(n);
				} catch (e) {
					console.debug?.(e);
				}
				return r;
			} catch {
				return { ...i };
			}
		}
		function be(e) {
			try {
				let t = ne();
				t.workflowMinimap = {
					...t.workflowMinimap,
					...e
				}, E(t);
			} catch (e) {
				console.debug?.(e);
			}
		}
		let Y = B(() => {
			let e = me(r.asset) || me(h.value), t = ge(r.asset) || ge(h.value);
			return !e && !t ? null : e || k(t);
		}), xe = B(() => String(r.asset?.filepath || r.asset?.path || r.asset?.file_info?.filepath || "").trim()), Se = B(() => {
			if (xe.value.toLowerCase().endsWith(".json")) return !0;
			let e = String(r.asset?.kind || "").trim().toLowerCase(), t = String(r.asset?.source || "").trim().toLowerCase();
			return e === "workflow" || t === "workflow";
		}), Ce = B(() => String(r.asset?.display_name || r.asset?.name || r.asset?.filename || r.asset?.title || "Workflow").trim()), we = B(() => String(r.asset?.task || r.asset?.workflow_task || "").trim()), Te = B(() => String(r.asset?.model_family || r.asset?.workflow_model_family || "").trim()), Ee = B(() => String(r.asset?.provider || r.asset?.workflow_provider || "").trim()), De = B(() => String(r.asset?.runs_on || r.asset?.runsOn || "").trim().toLowerCase()), Oe = B(() => {
			let e = De.value, t = Ee.value;
			return e === "api" && t ? `API · ${t}` : e ? t && t.toLowerCase() !== e ? `${e} · ${t}` : e : t;
		}), ke = B(() => String(r.asset?.notes || "").trim()), Ae = B(() => [
			r.asset?.detected_task ? `detected: ${r.asset.detected_task}` : "",
			r.asset?.detected_model_family ? r.asset.detected_model_family : "",
			r.asset?.detected_provider ? r.asset.detected_provider : ""
		].filter(Boolean).join(" · ")), je = B(() => qe(r.asset?.missing_nodes || r.asset?.missingNodes)), Me = B(() => qe(r.asset?.missing_models || r.asset?.missingModels)), Ne = B(() => qe(r.asset?.tags || r.asset?.workflow_tags || r.asset?.tags_json)), Pe = B(() => Ne.value.slice(0, 3)), Fe = B(() => Math.max(0, Ne.value.length - Pe.value.length)), Ie = B(() => qe(x.value?.missing_nodes)), Le = B(() => qe(x.value?.missing_models)), Re = B(() => qe(x.value?.warnings)), ze = B(() => {
			let e = x.value;
			return e ? `${Number(e.node_count || 0)} nodes | ${Number(e.subgraph_count || 0)} subgraphs | ${Array.isArray(e.required_nodes) ? e.required_nodes.length : 0} node types` : "";
		}), Be = B(() => {
			let e = C.value?.[0];
			return e ? String(e.filename || "").replace(/\.json$/i, "") : "";
		}), Ve = B(() => {
			let e = w.value;
			return e ? `${Number(e.changed?.length || 0)} changed | ${Number(e.added?.length || 0)} added | ${Number(e.removed?.length || 0)} removed` : "";
		}), He = B(() => {
			let e = Number(r.asset?.usage_count || r.asset?.usageCount || 0);
			return !Number.isFinite(e) || e <= 0 ? "" : `${Math.floor(e)} use${e === 1 ? "" : "s"}`;
		}), Ue = B(() => Je(r.asset?.last_loaded_at || r.asset?.lastLoadedAt)), We = B(() => Je(r.asset?.mtime || r.asset?.modified_at || r.asset?.updated_at)), Ge = B(() => {
			let e = [];
			r.asset?.favorite && e.push({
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
		function Ke(e) {
			let t = "display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:750;line-height:1.1;overflow:hidden";
			return e === "favorite" ? `${t};background:rgba(255,193,7,0.15);border:1px solid rgba(255,193,7,0.34);color:#ffe082` : e === "usage" ? `${t};background:rgba(33,150,243,0.14);border:1px solid rgba(33,150,243,0.30);color:#90caf9` : e === "loaded" ? `${t};background:rgba(76,175,80,0.13);border:1px solid rgba(76,175,80,0.28);color:#a5d6a7` : `${t};background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);color:rgba(255,255,255,0.82)`;
		}
		function qe(e) {
			if (Array.isArray(e)) return e.map((e) => String(e || "").trim()).filter(Boolean);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return qe(e);
				} catch {
					return t.split(/[,\n]/).map((e) => e.trim()).filter(Boolean);
				}
			}
			return [];
		}
		function Je(e) {
			let t = Number(e);
			if (!Number.isFinite(t) || t <= 0) return "";
			let n = t > 1e10 ? t : t * 1e3;
			try {
				return new Date(n).toLocaleString();
			} catch {
				return "";
			}
		}
		async function X() {
			if (Y.value) return;
			let e = xe.value;
			if (e && !p.value) {
				p.value = !0;
				try {
					let t = await m(e, { timeoutMs: 25e3 });
					if (!t?.ok) return;
					let n = t?.data?.workflow || t?.workflow || null, r = t?.data?.prompt || t?.prompt || null;
					if (!n && !r) return;
					h.value = {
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
		let Ye = B(() => r.asset?.has_generation_data ? "Complete" : "Partial"), Xe = B(() => Y.value ? JSON.stringify(Y.value, null, 2) : ""), Ze = B(() => String(r.asset?.category || r.asset?.subfolder || r.asset?.folder || "").trim().replace(/^\/+|\/+$/g, "")), Qe = B(() => Ze.value ? Ze.value.split(/[\\/]+/).filter(Boolean) : []), $e = B(() => Qe.value.at(-1) || Ze.value || "Root"), et = B(() => Qe.value.slice(-1));
		function Z(e, t) {
			let n = e?.id ?? e?.key ?? t + 1;
			return String(e?.title || e?._meta?.title || e?.type || e?.class_type || e?.name || `Node ${n}`);
		}
		function tt(e) {
			return String(e?.type || e?.class_type || e?.name || "").trim();
		}
		function nt() {
			d.value = Ze.value;
		}
		async function rt() {
			if (!Se.value) return;
			let e = String(r.asset?.filepath || r.asset?.path || r.asset?.file_info?.filepath || "").trim();
			if (!e) {
				u(_("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let t = String(d.value || "").trim();
			if (t !== Ze.value) {
				f.value = !0;
				try {
					let n = await S({
						filepath: e,
						category: t
					}, { timeoutMs: 3e4 });
					if (!n?.ok) {
						u(n?.error || _("toast.workflowMoveFailed", "Failed to move workflow."), "error");
						return;
					}
					d.value = String(n?.data?.workflow?.category || t || "").trim(), u(_("toast.workflowCategoryUpdated", "Workflow category updated"), "success", 1800);
				} catch {
					u(_("toast.workflowMoveFailed", "Failed to move workflow."), "error");
				} finally {
					f.value = !1;
				}
			}
		}
		async function it() {
			let e = xe.value;
			if (!e) {
				u(_("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let n = await y({
				filepath: e,
				limit: 12
			}, { timeoutMs: 15e3 });
			if (!n?.ok) {
				u(n?.error || _("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				return;
			}
			let i = Array.isArray(n.data) ? n.data : [];
			if (!i.length) {
				u(_("toast.workflowThumbnailNoCandidates", "No linked outputs are available for this workflow yet."), "warning", 2600);
				return;
			}
			let a = await xn({
				title: _("ctx.setWorkflowThumbnail", "Set workflow thumbnail"),
				workflow: r.asset,
				items: i
			});
			if (!a?.filepath) return;
			let o = await t({
				filepath: e,
				source_filepath: a.filepath
			}, { timeoutMs: 3e4 });
			o?.ok ? (u(_("toast.workflowUpdated", "Workflow updated"), "success", 1800), window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-thumbnail-sidebar" } }))) : u(o?.error || _("toast.workflowSaveFailed", "Failed to save workflow."), "error");
		}
		async function at() {
			if (await X(), !Y.value) u(_("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			else try {
				await T.openAssets({
					assets: [{
						...r.asset,
						workflow: Y.value,
						Workflow: Y.value
					}],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e), u(_("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			}
		}
		async function ot() {
			let e = xe.value;
			if (!e) u(_("toast.workflowMissingPath", "Workflow file path is missing."), "error");
			else {
				v.value = !0, x.value = null, C.value = [], w.value = null;
				try {
					let [t, n] = await Promise.all([o(e, { timeoutMs: 2e4 }), g(e, { timeoutMs: 15e3 })]);
					if (!t?.ok) {
						u(t?.error || _("toast.workflowLoadFailed", "Failed to load workflow."), "error");
						return;
					}
					x.value = t.data || {}, C.value = Array.isArray(n?.data?.versions) ? n.data.versions : [];
					let r = C.value[0];
					if (r?.filepath) {
						let t = await b(e, r.filepath, { timeoutMs: 15e3 });
						t?.ok && (w.value = t.data || null);
					}
				} catch (e) {
					console.debug?.(e), u(_("toast.workflowLoadFailed", "Failed to load workflow."), "error");
				} finally {
					v.value = !1;
				}
			}
		}
		let st = B(() => (Array.isArray(Y.value?.nodes) ? Y.value.nodes : []).slice(0, bo).map((e, t) => {
			let n = e?.id ?? e?.key ?? t + 1, r = tt(e);
			return {
				key: String(n),
				label: Z(e, t),
				icon: "pi pi-circle-fill",
				data: {
					id: n,
					type: r
				}
			};
		})), ct = B(() => Math.max(0, Number(lt.value.nodes || 0) - st.value.length)), lt = B(() => {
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
		}), ut = B(() => {
			let e = String(D.value?.size || "comfortable");
			return c.find((t) => t.key === e) || c[1];
		}), dt = B(() => `${ut.value.height}px`), ft = B(() => [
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
			a && a.setTransform(i, 0, 0, i, 0, 0), j = ae(e, t, {
				...D.value,
				view: O.value
			}) || null, oe(j?.resolvedView);
		}
		function pt(e) {
			s(e);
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
			A.value = n?.label || "", r !== i && (O.value = {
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
			t && (M = e.pointerId ?? 1, re.value = "grabbing", l.value?.setPointerCapture?.(M), _t(t.world), gt(e), e.preventDefault?.(), e.stopPropagation?.());
		}
		function yt(e) {
			if (M !== null && e.pointerId === M) {
				let t = ht(e);
				t && _t(t.world), e.preventDefault?.(), e.stopPropagation?.();
			} else gt(e);
		}
		function bt(e) {
			M !== null && e?.pointerId === M && (l.value?.releasePointerCapture?.(M), M = null, re.value = "crosshair"), e?.type === "pointerleave" && (A.value = "", O.value.hoveredNodeId !== null && (O.value = {
				...O.value,
				hoveredNodeId: null
			}, Q()));
		}
		function xt(e) {
			let t = ht(e), n = j?.resolvedView;
			if (!t || !n) return;
			let r = N(Number(e?.deltaY) || 0, -240, 240), i = Math.exp(-r * .0025), a = N((Number(O.value.zoom) || 1) * i, vo, yo);
			if (Math.abs(a - (Number(O.value.zoom) || 1)) < .001) {
				e.preventDefault?.(), e.stopPropagation?.();
				return;
			}
			let o = Math.max(1, Number(j?.bounds?.width || 1) / a), s = Math.max(1, Number(j?.bounds?.height || 1) / a), c = N((Number(t.world.x) - Number(n.viewMinX || 0)) / Math.max(1, Number(n.visibleW || 1)), 0, 1), l = N((Number(t.world.y) - Number(n.viewMinY || 0)) / Math.max(1, Number(n.visibleH || 1)), 0, 1);
			O.value = {
				...O.value,
				zoom: a,
				centerX: Number(t.world.x) + (.5 - c) * o,
				centerY: Number(t.world.y) + (.5 - l) * s
			}, Q(), gt(e), e.preventDefault?.(), e.stopPropagation?.();
		}
		function St(e) {
			let t = ht(e);
			se(), t && pt(t.world), Q(), e.preventDefault?.(), e.stopPropagation?.();
		}
		function Ct(e) {
			D.value = {
				...D.value,
				[e]: !D.value?.[e]
			}, be(D.value);
		}
		function wt(e) {
			c.some((t) => t.key === e) && (D.value = {
				...D.value,
				size: e
			}, be(D.value));
		}
		return de(() => {
			l.value && typeof ResizeObserver == "function" && (ie = new ResizeObserver(() => Q()), ie.observe(l.value)), nt(), X(), Q();
		}), H(Y, () => {
			se(), Q();
		}, { flush: "post" }), H(xe, () => {
			h.value = null, X();
		}, { immediate: !0 }), H(Ze, () => {
			nt();
		}), H(D, () => {
			Q();
		}, {
			deep: !0,
			flush: "post"
		}), H(ee, () => {
			Q();
		}, { flush: "post" }), he(() => {
			try {
				ie?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			ie = null, M = null;
		}), (e, t) => {
			let n = fe("MButton"), r = fe("MTree");
			return Y.value ? (V(), K("div", oa, [
				t[18] ||= F("div", { style: {
					"font-size": "13px",
					"font-weight": "600",
					color: "var(--fg-color, #eaeaea)",
					"margin-bottom": "12px",
					"text-transform": "uppercase",
					"letter-spacing": "0.5px"
				} }, " ComfyUI Workflow ", -1),
				F("div", sa, [
					F("div", ca, U(Ce.value), 1),
					xe.value ? (V(), K("div", {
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
					}, U(xe.value), 9, la)) : R("", !0),
					Ge.value.length ? (V(), K("div", ua, [(V(!0), K(P, null, I(Ge.value, (e) => (V(), K("span", {
						key: e.key,
						style: W(Ke(e.tone)),
						title: e.label
					}, [F("i", {
						class: _e(e.icon),
						style: {
							"font-size": "10px",
							flex: "0 0 auto"
						}
					}, null, 2), F("span", fa, U(e.label), 1)], 12, da))), 128))])) : R("", !0)
				]),
				F("div", pa, [F("div", ma, U(Ye.value), 1), lt.value.source ? (V(), K("div", ha, U(lt.value.source), 1)) : R("", !0)]),
				F("div", ga, [
					we.value ? (V(), K("div", _a, [t[3] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Task", -1), F("div", va, U(we.value), 1)])) : R("", !0),
					Te.value ? (V(), K("div", ya, [t[4] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Model", -1), F("div", ba, U(Te.value), 1)])) : R("", !0),
					Oe.value ? (V(), K("div", xa, [t[5] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Runs on", -1), F("div", Sa, U(Oe.value), 1)])) : R("", !0),
					He.value || We.value ? (V(), K("div", Ca, [
						t[6] ||= F("div", { style: {
							"font-size": "10px",
							"font-weight": "700",
							color: "rgba(255,255,255,0.55)",
							"text-transform": "uppercase",
							"letter-spacing": "0.4px"
						} }, "Library", -1),
						F("div", wa, U(He.value || We.value), 1),
						He.value && We.value ? (V(), K("div", Ta, U(We.value), 1)) : R("", !0)
					])) : R("", !0)
				]),
				je.value.length || Me.value.length ? (V(), K("div", Ea, [
					t[7] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#ef9a9a",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px",
						"margin-bottom": "6px"
					} }, "Missing dependencies", -1),
					je.value.length ? (V(), K("div", {
						key: 0,
						style: W({
							display: "flex",
							flexWrap: "wrap",
							gap: "5px",
							marginBottom: Me.value.length ? "7px" : "0"
						})
					}, [(V(!0), K(P, null, I(je.value, (e) => (V(), K("span", {
						key: `node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, U(e), 1))), 128))], 4)) : R("", !0),
					Me.value.length ? (V(), K("div", Da, [(V(!0), K(P, null, I(Me.value, (e) => (V(), K("span", {
						key: `model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, U(e), 1))), 128))])) : R("", !0)
				])) : R("", !0),
				ke.value || Ae.value ? (V(), K("div", Oa, [ke.value ? (V(), K("div", ka, U(ke.value), 1)) : R("", !0), Ae.value ? (V(), K("div", {
					key: 1,
					style: W({
						fontSize: "11px",
						color: "rgba(255,255,255,0.48)",
						marginTop: ke.value ? "7px" : "0"
					})
				}, U(Ae.value), 5)) : R("", !0)])) : R("", !0),
				F("div", Aa, [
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
						default: z(() => [t[8] ||= F("i", { class: "pi pi-image" }, null, -1), F("span", null, U(q(_)("ctx.setWorkflowThumbnail", "Set workflow thumbnail")), 1)]),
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
						default: z(() => [t[9] ||= F("i", { class: "pi pi-search" }, null, -1), F("span", null, U(q(_)("ctx.inspect", "Inspect")), 1)]),
						_: 1
					}),
					L(n, {
						type: "button",
						severity: "secondary",
						text: "",
						rounded: "",
						disabled: v.value,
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
						default: z(() => [F("i", { class: _e(v.value ? "pi pi-spin pi-spinner" : "pi pi-check-circle") }, null, 2), F("span", null, U(v.value ? "Checking" : "Validate"), 1)]),
						_: 1
					}, 8, ["disabled"])
				]),
				x.value ? (V(), K("div", ja, [
					F("div", Ma, [t[10] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "800",
						color: "#a5d6a7",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Workflow diagnostics", -1), F("div", Na, U(ze.value), 1)]),
					Ie.value.length || Le.value.length ? (V(), K("div", Pa, [Ie.value.length ? (V(), K("div", Fa, [(V(!0), K(P, null, I(Ie.value, (e) => (V(), K("span", {
						key: `diag-node-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(244,67,54,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffcdd2"
						}
					}, " Missing node: " + U(e), 1))), 128))])) : R("", !0), Le.value.length ? (V(), K("div", Ia, [(V(!0), K(P, null, I(Le.value, (e) => (V(), K("span", {
						key: `diag-model-${e}`,
						style: {
							padding: "3px 7px",
							"border-radius": "999px",
							background: "rgba(255,152,0,0.16)",
							"font-size": "10px",
							"font-weight": "700",
							color: "#ffe0b2"
						}
					}, " Missing model: " + U(e), 1))), 128))])) : R("", !0)])) : (V(), K("div", La, " No missing dependencies detected by the current ComfyUI runtime. ")),
					Re.value.length ? (V(), K("div", Ra, U(Re.value.join(" | ")), 1)) : R("", !0),
					Be.value || Ve.value ? (V(), K("div", za, [G(" Latest version: " + U(Be.value || "none"), 1), Ve.value ? (V(), K("span", Ba, " | Diff: " + U(Ve.value), 1)) : R("", !0)])) : R("", !0)
				])) : R("", !0),
				F("div", Va, [
					F("div", Ha, [t[11] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Nodes", -1), F("div", Ua, U(lt.value.nodes), 1)]),
					F("div", Wa, [t[12] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Links", -1), F("div", Ga, U(lt.value.links), 1)]),
					F("div", Ka, [t[13] ||= F("div", { style: {
						"font-size": "10px",
						"font-weight": "700",
						color: "rgba(255,255,255,0.55)",
						"text-transform": "uppercase",
						"letter-spacing": "0.4px"
					} }, "Groups", -1), F("div", qa, U(lt.value.groups), 1)])
				]),
				Se.value ? (V(), K("div", Ja, [F("div", Ya, [F("div", Xa, [t[14] ||= F("div", { style: {
					"font-size": "10px",
					"font-weight": "700",
					color: "rgba(255,255,255,0.55)",
					"text-transform": "uppercase",
					"letter-spacing": "0.4px"
				} }, "Category", -1), F("div", {
					title: Ze.value || "Root",
					style: {
						"font-size": "12px",
						color: "rgba(255,255,255,0.8)",
						"margin-top": "2px",
						overflow: "hidden",
						"text-overflow": "ellipsis",
						"white-space": "nowrap",
						"max-width": "100%"
					}
				}, U($e.value), 9, Za)]), et.value.length ? (V(), K("div", {
					key: 0,
					title: Ze.value,
					style: {
						display: "flex",
						"flex-wrap": "wrap",
						gap: "4px",
						"justify-content": "flex-end",
						"min-width": "0",
						"max-width": "45%"
					}
				}, [(V(!0), K(P, null, I(et.value, (e) => (V(), K("span", {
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
				}, U(e), 1))), 128))], 8, Qa)) : R("", !0)]), F("div", $a, [ce(F("input", {
					"onUpdate:modelValue": t[0] ||= (e) => d.value = e,
					type: "text",
					placeholder: q(_)("dialog.workflowCategory", "Workflow category"),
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
				}, null, 8, eo), [[ye, d.value]]), L(n, {
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: f.value,
					style: W({
						padding: "8px 12px",
						borderRadius: "8px",
						border: "1px solid rgba(255,255,255,0.12)",
						background: f.value ? "rgba(255,255,255,0.06)" : "rgba(33,150,243,0.16)",
						color: "rgba(255,255,255,0.92)",
						cursor: f.value ? "wait" : "pointer",
						fontSize: "12px",
						fontWeight: "700",
						whiteSpace: "nowrap"
					}),
					onClick: rt
				}, {
					default: z(() => [G(U(f.value ? "Saving..." : "Move"), 1)]),
					_: 1
				}, 8, ["disabled", "style"])])])) : R("", !0),
				st.value.length ? (V(), K("div", to, [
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
						default: z(({ node: e }) => [F("span", no, [
							F("span", ro, U(e.label), 1),
							e.data?.type ? (V(), K("span", io, U(e.data.type), 1)) : R("", !0),
							F("span", ao, "#" + U(e.data?.id), 1)
						])]),
						_: 1
					}, 8, ["value"]),
					ct.value ? (V(), K("div", oo, " +" + U(ct.value) + " more nodes ", 1)) : R("", !0)
				])) : R("", !0),
				F("div", so, [F("div", co, [(V(!0), K(P, null, I(q(c), (e) => (V(), ue(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					rounded: "",
					title: `${e.label} minimap`,
					style: W({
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
					default: z(() => [G(U(e.label), 1)]),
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
					title: q(_)("tooltip.minimapSettings", "Minimap settings"),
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
					onClick: t[1] ||= (e) => ee.value = !ee.value
				}, {
					default: z(() => [...t[16] ||= [F("i", { class: "pi pi-sliders-h" }, null, -1)]]),
					_: 1
				}, 8, ["title"])]),
				ee.value ? (V(), K("div", lo, [(V(!0), K(P, null, I(ft.value, (e) => (V(), ue(n, {
					key: e.key,
					type: "button",
					severity: "secondary",
					text: "",
					style: W({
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
					default: z(() => [
						F("span", { style: W({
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
							style: W({
								fontSize: "12px",
								opacity: D.value?.[e.key] ? "1" : "0"
							})
						}, null, 4)], 4),
						F("i", {
							class: _e(e.iconClass),
							style: {
								"font-size": "18px",
								opacity: "0.9",
								width: "18px"
							}
						}, null, 2),
						F("div", uo, [F("div", fo, U(e.label), 1), F("div", po, U(D.value?.[e.key] ? "On" : "Off"), 1)])
					]),
					_: 2
				}, 1032, ["style", "onClick"]))), 128))])) : R("", !0),
				F("div", mo, [F("canvas", {
					ref_key: "canvasRef",
					ref: l,
					style: W({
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
				F("div", ho, [F("span", null, U(A.value || "Click/drag to navigate | wheel to zoom"), 1), F("span", null, U(Math.round((O.value.zoom || 1) * 100)) + "% | " + U(ut.value.label), 1)]),
				F("details", {
					open: te.value,
					style: { "margin-top": "10px" },
					onToggle: t[2] ||= (e) => te.value = e.target.open
				}, [t[17] ||= F("summary", { style: {
					cursor: "pointer",
					color: "var(--mjr-muted, rgba(255,255,255,0.65))",
					"font-size": "12px",
					"user-select": "none"
				} }, " Show raw JSON ", -1), F("pre", _o, U(Xe.value), 1)], 40, go)
			])) : R("", !0);
		};
	}
}), So = [
	"aria-busy",
	"aria-disabled",
	"aria-label",
	"aria-valuenow",
	"tabindex"
], Co = /* @__PURE__ */ pe({
	__name: "RatingEditor",
	props: {
		asset: {},
		modelValue: {},
		disabled: { type: Boolean },
		size: {}
	},
	emits: ["update:modelValue", "rating-change"],
	setup(e, { emit: t }) {
		function n(e) {
			return Math.max(0, Math.min(5, Number(e) || 0));
		}
		let r = e, i = t, a = n(r.asset?.rating ?? r.modelValue), o = J(a), s = J(0), c = J(!1), l = a, d = a, f = null, p = B(() => s.value > 0 ? s.value : o.value), m = (e) => e <= p.value ? "#FFD45A" : "#555", g = (e) => e <= p.value ? "scale(1.1)" : "scale(1)", v = B(() => {
			let e = r.size;
			return typeof e == "number" ? `${Math.max(8, e)}px` : String(e || "").trim() || "16px";
		}), y = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), b = (e) => new Promise((t) => setTimeout(t, e));
		function x(e) {
			if (c.value) return;
			let t = n(e);
			l = t, d = t, t !== o.value && (o.value = t);
		}
		function S(e = null) {
			o.value = l, d = l, i("update:modelValue", l), e && u(e, "error");
		}
		async function w() {
			if (c.value) return;
			c.value = !0;
			let e = Date.now();
			try {
				let t = 0;
				for (; t < 10;) {
					if (Date.now() - e > 3e4) {
						S(_("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					t > 0 && await b(y(t)), t += 1;
					let a = n(d), s = typeof AbortController < "u" ? new AbortController() : null;
					f = s;
					let c = null;
					try {
						c = await C(r.asset, a, s ? { signal: s.signal } : {});
					} catch (e) {
						console.error("Failed to update rating:", e);
					}
					if (!c?.ok) {
						if (c?.code === "ABORTED" && d !== a) continue;
						S(c?.error || _("toast.ratingUpdateFailed", "Rating update failed"));
						break;
					}
					try {
						let e = c?.data?.asset_id ?? null;
						e != null && !h(r.asset.id) && (r.asset.id = e);
					} catch (e) {
						console.debug?.(e);
					}
					l = a, o.value = a;
					try {
						r.asset.rating = a;
					} catch (e) {
						console.debug?.(e);
					}
					if (i("update:modelValue", a), i("rating-change", {
						assetId: r.asset?.id,
						rating: a
					}), ee(se, {
						assetId: r.asset?.id == null ? "" : String(r.asset.id),
						rating: a
					}), d === a) {
						u(_("toast.ratingSetN", { n: a }), "success", 1e3);
						break;
					}
				}
				t >= 10 && S(_("toast.ratingUpdateFailed", "Rating update failed"));
			} finally {
				f = null, c.value = !1;
			}
		}
		function T(e) {
			if (r.disabled) return;
			let t = n(e);
			d = t, o.value = t, s.value = 0, i("update:modelValue", t);
			try {
				f?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			w();
		}
		function E(e) {
			T(e);
		}
		function te(e) {
			r.disabled || (s.value = e);
		}
		function D() {
			s.value = 0;
		}
		function O(e) {
			if (r.disabled) return;
			let t = null;
			switch (e.key) {
				case "ArrowRight":
				case "ArrowUp":
					e.preventDefault(), t = Math.min(5, o.value + 1);
					break;
				case "ArrowLeft":
				case "ArrowDown":
					e.preventDefault(), t = Math.max(0, o.value - 1);
					break;
				case "Home":
					e.preventDefault(), t = 0;
					break;
				case "End":
					e.preventDefault(), t = 5;
					break;
				default: e.key >= "0" && e.key <= "5" && (e.preventDefault(), t = parseInt(e.key, 10));
			}
			t !== null && t !== o.value && T(t);
		}
		return he(() => {
			try {
				f?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
		}), H(() => r.modelValue, (e) => {
			x(e);
		}), H(() => r.asset?.rating, (e) => {
			x(e);
		}), (t, n) => {
			let r = fe("MButton");
			return V(), K("div", {
				class: "mjr-rating-editor",
				style: W({
					display: "inline-flex",
					gap: "2px",
					pointerEvents: e.disabled ? "none" : "auto",
					opacity: e.disabled ? .6 : 1
				}),
				"aria-busy": c.value,
				"aria-disabled": e.disabled,
				role: "slider",
				"aria-label": q(_)("rating.label", "Rating"),
				"aria-valuemin": 0,
				"aria-valuemax": 5,
				"aria-valuenow": o.value,
				tabindex: e.disabled ? -1 : 0,
				onKeydown: O
			}, [(V(), K(P, null, I(5, (t) => L(r, {
				key: t,
				type: "button",
				class: "mjr-rating-star",
				severity: "secondary",
				text: "",
				rounded: "",
				style: W({
					color: m(t),
					transform: g(t),
					fontSize: v.value,
					background: "none",
					border: "none",
					cursor: e.disabled ? "default" : "pointer",
					padding: "0",
					transition: "all 0.15s ease"
				}),
				"aria-label": q(_)("rating.setN", { n: t }),
				"aria-pressed": t <= o.value,
				disabled: e.disabled,
				onClick: (e) => E(t),
				onMouseenter: (e) => te(t),
				onMouseleave: D
			}, {
				default: z(() => [...n[0] ||= [G(" ★ ", -1)]]),
				_: 1
			}, 8, [
				"style",
				"aria-label",
				"aria-pressed",
				"disabled",
				"onClick",
				"onMouseenter"
			])), 64))], 44, So);
		};
	}
}), wo = ["aria-busy"], To = ["aria-label"], Eo = {
	key: 0,
	class: "mjr-tags-empty"
}, Do = { class: "mjr-tags-input-wrap" }, Oo = ["aria-selected", "onMouseenter"], ko = 100, Ao = 200, jo = /* @__PURE__ */ pe({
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
	setup(e, { emit: t }) {
		function n(e) {
			try {
				let t = String(e ?? "").trim();
				if (!t || t.length > ko) return null;
				for (let e = 0; e < t.length; e += 1) {
					let n = t.charCodeAt(e);
					if (n <= 31 || n === 127) return null;
				}
				return /[;,]/.test(t) ? null : t;
			} catch {
				return null;
			}
		}
		function r(e) {
			try {
				return String(e ?? "").replace(/[\x00-\x1f\x7f]/g, "").trim() || null;
			} catch {
				return null;
			}
		}
		function i(e) {
			let t = r(e);
			return t ? t.toLowerCase() : "";
		}
		function a(e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let i of Array.isArray(e) ? e : []) {
				let e = r(i);
				if (!e) continue;
				let a = e.toLowerCase();
				if (!n.has(a) && (n.add(a), t.push(e), t.length >= Ao)) break;
			}
			return t;
		}
		function o(e) {
			if (Array.isArray(e)) return a(e);
			if (typeof e == "string") {
				let t = e.trim();
				if (!t) return [];
				try {
					let e = JSON.parse(t);
					if (Array.isArray(e)) return a(e);
				} catch {
					return a(t.split(","));
				}
			}
			return [];
		}
		function s(e, t) {
			if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
			for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
			return !0;
		}
		let l = e, d = t, p = o(l.asset?.tags ?? l.modelValue ?? []), m = J([...p]), g = J(null), v = J(""), y = J(!1), b = J(-1), x = J(null), S = J([]), C = J(!1), w = (e) => e?.$el || e || null, T = !1, E = !1, te = null, D = [...p], O = (e) => Math.min(100 * 2 ** Math.max(0, e - 1), 2e3), ne = (e) => new Promise((t) => setTimeout(t, e)), re = () => setTimeout(() => y.value = !1, 200), k = B(() => {
			let e = v.value.toLowerCase().trim();
			if (!e) return [];
			let t = new Set(m.value.map((e) => i(e)).filter(Boolean));
			return S.value.filter((n) => {
				let r = i(n);
				return n.toLowerCase().includes(e) && (!r || !t.has(r));
			}).slice(0, 10);
		}), A = B(() => k.value.length > 0);
		function ie(e) {
			if (T) return;
			let t = o(e);
			D = [...t], s(t, m.value) || (m.value = [...t]);
		}
		function ae(e) {
			let t = [...e], n = l.asset?.id == null ? "" : String(l.asset.id);
			d("update:modelValue", t), d("tags-change", {
				assetId: l.asset?.id,
				tags: t
			}), ee(oe, {
				assetId: n,
				tags: t
			});
		}
		async function j() {
			if (l.disabled) return;
			if (T) {
				E = !0;
				try {
					te?.abort?.();
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
			T = !0, C.value = !0;
			let e = 0;
			for (; e < 10;) {
				e > 0 && await ne(O(e)), e += 1;
				let t = o(m.value), n = typeof AbortController < "u" ? new AbortController() : null;
				te = n;
				let r = null;
				try {
					r = await c(l.asset, t, n ? { signal: n.signal } : {});
				} catch (e) {
					console.error("Failed to update tags:", e);
				}
				if (!r?.ok) {
					if (r?.code === "ABORTED") {
						if (E) {
							E = !1;
							continue;
						}
						break;
					}
					let e = [...D];
					m.value = e, d("update:modelValue", e), u(r?.error || _("toast.tagsUpdateFailed", "Failed to update tags"), "error"), T = !1, te = null, C.value = !1;
					return;
				}
				try {
					let e = r?.data?.asset_id ?? null;
					e != null && !h(l.asset.id) && (l.asset.id = e);
				} catch (e) {
					console.debug?.(e);
				}
				let i = o(Array.isArray(r?.data?.tags) ? r.data.tags : t);
				D = [...i];
				try {
					l.asset.tags = [...i];
				} catch (e) {
					console.debug?.(e);
				}
				if (E || (m.value = [...i]), ae(i), u(_("toast.tagsUpdated", "Tags updated"), "success", 1e3), !E) break;
				E = !1;
			}
			if (e >= 10) {
				let e = [...D];
				m.value = e;
				try {
					l.asset.tags = [...e];
				} catch (e) {
					console.debug?.(e);
				}
				d("update:modelValue", e), u(_("toast.tagsUpdateFailed", "Failed to update tags"), "error");
			}
			T = !1, te = null, C.value = !1;
		}
		de(async () => {
			try {
				await le(), l.autofocus && w(g.value)?.focus();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = await f();
				e?.ok && Array.isArray(e?.data) && (S.value = a(e.data));
			} catch (e) {
				console.warn("Failed to load available tags:", e);
			}
		}), he(() => {
			try {
				te?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
		});
		function M(e) {
			if (l.disabled) return;
			let t = n(e);
			if (!t) return;
			let r = i(t);
			r && (m.value.some((e) => i(e) === r) || (m.value.length >= Ao ? u(_("toast.maxTagsReached", "Maximum number of tags reached"), "warning") : (m.value = [...m.value, t], j())));
		}
		function N(e) {
			if (l.disabled || e < 0 || e >= m.value.length) return;
			let t = [...m.value];
			t.splice(e, 1), m.value = t, j();
		}
		function se(e) {
			if (e.key === "Enter" || e.key === ",") {
				e.preventDefault();
				let t = (y.value && A.value && b.value >= 0 ? k.value[b.value] : null) || v.value.trim();
				t && (M(t), v.value = "", y.value = !1, b.value = -1, x.value = null);
			} else if (e.key === "Escape") y.value = !1, b.value = -1, x.value = null;
			else if (e.key === "ArrowDown") e.preventDefault(), A.value && (b.value = Math.min(b.value + 1, k.value.length - 1));
			else if (e.key === "ArrowUp") e.preventDefault(), b.value = Math.max(b.value - 1, 0);
			else if (e.key === "Tab" && A.value) {
				e.preventDefault();
				let t = k.value[b.value] || k.value[0];
				t && (v.value = t);
			}
		}
		function ue(e) {
			M(e), v.value = "", y.value = !1, b.value = -1, x.value = null, w(g.value)?.focus();
		}
		function R(e) {
			let t = e?.value ?? x.value;
			t && ue(t);
		}
		return H(() => l.modelValue, (e) => {
			ie(e);
		}), H(() => l.asset?.tags, (e) => {
			ie(e);
		}), (t, n) => {
			let r = fe("MButton"), i = fe("MInputText"), a = fe("MListbox");
			return V(), K("div", {
				class: _e(["mjr-tags-editor", { "is-disabled": e.disabled }]),
				"aria-busy": C.value
			}, [F("div", {
				class: "mjr-tags-display",
				role: "list",
				"aria-label": q(_)("tags.label", "Tags")
			}, [m.value.length === 0 ? (V(), K("span", Eo, U(q(_)("msg.noTagsYet", "No tags yet...")), 1)) : (V(!0), K(P, { key: 1 }, I(m.value, (t, i) => (V(), K("div", {
				key: t,
				class: "mjr-tag-chip",
				role: "listitem"
			}, [G(U(t) + " ", 1), L(r, {
				type: "button",
				class: "mjr-tag-chip-remove",
				severity: "secondary",
				text: "",
				rounded: "",
				"aria-label": q(_)("tags.remove", "Remove tag"),
				disabled: e.disabled,
				onClick: (e) => N(i)
			}, {
				default: z(() => [...n[4] ||= [G(" x ", -1)]]),
				_: 1
			}, 8, [
				"aria-label",
				"disabled",
				"onClick"
			])]))), 128))], 8, To), F("div", Do, [L(i, {
				ref_key: "inputRef",
				ref: g,
				modelValue: v.value,
				"onUpdate:modelValue": n[0] ||= (e) => v.value = e,
				type: "text",
				class: "mjr-tag-input",
				placeholder: q(_)("sidebar.addTag", "Add tag..."),
				disabled: e.disabled,
				"aria-label": q(_)("tags.addLabel", "Add tag"),
				"aria-autocomplete": A.value ? "list" : "none",
				"aria-expanded": y.value,
				"aria-haspopup": A.value ? "listbox" : void 0,
				onFocus: n[1] ||= (e) => y.value = v.value.length > 0,
				onInput: n[2] ||= (e) => y.value = v.value.length > 0,
				onKeydown: se,
				onBlur: re
			}, null, 8, [
				"modelValue",
				"placeholder",
				"disabled",
				"aria-label",
				"aria-autocomplete",
				"aria-expanded",
				"aria-haspopup"
			]), ce(L(a, {
				modelValue: x.value,
				"onUpdate:modelValue": n[3] ||= (e) => x.value = e,
				options: k.value,
				class: "mjr-tags-dropdown",
				"scroll-height": "150px",
				"aria-label": q(_)("tags.suggestions", "Tag suggestions"),
				onChange: R
			}, {
				option: z(({ option: e, index: t }) => [F("div", {
					class: _e(["mjr-tag-suggestion", { "is-active": t === b.value }]),
					"aria-selected": t === b.value,
					onMouseenter: (e) => b.value = t
				}, U(e), 43, Oo)]),
				_: 1
			}, 8, [
				"modelValue",
				"options",
				"aria-label"
			]), [[ge, y.value && A.value]])])], 10, wo);
		};
	}
});
export { ze as $, At as A, st as B, an as C, nn as D, Wt as E, it as F, Qe as G, dt as H, Q as I, X as J, Xe as K, ut as L, ht as M, pt as N, Ht as O, mt as P, Ke as Q, Z as R, hn as S, Ut as T, at as U, lt as V, Ze as W, Be as X, Je as Y, Ve as Z, $ as _, Zn as a, Ae as at, mn as b, Bn as c, Fn as d, We as et, Rn as f, bn as g, xn as h, aa as i, je as it, Ot as j, tn as k, Hn as l, Sn as m, Co as n, Ge as nt, Wn as o, Nn as p, $e as q, xo as r, Ne as rt, Gn as s, jo as t, Ue as tt, Vn as u, yn as v, on as w, gn as x, vn as y, ot as z };
