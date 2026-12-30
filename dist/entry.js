import { $ as e, At as t, B as n, Bn as r, Bt as i, C as a, D as o, E as s, En as c, F as l, Ft as u, Gn as d, Gt as f, I as p, Jt as m, Kt as h, L as g, M as _, Mt as v, N as y, Ot as b, P as x, Pt as S, Rt as C, S as w, Sn as T, St as E, Tn as D, Vn as O, Vt as k, Wt as A, Xt as j, Yt as M, Zt as N, _ as ee, _n as P, _r as F, _t as te, a as I, ar as ne, at as re, b as ie, bn as ae, cn as oe, ct as se, dn as ce, dr as le, dt as ue, en as de, er as fe, f as pe, fn as me, fr as he, ft as ge, g as _e, gn as ve, gr as ye, hn as be, hr as xe, i as Se, in as L, ir as Ce, it as we, j as Te, jt as Ee, k as De, kt as Oe, l as ke, ln as R, lr as Ae, lt as je, m as Me, mn as Ne, mr as Pe, n as Fe, nt as Ie, o as Le, on as Re, or as ze, ot as Be, p as Ve, pn as He, pr as Ue, qn as We, qt as Ge, rr as Ke, s as qe, sn as Je, st as Ye, tr as Xe, u as Ze, un as z, ur as Qe, ut as $e, v as et, vn as tt, w as nt, x as rt, y as it, yn as at, z as ot, zt as st } from "./chunks/client-C2-JSb3c.mjs";
import { t as B } from "./chunks/config-BFcjiyrf.mjs";
import { _ as ct, c as lt, d as ut, f as dt, g as ft, h as pt, l as mt, m as ht, o as gt, p as _t, s as vt, u as yt } from "./chunks/floatingViewerManager-DncHDPVx.mjs";
import { A as bt, D as xt, E as St, F as Ct, M as wt, N as Tt, O as Et, P as Dt, S as Ot, T as kt, b as At, j as jt, k as Mt, w as Nt, x as Pt } from "./chunks/minimap-DIDaBCCr.mjs";
import { n as Ft, r as V, t as It } from "./chunks/events-1iwo5blr.mjs";
import { c as Lt, i as Rt, l as zt, n as Bt, o as Vt, p as Ht, r as Ut, t as Wt } from "./chunks/tooltipShortcuts-DZcSjIiA.mjs";
import { $ as Gt, A as Kt, B as qt, C as Jt, D as Yt, E as Xt, F as Zt, H as Qt, I as $t, J as en, L as tn, M as nn, N as rn, O as an, P as on, Q as sn, R as cn, S as ln, T as un, U as dn, V as fn, X as pn, Y as mn, Z as hn, _ as gn, a as _n, at as vn, b as yn, c as bn, d as xn, et as Sn, f as Cn, g as wn, h as Tn, i as En, it as Dn, j as On, k as kn, l as An, m as jn, n as Mn, nt as Nn, o as Pn, p as Fn, r as In, rt as Ln, s as Rn, t as zn, tt as Bn, u as Vn, v as Hn, w as Un, x as Wn, y as Gn, z as Kn } from "./chunks/TagsEditor-9gb1Z7Qi.mjs";
import { $ as qn, B as Jn, C as H, D as Yn, E as U, F as Xn, G as Zn, H as Qn, J as $n, K as er, M as W, N as tr, O as G, P as nr, Q as K, R as rr, S as ir, T as q, U as ar, V as or, W as J, X as sr, Z as cr, at as lr, b as ur, ct as dr, ft as fr, gt as Y, ht as pr, j as mr, k as X, lt as hr, mt as Z, ot as gr, pt as Q, q as _r, st as $, ut as vr, v as yr, w as br, x as xr, y as Sr } from "./chunks/mjr-primevue-DsQqTbK4.mjs";
import { n as Cr, r as wr, t as Tr } from "./chunks/createVueApp-C3FdDUlD.mjs";
import { a as Er, i as Dr, n as Or, t as kr } from "./chunks/graphTraversal-DTdQWkn5.mjs";
import { n as Ar, r as jr } from "./chunks/mjr-vue-vendor-A1Iry7-T.mjs";
import { app as Mr } from "../../scripts/app.js";
// ui/integration/comfy_send_to_am.ts
var Nr = "MajoorAssetsManager.SendTo", Pr = "Send to Asset Manager", Fr = /* @__PURE__ */ new Set([
	"SaveImage",
	"PreviewImage",
	"VHS_VideoCombine",
	"VHS_SaveImageSequence",
	"Image Save",
	"SaveAnimatedWEBP",
	"SaveAnimatedPNG",
	"SaveAudio"
]);
function Ir(e) {
	let t = String(e?.comfyClass || e?.type || "").trim();
	return Fr.has(t);
}
function Lr(e) {
	let t = [];
	try {
		let n = e?.imgs && Array.isArray(e.imgs) ? e.imgs : null, r = [];
		if (Array.isArray(e?.images) && r.push(...e.images), Array.isArray(e?.output?.images) && r.push(...e.output.images), Array.isArray(e?.output?.gifs) && r.push(...e.output.gifs), Array.isArray(e?.outputs)) for (let t of e.outputs) t && Array.isArray(t.images) && r.push(...t.images), t && Array.isArray(t.gifs) && r.push(...t.gifs);
		for (let e of r) {
			if (!e || typeof e != "object") continue;
			let n = String(e.filename || "").trim();
			n && t.push({
				filename: n,
				subfolder: String(e.subfolder || ""),
				type: String(e.type || "output")
			});
		}
		if (t.length === 0 && n && n.length) for (let e of n) try {
			let n = e?.src ? new URL(e.src, window.location.origin) : null;
			if (!n) continue;
			let r = n.searchParams.get("filename");
			if (!r) continue;
			t.push({
				filename: r,
				subfolder: n.searchParams.get("subfolder") || "",
				type: n.searchParams.get("type") || "output"
			});
		} catch {}
	} catch {}
	return t;
}
async function Rr(e) {
	let t = O(), n = r(t);
	if (!e.length) ze({
		severity: "warn",
		summary: "Majoor Assets Manager",
		detail: "No output to send (run the node first).",
		life: 3500
	});
	else if (!n || typeof n.fetchApi != "function") ze({
		severity: "error",
		summary: "Majoor Assets Manager",
		detail: "ComfyUI API unavailable.",
		life: 4e3
	});
	else try {
		let r = await n.fetchApi("/mjr/am/integration/send-from-node", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ items: e })
		});
		if (!r.ok && r.status !== 404) throw Error(`HTTP ${r.status}`);
		c(t, "majoor-assets"), ze({
			severity: "success",
			summary: "Majoor Assets Manager",
			detail: `Sent ${e.length} item(s) to the asset grid.`,
			life: 2500
		});
	} catch (e) {
		ze({
			severity: "error",
			summary: "Majoor Assets Manager",
			detail: `Failed to send: ${e?.message || e}`,
			life: 4e3
		});
	}
}
function zr() {
	let e = O();
	!e || typeof e.registerExtension != "function" ? setTimeout(zr, 100) : e.registerExtension({
		name: Nr,
		getNodeMenuItems(e) {
			try {
				return Ir(e) ? [{
					content: Pr,
					callback: () => {
						Rr(Lr(e));
					}
				}] : [];
			} catch {
				return [];
			}
		}
	});
}
zr();
// ui/integration/majoor_save_placeholders.ts
var Br = "MajoorAssetsManager.SavePlaceholders", Vr = /* @__PURE__ */ new Set(["MajoorSaveImage", "MajoorSaveVideo"]), Hr = /dd?|MM?|hh?|mm?|ss?|yyy?y?/g;
function Ur(e, t) {
	return e.replace(Hr, (e) => {
		if (e === "yyyy") return String(t.getFullYear());
		if (e === "yy") return String(t.getFullYear()).substring(2, 4);
		let n;
		switch (e[0]) {
			case "d":
				n = t.getDate();
				break;
			case "M":
				n = t.getMonth() + 1;
				break;
			case "h":
				n = t.getHours();
				break;
			case "m":
				n = t.getMinutes();
				break;
			case "s":
				n = t.getSeconds();
				break;
			default: return e;
		}
		return String(n).padStart(e.length, "0");
	});
}
var Wr = /[/?<>\\:*|"\x00-\x1F\x7F]/g;
function Gr(e) {
	let t = e?.nodes ?? e?._nodes;
	return Array.isArray(t) ? t : [];
}
function Kr(e, t) {
	return String(t ?? "").replace(/%([^%]+)%/g, (t, n) => {
		let r = String(n).split(".");
		if (r.length !== 2) return r[0].startsWith("date:") ? Ur(r[0].substring(5), /* @__PURE__ */ new Date()) : t;
		let i = Gr(e), a = i.filter((e) => e?.properties?.["Node name for S&R"] === r[0]);
		a.length || (a = i.filter((e) => e?.title === r[0]));
		let o = a[0];
		if (!o) return t;
		let s = Array.isArray(o.widgets) ? o.widgets.find((e) => e?.name === r[1]) : null;
		return s ? String(s.value ?? "").replace(Wr, "_") : t;
	});
}
function qr(e, t) {
	try {
		let n = Array.isArray(e?.widgets) ? e.widgets.find((e) => e?.name === "filename_prefix") : null;
		if (!n) return;
		let r = n.serializeValue;
		n.serializeValue = () => {
			let i = typeof r == "function" ? r.call(n) : n.value;
			return Kr(e?.graph || t?.graph, i);
		};
	} catch {}
}
function Jr() {
	let e = O();
	!e || typeof e.registerExtension != "function" ? setTimeout(Jr, 100) : e.registerExtension({
		name: Br,
		nodeCreated(t) {
			try {
				let n = String(t?.comfyClass || t?.type || "");
				if (!Vr.has(n)) return;
				qr(t, e);
			} catch {}
		}
	});
}
Jr();
// ui/app/bootstrap.ts
var Yr = !1, Xr = null, Zr = !1, Qr = null;
function $r() {
	try {
		let e = window?.__MJR_EXECUTION_RUNTIME__;
		return !String(e?.active_prompt_id || "").trim();
	} catch (e) {
		return console.debug?.(e), !0;
	}
}
async function ei(e = {}) {
	if (!B || typeof B != "object" || !B.AUTO_SCAN_ON_STARTUP || Yr) return;
	let t = Math.max(0, Number(e?.delayMs) || 0), n = e?.idleOnly !== !1;
	if (t > 0) Xr && clearTimeout(Xr), Xr = setTimeout(() => {
		Xr = null, ei({
			...e,
			delayMs: 0
		});
	}, t);
	else if (n && !$r()) Xr && clearTimeout(Xr), Xr = setTimeout(() => {
		Xr = null, ei({
			...e,
			delayMs: 0
		});
	}, 5e3);
	else {
		Yr = !0;
		try {
			ft("[Majoor] Starting startup scan of output directory...");
			let e = await it(R.SCAN, {
				recursive: !0,
				incremental: !0,
				fast: !0,
				background_metadata: !0
			});
			if (e.ok) {
				let t = e.data;
				ft(`[Majoor] Startup scan complete  -  added: ${t.added}, updated: ${t.updated}, skipped: ${t.skipped}`);
			} else console.warn("[Majoor] Majoor [WARN]: Startup scan failed:", e.error);
		} catch (e) {
			console.error("[Majoor] ERROR: Startup scan error:", e);
		}
	}
}
async function ti() {
	try {
		await Promise.allSettled([
			I(R.HEALTH),
			I(`${R.HEALTH_COUNTERS}?scope=output`),
			I(R.HEALTH_DB)
		]);
	} catch (e) {
		console.debug?.(e);
	}
}
async function ni(e = {}) {
	return Zr ? Qr || Promise.resolve() : (Zr = !0, Qr = (async () => {
		await ri(), await ti(), await ei(e);
	})(), Qr);
}
function ri() {
	return new Promise((e) => {
		try {
			if (typeof window > "u") {
				e();
				return;
			}
			let t = window.requestIdleCallback;
			if (typeof t == "function") {
				t(() => e(), { timeout: 1500 });
				return;
			}
			let n = window.requestAnimationFrame || ((e) => setTimeout(e, 16));
			n(() => n(() => setTimeout(e, 250)));
		} catch {
			e();
		}
	});
}
async function ii() {
	try {
		ft("[Majoor] Testing API connection...");
		let e = await I(R.HEALTH);
		e?.ok ? ft("[Majoor] API connection successful, health:", e.data.overall) : console.error("[Majoor] ERROR: API health check failed:", e?.error);
	} catch (e) {
		console.error("[Majoor] ERROR: Failed to connect to API:", e);
	}
}
// ui/app/style.ts
function ai() {
	let e = "mjr-feed-selection-override";
	if (typeof document > "u" || document.getElementById(e)) return;
	let t = document.createElement("style");
	t.id = e, t.textContent = "\n        /* Preserve the virtualizer viewport if the external theme fails. */\n        .mjr-assets-manager.mjr-am-container {display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden}\n        .mjr-assets-manager .mjr-am-browse {min-height:0}\n        .mjr-bottom-feed .mjr-asset-card.is-selected,\n        .mjr-bottom-feed .mjr-card.is-selected {\n            box-shadow: 0 0 0 3px color-mix(in srgb, var(--mjr-accent, #5fb3ff) 78%, #ffffff 22%), 0 0 0 6px color-mix(in srgb, var(--mjr-accent, #5fb3ff) 34%, transparent), 0 0 24px color-mix(in srgb, var(--mjr-accent, #5fb3ff) 52%, transparent), 0 10px 28px rgba(0, 0, 0, 0.32) !important;\n            outline: 2px solid color-mix(in srgb, var(--mjr-accent, #5fb3ff) 85%, #ffffff 15%) !important;\n            outline-offset: 0 !important;\n            border-color: color-mix(in srgb, var(--mjr-accent, #5fb3ff) 62%, var(--mjr-border, rgba(255, 255, 255, 0.12))) !important;\n            overflow: visible !important;\n            z-index: 12 !important;\n        }\n    ", document.head.appendChild(t);
}
function oi({ enabled: e = !0 } = {}) {
	if (!e) return;
	let t = "mjr-theme-comfy-css";
	if (document.getElementById(t)) ai();
	else try {
		let e = new URL("./assets/theme-comfy.css", import.meta.url).toString(), n = document.createElement("link");
		n.id = t, n.rel = "stylesheet", n.type = "text/css", n.href = e, n.onerror = () => {
			console.warn("[Majoor] Unable to load theme-comfy.css", e);
			try {
				n.remove();
			} catch (e) {
				console.debug?.(e);
			}
		}, document.head.appendChild(n), n.onload = () => {
			try {
				document.documentElement.dataset.mjrThemeComfy = "1", ai();
			} catch (e) {
				console.debug?.(e);
			}
		};
	} catch (e) {
		console.warn("Majoor: failed to load Comfy theme CSS", e);
	}
}
ai();
// ui/features/grid/gridApi.ts
function si() {
	let e = "mjr-grid-settings-styles";
	if (document.getElementById(e)) return;
	let t = document.createElement("style");
	t.id = e, t.textContent = "\n        .mjr-grid .mjr-asset-card,\n        .mjr-grid .mjr-card {\n            display: flex;\n            flex-direction: column;\n        }\n        .mjr-grid .mjr-thumb {\n            flex: 0 0 auto;\n            width: 100%;\n            aspect-ratio: 1 / 1;\n            min-height: 0;\n            position: relative;\n            overflow: hidden;\n        }\n        .mjr-grid .mjr-thumb-media {\n            width: 100%;\n            height: 100%;\n            object-fit: cover;\n            display: block;\n        }\n\n        .mjr-grid .mjr-asset-card:hover {\n            background-color: var(--mjr-card-hover-color) !important;\n        }\n\n        .mjr-grid .mjr-asset-card.is-selected {\n            outline: 2px solid var(--mjr-card-selection-color) !important;\n            box-shadow: 0 0 0 2px var(--mjr-card-selection-color) !important;\n        }\n\n        .mjr-grid .mjr-card-filename { display: none; }\n        .mjr-grid.mjr-show-filename .mjr-card-filename { display: block; }\n\n        .mjr-grid .mjr-card-dot-wrapper { display: none; }\n        .mjr-grid.mjr-show-dot .mjr-card-dot-wrapper { display: inline-flex; }\n        .mjr-grid .mjr-asset-status-dot {\n            transition: color 0.3s ease, opacity 0.3s ease;\n        }\n        .mjr-grid .mjr-asset-status-dot.mjr-pulse-animation {\n            animation: mjr-pulse 1.5s infinite;\n        }\n        @keyframes mjr-pulse {\n            0% { opacity: 1; }\n            50% { opacity: 0.4; }\n            100% { opacity: 1; }\n        }\n\n        .mjr-grid .mjr-meta-res { display: none; }\n        .mjr-grid.mjr-show-dimensions .mjr-meta-res { display: inline; }\n\n        .mjr-grid .mjr-meta-duration { display: none; }\n        .mjr-grid.mjr-show-dimensions .mjr-meta-duration { display: inline; }\n\n        .mjr-grid .mjr-meta-date { display: none; }\n        .mjr-grid.mjr-show-date .mjr-meta-date { display: inline; }\n\n        .mjr-grid .mjr-meta-gentime { display: none; }\n        .mjr-grid.mjr-show-gentime .mjr-meta-gentime { display: inline; }\n\n        .mjr-grid .mjr-badge-ext { display: none !important; }\n        .mjr-grid.mjr-show-badges-ext .mjr-badge-ext { display: flex !important; }\n\n        .mjr-grid .mjr-badge-rating { display: none !important; }\n        .mjr-grid.mjr-show-badges-rating .mjr-badge-rating { display: flex !important; }\n\n        .mjr-grid .mjr-badge-tags { display: none !important; }\n        .mjr-grid.mjr-show-badges-tags .mjr-badge-tags { display: flex !important; }\n\n        .mjr-grid .mjr-card-info { display: none !important; }\n        .mjr-grid.mjr-show-details .mjr-card-info { display: block !important; }\n\n        .mjr-card-meta-row > span + span::before {\n            content: \" \"¢ \";\n            opacity: 0.5;\n            margin: 0 4px;\n        }\n        .mjr-card-meta-row > span[style*=\"display: none\"] + span::before {\n            display: none;\n        }\n    ", document.head.appendChild(t);
}
function ci(e) {
	if (!e) return;
	si();
	let t = (t, n) => {
		n ? e.classList.add(t) : e.classList.remove(t);
	};
	t("mjr-show-filename", B.GRID_SHOW_DETAILS_FILENAME), t("mjr-show-dimensions", B.GRID_SHOW_DETAILS_DIMENSIONS), t("mjr-show-date", B.GRID_SHOW_DETAILS_DATE), t("mjr-show-gentime", B.GRID_SHOW_DETAILS_GENTIME), t("mjr-show-hover-info", B.GRID_SHOW_HOVER_INFO), t("mjr-show-dot", B.GRID_SHOW_WORKFLOW_DOT), t("mjr-show-badges-ext", B.GRID_SHOW_BADGES_EXTENSION), t("mjr-show-badges-rating", B.GRID_SHOW_BADGES_RATING), t("mjr-show-badges-tags", B.GRID_SHOW_BADGES_TAGS), t("mjr-show-details", B.GRID_SHOW_DETAILS), e.style.setProperty("--mjr-grid-min-size", `${B.GRID_MIN_SIZE}px`), e.style.setProperty("--mjr-grid-gap", `${B.GRID_GAP}px`), e.style.setProperty("--mjr-star-active", B.BADGE_STAR_COLOR), e.style.setProperty("--mjr-badge-image", B.BADGE_IMAGE_COLOR), e.style.setProperty("--mjr-badge-video", B.BADGE_VIDEO_COLOR), e.style.setProperty("--mjr-badge-audio", B.BADGE_AUDIO_COLOR), e.style.setProperty("--mjr-badge-model3d", B.BADGE_MODEL3D_COLOR), e.style.setProperty("--mjr-badge-duplicate-alert", B.BADGE_DUPLICATE_ALERT_COLOR), e.style.setProperty("--mjr-card-hover-color", B.UI_CARD_HOVER_COLOR), e.style.setProperty("--mjr-card-selection-color", B.UI_CARD_SELECTION_COLOR), e.style.setProperty("--mjr-rating-color", B.UI_RATING_COLOR), e.style.setProperty("--mjr-tag-color", B.UI_TAG_COLOR);
}
function li(e, { applySettingsClasses: t = !0 } = {}) {
	if (!e) return null;
	if (e.id = "mjr-assets-grid", e.classList.add("mjr-grid"), e.tabIndex = 0, e.setAttribute("role", "grid"), t) {
		ci(e);
		let t = () => {
			requestAnimationFrame(() => {
				ci(e);
			});
		};
		try {
			e._mjrSettingsChangedCleanup?.();
		} catch (e) {
			console.debug?.(e);
		}
		window.addEventListener("mjr-settings-changed", t), e._mjrSettingsChangedCleanup = () => {
			try {
				window.removeEventListener("mjr-settings-changed", t);
			} catch (e) {
				console.debug?.(e);
			}
		};
	}
	return e;
}
function ui(e, t, ...n) {
	let r = {
		_mjrCaptureAnchor: "captureAnchor",
		_mjrDispose: "dispose",
		_mjrHydrateFromSnapshot: "hydrateFromSnapshot",
		_mjrLoadAssets: "reload",
		_mjrLoadAssetsFromList: "loadAssetsFromList",
		_mjrPrepareForScopeSwitch: "prepareForScopeSwitch",
		_mjrRefreshGrid: "refreshGrid",
		_mjrRemoveAssets: "removeAssets",
		_mjrRestoreAnchor: "restoreAnchor",
		_mjrUpsertAsset: "upsertRealtime",
		_mjrUpsertAssetNow: "upsertRealtimeNow"
	};
	try {
		let i = r[t], a = i ? e?._mjrGridApi?.[i] : null;
		if (typeof a == "function") return a(...n);
		let o = e?.[t];
		if (typeof o == "function") return o(...n);
	} catch (e) {
		console.debug?.(e);
	}
}
function di(e, t = {}, n = {}) {
	return ui(e, "_mjrHydrateFromSnapshot", t, n) ?? !1;
}
function fi(e, t = "*", n = {}) {
	return ui(e, "_mjrLoadAssets", t, n) ?? Promise.resolve({
		ok: !1,
		error: "Grid API unavailable"
	});
}
function pi(e, t, n = {}) {
	return ui(e, "_mjrLoadAssetsFromList", t, n) ?? Promise.resolve({
		ok: !1,
		error: "Grid API unavailable"
	});
}
function mi(e) {
	return ui(e, "_mjrPrepareForScopeSwitch");
}
function hi(e) {
	try {
		e?._mjrSettingsChangedCleanup?.();
	} catch (e) {
		console.debug?.(e);
	}
	return ui(e, "_mjrDispose");
}
function gi(e) {
	return ui(e, "_mjrRefreshGrid");
}
function _i(e) {
	return ui(e, "_mjrCaptureAnchor") ?? null;
}
function vi(e, t) {
	return ui(e, "_mjrRestoreAnchor", t);
}
function yi(e, t, n = {}) {
	return ui(e, "_mjrRemoveAssets", t, n) ?? {
		ok: !1,
		removed: 0,
		selectedIds: []
	};
}
function bi(e, t) {
	return !!ui(e, "_mjrUpsertAsset", t);
}
function xi(e, t) {
	return !!ui(e, "_mjrUpsertAssetNow", t);
}
// ui/features/grid/AssetCardRenderer.ts
function Si(e) {
	try {
		return String(e || "").trim().toLowerCase();
	} catch {
		return "";
	}
}
function Ci(e) {
	try {
		return (String(e || "").split(".").pop() || "").toUpperCase();
	} catch {
		return "";
	}
}
function wi(e) {
	try {
		let t = String(e || ""), n = t.lastIndexOf("."), r = n > 0 ? t.slice(0, n) : t;
		return String(r || "").trim().toLowerCase();
	} catch {
		return "";
	}
}
function Ti(e, t) {
	if (!e || !Array.isArray(t) || t.length === 0 || (Number(e?.generation_time_ms ?? e?.metadata?.generation_time_ms ?? 0) || 0) > 0) return e;
	let n = t.find((e) => (Number(e?.generation_time_ms ?? e?.metadata?.generation_time_ms ?? 0) || 0) > 0);
	if (!n) return e;
	let r = Number(n?.generation_time_ms ?? n?.metadata?.generation_time_ms ?? 0) || 0;
	return r <= 0 || (e.generation_time_ms = r, !e.has_generation_data && n?.has_generation_data && (e.has_generation_data = n.has_generation_data)), e;
}
function Ei(e, t) {
	let n = String(e?.kind || "").toLowerCase();
	if (n) return n;
	let r = /* @__PURE__ */ new Set([
		"PNG",
		"JPG",
		"JPEG",
		"WEBP",
		"GIF",
		"BMP",
		"TIF",
		"TIFF"
	]), i = /* @__PURE__ */ new Set([
		"MP4",
		"WEBM",
		"MOV",
		"AVI",
		"MKV"
	]), a = /* @__PURE__ */ new Set([
		"MP3",
		"WAV",
		"OGG",
		"FLAC"
	]), o = /* @__PURE__ */ new Set([
		"OBJ",
		"FBX",
		"GLB",
		"GLTF",
		"STL",
		"PLY",
		"SPLAT",
		"KSPLAT",
		"SPZ"
	]);
	return r.has(t) ? "image" : i.has(t) ? "video" : a.has(t) ? "audio" : o.has(t) ? "model3d" : "unknown";
}
function Di(e) {
	try {
		return !!e()?.siblings?.hidePngSiblings;
	} catch {
		return !1;
	}
}
function Oi(e) {
	return `${String(e?.source || e?.type || "").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim().toLowerCase()}|${String(e?.subfolder || "").trim().toLowerCase()}`;
}
function ki(e) {
	let t = Si(e?.filename);
	return t ? `${Oi(e)}|${t}` : "";
}
function Ai(e, t = Ci(e?.filename || "")) {
	let n = Ei(e, t), r = String(e?.filename || "").trim();
	if (!r) return "";
	let i = Oi(e);
	if (n === "model3d") return `${i}|model3d|${r.toLowerCase()}`;
	let a = wi(r);
	return a ? `${i}|media|${a}` : "";
}
function ji(e) {
	let t = e.nonImageSiblingKeys || /* @__PURE__ */ new Set();
	e.nonImageSiblingKeys = t;
	let n = e.stemMap || /* @__PURE__ */ new Map();
	e.stemMap = n;
	let r = e.assetIdSet || /* @__PURE__ */ new Set();
	e.assetIdSet = r;
	let i = e.seenKeys || /* @__PURE__ */ new Set();
	return e.seenKeys = i, e.hiddenPngSiblings ??= 0, {
		nonImageSiblingKeys: t,
		stemMap: n,
		assetIdSet: r,
		seenKeys: i
	};
}
function Mi(e, t = [], { assetKey: n = null, preserveHiddenCount: r = !1 } = {}) {
	let i = Number(e?.hiddenPngSiblings || 0) || 0;
	e.seenKeys = /* @__PURE__ */ new Set(), e.assetIdSet = /* @__PURE__ */ new Set(), e.filenameCounts = /* @__PURE__ */ new Map(), e._filenameCountsSynced = !0, e.nonImageSiblingKeys = /* @__PURE__ */ new Set(), e.stemMap = /* @__PURE__ */ new Map(), e.renderedFilenameMap = /* @__PURE__ */ new Map(), e.hiddenPngSiblings = r ? i : 0, typeof n == "function" && (e.assetKeyFn = n);
	let a = ji(e);
	for (let r of Array.isArray(t) ? t : []) if (r && typeof r == "object") {
		try {
			let e = r?.id == null ? "" : String(r.id);
			e && a.assetIdSet.add(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = typeof n == "function" ? n(r) : e?.assetKeyFn?.(r);
			t && a.seenKeys.add(t);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = ki(r);
			t && e.filenameCounts.set(t, (Number(e.filenameCounts.get(t) || 0) || 0) + 1);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = Ci(r?.filename || ""), t = Ai(r, e);
			if (!t) continue;
			let n = a.stemMap.get(t);
			n || (n = [], a.stemMap.set(t, n)), n.push(r);
			let i = Ei(r, e);
			(i === "video" || i === "audio" || i === "model3d" || e === "WEBP") && a.nonImageSiblingKeys.add(t);
		} catch (e) {
			console.debug?.(e);
		}
	}
}
function Ni(e, t, n) {
	try {
		t?.id != null && n.assetIdSet.delete(String(t.id));
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let r = e?.assetKeyFn?.(t);
		r && n.seenKeys.delete(r);
	} catch (e) {
		console.debug?.(e);
	}
}
function Pi(e, t, n, r) {
	let i = n.stemMap.get(t);
	if (!i?.length) return [];
	let a = [];
	for (let e = i.length - 1; e >= 0; e--) r(i[e]) && (a.push(i[e]), i.splice(e, 1));
	return i.length || n.stemMap.delete(t), a;
}
function Fi(e, t, n, r) {
	if (!(typeof r == "boolean" ? r : Di(n))) return {
		hidden: !1,
		hideEnabled: !1,
		removed: []
	};
	let i = ji(t), a = String(e?.filename || ""), o = Ci(a), s = Ei(e, o), c = Ai(e, o);
	if (!c) return {
		hidden: !1,
		hideEnabled: !0,
		removed: []
	};
	if (s === "video" || s === "audio" || s === "model3d" || o === "WEBP") return i.nonImageSiblingKeys.add(c), {
		hidden: !1,
		hideEnabled: !0,
		removed: Pi(t, c, i, (e) => Ci(e?.filename || "") === "PNG")
	};
	if (o === "PNG") {
		let t = `${Oi(e)}|model3d|${wi(a)}`;
		if (i.nonImageSiblingKeys.has(c) || i.nonImageSiblingKeys.has(t)) return {
			hidden: !0,
			hideEnabled: !0,
			removed: []
		};
	}
	return {
		hidden: !1,
		hideEnabled: !0,
		removed: []
	};
}
function Ii(e, t, n, r) {
	let i = Di(r.loadMajoorSettings), a = n.filenameCounts || /* @__PURE__ */ new Map();
	n.filenameCounts = a, r.clearGridMessage(e);
	let o = r.ensureVirtualGrid(e, n);
	if (!o) return 0;
	i || (n.hiddenPngSiblings = 0), n.assetKeyFn = r.assetKey;
	let s = ji(n);
	if (!n._filenameCountsSynced) {
		if ((n.assets?.length || 0) > 0 && a.size === 0) for (let e of n.assets || []) {
			if (!String(e?.id || "")) continue;
			let t = ki(e);
			t && a.set(t, (Number(a.get(t) || 0) || 0) + 1);
		}
		n._filenameCountsSynced = !0;
	}
	let c = 0, l = !1, u = [], d = /* @__PURE__ */ new Set();
	for (let e of t || []) {
		try {
			if (e?.id == null || String(e.id).trim() === "") {
				let t = String(e?.kind || "").toLowerCase(), n = String(e?.filepath || "").trim(), r = String(e?.subfolder || "").trim(), i = String(e?.filename || "").trim();
				e.id = `asset:${`${String(e?.type || "").trim().toLowerCase()}|${t}|${n}|${r}|${i}` || "unknown"}`;
			}
		} catch (e) {
			console.debug?.(e);
		}
		let t = Ci(String(e?.filename || "")), a = Fi(e, n, r.loadMajoorSettings, i);
		for (let e of a.removed || []) d.add(e);
		if (a.hidden) {
			n.hiddenPngSiblings += 1;
			continue;
		}
		let o = r.assetKey(e);
		if (!o || s.seenKeys.has(o) || e.id != null && s.assetIdSet.has(String(e.id))) continue;
		s.seenKeys.add(o), e.id != null && s.assetIdSet.add(String(e.id)), u.push(e);
		let l = Ai(e, t);
		if (l) {
			let t = s.stemMap.get(l);
			t || (t = [], s.stemMap.set(l, t)), t.push(e);
		}
		c++;
	}
	if (d.size > 0) {
		n.hiddenPngSiblings += d.size;
		let e = /* @__PURE__ */ new Set();
		for (let t = u.length - 1; t >= 0; t--) d.has(u[t]) && (e.add(u[t]), u.splice(t, 1), c = Math.max(0, c - 1));
		n.assets = n.assets.filter((e) => !d.has(e));
		for (let t of d) if (Ni(n, t, s), !e.has(t)) try {
			let e = String(t?.id || "") ? ki(t) : "";
			if (e) {
				let t = Number(a.get(e) || 0) || 0;
				a.set(e, Math.max(0, t - 1));
			}
		} catch (e) {
			console.debug?.(e);
		}
		l = !0;
	}
	if (u.length > 0) {
		n.assets.push(...u);
		for (let e of u) try {
			let t = String(e?.id || "") ? ki(e) : "";
			t && a.set(t, (Number(a.get(t) || 0) || 0) + 1);
		} catch (e) {
			console.debug?.(e);
		}
		l = !0;
	}
	l && (o.setItems(n.assets), n.sentinel && e.appendChild(n.sentinel));
	try {
		e.dataset.mjrHidePngSiblingsEnabled = i ? "1" : "0", e.dataset.mjrHiddenPngSiblings = String(Number(n.hiddenPngSiblings || 0) || 0);
	} catch (e) {
		console.debug?.(e);
	}
	return c;
}
// ui/features/panel/views/popoverManager.ts
function Li(e, t) {
	if (!e || !t?.size) return !1;
	for (let n of t.values()) {
		let t = n?.popover || null;
		if (t) {
			if (e === t) return !0;
			try {
				if (typeof t.contains == "function" && t.contains(e)) return !0;
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
	return !1;
}
function Ri(e) {
	if (!e || e === document?.body) return !1;
	try {
		if (typeof e.matches == "function" && e.matches("[data-pc-name],[role='listbox'],[role='dialog'],[role='menu'],[role='tree'],[role='grid']")) return !0;
	} catch (e) {
		console.debug?.(e);
	}
	let t = [
		String(e.id || ""),
		String(e.className || ""),
		String(e.getAttribute?.("data-pc-section") || "")
	].join(" ").toLowerCase();
	return /\b(p-|p_)?(select|listbox|multiselect|datepicker|calendar|overlay|panel|menu|dialog|tooltip|popover)\b/.test(t);
}
function zi(e) {
	let t = /* @__PURE__ */ new Map(), n = null, r = 0, i = [], a = !1, o = !1, s = !1, c = new AbortController(), l = new AbortController(), u = !1, d = null, f = (e, t = "y") => {
		if (!e) return !1;
		let n = globalThis.getComputedStyle?.(e), r = String(t === "x" ? n?.overflowX || n?.overflow || "" : n?.overflowY || n?.overflow || "");
		return /(auto|scroll|overlay)/i.test(r) ? t === "x" ? Number(e.scrollWidth || 0) > Number(e.clientWidth || 0) + 1 : Number(e.scrollHeight || 0) > Number(e.clientHeight || 0) + 1 : !1;
	}, p = (e, t) => {
		let n = e instanceof HTMLElement ? e : t;
		for (; n && n !== t;) {
			if (f(n, "y") || f(n, "x")) return n;
			n = n.parentElement;
		}
		return f(t, "y") || f(t, "x") ? t : null;
	}, m = (e) => {
		if (!e || e._mjrInteractionGuardsBound) return;
		let t = (e) => {
			try {
				e.stopPropagation();
			} catch (e) {
				console.debug?.(e);
			}
		}, n = (n) => {
			let r = p(n?.target, e), i = Number(n?.deltaX || 0), a = Number(n?.deltaY || 0);
			if (r) try {
				a && (r.scrollTop = Number(r.scrollTop || 0) + a), i && (r.scrollLeft = Number(r.scrollLeft || 0) + i);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n.preventDefault();
			} catch (e) {
				console.debug?.(e);
			}
			t(n);
		};
		try {
			e.addEventListener("wheel", n, {
				passive: !1,
				capture: !0
			}), e.addEventListener("mousedown", t), e.addEventListener("touchmove", t, { passive: !0 }), e._mjrInteractionGuardsBound = !0;
		} catch (e) {
			console.debug?.(e);
		}
	}, h = (e) => {
		if (e && e instanceof HTMLElement) {
			m(e), e._mjrPortal ||= {
				parent: e.parentNode,
				nextSibling: e.nextSibling
			}, e.classList.add("mjr-popover-portal");
			try {
				e.parentNode !== document.body && document.body.appendChild(e);
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, g = (e) => {
		let t = e?._mjrPortal;
		if (t) {
			e.classList.remove("mjr-popover-portal");
			try {
				let n = t.parent;
				n && n instanceof HTMLElement && (t.nextSibling && t.nextSibling.parentNode === n ? n.insertBefore(e, t.nextSibling) : n.appendChild(e));
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, _ = (t, n) => {
		if (t && n) try {
			let r = n.getBoundingClientRect(), i = e.getBoundingClientRect();
			h(t), t.style.position = "fixed", t.style.margin = "0";
			let a = Math.max(200, Math.min(360, i.width - 16, window.innerWidth - 16));
			t.style.maxWidth = `${a}px`;
			let o = t.offsetWidth || Math.min(280, a), s = t.offsetHeight || 1, c = r.left;
			c = Math.max(i.left + 8, Math.min(c, i.right - o - 8));
			let l = r.bottom + 8, u = Math.min(i.bottom, window.innerHeight) - 8, d = Math.max(i.top, 0) + 8;
			l + s > u && r.top - 8 - s >= d && (l = r.top - 8 - s), l = Math.max(d, Math.min(l, u - 80));
			let f = u - l;
			t.style.maxHeight = `${Math.max(140, f)}px`, t.style.overflowX = "hidden", t.style.overflowY = "auto", t.style.overscrollBehavior = "contain", t.style.zIndex = "10020", t.style.left = `${Math.round(c)}px`, t.style.top = `${Math.round(l)}px`;
		} catch (e) {
			console.debug?.(e);
		}
	}, v = () => {
		t.size && (r && cancelAnimationFrame(r), r = requestAnimationFrame(() => {
			r = 0;
			for (let e of t.values()) _(e.popover, e.anchor);
		}));
	}, y = (e) => {
		Li(e?.target, t) || v();
	}, b = () => {
		if (t.size) {
			try {
				s ||= (window.addEventListener("resize", v, {
					passive: !0,
					signal: c.signal
				}), !0);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				o ||= (window.addEventListener("scroll", y, {
					passive: !0,
					capture: !0,
					signal: c.signal
				}), !0);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n || (n = new ResizeObserver(v), n.observe(e));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				a ||= (e.addEventListener("scroll", y, { passive: !0 }), !0);
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, x = () => {
		if (!t.size) {
			try {
				s && window.removeEventListener("resize", v);
			} catch (e) {
				console.debug?.(e);
			}
			s = !1;
			try {
				o && window.removeEventListener("scroll", y, { capture: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			try {
				o && window.removeEventListener("scroll", y, !0);
			} catch (e) {
				console.debug?.(e);
			}
			o = !1;
			try {
				a && e.removeEventListener("scroll", y);
			} catch (e) {
				console.debug?.(e);
			}
			a = !1;
			try {
				n && n.disconnect();
			} catch (e) {
				console.debug?.(e);
			}
			n = null;
			try {
				c.abort();
			} catch (e) {
				console.debug?.(e);
			}
			u || (c = new AbortController());
		}
	}, S = (e) => {
		if (e) {
			try {
				e.style.display = "none";
			} catch (e) {
				console.debug?.(e);
			}
			try {
				g(e);
			} catch (e) {
				console.debug?.(e);
			}
			t.delete(e), x();
			try {
				d?.({
					type: "close",
					popover: e,
					openPopovers: t
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, C = (e, n) => {
		if (e && n) {
			t.set(e, {
				popover: e,
				anchor: n
			}), b(), _(e, n), v();
			try {
				d?.({
					type: "open",
					popover: e,
					anchor: n,
					openPopovers: t
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, w = (e, n) => {
		if (!e || !n) return;
		let r = t.has(e) || e.style.display === "block" ? "none" : "block";
		e.style.display = r, r === "none" ? S(e) : C(e, n);
	}, T = () => {
		for (let e of t.values()) try {
			g(e.popover);
		} catch (e) {
			console.debug?.(e);
		}
		for (let e of Array.from(t.keys())) S(e);
		t.clear(), x();
	}, E = (e) => {
		i = Array.isArray(e) ? e.filter(Boolean) : [];
	}, D = (e) => {
		d = typeof e == "function" ? e : null;
	}, O = (e) => {
		let n = e.target;
		if (n) {
			for (let e of t.values()) {
				try {
					if (e?.popover && e.popover.contains(n)) return;
				} catch (e) {
					console.debug?.(e);
				}
				try {
					if (e?.anchor && e.anchor.contains(n)) return;
				} catch (e) {
					console.debug?.(e);
				}
			}
			for (let e of i) try {
				if (e && typeof e.contains == "function" && e.contains(n)) return;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (t.size) {
					let e = n.closest?.("[data-pc-name]");
					if (e && e.parentElement === document.body) for (let n of t.values()) try {
						if (!n?.popover) continue;
						let t = e.id?.replace(/_list$|_overlay$|_panel$/, "");
						if (t && n.popover.querySelector(`#${CSS.escape(t)}`) || n.popover.querySelector("[data-pc-name][aria-expanded='true']")) return;
					} catch (e) {
						console.debug?.(e);
					}
					try {
						let e = n;
						for (; e && e !== document.body && e.parentNode && e.parentNode !== document.body;) e = e.parentNode;
						if (e && e !== document.body && e.parentNode === document.body && Ri(e)) for (let e of t.values()) try {
							if (!e?.popover) continue;
							if (e.popover.querySelector("[data-pc-name][aria-expanded='true']") || e.popover.querySelector("[aria-expanded='true'][role='combobox']")) return;
						} catch (e) {
							console.debug?.(e);
						}
					} catch (e) {
						console.debug?.(e);
					}
				}
			} catch (e) {
				console.debug?.(e);
			}
			T();
		}
	};
	return (() => {
		try {
			l?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		l = new AbortController(), document.addEventListener("mousedown", O, {
			capture: !0,
			signal: l.signal
		});
	})(), {
		open: C,
		close: S,
		toggle: w,
		closeAll: T,
		scheduleReposition: v,
		setDismissWhitelist: E,
		setOnVisibilityChanged: D,
		dispose: () => {
			u = !0;
			try {
				l?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			l = null;
			try {
				x();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				c.abort();
			} catch (e) {
				console.debug?.(e);
			}
			c = null;
			try {
				T();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
// ui/utils/filenames.ts
var Bi = /* @__PURE__ */ new Set([
	"CON",
	"PRN",
	"AUX",
	"NUL",
	"COM1",
	"COM2",
	"COM3",
	"COM4",
	"COM5",
	"COM6",
	"COM7",
	"COM8",
	"COM9",
	"LPT1",
	"LPT2",
	"LPT3",
	"LPT4",
	"LPT5",
	"LPT6",
	"LPT7",
	"LPT8",
	"LPT9"
]), Vi = 255;
function Hi(e) {
	try {
		let t = String(e ?? "").trim();
		if (!t) return {
			valid: !1,
			reason: "Filename cannot be empty"
		};
		if (t.length > Vi) return {
			valid: !1,
			reason: `Filename is too long (max ${Vi} characters)`
		};
		if (t.includes("/") || t.includes("\\")) return {
			valid: !1,
			reason: "Filename cannot contain path separators"
		};
		if (t.includes("\0")) return {
			valid: !1,
			reason: "Filename cannot contain null bytes"
		};
		for (let e of t) if (e.charCodeAt(0) < 32) return {
			valid: !1,
			reason: "Filename cannot contain control characters"
		};
		if (t.startsWith(".") || t.startsWith(" ")) return {
			valid: !1,
			reason: "Filename cannot start with a dot or space"
		};
		if (t.endsWith(".") || t.endsWith(" ")) return {
			valid: !1,
			reason: "Filename cannot end with a dot or space"
		};
		let n = t.split(".")[0].toUpperCase();
		return Bi.has(n) ? {
			valid: !1,
			reason: "Filename uses a reserved Windows name"
		} : {
			valid: !0,
			reason: ""
		};
	} catch (e) {
		return {
			valid: !1,
			reason: String(e || "Invalid filename")
		};
	}
}
function Ui(e) {
	try {
		return String(e ?? "").trim();
	} catch {
		return "";
	}
}
function Wi(e) {
	let t = Ui(e);
	if (!t) return {
		stem: "",
		ext: ""
	};
	let n = t.lastIndexOf(".");
	return n <= 0 || n === t.length - 1 ? {
		stem: t,
		ext: ""
	} : {
		stem: t.slice(0, n),
		ext: t.slice(n)
	};
}
function Gi(e, t) {
	let n = Ui(e);
	if (!n) return "";
	let r = Wi(t);
	return !Wi(n).ext && r.ext ? `${n}${r.ext}` : n;
}
// ui/utils/deleteGuard.ts
async function Ki(e, t) {
	if (!B.DELETE_CONFIRMATION) return !0;
	let n = e > 1 ? L("dialog.deleteSelectedFiles", "Delete {count} selected files?", { count: e }) : L("dialog.deleteSingleFile", "Delete \"{label}\"?", { label: String(t || L("label.thisFile", "this file")) });
	return !!await Tt(n, L("dialog.confirmDeleteTitle", "Majoor: Confirm delete"));
}
// ui/features/grid/bulkDelete.ts
var qi = 3;
async function Ji(e, { chunkSize: t = 500, onProgress: n = null } = {}) {
	let r = Array.isArray(e) ? e.filter((e) => e && typeof e == "object") : [], i = [], a = [], o = /* @__PURE__ */ new Set();
	for (let e of r) {
		let t = ye(e?.id);
		t && !o.has(t) ? (o.add(t), i.push({
			asset: e,
			id: t
		})) : t || a.push(e);
	}
	let s = [], c = 0, u = 0;
	for (let e of a) try {
		(await x(e))?.ok ? u += 1 : c += 1;
	} catch {
		c += 1;
	}
	let d = i.length;
	if (!d) return {
		deletedIds: s,
		failedCount: c,
		deletedByFilepath: u
	};
	let f = Math.max(1, Math.floor(Number(t) || 500)), p = 0, m = (e, t) => {
		if (e?.ok) {
			let n = e.data || {};
			if (Array.isArray(n?.deleted_ids)) {
				for (let e of n.deleted_ids) s.push(String(e));
				c += Math.max(0, t.length - n.deleted_ids.length);
			} else {
				let e = Array.isArray(n?.failed_ids) ? n.failed_ids.map((e) => String(e)) : [], r = new Set(e);
				for (let e of t) r.has(e) ? c += 1 : s.push(e);
			}
			return "ok";
		}
		return String(e?.code || "") === "RATE_LIMITED" ? "rate-limited" : "rejected";
	}, h = async (e) => {
		for (let t of e) try {
			(await x(t))?.ok ? s.push(t) : c += 1;
		} catch {
			c += 1;
		}
	}, g = (e, t) => {
		let n = e?.meta || {}, r = new Set([...Array.isArray(n?.missing_ids) ? n.missing_ids : [], ...Array.isArray(n?.rejected_ids) ? n.rejected_ids : []].map((e) => String(e)));
		for (let e of t) if (r.has(e)) return r;
		return null;
	};
	for (let e = 0; e < d; e += f) {
		let t = i.slice(e, e + f).map((e) => e.id), r = t;
		try {
			for (let e = 0; e < qi && r.length; e++) {
				let e = await l(r), t = m(e, r);
				if (t === "ok") r = [];
				else if (t === "rate-limited") c += r.length, r = [];
				else {
					let t = g(e, r);
					if (!t) await h(r), r = [];
					else {
						for (let e of r) t.has(e) && (c += 1);
						r = r.filter((e) => !t.has(e));
					}
				}
			}
			r.length && await h(r);
		} catch {
			c += r.length;
		}
		p += t.length;
		try {
			n?.({
				done: p,
				total: d,
				deleted: s.length,
				failed: c
			});
		} catch (e) {
			console.debug?.(e);
		}
	}
	return {
		deletedIds: s,
		failedCount: c,
		deletedByFilepath: u
	};
}
// ui/features/collections/contextmenu/addToCollectionMenuState.ts
var Yi = gr({
	open: !1,
	x: 0,
	y: 0,
	assets: []
});
function Xi() {
	try {
		window.dispatchEvent(new CustomEvent("mjr-close-all-menus"));
	} catch (e) {
		console.debug?.(e);
	}
}
function Zi({ x: e = 0, y: t = 0, assets: n = [] } = {}) {
	Xi(), Yi.open = Array.isArray(n) && n.length > 0, Yi.x = Number(e) || 0, Yi.y = Number(t) || 0, Yi.assets = Array.isArray(n) ? [...n] : [];
}
function Qi() {
	Yi.open = !1, Yi.x = 0, Yi.y = 0, Yi.assets = [];
}
// ui/features/collections/contextmenu/addToCollectionMenu.ts
function $i(e) {
	if (!e || typeof e != "object") return null;
	let t = e.filepath || e.path || e?.file_info?.filepath || "";
	return t ? {
		filepath: t,
		filename: e.filename || "",
		subfolder: e.subfolder || "",
		type: (e.type || "output").toLowerCase(),
		root_id: F(e),
		kind: e.kind || ""
	} : null;
}
async function ea({ x: e, y: t, assets: n }) {
	let r = Array.isArray(n) ? n.map($i).filter(Boolean) : [];
	r.length ? Zi({
		x: Number(e) || 0,
		y: Number(t) || 0,
		assets: r
	}) : A(L("toast.noValidAssetsSelected", "No valid assets selected."), "warning");
}
function ta(e, t = 500) {
	let n = Math.max(1, Math.floor(Number(t) || 500)), r = (Array.isArray(e) ? e : []).map((e) => String(e)).filter(Boolean), i = [];
	for (let e = 0; e < r.length; e += n) i.push(r.slice(e, e + n));
	return i;
}
function na(e, t) {
	try {
		window.dispatchEvent(new CustomEvent(It, { detail: {
			assetId: String(e),
			rating: t
		} }));
	} catch (e) {
		console.debug?.(e);
	}
}
var ra = Promise.resolve(), ia = 0, aa = 0;
async function oa(e, t) {
	let n = ++aa, r = ia > 0, i = ra;
	ia += 1;
	let a = (async () => {
		try {
			if (r) {
				try {
					await i;
				} catch (e) {
					console.debug?.(e);
				}
				if (n !== aa) return {
					rated: [],
					failed: [],
					superseded: !0
				};
			}
			return await sa(e, t);
		} finally {
			--ia;
		}
	})();
	return ra = a.catch(() => {}), a;
}
async function sa(e, t) {
	let n = ta(e), r = n.reduce((e, t) => e + t.length, 0), i = [], a = [], o = 0, c = t;
	for (let e of n) {
		let l = null;
		try {
			l = await s(e, t);
		} catch (e) {
			console.debug?.(e);
		}
		if (!l?.ok) a.push(...e), o += e.length;
		else {
			let t = l?.data?.rating;
			typeof t == "number" && Number.isFinite(t) && (c = t);
			let n = Array.isArray(l?.data?.updated_ids) ? l.data.updated_ids : [], r = new Set(n.map((e) => String(e))), s = new Set((Array.isArray(l?.data?.failed) ? l.data.failed : []).map((e) => e?.id == null ? "" : String(e.id)).filter(Boolean));
			for (let e of n) {
				let t = String(e);
				i.push(t), na(t, c);
			}
			for (let t of e) {
				let e = String(t);
				!r.has(e) && !s.has(e) && s.add(e);
			}
			a.push(...s), o += e.length;
		}
		n.length > 1 && e !== n[n.length - 1] && A(L("toast.ratingBulkProgress", "Rating assets ({done}/{total})...", {
			done: o,
			total: r
		}), "info", 1500);
	}
	return i.length && a.length ? A(L("toast.ratingBulkPartial", "{rated} rated, {failed} failed", {
		rated: i.length,
		failed: a.length
	}), "warning", 2500) : a.length ? A(L("toast.ratingUpdateFailed", "Failed to update rating"), "error") : A(L("toast.ratingSetN", "Rating set to {n} stars", { n: c }), "success", 1500), {
		rated: i,
		failed: a
	};
}
// ui/features/grid/GridKeyboard.ts
var ca = {
	OPEN_VIEWER: {
		key: "Enter",
		description: "Open selected in viewer"
	},
	OPEN_VIEWER_ALT: {
		key: " ",
		description: "Open selected in viewer"
	},
	OPEN_FLOATING_VIEWER: {
		key: "v",
		description: "Open selected in Floating Viewer"
	},
	METADATA_PANEL: {
		key: "d",
		description: "Show metadata panel (Details)"
	},
	COMPARE_AB: {
		key: "c",
		description: "Compare A/B (2 selected)"
	},
	SIDE_BY_SIDE: {
		key: "g",
		description: "Side-by-side Grid view (2-4 selected)"
	},
	RATING_1: {
		key: "1",
		description: "Set rating 1 star"
	},
	RATING_2: {
		key: "2",
		description: "Set rating 2 stars"
	},
	RATING_3: {
		key: "3",
		description: "Set rating 3 stars"
	},
	RATING_4: {
		key: "4",
		description: "Set rating 4 stars"
	},
	RATING_5: {
		key: "5",
		description: "Set rating 5 stars"
	},
	RATING_RESET: {
		key: "0",
		description: "Reset rating"
	},
	EDIT_TAGS: {
		key: "t",
		description: "Edit Tags"
	},
	ADD_TO_COLLECTION: {
		key: "b",
		description: "Add to collection (Bookmark)"
	},
	REMOVE_FROM_COLLECTION: {
		key: "b",
		shift: !0,
		description: "Remove from collection"
	},
	COPY_PATH: {
		key: "c",
		ctrl: !0,
		shift: !0,
		description: "Copy file path"
	},
	DOWNLOAD: {
		key: "s",
		description: "Download file"
	},
	RENAME: {
		key: "F2",
		description: "Rename file"
	},
	DELETE: {
		key: "Delete",
		description: "Delete file"
	},
	DELETE_ALT: {
		key: "Backspace",
		description: "Delete file"
	},
	COPY_FOLDER_PATH: {
		key: "e",
		ctrl: !0,
		shift: !0,
		description: "Copy folder path"
	},
	SELECT_ALL: {
		key: "a",
		ctrl: !0,
		description: "Select all"
	},
	DESELECT_ALL: {
		key: "d",
		ctrl: !0,
		description: "Deselect all"
	},
	NAV_UP: {
		key: "ArrowUp",
		description: "Navigate up"
	},
	NAV_DOWN: {
		key: "ArrowDown",
		description: "Navigate down"
	},
	NAV_LEFT: {
		key: "ArrowLeft",
		description: "Navigate left"
	},
	NAV_RIGHT: {
		key: "ArrowRight",
		description: "Navigate right"
	}
}, la = null;
function ua() {
	return la ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), la;
}
function da(e) {
	if (!e) return "";
	let t = [];
	e.ctrl && t.push("Ctrl"), e.shift && t.push("Shift"), e.alt && t.push("Alt");
	let n = e.key;
	return n === " " && (n = "Space"), n === "Delete" && (n = "Del"), n === "ArrowUp" && (n = "<-‘"), n === "ArrowDown" && (n = "<-“"), n === "ArrowLeft" && (n = "<-"), n === "ArrowRight" && (n = "->"), t.push(n.length === 1 ? n.toUpperCase() : n), t.join("+");
}
function fa(e, t) {
	if (!t || !e) return !1;
	let n = e.key.toLowerCase() === t.key.toLowerCase() || e.key === t.key, r = !!t.ctrl === (e.ctrlKey || e.metaKey), i = !!t.shift === e.shiftKey, a = !!t.alt === e.altKey;
	return n && r && i && a;
}
var pa = /* @__PURE__ */ new Map();
function ma(e, t, n) {
	let r = e?.id;
	if (!r) return;
	let i = String(r);
	try {
		let e = pa.get(i);
		e && clearTimeout(e);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.rating = t, n?.();
	} catch (e) {
		console.debug?.(e);
	}
	let a = setTimeout(async () => {
		try {
			pa.delete(i);
			let e = await nt(r, t);
			if (!e?.ok) {
				A(e?.error || L("toast.ratingUpdateFailed"), "error");
				return;
			}
			A(L("toast.ratingSetN", { n: t }), "success", 1500), Ct(It, {
				assetId: String(r),
				rating: t
			}, { warnPrefix: "[GridKeyboard]" });
		} catch (e) {
			console.error("[GridKeyboard] Rating update failed:", e), A(L("toast.ratingUpdateError"), "error");
		}
	}, 350);
	pa.set(i, a);
}
function ha({ gridContainer: e, getState: t = () => ({}), getSelectedAssets: n = () => [], getActiveAsset: r = () => null, onOpenDetails: i = () => {}, onOpenTagsEditor: a = () => {}, onSelectionChanged: o = () => {}, onAssetChanged: s = () => {} } = {}) {
	if (!e) return {
		bind: () => {},
		unbind: () => {},
		dispose: () => {}
	};
	let c = null, l = null, u = null, d = null, f = !1, p = !1, m = !1, h = !1, g = ({ assets: e = [], index: t = 0, mode: n = "" } = {}) => {
		ua().then((r) => r.requestViewerOpen({
			assets: e,
			index: t,
			mode: n
		})).catch((e) => console.debug?.(e));
	}, _ = () => {
		try {
			pt(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			window.__MJR_LAST_SELECTION_GRID__ = e;
		} catch (e) {
			console.debug?.(e);
		}
	}, v = () => {
		try {
			return n() || [];
		} catch {
			return [];
		}
	}, y = () => {
		try {
			if (typeof e?._mjrGetRenderedCards == "function") {
				let t = e._mjrGetRenderedCards();
				if (Array.isArray(t)) return t;
			}
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return Array.from(e.querySelectorAll(".mjr-asset-card"));
		} catch {
			return [];
		}
	}, b = () => {
		try {
			return r() || v()[0] || null;
		} catch {
			return null;
		}
	}, x = (e) => {
		if (!e?.filepath) return !1;
		let t = be(e.filepath), n = document.createElement("a");
		return n.href = t, n.download = e.filename || "download", document.body.appendChild(n), n.click(), document.body.removeChild(n), A(L("toast.downloadingFile", "Downloading {filename}...", { filename: e.filename }), "info", 3e3), !0;
	}, S = () => {
		try {
			if (Array.isArray(t?.()?.assets) && t().assets.length) return t().assets;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			if (typeof e?._mjrGetAssets == "function") {
				let t = e._mjrGetAssets();
				if (Array.isArray(t) && t.length) return t;
			}
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return y().map((e) => e?._mjrAsset).filter(Boolean);
		} catch {
			return [];
		}
	}, C = () => {
		try {
			let t = y();
			if (t.length >= 2) {
				let e = Math.round(t[0].getBoundingClientRect().top), n = t.filter((t) => {
					try {
						return Math.abs(Math.round(t.getBoundingClientRect().top) - e) <= 4;
					} catch {
						return !1;
					}
				});
				if (n.length >= 1) return Math.max(1, n.length);
			}
			if (t.length >= 1) {
				let n = t[0].getBoundingClientRect(), r = e.getBoundingClientRect(), i = Math.max(1, Math.round(n.width)), a = Math.max(1, Math.round(r.width));
				return Math.max(1, Math.floor(a / i));
			}
		} catch (e) {
			console.debug?.(e);
		}
		return 1;
	}, w = (t, n) => {
		try {
			if (String(e?.dataset?.mjrLayout || "") !== "justified") return "";
			let r = y(), i = r.find((e) => String(e?._mjrAsset?.id || "") === t);
			if (!i) return "";
			let a = i.getBoundingClientRect(), o = a.left + a.width / 2, s = null, c = "", l = Infinity, u = r.map((e) => ({
				card: e,
				r: e.getBoundingClientRect()
			})).filter(({ r: e }) => n > 0 ? e.top >= a.bottom - 2 : e.bottom <= a.top + 2);
			for (let { r: e } of u) {
				let t = Math.round(e.top);
				(s == null || (n > 0 ? t < s : t > s)) && (s = t);
			}
			if (s == null) return "";
			for (let { card: e, r: t } of u) {
				if (Math.abs(Math.round(t.top) - s) > 4) continue;
				let n = Math.abs(t.left + t.width / 2 - o);
				n < l && (l = n, c = String(e?._mjrAsset?.id || ""));
			}
			return c;
		} catch (e) {
			return console.debug?.(e), "";
		}
	}, T = (t, n) => {
		let r = Array.isArray(t) ? t.map(String).filter(Boolean) : [], i = String(n || r[0] || "");
		try {
			typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection(r, i) : (e.dataset.mjrSelectedAssetIds = JSON.stringify(r), e.dataset.mjrSelectedAssetId = i);
		} catch (e) {
			console.debug?.(e);
		}
	}, E = (t) => {
		let n = String(t || "").trim();
		if (n) {
			try {
				if (typeof e?._mjrScrollToAssetId == "function") {
					e._mjrScrollToAssetId(n);
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let t = typeof CSS < "u" && CSS?.escape ? CSS.escape(n) : n.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
				e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${t}"]`)?.scrollIntoView?.({
					block: "nearest",
					inline: "nearest"
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, D = (t) => {
		let n = String(t.key || "");
		if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown" && n !== "Home" && n !== "End" || t.ctrlKey || t.altKey || t.metaKey) return !1;
		let r = S();
		if (!Array.isArray(r) || r.length === 0) return !1;
		let i = b(), a = String(i?.id || e?.dataset?.mjrSelectedAssetId || ""), s = r.findIndex((e) => String(e?.id || "") === a), c = s >= 0;
		s < 0 && (s = 0);
		let l = Math.max(1, C()), u = s;
		if (n === "ArrowLeft") --u;
		else if (n === "ArrowRight") u += 1;
		else if (n === "ArrowUp" || n === "ArrowDown") {
			let e = c ? w(a, n === "ArrowDown" ? 1 : -1) : "", t = e ? r.findIndex((t) => String(t?.id || "") === e) : -1;
			t >= 0 ? u = t : u += n === "ArrowDown" ? l : -l;
		} else n === "Home" ? u = 0 : n === "End" && (u = r.length - 1);
		if (u = Math.max(0, Math.min(r.length - 1, u)), c && u === s && n !== "Home" && n !== "End") return !1;
		let d = String(r[u]?.id || "");
		if (!d) return !1;
		if (_(), t.shiftKey) {
			let t = String(e?._mjrSelectionAnchorId || "");
			t ||= a || d;
			let n = r.findIndex((e) => String(e?.id || "") === t), i = n >= 0 ? n : s, o = Math.min(i, u), c = Math.max(i, u), l = r.slice(o, c + 1).map((e) => String(e?.id || "")).filter(Boolean);
			T(l, d);
		} else e._mjrSelectionAnchorId = d, T([d], d);
		E(d);
		try {
			o?.();
		} catch (e) {
			console.debug?.(e);
		}
		return !0;
	}, O = async (n) => {
		if (n.key === "Delete" && (en.open || n.defaultPrevented || n.isComposing || !m || !e.isConnected || n.target?.closest?.("select, [role=textbox], [contenteditable]"))) return;
		let r = n.target;
		if (r && (r.tagName === "INPUT" || r.tagName === "TEXTAREA" || r.isContentEditable) || vt() || gt().scope === "viewer") return;
		if (document.activeElement !== document.body) {
			let t = document.activeElement, n = e.contains(t), r = t && t.contains && t.contains(e), i = t?.closest?.(".mjr-asset-card");
			if (!n && !r && !i) return;
		} else {
			let t = ht();
			if (t && t !== e) return;
		}
		let c = () => {
			n.preventDefault(), n.stopPropagation();
		};
		try {
			if (D(n)) {
				c();
				return;
			}
		} catch (e) {
			console.debug?.(e);
		}
		let l = v(), u = b(), d = t();
		if (fa(n, ca.DOWNLOAD) && u?.filepath) {
			c(), h = !0;
			return;
		}
		let f = !!gt().ratingHotkeysActive;
		if (!n.ctrlKey && !n.altKey && !n.metaKey && !n.shiftKey) {
			if (!f && fa(n, ca.RATING_1) && u?.id) {
				c(), ma(u, 1, s);
				return;
			}
			if (!f && fa(n, ca.RATING_2) && u?.id) {
				c(), ma(u, 2, s);
				return;
			}
			if (!f && fa(n, ca.RATING_3) && u?.id) {
				c(), ma(u, 3, s);
				return;
			}
			if (!f && fa(n, ca.RATING_4) && u?.id) {
				c(), ma(u, 4, s);
				return;
			}
			if (!f && fa(n, ca.RATING_5) && u?.id) {
				c(), ma(u, 5, s);
				return;
			}
			if (!f && fa(n, ca.RATING_RESET) && u?.id) {
				c(), ma(u, 0, s);
				return;
			}
		}
		if ((fa(n, ca.OPEN_VIEWER) || fa(n, ca.OPEN_VIEWER_ALT)) && l.length > 0) {
			c();
			try {
				if (l.length >= 2 && l.length <= 4) g({
					assets: l,
					index: 0
				});
				else {
					let t = [];
					if (Array.isArray(d?.assets) && d.assets.length) t = d.assets;
					else if (typeof e?._mjrGetAssets == "function") {
						let n = e._mjrGetAssets();
						Array.isArray(n) && n.length && (t = n);
					} else t = y().map((e) => e._mjrAsset).filter(Boolean);
					let n = t.findIndex((e) => String(e?.id) === String(u?.id));
					g({
						assets: t,
						index: Math.max(0, n)
					});
				}
			} catch (e) {
				console.error("[GridKeyboard] Open viewer failed:", e);
			}
		} else if (fa(n, ca.METADATA_PANEL) && u) c(), i(u);
		else if (fa(n, ca.COMPARE_AB) && l.length === 2) {
			c();
			try {
				g({
					assets: l,
					index: 0,
					mode: "ab"
				});
			} catch (e) {
				console.debug?.(e);
			}
		} else if (fa(n, ca.SIDE_BY_SIDE) && l.length >= 2 && l.length <= 4) {
			c();
			try {
				g({
					assets: l,
					index: 0,
					mode: "sidebyside"
				});
			} catch (e) {
				console.debug?.(e);
			}
		} else if (fa(n, ca.EDIT_TAGS) && u?.id) c(), a(u);
		else if (fa(n, ca.ADD_TO_COLLECTION) && (l.length > 0 || u)) {
			c();
			let t = l.length > 0 ? l : [u], n = e.getBoundingClientRect();
			await ea({
				x: n.left + n.width / 2,
				y: n.top + n.height / 2,
				assets: t
			});
		} else {
			if (fa(n, ca.REMOVE_FROM_COLLECTION)) {
				let e = d?.collectionId;
				if (e && (l.length > 0 || u)) {
					c();
					try {
						let t = (l.length > 0 ? l : [u]).map((e) => String(e?.filepath || e?.path || e?.file_info?.filepath || "").trim()).filter(Boolean);
						if (!t.length) {
							A(L("toast.removeFromCollectionFailed", "No valid files to remove from collection"), "warning");
							return;
						}
						let n = await se(e, t);
						if (!n?.ok) {
							A(n?.error || L("toast.removeFromCollectionFailed", "Failed to remove from collection"), "error");
							return;
						}
						try {
							window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "remove-from-collection" } }));
						} catch (e) {
							console.debug?.(e);
						}
						A(L("toast.removedFromCollection", "Removed from collection"), "success", 1400);
					} catch (e) {
						A(L("toast.removeFromCollectionError", "Error removing from collection: {error}", { error: e?.message || String(e || "") }), "error");
					}
					return;
				}
			}
			if (fa(n, ca.COPY_PATH) && u?.filepath) {
				c();
				try {
					await navigator.clipboard.writeText(u.filepath), A(L("toast.pathCopied"), "success", 2e3);
				} catch {
					A(L("toast.pathCopyFailed"), "error");
				}
			} else if (fa(n, ca.COPY_FOLDER_PATH) && u?.filepath) c(), await mn(u.filepath);
			else if (fa(n, ca.RENAME) && u?.id) {
				c();
				let e = u.filename || "", t = Gi(await Dt(L("dialog.rename.title", "Rename file"), e), e);
				if (t && t !== e) {
					let e = Hi(t);
					if (!e.valid) {
						A(e.reason, "error");
						return;
					}
					try {
						let e = await je(u, t);
						if (e?.ok) {
							let n = e?.data?.asset;
							n && typeof n == "object" ? Object.assign(u, n) : (u.filename = t, u.filepath = u.filepath?.replace(/[^\\/]+$/, t), u.path &&= String(u.path).replace(/[^\\/]+$/, t), u.file_info && typeof u.file_info == "object" && (u.file_info.filename = t, u.file_info.filepath && (u.file_info.filepath = String(u.file_info.filepath).replace(/[^\\/]+$/, t)), u.file_info.path && (u.file_info.path = String(u.file_info.path).replace(/[^\\/]+$/, t)))), A(L("toast.fileRenamedSuccess"), "success");
							try {
								window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "rename-keyboard" } }));
							} catch (e) {
								console.debug?.(e);
							}
							s();
						} else A(e?.error || L("toast.fileRenameFailed"), "error");
					} catch (e) {
						A(L("toast.errorRenaming", "Error renaming file: {error}", { error: e?.message || String(e || "") }), "error");
					}
				}
			} else if ((fa(n, ca.DELETE) || fa(n, ca.DELETE_ALT)) && (u?.id || u?.filepath || l.length > 0)) {
				if (c(), n.stopImmediatePropagation?.(), p || n.repeat) return;
				p = !0;
				let { deletedIds: t, failedCount: r, deletedByFilepath: i } = await Ji(l.length > 0 ? l : [u], { onProgress: ({ done: e, total: t }) => {
					e < t && A(L("toast.filesDeletingProgress", "Deleting files... ({done}/{total})", {
						done: e,
						total: t
					}), "info", 1600);
				} }).finally(() => {
					p = !1;
				});
				i && e._mjrRefreshGrid?.();
				let a = t.length + i, s = r;
				if (t.length) try {
					let n = e?._mjrRemoveAssets;
					if (typeof n == "function") n(t);
					else for (let n of t) e.querySelector(`[data-mjr-asset-id="${n}"]`)?.remove?.();
				} catch (e) {
					console.debug?.(e);
				}
				s === 0 ? A(L("toast.filesDeletedShort", "{n} files deleted", { n: a }), "success") : A(L("toast.filesDeletedShortPartial", "{success} deleted, {failed} failed", {
					success: a,
					failed: s
				}), "warning");
				try {
					if (typeof e?._mjrSetSelection == "function") {
						let n = l.filter((e) => !t.includes(String(e?.id || ""))).map((e) => String(e?.id || "")).filter(Boolean);
						e._mjrSetSelection(n, n[0] || "");
					}
				} catch (e) {
					console.debug?.(e);
				}
				o();
			} else if (fa(n, ca.SELECT_ALL)) {
				c();
				let t = [];
				try {
					if (Array.isArray(d?.assets) && d.assets.length) t = d.assets.map((e) => String(e?.id || "")).filter(Boolean);
					else if (typeof e?._mjrGetAssets == "function") {
						let n = e._mjrGetAssets();
						Array.isArray(n) && (t = n.map((e) => String(e?.id || "")).filter(Boolean));
					}
				} catch (e) {
					console.debug?.(e);
				}
				if (!t.length) try {
					t = y().map((e) => String(e?._mjrAsset?.id || "")).filter(Boolean);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection(t, t[0] || "") : (y().forEach((e) => {
						e.classList.add("is-selected"), e.setAttribute("aria-selected", "true");
					}), e.dataset.mjrSelectedAssetIds = JSON.stringify(t), e.dataset.mjrSelectedAssetId = String(t[0] || ""));
				} catch (e) {
					console.debug?.(e);
				}
				o();
			} else if (fa(n, ca.DESELECT_ALL)) {
				c();
				try {
					typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection([], "") : (y().filter((e) => e?.classList?.contains?.("is-selected")).forEach((e) => {
						e.classList.remove("is-selected"), e.setAttribute("aria-selected", "false");
					}), delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
				} catch (e) {
					console.debug?.(e);
				}
				o();
			}
		}
	}, k = (e) => {
		if (String(e?.key || "").toLowerCase() !== "s" || !h || (h = !1, vt()) || gt().scope === "viewer") return;
		let t = b();
		t?.filepath && (e.preventDefault?.(), e.stopPropagation?.(), e.stopImmediatePropagation?.(), x(t));
	}, j = () => {
		h = !1;
	}, M = (t) => {
		m = t.composedPath().includes(e);
	}, N = (e) => {
		e.key === "Delete" && O(e);
	}, ee = () => {
		f ||= (c = (e) => {
			e.key !== "Delete" && O(e);
		}, window.addEventListener("pointerdown", M, !0), window.addEventListener("focusin", M, !0), window.addEventListener("keydown", N, !0), l = k, u = j, d = () => _(), document.addEventListener("keydown", c, !0), document.addEventListener("keyup", l, !0), document.addEventListener("dragstart", u, !0), e.addEventListener("pointerdown", d, !0), e.addEventListener("focusin", d, !0), !0);
	}, P = () => {
		if (f && c) {
			window.removeEventListener("pointerdown", M, !0), window.removeEventListener("focusin", M, !0), window.removeEventListener("keydown", N, !0), document.removeEventListener("keydown", c, !0), l && document.removeEventListener("keyup", l, !0), u && document.removeEventListener("dragstart", u, !0), d && (e.removeEventListener("pointerdown", d, !0), e.removeEventListener("focusin", d, !0)), c = null, l = null, u = null, d = null, h = !1;
			try {
				_t(e);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.__MJR_LAST_SELECTION_GRID__ === e && delete window.__MJR_LAST_SELECTION_GRID__;
			} catch (e) {
				console.debug?.(e);
			}
			f = !1;
			for (let e of pa.values()) try {
				clearTimeout(e);
			} catch (e) {
				console.debug?.(e);
			}
			pa.clear();
		}
	};
	return {
		bind: ee,
		unbind: P,
		dispose: () => {
			P();
			for (let e of pa.values()) try {
				clearTimeout(e);
			} catch (e) {
				console.debug?.(e);
			}
			pa.clear();
		}
	};
}
function ga(e) {
	let t = ca[e];
	return t ? da(t) : "";
}
// ui/features/contextmenu/ratingUpdater.ts
var _a = 350, va = /* @__PURE__ */ new Map();
function ya(e) {
	let t = va.get(e);
	if (t) {
		try {
			clearTimeout(t.timer);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t.controller?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		va.delete(e);
	}
}
function ba(e) {
	e && ya(String(e));
}
function xa() {
	for (let e of Array.from(va.keys())) ba(e);
}
function Sa(e, t, { onSuccess: n, onFailure: r, successMessage: i = null, errorMessage: a = null, warnPrefix: o = "[RatingUpdater]" } = {}) {
	if (!e) return;
	ba(e);
	let s = new AbortController(), c = setTimeout(async () => {
		va.delete(String(e));
		try {
			let o = await nt(e, t, { signal: s.signal });
			if (!o?.ok) {
				A(o?.error || a || "Failed to update rating", "error"), r?.(o);
				return;
			}
			i && A(i, "success", 1500), n?.(o);
		} catch (e) {
			ct(e, o, { showToast: !0 }), r?.(e);
		}
	}, _a);
	va.set(String(e), {
		timer: c,
		controller: s
	});
}
// ui/features/workflows/workflowInfoState.ts
var Ca = gr({
	open: !1,
	workflow: null
});
function wa(e) {
	Ca.workflow = e || null, Ca.open = !0;
}
function Ta() {
	Ca.open = !1, Ca.workflow = null;
}
// ui/features/contextmenu/GridContextMenu.ts
var Ea = 1, Da = null, Oa = null;
function ka() {
	return Da ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), Da;
}
function Aa() {
	return Oa ||= import("./chunks/floatingViewerManager-DncHDPVx.mjs").then((e) => e.n), Oa;
}
function ja(e) {
	let t = String(e || "").trim().toLowerCase();
	return t ? t.includes("open graph map") ? "graph-map" : t.includes("open in floating viewer") || t.includes("open floating viewer") ? "floating-viewer" : t.includes("rename") ? "rename" : t.includes("delete") ? "delete" : "" : "";
}
function Ma(e, t, n, r, { disabled: i = !1, closeOnSelect: a = !0, submenu: o = null } = {}) {
	return {
		id: `mjr-grid-menu-item-${Ea++}`,
		type: "item",
		label: String(e || ""),
		iconClass: t ? String(t) : "",
		rightHint: n ? String(n) : "",
		tone: ja(e),
		disabled: !!i,
		closeOnSelect: a,
		submenu: Array.isArray(o) && o.length ? o : null,
		action: typeof r == "function" ? r : null
	};
}
function Na() {
	return {
		id: `mjr-grid-menu-separator-${Ea++}`,
		type: "separator"
	};
}
var Pa = (e) => {
	let t = /* @__PURE__ */ new Set();
	if (!e) return t;
	try {
		let n = e.dataset?.mjrSelectedAssetIds;
		if (n) {
			let e = JSON.parse(n);
			if (Array.isArray(e)) return e.forEach((e) => t.add(String(e))), t;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.querySelectorAll(".mjr-asset-card.is-selected");
		for (let e of n) {
			let n = e.dataset?.mjrAssetId;
			n && t.add(String(n));
		}
	} catch (e) {
		console.debug?.(e);
	}
	return t;
}, Fa = (e) => {
	let t = [];
	if (!e) return t;
	try {
		let t = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (Array.isArray(t) && t.length) return t.filter((e) => e && typeof e == "object");
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.dataset?.mjrSelectedAssetIds;
		if (n) {
			let r = JSON.parse(n);
			if (Array.isArray(r) && r.length) {
				let n = typeof e?._mjrGetAssets == "function" ? e._mjrGetAssets() : [], i = new Set(r.map(String));
				for (let e of n || []) {
					let n = String(e?.id || "");
					n && i.has(n) && t.push(e);
				}
				if (t.length) return t;
			}
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.querySelectorAll(".mjr-asset-card.is-selected");
		for (let e of n) {
			let n = e?._mjrAsset;
			n && t.push(n);
		}
	} catch (e) {
		console.debug?.(e);
	}
	return t;
};
async function Ia(e) {
	let t = String(e?.filepath || e?.path || e?.full_path || "").trim();
	if (!t) return e;
	try {
		let n = await pe(t, { timeoutMs: 25e3 }), r = n?.data?.workflow || n?.workflow || null, i = n?.data?.prompt || n?.prompt || null;
		return !r && !i ? e : {
			...e,
			workflow: r || e?.workflow,
			prompt: i || e?.prompt,
			metadata_raw: {
				...e?.metadata_raw && typeof e.metadata_raw == "object" ? e.metadata_raw : {},
				...r ? { workflow: r } : {},
				...i ? { prompt: i } : {}
			}
		};
	} catch (t) {
		return console.debug?.(t), e;
	}
}
var La = (e) => {
	try {
		let t = e?.filepath || e?.path || e?.file_info?.filepath || "";
		return t ? String(t) : "";
	} catch {
		return "";
	}
}, Ra = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || "").trim();
	return t ? {
		filename: t,
		subfolder: e.subfolder || "",
		type: String(e.type || e.source || "output").toLowerCase(),
		root_id: F(e) || void 0,
		kind: String(e.kind || "").toLowerCase()
	} : null;
}, za = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || e.name || "").trim();
	return t ? {
		filename: t,
		subfolder: e.subfolder || "",
		type: String(e.type || e.source || "output").toLowerCase(),
		root_id: F(e) || void 0
	} : null;
};
function Ba(e, t = "") {
	if (!e) return;
	let n = document.createElement("a");
	n.href = e, t && (n.download = t), document.body.appendChild(n), n.click(), document.body.removeChild(n);
}
async function Va(e) {
	let t = (Array.isArray(e) ? e.filter((e) => !to(e)) : []).map(za).filter(Boolean);
	if (t.length < 2) {
		A("Select at least two files to download a ZIP.", "warning", 2600);
		return;
	}
	let n = "";
	try {
		n = Pe("mjr_", 24);
	} catch (e) {
		ct(e, "[GridContextMenu] Batch ZIP token", { showToast: B.DEBUG_VERBOSE_ERRORS }), A("Could not create a secure ZIP token.", "error");
		return;
	}
	A(`Preparing ZIP for ${t.length} files...`, "info", 1800);
	let r = await it(R.BATCH_ZIP_CREATE, {
		token: n,
		items: t,
		strip_metadata: !1
	});
	if (!r?.ok) {
		A(r?.error || "Failed to create ZIP.", "error");
		return;
	}
	let i = r?.data?.filename || `Majoor_Batch_${t.length}.zip`;
	Ba(ce(n), i), A(`Downloading ${i}...`, "info", 3e3);
}
async function Ha(e) {
	let t = Array.isArray(e) ? e.filter(Boolean) : [], n = await Promise.all(t.map(async (e) => {
		let t = Ra(e);
		if (!t) return null;
		let n = (await Gn({
			post: it,
			endpoint: R.STAGE_TO_INPUT,
			payload: t,
			index: !1
		}))?.relativePath;
		return n ? {
			payload: t,
			relativePath: n,
			droppedExt: String(t.filename || "").split(".").pop() || ""
		} : null;
	}));
	return yn({
		app: O(),
		items: n.filter(Boolean),
		event: null
	});
}
var Ua = (e) => {
	if (e) {
		try {
			if (typeof e?._mjrSetSelection == "function") e._mjrSetSelection([], "");
			else {
				let t = e.querySelectorAll(".mjr-asset-card.is-selected");
				for (let e of t) e.classList.remove("is-selected"), e.setAttribute("aria-selected", "false");
				delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId;
			}
		} catch (e) {
			console.debug?.(e);
		}
		Ct("mjr:selection-changed", { selectedIds: [] }, {
			target: e,
			warnPrefix: "[GridContextMenu]"
		});
	}
}, Wa = (e, t, n, r) => {
	if (!e) return;
	try {
		Ua(e);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t?.classList?.add?.("is-selected"), t?.setAttribute?.("aria-selected", "true");
	} catch (e) {
		console.debug?.(e);
	}
	let i = n?.id == null ? "" : String(n.id);
	if (i) try {
		typeof e?._mjrSetSelection == "function" ? e._mjrSetSelection([i], i) : (e.dataset.mjrSelectedAssetIds = JSON.stringify([i]), e.dataset.mjrSelectedAssetId = i);
	} catch (e) {
		console.debug?.(e);
	}
	if (r && typeof r == "object") try {
		r.selectedAssetIds = i ? [i] : [], r.activeAssetId = i;
	} catch (e) {
		console.debug?.(e);
	}
}, Ga = (e) => {
	let t = [];
	if (!e) return t;
	try {
		let t = e._mjrGetAssets;
		if (typeof t == "function") {
			let e = t();
			if (Array.isArray(e) && e.length) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = e.querySelectorAll(".mjr-asset-card");
		for (let e of n) {
			let n = e?._mjrAsset;
			n && t.push(n);
		}
	} catch (e) {
		console.debug?.(e);
	}
	return t;
}, Ka = (e, t) => {
	try {
		let n = String(t ?? "");
		return (e || []).findIndex((e) => String(e?.id ?? "") === n);
	} catch {
		return -1;
	}
};
function qa(e) {
	if (e == null) return null;
	try {
		return document.querySelector(`[data-mjr-asset-id="${zt(e)}"]`);
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function Ja(e, t = null) {
	let n = qa(e?.id);
	if (!n || !n._mjrAsset || typeof n._mjrAsset != "object") return n;
	try {
		t && typeof t == "object" ? Object.assign(n._mjrAsset, t) : e && typeof e == "object" && Object.assign(n._mjrAsset, e);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
var Ya = (e) => {
	try {
		let t = e ? "grid-contextmenu" : "grid-contextmenu-global";
		window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: t } }));
	} catch (e) {
		console.debug?.(e);
	}
};
async function Xa(e, t) {
	if (!e) return {
		ok: !1,
		error: "Missing asset"
	};
	let n = {
		filename: String(e.filename || "").trim(),
		subfolder: String(e.subfolder || "").trim(),
		type: String(e.type || e.source || "output").trim().toLowerCase() || "output",
		root_id: String(e.root_id || e.rootId || e?.file_info?.root_id || "").trim() || void 0
	};
	if (!n.filename) return {
		ok: !1,
		error: "Missing filename"
	};
	let r = await it(R.INDEX_FILES, {
		files: [n],
		incremental: !1
	});
	if (!r?.ok) return r || {
		ok: !1,
		error: "Index refresh failed"
	};
	if (e?.id != null) try {
		let t = await Le(e.id);
		if (t?.ok && t?.data && typeof t.data == "object") {
			Object.assign(e, t.data);
			let n = Ja(e, t.data), r = n?.querySelector?.(".mjr-workflow-dot");
			if (r) {
				let e = Gt(n._mjrAsset);
				e && r.replaceWith(e);
			}
		}
	} catch (e) {
		console.debug?.(e);
	}
	return Ya(t), {
		ok: !0,
		data: { refreshed: !0 }
	};
}
function Za(e, t, n) {
	let r = e?.id;
	try {
		e.rating = t;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		n?.();
	} catch (e) {
		console.debug?.(e);
	}
	r ? Sa(String(r), t, {
		successMessage: t > 0 ? `Rating set to ${t} stars` : "Rating cleared",
		errorMessage: "Failed to update rating",
		warnPrefix: "[GridContextMenu]",
		onSuccess: () => {
			Ct(It, {
				assetId: String(r),
				rating: t
			}, { warnPrefix: "[GridContextMenu]" });
		},
		onFailure: (e) => {
			ct(e, "[GridContextMenu] Rating update", { showToast: B.DEBUG_VERBOSE_ERRORS });
		}
	}) : nt(e, t).catch((e) => {
		ct(e, "[GridContextMenu] Rating update", { showToast: B.DEBUG_VERBOSE_ERRORS });
	});
}
function Qa(e) {
	let t = String(e?.scope || "").toLowerCase();
	return t === "custom" || t === "input" || t === "output";
}
function $a() {
	try {
		return !!(jt()?.browser?.showFolders ?? !1);
	} catch {
		return !1;
	}
}
function eo(e) {
	return String(e?.scope || "").toLowerCase() === "workflow";
}
function to(e) {
	return String(e?.kind || "").toLowerCase() === "folder";
}
function no(e) {
	return String(e?.kind || "").toLowerCase() === "workflow";
}
function ro(e) {
	if (!e || to(e) || no(e)) return !1;
	let t = La(e);
	if (!t) return !1;
	let n = String(e?.kind || "").toLowerCase();
	if (n === "image" || n === "video") return !0;
	let r = String(t.split(".").pop() || "").toLowerCase();
	return [
		"png",
		"jpg",
		"jpeg",
		"webp",
		"gif",
		"mp4",
		"webm",
		"mov",
		"mkv",
		"avi",
		"m4v"
	].includes(r);
}
async function io(e) {
	let t = String(e?.filepath || e?.path || e?.full_path || "").trim();
	if (!t) {
		A(L("toast.workflowMissingPath", "Workflow file path is missing."), "error");
		return;
	}
	let n = O();
	if (We(n) === !0 && !await Tt(L("dialog.workflowLoadReplaceDirty", "Current canvas has unsaved changes. Replace it with this workflow?"), L("tab.workflow", "Workflow"))) return;
	let r = await pe(t, { timeoutMs: 3e4 }), i = r?.data?.workflow || r?.workflow || null;
	if (!r?.ok || !i || typeof i != "object") {
		A(r?.error || L("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let a = d(i, n);
	if (a.ok) {
		try {
			await ee({ filepath: t }, { timeoutMs: 1e4 });
		} catch (e) {
			console.debug?.(e);
		}
		A(L("toast.workflowLoaded", "Workflow loaded"), "success", 1800);
	} else {
		let e = be(t, { inline: !0 });
		try {
			e && typeof window < "u" && window.open(e, "_blank", "noopener,noreferrer");
		} catch (e) {
			console.debug?.(e);
		}
		A(L("toast.workflowImportFallback", "ComfyUI workflow import is unavailable in this frontend. Opened workflow JSON for manual import."), "warn"), a.mode === "new-tab" && A(L("toast.workflowLoadedNewTab", "Workflow loaded in a new ComfyUI tab."), "success");
	}
}
function ao(e) {
	try {
		window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: e } }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function oo(e) {
	let t = String(e?.filepath || "").trim(), n = await Se({ filepath: t }, { timeoutMs: 3e4 });
	n?.ok ? (A(L("toast.workflowSaved", "Workflow saved"), "success", 1800), ao("workflow-duplicate")) : A(n?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function so(e) {
	let t = String(e?.filepath || "").trim(), n = String(e?.display_name || e?.filename || "").replace(/\.json$/i, ""), r = await Dt(L("ctx.renameWorkflow", "Rename workflow"), n, L("tab.workflow", "Workflow")), i = String(r || "").trim();
	if (!i) return;
	let a = await et({
		filepath: t,
		name: i
	}, { timeoutMs: 3e4 });
	a?.ok ? (A(L("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-rename")) : A(a?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function co(e) {
	let t = String(e?.filepath || "").trim(), n = String(e?.subfolder || "").trim(), r = await Dt(L("dialog.workflowCategory", "Workflow category"), n, L("tab.workflow", "Workflow"));
	if (r == null) return;
	let i = await et({
		filepath: t,
		category: String(r || "")
	}, { timeoutMs: 3e4 });
	i?.ok ? (A(L("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-categorize")) : A(i?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function lo(e) {
	let t = String(e?.filepath || "").trim();
	if (!t) {
		A(L("toast.noFilePath"), "error");
		return;
	}
	let n = await Me({
		filepath: t,
		limit: 12
	}, { timeoutMs: 15e3 });
	if (!n?.ok) {
		A(n?.error || L("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let r = Array.isArray(n.data) ? n.data : [];
	if (!r.length) {
		A(L("toast.workflowThumbnailNoCandidates", "No linked outputs are available for this workflow yet."), "warning", 2600);
		return;
	}
	let i = await Tn({
		title: L("ctx.setWorkflowThumbnail", "Set workflow thumbnail"),
		workflow: e,
		items: r
	});
	if (!i?.filepath) return;
	let o = await a({
		filepath: t,
		source_filepath: i.filepath
	}, { timeoutMs: 3e4 });
	o?.ok ? (A(L("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-thumbnail")) : A(o?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function uo(e) {
	let t = String(e?.filepath || "").trim();
	if (!t) {
		A(L("toast.workflowMissingPath", "Workflow file path is missing."), "error");
		return;
	}
	let n = await pe(t, { timeoutMs: 3e4 });
	if (!n?.ok) {
		A(n?.error || L("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let r = n?.data?.workflow || n?.workflow || null;
	if (!r || typeof r != "object") {
		A(L("toast.workflowLoadFailed", "Failed to load workflow."), "error");
		return;
	}
	let i = String(e?.filename || e?.display_name || "workflow.json").replace(/[\\/:*?"<>|]+/g, "_").replace(/\.json$/i, "") || "workflow", a = new Blob([`${JSON.stringify(r, null, 2)}\n`], { type: "application/json" }), o = URL.createObjectURL(a);
	try {
		let e = document.createElement("a");
		e.href = o, e.download = `${i}.json`, e.rel = "noopener", document.body.appendChild(e), e.click(), e.remove(), A(L("toast.workflowExported", "Workflow exported"), "success", 1800);
	} finally {
		setTimeout(() => URL.revokeObjectURL(o), 5e3);
	}
}
async function fo(e) {
	let t = La(e);
	if (!t) {
		A(L("toast.noFilePath"), "error");
		return;
	}
	let n = await wn({
		title: L("ctx.assignAsWorkflowThumbnail", "Use as workflow thumbnail"),
		sourceAsset: e
	}), r = String(n?.filepath || "").trim();
	if (!r) return;
	let i = String(e?.kind || "").toLowerCase() === "video" || /\.(mp4|webm|mov|mkv|avi|m4v)$/i.test(t);
	A(i ? L("toast.workflowThumbnailConverting", "Preparing a 5 second animated workflow thumbnail...") : L("toast.workflowThumbnailApplying", "Applying workflow thumbnail..."), "info", 2200);
	let o = await a({
		filepath: r,
		source_filepath: t
	}, { timeoutMs: i ? 75e3 : 3e4 });
	o?.ok ? (A(L("toast.workflowUpdated", "Workflow updated"), "success", 1800), ao("workflow-thumbnail-assign")) : A(o?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
}
async function po(e) {
	let t = String(e?.filepath || "").trim();
	if (!await Tt(L("dialog.deleteWorkflowConfirm", "Delete this workflow JSON and its adjacent thumbnail files?"), L("ctx.deleteWorkflow", "Delete workflow"))) return;
	let n = await Fe({ filepath: t }, { timeoutMs: 3e4 });
	n?.ok ? (A(L("toast.workflowDeleted", "Workflow deleted"), "success", 1800), ao("workflow-delete")) : A(n?.error || L("toast.fileDeleteFailed", "Failed to delete file."), "error");
}
function mo(e) {
	let t = Pa(e), n = Fa(e), r = n.length || t.size;
	return {
		selectedIds: t,
		selectedAssetsNow: n,
		effectiveSelectionCount: r,
		isMultiSelected: r > 1,
		hasSelection: r > 0
	};
}
function ho(e, t, n = null) {
	let r = (e) => "*".repeat(e) + "o".repeat(Math.max(0, 5 - e)), i = (t) => {
		Ja(e, { rating: t });
	}, a = Array.isArray(n) && n.length >= 2, o = async (t) => {
		if (a) try {
			await oa(n, t);
		} catch (e) {
			ct(e, "[GridContextMenu] Bulk rating", { showToast: B.DEBUG_VERBOSE_ERRORS });
		}
		else Za(e, t, () => i(t));
	};
	return [
		Ma(r(5), "pi pi-star", null, async () => {
			await o(5);
		}, { disabled: !t }),
		Ma(r(4), "pi pi-star", null, async () => {
			await o(4);
		}, { disabled: !t }),
		Ma(r(3), "pi pi-star", null, async () => {
			await o(3);
		}, { disabled: !t }),
		Ma(r(2), "pi pi-star", null, async () => {
			await o(2);
		}, { disabled: !t }),
		Ma(r(1), "pi pi-star", null, async () => {
			await o(1);
		}, { disabled: !t }),
		Na(),
		Ma(L("ctx.resetRating", "Reset rating"), "pi pi-star", "0", async () => {
			await o(0);
		}, { disabled: !t })
	];
}
function go(e, t) {
	let n = String(t?.dataset?.mjrScope || "").toLowerCase();
	if (n !== "input" && n !== "output") return e;
	let r = String(e || "").trim().replaceAll("\\", "/");
	return r ? `mjr://${n}/${r}` : `mjr://${n}`;
}
function _o({ currentPath: e, gridContainer: t } = {}) {
	return [Ma(L("ctx.createFolderHere", "Create folder here..."), "pi pi-plus", null, async () => {
		try {
			let n = await Dt(L("dialog.newFolderName", "New folder name"), ""), r = String(n || "").trim();
			if (!r) return;
			let i = await Te({
				op: "create",
				path: go(e, t),
				name: r
			});
			if (!i?.ok) {
				A(i?.error || "Failed to create folder", "error");
				return;
			}
			Ya(t), A(L("toast.folderCreated", "Folder created: {name}", { name: r }), "success");
		} catch (e) {
			A(L("toast.createFolderFailedDetail", "Create folder failed: {error}", { error: e?.message || String(e || "") }), "error");
		}
	})];
}
function vo({ asset: e, gridContainer: t, panelState: n } = {}) {
	let r = String(e?.filepath || "").trim(), i = [Ma(L("ctx.openFolder", "Open folder"), "pi pi-folder-open", null, () => {
		try {
			t.dispatchEvent(new CustomEvent("mjr:open-folder-asset", {
				bubbles: !0,
				detail: { asset: e }
			}));
		} catch (e) {
			console.debug?.(e);
		}
	}), Ma(L("ctx.pinAsBrowserRoot"), "pi pi-bookmark", null, async () => {
		if (!r) {
			A(L("toast.unableResolveFolderPath"), "error");
			return;
		}
		let t = await Dt(L("dialog.browserRootLabelOptional"), String(e?.filename || ""));
		if (t == null) return;
		let n = await it(R.CUSTOM_ROOTS, {
			path: r,
			label: String(t || "").trim() || void 0
		});
		if (!n?.ok) A(n?.error || L("toast.pinFolderFailed"), "error");
		else {
			A(L("toast.folderPinnedAsBrowserRoot"), "success");
			try {
				window.dispatchEvent(new CustomEvent("mjr:custom-roots-changed", { detail: { preferredId: String(n?.data?.id || "") } }));
			} catch (e) {
				console.debug?.(e);
			}
		}
	})];
	return Qa(n) && r && i.push(Na(), Ma(L("ctx.createFolderHere"), "pi pi-plus", null, async () => {
		try {
			let e = await Dt(L("dialog.newFolderName"), ""), n = String(e || "").trim();
			if (!n) return;
			let i = await Te({
				op: "create",
				path: r,
				name: n
			});
			if (!i?.ok) {
				A(i?.error || L("toast.createFolderFailed"), "error");
				return;
			}
			Ya(t), A(L("toast.folderCreated", { name: n }), "success");
		} catch (e) {
			A(L("toast.createFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	}), Ma(L("ctx.renameFolder"), "pi pi-pencil", null, async () => {
		try {
			let n = String(e?.filename || "").trim(), i = await Dt(L("dialog.renameFolder"), n), a = String(i || "").trim();
			if (!a || a === n) return;
			let o = await Te({
				op: "rename",
				path: r,
				name: a
			});
			if (!o?.ok) {
				A(o?.error || L("toast.renameFolderFailed"), "error");
				return;
			}
			Ya(t), A(L("toast.folderRenamed"), "success");
		} catch (e) {
			A(L("toast.renameFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	}), Ma(L("ctx.moveFolder"), "pi pi-arrow-right", null, async () => {
		try {
			let e = await Dt(L("dialog.destinationDirectoryPath"), ""), n = String(e || "").trim();
			if (!n) return;
			let i = await Te({
				op: "move",
				path: r,
				destination: n
			});
			if (!i?.ok) {
				A(i?.error || L("toast.moveFolderFailed"), "error");
				return;
			}
			Ya(t), A(L("toast.folderMoved"), "success");
		} catch (e) {
			A(L("toast.moveFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	}), Ma(L("ctx.deleteFolder"), "pi pi-trash", null, async () => {
		try {
			let n = String(e?.filename || L("label.thisFolder", "this folder"));
			if (!await Tt(L("dialog.deleteFolderRecursive", { name: n }))) return;
			let i = await Te({
				op: "delete",
				path: r,
				recursive: !0
			});
			if (!i?.ok) {
				A(i?.error || L("toast.deleteFolderFailed"), "error");
				return;
			}
			Ya(t), A(L("toast.folderDeleted"), "success");
		} catch (e) {
			A(L("toast.deleteFolderFailedDetail", { error: e?.message || String(e || "") }), "error");
		}
	})), i;
}
function yo({ asset: e, card: t, gridContainer: n, panelState: r, pointerX: i, pointerY: a, selection: o } = {}) {
	let { selectedIds: s, selectedAssetsNow: c, effectiveSelectionCount: l, isMultiSelected: u, hasSelection: d } = o, f = [], p = eo(r), m = ({ assets: e = [], index: t = 0, mode: n = "" } = {}) => ka().then((r) => r.requestViewerOpen({
		assets: e,
		index: t,
		mode: n
	})).catch((e) => console.debug?.(e));
	if (no(e)) {
		if (f.push(Ma(L("ctx.loadWorkflow", "Load workflow"), "pi pi-sitemap", null, () => io(e)), Ma(L("ctx.duplicateWorkflow", "Duplicate workflow"), "pi pi-copy", null, () => oo(e)), Ma(L("ctx.renameWorkflow", "Rename workflow"), "pi pi-pencil", null, () => so(e)), Ma(L("ctx.categorizeWorkflow", "Set workflow category"), "pi pi-folder", null, () => co(e)), Ma(L("ctx.setWorkflowThumbnail", "Set workflow thumbnail"), "pi pi-image", null, () => lo(e)), Ma(L("ctx.editWorkflowInfo", "Edit infos"), "pi pi-info-circle", null, () => wa(e)), Ma(L("ctx.exportWorkflow", "Export workflow"), "pi pi-download", null, () => uo(e)), Ma(L("ctx.copyFolderPath", "Copy folder path"), "pi pi-folder", null, () => mn(e?.filepath)), Ma(L("ctx.deleteWorkflow", "Delete workflow"), "pi pi-trash", null, () => po(e)), Na()), p) return f.push(Ma("Open Graph Map", "pi pi-sitemap", null, async () => {
			try {
				let t = await Ia(e), { floatingViewerManager: n } = await Aa();
				await n.openAssets({
					assets: [t],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e);
			}
		})), f;
	} else if (p) return f;
	f.push(Ma(L("btn.openAssetWorkflow", "Open workflow"), "pi pi-external-link", null, () => Nt(e)), Ma("Open Viewer", "pi pi-image", ga("OPEN_VIEWER"), () => {
		try {
			let t = (d ? Fa(n) : []).filter((e) => !to(e)), r = t.length;
			if (r >= 2 && r <= 4) {
				m({
					assets: t,
					index: 0
				});
				return;
			}
			let i = Ga(n).filter((e) => !to(e)), a = Ka(i, e?.id);
			if (!i.length || a < 0) return;
			m({
				assets: i,
				index: Math.max(0, a)
			});
		} catch (e) {
			console.debug?.(e);
		}
	}), Ma("Open in Floating Viewer", "pi pi-window-maximize", ga("OPEN_FLOATING_VIEWER"), async () => {
		try {
			let { floatingViewerManager: t } = await Aa(), r = (d ? Fa(n) : []).filter((e) => !to(e));
			if (r.length) {
				await t.openAssets({
					assets: r,
					index: Math.max(0, r.findIndex((t) => String(t?.id || "") === String(e?.id || "")))
				});
				return;
			}
			await t.openAssets({
				assets: [e],
				index: 0
			});
		} catch (e) {
			console.debug?.(e);
		}
	}), Ma("Load Asset", "pi pi-upload", "L / L+Drop", async () => {
		let t = (d ? Fa(n) : []).filter((e) => !to(e));
		await Ha(t.length ? t : [e]) || A("Failed to create a loader node for this asset.", "error");
	}), Ma("Open Graph Map", "pi pi-sitemap", null, async () => {
		try {
			let t = await Ia(e), { floatingViewerManager: n } = await Aa();
			await n.openAssets({
				assets: [t],
				index: 0,
				mode: "graph"
			});
		} catch (e) {
			console.debug?.(e);
		}
	}), Ma(L("ctx.showMetadataPanel", "Show metadata panel"), "pi pi-info-circle", ga("METADATA_PANEL"), () => {
		try {
			Wa(n, t, e, r);
			let i = n?._mjrOpenDetails;
			typeof i == "function" && i();
		} catch (e) {
			console.debug?.(e);
		}
	})), ro(e) && f.push(Ma(L("ctx.assignAsWorkflowThumbnail", "Use as workflow thumbnail"), "pi pi-image", null, () => fo(e)));
	let h = (d ? c : []).filter((e) => !to(e)), g = h.length;
	g === 2 && f.push(Ma("Compare A/B (2 selected)", "pi pi-clone", ga("COMPARE_AB"), () => {
		try {
			m({
				assets: h,
				index: 0,
				mode: "ab"
			});
		} catch (e) {
			console.debug?.(e);
		}
	})), g >= 2 && g <= 4 && f.push(Ma(`Side-by-side (2x2) (${g} selected)`, "pi pi-table", ga("SIDE_BY_SIDE"), () => {
		try {
			m({
				assets: h,
				index: 0,
				mode: "sidebyside"
			});
		} catch (e) {
			console.debug?.(e);
		}
	})), f.push(Ma(L("ctx.copyFolderPath", "Copy folder path"), "pi pi-folder", ga("COPY_FOLDER_PATH"), () => mn(La(e)), { disabled: !La(e) }), Ma(L("ctx.collectFiles", "Collect files"), "pi pi-box", null, async () => {
		A(L("toast.collectingFiles", "Collecting files..."), "info", 2500);
		let t = await _(e);
		if (!t?.ok) {
			A(t?.error || L("toast.collectFilesFailed", "Collect files failed"), "error");
			return;
		}
		let n = t?.data || {}, r = Array.isArray(n.missing) ? n.missing.length : 0, i = n.fallback_used ? L("toast.collectFallbackDir", "output folder (source folder not writable)") : L("toast.collectSameDir", "asset folder"), a = L("toast.collectedFiles", "Collected {name} in {where}", {
			name: String(n.zip_name || "zip"),
			where: i
		});
		r > 0 && (a += ` — ${r} ${L("toast.collectMissingInputs", "input(s) missing")}`), A(a, r > 0 ? "warning" : "success", 6e3);
	}, { disabled: !La(e) }), Ma(L("ctx.copyPath", "Copy path"), "pi pi-copy", ga("COPY_PATH"), async () => {
		let t = e?.filepath ? String(e.filepath) : "";
		if (!t) A(L("toast.noFilePath"), "error");
		else try {
			await navigator.clipboard.writeText(t), A(L("toast.pathCopied"), "success", 2e3);
		} catch (e) {
			console.warn(L("log.clipboardCopyFailed", "Clipboard copy failed"), e), A(L("toast.pathCopyFailed"), "error");
		}
	}), Ma(L("ctx.download", "Download"), "pi pi-download", ga("DOWNLOAD"), () => {
		if (!e?.filepath) return;
		let t = be(e.filepath), n = e.filename || "download";
		Ba(t, n), A(L("toast.downloadingFile", "Downloading {filename}...", { filename: n }), "info", 3e3);
	}, { disabled: !e?.filepath }), Ma(`Download selected as ZIP (${g})`, "pi pi-file-zip", null, async () => {
		await Va(h);
	}, { disabled: g < 2 }), Ma("Add to collection...", "pi pi-bookmark", ga("ADD_TO_COLLECTION"), async () => {
		let t = Fa(n);
		await ea({
			x: i,
			y: a,
			assets: t.length ? t : [e]
		});
	}));
	let v = String(r?.collectionId || "").trim();
	if (v) {
		let t = Fa(n), r = (t.length ? t : [e]).map(La).filter(Boolean), i = r.length > 1 ? `Remove from collection (${r.length})` : "Remove from collection";
		f.push(Ma(i, "pi pi-bookmark", null, async () => {
			if (!r.length) {
				A(L("toast.noFilePath"), "error");
				return;
			}
			let e = await se(v, r);
			e?.ok ? Ya(n) : A(e?.error || L("toast.removeFromCollectionFailed"), "error");
		}));
	}
	let y = !!(e?.id || La(e)), b = String(e?.id ?? ""), S = b && g >= 2 && h.some((e) => e && String(e?.id ?? "") === b) ? h : null, C = e?.id == null ? "" : String(e.id), w = u && s.size >= 2 && C && s.has(C) ? Array.from(s, String) : null, T = w ? L("ctx.setRatingN", "Set rating ({n} selected)", { n: w.length }) : L("ctx.setRating", "Set rating");
	return f.push(Na(), Ma(S ? L("ctx.editTagsSelected", "Edit tags ({count} selected)", { count: S.length }) : L("ctx.editTags", "Edit tags"), "pi pi-tags", ga("EDIT_TAGS"), () => {
		S ? xo(i + 6, a + 6, S) : bo(i + 6, a + 6, e, () => {
			Ja(e, { tags: Array.isArray(e?.tags) ? [...e.tags] : [] });
		});
	}, { closeOnSelect: !1 }), Na(), Ma(T, "pi pi-star", "1-5 >", null, {
		disabled: !y,
		closeOnSelect: !1,
		submenu: ho(e, y, w)
	}), Na(), Ma(L("ctx.resetIndexFile", "Reset index (this file)"), "pi pi-refresh", null, async () => {
		if (e?.filename || e?.id) {
			A(L("toast.rescanningFile", "Rescanning file..."), "info", 1600);
			try {
				let t = await Xa(e, n);
				t?.ok ? A(L("toast.metadataRefreshed", "Metadata refreshed{suffix}", { suffix: "" }), "success", 1800) : A(t?.error || L("toast.resetFailed", "Failed to reset index"), "error");
			} catch (e) {
				A(`${L("toast.resetFailed", "Failed to reset index")}: ${e?.message || String(e || "")}`, "error");
			}
		}
	}, { disabled: !(e?.filename || e?.id) }), Ma("Rename...", "pi pi-pencil", ga("RENAME"), async () => {
		if (!(e?.id || La(e))) return;
		let t = e.filename || "", r = Gi(await Dt(L("dialog.rename.title", "Rename file"), t), t);
		if (!r || r === t) return;
		let i = Hi(r);
		if (!i.valid) A(i.reason, "error");
		else try {
			let t = await je(e, r);
			if (!t?.ok) {
				A(t?.error || L("toast.fileRenameFailed"), "error");
				return;
			}
			let i = t?.data?.asset;
			i && typeof i == "object" ? (Object.assign(e, i), Ja(e, i)) : (e.filename = r, e.filepath &&= String(e.filepath).replace(/[^\\/]+$/, r), e.path &&= String(e.path).replace(/[^\\/]+$/, r), e.file_info && typeof e.file_info == "object" && (e.file_info.filename = r, e.file_info.filepath && (e.file_info.filepath = String(e.file_info.filepath).replace(/[^\\/]+$/, r)), e.file_info.path && (e.file_info.path = String(e.file_info.path).replace(/[^\\/]+$/, r))), Ja(e, {
				filename: e.filename,
				filepath: e.filepath,
				path: e.path,
				file_info: e.file_info
			}));
			let a = qa(e.id)?.querySelector?.(".mjr-filename");
			a && (a.textContent = e.filename || r), A(L("toast.fileRenamedSuccess"), "success"), Ya(n);
		} catch (e) {
			A(L("toast.errorRenaming", "Error renaming file: {error}", { error: e?.message || String(e || "") }), "error");
		}
	}, { disabled: !(e?.id || La(e)) })), u ? f.push(Ma(`Delete ${l} files...`, "pi pi-trash", ga("DELETE"), async () => {
		if (await Ki(Number(l) || 0)) try {
			let { deletedIds: t, failedCount: i, deletedByFilepath: a } = await Ji(c.length ? c : [e], { onProgress: ({ done: e, total: t }) => {
				e < t && A(L("toast.filesDeletingProgress", "Deleting files... ({done}/{total})", {
					done: e,
					total: t
				}), "info", 1600);
			} }), o = t.length + a, s = i;
			if (t.length) {
				let e = yi(n, t);
				r && Array.isArray(e?.selectedIds) && (r.selectedAssetIds = e.selectedIds, r.activeAssetId = e.selectedIds[0] || "");
			}
			a > 0 && Ya(n), s === 0 ? A(L("toast.filesDeletedSuccessN", "{n} files deleted successfully!", { n: o }), "success") : A(L("toast.filesDeletedPartial", "{success} files deleted, {failed} failed.", {
				success: o,
				failed: s
			}), "warning");
		} catch (e) {
			A(L("toast.errorDeleting", "Error deleting file: {error}", { error: e?.message || String(e || "") }), "error");
		}
	})) : f.push(Ma(L("ctx.delete", "Delete"), "pi pi-trash", ga("DELETE"), async () => {
		if (await Ki(1, e?.filename)) try {
			let t = await x(e);
			if (!t?.ok) {
				A(t?.error || L("toast.fileDeleteFailed"), "error");
				return;
			}
			if (e?.id) {
				let t = yi(n, [String(e.id)]);
				r && Array.isArray(t?.selectedIds) && (r.selectedAssetIds = t.selectedIds, r.activeAssetId = t.selectedIds[0] || "");
			} else Ya(n);
			A(L("toast.fileDeletedSuccess"), "success");
		} catch (e) {
			A(L("toast.errorDeleting", "Error deleting file: {error}", { error: e?.message || String(e || "") }), "error");
		}
	}, { disabled: !(e?.id || La(e)) })), f;
}
function bo(e, t, n, r) {
	n && Qt({
		x: e,
		y: t,
		asset: n,
		onChanged: r
	});
}
function xo(e, t, n) {
	let r = Array.isArray(n) ? n.filter(Boolean) : [];
	r.length < 2 || Qt({
		x: e,
		y: t,
		assets: r
	});
}
function So({ gridContainer: e, getState: t = () => ({}) } = {}) {
	if (!e) return;
	if (e._mjrGridContextMenuBound && typeof e._mjrGridContextMenuUnbind == "function") return e._mjrGridContextMenuUnbind;
	let n = async (n) => {
		let r = (() => {
			try {
				return t?.() || {};
			} catch {
				return {};
			}
		})(), i = Lt(n.target, ".mjr-asset-card");
		if (!i) {
			if (!Qa(r)) return;
			let t = String(e?.dataset?.mjrScope || "").toLowerCase(), i = String(e?.dataset?.mjrSubfolder || "").trim(), a = (t === "input" || t === "output") && $a();
			if (!i && !a) return;
			n.preventDefault(), n.stopPropagation(), qt({
				x: n.clientX,
				y: n.clientY,
				items: _o({
					currentPath: i,
					gridContainer: e
				})
			});
			return;
		}
		n.preventDefault(), n.stopPropagation();
		let a = i._mjrAsset;
		if (!a) return;
		let o = mo(e), s = to(a) ? vo({
			asset: a,
			gridContainer: e,
			panelState: r
		}) : yo({
			asset: a,
			card: i,
			gridContainer: e,
			panelState: r,
			pointerX: n.clientX,
			pointerY: n.clientY,
			selection: o
		});
		qt({
			x: n.clientX,
			y: n.clientY,
			items: s
		});
	};
	try {
		e.addEventListener("contextmenu", n);
	} catch (e) {
		console.error("[GridContextMenu] Failed to bind:", e);
	}
	e._mjrGridContextMenuBound = !0;
	let r = () => {
		try {
			e.removeEventListener("contextmenu", n);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrGridContextMenuBound = !1;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrGridContextMenuUnbind = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			xa();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			$t();
		} catch (e) {
			console.debug?.(e);
		}
	};
	return e._mjrGridContextMenuUnbind = r, r;
}
// ui/features/panel/controllers/ratingHotkeysController.ts
var Co = It;
function wo(e) {
	let t = String(e ?? "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function To(e, t = null) {
	if (!e) return [];
	try {
		let t = Array.from(yt(e));
		if (t.length) return t;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = t?.closest?.(".mjr-asset-card"), r = n?._mjrAsset?.id ?? n?.dataset?.mjrAssetId;
		if (n && e.contains(n) && r != null) return [String(r)];
	} catch (e) {
		console.debug?.(e);
	}
	return [];
}
function Eo(e, t) {
	try {
		return e?.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${wo(t)}"]`);
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function Do(e, t, n) {
	if (!e) return;
	let r = e._mjrAsset;
	r && (r.rating = n);
	try {
		let r = e.querySelector(".mjr-thumb");
		if (!r) return;
		let i = e.querySelector(".mjr-rating-badge"), a = t ? t(n || 0) : null;
		i && a ? i.replaceWith(a) : i && !a ? i.remove() : !i && a && r.appendChild(a);
	} catch (e) {
		console.debug?.(e);
	}
}
async function Oo(e, t, n = 5) {
	let r = Math.max(1, Number(n) || 1), i = 0, a = [], o = async () => {
		for (; i < e.length;) {
			let n = i;
			i += 1;
			try {
				await t(e[n], n);
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	for (let t = 0; t < Math.min(r, e.length); t += 1) a.push(o());
	await Promise.all(a);
}
function ko({ gridContainer: e, createRatingBadge: t } = {}) {
	let n = !1, r = null, i = null, a = async (e, t) => {
		if (e != null) {
			try {
				let n = await nt(e, t);
				if (!n?.ok) {
					A(n?.error || L("toast.ratingUpdateFailed"), "error");
					return;
				}
				A(L("toast.ratingSetN", { n: t }), "success", 1500);
			} catch {
				A(L("toast.ratingUpdateError"), "error");
				return;
			}
			try {
				window.dispatchEvent(new CustomEvent(Co, { detail: {
					assetId: String(e),
					rating: t
				} }));
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	return {
		bind: () => {
			if (!n && e) {
				n = !0, mt(!0), r = async (t) => {
					if (vt() || gt().scope === "viewer" || t.defaultPrevented) return;
					let n = (e) => !!(e?.isContentEditable || e?.closest?.("input, textarea, select, [contenteditable]:not([contenteditable='false'])"));
					if (t.isComposing || n(t.target) || n(document.activeElement)) return;
					let r = String(t.key || "");
					if (r !== "0" && r !== "1" && r !== "2" && r !== "3" && r !== "4" && r !== "5" || document.querySelector(".mjr-studio")) return;
					let i = e.contains(t.target) || e === t.target, o = !!t.target?.closest?.(".mjr-mfv"), s = !!document.querySelector(".mjr-mfv.is-visible");
					if (!i && !o && !s) return;
					let c = r === "0" ? 0 : Number(r);
					if (!Number.isFinite(c)) return;
					let l = To(e, t.target);
					l.length && (t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation?.(), l.length >= 2 ? await oa(l, c) : await Oo(l, (e) => a(e, c), 5));
				}, i = (n) => {
					let r = n?.detail || {}, i = r.assetId ?? r.id ?? null, a = Number(r.rating);
					if (!i || !Number.isFinite(a)) return;
					let o = Eo(e, i);
					o && Do(o, t, a);
				};
				try {
					window.addEventListener("keydown", r, { capture: !0 });
				} catch (e) {
					console.debug?.(e);
				}
				try {
					window.addEventListener(Co, i);
				} catch (e) {
					console.debug?.(e);
				}
			}
		},
		dispose: () => {
			if (n) {
				n = !1, mt(!1);
				try {
					window.removeEventListener("keydown", r, { capture: !0 });
				} catch (e) {
					console.debug?.(e);
				}
				try {
					window.removeEventListener(Co, i);
				} catch (e) {
					console.debug?.(e);
				}
				r = null, i = null;
			}
		}
	};
}
// ui/features/grid/StackGroupCards.ts
function Ao(e) {
	if (!e || e.dataset?.mjrOverlayButtonBound === "1") return e;
	try {
		e.dataset.mjrOverlayButtonBound = "1";
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.draggable = !1;
	} catch (e) {
		console.debug?.(e);
	}
	let t = (e) => {
		e.stopPropagation();
	}, n = (e) => {
		e.stopPropagation(), e.preventDefault();
	};
	return e.addEventListener("pointerdown", t), e.addEventListener("mousedown", n), e.addEventListener("touchstart", t, { passive: !0 }), e.addEventListener("dblclick", t), e.addEventListener("keydown", t), e.addEventListener("dragstart", n), e;
}
function jo(e, t, n = null, r = "mjr-stack-group-button-count") {
	e.textContent = "";
	let i = document.createElement("span");
	if (i.className = t, e.appendChild(i), n != null) {
		let t = document.createElement("span");
		t.className = r, t.textContent = String(n), e.appendChild(t);
	}
}
function Mo(e) {
	return String(e?.dataset?.mjrGroupStacks || "") === "1";
}
function No(e) {
	let t = String(e?.stack_id || "").trim();
	return t ? `stack:${t}` : "";
}
function Po(e, t, n) {
	return Mo(e) && No(t) || n;
}
function Fo(e) {
	try {
		e._mjrStackMembersCache?.clear?.();
	} catch (e) {
		console.debug?.(e);
	}
}
function Io(e, t, n) {
	if (!t || !n || t._mjrIsVue) return;
	let r = !!n._mjrDupStack, i = Number(n._mjrDupCount || 0) || 0;
	if (!r || i < 2) {
		let e = t.querySelector(".mjr-dup-stack-button");
		e && e.remove(), delete t.dataset.mjrDupStacked, delete t.dataset.mjrDupCount;
		return;
	}
	t.dataset.mjrDupStacked = "true", t.dataset.mjrDupCount = String(i);
	let a = t.querySelector(".mjr-dup-stack-button");
	a || (a = document.createElement("button"), a.type = "button", a.className = "mjr-dup-stack-button", a.setAttribute("aria-label", "Show all duplicates"), Ao(a), a.addEventListener("click", (e) => {
		if (e.preventDefault(), e.stopPropagation(), a.dataset?.mjrStackOpening !== "1") try {
			a.dataset.mjrStackOpening = "1", a.disabled = !0;
			let e = a?._mjrGridContainer, t = a?._mjrAsset;
			if (!e || !t) return;
			let n = Array.isArray(t._mjrDupMembers) ? t._mjrDupMembers : [t], r = n.length;
			e.dispatchEvent(new CustomEvent(V.OPEN_STACK_GROUP, {
				bubbles: !0,
				detail: {
					asset: t,
					members: n,
					title: `Duplicates - ${r} copies`,
					isDupGroup: !0
				}
			}));
		} catch (e) {
			console.debug?.(e);
		} finally {
			try {
				delete a.dataset.mjrStackOpening, a.disabled = !1;
			} catch (e) {
				console.debug?.(e);
			}
		}
	}), t.appendChild(a)), a._mjrGridContainer = e, a._mjrAsset = n;
	let o = `${i} duplicate${i > 1 ? "s" : ""}`;
	a.title = `${o} - click to compare all copies`, jo(a, "pi pi-copy", i, "mjr-dup-stack-count");
}
// ui/features/dnd/utils/log.ts
var Lo = () => {
	try {
		return !!window?.MJR_DND_DEBUG;
	} catch {
		return !1;
	}
}, Ro = (...e) => {
	Lo() && console.debug("[Majoor.DnD]", ...e);
}, zo = (e, { buildCustomViewURL: t, buildViewURL: n }) => {
	let r = String(e?.type || "output").toLowerCase();
	return r === "custom" ? t(e?.filename || "", e?.subfolder || "", F(e)) : r === "input" ? n(e?.filename || "", e?.subfolder || "", "input") : r === "temp" ? n(e?.filename || "", e?.subfolder || "", "temp") : n(e?.filename || "", e?.subfolder || "", "output");
}, Bo = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || "").trim();
	if (!t || t.includes("/") || t.includes("\\") || t.includes("\0")) return null;
	let n = String(e.subfolder || "").replace(/\x00/g, "").split(/[\\/]/).filter((e) => e !== ".." && e !== ".").join("/").replace(/^\/+/, ""), r = String(e.type || "output").toLowerCase(), i = r === "input" || r === "temp" || r === "custom" ? r : "output", a = e.root_id == null ? void 0 : String(e.root_id).trim(), o = e.kind == null ? void 0 : String(e.kind).toLowerCase(), s = e.filepath == null ? void 0 : String(e.filepath).replace(/\x00/g, "").trim();
	return {
		filename: t,
		subfolder: n,
		type: i,
		root_id: a || void 0,
		kind: o || void 0,
		filepath: o === "workflow" && s ? s : void 0
	};
}, Vo = Bo, Ho = (e, t) => {
	let n = e?.dataTransfer?.getData?.(t);
	if (!n) return null;
	try {
		return Bo(JSON.parse(n));
	} catch {
		return null;
	}
}, Uo = /* @__PURE__ */ new WeakMap(), Wo = !1;
function Go(e) {
	return e && Uo.get(e) || null;
}
function Ko(e, t) {
	return e ? typeof t == "function" ? (Uo.set(e, t), t) : (Uo.delete(e), null) : null;
}
function qo(e) {
	e && Uo.delete(e);
}
function Jo() {
	Wo = !0;
}
function Yo() {
	return Wo ? (Wo = !1, !0) : !1;
}
function Xo() {
	Wo = !1;
}
// ui/features/dnd/out/DragOut.ts
var Zo = (e) => {
	try {
		return new URL(String(e || ""), window.location.href).href;
	} catch {
		return String(e || "");
	}
}, Qo = () => Pe("mjr_", 24), $o = (e) => {
	let t = e && typeof e == "object" ? e : null;
	if (!t) return null;
	let n = t.filename || t.name;
	return n ? {
		filename: n,
		subfolder: t.subfolder || "",
		type: String(t.type || "output").toLowerCase(),
		root_id: F(t) || void 0
	} : null;
}, es = (e, t) => {
	let n = [];
	if (!e || !t) return n;
	let r = t?.dataset?.mjrAssetId ? String(t.dataset.mjrAssetId) : "";
	try {
		let t = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (Array.isArray(t) && t.length) {
			let e = t.filter((e) => e && typeof e == "object");
			if (e.length && r && e.some((e) => String(e?.id || "") === r)) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	let i = [];
	try {
		let t = e.dataset?.mjrSelectedAssetIds;
		if (t) {
			let e = JSON.parse(t);
			Array.isArray(e) && (i = e.map(String).filter(Boolean));
		}
	} catch (e) {
		console.debug?.(e);
	}
	if (i.length) try {
		if (!r || !i.includes(r)) return n;
		let t = typeof e?._mjrGetAssets == "function" ? e._mjrGetAssets() : [];
		for (let e of t || []) {
			let t = String(e?.id || "");
			t && i.includes(t) && n.push(e);
		}
		if (n.length) return n;
	} catch (e) {
		console.debug?.(e);
	}
	let a;
	try {
		a = Array.from(e.querySelectorAll(".mjr-asset-card.is-selected")) || [];
	} catch {
		a = [];
	}
	try {
		if (!a.includes(t)) return n;
	} catch {
		return n;
	}
	for (let e of a) {
		let t = e?._mjrAsset;
		t && typeof t == "object" && n.push(t);
	}
	return n;
}, ts = (e) => {
	if (!e || typeof e != "object") return "";
	let t = e.filepath || e.path || e?.file_info?.filepath || "";
	return t ? String(t) : "";
}, ns = ({ dt: e, asset: t, containerEl: n, card: r, viewUrl: i, stripMetadata: a = !1 }) => {
	if (!e || !t) return;
	let o = es(n, r);
	if (Array.isArray(o) && o.length > 1) {
		let t = o.map($o).filter(Boolean);
		if (t.length > 1) {
			let n = "";
			try {
				n = Qo();
			} catch (e) {
				console.warn("[DragOut] failed to create secure batch token", e);
			}
			if (n) {
				try {
					it(R.BATCH_ZIP_CREATE, {
						token: n,
						items: t,
						strip_metadata: !!a
					}).catch(() => {});
				} catch (e) {
					console.debug?.(e);
				}
				let r = Zo(ce(n)), i = a ? `Majoor_Clean_Batch_${t.length}.zip` : `Majoor_Batch_${t.length}.zip`;
				try {
					e.setData("text/uri-list", r), e.setData("DownloadURL", `application/zip:${i}:${r}`), e.effectAllowed = "copyMove";
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
		}
	}
	let s = t.filename || t.name;
	if (!s) return;
	let c = a ? ts(t) : "", l = Zo((c ? me(c) : "") || i), u = Kt(s);
	try {
		e.setData("text/uri-list", l), e.setData("DownloadURL", `${u}:${s}:${l}`), e.effectAllowed = "copyMove";
	} catch (e) {
		console.debug?.(e);
	}
}, rs = (e, { asset: t, containerEl: n, card: r }) => {
	if (e && t) try {
		let t = e?.dataTransfer?.dropEffect;
		!t || t === "none" || Yo();
		return;
	} catch (e) {
		console.debug?.(e);
	}
}, is = () => {
	let e = O();
	return e && typeof e == "object" ? e : null;
}, as = (e) => zo(e, {
	buildCustomViewURL: He,
	buildViewURL: ae
}), os = !1, ss = !1, cs = (e) => {
	try {
		return !!e?.closest?.("input, textarea, select, [contenteditable='true']");
	} catch {
		return !1;
	}
}, ls = () => os === !0, us = () => ss === !0, ds = (e) => [
	String(e?.type || "output"),
	String(e?.filename || ""),
	String(e?.subfolder || ""),
	String(F(e) || "")
].join("\n"), fs = (e, t) => {
	if (String(e?.type || e?.file_info?.type || "").toLowerCase() === "custom") return null;
	let n = T(String(e?.filepath || e?.path || e?.fullpath || e?.full_path || e?.file_info?.filepath || e?.file_info?.path || "")).trim();
	if (!n || !t) return null;
	let r = n.toLowerCase(), i = t.toLowerCase();
	for (let e of [
		{
			marker: "/output/",
			type: "output"
		},
		{
			marker: "/input/",
			type: "input"
		},
		{
			marker: "/temp/",
			type: "temp"
		}
	]) {
		let t = r.lastIndexOf(e.marker);
		if (t < 0) continue;
		let a = n.slice(t + e.marker.length), o = a.toLowerCase();
		if (o !== i && !o.endsWith(`/${i}`)) continue;
		let s = a.lastIndexOf("/");
		return {
			type: e.type,
			subfolder: s > 0 ? a.slice(0, s) : ""
		};
	}
	return null;
}, ps = (e) => {
	if (!e || typeof e != "object") return null;
	let t = String(e.filename || "").trim();
	if (!t) return null;
	let n = fs(e, t);
	return {
		filename: t,
		subfolder: n?.subfolder ?? e.subfolder ?? "",
		type: n?.type ?? String(e.type || "output").toLowerCase(),
		root_id: F(e) || void 0,
		kind: String(e.kind || "").toLowerCase(),
		filepath: String(e.filepath || e.path || e?.file_info?.filepath || "").trim() || void 0
	};
}, ms = (e, t, n) => {
	if (!e || !t || n == null) return !1;
	let r = String(n);
	try {
		if (typeof e.setData == "function") return e.setData(t, r), !0;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (typeof e.items?.add == "function") return e.items.add(r, t), !0;
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}, hs = ({ dt: e, asset: t, payload: n, viewUrl: r }) => {
	if (!e || !t || !n) return;
	let i = String(n.kind || "").toLowerCase() === "model3d" ? "3D" : n.kind, a = {
		id: t.id == null ? ds(n) : String(t.id),
		name: t.filename || n.filename,
		display_name: t.filename || n.filename,
		filename: n.filename,
		subfolder: n.subfolder || "",
		type: n.type || "output",
		kind: i || void 0,
		preview_url: r || void 0,
		thumbnail_url: t.thumbnail_url || t.thumbnailUrl || t.preview_url || void 0,
		user_metadata: {
			filename: n.filename,
			subfolder: n.subfolder || "",
			type: n.type || "output"
		},
		tags: Array.isArray(t.tags) ? t.tags : []
	};
	ms(e, nn, JSON.stringify(a)), r && ms(e, "text/uri-list", r);
}, gs = (e) => {
	let t = e && typeof e == "object" ? e : null;
	if (!t) return [];
	try {
		let e = window?.__MJR_LAST_SELECTION_GRID__, n = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (Array.isArray(n) && n.length > 1) {
			let e = n.map(ps).filter(On), r = ds(t);
			if (e.some((e) => ds(e) === r)) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return [t];
}, _s = (e, t) => {
	try {
		let n = typeof e?._mjrGetSelectedAssets == "function" ? e._mjrGetSelectedAssets() : [];
		if (!Array.isArray(n) || n.length <= 1) return [];
		let r = n.map(ps).filter(On), i = ds(t);
		return r.some((e) => ds(e) === i) ? r : [];
	} catch (e) {
		return console.debug?.(e), [];
	}
}, vs = (e, t) => {
	try {
		let t = e?.dataTransfer?.getData?.("application/x-mjr-assets") || "";
		if (t) {
			let e = JSON.parse(t), n = (Array.isArray(e?.items) ? e.items : Array.isArray(e) ? e : []).map(Vo).filter(On);
			if (n.length) return n;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return gs(t);
}, ys = async (e) => {
	let t = Array.isArray(e) ? e.filter(Boolean) : [];
	return t.length ? (await Promise.all(t.map(async (e) => {
		let t = (await Gn({
			post: it,
			endpoint: R.STAGE_TO_INPUT,
			payload: e,
			index: !1
		}))?.relativePath;
		return t ? {
			payload: e,
			relativePath: t,
			droppedExt: String(e?.filename || "").split(".").pop() || ""
		} : null;
	}))).filter(Boolean) : [];
}, bs = /* @__PURE__ */ new Map(), xs = 6e4, Ss = 20, Cs = 5242880, ws = 5e3, Ts = 2e4, Es = 256, Ds = 5e5, Os = /[\u0000-\u001f\u007f]/, ks = /\u0000/, As = (e) => Os.test(String(e || "")), js = (e) => ks.test(String(e || "")), Ms = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Number(e.id);
	if (!Number.isFinite(t)) return !1;
	let n = e.type == null ? "" : String(e.type);
	if (n && (n.length > Es || As(n))) return !1;
	let r = e.widgets_values;
	if (Array.isArray(r)) {
		for (let e of r) if (typeof e == "string" && (e.length > Ds || js(e))) return !1;
	}
	return !0;
}, Ns = (e) => {
	if (Array.isArray(e)) return e.length >= 4;
	if (e && typeof e == "object") {
		let t = Number(e.id);
		return !!Number.isFinite(t);
	}
	return !1;
}, Ps = (e) => {
	if (!e || typeof e != "object" || !Array.isArray(e.nodes) || !Array.isArray(e.links) || e.nodes.length > ws || e.links.length > Ts || !e.nodes.every(Ms) || !e.links.every(Ns)) return !1;
	try {
		let t = JSON.stringify(e).length;
		if (!Number.isFinite(t) || t <= 0 || t > Cs) return !1;
	} catch {
		return !1;
	}
	return !0;
}, Fs = () => {
	let e = Date.now();
	for (let [t, n] of bs.entries()) e - (n?.at || 0) > xs && bs.delete(t);
	bs.size > Ss && Array.from(bs.entries()).sort((e, t) => (e[1]?.at || 0) - (t[1]?.at || 0)).slice(0, bs.size - Ss).forEach(([e]) => bs.delete(e));
}, Is = async (e, t = null) => {
	let n = e && typeof e == "object" ? e : null, r = F(n), i = is(), a = n?.filename ? `${n.type || "output"}:${n.filename}:${n.subfolder || ""}:${r}` : t ? `path:${t}` : null;
	if (a) {
		let e = bs.get(a);
		if (e && Date.now() - (e.at || 0) < xs) {
			if (e.workflow && Ps(e.workflow)) try {
				if (typeof i?.loadGraphData == "function") return i.loadGraphData(e.workflow), !0;
				if (typeof i?.canvas?.graph?.configure == "function") {
					i.canvas.graph.configure(e.workflow);
					try {
						i.canvas.setDirty?.(!0, !0);
					} catch (e) {
						console.debug?.(e);
					}
					return !0;
				}
				if (typeof i?.graph?.configure == "function") return i.graph.configure(e.workflow), !0;
			} catch (e) {
				console.debug?.(e);
			}
			return !1;
		}
	}
	try {
		let e = null, o = null;
		if (String(n?.kind || "").toLowerCase() === "workflow" && n?.filepath) {
			let e = await pe(String(n.filepath), { timeoutMs: 3e4 });
			o = e?.ok && (e?.data?.workflow || e?.workflow) || null;
		} else if (n?.filename) {
			let t = `${R.WORKFLOW_QUICK}?type=${encodeURIComponent(n.type || "output")}&filename=${encodeURIComponent(n.filename)}&subfolder=${encodeURIComponent(n.subfolder || "")}` + (r ? `&root_id=${encodeURIComponent(r)}` : ""), i = await I(t);
			i?.ok && i.workflow && (o = i.workflow), o || (e = `${R.METADATA}?workflow_only=1&type=${encodeURIComponent(n.type || "output")}&filename=${encodeURIComponent(n.filename)}&subfolder=${encodeURIComponent(n.subfolder || "")}&root_id=${encodeURIComponent(r)}`);
		} else t && (e = `${R.METADATA}?workflow_only=1&path=${encodeURIComponent(String(t))}`);
		if (!o && e) {
			let t = await I(e);
			if (!t?.ok || !t.data) return !1;
			o = t.data?.workflow;
		}
		if (!Ps(o)) return !1;
		if (a && (bs.set(a, {
			workflow: o,
			at: Date.now()
		}), Fs()), typeof i?.loadGraphData == "function") return i.loadGraphData(o), !0;
		if (typeof i?.canvas?.graph?.configure == "function") {
			i.canvas.graph.configure(o);
			try {
				i.canvas.setDirty?.(!0, !0);
			} catch (e) {
				console.debug?.(e);
			}
			return !0;
		}
		if (typeof i?.graph?.configure == "function") return i.graph.configure(o), !0;
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
};
function Ls(e) {
	return (t) => {
		let n = t?.dataTransfer;
		if (!n) return;
		let r = (t?.target)?.closest?.(".mjr-asset-card");
		if (!r) return;
		let i = r._mjrAsset;
		if (!i || typeof i != "object") return;
		let a = String(i?.kind || "").toLowerCase(), o = fs(i, String(i.filename || "")), s = o?.type ?? String(i?.type || "output").toLowerCase(), c = {
			filename: i.filename,
			subfolder: o?.subfolder ?? i.subfolder ?? "",
			type: s,
			root_id: F(i) || void 0,
			kind: a,
			filepath: String(i.filepath || i.path || i?.file_info?.filepath || "").trim() || void 0
		};
		try {
			let t = ls();
			ms(n, rn, JSON.stringify(c));
			let o = _s(e, c);
			o.length > 1 && ms(n, on, JSON.stringify({ items: o })), ms(n, "text/plain", String(i.filename || ""));
			let s = a === "workflow" ? "" : as(c);
			hs({
				dt: n,
				asset: i,
				payload: c,
				viewUrl: s
			}), ns({
				dt: n,
				asset: i,
				containerEl: e,
				card: r,
				viewUrl: s,
				stripMetadata: t
			});
		} catch (e) {
			console.debug?.(e);
		}
		try {
			r.addEventListener("dragend", (t) => {
				rs(t, {
					asset: i,
					containerEl: e,
					card: r
				});
			}, { once: !0 });
		} catch (e) {
			console.debug?.(e);
		}
		let l = r.querySelector("img") || r.querySelector("video") || r.querySelector("canvas");
		if (l && l instanceof HTMLElement) try {
			n.setDragImage(l, 10, 10);
		} catch (e) {
			console.debug?.(e);
		}
	};
}
var Rs = (e) => {
	if (!e) return () => {};
	let t = Go(e);
	if (typeof t == "function") return t;
	let n = Ls(e);
	return e.addEventListener("dragstart", n, !0), Ko(e, () => {
		try {
			e.removeEventListener("dragstart", n, !0);
		} catch (e) {
			console.debug?.(e);
		}
		qo(e);
	});
}, zs = null, Bs = 0;
function Vs() {
	let e = (e) => {
		if (cs(e?.target)) return;
		let t = String(e?.key || "").toLowerCase();
		t === "s" ? os = !0 : t === "l" && (ss = !0);
	}, t = (e) => {
		let t = String(e?.key || "").toLowerCase();
		t === "s" ? os = !1 : t === "l" && (ss = !1);
	}, n = () => {
		os = !1, ss = !1;
	}, r = /* @__PURE__ */ new Set([
		"mp3",
		"wav",
		"ogg",
		"flac",
		"m4a",
		"aac",
		"opus"
	]), i = /* @__PURE__ */ new Set([
		"mp4",
		"webm",
		"mkv",
		"avi",
		"mov",
		"m4v",
		"flv",
		"wmv"
	]), a = (e, t) => String(e?.kind || "").toLowerCase() === "video" || i.has(String(t || "").toLowerCase()), o = (e, t, n, r) => {
		let i = () => {
			let i = Number(n?.duration) || 0;
			if (!Number.isFinite(i) || i <= 0) return;
			let a = Math.max(1, Math.ceil(i * r));
			t.videoDurationFrames = a, t.length = a;
			try {
				e.retakeMode || e.growTimelineIfNeeded?.(t.start + t.length), e.commitChanges?.(!0), e.render?.();
			} catch (e) {
				console.debug?.(e);
			}
		}, a = () => {
			try {
				let r = Math.max(1, Number(n?.videoWidth) || 512), i = Math.max(1, Number(n?.videoHeight) || 512), a = document.createElement("canvas");
				a.width = Math.min(r, 512), a.height = Math.max(1, Math.round(i / r * a.width));
				let o = a.getContext("2d");
				if (!o) return;
				o.drawImage(n, 0, 0, a.width, a.height);
				let s = a.toDataURL("image/jpeg");
				if (!s) return;
				t.imageB64 = s;
				let c = new Image();
				c.onload = () => {
					t.imgObj = c;
					try {
						e.render?.();
					} catch (e) {
						console.debug?.(e);
					}
				}, c.src = s;
			} catch (e) {
				console.debug?.(e);
			}
		};
		n.addEventListener?.("loadedmetadata", i, { once: !0 }), n.addEventListener?.("loadeddata", () => {
			i();
			try {
				let e = Number(n?.duration) || 0;
				e > 0 && Number(n.currentTime || 0) < .001 && (n.currentTime = Math.min(e - .001, .01));
			} catch (e) {
				console.debug?.(e);
			}
			a();
			try {
				e._ensureThumbnails?.(t);
			} catch (e) {
				console.debug?.(e);
			}
		}, { once: !0 }), n.addEventListener?.("seeked", a, { once: !0 });
	}, s = async (e, t, n) => {
		let i = null;
		if (e._ghostSegmentId && e._previewSegments) {
			let t = e._previewSegments.find((t) => t.id === e._ghostSegmentId);
			t && (i = t.resolvedStart === void 0 ? t.start : t.resolvedStart);
		}
		e._ghostSegmentId = null, e._ghostTrack = null, e._ghostInitialTimeline = null, e._previewSegments = null, e.render?.();
		let s = String(n || "").toLowerCase(), c = r.has(s), l = await Gn({
			post: it,
			endpoint: R.STAGE_TO_INPUT,
			payload: t,
			index: !1
		});
		if (!l?.name) {
			A(`Failed to stage: "${t?.filename}"`, "error");
			return;
		}
		let { name: u, subfolder: d = "" } = l, f = d ? `${d}/${u}` : u, p = `/view?filename=${encodeURIComponent(u)}&type=input&subfolder=${encodeURIComponent(d)}`;
		if (c) {
			try {
				let t = await oe(p);
				if (!t.ok) throw Error(`HTTP ${t.status}`);
				let n = await t.arrayBuffer(), r = await new (window.AudioContext || window.webkitAudioContext)().decodeAudioData(n), a = typeof e.getFrameRate == "function" ? e.getFrameRate() : 25, o = Math.max(1, Math.ceil(r.duration * a)), s = r.getChannelData(0), c = Math.max(1, Math.floor(s.length / 200)), l = [];
				for (let e = 0; e < 200; e++) {
					let t = 0;
					for (let n = 0; n < c; n++) {
						let r = Math.abs(s[e * c + n] || 0);
						r > t && (t = r);
					}
					l.push(t);
				}
				let d = i ?? 0;
				if (i === null) {
					let t = Array.isArray(e.timeline?.audioSegments) ? [...e.timeline.audioSegments] : [];
					t.sort((e, t) => e.start - t.start);
					for (let e of t) {
						if (d + o <= e.start) break;
						d = Math.max(d, e.start + e.length);
					}
				}
				let m = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), h = {
					id: m,
					type: "audio",
					start: d,
					length: o,
					trimStart: 0,
					audioDurationFrames: o,
					audioFile: f,
					fileName: u,
					waveformPeaks: l
				};
				if (!e.timeline?.audioSegments) {
					Ro("ltxdirector inject: no audioSegments", {});
					return;
				}
				e.timeline.audioSegments.push(h), e.timeline.audioSegments.sort((e, t) => e.start - t.start), e.selectionType = "audio", e.selectedIndex = e.timeline.audioSegments.findIndex((e) => e.id === m), e.updateUIFromSelection?.(), e.commitChanges?.(!0), e.render?.(), A(`Added audio to LTX Director: ${u}`, "success", 3e3), Ro("drop ltxdirector inject audio", {
					file: u,
					start: d
				});
			} catch (e) {
				console.error("[Majoor] LTX Director audio inject failed", e), A(`Audio decode failed for: ${u}`, "error");
			}
			return;
		}
		let m = typeof e.getFrameRate == "function" ? e.getFrameRate() : 25, h = a(t, s), g = m, _ = i ?? 0;
		if (i === null) {
			let t = Array.isArray(e.timeline?.segments) ? [...e.timeline.segments] : [];
			t.sort((e, t) => e.start - t.start);
			for (let e of t) {
				if (_ + g <= e.start) break;
				_ = Math.max(_, e.start + e.length);
			}
		}
		let v = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), y;
		if (h) {
			let t = document.createElement("video");
			t.crossOrigin = "Anonymous", t.preload = "auto", t.muted = !0, t.playsInline = !0, t.src = p, y = {
				id: `${v}_v`,
				start: _,
				length: g,
				trimStart: 0,
				prompt: "",
				type: "video",
				videoDurationFrames: g,
				imageFile: f,
				fileName: u,
				videoEl: t
			}, o(e, y, t, m);
		} else y = {
			id: v,
			start: _,
			length: g,
			prompt: "",
			type: "image",
			imageFile: f,
			imageB64: p
		};
		if (!e.timeline?.segments) {
			Ro("ltxdirector inject: no timeline", {});
			return;
		}
		if (e.timeline.segments.push(y), e.timeline.segments.sort((e, t) => e.start - t.start), h) try {
			e.retakeMode || e.growTimelineIfNeeded?.(y.start + y.length), e._ensureThumbnails?.(y);
		} catch (e) {
			console.debug?.(e);
		}
		else {
			let t = new Image();
			t.onload = () => {
				y.imgObj = t, e.render?.();
			}, t.src = p;
		}
		let b = e.timeline.segments.findIndex((e) => e.id === v), x = h ? e.timeline.segments.findIndex((e) => e.id === y.id) : b;
		x >= 0 && (e.selectionType = "image", e.selectedIndex = x, e.updateUIFromSelection?.()), e.commitChanges?.(!0), e.render?.(), A(`Added ${h ? "video" : "image"} to LTX Director: ${u}`, "success", 3e3), Ro("drop ltxdirector inject", {
			file: u,
			start: _,
			ext: s,
			isVideo: h
		});
	};
	return {
		onKeyDown: e,
		onKeyUp: t,
		onWindowBlur: n,
		onDragOver: (e) => {
			let t = is();
			if (!Array.from(e?.dataTransfer?.types || []).includes("application/x-mjr-asset")) return;
			let n = Ho(e, rn);
			if (!On(n)) return;
			let r = an(t, e.clientX, e.clientY), i = r ? Yt(t, r, e.clientX, e.clientY) : null, a = String(n?.filename || "").split(".").pop() || "", o = r && !i ? kn(r, n, a) : null, s = r && !i && !o && !!r._timelineEditor;
			r && (i || o || s) ? (e.preventDefault(), s || (e.stopImmediatePropagation?.(), e.stopPropagation()), un(t, r, Un), e.dataTransfer.dropEffect = "copy", i ? Ro("dragover slot", {
				node: r?.title,
				slot: i.input?.name
			}) : s ? Ro("dragover ltxdirector", { node: r?.title }) : Ro("dragover widget", {
				node: r?.title,
				widget: o?.name
			})) : (Xt(t, Un), Jt(t, e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy"));
		},
		onDrop: async (e) => {
			let t = is();
			if (!Array.from(e?.dataTransfer?.types || []).includes("application/x-mjr-asset")) return;
			try {
				if ((e?.target)?.closest?.(".mjr-folder-card")) return;
			} catch {}
			let n = Ho(e, rn);
			if (!On(n) || !Jt(t, e)) return;
			Jo();
			let r = us(), i = r ? vs(e, n) : [n], a = an(t, e.clientX, e.clientY), o = a ? Yt(t, a, e.clientX, e.clientY) : null, c = String(n?.filename || "").split(".").pop() || "", l = a && !o ? kn(a, n, c) : null;
			if (a && o) {
				e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), Xt(t, Un);
				let r = await Hn({
					post: it,
					endpoint: R.STAGE_TO_INPUT,
					payload: n,
					index: !1
				});
				if (!r) return;
				if (Wn({
					app: t,
					payload: n,
					relativePath: r,
					targetNode: a,
					inputSlotIndex: o.index,
					event: e
				})) {
					Ro("drop slot created and connected loader", {
						node: a?.title,
						slot: o.input?.name,
						value: r
					});
					return;
				}
				A(`Staged to input: ${r}`, "success", 4e3);
				return;
			}
			if (a && !o && !l && a._timelineEditor && !r) {
				e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), Xt(t, Un), await s(a._timelineEditor, n, c);
				return;
			}
			if (!a || !l) {
				if (Xt(t, Un), e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), r) {
					let r = await ys(i), a = yn({
						app: t,
						items: r,
						event: e
					});
					if (a > 0) {
						Ro("drop canvas created loaders", { count: a });
						return;
					}
					A(`Failed to load file: "${n?.filename}". Staging failed.`, "error");
					return;
				}
				if (String(n?.kind || "").toLowerCase() === "workflow") {
					if (await Is(n)) {
						Ro("drop canvas loaded workflow", { file: n?.filename });
						return;
					}
					A(`Failed to load workflow: "${n?.filename}".`, "error");
					return;
				}
				let o = !a && !r, s = Gn({
					post: it,
					endpoint: R.STAGE_TO_INPUT,
					payload: n,
					index: !1
				}), l = o ? Is(n) : Promise.resolve(!1), [u, d] = await Promise.all([l, s]);
				if (u) {
					Ro("drop canvas loaded workflow", { file: n?.filename });
					return;
				}
				let f = d?.relativePath;
				if (!f) {
					Ro("drop canvas stage failed"), A(`Failed to load file: "${n?.filename}". Staging failed.`, "error");
					return;
				}
				if (Ro("drop canvas staged", { value: f }), yn({
					app: t,
					items: [{
						payload: n,
						relativePath: f,
						droppedExt: c
					}],
					event: e
				})) {
					Ro("drop canvas created loader", { value: f });
					return;
				}
				A(`Staged to input: ${f}`, "success", 4e3);
				return;
			}
			e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation(), Xt(t, Un);
			let u = await Hn({
				post: it,
				endpoint: R.STAGE_TO_INPUT,
				payload: n,
				index: !1
			});
			u && (ln(l, u), Un(t), Ro("drop inject", {
				node: a?.title,
				widget: l?.name,
				value: u
			}));
		},
		onDragLeave: () => {
			let e = is();
			Xt(e, Un), Ro("dragleave");
		}
	};
}
function Hs() {
	if (typeof window > "u" || !window?.addEventListener) return { dispose() {} };
	let { onKeyDown: e, onKeyUp: t, onWindowBlur: n, onDragOver: r, onDrop: i, onDragLeave: a } = Vs();
	return window.addEventListener("keydown", e, !0), window.addEventListener("keyup", t, !0), window.addEventListener("blur", n, !0), window.addEventListener("dragover", r, !0), window.addEventListener("drop", i, !0), window.addEventListener("dragleave", a, !0), { dispose: () => {
		try {
			window.removeEventListener("keydown", e, !0), window.removeEventListener("keyup", t, !0), window.removeEventListener("blur", n, !0), window.removeEventListener("dragover", r, !0), window.removeEventListener("drop", i, !0), window.removeEventListener("dragleave", a, !0);
		} catch (e) {
			console.debug?.(e);
		}
		os = !1, ss = !1;
		try {
			Xt(is(), Un);
		} catch (e) {
			console.debug?.(e);
		}
	} };
}
function Us() {
	zs || (zs = Hs(), Bs = 0), Bs += 1;
	let e = !1;
	return ({ force: t = !1 } = {}) => {
		e || (e = !0, Ws({ force: t }));
	};
}
function Ws({ force: e = !1 } = {}) {
	if (!zs) Bs = 0, Xo();
	else if (!e && Bs > 1) --Bs;
	else {
		Bs = 0;
		try {
			zs.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		zs = null, Xo();
	}
}
// ui/vue/components/common/RatingBadge.vue?vue&type=script&setup=true&lang.ts
var Gs = ["title"], Ks = /* @__PURE__ */ nr({
	__name: "RatingBadge",
	props: { rating: {
		type: [Number, String],
		default: 0,
		validator: (e) => {
			let t = Number(e);
			return Number.isInteger(t) && t >= 0 && t <= 5;
		}
	} },
	setup(e) {
		let t = e, n = q(() => Math.max(0, Math.min(5, Number(t.rating) || 0))), r = q(() => n.value > 0), i = q(() => L("rating.title", "Rating: {n} star{n, plural, one {} other {s}}", { n: n.value }));
		return (e, t) => r.value ? (J(), X("div", {
			key: 0,
			class: "mjr-rating-badge",
			title: i.value
		}, [(J(!0), X(H, null, er(n.value, (e) => (J(), X("span", {
			key: e,
			style: pr({
				color: "var(--mjr-rating-color, var(--mjr-star-active, #FFD45A))",
				marginRight: e < n.value ? "2px" : "0"
			})
		}, " ★ ", 4))), 128))], 8, Gs)) : G("", !0);
	}
}), qs = ["title"], Js = /* @__PURE__ */ nr({
	__name: "TagsBadge",
	props: { tags: {
		type: [Array, String],
		default: () => []
	} },
	setup(e) {
		let t = e, n = q(() => {
			if (Array.isArray(t.tags)) return t.tags.map((e) => String(e ?? "").trim()).filter(Boolean).slice(0, 10);
			if (typeof t.tags == "string") {
				let e = t.tags.trim();
				if (!e) return [];
				try {
					let t = JSON.parse(e);
					if (Array.isArray(t)) return t.map((e) => String(e ?? "").trim()).filter(Boolean).slice(0, 10);
				} catch {
					return e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 10);
				}
			}
			return [];
		}), r = q(() => n.value.length > 0), i = q(() => L("tags.title", "Tags: {tags}", { tags: n.value.join(", ") })), a = q(() => {
			let e = n.value;
			return e.length <= 5 ? e.join(", ") : e.slice(0, 5).join(", ") + ` +${e.length - 5}`;
		});
		return (e, t) => r.value ? (J(), X("div", {
			key: 0,
			class: "mjr-tags-badge",
			title: i.value,
			style: { color: "var(--mjr-tag-color, #90CAF9)" }
		}, Y(a.value), 9, qs)) : G("", !0);
	}
}), Ys = ["title"], Xs = /* @__PURE__ */ nr({
	__name: "GenTimeBadge",
	props: { genTimeMs: { default: 0 } },
	setup(e) {
		let t = e, n = q(() => Nn(t.genTimeMs)), r = q(() => n.value > 0), i = q(() => Sn(n.value)), a = q(() => Bn(n.value));
		return (e, t) => r.value ? (J(), X("div", {
			key: 0,
			class: "mjr-gentime-badge",
			title: i.value.title,
			style: pr({ color: a.value })
		}, Y(i.value.text), 13, Ys)) : G("", !0);
	}
}), Zs = {
	key: 0,
	class: "mjr-live-placeholder-wash",
	"aria-hidden": "true"
}, Qs = ["title", "aria-label"], $s = ["alt"], ec = { class: "mjr-workflow-thumb-title" }, tc = { class: "mjr-workflow-thumb-meta" }, nc = { key: 0 }, rc = { key: 1 }, ic = { key: 2 }, ac = {
	key: 3,
	class: "mjr-workflow-missing-chip"
}, oc = ["alt", "src"], sc = {
	key: 1,
	class: "mjr-media-error-placeholder"
}, cc = ["data-src", "poster"], lc = {
	key: 0,
	class: "mjr-thumb-media",
	draggable: !1,
	alt: ""
}, uc = { class: "mjr-audio-thumb-head" }, dc = { class: "mjr-audio-thumb-kind" }, fc = {
	class: "mjr-audio-thumb-waveform",
	"aria-hidden": "true"
}, pc = { class: "mjr-audio-thumb-meta" }, mc = { class: "mjr-audio-thumb-title" }, hc = { class: "mjr-audio-thumb-subtitle" }, gc = ["alt"], _c = {
	key: 1,
	class: "mjr-model3d-thumb-icon",
	style: {
		position: "absolute",
		inset: "0",
		display: "flex",
		"align-items": "center",
		"justify-content": "center",
		color: "rgba(255,255,255,0.7)"
	}
}, vc = [
	"data-mjr-ext",
	"data-mjr-badge-bg",
	"title"
], yc = ["title"], bc = {
	key: 8,
	class: "mjr-card-hover-info"
}, xc = {
	key: 0,
	class: "mjr-hover-prompt"
}, Sc = {
	key: 1,
	class: "mjr-hover-prompt mjr-hover-workflow-notes"
}, Cc = {
	key: 2,
	class: "mjr-hover-gentime"
}, wc = ["data-mjr-kind"], Tc = ["title"], Ec = {
	class: "mjr-card-meta-row",
	style: {
		"font-size": "0.85em",
		opacity: "0.7",
		"line-height": "1.4",
		"white-space": "nowrap",
		overflow: "hidden",
		"text-overflow": "ellipsis",
		"padding-right": "16px"
	}
}, Dc = ["title"], Oc = ["title"], kc = ["title"], Ac = {
	key: 0,
	class: "mjr-meta-separator",
	"aria-hidden": "true",
	style: {
		opacity: "0.55",
		margin: "0 3px"
	}
}, jc = ["title"], Mc = { class: "mjr-stack-group-button-count" }, Nc = { class: "mjr-dup-stack-count" }, Pc = 512, Fc = 4, Ic = /* @__PURE__ */ nr({
	__name: "AssetCardInner",
	props: { asset: {} },
	emits: ["workflow-action"],
	setup(e, { emit: t }) {
		function n(e) {
			let t = 2166136261, n = String(e || "");
			for (let e = 0; e < n.length; e += 1) t ^= n.charCodeAt(e), t = Math.imul(t, 16777619);
			return t >>> 0;
		}
		function r(e, t = 34) {
			let r = n(e) || 1, i = [];
			for (let e = 0; e < t; e += 1) {
				r = Math.imul(r ^ r >>> 15, 2246822519) >>> 0;
				let n = Math.sin(e / Math.max(1, t - 1) * Math.PI), a = r % 1e3 / 1e3, o = Math.round(18 + n * 54 + a * 26);
				i.push({
					height: Math.max(14, Math.min(92, o)),
					opacity: (.48 + a * .42).toFixed(2)
				});
			}
			return i;
		}
		let i = /* @__PURE__ */ new Set([
			"GIF",
			"SVG",
			"WEBP"
		]), a = $(B.GRID_VIDEO_AUTOPLAY_MODE || "hover"), o = 0;
		function s() {
			a.value = B.GRID_VIDEO_AUTOPLAY_MODE || "hover";
		}
		function c() {
			a.value = B.GRID_VIDEO_AUTOPLAY_MODE || "hover", o += 1, o === 1 && typeof window < "u" && window.addEventListener("mjr-settings-changed", s);
		}
		function l() {
			o = Math.max(0, o - 1), o === 0 && typeof window < "u" && window.removeEventListener("mjr-settings-changed", s);
		}
		let u = null, d = null, f = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new Set();
		function m() {
			if (typeof IntersectionObserver != "function") return null;
			if (!u || d !== IntersectionObserver) {
				try {
					u?.disconnect?.();
				} catch {}
				d = IntersectionObserver, u = new IntersectionObserver((e) => {
					for (let t of e) {
						let e = f.get(t.target) || t.target;
						if (e) try {
							if (t.isIntersecting && Number(t.intersectionRatio || 0) >= .25) {
								if (!p.has(e) && p.size >= Fc) {
									let t = p.values().next().value;
									t && t !== e && (p.delete(t), g(t));
								}
								p.add(e), h(e, { preload: "auto" }), e.isConnected && e.play?.().catch?.(() => {});
							} else p.delete(e), g(e);
						} catch (e) {
							console.debug?.(e);
						}
					}
				}, { threshold: .25 });
			}
			return u;
		}
		function h(e, { preload: t = "metadata" } = {}) {
			if (e) try {
				let n = String(e.dataset?.src || "").trim();
				if (!n || e.getAttribute("src") === n) return;
				e._mjrVideoLoadRequestId = (Number(e._mjrVideoLoadRequestId || 0) || 0) + 1, e.preload = t, e.src = n, e._mjrSourceKey = n, e.load?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function g(e) {
			if (e) {
				p.delete(e);
				try {
					e._mjrVideoLoadRequestId = (Number(e._mjrVideoLoadRequestId || 0) || 0) + 1, e.pause?.();
				} catch (e) {
					console.debug?.(e);
				}
				e._mjrSourceKey = "";
				try {
					e.getAttribute("src") && (e.removeAttribute("src"), e.preload = "none", e.load?.());
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function _(e) {
			try {
				return !!String(e?.getAttribute("poster") || "").trim();
			} catch {
				return !1;
			}
		}
		function v(e, t) {
			if (!e || !t) return;
			let n = null, r = () => {
				n && clearTimeout(n), n = setTimeout(() => {
					n = null;
					try {
						if (h(t, { preload: "auto" }), !t.isConnected) return;
						t.play?.().catch?.(() => {});
					} catch (e) {
						console.debug?.(e);
					}
				}, 80);
			}, i = () => {
				n &&= (clearTimeout(n), null);
				try {
					t.pause?.(), t.currentTime = 0, _(t) && g(t);
				} catch (e) {
					console.debug?.(e);
				}
			};
			e.addEventListener("mouseenter", r), e.addEventListener("mouseleave", i), t._mjrHoverCleanup = () => {
				n &&= (clearTimeout(n), null);
				try {
					e.removeEventListener("mouseenter", r), e.removeEventListener("mouseleave", i);
				} catch (e) {
					console.debug?.(e);
				}
			};
		}
		function y(e) {
			if (!e) return;
			let t = m();
			t && (f.set(e, e), t.observe(e), e._mjrAutoplayCleanup = () => {
				p.delete(e), f.delete(e);
				try {
					t.unobserve(e);
				} catch (e) {
					console.debug?.(e);
				}
			});
		}
		function b(e) {
			if (e) try {
				e._mjrHoverCleanup?.(), e._mjrHoverCleanup = null, e._mjrAutoplayCleanup?.(), e._mjrAutoplayCleanup = null, p.delete(e), e.pause?.(), e.currentTime = 0;
			} catch (e) {
				console.debug?.(e);
			}
		}
		function x(e, t, n) {
			t && (b(t), n === "hover" ? (_(t) || h(t, { preload: "metadata" }), v(e, t)) : n === "always" ? y(t) : _(t) || h(t, { preload: "metadata" }));
		}
		function S(e) {
			e && (b(e), g(e));
		}
		let C = e, w = t, T = q(() => String(C.asset.kind || "image").toLowerCase()), E = q(() => T.value === "workflow"), D = $(!1);
		async function O() {
			if (!D.value) {
				D.value = !0;
				try {
					await Nt(C.asset);
				} finally {
					D.value = !1;
				}
			}
		}
		let k = q(() => T.value === "image"), A = q(() => T.value === "video"), j = q(() => T.value === "audio"), M = q(() => T.value === "model3d"), N = q(() => z(C.asset) || ""), ee = q(() => String(C.asset.thumbnail_url || C.asset.graph_map_thumbnail_url || C.asset.thumb_url || C.asset.poster || "").trim()), P = q(() => !!String(C.asset.thumbnail_url || C.asset.thumb_url || C.asset.poster || "").trim()), F = q(() => E.value && !P.value && !!String(C.asset.graph_map_thumbnail_url || "").trim()), te = q(() => String(C.asset.preview_url || C.asset.previewUrl || C.asset.url || "").trim()), I = q(() => !k.value || i.has(le.value) ? "" : at(C.asset, Pc)), ne = $(!1), re = q(() => {
			let e = I.value;
			return e && !ne.value && !Fn.hasError(e) ? e : N.value;
		}), ie = q(() => te.value || N.value), ae = q(() => !A.value && !E.value ? "" : at(C.asset, 384)), oe = q(() => ee.value || ae.value), se = q(() => String(C.asset.filename || "")), ce = q(() => String(C.asset.display_name || C.asset.displayName || C.asset.name || se.value || "").trim()), le = q(() => {
			let e = se.value;
			return e.includes(".") ? e.split(".").pop().toUpperCase() : "";
		}), ue = q(() => {
			let e = ce.value || se.value;
			return e.includes(".") ? e.slice(0, e.lastIndexOf(".")) : e;
		}), de = q(() => String(C.asset.notes || "").trim()), fe = q(() => r(`${C.asset.id || ""}:${se.value}:${C.asset.duration || ""}`)), pe = q(() => ue.value || se.value || "Audio"), me = q(() => [De.value, le.value].filter(Boolean).join(" / ") || "Audio"), he = q(() => {
			let e = [se.value || ce.value], t = String(C.asset.subfolder || C.asset.file_info?.subfolder || "").trim(), n = String(C.asset.type || C.asset.source || C.asset.file_info?.type || "").trim();
			return t && e.push(`Subfolder: ${t}`), n && e.push(`Type: ${n}`), de.value && e.push(`Notes: ${de.value}`), e.filter(Boolean).join("\n");
		}), ge = q(() => Number(C.asset.rating) || 0), _e = q(() => C.asset.tags || []), ve = q(() => {
			let e = C.asset.generation_time_ms ?? C.asset.metadata?.generation_time_ms ?? 0;
			return Nn(e);
		}), ye = q(() => ve.value > 0), be = q(() => Sn(ve.value)), xe = q(() => Bn(ve.value)), Se = q(() => String(C.asset.positive_prompt || "").trim()), Ce = q(() => C.asset?._mjrLivePlaceholder === !0 || C.asset?.is_live_placeholder === !0 || String(C.asset?.id || "").trim().toLowerCase().startsWith("live:")), we = q(() => String(C.asset?._mjrLiveLabel || "In progress").trim() || "In progress"), Te = q(() => `${we.value}: waiting for indexed asset data`), Ee = q(() => {
			let { width: e, height: t } = C.asset;
			return e && t ? `${e}x${t}` : "";
		}), De = q(() => C.asset.duration ? An(C.asset.duration) : ""), Oe = q(() => String(C.asset.task || C.asset.workflow_task || "").trim()), ke = q(() => String(C.asset.model_family || C.asset.modelFamily || "").trim()), R = q(() => String(C.asset.runs_on || C.asset.runsOn || "").trim()), Ae = q(() => Number(C.asset.node_count || C.asset.nodeCount || 0) || 0), je = q(() => !!C.asset.favorite), Me = q(() => Number(C.asset.subgraph_count || C.asset.subgraphCount || 0) || 0), Ne = q(() => Number(C.asset.missing_nodes_count || C.asset.missingNodesCount || 0) || 0), Pe = q(() => Number(C.asset.missing_models_count || C.asset.missingModelsCount || 0) || 0), Fe = q(() => Ne.value > 0 || Pe.value > 0), Ie = q(() => {
			if (!Fe.value) return "";
			let e = [];
			return Ne.value > 0 && e.push(`${Ne.value} node`), Pe.value > 0 && e.push(`${Pe.value} model`), `Missing: ${e.join(" / ")}`;
		}), Le = q(() => C.asset.generation_time || C.asset.file_creation_time || C.asset.mtime || C.asset.created_at), Re = q(() => Le.value ? bn(Le.value) : ""), ze = q(() => Le.value ? Vn(Le.value) : ""), Be = q(() => [
			Ee.value ? {
				key: "resolution",
				className: "mjr-meta-res",
				title: `Resolution: ${Ee.value}`,
				text: Ee.value
			} : null,
			De.value ? {
				key: "duration",
				className: "mjr-meta-duration",
				title: `Duration: ${De.value}`,
				text: De.value
			} : null,
			Re.value ? {
				key: "date",
				className: "mjr-meta-date",
				title: `Date: ${Re.value}`,
				text: Re.value
			} : null,
			ze.value ? {
				key: "time",
				className: "mjr-meta-date mjr-meta-time-val",
				title: `Time: ${ze.value}`,
				text: ze.value
			} : null,
			ye.value ? {
				key: "gentime",
				className: "mjr-meta-gentime",
				title: be.value.title,
				text: be.value.text,
				style: {
					color: xe.value,
					fontWeight: "500"
				}
			} : null
		].filter(Boolean)), Ve = q(() => !!C.asset._mjrNameCollision && !C.asset._mjrDupStack), He = q(() => Ve.value ? "var(--mjr-badge-duplicate-alert, #ff1744)" : {
			image: "var(--mjr-badge-image, #2196F3)",
			video: "var(--mjr-badge-video, #F44336)",
			audio: "var(--mjr-badge-audio, #4CAF50)",
			model3d: "var(--mjr-badge-model3d, #9C27B0)"
		}[T.value] || "var(--mjr-badge-image, #888)"), Ue = rr("mjrStackService", null), We = q(() => !Ue || !String(C.asset.stack_id || "").trim() ? !1 : Number(C.asset.stack_asset_count || C.asset._mjrFeedGroupCount || 0) > 1), Ge = q(() => Number(C.asset.stack_asset_count || C.asset._mjrFeedGroupCount || 0) || 0), Ke = q(() => !!C.asset._mjrDupStack && Number(C.asset._mjrDupCount || 0) >= 2), qe = q(() => Number(C.asset._mjrDupCount || 0) || 0), Ye = q(() => Ke.value && !We.value), Xe = $(!1), Ze = $(!1);
		async function Qe(e) {
			if (e.preventDefault(), e.stopPropagation(), !Xe.value) {
				Xe.value = !0;
				try {
					await Ue?.openStackGroup?.(C.asset);
				} catch (e) {
					console.debug?.(e);
				} finally {
					Xe.value = !1;
				}
			}
		}
		function $e(e) {
			if (e.preventDefault(), e.stopPropagation(), !Ze.value) {
				Ze.value = !0;
				try {
					Ue?.openDupGroup?.(C.asset);
				} catch (e) {
					console.debug?.(e);
				} finally {
					Ze.value = !1;
				}
			}
		}
		let et = $(null), tt = $(null), nt = $(null), rt = xn(() => Je() && A.value ? oe.value : ""), it = q(() => Je() ? rt.value : oe.value), ot = xn(() => Je() && k.value ? re.value : ""), st = $(!1), ct = $(!1), lt = "", ut = "";
		sr(() => E.value ? ee.value : k.value ? `${I.value}|${N.value}` : "", (e) => {
			let t = String(e || "").trim();
			t && t !== lt && (ne.value = !1, st.value = !1, lt = "");
		}, { immediate: !0 }), sr(() => M.value ? oe.value : "", (e) => {
			let t = String(e || "").trim();
			t && t !== ut && (ct.value = !1, ut = "");
		}, { immediate: !0 });
		let dt = a;
		Qn(() => {
			c();
		}), sr(tt, (e, t) => {
			if (t) try {
				S(t);
			} catch {}
			if (e && et.value) try {
				x(et.value, e, dt.value);
			} catch {}
		}), sr(dt, (e) => {
			let t = tt.value, n = et.value;
			t && n && x(n, t, e);
		}), sr([ie, oe], ([e, t], [n, r]) => {
			if (e === n && t === r) return;
			let i = tt.value, a = et.value;
			i && a && (S(i), x(a, i, dt.value));
		}, { flush: "post" }), or(() => {
			l();
			let e = tt.value;
			if (e) try {
				S(e);
			} catch {}
		}), cr(() => {
			let e = nt.value;
			if (!e) return;
			let t = C.asset;
			t?.has_workflow ?? t?.hasWorkflow, t?.has_generation_data ?? t?.hasGenerationData, t?.has_ai_info ?? t?.hasAiInfo ?? t?.ai_indexed, t?.has_ai_auto_tags ?? t?.hasAiAutoTags ?? t?.auto_tags ?? t?.autoTags, t?.has_ai_enhanced_caption ?? t?.hasAiEnhancedCaption ?? t?.enhanced_caption ?? t?.enhancedCaption, t?.has_ai_vector ?? t?.hasAiVector ?? t?.vector_indexed ?? t?.vectorIndexed;
			try {
				e.textContent = "";
				let n = Gt(t);
				n && e.appendChild(n);
			} catch {}
		});
		function ft(e) {
			try {
				let e = E.value ? ee.value : re.value;
				if (e && Fn.markError(e), k.value && !ne.value && I.value && e === I.value && N.value && N.value !== e) {
					ne.value = !0;
					return;
				}
				lt = E.value ? String(ee.value || "").trim() : `${I.value}|${N.value}`;
			} catch {}
			st.value = !0;
		}
		function pt() {
			ct.value = !0, ut = String(oe.value || "").trim();
		}
		function mt(e) {
			if (!Ve.value) return;
			e.preventDefault(), e.stopPropagation();
			let t = e.target?.closest?.(".mjr-asset-card");
			t && t.dispatchEvent(new CustomEvent("mjr:badge-duplicates-focus", {
				bubbles: !0,
				detail: {
					filename: se.value,
					filenameKey: se.value.toLowerCase(),
					count: Number(C.asset._mjrNameCollisionCount || 0),
					paths: Array.isArray(C.asset._mjrNameCollisionPaths) ? C.asset._mjrNameCollisionPaths : []
				}
			}));
		}
		function ht(e, t) {
			try {
				t?.preventDefault?.(), t?.stopPropagation?.();
			} catch (e) {
				console.debug?.(e);
			}
			w("workflow-action", {
				type: String(e || "").trim().toLowerCase(),
				event: t,
				asset: C.asset
			});
		}
		return (t, n) => {
			let r = $n("MButton");
			return J(), X(H, null, [
				U("div", {
					class: Z(["mjr-thumb", { "mjr-thumb-workflow": E.value }]),
					ref_key: "thumbRef",
					ref: et
				}, [
					Ce.value ? (J(), X("div", Zs)) : G("", !0),
					E.value ? (J(), X(H, { key: 1 }, [
						U("div", {
							class: "mjr-workflow-card-actions",
							onClick: n[1] ||= ir(() => {}, ["stop"]),
							onDblclick: n[2] ||= ir(() => {}, ["stop"])
						}, [U("button", {
							type: "button",
							class: Z(["mjr-workflow-action-btn", { "is-active": je.value }]),
							title: je.value ? "Remove favorite" : "Add favorite",
							"aria-label": je.value ? "Remove favorite" : "Add favorite",
							onClick: n[0] ||= (e) => ht("favorite", e)
						}, [U("i", { class: Z(je.value ? "pi pi-star-fill" : "pi pi-star") }, null, 2)], 10, Qs)], 32),
						oe.value && !st.value ? qn((J(), X("img", {
							key: 0,
							class: Z(["mjr-thumb-media", { "mjr-workflow-graph-map-preview": F.value }]),
							alt: se.value,
							decoding: "async",
							loading: "lazy",
							onError: ft
						}, null, 42, $s)), [[Q(Cn), oe.value]]) : G("", !0),
						U("div", { class: Z(["mjr-workflow-thumb", {
							"has-thumbnail": oe.value && !st.value,
							"has-graph-map": F.value && !st.value
						}]) }, [
							n[17] ||= U("i", { class: "pi pi-sitemap" }, null, -1),
							U("div", ec, Y(Oe.value || "Workflow"), 1),
							U("div", tc, [
								ke.value ? (J(), X("span", nc, Y(ke.value), 1)) : G("", !0),
								R.value ? (J(), X("span", rc, Y(R.value), 1)) : G("", !0),
								Ae.value ? (J(), X("span", ic, Y(Ae.value) + " nodes", 1)) : G("", !0),
								Fe.value ? (J(), X("span", ac, Y(Ie.value), 1)) : G("", !0)
							])
						], 2)
					], 64)) : k.value ? (J(), X(H, { key: 2 }, [st.value ? G("", !0) : (J(), X("img", {
						key: 0,
						class: "mjr-thumb-media",
						alt: se.value,
						decoding: "async",
						loading: "lazy",
						src: (Q(Je)() ? Q(ot) : re.value) || void 0,
						onError: ft
					}, null, 40, oc)), st.value ? (J(), X("div", sc, [...n[18] ||= [U("i", { class: "pi pi-image" }, null, -1)]])) : G("", !0)], 64)) : A.value ? (J(), X(H, { key: 3 }, [U("video", {
						ref_key: "videoRef",
						ref: tt,
						class: "mjr-thumb-media",
						"data-src": ie.value,
						poster: it.value || void 0,
						muted: "",
						loop: "",
						autoplay: !1,
						playsinline: "",
						preload: "none",
						draggable: !1,
						tabindex: -1,
						style: { "pointer-events": "none" }
					}, null, 8, cc), n[19] ||= U("div", { class: "mjr-thumb-play" }, [U("i", { class: "pi pi-play" })], -1)], 64)) : j.value ? (J(), X(H, { key: 4 }, [oe.value ? qn((J(), X("img", lc, null, 512)), [[Q(Cn), oe.value]]) : G("", !0), U("div", { class: Z(["mjr-audio-thumb", { "has-poster": oe.value }]) }, [
						U("div", uc, [n[20] ||= U("span", { class: "mjr-audio-thumb-icon" }, [U("i", { class: "pi pi-volume-up" })], -1), U("span", dc, Y(le.value || "AUDIO"), 1)]),
						U("div", fc, [(J(!0), X(H, null, er(fe.value, (e, t) => (J(), X("span", {
							key: t,
							style: pr({
								height: `${e.height}%`,
								opacity: e.opacity
							})
						}, null, 4))), 128))]),
						U("div", pc, [U("span", mc, Y(pe.value), 1), U("span", hc, Y(me.value), 1)])
					], 2)], 64)) : M.value ? (J(), X(H, { key: 5 }, [oe.value && !ct.value ? qn((J(), X("img", {
						key: 0,
						class: "mjr-thumb-media",
						draggable: !1,
						alt: se.value,
						onError: pt
					}, null, 40, gc)), [[Q(Cn), oe.value]]) : (J(), X("div", _c, [...n[21] ||= [U("i", {
						class: "pi pi-box",
						style: { "font-size": "2.5rem" }
					}, null, -1)]]))], 64)) : G("", !0),
					U("div", {
						class: "mjr-file-badge mjr-badge-ext",
						"data-mjr-ext": le.value,
						"data-mjr-badge-bg": He.value,
						style: pr({
							position: "absolute",
							top: "6px",
							left: "6px",
							zIndex: 10,
							background: He.value,
							color: "#fff",
							padding: "2px 5px",
							borderRadius: "4px",
							fontSize: "10px",
							fontWeight: "700",
							pointerEvents: Ve.value ? "auto" : "none",
							cursor: Ve.value ? "pointer" : "default"
						}),
						title: Ve.value ? `${le.value} - duplicate filename (${e.asset._mjrNameCollisionCount || 2} files)` : `${le.value} file`,
						onClick: mt
					}, Y(le.value) + Y(Ve.value ? "+" : ""), 13, vc),
					W(Ks, {
						rating: ge.value,
						class: "mjr-badge-rating"
					}, null, 8, ["rating"]),
					W(Js, {
						tags: _e.value,
						class: "mjr-badge-tags"
					}, null, 8, ["tags"]),
					W(Xs, { "gen-time-ms": ve.value }, null, 8, ["gen-time-ms"]),
					Ce.value ? (J(), X("div", {
						key: 6,
						class: "mjr-live-pill",
						title: Te.value
					}, [n[22] ||= U("span", {
						class: "mjr-live-pill-dot",
						"aria-hidden": "true"
					}, null, -1), U("span", null, Y(we.value), 1)], 8, yc)) : G("", !0),
					(T.value === "image" || T.value === "video") && !Ce.value ? (J(), Yn(r, {
						key: 7,
						type: "button",
						class: "mjr-icon-btn mjr-card-open-workflow",
						disabled: D.value,
						"aria-busy": D.value,
						title: Q(L)("tooltip.openAssetWorkflow", "Open this media’s saved workflow or execution settings in a new ComfyUI tab"),
						onPointerdown: n[3] ||= ir(() => {}, ["stop"]),
						onClick: ir(O, ["stop"]),
						onDblclick: n[4] ||= ir(() => {}, ["stop"])
					}, {
						default: K(() => [mr(Y(Q(L)("btn.openAssetWorkflow", "Open workflow")), 1)]),
						_: 1
					}, 8, [
						"disabled",
						"aria-busy",
						"title"
					])) : G("", !0),
					Se.value || E.value && de.value || ye.value ? (J(), X("div", bc, [
						Se.value ? (J(), X("div", xc, Y(Se.value), 1)) : G("", !0),
						E.value && de.value ? (J(), X("div", Sc, Y(de.value), 1)) : G("", !0),
						ye.value ? (J(), X("div", Cc, "Time " + Y(be.value.text), 1)) : G("", !0)
					])) : G("", !0)
				], 2),
				U("div", {
					class: "mjr-card-info mjr-card-meta",
					"data-mjr-kind": E.value ? "workflow" : void 0,
					style: {
						position: "relative",
						padding: "6px 8px",
						"min-width": "0"
					}
				}, [
					U("div", {
						class: "mjr-card-filename",
						title: he.value,
						style: {
							overflow: "hidden",
							"text-overflow": "ellipsis",
							"white-space": "nowrap",
							"margin-bottom": "4px",
							"padding-right": "12px"
						}
					}, Y(ue.value), 9, Tc),
					U("div", Ec, [E.value ? (J(), X(H, { key: 0 }, [
						Oe.value ? (J(), X("span", {
							key: 0,
							class: "mjr-meta-workflow-task",
							title: `Task: ${Oe.value}`
						}, Y(Oe.value), 9, Dc)) : G("", !0),
						Me.value ? (J(), X("span", {
							key: 1,
							class: "mjr-meta-workflow-subgraphs",
							title: `${Me.value} subgraph${Me.value > 1 ? "s" : ""}`
						}, Y(Me.value) + " sub", 9, Oc)) : G("", !0),
						Fe.value ? (J(), X("span", {
							key: 2,
							class: "mjr-meta-workflow-missing",
							title: Ie.value
						}, Y(Ie.value), 9, kc)) : G("", !0)
					], 64)) : G("", !0), (J(!0), X(H, null, er(Be.value, (e, t) => (J(), X(H, { key: e.key }, [t > 0 ? (J(), X("span", Ac, "/")) : G("", !0), U("span", {
						class: Z(e.className),
						style: pr(e.style || null),
						title: e.title
					}, Y(e.text), 15, jc)], 64))), 128))]),
					U("div", {
						ref_key: "dotWrapperRef",
						ref: nt,
						class: "mjr-card-dot-wrapper",
						style: {
							position: "absolute",
							right: "8px",
							bottom: "6px",
							"z-index": "2"
						}
					}, null, 512)
				], 8, wc),
				We.value ? (J(), Yn(r, {
					key: 0,
					type: "button",
					class: "mjr-stack-group-button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: Xe.value,
					"aria-busy": Xe.value ? "true" : "false",
					"aria-label": `Open generation group in grid (${Ge.value} assets)`,
					title: `Open generation group in grid (${Ge.value} assets)`,
					onClick: Qe,
					onPointerdown: n[5] ||= ir(() => {}, ["stop"]),
					onMousedown: n[6] ||= ir(() => {}, ["stop", "prevent"]),
					onTouchstartPassive: n[7] ||= ir(() => {}, ["stop"]),
					onDblclick: n[8] ||= ir(() => {}, ["stop"]),
					onKeydown: n[9] ||= ir(() => {}, ["stop"]),
					onDragstart: n[10] ||= ir(() => {}, ["stop", "prevent"])
				}, {
					default: K(() => [n[23] ||= U("span", { class: "pi pi-clone" }, null, -1), U("span", Mc, Y(Ge.value), 1)]),
					_: 1
				}, 8, [
					"disabled",
					"aria-busy",
					"aria-label",
					"title"
				])) : G("", !0),
				Ye.value ? (J(), Yn(r, {
					key: 1,
					type: "button",
					class: "mjr-dup-stack-button",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: Ze.value,
					"aria-busy": Ze.value ? "true" : "false",
					"aria-label": `${qe.value} duplicate${qe.value > 1 ? "s" : ""} - click to compare all copies`,
					title: `${qe.value} duplicate${qe.value > 1 ? "s" : ""} - click to compare all copies`,
					onClick: $e,
					onPointerdown: n[11] ||= ir(() => {}, ["stop"]),
					onMousedown: n[12] ||= ir(() => {}, ["stop", "prevent"]),
					onTouchstartPassive: n[13] ||= ir(() => {}, ["stop"]),
					onDblclick: n[14] ||= ir(() => {}, ["stop"]),
					onKeydown: n[15] ||= ir(() => {}, ["stop"]),
					onDragstart: n[16] ||= ir(() => {}, ["stop", "prevent"])
				}, {
					default: K(() => [n[24] ||= U("span", { class: "pi pi-copy" }, null, -1), U("span", Nc, Y(qe.value), 1)]),
					_: 1
				}, 8, [
					"disabled",
					"aria-busy",
					"aria-label",
					"title"
				])) : G("", !0)
			], 64);
		};
	}
}), Lc = [
	"data-mjr-asset-id",
	"data-mjr-filename-key",
	"data-mjr-stem",
	"aria-label",
	"aria-selected"
], Rc = {
	class: "mjr-card-info mjr-card-meta",
	style: {
		padding: "6px 8px",
		"min-width": "0"
	}
}, zc = ["title"], Bc = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(/* @__PURE__ */ nr({
	__name: "FolderCard",
	props: {
		asset: {},
		selected: { type: Boolean }
	},
	emits: ["drop-asset"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = $(!1);
		function a(e) {
			e.dataTransfer && (e.dataTransfer.dropEffect = "move"), i.value = !0;
		}
		function o() {
			i.value = !1;
		}
		function s(e) {
			if (i.value = !1, !e.dataTransfer || !Array.from(e.dataTransfer.types).includes("application/x-mjr-asset")) return;
			let t = null;
			try {
				let n = e.dataTransfer.getData("application/x-mjr-asset");
				n && (t = JSON.parse(n));
			} catch {}
			if (!t) return;
			let a = String(n.asset.filepath || "").trim();
			a && r("drop-asset", {
				asset: t,
				folderPath: a
			});
		}
		return (t, n) => (J(), X("div", {
			class: Z(["mjr-asset-card mjr-card mjr-folder-card", {
				"is-selected": e.selected,
				"drop-active": i.value
			}]),
			role: "button",
			tabindex: 0,
			draggable: "true",
			onDragover: ir(a, ["prevent"]),
			onDragleave: o,
			onDrop: ir(s, ["stop", "prevent"]),
			"data-mjr-asset-id": String(e.asset.id ?? ""),
			"data-mjr-filename-key": String(e.asset.filename || "").toLowerCase(),
			"data-mjr-ext": "FOLDER",
			"data-mjr-stem": String(e.asset.filename || "").toLowerCase(),
			"data-mjr-kind": "folder",
			"aria-label": `Folder ${e.asset.filename}`,
			"aria-selected": e.selected ? "true" : "false"
		}, [n[1] ||= U("div", {
			class: "mjr-thumb",
			style: {
				display: "flex",
				"align-items": "center",
				"justify-content": "center"
			}
		}, [U("svg", {
			width: "64",
			height: "64",
			viewBox: "0 0 24 24",
			"aria-hidden": "true"
		}, [U("path", {
			fill: "#F4C74A",
			d: "M10 4H4c-1.1 0-2 .9-2 2v1h20V8c0-1.1-.9-2-2-2h-8l-2-2z"
		}), U("path", {
			fill: "#D9A730",
			d: "M20 6H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"
		})])], -1), U("div", Rc, [U("div", {
			class: "mjr-card-filename",
			title: e.asset.filename,
			style: {
				overflow: "hidden",
				"text-overflow": "ellipsis",
				"white-space": "nowrap",
				"margin-bottom": "4px"
			}
		}, Y(e.asset.filename), 9, zc), n[0] ||= U("div", { class: "mjr-card-meta-row" }, null, -1)])], 42, Lc));
	}
}), [["__scopeId", "data-v-252fa951"]]);
// ui/vue/composables/useGridState.ts
function Vc(e) {
	return Array.from(e || []).map((e) => String(e || "").trim()).filter(Boolean);
}
function Hc() {
	let e = dr({
		query: "*",
		offset: 0,
		cursor: null,
		total: null,
		loading: !1,
		done: !1,
		seenKeys: /* @__PURE__ */ new Set(),
		assets: [],
		assetIdSet: /* @__PURE__ */ new Set(),
		filenameCounts: /* @__PURE__ */ new Map(),
		nonImageSiblingKeys: /* @__PURE__ */ new Set(),
		stemMap: /* @__PURE__ */ new Map(),
		renderedFilenameMap: /* @__PURE__ */ new Map(),
		hiddenPngSiblings: 0,
		requestId: 0,
		abortController: null,
		loadingMessage: "",
		statusMessage: "",
		statusError: !1,
		selectedIds: [],
		activeId: "",
		selectionAnchorId: "",
		cardElements: /* @__PURE__ */ new Map(),
		virtualGrid: null
	});
	e.virtualGrid = { setItems(t) {
		e.assets = Array.isArray(t) ? t.slice() : [];
	} };
	let t = q(() => new Set(Vc(e.selectedIds)));
	function n(t = "", { error: n = !1 } = {}) {
		e.statusMessage = String(t || ""), e.statusError = !!n;
	}
	function r() {
		e.statusMessage = "", e.statusError = !1;
	}
	function i() {
		e.loadingMessage = "";
	}
	function a(t = "") {
		e.loadingMessage = String(t || "");
	}
	function o() {
		e.seenKeys = /* @__PURE__ */ new Set(), e.assetIdSet = /* @__PURE__ */ new Set(), e.filenameCounts = /* @__PURE__ */ new Map(), e.nonImageSiblingKeys = /* @__PURE__ */ new Set(), e.stemMap = /* @__PURE__ */ new Map(), e.renderedFilenameMap = /* @__PURE__ */ new Map(), e.hiddenPngSiblings = 0;
	}
	function s({ query: t = "*", total: n = null, done: r = !1 } = {}) {
		e.query = String(t || "*") || "*", e.offset = 0, e.cursor = null, e.total = n == null ? null : Number(n) || 0, e.done = !!r, e.assets = [], o();
	}
	function c(t, n = "", { preserveAnchor: r = !1 } = {}) {
		let i = Array.from(new Set(Vc(t))), a = String(n || i[0] || "").trim();
		return e.selectedIds = i, e.activeId = a, r || (a ? e.selectionAnchorId = a : i.length || (e.selectionAnchorId = "")), {
			selectedIds: i,
			activeId: a
		};
	}
	function l(t, { activeId: n = "" } = {}) {
		let r = new Set(Vc(t)), i = Vc(e.selectedIds).filter((e) => r.has(e)), a = String(n || e.activeId || i[0] || "").trim();
		return c(i, r.has(a) ? a : i[0] || "", { preserveAnchor: !0 });
	}
	function u() {
		let n = t.value;
		return (Array.isArray(e.assets) ? e.assets : []).filter((e) => n.has(String(e?.id || "")));
	}
	function d() {
		let t = String(e.activeId || "").trim();
		if (t) {
			let n = (Array.isArray(e.assets) ? e.assets : []).find((e) => String(e?.id || "") === t);
			if (n) return n;
		}
		return u()[0] || null;
	}
	return {
		state: e,
		selectedIdSet: t,
		setLoadingMessage: a,
		clearLoadingMessage: i,
		setStatusMessage: n,
		clearStatusMessage: r,
		resetCollections: o,
		resetAssets: s,
		setSelection: c,
		reconcileSelection: l,
		getSelectedAssets: u,
		getActiveAsset: d
	};
}
// ui/vue/composables/gridVisibility.ts
function Uc(e) {
	try {
		return typeof e?.getClientRects != "function" || e.getClientRects().length > 0;
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function Wc(e, { requireClientRect: t = !0 } = {}) {
	if (!e || typeof e != "object") return !1;
	try {
		if (typeof document < "u" && document.hidden) return !1;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!e.isConnected) return !1;
	} catch (e) {
		return console.debug?.(e), !1;
	}
	try {
		if (typeof e.closest == "function" && e.closest("[hidden], [aria-hidden='true']")) return !1;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (typeof getComputedStyle == "function") {
			let t = getComputedStyle(e);
			if (!t || t.display === "none" || t.visibility === "hidden") return !1;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return !t || Uc(e);
}
function Gc(e) {
	return Wc(e, { requireClientRect: !0 });
}
function Kc(e, t = null) {
	let n = t || e;
	if (!Gc(n) || e && e !== n && !Wc(e, { requireClientRect: !1 })) return !1;
	try {
		let e = Number(n?.clientWidth || 0) || 0, t = Number(n?.clientHeight || 0) || 0;
		return e > 0 && t > 0;
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function qc(e = null) {
	return null;
}
function Jc() {
	return null;
}
try {
	typeof window < "u" && R && R.LIST;
} catch {}
// ui/vue/grid/useGridQuery.ts
function Yc(e, t = "") {
	return String(e ?? t).trim() || String(t);
}
function Xc(e, t = 0) {
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function Zc(e) {
	return e === !0 || e === 1 || String(e || "") === "1";
}
function Qc(e = {}) {
	let t = Yc(e.q ?? e.query, "*") || "*", n = Object.prototype.hasOwnProperty.call(e, "resolutionCompare") ? String(e.resolutionCompare ?? "").trim().toLowerCase() : "gte", r = n === "lte" ? "lte" : n ? "gte" : "";
	return Object.freeze({
		scope: Yc(e.scope, "output").toLowerCase(),
		q: t,
		query: t,
		customRootId: Yc(e.customRootId),
		subfolder: Yc(e.subfolder),
		flatMode: Zc(e.flatMode) && !e.collectionId && (["output", "input"].includes(Yc(e.scope, "output").toLowerCase()) || e.scope === "custom" && !!(e.customRootId || e.subfolder)),
		collectionId: Yc(e.collectionId),
		viewScope: Yc(e.viewScope),
		kind: Yc(e.kind).toLowerCase(),
		workflowOnly: Zc(e.workflowOnly),
		minRating: Xc(e.minRating, 0),
		minSizeMB: Xc(e.minSizeMB, 0),
		maxSizeMB: Xc(e.maxSizeMB, 0),
		resolutionCompare: r,
		minWidth: Xc(e.minWidth, 0),
		minHeight: Xc(e.minHeight, 0),
		maxWidth: Xc(e.maxWidth, 0),
		maxHeight: Xc(e.maxHeight, 0),
		workflowType: Yc(e.workflowType).toUpperCase(),
		workflowId: Yc(e.workflowId),
		workflowModel: Yc(e.workflowModel),
		workflowRunsOn: Yc(e.workflowRunsOn).toLowerCase(),
		dateRange: Yc(e.dateRange).toLowerCase(),
		dateExact: Yc(e.dateExact),
		metadataSearchMode: Yc(e.metadataSearchMode),
		sort: Yc(e.sort, "mtime_desc").toLowerCase(),
		semanticMode: e.semanticMode === void 0 || e.semanticMode === null ? void 0 : Zc(e.semanticMode),
		groupStacks: e.groupStacks === void 0 || e.groupStacks === null ? void 0 : Zc(e.groupStacks)
	});
}
function $c(e = {}, t = {}) {
	return Qc({
		scope: e.mjrScope,
		q: e.mjrQuery,
		customRootId: e.mjrCustomRootId,
		subfolder: e.mjrSubfolder,
		flatMode: e.mjrFlatMode,
		collectionId: e.mjrCollectionId,
		viewScope: e.mjrViewScope,
		kind: e.mjrFilterKind,
		workflowOnly: e.mjrFilterWorkflowOnly,
		minRating: e.mjrFilterMinRating,
		minSizeMB: e.mjrFilterMinSizeMB,
		maxSizeMB: e.mjrFilterMaxSizeMB,
		resolutionCompare: e.mjrFilterResolutionCompare ?? "gte",
		minWidth: e.mjrFilterMinWidth,
		minHeight: e.mjrFilterMinHeight,
		maxWidth: e.mjrFilterMaxWidth,
		maxHeight: e.mjrFilterMaxHeight,
		workflowType: e.mjrFilterWorkflowType,
		workflowId: e.mjrFilterWorkflowId,
		workflowModel: e.mjrFilterWorkflowModel,
		workflowRunsOn: e.mjrFilterWorkflowRunsOn,
		dateRange: e.mjrFilterDateRange,
		dateExact: e.mjrFilterDateExact,
		metadataSearchMode: e.mjrMetadataMode,
		sort: e.mjrSort,
		semanticMode: e.mjrSemanticMode,
		groupStacks: e.mjrGroupStacks,
		...t
	});
}
function el(e = null, t = "*") {
	let n = e?.dataset || {};
	return $c(n, { q: n.mjrQuery ?? t }).q;
}
function tl(e = null, t = "mtime_desc") {
	let n = e?.dataset || {};
	return $c(n, { sort: n.mjrSort ?? t }).sort;
}
function nl(e = {}) {
	let t = Qc(e);
	return [
		t.scope,
		t.q,
		t.sort,
		t.customRootId,
		t.subfolder,
		...t.flatMode ? ["flat"] : [],
		t.collectionId,
		t.kind,
		t.workflowOnly ? "1" : "",
		t.minRating || "",
		t.minSizeMB || "",
		t.maxSizeMB || "",
		t.resolutionCompare,
		t.minWidth || "",
		t.minHeight || "",
		t.maxWidth || "",
		t.maxHeight || "",
		t.workflowType,
		t.workflowId,
		t.workflowModel,
		t.workflowRunsOn,
		t.dateRange,
		t.dateExact
	].join("|");
}
function rl(e = {}) {
	let t = Qc(e), n = t.viewScope && t.viewScope !== t.scope ? t.viewScope : "";
	return !!(t.flatMode || t.subfolder || t.customRootId || t.collectionId || n || t.kind || t.workflowOnly || t.minRating > 0 || t.minSizeMB > 0 || t.maxSizeMB > 0 || t.minWidth > 0 || t.minHeight > 0 || t.maxWidth > 0 || t.maxHeight > 0 || t.workflowType || t.workflowId || t.workflowModel || t.workflowRunsOn || t.dateRange || t.dateExact);
}
function il(e = {}) {
	let t = Qc(e);
	return t.scope === "output" && t.q === "*" && t.sort === "mtime_desc" && !rl(t);
}
// ui/features/grid/PersistentAssetCache.ts
var al = "mjr-asset-cache", ol = 1, sl = "snapshots", cl = 24, ll = 500, ul = 27e5, dl = null;
function fl() {
	return dl || (dl = new Promise((e) => {
		try {
			let t = indexedDB.open(al, ol);
			t.onupgradeneeded = () => {
				let e = t.result;
				e.objectStoreNames.contains(sl) || e.createObjectStore(sl, { keyPath: "key" });
			}, t.onsuccess = () => e(t.result), t.onerror = () => e(null);
		} catch {
			e(null);
		}
	}), dl);
}
function pl(e) {
	return !e || typeof e != "object" ? null : {
		id: e.id,
		filename: e.filename,
		filepath: e.filepath || e.path,
		subfolder: e.subfolder || "",
		source: e.source || e.type,
		type: e.type || e.source,
		root_id: e.root_id || e.custom_root_id,
		kind: e.kind,
		ext: e.ext,
		size: e.size,
		mtime: e.mtime,
		width: e.width,
		height: e.height,
		duration: e.duration,
		rating: e.rating,
		tags: Array.isArray(e.tags) ? e.tags.slice(0, 60) : void 0,
		thumbnail_url: e.thumbnail_url || e.thumb_url,
		preview_url: e.preview_url,
		has_workflow: e.has_workflow || e.hasWorkflow,
		workflow_type: e.workflow_type || e.workflowType,
		positive_prompt: e.positive_prompt
	};
}
function ml(e) {
	if (!e || typeof e != "object") return null;
	let t = Number(e.at || 0);
	if (!t || Date.now() - t > ul) return null;
	let n = Array.isArray(e.assets) ? e.assets.map(pl).filter(Boolean) : [];
	return n.length ? {
		...e,
		assets: n
	} : null;
}
async function hl(e) {
	let t = await fl();
	if (!t) return null;
	try {
		return t.transaction(sl, e).objectStore(sl);
	} catch {
		return null;
	}
}
var gl = {
	async get(e) {
		let t = await hl("readonly");
		return !t || !e ? null : await new Promise((n) => {
			let r = t.get(e);
			r.onsuccess = () => n(ml(r.result)), r.onerror = () => n(null);
		});
	},
	async put(e, t) {
		let n = await hl("readwrite"), r = ml({
			...t,
			key: e,
			at: t?.at || Date.now(),
			assets: Array.isArray(t?.assets) ? t.assets.slice(0, ll) : []
		});
		return !n || !e || !r ? !1 : (await new Promise((e) => {
			let t = n.put(r);
			t.onsuccess = t.onerror = () => e(null);
		}), this.prune(), !0);
	},
	async prune() {
		let e = await hl("readwrite");
		if (!e) return;
		let t = await new Promise((t) => {
			let n = [], r = e.openCursor();
			r.onsuccess = () => {
				let e = r.result;
				if (!e) return t(n);
				n.push(e.value), e.continue();
			}, r.onerror = () => t(n);
		}), n = t.filter((e) => !ml(e)).map((e) => e.key), r = t.filter((e) => !n.includes(e.key)).sort((e, t) => Number(e.at || 0) - Number(t.at || 0)).slice(0, Math.max(0, t.length - cl)).map((e) => e.key);
		for (let t of [...n, ...r]) e.delete(t);
	}
}, _l = /* @__PURE__ */ new Map(), vl = !0, yl = 8, bl = 200, xl = "mjr_grid_snapshot_cache_v2", Sl = 18e5, Cl = 1500, wl = !1, Tl = null, El = !1;
function Dl() {
	return vl;
}
function Ol() {
	try {
		_l.clear(), Pl()?.removeItem?.(xl), globalThis?.sessionStorage?.removeItem?.(xl);
	} catch (e) {
		console.debug?.(e);
	}
}
var kl = /* @__PURE__ */ "id.filename.name.display_name.filepath.path.fullpath.full_path.file_info.subfolder.source.type.root_id.custom_root_id.kind.ext.size.mtime.generation_time.file_creation_time.created_at.updated_at.indexed_at.width.height.duration.thumbnail_url.thumb_url.preview_url.poster.url.rating.tags.has_workflow.hasWorkflow.has_generation_data.hasGenerationData.workflow_type.workflowType.workflow_id.workflowId.generation_time_ms.positive_prompt.enhanced_caption.auto_tags.has_ai_info.has_ai_vector.has_ai_auto_tags.has_ai_enhanced_caption.job_id.stack_id.source_node_id.source_node_type.date.date_exact".split(".");
function Al(e, t = "") {
	try {
		return String(e ?? t).trim();
	} catch {
		return String(t);
	}
}
function jl(e = {}) {
	return JSON.stringify({
		scope: Al(e.scope || "output", "output"),
		query: Al(e.query || e.q || "*", "*"),
		customRootId: Al(e.customRootId || ""),
		subfolder: Al(e.subfolder || ""),
		...e.flatMode ? { flatMode: !0 } : {},
		collectionId: Al(e.collectionId || ""),
		viewScope: Al(e.viewScope || ""),
		kind: Al(e.kind || ""),
		workflowOnly: Al(e.workflowOnly ? "1" : ""),
		minRating: Al(e.minRating || ""),
		minSizeMB: Al(e.minSizeMB || ""),
		maxSizeMB: Al(e.maxSizeMB || ""),
		resolutionCompare: Al(e.resolutionCompare || ""),
		minWidth: Al(e.minWidth || ""),
		minHeight: Al(e.minHeight || ""),
		maxWidth: Al(e.maxWidth || ""),
		maxHeight: Al(e.maxHeight || ""),
		workflowType: Al(e.workflowType || "").toUpperCase(),
		workflowId: Al(e.workflowId || ""),
		workflowModel: Al(e.workflowModel || ""),
		workflowRunsOn: Al(e.workflowRunsOn || "").toLowerCase(),
		dateRange: Al(e.dateRange || ""),
		dateExact: Al(e.dateExact || ""),
		sort: Al(e.sort || "mtime_desc", "mtime_desc"),
		semanticMode: Al(e.semanticMode ? "1" : "")
	});
}
function Ml(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	for (let n of kl) e[n] !== void 0 && (t[n] = e[n]);
	return !t.type && t.source && (t.type = t.source), !t.source && t.type && (t.source = t.type), t.kind ||= e.kind || "image", Array.isArray(t.tags) && (t.tags = t.tags.slice(0, 80)), Array.isArray(t.auto_tags) && (t.auto_tags = t.auto_tags.slice(0, 80)), t;
}
function Nl(e) {
	if (!e || typeof e != "object") return null;
	let t = Number(e.at || 0) || 0;
	if (!t || Date.now() - t > Sl) return null;
	let n = Array.isArray(e.assets) ? e.assets.map(Ml).filter(Boolean) : [];
	if (!n.length) return null;
	let r = Number(e.total ?? n.length), i = Number(e.offset ?? n.length);
	return {
		assets: n,
		title: Al(e.title || "Cached", "Cached"),
		at: t,
		total: Number.isFinite(r) ? Math.max(0, r) : n.length,
		offset: Number.isFinite(i) ? Math.max(n.length, i) : n.length,
		done: !!e.done,
		query: Al(e.query || "*", "*")
	};
}
function Pl() {
	try {
		return globalThis?.localStorage || null;
	} catch {
		return null;
	}
}
Dl() || Ol();
function Fl(e) {
	try {
		let t = globalThis?.sessionStorage;
		if (!t || !e) return;
		let n = t.getItem?.(xl);
		if (!n) return;
		e.getItem?.(xl) || e.setItem(xl, n), t.removeItem(xl);
	} catch (e) {
		console.debug?.(e);
	}
}
function Il() {
	let e = Date.now();
	for (let [t, n] of _l.entries()) {
		let r = Number(n?.at || 0) || 0;
		(!r || e - r > Sl) && _l.delete(t);
	}
	for (; _l.size > yl;) {
		let e = _l.keys().next().value;
		if (!e) break;
		_l.delete(e);
	}
}
function Ll() {
	if (!Dl()) wl = !0, Ol();
	else if (!wl) {
		wl = !0;
		try {
			let e = Pl();
			Fl(e);
			let t = e?.getItem?.(xl);
			if (!t) return;
			let n = JSON.parse(t), r = Array.isArray(n?.entries) ? n.entries : [];
			for (let e of r) {
				if (!Array.isArray(e) || e.length < 2) continue;
				let t = String(e[0] || ""), n = Nl(e[1]);
				t && n && _l.set(t, n);
			}
			Il();
		} catch (e) {
			console.debug?.(e);
		}
	}
}
function Rl() {
	if (!Dl()) Ol();
	else try {
		Il();
		let e = Pl();
		if (!e) return;
		let t = Array.from(_l.entries()).map(([e, t]) => [e, {
			...t,
			assets: Array.isArray(t?.assets) ? t.assets.slice(0, bl) : []
		}]);
		e.setItem(xl, JSON.stringify({ entries: t }));
	} catch (e) {
		console.debug?.(e);
	}
}
function zl() {
	Dl() ? (El = !0, Tl ||= setTimeout(() => {
		Tl = null, El && (El = !1, Rl());
	}, Cl)) : (Ol(), El = !1);
}
function Bl() {
	Tl &&= (clearTimeout(Tl), null), El && (El = !1, Rl());
}
function Vl(e) {
	if (!Dl()) return null;
	Ll();
	let t = Nl(_l.get(e));
	return t ? (_l.delete(e), _l.set(e, t), zl(), t) : (_l.delete(e), zl(), null);
}
function Hl(e) {
	return Dl() ? (Ll(), !!Nl(_l.get(e))) : !1;
}
function Ul(e, t) {
	if (!Dl() || !e || !t || typeof t != "object") return !1;
	let n = Nl({
		...t,
		at: t.at || Date.now()
	});
	return n ? (_l.delete(e), _l.set(e, n), zl(), gl.put(String(e || ""), n).catch((e) => {
		console.debug?.(e);
	}), !0) : !1;
}
// ui/vue/grid/useAssetCollection.ts
function Wl(e) {
	return !e || typeof e != "object" ? "" : [
		e.source || e.type || "output",
		e.root_id || e.custom_root_id || "",
		e.subfolder || "",
		e.filename || e.filepath || e.path || e.fullpath || e.full_path || ""
	].join("|").trim().toLowerCase();
}
function Gl(e = [], { assetKey: t = Wl } = {}) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let i of Array.isArray(e) ? e : []) {
		if (!i || typeof i != "object") continue;
		let e = i.id == null ? "" : String(i.id), a = t(i);
		e && n.set(e, i), a && r.set(a, i);
	}
	return {
		byId: n,
		byKey: r
	};
}
function Kl(e, { assetKey: t = Wl } = {}) {
	if (!e || typeof e != "object") return e;
	let n = Gl(Array.isArray(e.assets) ? e.assets : [], { assetKey: t });
	return e.assetIdSet = new Set(n.byId.keys()), e.seenKeys = new Set(n.byKey.keys()), e;
}
function ql(e, t = [], { assetKey: n = Wl } = {}) {
	if (!e || typeof e != "object") return 0;
	let r = new Set((Array.isArray(t) ? t : [t]).map((e) => e == null ? "" : typeof e == "object" && e?.id != null ? String(e.id) : String(e)).map((e) => e.trim()).filter(Boolean));
	if (!r.size) return 0;
	let i = 0;
	return e.assets = (Array.isArray(e.assets) ? e.assets : []).filter((e) => {
		let t = e?.id == null ? "" : String(e.id);
		return !t || !r.has(t) || (i += 1, !1);
	}), i > 0 && Kl(e, { assetKey: n }), i;
}
// ui/vue/grid/usePagedAssets.ts
function Jl({ assets: e = [], count: t = null, limit: n = 0, offset: r = 0, total: i = null } = {}) {
	let a = Array.isArray(e) ? e.length : 0, o = t == null ? a : Math.max(0, Number(t) || 0);
	if (o <= 0) return 0;
	let s = Math.max(0, Number(n) || 0), c = Math.max(0, Number(r) || 0), l = i == null ? null : Math.max(0, Number(i) || 0), u = l == null ? null : Math.max(0, l - c);
	if (s <= 0 || l == null) return o;
	if (o >= s) return s;
	let d = Math.min(s, u ?? 0);
	return d <= 0 ? o : Math.max(o, d);
}
async function Yl({ fetchPage: e, applyPage: t, getLimit: n, canContinue: r = null, beforeApplyPage: i = null, onEmptyPage: a = null, maxEmptyPages: o = 6 } = {}) {
	if (typeof e != "function" || typeof t != "function") return {
		ok: !1,
		error: /* @__PURE__ */ Error("fetchPage and applyPage are required")
	};
	let s = Math.max(1, Number(o) || 1), c = null, l = null;
	for (let o = 0; o < s; o += 1) {
		if (typeof r == "function" && !r({ emptyPageIndex: o })) return {
			ok: !0,
			skipped: !0,
			hidden: !0
		};
		let s = Math.max(1, Number(typeof n == "function" ? n(o) : n) || 1), u = await e({
			limit: s,
			emptyPageIndex: o
		});
		if (u?.skipped) return u;
		if (!u?.ok) return u || {
			ok: !1,
			error: "Failed to load assets"
		};
		if (typeof i == "function") {
			let e = await i(u, {
				limit: s,
				emptyPageIndex: o
			});
			if (e) return e;
		}
		let d = t(u, {
			limit: s,
			emptyPageIndex: o
		}) || {}, f = {
			ok: !0,
			page: u,
			limit: s,
			emptyPageIndex: o,
			count: Number(d.count ?? u?.count ?? 0) || 0,
			total: d.total,
			added: Number(d.added || 0) || 0,
			advanced: Number(d.advanced || 0) || 0,
			done: !!d.done
		};
		if (c ||= f, l = f, f.done || f.added > 0) return f;
		if (typeof a == "function" && a(f), f.advanced <= 0) break;
	}
	return {
		ok: !0,
		skippedEmpty: !0,
		count: c?.count ?? 0,
		total: l?.total ?? c?.total ?? null,
		added: l?.added ?? 0,
		advanced: l?.advanced ?? 0,
		firstResult: c,
		lastResult: l
	};
}
function Xl({ query: e, collection: t, fetchPage: n, pageSize: r = 80, getPageSize: i = null } = {}) {
	let a = gr({
		offset: 0,
		cursor: null,
		total: null,
		loading: !1,
		error: null,
		done: !1,
		requestId: 0
	}), o = q(() => t?.items?.value || []), s = q(() => !a.loading && !a.done);
	function c() {
		return e && typeof e == "object" && "value" in e ? e.value : e;
	}
	function l() {
		return typeof i == "function" ? Math.max(1, Number(i()) || 1) : r && typeof r == "object" && "value" in r ? Math.max(1, Number(r.value) || 1) : Math.max(1, Number(r) || 1);
	}
	function u(e = {}) {
		return !e || typeof e != "object" || (Object.prototype.hasOwnProperty.call(e, "offset") && (a.offset = Math.max(0, Number(e.offset || 0) || 0)), Object.prototype.hasOwnProperty.call(e, "cursor") && (a.cursor = e.cursor || null), Object.prototype.hasOwnProperty.call(e, "total") && (a.total = e.total == null ? null : Math.max(0, Number(e.total) || 0)), Object.prototype.hasOwnProperty.call(e, "loading") && (a.loading = !!e.loading), Object.prototype.hasOwnProperty.call(e, "error") && (a.error = e.error || null), Object.prototype.hasOwnProperty.call(e, "done") && (a.done = !!e.done), Object.prototype.hasOwnProperty.call(e, "requestId") && (a.requestId = Math.max(0, Number(e.requestId || 0) || 0))), d();
	}
	function d() {
		return {
			offset: a.offset,
			cursor: a.cursor,
			total: a.total,
			loading: a.loading,
			error: a.error,
			done: a.done,
			requestId: a.requestId
		};
	}
	function f(e, { limit: n = l() } = {}) {
		let r = Array.isArray(e?.assets) ? e.assets : [], i = e?.total == null ? null : Number(e.total) || 0, o = Jl({
			assets: r,
			count: e?.count,
			limit: Number(e?.limit || n) || n,
			offset: a.offset,
			total: i
		}), s = Number(t?.append?.(r) || 0) || 0;
		return a.offset += o, (e?.next_cursor != null || e?.nextCursor != null) && (a.cursor = e.next_cursor || e.nextCursor || null), e?.total != null && (a.total = i), (o <= 0 || e?.has_more === !1 || e?.hasMore === !1 || a.total != null && a.total > 0 && a.offset >= a.total) && (a.done = !0), {
			added: s,
			advanced: o
		};
	}
	async function p() {
		if (a.loading || a.done) return {
			ok: !0,
			skipped: !0
		};
		if (typeof n != "function") return a.error = /* @__PURE__ */ Error("fetchPage is required"), {
			ok: !1,
			error: a.error
		};
		let e = a.requestId, t = l();
		a.loading = !0, a.error = null;
		try {
			let r = await n({
				query: c(),
				offset: a.offset,
				cursor: a.cursor,
				limit: t,
				requestId: e
			});
			return e === a.requestId ? r?.ok ? {
				ok: !0,
				...f(r, { limit: t })
			} : (a.error = r?.error || /* @__PURE__ */ Error("Failed to load assets"), {
				ok: !1,
				error: a.error
			}) : {
				ok: !1,
				stale: !0
			};
		} catch (t) {
			return e === a.requestId ? (a.error = t, {
				ok: !1,
				error: t
			}) : {
				ok: !1,
				stale: !0
			};
		} finally {
			e === a.requestId && (a.loading = !1);
		}
	}
	async function m({ getLimit: e = l, canContinue: t = null, beforeApplyPage: r = null, onEmptyPage: i = null, maxEmptyPages: o = 6, fetchPage: s = n } = {}) {
		if (a.loading || a.done) return {
			ok: !0,
			skipped: !0
		};
		if (typeof s != "function") return a.error = /* @__PURE__ */ Error("fetchPage is required"), {
			ok: !1,
			error: a.error
		};
		let u = a.requestId;
		a.loading = !0, a.error = null;
		try {
			let n = await Yl({
				maxEmptyPages: o,
				canContinue: t,
				getLimit: e,
				beforeApplyPage: r,
				onEmptyPage: i,
				fetchPage: async ({ limit: e, emptyPageIndex: t }) => {
					let n = await s({
						query: c(),
						offset: a.offset,
						cursor: a.cursor,
						limit: e,
						requestId: u,
						emptyPageIndex: t
					});
					return u === a.requestId ? n : {
						ok: !1,
						stale: !0,
						error: "Stale page"
					};
				},
				applyPage: (e, { limit: t, emptyPageIndex: n }) => ({
					...f(e, {
						limit: t,
						emptyPageIndex: n
					}),
					count: Number(e?.count || 0) || 0,
					total: a.total,
					done: a.done
				})
			});
			return n?.ok || n?.stale || n?.aborted || (a.error = n?.error || /* @__PURE__ */ Error("Failed to load assets")), n;
		} catch (e) {
			return u === a.requestId ? (a.error = e, {
				ok: !1,
				error: e
			}) : {
				ok: !1,
				stale: !0
			};
		} finally {
			u === a.requestId && (a.loading = !1);
		}
	}
	async function h(n = void 0) {
		return a.requestId += 1, a.offset = 0, a.cursor = null, a.total = null, a.loading = !1, a.error = null, a.done = !1, t?.reset?.(), n !== void 0 && e && typeof e == "object" && "value" in e && (e.value = n), p();
	}
	return {
		state: a,
		items: o,
		canLoadMore: s,
		getPageState: d,
		setPageState: u,
		applyPage: f,
		loadMore: p,
		loadUntilVisible: m,
		reset: h
	};
}
// ui/vue/composables/useVirtualGrid.ts
function Zl(e, t) {
	if (!t || typeof t != "object") return !1;
	let n = $c(e?.dataset || {}), r = n.scope, i = n.subfolder.toLowerCase(), a = n.kind, o = n.workflowOnly, s = n.minRating, c = n.workflowType.toLowerCase(), l = String(n.workflowId || "").trim(), u = n.dateExact, d = String(t?.subfolder || "").trim().toLowerCase(), f = String(t?.type || t?.source || "output").trim().toLowerCase(), p = String(t?.kind || "").trim().toLowerCase(), m = String(t?.workflow_type || t?.workflowType || "").trim().toLowerCase(), h = String(t?.workflow_id || t?.workflowId || t?.metadata?.workflow_id || t?.metadata?.workflow?.id || "").trim(), g = String(t?.date_exact || t?.date || "").trim(), _ = t?.has_workflow ?? t?.hasWorkflow ?? null;
	return !(r && r !== "all" && f && f !== r || n.flatMode && p === "folder" || i && d !== i && !(n.flatMode && d.startsWith(i.replace(/\/$/, "") + "/")) || a && p && p !== a || o && _ !== null && !_ || s > 0 && (Number(t?.rating || 0) || 0) < s || c && m !== c || l && h && h !== l || u && g && g !== u);
}
async function Ql(e, t, n, r, i, { requestId: a = 0, signal: o = null, cursor: s = null } = {}) {
	let c = (e) => {
		if (typeof e == "string") return e;
		if (e && typeof e == "object") {
			if (typeof e.value == "string") return e.value;
			if (typeof e.target?.value == "string") return e.target.value;
		}
		return String(e || "");
	}, l = $c(e?.dataset || {}), { scope: u, customRootId: d, subfolder: f, kind: p, workflowOnly: m, minRating: h, minSizeMB: g, maxSizeMB: _, resolutionCompare: v, minWidth: y, minHeight: b, maxWidth: x, maxHeight: S, workflowType: C, workflowId: w, workflowModel: T, workflowRunsOn: E, dateRange: D, dateExact: O, metadataSearchMode: k } = l, A = l.sort || "mtime_desc", j = c(t).trim() || "*", M = /^\[object\s+HTML.*Element\]$/i.test(j) ? "*" : j, N = i.sanitizeQuery(M) || M;
	try {
		let t = String(u || "").toLowerCase() === "output", c = rl({
			...l,
			q: N
		}), j = t && Number(r ?? 0) === 0 && N === "*" && !c && String(A || "mtime_desc").toLowerCase() === "mtime_desc", M = !(t && (Number(r ?? 0) > 0 || j)), ee = !l.flatMode && !!l.groupStacks, P = s || null, F = P ? 0 : r, te = i.buildListURL({
			q: N,
			limit: n,
			offset: F,
			scope: u,
			subfolder: f,
			...l.flatMode ? { flatMode: !0 } : {},
			customRootId: d || null,
			kind: p || null,
			hasWorkflow: m ? !0 : null,
			minRating: h > 0 ? h : null,
			minSizeMB: g > 0 ? g : null,
			maxSizeMB: _ > 0 ? _ : null,
			resolutionCompare: v,
			minWidth: y > 0 ? y : null,
			minHeight: b > 0 ? b : null,
			maxWidth: x > 0 ? x : null,
			maxHeight: S > 0 ? S : null,
			workflowType: C || null,
			workflowId: w || null,
			workflowModel: T || null,
			runsOn: E || null,
			dateRange: D || null,
			dateExact: O || null,
			sort: A,
			cursor: P,
			includeTotal: M,
			groupStacks: ee,
			metadataMode: k || null
		}), I = await i.get(te, {
			timeoutMs: 12e4,
			...o ? { signal: o } : {}
		});
		try {
			let t = i.getGridState(e);
			if (t && Number(t.requestId) !== Number(a)) return {
				ok: !1,
				stale: !0,
				error: "Stale response"
			};
		} catch (e) {
			console.debug?.(e);
		}
		if (I.ok) {
			let e = I.data?.assets || [], t = Array.isArray(e) ? e.length : 0, n = I.data?.total;
			return {
				ok: !0,
				assets: e,
				total: n == null ? null : Number(n ?? 0) || 0,
				count: t,
				limit: Math.max(0, Number(I.data?.limit) || 0),
				offset: P ? Math.max(0, Number(r) || 0) : Math.max(0, Number(I.data?.offset) || 0),
				nextCursor: I.data?.next_cursor || I.data?.nextCursor || null,
				hasMore: typeof I.data?.has_more == "boolean" ? I.data.has_more : null,
				sortKey: A,
				safeQuery: N
			};
		}
		try {
			if (String(I?.code || "") === "ABORTED") return {
				ok: !1,
				aborted: !0,
				error: "Aborted"
			};
		} catch (e) {
			console.debug?.(e);
		}
		return {
			ok: !1,
			error: I.error
		};
	} catch (e) {
		try {
			if (String(e?.name || "") === "AbortError") return {
				ok: !1,
				aborted: !0,
				error: "Aborted"
			};
		} catch (e) {
			console.debug?.(e);
		}
		return {
			ok: !1,
			error: e.message
		};
	}
}
function $l(e, t) {
	switch (t) {
		case "mtime_desc": return -(Number(e?.mtime) || 0);
		case "mtime_asc": return Number(e?.mtime) || 0;
		case "name_asc":
		case "name_desc": return String(e?.filename || "").toLowerCase();
		default: return -(Number(e?.mtime) || 0);
	}
}
function eu(e, t, n) {
	if (n === "name_desc") {
		let n = String(e?.filename || "").toLowerCase(), r = String(t?.filename || "").toLowerCase();
		return n > r ? -1 : +(n < r);
	}
	let r = $l(e, n), i = $l(t, n);
	return r < i ? -1 : +(r > i);
}
function tu(e, t, n) {
	return n === "name_asc" ? String(e) < String(t) : n === "name_desc" ? String(e) > String(t) : Number(e) < Number(t);
}
function nu(e, t, n) {
	let r = $l(t, n);
	for (let t = 0; t < e.length; t++) if (tu(r, $l(e[t], n), n)) return t;
	return e.length;
}
function ru(e, t) {
	let n = t.get(e);
	return n || (n = {
		pending: /* @__PURE__ */ new Map(),
		timer: null,
		flushing: !1
	}, t.set(e, n)), n;
}
function iu(e) {
	return String(e ?? "").trim().toLowerCase();
}
function au(e) {
	return e?._mjrLivePlaceholder === !0 || e?.is_live_placeholder === !0 || String(e?.id || "").trim().toLowerCase().startsWith("live:");
}
function ou(e) {
	if (!e || typeof e != "object") return e;
	try {
		delete e._mjrLivePlaceholder, delete e._mjrLiveStatus, delete e._mjrLiveLabel, delete e.is_live_placeholder;
	} catch (e) {
		console.debug?.(e);
	}
	return e;
}
function su(e) {
	if (!e || typeof e != "object") return "";
	let t = iu(e?.type || e?.source || "output"), n = iu(e?.root_id || e?.custom_root_id || ""), r = iu(e?.subfolder || ""), i = iu(e?.filename || "");
	if (i) return `${t}|${n}|${r}|${i}`;
	let a = iu(e?.filepath || e?.path || e?.fullpath || e?.full_path || "");
	return a ? `${t}|${n}|path|${a}` : "";
}
function cu(e, t, n) {
	let r = Array.isArray(e?.assets) ? e.assets : [];
	if (t) {
		let e = r.findIndex((e) => String(e?.id || "") === t);
		if (e > -1) return e;
	}
	let i = su(n);
	return i ? r.findIndex((e) => su(e) === i) : -1;
}
function lu(e, t) {
	return !t || typeof t != "object" || !e || typeof e != "object" ? !1 : au(t) ? !0 : ![
		"filename",
		"filepath",
		"path",
		"fullpath",
		"full_path",
		"subfolder",
		"type",
		"source",
		"root_id",
		"custom_root_id",
		"kind",
		"rating",
		"workflow_type",
		"workflowType",
		"date_exact",
		"date"
	].some((t) => Object.prototype.hasOwnProperty.call(e, t));
}
function uu(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = [], a = !1;
	for (let o of Array.isArray(e?.assets) ? e.assets : []) {
		let e = o?.id == null ? "" : String(o.id), s = t.assetKey(o);
		e && n.has(e) || s && r.has(s) ? a = !0 : (e && n.add(e), s && r.add(s), i.push(o));
	}
	a && (e.assets = i), Kl(e, { assetKey: t.assetKey });
}
function du(e, t) {
	let n = t.upsertState.get(e);
	if (!n || n.pending.size === 0 || n.flushing) return;
	n.flushing = !0, n.timer &&= (clearTimeout(n.timer), null);
	let r = new Map(n.pending);
	for (let e of r.keys()) n.pending.delete(e);
	let i = t.getOrCreateState(e), a = t.ensureVirtualGrid(e, i);
	try {
		let n = !1, o;
		try {
			o = !!((t.loadMajoorSettings?.())?.siblings?.hidePngSiblings ?? !0);
		} catch {
			o = void 0;
		}
		for (let [a, s] of r.entries()) {
			let r = au(s);
			i.assetKeyFn = t.assetKey;
			let c = Fi(s, i, t.loadMajoorSettings, o);
			if (Array.isArray(c?.removed) && c.removed.length) {
				let e = new Set(c.removed);
				i.assets = i.assets.filter((t) => {
					let n = !e.has(t);
					return n || Ni(i, t, i), n;
				});
				try {
					i.hiddenPngSiblings = (Number(i.hiddenPngSiblings || 0) || 0) + c.removed.length;
				} catch (e) {
					console.debug?.(e);
				}
				n = !0;
			}
			if (c?.hidden) {
				try {
					i.hiddenPngSiblings = (Number(i.hiddenPngSiblings || 0) || 0) + 1;
				} catch (e) {
					console.debug?.(e);
				}
				continue;
			}
			let l = i.assets.findIndex((e) => String(e.id) === a), u = l > -1 ? i.assets[l] : null, d = u ? {
				...u,
				...s
			} : s, f = l > -1 ? l : cu(i, a, d), p = f > -1 ? i.assets[f] : null, m = p ? {
				...p,
				...s
			} : d, h = t.assetKey(d);
			if (!Zl(e, m)) {
				if (f > -1) {
					if (lu(s, p)) {
						Object.assign(p, s), r || ou(p), i.assets[f] = { ...p }, n = !0;
						continue;
					}
					let [e] = i.assets.splice(f, 1);
					Ni(i, e, i), n = !0;
				}
			} else if (f > -1) {
				let e = t.assetKey(p);
				Object.assign(p, s), r || ou(p);
				let a = { ...p }, o = t.assetKey(a);
				i.assets[f] = a, e && e !== o && (i.seenKeys?.delete?.(e), o && i.seenKeys?.add?.(o)), n = !0;
			} else if (!(i.seenKeys.has(h) || s.id != null && i.assetIdSet?.has?.(a))) {
				let t = $c(e?.dataset || {}).sort || "mtime_desc", o = r ? d : ou({ ...d }), c = nu(i.assets, o, t);
				i.seenKeys.add(h), s.id != null && i.assetIdSet?.add?.(a), i.assets.splice(c, 0, o), n = !0;
			}
		}
		if (n && a) {
			uu(i, t);
			try {
				e.dataset.mjrHiddenPngSiblings = String(Number(i.hiddenPngSiblings || 0) || 0);
			} catch (e) {
				console.debug?.(e);
			}
			a.setItems(i.assets);
		}
	} finally {
		if (n.flushing = !1, n.pending.size > 0 && !n.timer) {
			let r = Math.min(16, t.debounceMs);
			n.timer = setTimeout(() => {
				n.timer = null, du(e, t);
			}, r);
		}
	}
}
function fu(e, t, n) {
	if (!t || !t.id) return !1;
	let r = n.getOrCreateState(e), i = String(t.id);
	if (!n.ensureVirtualGrid(e, r)) return !1;
	let a = ru(e, n.upsertState);
	return a.pending.set(i, t), a.pending.size >= n.maxBatchSize ? du(e, n) : !a.timer && !a.flushing && (a.timer = setTimeout(() => {
		a.timer = null, du(e, n);
	}, n.debounceMs)), !0;
}
// ui/vue/components/grid/gridDomBridge.ts
function pu(e) {
	let t = String(e ?? "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function mu(e) {
	if (!e) return [];
	try {
		return Array.from(e.querySelectorAll?.(".mjr-asset-card") || []);
	} catch (e) {
		return console.debug?.(e), [];
	}
}
function hu(e) {
	if (!e) return null;
	try {
		return e.querySelector?.(".mjr-asset-card.is-selected") || null;
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function gu(e, t) {
	if (!e) return null;
	let n = String(t || "").trim();
	if (!n) return null;
	try {
		return e.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${pu(n)}"]`) || null;
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function _u(e, t = 0) {
	let n = e?.dataset?.mjrShown, r = Number(n);
	return Number.isFinite(r) ? Math.max(0, r) : Math.max(0, Number(t) || 0);
}
// ui/vue/composables/useGridLoader.ts
var vu = 200, yu = 50, bu = /* @__PURE__ */ new WeakMap(), xu = /* @__PURE__ */ new Set([
	"collection",
	"filter",
	"initial",
	"scope",
	"search",
	"sort"
]), Su = 0;
function Cu(e) {
	return new Promise((t) => setTimeout(t, Math.max(0, Number(e) || 0)));
}
function wu(e) {
	if (!e || typeof e != "object") return "";
	if (e.id != null && String(e.id).trim()) return `id:${String(e.id).trim()}`;
	let t = String(e?.type || e?.source || "output").trim().toLowerCase(), n = String(F(e) || "").trim().toLowerCase(), r = String(e?.subfolder || "").trim().toLowerCase(), i = String(e?.filename || "").trim().toLowerCase();
	if (i) return `${t}|${n}|${r}|${i}`;
	let a = String(e?.filepath || e?.path || e?.fullpath || e?.full_path || "").trim().toLowerCase();
	return a ? `${t}|${n}|path|${a}` : "";
}
function Tu(e) {
	if (e == null) return e;
	let t = String(e);
	return t.trim() === "" ? t : t.trim() === "*" ? "*" : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/[<>]/g, " ").replace(/\s+/g, " ").trim() || t;
}
function Eu(e) {
	if (typeof e == "string") return e;
	if (e && typeof e == "object") {
		if (typeof e.value == "string") return e.value;
		if (typeof e.target?.value == "string") return e.target.value;
		try {
			if (typeof e.querySelector == "function") {
				let t = e.querySelector("#mjr-search-input") || e.querySelector("input.mjr-input") || e.querySelector("input[type='text']") || e.querySelector("textarea");
				if (t && typeof t.value == "string") return t.value;
			}
		} catch (e) {
			console.debug?.(e);
		}
	}
	return String(e || "");
}
function Du(e) {
	return e ? typeof e == "object" && "value" in e ? e.value || null : e : null;
}
async function Ou() {
	await Jn();
}
function ku(e, t) {
	let n = String(e || "Failed to load");
	try {
		let e = String(t?.message || t || "").trim(), r = e.toLowerCase();
		return e ? r.includes("database is locked") || r.includes("database table is locked") || r.includes("database schema is locked") ? `${n}: the database is temporarily locked. Please retry in a few seconds.` : `${n}: ${e}` : n;
	} catch {
		return n;
	}
}
function Au(e, t) {
	let n = Math.max(1, Math.min(B.MAX_PAGE_SIZE, Number(e) || 1)), r = Math.max(0, Number(t) || 0);
	if (r <= 0) return n;
	let i = 2 ** Math.min(r, 5);
	return Math.max(1, Math.min(B.MAX_PAGE_SIZE, n * i));
}
function ju() {
	try {
		let e = typeof navigator < "u" ? navigator : null, t = Number(e?.deviceMemory || 0) || 0;
		if (t > 0 && t <= 4 || e?.connection?.saveData === !0) return !0;
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}
function Mu() {
	return B.PREFETCH_NEXT_PAGE ? !ju() : !1;
}
function Nu(e, t = {}) {
	let n = Array.isArray(e.assets) ? e.assets : [];
	t.rebuildFromVisible && n.length ? Mi(e, n, {
		assetKey: t.assetKey || e.assetKeyFn,
		preserveHiddenCount: !!t.preserveHiddenCount
	}) : Mi(e, [], {
		assetKey: t.assetKey || e.assetKeyFn,
		preserveHiddenCount: !1
	});
}
function Pu({ gridContainerRef: e, state: t, setLoadingMessage: n, clearLoadingMessage: r, setStatusMessage: i, clearStatusMessage: a, resetAssets: o, setSelection: s, reconcileSelection: c, readScrollElement: l = () => null, readRenderedCards: u = () => [], scrollToAssetId: d = () => {}, canLoadMore: f = null } = {}) {
	let p = !1, m = null, h = null, g = {
		pagesRequested: 0,
		assetsReceived: 0,
		visibleAssetsAdded: 0,
		hiddenOrDedupedAssets: 0,
		apiTimeMs: 0,
		renderTimeMs: 0,
		resetCount: 0,
		blockedImmediateResetCount: 0,
		scrollRestoreCount: 0,
		lastReloadReason: "",
		lastResetReason: "",
		lastAppendReason: "",
		lastOperation: ""
	};
	function _() {
		try {
			return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
		} catch {
			return Date.now();
		}
	}
	function v(e, t = {}) {
		g.lastOperation = String(e || ""), t.reloadReason && (g.lastReloadReason = String(t.reloadReason || "")), t.appendReason && (g.lastAppendReason = String(t.appendReason || ""));
	}
	function y() {
		return Du(e);
	}
	function b() {
		return C();
	}
	function x() {
		let e = l();
		return {
			assets: Array.isArray(t.assets) ? t.assets : [],
			pagination: {
				query: String(t.query || "*"),
				offset: Number(t.offset || 0) || 0,
				total: t.total == null ? null : Number(t.total) || 0,
				loading: !!t.loading,
				done: !!t.done,
				requestId: Number(t.requestId || 0) || 0
			},
			selection: {
				selectedIds: Array.isArray(t.selectedIds) ? t.selectedIds.map(String).filter(Boolean) : [],
				activeId: String(t.activeId || ""),
				anchorId: String(t.selectionAnchorId || "")
			},
			viewport: {
				scrollTop: Number(e?.scrollTop || 0) || 0,
				clientHeight: Number(e?.clientHeight || 0) || 0,
				scrollHeight: Number(e?.scrollHeight || 0) || 0
			},
			context: b()
		};
	}
	function S() {
		let e = x();
		return {
			...e,
			counts: {
				loaded: e.assets.length,
				visible: _u(y(), e.assets.length),
				total: e.pagination.total
			},
			metrics: { ...g }
		};
	}
	function C() {
		let e = y();
		return $c(e?.dataset || {}, {
			q: el(e, t.query || "*"),
			resolutionCompare: e?.dataset?.mjrFilterResolutionCompare || ""
		});
	}
	function w(e = t.query || "*") {
		return {
			...C(),
			query: String(e || "*")
		};
	}
	function T(e) {
		let n = t._mjrLastGridContext || null;
		return n ? String(n.collectionId || "") === String(e.collectionId || "") ? String(n.scope || "") !== String(e.scope || "") || String(n.customRootId || "") !== String(e.customRootId || "") || String(n.subfolder || "") !== String(e.subfolder || "") || !!n.flatMode != !!e.flatMode || String(n.viewScope || "") !== String(e.viewScope || "") ? "scope" : String(n.sort || "") === String(e.sort || "") ? [
			"kind",
			"workflowOnly",
			"minRating",
			"minSizeMB",
			"maxSizeMB",
			"resolutionCompare",
			"minWidth",
			"minHeight",
			"maxWidth",
			"maxHeight",
			"workflowType",
			"workflowId",
			"dateRange",
			"dateExact",
			"semanticMode"
		].some((t) => String(n[t] || "") !== String(e[t] || "")) ? "filter" : String(n.query || "*") === String(e.query || "*") ? "refresh" : "search" : "sort" : "collection" : Array.isArray(t.assets) && t.assets.length ? "unknown" : "initial";
	}
	function E(e, t = {}) {
		let n = String(t?.resetReason || t?.reason || "").trim().toLowerCase(), r = w(e);
		return {
			reason: n || T(r),
			nextContext: r
		};
	}
	function D(e) {
		return xu.has(String(e || "").toLowerCase());
	}
	function O(e = null) {
		try {
			t._mjrLastGridContext = e || w(t.query || "*");
		} catch (e) {
			console.debug?.(e);
		}
	}
	function k({ reset: e = !0, preserveVisibleUntilReady: n = !0 } = {}) {
		return !e || n === !1 ? !1 : Array.isArray(t.assets) && t.assets.length > 0;
	}
	function A() {
		try {
			if (typeof f == "function") return !!f();
		} catch (e) {
			console.debug?.(e);
		}
		return Kc(y(), l());
	}
	function j() {
		if (!B.DEFER_GRID_FETCH_DURING_EXECUTION) return !1;
		try {
			if (!Array.isArray(t.assets) || t.assets.length === 0) return !1;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return !!String(window.__MJR_EXECUTION_RUNTIME__?.active_prompt_id || "").trim();
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function M() {
		try {
			m?.timer && clearTimeout(m.timer);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			m?.listener && window.removeEventListener(V.RUNTIME_STATUS, m.listener);
		} catch (e) {
			console.debug?.(e);
		}
		m = null;
	}
	function N() {
		try {
			h && clearTimeout(h);
		} catch (e) {
			console.debug?.(e);
		}
		h = null;
	}
	function ee(e, n = B.PREFETCH_NEXT_PAGE_DELAY_MS) {
		if (!Mu()) return;
		N();
		let r = Math.max(0, Number(n) || 0);
		h = setTimeout(() => {
			h = null, t.requestId !== e || t.done || t.loading || !A() || ge().catch((e) => {
				console.debug?.("[AssetsManager][GridLoader] Delayed prefetch failed", e);
			});
		}, r);
	}
	function P(e, t = {}) {
		M();
		let n = (() => {
			try {
				return jl(C());
			} catch (e) {
				return console.debug?.(e), null;
			}
		})(), r = () => {
			if (j()) {
				try {
					m = {
						...m,
						timer: setTimeout(r, 1250)
					};
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
			M();
			let i = y();
			if (n) {
				let e = null;
				try {
					e = jl(C());
				} catch (e) {
					console.debug?.(e);
				}
				if (e && e !== n) {
					ft("[Grid] Deferred execution reload skipped  -  scope/filter changed during execution");
					return;
				}
			}
			let a = el(i, e);
			Promise.resolve().then(() => be(a, {
				...t || {},
				reset: !0,
				preserveVisibleUntilReady: !0
			})).catch((e) => console.debug?.(e));
		}, i = (e) => {
			String(e?.detail?.active_prompt_id || "").trim() || r();
		};
		m = {
			listener: i,
			timer: setTimeout(r, 1250)
		};
		try {
			window.addEventListener(V.RUNTIME_STATUS, i);
		} catch (e) {
			console.debug?.(e);
		}
	}
	function te(e, t = null) {
		if (!e || typeof e != "object") return "";
		let n = e.id == null ? `${e.type || ""}|${F(e)}|${e.filepath || ""}|${e.subfolder || ""}|${e.filename || ""}` : `id:${e.id}`;
		try {
			return Po(t || y() || globalThis?.__MJR_LAST_ASSETKEY_GRID__, e, n);
		} catch (e) {
			return console.debug?.(e), n;
		}
	}
	function ne() {
		try {
			let e = jt?.() || {}, t = e.grid || {};
			return t.snapshotCacheEnabled === !0 || t.enableSnapshotCache === !0 || e.snapshotCacheEnabled === !0 || e.enableSnapshotCache === !0;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function re(e = "") {
		try {
			if (!ne()) return;
			let n = y(), r = Array.isArray(t.assets) ? t.assets : [];
			if (!n || !r.length) return;
			let i = r.map(Ml).filter(Boolean);
			if (!i.length) return;
			let a = i.length < r.length, o = Number(t.offset || i.length) || i.length, s = Number(t.total ?? i.length), c = $c(n.dataset || {}, {
				q: el(n, t.query || "*"),
				resolutionCompare: n.dataset?.mjrFilterResolutionCompare || ""
			}), l = jl(c);
			if (!l) return;
			Ul(l, {
				assets: i,
				title: String(e || "").trim(),
				query: String(t.query || c.query || "*").trim() || "*",
				total: Number.isFinite(s) ? s : i.length,
				offset: a ? i.length : Math.max(i.length, o),
				done: !a && !!t.done
			});
		} catch (e) {
			console.debug?.(e);
		}
	}
	function ie() {
		let e = y();
		if (e) try {
			let t = bu.get(e);
			if (!t) return;
			t.timer &&= (clearTimeout(t.timer), null), t.pending.clear(), t.flushing = !1;
		} catch (e) {
			console.debug?.(e);
		}
	}
	function ae(e, n) {
		let r = _(), i = Array.isArray(n) ? n.length : 0, o = Ii(e, n, t, {
			loadMajoorSettings: jt,
			clearGridMessage: () => {
				a();
			},
			ensureVirtualGrid: () => t.virtualGrid,
			setFileBadgeCollision: Ln,
			assetKey: (t) => te(t, e),
			ensureDupStackCard: (e, t, n) => Io(e, t, n)
		});
		return g.renderTimeMs += Math.max(0, _() - r), g.assetsReceived += i, g.visibleAssetsAdded += Number(o || 0) || 0, g.hiddenOrDedupedAssets += Math.max(0, i - (Number(o || 0) || 0)), o;
	}
	function oe(e, t) {
		let n = String(t || "*").trim() || "*";
		return nl($c(e?.dataset || {}, { q: n }));
	}
	function se(e) {
		let t = C(), n = Tu(Eu(e).trim() || "*") || "*";
		return il({
			...t,
			q: n
		});
	}
	function ce(e, { query: t = "*", limit: n = 0, offset: r = 0 } = {}) {
		if (!e?.ok || e.total == null || !se(t)) return e;
		let i = Number(e.total), a = Number(e.count ?? e.assets?.length ?? 0) || 0, o = Math.max(1, Number(n) || 1), s = Math.max(0, Number(r) || 0) + a;
		return Number.isFinite(i) && i > 0 && i <= s && a > 0 && a < o ? {
			...e,
			total: null
		} : e;
	}
	async function le(e, n, r, { requestId: i = 0, signal: a = null } = {}) {
		let o = y();
		if (!o) return {
			ok: !1,
			error: "Grid unavailable"
		};
		if (r === 0) {
			let s = oe(o, e), c = Jc();
			if (c && c === s) {
				let o = qc(s);
				if (o) try {
					let s = await o;
					if (Number(t.requestId) !== Number(i)) return {
						ok: !1,
						stale: !0,
						error: "Stale early fetch"
					};
					if (a?.aborted) return {
						ok: !1,
						aborted: !0,
						error: "Aborted"
					};
					let c = s?.data?.assets;
					if (s?.ok && Array.isArray(c)) {
						ft("[Grid] Using early-fetched data:", c.length, "assets");
						let t = s.data?.total ?? s.meta?.total ?? null;
						return ce({
							ok: !0,
							assets: c,
							total: t == null ? null : Number(t) || 0,
							count: c.length,
							limit: n,
							offset: 0,
							nextCursor: s.data?.next_cursor || s.data?.nextCursor || null
						}, {
							query: e,
							limit: n,
							offset: r
						});
					}
				} catch (e) {
					ft("[Grid] Early fetch failed, falling back to normal fetch", e);
				}
			}
		}
		return ce(await Ql(o, e, n, r, {
			sanitizeQuery: Tu,
			buildListURL: ve,
			get: I,
			getGridState: () => t
		}, {
			requestId: i,
			signal: a ?? void 0,
			cursor: t.cursor || null
		}), {
			query: e,
			limit: n,
			offset: r
		});
	}
	let ue = Xl({
		query: {
			get value() {
				return t.query || "*";
			},
			set value(e) {
				t.query = String(e || "*") || "*";
			}
		},
		collection: {
			append(e = []) {
				let t = y();
				return t && e.length && Number(ae(t, e) || 0) || 0;
			},
			reset() {}
		},
		fetchPage: async ({ query: e, limit: n, offset: r, requestId: i }) => {
			let a = _();
			g.pagesRequested += 1;
			let o = await le(e, n, r, {
				requestId: i,
				signal: t.abortController?.signal || null
			});
			return g.apiTimeMs += Math.max(0, _() - a), o;
		},
		pageSize: B.DEFAULT_PAGE_SIZE
	});
	function de() {
		ue.setPageState({
			offset: t.offset,
			cursor: t.cursor,
			total: t.total,
			done: t.done,
			requestId: t.requestId,
			loading: !1,
			error: null
		});
	}
	function fe(e = {}, { syncPaged: n = !0 } = {}) {
		e && typeof e == "object" && (Object.prototype.hasOwnProperty.call(e, "offset") && (t.offset = Math.max(0, Number(e.offset || 0) || 0)), Object.prototype.hasOwnProperty.call(e, "cursor") && (t.cursor = e.cursor || null), Object.prototype.hasOwnProperty.call(e, "total") && (t.total = e.total == null ? null : Math.max(0, Number(e.total) || 0)), Object.prototype.hasOwnProperty.call(e, "done") && (t.done = !!e.done), n && de());
	}
	function pe() {
		fe(ue.getPageState(), { syncPaged: !1 });
	}
	function me() {
		let e = Array.isArray(t.assets) ? t.assets.length : 0;
		e <= 0 || t.done || Number(t.offset || 0) >= e || fe({ offset: e }, { syncPaged: !0 });
	}
	function he({ title: e = "", showEmptyMessage: n = !0 } = {}) {
		r(), Array.isArray(t.assets) && t.assets.length ? (a(), re(e || t.query)) : !n || t.statusMessage && t.statusError || i("No assets found");
		let o = (Array.isArray(t.assets) ? t.assets : []).map((e) => String(e?.id || "")).filter(Boolean);
		(t.done || Number.isFinite(Number(t.total)) && Number(t.total || 0) <= o.length) && c(o, { activeId: t.activeId });
	}
	async function ge() {
		let e = y();
		if (!e || t.loading || t.done) return {
			ok: !0,
			skipped: !0
		};
		let n = l(), c = Number(n?.scrollTop || 0) || 0, u = !1, d = () => {
			u = !0;
		};
		try {
			n?.addEventListener?.("scroll", d, {
				passive: !0,
				once: !0
			});
		} catch (e) {
			console.debug?.(e);
		}
		let f = Array.isArray(t.selectedIds) ? t.selectedIds.join("|") : "", m = String(t.activeId || "");
		if (v("appendNextPage", { appendReason: "pagination" }), !A()) return !t.assets.length && !t.loading && Mu() && ee(t.requestId, 400), {
			ok: !0,
			skipped: !0,
			hidden: !0
		};
		if (j()) return {
			ok: !0,
			skipped: !0,
			busy: !0
		};
		let h = Math.max(1, Math.min(B.MAX_PAGE_SIZE, B.DEFAULT_PAGE_SIZE)), _ = Date.now();
		t.loading = !0, a();
		try {
			if (!t.done) {
				if (!A()) return {
					ok: !0,
					skipped: !0,
					hidden: !0
				};
				p || me(), de();
				let n = t.requestId, r = await ue.loadUntilVisible({
					maxEmptyPages: 6,
					canContinue: () => A(),
					getLimit: (e) => Au(h, e),
					beforeApplyPage: (e) => {
						if (t.requestId !== n) return {
							ok: !1,
							stale: !0
						};
						let r = (Array.isArray(e.assets) ? e.assets : []).length > 0;
						if (!p) return null;
						let i = e.total != null && Number(e.total) === 0;
						return r || i ? (o({
							query: t.query || "*",
							total: null,
							done: !1
						}), fe({
							offset: 0,
							cursor: null,
							total: null,
							done: !1
						}), Nu(t), g.resetCount += 1, p = !1, null) : Array.isArray(t.assets) && t.assets.length ? (ft("[Grid LoadPage] empty response with cached visible assets  -  preserving cached view", {
							offset: t.offset,
							query: t.query
						}), {
							ok: !0,
							count: 0,
							total: t.total,
							preservedCached: !0
						}) : null;
					},
					onEmptyPage: (e) => {
						e.emptyPageIndex <= 0 || ft(`[Grid LoadPage] fetched adaptive page with no visible additions: offset=${t.offset}, fetched=${e.count}, consumed=${e.advanced}, added=${e.added}, limit=${e.limit}, done=${t.done}, visibleCount=${t.assets.length}, total=${t.total}`);
					}
				});
				if (pe(), me(), !r.ok) return r.aborted || r.stale || (fe({ done: !0 }), i(ku("Failed to load assets", r?.error || "Unknown error"), { error: !0 })), r;
				if (r.preservedCached) return r;
				if (t.done || r.added > 0) return re(t.query || el(e, "*")), {
					ok: !0,
					count: r.count,
					total: t.total
				};
				let a = r.lastResult || r.firstResult || r;
				return ft(`[Grid LoadPage] fetched one page with no visible additions: offset=${t.offset}, fetched=${r.count}, consumed=${a.advanced}, added=${a.added}, limit=${a.limit || h}, done=${t.done}, visibleCount=${t.assets.length}, total=${t.total}`), !t.done && Mu() && ee(Number(t.requestId ?? 0) || 0, Math.min(B.PREFETCH_NEXT_PAGE_DELAY_MS ?? 700, 250)), {
					ok: !0,
					count: r.count,
					total: t.total,
					skippedEmpty: !0
				};
			}
			return {
				ok: !0,
				count: 0,
				total: t.total
			};
		} catch (e) {
			try {
				if (String(e?.name || "") === "AbortError") return {
					ok: !1,
					aborted: !0,
					error: "Aborted"
				};
			} catch (e) {
				console.debug?.(e);
			}
			return i(ku("Failed to load assets", e), { error: !0 }), {
				ok: !1,
				error: e?.message || String(e)
			};
		} finally {
			try {
				n?.removeEventListener?.("scroll", d);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n && !u && Number(n.scrollTop || 0) !== c && (n.scrollTop = c, g.scrollRestoreCount += 1);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				((Array.isArray(t.selectedIds) ? t.selectedIds.join("|") : "") !== f || String(t.activeId || "") !== m) && typeof s == "function" && s(f ? f.split("|").filter(Boolean) : [], m, { preserveAnchor: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let e = Date.now() - _;
				e < Su && await Cu(Su - e);
			} catch (e) {
				console.debug?.(e);
			}
			t.loading = !1, r();
		}
	}
	let _e = null;
	function ye(e = 250) {
		v("refreshHead", { appendReason: "snapshotHeadRefresh" });
		try {
			_e && clearTimeout(_e);
		} catch (e) {
			console.debug?.(e);
		}
		let n = t.requestId, r = null;
		try {
			r = jl(C());
		} catch (e) {
			console.debug?.(e);
		}
		_e = setTimeout(async () => {
			if (_e = null, Number(t.requestId) !== Number(n) || j() || !y()) return;
			if (r) {
				let e = null;
				try {
					e = jl(C());
				} catch (e) {
					console.debug?.(e);
				}
				if (e && e !== r) {
					ft("[Grid] Snapshot head refresh skipped  -  context changed");
					return;
				}
			}
			let e = Math.max(1, Math.min(B.MAX_PAGE_SIZE, B.DEFAULT_PAGE_SIZE));
			try {
				let i = await le(t.query || "*", e, 0, {
					requestId: n,
					signal: t.abortController?.signal || null
				});
				if (Number(t.requestId) !== Number(n)) return;
				if (r) {
					let e = null;
					try {
						e = jl(C());
					} catch (e) {
						console.debug?.(e);
					}
					if (e && e !== r) {
						ft("[Grid] Snapshot head refresh discarded  -  context changed mid-fetch");
						return;
					}
				}
				if (!i?.ok) return;
				let a = Array.isArray(i.assets) ? i.assets : [];
				if (i.total != null && fe({ total: i.total }), !a.length) return;
				let o = 0;
				for (let e of a) e && e.id != null && Oe(e) && (o += 1);
				o > 0 && (re(t.query || "*"), ft("[Grid] Snapshot head refresh: inserted", o, "new asset(s)"));
			} catch (e) {
				console.debug?.("[Grid] Snapshot head refresh failed", e);
			}
		}, Math.max(0, Number(e) || 0));
	}
	async function be(e = "*", i = {}) {
		let s = t.requestId, { reset: c = !0, preserveVisibleUntilReady: l = !0 } = i || {}, u = y();
		if (!u) return {
			ok: !1,
			error: "Grid unavailable"
		};
		if (t.requestId !== s) return console.debug?.("[Grid] loadAssets aborted early due to rapid scope switch"), {
			ok: !1,
			aborted: !0
		};
		try {
			globalThis.__MJR_LAST_ASSETKEY_GRID__ = u;
		} catch (e) {
			console.debug?.(e);
		}
		let d = Eu(e).trim() || "*", f = /^\[object\s+HTML.*Element\]$/i.test(d) ? "*" : d, m = Tu(f) || f;
		t.query = m;
		let h = c ? E(m, i) : {
			reason: "append",
			nextContext: w(m)
		};
		if (v("reload", { reloadReason: h.reason || "loadAssets" }), c && j()) {
			let e = !1;
			try {
				let n = C();
				n.query = m;
				let r = jl(n);
				if (ne() && Hl(r) && (e = await Ee(n, { allowReplaceExisting: !0 }), t.requestId > s + +!!e)) return console.debug?.("[Grid] loadAssets aborted during deferral due to scope switch"), {
					ok: !1,
					aborted: !0
				};
			} catch (e) {
				console.debug?.(e);
			}
			return e ? (r(), t.loading = !1) : n("Grid refresh deferred while ComfyUI is generating..."), P(m, i || {}), {
				ok: !0,
				deferred: !0,
				cached: e,
				count: Number(t.offset || 0) || 0,
				total: Number(t.total || 0) || 0
			};
		}
		if (c) {
			let e = h.reason || "unknown";
			g.lastResetReason = e;
			let r = D(e);
			!r && Array.isArray(t.assets) && t.assets.length && (g.blockedImmediateResetCount += 1), p = !r || k({
				reset: c,
				preserveVisibleUntilReady: l
			});
			try {
				t.abortController?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			t.loading = !1;
			try {
				t.abortController = typeof AbortController < "u" ? new AbortController() : null;
			} catch {
				t.abortController = null;
			}
			t.requestId = (Number(t.requestId) || 0) + 1, N(), ie(), a(), p ? (t.query = m, fe({
				offset: 0,
				cursor: null,
				total: null,
				done: !1
			}), Nu(t, {
				rebuildFromVisible: !0,
				preserveHiddenCount: !0,
				assetKey: (e) => te(e, u)
			})) : (o({
				query: m,
				total: null,
				done: !1
			}), fe({
				offset: 0,
				cursor: null,
				total: null,
				done: !1
			}), Nu(t), g.resetCount += 1), n(m === "*" ? "Loading assets..." : `Searching for "${m}"...`);
		}
		let _ = await ge();
		return me(), Mu() && _?.ok && !_?.skipped && !t.done && !_?.aborted && ee(t.requestId), c && (he({
			title: m,
			showEmptyMessage: !(_?.skipped || _?.hidden || _?.aborted || _?.stale || _?.preservedCached || _?.busy)
		}), O(h.nextContext)), {
			ok: !!_?.ok,
			count: Number(t.offset || 0) || 0,
			total: Number(t.total || 0) || 0,
			error: _?.error,
			aborted: !!_?.aborted
		};
	}
	async function xe(e, s = {}) {
		let { title: c = "Collection", reset: l = !0, showLoading: u = !0, preserveVisibleUntilReady: d = !0 } = s || {};
		v("reload", { reloadReason: s?.resetReason || s?.reason || "collection" });
		let f = y();
		if (!f) return {
			ok: !1,
			error: "Grid unavailable"
		};
		let p = Array.isArray(e) ? e.slice() : [], m = Date.now(), h = k({
			reset: l,
			preserveVisibleUntilReady: d
		});
		if (l) {
			g.lastResetReason = String(s?.resetReason || s?.reason || "collection");
			try {
				t.abortController?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				t.abortController = typeof AbortController < "u" ? new AbortController() : null;
			} catch {
				t.abortController = null;
			}
			t.requestId = (Number(t.requestId) || 0) + 1, ie(), a(), h ? (t.query = String(c || "Collection"), fe({
				offset: 0,
				cursor: null,
				total: p.length,
				done: !0
			})) : (o({
				query: String(c || "Collection"),
				total: p.length,
				done: !0
			}), fe({
				offset: 0,
				cursor: null,
				total: p.length,
				done: !0
			}), Nu(t), g.resetCount += 1), u ? (n(p.length ? `Loading ${c}...` : `${c} is empty`), t.loading = !0) : (r(), t.loading = !1);
		}
		try {
			let e = tl(f, "mtime_desc"), n = p.sort((t, n) => eu(t, n, e));
			return l && h && (o({
				query: String(c || "Collection"),
				total: p.length,
				done: !0
			}), Nu(t), g.resetCount += 1), ae(f, n), fe({
				offset: n.length,
				cursor: null,
				total: n.length,
				done: !0
			}), he({ title: c }), O(w(String(c || "Collection"))), {
				ok: !0,
				count: n.length,
				total: n.length
			};
		} catch (e) {
			return i(ku("Failed to load collection", e), { error: !0 }), {
				ok: !1,
				error: e?.message || String(e)
			};
		} finally {
			if (u) try {
				let e = Date.now() - m;
				e < Su && await Cu(Su - e);
			} catch (e) {
				console.debug?.(e);
			}
			t.loading = !1, u && r();
		}
	}
	function Se() {
		v("reload", { reloadReason: "scopeSwitch" });
		try {
			Fo(y());
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t.abortController?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		t.abortController = null, t.requestId = (Number(t.requestId) || 0) + 1, t.loading = !0, fe({
			offset: 0,
			cursor: null,
			total: null,
			done: !1
		}), N(), ie(), r(), a(), p = !0, s([], "");
	}
	function L() {
		t.virtualGrid?.setItems?.(t.assets || []);
	}
	function Ce(e, { updateSelection: n = !0 } = {}) {
		let r = ql(t, e, { assetKey: (e) => te(e, y()) });
		return r ? (Number.isFinite(Number(t.total)) && fe({ total: Math.max(0, Number(t.total || 0) - r) }), n && c(t.assets.map((e) => String(e?.id || "")).filter(Boolean), { activeId: t.activeId }), !t.assets.length && !t.loading && i("No assets found"), {
			ok: !0,
			removed: r,
			selectedIds: t.selectedIds.slice()
		}) : {
			ok: !1,
			removed: 0,
			selectedIds: t.selectedIds.slice()
		};
	}
	function we() {
		let e = y(), t = l();
		if (!e || !t) return null;
		let n = (e) => {
			if (!e) return !1;
			try {
				let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
				return n.bottom >= r.top && n.top <= r.bottom;
			} catch {
				return !1;
			}
		}, r = hu(e), i = u(), a = i.find((e) => n(e)) || i[0] || null, o = n(r) ? r : a;
		if (!o) return null;
		try {
			let e = o.getBoundingClientRect(), n = t.getBoundingClientRect();
			return {
				id: String(o.dataset?.mjrAssetId || ""),
				top: e.top - n.top,
				scrollTop: Number(t.scrollTop || 0) || 0
			};
		} catch (e) {
			return console.debug?.(e), null;
		}
	}
	async function Te(e) {
		let t = y(), n = l();
		if (!t || !n || !e) return;
		await Ou();
		let r = String(e.id || "").trim();
		if (!r) {
			n.scrollTop = Number(e.scrollTop || 0) || 0, g.scrollRestoreCount += 1;
			return;
		}
		d(r, { align: "start" }), await Ou();
		let i = gu(t, r);
		if (!i) n.scrollTop = Number(e.scrollTop || 0) || 0, g.scrollRestoreCount += 1;
		else try {
			let t = i.getBoundingClientRect(), r = n.getBoundingClientRect(), a = t.top - r.top - Number(e.top || 0);
			n.scrollTop = (Number(n.scrollTop || 0) || 0) + a, g.scrollRestoreCount += 1;
		} catch (t) {
			console.debug?.(t), n.scrollTop = Number(e.scrollTop || 0) || 0, g.scrollRestoreCount += 1;
		}
	}
	async function Ee(e = {}, n = {}) {
		let i = y();
		if (!i || !ne()) return !1;
		let s = jl(e), c = Vl(s);
		if (!c || !Array.isArray(c.assets) || !c.assets.length || !n.allowReplaceExisting && Array.isArray(t.assets) && t.assets.length) return !1;
		g.lastResetReason = "snapshot";
		try {
			t.abortController?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t.abortController = typeof AbortController < "u" ? new AbortController() : null;
		} catch {
			t.abortController = null;
		}
		return t.requestId = (Number(t.requestId) || 0) + 1, N(), ie(), o({
			query: c.query || n.title || "Cached",
			total: Number(c.total ?? c.assets.length) || c.assets.length,
			done: !!c.done
		}), Nu(t), g.resetCount += 1, a(), r(), t.loading = !1, ae(i, c.assets), fe({
			offset: Math.max(Number(c.assets.length || 0) || 0, Number(c.offset || c.assets.length) || c.assets.length),
			cursor: c.cursor || null,
			total: Number(c.total ?? c.assets.length) || c.assets.length,
			done: !!c.done
		}), t._mjrLastHydrateKey = s, t._mjrLastHydrateAt = Date.now(), O({
			...e,
			query: c.query || e.query || "*"
		}), p = !1, he({ title: c.title || n.title || "Cached" }), !0;
	}
	function De(e) {
		return {
			getOrCreateState: () => t,
			ensureVirtualGrid: () => t.virtualGrid,
			upsertState: bu,
			maxBatchSize: yu,
			debounceMs: vu,
			assetKey: (t) => wu(t) || te(t, e),
			loadMajoorSettings: jt
		};
	}
	function Oe(e) {
		v("upsertRealtime", { appendReason: "realtime" });
		let t = y();
		return !t || !e || !e.id ? !1 : fu(t, e, De(t));
	}
	let ke = !1;
	function R(e) {
		v("upsertRealtime", { appendReason: "realtimeImmediate" });
		let t = y();
		if (!t || !e || !e.id) return !1;
		let n = fu(t, e, De(t));
		return n && !ke && (ke = !0, queueMicrotask(() => {
			ke = !1;
			let e = y();
			e && du(e, De(e));
		})), n;
	}
	function Ae() {
		re(t.query || "Cached");
		try {
			Bl();
		} catch (e) {
			console.debug?.(e);
		}
		M(), N();
		try {
			t.abortController?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		let e = y();
		if (e) try {
			let t = ru(e, bu);
			t?.timer && (clearTimeout(t.timer), t.timer = null), t?.pending?.clear?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			window.removeEventListener("pagehide", Ae);
		} catch (e) {
			console.debug?.(e);
		}
	}
	try {
		window.addEventListener("pagehide", Ae, { once: !0 });
	} catch (e) {
		console.debug?.(e);
	}
	return {
		reload: be,
		appendNextPage: ge,
		refreshHead: ye,
		upsertRealtime: R,
		loadAssets: be,
		loadAssetsFromList: xe,
		loadNextPage: ge,
		prepareGridForScopeSwitch: Se,
		refreshGrid: L,
		removeAssets: Ce,
		captureAnchor: we,
		restoreAnchor: Te,
		hydrateFromSnapshot: Ee,
		upsertAsset: Oe,
		upsertAssetNow: R,
		getCanonicalState: x,
		getDebugSnapshot: S,
		dispose: Ae
	};
}
// node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
function Fu(e) {
	return typeof e == "object" ? e.key : e;
}
function Iu(e, t) {
	let n = e.length;
	return new Proxy(e, { get(e, r, i) {
		if (typeof r == "string") {
			let i = r.charCodeAt(0);
			if (i >= 48 && i <= 57) {
				let i = +r;
				if (Number.isInteger(i) && i >= 0 && i < n) {
					let n = e[i];
					if (typeof n != "object") {
						let r = t[i * 2];
						n = e[i] = {
							index: i,
							key: n,
							start: r,
							size: t[i * 2 + 1],
							end: r + t[i * 2 + 1],
							lane: 0
						};
					}
					return n;
				}
			}
			if (r === "length") return n;
		}
		return Reflect.get(e, r, i);
	} });
}
// node_modules/@tanstack/virtual-core/dist/esm/utils.js
function Lu(e, t, n) {
	let r = n.initialDeps ?? [], i, a = !0;
	function o() {
		let o = e();
		return (o.length !== r.length || o.some((e, t) => r[t] !== e)) && (r = o, i = t(...o), n?.onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1), i;
	}
	return o.updateDeps = (e) => {
		r = e;
	}, o;
}
function Ru(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var zu = (e, t) => Math.abs(e - t) < 1.01, Bu = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
};
// node_modules/@tanstack/virtual-core/dist/esm/scroll-classifier.js
function Vu({ offset: e, isScrolling: t, elementMax: n, holdOffset: r, scrollOffset: i, pendingWrite: a, clampedMaxAtWrite: o }) {
	return t && a === null && e === i ? "spurious" : a !== null && Math.abs(e - a.target) < 1.5 ? "readBack" : a !== null && !a.smooth && n !== null && a.target > n + r + .5 && Math.abs(e - (n + r)) < 1.5 || a !== null && !a.smooth && a.lowMaxes?.some((t) => Math.abs(e - t) < 1.5) ? "clampedReadBack" : o !== null && Math.abs(e - o) < 1.5 ? "clampedEcho" : "external";
}
var Hu = (e) => e === "smooth" || e === "smoothFinishing";
function Uu({ kind: e, offset: t, command: n, target: r }) {
	return e !== "spurious" && e !== "readBack" && e !== "clampedReadBack" && n?.index != null && n.phase !== "queued" && !Hu(n.phase) && !zu(t, n.lastTargetOffset) && !zu(t, r()) && e !== "clampedEcho";
}
var Wu = 40;
function Gu(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < Wu;) n--;
	if (n < 0) return !1;
	let r = e[n], i = n - 1;
	for (; i >= 0 && r.t - e[i].t < Wu;) i--;
	if (i < 0) return !1;
	let a = e[i], o = (t.offset - r.offset) / (t.t - r.t), s = (r.offset - a.offset) / (r.t - a.t);
	return o * s >= 0 && Math.abs(o) >= 2 * Math.abs(s) && Math.abs(o) - Math.abs(s) >= .8;
}
function Ku(e) {
	let t = e[e.length - 1];
	if (t === void 0) return !1;
	let n = e.length - 2;
	for (; n >= 0 && t.t - e[n].t < Wu;) n--;
	if (n < 0) return !1;
	let r = e[n];
	return Math.abs(t.offset - r.offset) / (t.t - r.t) >= .05;
}
// node_modules/@tanstack/virtual-core/dist/esm/ios-gesture.js
var qu, Ju = () => {
	if (qu !== void 0) return qu;
	if (typeof navigator > "u") return qu = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return qu = !0;
	let e = navigator.maxTouchPoints;
	return qu = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, Yu, Xu = () => Yu === void 0 ? Yu = Ju() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("overflow-anchor: auto") : Yu, Zu = () => !Ju() || Xu(), Qu = {
	capture: !0,
	passive: !0
}, $u = class {
	constructor(e) {
		this.host = e, this._touch = null, this.inMotion = () => this._touch !== null && this._touch.phase !== "lateFling", this.dragging = () => this._touch?.phase === "down" && this._touch.moved, this.tail = () => this._touch?.phase === "tail" ? this._touch.moved ? "fling" : "tap" : null, this.onScroll = ({ isScrolling: e, ownReadBack: t, moved: n, external: r }) => (e && this._touch?.phase === "tail" ? this._openTail(this._touch.moved || !t, !1) : this._touch?.phase === "lateFling" && (this.host.now() > this._touch.until ? this._touch = null : r && e && n && this._openTail(!0, !1)), !t && e && n && this._touch?.phase === "down" ? (this._touch.moved = !0, !0) : !1), this.touchStart = () => {
			this.end(), this._touch = {
				phase: "down",
				moved: !1
			};
		}, this.touchEnd = () => {
			let e = this._touch?.phase === "down" && this._touch.moved;
			this.end(), this._openTail(e, e);
		}, this.end = () => {
			let e = this.host.getWindow();
			this._touch?.phase === "tail" && e != null && e.clearTimeout(this._touch.timerId), this._touch = null;
		}, this.listen = (e) => {
			let t = () => this.touchStart(), n = () => this.touchEnd();
			return e.addEventListener("touchstart", t, Qu), e.addEventListener("touchend", n, Qu), e.addEventListener("touchcancel", n, Qu), () => {
				e.removeEventListener("touchstart", t, Qu), e.removeEventListener("touchend", n, Qu), e.removeEventListener("touchcancel", n, Qu), this.end();
			};
		}, this._openTail = (e, t) => {
			let n = this.host.getWindow();
			if (n == null) return;
			this.end();
			let r = {
				phase: "tail",
				moved: e,
				awaitingFling: t,
				timerId: n.setTimeout(() => {
					this.host.tailStillMoving() ? this._openTail(r.moved, r.awaitingFling) : (this._touch = r.awaitingFling ? {
						phase: "lateFling",
						until: this.host.now() + 1e3
					} : null, this.host.onTailClosed());
				}, 150)
			};
			this._touch = r;
		};
	}
	get touch() {
		return this._touch;
	}
}, ed = (e) => {
	let { clientWidth: t, clientHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, td = (e) => {
	let t = /* @__PURE__ */ new Set();
	return {
		schedule: (n) => {
			let r = e.requestAnimationFrame(() => {
				t.delete(r), n();
			});
			t.add(r);
		},
		cancel: () => {
			t.forEach((t) => e.cancelAnimationFrame(t)), t.clear();
		}
	};
}, nd = (e) => e, rd = (e) => {
	let t = e.overscan * Math.max(e.lanes ?? 1, 1), n = Math.max(e.startIndex - t, 0), r = Math.min(e.endIndex + t, e.count - 1) - n + 1, i = Array(r);
	for (let e = 0; e < r; e++) i[e] = n + e;
	return i;
}, id = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		let { width: n, height: r } = e;
		t({
			width: Math.round(n),
			height: Math.round(r)
		});
	};
	if (i(ed(n)), !r.ResizeObserver) return () => {};
	let a = td(r), o = new r.ResizeObserver(() => {
		let t = () => {
			i(ed(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? a.schedule(t) : t();
	});
	return o.observe(n, { box: "content-box" }), () => {
		o.unobserve(n), a.cancel();
	};
}, ad = { passive: !0 }, od = typeof window > "u" || "onscrollend" in window, sd = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && od, o = 0, s = a ? null : Bu(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, ad), a && r.addEventListener("scrollend", u, ad), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, cd = (e, t) => sd(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), ld = (e, t, n) => {
	if (n.options.useCachedMeasurements) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t);
		return n.itemSizeCache.get(r) ?? n.options.estimateSize(t);
	}
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	if (!t) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t), i = n.itemSizeCache.get(r);
		if (i !== void 0) return i;
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, ud = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i;
	let { scrollElement: a, options: o } = r, s = e + t, c = o.horizontal && o.isRtl && a !== null && "ownerDocument" in a;
	(i = a?.scrollTo) == null || i.call(a, {
		[o.horizontal ? "left" : "top"]: c ? -s : s,
		behavior: n
	});
}, dd = (e, t) => e === "smooth" ? t ? "smoothLanded" : "smooth" : "instant", fd = (e) => e?.phase === "smooth" || e?.phase === "smoothLanded";
function pd(e, t, n, r) {
	if (t === 0) return !1;
	let i = r(0), a = /* @__PURE__ */ new Set(), o = 0;
	for (; o < e;) {
		let e = n(o);
		if (e === i) break;
		a.add(e), o++;
	}
	let s = e - o;
	if (s === 0 || s >= t) return !1;
	for (let e = 0; e < s; e++) if (r(e) !== n(o + e)) return !1;
	for (let e = s; e < t; e++) if (a.has(r(e))) return !1;
	return !0;
}
var md = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache = /* @__PURE__ */ new Map(), this.itemSizeCacheVersion = 0, this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this._holdOffset = 0, this._reportedOverscroll = !1, this._iosGesture = new $u({
			getWindow: () => this.targetWindow,
			now: () => this.now(),
			tailStillMoving: () => {
				let e = this.scrollState;
				if (e?.phase !== "queued" || this.pendingWrite !== null) return !1;
				let t = this._readElementOffset();
				return t === null || this._lastElementOffset === null || Math.abs(t - this._lastElementOffset) < 1 ? !1 : (this._lastElementOffset = t, e.samples = [...e.samples ?? [], {
					t: this.now(),
					offset: t
				}], !0);
			},
			onTailClosed: () => {
				let e = this.scrollState;
				e?.phase === "queued" && Ku(e.samples ?? []) && (this.scrollState = null), this._flushHoldIfReady(!0), this._writeAwaitingCommand(), this._retryClampedAdjustment();
			}
		}), this._lastElementOffset = null, this.pendingWrite = null, this._clampedAdjustment = null, this.elementsCache = /* @__PURE__ */ new Map(), this._resizeBatch = null, this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = null, n = !1, r = !1, i = /* @__PURE__ */ new Set(), a = () => {
				if (e) return e;
				let r = this.targetWindow;
				if (!r || !r.ResizeObserver) return null;
				let i = t = td(r);
				return e = new r.ResizeObserver((e) => {
					let t = () => {
						let t = { sync: !1 };
						this._resizeBatch = t;
						try {
							e.forEach(o);
						} finally {
							this._resizeBatch = null, t.notify && (this.notify(t.sync), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment(), this.measureElement(null));
						}
					};
					if (this.options.useAnimationFrameWithResizeObserver) i.schedule(t);
					else {
						n = !0;
						try {
							t();
						} finally {
							n = !1;
						}
					}
				});
			}, o = (e) => {
				let t = e.target, n = this.indexFromElement(t);
				if (t.isConnected) this.isIndexInRange(n) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this));
				else {
					this.observer.unobserve(t);
					for (let [e, n] of this.elementsCache) if (n === t) {
						this.elementsCache.delete(e);
						break;
					}
				}
			};
			return {
				disconnect: () => {
					var n;
					(n = a()) == null || n.disconnect(), t?.cancel(), i.clear(), r = !1, e = null, t = null;
				},
				observe: (o) => {
					let s = a();
					s && (n ? (i.add(o), r || (r = !0, t?.schedule(() => {
						r = !1, i.forEach((t) => {
							t.isConnected && e?.observe(t, { box: "border-box" });
						}), i.clear();
					}))) : s.observe(o, { box: "border-box" }));
				},
				unobserve: (e) => {
					var t;
					i.delete(e), (t = a()) == null || t.unobserve(e);
				}
			};
		})(), this.range = null, this.setOptions = (e) => {
			let t = {
				debug: !1,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: !1,
				getItemKey: nd,
				rangeExtractor: rd,
				onChange: () => {},
				measureElement: ld,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				anchorTo: "start",
				followOnAppend: !1,
				scrollEndThreshold: 1,
				isScrollingResetDelay: 150,
				enabled: !0,
				isRtl: !1,
				useScrollendEvent: !1,
				useAnimationFrameWithResizeObserver: !1,
				laneAssignmentMode: "estimate",
				useCachedMeasurements: !1
			};
			for (let n in e) {
				let r = e[n];
				r !== void 0 && (t[n] = r);
			}
			let n = this.options, r = null, i = null, a = !1;
			if (n !== void 0 && n.enabled && t.enabled && t.anchorTo === "end" && this.scrollElement !== null) {
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => Fu(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
				if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== u || t.getItemKey(o - 1) !== d)) {
					a = !0;
					let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? s[0] : null;
					c && (r = [c.key, this.getScrollOffset() - c.start]);
					let u = t.followOnAppend === !0 ? "auto" : t.followOnAppend || null;
					u && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || pd(e, o, l, t.getItemKey)) && (i = u);
				}
			}
			this.options = t, a && (this.pendingMin = 0, this.itemSizeCacheVersion++);
			let o = null;
			if (r && this.scrollOffset !== null && !this._awaitingCommandReadBack()) {
				let [e, t] = r, n = this.getMeasurements(), { count: a, getItemKey: s } = this.options, c = 0;
				for (; c < a && s(c) !== e;) c++;
				if (c < a) {
					let e = n[c];
					if (e) {
						let n = Math.max(0, e.start + t);
						!i && n !== this.scrollOffset && (o = n - this.scrollOffset, this.scrollOffset = n);
					}
				}
			}
			i ? this.pendingScrollAnchor = {
				kind: "follow",
				behavior: i
			} : o !== null && (this._canWriteScroll() ? this.pendingScrollAnchor = {
				kind: "anchor",
				delta: o
			} : (this._holdOffset += o, this._followOffsetTarget(o)));
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = Lu(() => (this.calculateRange(), [
			this.isScrolling,
			this.range ? this.range.startIndex : null,
			this.range ? this.range.endIndex : null
		]), (e) => {
			this.notify(e);
		}, {
			key: !1,
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		}), this.cleanup = () => {
			var e;
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, (e = this._momentumStop) == null || e.restore(), this._momentumStop = null, this.isScrolling = !1, this.scrollDirection = null, this._holdOffset = 0, this._reportedOverscroll = !1, this._clampedAdjustment = null, this.pendingWrite = null, this.scrollElement = null, this.targetWindow = null;
		}, this._didMount = () => () => {
			this.cleanup();
		}, this._willUpdate = () => {
			let e = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== e) {
				if (this.cleanup(), !e) {
					this.maybeNotify();
					return;
				}
				this.scrollElement = e, this.targetWindow = this.scrollElement && "ownerDocument" in this.scrollElement ? this.scrollElement.ownerDocument.defaultView : this.scrollElement?.window ?? null, this.elementsCache.forEach((e) => {
					this.observer.observe(e);
				}), this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this.scrollRect = e, this.maybeNotify();
				})), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					let n = t ? this._elementMaxScrollOffset() : null, r = this._reportedOverscroll;
					this._reportedOverscroll = e < 0 || n !== null && e > n + 1;
					let i = e;
					this._lastElementOffset = i, e = this._toLayoutOffset(e);
					let a = this._classifyScrollEvent(e, t, n);
					if (a === "spurious") return;
					a === "readBack" ? e = this.pendingWrite.target : a === "clampedReadBack" && this.scrollState?.index != null && e < this.getMaxScrollOffset() - 1.5 ? this.scrollState.lastTargetOffset = e : Uu({
						kind: a,
						offset: e,
						command: this.scrollState,
						target: () => this.getScrollStateTarget(this.scrollState)
					}) && (this.scrollState = null), this.pendingWrite = null, this._clampedAdjustment !== null && Math.abs(e - this._clampedAdjustment.maxAtWrite) >= 1.5 && (this._clampedAdjustment = null);
					let o = this.getScrollOffset(), s = this.scrollDirection;
					this.scrollDirection = t ? o === e ? this.scrollDirection : o < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t;
					let c = this.scrollState;
					if (c?.phase === "queued" && a === "external" && t) {
						if (r || this._reportedOverscroll) c.samples = [];
						else {
							let e = this.now();
							c.samples = [...(c.samples ?? []).filter((t) => e - t.t <= 200), {
								t: e,
								offset: i
							}], (s !== null && this.scrollDirection !== s || Gu(c.samples)) && (this.scrollState = null);
						}
					}
					this._iosGesture.onScroll({
						isScrolling: t,
						ownReadBack: a === "readBack",
						moved: e !== o,
						external: a === "external" && this.scrollState?.phase !== "smooth" && this.scrollState?.phase !== "smoothFinishing"
					}) && this.scrollState?.phase === "queued" && (this.scrollState = null), this._flushHoldIfReady(!0), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), "addEventListener" in this.scrollElement && this.unsubs.push(this._iosGesture.listen(this.scrollElement)), this._scrollToOffset(this.getScrollOffset());
			}
			this._noteClampMax();
			let t = this.pendingScrollAnchor;
			this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled && (t.kind === "anchor" ? this._canWriteScroll() ? fd(this.scrollState) && !zu(this.getScrollOffset() - t.delta, this.scrollState.lastTargetOffset) || (this._followOffsetTarget(t.delta), this._scrollToOffset(this.getScrollOffset())) : (this._holdOffset += t.delta, this._followOffsetTarget(t.delta), this.notify(!1)) : this.scrollToEnd({ behavior: t.behavior })), this._flushHoldIfReady(!1), this._retryClampedAdjustment();
		}, this._classifyScrollEvent = (e, t, n) => Vu({
			offset: e,
			isScrolling: t,
			elementMax: n,
			holdOffset: this._holdOffset,
			scrollOffset: this.scrollOffset,
			pendingWrite: this.pendingWrite,
			clampedMaxAtWrite: this._clampedAdjustment?.maxAtWrite ?? null
		}), this._retryClampedAdjustment = () => {
			if (this._clampedAdjustment === null || !this.scrollElement || !this.options.enabled || !this._canWriteScroll()) return;
			let { target: e, maxAtWrite: t } = this._clampedAdjustment, n = this.getMaxScrollOffset();
			n > t + .5 && (this._clampedAdjustment = e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null, this._scrollToOffset(e));
		}, this._writeAwaitingCommand = () => {
			let e = this.scrollState;
			if (e === null || e.phase !== "queued") return;
			let { behavior: t } = e;
			this.getMeasurements();
			let n = this.getScrollStateTarget(e);
			e.lastTargetOffset = n, this._clampedAdjustment = null, e.phase = dd(t, e.index != null && zu(n, this.getScrollOffset())), this._scrollToOffset(n, { behavior: t }), this.scheduleScrollReconcile();
		}, this._readElementOffset = () => {
			let e = this.scrollElement;
			if (e == null) return null;
			let { horizontal: t, isRtl: n } = this.options;
			return typeof e.scrollTop == "number" ? t ? e.scrollLeft * (n && -1 || 1) : e.scrollTop : typeof e.scrollY == "number" ? t ? e.scrollX : e.scrollY : null;
		}, this._canWriteScroll = () => !(Ju() && this._iosGesture.inMotion()) && !this._reportedOverscroll, this._flushHoldIfReady = (e) => {
			if (this._holdOffset === 0 || !this.scrollElement || !this.options.enabled || !this._canWriteScroll() || this.scrollState?.phase === "smooth") return;
			this._holdOffset = 0, this.scrollOffset !== null && this.scrollOffset < 0 && (this.scrollOffset = 0), this.notify(e);
			let t = this.getCommandWrittenOffset() ?? this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(t), this._scrollToOffset(t);
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = Lu(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes,
			this.options.laneAssignmentMode,
			this.options.gap
		], (e, t, n, r, i, a, o, s) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMin = null, {
			count: e,
			paddingStart: t,
			scrollMargin: n,
			getItemKey: r,
			enabled: i,
			lanes: a,
			laneAssignmentMode: o,
			gap: s
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = Lu(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a, laneAssignmentMode: o, gap: s }, c) => {
			let l = this.itemSizeCache;
			if (!i) return this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
			if (this.laneAssignments.size > e) for (let t of this.laneAssignments.keys()) t >= e && this.laneAssignments.delete(t);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let u = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1), a === 1) {
				let i = e * 2, a = this._singleLaneMeasurements?.flat;
				if (!a || a.length < i) {
					let e = new Float64Array(i);
					a && u > 0 && e.set(a.subarray(0, u * 2)), a = e;
				}
				let o = u === 0 ? Array(e) : this._singleLaneMeasurements.items.slice(), c;
				if (u === 0) c = t + n;
				else {
					let e = u - 1;
					c = a[e * 2] + a[e * 2 + 1] + s;
				}
				for (let t = u; t < e; t++) {
					let e = r(t);
					o[t] = e;
					let n = l.get(e), i = typeof n == "number" ? n : this.options.estimateSize(t);
					a[t * 2] = c, a[t * 2 + 1] = i, c += i + s;
				}
				this._singleLaneMeasurements = {
					flat: a,
					items: o
				};
				let d = Iu(o, a);
				return this.measurementsCache = d, d;
			}
			let d = this.measurementsCache.slice(0, u), f = Array(a).fill(void 0), p = new Float64Array(a), m = 0;
			for (let e = 0; e < u; e++) {
				let t = d[e];
				t && (f[t.lane] === void 0 && m++, f[t.lane] = e, p[t.lane] = t.end);
			}
			for (let i = u; i < e; i++) {
				let e = r(i), c = this.laneAssignments.get(i), u, h, g = o === "estimate" || l.has(e);
				if (c !== void 0 && this.options.lanes > 1) {
					u = c;
					let e = f[u], r = e === void 0 ? void 0 : d[e];
					h = r ? r.end + s : t + n;
				} else if (m === a) {
					let e = 0, t = p[0], n = f[0];
					for (let r = 1; r < a; r++) {
						let i = p[r];
						(i < t || i === t && f[r] < n) && (e = r, t = i, n = f[r]);
					}
					u = e, h = t + s, g && this.laneAssignments.set(i, u);
				} else u = i % this.options.lanes, h = t + n, g && this.laneAssignments.set(i, u);
				let _ = l.get(e), v = typeof _ == "number" ? _ : this.options.estimateSize(i), y = h + v;
				d[i] = {
					index: i,
					start: h,
					size: v,
					end: y,
					key: e,
					lane: u
				}, f[u] === void 0 && m++, f[u] = i, p[u] = y;
			}
			return this.measurementsCache = d, d;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.calculateRange = Lu(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes,
			this._getLayoutTotalSize() + this.options.scrollMargin
		], (e, t, n, r, i) => {
			if (e.length === 0 || t === 0) return this.range = null, null;
			let a = Math.max(i - t, 0);
			return this.range = _d(e, t, Math.min(n, a), r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualIndexes = Lu(() => {
			let e = null, t = null, n = this.calculateRange();
			return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([
				this.isScrolling,
				e,
				t
			]), [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				e,
				t,
				this.options.lanes
			];
		}, (e, t, n, r, i, a) => r === null || i === null ? [] : e({
			startIndex: r,
			endIndex: i,
			overscan: t,
			count: n,
			lanes: a
		}), {
			key: !1,
			debug: () => this.options.debug
		}), this.indexFromElement = (e) => {
			let t = this.options.indexAttribute, n = e.getAttribute(t);
			return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
		}, this.shouldMeasureDuringScroll = (e) => {
			if (!fd(this.scrollState)) return !0;
			let t = this.scrollState.index ?? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;
			if (t !== void 0 && this.range) {
				let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)), r = Math.max(0, t - n), i = Math.min(this.options.count - 1, t + n);
				return e >= r && e <= i;
			}
			return !0;
		}, this.measureElement = (e) => {
			if (!e) {
				this.elementsCache.forEach((e, t) => {
					e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
				});
				return;
			}
			let t = this.indexFromElement(e);
			if (!this.isIndexInRange(t)) return;
			let n = this.options.getItemKey(t), r = this.elementsCache.get(n);
			r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(n, e)), e.isConnected && (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this));
		}, this.resizeItem = (e, t) => {
			var n;
			if (!this.isIndexInRange(e)) return;
			this._resizeBatch?.sync && this.getMeasurements();
			let r, i, a, o = this._singleLaneMeasurements?.flat;
			if (this.options.lanes === 1 && o != null) a = this.options.getItemKey(e), i = o[e * 2], r = o[e * 2 + 1];
			else {
				let t = this.measurementsCache[e];
				if (!t) return;
				a = t.key, i = t.start, r = t.size;
			}
			let s = this.itemSizeCache.get(a) ?? r, c = t - s;
			if (c !== 0) {
				let o = this.options.anchorTo === "end" && !fd(this.scrollState) && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold, l = o ? this._getLayoutTotalSize() : 0, u = this.getScrollOffset(), d = this.itemSizeCache.has(a) ? i + s <= u && this.scrollDirection !== "backward" : i < u, f = !fd(this.scrollState) && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? d : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ?? {
					index: e,
					key: a,
					start: i,
					size: r,
					end: i + r,
					lane: 0
				}, c, this));
				(this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(a, t), this.itemSizeCacheVersion++;
				let p = !1;
				if (this._awaitingCommandReadBack() || (o ? p = this.applyScrollAdjustment(this._getLayoutTotalSize() - l) : f && (p = this.applyScrollAdjustment(c))), this._resizeBatch) {
					this._resizeBatch.notify = !0, (n = this._resizeBatch).sync || (n.sync = p);
					return;
				}
				this.notify(p), this._noteClampMax(), this._flushHoldIfReady(!0), this._retryClampedAdjustment();
			}
		}, this.getVirtualItems = Lu(() => [
			this.getVirtualIndexes(),
			this.getMeasurements(),
			this._holdOffset
		], (e, t, n) => {
			let r = [];
			for (let i = 0, a = e.length; i < a; i++) {
				let a = t[e[i]];
				r.push(n === 0 ? a : {
					...a,
					start: a.start - n,
					end: a.end - n
				});
			}
			return r;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualItemForOffset = (e) => {
			let t = this.getMeasurements();
			if (t.length === 0) return;
			let n = this._singleLaneMeasurements?.flat, r = this.options.lanes === 1 && n != null;
			return Ru(t[hd(0, t.length - 1, r ? (e) => n[e * 2] : (e) => Ru(t[e]).start, e)]);
		}, this._noteClampMax = () => {
			if (!this._awaitingCommandReadBack()) return;
			let e = this._elementMaxScrollOffset();
			if (e === null) return;
			let t = this.pendingWrite, n = Math.max(e, 0) + this._holdOffset;
			if (n >= t.target) return;
			let r = t.lowMaxes ??= [];
			r[r.length - 1] !== n && r.push(n);
		}, this.getMaxScrollOffset = () => (this._elementMaxScrollOffset() ?? 0) + this._holdOffset, this._toLayoutOffset = (e) => {
			let t = e + this._holdOffset;
			return this.pendingScrollAnchor?.kind === "anchor" && (t += this.pendingScrollAnchor.delta), t;
		}, this._elementMaxScrollOffset = () => {
			let e = this.scrollElement;
			if (e === null) return null;
			if ("scrollHeight" in e) return this.options.horizontal ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight;
			if ("document" in e) {
				let t = e.document.documentElement;
				return this.options.horizontal ? t.scrollWidth - e.innerWidth : t.scrollHeight - e.innerHeight;
			}
			return null;
		}, this._momentumStop = null, this._stopMomentum = (e) => {
			let t = this.scrollElement, n = this.targetWindow;
			if (t === null || n === null) return;
			let r = "document" in t ? t.document.scrollingElement : t;
			if (!r?.style) return;
			if (this._momentumStop) {
				this._momentumStop.done = e;
				return;
			}
			let { style: i } = r, a = this.options.horizontal ? "overflow-x" : "overflow-y", o = i.getPropertyValue(a), s = i.getPropertyPriority(a), c = () => this.options.horizontal ? r.clientHeight : r.clientWidth, l = c();
			if (i.setProperty(a, "hidden", "important"), c() !== l) {
				i.setProperty(a, o, s);
				return;
			}
			let u = {
				restore: () => i.getPropertyValue(a) !== "hidden" || i.getPropertyPriority(a) !== "important" ? !1 : (i.setProperty(a, o, s), !0),
				done: e
			};
			this._momentumStop = u, n.requestAnimationFrame(() => n.requestAnimationFrame(() => {
				this._momentumStop === u && (this._momentumStop = null, u.restore() && u.done());
			}));
		}, this._clampedBy = (e) => {
			let t = this._elementMaxScrollOffset();
			if (t === null) return null;
			let n = t + this._holdOffset;
			return e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null;
		}, this.getVirtualDistanceFromEnd = () => Math.max(this._getLayoutTotalSize() + this.options.scrollMargin - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
			if (!this.scrollElement) return 0;
			let r = this.getSize(), i = this.getScrollOffset();
			t === "auto" && (t = e >= i + r ? "end" : "start"), t === "center" ? e += (n - r) / 2 : t === "end" && (e -= r);
			let a = this.getMaxScrollOffset();
			return Math.max(Math.min(a, e), 0);
		}, this.getOffsetForIndex = (e, t = "auto") => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let n = this.getSize(), r = this.getScrollOffset(), i = this.getMeasurements()[e];
			if (!i) return;
			if (t === "auto") {
				if (i.end >= r + n - this.options.scrollPaddingEnd) t = "end";
				else if (i.start <= r + this.options.scrollPaddingStart) t = "start";
				else return [r, t];
			}
			if (t === "end" && e === this.options.count - 1) {
				let e = this.getMaxScrollOffset(), n = e - this.options.paddingEnd + this.options.scrollPaddingEnd;
				return [Math.max(Math.min(n, e), 0), t];
			}
			let a = t === "end" ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(a, t, i.size), t];
		}, this.scrollToOffset = (e, { align: t = "start", behavior: n = "auto" } = {}) => {
			this._startScroll({
				index: null,
				align: t
			}, this.getOffsetForAlignment(e, t), n, "absolute");
		}, this.scrollToIndex = (e, { align: t = "auto", behavior: n = "auto" } = {}) => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let r = this.getOffsetForIndex(e, t);
			if (!r) return;
			let [i, a] = r;
			this._startScroll({
				index: e,
				align: a
			}, i, n, "absolute");
		}, this.scrollBy = (e, { behavior: t = "auto" } = {}) => {
			let n = this.getOffsetForAlignment((this.getCommandWrittenOffset() ?? this.getScrollOffset()) + e, "start");
			this._startScroll({
				index: null,
				align: "start"
			}, n, t, "relative");
		}, this.scrollToEnd = ({ behavior: e = "auto" } = {}) => {
			this.options.count > 0 ? this._startScroll({
				index: this.options.count - 1,
				align: "end",
				toEnd: !0
			}, Math.max(this.getMaxScrollOffset(), 0), e, "absolute") : this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior: e });
		}, this.cancelScroll = () => {
			this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null;
		}, this.getTotalSize = () => Math.max(this._getLayoutTotalSize() - this._holdOffset, 0), this._getLayoutTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.paddingStart;
			else if (this.options.lanes === 1) {
				let n = e.length - 1, r = this._singleLaneMeasurements?.flat;
				t = r == null ? e[n]?.end ?? 0 : r[n * 2] + r[n * 2 + 1];
			} else {
				let n = Array(this.options.lanes).fill(null), r = e.length - 1;
				for (; r >= 0 && n.some((e) => e === null);) {
					let t = e[r];
					n[t.lane] === null && (n[t.lane] = t.end), r--;
				}
				t = Math.max(...n.filter((e) => e !== null));
			}
			return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
		}, this.takeSnapshot = () => {
			let e = [];
			if (this.itemSizeCache.size === 0) return e;
			let t = this.getMeasurements();
			for (let n of t) n && this.itemSizeCache.has(n.key) && e.push({
				index: n.index,
				key: n.key,
				start: n.start,
				size: n.size,
				end: n.end,
				lane: n.lane
			});
			return e;
		}, this._scrollToOffset = (e, { adjustments: t, behavior: n } = {}) => {
			let r = {
				target: e + (t ?? 0),
				smooth: n === "smooth"
			};
			return this.pendingWrite = r, this.options.scrollToFn(e - this._holdOffset, {
				behavior: n,
				adjustments: t
			}, this), r;
		}, this.getCommandWrittenOffset = () => this.scrollState !== null && this.pendingWrite !== null && !this.pendingWrite.smooth ? this.pendingWrite.target : null, this._awaitingCommandReadBack = () => {
			let e = this.getCommandWrittenOffset();
			return !(Ju() && this._iosGesture.dragging()) && e !== null && !zu(e, this.getScrollOffset());
		}, this._followOffsetTarget = (e) => {
			this.scrollState !== null && this.scrollState.index == null && (this.scrollState.lastTargetOffset += e);
		}, this.measure = () => {
			this.pendingMin = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.itemSizeCacheVersion++, this.notify(!1);
		}, this.setOptions(e);
	}
	get scrollAdjustments() {
		return 0;
	}
	applyScrollAdjustment(e, t) {
		if (e === 0) return !1;
		if (this._followOffsetTarget(e), this._canWriteScroll()) {
			let n = this.getScrollOffset();
			this._clampedAdjustment = this._clampedBy(n + e);
			let r = this._scrollToOffset(n, {
				adjustments: e,
				behavior: t
			});
			return this.scrollOffset !== null && (this.pendingWrite === r && (this.scrollOffset += e), this.scrollOffset < 0 && (this.scrollOffset = 0)), !0;
		}
		return this._holdOffset += e, this.scrollOffset !== null && (this.scrollOffset += e), !0;
	}
	scheduleScrollReconcile() {
		this.targetWindow ? this.rafId ??= this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null, this.reconcileScroll();
		}) : this.scrollState = null;
	}
	getScrollStateTarget(e) {
		let t = e.toEnd ? [Math.max(this.getMaxScrollOffset(), 0)] : e.index == null ? void 0 : this.getOffsetForIndex(e.index, e.align);
		return t ? t[0] : e.lastTargetOffset;
	}
	reconcileScroll() {
		if (!this.scrollState || !this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		if (this.scrollState.phase === "queued") {
			this.scheduleScrollReconcile();
			return;
		}
		this.getMeasurements();
		let e = this.getScrollStateTarget(this.scrollState), t = this.scrollState.index == null ? 1 : this.options.useAnimationFrameWithResizeObserver ? 3 : 2, n = e !== this.scrollState.lastTargetOffset;
		if (!n && zu(e, this.getScrollOffset())) {
			if (this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothLanded" : this.scrollState.phase === "smoothFinishing" && (this.scrollState.phase = "instant"), this.scrollState.stableFrames++, this.scrollState.stableFrames >= t) {
				this.getScrollOffset() !== e && this._scrollToOffset(e, { behavior: "auto" }), this.scrollState = null;
				return;
			}
		} else if (this.scrollState.stableFrames = 0, n) {
			let t = this.getSize() || 600, n = Math.abs(e - this.getScrollOffset()), r = fd(this.scrollState) && n > t;
			this.scrollState.lastTargetOffset = e, r ? this.scrollState.phase = "smooth" : this.scrollState.phase === "smooth" ? this.scrollState.phase = "smoothFinishing" : this.scrollState.phase === "smoothLanded" && (this.scrollState.phase = "instant"), this._scrollToOffset(e, { behavior: r ? "smooth" : "auto" });
		}
		this.scheduleScrollReconcile();
	}
	_startScroll(e, t, n, r) {
		this.pendingScrollAnchor = null, this._clampedAdjustment = null;
		let i = this._iosGesture.tail();
		if (r === "absolute" && i !== null) {
			if (i === "fling" && Zu()) {
				this._stopMomentum(() => {
					this.scrollState?.phase !== "queued" || this._iosGesture.tail() !== "fling" || this._reportedOverscroll || (this._iosGesture.end(), this._flushHoldIfReady(!0), this._writeAwaitingCommand());
				}), this.scrollState = {
					...e,
					startedAt: this.now(),
					lastTargetOffset: t,
					stableFrames: 0,
					phase: "queued",
					behavior: n,
					samples: []
				}, this.scheduleScrollReconcile();
				return;
			}
			this._iosGesture.end();
		}
		this.scrollState = {
			...e,
			startedAt: this.now(),
			lastTargetOffset: t,
			stableFrames: 0,
			behavior: n,
			phase: dd(n, e.index != null && zu(t, this.getScrollOffset()))
		}, this._scrollToOffset(t, { behavior: n }), this.scheduleScrollReconcile();
	}
}, hd = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function gd(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function _d(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = gd(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = hd(0, a, (t) => e[t].start, n), s = o;
	if (r === 1) for (; s < a && e[s].end < n + t;) s++;
	else if (r > 1) {
		let i = Array(r).fill(0);
		for (; s < a && i.some((e) => e < n + t);) {
			let t = e[s];
			i[t.lane] = t.end, s++;
		}
		let c = Array(r).fill(n + t);
		for (; o >= 0 && c.some((e) => e >= n);) {
			let t = e[o];
			c[t.lane] = t.start, o--;
		}
		o = Math.max(0, o - o % r), s = Math.min(a, s + (r - 1 - s % r));
	}
	return {
		startIndex: o,
		endIndex: s
	};
}
// node_modules/@tanstack/vue-virtual/dist/esm/index.js
function vd(e) {
	let t = new md(Q(e)), n = hr(t), r = t._didMount();
	return sr(() => Q(e).getScrollElement(), () => {
		t._willUpdate();
	}, { immediate: !0 }), sr(() => Q(e), (e) => {
		t.setOptions({
			...e,
			onChange: (t, r) => {
				var i;
				fr(n), (i = e.onChange) == null || i.call(e, t, r);
			}
		}), t._willUpdate(), fr(n);
	}, { immediate: !0 }), lr(r), n;
}
function yd(e) {
	return vd(q(() => ({
		observeElementRect: id,
		observeElementOffset: cd,
		scrollToFn: ud,
		...Q(e)
	})));
}
// ui/vue/grid/useGridVirtualRows.ts
function bd(e, t = 0) {
	let n = Number(Q(e));
	return Number.isFinite(n) ? n : t;
}
function xd(e = [], t = 1) {
	let n = Array.isArray(e) ? e : [], r = Math.max(1, Number(t) || 1), i = [];
	for (let e = 0; e < n.length; e += r) i.push({
		index: Math.floor(e / r),
		items: n.slice(e, e + r)
	});
	return i;
}
function Sd(e = [], t = 0, n = 1) {
	let r = Array.isArray(e) ? e : [], i = Math.max(1, Number(n) || 1), a = Math.max(0, Number(t) || 0) * i;
	return r.slice(a, a + i);
}
function Cd({ scrollRef: e, items: t, rows: n, columnCount: r, estimateRowHeight: i, estimateRowSize: a = null, overscan: o = 8, enabled: s = !0, measure: c = ld } = {}) {
	let l = q(() => {
		if (!Q(s)) return 0;
		let e = Q(n);
		if (Array.isArray(e)) return e.length;
		let i = Q(t) || [], a = Math.max(1, bd(r, 1));
		return Math.ceil((Array.isArray(i) ? i.length : 0) / a);
	}), u = yd(q(() => {
		let t = Q(c), n = typeof t == "function" ? t : t === !0 ? ld : void 0;
		return {
			count: l.value,
			getScrollElement: () => Q(e) || null,
			estimateSize: (e) => Math.max(1, typeof a == "function" ? bd(a(e), bd(i, 120)) : bd(i, 120)),
			overscan: Math.max(0, bd(o, 4)),
			...n ? { measureElement: n } : {}
		};
	}));
	return {
		rowCount: l,
		virtualizer: u,
		virtualRows: q(() => {
			let e = Q(n);
			if (Array.isArray(e)) return u.value.getVirtualItems().map((t) => {
				let n = e[t.index] || {};
				return {
					key: t.key,
					index: t.index,
					virtual: t,
					items: Array.isArray(n?.items) ? n.items : [],
					itemWidths: Array.isArray(n?.itemWidths) ? n.itemWidths : null,
					thumbHeight: Number(n?.thumbHeight || 0) || 0,
					kind: String(n?.kind || "assets"),
					title: String(n?.title || ""),
					groupKey: String(n?.groupKey || "")
				};
			});
			let i = Q(t) || [], a = Math.max(1, bd(r, 1));
			return u.value.getVirtualItems().map((e) => ({
				key: e.key,
				index: e.index,
				virtual: e,
				items: Sd(i, e.index, a),
				kind: "assets",
				title: "",
				groupKey: ""
			}));
		}),
		totalSize: q(() => u.value.getTotalSize()),
		getRowItems: (e) => Sd(Q(t) || [], e, bd(r, 1))
	};
}
// ui/vue/grid/justifiedRows.ts
var wd = .4, Td = 1.6;
function Ed(e) {
	if (!e || String(e.kind || "").toLowerCase() === "folder") return 1;
	let t = Number(e.width), n = Number(e.height);
	return !Number.isFinite(t) || !Number.isFinite(n) || t <= 0 || n <= 0 ? 1 : Math.min(3, Math.max(wd, t / n));
}
function Dd(e, t, n) {
	let r = e.map((e) => Math.max(1, Math.floor(e * t)));
	if (n != null && r.length) {
		let e = n - r.reduce((e, t) => e + t, 0);
		for (let t = 0; e > 0; t = (t + 1) % r.length, --e) r[t] += 1;
	}
	return r;
}
function Od(e, { containerWidth: t, targetHeight: n, gap: r, getAspect: i = Ed }) {
	let a = Array.isArray(e) ? e : [], o = Math.max(1, Math.floor(Number(t) || 0)), s = Math.max(1, Number(n) || 1), c = Math.max(0, Number(r) || 0), l = [], u = [], d = [], f = (e) => {
		let t = e.reduce((e, t) => e + t, 0);
		return (o - c * Math.max(0, e.length - 1)) / Math.max(1e-6, t);
	}, p = (e, t) => {
		let n = o - c * Math.max(0, t.length - 1), r = f(t), i = Math.min(r, s * Td), a = i === r;
		l.push({
			items: e,
			itemWidths: Dd(t, i, a ? n : null),
			thumbHeight: Math.max(1, Math.round(i)),
			justified: a
		});
	};
	for (let e of a) {
		let t = Number(i(e)) || 1;
		if (u.push(e), d.push(t), !(d.reduce((e, t) => e + t, 0) * s + c * (d.length - 1) < o)) {
			if (u.length > 1) {
				let n = f(d), r = f(d.slice(0, -1)), i = Math.abs(Math.log(n / s));
				if (Math.abs(Math.log(r / s)) < i && r <= s * 1.6 && (p(u.slice(0, -1), d.slice(0, -1)), u = [e], d = [t], t * s < o)) continue;
			}
			p(u, d), u = [], d = [];
		}
	}
	return u.length && l.push({
		items: u,
		itemWidths: Dd(d, s, null).map((e) => Math.min(e, o)),
		thumbHeight: Math.round(s),
		justified: !1
	}), l;
}
// ui/vue/grid/useInfiniteTrigger.ts
function kd(e, t = !0) {
	let n = Q(e);
	return n == null ? t : !!n;
}
function Ad({ rootRef: e, enabled: t = !0, canLoad: n = !0, loadMore: r, rootMargin: i = "900px", threshold: a = .01 } = {}) {
	let o = $(null), s = null, c = !1;
	function l() {
		try {
			s?.disconnect?.();
		} catch (e) {
			console.debug?.(e);
		}
		s = null;
	}
	async function u() {
		if (!c && kd(t, !0) && kd(n, !0) && typeof r == "function") {
			c = !0;
			try {
				await r();
			} finally {
				c = !1;
			}
		}
	}
	function d() {
		l();
		let t = o.value;
		t && typeof IntersectionObserver == "function" && (s = new IntersectionObserver((e = []) => {
			e.some((e) => e?.isIntersecting) && u();
		}, {
			root: Q(e) || null,
			rootMargin: i,
			threshold: a
		}), s.observe(t));
	}
	return Xn() && (Qn(d), or(l), sr(() => [Q(e), o.value], () => d(), { flush: "post" })), {
		sentinelRef: o,
		connect: d,
		disconnect: l,
		maybeLoad: u
	};
}
// ui/vue/grid/useGridDisplayAssets.ts
var jd = ["_mjrNameCollisionCount", "_mjrNameCollisionPaths"];
function Md(e) {
	let t = Si(e?.filename);
	return t ? `${String(e?.source || e?.type || "").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim().toLowerCase()}|${String(e?.subfolder || "").trim().toLowerCase()}|${t}` : "";
}
function Nd(e) {
	return !!e;
}
function Pd(e, t, n) {
	vr(e)?.[t] !== n && (e[t] = n);
}
function Fd(e, t) {
	let n = vr(e);
	n && Object.prototype.hasOwnProperty.call(n, t) && delete e[t];
}
function Id(e, t) {
	if (!Array.isArray(e) || e.length !== t.length) return !1;
	for (let n = 0; n < t.length; n++) if (vr(e[n]) !== vr(t[n])) return !1;
	return !0;
}
function Ld(e) {
	Pd(e, "_mjrNameCollision", !1);
	for (let t of jd) Fd(e, t);
	Pd(e, "_mjrDupStack", !1), Pd(e, "_mjrDupMembers", null), Pd(e, "_mjrDupCount", 0);
}
function Rd(e, t) {
	for (let t of jd) Fd(e, t);
	Pd(e, "_mjrNameCollision", !1), Pd(e, "_mjrDupStack", !0), Id(vr(e)?._mjrDupMembers, t) || (e._mjrDupMembers = t.slice()), Pd(e, "_mjrDupCount", t.length), Ti(e, t);
}
function zd(e, { collapseDuplicates: t = !0 } = {}) {
	let n = Array.isArray(e) ? e : [];
	if (!t) {
		let e = [];
		for (let t of n) t && (Ld(t), e.push(t));
		return e;
	}
	let r = /* @__PURE__ */ new Map(), i = [];
	for (let e of n) {
		if (!e) continue;
		let t = Md(e);
		if (!t) {
			Ld(e), i.push(e);
			continue;
		}
		let n = r.get(t);
		n || (n = [], r.set(t, n), i.push(e)), n.push(e);
	}
	for (let e of r.values()) {
		let t = e[0];
		for (let n of e) (n !== t || e.length < 2) && Ld(n);
		e.length >= 2 && Rd(t, e);
	}
	return i;
}
function Bd(e) {
	let t = Array.isArray(e) ? e : [], n = [], r = /* @__PURE__ */ new Set();
	for (let e of t) {
		if (!e || typeof e != "object") continue;
		let t = { ...vr(e) };
		delete t._mjrDupMembers, delete t._mjrDupStack, delete t._mjrDupCount, delete t._mjrDupHidden, delete t._mjrNameCollision, delete t._mjrNameCollisionCount, delete t._mjrNameCollisionPaths;
		let i = String(t.id ?? "");
		if (i) {
			if (r.has(i)) continue;
			r.add(i);
		}
		n.push(t);
	}
	return n;
}
// ui/vue/components/grid/VirtualAssetGridHost.vue?vue&type=script&setup=true&lang.ts
var Vd = ["data-mjr-layout"], Hd = {
	key: 0,
	class: "mjr-grid-loading-overlay",
	style: {
		position: "absolute",
		inset: "0",
		"z-index": "4",
		display: "flex",
		"align-items": "flex-start",
		"justify-content": "center",
		padding: "14px",
		"pointer-events": "none",
		background: "rgba(20,22,28,0.55)",
		"backdrop-filter": "blur(2px)"
	}
}, Ud = { style: { width: "100%" } }, Wd = { style: {
	"margin-top": "10px",
	"font-size": "12px",
	opacity: "0.68",
	"text-align": "center"
} }, Gd = ["data-index"], Kd = [
	"aria-expanded",
	"title",
	"onClick"
], qd = {
	class: "mjr-grid-group-separator-chevron",
	"aria-hidden": "true"
}, Jd = { class: "mjr-grid-group-separator-title" }, Yd = [
	"data-mjr-asset-id",
	"data-mjr-filename-key",
	"data-mjr-ext",
	"data-mjr-stem",
	"data-mjr-kind",
	"data-mjr-live-placeholder",
	"data-mjr-stacked",
	"data-mjr-stack-count",
	"data-mjr-dup-stacked",
	"data-mjr-dup-count",
	"aria-label",
	"aria-selected",
	"onMousedown",
	"onClick",
	"onDblclick"
], Xd = {
	key: 3,
	style: {
		display: "flex",
		"flex-direction": "column",
		width: "100%"
	}
}, Zd = [
	"aria-expanded",
	"title",
	"onClick"
], Qd = {
	class: "mjr-grid-group-separator-chevron",
	"aria-hidden": "true"
}, $d = { class: "mjr-grid-group-separator-title" }, ef = [
	"data-mjr-asset-id",
	"data-mjr-filename-key",
	"data-mjr-ext",
	"data-mjr-stem",
	"data-mjr-kind",
	"data-mjr-live-placeholder",
	"data-mjr-stacked",
	"data-mjr-stack-count",
	"data-mjr-dup-stacked",
	"data-mjr-dup-count",
	"aria-label",
	"aria-selected",
	"onMousedown",
	"onClick",
	"onDblclick"
], tf = 501, nf = /* @__PURE__ */ nr({
	__name: "VirtualAssetGridHost",
	props: {
		scrollElement: { default: null },
		virtualize: {
			type: Boolean,
			default: !0
		},
		applyDefaultSettingsClasses: {
			type: Boolean,
			default: !0
		},
		onCardRendered: {
			type: [Function, null],
			default: null
		},
		onCardDblclick: {
			type: [Function, null],
			default: null
		},
		emitWindowSelectionEvents: {
			type: Boolean,
			default: !0
		}
	},
	setup(e, { expose: t }) {
		let n = e, r = $(null), i = $(1024);
		$(!0);
		let a = $(0), o = $(null), s = /* @__PURE__ */ new WeakMap(), c = 0, l = null, u = /* @__PURE__ */ new Map(), f = null, p = null;
		function m() {
			return f ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), f;
		}
		function h() {
			return p ||= import("./chunks/floatingViewerManager-DncHDPVx.mjs").then((e) => e.n), p;
		}
		function g(e) {
			return (Array.isArray(e) ? e : []).slice().sort((e, t) => {
				let n = Number(e?.mtime || e?.created_at || 0) || 0;
				return (Number(t?.mtime || t?.created_at || 0) || 0) - n;
			});
		}
		Zn("mjrStackService", {
			openStackGroup: async (e) => {
				let t = r.value;
				if (!t || !e) return;
				let n = String(e.stack_id || "").trim();
				if (!n) return;
				let i = `stack:${n}`;
				t._mjrStackMembersCache ||= /* @__PURE__ */ new Map();
				let a = t._mjrStackMembersCache.get(i);
				if (!Array.isArray(a)) {
					let e = u.get(i);
					e || (e = I(tt(n, { limit: tf }), { timeoutMs: 3e4 }).finally(() => {
						u.delete(i);
					}), u.set(i, e));
					let r = await e;
					if (r?.ok && Array.isArray(r?.data)) a = r.data, t._mjrStackMembersCache.set(i, a);
					else return;
				}
				let o = g(a);
				t.dispatchEvent(new CustomEvent(V.OPEN_STACK_GROUP, {
					bubbles: !0,
					detail: {
						asset: e,
						members: o,
						title: `Generation group (${o.length} assets)`,
						stackId: n
					}
				}));
			},
			openDupGroup: (e) => {
				let t = r.value;
				if (!t || !e) return;
				let n = Bd(Array.isArray(e._mjrDupMembers) ? e._mjrDupMembers : [e]);
				t.dispatchEvent(new CustomEvent(V.OPEN_STACK_GROUP, {
					bubbles: !0,
					detail: {
						asset: e,
						members: n,
						title: `Duplicates - ${n.length} copies`,
						isDupGroup: !0
					}
				}));
			}
		});
		let { state: _, selectedIdSet: v, setLoadingMessage: y, clearLoadingMessage: b, setStatusMessage: x, clearStatusMessage: S, resetAssets: C, setSelection: w, reconcileSelection: T, getSelectedAssets: E, getActiveAsset: D } = Hc();
		function k(e) {
			return e ? typeof e == "object" && "value" in e ? e.value || null : e : null;
		}
		let j = q(() => k(n.scrollElement));
		function M() {
			return mu(r.value);
		}
		function N(e, { align: t = "auto" } = {}) {
			let r = String(e || "").trim();
			if (!r) return;
			let i = (Array.isArray(be.value) ? be.value : []).findIndex((e) => String(e?.id || "") === r);
			if (!(i < 0)) {
				if (n.virtualize) {
					let e = Math.floor(i / Math.max(1, Ie.value));
					if (Ve.value || Ce.value !== "none") {
						let t = (ke.value || []).findIndex((e) => (e?.items || []).some((e) => String(e?.id || "") === r));
						if (t < 0) return;
						e = t;
					}
					try {
						Ze.value.scrollToIndex(e, { align: t });
					} catch (e) {
						console.debug?.(e);
					}
				} else try {
					_.cardElements.get(r)?.scrollIntoView?.({
						block: "nearest",
						inline: "nearest"
					});
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function P() {
			return Kc(r.value, j.value);
		}
		let F = Pu({
			gridContainerRef: r,
			state: _,
			setLoadingMessage: y,
			clearLoadingMessage: b,
			setStatusMessage: x,
			clearStatusMessage: S,
			resetAssets: C,
			setSelection: w,
			reconcileSelection: T,
			readScrollElement: () => j.value,
			readRenderedCards: M,
			scrollToAssetId: N,
			canLoadMore: P
		}), { sentinelRef: te } = Ad({
			rootRef: j,
			enabled: !0,
			canLoad: q(() => !_.loading && !_.done && P()),
			loadMore: () => F.loadNextPage(),
			rootMargin: "900px"
		});
		function ne(e) {
			let t = String(e?.filename || ""), n = t.lastIndexOf(".");
			return n >= 0 ? t.slice(n + 1).toUpperCase() : "";
		}
		function re(e) {
			let t = String(e?.filename || ""), n = t.lastIndexOf(".");
			return n >= 0 ? t.slice(0, n).toLowerCase() : t.toLowerCase();
		}
		function ie(e) {
			return v.value.has(String(e?.id || ""));
		}
		function ae(e) {
			return String(e?.kind || "").toLowerCase() === "folder";
		}
		function oe(e) {
			return String(e?.kind || "").toLowerCase() === "workflow";
		}
		function se() {
			return String(Se.value || "").trim().toLowerCase() === "workflow";
		}
		function ce(e) {
			let t = String(e || "none").trim().toLowerCase();
			return [
				"task",
				"model",
				"category"
			].includes(t) ? t : "none";
		}
		function le(e) {
			let t = String(e || ""), n = 0;
			for (let e = 0; e < t.length; e += 1) n = (n << 5) - n + t.charCodeAt(e), n |= 0;
			return `hsl(${Math.abs(n) % 360}deg 68% 60%)`;
		}
		function ue(e, t) {
			return !e || typeof e != "object" ? "Ungrouped" : t === "task" ? String(e?.task || e?.workflow_task || "").trim() || "Task: Unknown" : t === "model" ? String(e?.model_family || e?.workflow_model_family || e?.workflow_model || e?.model || "").trim() || "Model: Unknown" : t === "category" ? String(e?.category || e?.subfolder || e?.workflow_category || "").trim() || "Category: Uncategorized" : "Ungrouped";
		}
		function de(e, t) {
			return (Array.isArray(e) ? e : []).slice().sort((e, n) => {
				let r = ue(e, t).toLowerCase(), i = ue(n, t).toLowerCase();
				if (r < i) return -1;
				if (r > i) return 1;
				let a = Number(e?.mtime || e?.created_at || 0) || 0;
				return (Number(n?.mtime || n?.created_at || 0) || 0) - a;
			});
		}
		function fe(e, t, n) {
			let r = de(e, n), i = [];
			if (!r.length) return i;
			let a = /* @__PURE__ */ new Map();
			for (let e of r) {
				let t = oe(e) ? ue(e, n) : "Other";
				a.has(t) || a.set(t, []), a.get(t).push(e);
			}
			let o = Array.from(a.keys());
			for (let e of o) {
				let n = a.get(e) || [];
				i.push({
					kind: "header",
					title: e,
					groupKey: e,
					groupCount: n.length,
					accent: le(e),
					items: []
				});
				for (let r of t(n)) i.push({
					kind: "assets",
					title: "",
					groupKey: e,
					groupCount: n.length,
					accent: le(e),
					...r
				});
			}
			return i;
		}
		function me(e) {
			let t = r.value;
			return !t || String(t.dataset?.mjrGroupStacks || "") !== "1" ? !1 : !!String(e?.stack_id || "").trim() && Number(e?.stack_asset_count || 0) > 1;
		}
		function he(e) {
			return e?._mjrLivePlaceholder === !0 || e?.is_live_placeholder === !0 || String(e?.id || "").trim().toLowerCase().startsWith("live:");
		}
		function ge() {
			let e = r.value;
			if (!e) return;
			let t = new Set((Array.isArray(_.selectedIds) ? _.selectedIds : []).map((e) => String(e || "").trim()).filter(Boolean));
			ut(e, t, _.activeId || "");
			try {
				t.size ? e.dataset.mjrSelectedAssetId = String(_.activeId || Array.from(t)[0] || "") : delete e.dataset.mjrSelectedAssetId;
			} catch (e) {
				console.debug?.(e);
			}
		}
		function _e() {
			let e = r.value;
			if (!e) return;
			let t = Array.isArray(_.selectedIds) ? _.selectedIds.slice() : [], i = String(_.activeId || ""), a = `${t.join("|")}::${i}`;
			if (a === _e._lastSelectionKey) return;
			_e._lastSelectionKey = a;
			let o = {
				selectedIds: t,
				activeId: i,
				selectedAssets: E()
			};
			try {
				e.dispatchEvent(new CustomEvent("mjr:selection-changed", { detail: o }));
			} catch (e) {
				console.debug?.(e);
			}
			if (n.emitWindowSelectionEvents) try {
				window.dispatchEvent(new CustomEvent("mjr:selection-changed", { detail: o }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		_e._lastSelectionKey = "";
		let ve = $(""), ye = q(() => zd(_.assets, { collapseDuplicates: ve.value !== "similar" })), be = q(() => (Array.isArray(ye.value) ? ye.value : []).filter((e) => Nd(e))), xe = $(/* @__PURE__ */ new Set()), Se = $(""), Ce = q(() => {
			a.value;
			let e = ce(B.WORKFLOW_GRID_GROUP_BY);
			return e === "none" || Se.value !== "workflow" ? "none" : e;
		}), we = q(() => {
			let e = Array.isArray(be.value) ? be.value : [];
			if (!e.length) return [];
			let t = Ce.value;
			return t === "none" ? [] : fe(e, Ue, t);
		});
		sr(() => `${Ce.value}::${we.value.map((e) => `${e.kind}:${e.groupKey}`).join("|")}`, () => {
			if (Ce.value === "none") {
				xe.value = /* @__PURE__ */ new Set();
				return;
			}
			let e = /* @__PURE__ */ new Set(), t = xe.value;
			for (let n of we.value) {
				if (n?.kind !== "header") continue;
				let r = String(n.groupKey || "");
				r && t.has(r) && e.add(r);
			}
			xe.value = e;
		}, { immediate: !0 });
		function Ee(e) {
			let t = String(e || "");
			return t ? xe.value.has(t) : !1;
		}
		function De(e) {
			let t = String(e || "");
			if (!t) return;
			let n = new Set(xe.value);
			n.has(t) ? n.delete(t) : n.add(t), xe.value = n;
		}
		function Oe(e) {
			let t = String(e?.groupKey || e?.title || ""), n = 0;
			for (let e = 0; e < t.length; e += 1) n = (n << 5) - n + t.charCodeAt(e) | 0;
			return `mjr-grid-group-separator--accent-${Math.abs(n) % 8}`;
		}
		let ke = q(() => {
			let e = Array.isArray(be.value) ? be.value : [];
			if (!e.length) return [];
			if (Ce.value === "none") return Ve.value ? Ue(e).map((e, t) => ({
				index: t,
				kind: "assets",
				...e
			})) : xd(e, Ie.value);
			let t = Array.isArray(we.value) ? we.value : [], n = [];
			for (let e of t) e?.kind === "header" ? n.push(e) : Ee(String(e?.groupKey || "")) || n.push(e);
			return n;
		});
		function R() {
			let e = r.value;
			if (!e) return;
			let t = {
				count: Array.isArray(be.value) ? be.value.length : 0,
				total: Number(_.total || 0) || 0
			};
			try {
				e.dataset.mjrShown = String(t.count), e.dataset.mjrTotal = String(t.total), e.dataset.mjrHiddenPngSiblings = String(Number(_.hiddenPngSiblings || 0) || 0);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				e.dispatchEvent(new CustomEvent("mjr:grid-stats", { detail: t }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Ae(e) {
			if (!e?.id) return;
			let t = (Array.isArray(_.assets) ? _.assets : []).find((t) => String(t?.id || "") === String(e.id));
			if (t) try {
				t.rating = e.rating, t.tags = e.tags;
			} catch (e) {
				console.debug?.(e);
			}
		}
		function je() {
			try {
				window.dispatchEvent(new CustomEvent("mjr:open-sidebar", { detail: { tab: "details" } }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Me(e, t = 6) {
			let n = _.cardElements.get(e);
			if (n) try {
				n.focus?.({ preventScroll: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			else t <= 0 || requestAnimationFrame(() => Me(e, t - 1));
		}
		function Ne(e) {
			let t = e?.detail || {}, n = String(t.assetId ?? t.id ?? "").trim();
			n && (Array.isArray(be.value) ? be.value : []).some((e) => String(e?.id || "") === n) && (w([n], n), ge(), _e(), N(n, { align: "center" }), setTimeout(() => Me(n), 0));
		}
		function Pe(e) {
			if (!e) return;
			e._mjrSelectionManagedByVue = !0;
			try {
				e._mjrPrimaryPointerSelectionUnbind?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				ht?.();
			} catch (e) {
				console.debug?.(e);
			}
			li(e, { applySettingsClasses: n.applyDefaultSettingsClasses });
			try {
				ht = Rs(e);
			} catch (e) {
				console.debug?.(e), ht = null;
			}
			e._mjrPrimaryPointerSelectionUnbind = () => {}, e._mjrGetAssets = () => Array.isArray(be.value) ? be.value : [], e._mjrSetSelection = (e, t = "") => {
				let n = w(e, t);
				return ge(), _e(), n.selectedIds;
			};
			let t = (e, t = {}) => {
				let n = F.removeAssets(e, t);
				return R(), n;
			};
			e._mjrRemoveAssets = t, e._mjrGetRenderedCards = () => M(), e._mjrScrollToAssetId = (e, t = {}) => {
				N(e, t);
			}, e._mjrHasAssetId = (e) => (Array.isArray(_.assets) ? _.assets : []).some((t) => String(t?.id || "") === String(e || "")), e._mjrGetGridState = () => _, e._mjrGetSelectedAssets = () => E(), e._mjrGetActiveAsset = () => D(), e._mjrOnKeyboardAssetChanged = (e) => Ae(e), e._mjrOpenKeyboardDetails = () => je();
			let r = () => (n.applyDefaultSettingsClasses && (ci(e), a.value += 1), F.refreshGrid()), i = () => {
				F.prepareGridForScopeSwitch(), F.dispose(), _.cardElements.clear(), e._mjrGridApi = null;
			};
			e._mjrGridApi = {
				reload: (...e) => F.reload(...e),
				loadAssetsFromList: (...e) => F.loadAssetsFromList(...e),
				appendNextPage: (...e) => F.appendNextPage(...e),
				refreshHead: (...e) => F.refreshHead(...e),
				upsertRealtime: (...e) => F.upsertRealtime(...e),
				upsertRealtimeNow: (...e) => F.upsertAssetNow(...e),
				prepareForScopeSwitch: () => F.prepareGridForScopeSwitch(),
				refreshGrid: r,
				captureAnchor: () => F.captureAnchor(),
				restoreAnchor: (e) => F.restoreAnchor(e),
				hydrateFromSnapshot: (...e) => F.hydrateFromSnapshot(...e),
				removeAssets: t,
				dispose: i,
				getCanonicalState: () => F.getCanonicalState(),
				getDebugSnapshot: () => F.getDebugSnapshot()
			}, e._mjrLoadAssets = (...e) => F.loadAssets(...e), e._mjrLoadAssetsFromList = (...e) => F.loadAssetsFromList(...e), e._mjrPrepareForScopeSwitch = () => F.prepareGridForScopeSwitch(), e._mjrRefreshGrid = r, e._mjrCaptureAnchor = () => F.captureAnchor(), e._mjrRestoreAnchor = (e) => F.restoreAnchor(e), e._mjrHydrateFromSnapshot = (...e) => F.hydrateFromSnapshot(...e), e._mjrUpsertAsset = (e) => F.upsertAsset(e), e._mjrUpsertAssetNow = (e) => F.upsertAssetNow(e), e._mjrGetCanonicalState = () => F.getCanonicalState(), e._mjrGetDebugSnapshot = () => F.getDebugSnapshot(), e._mjrDispose = i;
		}
		sr(r, (e) => {
			e && (Pe(e), ge(), R());
		}, { immediate: !0 }), sr(() => `${(_.selectedIds || []).join("|")}::${String(_.activeId || "")}`, () => {
			r.value && (ge(), _e());
		}, { flush: "post" }), sr(() => `${Array.isArray(be.value) ? be.value.length : 0}::${Number(_.total || 0)}::${Number(_.hiddenPngSiblings || 0)}`, () => {
			r.value && R();
		}, {
			flush: "post",
			immediate: !0
		});
		function Fe() {
			let e = r.value, t = String(e?.dataset?.mjrBottomFeed || "").toLowerCase() === "true", n = Number(B.GRID_MIN_SIZE || 120) || 120;
			return t ? Math.max(80, Number(B.FEED_GRID_MIN_SIZE || n) || n) : se() ? Math.max(180, n) : Math.max(80, n);
		}
		let Ie = q(() => {
			a.value;
			let e = Math.max(0, Number(B.GRID_GAP || 10) || 10), t = Fe(), n = Number(i.value || 0) || Number(j.value?.clientWidth || 0) || 0;
			return n <= 0 ? 1 : Math.max(1, Math.floor((n + e) / (t + e)));
		}), Le = q(() => (Number(i.value || 0) || Number(j.value?.clientWidth || 0) || 0) > 0), Re = q(() => (a.value, Math.max(0, Number(B.GRID_GAP || 10) || 10))), ze = q(() => {
			let e = Math.max(1, Ie.value), t = Number(i.value || 0) || Number(j.value?.clientWidth || 0) || 0;
			return t <= 0 ? Fe() : Math.max(80, Math.floor((t - Re.value * Math.max(0, e - 1)) / e));
		}), Be = q(() => Number(i.value || 0) || Number(j.value?.clientWidth || 0) || 0), Ve = q(() => {
			if (a.value, String(B.GRID_LAYOUT || "grid") !== "justified") return !1;
			let e = r.value;
			return String(e?.dataset?.mjrBottomFeed || "").toLowerCase() !== "true" && !se();
		}), He = q(() => Ve.value || Ce.value !== "none");
		function Ue(e) {
			let t = Array.isArray(e) ? e : [];
			if (Ve.value && Be.value > 0) return Od(t, {
				containerWidth: Be.value,
				targetHeight: Fe(),
				gap: Re.value
			}).map((e) => ({
				items: e.items,
				itemWidths: e.itemWidths,
				thumbHeight: e.thumbHeight
			}));
			let n = Math.max(1, Ie.value), r = [];
			for (let e = 0; e < t.length; e += n) r.push({ items: t.slice(e, e + n) });
			return r;
		}
		function Ge(e) {
			let t = Array.isArray(ke.value) ? ke.value[e] : null, n = Number(t?.thumbHeight || 0);
			return n > 0 ? n + (B.GRID_SHOW_DETAILS ? 82 : 0) + Re.value : Ke.value;
		}
		let Ke = q(() => {
			a.value;
			let e = !!B.GRID_SHOW_DETAILS, t = ze.value, n = e ? 82 : 0;
			return !He.value && o.value && o.value > 0 ? o.value : Ce.value === "none" ? t + n + Re.value : Math.max(48, t + n + Re.value);
		}), qe = q(() => (a.value, !!B.GRID_SHOW_DETAILS));
		sr(() => `${ze.value}|${Re.value}|${qe.value}|${Ce.value}`, () => {
			o.value = null, Ut();
		});
		let Je = q(() => n.virtualize ? [] : Array.isArray(ke.value) ? ke.value : []), Ye = Cd({
			scrollRef: j,
			items: be,
			rows: ke,
			columnCount: Ie,
			estimateRowHeight: Ke,
			estimateRowSize: Ge,
			overscan: q(() => {
				let e = Math.max(1, Ke.value), t = j.value?.clientHeight || 0;
				if (t <= 0) return 3;
				let n = Math.ceil(t / e);
				return Math.max(2, Math.min(4, Math.ceil(n * .5)));
			}),
			enabled: q(() => n.virtualize),
			measure: q(() => He.value)
		}), Xe = Ye.rowCount;
		sr(() => Ve.value ? `${Be.value}|${Fe()}|${(ke.value || []).map((e) => Number(e?.thumbHeight || 0)).join(",")}` : "grid", () => {
			try {
				Ze.value.measure();
			} catch (e) {
				console.debug?.(e);
			}
		}, { flush: "post" });
		let Ze = Ye.virtualizer, z = Ye.virtualRows, Qe = Ye.totalSize, $e = q(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of z.value) e.set(t.index, t.virtual || t);
			return e;
		}), et = q(() => {
			let e = Math.max(1, Number(Ie.value || 1));
			return Math.max(12, Math.min(36, e * 4));
		}), nt = q(() => Array.from({ length: Number(et.value || 12) }, (e, t) => t)), it = q(() => {
			let e = Math.max(80, Number(Ke.value || 0) - Number(Re.value || 0)), t = Math.max(80, Number(ze.value || 0));
			return Math.max(0, e - t);
		}), at = q(() => ({
			display: "grid",
			gridTemplateColumns: `repeat(${Math.max(1, Number(Ie.value || 1))}, minmax(0, ${Math.max(80, Number(ze.value || 0))}px))`,
			gap: `${Re.value}px`,
			justifyContent: "start",
			boxSizing: "border-box"
		})), ot = q(() => ({
			width: "100%",
			minWidth: "0",
			height: `${Math.max(80, Number(Ke.value || 0) - Number(Re.value || 0))}px`,
			borderRadius: "12px",
			border: "1px solid rgba(255,255,255,0.22)",
			background: "rgba(192,198,206,0.20)",
			overflow: "hidden",
			boxShadow: "0 6px 18px rgba(0,0,0,0.24)",
			boxSizing: "border-box"
		})), st = q(() => ({
			width: "100%",
			height: `${Math.max(80, Number(ze.value || 0))}px`,
			background: "linear-gradient(90deg, rgba(168,174,182,0.40) 0%, rgba(220,225,232,0.54) 50%, rgba(168,174,182,0.40) 100%)",
			backgroundSize: "220% 100%",
			animation: "mjr-skeleton-shimmer 2.2s ease-in-out infinite"
		})), ct = q(() => ({
			height: "10px",
			margin: "10px 10px 6px",
			borderRadius: "8px",
			width: "72%",
			background: "linear-gradient(90deg, rgba(162,168,176,0.38) 0%, rgba(214,219,226,0.52) 50%, rgba(162,168,176,0.38) 100%)",
			backgroundSize: "220% 100%",
			animation: "mjr-skeleton-shimmer 2.2s ease-in-out infinite"
		})), lt = q(() => ({
			height: "10px",
			margin: "0 10px 10px",
			borderRadius: "8px",
			width: "48%",
			background: "linear-gradient(90deg, rgba(160,166,173,0.34) 0%, rgba(208,214,221,0.48) 50%, rgba(160,166,173,0.34) 100%)",
			backgroundSize: "220% 100%",
			animation: "mjr-skeleton-shimmer 2.2s ease-in-out infinite"
		})), dt = q(() => ({
			display: qe.value ? "block" : "none",
			minHeight: `${Math.max(0, Number(it.value || 0))}px`
		}));
		function ft() {
			let e = Number(j.value?.clientWidth || 0) || Number(r.value?.clientWidth || 0) || 0;
			e > 0 && (i.value = e);
		}
		let pt = null, mt = null, ht = null, gt = !1;
		function _t() {
			let e = String(r.value?.dataset?.mjrScope || "").trim().toLowerCase();
			Se.value !== e && (Se.value = e);
			let t = String(r.value?.dataset?.mjrViewScope || "").trim().toLowerCase();
			ve.value !== t && (ve.value = t);
		}
		function vt() {
			Ht();
			let e = () => {
				Ht(), qt();
			};
			try {
				requestAnimationFrame(e);
			} catch {
				setTimeout(e, 0);
			}
			l && clearTimeout(l), l = setTimeout(() => {
				l = null, e();
			}, 180);
		}
		Qn(() => {
			vt(), window.addEventListener(V.VIEWER_ACTIVE_ASSET_CHANGED, Ne);
		}), sr(r, (e) => {
			try {
				mt?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			if (mt = null, e) {
				_t();
				try {
					mt = new MutationObserver(() => {
						_t();
					}), mt.observe(e, {
						attributes: !0,
						attributeFilter: ["data-mjr-scope", "data-mjr-view-scope"]
					});
				} catch (e) {
					console.debug?.(e), mt = null;
				}
			}
		}, { immediate: !0 }), sr(j, (e, t) => {
			try {
				pt?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			if (e) {
				ft();
				try {
					pt = new ResizeObserver(() => {
						ft();
					}), pt.observe(e);
				} catch (e) {
					console.debug?.(e), pt = null;
				}
			}
		}, { immediate: !0 }), sr(() => Xe.value, async () => {
			Le.value && (await Jn(), St(), Ut());
		}), sr(() => _.assets, async (e) => {
			if (!Array.isArray(e) || e.length === 0) {
				let e = r.value;
				e?._mjrStackMembersCache && e._mjrStackMembersCache.clear();
			}
			await Jn(), St();
		});
		function yt(e, t) {
			let n = String(t?.filename || "").trim().toLowerCase(), r = s.get(e);
			if (r && r !== n) {
				let t = _.renderedFilenameMap.get(r);
				t && (t.delete(e), t.size || _.renderedFilenameMap.delete(r));
			}
			if (!n) {
				s.delete(e);
				return;
			}
			let i = _.renderedFilenameMap.get(n);
			i || (i = /* @__PURE__ */ new Set(), _.renderedFilenameMap.set(n, i)), i.add(e), s.set(e, n);
		}
		function bt(e) {
			if (!e) return;
			let t = s.get(e);
			if (!t) return;
			let n = _.renderedFilenameMap.get(t);
			n && (n.delete(e), n.size || _.renderedFilenameMap.delete(t)), s.delete(e);
		}
		function xt(e) {
			let t = String(e || "").trim().toLowerCase();
			if (!t) return;
			let n = _.renderedFilenameMap.get(t);
			for (let e of n || []) e?.dataset?.mjrDupHidden && delete e.dataset.mjrDupHidden;
		}
		function St() {
			for (let e of _.renderedFilenameMap.keys()) xt(e);
		}
		function Ct(e, t) {
			let i = String(e?.id || "").trim();
			if (!i) return;
			if (!t) {
				let e = _.cardElements.get(i), t = e ? s.get(e) : "";
				bt(e), _.cardElements.delete(i), xt(t);
				return;
			}
			let a = t?.$el ?? t;
			if (a instanceof HTMLElement) {
				_.cardElements.set(i, a), a._mjrIsVue = !0, a._mjrAsset = e, a._mjrReactiveAsset = e, a.dataset.mjrKind = String(e?.kind || ""), yt(a, e), xt(String(e?.filename || "").trim().toLowerCase());
				try {
					n.onCardRendered?.(a, e, r.value);
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		let wt = /* @__PURE__ */ new Map();
		function Et(e) {
			let t = String(e?.id ?? "").trim();
			if (!t) return (t) => Ct(e, t);
			let n = wt.get(t);
			return n || (n = {
				asset: e,
				fn: null
			}, n.fn = (e) => {
				Ct(n.asset, e), e || wt.delete(t);
			}, wt.set(t, n)), n.asset = e, n.fn;
		}
		function Dt(e, t) {
			try {
				let n = e?.closest?.("a, button, input, textarea, select, label");
				return !!(n && t?.contains?.(n));
			} catch {
				return !1;
			}
		}
		let Ot = {
			assetId: "",
			at: 0
		};
		function kt(e, t) {
			let n = String(t?.id || "").trim();
			if (!n) return;
			if (e?.type === "click" && Number(e?.detail || 0) > 0) {
				let e = Date.now() - Number(Ot.at || 0);
				if (Ot.assetId === n && e >= 0 && e < 500) {
					Ot.assetId = "", Ot.at = 0;
					return;
				}
			}
			if (Dt(e?.target, e?.currentTarget)) return;
			let r = Array.isArray(_.assets) ? _.assets : [], i = r.findIndex((e) => String(e?.id || "") === n), a = Array.isArray(_.selectedIds) ? _.selectedIds.slice() : [];
			if (e?.shiftKey && i >= 0) {
				let e = String(_.selectionAnchorId || _.activeId || n).trim(), t = r.findIndex((t) => String(t?.id || "") === e), a = t >= 0 ? t : i, o = Math.min(a, i), s = Math.max(a, i), c = r.slice(o, s + 1).map((e) => String(e?.id || "")).filter(Boolean);
				w(c, n);
			} else if (e?.ctrlKey || e?.metaKey) {
				let e = new Set(a.map(String));
				e.has(n) ? e.delete(n) : e.add(n);
				let t = Array.from(e);
				w(t, e.has(n) ? n : t[0] || "");
			} else {
				w([n], n);
				try {
					_.cardElements.get(n)?.focus?.({ preventScroll: !0 });
				} catch (e) {
					console.debug?.(e);
				}
				se() && oe(t) && h().then((e) => e?.floatingViewerManager?.isGraphModeVisible?.() ? Nt(t) : null).catch((e) => console.debug?.(e));
			}
		}
		function At(e, t) {
			if (Number(e?.button ?? 0) !== 0) return;
			let n = String(t?.id || "").trim();
			if (!n) return;
			let r = Array.isArray(_.selectedIds) ? _.selectedIds.map(String).filter(Boolean) : [];
			r.includes(n) && r.length > 1 && !e?.ctrlKey && !e?.metaKey && !e?.shiftKey ? (Ot.assetId = n, Ot.at = Date.now()) : (Ot.assetId = n, Ot.at = Date.now(), kt(e, t));
		}
		async function jt(e) {
			let t = (Array.isArray(_.assets) ? _.assets : []).filter((e) => !ae(e)), n = t.findIndex((t) => String(t?.id || "") === String(e?.id || ""));
			if (!t.length || n < 0) return;
			let { requestViewerOpen: r } = await m();
			r({
				assets: t,
				index: n
			});
		}
		function Mt(e, t = null) {
			let n = String(e?.id || "").trim();
			if (!n) return;
			let r = _.cardElements.get(n);
			if (r instanceof HTMLElement) try {
				let e = r.getBoundingClientRect(), n = Number(t?.clientX || t?.pageX || e.right - 8) || 0, i = Number(t?.clientY || t?.pageY || e.top + 10) || 0, a = new MouseEvent("contextmenu", {
					bubbles: !0,
					cancelable: !0,
					button: 2,
					clientX: n,
					clientY: i
				});
				r.dispatchEvent(a);
			} catch (e) {
				console.debug?.(e);
			}
		}
		async function Nt(e, { select: t = !1 } = {}) {
			try {
				let n = String(e?.id || "").trim();
				t && n && w([n], n);
				let r = String(e?.filepath || e?.path || e?.full_path || "").trim(), i = e;
				if (r) try {
					let t = await pe(r, { timeoutMs: 25e3 }), n = t?.data?.workflow || t?.workflow || null, a = t?.data?.prompt || t?.prompt || null;
					(n || a) && (i = {
						...e,
						workflow: n || e?.workflow,
						prompt: a || e?.prompt,
						metadata_raw: {
							...e?.metadata_raw && typeof e.metadata_raw == "object" ? e.metadata_raw : {},
							...n ? { workflow: n } : {},
							...a ? { prompt: a } : {}
						}
					});
				} catch (e) {
					console.debug?.(e);
				}
				let { floatingViewerManager: a } = await h();
				await a.openAssets({
					assets: [i],
					index: 0,
					mode: "graph"
				});
			} catch (e) {
				console.debug?.(e), je();
			}
		}
		async function Pt(e, t) {
			let n = String(e?.type || "").trim().toLowerCase();
			if (n && String(t?.kind || "").toLowerCase() === "workflow") {
				if (n === "load") await Ft(t);
				else if (n === "inspect") await Nt(t, { select: !0 });
				else if (n === "favorite") {
					let e = !!t.favorite, n = !e;
					try {
						t.favorite = n;
						let e = String(t?.filepath || t?.path || t?.full_path || "").trim();
						if (!e) throw Error("Missing workflow filepath");
						let i = await rt({
							filepath: e,
							favorite: n
						}, { timeoutMs: 12e3 });
						if (!i?.ok) throw Error(String(i?.error || "Failed to save workflow favorite"));
						r.value?.dispatchEvent?.(new CustomEvent("mjr:workflow-favorite-changed", {
							bubbles: !0,
							detail: {
								asset: t,
								favorite: n
							}
						}));
					} catch (n) {
						console.debug?.(n), t.favorite = e, A(L("toast.workflowFavoriteFailed", "Failed to update workflow favorite."), "error");
					}
				} else n === "menu" && Mt(t, e?.event || null);
			}
		}
		async function Ft(e) {
			let t = String(e?.filepath || e?.path || e?.full_path || "").trim();
			if (!t) {
				A(L("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let n = O();
			if (We(n) === !0 && !await Tt(L("dialog.workflowLoadReplaceDirty", "Current canvas has unsaved changes. Replace it with this workflow?"), L("tab.workflow", "Workflow"))) return;
			let r = await pe(t, { timeoutMs: 3e4 }), i = r?.data?.workflow || r?.workflow || null;
			if (!r?.ok || !i || typeof i != "object") A(r?.error || L("toast.workflowLoadFailed", "Failed to load workflow."), "error");
			else if (!d(i, n).ok) A(L("toast.workflowImportUnavailable", "ComfyUI workflow import is unavailable in this frontend."), "error");
			else {
				try {
					await ee({ filepath: t }, { timeoutMs: 1e4 });
				} catch (e) {
					console.debug?.(e);
				}
				A(L("toast.workflowLoaded", "Workflow loaded"), "success", 1800);
			}
		}
		function It(e) {
			try {
				if (typeof n.onCardDblclick == "function") {
					n.onCardDblclick({
						asset: e,
						assets: Array.isArray(_.assets) ? _.assets : [],
						gridContainer: r.value
					});
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			if (ae(e)) try {
				r.value?.dispatchEvent?.(new CustomEvent("mjr:open-folder-asset", {
					bubbles: !0,
					detail: { asset: e }
				}));
			} catch (e) {
				console.debug?.(e);
			}
			else String(e?.kind || "").toLowerCase() === "workflow" ? Ft(e) : jt(e);
		}
		async function Lt({ asset: e, folderPath: t }) {
			let n = String(e?.filepath || "").trim();
			if (n && t) try {
				let e = await Te({
					op: "move_file",
					path: n,
					destination: t
				});
				e?.ok ? (A("Moved to folder", "success"), F.reload()) : A(e?.error || "Failed to move file", "error");
			} catch (e) {
				A(e?.message || "Failed to move file", "error");
			}
		}
		let Rt = null, zt = null, Bt = 0, Vt = "";
		function Ht() {
			ft();
			try {
				Ze.value?.measure?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function Ut() {
			if (!c) try {
				c = requestAnimationFrame(() => {
					c = 0;
					try {
						Ze.value?.measure?.();
					} catch (e) {
						console.debug?.(e);
					}
				});
			} catch (e) {
				console.debug?.(e), c = 0;
				try {
					Ze.value?.measure?.();
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function Wt() {
			Ht(), requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					Ht(), qt();
				});
			}), setTimeout(() => {
				Ht(), qt();
			}, 150);
		}
		function Gt(e) {
			if (!e || !n.virtualize) return () => {};
			let t = !1;
			try {
				requestAnimationFrame(() => {
					t || qt();
				});
			} catch {
				setTimeout(() => {
					t || qt();
				}, 0);
			}
			return () => {
				t = !0;
			};
		}
		sr(j, (e) => {
			try {
				Rt?.();
			} catch (e) {
				console.debug?.(e);
			}
			Rt = Gt(e);
		}, { immediate: !0 });
		function Kt(e) {
			let t = Number(e?.clientHeight || 0) || 0;
			if (t > 0) return t;
			let n = Number(r.value?.clientHeight || 0) || 0;
			if (n > 0) return n;
			try {
				return Math.max(0, Math.floor(Number(window?.innerHeight || 0) * .7));
			} catch {
				return 0;
			}
		}
		async function qt() {
			if (!n.virtualize || !Le.value || _.loading || _.done) return;
			let e = j.value;
			if (!e) return;
			let t = Array.isArray(_.assets) ? _.assets.length : 0, r = `${t}::${Ie.value}`;
			if (!zt && !(r === Vt && Date.now() - Bt < 500) && (await Jn(), (Number(e.scrollHeight || 0) || 0) <= Kt(e) + 40)) {
				let e = t;
				zt = Promise.resolve(F.loadNextPage()).catch((e) => console.debug?.(e)).finally(() => {
					let t = Array.isArray(_.assets) ? _.assets.length : 0;
					Bt = Date.now(), Vt = t === e ? r : "", zt = null, setTimeout(() => {
						qt();
					}, 0);
				});
			}
		}
		sr(() => `${Array.isArray(_.assets) ? _.assets.length : 0}::${Ie.value}::${_.loading}::${_.done}`, () => {
			qt();
		}, { flush: "post" });
		function Jt(e) {
			if (e && n.virtualize) {
				if (He.value) try {
					Ze.value.measureElement(e);
				} catch (e) {
					console.debug?.(e);
				}
				else if (o.value === null) try {
					let t = Math.round(Number(e.getBoundingClientRect?.().height || 0));
					t > 40 && (o.value = t, Ut());
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		let Yt = q(() => {
			let e = `${ze.value}px`;
			return {
				width: e,
				flex: `0 0 ${e}`,
				minWidth: e
			};
		});
		function Xt(e = null, t = 0) {
			let n = Number(e?.itemWidths?.[t] || 0), r = Number(e?.thumbHeight || 0);
			if (!n && r <= 0) return Yt.value;
			let i = n || ze.value, a = {
				width: `${i}px`,
				flex: `0 0 ${i}px`,
				minWidth: `${i}px`
			};
			return r > 0 && (a["--mjr-thumb-h"] = `${r}px`), a;
		}
		function Zt(e) {
			return $e.value.get(e) || null;
		}
		function Qt(e) {
			let t = Zt(e);
			return {
				position: "absolute",
				left: "0",
				top: "0",
				transform: `translateY(${Number(t?.start || 0)}px)`,
				width: "100%",
				display: "flex",
				gap: `${Re.value}px`,
				paddingBottom: `${Re.value}px`,
				boxSizing: "border-box"
			};
		}
		let $t = q(() => ({
			display: "flex",
			gap: `${Re.value}px`,
			paddingBottom: `${Re.value}px`,
			boxSizing: "border-box"
		}));
		function en() {
			a.value += 1, n.applyDefaultSettingsClasses && r.value && ci(r.value);
		}
		return sr(() => n.applyDefaultSettingsClasses, () => {
			r.value && n.applyDefaultSettingsClasses && ci(r.value);
		}, { immediate: !0 }), or(() => {
			try {
				window.removeEventListener(V.VIEWER_ACTIVE_ASSET_CHANGED, Ne);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r.value?._mjrPrimaryPointerSelectionUnbind?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r.value && (r.value._mjrPrimaryPointerSelectionUnbind = null, r.value._mjrSelectionManagedByVue = !1);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				pt?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				mt?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				Rt?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				c && cancelAnimationFrame(c);
			} catch (e) {
				console.debug?.(e);
			}
			c = 0, l &&= (clearTimeout(l), null);
			try {
				F.dispose();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				ht?.();
			} catch (e) {
				console.debug?.(e);
			}
			ht = null;
			try {
				window.removeEventListener("mjr-settings-changed", en), gt = !1;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.removeEventListener("mjr:keepalive-attached", Wt);
			} catch (e) {
				console.debug?.(e);
			}
		}), sr(r, (e) => {
			e && (gt ||= (window.addEventListener("mjr-settings-changed", en), window.addEventListener("mjr:keepalive-attached", Wt), !0));
		}, { immediate: !0 }), t({
			get gridContainer() {
				return r.value;
			},
			get assets() {
				return Array.isArray(_.assets) ? _.assets : [];
			},
			loadAssets(...e) {
				return F.loadAssets(...e);
			},
			loadAssetsFromList(...e) {
				return F.loadAssetsFromList(...e);
			},
			loadNextPage(...e) {
				return F.loadNextPage(...e);
			},
			appendNextPage(...e) {
				return F.appendNextPage(...e);
			},
			refreshHead(...e) {
				return F.refreshHead(...e);
			},
			upsertRealtime(...e) {
				return F.upsertRealtime(...e);
			},
			prepareGridForScopeSwitch(...e) {
				return F.prepareGridForScopeSwitch(...e);
			},
			refreshGrid(...e) {
				return F.refreshGrid(...e);
			},
			removeAssets(...e) {
				return F.removeAssets(...e);
			},
			upsertAsset(...e) {
				return F.upsertAsset(...e);
			},
			getCanonicalState(...e) {
				return F.getCanonicalState(...e);
			},
			getDebugSnapshot(...e) {
				return F.getDebugSnapshot(...e);
			},
			captureAnchor(...e) {
				return F.captureAnchor(...e);
			},
			restoreAnchor(...e) {
				return F.restoreAnchor(...e);
			},
			hydrateFromSnapshot(...e) {
				return F.hydrateFromSnapshot(...e);
			},
			dispose() {
				return F.dispose();
			}
		}), (t, n) => (J(), X("div", {
			ref_key: "gridContainerRef",
			ref: r,
			class: Z(["mjr-grid", { "mjr-grid--justified": Ve.value }]),
			"data-mjr-layout": Ve.value ? "justified" : "grid",
			tabindex: "0",
			role: "grid",
			style: {
				position: "relative",
				"min-height": "100%"
			}
		}, [
			Q(_).loading && !Q(_).assets.length ? (J(), X("div", Hd, [U("div", Ud, [U("div", {
				class: "mjr-grid-skeleton-layout",
				style: pr(at.value)
			}, [(J(!0), X(H, null, er(nt.value, (e) => (J(), X("div", {
				key: `sk-${e}`,
				class: "mjr-grid-skeleton-card",
				style: pr(ot.value)
			}, [U("div", {
				class: "mjr-grid-skeleton-thumb mjr-grid-skeleton-shimmer",
				style: pr(st.value)
			}, null, 4), U("div", { style: pr(dt.value) }, [U("div", {
				class: "mjr-grid-skeleton-line mjr-grid-skeleton-line--title mjr-grid-skeleton-shimmer",
				style: pr(ct.value)
			}, null, 4), U("div", {
				class: "mjr-grid-skeleton-line mjr-grid-skeleton-line--meta mjr-grid-skeleton-shimmer",
				style: pr(lt.value)
			}, null, 4)], 4)], 4))), 128))], 4), U("div", Wd, Y(Q(_).loadingMessage || "Loading assets..."), 1)])])) : G("", !0),
			Q(_).statusMessage && !Q(_).assets.length && !Q(_).loading ? (J(), X("div", {
				key: 1,
				class: "mjr-grid-message",
				style: pr({
					position: "absolute",
					inset: "0",
					zIndex: 3,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					padding: "16px",
					textAlign: "center",
					pointerEvents: "none",
					fontSize: "14px",
					lineHeight: "1.4",
					color: Q(_).statusError ? "var(--error-text, #f44336)" : "var(--muted-text, #bdbdbd)",
					background: "rgba(0, 0, 0, 0.35)"
				})
			}, Y(Q(_).statusMessage), 5)) : G("", !0),
			e.virtualize ? (J(), X("div", {
				key: 2,
				style: pr({
					height: `${Q(Qe)}px`,
					position: "relative",
					width: "100%",
					gridColumn: "1 / -1"
				})
			}, [(J(!0), X(H, null, er(Q(z), (e) => (J(), X("div", {
				key: e.key,
				ref_for: !0,
				ref: Jt,
				"data-index": e.index,
				style: pr(Qt(e.index))
			}, [e.kind === "header" ? (J(), X("button", {
				key: 0,
				type: "button",
				class: Z(["mjr-grid-group-separator", Oe(e)]),
				"aria-expanded": Ee(e.groupKey) ? "false" : "true",
				title: `${Ee(e.groupKey) ? "Open" : "Close"} group`,
				onClick: (t) => De(e.groupKey)
			}, [U("span", qd, [U("i", { class: Z(["pi", Ee(e.groupKey) ? "pi-chevron-down" : "pi-chevron-up"]) }, null, 2)]), U("span", Jd, Y(e.title), 1)], 10, Kd)) : e.items.length ? (J(!0), X(H, { key: 1 }, er(e.items, (t, n) => (J(), X(H, { key: String(t.id) }, [ae(t) ? (J(), Yn(Bc, {
				key: 0,
				ref_for: !0,
				ref: Et(t),
				asset: t,
				selected: ie(t),
				style: pr(Xt(e, n)),
				onMousedown: ir((e) => At(e, t), ["left"]),
				onClick: (e) => kt(e, t),
				onDblclick: ir((e) => It(t), ["stop"]),
				onDropAsset: Lt
			}, null, 8, [
				"asset",
				"selected",
				"style",
				"onMousedown",
				"onClick",
				"onDblclick"
			])) : (J(), X("div", {
				key: 1,
				ref_for: !0,
				ref: Et(t),
				class: Z(["mjr-asset-card mjr-card", {
					"is-selected": ie(t),
					"mjr-live-placeholder": he(t)
				}]),
				role: "button",
				tabindex: "0",
				draggable: "true",
				style: pr(Xt(e, n)),
				"data-mjr-asset-id": String(t.id ?? ""),
				"data-mjr-filename-key": String(t.filename || "").toLowerCase(),
				"data-mjr-ext": ne(t),
				"data-mjr-stem": re(t),
				"data-mjr-kind": String(t.kind || ""),
				"data-mjr-live-placeholder": he(t) ? "true" : void 0,
				"data-mjr-stacked": me(t) ? "true" : void 0,
				"data-mjr-stack-count": me(t) ? String(t.stack_asset_count || 0) : void 0,
				"data-mjr-dup-stacked": t._mjrDupStack ? "true" : void 0,
				"data-mjr-dup-count": t._mjrDupStack ? String(t._mjrDupCount || 0) : void 0,
				"aria-label": `Asset ${t.filename || ""}`,
				"aria-selected": ie(t) ? "true" : "false",
				onMousedown: ir((e) => At(e, t), ["left"]),
				onClick: (e) => kt(e, t),
				onDblclick: ir((e) => It(t), ["stop"])
			}, [W(Ic, {
				asset: t,
				onWorkflowAction: (e) => Pt(e, t)
			}, null, 8, ["asset", "onWorkflowAction"])], 46, Yd))], 64))), 128)) : G("", !0)], 12, Gd))), 128))], 4)) : (J(), X("div", Xd, [(J(!0), X(H, null, er(Je.value, (e) => (J(), X("div", {
				key: `${e.kind || "assets"}-${e.groupKey || ""}-${e.index ?? ""}`,
				style: pr($t.value)
			}, [e.kind === "header" ? (J(), X("button", {
				key: 0,
				type: "button",
				class: Z(["mjr-grid-group-separator", Oe(e)]),
				"aria-expanded": Ee(e.groupKey) ? "false" : "true",
				title: `${Ee(e.groupKey) ? "Open" : "Close"} group`,
				onClick: (t) => De(e.groupKey)
			}, [U("span", Qd, [U("i", { class: Z(["pi", Ee(e.groupKey) ? "pi-chevron-down" : "pi-chevron-up"]) }, null, 2)]), U("span", $d, Y(e.title), 1)], 10, Zd)) : (J(!0), X(H, { key: 1 }, er(e.items, (t, n) => (J(), X(H, { key: String(t.id) }, [ae(t) ? (J(), Yn(Bc, {
				key: 0,
				ref_for: !0,
				ref: Et(t),
				asset: t,
				selected: ie(t),
				style: pr(Xt(e, n)),
				onMousedown: ir((e) => At(e, t), ["left"]),
				onClick: (e) => kt(e, t),
				onDblclick: ir((e) => It(t), ["stop"]),
				onDropAsset: Lt
			}, null, 8, [
				"asset",
				"selected",
				"style",
				"onMousedown",
				"onClick",
				"onDblclick"
			])) : (J(), X("div", {
				key: 1,
				ref_for: !0,
				ref: Et(t),
				class: Z(["mjr-asset-card mjr-card", {
					"is-selected": ie(t),
					"mjr-live-placeholder": he(t)
				}]),
				role: "button",
				tabindex: "0",
				draggable: "true",
				style: pr(Xt(e, n)),
				"data-mjr-asset-id": String(t.id ?? ""),
				"data-mjr-filename-key": String(t.filename || "").toLowerCase(),
				"data-mjr-ext": ne(t),
				"data-mjr-stem": re(t),
				"data-mjr-kind": String(t.kind || ""),
				"data-mjr-live-placeholder": he(t) ? "true" : void 0,
				"data-mjr-stacked": me(t) ? "true" : void 0,
				"data-mjr-stack-count": me(t) ? String(t.stack_asset_count || 0) : void 0,
				"data-mjr-dup-stacked": t._mjrDupStack ? "true" : void 0,
				"data-mjr-dup-count": t._mjrDupStack ? String(t._mjrDupCount || 0) : void 0,
				"aria-label": `Asset ${t.filename || ""}`,
				"aria-selected": ie(t) ? "true" : "false",
				onMousedown: ir((e) => At(e, t), ["left"]),
				onClick: (e) => kt(e, t),
				onDblclick: ir((e) => It(t), ["stop"])
			}, [W(Ic, {
				asset: t,
				onWorkflowAction: (e) => Pt(e, t)
			}, null, 8, ["asset", "onWorkflowAction"])], 46, ef))], 64))), 128))], 4))), 128))])),
			U("div", {
				ref_key: "infiniteSentinelRef",
				ref: te,
				"aria-hidden": "true",
				style: {
					height: "1px",
					width: "100%",
					"pointer-events": "none",
					"grid-column": "1 / -1"
				}
			}, null, 512)
		], 10, Vd));
	}
}), rf = 240, af = 120, of = 80, sf = null, cf = null;
function lf() {
	return sf ||= import("./chunks/viewerOpenRequest-DXmC9c73.mjs").then((e) => e.n), sf;
}
function uf() {
	return cf ||= import("./chunks/floatingViewerManager-DncHDPVx.mjs").then((e) => e.n), cf;
}
function df(e) {
	let t = document.createElement("button");
	t.type = "button", t.className = "mjr-asset-card mjr-card mjr-feed-group-member-card", t.style.cssText = "display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;min-height:110px;padding:8px;border:1px solid var(--mjr-border,#444);border-radius:8px;background:var(--mjr-surface,#202020);color:inherit;text-align:left;overflow:hidden;";
	try {
		t.dataset.mjrAssetId = String(e?.id || "");
	} catch (e) {
		console.debug?.(e);
	}
	let n = document.createElement("div");
	return n.className = "mjr-feed-group-member-name", n.style.cssText = "font-size:11px;font-weight:600;line-height:1.3;word-break:break-word;", n.textContent = String(e?.filename || "Asset"), t.appendChild(n), t;
}
function ff(e) {
	try {
		if (typeof e?._mjrGetRenderedCards == "function") {
			let t = e._mjrGetRenderedCards();
			if (Array.isArray(t)) return t;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		return Array.from(e?.querySelectorAll?.(".mjr-asset-card") || []);
	} catch (e) {
		return console.debug?.(e), [];
	}
}
function pf(e, t, n = "") {
	let r = Array.isArray(t) ? t.map(String).filter(Boolean) : [];
	return dt(e, r, { activeId: n || r[0] || "" }, ff);
}
function mf(e) {
	let t = e?.grid;
	if (!t) return;
	let n = (e) => {
		if (e.defaultPrevented) return;
		let n = e.target?.closest?.(".mjr-asset-card");
		if (!n || !t.contains(n)) return;
		let r = e.target?.closest?.("a, button, input, textarea, select, label");
		if (r && r !== n && n.contains(r)) return;
		let i = String(n.dataset?.mjrAssetId || "").trim();
		if (!i) return;
		try {
			window.__MJR_LAST_SELECTION_GRID__ = t;
		} catch (e) {
			console.debug?.(e);
		}
		let a = ff(t), o = a.indexOf(n), s = yt(t);
		if (e.shiftKey && o >= 0) {
			let n = Number.isFinite(Number(t._mjrLastSelectedIndex)) ? Number(t._mjrLastSelectedIndex) : o, r = Math.min(n, o), s = Math.max(n, o), c = a.slice(r, s + 1).map((e) => String(e?.dataset?.mjrAssetId || "").trim()).filter(Boolean);
			pf(t, c, i), t._mjrLastSelectedIndex = o, e.preventDefault(), e.stopPropagation();
		} else if (e.ctrlKey || e.metaKey) {
			s.has(i) ? s.delete(i) : s.add(i);
			let n = Array.from(s);
			pf(t, n, s.has(i) ? i : n[0] || ""), o >= 0 && (t._mjrLastSelectedIndex = o), e.preventDefault(), e.stopPropagation();
		} else {
			pf(t, [i], i), o >= 0 && (t._mjrLastSelectedIndex = o);
			try {
				n.focus?.({ preventScroll: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			e.preventDefault(), e.stopPropagation();
		}
	};
	t.addEventListener("click", n, !0), e._disposeSelection = () => {
		try {
			t.removeEventListener("click", n, !0);
		} catch (e) {
			console.debug?.(e);
		}
	};
}
var hf = {
	hosts: /* @__PURE__ */ new Set(),
	pendingAssets: /* @__PURE__ */ new Map()
};
function gf(e) {
	if (!B.EXECUTION_GROUPING_ENABLED) return jf(e);
	let t = String(e?.stack_id || "").trim();
	if (t) return `stack:${t}`;
	let n = String(e?.job_id || "").trim();
	return n ? `job:${n}` : jf(e);
}
function _f(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of Array.isArray(e) ? e : []) {
		let e = Nf(n);
		if (!e) continue;
		let r = gf(e), i = t.get(r);
		i || (i = {
			key: r,
			members: []
		}, t.set(r, i)), i.members.push(e);
	}
	let n = [];
	for (let e of t.values()) {
		e.members.sort((e, t) => {
			let n = Number(e?.mtime || e?.created_at || 0) || 0;
			return (Number(t?.mtime || t?.created_at || 0) || 0) - n;
		});
		let t = e.members[0];
		n.push({
			...t,
			_mjrFeedGroupKey: e.key,
			_mjrFeedGroupCount: e.members.length,
			_mjrFeedGroupAssets: e.members.slice()
		});
	}
	return n.sort((e, t) => {
		let n = Number(e?.mtime || e?.created_at || 0) || 0;
		return (Number(t?.mtime || t?.created_at || 0) || 0) - n;
	}), n;
}
function vf(e) {
	return Array.from(e?.assetsByKey?.values?.() || []);
}
function yf(e) {
	return String(e ?? "").trim().toLowerCase();
}
function bf(e) {
	return e?._mjrLivePlaceholder === !0 || e?.is_live_placeholder === !0 || String(e?.id || "").trim().toLowerCase().startsWith("live:");
}
function xf(e) {
	if (!e || typeof e != "object") return e;
	try {
		delete e._mjrLivePlaceholder, delete e._mjrLiveStatus, delete e._mjrLiveLabel, delete e.is_live_placeholder;
	} catch (e) {
		console.debug?.(e);
	}
	return e;
}
function Sf(e) {
	if (!e || typeof e != "object") return "";
	let t = yf(e?.type || e?.source || "output"), n = yf(e?.root_id || e?.custom_root_id || ""), r = yf(e?.subfolder || ""), i = yf(e?.filename || "");
	if (i) return `${t}|${n}|${r}|${i}`;
	let a = yf(e?.filepath || e?.path || e?.fullpath || e?.full_path || "");
	return a ? `${t}|${n}|path|${a}` : "";
}
function Cf(e, t) {
	let n = Nf(t);
	if (!e || typeof e.set != "function" || !n) return null;
	let r = jf(n), i = Sf(n), a = "";
	if (i) {
		for (let [t, n] of e.entries()) if (Sf(n) === i) {
			a = t;
			break;
		}
	}
	let o = a ? e.get(a) : null, s = o ? {
		...o,
		...n
	} : n;
	return bf(n) || xf(s), a && a !== r && e.delete(a), e.set(r, s), s;
}
function wf(e, t) {
	return e ? (e.assetsByKey ||= /* @__PURE__ */ new Map(), Cf(e.assetsByKey, t)) : null;
}
function Tf(e) {
	e?.grid && e.loaded && (e._renderTimer ||= setTimeout(() => {
		e._renderTimer = null, Af(e);
	}, of));
}
function Ef(e, t, n = 0) {
	let r = Array.isArray(t?._mjrFeedGroupAssets) ? t._mjrFeedGroupAssets.filter(Boolean) : [t].filter(Boolean);
	if (!r.length) return;
	let i = Math.max(0, Math.min(n, r.length - 1)), a = r[i] || null, o = String(a?.id || "").trim();
	if (e?.grid && o) {
		try {
			window.__MJR_LAST_SELECTION_GRID__ = e.grid;
		} catch (e) {
			console.debug?.(e);
		}
		pf(e.grid, [o], o);
	}
	lf().then((e) => e.requestViewerOpen({
		assets: r,
		index: i
	})).catch((e) => console.debug?.(e));
}
function Df(e, t) {
	let n = document.createElement("div");
	n.className = "mjr-popover mjr-feed-group-popover", n.style.cssText = "display:none; width:min(440px, 92vw); padding:10px;";
	let r = document.createElement("div");
	r.className = "mjr-feed-group-popover-title", r.textContent = L("bottomFeed.groupTitle", "Generation group"), r.style.cssText = "font-size:12px; font-weight:700; opacity:0.92; margin-bottom:8px;", n.appendChild(r);
	let i = document.createElement("div");
	i.className = "mjr-feed-group-popover-grid", i.style.cssText = "display:grid; grid-template-columns:repeat(auto-fill, minmax(110px, 1fr)); gap:8px; max-height:360px; overflow-y:auto; overscroll-behavior:contain;";
	let a = Array.isArray(t?._mjrFeedGroupAssets) ? t._mjrFeedGroupAssets : [];
	for (let r = 0; r < a.length; r += 1) {
		let o = a[r], s = df(o);
		s.classList.add("mjr-feed-group-member-card"), r === 0 && s.classList.add("mjr-feed-group-member-card--cover"), s.addEventListener("click", (i) => {
			i.preventDefault(), i.stopPropagation(), e.popoverManager?.close?.(n), Ef(e, t, r);
		}), i.appendChild(s);
	}
	return n.appendChild(i), e.root.appendChild(n), n;
}
function Of(e, t, n) {
	if (!t || !n) return;
	let r = Number(n?._mjrFeedGroupCount || 0) || 0;
	if (r <= 1 || (t.dataset.mjrFeedGrouped = "true", t.dataset.mjrFeedGroupCount = String(r), t.dataset.mjrStacked = "true", t.dataset.mjrStackCount = String(r), t.querySelector(".mjr-feed-group-button"))) return;
	let i = document.createElement("button");
	i.type = "button", i.className = "mjr-feed-group-button", i.title = L("bottomFeed.groupOpen", "Show other assets from this generation"), i.setAttribute("aria-label", `${r} assets`);
	let a = document.createElement("span");
	a.className = "mjr-feed-group-button-icon pi pi-clone", i.appendChild(a);
	let o = document.createElement("span");
	o.className = "mjr-feed-group-button-count", o.textContent = String(r), i.appendChild(o), i.style.cssText = "position:absolute; top:34px; right:6px; z-index:11;", Ao(i);
	let s = null;
	i.addEventListener("click", (t) => {
		t.preventDefault(), t.stopPropagation(), s && s.isConnected || (s = Df(e, n)), e.popoverManager?.toggle?.(s, i);
	}), t.appendChild(i);
}
function kf(e, t) {
	let n = new Map((Array.isArray(t) ? t : []).map((e) => [String(e?.id || "").trim(), e]).filter(([e]) => !!e));
	for (let t of ff(e?.grid)) {
		let r = String(t?.dataset?.mjrAssetId || "").trim(), i = n.get(r);
		i && Of(e, t, i);
	}
}
async function Af(e) {
	if (!e?.grid) return;
	try {
		e.popoverManager?.closeAll?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let t = e.root?.querySelectorAll?.(".mjr-feed-group-popover") || [];
		for (let e of t) e.remove?.();
	} catch (e) {
		console.debug?.(e);
	}
	let t = _f(vf(e)), n = await pi(e.grid, t, {
		title: L("bottomFeed.title", "Generated Feed"),
		reset: !0
	});
	kf(e, t), Number(n?.count || 0) <= 0 ? (e.empty.textContent = L("bottomFeed.empty", "No generated assets yet."), e.empty.style.display = "") : e.empty.style.display = "none";
}
function jf(e) {
	let t = String(e?.id || "").trim();
	if (t) return `id:${t}`;
	let n = String(e?.filename || "").trim(), r = String(e?.subfolder || "").trim();
	return `file:${String(e?.source || e?.type || "").trim()}:${r}:${n}`;
}
function Mf(e) {
	let t = String(e || "").split(".").pop()?.toUpperCase() ?? "", n = /* @__PURE__ */ new Set([
		"MP4",
		"WEBM",
		"MOV",
		"AVI",
		"MKV"
	]), r = /* @__PURE__ */ new Set([
		"MP3",
		"WAV",
		"OGG",
		"FLAC",
		"AAC",
		"M4A"
	]), i = /* @__PURE__ */ new Set([
		"OBJ",
		"FBX",
		"GLB",
		"GLTF",
		"STL",
		"PLY",
		"SPLAT",
		"KSPLAT",
		"SPZ"
	]);
	return n.has(t) ? "video" : r.has(t) ? "audio" : i.has(t) ? "model3d" : "image";
}
function Nf(e) {
	if (!e || typeof e != "object") return null;
	let t = { ...e };
	return !t.type && t.source && (t.type = t.source), !t.source && t.type && (t.source = t.type), t.kind ||= Mf(t.ext || t.filename || ""), t;
}
function Pf(e) {
	let t = Nf(e);
	if (!t) return null;
	let n = jf(t);
	if (!n) return null;
	let r = Sf(t), i = null;
	if (r) for (let [e, t] of hf.pendingAssets.entries()) e !== n && Sf(t) === r && (i = t, hf.pendingAssets.delete(e));
	let a = hf.pendingAssets.get(n) || i || null, o = a ? {
		...a,
		...t
	} : t;
	if (bf(t) || xf(o), hf.pendingAssets.set(n, o), hf.pendingAssets.size > 64) {
		let e = hf.pendingAssets.keys().next().value;
		e && hf.pendingAssets.delete(e);
	}
	return o;
}
function Ff() {
	return Array.from(hf.pendingAssets.values());
}
async function If(e) {
	if (e?.grid) {
		e.empty.style.display = "none", e.empty.textContent = L("bottomFeed.loading", "Loading recent assets...");
		try {
			e.assetsByKey = /* @__PURE__ */ new Map();
			let t = [], n = 0;
			for (; n < rf;) {
				let r = ve({
					q: "*",
					limit: Math.min(af, rf - n),
					offset: n,
					scope: "output",
					sort: "mtime_desc",
					includeTotal: n === 0
				}), i = await I(r, { timeoutMs: 3e4 });
				if (!i?.ok) throw Error(String(i?.error || "Failed to load feed assets"));
				let a = Array.isArray(i?.data?.assets) ? i.data.assets : [];
				if (!a.length) break;
				for (let n of a) {
					let r = wf(e, n);
					r && t.push(r);
				}
				if (a.length < af) break;
				n += a.length;
			}
			for (let t of Ff()) wf(e, t);
			hf.pendingAssets.clear();
			let r = _f(vf(e)), i = await pi(e.grid, r, {
				title: L("bottomFeed.title", "Generated Feed"),
				reset: !0
			});
			kf(e, r), Number(i?.count || 0) <= 0 ? (e.empty.textContent = L("bottomFeed.empty", "No generated assets yet."), e.empty.style.display = "") : e.empty.style.display = "none";
		} catch (t) {
			console.debug?.(t), e.empty.textContent = L("bottomFeed.loadFailed", "Failed to load generated assets."), e.empty.style.display = "";
		} finally {
			e.loaded = !0;
		}
	}
}
async function Lf() {
	for (let e of Array.from(hf.hosts)) try {
		await If(e);
	} catch (e) {
		console.debug?.(e);
	}
}
function Rf() {
	Lf();
}
function zf(e) {
	let t = document.createElement("div");
	t.textContent = L("bottomFeed.loading", "Loading recent assets..."), t.style.cssText = "font-size:11px; opacity:0.65; padding:4px 2px 8px 2px;", e.root.appendChild(t), e.empty = t;
}
function Bf(e) {
	if (!e) return;
	let t = [
		e,
		e.parentElement,
		e.parentElement?.parentElement
	];
	for (let e of t) if (e && e instanceof HTMLElement) try {
		e.style.minHeight = "0";
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.style.height = "100%", e.style.minHeight = "0", e.style.overflow = "hidden", e.style.display = "flex", e.style.flexDirection = "column";
	} catch (e) {
		console.debug?.(e);
	}
}
function Vf(e) {
	if (!e) return;
	let t = (t, n) => {
		n ? e.classList.add(t) : e.classList.remove(t);
	};
	t("mjr-feed-show-info", B.FEED_SHOW_INFO), t("mjr-feed-show-filename", B.FEED_SHOW_FILENAME), t("mjr-feed-show-dimensions", B.FEED_SHOW_DIMENSIONS), t("mjr-feed-show-date", B.FEED_SHOW_DATE), t("mjr-feed-show-gentime", B.FEED_SHOW_GENTIME), t("mjr-show-hover-info", B.GRID_SHOW_HOVER_INFO), t("mjr-feed-show-dot", B.FEED_SHOW_WORKFLOW_DOT), t("mjr-feed-show-badges-ext", B.FEED_SHOW_BADGES_EXTENSION), t("mjr-feed-show-badges-rating", B.FEED_SHOW_BADGES_RATING), t("mjr-feed-show-badges-tags", B.FEED_SHOW_BADGES_TAGS);
}
function Hf(e, t = null) {
	let n = t || document.createElement("div");
	n.classList.add("mjr-am-grid-scroll"), n.style.position = "relative", n.style.flex = "1 1 auto", n.style.minHeight = "0", n.style.height = "100%", n.style.overflow = "auto", n.style.scrollbarGutter = "stable", n.style.overscrollBehavior = "contain", n.style.webkitOverflowScrolling = "touch";
	let r = () => {
		try {
			window.__MJR_LAST_SELECTION_GRID__ = e.grid;
		} catch (e) {
			console.debug?.(e);
		}
	}, i = () => {
		r();
		try {
			window.dispatchEvent(new Event(V.MFV_OPEN));
		} catch (e) {
			console.debug?.(e);
		}
	}, a = document.createElement("div");
	n.appendChild(a), e.root.appendChild(n);
	let { app: o } = Tr(nf, {
		scrollElement: n,
		virtualize: !0,
		applyDefaultSettingsClasses: !1,
		emitWindowSelectionEvents: !0,
		onCardRendered: (t, n) => {
			try {
				Of(e, t, n);
			} catch (e) {
				console.debug?.(e);
			}
		},
		onCardDblclick: () => {
			i();
		}
	}), s = o.mount(a), c = s?.gridContainer || a.querySelector?.(".mjr-grid") || null;
	if (e.gridApp = o, e.gridVm = s, e.grid = c, !c) return;
	c.style.minHeight = "100%", c.style.height = "auto", c.dataset.mjrScope = "output", c.dataset.mjrQuery = "*", c.dataset.mjrSort = "mtime_desc", c.dataset.mjrBottomFeed = "true";
	let l = Number(B.FEED_GRID_MIN_SIZE || B.GRID_MIN_SIZE || 120);
	c.dataset.mjrFeedMinItemWidth = String(l), c.style.setProperty("--mjr-grid-min-size", `${l}px`), c.addEventListener("keydown", (e) => {
		let t = e?.key?.toLowerCase?.() || "";
		if (!(e?.ctrlKey || e?.metaKey || e?.altKey)) {
			if (t === "v") e.preventDefault?.(), e.stopPropagation?.(), i();
			else if (t === "c") {
				e.preventDefault?.(), e.stopPropagation?.(), r();
				try {
					uf().then(async ({ floatingViewerManager: e }) => {
						await e.open(), e.toggleCompareAB();
					}).catch((e) => console.debug?.(e));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
	}), c.addEventListener("pointerdown", r, !0), c.addEventListener("focusin", r, !0), e._disposeFeedFocus = () => {
		try {
			c.removeEventListener("pointerdown", r, !0);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			c.removeEventListener("focusin", r, !0);
		} catch (e) {
			console.debug?.(e);
		}
	};
}
function Uf(e) {
	let t = e?.grid;
	if (!t) return [];
	let n = yt(t);
	return n.size ? vf(e).filter((e) => n.has(String(e?.id || ""))) : [];
}
function Wf(e) {
	let t = e?.grid;
	if (!t) return null;
	let n = String(t.dataset?.mjrSelectedAssetId || "").trim();
	return n ? vf(e).find((e) => String(e?.id || "") === n) || null : Uf(e)[0] || null;
}
function Gf(e) {
	let t = String(e ?? "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function Kf(e) {
	let t = e?.grid;
	if (!t) return;
	let n = () => {
		try {
			Tf(e);
		} catch (e) {
			console.debug?.(e);
		}
	};
	e.keyboard = ha({
		gridContainer: t,
		getState: () => ({ assets: _f(vf(e)) }),
		getSelectedAssets: () => Uf(e),
		getActiveAsset: () => Wf(e),
		onOpenTagsEditor: (e) => {
			let r = t.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${Gf(e?.id || "")}"]`) || null, i = null;
			try {
				i = r?.getBoundingClientRect?.() || t.getBoundingClientRect();
			} catch (e) {
				console.debug?.(e);
			}
			bo(Math.round((i?.left || 0) + Math.min((i?.width || 0) * .5, 160)), Math.round((i?.top || 0) + Math.min((i?.height || 0) * .5, 120)), e, n);
		},
		onAssetChanged: n
	}), e.keyboard.bind(), e.ratingHotkeys = ko({
		gridContainer: t,
		createRatingBadge: hn
	}), e.ratingHotkeys.bind();
}
var qf = 60, Jf = 600, Yf = 10;
function Xf(e, t) {
	let n = Math.max(qf, Math.min(Jf, Math.round(Number(t) / Yf) * Yf));
	if (e?.grid) try {
		e.grid.style.setProperty("--mjr-grid-min-size", `${n}px`);
	} catch (e) {
		console.debug?.(e);
	}
	B.FEED_GRID_MIN_SIZE = n;
	try {
		let e = jt();
		e.feed.minSize = n, wt(e), bt(e);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.dispatchEvent(new CustomEvent("mjr-settings-changed", { detail: { key: "feed.minSize" } }));
	} catch (e) {
		console.debug?.(e);
	}
	if (e?._sizeToolbar) try {
		let t = e._sizeToolbar.querySelector(".mjr-feed-size-slider"), r = e._sizeToolbar.querySelector(".mjr-feed-size-display");
		t && (t.value = String(n)), r && (r.textContent = `${n}px`);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
function Zf(e) {
	let t = Math.max(qf, Number(B.FEED_GRID_MIN_SIZE || 120) || 120), n = document.createElement("div");
	n.className = "mjr-feed-toolbar", n.style.cssText = "display:flex; align-items:center; gap:5px; padding:0 2px 5px 2px; flex-shrink:0; user-select:none;";
	let r = document.createElement("span");
	r.textContent = L("bottomFeed.cardSize", "Cards:"), r.style.cssText = "font-size:11px; opacity:0.65; white-space:nowrap; flex-shrink:0;", n.appendChild(r);
	let i = document.createElement("button");
	i.type = "button", i.className = "mjr-feed-size-btn", i.textContent = "-", i.title = L("bottomFeed.cardSizeDecrease", "Decrease card size"), i.style.cssText = "width:20px; height:20px; padding:0; border:1px solid var(--mjr-border,#555); border-radius:4px; background:var(--mjr-surface,#2a2a2a); color:inherit; cursor:pointer; font-size:14px; line-height:1; flex-shrink:0; display:flex; align-items:center; justify-content:center;", n.appendChild(i);
	let a = document.createElement("input");
	a.type = "range", a.className = "mjr-feed-size-slider", a.min = String(qf), a.max = String(Jf), a.step = String(Yf), a.value = String(t), a.title = L("bottomFeed.cardSizeSlider", "Card size"), a.style.cssText = "flex:1 1 auto; min-width:40px; max-width:180px; height:4px; cursor:pointer; accent-color:var(--mjr-accent,#64b5f6);", n.appendChild(a);
	let o = document.createElement("button");
	o.type = "button", o.className = "mjr-feed-size-btn", o.textContent = "+", o.title = L("bottomFeed.cardSizeIncrease", "Increase card size"), o.style.cssText = i.style.cssText, n.appendChild(o);
	let s = document.createElement("span");
	s.className = "mjr-feed-size-display", s.textContent = `${t}px`, s.style.cssText = "font-size:11px; opacity:0.65; white-space:nowrap; min-width:36px; text-align:right; flex-shrink:0; font-variant-numeric:tabular-nums;", n.appendChild(s), i.addEventListener("click", () => {
		Xf(e, Number(a.value) - Yf);
	}), o.addEventListener("click", () => {
		Xf(e, Number(a.value) + Yf);
	}), a.addEventListener("input", () => {
		Xf(e, Number(a.value));
	}), e.root.appendChild(n), e._sizeToolbar = n;
}
function Qf(e, t = {}) {
	let n = document.createElement("div");
	n.className = "mjr-assets-manager mjr-bottom-feed", n.style.cssText = "padding:6px; height:100%; min-height:0; box-sizing:border-box; display:flex; flex-direction:column; overflow:hidden;", e.replaceChildren(n);
	let r = {
		container: e,
		root: n,
		grid: null,
		empty: null,
		loaded: !1,
		assetsByKey: /* @__PURE__ */ new Map(),
		popoverManager: null
	};
	Zf(r), zf(r), Hf(r, t.gridWrapper ?? null), mf(r), r.popoverManager = zi(n), r._disposeContextMenu = So({
		gridContainer: r.grid,
		getState: () => ({ scope: "output" })
	}), Kf(r), Vf(r.grid);
	let i = () => {
		try {
			Vf(r.grid);
		} catch (e) {
			console.debug?.(e);
		}
	};
	return window.addEventListener("mjr-settings-changed", i), r._disposeFeedSettings = () => {
		try {
			window.removeEventListener("mjr-settings-changed", i);
		} catch (e) {
			console.debug?.(e);
		}
	}, r;
}
function $f(e) {
	let t = new Set((Array.isArray(e) ? e : []).map((e) => String(e ?? "").trim()).filter(Boolean));
	if (!t.size) return 0;
	let n = 0;
	for (let [e, n] of Array.from(hf.pendingAssets.entries())) t.has(String(n?.id ?? "").trim()) && hf.pendingAssets.delete(e);
	for (let e of Array.from(hf.hosts)) try {
		let r = e?.assetsByKey;
		if (!r?.size) continue;
		let i = !1;
		for (let [e, a] of Array.from(r.entries())) t.has(String(a?.id ?? "").trim()) && (r.delete(e), n += 1, i = !0);
		i && Tf(e);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
function ep(e) {
	let t = Pf(e);
	if (t) for (let e of Array.from(hf.hosts)) try {
		if (!e?.grid || (wf(e, t), !e.loaded)) continue;
		e.empty.style.display = "none", Tf(e);
	} catch (e) {
		console.debug?.(e);
	}
}
function tp(e, t = {}) {
	Bf(e);
	let n = Qf(e, t);
	try {
		e._mjrGeneratedFeedHost = n;
	} catch (e) {
		console.debug?.(e);
	}
	return hf.hosts.add(n), If(n), n;
}
function np(e) {
	let t = e?._mjrGeneratedFeedHost || e || null;
	if (!t) return;
	let n = t.container || null;
	if (n) try {
		delete n._mjrGeneratedFeedHost;
	} catch (e) {
		try {
			n._mjrGeneratedFeedHost = null;
		} catch (e) {
			console.debug?.(e);
		}
		console.debug?.(e);
	}
	hf.hosts.delete(t);
	try {
		t._disposeSelection?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._disposeFeedFocus?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._disposeFeedSettings?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._disposeContextMenu?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.keyboard?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.ratingHotkeys?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.popoverManager?.dispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.gridApp?.unmount?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t._renderTimer &&= (clearTimeout(t._renderTimer), null);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		hi(t.grid);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t.container?.replaceChildren?.();
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/stacks/executionAssetBuffer.ts
function rp(e) {
	return String(e || "").trim();
}
function ip(e) {
	let t = String(e?.filename || "").trim(), n = String(e?.subfolder || "").trim();
	return `${String(e?.type || "output").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim()}|${n}|${t}`;
}
function ap() {
	let e = /* @__PURE__ */ new Map();
	function t(t, n) {
		let r = rp(t);
		if (!r) return [];
		let i = Array.isArray(n) ? n : [];
		if (!i.length) return [];
		let a = e.get(r);
		a || (a = /* @__PURE__ */ new Map(), e.set(r, a));
		for (let e of i) {
			let t = ip(e);
			t && a.set(t, {
				...a.get(t) || {},
				...e || {}
			});
		}
		return Array.from(a.values());
	}
	function n(t) {
		let n = rp(t);
		if (!n) return [];
		let r = e.get(n);
		return e.delete(n), Array.from(r?.values?.() || []);
	}
	function r(t) {
		let n = rp(t);
		n && e.delete(n);
	}
	return {
		add: t,
		take: n,
		clear: r,
		_jobs: e
	};
}
// ui/features/stacks/finalizeQueue.ts
function op({ defaultDelayMs: e = 900, postJob: t } = {}) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = !1;
	async function a() {
		if (!i) {
			i = !0;
			try {
				for (; r.size > 0;) {
					let e = r.values().next().value;
					r.delete(e), e && await Promise.resolve().then(() => t?.(e));
				}
			} finally {
				i = !1, r.size > 0 && a();
			}
		}
	}
	function o(t, i = e) {
		let o = String(t || "").trim();
		if (!o) return;
		let s = n.get(o);
		s && clearTimeout(s);
		let c = setTimeout(() => {
			n.delete(o), r.add(o), a();
		}, Math.max(0, Number(i) || 0));
		n.set(o, c);
	}
	function s() {
		for (let e of n.values()) clearTimeout(e);
		n.clear(), r.clear(), i = !1;
	}
	return {
		schedule: o,
		dispose: s,
		_pendingJobIds: r,
		_timers: n
	};
}
// ui/features/stacks/liveAssetGate.ts
function sp(e) {
	return String(e || "").trim();
}
function cp(e) {
	let t = String(e?.filename || "").trim(), n = String(e?.filepath || "").trim(), r = String(e?.subfolder || "").trim();
	return `${String(e?.type || e?.source || "output").trim().toLowerCase()}|${String(e?.root_id || e?.custom_root_id || "").trim()}|${r}|${t || n}`;
}
function lp(e, t) {
	return !t || String(e?.job_id || "").trim() === t ? e : {
		...e || {},
		job_id: t
	};
}
function up() {
	let e = /* @__PURE__ */ new Map();
	function t(t, { files: n = [], expectedCount: r = null } = {}) {
		let i = sp(t);
		if (!i) return;
		let a = /* @__PURE__ */ new Set();
		for (let e of Array.isArray(n) ? n : []) {
			let t = cp(e);
			t && a.add(t);
		}
		e.set(i, {
			expectedCount: Math.max(0, Number(r ?? a.size) || 0),
			fileKeys: a,
			markedAt: Date.now()
		});
	}
	function n(t) {
		let n = sp(t);
		n && e.delete(n);
	}
	function r(t) {
		let n = sp(t?.job_id);
		if (n) return n;
		let r = cp(t);
		if (!r) return "";
		let i = "", a = Infinity;
		for (let [t, n] of e.entries()) n?.fileKeys?.has?.(r) && (n.markedAt ?? Infinity) < a && (a = n.markedAt ?? Infinity, i = t);
		return i;
	}
	function i(t) {
		let n = r(t);
		if (!n) return {
			detail: t,
			jobId: "",
			defer: !1
		};
		let i = lp(t, n), a = e.get(n);
		if (!a) return {
			detail: i,
			jobId: n,
			defer: !1
		};
		let o = String(i?.stack_id || "").trim();
		return {
			detail: i,
			jobId: n,
			defer: Math.max(0, Number(a?.expectedCount || 0) || 0) > 1 && !o
		};
	}
	return {
		markPendingJob: t,
		clearPendingJob: n,
		resolveJobId: r,
		prepare: i,
		_pendingJobs: e
	};
}
// ui/features/stacks/executionRuntimeController.ts
var dp = 2e3, fp = 2e3, pp = /* @__PURE__ */ new Set([
	"DB_MAINTENANCE",
	"TIMEOUT",
	"NETWORK_ERROR",
	"SERVICE_UNAVAILABLE"
]), mp = 8, hp = 1200, gp = 15e3, _p = 6e5, vp = 500, yp = 6, bp = 3e4, xp = 500;
function Sp({ post: e, ENDPOINTS: t, reportError: n, extractOutputFiles: r, ensureExecutionRuntime: i, emitRuntimeStatus: a, refreshGeneratedFeedHosts: o, getActiveGridContainer: s }) {
	let c = Re({
		ttlMs: dp,
		maxSize: fp
	}), l = Re({
		ttlMs: _p,
		maxSize: vp
	}), u = Math.max(0, Number(B.EXECUTION_IDLE_GRACE_MS) || 6e3), d = /* @__PURE__ */ new Map(), f = ap(), p = up(), m = "", h = 0, g = null;
	function _() {
		try {
			return typeof window > "u" ? !1 : window.__MJR_DEBUG_JOB_TRACKING__ === !0 || String(window.localStorage?.getItem("mjr.debug.jobTracking") || "").trim() === "1";
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function v(e, t = {}) {
		if (_()) try {
			console.debug("[Majoor][job-tracking]", e, t);
		} catch (e) {
			console.debug?.(e);
		}
	}
	function y() {
		return !!B.EXECUTION_GROUPING_ENABLED;
	}
	function b() {
		let e = y();
		return {
			groupingEnabled: e,
			useExecutionBuffer: e,
			usePostExecutionScan: !1,
			allowLiveStackFinalize: e
		};
	}
	function x(e = {}) {
		v("stacks-updated", {
			targeted_job_id: String(e?.targeted_job_id || ""),
			stacks: Array.isArray(e?.stacks) ? e.stacks.map((e) => ({
				job_id: String(e?.job_id || ""),
				stack_id: String(e?.stack_id || ""),
				asset_count: Number(e?.asset_count || 0) || 0
			})) : []
		});
		try {
			let t = String(e?.targeted_job_id || "").trim();
			t && p.clearPendingJob(t);
			let n = Array.isArray(e?.stacks) ? e.stacks : [];
			for (let e of n) {
				let t = String(e?.job_id || "").trim();
				t && p.clearPendingJob(t);
			}
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = Array.isArray(e?.stacks) ? e.stacks : [], n = JSON.stringify({
				targeted_job_id: String(e?.targeted_job_id || ""),
				stacks: t.map((e) => ({
					job_id: String(e?.job_id || ""),
					stack_id: String(e?.stack_id || ""),
					asset_count: Number(e?.asset_count || 0) || 0
				}))
			}), r = Date.now();
			if (n && n === m && r - h < 1500) return;
			m = n, h = r;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			window.dispatchEvent(new CustomEvent("mjr:stacks-updated", { detail: { ...e || {} } }));
		} catch (e) {
			console.debug?.(e);
		}
		try {
			o();
		} catch (e) {
			console.debug?.(e);
		}
	}
	let S = op({
		defaultDelayMs: 900,
		async postJob(r) {
			v("auto-stack:start", { job_id: r });
			try {
				let i = await e(t.STACKS_AUTO_STACK, {
					mode: "job_id",
					job_id: r
				});
				if (!i?.ok) {
					p.clearPendingJob(r), n(Error(String(i?.error || "Auto stack failed")), "executionRuntime.execution_end.auto_stack");
					return;
				}
				v("auto-stack:done", {
					job_id: r,
					stacks: Array.isArray(i?.data?.stacks) ? i.data.stacks.length : 0
				}), x(i?.data || { targeted_job_id: r });
			} catch (e) {
				n(e, "executionRuntime.execution_end.auto_stack");
			}
		}
	});
	function C(e, t) {
		if (!e) return;
		let n = Number(t) || Date.now();
		l.set(String(e), n, { at: n }), l.prune();
	}
	function w(e) {
		c.prune();
		let t = [];
		for (let n of e) {
			let e = `${n.type || ""}|${n.subfolder || ""}|${n.filename || ""}`.toLowerCase();
			c.has(e) || (c.set(e, !0), t.push(n));
		}
		return t;
	}
	function T(e) {
		let t = Math.max(1, Number(e) || 1), n = Math.min(6, t - 1);
		return Math.min(gp, hp * 2 ** n);
	}
	function E() {
		g &&= (clearTimeout(g), null);
	}
	function D(e, t = u) {
		let r = Math.max(0, Number(t) || 0);
		E(), g = setTimeout(() => {
			g = null;
			try {
				e?.();
			} catch (e) {
				n(e, "executionRuntime.post_execution");
			}
		}, r);
	}
	function O(e) {
		let t = String(e?.code || "").trim().toUpperCase();
		return pp.has(t);
	}
	function k(r, i = 1, a = {}) {
		let o = Array.isArray(r) ? r : [];
		if (!o.length) return;
		let s = {
			files: o,
			origin: "generation"
		};
		(a?.prompt_id || a?.promptId) && (s.prompt_id = String(a.prompt_id || a.promptId)), v("index:direct", {
			prompt_id: String(s.prompt_id || ""),
			attempt: i,
			files: o.map((e) => String(e?.filename || e?.filepath || ""))
		}), e(t.INDEX_FILES, s).then((e) => {
			if (!e?.ok) {
				if (O(e) && i < mp) {
					let e = T(i);
					setTimeout(() => k(o, i + 1, a), e);
				} else try {
					let t = String(e?.code || "INDEX_FAILED"), r = String(e?.error || "Indexing generated files failed");
					n(/* @__PURE__ */ Error(`${t}: ${r}`), "executionRuntime.executed.index");
				} catch (e) {
					console.debug?.(e);
				}
			}
		}).catch((e) => n(e, "executionRuntime.executed.index"));
	}
	function A(e = {}) {
		let t = String(e?.prompt_id || e?.promptId || "").trim();
		if (t) return t;
		try {
			return String(i()?.active_prompt_id || "").trim();
		} catch (e) {
			return console.debug?.(e), "";
		}
	}
	function j(e) {
		return !Array.isArray(e) || !e.length ? "" : e.map((e) => String(e?.filepath || e?.filename || "")).filter(Boolean).sort().join("|");
	}
	function M(e, t = {}, n = 1) {
		let r = Array.isArray(e) ? e : [];
		if (!r.length) return;
		let i = j(r);
		if (!i) {
			k(r, 1, t);
			return;
		}
		let a = d.get(i);
		a?.timer && clearTimeout(a.timer);
		let o = a?.firstAttemptAt ?? Date.now();
		if (Date.now() - o >= bp) {
			k(r, 1, t);
			return;
		}
		let s = Math.max(1, Number(n) || 1), c = Math.min(2e3, 250 * s), l = setTimeout(() => {
			d.delete(i), P(r, t, s + 1);
		}, c);
		d.set(i, {
			files: r,
			meta: t,
			attempt: s,
			timer: l,
			firstAttemptAt: o
		});
	}
	function N(e) {
		let t = String(e || "").trim();
		if (!(!t || d.size <= 0)) for (let [e, n] of Array.from(d.entries())) {
			try {
				n?.timer && clearTimeout(n.timer);
			} catch (e) {
				console.debug?.(e);
			}
			d.delete(e), f.add(t, n?.files || []);
		}
	}
	function ee() {
		for (let [e, t] of Array.from(d.entries())) {
			try {
				t?.timer && clearTimeout(t.timer);
			} catch (e) {
				console.debug?.(e);
			}
			d.delete(e);
		}
	}
	function P(e, t = {}, n = 1) {
		let r = A(t);
		if (v("buffer:add", {
			prompt_id: r,
			explicit_prompt_id: String(t?.prompt_id || t?.promptId || ""),
			attempt: n,
			file_count: Array.isArray(e) ? e.length : 0,
			files: Array.isArray(e) ? e.map((e) => String(e?.filename || e?.filepath || "")) : []
		}), !r) {
			if (n < yp) {
				M(e, t, n);
				return;
			}
			k(e, 1, t);
		} else f.add(r, e);
	}
	function F(e, t = 900) {
		y() && (v("finalize:schedule", {
			job_id: String(e || ""),
			delay_ms: t
		}), S.schedule(e, t));
	}
	function te(r) {
		let i = b(), a = String(r || "").trim();
		if (!a) return;
		let o = f.take(a);
		v("buffer:flush", {
			prompt_id: a,
			file_count: o.length,
			files: o.map((e) => String(e?.filename || e?.filepath || ""))
		}), i.allowLiveStackFinalize && p.markPendingJob(a, {
			files: o,
			expectedCount: o.length
		}), o.length ? e(t.INDEX_FILES, {
			files: o,
			origin: "generation",
			prompt_id: a
		}).then((e) => {
			e?.ok ? (v("index:flush:done", {
				prompt_id: a,
				file_count: o.length
			}), i.allowLiveStackFinalize && F(a, 1800)) : (i.allowLiveStackFinalize && p.clearPendingJob(a), n(Error(String(e?.error || "Indexing generated files failed")), "executionRuntime.executed.index"));
		}).catch((e) => {
			i.allowLiveStackFinalize && p.clearPendingJob(a), n(e, "executionRuntime.executed.index");
		}) : i.allowLiveStackFinalize && F(a);
	}
	function I(e) {
		let t = String(e || "").trim();
		if (!t) return !1;
		try {
			let e = f?._jobs?.get?.(t);
			return !!e && typeof e.size == "number" && e.size > 0;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}
	function ne(e) {
		if (!y()) return {
			detail: e,
			jobId: "",
			defer: !1
		};
		try {
			return p.prepare(e);
		} catch (t) {
			return console.debug?.(t), {
				detail: e,
				jobId: "",
				defer: !1
			};
		}
	}
	function re(e) {
		let t = String(e?.kind || "").trim(), n = String(e?.filename || "").trim(), r = String(e?.filepath || "").trim();
		return !!t && (!!n || !!r);
	}
	function ie(e, { appRef: t }) {
		if (!b().useExecutionBuffer) return;
		let n = w(r(e?.detail?.output));
		if (!n.length) return;
		let i = e?.detail?.prompt_id || e?.detail?.promptId, a = String(e?.detail?.node || e?.detail?.display_node || "").trim(), o = i ? l.get(String(i)) : null, s = o ? Math.max(0, Date.now() - o) : 0, c = "";
		try {
			if (a && t !== void 0) {
				let e = Or(Er(t), a);
				e && (c = String(e.type || e.comfyClass || "").trim());
			}
		} catch (e) {
			console.debug?.(e);
		}
		let u = n.map((e) => ({
			...e,
			...s > 0 ? { generation_time_ms: s } : {},
			...a ? { source_node_id: a } : {},
			...c ? { source_node_type: c } : {}
		}));
		v("executed:event", {
			prompt_id: String(i || ""),
			source_node_id: a,
			source_node_type: c,
			file_count: u.length,
			files: u.map((e) => String(e?.filename || e?.filepath || ""))
		});
		try {
			window.dispatchEvent(new CustomEvent(V.NEW_GENERATION_OUTPUT, { detail: {
				files: u,
				prompt_id: String(i || ""),
				promptId: String(i || "")
			} }));
		} catch (e) {
			console.debug?.(e);
		}
		let d = u.length > 0 ? [u[0]] : [], f = u.length > 1 ? u.slice(1) : [];
		d.length > 0 && k(d, 1, { prompt_id: i }), f.length > 0 && P(f, { prompt_id: i });
	}
	function ae(e, { setCurrentJobId: t }) {
		let n = e?.detail?.prompt_id || e?.detail?.promptId, r = e?.detail?.timestamp;
		v("execution:start", {
			prompt_id: String(n || ""),
			timestamp: Number(r) || null
		}), C(n, r), E(), t?.(n || null), a({
			active_prompt_id: n || null,
			cached_nodes: [],
			progress_node: null,
			progress_value: null,
			progress_max: null
		}), n && N(n);
	}
	function oe(e, { setCurrentJobId: t }) {
		let n = b(), r = e?.detail?.prompt_id || e?.detail?.promptId;
		v("execution:end", {
			type: String(e?.type || ""),
			prompt_id: String(r || "")
		}), r && l.delete(String(r)), l.prune(), t?.(null), a({
			active_prompt_id: null,
			cached_nodes: [],
			progress_node: null,
			progress_value: null,
			progress_max: null
		}), r && String(e?.type || "") !== "execution_success" && (v("buffer:clear", {
			prompt_id: String(r || ""),
			reason: String(e?.type || "")
		}), E(), f.clear(r), n.allowLiveStackFinalize && p.clearPendingJob(r), ee()), String(e?.type || "") === "execution_success" && D(() => {
			r && N(r), te(r);
		}, I(r) ? Math.min(u, xp) : u);
	}
	function se(e) {
		if (!y()) return;
		let t = [];
		for (let [, n] of e instanceof Map ? e.entries() : []) {
			let e = r(n);
			if (e?.length) for (let n of e) t.push(n);
		}
		t.length && y() && (v("node-outputs:updated", {
			prompt_id: A(),
			file_count: t.length
		}), P(t, { prompt_id: A() }));
	}
	return {
		notifyStacksUpdated: x,
		prepareLiveAssetEvent: ne,
		isRenderableLiveAsset: re,
		handleExecutedEvent: ie,
		handleExecutionStart: ae,
		handleExecutionEnd: oe,
		handleNodeOutputsUpdated: se
	};
}
// ui/utils/extractOutputFiles.ts
function Cp(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = 2e3, i = /\.(png|jpe?g|webp|gif|bmp|tiff?|avif|heic|heif|apng|hdr|svg|mp4|webm|mov|mkv|avi|m4v|mp3|wav|flac|ogg|glb|gltf|obj|fbx|ply|stl)$/i, a = typeof WeakSet < "u" ? /* @__PURE__ */ new WeakSet() : null, o = ({ type: e, subfolder: t, filename: n, path: r }) => r ? `path|${String(r).trim().toLowerCase()}` : `${e || ""}|${t || ""}|${n || ""}`.toLowerCase(), s = (e) => {
		if (!e) return;
		let r = e.path || e.filepath || e.fullpath || e.fullPath || e.full_path, i = e.filename;
		if (!i && r) {
			let e = String(r).split(/[/\\\\]/);
			i = e[e.length - 1];
		}
		if (!i || (i = String(i), !i)) return;
		let a = String(e.subfolder ?? e.sub_folder ?? e.subFolder ?? ""), s = String(e.type ?? e.output_type ?? "output"), c = o({
			type: s,
			subfolder: a,
			filename: i,
			path: r
		});
		if (n.has(c)) return;
		n.add(c);
		let l = {
			filename: i,
			subfolder: a,
			type: s
		};
		r && (l.path = String(r)), t.push(l);
	}, c = (e) => {
		if (typeof e != "string") return;
		let r = e.trim().replace(/^['"]|['"]$/g, "");
		if (!r || !i.test(r)) return;
		let a = r.split(/[/\\\\]/), s = a[a.length - 1];
		if (!s) return;
		let c = o({
			type: "output",
			subfolder: "",
			filename: s,
			path: r
		});
		n.has(c) || (n.add(c), t.push({
			filename: s,
			subfolder: "",
			type: "output",
			path: r
		}));
	}, l = (e) => {
		if (typeof e == "string") {
			c(e);
			return;
		}
		if (!Array.isArray(e)) return;
		let n = 0;
		for (let i of e) {
			if (t.length >= 500 || n >= r) break;
			n += 1, i && typeof i == "object" && "filename" in i ? s(i) : typeof i == "string" ? c(i) : u(i, 1);
		}
	}, u = (e, n) => {
		if (!e || n > 4 || t.length >= 500 || typeof e != "object" || !e) return;
		if (a) {
			if (a.has(e)) return;
			a.add(e);
		}
		if (Array.isArray(e)) {
			let i = 0;
			for (let a of e) {
				if (t.length >= 500 || i >= r) break;
				i += 1, a && typeof a == "object" && "filename" in a ? s(a) : typeof a == "string" ? c(a) : u(a, n + 1);
			}
			return;
		}
		let i = e;
		if ((i.images || i.gifs || i.videos || i.meshes || i.mesh || i.audio) && (l(i.images), l(i.gifs), l(i.videos), l(i.meshes), l(i.mesh), l(i.audio)), i.output && u(i.output, n + 1), i.outputs && u(i.outputs, n + 1), i.result && u(i.result, n + 1), i.data && u(i.data, n + 1), n < 4) for (let e of Object.values(i)) {
			if (t.length >= 500) break;
			if (typeof e == "string") {
				c(e);
				continue;
			}
			if (!e || typeof e != "object") continue;
			let r = e;
			r.images || r.gifs || r.videos || r.meshes || r.mesh || r.audio ? (l(r.images), l(r.gifs), l(r.videos), l(r.meshes), l(r.mesh), l(r.audio)) : u(e, n + 1);
		}
	};
	return u(e, 0), t;
}
// ui/features/runtime/sidebarAssetBadge.ts
var wp = "mjr-sidebar-asset-badge", Tp = "mjr-sidebar-tab-has-badge", Ep = "mjr-sidebar-asset-badge-style", Dp = 99, Op = 0, kp = "majoor-assets", Ap = !1, jp = /* @__PURE__ */ new Set();
function Mp() {
	if (typeof document > "u" || document.getElementById(Ep)) return;
	let e = document.createElement("style");
	e.id = Ep, e.textContent = `
        .${Tp} {
            position: relative !important;
        }
        .${wp} {
            position: absolute;
            top: 3px;
            right: 3px;
            min-width: 14px;
            height: 14px;
            padding: 0 4px;
            border-radius: 999px;
            box-sizing: border-box;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #ef4444;
            color: #fff;
            border: 1px solid rgba(0, 0, 0, 0.55);
            box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.18);
            font-size: 9px;
            line-height: 1;
            font-weight: 800;
            pointer-events: none;
            z-index: 3;
        }
    `, document.head?.appendChild(e);
}
function Np(e) {
	let t = String(e || "").trim();
	if (!t) return [];
	let n = (() => {
		try {
			return CSS.escape(t);
		} catch {
			return t.replace(/(["\\])/g, "\\$1");
		}
	})();
	return [
		`#${n}`,
		`[data-tab-id="${n}"]`,
		`[data-sidebar-tab-id="${n}"]`,
		`[data-id="${n}"]`,
		`[aria-controls="${n}"]`,
		`[href="#${n}"]`
	];
}
function Pp(e) {
	let t = `${e?.textContent || ""} ${e?.title || ""} ${e?.getAttribute?.("aria-label") || ""}`;
	return /assets\s*manager|majoor/i.test(t);
}
function Fp(e) {
	return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" ? e instanceof HTMLElement : typeof e.querySelector == "function" && typeof e.appendChild == "function";
}
function Ip() {
	if (typeof document > "u") return null;
	for (let e of Np(kp)) {
		let t = document.querySelector(e);
		if (Fp(t)) return t;
	}
	let e = Array.from(document.querySelectorAll(".pi-folder, .pi-folder-open"));
	for (let t of e) {
		let e = t.closest?.("button,[role='tab'],a,.p-button,.comfyui-button,.sidebar-tab");
		if (Fp(e) && Pp(e)) return e;
	}
	return Array.from(document.querySelectorAll("button,[role='tab'],a,.p-button,.comfyui-button,.sidebar-tab")).find((e) => Fp(e) && Pp(e)) || null;
}
function Lp() {
	Mp();
	let e = Ip();
	if (!e) return !1;
	let t = e.querySelector(`:scope > .${wp}`);
	return !zp() || Op <= 0 ? (t?.remove(), e.classList.remove(Tp), !0) : (t || (t = document.createElement("span"), t.className = wp, t.setAttribute("aria-hidden", "true"), e.appendChild(t)), e.classList.add(Tp), t.textContent = Op > Dp ? `${Dp}+` : String(Op), !0);
}
function Rp() {
	Lp(), typeof requestAnimationFrame == "function" && requestAnimationFrame(() => Lp()), setTimeout(() => Lp(), 250), setTimeout(() => Lp(), 1e3);
}
function zp() {
	return B.SIDEBAR_ASSET_BADGE_ENABLED !== !1;
}
function Bp(e = null) {
	let t = String(e?.id || e?.asset_id || "").trim();
	if (t) return `id:${t}`;
	let n = String(e?.type || e?.source || "output").trim().toLowerCase(), r = String(e?.root_id || e?.custom_root_id || "").trim().toLowerCase(), i = String(e?.subfolder || e?.sub_folder || e?.subFolder || "").trim().toLowerCase(), a = String(e?.filename || "").trim().toLowerCase(), o = String(e?.filepath || e?.path || e?.fullpath || e?.full_path || "").trim().toLowerCase(), s = a || o;
	return s ? `file:${n}|${r}|${i}|${s}` : "";
}
function Vp(e) {
	if (!e) return !0;
	if (jp.has(e)) return !1;
	if (jp.add(e), jp.size > 1e3) {
		let e = Array.from(jp).slice(-500);
		jp.clear();
		for (let t of e) jp.add(t);
	}
	return !0;
}
function Hp({ sidebarTabId: e } = {}) {
	let t = String(e || "").trim();
	t && (kp = t), !Ap && typeof window < "u" && (Ap = !0, window.addEventListener?.("mjr-settings-changed", (e) => {
		e?.detail?.key === "sidebar.assetBadgeEnabled" && (zp() || (Op = 0, jp.clear()), Rp());
	})), Rp();
}
function Up(e = null) {
	zp() && e?.source !== "temp" && Vp(Bp(e)) && (Op += 1, Rp());
}
function Wp() {
	Op = 0, jp.clear(), Rp();
}
// ui/features/runtime/pendingGeneratedAssets.ts
var Gp = 0;
function Kp(e = 1) {
	let t = Math.max(1, Number(e) || 1);
	Gp += t;
	try {
		window.__mjrPendingGeneratedAssetCount = Gp;
	} catch {}
	return Gp;
}
function qp() {
	let e = Gp;
	Gp = 0;
	try {
		window.__mjrPendingGeneratedAssetCount = 0;
	} catch {}
	return e;
}
// ui/features/runtime/registerRealtimeListeners.ts
var Jp = 3e4, Yp = 3e5, Xp = /* @__PURE__ */ new Map(), Zp = 0, Qp = "live";
function $p(e) {
	return e === !0 || e === 1 || e === "1" ? !0 : e === !1 || e === 0 || e === "0" ? !1 : null;
}
function em(e) {
	let t = [
		e?.has_ai_vector,
		e?.hasAiVector,
		e?.has_vector_embedding,
		e?.hasVectorEmbedding,
		e?.vector_indexed,
		e?.vectorIndexed
	];
	for (let e of t) {
		let t = $p(e);
		if (t !== null) return t;
	}
	return !1;
}
function tm(e) {
	let t = Date.now(), n = Number(Xp.get(e) || 0);
	if (n > 0 && t - n < Jp) return !0;
	if (Xp.set(e, t), Xp.size > 500) {
		let e = t - 5 * Jp;
		for (let [t, n] of Xp.entries()) Number(n) < e && Xp.delete(t);
	}
	return !1;
}
function nm() {
	try {
		let e = jt();
		if (e?.ai && e.ai.vectorSearchEnabled === !1) return !1;
	} catch {}
	return !0;
}
function rm(e) {
	if (!nm() || Date.now() < Zp) return;
	let t = String(e?.id || "").trim();
	t && (em(e) || tm(t) || Promise.resolve(C(t)).then((e) => {
		e && e.ok === !1 && (e.code === "SERVICE_UNAVAILABLE" || e.code === "DISABLED" || e.status === 501 || e.status === 503) && (Zp = Date.now() + Yp);
	}).catch((e) => console.debug?.("[Majoor] auto vector index failed", e)));
}
function im(e) {
	let t = String(e?.kind || "").trim().toLowerCase();
	if (t) return t;
	let n = String(e?.filename || e?.filepath || e?.path || e?.fullpath || "").trim(), r = n.includes(".") && n.split(".").pop()?.toLowerCase?.() || "";
	return r ? [
		"png",
		"jpg",
		"jpeg",
		"webp",
		"gif",
		"bmp",
		"tif",
		"tiff",
		"avif",
		"heic",
		"heif",
		"jxl",
		"exr",
		"svg"
	].includes(r) ? "image" : [
		"mp4",
		"webm",
		"mov",
		"mkv",
		"avi",
		"m4v"
	].includes(r) ? "video" : [
		"mp3",
		"wav",
		"flac",
		"ogg",
		"m4a",
		"aac",
		"opus",
		"aiff",
		"aif"
	].includes(r) ? "audio" : [
		"glb",
		"gltf",
		"obj",
		"fbx",
		"ply",
		"stl",
		"splat",
		"ksplat",
		"spz"
	].includes(r) ? "model3d" : "unknown" : "";
}
function am(e, { jobId: t = "" } = {}) {
	let n = String(e?.filename || "").trim(), r = String(e?.filepath || e?.path || e?.fullpath || e?.full_path || "").trim(), i = String(e?.subfolder || e?.sub_folder || e?.subFolder || "").trim(), a = String(e?.type || e?.source || "output").trim().toLowerCase(), o = String(e?.root_id || e?.custom_root_id || "").trim(), s = im(e);
	if (!s || !n && !r) return null;
	let c = n || r.split(/[/\\]/).filter(Boolean).pop() || "";
	if (!c) return null;
	let l = r || (i ? `${i}/${c}` : c), u = [
		a || "output",
		o,
		i,
		c
	].map((e) => String(e || "").trim().toLowerCase()).join("|"), d = Date.now() / 1e3, f = String(e?.job_id || t || "").trim();
	return {
		id: `${Qp}:${u || l.toLowerCase()}`,
		filename: c,
		filepath: l,
		path: l,
		subfolder: i,
		type: a || "output",
		source: a || "output",
		kind: s,
		mtime: Number(e?.mtime) || d,
		has_workflow: e?.has_workflow ?? e?.hasWorkflow ?? null,
		has_generation_data: e?.has_generation_data ?? e?.hasGenerationData ?? null,
		generation_time_ms: Number.isFinite(Number(e?.generation_time_ms)) && Number(e?.generation_time_ms) > 0 ? Number(e.generation_time_ms) : void 0,
		source_node_id: String(e?.source_node_id || "").trim() || void 0,
		source_node_type: String(e?.source_node_type || "").trim() || void 0,
		job_id: f || void 0,
		root_id: o || void 0,
		custom_root_id: o || void 0,
		is_live_placeholder: !0,
		_mjrLivePlaceholder: !0,
		_mjrLiveStatus: "pending",
		_mjrLiveLabel: "In progress"
	};
}
function om(e) {
	let t = String(e || "");
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(t);
	} catch (e) {
		console.debug?.(e);
	}
	return t.replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function sm(e, t) {
	let n = String(e || "").trim().toLowerCase();
	return n === "delete_db" ? t("btn.deleteDb", "Delete DB") : n === "reset_index" ? t("btn.resetIndex", "Reset index") : n === "restore_db" ? t("btn.dbRestore", "Restore DB") : t("btn.maintenance", "Maintenance");
}
function cm(e, t) {
	let n = String(e || "").trim().toLowerCase(), r = String(t || "").trim().toLowerCase(), i = {
		delete_db: [
			"started",
			"stopping_workers",
			"resetting_db",
			"delete_db",
			"recreate_db",
			"restarting_scan",
			"done"
		],
		reset_index: [
			"started",
			"stopping_workers",
			"resetting_db",
			"restarting_scan",
			"done"
		],
		db_restore: [
			"started",
			"stopping_workers",
			"resetting_db",
			"replacing_files",
			"restarting_scan",
			"done"
		]
	}, a = i[n] || i.db_restore, o = a.indexOf(r), s = Math.min(a.length, o >= 0 ? o + 1 : 0), c = a.length;
	return {
		current: s,
		total: c,
		percent: Math.round(s / c * 100),
		label: r.replace(/[_-]+/g, " ")
	};
}
async function lm({ api: e, runtime: t, executionRuntime: n, appRef: r, liveStreamModule: i, ensureExecutionRuntime: a, emitRuntimeStatus: o, getActiveGridContainer: s, pushGeneratedAsset: c, upsertAsset: l, upsertAssetNow: u, removeAssetsFromGrid: d, getEnrichmentState: f, setEnrichmentState: p, comfyToast: m, t: g, reportError: _, registerCleanableListener: v, syncExecutionBackendState: y }) {
	e._mjrExecutedHandler = (e) => {
		try {
			n.handleExecutedEvent(e, { appRef: r });
		} catch (e) {
			_(e, "entry.executed");
		}
	}, v(t, e, "executed", e._mjrExecutedHandler), e._mjrExecutionStartHandler = (e) => {
		try {
			n.handleExecutionStart(e, { setCurrentJobId: (e) => i?.setCurrentJobId(e) }), y?.({
				active: !0,
				promptId: e?.detail?.prompt_id || e?.detail?.promptId || ""
			});
		} catch (e) {
			_(e, "entry.execution_start");
		}
	}, e._mjrExecutionEndHandler = (e) => {
		try {
			n.handleExecutionEnd(e, { setCurrentJobId: (e) => i?.setCurrentJobId(e) }), y?.({
				active: !1,
				promptId: e?.detail?.prompt_id || e?.detail?.promptId || ""
			});
		} catch (e) {
			_(e, "entry.execution_end");
		}
	}, e._mjrStacksUpdatedHandler = (e) => {
		try {
			n.notifyStacksUpdated(e?.detail || {});
		} catch (e) {
			_(e, "entry.stacks_updated");
		}
	}, e._mjrRuntimeStatusHandler = (e) => {
		try {
			let t = e?.detail || {};
			o({
				progress_node: t?.node ?? null,
				progress_value: Number.isFinite(Number(t?.value)) ? Number(t.value) : null,
				progress_max: Number.isFinite(Number(t?.max)) ? Number(t.max) : null,
				queue_remaining: Number.isFinite(Number(t?.exec_info?.queue_remaining)) ? Number(t.exec_info.queue_remaining) : Number.isFinite(Number(t?.queue_remaining)) ? Number(t.queue_remaining) : a().queue_remaining
			});
		} catch (e) {
			_(e, "entry.runtime_status");
		}
	}, e._mjrExecutionCachedHandler = (e) => {
		try {
			let t = e?.detail || {};
			o({
				active_prompt_id: t?.prompt_id || t?.promptId || a().active_prompt_id || null,
				cached_nodes: Array.isArray(t?.nodes) ? t.nodes.slice() : []
			});
		} catch (e) {
			_(e, "entry.execution_cached");
		}
	}, v(t, e, "execution_start", e._mjrExecutionStartHandler), v(t, e, "execution_success", e._mjrExecutionEndHandler), v(t, e, "execution_error", e._mjrExecutionEndHandler), v(t, e, "execution_interrupted", e._mjrExecutionEndHandler), v(t, e, "mjr.stacks.updated", e._mjrStacksUpdatedHandler), v(t, e, "progress", e._mjrRuntimeStatusHandler), v(t, e, "status", e._mjrRuntimeStatusHandler), v(t, e, V.RUNTIME_STATUS, e._mjrRuntimeStatusHandler), v(t, e, "execution_cached", e._mjrExecutionCachedHandler);
	function b() {
		try {
			window.__mjrLastAssetUpsert = Date.now(), window.__mjrLastAssetUpsertCount = (Number(window.__mjrLastAssetUpsertCount || 0) || 0) + 1;
		} catch (e) {
			console.debug?.(e);
		}
	}
	function x(e, t, { immediate: n = !1, force: r = !1 } = {}) {
		let i = String(t?.id || "").trim(), a = String(t?.kind || "").trim(), o = String(t?.filename || "").trim(), s = String(t?.filepath || "").trim(), c = !!a && (!!o || !!s), d = !1;
		if (i) try {
			d = typeof e?._mjrHasAssetId == "function" ? !!e._mjrHasAssetId(i) : !!e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${om(i)}"]`);
		} catch (e) {
			console.debug?.(e);
		}
		let f = c || d;
		if (!d && f && !r && (String(e?.dataset?.mjrQuery || "*").trim() || "*") !== "*") return;
		let p = !d && f && !t.mtime ? {
			...t,
			mtime: Date.now() / 1e3
		} : t;
		if (!d && f) {
			let e = t.has_workflow ?? t.hasWorkflow, n = t.has_generation_data ?? t.hasGenerationData;
			e == null && n == null || (e == null || n == null) && (p = {
				...p,
				has_workflow: e ?? null,
				has_generation_data: n ?? null
			});
		}
		let m = f ? !!(n && typeof u == "function" ? u : l)(e, p) : !1;
		return m && b(), m;
	}
	e._mjrNewGenerationOutputHandler = (e) => {
		try {
			let t = s();
			if (!t) return;
			let n = String(t?.dataset?.mjrScope || "output").trim().toLowerCase();
			if (n !== "output" && n !== "all") return;
			let r = Array.isArray(e?.detail?.files) ? e.detail.files : [], i = String(e?.detail?.prompt_id || e?.detail?.promptId || "").trim();
			for (let e of r) {
				let n = am(e, { jobId: i });
				n && x(t, n, {
					immediate: !0,
					force: !0
				});
			}
		} catch (e) {
			_(e, "entry.new_generation_output");
		}
	}, v(t, window, V.NEW_GENERATION_OUTPUT, e._mjrNewGenerationOutputHandler), e._mjrAssetAddedHandler = (e) => {
		try {
			if (!e?.detail) return;
			let t = n.prepareLiveAssetEvent(e.detail), r = t?.detail || e.detail;
			if (t?.defer) return;
			let i = n.isRenderableLiveAsset(r);
			i && c(r), rm(r);
			let a = s();
			if (!a) {
				i && Kp();
				return;
			}
			let o = a.dataset?.mjrScope || "output";
			if (o !== "output" && o !== "all") {
				i && Kp();
				return;
			}
			let l = a.dataset?.mjrQuery || "*";
			String(l).trim() === "*" && i ? x(a, r, { immediate: !0 }) || Kp() : i && Kp();
		} catch (e) {
			_(e, "entry.asset_added");
		}
	}, v(t, e, "mjr-asset-added", e._mjrAssetAddedHandler), e._mjrAssetUpdatedHandler = (e) => {
		try {
			if (!e?.detail) return;
			let t = n.prepareLiveAssetEvent(e.detail), r = t?.detail || e.detail;
			if (t?.defer) return;
			n.isRenderableLiveAsset(r) && c(r);
			let i = s();
			if (!i) return;
			x(i, r, { immediate: !0 });
		} catch (e) {
			_(e, "entry.asset_updated");
		}
	}, v(t, e, "mjr-asset-updated", e._mjrAssetUpdatedHandler), e._mjrStructuredEventHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(V.STRUCTURED_EVENT, { detail: t }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.STRUCTURED_EVENT, e._mjrStructuredEventHandler), e._mjrScanCompleteHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(V.SCAN_COMPLETE, { detail: t })), S(t);
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.SCAN_COMPLETE, e._mjrScanCompleteHandler);
	function S(e) {
		if (globalThis?._mjrMaintenanceActive) return;
		let t = Math.max(0, Number(e?.added) || 0), n = Math.max(0, Number(e?.pruned) || 0);
		e?.needs_refresh && window.dispatchEvent(new CustomEvent(V.RELOAD_GRID, { detail: {
			reason: "scan-complete",
			added: t,
			removed: n
		} })), String(e?.origin || "") === "directory_scan" && (t || n) && m({
			summary: g("toast.scanComplete", "Scan complete"),
			detail: g("toast.scanCompleteSummary", "{added} new, {removed} removed", {
				added: t,
				removed: n
			})
		}, "success", 3500, { history: {
			source: "scan",
			operation: "scan",
			status: "done"
		} });
	}
	e._mjrAssetsRemovedHandler = (e) => {
		try {
			let t = e?.detail || {}, n = Array.isArray(t?.ids) ? t.ids.map((e) => String(e ?? "").trim()).filter(Boolean) : [];
			n.length && window.dispatchEvent(new CustomEvent(V.ASSETS_DELETED, { detail: {
				ids: n,
				source: "backend",
				reason: t?.reason || ""
			} })), t?.truncated && window.dispatchEvent(new CustomEvent(V.RELOAD_GRID, { detail: { reason: "assets-removed" } }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.ASSETS_REMOVED, e._mjrAssetsRemovedHandler), e._mjrCoreExecutionAssetsReadyHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(V.CORE_EXECUTION_ASSETS_READY, { detail: t }));
			let n = Number(t?.indexed || 0);
			Number.isFinite(n) && n > 0 && window.dispatchEvent(new CustomEvent(V.RELOAD_GRID, { detail: {
				reason: "core-execution-assets-ready",
				prompt_id: t?.prompt_id || t?.promptId || "",
				indexed: n
			} }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.CORE_EXECUTION_ASSETS_READY, e._mjrCoreExecutionAssetsReadyHandler), e._mjrScanProgressHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(V.SCAN_PROGRESS, { detail: t }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.SCAN_PROGRESS, e._mjrScanProgressHandler), e._mjrAssetIndexingHandler = (e) => {
		try {
			let t = e?.detail || {};
			window.dispatchEvent(new CustomEvent(V.ASSET_INDEXING, { detail: t }));
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.ASSET_INDEXING, e._mjrAssetIndexingHandler), e._mjrAssetIndexedHandler = (e) => {
		try {
			let t = e?.detail || {};
			if (window.dispatchEvent(new CustomEvent(V.ASSET_INDEXED, { detail: t })), !t) return;
			let r = n.prepareLiveAssetEvent(t), i = r?.detail || t;
			if (r?.defer) return;
			n.isRenderableLiveAsset(i) && (c(i), Up(i)), rm(i);
			let a = s();
			if (!a) return;
			x(a, i, {
				immediate: !0,
				force: !0
			});
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.ASSET_INDEXED, e._mjrAssetIndexedHandler), e._mjrEnrichmentStatusHandler = (e) => {
		try {
			let t = e?.detail || {}, n = Number(t?.queued), r = Number(t?.queue_left), i = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : Number.isFinite(r) ? Math.max(0, Math.floor(r)) : 0, a = !!t?.active || i > 0, o = f().active;
			p(a, i), window.dispatchEvent(new CustomEvent(V.ENRICHMENT_STATUS, { detail: t })), o && !a && m(g("toast.enrichmentComplete", "Metadata enrichment complete"), "success", 2600);
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.ENRICHMENT_STATUS, e._mjrEnrichmentStatusHandler), e._mjrDbRestoreStatusHandler = (e) => {
		try {
			let t = e?.detail || {}, n = String(t?.step || ""), r = String(t?.level || "info"), i = String(t?.operation || "");
			window.dispatchEvent(new CustomEvent(V.DB_RESTORE_STATUS, { detail: t }));
			let a = i === "delete_db", o = i === "reset_index", s = {
				started: a ? g("toast.dbDeleteTriggered", "Deleting database and rebuilding...") : o ? g("toast.resetTriggered", "Reset triggered: Reindexing all files...") : g("toast.dbRestoreStarted", "DB restore started"),
				stopping_workers: g("toast.dbRestoreStopping", "Stopping running workers"),
				resetting_db: g("toast.dbRestoreResetting", "Unlocking and resetting database"),
				delete_db: g("toast.dbDeleteTriggered", "Deleting database and rebuilding..."),
				recreate_db: g("toast.dbRestoreReplacing", "Recreating database"),
				replacing_files: g("toast.dbRestoreReplacing", "Replacing database files"),
				restarting_scan: g("toast.dbRestoreRescan", "Restarting scan"),
				done: a ? g("toast.dbDeleteSuccess", "Database deleted and rebuilt. Files are being reindexed.") : o ? g("toast.resetStarted", "Index reset started. Files will be reindexed in the background.") : g("toast.dbRestoreSuccess", "Database backup restored"),
				failed: String(t?.message || (a ? g("toast.dbDeleteFailed", "Failed to delete database") : o ? g("toast.resetFailed", "Failed to reset index") : g("toast.dbRestoreFailed", "Failed to restore DB backup")))
			}[n] || String(t?.message || "");
			if (!s) return;
			let c = r === "error" || n === "failed" ? "error" : n === "done" ? "success" : "info", l = { history: {
				trackId: `maintenance:${String(i || "db_restore").trim().toLowerCase() || "db_restore"}`,
				title: sm(i, g),
				detail: s,
				status: n,
				operation: String(i || "db_restore").trim().toLowerCase(),
				progress: cm(i, n),
				source: String(t?.name || "").trim() || "maintenance",
				forceStore: !0
			} };
			if (a && ![
				"started",
				"done",
				"failed"
			].includes(n)) {
				h(s, c, 0, l);
				return;
			}
			m(s, c, n === "done" || n === "failed" ? 2800 : 1800, l);
		} catch (e) {
			console.debug?.(e);
		}
	}, v(t, e, V.DB_RESTORE_STATUS, e._mjrDbRestoreStatusHandler);
	let C = (e) => {
		try {
			let t = Array.isArray(e?.detail?.ids) ? e.detail.ids.map((e) => String(e || "")).filter(Boolean) : [];
			if (!t.length) return;
			let n = s();
			n && d(n, t), $f(t);
		} catch (e) {
			console.debug?.(e);
		}
	};
	v(t, window, V.ASSETS_DELETED, C), t && typeof t == "object" && (t.api = e, t.assetsDeletedHandler = C), console.debug("[Majoor] Real-time listener registered");
}
// ui/features/runtime/entryDebugApi.ts
function um({ resolveNodeStreamModule: e }) {
	typeof window < "u" && (window.MajoorDebug = {
		exportMetrics: () => window.MajoorMetrics?.exportMetrics?.(),
		getMetrics: () => window.MajoorMetrics?.getMetricsReport?.(),
		resetMetrics: () => window.MajoorMetrics?.resetMetrics?.()
	}, console.debug?.("[Majoor] Debug commands available: window.MajoorDebug.exportMetrics(), window.MajoorDebug.getMetrics(), window.MajoorDebug.resetMetrics()"), window.MajoorNodeStream = {
		mode: "selection-only",
		listAdapters: ((t) => async (...n) => (await e())?.[t]?.(...n))("listAdapters"),
		async getKnownNodeSets() {
			let { getKnownNodeSets: e } = await import("./chunks/KnownNodesAdapter-ByQUkk5S.mjs");
			return e();
		}
	}, console.debug?.("[Majoor] NodeStream API: window.MajoorNodeStream.mode, .listAdapters(), .getKnownNodeSets()"));
}
// ui/features/geninfo/genInfoOverridePicker.ts
var dm = "Majoor.GenInfoOverridePicker", fm = "MajoorGenInfoOverride", pm = L("genInfoOverride.autoFillFromWorkflow", "Auto fill from workflow"), mm = L("genInfoOverride.pick", "Pick"), hm = {
	positive_prompt: [
		"positive_prompt",
		"prompt",
		"text"
	],
	negative_prompt: [
		"negative_prompt",
		"negative",
		"negative_text"
	],
	seed: ["seed", "noise_seed"],
	steps: ["steps"],
	cfg: ["cfg", "cfg_scale"],
	sampler: ["sampler", "sampler_name"],
	scheduler: ["scheduler"],
	model: [
		"model",
		"ckpt_name",
		"checkpoint"
	],
	vae: ["vae", "vae_name"],
	clip: ["clip", "clip_name"]
}, gm = [
	{
		field: "positive_prompt",
		label: "prompt"
	},
	{
		field: "negative_prompt",
		label: "negative"
	},
	{
		field: "model",
		label: "model"
	},
	{
		field: "vae",
		label: "vae"
	},
	{
		field: "clip",
		label: "clip"
	},
	{
		field: "seed",
		label: "seed"
	},
	{
		field: "steps",
		label: "steps"
	},
	{
		field: "cfg",
		label: "cfg"
	},
	{
		field: "sampler",
		label: "sampler"
	},
	{
		field: "scheduler",
		label: "scheduler"
	},
	{
		field: "denoise",
		label: "denoise"
	}
], _m = 0x10000000000000000, vm = !1, ym = !1;
function bm(e, t) {
	let n = (e.widgets ?? []).find((e) => e?.name === t);
	if (n && n.value !== void 0 && n.value !== null && String(n.value).trim() !== "") return n.value;
	let r = Array.isArray(e.widgets_values) ? e.widgets_values : [], i = (Array.isArray(e.widgets) ? e.widgets : []).findIndex((e) => e?.name === t);
	return i >= 0 ? r[i] : void 0;
}
function xm(e, t, n, r, i) {
	if (r == null || String(r).trim() === "") return;
	let a = `${n}:${String(r).trim()}`;
	t.has(a) || (t.add(a), e.push({
		field: n,
		label: n.replace(/_/g, " "),
		value: r,
		source: i
	}));
}
function Sm(e, t, n) {
	let r = t.toLowerCase();
	return !!((hm[e] ?? [e]).some((e) => r === e || r.includes(e)) || e === "positive_prompt" && r === "text" && n.toLowerCase().includes("positive") || e === "negative_prompt" && (r.includes("negative") || n.toLowerCase().includes("negative")));
}
function Cm(e, t = null) {
	let n = [], r = /* @__PURE__ */ new Set();
	for (let { graph: i, label: a } of kr(e)) for (let e of Dr(i)) {
		if (String(e?.comfyClass || e?.type || "") === fm) continue;
		let i = String(e?.title || e?.comfyClass || e?.type || `Node ${e?.id ?? ""}`).trim(), o = a === "Workflow" ? i : `${a} / ${i}`;
		for (let [t, i] of Object.entries(hm)) for (let a of i) xm(n, r, t, bm(e, a), o);
		let s = Array.isArray(e.widgets) ? e.widgets : [], c = Array.isArray(e.widgets_values) ? e.widgets_values : [];
		s.forEach((e, a) => {
			let s = String(e?.name || "").toLowerCase(), l = e?.value ?? c[a];
			s.includes("positive") || s === "text" && String(i).toLowerCase().includes("positive") ? xm(n, r, "positive_prompt", l, o) : s.includes("negative") && xm(n, r, "negative_prompt", l, o), t && Sm(t, s, i) && xm(n, r, t, l, `${o} / ${e?.name || `widget ${a + 1}`}`);
		});
	}
	return t ? n.filter((e) => e.field === t).slice(0, 120) : n.slice(0, 80);
}
function wm(e, t) {
	return (e.widgets ?? []).find((e) => e?.name === t);
}
function Tm(e) {
	let t = wm(e, "seed");
	t && (t.options = {
		...t.options ?? {},
		min: -1,
		max: _m,
		control_after_generate: !1
	});
}
function Em(e, t) {
	return t === "positive_prompt" ? e?.prompt ?? e?.positive_prompt : t === "negative_prompt" ? e?.negative_prompt ?? e?.negative : t === "loras_json" && Array.isArray(e?.loras) ? JSON.stringify(e.loras) : t === "custom_info_json" && Array.isArray(e?.custom_info) ? JSON.stringify(e.custom_info) : e?.[t];
}
function Dm(e, t) {
	if (!e || !t || typeof t != "object") return 0;
	Tm(e);
	let n = 0;
	for (let r of [
		"positive_prompt",
		"negative_prompt",
		"seed",
		"steps",
		"cfg",
		"sampler",
		"scheduler",
		"model",
		"vae",
		"clip",
		"denoise",
		"loras_json",
		"workflow_notes",
		"custom_info_json"
	]) {
		let i = Em(t, r);
		if (i == null) continue;
		let a = wm(e, r);
		a && (Om(a, i, e, r), km(a, i), n += 1);
	}
	return n;
}
function Om(e, t, n, r) {
	if (r !== "seed") {
		Vt(e, t, n);
		return;
	}
	let i = Number(t);
	if (Number.isFinite(i)) {
		e.options = {
			...e.options ?? {},
			min: -1,
			max: _m,
			control_after_generate: !1
		}, e.value = Math.trunc(i);
		try {
			e.callback?.(e.value, O()?.canvas ?? null, n, null, e);
		} catch {}
	}
}
function km(e, t) {
	let n = String(t ?? ""), r = [
		e?.inputEl,
		e?.element,
		e?.el,
		e?.cachedDeepestByFrame?.widget?.inputEl,
		e?.cachedDeepestByFrame?.widget?.element,
		e?.cachedDeepestByFrame?.widget?.el
	];
	for (let e of r) if (e && typeof e == "object" && "value" in e) try {
		e.value = n;
	} catch {}
}
function Am(e, t, n) {
	let r = Fm({ detail: { output: t } });
	if (r && Dm(e, r)) try {
		e.setSize?.(e.computeSize?.()), e.graph?.setDirtyCanvas?.(!0, !0), e.graph?.change?.(), n?.graph?.setDirtyCanvas?.(!0, !0), n?.graph?.change?.(), n?.canvas?.setDirty?.(!0, !0), n?.canvas?.draw?.(!0, !0);
	} catch {}
}
function jm(e, t, n = null) {
	let r = n || t.field, i = wm(e, r);
	i && (Om(i, t.value, e, r), km(i, t.value));
}
function Mm(e) {
	return !e || e.value === void 0 || e.value === null || String(e.value).trim() === "";
}
function Nm(e, t) {
	let n = Cm(t), r = 0;
	for (let t of Object.keys(hm)) {
		let i = wm(e, t);
		if (!i || !Mm(i)) continue;
		let a = n.find((e) => e.field === t);
		a && (Om(i, a.value, e, t), km(i, a.value), r += 1);
	}
	return t?.graph?.setDirtyCanvas?.(!0, !0), t?.graph?.change?.(), A({
		summary: "Majoor Gen Info",
		detail: r ? `Filled ${r} empty override fields.` : "No empty matching fields found."
	}, r ? "success" : "warning", 3e3), r;
}
function Pm(e, t) {
	if (e && String(e?.comfyClass || e?.type || "") === fm && (Tm(e), !(e.widgets ?? []).some((e) => e?.name === pm) && typeof e.addWidget == "function")) {
		e.addWidget("button", pm, null, () => Nm(e, t));
		for (let n of gm) {
			let r = `${mm} ${n.label}`;
			(e.widgets ?? []).some((e) => e?.name === r) || e.addWidget("button", r, null, () => Lm(e, t, n.field));
		}
		try {
			e.setSize?.(e.computeSize?.()), t?.graph?.setDirtyCanvas?.(!0, !0);
		} catch {}
	}
}
function Fm(e) {
	let t = e?.detail?.output, n = t?.majoor_geninfo_override ?? t?.ui?.majoor_geninfo_override, r = Array.isArray(n) ? n[0] : n;
	return r && typeof r == "object" ? r : null;
}
function Im(e) {
	if (ym) return;
	let t = e?.api;
	t && typeof t.addEventListener == "function" && (ym = !0, t.addEventListener("executed", (t) => {
		let n = t?.detail?.node ?? t?.detail?.display_node;
		if (!n) return;
		let r = Or(e, n);
		r && String(r?.comfyClass || r?.type || "") === fm && Am(r, t?.detail?.output, e);
	}));
}
function Lm(e, t, n = null) {
	let r = Cm(t, n);
	if (!r.length) {
		A({
			summary: "Majoor Gen Info",
			detail: n ? `No widget value found for ${n}.` : "No workflow parameters found."
		}, "warning", 3e3);
		return;
	}
	let i = document.createElement("div");
	i.style.cssText = "position:fixed;inset:0;z-index:1000000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center";
	let a = document.createElement("div");
	a.style.cssText = "width:min(720px,92vw);max-height:80vh;overflow:auto;background:#202020;color:#eee;border:1px solid #555;border-radius:8px;padding:12px;box-shadow:0 16px 48px rgba(0,0,0,.55);font:12px sans-serif";
	let o = n ? L("genInfoOverride.pickField", "Pick {field}", { field: n.replace(/_/g, " ") }) : L("genInfoOverride.pickFromWorkflow", "Pick Gen Info from workflow");
	a.innerHTML = "<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:10px\"><strong></strong><button data-close style=\"background:#333;color:#eee;border:1px solid #555;border-radius:4px;padding:4px 8px;cursor:pointer\"></button></div>";
	let s = a.querySelector("strong");
	s && (s.textContent = o);
	let c = a.querySelector("[data-close]");
	c && (c.textContent = L("dialog.close", "Close"));
	for (let t of r) {
		let r = document.createElement("button");
		r.type = "button", r.style.cssText = "width:100%;display:grid;grid-template-columns:130px 1fr 150px;gap:8px;text-align:left;background:#2b2b2b;color:#eee;border:1px solid #3d3d3d;border-radius:5px;padding:7px;margin:5px 0;cursor:pointer", r.innerHTML = `<span style="color:#7ec8ff">${t.label}</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span><span style="opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span>`, r.children[1].textContent = String(t.value), r.children[2].textContent = t.source, r.onclick = () => {
			jm(e, t, n), i.remove();
		}, a.appendChild(r);
	}
	i.appendChild(a), a.querySelector("[data-close]")?.addEventListener("click", () => i.remove()), i.addEventListener("click", (e) => {
		e.target === i && i.remove();
	}), document.body.appendChild(i);
}
function Rm(e, t) {
	if (String(e?.comfyClass || e?.type || "") !== fm) return [];
	let n = [{
		content: L("genInfoOverride.pickFromWorkflow", "Pick Gen Info from workflow"),
		callback: () => Lm(e, t)
	}];
	for (let r of gm) n.push({
		content: `Pick ${r.label}`,
		callback: () => Lm(e, t, r.field)
	});
	return n.push({
		content: pm,
		callback: () => Nm(e, t)
	}), n;
}
function zm(e = null) {
	if (vm) return;
	let t = e || O();
	!t || typeof t.registerExtension != "function" ? setTimeout(() => zm(e), 100) : (vm = !0, Im(t), t.registerExtension({
		name: dm,
		async nodeCreated(e) {
			Pm(e, t);
		},
		getNodeMenuItems(e) {
			return Rm(e, t);
		}
	}), setTimeout(() => {
		for (let { graph: e } of kr(t)) for (let n of Dr(e)) Pm(n, t);
	}, 0));
}
// ui/vue/composables/useDragDrop.ts
function Bm() {
	let e = null;
	Qn(() => {
		try {
			e = Us() ?? null;
		} catch (e) {
			console.warn("[Majoor] useDragDrop: init failed", e);
		}
	}), ar(() => {
		try {
			e?.({ force: !0 });
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Ws({ force: !0 });
		} catch (e) {
			console.debug?.(e);
		}
		e = null;
	});
}
// ui/vue/GlobalRuntime.vue
var Vm = /* @__PURE__ */ nr({
	__name: "GlobalRuntime",
	setup(e) {
		let t = tr(() => import("./chunks/ViewerPortal-CJVP_VeS.mjs")), n = $(!1), r = [
			V.OPEN_VIEWER,
			V.MFV_OPEN,
			V.MFV_TOGGLE,
			V.MFV_LIVE_TOGGLE,
			V.MFV_PREVIEW_TOGGLE,
			V.MFV_NODESTREAM_TOGGLE,
			V.MFV_POPOUT
		], i = [];
		function a(e) {
			let t = String(e?.type || "");
			t && (!n.value || i.length) && (i.push({
				type: t,
				detail: e?.detail ?? null
			}), n.value = !0);
		}
		function o() {
			let e = i.splice(0);
			for (let { type: t, detail: n } of e) try {
				window.dispatchEvent(new CustomEvent(t, { detail: n }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		return Bm(), Qn(() => {
			for (let e of r) try {
				window.addEventListener(e, a, { once: !1 });
			} catch (e) {
				console.debug?.(e);
			}
		}), ar(() => {
			for (let e of r) try {
				window.removeEventListener(e, a);
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, r) => n.value ? (J(), Yn(Q(t), {
			key: 0,
			onReady: o
		})) : G("", !0);
	}
}), Hm = {
	gridRenderCount: 0,
	gridRenderTotalMs: 0,
	searchQueryCount: 0,
	searchQueryTotalMs: 0,
	apiCallCount: 0,
	apiCallTotalMs: 0,
	apiErrorCount: 0,
	thumbnailLoadCount: 0,
	thumbnailLoadFailures: 0,
	errorCounts: {}
}, Um = /* @__PURE__ */ new Map();
function Wm(e) {
	let t = performance.now();
	Um.set(e, t);
	try {
		performance.mark(`${e}-start`);
	} catch {}
}
function Gm(e, t) {
	let n = Um.get(e);
	if (!n) return console.warn(`[Majoor Metrics] Timer not found: ${e}`), 0;
	let r = performance.now() - n;
	if (Um.delete(e), t) {
		let e = `${t}Count`, n = `${t}TotalMs`, i = Hm;
		typeof i[e] == "number" && (i[e]++, i[n] += r);
	}
	r > 100 && console.log(`[Majoor Metrics] ${e}: ${r.toFixed(2)}ms`);
	try {
		performance.mark(`${e}-end`), performance.measure(e, `${e}-start`, `${e}-end`);
	} catch {}
	return r;
}
function Km(e) {
	return Um.has(e);
}
function qm(e) {
	try {
		performance.mark(`${e}-start`);
	} catch {}
}
function Jm(e) {
	try {
		performance.mark(`${e}-end`), performance.measure(e, `${e}-start`, `${e}-end`);
		let t = performance.getEntriesByName(e)[0]?.duration || 0;
		return t > 100 && console.log(`[Majoor Metrics] Measure ${e}: ${t.toFixed(2)}ms`), t;
	} catch {
		return null;
	}
}
function Ym(e, t = !1) {
	Hm.apiCallCount++, Hm.apiCallTotalMs += e, t && Hm.apiErrorCount++;
}
function Xm(e) {
	Hm.gridRenderCount++, Hm.gridRenderTotalMs += e;
}
function Zm(e) {
	Hm.searchQueryCount++, Hm.searchQueryTotalMs += e;
}
function Qm(e) {
	Hm.thumbnailLoadCount++, e || Hm.thumbnailLoadFailures++;
}
function $m(e, t) {
	Hm.errorCounts[e] = (Hm.errorCounts[e] || 0) + 1;
}
function eh() {
	return {
		...Hm,
		averages: {
			gridRenderMs: Hm.gridRenderCount > 0 ? Hm.gridRenderTotalMs / Hm.gridRenderCount : 0,
			searchQueryMs: Hm.searchQueryCount > 0 ? Hm.searchQueryTotalMs / Hm.searchQueryCount : 0,
			apiCallMs: Hm.apiCallCount > 0 ? Hm.apiCallTotalMs / Hm.apiCallCount : 0
		},
		rates: {
			apiErrorRate: Hm.apiCallCount > 0 ? (Hm.apiErrorCount / Hm.apiCallCount * 100).toFixed(2) + "%" : "0%",
			thumbnailFailureRate: Hm.thumbnailLoadCount > 0 ? (Hm.thumbnailLoadFailures / Hm.thumbnailLoadCount * 100).toFixed(2) + "%" : "0%"
		}
	};
}
function th(e) {
	let t = `${e}Count`, n = `${e}TotalMs`, r = Hm, i = r[t], a = r[n];
	return i > 0 ? a / i : 0;
}
function nh() {
	let e = Hm;
	Object.keys(e).forEach((t) => {
		typeof e[t] == "number" ? e[t] = 0 : typeof e[t] == "object" && (e[t] = {});
	}), Um.clear(), console.log("[Majoor Metrics] Metrics reset");
}
function rh() {
	let e = eh();
	console.group("[Majoor Assets Manager] Performance Metrics"), console.table({
		"Grid Renders": e.gridRenderCount,
		"Avg Grid Render": `${e.averages.gridRenderMs.toFixed(2)}ms`,
		"Search Queries": e.searchQueryCount,
		"Avg Search": `${e.averages.searchQueryMs.toFixed(2)}ms`,
		"API Calls": e.apiCallCount,
		"Avg API Call": `${e.averages.apiCallMs.toFixed(2)}ms`,
		"API Errors": e.apiErrorCount,
		"API Error Rate": e.rates.apiErrorRate,
		"Thumbnail Loads": e.thumbnailLoadCount,
		"Thumbnail Failures": e.thumbnailLoadFailures,
		"Failure Rate": e.rates.thumbnailFailureRate
	}), Object.keys(Hm.errorCounts).length > 0 && console.log("Error Counts:", Hm.errorCounts), console.groupEnd();
}
typeof window < "u" && (window.MajoorMetrics = {
	startTimer: Wm,
	endTimer: Gm,
	hasTimer: Km,
	mark: qm,
	measure: Jm,
	trackApiCall: Ym,
	trackGridRender: Xm,
	trackSearchQuery: Zm,
	trackThumbnailLoad: Qm,
	trackError: $m,
	getMetricsReport: eh,
	getAverageDuration: th,
	resetMetrics: nh,
	exportMetrics: rh
});
// ui/features/status/emptyTrashAction.ts
var ih = null;
async function ah() {
	if (ih) return ih;
	let e = {};
	try {
		let t = await import("./chunks/client-C2-JSb3c.mjs").then((e) => e.t), n = Object.keys(t);
		for (let r of [
			"getTrashStatus",
			"emptyTrash",
			"getSecuritySettings"
		]) if (n.includes(r)) try {
			let n = t[r];
			e[r] = typeof n == "function" ? n : void 0;
		} catch {
			e[r] = void 0;
		}
	} catch {}
	return ih = e, e;
}
function oh(e, t, n, r) {
	try {
		return e.translate(t, n, r);
	} catch {
		return n;
	}
}
async function sh(e) {
	let t = (t, n, r) => oh(e, t, n, r), n = null;
	try {
		n = await e.getStatus();
	} catch (n) {
		return e.toast(String(n?.message || n || t("toast.trashStatusFailed", "Failed to check trash")), "error", 4500), "error";
	}
	if (!n?.ok) return e.toast(String(n?.error || t("toast.trashStatusFailed", "Failed to check trash")), "error", 4500), "error";
	let r = n?.data || {};
	if (r?.supported === !1) return e.toast(t("toast.trashUnsupported", "Trash is not supported on this platform"), "info", 3e3), "unsupported";
	let i = Number(r?.count) || 0;
	if (!i) return e.toast(t("toast.trashIsEmpty", "Trash is empty"), "info", 2200), "empty";
	let a = Number(r?.bytes) || 0, o = t("dialog.emptyTrash.confirm", "Permanently delete {count} trashed files ({size}) that came from Majoor's folders? This cannot be undone.", {
		count: i,
		size: e.formatBytes(a)
	}), s = !1;
	try {
		s = !!await e.confirm(o, t("dialog.emptyTrash.title", "Empty trash?"));
	} catch {
		s = !1;
	}
	if (!s) return "cancelled";
	let c = null;
	try {
		c = await e.empty();
	} catch (n) {
		return e.toast(String(n?.message || n || t("toast.trashEmptyFailed", "Failed to empty trash")), "error", 4500), "error";
	}
	if (!c?.ok) return e.toast(String(c?.error || t("toast.trashEmptyFailed", "Failed to empty trash")), "error", 4500), "error";
	let l = Number(c?.data?.removed) || 0, u = Array.isArray(c?.data?.failed) ? c.data.failed : [], d = Number(c?.data?.skipped_dirs) || 0;
	return e.toast(t("toast.trashRemoved", "{count} files removed ({size})", {
		count: l,
		size: e.formatBytes(Number(c?.data?.bytes) || 0)
	}), "success", 3200), u.length && e.toast(t("toast.trashFailures", "{count} entries could not be removed", { count: u.length }), "warning", 4500), d > 0 && e.toast(t("toast.trashSkippedDirs", "{count} directories in the trash were not removed", { count: d }), "warning", 4500), "removed";
}
// ui/features/status/StatusDot.ts
var ch = [{
	key: "exiftool",
	labelKey: "tool.exiftool",
	hintKey: "tool.exiftool.hint"
}, {
	key: "ffprobe",
	labelKey: "tool.ffprobe",
	hintKey: "tool.ffprobe.hint"
}], lh = !1, uh = null, dh = null, fh = "__MJR_STATUS_DOT_CACHE__", ph = {
	ACTIVE: "active",
	COOLDOWN: "cooldown",
	IDLE: "idle"
}, mh = {
	[ph.ACTIVE]: 2e3,
	[ph.COOLDOWN]: 1e4,
	[ph.IDLE]: 6e4
};
function hh(e) {
	lh = !!e;
	try {
		globalThis._mjrMaintenanceActive = lh;
	} catch (e) {
		console.debug?.(e);
	}
}
function gh(e) {
	let t = Number(e);
	if (!Number.isFinite(t) || t <= 0) return "0 B";
	let n = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB"
	], r = t, i = 0;
	for (; r >= 1024 && i < n.length - 1;) r /= 1024, i += 1;
	let a = r >= 100 ? 0 : r >= 10 ? 1 : 2;
	return `${r.toFixed(a)} ${n[i]}`;
}
function _h(e, t, n = null) {
	if (e && (e.replaceChildren(), (Array.isArray(t) ? t.filter((e) => e != null && String(e).trim() !== "") : []).forEach((t, n) => {
		n > 0 && e.appendChild(document.createElement("br")), e.appendChild(document.createTextNode(String(t)));
	}), n != null && String(n).trim() !== "")) {
		e.appendChild(document.createElement("br"));
		let t = document.createElement("span");
		t.style.fontSize = "11px", t.style.opacity = "0.6", t.textContent = String(n), e.appendChild(t);
	}
}
function vh(e, t = []) {
	if (!e) return;
	let n = Array.isArray(t) ? t.filter((e) => e && String(e.label || "").trim()) : [];
	if (!n.length) return;
	let r = document.createElement("div");
	r.className = "mjr-status-progress-list", r.style.cssText = "margin-top:8px;display:flex;flex-direction:column;gap:5px;min-width:220px;";
	for (let e of n) {
		let t = Math.max(0, Math.min(100, Number(e.percent) || 0)), n = document.createElement("div");
		n.className = "mjr-status-progress-row", n.style.cssText = "display:grid;grid-template-columns:minmax(72px,0.9fr) 1.8fr auto;gap:7px;align-items:center;";
		let i = document.createElement("span");
		i.className = "mjr-status-progress-label", i.textContent = String(e.label || ""), i.style.cssText = "font-size:10px;opacity:0.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
		let a = document.createElement("div");
		a.className = "mjr-status-progress-bar", a.style.cssText = "height:6px;border-radius:999px;background:rgba(255,255,255,0.12);overflow:hidden;";
		let o = document.createElement("div");
		o.className = "mjr-status-progress-fill", o.style.cssText = `height:100%;width:${t}%;border-radius:999px;background:${e.color || "var(--mjr-status-info, #64B5F6)"};`, a.appendChild(o);
		let s = document.createElement("span");
		s.className = "mjr-status-progress-value", s.textContent = String(e.value || `${Math.round(t)}%`), s.style.cssText = "font-size:10px;opacity:0.72;white-space:nowrap;text-align:right;", n.appendChild(i), n.appendChild(a), n.appendChild(s), r.appendChild(n);
	}
	e.appendChild(r);
}
function yh(e, { totalAssets: t = 0, withWorkflows: n = 0, withGenerationData: r = 0 } = {}) {
	let i = Math.max(0, Number(t || e?.total_assets || 0) || 0);
	if (i <= 0) return [];
	let a = (e, t = i) => {
		let n = Math.max(0, Number(e || 0) || 0), r = Math.max(1, Number(t || 0) || 1);
		return Math.round(n / r * 100);
	}, o = Number(e?.images || 0) || 0, s = Number(e?.videos || 0) || 0, c = Number(e?.audio || 0) || 0, l = Number(e?.model3d || e?.by_kind?.model3d || 0) || 0, u = Math.max(0, Number(e?.enrichment_queue_length || 0) || 0), d = Math.max(i, i + u);
	return [
		{
			label: "Images",
			percent: a(o),
			value: `${o.toLocaleString()} / ${a(o)}%`,
			color: "var(--mjr-badge-image, #2196F3)"
		},
		{
			label: "Videos",
			percent: a(s),
			value: `${s.toLocaleString()} / ${a(s)}%`,
			color: "var(--mjr-badge-video, #F44336)"
		},
		c || l ? {
			label: "Other",
			percent: a(c + l),
			value: `${(c + l).toLocaleString()} / ${a(c + l)}%`,
			color: "var(--mjr-status-browser, #26A69A)"
		} : null,
		{
			label: "Workflows",
			percent: a(n),
			value: `${Number(n || 0).toLocaleString()} / ${a(n)}%`,
			color: "var(--mjr-status-success, #4CAF50)"
		},
		{
			label: "Gen data",
			percent: a(r),
			value: `${Number(r || 0).toLocaleString()} / ${a(r)}%`,
			color: "var(--mjr-status-warning, #FFA726)"
		},
		u ? {
			label: "Enrich queue",
			percent: a(u, d),
			value: `${u.toLocaleString()} pending`,
			color: "var(--mjr-status-info, #64B5F6)"
		} : null
	].filter(Boolean);
}
function bh(e, t, n) {
	if (!e) return;
	e.replaceChildren(), e.appendChild(document.createTextNode(String(t || ""))), e.appendChild(document.createElement("br"));
	let r = document.createElement("span");
	r.style.fontSize = "11px", r.style.opacity = "0.7", r.textContent = String(n || ""), e.appendChild(r);
}
function xh(e, t = "neutral", n = {}) {
	if (!e) return;
	e.dataset.mjrIndexTone = t;
	let r = n?.toast !== !1, i = {
		neutral: {
			color: "var(--mjr-status-neutral, #9e9e9e)",
			bg: "var(--bg-color, #1a1a1a)",
			border: "var(--border-color, #333)",
			glow: "transparent"
		},
		info: {
			color: "var(--mjr-status-info, #64B5F6)",
			bg: "linear-gradient(135deg, rgba(33,150,243,0.14) 0%, rgba(100,181,246,0.08) 100%)",
			border: "rgba(33,150,243,0.55)",
			glow: "rgba(33,150,243,0.15)"
		},
		success: {
			color: "var(--mjr-status-success, #4CAF50)",
			bg: "linear-gradient(135deg, rgba(76,175,80,0.16) 0%, rgba(139,195,74,0.08) 100%)",
			border: "rgba(76,175,80,0.55)",
			glow: "rgba(76,175,80,0.16)"
		},
		warning: {
			color: "var(--mjr-status-warning, #FFA726)",
			bg: "linear-gradient(135deg, rgba(255,167,38,0.18) 0%, rgba(255,193,7,0.08) 100%)",
			border: "rgba(255,167,38,0.58)",
			glow: "rgba(255,167,38,0.18)"
		},
		error: {
			color: "var(--mjr-status-error, #f44336)",
			bg: "linear-gradient(135deg, rgba(244,67,54,0.18) 0%, rgba(239,83,80,0.08) 100%)",
			border: "rgba(244,67,54,0.62)",
			glow: "rgba(244,67,54,0.2)"
		},
		browser: {
			color: "var(--mjr-status-browser, #26A69A)",
			bg: "linear-gradient(135deg, rgba(0,150,136,0.18) 0%, rgba(38,166,154,0.08) 100%)",
			border: "rgba(0,150,136,0.58)",
			glow: "rgba(0,150,136,0.18)"
		},
		workflow: {
			color: "var(--mjr-status-workflow, #d481c3)",
			bg: "linear-gradient(135deg, rgba(186,104,200,0.20) 0%, rgba(244,143,177,0.14) 100%)",
			border: "rgba(216,127,186,0.62)",
			glow: "rgba(198,120,194,0.22)"
		}
	}, a = i[t] || i.neutral, o = String(e.dataset?.mjrStatusTone || "neutral");
	if (e.style.setProperty("--mjr-status-color", a.color), e.style.background = a.bg, e.style.borderColor = a.border, e.style.boxShadow = `0 0 0 1px ${a.glow} inset`, e.dataset.mjrStatusTone = t, r && t !== o) {
		let n = Date.now();
		if (n - (Number(e._mjrStatusToastAt || 0) || 0) >= 4e3) {
			e._mjrStatusToastAt = n;
			let r = {
				info: L("status.toast.info", "Index status: checking"),
				success: L("status.toast.success", "Index status: ready"),
				warning: L("status.toast.warning", "Index status: attention needed"),
				error: L("status.toast.error", "Index status: error"),
				browser: L("status.toast.browser", "Index status: browser scope"),
				workflow: L("status.toast.workflow", "Index status: workflow scope")
			}, i = t === "error" ? "error" : t === "warning" ? "warning" : t === "success" ? "success" : "info";
			try {
				A(r[t] || r.info, i, 1800, { noHistory: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
}
function Sh(e) {
	let t = String(e || "").toLowerCase();
	return t === "all" ? L("scope.allFull", "All (Inputs + Outputs)") : t === "input" || t === "inputs" ? L("scope.input", "Inputs") : t === "custom" ? L("scope.custom", "Browser") : t === "workflow" ? L("scope.workflow", "Workflow") : L("scope.output", "Outputs");
}
function Ch(e, t = "") {
	if (!e || typeof e != "object") return t ? L("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: Sh(t) }) : L("status.watcher.disabled", "Watcher: disabled");
	let n = !!e.enabled, r = e.scope ? String(e.scope) : "";
	return n ? r ? L("status.watcher.enabledScoped", `Watcher: enabled (${r})`, { scope: Sh(r) }) : L("status.watcher.enabled", "Watcher: enabled") : r || t ? L("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: Sh(t && r && r !== t ? t : r || t) }) : L("status.watcher.disabled", "Watcher: disabled");
}
function wh(e = "status-action") {
	try {
		window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: String(e || "status-action") } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function Th(e = "status-action", t = {}) {
	try {
		window?.dispatchEvent?.(new CustomEvent("mjr-grid-dirty", { detail: {
			reason: String(e || "status-action"),
			...t
		} }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function Eh(e = "") {
	return await Tt(L("dialog.vectorsReset.keepQuestion", "Keep existing AI vectors?\n\nConfirm = keep vectors\nCancel = continue without vectors"), e || L("dialog.vectorsReset.title", "AI vectors"));
}
function Dh(e = {}) {
	let t = typeof e?.getScanContext == "function" ? e.getScanContext : null;
	hh(!1);
	let n = document.createElement("div");
	n.style.cssText = "margin-bottom: 20px; padding: 12px; background: var(--bg-color, #1a1a1a); border-radius: 6px; border: 1px solid var(--border-color, #333); cursor: pointer; transition: all 0.2s;", xh(n, "info", { toast: !1 });
	let r = document.createElement("div");
	r.style.cssText = "display: flex; align-items: center; gap: 10px; margin-bottom: 8px;";
	let i = document.createElement("span");
	i.id = "mjr-status-dot", i.style.cssText = "width: 12px; height: 12px; border-radius: 50%; background: var(--mjr-status-info, #64B5F6); display: inline-block; cursor: pointer;";
	let a = document.createElement("span");
	a.id = "mjr-status-title", a.style.cssText = "font-weight: 500; font-size: 13px; cursor: pointer;";
	let o = document.createElement("span");
	o.id = "mjr-status-title-indicator", o.style.marginRight = "6px", o.textContent = "v", a.appendChild(o), a.appendChild(document.createTextNode(L("status.indexStatus", "Index Status"))), r.appendChild(i), r.appendChild(a);
	let s = document.createElement("button");
	s.id = "mjr-status-scan", s.className = "mjr-btn mjr-status-scan", s.type = "button", s.textContent = L("btn.scan", "Scan"), r.appendChild(s);
	let c = document.createElement("div");
	c.id = "mjr-status-body", c.style.marginLeft = "22px";
	let l = document.createElement("div");
	l.id = "mjr-status-text", l.style.cssText = "font-size: 12px; opacity: 0.8;", l.textContent = L("status.checking");
	let u = document.createElement("div");
	u.id = "mjr-status-capabilities", u.style.cssText = "font-size: 11px; opacity: 0.75; margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap;", u.textContent = L("status.discoveringTools"), c.appendChild(l), c.appendChild(u);
	let d = document.createElement("div");
	d.id = "mjr-tools-status", d.style.cssText = "font-size: 11px; opacity: 0.7; margin-top: 10px;", d.textContent = L("status.toolStatusChecking", "Tool status: checking..."), c.appendChild(d);
	let f = document.createElement("div");
	f.style.cssText = "margin-top: 10px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap;";
	let p = document.createElement("select");
	p.style.cssText = "\n        min-width: 240px;\n        padding: 4px 8px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,255,255,0.2);\n        background: rgba(255,255,255,0.04);\n        color: inherit;\n    ", p.title = L("status.dbBackupSelectHint", "Select a DB backup to restore");
	let m = !1, _ = null, y = (e) => {
		p.replaceChildren();
		let t = document.createElement("option");
		t.value = "", t.textContent = String(e || ""), t.disabled = !0, t.selected = !0, p.appendChild(t), m = !1, p.disabled = !0, _ && (_.disabled = !0);
	};
	y(L("status.dbBackupLoading", "Loading DB backups..."));
	let b = async (e = "") => {
		try {
			let t = await Be();
			if (!t?.ok) {
				y(L("status.dbBackupNone", "No DB backup found"));
				return;
			}
			let n = Array.isArray(t?.data?.items) ? t.data.items : [];
			if (!n.length) {
				y(L("status.dbBackupNone", "No DB backup found"));
				return;
			}
			p.replaceChildren();
			let r = !1;
			for (let t of n) {
				let n = String(t?.name || "");
				if (!n) continue;
				let i = Number(t?.mtime || 0), a = Number(t?.size_bytes || 0), o = i > 0 ? (/* @__PURE__ */ new Date(i * 1e3)).toLocaleString() : "", s = `${n}${o ? ` (${o}` : ""}${a > 0 ? `, ${gh(a)}` : ""}${o ? ")" : ""}`, c = document.createElement("option");
				c.value = n, c.textContent = s, e && e === n && (c.selected = !0, r = !0), p.appendChild(c);
			}
			m = p.childNodes.length > 0, p.disabled = !m, m && !r && p.childNodes[0] && (p.value = String(p.childNodes[0]?.value || "")), _ && (_.disabled = !m);
		} catch {
			y(L("status.dbBackupNone", "No DB backup found"));
		}
	};
	b(), f.appendChild(p);
	let x = document.createElement("button");
	x.type = "button", x.textContent = L("btn.dbSave", "Save DB"), x.title = L("status.dbSaveHint", "Save a DB snapshot into archive folder"), x.style.cssText = "\n        padding: 5px 10px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(120,200,255,0.35);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n    ", x.onclick = async (e) => {
		e.stopPropagation(), hh(!0);
		let r = x.textContent, a = !!_?.disabled;
		x.disabled = !0, _ && (_.disabled = !0), x.textContent = L("btn.saving", "Saving..."), i.style.background = "var(--mjr-status-info, #64B5F6)", xh(n, "info");
		try {
			let e = await ge();
			if (e?.ok) {
				let t = String(e?.data?.name || "").trim(), n = Number(e?.data?.size_bytes || 0);
				A(L("toast.dbSaveSuccess", "Database backup saved"), "success", 2200, { history: {
					title: L("btn.dbSave", "Save DB"),
					detail: t ? `${t}${n > 0 ? ` | ${gh(n)}` : ""}` : L("toast.dbSaveSuccess", "Database backup saved"),
					operation: "save_db",
					source: t || "archive",
					forceStore: !0
				} }), await b(t);
			} else A(e?.error || L("toast.dbSaveFailed", "Failed to save DB backup"), "error");
		} catch (e) {
			A(e?.message || L("toast.dbSaveFailed", "Failed to save DB backup"), "error");
		} finally {
			hh(!1), x.disabled = !1, _ && (_.disabled = a || !m), x.textContent = r;
			try {
				let e = t ? t() : null;
				await Ih(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, f.appendChild(x), _ = document.createElement("button"), _.type = "button", _.textContent = L("btn.dbRestore", "Restore"), _.title = L("status.dbRestoreHint", "Restore selected DB backup"), _.style.cssText = "\n        padding: 5px 10px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,180,80,0.35);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n    ", _.onclick = async (e) => {
		e.stopPropagation();
		let r = String(p.value || "");
		if (!r) {
			A(L("toast.dbRestoreSelect", "Select a DB backup first"), "warning", 2e3);
			return;
		}
		if (!await Tt(`${L("dialog.dbRestore.confirm", "Restore selected DB backup? Current DB will be replaced.")}\n\n${r}`, L("btn.dbRestore", "Restore DB"))) return;
		A(L("toast.dbRestoreStarted", "DB restore started"), "info", 1800, { history: {
			trackId: "maintenance:restore_db",
			title: L("btn.dbRestore", "Restore DB"),
			detail: r,
			operation: "restore_db",
			source: r,
			status: "started",
			forceStore: !0
		} }), hh(!0);
		let a = _.textContent, o = !!x.disabled;
		_.disabled = !0, x.disabled = !0, p.disabled = !0, _.textContent = L("btn.restoring", "Restoring..."), i.style.background = "var(--mjr-status-warning, #FFA726)", xh(n, "warning");
		try {
			let e = await ue({
				name: r,
				useLatest: !1
			});
			e?.ok ? await b(String(e?.data?.name || r || "")) : A(e?.error || L("toast.dbRestoreFailed", "Failed to restore DB backup"), "error");
		} catch (e) {
			A(e?.message || L("toast.dbRestoreFailed", "Failed to restore DB backup"), "error");
		} finally {
			hh(!1), _.disabled = !m, x.disabled = o, p.disabled = !m, _.textContent = a, wh("db-restore");
			try {
				let e = t ? t() : null;
				await Ih(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, f.appendChild(_), c.appendChild(f);
	let C = document.createElement("div");
	C.style.cssText = "margin-top: 10px; display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap;";
	let w = document.createElement("div");
	w.style.cssText = "margin-top: 8px; font-size: 11px; opacity: 0.9; line-height: 1.35; white-space: pre-wrap;", w.textContent = "";
	let T = (e, t = "neutral") => {
		let n = String(e || "").trim();
		w.textContent = n, n ? t === "error" ? (w.style.color = "var(--error-text-color, #ff8a80)", w.style.opacity = "1") : t === "success" ? (w.style.color = "var(--success-text-color, #a5d6a7)", w.style.opacity = "1") : t === "info" ? (w.style.color = "var(--input-text, #cfd8dc)", w.style.opacity = "0.95") : (w.style.color = "inherit", w.style.opacity = "0.9") : (w.style.color = "inherit", w.style.opacity = "0.9");
	}, E, D = document.createElement("button");
	D.type = "button", D.textContent = L("btn.resetIndex"), D.title = L("status.resetIndexHint", "Reset index cache (requires allowResetIndex in settings)."), D.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,255,255,0.25);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", D.onmouseenter = () => {
		D.style.borderColor = "rgba(255,255,255,0.6)", D.style.background = "rgba(255,255,255,0.08)";
	}, D.onmouseleave = () => {
		D.style.borderColor = "rgba(255,255,255,0.25)", D.style.background = "transparent";
	}, D.onclick = async (e) => {
		e.stopPropagation();
		let r = await Eh(L("btn.resetIndex", "Reset index"));
		if (!await Tt(r ? L("dialog.resetIndex.confirmKeepVectors", "This will reset index data and rescan files while keeping existing AI vectors.\n\nContinue?") : L("dialog.resetIndex.msg", "This will delete the database and rescan all files. Continue?"), L("dialog.resetIndex.title", "Reset index?"))) return;
		hh(!0);
		let a = D.textContent;
		D.disabled = !0, E.disabled = !0, D.textContent = L("btn.resetting"), i.style.background = "var(--mjr-status-info, #64B5F6)", xh(n, "info");
		try {
			let e = t ? t() : {}, a = String(e?.scope || "output").toLowerCase(), o = e?.customRootId || e?.custom_root_id || e?.root_id || null, s = a === "custom" && !o;
			(await $e({
				scope: s ? "all" : a,
				customRootId: s ? null : o,
				reindex: !0,
				maintenance_force: !0,
				hard_reset_db: a === "all" && !r,
				clear_scan_journal: !0,
				clear_metadata_cache: !0,
				clear_asset_metadata: !0,
				clear_assets: !r,
				preserve_vectors: r,
				rebuild_fts: !0
			}))?.ok ? (i.style.background = "var(--mjr-status-success, #4CAF50)", xh(n, "success")) : (i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error"));
		} catch {
			i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error");
		} finally {
			hh(!1), D.disabled = !1, E.disabled = !1, D.textContent = a, wh("index-reset");
			try {
				let e = t ? t() : null;
				await Ih(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	let O = document.createElement("button");
	O.type = "button", O.textContent = "Backfill vectors", O.title = "Compute missing AI vector embeddings for existing assets.", O.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(0, 188, 212, 0.45);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", O.onmouseenter = () => {
		O.style.borderColor = "rgba(0, 188, 212, 0.8)", O.style.background = "rgba(0, 188, 212, 0.12)";
	}, O.onmouseleave = () => {
		O.style.borderColor = "rgba(0, 188, 212, 0.45)", O.style.background = "transparent";
	}, O.onclick = async (e) => {
		e.stopPropagation();
		let r = t ? t() : {}, a = String(r?.scope || "output").toLowerCase(), o = String(r?.customRootId || r?.custom_root_id || r?.root_id || "").trim();
		if (a === "custom" && !o) {
			A(L("status.customBrowserScanDisabledHint", "Use Outputs, Inputs, or All to run indexing scans"), "warning", 2600), T("Backfill skipped - Browser scope has no selected custom root.", "warning");
			return;
		}
		let s = a || "output", c = Sh(s), d = { history: {
			trackId: `vector-backfill:status:${s}:${o || "default"}`,
			title: "Vector Backfill",
			source: c,
			operation: "vector_backfill",
			forceStore: !0
		} };
		hh(!0);
		let f = O.textContent, p = D.textContent;
		O.disabled = !0, D.disabled = !0, E.disabled = !0, O.textContent = "Backfilling...", T(`Backfill started (${c})...`, "info"), h({
			summary: "Vector Backfill",
			detail: `Started (${c})`
		}, "info", 0, { history: {
			...d.history,
			status: "started",
			detail: `Started (${c})`
		} }), i.style.background = "var(--mjr-status-info, #64B5F6)", xh(n, "info");
		try {
			let e = {
				scope: s,
				onProgress: (e) => {
					let t = String(e?.status || "").toLowerCase(), n = e?.progress || e?.result || {}, r = Number(n?.candidates || n?.processed || 0), i = Number(n?.candidate_total || r || 0), a = Number(n?.eligible_total || n?.total_assets || 0), o = Number(n?.indexed || 0), s = Number(n?.skipped || 0), l = Number(n?.errors || 0);
					if (t === "queued") T("Backfill queued...", "info"), h({
						summary: "Vector Backfill",
						detail: `Queued (${c})`
					}, "info", 0, { history: {
						...d.history,
						status: "queued",
						detail: `Queued (${c})`,
						progress: {
							current: 0,
							total: 1,
							percent: 0,
							label: "queued"
						}
					} });
					else if (t === "running" || r > 0 || i > 0 || a > 0 || o > 0 || s > 0 || l > 0) {
						let e = a > 0 ? `Indexed ${o}/${a} assets, candidates ${i}, skipped ${s}, errors ${l}` : `Candidates ${r}, indexed ${o}, skipped ${s}, errors ${l}`;
						T(a > 0 ? `Backfill running - indexed ${o}/${a} assets, candidates ${i}, skipped ${s}, errors ${l}` : `Backfill running - candidates ${r}, indexed ${o}, skipped ${s}, errors ${l}`, "info"), h({
							summary: "Vector Backfill",
							detail: e
						}, "info", 0, { history: {
							...d.history,
							status: "running",
							detail: e,
							progress: {
								current: a > 0 ? o : o + s + l,
								total: a > 0 ? a : Math.max(r, o + s + l),
								percent: a > 0 ? Math.round(o / a * 100) : Math.max(r, o + s + l) > 0 ? Math.round((o + s + l) / Math.max(r, o + s + l) * 100) : null,
								eligible_total: a > 0 ? a : void 0,
								candidate_total: i > 0 ? i : void 0,
								indexed: o,
								skipped: s,
								errors: l,
								label: "running"
							}
						} });
					}
				}
			};
			s === "custom" && o && (e.customRootId = o);
			let t = await S(64, e);
			if (t?.ok) {
				let e = String(t?.data?.status || "").toLowerCase(), r = !!t?.data?.pending || [
					"queued",
					"running",
					"pending"
				].includes(e), a = t?.data?.progress || {}, o = Number(t?.data?.processed ?? a?.candidates ?? 0), s = Number(t?.data?.indexed ?? a?.indexed ?? 0), c = Number(t?.data?.skipped ?? a?.skipped ?? 0), l = Number(t?.data?.errors ?? a?.errors ?? 0);
				if (r) {
					let e = String(t?.data?.backfill_id || "").trim(), r = L("toast.vectorBackfillRunning", "Vector backfill still running in background{job}.", { job: e ? ` (${e.slice(0, 8)})` : "" });
					A(r, "info", 4200, { history: {
						...d.history,
						status: "running",
						detail: `Running in background${e ? ` (${e.slice(0, 8)})` : ""}.`,
						progress: {
							current: s + c + l,
							total: Math.max(o, s + c + l),
							percent: Math.max(o, s + c + l) > 0 ? Math.round((s + c + l) / Math.max(o, s + c + l) * 100) : null,
							indexed: s,
							skipped: c,
							errors: l,
							label: "running"
						}
					} }), T(`Backfill running in background - candidates ${o}, indexed ${s}, skipped ${c}, errors ${l}`, "info"), i.style.background = "var(--mjr-status-info, #64B5F6)", xh(n, "info");
				} else A(L("toast.vectorBackfillComplete", "Vector backfill complete! Processed: {processed}, Indexed: {indexed}, Skipped: {skipped}", {
					processed: o,
					indexed: s,
					skipped: c
				}), "success", 3e3, { history: {
					...d.history,
					status: "succeeded",
					detail: `Processed ${o}, indexed ${s}, skipped ${c}`,
					progress: {
						current: o,
						total: o,
						percent: o > 0 ? 100 : null,
						indexed: s,
						skipped: c,
						errors: l,
						label: "done"
					}
				} }), T(`Backfill OK - processed ${o}, indexed ${s}, skipped ${c}`, "success"), i.style.background = "var(--mjr-status-success, #4CAF50)", xh(n, "success");
			} else {
				let e = String(t?.error || L("toast.vectorBackfillFailedGeneric", "Backfill failed")), r = String(t?.code || "").trim(), a = Number(t?.status || 0) || 0, o = [
					r ? `code=${r}` : "",
					a ? `status=${a}` : "",
					e
				].filter(Boolean).join(" | ");
				A(o, "error", 4500, { history: {
					...d.history,
					status: "failed",
					detail: o,
					progress: {
						label: "failed",
						errors: 1
					}
				} }), T(`Backfill ? - ${o}\nSee console for full payload.`, "error"), console.error("[Majoor] Vector backfill failed response", t), i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error");
			}
		} catch (e) {
			let t = String(e?.message || e || "Backfill failed");
			A(t, "error", 4500, { history: {
				...d.history,
				status: "failed",
				detail: t,
				progress: {
					label: "failed",
					errors: 1
				}
			} }), T(`Backfill EXCEPTION - ${t}\nSee console for stack trace.`, "error"), console.error("[Majoor] Vector backfill exception", e), i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error");
		} finally {
			hh(!1), O.disabled = !1, D.disabled = !1, E.disabled = !1, O.textContent = f, D.textContent = p, wh("vector-backfill");
			try {
				let e = t ? t() : null;
				await Ih(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, E = document.createElement("button"), E.type = "button", E.textContent = L("btn.memoryPurge", "Memory purge"), E.title = L("tooltip.memoryPurge", "Unload Majoor AI models, ask ComfyUI to unload loaded models, and clear torch cache when idle."), E.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(156, 204, 101, 0.45);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", E.onmouseenter = () => {
		E.style.borderColor = "rgba(156, 204, 101, 0.85)", E.style.background = "rgba(156, 204, 101, 0.12)";
	}, E.onmouseleave = () => {
		E.style.borderColor = "rgba(156, 204, 101, 0.45)", E.style.background = "transparent";
	}, E.onclick = async (e) => {
		e.stopPropagation();
		let r = E.textContent;
		E.disabled = !0, O.disabled = !0, D.disabled = !0, E.textContent = L("btn.memoryPurging", "Purging..."), T(L("status.memoryPurgeStarted", "Memory purge started..."), "info"), i.style.background = "var(--mjr-status-info, #64B5F6)", xh(n, "info");
		try {
			let e = await v();
			if (e?.ok) {
				let t = e?.data?.comfy_models ? L("toast.memoryPurgeComplete", "Memory purge complete. Majoor AI and ComfyUI model caches were released.") : L("toast.memoryPurgeCompleteMajoorOnly", "Memory purge complete. Majoor AI caches were released.");
				A(t, "success", 3200), T(t, "success"), i.style.background = "var(--mjr-status-success, #4CAF50)", xh(n, "success");
			} else {
				let t = String(e?.error || "Memory purge failed");
				A(t, "error", 4500), T(t, "error"), i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error");
			}
		} catch (e) {
			let t = String(e?.message || e || "Memory purge failed");
			A(t, "error", 4500), T(t, "error"), i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error");
		} finally {
			E.disabled = !1, O.disabled = !1, D.disabled = !1, E.textContent = r;
			try {
				let e = t ? t() : null;
				await Ih(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	let k = document.createElement("button");
	k.type = "button", k.textContent = L("btn.emptyTrash", "Empty trash"), k.title = L("status.emptyTrashHint", "Permanently remove files Majoor sent to the freedesktop trash (requires allowDelete in settings)."), k.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,167,38,0.45);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", k.onmouseenter = () => {
		k.style.borderColor = "rgba(255,167,38,0.85)", k.style.background = "rgba(255,167,38,0.12)";
	}, k.onmouseleave = () => {
		k.style.borderColor = "rgba(255,167,38,0.45)", k.style.background = "transparent";
	}, (async () => {
		try {
			let e = await ah();
			if (typeof e.getTrashStatus != "function") {
				k.style.display = "none";
				return;
			}
			let t = await e.getTrashStatus();
			if (t?.ok && t?.data?.supported === !1) {
				k.style.display = "none";
				return;
			}
			if (typeof e.getSecuritySettings == "function") {
				let t = await e.getSecuritySettings();
				t?.ok && t?.data?.prefs && t.data.prefs.allow_delete === !1 && (k.disabled = !0, k.title = L("status.emptyTrashDisabled", "Empty trash is disabled. Enable 'allow_delete' in settings or set MAJOOR_ALLOW_DELETE=1."));
			}
		} catch (e) {
			console.debug?.(e);
		}
	})(), k.onclick = async (e) => {
		e.stopPropagation(), hh(!0);
		let t = k.textContent;
		k.disabled = !0, D.disabled = !0, E.disabled = !0, k.textContent = L("btn.emptyTrashRunning", "Emptying...");
		try {
			let e = await ah();
			await sh({
				getStatus: e.getTrashStatus,
				empty: e.emptyTrash,
				confirm: (e, t) => Promise.resolve(Tt(e, t)),
				toast: (e, t, n, r) => A(e, t, n, r),
				formatBytes: gh,
				translate: (e, t, n) => L(e, t, n)
			});
		} finally {
			hh(!1), k.disabled = !1, D.disabled = !1, E.disabled = !1, k.textContent = t;
		}
	}, C.appendChild(O), C.appendChild(E), C.appendChild(D), C.appendChild(k), C.appendChild(O), C.appendChild(E), C.appendChild(D), c.appendChild(w);
	let j = document.createElement("button");
	j.type = "button", j.textContent = L("btn.deleteDb"), j.title = L("tooltip.deleteDb", "Force-delete database and rebuild from scratch"), j.style.cssText = "\n        padding: 5px 12px;\n        font-size: 11px;\n        border-radius: 6px;\n        border: 1px solid rgba(255,80,80,0.4);\n        background: transparent;\n        color: inherit;\n        cursor: pointer;\n        transition: border 0.2s, background 0.2s;\n    ", j.onmouseenter = () => {
		j.style.borderColor = "rgba(255,80,80,0.8)", j.style.background = "rgba(255,80,80,0.12)";
	}, j.onmouseleave = () => {
		j.style.borderColor = "rgba(255,80,80,0.4)", j.style.background = "transparent";
	}, j.onclick = async (e) => {
		e.stopPropagation();
		let r = await Eh(L("btn.deleteDb", "Delete DB"));
		if (!await Tt(r ? L("dialog.dbDelete.keepVectorsConfirm", "This will reset index data and keep existing AI vectors. Database files will not be force-deleted.\n\nContinue?") : L("dialog.dbDelete.confirm", "This will permanently delete the index database and rebuild it from scratch. All ratings, tags, and cached metadata will be lost.\n\nContinue?"), L("btn.deleteDb", "Delete DB"))) return;
		hh(!0);
		let a = j.textContent;
		j.disabled = !0, j.textContent = r ? L("btn.resetting", "Resetting...") : L("btn.deletingDb"), D.disabled = !0, E.disabled = !0, i.style.background = "var(--mjr-status-info, #64B5F6)", xh(n, "info");
		try {
			(r ? await $e({
				scope: "all",
				reindex: !0,
				maintenance_force: !0,
				hard_reset_db: !1,
				clear_scan_journal: !0,
				clear_metadata_cache: !0,
				clear_asset_metadata: !0,
				clear_assets: !1,
				preserve_vectors: !0,
				rebuild_fts: !0
			}) : await g())?.ok ? (globalThis._mjrCorruptToastShown = !1, i.style.background = "var(--mjr-status-success, #4CAF50)", xh(n, "success")) : (i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error"));
		} catch {
			i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error");
		} finally {
			hh(!1), j.disabled = !1, j.textContent = a, D.disabled = !1, E.disabled = !1, wh(r ? "index-reset-preserve-vectors" : "db-force-delete");
			try {
				let e = t ? t() : null;
				await Ih(i, l, u, e, null, { force: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, C.appendChild(j), c.appendChild(C), n.appendChild(r), n.appendChild(c);
	let M = n.querySelector("#mjr-status-title");
	M && M.addEventListener("click", (e) => {
		e.stopPropagation();
		let t = n.querySelector("#mjr-status-body");
		if (!t) return;
		let r = t.style.display === "none";
		Nh(n, !r);
	}), Nh(n, !0), n.onmouseenter = () => {
		n.style.transform = "translateY(-1px)";
	}, n.onmouseleave = () => {
		n.style.transform = "", xh(n, n.dataset?.mjrStatusTone || "neutral", { toast: !1 });
	};
	let N = async (e) => {
		try {
			let r = e?.detail || {}, a = String(r?.step || "");
			if (!a) return;
			let o = a === "started" || a === "stopping_workers" || a === "resetting_db" || a === "delete_db" || a === "recreate_db" || a === "replacing_files" || a === "restarting_scan";
			if (o ? hh(!0) : (a === "failed" || a === "done") && hh(!1), !n?.isConnected || !i?.isConnected || !l?.isConnected) return;
			if (o) {
				i.style.background = "var(--mjr-status-info, #64B5F6)", xh(n, "info", { toast: !1 }), bh(l, L("status.pending", "Pending..."), L("status.dbRestoreInProgress", "Database restore in progress"));
				return;
			}
			if (a === "failed") {
				i.style.background = "var(--mjr-status-error, #f44336)", xh(n, "error", { toast: !1 }), _h(l, [L("status.error", "Error"), String(r?.message || L("toast.dbRestoreFailed", "Failed to restore DB backup"))]);
				return;
			}
			if (a === "done") {
				i.style.background = "var(--mjr-status-success, #4CAF50)", xh(n, "success", { toast: !1 });
				let e = String(r?.operation || ""), a = e === "delete_db" ? L("toast.dbDeleteSuccess", "Database deleted and rebuilt. Files are being reindexed.") : e === "reset_index" ? L("toast.resetStarted", "Index reset started. Files will be reindexed in the background.") : L("toast.dbRestoreSuccess", "Database backup restored");
				bh(l, L("status.ready", "Ready"), a);
				try {
					let e = t ? t() : null;
					setTimeout(() => {
						Ih(i, l, u, e, null, { force: !0 });
					}, 600);
				} catch (e) {
					console.debug?.(e);
				}
			}
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		let e = uh;
		typeof e == "function" && window.removeEventListener("mjr-db-restore-status", e), uh = N, n._mjrDbRestoreStatusHandler = N, window.addEventListener("mjr-db-restore-status", N);
	} catch (e) {
		console.debug?.(e);
	}
	let ee = (e) => {
		try {
			let t = e?.detail || {}, n = Number(t?.queue_remaining), r = Number(t?.progress_value), i = Number(t?.progress_max), a = Array.isArray(t?.cached_nodes) ? t.cached_nodes.length : 0, o = String(t?.active_prompt_id || "").trim(), s = [
				Number.isFinite(r) && Number.isFinite(i) && i > 0 ? L("status.runtimeProgress", "Runtime progress: {value}/{max}", {
					value: r,
					max: i
				}) : "",
				Number.isFinite(n) ? L("status.queueRemaining", "Queue remaining: {count}", { count: Math.max(0, n) }) : "",
				a > 0 ? L("status.executionCached", "Cached nodes reused: {count}", { count: a }) : "",
				o ? L("status.activePrompt", "Active prompt: {id}", { id: o }) : ""
			].filter(Boolean);
			if (!s.length) return;
			let c = l?.querySelector?.("span");
			c ? c.textContent = s.join("  |  ") : bh(l, L("status.ready", "Ready"), s.join("  |  "));
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		let e = dh;
		typeof e == "function" && window.removeEventListener(V.RUNTIME_STATUS, e), dh = ee, window.addEventListener(V.RUNTIME_STATUS, ee);
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
async function Oh(e, t, n = null, r = null) {
	if (lh) {
		A(L("status.maintenanceBusy", "Database maintenance in progress. Please wait."), "warning", 2200);
		return;
	}
	let i = t?.closest?.("#mjr-status-body")?.parentElement || t?.closest?.("div"), a = String(r?.scope || "output").toLowerCase(), o = r?.customRootId || r?.custom_root_id || r?.root_id || null;
	if (a === "custom" && !o) {
		e.style.background = "var(--mjr-status-info, #64B5F6)", xh(i, "info"), bh(t, L("status.customBrowserScanDisabled", "Custom browser mode: scan is disabled"), L("status.customBrowserScanDisabledHint", "Use Outputs, Inputs, or All to run indexing scans"));
		return;
	}
	try {
		let e = Date.now(), n = globalThis?._mjrScanInFlight;
		if (n && typeof n == "object") {
			let r = e - Number(n.at || 0);
			if (r >= 0 && r < 6e5) {
				bh(t, L("status.scanInProgress", "Scan already running..."), L("status.scanInProgressHint", "Please wait for the current scan to finish"));
				return;
			}
		}
		globalThis._mjrScanInFlight = {
			at: e,
			scope: a,
			root_id: o || null
		};
	} catch (e) {
		console.debug?.(e);
	}
	let s = () => {
		try {
			globalThis?._mjrScanInFlight && (globalThis._mjrScanInFlight = null);
		} catch (e) {
			console.debug?.(e);
		}
	}, c = null;
	try {
		let e = await I(R.ROOTS);
		e.ok && (c = e.data);
	} catch (e) {
		console.debug?.(e);
	}
	if (!c) {
		let n = await I(R.CONFIG);
		if (!n.ok) {
			e.style.background = "var(--mjr-status-error, #f44336)", xh(i, "error"), t.textContent = L("status.errorGetConfig"), s();
			return;
		}
		c = { output_directory: n.data.output_directory };
	}
	let l = a === "all" ? L("scope.all", "Inputs + Outputs") : a === "input" ? L("scope.input", "Inputs") : a === "custom" ? L("scope.custom", "Custom") : a === "workflow" ? L("scope.workflow", "Workflow") : L("scope.output", "Outputs"), u = "";
	if (a === "input") u = c?.input_directory ? ` (${c.input_directory})` : "";
	else if (a === "custom") {
		let e = Array.isArray(c?.custom_roots) ? c.custom_roots : [], t = o ? e.find((e) => e?.id === o) : null;
		u = t?.path ? ` (${t.path})` : "";
	} else a === "output" && (u = c?.output_directory ? ` (${c.output_directory})` : "");
	e.style.background = "var(--mjr-status-info, #64B5F6)", xh(i, "info"), bh(t, L("status.scanningScope", `Scanning ${l}${u}...`, {
		scope: l,
		detail: u
	}), L("status.scanningHint", "This may take a while"));
	let d = {
		scope: a,
		recursive: !0,
		incremental: !0,
		fast: !!(jt()?.scan?.fastMode ?? !0),
		background_metadata: !0
	};
	if (a === "custom") {
		if (!o) {
			e.style.background = "var(--mjr-status-error, #f44336)", xh(i, "error"), t.textContent = L("status.selectCustomFolder"), s();
			return;
		}
		d.custom_root_id = o;
	}
	let f;
	try {
		f = await it(R.SCAN, d);
	} finally {
		s();
	}
	if (f?.ok) {
		let r = f.data;
		e.style.background = "var(--mjr-status-success, #4CAF50)", xh(i, "success"), bh(t, L("toast.scanComplete"), L("status.scanStats", `Added: ${r.added || 0}  -  Updated: ${r.updated || 0}  -  Skipped: ${r.skipped || 0}`, {
			added: r.added || 0,
			updated: r.updated || 0,
			skipped: r.skipped || 0
		})), Th("scan-complete", { stats: {
			added: r.added || 0,
			updated: r.updated || 0,
			skipped: r.skipped || 0
		} }), setTimeout(() => {
			Ih(e, t, n);
		}, 2e3);
	} else e.style.background = "var(--mjr-status-error, #f44336)", xh(i, "error"), _h(t, [L("toast.scanFailed") + `: ${f?.error || "Unknown error"}`]), setTimeout(() => {
		Ih(e, t, n);
	}, 3e3);
}
function kh(e, t, n) {
	let r = document.createElement("span");
	return r.style.cssText = "\n        display: inline-flex;\n        align-items: center;\n        gap: 4px;\n        padding: 2px 6px;\n        border-radius: 999px;\n        background: rgba(255, 255, 255, 0.05);\n        border: 1px solid rgba(255, 255, 255, 0.1);\n    ", r.textContent = `${t ? "OK" : "ERR"} ${e}`, r.title = t ? L("status.toolAvailable", `${e} available`, { tool: e }) : n || L("status.toolUnavailable", `${e} unavailable`, { tool: e }), r.style.opacity = t ? "1" : "0.75", r;
}
function Ah(e, t = {}, n = {}) {
	if (!e) return;
	if (e.replaceChildren(), !t || Object.keys(t).length === 0) {
		e.textContent = L("status.discoveringTools");
		return;
	}
	let r = document.createElement("div");
	r.style.display = "flex", r.style.flexWrap = "wrap", r.style.gap = "10px", r.style.alignItems = "flex-start", ch.forEach(({ key: e, labelKey: i, hintKey: a }) => {
		let o = !!t[e], s = n[e], c = L(i, e), l = L(a, "");
		r.appendChild(Mh({
			label: c,
			hint: l
		}, o, s));
	}), e.appendChild(r);
}
function jh(e, t = null, n = {}) {
	if (!e) return;
	let r = e.parentElement;
	if (!r) return;
	let i = r.querySelector("#mjr-tools-status");
	if (!i) return;
	let a = n && Object.keys(n).length > 0;
	i.textContent = !t && !a ? L("status.toolStatusChecking", "Tool status: checking...") : ch.map(({ key: e, labelKey: r }) => {
		let i = L(r, e), a = t && e in t ? t[e] : void 0, o = e in n ? n[e] : void 0, s = a === void 0 ? o : a, c = s == null ? L("status.unknown", "unknown") : s ? L("status.available", "available") : L("status.missing", "missing"), l = t?.versions?.[e];
		return l ? `${i}: ${c} - ${l}` : `${i}: ${c}`;
	}).join("  |  ");
}
function Mh({ label: e, hint: t }, n, r) {
	let i = document.createElement("div");
	i.style.cssText = "\n        display: flex;\n        flex-direction: column;\n        gap: 3px;\n        padding: 6px 8px;\n        border-radius: 8px;\n        background: rgba(255, 255, 255, 0.03);\n        border: 1px solid rgba(255, 255, 255, 0.08);\n        min-width: 170px;\n    ";
	let a = kh(e, n, t);
	a.style.fontWeight = "500", i.appendChild(a);
	let o = document.createElement("span");
	return o.style.fontSize = "10px", o.style.opacity = "0.7", o.style.wordBreak = "break-all", o.textContent = L("status.path", "Path") + `: ${r || L("status.pathAuto", "auto / not configured")}`, i.appendChild(o), i;
}
function Nh(e, t) {
	let n = e.querySelector("#mjr-status-body"), r = e.querySelector("#mjr-status-title-indicator");
	n && r && (t ? (n.style.display = "none", r.textContent = ">") : (n.style.display = "", r.textContent = "v"));
}
function Ph(e, t) {
	let n = !!e?.database?.available, r = t?.diagnostics || {}, i = !!r?.malformed, a = !!r?.locked;
	return !n || i ? L("status.dbHealthError", "DB health: error") : a ? L("status.dbHealthLocked", "DB health: locked") : L("status.dbHealthOk", "DB health: ok");
}
function Fh(e, t) {
	let n = Number(e?.total_assets || 0), r = e?.last_index_end, i = e?.last_scan_end, a = t === "all" ? L("scope.all", "Inputs + Outputs") : t === "input" ? L("scope.input", "Inputs") : t === "custom" ? L("scope.custom", "Custom") : t === "workflow" ? L("scope.workflow", "Workflow") : L("scope.output", "Outputs");
	return !Number.isFinite(n) || n <= 0 ? `${L("status.indexHealthEmpty", "Index health: empty")} (${a})` : !r && !i ? `${L("status.indexHealthPartial", "Index health: partial")} (${a})` : `${L("status.indexHealthOk", "Index health: ok")} (${a})`;
}
async function Ih(t, n, r = null, i = null, a = null, o = {}) {
	let s = n?.closest?.("#mjr-status-body")?.parentElement || n?.closest?.("div"), c = o?.signal || null, l = !!o?.force;
	try {
		if (!t?.isConnected || !n?.isConnected) return null;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!l && lh) return null;
	} catch (e) {
		console.debug?.(e);
	}
	a && typeof a == "object" && (a.lastCode = null, a.lastStatus = null);
	let u = String(i?.scope || "output").toLowerCase(), d = u === "workflow" ? "all" : u, f = i?.customRootId || i?.custom_root_id || i?.root_id || null, p = u === "custom" && !f, m = p ? `${R.HEALTH_COUNTERS}?scope=all` : d === "custom" ? `${R.HEALTH_COUNTERS}?scope=custom&custom_root_id=${encodeURIComponent(String(f || ""))}` : `${R.HEALTH_COUNTERS}?scope=${encodeURIComponent(d || "output")}`, h = !!o?.lightweight, g = !(!l && a && typeof a == "object" && Number(a._scanAuxBackoffUntil || 0) > Date.now()) && (l || !h || !(a && typeof a == "object" && a._auxCached)), _, v, y, b = null;
	if (g) {
		let [t, n, r] = await Promise.all([
			I(m, c ? { signal: c } : void 0),
			I(R.HEALTH, c ? { signal: c } : void 0),
			I(R.HEALTH_DB, c ? { signal: c } : void 0)
		]);
		_ = t, v = n, y = r;
		try {
			let t = await e(c ? { signal: c } : void 0);
			t?.ok && (b = t.data);
		} catch (e) {
			console.debug?.(e);
		}
		a && typeof a == "object" && (a._auxCached = !0, a._healthCache = v, a._dbDiagCache = y, a._toolsCache = b);
	} else _ = await I(m, c ? { signal: c } : void 0), v = a?._healthCache || null, y = a?._dbDiagCache || null, b = a?._toolsCache || null;
	try {
		if (c?.aborted) return null;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!t?.isConnected || !n?.isConnected) return null;
	} catch (e) {
		console.debug?.(e);
	}
	if (a && typeof a == "object" && (a.lastCode = _?.code || null, a.lastStatus = typeof _?.status == "number" ? _.status : null), _.ok) {
		let e = _.data;
		a && typeof a == "object" && (a._scanAuxBackoffUntil = e?.scan_active ? Date.now() + 3e4 : 0);
		let i = e.total_assets || 0, o = e.with_workflows - 0, l = e.with_generation_data - 0, d = Math.max(0, Number(o || 0) || 0), m = e.last_scan_end, h = m ? new Date(m).toLocaleString() : "N/A", g = e.tool_availability || {}, x = e.tool_paths || {}, S = L("status.dbSize", "Database size: {size}", { size: gh(e.db_size_bytes || 0) }), C = v?.ok && v?.data && v.data.vector || {}, w = C?.enabled !== !1, T = !!C?.loaded, E = !!C?.degraded, D = String(C?.last_error || "").trim(), O = w ? E ? `AI vector: degraded${D ? ` (${D})` : ""}` : T ? "AI vector: loaded" : "AI vector: initializing" : "AI vector: disabled", k = Ph(v?.data || null, y?.data || null), A = Fh(e, p ? "all" : u), j = !!(v?.ok && v?.data?.database?.available), M = y?.ok && y?.data?.diagnostics || {}, N = !!M?.malformed, ee = !!M?.locked, P = !!M?.maintenance_active;
		hh(P);
		let F = Math.max(0, Number(e?.enrichment_queue_length || 0) || 0), te = Dn().active || F > 0;
		vn(te, F);
		let I = Number(i) > 0, ne = !!(e?.last_index_end || e?.last_scan_end), re = I && ne, ie = "success";
		P || te ? ie = "info" : !j || N ? ie = "error" : (ee || !re || E) && (ie = "warning");
		let ae = u === "workflow", oe = p && ie !== "error" ? "browser" : ae && ie !== "error" ? "workflow" : ie, se = e.watcher;
		try {
			if (!se || typeof se.enabled != "boolean") {
				let t = await Ie(c ? { signal: c } : void 0);
				t?.ok && t.data && (se = {
					enabled: !!t.data.enabled,
					scope: e?.watcher?.scope || u,
					custom_root_id: f || null
				});
			}
		} catch (e) {
			console.debug?.(e);
		}
		let ce = ae ? L("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: L("scope.workflow", "Workflow") }) : p ? L("status.watcher.disabledScoped", "Watcher: disabled ({scope})", { scope: L("scope.customBrowser", "Browser") }) : Ch(se, u), le = te ? L("status.enrichmentQueue", "Metadata enrichment queue: {count}", { count: F }) : L("status.enrichmentIdle", "Metadata enrichment: idle");
		Ah(r, g, x), jh(r, b, g);
		let ue = u === "all" ? L("scope.allFull", "All (Inputs + Outputs)") : u === "input" ? L("scope.input", "Inputs") : u === "custom" ? L("scope.customBrowser", "Browser") : u === "workflow" ? L("scope.workflow", "Workflow") : L("scope.output", "Outputs");
		return ie === "error" ? (t.style.background = "var(--mjr-status-error, #f44336)", xh(s, "error"), bh(n, L("status.dbCorrupted", "Database appears corrupted or unavailable."), [
			k,
			A,
			S,
			ce
		].filter(Boolean).join("  |  ")), e) : p ? (t.style.background = "var(--mjr-status-browser, #26A69A)", xh(s, "browser"), bh(n, L("status.ready", "Ready"), [L("status.browserMetricsHidden", "Browser mode: global DB/index metrics hidden"), ce].filter(Boolean).join("  |  ")), e) : ae ? (t.style.background = "#d481c3", xh(s, oe), _h(n, [
			L("status.workflowsIndexed", `${d.toLocaleString()} workflows indexed (${ue})`, {
				count: d.toLocaleString(),
				scope: ue
			}),
			L("status.assetsCountReference", `Asset records in DB: ${i.toLocaleString()}`, { count: i.toLocaleString() }),
			le,
			O,
			k,
			A,
			S,
			ce
		], L("status.lastScan", `Last scan: ${h}`, { date: h })), e) : (i === 0 ? (t.style.background = oe === "browser" ? "var(--mjr-status-browser, #26A69A)" : ie === "info" ? "var(--mjr-status-info, #64B5F6)" : ie === "warning" ? "var(--mjr-status-warning, #FFA726)" : "var(--mjr-status-success, #4CAF50)", xh(s, oe), bh(n, L("status.noAssets", `No assets indexed yet (${ue})`, { scope: ue }), [
			L("status.clickToScan", "Click the dot to start a scan"),
			O,
			k,
			A,
			S,
			ce
		].filter(Boolean).join("  |  "))) : (t.style.background = oe === "browser" ? "var(--mjr-status-browser, #26A69A)" : ie === "info" ? "var(--mjr-status-info, #64B5F6)" : ie === "warning" ? "var(--mjr-status-warning, #FFA726)" : "var(--mjr-status-success, #4CAF50)", xh(s, oe), _h(n, [
			L("status.assetsIndexed", `${i.toLocaleString()} assets indexed (${ue})`, {
				count: i.toLocaleString(),
				scope: ue
			}),
			Hh(e),
			L("status.withWorkflows", `With workflows: ${o}  -  Generation data: ${l}`, {
				workflows: o,
				gendata: l
			}),
			le,
			O,
			k,
			A,
			S,
			ce
		], L("status.lastScan", `Last scan: ${h}`, { date: h })), vh(n, yh(e, {
			totalAssets: i,
			withWorkflows: o,
			withGenerationData: l
		}))), e);
	}
	if (Ah(r, {}, {}), jh(r, b), t.style.background = "var(--mjr-status-error, #f44336)", xh(s, "error"), _?.code === "INVALID_RESPONSE" && _?.status === 404) bh(n, L("status.apiNotFound", "Majoor API endpoints not found (404)"), L("status.apiNotFoundHint", "Backend routes are not loaded. Restart ComfyUI and check the terminal for Majoor import errors."));
	else {
		let e = String(_?.error || "").toLowerCase();
		e.includes("malform") || e.includes("corrupt") || e.includes("disk image") ? (bh(n, L("status.dbCorrupted"), L("status.dbCorruptedHint")), globalThis._mjrCorruptToastShown || (globalThis._mjrCorruptToastShown = !0, A(L("toast.resetFailedCorrupt"), "error", 8e3))) : _h(n, [_.error || L("status.errorChecking", "Error checking status")]);
	}
	if (_.code === "SERVICE_UNAVAILABLE") {
		let e = Lh(t, n, r, i);
		n.appendChild(document.createElement("br")), n.appendChild(e);
	}
	return null;
}
function Lh(e, t, n = null, r = null) {
	let i = document.createElement("button");
	return i.textContent = L("btn.retryServices"), i.style.cssText = "\n        padding: 4px 10px;\n        margin-top: 6px;\n        font-size: 11px;\n        border-radius: 4px;\n        border: 1px solid rgba(255,255,255,0.3);\n        background: transparent;\n        color: white;\n        cursor: pointer;\n    ", i.onclick = async () => {
		i.disabled = !0, i.textContent = L("btn.retrying");
		let a = await it(R.RETRY_SERVICES, {});
		i.disabled = !1, i.textContent = L("btn.retryServices"), a.ok ? Ih(e, t, n, r) : (_h(t, [a.error || L("status.retryFailed", "Retry failed")]), t.appendChild(document.createElement("br")), t.appendChild(i));
	}, i;
}
function Rh() {
	try {
		let e = localStorage?.getItem?.(fh);
		if (!e) return null;
		let t = JSON.parse(e);
		return t && typeof t == "object" ? t : null;
	} catch (e) {
		return console.debug?.(e), null;
	}
}
function zh(e) {
	try {
		if (!e || typeof e != "object") return;
		localStorage?.setItem?.(fh, JSON.stringify(e));
	} catch (e) {
		console.debug?.(e);
	}
}
function Bh(e) {
	let t = [], n = (e, r = 0) => {
		if (!(!e || r > 2)) {
			if (typeof e == "number" && Number.isFinite(e)) t.push(e);
			else if (Array.isArray(e)) for (let t of e) n(t, r + 1);
			else if (typeof e == "object") for (let [t, i] of Object.entries(e)) {
				let e = String(t || "").toLowerCase();
				(e.includes("queue") || e.includes("progress") || e.includes("pending") || e.includes("running") || e.includes("active") || e.includes("scan") || e.includes("index")) && n(i, r + 1);
			}
		}
	};
	return n(e, 0), t;
}
function Vh(e) {
	if (!e || typeof e != "object") return !1;
	if (lh) return !0;
	try {
		if (Dn()?.active) return !0;
	} catch (e) {
		console.debug?.(e);
	}
	return Bh(e).some((e) => Number(e) > 0);
}
function Hh(e) {
	let t = [];
	e.images && t.push(`Images: ${e.images}`), e.videos && t.push(`Videos: ${e.videos}`), e.audio && t.push(`Audio: ${e.audio}`);
	let n = e.model3d || e.by_kind?.model3d || 0;
	return n && t.push(`3D: ${n}`), t.length ? t.join("  -  ") : "Images: 0  -  Videos: 0";
}
function Uh(e) {
	if (!e || typeof e != "object") return "";
	let t = (e) => e == null ? null : typeof e == "number" ? Number.isFinite(e) ? e : null : typeof e == "boolean" || typeof e == "string" ? e : null;
	return JSON.stringify({
		total_assets: t(e.total_assets),
		last_scan_end: t(e.last_scan_end),
		last_index_end: t(e.last_index_end),
		enrichment_queue_length: t(e.enrichment_queue_length),
		images: t(e.images),
		videos: t(e.videos),
		audio: t(e.audio),
		model3d: t(e.model3d ?? e.by_kind?.model3d),
		watcher: {
			enabled: t(e?.watcher?.enabled),
			scope: t(e?.watcher?.scope)
		}
	});
}
function Wh(e, t, n) {
	let r = Rh();
	if (!r) return !1;
	try {
		Ah(n, r.tool_availability || {}, r.tool_paths || {});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		return e.style.background = "var(--mjr-status-info, #64B5F6)", bh(t, L("status.cached", "Last known status"), L("status.checking", "Checking status...")), !0;
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function Gh(e, t, n) {
	let r = Uh(t), i = r && r !== String(n?.lastSignature || ""), a = Vh(t), o = e || ph.ACTIVE, s = Number(n?.cooldownStablePolls || 0) || 0;
	return a || i ? (o = ph.ACTIVE, s = 0) : o === ph.ACTIVE ? (o = ph.COOLDOWN, s = 0) : o === ph.COOLDOWN ? (s += 1, s >= 3 && (o = ph.IDLE, s = 0)) : (o = i ? ph.ACTIVE : ph.IDLE, s = 0), {
		nextState: o,
		signature: r,
		hasChange: i,
		hasActiveWork: a,
		cooldownStablePolls: s
	};
}
function Kh(e, t, n, r = null, i = null, a = null) {
	let o = "__MJR_STATUS_POLL_DISPOSE__", s = {
		lastCode: null,
		lastStatus: null,
		_pollTick: 0,
		_auxCached: !1
	}, c = {
		mode: ph.ACTIVE,
		cooldownStablePolls: 0,
		lastSignature: ""
	}, l = typeof AbortController < "u" ? new AbortController() : null, u = async () => {
		try {
			if (l?.signal?.aborted) return null;
		} catch (e) {
			console.debug?.(e);
		}
		s._pollTick = Number(s._pollTick || 0) + 1;
		let n = s._pollTick > 1 && s._pollTick % 4 != 0, o = await Ih(e, t, r, typeof a == "function" ? a() : null, s, {
			signal: l?.signal || null,
			lightweight: n,
			force: !!lh || s._pollTick <= 1
		});
		if (o && typeof o == "object") {
			zh(o);
			let e = Gh(c.mode, o, c);
			c.mode = e.nextState, c.lastSignature = e.signature, c.cooldownStablePolls = e.cooldownStablePolls;
		}
		if (o && typeof i == "function") try {
			await i(o);
		} catch (e) {
			console.debug?.(e);
		}
		return o;
	};
	Wh(e, t, r), u();
	try {
		n._mjrStatusPollDispose?.();
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let e = window?.[o];
		typeof e == "function" && e();
	} catch (e) {
		console.debug?.(e);
	}
	let d = null, f = 0, p = !1, m = () => {
		try {
			let e = typeof document < "u" && !!document.hidden, t = typeof document < "u" && typeof document.hasFocus == "function" && !document.hasFocus();
			if (e || t) return 4;
		} catch (e) {
			console.debug?.(e);
		}
		return 1;
	}, h = () => {
		let e = mh[c.mode] || Math.max(250, Number(B.STATUS_POLL_INTERVAL) || 2e3), t = p ? Math.max(3e4, e) : f > 0 ? Math.min(6e4, Math.round(e * Math.min(8, 1 + f))) : e, r = Math.min(12e4, Math.round(t * m()));
		d = setTimeout(async () => {
			try {
				if (l?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			let e = await u();
			if (p = s.lastCode === "INVALID_RESPONSE" && s.lastStatus === 404, e ? f = 0 : p ? f = Math.min(999, f + 1) : (f = Math.min(999, f + 1), c.mode = ph.ACTIVE, c.cooldownStablePolls = 0), p && f >= 3) try {
				n._mjrStatusPollDispose?.();
			} catch (e) {
				console.debug?.(e);
			}
			else h();
		}, r);
	};
	n._mjrStatusPollDispose = () => {
		try {
			l?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		d && clearTimeout(d), d = null;
	};
	try {
		window[o] = n._mjrStatusPollDispose;
	} catch (e) {
		console.debug?.(e);
	}
	h();
	for (let i of n.querySelectorAll("#mjr-status-dot, #mjr-status-scan")) i.onclick = (n) => {
		n.stopPropagation(), Oh(e, t, r, typeof a == "function" ? a() : null);
	}, i.title = L("btn.scan", "Scan");
}
// ui/vue/composables/useActiveAsset.ts
var qh = hr(null), Jh = hr(null);
function Yh() {
	return {
		activeAsset: qh,
		onUpdateCallback: Jh
	};
}
function Xh(e, t) {
	Jh.value = typeof t == "function" ? t : null, qh.value = e ?? null;
}
function Zh() {
	qh.value = null, Jh.value = null;
}
function Qh(e, t) {
	if (qh.value && e) {
		qh.value = {
			...qh.value,
			...e
		};
		try {
			let e = t ?? Jh.value;
			typeof e == "function" && e(qh.value);
		} catch {}
	}
}
// ui/components/sidebar/SidebarView.ts
var $h = 360, eg = 240, tg = 640;
function ng() {
	try {
		let e = jt(), t = Number(e?.sidebar?.widthPx);
		return Number.isFinite(t) ? Math.max(eg, Math.min(tg, Math.round(t))) : $h;
	} catch {
		return $h;
	}
}
function rg(e, t) {
	if (!e) return;
	let n = String(e?.dataset?.position || "right").toLowerCase() === "left", r = "var(--mjr-border, rgba(255,255,255,0.12))";
	if (t) {
		let t = `${ng()}px`;
		e.style.flex = `0 0 ${t}`, e.style.width = t, e.style.maxWidth = t, e.style.minWidth = "0", e.style.overflow = "hidden", e.style.borderLeft = n ? "none" : `1px solid ${r}`, e.style.borderRight = n ? `1px solid ${r}` : "none";
	} else e.style.flex = "0 0 0px", e.style.width = "0", e.style.maxWidth = "0", e.style.minWidth = "0", e.style.overflow = "hidden", e.style.borderLeft = "none", e.style.borderRight = "none";
}
function ig(e) {
	if (e == null) return !1;
	let t = e;
	if (typeof e == "string") {
		let n = e.trim();
		if (!n || n === "{}" || n === "null") return !1;
		try {
			t = JSON.parse(n);
		} catch {
			return !1;
		}
	}
	if (typeof t == "object") try {
		return t.geninfo || t.prompt || t.positive_prompt || t.parameters ? !0 : t.metadata_raw && typeof t.metadata_raw == "object" ? !!(t.metadata_raw.geninfo || t.metadata_raw.prompt || t.metadata_raw.positive_prompt || t.metadata_raw.parameters) : !1;
	} catch {
		return !1;
	}
	return !1;
}
function ag(e) {
	return e ? !!(e.geninfo || e.prompt || ig(e.metadata_raw)) : !1;
}
async function og(e, t, n) {
	if (!e || !t) return;
	let r = String(t?.kind || "").toLowerCase() === "folder";
	try {
		e._closeTimer &&= (clearTimeout(e._closeTimer), null);
	} catch (e) {
		console.debug?.(e);
	}
	let i = e._requestSeq = (e._requestSeq || 0) + 1;
	e._currentFetchAbortController?.abort?.(), e._currentFetchAbortController = null, e.classList.add("is-open"), rg(e, !0), e._currentAsset = t, e._currentFullAsset = t, e._ratingTagsSection = null, Xh(t, n);
	let a = () => {
		e._currentFetchAbortController?.abort?.();
		let t = typeof AbortController < "u" ? new AbortController() : null;
		return e._currentFetchAbortController = t, t?.signal ? { signal: t.signal } : {};
	}, o = (r = {}) => {
		e._requestSeq === i && e._currentAsset === t && (e._currentFullAsset = {
			...e._currentFullAsset ?? t,
			...r
		}, Qh(r, n));
	};
	(async () => {
		if (e._requestSeq !== i || e._currentAsset !== t) return;
		let n = a(), s = n.signal;
		if (r) {
			try {
				let e = String(t?.filepath || t?.subfolder || "").trim(), r = String(t?.root_id || t?.rootId || "").trim(), i = r ? String(t?.subfolder || "").trim() : "", a = await Ze({
					filepath: e,
					root_id: r,
					subfolder: i
				}, n);
				!s?.aborted && a?.ok && a.data && o({ folder_info: a.data });
			} catch (e) {
				s?.aborted || console.warn("Failed to load folder details:", e);
			} finally {
				s?.aborted || (e._currentFetchAbortController = null);
			}
			return;
		}
		let c = () => e._currentFullAsset ?? t;
		try {
			if (t.id && !ag(c())) {
				let e = await Le(t.id, n);
				if (s?.aborted) return;
				e?.ok && e.data && o(e.data);
			}
		} catch (e) {
			s?.aborted || console.warn("Failed to load full asset metadata:", e);
		}
		if (!s?.aborted) {
			if (!ag(c())) {
				let e = String(c()?.filename || "").trim(), t = String(c()?.type || "output").trim().toLowerCase(), r = String(c()?.subfolder || "").trim(), i = String(c()?.root_id || c()?.rootId || "").trim();
				if (e) try {
					let a = await ke({
						type: t,
						filename: e,
						subfolder: r,
						root_id: i
					}, n);
					if (s?.aborted) return;
					if (a?.ok && a.data) {
						let e = a.data;
						o({
							prompt: c().prompt ?? e.prompt,
							workflow: c().workflow ?? e.workflow,
							geninfo: c().geninfo ?? e.geninfo,
							exif: c().exif ?? e.exif,
							ffprobe: c().ffprobe ?? e.ffprobe,
							metadata_raw: c().metadata_raw ?? e
						});
					}
				} catch (e) {
					s?.aborted || console.warn("Failed to load scoped metadata:", e);
				}
			}
			s?.aborted || (e._currentFetchAbortController = null);
		}
	})();
}
function sg(e) {
	if (e) {
		e._requestSeq = (e._requestSeq || 0) + 1, e.classList.remove("is-open"), rg(e, !1), e._currentAsset = null, e._currentFullAsset = null, e._currentFetchAbortController?.abort?.(), e._currentFetchAbortController = null, Zh();
		try {
			e.dispatchEvent?.(new CustomEvent("mjr:sidebar-closed", { bubbles: !0 }));
		} catch (e) {
			console.debug?.(e);
		}
	}
}
// ui/stores/usePanelStore.ts
var cg = "mjr_panel_state", lg = /* @__PURE__ */ new Set([
	"output",
	"input",
	"all",
	"custom",
	"workflow"
]);
function ug(e, t = !1) {
	if (typeof e == "boolean") return e;
	if (typeof e == "string") {
		let t = e.trim().toLowerCase();
		if ([
			"1",
			"true",
			"yes",
			"on"
		].includes(t)) return !0;
		if ([
			"0",
			"false",
			"no",
			"off"
		].includes(t)) return !1;
	}
	return !!t;
}
function dg(e, t = 0) {
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function fg(e, t = "") {
	return e == null ? t : String(e);
}
function pg(e, t = 0, n = Infinity) {
	return Math.max(t, Math.min(n, Math.floor(dg(e, t))));
}
function mg(e) {
	let t = fg(e || "output").toLowerCase(), n = t === "outputs" ? "output" : t === "inputs" ? "input" : t;
	return lg.has(n) ? n : "output";
}
function hg(e) {
	if (!e || typeof e != "object") return {};
	let t = e;
	return {
		scope: mg(t.scope),
		customRootId: fg(t.customRootId),
		customRootLabel: fg(t.customRootLabel),
		currentFolderRelativePath: fg(t.currentFolderRelativePath || t.subfolder),
		collectionId: fg(t.collectionId),
		collectionName: fg(t.collectionName),
		kindFilter: fg(t.kindFilter),
		dateRangeFilter: fg(t.dateRangeFilter),
		dateExactFilter: fg(t.dateExactFilter),
		workflowOnly: ug(t.workflowOnly, !1),
		minRating: pg(t.minRating, 0, 5),
		minSizeMB: Math.max(0, dg(t.minSizeMB, 0)),
		maxSizeMB: Math.max(0, dg(t.maxSizeMB, 0)),
		resolutionCompare: t.resolutionCompare === "lte" ? "lte" : "gte",
		minWidth: pg(t.minWidth),
		minHeight: pg(t.minHeight),
		maxWidth: pg(t.maxWidth),
		maxHeight: pg(t.maxHeight),
		workflowType: fg(t.workflowType),
		workflowId: fg(t.workflowId || t.workflow_id),
		workflowModelFilter: fg(t.workflowModelFilter || t.workflowModel || t.workflow_model),
		workflowRunsOnFilter: fg(t.workflowRunsOnFilter || t.workflowRunsOn || t.runs_on),
		sort: fg(t.sort || "mtime_desc"),
		searchQuery: fg(t.searchQuery),
		metadataSearchMode: String(t.metadataSearchMode || "AND").toUpperCase() === "OR" ? "OR" : "AND",
		scrollTop: pg(t.scrollTop),
		activeAssetId: fg(t.activeAssetId),
		selectedAssetIds: Array.isArray(t.selectedAssetIds) ? t.selectedAssetIds.map((e) => fg(e).trim()).filter(Boolean).slice(0, 5e3) : [],
		sidebarOpen: ug(t.sidebarOpen, !1)
	};
}
function gg() {
	try {
		let e = localStorage.getItem(cg);
		if (e) return hg(JSON.parse(e));
	} catch {}
	return {};
}
function _g(e) {
	try {
		let t = { ...e };
		delete t.lastGridCount, delete t.lastGridTotal, delete t.viewScope, delete t.similarResults, delete t.similarTitle, delete t.similarSourceAssetId, localStorage.setItem(cg, JSON.stringify(t));
	} catch {}
}
var vg = Ar("mjr-panel", () => {
	let e = gg(), t = $(e.scope || "output"), n = $(e.customRootId || ""), r = $(e.customRootLabel || ""), i = $(e.currentFolderRelativePath || ""), a = $(e.collectionId || ""), o = $(e.collectionName || ""), s = $(!1), c = $(e.kindFilter || ""), l = $(e.dateRangeFilter || ""), u = $(e.dateExactFilter || ""), d = $(e.workflowOnly || !1), f = $(e.minRating || 0), p = $(e.minSizeMB || 0), m = $(e.maxSizeMB || 0), h = $(e.resolutionCompare || "gte"), g = $(e.minWidth || 0), _ = $(e.minHeight || 0), v = $(e.maxWidth || 0), y = $(e.maxHeight || 0), b = $(e.workflowType || ""), x = $(e.workflowId || ""), S = $(e.workflowModelFilter || ""), C = $(e.workflowRunsOnFilter || ""), w = $(e.sort || "mtime_desc"), T = $(e.searchQuery || ""), E = $(e.metadataSearchMode || "AND"), D = $(e.scrollTop || 0), O = $(e.activeAssetId || ""), k = $(e.selectedAssetIds || []), A = $(e.sidebarOpen || !1), j = $(0), M = $(0), N = $(""), ee = $([]), P = $(""), F = $(""), te = null, ne = () => {
		te && clearTimeout(te), te = setTimeout(() => {
			te = null, _g({
				scope: t.value,
				customRootId: n.value,
				customRootLabel: r.value,
				currentFolderRelativePath: i.value,
				collectionId: a.value,
				collectionName: o.value,
				kindFilter: c.value,
				dateRangeFilter: l.value,
				dateExactFilter: u.value,
				workflowOnly: d.value,
				minRating: f.value,
				minSizeMB: p.value,
				maxSizeMB: m.value,
				resolutionCompare: h.value,
				minWidth: g.value,
				minHeight: _.value,
				maxWidth: v.value,
				maxHeight: y.value,
				workflowType: b.value,
				workflowId: x.value,
				workflowModelFilter: S.value,
				workflowRunsOnFilter: C.value,
				sort: w.value,
				searchQuery: T.value,
				metadataSearchMode: E.value,
				scrollTop: D.value,
				activeAssetId: O.value,
				selectedAssetIds: k.value,
				sidebarOpen: A.value
			});
		}, 750);
	};
	sr([
		t,
		n,
		r,
		i,
		a,
		o,
		c,
		l,
		u,
		d,
		f,
		p,
		m,
		h,
		g,
		_,
		v,
		y,
		b,
		x,
		S,
		C,
		w,
		T,
		E,
		O,
		k,
		A
	], ne, { deep: !0 }), sr(D, ne);
	let re = (e) => {
		if (e.key === cg && e.newValue) try {
			let n = hg(JSON.parse(e.newValue));
			n.scope !== void 0 && (t.value = n.scope), n.customRootLabel !== void 0 && (r.value = n.customRootLabel), n.searchQuery !== void 0 && (T.value = n.searchQuery), n.metadataSearchMode !== void 0 && (E.value = n.metadataSearchMode), n.sort !== void 0 && (w.value = n.sort), n.sidebarOpen !== void 0 && (A.value = n.sidebarOpen);
		} catch {}
	};
	try {
		window.addEventListener("storage", re);
	} catch {}
	lr(() => {
		try {
			window.removeEventListener("storage", re);
		} catch {}
	});
	function ie() {
		c.value = "", l.value = "", u.value = "", d.value = !1, f.value = 0, p.value = 0, m.value = 0, h.value = "gte", g.value = 0, _.value = 0, v.value = 0, y.value = 0, b.value = "", x.value = "", S.value = "", C.value = "", T.value = "";
	}
	function ae() {
		k.value = [], O.value = "";
	}
	function oe(e, t = "") {
		k.value = Array.isArray(e) ? e.map(String).filter(Boolean) : [], O.value = t || k.value[0] || "";
	}
	function se(e, s = {}) {
		t.value = e, i.value = s.folder || "", a.value = s.collectionId || "", o.value = s.collectionName || "", n.value = s.customRootId || "", r.value = s.customRootLabel || "", N.value = "", ee.value = [], P.value = "", F.value = "", ae();
	}
	async function ce() {
		let e = String(n.value || "").trim();
		if (e) try {
			let a = await I("/mjr/am/custom-roots"), o = (Array.isArray(a?.data) ? a.data : []).find((t) => String(t?.id || "") === e);
			if (!o) {
				n.value = "", r.value = "", t.value === "custom" && (t.value = "output", i.value = "");
				return;
			}
			let s = String(o.label || "").trim();
			s && s !== r.value && (r.value = s);
		} catch {}
	}
	return {
		scope: t,
		customRootId: n,
		customRootLabel: r,
		currentFolderRelativePath: i,
		collectionId: a,
		collectionName: o,
		flatMode: s,
		kindFilter: c,
		dateRangeFilter: l,
		dateExactFilter: u,
		workflowOnly: d,
		minRating: f,
		minSizeMB: p,
		maxSizeMB: m,
		resolutionCompare: h,
		minWidth: g,
		minHeight: _,
		maxWidth: v,
		maxHeight: y,
		workflowType: b,
		workflowId: x,
		workflowModelFilter: S,
		workflowRunsOnFilter: C,
		sort: w,
		searchQuery: T,
		metadataSearchMode: E,
		scrollTop: D,
		activeAssetId: O,
		selectedAssetIds: k,
		sidebarOpen: A,
		lastGridCount: j,
		lastGridTotal: M,
		viewScope: N,
		similarResults: ee,
		similarTitle: P,
		similarSourceAssetId: F,
		resetFilters: ie,
		clearSelection: ae,
		setSelection: oe,
		navigateToScope: se,
		validatePersistedCustomRoot: ce
	};
});
// ui/stores/getOptionalPanelStore.ts
function yg() {
	try {
		return jr() ? vg() : null;
	} catch {
		return null;
	}
}
// ui/stores/panelStateBridge.ts
function bg(e, t = []) {
	let n = yg();
	return {
		panelStore: n,
		hydrateStoreFromLegacy: () => {},
		read: (e, t = "") => {
			try {
				if (n && e in n) {
					let t = n[e];
					if (t !== void 0) return t;
				}
			} catch (e) {
				console.debug?.(e);
			}
			return t;
		},
		write: (e, t) => {
			try {
				n && e in n && (n[e] = t);
			} catch (e) {
				console.debug?.(e);
			}
		},
		controllerState: () => n,
		isPiniaOnly: !0
	};
}
// ui/features/panel/messages/messageCenter.ts
var xg = "mjr_panel_messages_v1", Sg = "mjr_panel_messages_last_read_v1", Cg = "mjr_panel_messages_dismissed_builtin_ids_v1", wg = 120, Tg = "/mjr/am/user-guide", Eg = /* @__PURE__ */ new Set([
	"info",
	"success",
	"warning",
	"error"
]), Dg = "mjr:panel-messages-changed", Og = !1, kg = [], Ag = Object.freeze([
	{
		id: "whats-new-2026-12-28-version-2-6-1-removed-features",
		title: "New Version 2.6.1 - Some features were removed",
		titleKey: "msg.whatsNew.title.version261",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "warning",
		createdAt: Date.parse("2026-12-28T09:00:00Z"),
		body: "The Comfy Registry flagged earlier versions under its security policy, so version 2.6.1 removes some features. Removed: (1) Open in folder and Show in Explorer - use Copy folder path (Ctrl+Shift+E) instead; (2) browsing the whole computer from the Custom tab - add the folders you need; (3) adding a whole drive, a system folder or a complete home folder - choose a folder inside it; (4) choosing folders from another computer - on a remote server, set MAJOOR_ALLOW_REMOTE_LIBRARY_ROOTS=1. Folders you already added still work. Your files, ratings, tags and collections are not affected.",
		bodyKey: "msg.whatsNew.body.version261",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-12-27-native-ai",
		title: "Use local ComfyUI models in Majoor",
		titleKey: "msg.whatsNew.title.nativeAI",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "info",
		createdAt: Date.parse("2026-12-27T09:00:00Z"),
		body: "In Majoor settings, open Configure models to choose local ComfyUI models for visual similarity and captions. Save your choices, enable AI search, then test the models. Run backfill to process missing items. Switching back to a previous model reuses its index.",
		bodyKey: "msg.whatsNew.body.nativeAI",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-11-09-version-2-5-4-curation-trash",
		title: "New Version 2.5.4 - Bulk Curation & Empty Trash",
		titleKey: "msg.whatsNew.title.version254",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-11-09T09:00:00Z"),
		body: "Version 2.5.4 released. Bulk curation: rate (0-5), tag and delete whole multi-card selections in batched requests; the tag editor shows each tag's coverage across the selection. Empty trash: new button in the Status panel (Linux/BSD) that only removes files Majoor sent to the trash. Save nodes: Majoor Save Image adds png 16-bit, exr and avif; Majoor Save Video adds MKV/WebM, AV1 and 10-bit/HDR. Indexing: EXR, TIFF, SVG, BMP, AVI, M4V and .opus files, plus JPEG/TIFF metadata. Fixed: Windows startup failure that prevented Majoor routes from loading, search by part of a file name, renamed files keeping their ratings and tags, trashed images reappearing in the grid, and the grid reloading twice.",
		bodyKey: "msg.whatsNew.body.version254",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-07-09-version-2-5-0",
		title: "New Version 2.5.0",
		titleKey: "msg.whatsNew.title.version250",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-07-09T09:00:00Z"),
		body: "Version 2.5.0 released. New Features: experimental JPEG XL support, native nested subgraphs in Graph Map, extended technical metadata, new viewer playback speeds, source-file actions, and an expanded Find Similar menu. Improved: runtime metadata ingestion, Rodin 3D grouping, output color management, prompt extraction, workflow matching, sidebar presentation, viewer rendering, and ComfyUI toolbar integration. Fixed: tags shortcuts, viewer playback and Floating Viewer controls, source-file loading, popover dismissal, generation information stability, Open in Folder, and subgraph workflow parsing.",
		bodyKey: "msg.whatsNew.body.version250",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-06-11-workflow-tab-guide",
		title: "Workflow Tab Guide",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-06-11T10:00:00Z"),
		body: "The Workflow tab now has a dedicated guide. It explains how saved ComfyUI workflow JSON files are discovered, saved, imported, loaded back into ComfyUI, inspected in Graph Map, categorized, tagged, and assigned thumbnails.",
		actionLabel: "Workflow Guide",
		actionUrl: "docs/WORKFLOWS.md"
	},
	{
		id: "whats-new-2026-06-08-global-release-update",
		title: "What's New - Global Update",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-06-08T10:00:00Z"),
		body: "Global update: Graph Map node UI and widget parsing were improved, GenInfo metadata parsing is more reliable, drag-and-drop behavior was refined, and quick media filter buttons now let you instantly toggle Images, Videos, Audio, and 3D. A new Majoor GenInfo Override node was added for custom/manual GenInfo injection through Majoor Save nodes. Frontend refactoring to TypeScript continues to align with ComfyUI, alongside broader integration improvements, easier AI settings access from panel/MFV, and multiple bug fixes.",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-05-17-dnd-graph-map-settings",
		title: "New Version 2.4.9 - DnD, Graph Map & Settings",
		titleKey: "msg.whatsNew.title.dndGraphMapSettings",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-05-17T21:30:00Z"),
		body: "Version 2.4.9 released: Drag and Drop has been fixed and clarified, including canvas/node drops, staging behavior, visual feedback, and ComfyUI workflow-drop interactions. Graph Map in the Floating Viewer now lets you inspect embedded workflows without opening them on the canvas, copy nodes or attributes, and transfer node attributes to a similar selected node in the canvas. Settings access and explanations were also improved, with easier access from the panel gear icon and the Floating Viewer.",
		bodyKey: "msg.whatsNew.body.dndGraphMapSettings",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-03-29-version-2-4-3",
		title: "New Version 2.4.3",
		titleKey: "msg.whatsNew.title.version243",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-03-29T09:00:00Z"),
		body: "Version 2.4.3 released: Improved assets metadata parsing, Grid Compare capability in floating viewer up to 4 Assets, ping pong loop in main Viewer player, job id and stack id in DB for better assets management, stack assets generated from same workflow job with same job ID, generated feed feature, lite version of grid in bottom tab. Code refactor for maintainability and various bug fixes. See CHANGELOG for details.",
		bodyKey: "msg.whatsNew.body.version243"
	},
	{
		id: "whats-new-2026-03-09-version-2-4-1",
		title: "New Version 2.4.1",
		titleKey: "msg.whatsNew.title.version241",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-03-09T09:00:00Z"),
		body: "Version 2.4.1 released: CLIP-based semantic search with AI toggle, rgthree/easy node support, shortcut guide tab, upscaler model extraction. Fixed MFV memory leaks, workflow filters, SQL placeholders. Enhanced geninfo extraction, tag handling, calendar. See CHANGELOG for details.",
		bodyKey: "msg.whatsNew.body.version241"
	},
	{
		id: "whats-new-2026-03-06-floating-viewer-shortcuts",
		title: "What's New",
		titleKey: "msg.whatsNew.title.floatingViewerShortcuts",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-06T09:00:00Z"),
		body: "Floating Viewer keyboard shortcuts added: Open/close MFV with V, compare with C, Live Stream with L, and KSampler Preview with K. See the Shortcut Guide tab for the full list.",
		bodyKey: "msg.whatsNew.body.floatingViewerShortcuts"
	},
	{
		id: "whats-new-2026-03-05-pin-reference",
		title: "What's New",
		titleKey: "msg.whatsNew.title.pinReference",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-05T10:00:00Z"),
		body: "Floating Viewer: new Pin Reference feature. You can now pin A or B, then compare quickly with selected assets in the grid while keeping the fixed reference.",
		bodyKey: "msg.whatsNew.body.pinReference"
	},
	{
		id: "whats-new-2026-03-05-vector-reset-keep-vectors",
		title: "What's New",
		titleKey: "msg.whatsNew.title.vectorResetKeepVectors",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-05T12:00:00Z"),
		body: "Reset index and Delete DB now first ask whether to keep AI vectors. If you already have older indexed assets, keeping the vectors is recommended: a full reset without them can trigger a long Vector Backfill for old assets and temporarily increase RAM usage.",
		bodyKey: "msg.whatsNew.body.vectorResetKeepVectors"
	},
	{
		id: "whats-new-2026-03-05-local-user-guide",
		title: "What's New",
		titleKey: "msg.whatsNew.title.localUserGuide",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-03-05T13:00:00Z"),
		body: "Open the local User Guide directly from your Assets Manager custom_nodes folder.",
		bodyKey: "msg.whatsNew.body.localUserGuide",
		actionLabel: "User Guide",
		actionLabelKey: "label.userGuide",
		actionUrl: Tg
	},
	{
		id: "tip-2026-04-07-output-folder-override",
		title: "Tip",
		titleKey: "msg.tip.title.outputFolderOverride",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-07T10:00:00Z"),
		body: "You can override the Generation Output Directory used by Majoor for generated files via Settings -> Majoor Assets Manager > Advanced. Leave it empty to keep the current backend default, or set MJR_AM_OUTPUT_DIRECTORY / MAJOOR_OUTPUT_DIRECTORY before launching ComfyUI.",
		bodyKey: "msg.tip.body.outputFolderOverride",
		actionLabel: "Installation Guide",
		actionUrl: "docs/INSTALLATION.md"
	},
	{
		id: "tip-2026-04-07-index-folder-override",
		title: "Tip",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-07T10:05:00Z"),
		body: "You can override the Index Database Directory used by Majoor for its SQLite database via Settings -> Majoor Assets Manager > Advanced. This is useful when your assets stay on a NAS or slow drive and you want the index on a local SSD. Restart ComfyUI after changing it, or set MJR_AM_INDEX_DIRECTORY / MAJOOR_INDEX_DIRECTORY before launch.",
		actionLabel: "DB Maintenance Guide",
		actionUrl: "docs/DB_MAINTENANCE.md"
	},
	{
		id: "development-2026-04-03-vue-refactoring",
		title: "Vue 3 Refactoring",
		titleKey: "msg.development.title.vueRefactoring",
		category: "Development",
		categoryKey: "msg.category.development",
		level: "info",
		createdAt: Date.parse("2026-04-03T10:00:00Z"),
		body: "Frontend modernization ongoing: Core UI components are being migrated to Vue 3 for better maintainability and compatibility with new ComfyUI frontend. This ensures long-term support and cleaner architecture.",
		bodyKey: "msg.development.body.vueRefactoring",
		actionLabel: "View Progress",
		actionLabelKey: "label.viewProgress",
		actionUrl: "docs/MIGRATION_TS_TRACKER.md"
	},
	{
		id: "whats-new-2026-04-10-mfv-multi-pin-sidebar",
		title: "What's New  -  Floating Viewer",
		titleKey: "msg.whatsNew.title.mfvMultiPinSidebar",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-10T09:00:00Z"),
		body: "Floating Viewer upgraded: Multi-Pin references (A/B/C/D toggle buttons) let you pin up to 4 images and compare them side-by-side. A new Node Parameters sidebar shows the widgets of the workflow node that produced the current image  -  edit prompts, seeds, and samplers directly inside the viewer. Expandable text areas, Run button, and toolbar layout improvements.",
		bodyKey: "msg.whatsNew.body.mfvMultiPinSidebar",
		actionLabel: "Viewer Tutorial",
		actionLabelKey: "label.viewerTutorial",
		actionUrl: "docs/VIEWER_FEATURE_TUTORIAL.md"
	},
	{
		id: "whats-new-2026-04-10-mfv-sidebar-position-setting",
		title: "What's New  -  Sidebar Position Setting",
		titleKey: "msg.whatsNew.title.mfvSidebarPositionSetting",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-10T09:05:00Z"),
		body: "New setting: Node Parameters sidebar position. Go to Settings -> Majoor Assets Manager > Viewer and choose where to place the Node Parameters sidebar  -  right (default), left, or bottom. The change applies immediately without page reload.",
		bodyKey: "msg.whatsNew.body.mfvSidebarPositionSetting"
	},
	{
		id: "tip-2026-04-12-generation-time-persistence",
		title: "Tip  -  Generation Time After Reset",
		titleKey: "msg.tip.title.generationTimePersistence",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "warning",
		createdAt: Date.parse("2026-04-12T10:00:00Z"),
		body: "Generation time (generation_time_ms) is computed at runtime and stored in the index database. After a Reset Index or Delete DB, this value is lost unless it was persisted inside the file itself. To keep generation time across resets, use the Majoor Save Image or Majoor Save Video nodes instead of the built-in Save nodes  -  they embed generation_time_ms directly in PNG text chunks and MP4 container metadata, so it is re-extracted automatically on re-index.",
		bodyKey: "msg.tip.body.generationTimePersistence",
		actionLabel: "Custom Nodes Docs",
		actionLabelKey: "label.customNodesDocs",
		actionUrl: "docs/CUSTOM_NODES.md"
	},
	{
		id: "whats-new-2026-04-12-topbar-mfv-button",
		title: "What's New  -  Floating Viewer Topbar Button",
		titleKey: "msg.whatsNew.title.topbarMfvButton",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-12T10:05:00Z"),
		body: "A new MFV button now appears in the ComfyUI top action bar. Click it to toggle the Majoor Floating Viewer on or off without opening the sidebar. The button uses the same stacked-images icon as the rest of the MFV entry points, highlights when the viewer is active, and updates in real time.",
		bodyKey: "msg.whatsNew.body.topbarMfvButton"
	},
	{
		id: "whats-new-2026-04-20-version-2-4-6",
		title: "New Version 2.4.6",
		titleKey: "msg.whatsNew.title.version246",
		emoji: "Info",
		category: "Release",
		categoryKey: "msg.category.release",
		level: "success",
		createdAt: Date.parse("2026-04-20T09:00:00Z"),
		body: "Version 2.4.6 released: Various bug fixes and performance & fluidity improvements. Improved concatenate support for default and custom nodes (by Forsion07). Added support helpers for Api Node and Ernie Image. Live Stream in Floating Viewer is now disabled by default. See CHANGELOG for details.",
		bodyKey: "msg.whatsNew.body.version246",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "whats-new-2026-05-01-grid-mfv-toolbox",
		title: "What's New  -  Grid & MFV Upgrade",
		titleKey: "msg.whatsNew.title.gridMfvToolboxUpgrade",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-01T09:00:00Z"),
		body: "Grid performance and fluidity have been improved. The Majoor Floating Viewer is no longer a light viewer only: it now includes advanced features such as Node Stream, Node Parameters, and direct node editing from inside the viewer. New tools were also added to the toolbox, alongside broader code corrections and cleanup.",
		bodyKey: "msg.whatsNew.body.gridMfvToolboxUpgrade",
		actionLabel: "Changelog",
		actionLabelKey: "label.changelog",
		actionUrl: "CHANGELOG.md"
	},
	{
		id: "tip-2026-05-01-majoor-imageops-node-pack",
		title: "Do you know this node pack ?",
		titleKey: "msg.tip.title.majoorImageOpsNodePack",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-01T10:00:00Z"),
		body: "Discover Majoor ImageOps, a ComfyUI node pack with practical image operation nodes for your workflows.",
		bodyKey: "msg.tip.body.majoorImageOpsNodePack",
		actionLabel: "Open Node Pack",
		actionLabelKey: "label.openNodePack",
		actionUrl: "https://github.com/MajoorWaldi/ComfyUI-Majoor-ImageOps"
	},
	{
		id: "tip-2026-05-10-graph-map-guide",
		title: "Tip  -  Graph Map Guide",
		titleKey: "msg.tip.title.graphMapGuide",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-10T18:30:00Z"),
		body: "Graph Map now has its own documentation page with screenshots and a quick walkthrough. Open the guide to see how to read the workflow map, inspect selected nodes, and use the node detail actions.",
		bodyKey: "msg.tip.body.graphMapGuide",
		actionLabel: "Graph Map Guide",
		actionLabelKey: "label.graphMapGuide",
		actionUrl: "docs/GRAPH_MAP.md"
	},
	{
		id: "tip-2026-05-10-mfv-guide",
		title: "Tip  -  MFV Guide",
		titleKey: "msg.tip.title.mfvGuide",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-05-10T18:45:00Z"),
		body: "MFV now has its own illustrated guide covering compare modes, A/B/C/D pins, streams, node parameters, run/stop, pop-out, and how Graph Map complements the viewer workflow.",
		bodyKey: "msg.tip.body.mfvGuide",
		actionLabel: "MFV Guide",
		actionLabelKey: "label.mfvGuide",
		actionUrl: "docs/MFV_GUIDE.md"
	},
	{
		id: "tip-2026-04-20-mfv-live-stream-preview-defaults",
		title: "Tip  -  Floating Viewer Auto-Open",
		titleKey: "msg.tip.title.mfvLivePreviewDefaults",
		emoji: "Info",
		category: "Information",
		categoryKey: "msg.category.information",
		level: "info",
		createdAt: Date.parse("2026-04-20T10:00:00Z"),
		body: "Live Stream (green button in the viewer) and KSampler Preview can be activated by default via Settings -> Majoor Assets Manager > Viewer. Live Stream follows final generation outputs after execution. KSampler Preview streams denoising frames during execution. Selected-node previews are handled by Node Stream.",
		bodyKey: "msg.tip.body.mfvLivePreviewDefaults",
		actionLabel: "Settings Guide",
		actionLabelKey: "label.settingsGuide",
		actionUrl: "docs/SETTINGS_CONFIGURATION.md"
	}
]), jg = new Set(Ag.map((e) => String(e?.id || "").trim()).filter(Boolean));
function Mg(e, t = 0) {
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
function Ng() {
	return Date.now();
}
function Pg() {
	return xe(`msg-${Ng()}-`, 6);
}
function Fg(e) {
	let t = String(e || "").trim().toLowerCase();
	return t === "warn" ? "warning" : t === "danger" ? "error" : Eg.has(t) ? t : "info";
}
function Ig(e) {
	return jg.has(String(e || "").trim());
}
function Lg(e = {}) {
	return {
		id: String(e?.id || "").trim() || Pg(),
		title: String(e?.title || "").trim() || "Info",
		titleKey: String(e?.titleKey || "").trim(),
		emoji: String(e?.emoji || "").trim(),
		body: String(e?.body || "").trim(),
		bodyKey: String(e?.bodyKey || "").trim(),
		category: String(e?.category || "").trim() || "Info",
		categoryKey: String(e?.categoryKey || "").trim(),
		createdAt: Mg(e?.createdAt, Ng()),
		level: Fg(e?.level),
		actionLabel: String(e?.actionLabel || "").trim(),
		actionLabelKey: String(e?.actionLabelKey || "").trim(),
		actionUrl: String(e?.actionUrl || "").trim()
	};
}
function Rg(e, t) {
	try {
		let n = localStorage.getItem(e);
		return n ? JSON.parse(n) : t;
	} catch {
		return t;
	}
}
function zg(e, t) {
	try {
		localStorage.setItem(e, JSON.stringify(t));
	} catch {}
}
function Bg() {
	try {
		return Mg(localStorage.getItem(Sg), 0);
	} catch {
		return 0;
	}
}
function Vg(e) {
	try {
		localStorage.setItem(Sg, String(Mg(e, Ng())));
	} catch {}
}
function Hg() {
	let e = Rg(Cg, []);
	return new Set((Array.isArray(e) ? e : []).map((e) => String(e || "").trim()).filter((e) => Ig(e)));
}
function Ug() {
	kg.sort((e, t) => Number(t.createdAt || 0) - Number(e.createdAt || 0)), kg.length > wg && (kg = kg.slice(0, wg));
}
function Wg() {
	zg(xg, kg);
}
var Gg = /* @__PURE__ */ new Set(["whats-new-2026-11-09-version-2-5-3-curation-trash"]);
function Kg() {
	let e = Hg(), t = kg.length;
	kg = kg.filter((e) => !Gg.has(e.id));
	let n = kg.length !== t;
	for (let t of Ag) {
		let r = Lg(t);
		if (e.has(r.id)) continue;
		let i = kg.findIndex((e) => e.id === r.id);
		if (i < 0) {
			kg.push(r), n = !0;
			continue;
		}
		let a = kg[i], o = {
			...a,
			...r,
			createdAt: Mg(a?.createdAt, r.createdAt)
		};
		JSON.stringify(a) !== JSON.stringify(o) && (kg[i] = o, n = !0);
	}
	return n ? (Ug(), Wg(), !0) : !1;
}
function qg() {
	try {
		window.dispatchEvent(new CustomEvent(Dg, { detail: {
			total: kg.length,
			unread: Zg()
		} }));
	} catch (e) {
		console.debug?.(e);
	}
}
function Jg() {
	if (Og) return;
	Og = !0;
	let e = Rg(xg, []);
	kg = (Array.isArray(e) ? e : []).map(Lg), Ug();
}
function Yg() {
	Jg(), Kg() && qg();
}
function Xg() {
	return Jg(), kg.map((e) => ({ ...e }));
}
function Zg() {
	Jg();
	let e = Bg();
	return kg.reduce((t, n) => t + +(Number(n.createdAt || 0) > e), 0);
}
function Qg() {
	return Jg(), Bg();
}
function $g({ upTo: e = Ng() } = {}) {
	Jg(), Vg(Mg(e, Ng())), qg();
}
// ui/features/panel/messages/shortcutGuide.ts
var e_ = Object.freeze([
	{
		id: "panel",
		titleKey: "msg.shortcuts.section.panel",
		title: "Global / Panel",
		items: Object.freeze([
			{
				keys: "Ctrl+S / Cmd+S",
				description: "Trigger index scan"
			},
			{
				keys: "Ctrl+F / Ctrl+K",
				description: "Focus search input"
			},
			{
				keys: "Ctrl+H",
				description: "Clear search input"
			},
			{
				keys: "D",
				description: "Toggle details sidebar"
			},
			{
				keys: "V",
				description: "Toggle Floating Viewer"
			}
		])
	},
	{
		id: "grid",
		titleKey: "msg.shortcuts.section.grid",
		title: "Grid View",
		items: Object.freeze([
			{
				keys: "Arrow Keys",
				description: "Navigate selection"
			},
			{
				keys: "Enter / Space",
				description: "Open viewer"
			},
			{
				keys: "V",
				description: "Open selected asset in Floating Viewer"
			},
			{
				keys: "Ctrl+A / Cmd+A",
				description: "Select all"
			},
			{
				keys: "Ctrl+D / Cmd+D",
				description: "Deselect all"
			},
			{
				keys: "S",
				description: "Download selected asset"
			},
			{
				keys: "C",
				description: "Compare A/B (2 selected)"
			},
			{
				keys: "G",
				description: "Side-by-side compare (2-4 selected)"
			},
			{
				keys: "T",
				description: "Edit tags"
			},
			{
				keys: "B / Shift+B",
				description: "Add or remove from collection"
			},
			{
				keys: "Ctrl+Shift+C / Cmd+Shift+C",
				description: "Copy selected asset path"
			},
			{
				keys: "Ctrl+Shift+E / Cmd+Shift+E",
				description: "Copy the folder path of the selected asset"
			},
			{
				keys: "Delete",
				description: "Delete selected file"
			},
			{
				keys: "F2",
				description: "Rename file"
			}
		])
	},
	{
		id: "viewer",
		titleKey: "msg.shortcuts.section.viewer",
		title: "Standard Viewer",
		items: Object.freeze([
			{
				keys: "Esc",
				description: "Close viewer"
			},
			{
				keys: "F",
				description: "Toggle fullscreen"
			},
			{
				keys: "D",
				description: "Toggle info panel"
			},
			{
				keys: "I",
				description: "Toggle pixel probe"
			},
			{
				keys: "Z",
				description: "Toggle zebra exposure overlay"
			},
			{
				keys: "G",
				description: "Cycle grid overlays"
			},
			{
				keys: "Space",
				description: "Play or pause video"
			},
			{
				keys: "Left / Right",
				description: "Previous or next asset"
			},
			{
				keys: "S",
				description: "Download original asset from context menu"
			}
		])
	},
	{
		id: "dnd",
		titleKey: "msg.shortcuts.section.dnd",
		title: "Drag & Drop",
		items: Object.freeze([{
			keys: "S+Drag to OS",
			description: "Export without ComfyUI metadata"
		}, {
			keys: "L+Drop on canvas",
			description: "Load selected asset(s) as media loader node(s)"
		}])
	},
	{
		id: "mfv",
		titleKey: "msg.shortcuts.section.mfv",
		title: "Floating Viewer",
		items: Object.freeze([
			{
				keys: "Esc",
				description: "Close Floating Viewer"
			},
			{
				keys: "V",
				description: "Open or close Floating Viewer"
			},
			{
				keys: "C",
				description: "Cycle compare modes: A/B, Side-by-side, Off (Simple mode)"
			},
			{
				keys: "K",
				description: "Toggle KSampler denoising preview"
			},
			{
				keys: "L",
				description: "Toggle final-output Live Stream"
			},
			{
				keys: "N",
				description: "Toggle selected-node Node Stream"
			}
		])
	},
	{
		id: "video",
		titleKey: "msg.shortcuts.section.video",
		title: "Video Playback",
		items: Object.freeze([
			{
				keys: "Space",
				description: "Play or pause"
			},
			{
				keys: "I / O",
				description: "Set In / Out points"
			},
			{
				keys: "Home / End",
				description: "Jump to In / Out points"
			},
			{
				keys: "[ / ]",
				description: "Decrease or increase playback speed"
			},
			{
				keys: "\\",
				description: "Reset playback speed to 1x"
			},
			{
				keys: "Mouse Wheel",
				description: "Zoom in or out when supported"
			}
		])
	}
]);
function t_() {
	return e_.map((e) => ({
		...e,
		items: Array.isArray(e.items) ? e.items.map((e) => ({ ...e })) : []
	}));
}
function n_() {
	let e = document.createElement("div");
	e.className = "mjr-shortcut-guide";
	let t = document.createElement("div");
	t.className = "mjr-shortcut-guide-intro", t.textContent = L("msg.shortcuts.intro", "Current keyboard shortcuts grouped by section for quick reference."), e.appendChild(t);
	for (let t of t_()) {
		let n = document.createElement("section");
		n.className = "mjr-shortcut-section";
		let r = document.createElement("div");
		r.className = "mjr-shortcut-section-title", r.textContent = L(t.titleKey, t.title), n.appendChild(r);
		let i = document.createElement("div");
		i.className = "mjr-shortcut-list";
		for (let e of t.items) {
			let t = document.createElement("div");
			t.className = "mjr-shortcut-row";
			let n = document.createElement("kbd");
			n.className = "mjr-shortcut-key", n.textContent = String(e.keys || "").trim();
			let r = document.createElement("div");
			r.className = "mjr-shortcut-desc", r.textContent = String(e.description || "").trim(), t.appendChild(n), t.appendChild(r), i.appendChild(t);
		}
		n.appendChild(i), e.appendChild(n);
	}
	return e;
}
// ui/features/panel/messages/messagePopoverController.ts
var r_ = /* @__PURE__ */ new Set([
	"info",
	"success",
	"warning",
	"error"
]), i_ = 2200, a_ = /* @__PURE__ */ new Set([
	"started",
	"queued",
	"running",
	"pending",
	"in_progress"
]), o_ = /* @__PURE__ */ new Set([
	"succeeded",
	"success",
	"complete",
	"completed",
	"done",
	"failed",
	"error",
	"cancelled",
	"canceled"
]);
function s_(e) {
	let t = Number(e);
	if (!Number.isFinite(t) || t <= 0) return "";
	try {
		return new Date(t).toLocaleString([], {
			year: "numeric",
			month: "short",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
function c_(e, t, n, r) {
	let i = String(e?.[t] || "").trim(), a = String(e?.[n] || r || "").trim() || String(r || "");
	return i ? L(i, a) : a;
}
function l_(e) {
	let t = String(e || "").trim().toLowerCase();
	return t === "warn" ? "warning" : t === "danger" ? "error" : r_.has(t) ? t : "info";
}
function u_(e) {
	let t = String(e || "").trim();
	if (!t) return "";
	try {
		let e = String(globalThis?.window?.location?.href || "http://127.0.0.1/"), n = t.replace(/\\/g, "/").match(/(?:^|\/)(docs\/[^?#]+\.md)([?#].*)?$/i), r = n ? `/mjr/am/${n[1]}${n[2] || ""}` : t, i = new URL(r, e), a = String(i.protocol || "").toLowerCase();
		return a === "http:" || a === "https:" ? i.href : "";
	} catch {
		return "";
	}
}
function d_(e) {
	let t = String(e?.emoji || "").trim();
	if (t) return t;
	let n = l_(e?.level);
	return n === "success" ? "OK" : n === "warning" ? "WARN" : n === "error" ? "ERR" : "INFO";
}
function f_(e) {
	switch (String(e || "").toLowerCase()) {
		case "success": return "OK";
		case "warning": return "WARN";
		case "error": return "ERR";
		default: return "Tip";
	}
}
function p_(e) {
	if (e?.persistent) return "persistent";
	let t = Number(e?.durationMs);
	return !Number.isFinite(t) || t <= 0 ? "" : t < 1e4 ? `${(t / 1e3).toFixed(1)}s` : `${Math.round(t / 1e3)}s`;
}
function m_(e) {
	let t = String(e || "").trim().toLowerCase();
	return t ? t.replace(/[_-]+/g, " ") : "";
}
function h_(e) {
	let t = e?.progress;
	if (!t || typeof t != "object") return "";
	let n = String(t.label || "").trim(), r = Number(t.current), i = Number(t.total), a = Number(t.indexed), o = Number(t.skipped), s = Number(t.errors), c = [];
	return n && c.push(n), Number.isFinite(r) && Number.isFinite(i) && i > 0 && c.push(`${r}/${i}`), Number.isFinite(a) && c.push(`indexed ${a}`), Number.isFinite(o) && c.push(`skipped ${o}`), Number.isFinite(s) && s > 0 && c.push(`errors ${s}`), c.join(" | ");
}
function g_(e) {
	let t = e?.progress;
	if (!t || typeof t != "object") return null;
	let n = Number(t.percent);
	if (Number.isFinite(n)) return Math.max(0, Math.min(100, Math.round(n)));
	let r = Number(t.current), i = Number(t.total);
	return Number.isFinite(r) && Number.isFinite(i) && i > 0 ? Math.max(0, Math.min(100, Math.round(r / i * 100))) : null;
}
function __(e) {
	return String(e?.trackId || "").trim() || [
		String(e?.operation || "").trim(),
		String(e?.source || "").trim(),
		String(e?.title || "").trim()
	].filter(Boolean).join(":");
}
function v_({ activeTab: e = "messages", title: t = null, messagePopover: n = null, messageTabBtn: r = null, historyTabBtn: i = null, shortcutsTabBtn: a = null, messageList: o = null, historyPanel: s = null, shortcutsPanel: c = null, markReadBtn: l = null } = {}) {
	let u = e === "messages", d = e === "history", f = e === "shortcuts", p = u ? L("label.messages", "Messages") : d ? L("label.toastHistory", "History") : L("msg.shortcuts.title", "Shortcut Guide");
	try {
		r?.classList.toggle("is-active", u), r?.setAttribute("aria-selected", u ? "true" : "false"), r?.setAttribute("tabindex", u ? "0" : "-1"), i?.classList.toggle("is-active", d), i?.setAttribute("aria-selected", d ? "true" : "false"), i?.setAttribute("tabindex", d ? "0" : "-1"), a?.classList.toggle("is-active", f), a?.setAttribute("aria-selected", f ? "true" : "false"), a?.setAttribute("tabindex", f ? "0" : "-1");
	} catch (e) {
		console.debug?.(e);
	}
	try {
		t && (t.textContent = p), n?.setAttribute?.("aria-label", p), o && (o.hidden = !u, o.style.display = u ? "" : "none", o.setAttribute("aria-hidden", u ? "false" : "true")), s && (s.hidden = !d, s.style.display = d ? "" : "none", s.setAttribute("aria-hidden", d ? "false" : "true")), c && (c.hidden = !f, c.style.display = f ? "" : "none", c.setAttribute("aria-hidden", f ? "false" : "true")), l && (l.hidden = !u);
	} catch (e) {
		console.debug?.(e);
	}
}
function y_({ messageBtn: e = null, messagePopover: t = null, title: n = null, messageList: r = null, historyTabBtn: i = null, historyTabBadge: a = null, historyTabCount: o = null, historyPanel: s = null, shortcutsPanel: c = null, messageTabBtn: l = null, messageTabBadge: u = null, shortcutsTabBtn: d = null, markReadBtn: f = null, popovers: p = null, onBeforeToggle: h = null, signal: g = null } = {}) {
	Yg();
	let _ = "messages", v = !1, y = null, b = /* @__PURE__ */ new Set(), x = () => {
		if (y) {
			try {
				clearTimeout(y);
			} catch (e) {
				console.debug?.(e);
			}
			y = null;
		}
	}, S = () => {
		if (!v || _ !== "history" || t?.style?.display !== "block") return;
		let e = j();
		for (let n of e) {
			let e = __(n);
			if (!e || !b.has(e)) continue;
			let r = String(n?.status || "").trim().toLowerCase();
			if (o_.has(r)) {
				x(), y = setTimeout(() => {
					y = null, v && _ === "history" && t?.style?.display === "block" && (p?.close?.(t), v = !1, b.clear(), C(), A());
				}, i_);
				return;
			}
		}
	}, C = () => {
		let n = t?.style?.display === "block";
		try {
			e?.setAttribute("aria-expanded", n ? "true" : "false");
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t?.setAttribute("aria-hidden", n ? "false" : "true");
		} catch (e) {
			console.debug?.(e);
		}
	}, w = () => {
		if (!r) return;
		let e = Xg(), t = Qg();
		if (r.replaceChildren(), !e.length) {
			let e = document.createElement("div");
			e.className = "mjr-messages-empty", e.textContent = L("msg.noMessages", "No messages for now."), r.appendChild(e);
		} else for (let n of e) {
			let e = document.createElement("article");
			e.className = "mjr-message-item";
			let i = l_(n?.level);
			e.classList.add(`mjr-message-item--${i}`);
			let a = Number(n?.createdAt || 0);
			a > Number(t || 0) && e.classList.add("mjr-message-item--unread");
			let o = document.createElement("div");
			o.className = "mjr-message-item-head";
			let s = document.createElement("div");
			s.className = "mjr-message-item-title-wrap";
			let c = document.createElement("span");
			c.className = "mjr-message-item-emoji", c.textContent = d_(n), c.setAttribute("aria-hidden", "true");
			let l = document.createElement("div");
			l.className = "mjr-message-item-title", l.textContent = c_(n, "titleKey", "title", L("label.info", "Info"));
			let u = document.createElement("span");
			u.className = "mjr-message-item-category", u.textContent = c_(n, "categoryKey", "category", L("label.info", "Info")), s.appendChild(c), s.appendChild(l), o.appendChild(s), o.appendChild(u);
			let d = document.createElement("div");
			d.className = "mjr-message-item-meta", d.textContent = s_(a);
			let f = document.createElement("div");
			f.className = "mjr-message-item-body", f.textContent = c_(n, "bodyKey", "body", ""), e.appendChild(o), d.textContent && e.appendChild(d), f.textContent && e.appendChild(f);
			let p = u_(n?.actionUrl), m = c_(n, "actionLabelKey", "actionLabel", L("label.readMe", "Read Me"));
			if (p && m) {
				let t = document.createElement("a");
				t.className = "mjr-message-item-action", t.href = p, t.target = "_blank", t.rel = "noopener noreferrer", t.textContent = m, e.appendChild(t);
			}
			r.appendChild(e);
		}
	}, T = () => {
		if (!s) return;
		let e = j(), t = s.querySelector(".mjr-history-list");
		if (!t) {
			let e = document.createElement("div");
			e.className = "mjr-history-head";
			let n = document.createElement("span");
			n.className = "mjr-history-head-label", n.textContent = L("label.recentActivity", "Recent activity");
			let r = document.createElement("button");
			r.type = "button", r.className = "mjr-btn mjr-history-clear-btn", r.textContent = L("btn.clearHistory", "Clear"), r.title = L("tooltip.clearToastHistory", "Clear toast history"), r.addEventListener("click", (e) => {
				e.stopPropagation(), m(), T();
			}, g ? { signal: g } : void 0), e.appendChild(n), e.appendChild(r), t = document.createElement("div"), t.className = "mjr-history-list", s.replaceChildren(e, t);
		}
		if (t.replaceChildren(), !e.length) {
			let e = document.createElement("div");
			e.className = "mjr-messages-empty", e.textContent = L("msg.noHistory", "No recent activity."), t.appendChild(e);
		} else for (let n of e) {
			let e = document.createElement("div");
			e.className = `mjr-history-item mjr-history-item--${String(n.type || "info")}`;
			let r = document.createElement("span");
			r.className = "mjr-history-item-icon", r.textContent = f_(n.type), r.setAttribute("aria-hidden", "true");
			let i = document.createElement("div");
			i.className = "mjr-history-item-content";
			let a = String(n.title || "").trim(), o = String(n.detail || "").trim(), s = String(n.message || "").trim(), c = a || s, l = a && o ? o : a ? "" : o, u = document.createElement("div");
			u.className = a ? "mjr-history-item-title" : "mjr-history-item-msg", u.textContent = c;
			let d = document.createElement("div");
			d.className = "mjr-history-item-detail", d.textContent = l;
			let f = document.createElement("div");
			f.className = "mjr-history-item-meta";
			let p = document.createElement("span");
			p.className = "mjr-history-item-time", p.textContent = s_(n.createdAt);
			let m = document.createElement("span");
			m.className = "mjr-history-item-chip", m.textContent = p_(n);
			let h = document.createElement("span");
			h.className = "mjr-history-item-chip", h.textContent = String(n.source || "").trim();
			let g = document.createElement("span");
			g.className = "mjr-history-item-chip", g.textContent = m_(n.status), i.appendChild(u), d.textContent && i.appendChild(d), p.textContent && f.appendChild(p), m.textContent && f.appendChild(m), g.textContent && f.appendChild(g), h.textContent && f.appendChild(h), f.childNodes.length && i.appendChild(f);
			let _ = h_(n), v = g_(n);
			if (_ || v !== null) {
				let e = document.createElement("div");
				if (e.className = "mjr-history-item-progress", _) {
					let t = document.createElement("div");
					t.className = "mjr-history-item-progress-summary", t.textContent = _, e.appendChild(t);
				}
				if (v !== null) {
					let t = document.createElement("div");
					t.className = "mjr-history-item-progress-bar";
					let n = document.createElement("div");
					n.className = "mjr-history-item-progress-fill", n.style.width = `${v}%`, t.appendChild(n), e.appendChild(t);
				}
				i.appendChild(e);
			}
			let y = u_(n?.actionUrl), b = String(n?.actionLabel || "").trim();
			if (y && b) {
				let e = document.createElement("a");
				e.className = "mjr-history-item-action", e.href = y, e.target = "_blank", e.rel = "noopener noreferrer", e.textContent = b, i.appendChild(e);
			}
			e.appendChild(r), e.appendChild(i), t.appendChild(e);
		}
	}, E = (e, t) => {
		if (!e) return;
		let n = Math.max(0, Number(t || 0) || 0);
		n <= 0 ? (e.style.display = "none", e.textContent = "") : (e.style.display = "inline-flex", e.textContent = n > 99 ? "99+" : String(n));
	}, D = () => {
		let e = M();
		a && (a.style.display = e > 0 ? "inline-block" : "none"), E(o, e);
	}, O = () => {
		c && (c.childNodes.length > 0 || c.replaceChildren(n_()));
	}, k = () => {
		if (!f) return;
		let e = Math.max(0, Number(Zg() || 0) || 0);
		f.disabled = e <= 0, f.title = e > 0 ? L("tooltip.markMessagesRead", "Mark all messages as read") : L("tooltip.noUnreadMessages", "No unread messages");
	}, A = () => {
		let t = Math.max(0, Number(Zg() || 0) || 0);
		if (e) {
			let n = e.querySelector(".mjr-message-badge"), r = t > 0 ? L("tooltip.openMessagesUnread", "Messages ({count} unread)", { count: t }) : L("tooltip.openMessages", "Messages and updates");
			e.classList.toggle("mjr-message-has-unread", t > 0), e.title = r, e.setAttribute("aria-label", r), n && (t <= 0 ? (n.style.display = "none", n.textContent = "") : (n.style.display = "inline-flex", n.textContent = t > 9 ? "9+" : String(t)));
		}
		E(u, t), k();
	}, ee = () => {
		A(), D(), t?.style?.display === "block" && (_ === "messages" && w(), _ === "history" && T());
	}, P = g ? { signal: g } : void 0;
	try {
		window.addEventListener(Dg, ee, P);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener(Ge, () => {
			if (D(), t?.style?.display === "block" && _ === "history" && T(), v) {
				for (let e of j()) {
					let t = String(e?.status || "").trim().toLowerCase(), n = __(e);
					n && a_.has(t) && b.add(n);
				}
				S();
			}
		}, P);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e && t && (t.id ||= "mjr-messages-popover", e.setAttribute("aria-haspopup", "dialog"), e.setAttribute("aria-controls", t.id));
	} catch (e) {
		console.debug?.(e);
	}
	let F = null;
	try {
		typeof MutationObserver < "u" && t && (F = new MutationObserver(C), F.observe(t, {
			attributes: !0,
			attributeFilter: ["style"]
		}));
	} catch (e) {
		console.debug?.(e);
	}
	try {
		g?.addEventListener?.("abort", () => F?.disconnect?.(), { once: !0 });
	} catch (e) {
		console.debug?.(e);
	}
	A(), D(), C(), v_({
		activeTab: _,
		title: n,
		messagePopover: t,
		messageTabBtn: l,
		historyTabBtn: i,
		shortcutsTabBtn: d,
		messageList: r,
		historyPanel: s,
		shortcutsPanel: c,
		markReadBtn: f
	});
	let te = () => {
		_ = "messages", v_({
			activeTab: _,
			title: n,
			messagePopover: t,
			messageTabBtn: l,
			historyTabBtn: i,
			shortcutsTabBtn: d,
			messageList: r,
			historyPanel: s,
			shortcutsPanel: c,
			markReadBtn: f
		}), w(), $g(), A();
	}, I = () => {
		_ = "history", v_({
			activeTab: _,
			title: n,
			messagePopover: t,
			messageTabBtn: l,
			historyTabBtn: i,
			shortcutsTabBtn: d,
			messageList: r,
			historyPanel: s,
			shortcutsPanel: c,
			markReadBtn: f
		}), T(), N(), D();
	}, ne = () => {
		_ = "shortcuts", v_({
			activeTab: _,
			title: n,
			messagePopover: t,
			messageTabBtn: l,
			historyTabBtn: i,
			shortcutsTabBtn: d,
			messageList: r,
			historyPanel: s,
			shortcutsPanel: c,
			markReadBtn: f
		}), O();
	}, re = (e) => {
		e === "messages" ? te() : e === "history" ? I() : ne();
	}, ie = () => {
		if (t && p && e) {
			if (t?.style?.display !== "block") {
				try {
					typeof h == "function" && h();
				} catch (e) {
					console.debug?.(e);
				}
				p.toggle(t, e);
			}
			I(), v = !0, x(), b.clear();
			for (let e of j()) {
				let t = String(e?.status || "").trim().toLowerCase(), n = __(e);
				n && a_.has(t) && b.add(n);
			}
			S(), C(), A();
		}
	};
	try {
		window.addEventListener(V.OPEN_MESSAGE_HISTORY, () => {
			ie();
		}, P);
	} catch (e) {
		console.debug?.(e);
	}
	let ae = [
		"messages",
		"history",
		"shortcuts"
	], oe = (e, t) => {
		let n = String(e?.key || "").toLowerCase(), r = ae.indexOf(String(t || "").toLowerCase());
		if (!(r < 0)) {
			if (n === "arrowright") {
				e.preventDefault();
				let t = ae[(r + 1) % ae.length];
				re(t), t === "messages" && l?.focus?.(), t === "history" && i?.focus?.(), t === "shortcuts" && d?.focus?.();
			} else if (n === "arrowleft") {
				e.preventDefault();
				let t = ae[(r + ae.length - 1) % ae.length];
				re(t), t === "messages" && l?.focus?.(), t === "history" && i?.focus?.(), t === "shortcuts" && d?.focus?.();
			} else n === "home" ? (e.preventDefault(), te(), l?.focus?.()) : n === "end" ? (e.preventDefault(), ne(), d?.focus?.()) : (n === " " || n === "enter") && (e.preventDefault(), re(t));
		}
	};
	return e?.addEventListener("click", (a) => {
		if (t && p && e) {
			a.stopPropagation(), v = !1, b.clear(), x(), _ = "messages", w(), O(), v_({
				activeTab: _,
				title: n,
				messagePopover: t,
				messageTabBtn: l,
				historyTabBtn: i,
				shortcutsTabBtn: d,
				messageList: r,
				historyPanel: s,
				shortcutsPanel: c,
				markReadBtn: f
			});
			try {
				typeof h == "function" && h();
			} catch (e) {
				console.debug?.(e);
			}
			p.toggle(t, e), t?.style?.display === "block" && $g(), C(), A();
		}
	}, P), l?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), te();
	}, P), l?.addEventListener("keydown", (e) => oe(e, "messages"), P), i?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), v = !1, b.clear(), x(), I();
	}, P), i?.addEventListener("keydown", (e) => oe(e, "history"), P), d?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), ne();
	}, P), d?.addEventListener("keydown", (e) => oe(e, "shortcuts"), P), f?.addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), $g(), w(), A();
	}, P), {
		refresh: ee,
		render: w,
		updateButtonState: A,
		showMessagesTab: te,
		showHistoryTab: I,
		showShortcutsTab: ne,
		openHistoryPopover: ie,
		close: () => {
			t && p && (p.close(t), v = !1, b.clear(), x(), C());
		}
	};
}
// ui/features/panel/controllers/query.ts
function b_(e) {
	let t = e;
	for (let e = 0; e < 3 && t && typeof t == "object" && "value" in t; e += 1) {
		let e = t.value;
		if (!e || typeof e != "object") break;
		t = e;
	}
	return t;
}
function x_(e) {
	let t = b_(e);
	if (!t) return null;
	let n = String(t?.tagName || "").toUpperCase();
	if (n === "INPUT" || n === "TEXTAREA") return t;
	try {
		if (typeof t?.querySelector == "function") {
			let e = t.querySelector("#mjr-search-input") || t.querySelector("input.mjr-input") || t.querySelector("input[type='text']") || t.querySelector("textarea");
			if (e) return e;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return null;
}
function S_(e) {
	let t = x_(e), n = t ? t.value : typeof e?.value == "string" ? e.value : "";
	return String(n || "").trim() || "*";
}
// ui/features/panel/controllers/gridController.ts
function C_({ gridContainer: e, loadAssets: t, loadAssetsFromList: n, getCollectionAssets: r, disposeGrid: a, getQuery: o, searchInputEl: s, state: c }) {
	let { read: l, write: u } = bg(c, /* @__PURE__ */ "scope.customRootId.currentFolderRelativePath.flatMode.kindFilter.workflowOnly.minRating.minSizeMB.maxSizeMB.resolutionCompare.minWidth.minHeight.maxWidth.maxHeight.workflowType.workflowId.workflowModelFilter.workflowRunsOnFilter.dateRangeFilter.dateExactFilter.sort.activeAssetId.selectedAssetIds.collectionId.collectionName.viewScope.similarResults.similarTitle.similarSourceAssetId.lastGridCount.lastGridTotal".split(".")), d = !1, f = !1, p = {}, m = 0, h = 0, g = 3e4, _ = async (e, t = g) => {
		let n = null;
		try {
			let r = new Promise((e, r) => {
				n = setTimeout(() => {
					let e = /* @__PURE__ */ Error(`Grid reload watchdog timeout (${t}ms)`);
					e.name = "GridReloadTimeout", r(e);
				}, t);
			});
			return await Promise.race([e(), r]);
		} finally {
			n && clearTimeout(n);
		}
	}, v = () => {
		try {
			return s?.dataset?.mjrSemanticMode === "1";
		} catch {
			return !1;
		}
	}, y = () => {
		try {
			return !!(jt()?.ai?.vectorSearchEnabled ?? !0);
		} catch {
			return !0;
		}
	}, b = (e, t = "") => {
		try {
			if (e && typeof e == "object") return String(e.error || e.message || t || "").trim();
		} catch {}
		try {
			return String(e || t || "").trim();
		} catch {
			return String(t || "").trim();
		}
	}, x = (e = []) => !Array.isArray(e) || e.length === 0 ? !1 : e.some((e) => {
		if (String(e?._matchType || e?.matchType || "").trim().toLowerCase().includes("semantic")) return !0;
		let t = Number(e?._vectorScore ?? e?.vectorScore ?? NaN);
		return Number.isFinite(t) && t > 0;
	}), S = () => {
		let e = String(l("currentFolderRelativePath", "") || "").trim();
		return {
			subfolder: (l("scope", "output") !== "custom" || l("customRootId", "")) && e ? e : null,
			kind: l("kindFilter", "") || null,
			hasWorkflow: l("workflowOnly", !1) ? !0 : null,
			minRating: Number(l("minRating", 0) || 0) > 0 ? Number(l("minRating", 0) || 0) : null,
			minSizeMB: Number(l("minSizeMB", 0) || 0) > 0 ? Number(l("minSizeMB", 0) || 0) : null,
			maxSizeMB: Number(l("maxSizeMB", 0) || 0) > 0 ? Number(l("maxSizeMB", 0) || 0) : null,
			minWidth: Number(l("minWidth", 0) || 0) > 0 ? Number(l("minWidth", 0) || 0) : null,
			minHeight: Number(l("minHeight", 0) || 0) > 0 ? Number(l("minHeight", 0) || 0) : null,
			maxWidth: Number(l("maxWidth", 0) || 0) > 0 ? Number(l("maxWidth", 0) || 0) : null,
			maxHeight: Number(l("maxHeight", 0) || 0) > 0 ? Number(l("maxHeight", 0) || 0) : null,
			workflowType: String(l("workflowType", "") || "").trim().toUpperCase() || null,
			workflowId: String(l("workflowId", "") || "").trim() || null,
			workflowModel: String(l("workflowModelFilter", "") || "").trim() || null,
			runsOn: String(l("workflowRunsOnFilter", "") || "").trim().toLowerCase() || null,
			dateRange: String(l("dateRangeFilter", "") || "").trim().toLowerCase() || null,
			dateExact: String(l("dateExactFilter", "") || "").trim() || null
		};
	}, C = async (e = "") => {
		let t = Date.now();
		if (t - Number(h || 0) < 15e3) return;
		h = t;
		try {
			let e = await i();
			if (e?.ok && e?.data) {
				let t = Number(e.data?.total || 0) || 0, n = Number(e.data?.eligible_total || 0) || 0, r = Number(e.data?.coverage_ratio ?? NaN);
				if (t <= 10) {
					A(L("toast.aiSearchNeedsBackfill", "AI search index is almost empty ({count} vectors). Run Enrich, then Vector Backfill for existing assets.", { count: t }), "warn", 6500);
					return;
				}
				if (n > 0 && Number.isFinite(r) && r > 0 && r < .75) {
					A(L("toast.aiSearchPartiallyIndexed", "AI search index is only partially built ({indexed}/{eligible}, {percent}%). Run Vector Backfill for existing assets.", {
						indexed: t,
						eligible: n,
						percent: Math.round(r * 100)
					}), "warn", 7e3);
					return;
				}
			}
		} catch {}
		let n = b(e, L("toast.aiSearchUnavailable", "AI search is currently unavailable. Falling back to normal search."));
		A(n, "warn", 5200);
	}, w = async (r, i = {}) => {
		let a = String(r || "").trim(), o = /^ai:\s*/i.test(a);
		o && (a = a.replace(/^ai:\s*/i, "").trim());
		let s = y(), c = s && v();
		if (!s) return await t(e, a || "*", i);
		let u = c || o, d = !1, f = "";
		if (u && a && a !== "*") {
			d = !0;
			let t = S();
			try {
				let r = await we(a, {
					topK: 100,
					scope: l("scope", "output") || "output",
					customRootId: l("customRootId", "") || "",
					...t
				});
				if (r?.ok && Array.isArray(r.data) && r.data.length > 0 && x(r.data)) return await n(e, r.data, {
					title: `AI Search: "${a}" (${r.data.length} results)`,
					reset: !0,
					...i
				});
				r?.ok === !1 && (f = b(r?.error || r?.message, f));
			} catch (e) {
				f = b(e, f), console.debug?.("[Majoor] Hybrid search failed, trying pure semantic", e);
			}
			try {
				let r = await st(a, {
					topK: 100,
					scope: l("scope", "output") || "output",
					customRootId: l("customRootId", "") || "",
					...t
				});
				if (r?.ok && Array.isArray(r.data) && r.data.length > 0) return await n(e, r.data, {
					title: `AI Search: "${a}" (${r.data.length} results)`,
					reset: !0,
					...i
				});
				r?.ok === !1 && (f = b(r?.error || r?.message, f));
			} catch (e) {
				f = b(e, f), console.debug?.("[Majoor] Semantic search failed, falling back to FTS", e);
			}
		}
		let p = await t(e, a || "*", i);
		return d && f && (Number(p?.count || 0) || 0) === 0 && C(f), p;
	}, T = async (t = {}) => {
		let i = String(e.dataset.mjrViewScope || "").trim().toLowerCase(), a = String(l("viewScope", c?.viewScope || "") || "").trim().toLowerCase();
		e.dataset.mjrScope = l("scope", "output"), e.dataset.mjrViewScope = a, e.dataset.mjrCustomRootId = l("customRootId", "") || "";
		let s = l("currentFolderRelativePath", "") || "";
		e.dataset.mjrSubfolder = s, e.dataset.mjrFlatMode = l("flatMode", !1) ? "1" : "0", e.dataset.mjrFilterKind = l("kindFilter", "") || "", e.dataset.mjrFilterWorkflowOnly = l("workflowOnly", !1) ? "1" : "0", e.dataset.mjrFilterMinRating = String(l("minRating", 0) || 0), e.dataset.mjrFilterMinSizeMB = String(l("minSizeMB", 0) || 0), e.dataset.mjrFilterMaxSizeMB = String(l("maxSizeMB", 0) || 0), e.dataset.mjrFilterResolutionCompare = String(l("resolutionCompare", "gte") || "gte"), e.dataset.mjrFilterMinWidth = String(l("minWidth", 0) || 0), e.dataset.mjrFilterMinHeight = String(l("minHeight", 0) || 0), e.dataset.mjrFilterMaxWidth = String(l("maxWidth", 0) || 0), e.dataset.mjrFilterMaxHeight = String(l("maxHeight", 0) || 0), e.dataset.mjrFilterWorkflowType = String(l("workflowType", "") || ""), e.dataset.mjrFilterWorkflowId = String(l("workflowId", "") || ""), e.dataset.mjrFilterWorkflowModel = String(l("workflowModelFilter", "") || ""), e.dataset.mjrFilterWorkflowRunsOn = String(l("workflowRunsOnFilter", "") || ""), e.dataset.mjrFilterDateRange = l("dateRangeFilter", "") || "", e.dataset.mjrFilterDateExact = l("dateExactFilter", "") || "", e.dataset.mjrSort = l("sort", "mtime_desc") || "mtime_desc", e.dataset.mjrCollectionId = l("collectionId", "") || "", e.dataset.mjrSemanticMode = v() ? "1" : "0";
		try {
			e.dataset.mjrQuery = String(o?.() ?? "*") || "*";
		} catch (e) {
			console.debug?.(e);
		}
		e.dataset.mjrGroupStacks = B.EXECUTION_GROUPING_ENABLED && (l("scope", "output") === "output" || l("scope", "output") === "all") ? "1" : "0";
		try {
			let t = Array.isArray(l("selectedAssetIds", [])) ? l("selectedAssetIds", []).filter(Boolean).map(String) : [];
			t.length ? (e.dataset.mjrSelectedAssetIds = JSON.stringify(t), e.dataset.mjrSelectedAssetId = String(l("activeAssetId", "") || t[0] || "")) : (delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
		} catch (e) {
			console.debug?.(e);
		}
		if (l("scope", "output") === "custom" && !l("customRootId", "") && !l("currentFolderRelativePath", "") && u("currentFolderRelativePath", ""), l("collectionId", "")) {
			let t = await r?.(l("collectionId", ""));
			if (t?.ok && t.data && Array.isArray(t.data.assets)) {
				let r = l("collectionName", "") ? `Collection: ${l("collectionName", "")}` : "Collection", i = await n(e, t.data.assets, {
					title: r,
					reset: !0
				});
				try {
					u("lastGridCount", Number(i?.count || 0) || 0), u("lastGridTotal", Number(i?.total || 0) || 0), e.dispatchEvent?.(new CustomEvent("mjr:grid-stats", { detail: i || {} }));
				} catch (e) {
					console.debug?.(e);
				}
				return;
			}
			u("collectionId", ""), u("collectionName", "");
		}
		let d = a;
		if (d === "similar") {
			let r = Array.isArray(l("similarResults", [])) ? l("similarResults", []) : [], i = Array.isArray(c?.similarResults) ? c.similarResults : [], a = r.length > 0 ? r : i, o = String(l("similarSourceAssetId", c?.similarSourceAssetId || "") || "").trim(), s = await n(e, a, {
				title: String(l("similarTitle", c?.similarTitle || "") || L("search.similarResults", "Similar to asset #{id} ({n} results)", {
					id: o || "?",
					n: a.length
				})).trim() || "Similar",
				reset: !0,
				...t
			});
			try {
				u("lastGridCount", Number(s?.count || 0) || 0), u("lastGridTotal", Number(s?.total || 0) || 0), e.dispatchEvent?.(new CustomEvent("mjr:grid-stats", { detail: s || {} }));
			} catch (e) {
				console.debug?.(e);
			}
			return;
		}
		let f = i === "similar" && d !== "similar", p = await w(o(), {
			...t,
			preserveVisibleUntilReady: t.preserveVisibleUntilReady ?? !f
		});
		try {
			let e = window.MajoorMetrics?.hasTimer?.("searchQuery") ? window.MajoorMetrics?.endTimer?.("searchQuery", "searchQuery") : 0;
			typeof e == "number" && e > 0 && window.MajoorMetrics?.trackSearchQuery?.(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			u("lastGridCount", Number(p?.count || 0) || 0), u("lastGridTotal", Number(p?.total || 0) || 0), e.dispatchEvent?.(new CustomEvent("mjr:grid-stats", { detail: p || {} }));
		} catch (e) {
			console.debug?.(e);
		}
	}, E = null, D = async () => {
		if (f = !0, !d) {
			d = !0;
			try {
				for (; f;) {
					let e = { ...p || {} };
					p = {}, f = !1;
					try {
						let t = y() && (v() || String(o?.() || "").length >= 12);
						await _(() => T(e), t ? 15e4 : g);
					} catch (e) {
						try {
							let t = Date.now();
							t - Number(m || 0) > 2e3 && (m = t, console.warn("[Majoor] Grid reload failed", e));
						} catch (e) {
							console.debug?.(e);
						}
					}
				}
			} finally {
				d = !1;
			}
		}
	};
	return { reloadGrid: (e = {}) => new Promise((t, n) => {
		p = {
			...p || {},
			...e || {}
		}, E && clearTimeout(E), E = setTimeout(() => {
			E = null, D().then(t).catch(n);
		}, 30);
	}) };
}
// ui/features/panel/controllers/browserNavigationController.ts
function w_({ state: e, gridContainer: t, folderBreadcrumb: n, folderBreadcrumbController: r = null, customSelect: i, reloadGrid: a, clearSelection: o = null, onContextChanged: s = null, lifecycleSignal: c = null } = {}) {
	let { read: l, write: u } = bg(e, [
		"scope",
		"customRootId",
		"currentFolderRelativePath"
	]), d = [], f = (e) => String(e || "").trim().replaceAll("\\", "/"), p = (e) => /^[a-zA-Z]:$/.test(String(e || "").trim()), m = () => f(l("currentFolderRelativePath", "") || ""), h = (e, t) => {
		let n = f(t);
		Array.isArray(e) && (n || n === "") && (e.length ? f(e[e.length - 1]) : null) !== n && e.push(n);
	}, g = (e, t) => {
		let n = f(t);
		if (!Array.isArray(e)) return null;
		for (; e.length;) {
			let t = f(e.pop());
			if (t !== n) return t;
		}
		return null;
	}, _ = (e) => {
		let n = f(e);
		u("currentFolderRelativePath", n);
		try {
			t?.dataset && (t.dataset.mjrSubfolder = n);
		} catch (e) {
			console.debug?.(e);
		}
	}, v = (e) => {
		if (f(e?.filename || "") === "..") return y(m());
		let t = f(e?.subfolder || "");
		if (t) return t;
		let n = f(e?.filepath || e?.path || "");
		if (n) return String(e?.kind || "").toLowerCase() === "folder" ? n : y(n) || n;
		let r = f(e?.filename || "");
		if (!r) return m();
		let i = m();
		return i ? `${i}/${r}`.replace(/\/{2,}/g, "/") : r;
	}, y = (e) => {
		let t = f(e);
		if (!t) return "";
		let n = t.split("/").filter(Boolean);
		return n.length ? n.length === 1 ? p(n[0]) ? `${n[0]}/` : "" : (n.pop(), n.length === 1 && p(n[0]) ? `${n[0]}/` : n.join("/")) : "";
	}, b = () => {
		try {
			s?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			T();
		} catch (e) {
			console.debug?.(e);
		}
	}, x = () => {
		try {
			t && typeof t.scrollTop == "number" && (t.scrollTop = 0);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = t?.parentElement || null;
			e && typeof e.scrollTop == "number" && (e.scrollTop = 0);
		} catch (e) {
			console.debug?.(e);
		}
	}, S = async (e, { pushHistory: t = !0 } = {}) => {
		let n = m(), r = f(e);
		if (n !== r) {
			t && h(d, n), _(r), x(), b();
			try {
				o?.();
			} catch (e) {
				console.debug?.(e);
			}
			await a?.();
		}
	}, C = async () => {
		u("customRootId", ""), _(""), x(), b();
		try {
			o?.();
		} catch (e) {
			console.debug?.(e);
		}
		await a?.();
	}, w = (e) => {
		if (typeof r?.setFolderBreadcrumb != "function") return !1;
		try {
			return r.setFolderBreadcrumb(e), !0;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, T = () => {
		let e = String(l("scope", "") || "") === "custom", t = String(l("currentFolderRelativePath", "") || "").trim().replaceAll("\\", "/"), r = e || !!t, a = String(l("customRootId", "") || "").trim(), o = (() => {
			if (!a) return "";
			try {
				let e = i?.selectedOptions?.[0] || null;
				return String(e?.textContent || "").trim();
			} catch {
				return "";
			}
		})();
		if (!r) {
			if (d.length = 0, w({ visible: !1 })) return;
			n.style.display = "none", n.replaceChildren();
			return;
		}
		let s = !!String(l("customRootId", "") || "").trim(), u = s && !t, f = !!t, h = d.length === 0 && !u && !f, _ = !t || y(m()) === m(), v = async () => {
			let e = g(d, m());
			if (e != null) {
				await S(e, { pushHistory: !1 });
				return;
			}
			let t = m();
			if (t) {
				let e = y(t);
				if (e === t) {
					s && await C();
					return;
				}
				await S(e, { pushHistory: !1 });
			} else u && await C();
		}, b = async () => {
			let e = y(m());
			e === m() ? s && await C() : await S(e);
		}, x = (e, t, n = !1, r = !1) => ({
			label: String(e || ""),
			target: String(t || ""),
			current: !!n,
			isHome: r,
			onClick: async () => {
				r && String(l("customRootId", "") || "").trim() ? await C() : await S(t);
			}
		}), T = [x(L("label.computer", "Folders"), "", !t && !a, !0)];
		if (a && T.push(x(o || a, "", !t)), t) {
			let e = t.split("/").filter(Boolean), n = "";
			for (let t = 0; t < e.length; t++) n = n ? `${n}/${e[t]}`.replace(/\/{2,}/g, "/") : p(e[t]) ? `${e[t]}/` : e[t], T.push(x(e[t], n, t === e.length - 1));
		}
		if (w({
			visible: !0,
			back: {
				label: L("btn.back", "Back"),
				disabled: h,
				onClick: v
			},
			up: {
				label: L("btn.up", "Up"),
				disabled: _,
				onClick: b
			},
			items: T
		})) return;
		n.style.display = "flex", n.replaceChildren();
		let E = document.createElement("button");
		E.type = "button", E.textContent = L("btn.back", "Back"), E.className = "mjr-btn-link mjr-folder-breadcrumb-action", E.disabled = h, E.addEventListener("click", v, { signal: c || void 0 }), n.appendChild(E);
		let D = document.createElement("button");
		D.type = "button", D.textContent = L("btn.up", "Up"), D.className = "mjr-btn-link mjr-folder-breadcrumb-action", D.disabled = _, D.addEventListener("click", b, { signal: c || void 0 }), n.appendChild(D);
		let O = document.createElement("span");
		O.textContent = "|", O.className = "mjr-folder-breadcrumb-separator", n.appendChild(O);
		let k = (e, t, n = !1, r = !1) => {
			let i = document.createElement("button");
			return i.type = "button", i.textContent = e, i.className = n ? "mjr-btn-link mjr-folder-breadcrumb-segment is-current" : "mjr-btn-link mjr-folder-breadcrumb-segment", n ? i.disabled = !0 : i.addEventListener("click", async () => {
				r && String(l("customRootId", "") || "").trim() ? await C() : await S(t);
			}, { signal: c || void 0 }), i;
		};
		for (let e = 0; e < T.length; e++) {
			if (e > 0) {
				let e = document.createElement("span");
				e.textContent = "/", e.className = "mjr-folder-breadcrumb-separator", n.appendChild(e);
			}
			let t = T[e];
			n.appendChild(k(t.label, t.target, t.current, t.isHome));
		}
	};
	return {
		renderBreadcrumb: T,
		resetHistory: () => {
			d.length = 0;
		},
		bindGridFolderNavigation: () => {
			let e = async (e) => {
				let t = e?.detail?.asset || null, n = String(t?.root_id || "").trim();
				if (n && !String(l("customRootId", "") || "").trim() && i && (i.value = n, i.value === n)) {
					d.length = 0, i.dispatchEvent(new Event("change"));
					return;
				}
				let r = v(t || {}), s = m();
				if (r !== s) {
					h(d, s), _(r), x(), b();
					try {
						o?.();
					} catch (e) {
						console.debug?.(e);
					}
					try {
						await a?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			}, n = async (e) => {
				let t = String(e?.detail?.subfolder || "").trim().replaceAll("\\", "/"), n = m();
				if (t !== n) {
					h(d, n), _(t), x(), b();
					try {
						o?.();
					} catch (e) {
						console.debug?.(e);
					}
					try {
						await a?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			};
			t?.addEventListener?.("mjr:custom-subfolder-changed", n, { signal: c || void 0 }), t?.addEventListener?.("mjr:open-folder-asset", e, { signal: c || void 0 });
			try {
				t._mjrHasCustomSubfolderHandler = !0;
			} catch (e) {
				console.debug?.(e);
			}
			return () => {
				try {
					t?.removeEventListener?.("mjr:custom-subfolder-changed", n);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					t?.removeEventListener?.("mjr:open-folder-asset", e);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					t._mjrHasCustomSubfolderHandler = !1;
				} catch (e) {
					console.debug?.(e);
				}
			};
		},
		notifyContext: b
	};
}
// ui/features/panel/controllers/scopeController.ts
function T_({ state: e, tabButtons: t, customMenuBtn: n, customPopover: r, popovers: i, reloadGrid: a, reconcileSelection: o = null, onChanged: s = null, onScopeChanged: c = null, onBeforeReload: l = null }) {
	let u = 0, { panelStore: d, read: f, write: p, controllerState: m } = bg(e, [
		"scope",
		"customRootId",
		"currentFolderRelativePath",
		"workflowType",
		"workflowId",
		"sort",
		"collectionId",
		"collectionName",
		"viewScope",
		"similarResults",
		"similarTitle",
		"similarSourceAssetId"
	]), h = ({ viewScope: e = "", similarResults: t = [], similarTitle: n = "", similarSourceAssetId: r = "" } = {}) => {
		p("viewScope", e), p("similarResults", t), p("similarTitle", n), p("similarSourceAssetId", r);
	}, g = () => {
		try {
			return !!(String(f("viewScope", "") || "").trim().toLowerCase() === "similar" || Array.isArray(f("similarResults", [])) && f("similarResults", []).length > 0 || String(f("similarTitle", "") || "").trim());
		} catch {
			return !1;
		}
	}, _ = () => {
		h();
	}, v = () => {
		let e = Object.values(t || {}), a = String(f("viewScope", "") || f("scope", "output")).toLowerCase();
		e.forEach((e) => {
			let t = e?.dataset?.scope === a;
			e?.classList?.toggle?.("is-active", t);
		});
		try {
			let e = t?.tabSimilar;
			e && (e.style.display = g() ? "" : "none");
		} catch (e) {
			console.debug?.(e);
		}
		n.style.display = "none", r.style.display = "none", i.close(r);
	};
	return {
		setScope: async (e) => {
			let t = ++u, n = /* @__PURE__ */ new Set([
				"output",
				"outputs",
				"input",
				"inputs",
				"all",
				"custom",
				"workflow",
				"similar"
			]), r = String(e || "").toLowerCase();
			if (!n.has(r)) return;
			if (r === "similar") {
				if (!g()) return;
				p("viewScope", "similar"), v();
				try {
					s?.();
				} catch (e) {
					console.debug?.(e);
				}
				try {
					await l?.(m());
				} catch (e) {
					console.debug?.(e);
				}
				await a();
				return;
			}
			p("collectionId", ""), p("collectionName", ""), p("searchQuery", ""), _();
			let i = r === "outputs" ? "output" : r === "inputs" ? "input" : r;
			if (d?.navigateToScope) try {
				d.navigateToScope(i, { folder: "" });
			} catch (e) {
				console.debug?.(e), p("scope", i), p("currentFolderRelativePath", "");
			}
			else p("scope", i), p("currentFolderRelativePath", "");
			String(f("scope", i)) !== "custom" && p("customRootId", ""), v();
			try {
				s?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await c?.(m());
			} catch (e) {
				console.debug?.(e);
			}
			if (t === u) {
				try {
					await l?.(m());
				} catch (e) {
					console.debug?.(e);
				}
				if (t === u) {
					try {
						o?.();
					} catch (e) {
						console.debug?.(e);
					}
					await a();
				}
			}
		},
		setActiveTabStyles: v,
		clearSimilarScope: async ({ reload: e = !0 } = {}) => {
			let t = g();
			_(), p("searchQuery", ""), v();
			try {
				s?.();
			} catch (e) {
				console.debug?.(e);
			}
			t && e && await a();
		}
	};
}
// ui/features/panel/controllers/contextController.ts
var E_ = (e, t) => {
	if (e) try {
		e.value = t;
	} catch (e) {
		console.debug?.(e);
	}
}, D_ = (e, t) => {
	if (e) try {
		e.checked = !!t;
	} catch (e) {
		console.debug?.(e);
	}
};
function O_({ state: e, gridContainer: t, filterBtn: n, sortBtn: r, collectionsBtn: i, searchInputEl: a, kindSelect: o, wfCheckbox: s, workflowTypeSelect: c, workflowIdInput: l, workflowModelInput: u, workflowRunsOnSelect: d, ratingSelect: f, minSizeInput: p, maxSizeInput: m, minWidthInput: h, minHeightInput: g, maxWidthInput: _, maxHeightInput: v, resolutionPresetSelect: y, dateRangeSelect: b, dateExactInput: x, scopeController: S, sortController: C, updateSummaryBar: w, reloadGrid: T, extraActions: E = null, getExtraContext: D = null } = {}) {
	let O = e && typeof e == "object" ? e : {}, { read: k, write: A, controllerState: j } = bg(e, /* @__PURE__ */ "searchQuery.scope.collectionId.collectionName.customRootId.customRootLabel.currentFolderRelativePath.kindFilter.workflowOnly.minRating.minSizeMB.maxSizeMB.minWidth.minHeight.maxWidth.maxHeight.resolutionCompare.workflowType.workflowId.workflowModelFilter.workflowRunsOnFilter.dateRangeFilter.dateExactFilter.sort.viewScope.similarResults.similarTitle.similarSourceAssetId".split(".")), M = (e, t) => {
		A(e, t);
	}, N = (e, t = "") => k(e, t), ee = () => ({
		...O || {},
		...j?.() || {},
		customRootLabel: N("customRootLabel", "")
	}), P = () => {
		try {
			E?.resetBrowserHistory?.();
		} catch (e) {
			console.debug?.(e);
		}
	}, F = "", te = null, I = () => {
		try {
			let e = t?.closest?.(".mjr-assets-manager") || document.querySelector?.(".mjr-assets-manager") || document.documentElement;
			if (!e?.style?.setProperty) return;
			let n = String(B.BADGE_STAR_COLOR || "#FFD45A"), r = String(B.BADGE_IMAGE_COLOR || "#2196F3"), i = String(B.BADGE_VIDEO_COLOR || "#9C27B0"), a = String(B.BADGE_AUDIO_COLOR || "#FF9800"), o = String(B.BADGE_MODEL3D_COLOR || "#4CAF50"), s = String(B.BADGE_DUPLICATE_ALERT_COLOR || "#FF1744"), c = `${n}|${r}|${i}|${a}|${o}|${s}`;
			if (e === te && c === F) return;
			te = e, F = c, e.style.setProperty("--mjr-star-active", n), e.style.setProperty("--mjr-badge-image", r), e.style.setProperty("--mjr-badge-video", i), e.style.setProperty("--mjr-badge-audio", a), e.style.setProperty("--mjr-badge-model3d", o), e.style.setProperty("--mjr-badge-duplicate-alert", s);
		} catch (e) {
			console.debug?.(e);
		}
	}, ne = {
		clearQuery: async () => {
			try {
				E_(a, ""), M("searchQuery", "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearCollection: async () => {
			try {
				M("collectionId", ""), M("collectionName", "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearScope: async () => {
			try {
				if (String(e?.viewScope || "").trim().toLowerCase() === "similar" && typeof E?.clearSimilarScope == "function") {
					await E.clearSimilarScope();
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			let n = !1;
			try {
				M("customRootId", ""), M("customRootLabel", ""), M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, P(), typeof S?.setScope == "function" ? (await S.setScope("output"), n = !0) : (M("scope", "output"), S?.setActiveTabStyles?.());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n || await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearCustomRoot: async () => {
			try {
				M("customRootId", ""), M("customRootLabel", ""), M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, P();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearFolder: async () => {
			try {
				M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, P();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearKind: async () => {
			try {
				M("kindFilter", ""), E_(o, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearMinRating: async () => {
			try {
				M("minRating", 0), E_(f, "0");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowOnly: async () => {
			try {
				M("workflowOnly", !1), D_(s, !1);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowType: async () => {
			try {
				M("workflowType", ""), E_(c, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowId: async () => {
			try {
				M("workflowId", ""), E_(l, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowModel: async () => {
			try {
				M("workflowModelFilter", ""), E_(u, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearWorkflowRunsOn: async () => {
			try {
				M("workflowRunsOnFilter", ""), E_(d, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearSize: async () => {
			try {
				M("minSizeMB", 0), M("maxSizeMB", 0), E_(p, ""), E_(m, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearResolution: async () => {
			try {
				M("minWidth", 0), M("minHeight", 0), M("maxWidth", 0), M("maxHeight", 0), E_(h, ""), E_(g, ""), E_(_, ""), E_(v, ""), E_(y, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearDateRange: async () => {
			try {
				M("dateRangeFilter", ""), E_(b, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearDateExact: async () => {
			try {
				M("dateExactFilter", ""), E_(x, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearSort: async () => {
			try {
				M("sort", "mtime_desc"), C?.setSortIcon?.(N("sort", "mtime_desc")), C?.renderSortMenu?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearAll: async () => {
			let e = !1;
			try {
				E_(a, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				M("collectionId", ""), M("collectionName", ""), M("kindFilter", ""), M("workflowOnly", !1), M("minRating", 0), M("minSizeMB", 0), M("maxSizeMB", 0), M("minWidth", 0), M("minHeight", 0), M("maxWidth", 0), M("maxHeight", 0), M("resolutionCompare", "gte"), M("workflowType", ""), M("workflowId", ""), M("workflowModelFilter", ""), M("workflowRunsOnFilter", ""), M("dateRangeFilter", ""), M("dateExactFilter", ""), M("sort", "mtime_desc"), M("customRootId", ""), M("customRootLabel", ""), M("currentFolderRelativePath", ""), delete t?.dataset?.mjrSubfolder, P();
				try {
					await E?.clearTransientContext?.();
				} catch (e) {
					console.debug?.(e);
				}
				typeof S?.setScope == "function" ? (await S.setScope("output"), e = !0) : (M("scope", "output"), S?.setActiveTabStyles?.());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				E_(o, ""), D_(s, !1), E_(c, ""), E_(l, ""), E_(u, ""), E_(d, ""), E_(f, "0"), E_(p, ""), E_(m, ""), E_(h, ""), E_(g, ""), E_(_, ""), E_(v, ""), E_(y, ""), E_(b, ""), E_(x, "");
			} catch (e) {
				console.debug?.(e);
			}
			try {
				C?.setSortIcon?.(N("sort", "mtime_desc")), C?.renderSortMenu?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				e || await T?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
	if (E && typeof E == "object") {
		let e = /* @__PURE__ */ new Set([
			"__proto__",
			"constructor",
			"prototype"
		]);
		for (let [t, n] of Object.entries(E)) e.has(String(t)) || (ne[t] = n);
	}
	return {
		update: () => {
			let e = String(a?.value || "").trim(), o = S_(a), s = ee(), c = !!(N("kindFilter", "") || N("workflowOnly", !1) || (Number(N("minRating", 0) || 0) || 0) > 0 || (Number(N("minSizeMB", 0) || 0) || 0) > 0 || (Number(N("maxSizeMB", 0) || 0) || 0) > 0 || (Number(N("minWidth", 0) || 0) || 0) > 0 || (Number(N("minHeight", 0) || 0) || 0) > 0 || (Number(N("maxWidth", 0) || 0) || 0) > 0 || (Number(N("maxHeight", 0) || 0) || 0) > 0 || String(N("workflowType", "") || "").trim().length > 0 || String(N("workflowId", "") || "").trim().length > 0 || String(N("workflowModelFilter", "") || "").trim().length > 0 || String(N("workflowRunsOnFilter", "") || "").trim().length > 0 || N("dateRangeFilter", "") || N("dateExactFilter", "")), l = String(N("sort", "mtime_desc") || "mtime_desc") !== "mtime_desc", u = !!N("collectionId", "");
			try {
				n?.classList?.toggle?.("mjr-context-active", c), r?.classList?.toggle?.("mjr-context-active", l), i?.classList?.toggle?.("mjr-context-active", u);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				let n = typeof D == "function" && D() || {};
				w?.({
					state: s,
					gridContainer: t,
					context: {
						rawQuery: e || o,
						...n
					},
					actions: ne
				});
			} catch (e) {
				console.debug?.(e);
			}
			I();
		},
		actions: ne
	};
}
// ui/features/panel/indexedFoldersDialog.ts
var k_ = {
	pending: ["indexedFolders.status.pending", "Checking..."],
	ok: ["indexedFolders.status.ok", "Ready"],
	duplicate_in_selection: ["indexedFolders.status.duplicate", "Duplicate"],
	overlap_in_selection: ["indexedFolders.status.overlapSelection", "Overlaps selection"],
	already_registered: ["indexedFolders.status.registered", "Already indexed"],
	overlap_existing: ["indexedFolders.status.overlapExisting", "Overlaps indexed folder"],
	overlap_builtin: ["indexedFolders.status.overlapBuiltin", "Inside input/output"],
	not_found: ["indexedFolders.status.notFound", "Not found"],
	not_a_directory: ["indexedFolders.status.notDir", "Not a folder"],
	invalid: ["indexedFolders.status.invalid", "Invalid"],
	added: ["indexedFolders.status.added", "Added"]
};
function A_(e) {
	let [t, n] = k_[e] || k_.invalid;
	return L(t, n);
}
function j_(e) {
	return String(e || "").split(/\r?\n/).map((e) => e.trim().replace(/^(["'])(.*)\1$/, "$2").trim()).filter((e) => e.length > 0);
}
function M_(e) {
	return e.filter((e) => e.status === "ok").length;
}
function N_(e, t) {
	let n = Array.isArray(t) ? t : [];
	return e.map((e, t) => {
		let r = n[t];
		if (!r) return e;
		let i = String(r.status || "invalid") in k_ ? String(r.status) : "invalid";
		return {
			...e,
			path: String(r.path || e.input),
			label: e.labelEdited ? e.label : String(r.label || e.label || ""),
			status: i,
			message: String(r.message || "")
		};
	});
}
function P_(e, t, n = {}, r = []) {
	let i = e.createElement(t);
	for (let [e, t] of Object.entries(n)) e === "className" ? i.className = String(t) : e === "text" ? i.textContent = String(t) : e === "dataset" ? Object.assign(i.dataset, t) : e.startsWith("aria-") || e === "role" ? i.setAttribute(e, String(t)) : i[e] = t;
	for (let e of r) i.append(e);
	return i;
}
var F_ = "mjr-indexed-folders-style", I_ = "\n.mjr-if-backdrop{position:fixed;inset:0;z-index:10050;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center}\n.mjr-if-dialog{width:min(860px,94vw);max-height:90vh;display:flex;flex-direction:column;gap:12px;padding:16px 18px;border-radius:12px;background:var(--comfy-menu-bg,#202020);color:var(--fg-color,#eee);border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 40px rgba(0,0,0,.5);font-size:13px}\n.mjr-if-dialog h2{margin:0;font-size:17px}\n.mjr-if-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px;min-height:0}\n.mjr-if-pane{display:flex;flex-direction:column;gap:6px;min-height:0}\n.mjr-if-pane textarea,.mjr-if-dialog input[type=text]{width:100%;box-sizing:border-box;background:rgba(0,0,0,.25);color:inherit;border:1px solid rgba(255,255,255,.15);border-radius:6px;padding:6px 8px;font:inherit}\n.mjr-if-pane textarea{min-height:70px;resize:vertical;font-family:monospace}\n.mjr-if-browser{border:1px solid rgba(255,255,255,.12);border-radius:6px;overflow:auto;max-height:220px;min-height:120px}\n.mjr-if-entry{display:flex;align-items:center;gap:6px;padding:3px 8px}\n.mjr-if-entry:hover{background:rgba(255,255,255,.06)}\n.mjr-if-entry button{all:unset;cursor:pointer;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.mjr-if-row-list{overflow:auto;max-height:260px;border:1px solid rgba(255,255,255,.12);border-radius:6px}\n.mjr-if-row{display:grid;grid-template-columns:minmax(0,1fr) 180px 150px 28px;gap:8px;align-items:center;padding:5px 8px;border-bottom:1px solid rgba(255,255,255,.06)}\n.mjr-if-path{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:monospace;font-size:12px}\n.mjr-if-chip{font-size:11px;padding:2px 6px;border-radius:999px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.mjr-if-chip[data-status=ok],.mjr-if-chip[data-status=added]{background:rgba(60,170,90,.25)}\n.mjr-if-chip[data-status=pending]{background:rgba(255,255,255,.1)}\n.mjr-if-chip:not([data-status=ok]):not([data-status=pending]):not([data-status=added]){background:rgba(220,140,40,.25)}\n.mjr-if-toolbar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}\n.mjr-if-dialog button.mjr-if-btn{cursor:pointer;padding:5px 10px;border-radius:6px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit}\n.mjr-if-dialog button.mjr-if-primary{background:var(--p-primary-color,#3b82f6);border-color:transparent;color:#fff}\n.mjr-if-dialog button:disabled{opacity:.45;cursor:default}\n.mjr-if-note{font-size:12px;opacity:.8;min-height:1em}\n.mjr-if-footer{display:flex;justify-content:space-between;align-items:center;gap:8px}\n";
function L_(e) {
	if (e.getElementById(F_)) return;
	let t = e.createElement("style");
	t.id = F_, t.textContent = I_, e.head?.appendChild(t);
}
function R_(e) {
	let t = e.doc || document, { post: n, ENDPOINTS: r } = e, i = e.validateDelayMs ?? 250;
	return L_(t), new Promise((e) => {
		let a = [], o = 1, s = null, c = 0, l = !1, u = !1, d = "", f = 0, p = /* @__PURE__ */ new Set(), m = P_(t, "div", {
			className: "mjr-if-note mjr-if-status",
			role: "status"
		}), h = P_(t, "div", {
			className: "mjr-if-row-list",
			"aria-label": L("indexedFolders.selection", "Selected folders")
		}), g = P_(t, "button", {
			className: "mjr-if-btn mjr-if-primary mjr-if-submit",
			type: "button",
			disabled: !0
		}), _ = P_(t, "button", {
			className: "mjr-if-btn mjr-if-cancel",
			type: "button",
			text: L("btn.cancel", "Cancel")
		}), v = P_(t, "textarea", {
			className: "mjr-if-paste",
			placeholder: L("indexedFolders.pastePlaceholder", "/path/to/folder\n/another/folder"),
			"aria-label": L("indexedFolders.pasteLabel", "Paste folder paths, one per line")
		}), y = P_(t, "button", {
			className: "mjr-if-btn mjr-if-paste-add",
			type: "button",
			text: L("indexedFolders.addPasted", "Add pasted paths")
		}), b = P_(t, "input", {
			type: "text",
			className: "mjr-if-browse-path",
			"aria-label": L("indexedFolders.browsePath", "Folder to browse")
		}), x = P_(t, "button", {
			className: "mjr-if-btn mjr-if-up",
			type: "button",
			text: L("indexedFolders.up", "Up")
		}), S = P_(t, "div", { className: "mjr-if-toolbar mjr-if-shortcuts" }), C = P_(t, "div", {
			className: "mjr-if-browser",
			role: "list"
		}), w = P_(t, "button", {
			className: "mjr-if-btn mjr-if-add-checked",
			type: "button",
			text: L("indexedFolders.addChecked", "Add checked"),
			disabled: !0
		}), T = P_(t, "button", {
			className: "mjr-if-btn mjr-if-add-current",
			type: "button",
			text: L("indexedFolders.addCurrent", "Add this folder")
		}), E = P_(t, "button", {
			className: "mjr-if-btn mjr-if-native",
			type: "button",
			text: L("indexedFolders.desktopPicker", "Desktop picker...")
		}), D = P_(t, "div", {
			className: "mjr-if-dialog",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": L("indexedFolders.title", "Add indexed folders")
		}, [
			P_(t, "h2", { text: L("indexedFolders.title", "Add indexed folders") }),
			P_(t, "div", { className: "mjr-if-cols" }, [P_(t, "div", { className: "mjr-if-pane" }, [
				P_(t, "strong", { text: L("indexedFolders.browse", "Browse") }),
				P_(t, "div", { className: "mjr-if-toolbar" }, [b, x]),
				S,
				C,
				P_(t, "div", { className: "mjr-if-toolbar" }, [
					w,
					T,
					E
				])
			]), P_(t, "div", { className: "mjr-if-pane" }, [
				P_(t, "strong", { text: L("indexedFolders.paste", "Paste paths") }),
				v,
				P_(t, "div", { className: "mjr-if-toolbar" }, [y])
			])]),
			h,
			P_(t, "div", { className: "mjr-if-footer" }, [m, P_(t, "div", { className: "mjr-if-toolbar" }, [_, g])])
		]), O = P_(t, "div", { className: "mjr-if-backdrop" }, [D]), k = (e) => {
			m.textContent = e;
		}, A = () => {
			l || j(null);
		}, j = (n) => {
			u || (u = !0, s && clearTimeout(s), t.removeEventListener("keydown", I, !0), O.remove(), e(n));
		}, M = () => {
			h.replaceChildren(), a.length || h.append(P_(t, "div", {
				className: "mjr-if-note",
				style: "padding:10px",
				text: L("indexedFolders.empty", "No folders selected yet.")
			}));
			for (let e of a) {
				let n = P_(t, "input", {
					type: "text",
					value: e.label,
					className: "mjr-if-label",
					"aria-label": L("indexedFolders.label", "Label")
				});
				n.addEventListener("input", () => {
					e.label = n.value, e.labelEdited = !0;
				});
				let r = P_(t, "button", {
					className: "mjr-if-btn mjr-if-remove",
					type: "button",
					text: "x",
					title: L("indexedFolders.remove", "Remove from selection")
				});
				r.addEventListener("click", () => {
					a = a.filter((t) => t.key !== e.key), M(), ee();
				});
				let i = P_(t, "span", {
					className: "mjr-if-chip",
					dataset: { status: e.status },
					text: A_(e.status),
					title: e.message || A_(e.status)
				});
				h.append(P_(t, "div", {
					className: "mjr-if-row",
					dataset: { status: e.status }
				}, [
					P_(t, "span", {
						className: "mjr-if-path",
						text: e.path || e.input,
						title: e.message || e.path || e.input
					}),
					n,
					i,
					r
				]));
			}
			let e = M_(a);
			g.disabled = l || e === 0, _.disabled = l, g.textContent = e === 1 ? L("indexedFolders.addOne", "Add 1 valid folder") : L("indexedFolders.addMany", `Add ${e} valid folders`, { count: e });
		}, N = async () => {
			let e = ++c;
			if (!a.length) {
				M();
				return;
			}
			let t = a.map((e) => ({
				path: e.input,
				label: e.labelEdited ? e.label : ""
			}));
			try {
				let i = await n(r.CUSTOM_ROOTS_VALIDATE, { items: t });
				if (e !== c || u) return;
				i?.ok ? a = N_(a, i.data) : k(String(i?.error || L("indexedFolders.validateFailed", "Could not check folders")));
			} catch (e) {
				console.debug?.(e), k(L("indexedFolders.validateFailed", "Could not check folders"));
			}
			M();
		};
		function ee() {
			s && clearTimeout(s);
			for (let e of a) e.status !== "added" && (e.status = "pending");
			M(), s = setTimeout(() => {
				s = null, N();
			}, i);
		}
		let P = (e) => {
			let t = e.map((e) => String(e || "").trim()).filter(Boolean);
			if (t.length) {
				for (let e of t) a.push({
					key: o++,
					input: e,
					path: e,
					label: "",
					labelEdited: !1,
					status: "pending",
					message: ""
				});
				k(""), ee();
			}
		}, F = (e) => {
			d = String(e?.path || ""), b.value = d, x.disabled = !e?.parent, x.dataset.parent = String(e?.parent || ""), C.replaceChildren(), p.clear(), w.disabled = !0;
			let n = Array.isArray(e?.entries) ? e.entries : [];
			n.length || C.append(P_(t, "div", {
				className: "mjr-if-note",
				style: "padding:8px",
				text: L("indexedFolders.noSubfolders", "No subfolders")
			}));
			for (let e of n) {
				let n = String(e?.path || ""), r = P_(t, "input", {
					type: "checkbox",
					"aria-label": String(e?.name || n)
				});
				r.addEventListener("change", () => {
					r.checked ? p.add(n) : p.delete(n), w.disabled = p.size === 0;
				});
				let i = P_(t, "button", {
					type: "button",
					className: "mjr-if-open",
					text: String(e?.name || n),
					title: n
				});
				i.addEventListener("click", () => void te(n)), C.append(P_(t, "div", {
					className: "mjr-if-entry",
					role: "listitem"
				}, [r, i]));
			}
			if (e?.truncated && C.append(P_(t, "div", {
				className: "mjr-if-note",
				style: "padding:8px",
				text: L("indexedFolders.truncated", "List truncated; type a path to narrow it.")
			})), !S.childElementCount && Array.isArray(e?.shortcuts)) for (let n of e.shortcuts) {
				let e = P_(t, "button", {
					className: "mjr-if-btn mjr-if-shortcut",
					type: "button",
					text: String(n?.label || n?.path),
					title: String(n?.path || "")
				});
				e.addEventListener("click", () => void te(String(n?.path || ""))), S.append(e);
			}
		};
		async function te(e) {
			let t = ++f;
			try {
				let i = await n(r.LIST_DIRS, { path: e });
				if (u || t !== f) return;
				if (i?.ok) {
					F(i.data);
					return;
				}
				k(String(i?.error || L("indexedFolders.browseFailed", "Cannot open that folder")));
			} catch (e) {
				console.debug?.(e), k(L("indexedFolders.browseUnavailable", "Folder browsing is unavailable; paste paths instead."));
			}
		}
		let I = (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), A());
		};
		y.addEventListener("click", () => {
			P(j_(v.value)), v.value = "";
		}), b.addEventListener("input", () => {
			f++;
		}), b.addEventListener("keydown", (e) => {
			e.key === "Enter" && te(b.value);
		}), x.addEventListener("click", () => {
			let e = x.dataset.parent || "";
			e && te(e);
		}), w.addEventListener("click", () => P([...p])), T.addEventListener("click", () => {
			d && P([d]);
		}), E.addEventListener("click", async () => {
			E.disabled = !0, k(L("indexedFolders.pickerOpen", "Waiting for the desktop folder picker..."));
			try {
				let e = await n(r.BROWSE_FOLDER, {});
				if (u) return;
				e?.ok && e?.data?.path ? (P([String(e.data.path)]), k("")) : e?.code === "CANCELLED" ? k("") : k(L("indexedFolders.pickerUnavailable", "Desktop picker unavailable; browse or paste paths here."));
			} catch (e) {
				console.debug?.(e), k(L("indexedFolders.pickerUnavailable", "Desktop picker unavailable; browse or paste paths here."));
			} finally {
				E.disabled = !1;
			}
		}), _.addEventListener("click", A), O.addEventListener("mousedown", (e) => {
			e.target === O && A();
		}), g.addEventListener("click", async () => {
			if (l || u || (s && (clearTimeout(s), s = null, await N()), u)) return;
			let e = a.filter((e) => e.status === "ok");
			if (e.length && !l) {
				l = !0, M();
				try {
					let t = await n(r.CUSTOM_ROOTS_BATCH, { items: e.map((e) => ({
						path: e.path,
						label: e.label.trim() || void 0
					})) });
					if (!t?.ok) {
						k(String(t?.error || L("toast.failedAddFolder", "Failed to add folders"))), l = !1, await N();
						return;
					}
					j({
						added: t.data?.added || [],
						results: t.data?.results || []
					});
				} catch (e) {
					console.debug?.(e), k(L("toast.failedAddFolder", "Failed to add folders")), l = !1, M();
				}
			}
		}), t.addEventListener("keydown", I, !0), t.body.appendChild(O), M(), te("");
		try {
			v.focus();
		} catch {}
	});
}
// ui/features/panel/controllers/customRootsController.ts
function z_(e) {
	let t = String(e?.label || e?.name || e?.path || e?.id || "");
	return e?.needs_confirmation && (e?.identity_status === "changed" || e?.confirmable === !1) ? `${t} (${L("label.differentDrive", "different drive")})` : e?.needs_confirmation ? `${t} (${L("label.confirmDrive", "confirm drive")})` : e?.offline ? `${t} (${L("label.offline", "offline")})` : t;
}
async function B_(e, { post: t, ENDPOINTS: n, comfyConfirm: r, comfyToast: i }) {
	if (!e?.needs_confirmation) return !0;
	let a = String(e.path || ""), o = String(e.label || e.name || e.path || ""), s = String(e.identity_status || "");
	if (s === "changed" || e.confirmable === !1) return i?.(L("toast.driveChanged", `A different drive is mounted at "${a}". The index entries, ratings and tags of "${o}" are kept for the original drive. Reconnect the original drive, or remove this folder and add it again to index the new drive.`, {
		path: a,
		name: o
	}), "warning"), !1;
	let c = L("dialog.confirmDriveKeeps", "Existing index entries, ratings and tags are kept: files missing from this drive are not removed from the index until the folder's original files are seen again.");
	if (!await r(`${s === "legacy" ? L("dialog.confirmDriveLegacy", `"${o}" was added before Majoor checked drives, and its indexed files were not found on the drive now mounted at "${a}". Confirm only if this is the original drive.`, {
		path: a,
		name: o
	}) : L("dialog.confirmDriveUncertain", `Majoor cannot verify that the drive mounted at "${a}" is the one "${o}" was added from. Index it as "${o}"?`, {
		path: a,
		name: o
	})}\n\n${c}`, L("dialog.customFoldersTitle", "Majoor: Browser Folders"))) return !1;
	let l = await t(n.CUSTOM_ROOTS_CONFIRM, {
		id: e.id,
		expected_token: String(e.identity_token || ""),
		expected_status: s
	});
	if (!l?.ok) {
		let e = l?.code === "IDENTITY_MOVED" ? L("toast.driveMoved", "The drive changed after it was shown. Nothing was confirmed; check it again.") : L("toast.confirmDriveFailed", "Could not confirm the drive");
		return i?.(l?.code === "IDENTITY_MOVED" ? e : l?.error || e, "error"), !1;
	}
	return !0;
}
function V_({ state: e, customSelect: t, customRemoveBtn: n, comfyConfirm: r, comfyToast: i, get: a, post: o, ENDPOINTS: s, reloadGrid: c, onRootChanged: l = null }) {
	let u = e && typeof e == "object" ? e : {}, { read: d, write: f } = bg(e, [
		"customRootId",
		"customRootLabel",
		"currentFolderRelativePath"
	]), p = [], m = (e) => {
		f("customRootLabel", String(e || ""));
	}, h = async (e = null) => {
		let r = t.querySelector("option[value=\"\"]")?.textContent || L("label.selectFolder", "Select folder...");
		t.innerHTML = "";
		let i = document.createElement("option");
		i.value = "", i.textContent = L("msg.loading"), i.disabled = !0, t.appendChild(i), t.disabled = !0;
		try {
			let i = await a(s.CUSTOM_ROOTS), o = i && i.ok && Array.isArray(i.data) ? i.data : [];
			p = o, t.innerHTML = "";
			let c = document.createElement("option");
			c.value = "", c.textContent = r, t.appendChild(c), o.forEach((e) => {
				let n = document.createElement("option");
				n.value = e.id, n.textContent = z_(e), t.appendChild(n);
			});
			let l = e || d("customRootId", "");
			if (l && o.some((e) => e.id === l)) {
				t.value = l, f("customRootId", l);
				try {
					let e = t.options[t.selectedIndex];
					m(String(e?.text || "").trim());
				} catch {
					m("");
				}
			} else t.value = "", f("customRootId", ""), m("");
			n.disabled = !d("customRootId", "");
		} catch (e) {
			console.warn("Majoor: failed to load custom roots", e), t.innerHTML = "";
			let n = document.createElement("option");
			n.value = "", n.textContent = L("msg.errorLoadingFolders"), n.disabled = !0, t.appendChild(n);
		} finally {
			t.disabled = !1;
		}
	}, g = !1, _ = async () => {
		if (g) return null;
		g = !0;
		let t;
		try {
			t = await R_({
				post: o,
				ENDPOINTS: s
			});
		} finally {
			g = !1;
		}
		if (!t || !t.added.length) return null;
		let n = String(t.added[0]?.id || "").trim() || null;
		await h(n);
		try {
			await l?.(e);
		} catch (e) {
			console.debug?.(e);
		}
		await c();
		let r = t.added.length;
		return i(r === 1 ? L("toast.folderAdded", "Folder added") : L("toast.foldersAdded", `${r} folders added; indexing started`, { count: r }), "success"), t;
	};
	return {
		refreshCustomRoots: h,
		bind: ({ customAddBtn: e, customRemoveBtn: n }) => {
			let a = [], g = (e, t, n) => {
				if (e?.addEventListener && typeof n == "function") {
					try {
						e.addEventListener(t, n);
					} catch {
						return;
					}
					a.push(() => {
						try {
							e.removeEventListener(t, n);
						} catch (e) {
							console.debug?.(e);
						}
					});
				}
			};
			return g(t, "change", async () => {
				if (!t.disabled) {
					let e = p.find((e) => e?.id === t.value);
					if (e?.needs_confirmation) {
						if (!await B_(e, {
							post: o,
							ENDPOINTS: s,
							comfyConfirm: r,
							comfyToast: i
						})) {
							t.value = d("customRootId", "");
							return;
						}
						await h(e.id);
					}
					f("customRootId", t.value || "");
					try {
						let e = t.options[t.selectedIndex];
						m(String(e?.text || "").trim());
					} catch {
						m("");
					}
					f("currentFolderRelativePath", ""), n.disabled = !d("customRootId", "");
					try {
						await l?.(u);
					} catch (e) {
						console.debug?.(e);
					}
					await c();
				}
			}), e && (e.disabled = !1, e.title = L("btn.add", "Add")), g(e, "click", async () => {
				await _();
			}), g(n, "click", async () => {
				if (!d("customRootId", "")) return;
				let e = t.options[t.selectedIndex], a = e ? e.text : L("label.thisFolder", "this folder");
				if (await r(L("dialog.removeFolder", `Remove the browser folder "${a}"?`, { name: a }), L("dialog.customFoldersTitle", "Majoor: Browser Folders"))) {
					n.disabled = !0, n.textContent = L("btn.removing");
					try {
						let e = await o(s.CUSTOM_ROOTS_REMOVE, { id: d("customRootId", "") });
						if (!e?.ok) {
							i(e?.error || L("toast.failedRemoveFolder", "Failed to remove browser folder"), "error");
							return;
						}
						i(L("toast.folderRemoved", "Folder removed"), "success"), f("customRootId", ""), m(""), f("currentFolderRelativePath", ""), await h(), await c();
					} catch (e) {
						console.warn("Majoor: remove custom root failed", e), i(L("toast.errorRemovingFolder", "An error occurred while removing the browser folder"), "error");
					} finally {
						n.disabled = !d("customRootId", ""), n.textContent = L("btn.remove");
					}
				}
			}), () => {
				for (let e of a.splice(0)) try {
					e();
				} catch (e) {
					console.debug?.(e);
				}
			};
		},
		openAddDialog: _
	};
}
// ui/features/panel/controllers/sortController.ts
function H_({ state: e, sortBtn: t, sortMenu: n, sortPopover: r, popovers: i, reloadGrid: a, onChanged: o = null }) {
	let { read: s, write: c } = bg(e, ["sort"]), l = () => [
		{
			key: "mtime_desc",
			label: L("sort.newest")
		},
		{
			key: "mtime_asc",
			label: L("sort.oldest")
		},
		{
			key: "name_asc",
			label: L("sort.nameAZ")
		},
		{
			key: "name_desc",
			label: L("sort.nameZA")
		},
		{
			key: "rating_desc",
			label: L("sort.ratingHigh")
		},
		{
			key: "size_desc",
			label: L("sort.sizeDesc")
		},
		{
			key: "size_asc",
			label: L("sort.sizeAsc")
		}
	], u = (e) => {
		let n = t.querySelector("i");
		n && (n.className = e === "name_asc" ? "pi pi-sort-alpha-down" : e === "name_desc" ? "pi pi-sort-alpha-up" : e === "mtime_asc" ? "pi pi-sort-amount-up-alt" : e === "rating_desc" ? "pi pi-star-fill" : e === "size_desc" ? "pi pi-sort-numeric-down-alt" : e === "size_asc" ? "pi pi-sort-numeric-up-alt" : "pi pi-sort-amount-down");
	}, d = () => {
		n.replaceChildren();
		let e = l();
		for (let t of e) {
			let e = t.key === s("sort", "mtime_desc"), l = document.createElement("button");
			l.type = "button", l.className = "mjr-menu-item", l.style.cssText = `
                display:flex;
                align-items:center;
                justify-content:space-between;
                width:100%;
                gap:10px;
                padding:9px 10px;
                border-radius:9px;
                border:1px solid ${e ? "rgba(120,190,255,0.68)" : "rgba(120,190,255,0.18)"};
                background:${e ? "linear-gradient(135deg, rgba(70,130,255,0.28), rgba(20,95,185,0.22))" : "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))"};
                box-shadow:${e ? "0 0 0 1px rgba(160,210,255,0.22) inset, 0 8px 18px rgba(35,95,185,0.26)" : "none"};
                transition: border-color 120ms ease, background 120ms ease, box-shadow 120ms ease;
            `;
			let f = document.createElement("span");
			f.className = "mjr-menu-item-label", f.textContent = t.label, f.style.cssText = `font-weight:${e ? "700" : "600"}; color:${e ? "rgba(208,234,255,0.98)" : "var(--fg-color, #e6edf7)"};`;
			let p = document.createElement("i");
			p.className = "pi pi-check mjr-menu-item-check", p.style.cssText = `opacity:${e ? "1" : "0"}; color: rgba(133,203,255,0.98);`, l.appendChild(f), l.appendChild(p), l.addEventListener("mouseenter", () => {
				e || (l.style.borderColor = "rgba(145,205,255,0.4)", l.style.background = "linear-gradient(135deg, rgba(80,140,255,0.18), rgba(32,100,200,0.14))");
			}), l.addEventListener("mouseleave", () => {
				e || (l.style.borderColor = "rgba(120,190,255,0.18)", l.style.background = "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))");
			}), l.addEventListener("click", async () => {
				c("sort", t.key), u(s("sort", "mtime_desc")), d();
				try {
					o?.();
				} catch (e) {
					console.debug?.(e);
				}
				r.style.display = "none", i.close(r), await a();
			}), n.appendChild(l);
		}
	};
	return {
		bind: ({ onBeforeToggle: e } = {}) => {
			u(s("sort", "mtime_desc")), d(), t.addEventListener("click", (n) => {
				n.stopPropagation();
				try {
					e?.();
				} catch (e) {
					console.debug?.(e);
				}
				d(), i.toggle(r, t);
			});
		},
		renderSortMenu: d,
		setSortIcon: u
	};
}
// ui/features/panel/controllers/sidebarController.ts
var U_ = "_mjrRescanning", W_ = 1500, G_ = (e) => /^\d+$/.test(String(e ?? "").trim());
async function K_({ card: e, asset: t, sidebar: n, onAssetUpdated: r }) {
	if (!e || !t || globalThis._mjrMaintenanceActive) return;
	try {
		let t = Date.now();
		if (t - (Number(e[U_] || 0) || 0) < W_) return;
		e[U_] = t;
	} catch (e) {
		console.debug?.(e);
	}
	let i = e.querySelector(".mjr-workflow-dot");
	try {
		i && (pn(i, "pending", "Pending: metadata refresh in progress", { asset: t }), i.classList.add("mjr-pulse-animation"), i.style.cursor = "progress", i.title = L("tooltip.pendingRefresh", "Pending: metadata refresh in progress"));
	} catch (e) {
		console.debug?.(e);
	}
	try {
		A(L("toast.rescanUpdatingAiIndex", "Rescanning file + updating AI index..."), "info", 2200);
	} catch (e) {
		console.debug?.(e);
	}
	let a = {
		filename: t.filename,
		subfolder: t.subfolder || "",
		type: String(t.type || "output").toLowerCase(),
		root_id: F(t) || void 0
	}, o = null, s = !1, c = !1, l = !1;
	try {
		if (s = !!(await it(R.INDEX_FILES, {
			files: [a],
			incremental: !1
		}))?.ok, !s && i && (pn(i, "error", "Error: metadata refresh failed", { asset: t }), i.classList.remove("mjr-pulse-animation"), i.style.cursor = ""), G_(t?.id)) {
			c = !0;
			try {
				l = !!(await C(t.id))?.ok;
			} catch (e) {
				console.debug?.(e);
			}
		}
		if (s && t.id != null) {
			let e = await Le(t.id);
			e?.ok && e.data && (o = {
				...t,
				...e.data
			});
		}
	} catch {
		try {
			i && (pn(i, "error", "Error: metadata refresh failed", { asset: t }), i.classList.remove("mjr-pulse-animation"), i.style.cursor = "");
		} catch (e) {
			console.debug?.(e);
		}
	}
	try {
		if (o) {
			e._mjrAsset = o, typeof r == "function" && r(o);
			try {
				if (n?.classList?.contains?.("is-open")) {
					let e = n?._currentAsset?.id ?? n?._currentFullAsset?.id ?? null;
					e != null && String(e) === String(o.id) && (n._mjrNeedsRefresh = !0);
				}
			} catch (e) {
				console.debug?.(e);
			}
		}
	} finally {
		try {
			if (i && i.isConnected) {
				let e = Gt(o || t);
				e && i.replaceWith(e);
			}
		} catch {
			try {
				i && (i.style.cursor = "");
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
	try {
		s && l ? A(L("toast.metadataVectorUpdated", "Metadata + AI vector index updated for this asset."), "success", 2200) : s && c && !l && A(L("toast.metadataUpdatedVectorFailed", "Metadata updated. AI vector index could not be updated."), "warning", 2600);
	} catch (e) {
		console.debug?.(e);
	}
	return o;
}
function q_(e, t) {
	if (e) {
		try {
			let n = e.querySelector(".mjr-asset-card.is-selected");
			n && n !== t && (n.classList.remove("is-selected"), n.setAttribute?.("aria-selected", "false"));
		} catch (e) {
			console.debug?.(e);
		}
		if (t) {
			t.classList.add("is-selected"), t.setAttribute?.("aria-selected", "true");
			try {
				let n = t.dataset?.mjrAssetId;
				n && (e.dataset.mjrSelectedAssetId = String(n));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				t.focus?.({ preventScroll: !0 });
			} catch {
				try {
					t.focus?.();
				} catch (e) {
					console.debug?.(e);
				}
			}
			try {
				t.scrollIntoView?.({
					block: "nearest",
					inline: "nearest"
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}
}
var J_ = (e) => {
	if (e == null) return "";
	try {
		if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(String(e));
	} catch (e) {
		console.debug?.(e);
	}
	return String(e).replace(/([!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, "\\$1");
};
function Y_(e, t) {
	if (!e || !t) return null;
	try {
		return e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${J_(t)}"]`);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		return e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${J_(t)}"]`);
	} catch (e) {
		console.debug?.(e);
	}
	return null;
}
function X_(e) {
	if (!e) return null;
	let t = e.dataset?.mjrSelectedAssetId;
	if (t) {
		let n = Y_(e, t);
		if (n) return n;
	}
	let n = e.dataset?.mjrSelectedAssetIds;
	if (n) try {
		let t = JSON.parse(n);
		if (Array.isArray(t) && t.length) {
			let n = Y_(e, t[0]);
			if (n) return n;
		}
	} catch (e) {
		console.debug?.(e);
	}
	return e.querySelector(".mjr-asset-card.is-selected");
}
function Z_(e, { preventScroll: t = !0 } = {}) {
	if (e) try {
		e.focus?.({ preventScroll: t });
	} catch {
		try {
			e.focus?.();
		} catch (e) {
			console.debug?.(e);
		}
	}
}
function Q_(e, { force: t = !1 } = {}) {
	if (!e || !t && !e._mjrFocusWithin) return;
	let n = X_(e);
	n && (Z_(n), e._mjrFocusWithin = !0);
}
function $_(e) {
	if (e) try {
		let t = X_(e);
		if (!t) return;
		let n = e.parentElement;
		if (n && typeof n.getBoundingClientRect == "function" && typeof t.getBoundingClientRect == "function") {
			let e = n.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.top >= e.top && r.bottom <= e.bottom) return;
		}
		t.scrollIntoView?.({
			block: "nearest",
			inline: "nearest"
		});
	} catch (e) {
		console.debug?.(e);
	}
}
function ev(e) {
	if (e) try {
		e._mjrAutoRevealSelectionUntil = Date.now() + 900;
	} catch (e) {
		console.debug?.(e);
	}
	let t = () => {
		try {
			$_(e);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Q_(e);
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		requestAnimationFrame(() => {
			t(), setTimeout(() => {
				t();
			}, 50);
		});
	} catch {
		t();
	}
}
function tv(e, t) {
	e && (t ? (e.classList.add("is-selected"), e.setAttribute?.("aria-selected", "true")) : (e.classList.remove("is-selected"), e.setAttribute?.("aria-selected", "false")));
}
function nv(e) {
	try {
		if (typeof e?._mjrGetRenderedCards == "function") {
			let t = e._mjrGetRenderedCards();
			if (Array.isArray(t) && t.length) return t;
		}
	} catch {
		return [];
	}
	try {
		return Array.from(e.querySelectorAll(".mjr-asset-card"));
	} catch {
		return [];
	}
}
function rv(e) {
	if (e) try {
		let t = nv(e).filter((e) => e?.classList?.contains?.("is-selected")).map((e) => e?.dataset?.mjrAssetId).filter(Boolean);
		t.length ? (e.dataset.mjrSelectedAssetIds = JSON.stringify(t), !e.dataset.mjrSelectedAssetId && t[0] && (e.dataset.mjrSelectedAssetId = String(t[0]))) : (delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
	} catch (e) {
		console.debug?.(e);
	}
}
function iv(e, t, n = "") {
	if (!e) return [];
	let r = Array.from(t || []).map(String).filter(Boolean);
	try {
		if (typeof e?._mjrSetSelection == "function") return e._mjrSetSelection(r, n || r[0] || ""), r;
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.dataset.mjrSelectedAssetIds = r.length ? JSON.stringify(r) : "", r.length ? e.dataset.mjrSelectedAssetId = String(n || r[0] || "") : (delete e.dataset.mjrSelectedAssetIds, delete e.dataset.mjrSelectedAssetId);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		for (let t of nv(e)) {
			let e = t?.dataset?.mjrAssetId;
			tv(t, !!(e && r.includes(String(e))));
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		e.dispatchEvent?.(new CustomEvent("mjr:selection-changed", { detail: {
			selectedIds: r,
			activeId: n || r[0] || ""
		} }));
	} catch (e) {
		console.debug?.(e);
	}
	return r;
}
function av({ gridContainer: e, state: t, activeId: n, readState: r = null, writeState: i = null } = {}) {
	if ((t || i) && e) try {
		let a = [];
		if (e.dataset?.mjrSelectedAssetIds) try {
			let t = JSON.parse(e.dataset.mjrSelectedAssetIds);
			Array.isArray(t) && (a = t.map(String).filter(Boolean));
		} catch (e) {
			console.debug?.(e);
		}
		else a = e.dataset?.mjrSelectedAssetId ? [String(e.dataset.mjrSelectedAssetId)].filter(Boolean) : nv(e).filter((e) => e?.classList?.contains?.("is-selected")).map((e) => e?.dataset?.mjrAssetId).filter(Boolean).map(String);
		typeof i == "function" ? i("selectedAssetIds", a) : t.selectedAssetIds = a;
		let o = String(typeof r == "function" ? r("activeAssetId", "") || "" : t?.activeAssetId || "");
		n == null ? o && a.includes(o) || (typeof i == "function" ? i("activeAssetId", a[0] || "") : t.activeAssetId = a[0] || "") : typeof i == "function" ? i("activeAssetId", String(n)) : t.activeAssetId = String(n);
	} catch (e) {
		console.debug?.(e);
	}
}
function ov({ gridContainer: e, sidebar: t, createRatingBadge: n, createTagsBadge: r, showAssetInSidebar: i, closeSidebar: a, state: o }) {
	let { read: s, write: c } = bg(o, [
		"activeAssetId",
		"selectedAssetIds",
		"sidebarOpen"
	]);
	if (!e) return { dispose: () => {} };
	if (e._mjrSidebarOpenBound) return { dispose: e._mjrSidebarOpenDispose || (() => {}) };
	e._mjrSidebarOpenBound = !0;
	let l = (t) => {
		e._mjrFocusWithin = !0;
		let n = Lt(t.target, ".mjr-asset-card");
		if (n) try {
			e._mjrLastFocusedCardId = n.dataset?.mjrAssetId || "";
		} catch (e) {
			console.debug?.(e);
		}
	}, u = (t) => {
		let n = t?.relatedTarget;
		n && e.contains(n) || (e._mjrFocusWithin = !1);
	};
	try {
		e.addEventListener("focusin", l), e.addEventListener("focusout", u);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (!e._mjrSelectionResizeObserver) {
			let t = e.parentElement, n = null, r = null, i = () => {
				try {
					return Date.now() <= Number(e?._mjrAutoRevealSelectionUntil || 0);
				} catch {
					return !1;
				}
			}, a = () => {
				n && cancelAnimationFrame(n), r && clearTimeout(r), n = requestAnimationFrame(() => {
					n = null, i() && $_(e);
				}), r = setTimeout(() => {
					r = null, i() && $_(e);
				}, 160);
			}, o = new ResizeObserver(() => a());
			t && o.observe(t), o.observe(e), e._mjrSelectionResizeObserver = o;
		}
	} catch (e) {
		console.debug?.(e);
	}
	let d = (e, t, i) => {
		try {
			let n = i?.has_workflow ?? i?.hasWorkflow ?? t.has_workflow, r = i?.has_generation_data ?? i?.hasGenerationData ?? t.has_generation_data;
			n !== void 0 && (t.has_workflow = n), r !== void 0 && (t.has_generation_data = r);
			let a = e.querySelector(".mjr-workflow-dot"), o = Gt(t);
			a && o && a.replaceWith(o);
		} catch (e) {
			console.debug?.(e);
		}
		if (i?.rating !== void 0 && i.rating !== t.rating) {
			t.rating = i.rating;
			let r = e.querySelector(".mjr-thumb"), a = e.querySelector(".mjr-rating-badge"), o = n(i.rating || 0);
			a && o ? a.replaceWith(o) : a && !o ? a.remove() : !a && o && r && r.appendChild(o);
		}
		if (i?.tags && JSON.stringify(i.tags) !== JSON.stringify(t.tags)) {
			t.tags = i.tags;
			let n = e.querySelector(".mjr-tags-badge");
			if (n) {
				let e = r(i.tags || []);
				n.replaceWith(e);
			}
		}
	}, f = async (n) => {
		if (n.defaultPrevented) return;
		let r = Lt(n.target, ".mjr-asset-card");
		if (!r) return;
		let a = Lt(n.target, ".mjr-workflow-dot");
		if (a && r.contains(a)) {
			let a = r._mjrAsset;
			if (!a) return;
			n.preventDefault(), n.stopPropagation();
			let l = r?.dataset?.mjrAssetId || "";
			iv(e, l ? [l] : [], l), av({
				gridContainer: e,
				state: o,
				activeId: l,
				readState: s,
				writeState: c
			});
			let u = await K_({
				card: r,
				asset: a,
				sidebar: t,
				onAssetUpdated: (e) => d(r, a, e)
			});
			try {
				let e = t?._currentAsset?.id ?? t?._currentFullAsset?.id ?? null;
				u && t?.classList?.contains?.("is-open") && e != null && String(e) === String(u.id) && await i(t, u, (e) => d(r, a, e));
			} catch (e) {
				console.debug?.(e);
			}
			return;
		}
		let l = Lt(n.target, "a, button, input, textarea, select, label");
		if (l && r.contains(l)) return;
		let u = r._mjrAsset;
		if (u) {
			if (e?._mjrSelectionManagedByVue) {
				av({
					gridContainer: e,
					state: o,
					activeId: String(r?.dataset?.mjrAssetId || "").trim(),
					readState: s,
					writeState: c
				});
				try {
					if (t?.classList?.contains?.("is-open")) {
						await i(t, u, (e) => d(r, u, e));
						try {
							c("sidebarOpen", !0);
						} catch (e) {
							console.debug?.(e);
						}
					}
				} catch (e) {
					console.debug?.(e);
				}
			} else if (n.preventDefault(), n.stopPropagation(), n.ctrlKey || n.metaKey || n.shiftKey) {
				let t = nv(e), i = t.indexOf(r);
				if (n.shiftKey) {
					let t = [];
					try {
						typeof e?._mjrGetAssets == "function" && (t = e._mjrGetAssets() || []);
					} catch (e) {
						console.debug?.(e);
					}
					if (Array.isArray(t) && t.length) {
						let n = r?.dataset?.mjrAssetId || "", i = t.findIndex((e) => String(e?.id || "") === String(n)), a = Number(e._mjrLastSelectedIndex), l = Number.isFinite(a) ? a : i;
						if (i >= 0 && l >= 0) {
							let r = Math.min(l, i), a = Math.max(l, i), u = t.slice(r, a + 1).map((e) => String(e?.id || "")).filter(Boolean);
							iv(e, u, n || u[0] || ""), e._mjrLastSelectedIndex = i, av({
								gridContainer: e,
								state: o,
								activeId: n || "",
								readState: s,
								writeState: c
							});
							return;
						}
					}
				}
				let a = String(r?.dataset?.mjrAssetId || "").trim();
				i >= 0 && (e._mjrLastSelectedIndex = i);
				let l = /* @__PURE__ */ new Set();
				try {
					let t = e.dataset?.mjrSelectedAssetIds;
					if (t) {
						let e = JSON.parse(t);
						if (Array.isArray(e)) for (let t of e) {
							let e = String(t || "").trim();
							e && l.add(e);
						}
					} else {
						let t = String(e.dataset?.mjrSelectedAssetId || "").trim();
						t && l.add(t);
					}
				} catch (e) {
					console.debug?.(e);
				}
				if (!l.size) for (let e of t) {
					let t = String(e?.dataset?.mjrAssetId || "").trim();
					t && e.classList?.contains?.("is-selected") && l.add(t);
				}
				a && (l.has(a) ? l.delete(a) : l.add(a));
				let u = Array.from(l), d = l.has(a) ? a : u[0] || "";
				iv(e, u, d), av({
					gridContainer: e,
					state: o,
					activeId: d,
					readState: s,
					writeState: c
				});
			} else {
				{
					if (r.classList.contains("is-selected")) {
						iv(e, [], ""), av({
							gridContainer: e,
							state: o,
							activeId: "",
							readState: s,
							writeState: c
						});
						return;
					}
					let n = r?.dataset?.mjrAssetId;
					iv(e, n ? [n] : [], n || ""), av({
						gridContainer: e,
						state: o,
						activeId: n || "",
						readState: s,
						writeState: c
					});
					try {
						t?.classList?.contains?.("is-open") && i(t, u, (e) => d(r, u, e));
					} catch (e) {
						console.debug?.(e);
					}
				}
				try {
					$_(e), r?.focus?.({ preventScroll: !0 });
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
	};
	e.addEventListener("click", f);
	let p = async () => {
		let n = String(s("activeAssetId", "") || ""), r = null;
		if (n) try {
			r = e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${J_(n)}"]`);
		} catch {
			try {
				r = e.querySelector(`.mjr-asset-card[data-mjr-asset-id="${J_(n)}"]`);
			} catch (e) {
				console.debug?.(e);
			}
		}
		r ||= e.querySelector(".mjr-asset-card.is-selected");
		let l = r?._mjrAsset;
		if (l) {
			q_(e, r), rv(e), av({
				gridContainer: e,
				state: o,
				activeId: r?.dataset?.mjrAssetId,
				readState: s,
				writeState: c
			});
			try {
				let n = !!t?.classList?.contains?.("is-open"), r = t?._currentAsset?.id ?? t?._currentFullAsset?.id ?? null;
				if (n && r != null && String(r) === String(l.id) && typeof a == "function") {
					a(t);
					try {
						c("sidebarOpen", !1);
					} catch (e) {
						console.debug?.(e);
					}
					Q_(e, { force: !0 }), ev(e);
					return;
				}
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await i(t, l, (e) => d(r, l, e));
				try {
					c("sidebarOpen", !0);
				} catch (e) {
					console.debug?.(e);
				}
				ev(e), r?.focus?.({ preventScroll: !0 });
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, m = async () => {
		try {
			if (!t?.classList?.contains?.("is-open")) return !1;
		} catch {
			return !1;
		}
		let n = String(s("activeAssetId", "") || "").trim();
		if (!n) return !1;
		let r = null;
		try {
			r = Y_(e, n);
		} catch (e) {
			console.debug?.(e);
		}
		let a = r?._mjrAsset;
		if (!a) return !1;
		try {
			await i(t, a, (e) => d(r, a, e));
			try {
				c("sidebarOpen", !0);
			} catch (e) {
				console.debug?.(e);
			}
			return !0;
		} catch (e) {
			console.debug?.(e);
		}
		return !1;
	}, h = !1, g = () => {
		try {
			if (!t?.classList?.contains?.("is-open")) return;
		} catch {
			return;
		}
		h || (h = !0, queueMicrotask(async () => {
			h = !1;
			try {
				await m();
			} catch (e) {
				console.debug?.(e);
			}
		}));
	};
	e.addEventListener("mjr:selection-changed", g);
	let _ = (t) => {
		if (t.defaultPrevented || (t.key?.toLowerCase?.() || "") !== "d" || t.ctrlKey || t.metaKey || t.altKey || t.target?.isContentEditable || t.target?.closest?.("input, textarea, select, [contenteditable='true']")) return;
		let n = Lt(t.target, ".mjr-asset-card");
		n && n._mjrAsset && (t.preventDefault(), t.stopPropagation(), q_(e, n), rv(e), av({
			gridContainer: e,
			state: o,
			activeId: n?.dataset?.mjrAssetId,
			readState: s,
			writeState: c
		}), p());
	};
	e.addEventListener("keydown", _);
	let v = () => {
		try {
			c("sidebarOpen", !1);
		} catch (e) {
			console.debug?.(e);
		}
	};
	t?.addEventListener?.("mjr:sidebar-closed", v);
	try {
		e._mjrOpenDetails = p;
	} catch (e) {
		console.debug?.(e);
	}
	let y = () => {
		try {
			e.removeEventListener("click", f);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("focusin", l);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("focusout", u);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("keydown", _);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("mjr:selection-changed", g);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t?.removeEventListener?.("mjr:sidebar-closed", v);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrOpenDetails === p && delete e._mjrOpenDetails;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrSelectionResizeObserver?.disconnect?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			delete e._mjrSelectionResizeObserver;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			delete e._mjrSidebarOpenBound;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			delete e._mjrSidebarOpenDispose;
		} catch (e) {
			console.debug?.(e);
		}
	};
	return e._mjrSidebarOpenDispose = y, {
		dispose: y,
		toggleDetails: p,
		refreshActiveAsset: m
	};
}
// ui/features/panel/controllers/panelHotkeysController.ts
function sv({ onTriggerScan: e, getScanContext: t, onToggleDetails: n, onToggleFloatingViewer: r, onFocusSearch: i, onClearSearch: a, allowListKeys: o } = {}) {
	let s = !1, c = !1, l = null, u = o instanceof Set ? o : /* @__PURE__ */ new Set([
		" ",
		"ArrowUp",
		"ArrowDown",
		"ArrowLeft",
		"ArrowRight",
		"PageUp",
		"PageDown",
		"Home",
		"End",
		"Enter",
		"Escape",
		"Tab"
	]), d = () => s || c, f = (e) => {
		if (d()) return !0;
		try {
			let t = e?.target;
			if (l && t && typeof l.contains == "function" && (l === t || l.contains(t))) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = document.activeElement;
			return !!(l?.isConnected && e && e !== document.body && l.contains?.(e));
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, p = (e) => {
		try {
			if (e?.target?.closest?.(".mjr-grid")) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let e = ht();
			return e && (document.activeElement === document.body || e.contains?.(document.activeElement)) || !1;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, m = {
		focusin: () => {
			s = !0;
		},
		focusout: () => {
			s = !1;
		},
		mouseenter: () => {
			c = !0;
		},
		mouseleave: () => {
			c = !1;
		},
		keydown: (o) => {
			if (vt() || gt().scope === "viewer") return;
			if (o.key?.toLowerCase?.() === "v" && !o.ctrlKey && !o.metaKey && !o.altKey && !o.shiftKey && !(o.target?.isContentEditable || o.target?.closest?.("input, textarea, select, [contenteditable='true']")) && l?.isConnected && f(o)) {
				let e = !1;
				try {
					let t = document.activeElement;
					t && t !== document.body && !l.contains?.(t) && (e = t.matches?.("input, textarea, select, [contenteditable='true']") || t.isContentEditable);
				} catch (e) {
					console.debug?.(e);
				}
				if (!e) {
					o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
					try {
						r?.();
					} catch (e) {
						console.debug?.(e);
					}
					return;
				}
			}
			if (!f(o)) return;
			let s = o.key?.toLowerCase?.() || "", c = o.target?.isContentEditable || o.target?.closest?.("input, textarea, select, [contenteditable='true']");
			if (s === "s" && (o.ctrlKey || o.metaKey)) {
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					let n = typeof t == "function" ? t() : null;
					e?.(n);
				} catch (e) {
					console.debug?.(e);
				}
			} else if ((s === "f" || s === "k") && (o.ctrlKey || o.metaKey)) {
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					i?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (s === "h" && (o.ctrlKey || o.metaKey)) {
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					a?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (s === "d" && !o.ctrlKey && !o.metaKey && !o.altKey) {
				if (c) return;
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					n?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (s === "v" && !o.ctrlKey && !o.metaKey && !o.altKey && !o.shiftKey) {
				if (c) return;
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
				try {
					r?.();
				} catch (e) {
					console.debug?.(e);
				}
			} else if (u.has(o.key) && f(o)) {
				if (c || p(o)) return;
				o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation?.();
			}
		}
	}, h = (e) => {
		if (e && l !== e) {
			l && g(), l = e;
			try {
				l.addEventListener("focusin", m.focusin), l.addEventListener("focusout", m.focusout), l.addEventListener("mouseenter", m.mouseenter), l.addEventListener("mouseleave", m.mouseleave);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener("keydown", m.keydown, { capture: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			lt("panel");
		}
	}, g = () => {
		if (l) {
			try {
				l.removeEventListener("focusin", m.focusin), l.removeEventListener("focusout", m.focusout), l.removeEventListener("mouseenter", m.mouseenter), l.removeEventListener("mouseleave", m.mouseleave);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.removeEventListener("keydown", m.keydown, { capture: !0 });
			} catch (e) {
				console.debug?.(e);
			}
			gt().scope === "panel" && lt(null), l = null;
		}
	};
	return {
		bind: h,
		dispose: g
	};
}
// ui/vue/composables/useGridSelection.ts
function cv(e) {
	return Array.isArray(e) ? e.map((e) => String(e || "").trim()).filter(Boolean) : [];
}
function lv({ gridContainer: e, readSelectedAssetIds: t = () => [], readActiveAssetId: n = () => "", writeSelectedAssetIds: r = (e) => {}, writeActiveAssetId: i = (e) => {}, onSelectionChanged: a = () => {}, lifecycleSignal: o = null } = {}) {
	if (!e) return {
		restoreSelectionState() {},
		dispose() {}
	};
	let s = (e) => {
		try {
			let t = e?.detail || {}, n = cv(t.selectedIds);
			r(n), i(String(t.activeId || n[0] || "").trim());
		} catch (e) {
			console.debug?.(e);
		}
		try {
			a(e?.detail || {});
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		e.addEventListener("mjr:selection-changed", s, { signal: o || void 0 });
	} catch (e) {
		console.debug?.(e);
	}
	return {
		restoreSelectionState: ({ scrollTop: r = 0 } = {}) => {
			let i = cv(t()), a = String(n() || i[0] || "").trim();
			if (i.length || a) {
				try {
					typeof e?._mjrSetSelection == "function" && e._mjrSetSelection(i, a);
				} catch (e) {
					console.debug?.(e);
				}
				if (a) {
					try {
						if (typeof e?._mjrScrollToAssetId == "function") {
							e._mjrScrollToAssetId(a);
							return;
						}
					} catch (e) {
						console.debug?.(e);
					}
					try {
						gu(e, a)?.scrollIntoView?.({
							block: "nearest",
							behavior: "instant"
						});
					} catch (e) {
						console.debug?.(e);
					}
				}
			}
		},
		dispose() {
			try {
				e.removeEventListener("mjr:selection-changed", s);
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
// ui/vue/composables/useAssetsQuery.ts
function uv(e) {
	try {
		if (typeof requestAnimationFrame == "function") {
			requestAnimationFrame(e);
			return;
		}
	} catch (e) {
		console.debug?.(e);
	}
	setTimeout(e, 0);
}
function dv(e = {}, t = "*") {
	return e.scope === "output" && !e.collectionId && t === "*" && !e.kindFilter && !e.workflowOnly && !(Number(e.minRating || 0) > 0) && !(Number(e.minSizeMB || 0) > 0) && !(Number(e.maxSizeMB || 0) > 0) && !(Number(e.minWidth || 0) > 0) && !(Number(e.minHeight || 0) > 0) && !(Number(e.maxWidth || 0) > 0) && !(Number(e.maxHeight || 0) > 0) && !String(e.workflowType || "").trim() && !String(e.workflowId || "").trim() && !e.dateRangeFilter && !e.dateExactFilter;
}
function fv({ gridContainer: e, gridWrapper: t, readScrollElement: n = () => null, gridController: r, captureAnchor: i, restoreAnchor: a, restoreGridUiState: o = null, readScrollTop: s = () => 0, restoreSelectionState: c = () => {}, readActiveAssetId: l = () => "", isSidebarOpen: u = () => !1, toggleSidebarDetails: d = () => {}, getQuery: f = () => "*", getScope: p = () => "output", loadAssets: m = null, lifecycleSignal: h = null } = {}) {
	let g = 0, _ = !1, v = null, y = null, b = null, x = 0, S = !0, C = "", w = Date.now(), T = () => {
		try {
			return Kc(e, (typeof n == "function" ? n() : t) || t || null);
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, E = (e = null, { resumeQueuedReload: t = !0 } = {}) => {
		if (S = typeof e == "boolean" ? e : T(), !S) return v &&= (clearTimeout(v), null), S;
		if (t && C && !_) {
			let e = C;
			C = "", k({ reason: e }).catch((e) => console.debug?.(e));
		}
		if (b && !v) {
			let e = b, t = x || 50;
			b = null, x = 0, P(e, Math.min(t, 50));
		}
		return t && g > 0 && !_ && k().catch((e) => console.debug?.(e)), S;
	}, D = () => {
		try {
			let t = e?._mjrGetGridState?.();
			if (Array.isArray(t?.assets) && t.assets.length > 0) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = e?._mjrGetAssets?.();
			if (Array.isArray(t) && t.length > 0) return !0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			return e?.querySelector?.(".mjr-asset-card") != null;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, O = () => {
		try {
			return !!e?._mjrGetGridState?.()?.loading;
		} catch (e) {
			return console.debug?.(e), !1;
		}
	}, k = async (t = {}) => {
		if (e && r?.reloadGrid && (g += 1, E(null, { resumeQueuedReload: !1 }) && !_)) {
			_ = !0;
			try {
				for (; g > 0;) {
					if (!E(null, { resumeQueuedReload: !1 })) return;
					g = 0;
					let t = typeof i == "function" ? i(e) : null;
					if (await r.reloadGrid(), !E(null, { resumeQueuedReload: !1 })) return;
					if (t && typeof a == "function") try {
						if ((Number(s() || 0) || 0) > (Number(t?.scrollTop || 0) || 0) + 8) continue;
						await a(e, t);
					} catch (e) {
						console.debug?.(e);
					}
				}
			} finally {
				_ = !1;
			}
		}
	}, A = (e = "external") => {
		C = String(e || "external");
		try {
			let e = globalThis?.window ?? globalThis;
			e.__mjrGridDirty = !0;
		} catch (e) {
			console.debug?.(e);
		}
		if (E(null, { resumeQueuedReload: !1 }) && !_) {
			let e = C;
			C = "", k({ reason: e }).catch((e) => console.debug?.(e));
		}
	}, j = (e) => {
		e?.detail?.source !== "assets-query-controller" && A(e?.detail?.reason || "external");
	}, M = (e) => {
		globalThis?._mjrMaintenanceActive || A(e?.detail?.reason || "manual");
	};
	try {
		let e = globalThis?.window ?? globalThis;
		e?.addEventListener?.("mjr-grid-dirty", j, { signal: h || void 0 }), e?.addEventListener?.("mjr:reload-grid", M, { signal: h || void 0 });
	} catch (e) {
		console.debug?.(e);
	}
	let N = async (e) => {
		if (typeof o == "function") return o(e);
		try {
			await e;
		} catch (e) {
			console.debug?.(e);
		}
		uv(() => {
			let e = Number(s() || 0) || 0;
			if (e > 0) try {
				t.scrollTop = e;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				c({ scrollTop: e });
			} catch (e) {
				console.debug?.(e);
			}
			if (u() && l()) try {
				d();
			} catch (e) {
				console.debug?.(e);
			}
		});
	}, ee = async (t) => {
		try {
			await t;
		} catch (e) {
			console.debug?.(e);
		}
		if (e && typeof m == "function" && !h?.aborted) {
			if (!E()) b = t, x = 50;
			else if (!D() && !O() && String(p() || "output") === "output" && String(f() || "*") === "*") try {
				let t = await I(`${R.HEALTH_COUNTERS}?scope=output`, { signal: h || void 0 });
				t?.ok && (t.data?.total_assets || 0) > 0 && await m(e);
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, P = (e, t = 2e3) => (v && clearTimeout(v), E() ? (b = null, x = 0, v = setTimeout(() => {
		v = null, ee(e).catch(() => {});
	}, t), v) : (b = e, x = t, null));
	return {
		queuedReload: k,
		restoreUiState: N,
		scheduleAutoLoad: P,
		createCountersUpdateHandler: ({ state: t = {}, getStableQuery: n = () => String(e?.dataset?.mjrQuery || "*").trim() || "*", getRecentUserInteractionAt: r = () => 0 } = {}) => {
			let i = globalThis?.window ?? globalThis, a = null, o = null, s = null, c = !1;
			return async (e = {}) => {
				if (!c) {
					c = !0, a = e.last_scan_end, o = e.last_index_end, s = Number(e.total_assets ?? null);
					return;
				}
				let l = e.last_scan_end && e.last_scan_end !== a, u = e.last_index_end && e.last_index_end !== o, d = Number(e.total_assets ?? null), f = dv(t, String(n() || "*").trim() || "*"), p = Date.now() - w < 8e3, m = Number.isFinite(d) && Number.isFinite(s) ? d - s : 0, h = Math.max(0, Number(i?.__mjrLastAssetUpsertCount || 0) || 0), g = m >= 20;
				if (Number.isFinite(d) && (s = d), !f || p && D() && !u && !g) {
					a = e.last_scan_end, o = e.last_index_end;
					return;
				}
				let _ = Date.now() - Number(i?.__mjrLastAssetUpsert || 0) < 15e3, v = _ && m > 0 && h > 0 && m <= h + 8, y = g && !l && !u && D();
				u && (o = e.last_index_end);
				let b = u && !l && !g && !_;
				if (v) {
					a = e.last_scan_end, o = e.last_index_end;
					try {
						i.__mjrLastAssetUpsertCount = 0;
					} catch (e) {
						console.debug?.(e);
					}
					return;
				}
				if (y) {
					a = e.last_scan_end, o = e.last_index_end;
					return;
				}
				if (_ || !l && !g && !b) return;
				a = e.last_scan_end, o = e.last_index_end;
				let x = l ? "scan" : u ? "index" : "total";
				try {
					i.__mjrGridDirty = !0, i.dispatchEvent?.(new CustomEvent("mjr-grid-dirty", { detail: {
						source: "assets-query-controller",
						reason: x,
						counters: e
					} }));
				} catch (e) {
					console.debug?.(e);
				}
				try {
					let e = Date.now() - Math.max(0, Number(r() || 0) || 0);
					D() || (e > 1500 ? A(x) : C = x);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					i.__mjrLastAssetUpsertCount = 0;
				} catch (e) {
					console.debug?.(e);
				}
			};
		},
		bindSearchInput: ({ searchInputEl: e, lifecycleSignal: t = null, debounceMs: n = 200, onQueryChanged: r = (e) => {}, onBeforeReload: i = () => {}, startSearchTimer: a = () => {}, reloadGrid: o = () => {} } = {}) => {
			if (!e) return () => {};
			let s = "", c = () => {
				try {
					i();
				} catch (e) {
					console.debug?.(e);
				}
				try {
					a();
				} catch (e) {
					console.debug?.(e);
				}
				try {
					o();
				} catch (e) {
					console.debug?.(e);
				}
			}, l = (e) => {
				let t = e?.target?.value ?? "";
				if (t !== s) {
					s = t;
					try {
						r(t);
					} catch (e) {
						console.debug?.(e);
					}
					y && clearTimeout(y), t.length === 0 || t === "*" ? c() : y = setTimeout(() => {
						y = null, c();
					}, n);
				}
			}, u = (e) => {
				e?.key === "Enter" && (y &&= (clearTimeout(y), null), c());
			};
			return e.addEventListener("input", l, { signal: t || void 0 }), e.addEventListener("keypress", u, { signal: t || void 0 }), () => {
				y &&= (clearTimeout(y), null);
				try {
					e.removeEventListener("input", l);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					e.removeEventListener("keypress", u);
				} catch (e) {
					console.debug?.(e);
				}
			};
		},
		markGridDirty: A,
		setVisibility(e = null) {
			return E(e);
		},
		dispose() {
			try {
				let e = globalThis?.window ?? globalThis;
				e?.removeEventListener?.("mjr-grid-dirty", j), e?.removeEventListener?.("mjr:reload-grid", M);
			} catch (e) {
				console.debug?.(e);
			}
			v &&= (clearTimeout(v), null), b = null, x = 0, y &&= (clearTimeout(y), null);
		}
	};
}
// ui/features/panel/panelBootstrap.ts
function pv(e, { useComfyThemeUI: t }) {
	t ? e.classList.add("mjr-assets-manager") : e.classList.remove("mjr-assets-manager");
	let n = e.parentElement || null, r = n ? {
		height: n.style.height,
		minHeight: n.style.minHeight,
		width: n.style.width
	} : null;
	try {
		n && (n.style.height = "100%", n.style.minHeight = "0", n.style.width = "100%");
	} catch (e) {
		console.debug?.(e);
	}
	_t();
	for (let t of [
		() => e._eventCleanup?.(),
		() => e._mjrPopoverManager?.dispose?.(),
		() => e._mjrHotkeys?.dispose?.(),
		() => e._mjrRatingHotkeys?.dispose?.(),
		() => e._mjrSidebarController?.dispose?.(),
		() => e._mjrGridContextMenuUnbind?.()
	]) try {
		t();
	} catch (e) {
		console.debug?.(e);
	}
	e.replaceChildren(), e.classList.add("mjr-am-container");
	let i = zi(e);
	try {
		e._mjrPopoverManager = i;
	} catch (e) {
		console.debug?.(e);
	}
	return {
		popovers: i,
		hostWrapper: n,
		hostWrapperPrevStyle: r
	};
}
// ui/features/panel/panelSettingsSync.ts
function mv({ container: e, state: t, sidebar: n, browseSection: r, gridWrapper: i, similarBtn: a, setSemanticEnabled: o, similarEnabledTitle: s, similarDisabledTitle: c, refreshGridFn: l, isSidebarOpen: u, readActiveAssetId: d, getSidebarController: f, panelLifecycleAC: p }) {
	let m = "", h = () => {
		try {
			return !!(jt()?.ai?.vectorSearchEnabled ?? !0);
		} catch {
			return !0;
		}
	}, g = (t) => {
		let n = !!t;
		try {
			e.classList.toggle("mjr-ai-disabled", !n);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			a.disabled = !n, a.title = n ? s : c;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			o?.(n);
		} catch (e) {
			console.debug?.(e);
		}
	}, _ = (e) => {
		let t = String(e || "right").toLowerCase() === "left" ? "left" : "right", a = t === "left" ? n?.nextElementSibling === i : i?.nextElementSibling === n;
		if (m === t && a) return;
		m = t;
		let o = 0, s = 0;
		try {
			o = Number(i?.scrollTop || 0) || 0, s = Number(i?.scrollLeft || 0) || 0;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			n.dataset.position = t;
			let e = n.classList?.contains?.("is-open"), r = "var(--mjr-border, rgba(255,255,255,0.12))";
			n.style.borderLeft = t === "left" ? "none" : e ? `1px solid ${r}` : "none", n.style.borderRight = t === "left" && e ? `1px solid ${r}` : "none";
		} catch (e) {
			console.debug?.(e);
		}
		try {
			t === "left" ? (r.appendChild(n), r.appendChild(i), r.insertBefore(n, r.firstChild)) : (r.appendChild(i), r.appendChild(n));
		} catch (e) {
			console.debug?.(e);
		}
		try {
			requestAnimationFrame(() => {
				try {
					i.scrollTop = o, i.scrollLeft = s;
				} catch (e) {
					console.debug?.(e);
				}
			});
		} catch {
			try {
				i.scrollTop = o, i.scrollLeft = s;
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, v = async (e) => {
		let n = String(e || t.scope || "output").toLowerCase(), r = !!jt()?.watcher?.enabled;
		if (n === "custom") try {
			await Ee(!1);
		} catch (e) {
			console.debug?.(e);
		}
		else {
			try {
				await Ee(r);
			} catch (e) {
				console.debug?.(e);
			}
			if (r) try {
				await b({
					scope: n,
					customRootId: ""
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
	}, y = (e) => {
		let n = String(e?.detail?.key || "").trim(), r = n === "__init__", i = r || n.startsWith("grid.") || n.startsWith("infiniteScroll.") || n.startsWith("siblings.") || n.startsWith("search.") || n.startsWith("rtHydrate.") || n.startsWith("workflowMinimap."), a = r || n.startsWith("sidebar.") || n.startsWith("ai."), o = n.startsWith("watcher.");
		try {
			let e = jt(), t = !!(e?.ai?.vectorSearchEnabled ?? !0), o = String(e?.ui?.cardHoverColor || "").trim(), s = String(e?.ui?.cardSelectionColor || "").trim(), c = String(e?.ui?.ratingColor || "").trim(), p = String(e?.ui?.tagColor || "").trim();
			if (/^#[0-9a-fA-F]{3,8}$/.test(o) && document.documentElement.style.setProperty("--mjr-card-hover-color", o), /^#[0-9a-fA-F]{3,8}$/.test(s) && document.documentElement.style.setProperty("--mjr-card-selection-color", s), /^#[0-9a-fA-F]{3,8}$/.test(c) && document.documentElement.style.setProperty("--mjr-rating-color", c), /^#[0-9a-fA-F]{3,8}$/.test(p) && document.documentElement.style.setProperty("--mjr-tag-color", p), _(e.sidebar?.position || "right"), g(t), i) {
				let e = ht() || null;
				if (!r && n.startsWith("siblings.")) try {
					e?.dispatchEvent(new CustomEvent("mjr:reload-grid"));
				} catch {
					e && l(e);
				}
				else (n.startsWith("grid.") || n.startsWith("workflowMinimap.")) && e && l(e);
			}
			a && u() && d() && f()?.refreshActiveAsset?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			if (!o) return;
			v(t.scope);
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		y({ detail: { key: "__init__" } });
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener?.("mjr-settings-changed", y, { signal: p?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	return {
		applyWatcherForScope: v,
		isAiEnabled: h,
		applyAiUiState: g,
		applySidebarPosition: _
	};
}
// ui/features/panel/panelGridEventBindings.ts
function hv({ gridContainer: e, panelLifecycleAC: t, requestQueuedReload: n, notifyContextChanged: r, markUserInteraction: i, writePanelValue: a, popovers: o, collectionsPopover: s, gridController: c, registerSummaryDispose: l }) {
	let u = null;
	try {
		u = () => n(), e.addEventListener("mjr:reload-grid", u, { signal: t?.signal }), l(() => {
			try {
				u && e.removeEventListener("mjr:reload-grid", u);
			} catch (e) {
				console.debug?.(e);
			}
			u = null;
		});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		let n = (t) => {
			try {
				let n = t?.detail || {}, a = String(n?.filenameKey || "").trim().toLowerCase();
				if (!a || !e) return;
				let o = Array.from(e.querySelectorAll(".mjr-asset-card")).filter((e) => String(e?.dataset?.mjrFilenameKey || "").trim().toLowerCase() === a);
				if (!o.length) return;
				let s = o.map((e) => String(e?.dataset?.mjrAssetId || "").trim()).filter(Boolean), c = String(o[0]?.dataset?.mjrAssetId || s[0] || "").trim();
				s.length && typeof e?._mjrSetSelection == "function" && e._mjrSetSelection(s, c), o[0]?.scrollIntoView?.({
					block: "nearest",
					behavior: "smooth"
				}), i(), r();
				let l = Number(n?.count || s.length || o.length || 0);
				try {
					A(L("toast.nameCollisionInView", "Name collision in view: {n} item(s) selected", { n: l }), "info", 1800);
				} catch (e) {
					console.debug?.(e);
				}
			} catch (e) {
				console.debug?.(e);
			}
		};
		e.addEventListener("mjr:badge-duplicates-focus", n, { signal: t?.signal }), l(() => {
			try {
				e.removeEventListener("mjr:badge-duplicates-focus", n);
			} catch (e) {
				console.debug?.(e);
			}
		});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener("mjr:sort-changed", () => {
			try {
				if (t?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r();
			} catch (e) {
				console.debug?.(e);
			}
			c.reloadGrid().catch(() => {});
		}, { signal: t?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener("mjr:collections-changed", (e) => {
			try {
				if (t?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			let n = e?.detail && typeof e.detail == "object" ? e.detail : {}, i = String(n.collectionId || "").trim(), l = String(n.collectionName || "").trim();
			try {
				a("collectionId", i), a("collectionName", l);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n.close !== !1 && o.close(s);
			} catch (e) {
				console.debug?.(e);
			}
			n.reload !== !1 && c.reloadGrid().catch(() => {});
		}, { signal: t?.signal });
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/panel/panelSimilarSearch.ts
var gv = 500;
function _v(e) {
	return Number(e?.status || 0) === 404 && String(e?.error || "").toLowerCase().includes("non-json");
}
function vv(e, t = "") {
	let n = Array.isArray(e) ? e : [];
	return n.length <= gv ? {
		list: n,
		title: t,
		truncated: !1,
		total: n.length
	} : {
		list: n.slice(0, gv),
		title: `${String(t || "").trim() || "Generation group"} - showing first ${gv}/${n.length}`,
		truncated: !0,
		total: n.length
	};
}
function yv(e = {}) {
	let t = String(e?.stackId || e?.stack_id || "").trim();
	if (t) return `stack:${t}`;
	let n = String(e?.asset?.id || "").trim();
	return e?.isDupGroup ? n ? `duplicates:${n}` : "duplicates" : n ? `group:${n}` : "group";
}
function bv(e, t) {
	return String(e?.[t] ?? e?.file_info?.[t] ?? "").trim();
}
function xv({ similarBtn: e, similarPopover: t, similarFindBtn: n, similarDuplicatesBtn: r, similarSameNodeBtn: i, similarSameWorkflowBtn: a, gridContainer: o, state: s, panelLifecycleAC: c, isAiEnabled: l, similarDisabledTitle: d, readActiveAssetId: f, readSelectedAssetIds: p, readPanelValue: m, writePanelValue: h, scopeController: g, closePopovers: _, closePeerPopovers: v, popovers: y, workflowIdInput: b, reloadGrid: x, getDuplicatesAlert: S }) {
	let C = () => String(f() || p()[0] || "").trim(), w = () => {
		let e = Number(C());
		return Number.isFinite(e) && e > 0 ? e : 0;
	}, T = () => {
		let e = C();
		if (!e) return null;
		try {
			let t = o?._mjrGetAssets, n = typeof t == "function" ? t() : [];
			return Array.isArray(n) && n.find((t) => String(t?.id || "") === e) || null;
		} catch (e) {
			return console.debug?.(e), null;
		}
	}, E = async () => {
		let e = T();
		if (e) return e;
		let t = w();
		return t ? D(t) : null;
	}, D = async (e = w()) => {
		if (!e) return null;
		try {
			let t = await Le(e, { timeoutMs: 3e4 });
			return t?.ok && t.data || null;
		} catch (e) {
			return console.debug?.(e), null;
		}
	}, O = async (e, t) => e && t.some((t) => bv(e, t)) ? e : await D() || e, k = (e = {}) => (Array.isArray(e?.files) ? e.files : []).map((e) => ({
		filename: String(e?.filename || "").trim(),
		subfolder: String(e?.subfolder || "").trim().replace(/\\/g, "/"),
		type: String(e?.type || "").trim().toLowerCase()
	})).filter((e) => e.filename), j = async (e, t) => {
		let n = [], r = /* @__PURE__ */ new Set();
		for (let e of t.slice(0, 4)) {
			let t = e.type === "input" ? "input" : "output";
			try {
				let i = await I(ve({
					q: e.filename,
					scope: t,
					limit: 50,
					includeTotal: !1
				}), { timeoutMs: 3e4 });
				if (!i?.ok) continue;
				let a = Array.isArray(i?.data?.assets) ? i.data.assets : Array.isArray(i?.data) ? i.data : [], o = e.filename.toLowerCase(), s = (e.subfolder ? `${e.subfolder}/${e.filename}` : e.filename).toLowerCase();
				for (let t of a) {
					let i = String(t?.filename || "").toLowerCase();
					if (i !== o) continue;
					let a = String(t?.filepath || t?.path || "").replace(/\\/g, "/").toLowerCase();
					if (e.subfolder && a && !a.endsWith(s)) continue;
					let c = String(t?.id || a || i);
					r.has(c) || (r.add(c), n.push(t));
				}
			} catch (e) {
				console.debug?.(e);
			}
		}
		if (!n.length) {
			A(L("nodeContext.fileNotIndexed", "The node file is not indexed yet. Run a scan first."), "info", 3200);
			return;
		}
		let i = String(e?.title || e?.sourceNodeType || e?.source_node_type || t[0]?.filename || "").trim();
		h("similarResults", n), h("similarSourceAssetId", `node-file:${t[0]?.filename || ""}`), h("similarTitle", L("nodeContext.fileResultsTitle", "Node {node} file ({n} assets)", {
			node: i || t[0]?.filename || "",
			n: n.length
		})), await g?.setScope?.("similar");
	}, M = async (e = {}) => {
		let t = String(e?.sourceNodeId || e?.source_node_id || "").trim(), n = k(e);
		if (t || n.length) {
			try {
				_?.();
			} catch (e) {
				console.debug?.(e);
			}
			if (!t) await j(e, n);
			else try {
				let r = await I(P(t, {
					jobId: e?.jobId || e?.job_id || "",
					latest: e?.latest !== !1,
					limit: 500
				}), { timeoutMs: 3e4 });
				if (!r?.ok) {
					if (_v(r)) {
						if (n.length) {
							await j(e, n);
							return;
						}
						let t = window.MajoorAssetsManager ||= {};
						t.nodeContextRouteMissingToastShown || (t.nodeContextRouteMissingToastShown = !0, A(L("nodeContext.routeMissing", "Node context backend route is not loaded yet. Restart ComfyUI after updating Majoor Assets Manager."), "warn", 7e3));
						return;
					}
					if (n.length) {
						await j(e, n);
						return;
					}
					A(String(r?.error || L("nodeContext.loadFailed", "Failed to load node assets")), "error", 3e3);
					return;
				}
				let i = Array.isArray(r?.data) ? r.data : [];
				if (!i.length) {
					if (n.length) {
						await j(e, n);
						return;
					}
					A(L("nodeContext.noAssets", "No indexed assets found for this node yet."), "info", 2600);
					return;
				}
				let a = String(e?.title || e?.sourceNodeType || e?.source_node_type || t).trim();
				h("similarResults", i), h("similarSourceAssetId", `node:${t}`), h("similarTitle", L("nodeContext.resultsTitle", "Node {node} outputs ({n} assets)", {
					node: a || t,
					n: i.length
				})), await g?.setScope?.("similar");
			} catch (e) {
				console.debug?.(e), A(L("nodeContext.loadFailed", "Failed to load node assets"), "error", 3e3);
			}
		}
	}, N = async () => {
		if (!l()) {
			A(d, "info", 2200);
			return;
		}
		try {
			_();
		} catch (e) {
			console.debug?.(e);
		}
		let t = w();
		if (!t) {
			A(L("search.selectAssetForSimilar", "Select an asset first to find similar images/videos."), "info", 2500);
			return;
		}
		let n = e.title;
		e.disabled = !0, e.title = L("search.findingSimilar", "Finding similar assets...");
		try {
			let e = await u(t, {
				topK: 100,
				scope: s.scope || "output",
				customRootId: s.customRootId || ""
			});
			if (!e?.ok) {
				A(String(e?.error || L("search.findSimilarFailed", "Failed to find similar assets")), "error", 3e3);
				return;
			}
			let n = Array.isArray(e?.data) ? e.data : [];
			h("similarResults", n), h("similarSourceAssetId", String(t)), h("similarTitle", L("search.similarResults", "Similar to asset #{id} ({n} results)", {
				id: t,
				n: n.length
			})), await g?.setScope?.("similar");
		} catch (e) {
			console.debug?.(e), A(L("search.findSimilarFailed", "Failed to find similar assets"), "error", 3e3);
		} finally {
			e.disabled = !1, e.title = n;
		}
	}, ee = async () => {
		try {
			_?.();
		} catch (e) {
			console.debug?.(e);
		}
		let e = await E(), t = String(e?.id || C() || "").trim(), n = Bd(Array.isArray(e?._mjrDupMembers) ? e._mjrDupMembers : []);
		if (n.length >= 2) {
			h("similarResults", n), h("similarSourceAssetId", t ? `duplicates:${t}` : "duplicates"), h("similarTitle", L("search.duplicateResults", "Duplicates ({n} assets)", { n: n.length })), await g?.setScope?.("similar");
			return;
		}
		let r = (S?.() || {})?.firstGroup;
		r && Array.isArray(r.assets) && r.assets.length >= 2 ? (h("similarResults", r.assets), h("similarSourceAssetId", "duplicates"), h("similarTitle", L("search.duplicateResults", "Duplicates ({n} assets)", { n: r.assets.length })), await g?.setScope?.("similar")) : A(L("search.noKnownDuplicates", "No duplicate group is available yet. Run duplicate analysis from the duplicate alert first."), "info", 3200);
	}, F = async () => {
		let e = await O(await E(), ["source_node_id", "source_node_type"]), t = bv(e, "source_node_id");
		t ? await M({
			sourceNodeId: t,
			sourceNodeType: bv(e, "source_node_type"),
			jobId: bv(e, "job_id"),
			title: bv(e, "source_node_type") || t
		}) : A(L("search.noSourceNode", "Selected asset has no persisted source node id."), "info", 2600);
	}, te = async () => {
		try {
			_?.();
		} catch (e) {
			console.debug?.(e);
		}
		let e = bv(await O(await E(), ["workflow_id"]), "workflow_id");
		if (!e) A(L("search.noWorkflowId", "Selected asset has no persisted workflow id."), "info", 2600);
		else {
			h("workflowId", e);
			try {
				b && (b.value = e);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await g?.setScope?.(s.scope || "output");
			} catch (e) {
				console.debug?.(e);
			}
			await x?.();
		}
	};
	e?.addEventListener("click", (n) => {
		n.stopPropagation();
		try {
			v?.();
		} catch (e) {
			console.debug?.(e);
		}
		y?.toggle?.(t, e);
	}, { signal: c?.signal });
	let ne = (e, t) => {
		e?.addEventListener("click", (e) => {
			e.stopPropagation(), t();
		}, { signal: c?.signal });
	};
	ne(n, N), ne(r, ee), ne(i, F), ne(a, te), o?.addEventListener(V.OPEN_STACK_GROUP, async (e) => {
		try {
			let t = e?.detail || {}, n = Array.isArray(t?.members) ? t.members : [], r = `Generation group (${n.length} assets)`, i = vv(n, String(t?.title || "").trim() || r);
			i.truncated && A(`Large stack truncated to ${gv}/${i.total} assets to keep the grid responsive.`, "warn", 5e3), h("similarResults", i.list), h("similarSourceAssetId", yv(t)), h("similarTitle", i.title || r), await Promise.resolve(), await g?.setScope?.("similar");
		} catch (e) {
			console.debug?.(e);
		}
	}, { signal: c?.signal }), window.addEventListener(V.OPEN_NODE_CONTEXT, (e) => {
		try {
			let e = window.MajoorAssetsManager;
			e?.pendingNodeContext && (e.pendingNodeContext = null);
		} catch (e) {
			console.debug?.(e);
		}
		M(e?.detail || {});
	}, { signal: c?.signal });
	try {
		let e = window.MajoorAssetsManager?.pendingNodeContext || null;
		e && (window.MajoorAssetsManager.pendingNodeContext = null, setTimeout(() => {
			M(e);
		}, 0));
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/panel/panelPinnedFolders.ts
function Sv({ pinnedFoldersBtn: e, pinnedFoldersController: t = null, pinnedFoldersMenu: n = null, pinnedFoldersPopover: r, popovers: i, closeOtherPopovers: a, state: o, gridContainer: s, customSelect: c, scopeController: l, customRootsController: u, gridController: d, applyWatcherForScope: f, refreshDuplicateAlerts: p, notifyContextChanged: m, panelLifecycleAC: h }) {
	let g = (e) => {
		let t = String(e?.id || "").trim();
		if (!t) return null;
		let n = String(e?.path || "").trim(), r = String(e?.label || e?.name || n || t).trim();
		return {
			id: t,
			label: z_({
				...e,
				label: r || t
			}),
			name: r || t,
			path: n,
			offline: !!e?.offline,
			needs_confirmation: !!e?.needs_confirmation,
			identity_status: String(e?.identity_status || ""),
			identity_token: String(e?.identity_token || ""),
			confirmable: e?.confirmable !== !1
		};
	}, _ = async () => {
		try {
			let e = await I(R.CUSTOM_ROOTS, h?.signal ? { signal: h.signal } : void 0);
			return e?.ok && Array.isArray(e.data) ? e.data.map(g).filter(Boolean) : [];
		} catch (e) {
			return console.debug?.(e), [];
		}
	}, v = async (e) => {
		let t = String(e?.id || "").trim();
		if (!t) return;
		let n = String(e?.name || e?.label || e?.path || t).trim();
		if (await B_({
			...e,
			label: n
		}, {
			post: it,
			ENDPOINTS: R,
			comfyConfirm: Tt,
			comfyToast: A
		})) {
			if (e?.needs_confirmation) try {
				await u?.refreshCustomRoots?.(t);
			} catch (e) {
				console.debug?.(e);
			}
			o.scope = "custom";
			try {
				s && (s.dataset.mjrScope = "custom");
			} catch (e) {
				console.debug?.(e);
			}
			o.customRootId = t, o.customRootLabel = n, o.currentFolderRelativePath = "";
			try {
				c && (c.value = t);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				l?.setActiveTabStyles?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await f(o.scope);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await p();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				m();
			} catch (e) {
				console.debug?.(e);
			}
			i.close(r), await d.reloadGrid();
		}
	}, y = async (e, t = null) => {
		t?.preventDefault?.(), t?.stopPropagation?.();
		let n = String(e?.id || "").trim();
		if (!n) return;
		let r = String(e?.name || e?.label || e?.path || n).trim();
		if (!await Tt(L("dialog.unpinFolder", "Unpin folder \"{name}\"?", { name: r }))) return;
		let i = await it(R.CUSTOM_ROOTS_REMOVE, { id: n });
		if (!i?.ok) A(i?.error || L("toast.unpinFolderFailed", "Failed to unpin folder"), "error");
		else {
			String(o.customRootId || "") === n && (o.customRootId = "", o.customRootLabel = "", o.currentFolderRelativePath = "");
			try {
				await u.refreshCustomRoots();
			} catch (e) {
				console.debug?.(e);
			}
			await S(), await d.reloadGrid();
		}
	}, b = (e) => typeof t?.setPinnedFolders == "function" && (t.setPinnedFolders({
		roots: e,
		emptyLabel: L("msg.noPinnedFolders", "No pinned folders"),
		loadingLabel: L("status.loading", "Loading..."),
		unpinLabel: L("ctx.unpinFolder", "Unpin folder"),
		onOpen: v,
		onUnpin: y,
		loading: !1
	}), !0), x = (e) => {
		if (n) {
			try {
				n.replaceChildren();
			} catch (e) {
				console.debug?.(e);
			}
			if (e.length) for (let t of e) {
				let e = document.createElement("div");
				e.className = "mjr-pinned-folder-row";
				let r = document.createElement("button");
				r.type = "button", r.className = "mjr-menu-item mjr-pinned-folder-open", r.textContent = t.label, r.addEventListener("click", () => v(t), { signal: h?.signal });
				let i = document.createElement("button");
				i.type = "button", i.className = "mjr-menu-item mjr-pinned-folder-unpin", i.title = L("ctx.unpinFolder", "Unpin folder"), i.textContent = "x", i.addEventListener("click", (e) => y(t, e), { signal: h?.signal }), e.appendChild(r), e.appendChild(i), n.appendChild(e);
			}
			else {
				let e = document.createElement("div");
				e.className = "mjr-muted", e.style.cssText = "padding:10px 12px; opacity:0.75;", e.textContent = L("msg.noPinnedFolders", "No pinned folders"), n.appendChild(e);
			}
		}
	};
	async function S() {
		try {
			t?.setPinnedFoldersLoading?.(!0, L("status.loading", "Loading..."));
		} catch (e) {
			console.debug?.(e);
		}
		let e = await _();
		b(e) || x(e);
	}
	e?.addEventListener("click", async (t) => {
		t.stopPropagation();
		try {
			await S();
		} catch (e) {
			console.debug?.(e);
		}
		a(), i.toggle(r, e);
	}, { signal: h?.signal });
}
// ui/features/filters/calendar/AgendaCalendar.ts
var Cv = (e) => String(e).padStart(2, "0");
function wv(e) {
	try {
		let t = String(e || "").trim();
		if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) return null;
		let [n, r, i] = t.split("-").map((e) => Number(e));
		if (!n || !r || !i) return null;
		let a = new Date(n, r - 1, i);
		return Number.isNaN(a.getTime()) || a.getFullYear() !== n || a.getMonth() !== r - 1 || a.getDate() !== i ? null : a;
	} catch {
		return null;
	}
}
function Tv(e) {
	try {
		let t = e.getFullYear(), n = e.getMonth() + 1, r = e.getDate();
		return `${t}-${Cv(n)}-${Cv(r)}`;
	} catch {
		return "";
	}
}
function Ev(e) {
	try {
		return `${e.getFullYear()}-${Cv(e.getMonth() + 1)}`;
	} catch {
		return "";
	}
}
function Dv(e) {
	try {
		return new Date(e.getFullYear(), e.getMonth(), 1);
	} catch {
		return /* @__PURE__ */ new Date();
	}
}
function Ov(e, t) {
	try {
		return new Date(e.getFullYear(), e.getMonth() + t, 1);
	} catch {
		return /* @__PURE__ */ new Date();
	}
}
function kv(e) {
	try {
		return new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate();
	} catch {
		return 31;
	}
}
function Av(e) {
	try {
		return (e.getDay() + 6) % 7;
	} catch {
		return 0;
	}
}
function jv(e, t) {
	if (e) try {
		let n = String(e.value || "");
		e.value = t || "", n !== e.value && e.dispatchEvent?.(new Event("change", { bubbles: !0 }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function Mv({ state: e, monthKey: t }) {
	try {
		let n = String(e?.scope || "output");
		if (n === "collection") return {
			ok: !0,
			days: {}
		};
		let r = String(e?.currentFolderRelativePath || "").trim(), i = n === "custom" && !e?.customRootId ? null : r || null, a = Ne({
			scope: n,
			customRootId: e?.customRootId || null,
			subfolder: i,
			month: t,
			kind: e?.kindFilter || null,
			hasWorkflow: e?.workflowOnly ? !0 : null,
			minRating: Number(e?.minRating || 0) || 0,
			minSizeMB: Number(e?.minSizeMB || 0) || 0,
			maxSizeMB: Number(e?.maxSizeMB || 0) || 0,
			minWidth: Number(e?.minWidth || 0) || 0,
			minHeight: Number(e?.minHeight || 0) || 0,
			maxWidth: Number(e?.maxWidth || 0) || 0,
			maxHeight: Number(e?.maxHeight || 0) || 0,
			workflowType: String(e?.workflowType || "").trim().toUpperCase() || null,
			dateRange: null,
			dateExact: null
		}), o = await I(a);
		return !o || !o.ok ? {
			ok: !1,
			error: o?.error || "Histogram error"
		} : {
			ok: !0,
			days: o?.data?.days && typeof o.data.days == "object" ? o.data.days : {}
		};
	} catch (e) {
		return {
			ok: !1,
			error: e?.message || "Histogram error"
		};
	}
}
function Nv({ container: e, hiddenInput: t, state: n, onRequestReloadGrid: r = null } = {}) {
	if (!e || !(e instanceof HTMLElement) || !t) return {
		dispose() {},
		refresh() {}
	};
	let i = document.createElement("div");
	i.className = "mjr-agenda-calendar";
	let a = document.createElement("div");
	a.className = "mjr-agenda-header";
	let o = document.createElement("button");
	o.type = "button", o.className = "mjr-btn mjr-agenda-nav", o.textContent = "<";
	let s = document.createElement("div");
	s.className = "mjr-agenda-month", s.textContent = "";
	let c = document.createElement("button");
	c.type = "button", c.className = "mjr-btn mjr-agenda-nav", c.textContent = ">", a.appendChild(o), a.appendChild(s), a.appendChild(c);
	let l = document.createElement("div");
	l.className = "mjr-agenda-grid";
	let u = document.createElement("div");
	u.className = "mjr-agenda-footer";
	let d = document.createElement("button");
	d.type = "button", d.className = "mjr-btn mjr-agenda-clear", d.textContent = L("action.clear", "Clear");
	let f = document.createElement("button");
	f.type = "button", f.className = "mjr-btn mjr-agenda-refresh", f.textContent = L("action.refresh", "Refresh"), u.appendChild(d), u.appendChild(f), i.appendChild(a), i.appendChild(l), i.appendChild(u), e.appendChild(i);
	let p = Dv(wv(t.value) || /* @__PURE__ */ new Date()), m = {}, h = 0, g = !1, _ = () => {
		if (g) return;
		let e = p.getFullYear(), n = p.getMonth();
		s.textContent = p.toLocaleString(void 0, {
			month: "long",
			year: "numeric"
		}), l.innerHTML = "";
		let r = [
			L("weekday.monShort", "Mon"),
			L("weekday.tueShort", "Tue"),
			L("weekday.wedShort", "Wed"),
			L("weekday.thuShort", "Thu"),
			L("weekday.friShort", "Fri"),
			L("weekday.satShort", "Sat"),
			L("weekday.sunShort", "Sun")
		];
		for (let e of r) {
			let t = document.createElement("div");
			t.className = "mjr-agenda-weekday", t.textContent = e, l.appendChild(t);
		}
		let i = Av(new Date(e, n, 1)), a = kv(p), o = wv(t.value), c = o ? Tv(o) : "";
		for (let e = 0; e < i; e++) {
			let e = document.createElement("div");
			e.className = "mjr-agenda-day mjr-agenda-day--blank", l.appendChild(e);
		}
		for (let r = 1; r <= a; r++) {
			let i = Tv(new Date(e, n, r)), a = Number(m?.[i] || 0) || 0, o = document.createElement("button");
			if (o.type = "button", o.className = "mjr-agenda-day", o.textContent = String(r), o.dataset.date = i, a > 0) {
				o.classList.add("mjr-agenda-day--has-assets");
				let e = L(a === 1 ? "tooltip.assetsDaySingular" : "tooltip.assetsDayPlural", a === 1 ? "{count} asset" : "{count} assets", { count: a });
				o.title = e;
				let t = document.createElement("span");
				t.className = "mjr-agenda-day-badge", t.textContent = a > 99 ? "99+" : String(a), t.setAttribute("aria-label", e), o.appendChild(t);
			} else o.title = L("tooltip.noAssetsDay", "No assets on this day");
			i === c && o.classList.add("mjr-agenda-day--selected"), o.addEventListener("click", () => {
				jv(t, String(t.value || "").trim() === i ? "" : i);
			}), l.appendChild(o);
		}
	}, v = async () => {
		if (g) return;
		let e = Ev(p);
		if (!e) return;
		h += 1;
		let t = h, r = await Mv({
			state: n,
			monthKey: e
		});
		g || t === h && (m = r.ok && r.days || {}, _());
	};
	return o.addEventListener("click", async () => {
		p = Ov(p, -1), await v();
	}), c.addEventListener("click", async () => {
		p = Ov(p, 1), await v();
	}), d.addEventListener("click", () => {
		jv(t, "");
		try {
			r?.();
		} catch (e) {
			console.debug?.(e);
		}
	}), f.addEventListener("click", async () => {
		await v();
	}), t.addEventListener("change", () => {
		let e = wv(t.value);
		if (e) {
			let t = Dv(e);
			(t.getFullYear() !== p.getFullYear() || t.getMonth() !== p.getMonth()) && (p = t);
		}
		_();
	}), _(), v(), {
		refresh: v,
		dispose() {
			g = !0;
			try {
				i.remove();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
// ui/features/panel/controllers/filtersController.ts
var Pv = (e) => {
	let t = String(e ?? "").trim();
	if (!t) return 0;
	let n = t.replace(",", "."), r = Number(n);
	return Number.isFinite(r) ? r : 0;
};
function Fv({ state: e, kindSelect: t, wfCheckbox: n, workflowTypeSelect: r, workflowIdInput: i, workflowModelInput: a, workflowRunsOnSelect: o, ratingSelect: s, minSizeInput: c, maxSizeInput: l, resolutionPresetSelect: u, minWidthInput: d, minHeightInput: f, maxWidthInput: p, maxHeightInput: m, dateRangeSelect: h, dateExactInput: g, reloadGrid: _, reconcileSelection: v = null, onFiltersChanged: y = null, lifecycleSignal: b = null }) {
	let { write: x } = bg(e, [
		"kindFilter",
		"workflowOnly",
		"minRating",
		"workflowType",
		"workflowId",
		"workflowModelFilter",
		"workflowRunsOnFilter",
		"minSizeMB",
		"maxSizeMB",
		"minWidth",
		"minHeight",
		"maxWidth",
		"maxHeight",
		"dateRangeFilter",
		"dateExactFilter"
	]), S = null, C = () => {
		S && clearTimeout(S), S = setTimeout(() => {
			S = null;
			try {
				v?.();
			} catch (e) {
				console.debug?.(e);
			}
			_().catch(() => {});
		}, 250);
	}, w = [];
	w.push(() => {
		S &&= (clearTimeout(S), null);
	});
	let T = (e, t, n, r) => {
		if (e?.addEventListener && typeof n == "function") {
			try {
				e.addEventListener(t, n, r);
			} catch {
				try {
					e.addEventListener(t, n);
				} catch {
					return;
				}
			}
			w.push(() => {
				try {
					e.removeEventListener(t, n, r);
				} catch {
					try {
						e.removeEventListener(t, n);
					} catch (e) {
						console.debug?.(e);
					}
				}
			});
		}
	};
	T(t, "change", () => {
		x("kindFilter", t.value || "");
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), T(n, "change", () => {
		x("workflowOnly", !!n.checked);
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), T(s, "change", () => {
		x("minRating", Number(s.value || 0) || 0);
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), r && T(r, "change", () => {
		x("workflowType", String(r.value || "").trim().toUpperCase());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), i && T(i, "change", () => {
		x("workflowId", String(i.value || "").trim());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), a && T(a, "change", () => {
		x("workflowModelFilter", String(a.value || "").trim());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), o && T(o, "change", () => {
		x("workflowRunsOnFilter", String(o.value || "").trim().toLowerCase());
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0);
	let E = () => {
		let e = Pv(c?.value || 0), t = Pv(l?.value || 0), n = Number.isFinite(e) && e > 0 ? e : 0, r = Number.isFinite(t) && t > 0 ? t : 0;
		r > 0 && n > 0 && r < n && (r = n, l && (l.value = String(r))), x("minSizeMB", n), x("maxSizeMB", r);
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	};
	T(c, "change", E, b ? { signal: b } : void 0), T(l, "change", E, b ? { signal: b } : void 0);
	let D = () => {
		let e = Pv(d?.value || 0), t = Pv(f?.value || 0), n = Pv(p?.value || 0), r = Pv(m?.value || 0), i = Number.isFinite(e) && e > 0 ? Math.round(e) : 0, a = Number.isFinite(t) && t > 0 ? Math.round(t) : 0, o = Number.isFinite(n) && n > 0 ? Math.round(n) : 0, s = Number.isFinite(r) && r > 0 ? Math.round(r) : 0;
		o > 0 && i > 0 && o < i && (o = i, p && (p.value = String(o))), s > 0 && a > 0 && s < a && (s = a, m && (m.value = String(s))), x("minWidth", i), x("minHeight", a), x("maxWidth", o), x("maxHeight", s);
		try {
			u && (u.value = {
				"1280x720": "hd",
				"1920x1080": "fhd",
				"2560x1440": "qhd",
				"3840x2160": "uhd"
			}[`${i}x${a}`] || "");
		} catch (e) {
			console.debug?.(e);
		}
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	};
	if (T(d, "change", D, b ? { signal: b } : void 0), T(f, "change", D, b ? { signal: b } : void 0), T(p, "change", D, b ? { signal: b } : void 0), T(m, "change", D, b ? { signal: b } : void 0), u && T(u, "change", () => {
		let e = {
			hd: [1280, 720],
			fhd: [1920, 1080],
			qhd: [2560, 1440],
			uhd: [3840, 2160]
		}[String(u.value || "")] || [0, 0], t = Number(e[0] || 0), n = Number(e[1] || 0);
		x("minWidth", t), x("minHeight", n), x("maxWidth", 0), x("maxHeight", 0), d && (d.value = t > 0 ? String(t) : ""), f && (f.value = n > 0 ? String(n) : ""), p && (p.value = ""), m && (m.value = "");
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), h && T(h, "change", () => {
		x("dateRangeFilter", h.value || ""), e.dateRangeFilter && e.dateExactFilter && (x("dateExactFilter", ""), g && (g.value = ""));
		try {
			y?.();
		} catch (e) {
			console.debug?.(e);
		}
		C();
	}, b ? { signal: b } : void 0), g) {
		let t = (e) => {
			g.classList.toggle("mjr-agenda-filled", e === "filled"), g.classList.toggle("mjr-agenda-empty", e === "empty");
		};
		T(g, "change", () => {
			x("dateExactFilter", g.value ? String(g.value) : ""), e.dateExactFilter && e.dateRangeFilter && (x("dateRangeFilter", ""), h && (h.value = "")), e.dateExactFilter || t("");
			try {
				y?.();
			} catch (e) {
				console.debug?.(e);
			}
			C();
		}, b ? { signal: b } : void 0);
		let n = (e) => {
			if (!e?.detail) return;
			let { date: n, hasResults: r } = e.detail;
			g.value ? n === g.value && t(r ? "filled" : "empty") : t("");
		};
		try {
			let e = b ? {
				passive: !0,
				signal: b
			} : { passive: !0 }, t = typeof window < "u" ? window : null;
			t?.addEventListener?.("MJR:AgendaStatus", n, e), w.push(() => {
				try {
					t?.removeEventListener?.("MJR:AgendaStatus", n, e);
				} catch (e) {
					console.debug?.(e);
				}
			});
		} catch (e) {
			console.debug?.(e);
		}
	}
	return () => {
		for (let e of w.splice(0)) try {
			e();
		} catch (e) {
			console.debug?.(e);
		}
	};
}
// ui/features/panel/panelFiltersInit.ts
function Iv({ state: e, hasVueHeaderSection: t, kindSelect: n, wfCheckbox: r, workflowTypeSelect: i, workflowIdInput: a, workflowModelInput: o, workflowRunsOnSelect: s, ratingSelect: c, minSizeInput: l, maxSizeInput: u, resolutionPresetSelect: d, minWidthInput: f, minHeightInput: p, maxWidthInput: m, maxHeightInput: h, dateRangeSelect: g, dateExactInput: _, agendaContainer: v, gridController: y, reconcileVisibleSelection: b, exitSimilarViewIfActive: x, notifyContextChanged: S, panelLifecycleAC: C, popovers: w = null, filterPopover: T = null }) {
	let E = null;
	try {
		try {
			n.value = e.kindFilter || "", r.checked = !!e.workflowOnly, i.value = String(e.workflowType || "").trim().toUpperCase(), a && (a.value = String(e.workflowId || "").trim()), o && (o.value = String(e.workflowModelFilter || "").trim()), s && (s.value = String(e.workflowRunsOnFilter || "").trim().toLowerCase()), c.value = String(Number(e.minRating || 0) || 0), l.value = Number(e.minSizeMB || 0) > 0 ? String(e.minSizeMB) : "", u.value = Number(e.maxSizeMB || 0) > 0 ? String(e.maxSizeMB) : "", f.value = Number(e.minWidth || 0) > 0 ? String(e.minWidth) : "", p.value = Number(e.minHeight || 0) > 0 ? String(e.minHeight) : "", m.value = Number(e.maxWidth || 0) > 0 ? String(e.maxWidth) : "", h.value = Number(e.maxHeight || 0) > 0 ? String(e.maxHeight) : "";
			let t = Number(e.minWidth || 0) || 0, v = Number(e.minHeight || 0) || 0;
			d.value = t >= 3840 && v >= 2160 ? "uhd" : t >= 2560 && v >= 1440 ? "qhd" : t >= 1920 && v >= 1080 ? "fhd" : t >= 1280 && v >= 720 ? "hd" : "", g.value = e.dateRangeFilter || "", _.value = e.dateExactFilter || "";
		} catch (e) {
			console.debug?.(e);
		}
		E = Nv({
			container: v,
			hiddenInput: _,
			state: e,
			onRequestReloadGrid: () => y.reloadGrid()
		});
	} catch (e) {
		console.debug?.(e);
	}
	let D = () => {};
	if (t) {
		let e = null, t = () => {
			try {
				if (C?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			x({ reload: !1 });
			try {
				E?.refresh?.();
			} catch (e) {
				console.debug?.(e);
			}
			S(), e && clearTimeout(e), e = setTimeout(() => {
				e = null;
				try {
					b();
				} catch (e) {
					console.debug?.(e);
				}
				y.reloadGrid().catch(() => {});
			}, 250);
		};
		try {
			window.addEventListener("mjr:filters-changed", t, { signal: C?.signal });
		} catch (e) {
			console.debug?.(e);
		}
		D = () => {
			e &&= (clearTimeout(e), null);
		};
	} else D = Fv({
		state: e,
		kindSelect: n,
		wfCheckbox: r,
		workflowTypeSelect: i,
		workflowIdInput: a,
		workflowModelInput: o,
		workflowRunsOnSelect: s,
		ratingSelect: c,
		minSizeInput: l,
		maxSizeInput: u,
		resolutionPresetSelect: d,
		minWidthInput: f,
		minHeightInput: p,
		maxWidthInput: m,
		maxHeightInput: h,
		dateRangeSelect: g,
		dateExactInput: _,
		reloadGrid: y.reloadGrid,
		reconcileSelection: b,
		lifecycleSignal: C?.signal || null,
		onFiltersChanged: () => {
			x({ reload: !1 });
			try {
				E?.refresh?.();
			} catch (e) {
				console.debug?.(e);
			}
			S();
		}
	});
	return {
		agendaCalendar: E,
		disposeFilters: D
	};
}
// ui/features/panel/panelContextMenuExtraActions.ts
function Lv({ state: e, scopeController: n, browserNav: r, gridController: i, getDuplicatesAlert: a, refreshDuplicateAlerts: o }) {
	return {
		clearSimilarScope: async () => {
			try {
				await n?.clearSimilarScope?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		clearTransientContext: async () => {
			try {
				e.viewScope = "", e.similarResults = [], e.similarTitle = "", e.similarSourceAssetId = "";
			} catch (e) {
				console.debug?.(e);
			}
		},
		resetBrowserHistory: () => {
			try {
				r?.resetHistory?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		onDuplicateAlertClick: async (e) => {
			let n = (e || a() || {}).firstGroup;
			if (n && Array.isArray(n.assets) && n.assets.length >= 2) {
				let e = n.assets[0] || {}, t = n.assets.slice(1).map((e) => Number(e?.id || 0)).filter((e) => e > 0);
				if (t.length) {
					if (await Tt(L("dialog.mergeDuplicateTags", "Exact duplicates detected ({count}). Merge tags into \"{target}\"?", {
						count: n.assets.length,
						target: e?.filename || e?.id
					}))) {
						let n = await Ye(Number(e?.id || 0), t);
						n?.ok ? A(L("toast.tagsMerged", "Tags merged"), "success", 2200) : A(L("toast.tagMergeFailed", "Tag merge failed: {error}", { error: n?.error || "error" }), "warning", 3500);
					}
					if (await Tt(L("dialog.deleteExactDuplicates", "Delete {count} exact duplicate(s)?", { count: t.length }))) {
						let e = await l(t);
						e?.ok ? (A(L("toast.duplicatesDeleted", "Duplicates deleted"), "success", 2200), await i.reloadGrid()) : A(L("toast.deleteFailed", "Delete failed: {error}", { error: e?.error || "error" }), "warning", 3500);
					}
					await o();
					return;
				}
			}
			if (!await Tt(L("dialog.startDuplicateAnalysis", "Start duplicate analysis in background?"))) return;
			let r = await t(500);
			r?.ok ? A(L("toast.dupAnalysisStarted", "Duplicate analysis started"), "info", 2200) : A(L("toast.analysisNotStarted", "Analysis not started: {error}", { error: r?.error || "error" }), "warning", 3500), await o();
		}
	};
}
// ui/features/panel/panelRuntime.ts
async function Rv(e, { useComfyThemeUI: t = !0, external: n = {} } = {}) {
	return zv(e, {
		useComfyThemeUI: t,
		external: n
	});
}
async function zv(e, { useComfyThemeUI: t = !0, external: r = {} } = {}) {
	Wm("panelRender"), qm("panelRender");
	let i = typeof AbortController < "u" ? new AbortController() : null, { popovers: a, hostWrapper: o, hostWrapperPrevStyle: s } = pv(e, { useComfyThemeUI: t }), c = yg();
	if (!c) throw Error("[Majoor] mountAssetsManagerPanelRuntime requires an active Pinia panel store");
	for (let e of [
		"statusSection",
		"statusDot",
		"statusText",
		"capabilitiesSection",
		"headerSection",
		"summaryBar",
		"updateSummaryBar",
		"folderBreadcrumb",
		"browseSection",
		"gridWrapper",
		"gridContainer",
		"sidebar"
	]) if (!r?.[e]) throw Error(`[Majoor] mountAssetsManagerPanelRuntime now requires external.${e}`);
	let l = bg(null, [
		"searchQuery",
		"scrollTop",
		"scope",
		"customRootId",
		"customRootLabel",
		"currentFolderRelativePath",
		"sort",
		"lastGridCount",
		"lastGridTotal",
		"activeAssetId",
		"selectedAssetIds",
		"sidebarOpen",
		"collectionId",
		"collectionName",
		"viewScope",
		"similarResults",
		"similarTitle",
		"similarSourceAssetId"
	]);
	c.viewScope = String(c.viewScope || "").trim().toLowerCase() === "similar" ? "similar" : "", c.similarResults = Array.isArray(c.similarResults) ? c.similarResults : [], c.similarTitle = String(c.similarTitle || ""), c.similarSourceAssetId = String(c.similarSourceAssetId || "");
	let u = (e, t = "") => l.read(e, c?.[e] ?? t), d = (e, t) => l.write(e, t), f = () => {
		let e = u("selectedAssetIds", []);
		return Array.isArray(e) ? e.map(String).filter(Boolean) : [];
	}, p = () => String(u("activeAssetId", "") || "").trim(), m = () => !!u("sidebarOpen", !1), { header: h, tabButtons: g, customMenuBtn: _, filterBtn: v, sortBtn: y, collectionsBtn: b, pinnedFoldersBtn: x, messageBtn: S, settingsBtn: C, customPopover: w, customSelect: T, customAddBtn: E, customRemoveBtn: D, filterPopover: O, kindSelect: k, wfCheckbox: j, workflowTypeSelect: M, workflowIdInput: N, workflowModelInput: ee, workflowRunsOnSelect: P, ratingSelect: F, minSizeInput: te, maxSizeInput: ne, resolutionPresetSelect: re, minWidthInput: ie, minHeightInput: ae, maxWidthInput: oe, maxHeightInput: se, dateRangeSelect: ce, dateExactInput: le, agendaContainer: ue, sortPopover: de, sortMenu: fe, collectionsPopover: pe, pinnedFoldersPopover: me, pinnedFoldersController: he, pinnedFoldersMenu: ge, messagePopoverTitle: _e, messagePopover: ve, messageTabBtn: ye, messageTabBadge: be, historyTabBtn: xe, historyTabBadge: Se, historyTabCount: Ce, historyPanel: we, shortcutsTabBtn: Te, messageList: Ee, shortcutsPanel: De, markReadBtn: Oe, searchSection: ke, searchInputEl: Ae, similarBtn: je, similarPopover: Me, similarFindBtn: Ne, similarDuplicatesBtn: Pe, similarSameNodeBtn: Fe, similarSameWorkflowBtn: Ie, setSemanticEnabled: Le, _headerDispose: Re } = r.headerSection, ze = !!r?.headerSection?.isVueHeader;
	l.read("searchQuery", "") && (Ae.value = l.read("searchQuery", "")), Ae.addEventListener("input", (e) => {
		l.write("searchQuery", e.target.value);
	}, { signal: i?.signal });
	let Be = r.summaryBar, Ve = r.updateSummaryBar, He = r.folderBreadcrumb, Ue = r.folderBreadcrumbController || null, We = r.statusSection, Ge = r.statusDot, Ke = r.statusText, qe = r.capabilitiesSection, Je = r.browseSection, Ye = r.gridWrapper, Xe = r.sidebar;
	jt();
	let Ze = document.createElement("div");
	Ze.classList.add("mjr-am-content");
	let z = null, Qe = null;
	e.tabIndex = -1;
	let $e = null, et = 0, tt = () => {
		try {
			et = Date.now();
		} catch {
			et = 0;
		}
	}, nt = typeof r?.bindGridHostState == "function" && typeof r?.restoreGridUiState == "function", rt = !nt;
	Ye.addEventListener("scroll", () => {
		tt(), rt && ($e && clearTimeout($e), $e = setTimeout(() => {
			try {
				l.write("scrollTop", Ye.scrollTop);
			} catch (e) {
				console.debug?.(e);
			}
		}, 100));
	}, {
		passive: !0,
		signal: i?.signal
	}), z = r.gridContainer, z.parentElement !== Ye && Ye.appendChild(z), pt(z);
	try {
		z.dataset.mjrScope = String(u("scope", c.scope || "output") || "output");
	} catch (e) {
		console.debug?.(e);
	}
	let at = [], st = (e) => {
		typeof e == "function" && at.push(e);
	};
	z._mjrSummaryBarDispose = () => {
		for (let e of at.splice(0)) try {
			e();
		} catch (e) {
			console.debug?.(e);
		}
	};
	try {
		let e = () => {
			try {
				Ve?.({
					state: c,
					gridContainer: z
				});
			} catch (e) {
				console.debug?.(e);
			}
		};
		z.addEventListener("mjr:grid-stats", e, { signal: i?.signal }), st(() => {
			try {
				z.removeEventListener("mjr:grid-stats", e);
			} catch (e) {
				console.debug?.(e);
			}
		});
	} catch (e) {
		console.debug?.(e);
	}
	let B = r.loadAssets ?? fi, ct = r.loadAssetsFromList ?? pi, ut = r.prepareGridForScopeSwitch ?? mi, dt = r.disposeGrid ?? hi, ft = r.refreshGrid ?? gi, mt = r.captureAnchor ?? _i, ht = r.restoreAnchor ?? vi, vt = r.hydrateGridFromSnapshot ?? di;
	if (typeof r?.onGridContainerReady == "function") try {
		r.onGridContainerReady(z, { getState: () => c });
	} catch (e) {
		console.debug?.(e);
	}
	else e._mjrGridContextMenuUnbind = So({
		gridContainer: z,
		getState: () => c
	});
	let yt = L("search.findSimilar", "Find Similar"), bt = L("search.similarDisabled", "AI features are disabled in settings"), { applyWatcherForScope: xt, isAiEnabled: St } = mv({
		container: e,
		state: c,
		sidebar: Xe,
		browseSection: Je,
		gridWrapper: Ye,
		similarBtn: je,
		setSemanticEnabled: Le,
		similarEnabledTitle: yt,
		similarDisabledTitle: bt,
		refreshGridFn: ft,
		isSidebarOpen: m,
		readActiveAssetId: p,
		getSidebarController: () => Qe,
		panelLifecycleAC: i
	});
	Ze.appendChild(We), Ze.appendChild(ke), Ze.appendChild(He), Ze.appendChild(Be), Ze.appendChild(Je), e.appendChild(h);
	try {
		e._mjrVersionUpdateCleanup?.();
	} catch (e) {
		console.debug?.(e);
	}
	e._mjrVersionUpdateCleanup = Re || h._mjrVersionUpdateCleanup, e.appendChild(Ze);
	let Ct = () => S_(Ae), wt = C_({
		gridContainer: z,
		loadAssets: B,
		loadAssetsFromList: ct,
		getCollectionAssets: ot,
		disposeGrid: dt,
		getQuery: Ct,
		searchInputEl: Ae,
		state: c
	}), Et = null, Ot = null, kt = null, At = null, Mt = null, Nt = null, Pt = null, Ft = null, It = null, Lt = !1, zt = (e) => !!e && String(e?.style?.display || "").toLowerCase() === "block", Bt = () => {
		let e = [
			[v, O],
			[y, de],
			[b, pe],
			[x, me],
			[S, ve],
			[je, Me]
		];
		for (let [t, n] of e) try {
			t?.classList?.toggle?.("mjr-popover-open", zt(n)), t?.setAttribute?.("aria-expanded", zt(n) ? "true" : "false");
		} catch (e) {
			console.debug?.(e);
		}
		try {
			C?.classList?.toggle?.("mjr-popover-open", Lt), C?.setAttribute?.("aria-expanded", Lt ? "true" : "false");
		} catch (e) {
			console.debug?.(e);
		}
	}, Vt = () => {
		try {
			Ot?.update?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Nt?.renderBreadcrumb?.();
		} catch (e) {
			console.debug?.(e);
		}
		Bt();
	};
	nt || (Ft = lv({
		gridContainer: z,
		readSelectedAssetIds: f,
		readActiveAssetId: () => p(),
		writeSelectedAssetIds: (e) => d("selectedAssetIds", e),
		writeActiveAssetId: (e) => d("activeAssetId", e),
		onSelectionChanged: () => {
			tt(), Vt();
		},
		lifecycleSignal: i?.signal || null
	})), Nt = w_({
		state: c,
		gridContainer: z,
		folderBreadcrumb: He,
		folderBreadcrumbController: Ue,
		customSelect: T,
		reloadGrid: () => wt.reloadGrid(),
		clearSelection: () => {
			try {
				z?._mjrSetSelection?.([], "");
			} catch (e) {
				console.debug?.(e);
			}
		},
		onContextChanged: () => {
			try {
				Ot?.update?.();
			} catch (e) {
				console.debug?.(e);
			}
		},
		lifecycleSignal: i?.signal || null
	});
	try {
		Pt = Nt.bindGridFolderNavigation();
	} catch (e) {
		console.debug?.(e);
	}
	let Ht = async () => {
		let e = String(u("scope", c.scope || "output") || "output").toLowerCase(), t = String(u("customRootId", c.customRootId || "") || "").trim();
		if (e === "custom" && !t) kt = null, Vt();
		else try {
			let r = await n({
				scope: e,
				customRootId: t,
				maxGroups: 4,
				maxPairs: 4
			}, { signal: i?.signal });
			if (!r?.ok) return;
			let a = r.data || {};
			kt = {
				exactCount: Array.isArray(a.exact_groups) ? a.exact_groups.length : 0,
				similarCount: Array.isArray(a.similar_pairs) ? a.similar_pairs.length : 0,
				firstGroup: Array.isArray(a.exact_groups) ? a.exact_groups[0] : null,
				firstPair: Array.isArray(a.similar_pairs) ? a.similar_pairs[0] : null
			}, Vt();
		} catch (e) {
			console.debug?.(e);
		}
	}, Ut = null;
	hv({
		gridContainer: z,
		panelLifecycleAC: i,
		requestQueuedReload: () => {
			try {
				Ut && clearTimeout(Ut);
			} catch (e) {
				console.debug?.(e);
			}
			Ut = setTimeout(() => {
				Ut = null, nn().catch((e) => {
					try {
						console.warn("[Majoor] queuedReload failed", e);
					} catch (e) {
						console.debug?.(e);
					}
				});
			}, 120);
		},
		notifyContextChanged: Vt,
		markUserInteraction: tt,
		writePanelValue: d,
		popovers: a,
		collectionsPopover: pe,
		gridController: wt,
		registerSummaryDispose: st
	});
	let Wt = V_({
		state: c,
		customSelect: T,
		customRemoveBtn: D,
		comfyConfirm: Tt,
		comfyPrompt: Dt,
		comfyToast: A,
		get: I,
		post: it,
		ENDPOINTS: R,
		reloadGrid: wt.reloadGrid,
		onRootChanged: async () => {
			try {
				Nt?.resetHistory?.();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await xt(c.scope);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await Ht();
			} catch (e) {
				console.debug?.(e);
			}
		}
	}), Gt = Wt.bind({
		customAddBtn: E,
		customRemoveBtn: D
	});
	try {
		window.addEventListener("mjr:add-indexed-folders", () => {
			Wt.openAddDialog().catch((e) => console.debug?.(e));
		}, { signal: i?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.addEventListener("mjr:custom-roots-changed", async (e) => {
			let t = String(e?.detail?.preferredId || "").trim() || null;
			await Wt.refreshCustomRoots(t);
		}, { signal: i?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	let Kt = () => {
		try {
			let e = z?._mjrGetAssets, t = z?._mjrSetSelection;
			if (typeof e != "function" || typeof t != "function") return;
			let n = (Array.isArray(e()) ? e() : []).map((e) => String(e?.id ?? "").trim()).filter(Boolean), r = f(), i = r.filter((e) => n.includes(e)), a = r.length - i.length;
			if (a <= 0) return;
			let o = p();
			t(i, i.includes(o) ? o : i[0] || ""), A(L("toast.selectionPruned", "{count} items deselected - not visible in current view", { count: a }), "info", 2600, { noHistory: !0 });
		} catch (e) {
			console.debug?.(e);
		}
	};
	Et = T_({
		state: c,
		tabButtons: g,
		customMenuBtn: _,
		customPopover: w,
		popovers: a,
		refreshCustomRoots: Wt.refreshCustomRoots,
		reloadGrid: wt.reloadGrid,
		reconcileSelection: Kt,
		onChanged: () => {
			try {
				z && (z.dataset.mjrScope = String(u("scope", c.scope || "output") || "output"));
			} catch (e) {
				console.debug?.(e);
			}
			Vt();
		},
		onScopeChanged: async () => {
			try {
				await xt(String(u("scope", c.scope || "output") || "output"));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await Ht();
			} catch (e) {
				console.debug?.(e);
			}
		},
		onBeforeReload: async () => {
			try {
				z.dataset.mjrScope = u("scope", "output"), z.dataset.mjrCustomRootId = u("customRootId", "") || "", z.dataset.mjrSubfolder = u("currentFolderRelativePath", "") || "", z.dataset.mjrCollectionId = u("collectionId", "") || "", z.dataset.mjrViewScope = u("viewScope", "") || "";
			} catch (e) {
				console.debug?.(e);
			}
			try {
				ut(z);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				await Ih(Ge, Ke, qe, {
					scope: u("scope", c.scope || "output"),
					customRootId: u("customRootId", c.customRootId || "")
				}, null, { signal: i?.signal || null });
			} catch (e) {
				console.debug?.(e);
			}
		}
	});
	let qt = async ({ reload: e = !1 } = {}) => {
		try {
			if (String(u("viewScope", c.viewScope || "") || "").trim().toLowerCase() !== "similar") return;
			await Et?.clearSimilarScope?.({ reload: e });
		} catch (e) {
			console.debug?.(e);
		}
	};
	Object.values(g).forEach((e) => {
		e.addEventListener("click", () => Et.setScope(e.dataset.scope), { signal: i?.signal });
	}), y_({
		messageBtn: S,
		messagePopover: ve,
		title: _e,
		messageList: Ee,
		historyTabBtn: xe,
		historyTabBadge: Se,
		historyTabCount: Ce,
		historyPanel: we,
		shortcutsPanel: De,
		messageTabBtn: ye,
		messageTabBadge: be,
		shortcutsTabBtn: Te,
		markReadBtn: Oe,
		popovers: a,
		signal: i?.signal,
		onBeforeToggle: () => {
			a.close(w), a.close(O), a.close(de), a.close(pe), a.close(me);
		}
	}), a.setDismissWhitelist([
		w,
		O,
		de,
		pe,
		me,
		ve,
		Me,
		_,
		v,
		y,
		b,
		x,
		S,
		je
	]), a.setOnVisibilityChanged?.(() => Bt());
	try {
		window.addEventListener(Rt, (e) => {
			Lt = !!e?.detail?.open, Bt();
		}, { signal: i?.signal });
	} catch (e) {
		console.debug?.(e);
	}
	Bt(), _.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(O), a.close(de), a.close(pe), a.close(ve), a.close(Me), a.toggle(w, _);
	}, { signal: i?.signal }), v.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(w), a.close(de), a.close(pe), a.close(ve), a.close(Me), a.toggle(O, v);
	}, { signal: i?.signal }), b.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(w), a.close(O), a.close(de), a.close(ve), a.close(Me), a.toggle(pe, b);
	}, { signal: i?.signal });
	let Jt = ze ? null : H_({
		state: c,
		sortBtn: y,
		sortMenu: fe,
		sortPopover: de,
		popovers: a,
		reloadGrid: wt.reloadGrid,
		onChanged: () => Vt()
	});
	Jt ? Jt.bind({ onBeforeToggle: () => {
		a.close(w), a.close(O), a.close(pe), a.close(ve), a.close(Me);
	} }) : y.addEventListener("click", (e) => {
		e.stopPropagation(), a.close(w), a.close(O), a.close(pe), a.close(ve), a.close(Me), a.toggle(de, y);
	}, { signal: i?.signal }), xv({
		similarBtn: je,
		similarPopover: Me,
		similarFindBtn: Ne,
		similarDuplicatesBtn: Pe,
		similarSameNodeBtn: Fe,
		similarSameWorkflowBtn: Ie,
		gridContainer: z,
		state: c,
		panelLifecycleAC: i,
		isAiEnabled: St,
		similarDisabledTitle: bt,
		readActiveAssetId: p,
		readSelectedAssetIds: f,
		readPanelValue: u,
		writePanelValue: d,
		scopeController: Et,
		closePopovers: () => {
			a.close(w), a.close(O), a.close(de), a.close(pe), a.close(ve), a.close(Me);
		},
		closePeerPopovers: () => {
			a.close(w), a.close(O), a.close(de), a.close(pe), a.close(ve), a.close(me);
		},
		popovers: a,
		workflowIdInput: N,
		reloadGrid: () => wt.reloadGrid(),
		getDuplicatesAlert: () => kt
	}), Sv({
		pinnedFoldersBtn: x,
		pinnedFoldersController: he,
		pinnedFoldersMenu: ge,
		pinnedFoldersPopover: me,
		popovers: a,
		closeOtherPopovers: () => {
			a.close(w), a.close(O), a.close(de), a.close(pe), a.close(ve), a.close(Me);
		},
		state: c,
		gridContainer: z,
		customSelect: T,
		scopeController: Et,
		customRootsController: Wt,
		gridController: wt,
		applyWatcherForScope: xt,
		refreshDuplicateAlerts: Ht,
		notifyContextChanged: Vt,
		panelLifecycleAC: i
	});
	let { agendaCalendar: Yt, disposeFilters: Xt } = Iv({
		state: c,
		hasVueHeaderSection: ze,
		kindSelect: k,
		wfCheckbox: j,
		workflowTypeSelect: M,
		workflowIdInput: N,
		workflowModelInput: ee,
		workflowRunsOnSelect: P,
		ratingSelect: F,
		minSizeInput: te,
		maxSizeInput: ne,
		resolutionPresetSelect: re,
		minWidthInput: ie,
		minHeightInput: ae,
		maxWidthInput: oe,
		maxHeightInput: se,
		dateRangeSelect: ce,
		dateExactInput: le,
		agendaContainer: ue,
		gridController: wt,
		reconcileVisibleSelection: Kt,
		exitSimilarViewIfActive: qt,
		notifyContextChanged: Vt,
		panelLifecycleAC: i,
		popovers: a,
		filterPopover: O
	}), Zt = Lv({
		state: c,
		scopeController: Et,
		browserNav: Nt,
		gridController: wt,
		getDuplicatesAlert: () => kt,
		refreshDuplicateAlerts: Ht
	});
	try {
		Ot = O_({
			state: c,
			gridContainer: z,
			filterBtn: v,
			sortBtn: y,
			collectionsBtn: b,
			searchInputEl: Ae,
			kindSelect: k,
			wfCheckbox: j,
			workflowTypeSelect: M,
			workflowIdInput: N,
			workflowModelInput: ee,
			workflowRunsOnSelect: P,
			ratingSelect: F,
			minSizeInput: te,
			maxSizeInput: ne,
			minWidthInput: ie,
			minHeightInput: ae,
			maxWidthInput: oe,
			maxHeightInput: se,
			resolutionPresetSelect: re,
			dateRangeSelect: ce,
			dateExactInput: le,
			scopeController: Et,
			sortController: Jt,
			updateSummaryBar: Ve,
			reloadGrid: () => wt.reloadGrid(),
			getExtraContext: () => ({ duplicatesAlert: kt }),
			extraActions: Zt
		});
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (Vt(), nt) st(r.bindGridHostState({
			onContextChanged: Vt,
			markUserInteraction: tt
		}));
		else {
			let e = () => Vt();
			z.addEventListener("mjr:grid-stats", e, { signal: i?.signal }), window.addEventListener?.("mjr-settings-changed", e, { signal: i?.signal });
			let t = null, n = null, r = () => {
				n && clearTimeout(n), n = setTimeout(() => {
					n = null, t && cancelAnimationFrame(t), t = requestAnimationFrame(() => {
						t = null, Vt();
					});
				}, 250);
			}, a = new MutationObserver(() => r());
			a.observe(z, { childList: !0 }), z._mjrSummaryBarObserver = a, st(() => {
				try {
					z.removeEventListener("mjr:grid-stats", e);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					window.removeEventListener?.("mjr-settings-changed", e);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					n && clearTimeout(n);
				} catch (e) {
					console.debug?.(e);
				}
				try {
					a.disconnect();
				} catch (e) {
					console.debug?.(e);
				}
			});
		}
	} catch (e) {
		console.debug?.(e);
	}
	Qe = ov({
		gridContainer: z,
		sidebar: Xe,
		createRatingBadge: hn,
		createTagsBadge: sn,
		showAssetInSidebar: og,
		closeSidebar: sg,
		state: c
	});
	let Qt = {
		gridController: wt,
		captureAnchor: mt,
		restoreAnchor: ht,
		restoreGridUiState: nt ? (e) => r.restoreGridUiState(e, { onRestoreSidebar: () => {
			try {
				Qe?.toggleDetails?.();
			} catch (e) {
				console.debug?.(e);
			}
		} }) : null,
		readScrollTop: () => l.read("scrollTop", c.scrollTop || 0),
		restoreSelectionState: ({ scrollTop: e } = {}) => {
			Ft?.restoreSelectionState?.({ scrollTop: e });
		},
		readActiveAssetId: p,
		isSidebarOpen: m,
		toggleSidebarDetails: () => {
			Qe?.toggleDetails?.();
		},
		getQuery: Ct,
		getScope: () => l.read("scope", c.scope),
		loadAssets: B,
		lifecycleSignal: i?.signal || null
	};
	It = typeof r?.initAssetsQueryController == "function" ? r.initAssetsQueryController(Qt) : fv({
		gridContainer: z,
		gridWrapper: Ye,
		...Qt
	});
	let $t = sv({
		onTriggerScan: (e) => {
			Oh(Ge, Ke, qe, e || {});
		},
		onToggleDetails: () => {
			Qe?.toggleDetails?.();
		},
		onToggleFloatingViewer: () => {
			try {
				window.dispatchEvent(new Event(V.MFV_TOGGLE));
			} catch (e) {
				console.debug?.(e);
			}
		},
		onFocusSearch: () => {
			try {
				Ae?.focus?.();
				let e = Ae?.value?.length || 0;
				Ae?.setSelectionRange?.(e, e);
			} catch (e) {
				console.debug?.(e);
			}
		},
		onClearSearch: () => {
			try {
				if (!Ae) return;
				d("searchQuery", ""), Ae.value = "", Ae.dispatchEvent?.(new Event("input", { bubbles: !0 }));
			} catch (e) {
				console.debug?.(e);
			}
		},
		getScanContext: () => ({
			scope: l.read("scope", c.scope),
			customRootId: l.read("customRootId", c.customRootId)
		})
	}), en = ko({
		gridContainer: z,
		createRatingBadge: hn
	}), tn = null;
	if (e._eventCleanup) try {
		e._eventCleanup();
	} catch (e) {
		console.debug?.(e);
	}
	$t.bind(Ze), en.bind(), lt("grid");
	try {
		e._mjrHotkeys = $t, e._mjrRatingHotkeys = en, e._mjrSidebarController = Qe;
	} catch (e) {
		console.debug?.(e);
	}
	e._eventCleanup = () => {
		try {
			i?.abort?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			We?._mjrStatusPollDispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrVersionUpdateCleanup?.();
		} catch (e) {
			console.debug?.(e);
		}
		e._mjrVersionUpdateCleanup = null;
		try {
			$e && clearTimeout($e), $e = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			$t.dispose();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			en.dispose();
		} catch (e) {
			console.debug?.(e);
		}
		gt().scope === "grid" && lt(null);
		try {
			Yt?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Xt?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			tn?.();
		} catch (e) {
			console.debug?.(e);
		}
		tn = null;
		try {
			Xe?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Qe?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			At && clearInterval(At), At = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Mt && clearTimeout(Mt), Mt = null;
		} catch (e) {
			console.debug?.(e);
		}
		try {
			It?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		It = null;
		try {
			Ft?.dispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		Ft = null;
		try {
			z?._mjrSummaryBarDispose?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			z?._mjrSummaryBarObserver?.disconnect?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			z?._mjrGridContextMenuUnbind?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Gt?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			Pt?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			z && dt(z);
		} catch (e) {
			console.debug?.(e);
		}
		_t(z), z = null;
		try {
			a.dispose();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e._mjrPopoverManager === a && (e._mjrPopoverManager = null);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			o && s && (o.style.height = s.height, o.style.minHeight = s.minHeight, o.style.width = s.width);
		} catch (e) {
			console.debug?.(e);
		}
	};
	let nn = async () => {
		await It?.queuedReload?.();
	};
	Kh(Ge, Ke, We, qe, It?.createCountersUpdateHandler?.({
		state: c,
		getStableQuery: () => String(z?.dataset?.mjrQuery || "*").trim() || "*",
		getRecentUserInteractionAt: () => Number(et || 0)
	}) ?? (async () => {
		await nn();
	}), () => ({
		scope: l.read("scope", c.scope),
		customRootId: l.read("customRootId", c.customRootId)
	})), Et.setActiveTabStyles(), Nt?.renderBreadcrumb?.(), Wt.refreshCustomRoots().catch(() => {}), tn = It?.bindSearchInput?.({
		searchInputEl: Ae,
		lifecycleSignal: i?.signal || null,
		debounceMs: 120,
		onQueryChanged: () => {
			qt({ reload: !1 }), Vt();
		},
		onBeforeReload: () => {
			qt({ reload: !1 }), Vt();
		},
		startSearchTimer: () => {
			Wm("searchQuery");
		},
		reloadGrid: () => {
			wt.reloadGrid();
		}
	});
	let rn = !1;
	try {
		rn = await vt(z, {
			scope: u("scope", c.scope || "output") || "output",
			query: String(S_(l.read("searchQuery", c.searchQuery || "*") || "*") || "*"),
			customRootId: u("customRootId", c.customRootId || "") || "",
			subfolder: u("currentFolderRelativePath", c.currentFolderRelativePath || "") || "",
			collectionId: u("collectionId", c.collectionId || "") || "",
			viewScope: u("viewScope", c.viewScope || "") || "",
			kind: u("kindFilter", c.kindFilter || "") || "",
			workflowOnly: !!u("workflowOnly", c.workflowOnly),
			minRating: u("minRating", c.minRating || "") || "",
			minSizeMB: u("minSizeMB", c.minSizeMB || "") || "",
			maxSizeMB: u("maxSizeMB", c.maxSizeMB || "") || "",
			resolutionCompare: u("resolutionCompare", c.resolutionCompare || "") || "",
			minWidth: u("minWidth", c.minWidth || "") || "",
			minHeight: u("minHeight", c.minHeight || "") || "",
			maxWidth: u("maxWidth", c.maxWidth || "") || "",
			maxHeight: u("maxHeight", c.maxHeight || "") || "",
			workflowType: u("workflowType", c.workflowType || "") || "",
			workflowId: u("workflowId", c.workflowId || "") || "",
			workflowModel: u("workflowModelFilter", c.workflowModelFilter || "") || "",
			workflowRunsOn: u("workflowRunsOnFilter", c.workflowRunsOnFilter || "") || "",
			dateRange: u("dateRangeFilter", c.dateRangeFilter || "") || "",
			dateExact: u("dateExactFilter", c.dateExactFilter || "") || "",
			sort: u("sort", c.sort || "mtime_desc") || "mtime_desc"
		}, { title: u("collectionName", c.collectionName || "") || l.read("searchQuery", c.searchQuery || "") || "Cached" });
	} catch (e) {
		console.debug?.(e);
	}
	let an = !1;
	try {
		an = !!z?.querySelector?.(".mjr-asset-card");
	} catch (e) {
		console.debug?.(e);
	}
	let on = qp(), cn = !on && (rn || an) ? Promise.resolve({
		ok: !0,
		hydrated: !!rn,
		cached: !!an
	}) : wt.reloadGrid({
		reason: on ? "pending-generated-assets" : "initial-load",
		preserveVisibleUntilReady: !on
	});
	if (rn) try {
		setTimeout(() => {
			try {
				if (i?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			wt.reloadGrid().catch(() => {});
		}, 200);
	} catch (e) {
		console.debug?.(e);
	}
	Ht().catch(() => {});
	try {
		At = setInterval(() => {
			try {
				if (i?.signal?.aborted) return;
			} catch (e) {
				console.debug?.(e);
			}
			Ht().catch(() => {});
		}, 15e3);
	} catch (e) {
		console.debug?.(e);
	}
	It?.restoreUiState?.(cn);
	try {
		window.__mjrLastAssetUpsert = 0, window.__mjrLastAssetUpsertCount = 0;
	} catch (e) {
		console.debug?.(e);
	}
	return Xm(Gm("panelRender", "gridRender") ?? 0), { gridContainer: z };
}
// ui/vue/components/status/StatusSection.vue
var Bv = /* @__PURE__ */ nr({
	__name: "StatusSection",
	setup(e, { expose: t }) {
		let n = Dh({ getScanContext: null }), r = n.querySelector("#mjr-status-dot"), i = n.querySelector("#mjr-status-text"), a = n.querySelector("#mjr-status-capabilities");
		return ar(() => {
			try {
				n?._mjrStatusPollDispose?.();
			} catch {}
		}), t({
			statusSection: n,
			statusDot: r,
			statusText: i,
			capabilitiesSection: a
		}), (e, t) => null;
	}
}), Vv = gr({
	open: !1,
	initial: null,
	resolve: null
});
function Hv(e = {}) {
	return Vv.open = !0, Vv.initial = e || {}, new Promise((e) => {
		Vv.resolve = e;
	});
}
function Uv(e = null) {
	let t = Vv.resolve;
	Vv.open = !1, Vv.initial = null, Vv.resolve = null, t && t(e);
}
// ui/vue/components/panel/SimilarSearchPopover.vue?vue&type=script&setup=true&lang.ts
var Wv = {
	class: "mjr-popover mjr-similar-popover",
	style: { display: "none" }
}, Gv = { class: "mjr-menu mjr-similar-menu" }, Kv = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, qv = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Jv = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Yv = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Xv = /* @__PURE__ */ nr({
	__name: "SimilarSearchPopover",
	setup(e, { expose: t }) {
		let n = $(null), r = $(null), i = $(null), a = $(null), o = (e) => e?.$el || e || null;
		return t({
			get findSimilarBtn() {
				return o(n.value);
			},
			get findDuplicatesBtn() {
				return o(r.value);
			},
			get sameNodeBtn() {
				return o(i.value);
			},
			get sameWorkflowBtn() {
				return o(a.value);
			}
		}), (e, t) => {
			let o = $n("MButton");
			return J(), X("div", Wv, [U("div", Gv, [
				W(o, {
					ref_key: "findSimilarBtnRef",
					ref: n,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: "",
					title: Q(L)("search.findSimilarWarning", "Find similar assets. This may be heavy on very large libraries.")
				}, {
					default: K(() => [U("span", Kv, [t[0] ||= U("i", {
						class: "pi pi-sparkles",
						"aria-hidden": "true"
					}, null, -1), U("span", null, Y(Q(L)("search.findSimilar", "Find Similar")), 1)])]),
					_: 1
				}, 8, ["title"]),
				W(o, {
					ref_key: "findDuplicatesBtnRef",
					ref: r,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: ""
				}, {
					default: K(() => [U("span", qv, [t[1] ||= U("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1), U("span", null, Y(Q(L)("search.findDuplicates", "Find Duplicate")), 1)])]),
					_: 1
				}, 512),
				t[4] ||= U("div", { class: "mjr-menu-divider" }, null, -1),
				W(o, {
					ref_key: "sameNodeBtnRef",
					ref: i,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: ""
				}, {
					default: K(() => [U("span", Jv, [t[2] ||= U("i", {
						class: "pi pi-share-alt",
						"aria-hidden": "true"
					}, null, -1), U("span", null, Y(Q(L)("search.generatedWithSameSaveNode", "Generated with same save node")), 1)])]),
					_: 1
				}, 512),
				W(o, {
					ref_key: "sameWorkflowBtnRef",
					ref: a,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: ""
				}, {
					default: K(() => [U("span", Yv, [t[3] ||= U("i", {
						class: "pi pi-sitemap",
						"aria-hidden": "true"
					}, null, -1), U("span", null, Y(Q(L)("search.generatedFromSameWorkflow", "Generated from same workflow")), 1)])]),
					_: 1
				}, 512)
			])]);
		};
	}
}), Zv = { class: "mjr-am-search-pill" }, Qv = ["id"], $v = { class: "mjr-am-search-tools" }, ey = { class: "mjr-popover-anchor" }, ty = { class: "mjr-popover-anchor" }, ny = "Ctrl/Cmd+F, Ctrl/Cmd+K, Ctrl/Cmd+H", ry = "AND", iy = /* @__PURE__ */ nr({
	__name: "SearchBar",
	emits: ["search-change"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = vg(), a = $(null), o = $(null), s = $(null), c = $(null), l = $(null), u = $(null), d = xe("mjr-search-autocomplete-", 8), f = (e) => e?.$el || e || null, p = () => f(o.value), m = $(!1), h = $(!0), g = $(ry), _ = null, v = null, y = q(() => m.value ? L("search.semanticPlaceholder", "Describe what you're looking for...") : L("search.placeholder", "Search assets...")), b = q(() => m.value ? Wt(L("search.semanticTitle", "AI semantic search — describe your image in natural language"), ny) : Wt(L("search.title", "Search by filename, tags, or attributes (e.g. rating:5, ext:png)"), ny)), x = q(() => m.value ? {
			background: "rgba(0, 188, 212, 0.2)",
			borderColor: "rgba(0, 188, 212, 0.6)",
			color: "#00BCD4",
			boxShadow: "0 0 6px rgba(0, 188, 212, 0.3)"
		} : {
			background: "transparent",
			borderColor: "rgba(0, 188, 212, 0.25)",
			color: "rgba(0, 188, 212, 0.5)",
			boxShadow: "none"
		}), S = () => {
			try {
				let e = p();
				if (!e) return;
				e.dataset.mjrSemanticMode = m.value ? "1" : "0", e.dataset.mjrMetadataMode = g.value;
			} catch (e) {
				console.debug?.(e);
			}
		}, C = (e = {}) => {
			r("search-change", {
				query: p()?.value || "",
				semantic: m.value,
				metadataMode: g.value,
				...e
			});
		}, w = () => {
			if (h.value) {
				m.value = !m.value, S();
				try {
					p()?.dispatchEvent?.(new Event("input", { bubbles: !0 }));
				} catch (e) {
					console.debug?.(e);
				}
				C({ semantic: m.value });
			}
		}, T = async (e) => {
			let t = e.target?.value || "";
			i.searchQuery = t, i.metadataSearchMode = ry, S(), C({ query: t }), await j();
		}, E = (e) => {
			let t = String(e || "").split(/\s+/);
			return t[t.length - 1] || "";
		};
		async function D() {
			return _ || (v ||= I(R.METADATA_KEYS, { limit: 600 }).then((e) => {
				let t = e?.data || {};
				return _ = t, t;
			}), v);
		}
		function O(e, t) {
			let n = String(e || "").match(/^(.*?)(\S*)$/);
			return `${n ? n[1] : ""}${t}`.trimStart();
		}
		function k(e, t) {
			let n = E(e), r = n.replace(/^-/, ""), i = Pn();
			if (!r.includes(":")) {
				let t = r.toLowerCase();
				return Object.keys(i).filter((e) => e.startsWith(t)).slice(0, 12).map((t) => O(e, `${n.startsWith("-") ? "-" : ""}${t}:`));
			}
			let [a, o = ""] = r.split(/:(.*)/s);
			if (!Rn(a)) return [];
			let s = o.toLowerCase(), c = Array.isArray(t?.keys) ? t.keys : [], l = t?.workflow_nodes || {};
			return [...c, ...Object.keys(l).flatMap((e) => (l[e] || []).map((t) => `workflow_nodes.${e}.${t}`))].filter((e) => String(e || "").toLowerCase().includes(s)).slice(0, 16).map((t) => O(e, `${n.startsWith("-") ? "-" : ""}${a}:${t}`));
		}
		let A = 0, j = Mt(async () => {
			let e = (p()?.value || "").trim();
			if (m.value || e.length < 1) return;
			let t = ++A;
			try {
				let n = [], r = await D();
				if (n.push(...k(e, r)), !e.includes(":") && e.length >= 2) {
					let t = await I("/mjr/am/autocomplete", {
						q: e,
						limit: 10
					});
					t && t.ok && Array.isArray(t.data) && n.push(...t.data);
				}
				if (t !== A) return;
				s.value && (s.value.innerHTML = "", [...new Set(n)].slice(0, 18).forEach((e) => {
					let t = document.createElement("option");
					t.value = e, s.value.appendChild(t);
				}));
			} catch {}
		}, 300);
		return sr(() => i.searchQuery, (e) => {
			let t = p();
			t && t.value !== e && (t.value = e);
		}), sr(h, (e) => {
			!e && m.value && (m.value = !1), S();
		}), sr(m, () => {
			S();
		}), sr(() => i.metadataSearchMode, (e) => {
			String(e || "").toUpperCase() !== ry && (i.metadataSearchMode = ry), g.value !== ry && (g.value = ry), S();
		}), Qn(() => {
			try {
				let e = p();
				e && (e.value = i.searchQuery || ""), i.metadataSearchMode = ry;
			} catch (e) {
				console.debug?.(e);
			}
			S();
		}), t({
			get searchSection() {
				return a.value;
			},
			get searchInputEl() {
				return p();
			},
			get similarBtn() {
				return f(c.value);
			},
			get similarPopover() {
				return l.value?.$el ?? null;
			},
			get similarFindBtn() {
				return l.value?.findSimilarBtn ?? null;
			},
			get similarDuplicatesBtn() {
				return l.value?.findDuplicatesBtn ?? null;
			},
			get similarSameNodeBtn() {
				return l.value?.sameNodeBtn ?? null;
			},
			get similarSameWorkflowBtn() {
				return l.value?.sameWorkflowBtn ?? null;
			},
			get semanticBtn() {
				return f(u.value);
			},
			setSemanticEnabled: (e) => {
				h.value = !!e, S();
			}
		}), (e, t) => {
			let n = $n("MInputText"), r = $n("MButton");
			return J(), X("div", {
				ref_key: "searchSectionRef",
				ref: a,
				class: "mjr-am-search"
			}, [U("div", Zv, [
				t[0] ||= U("span", { class: "mjr-am-search-icon" }, [U("i", { class: "pi pi-search" })], -1),
				W(n, {
					ref_key: "searchInputRef",
					ref: o,
					id: "mjr-search-input",
					class: "mjr-input",
					type: "text",
					placeholder: y.value,
					title: b.value,
					list: Q(d),
					onInput: T
				}, null, 8, [
					"placeholder",
					"title",
					"list"
				]),
				U("datalist", {
					ref_key: "dataListRef",
					ref: s,
					id: Q(d)
				}, null, 8, Qv)
			]), U("div", $v, [
				U("div", ey, [W(r, {
					ref_key: "semanticBtnRef",
					ref: u,
					type: "button",
					class: "mjr-icon-btn mjr-ai-control",
					severity: "secondary",
					text: "",
					rounded: "",
					disabled: !h.value,
					"aria-disabled": !h.value,
					title: h.value ? Q(L)("search.semanticToggle", "Toggle AI semantic search (CLIP-based)") : Q(L)("search.semanticDisabled", "AI semantic search is disabled in settings"),
					style: pr(x.value),
					onClick: w
				}, {
					default: K(() => [...t[1] ||= [U("i", { class: "pi pi-sparkles" }, null, -1)]]),
					_: 1
				}, 8, [
					"disabled",
					"aria-disabled",
					"title",
					"style"
				])]),
				U("div", ty, [W(r, {
					ref_key: "similarBtnRef",
					ref: c,
					type: "button",
					class: "mjr-icon-btn mjr-ai-control",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("search.findSimilar", "Find Similar")
				}, {
					default: K(() => [...t[2] ||= [U("i", { class: "pi pi-search" }, null, -1)]]),
					_: 1
				}, 8, ["title"]), W(Xv, {
					ref_key: "similarPopoverRef",
					ref: l
				}, null, 512)]),
				_r(e.$slots, "filter-anchor"),
				_r(e.$slots, "sort-anchor"),
				_r(e.$slots, "collections-anchor"),
				_r(e.$slots, "pinned-folders-anchor")
			])], 512);
		};
	}
}), ay = {
	class: "mjr-popover mjr-sort-popover",
	style: { display: "none" }
}, oy = { class: "mjr-menu-item-label" }, sy = /* @__PURE__ */ nr({
	__name: "SortPopover",
	setup(e) {
		let t = vg(), n = q(() => t.sort || "mtime_desc"), r = (e) => {
			t.sort = e;
			try {
				window.dispatchEvent(new CustomEvent("mjr:sort-changed", { detail: { sort: e } }));
			} catch (e) {
				console.debug?.(e);
			}
		}, i = q(() => [
			{
				key: "mtime_desc",
				label: L("sort.newest"),
				icon: "pi pi-sort-amount-down"
			},
			{
				key: "mtime_asc",
				label: L("sort.oldest"),
				icon: "pi pi-sort-amount-up-alt"
			},
			{
				key: "name_asc",
				label: L("sort.nameAZ"),
				icon: "pi pi-sort-alpha-down"
			},
			{
				key: "name_desc",
				label: L("sort.nameZA"),
				icon: "pi pi-sort-alpha-up"
			},
			{
				key: "rating_desc",
				label: L("sort.ratingHigh"),
				icon: "pi pi-star-fill"
			},
			{
				key: "size_desc",
				label: L("sort.sizeDesc"),
				icon: "pi pi-sort-numeric-down-alt"
			},
			{
				key: "size_asc",
				label: L("sort.sizeAsc"),
				icon: "pi pi-sort-numeric-up-alt"
			}
		].map((e) => ({
			...e,
			class: { "is-active": n.value === e.key },
			command: () => r(e.key)
		})));
		return (e, t) => {
			let r = $n("MMenu");
			return J(), X("div", ay, [W(r, {
				model: i.value,
				class: "mjr-menu mjr-prime-menu mjr-sort-menu",
				pt: { list: { class: "mjr-menu mjr-prime-menu-list" } }
			}, {
				item: K(({ item: e }) => [U("div", { class: Z(["mjr-menu-item", { "is-active": n.value === e.key }]) }, [U("span", oy, Y(e.label), 1), U("i", {
					class: Z([e.icon, "mjr-menu-item-check"]),
					style: pr({ opacity: +(n.value === e.key) })
				}, null, 6)], 2)]),
				_: 1
			}, 8, ["model"])]);
		};
	}
}), cy = { class: "mjr-popover mjr-filter-popover mjr-popover--hidden" }, ly = { class: "mjr-filter-head" }, uy = { class: "mjr-filter-head-left" }, dy = { class: "mjr-filter-kicker" }, fy = { class: "mjr-filter-subtitle" }, py = { class: "mjr-filter-head-actions" }, my = { class: "mjr-filter-active-count" }, hy = { class: "mjr-filter-group-title" }, gy = {
	class: "mjr-filter-group-chevron",
	"aria-hidden": "true"
}, _y = { class: "mjr-filter-group-body" }, vy = { class: "mjr-filter-card" }, yy = { class: "mjr-popover-row" }, by = { class: "mjr-popover-label" }, xy = { class: "mjr-popover-row" }, Sy = { class: "mjr-popover-label" }, Cy = ["title"], wy = { class: "mjr-filter-card" }, Ty = { class: "mjr-popover-row" }, Ey = { class: "mjr-popover-label" }, Dy = { class: "mjr-popover-row" }, Oy = { class: "mjr-popover-label" }, ky = { class: "mjr-popover-row" }, Ay = { class: "mjr-popover-label" }, jy = { class: "mjr-filter-stack" }, My = { class: "mjr-popover-row" }, Ny = { class: "mjr-popover-label" }, Py = { class: "mjr-popover-row" }, Fy = { class: "mjr-popover-label" }, Iy = { class: "mjr-filter-group-title" }, Ly = {
	class: "mjr-filter-group-chevron",
	"aria-hidden": "true"
}, Ry = { class: "mjr-filter-group-body" }, zy = { class: "mjr-filter-card" }, By = { class: "mjr-popover-row mjr-popover-row--3col" }, Vy = { class: "mjr-popover-label" }, Hy = { class: "mjr-popover-row" }, Uy = { class: "mjr-popover-label" }, Wy = { class: "mjr-popover-row mjr-popover-row--3col" }, Gy = { class: "mjr-popover-label" }, Ky = { class: "mjr-popover-row mjr-popover-row--3col" }, qy = { class: "mjr-popover-label" }, Jy = { class: "mjr-filter-group-title" }, Yy = {
	class: "mjr-filter-group-chevron",
	"aria-hidden": "true"
}, Xy = { class: "mjr-filter-group-body" }, Zy = { class: "mjr-filter-card mjr-filter-card--agenda" }, Qy = { class: "mjr-popover-row" }, $y = { class: "mjr-popover-label" }, eb = { class: "mjr-popover-row" }, tb = { class: "mjr-popover-label" }, nb = /* @__PURE__ */ nr({
	__name: "FilterPopover",
	setup(e, { expose: t }) {
		let n = vg(), r = $(null), i = $(null), a = $(null), o = $(null), s = $(null), c = $(null), l = $(null), u = $(null), d = $(null), f = $(null), p = $([{
			label: L("filter.any", "Any"),
			value: ""
		}]), m = (e) => e?.$el || e || null, h = (e) => m(e.value)?.value || "", g = (e, t) => {
			let n = m(e.value);
			n && (n.value = String(t ?? ""));
		}, _ = $({
			core: !0,
			media: !1,
			time: !0
		}), v = q(() => [
			{
				label: L("filter.all"),
				value: ""
			},
			{
				label: L("filter.images", "Images"),
				value: "image"
			},
			{
				label: L("filter.videos", "Videos"),
				value: "video"
			},
			{
				label: L("filter.audio", "Audio"),
				value: "audio"
			},
			{
				label: "3D",
				value: "model3d"
			}
		]), y = q(() => [
			{
				label: L("filter.any", "Any"),
				value: ""
			},
			{
				label: "T2I",
				value: "T2I"
			},
			{
				label: "I2I",
				value: "I2I"
			},
			{
				label: "T2V",
				value: "T2V"
			},
			{
				label: "I2V",
				value: "I2V"
			},
			{
				label: "V2V",
				value: "V2V"
			},
			{
				label: "FLF (First/Last Frame)",
				value: "FLF"
			},
			{
				label: "UPSCL",
				value: "UPSCL"
			},
			{
				label: "INPT",
				value: "INPT"
			},
			{
				label: "TTS (Text to Speech)",
				value: "TTS"
			},
			{
				label: "A2A (Audio to Audio)",
				value: "A2A"
			}
		]), b = q(() => [
			{
				label: L("filter.any", "Any"),
				value: ""
			},
			{
				label: "Local",
				value: "local"
			},
			{
				label: "API",
				value: "api"
			},
			{
				label: "Cloud",
				value: "cloud"
			},
			{
				label: "Unknown",
				value: "unknown"
			}
		]), x = q(() => {
			let e = Array.isArray(p.value) ? p.value.slice() : [{
				label: L("filter.any", "Any"),
				value: ""
			}];
			e.length && String(e[0]?.value || "") === "" || e.unshift({
				label: L("filter.any", "Any"),
				value: ""
			});
			let t = String(n.workflowModelFilter || "").trim();
			return t && !e.some((e) => String(e?.value || "") === t) && e.splice(1, 0, {
				label: t,
				value: t
			}), e;
		}), S = q(() => [
			{
				label: L("filter.anyRating"),
				value: "0"
			},
			{
				label: "★ 1+",
				value: "1"
			},
			{
				label: "★ 2+",
				value: "2"
			},
			{
				label: "★ 3+",
				value: "3"
			},
			{
				label: "★ 4+",
				value: "4"
			},
			{
				label: "★ 5",
				value: "5"
			}
		]), C = q(() => [
			{
				label: L("filter.any", "Any"),
				value: ""
			},
			{
				label: "HD (1280x720)",
				value: "hd"
			},
			{
				label: "FHD (1920x1080)",
				value: "fhd"
			},
			{
				label: "QHD (2560x1440)",
				value: "qhd"
			},
			{
				label: "4K (3840x2160)",
				value: "uhd"
			}
		]), w = q(() => [
			{
				label: L("filter.anytime"),
				value: ""
			},
			{
				label: L("filter.today"),
				value: "today"
			},
			{
				label: L("filter.thisWeek"),
				value: "this_week"
			},
			{
				label: L("filter.thisMonth"),
				value: "this_month"
			}
		]), T = q(() => {
			let e = Number(n.minWidth || 0) || 0, t = Number(n.minHeight || 0) || 0;
			return e >= 3840 && t >= 2160 ? "uhd" : e >= 2560 && t >= 1440 ? "qhd" : e >= 1920 && t >= 1080 ? "fhd" : e >= 1280 && t >= 720 ? "hd" : "";
		}), E = q(() => {
			let e = String(n.dateExactFilter || "").trim().length > 0;
			return {
				"mjr-agenda-filled": e,
				"mjr-agenda-empty": !e
			};
		}), D = (e) => {
			let t = String(e ?? "").trim();
			if (!t) return 0;
			let n = t.replace(",", "."), r = Number(n);
			return Number.isFinite(r) ? r : 0;
		}, O = () => {
			try {
				window.dispatchEvent(new CustomEvent("mjr:filters-changed"));
			} catch (e) {
				console.debug?.(e);
			}
		}, k = async () => {
			try {
				let e = await Ve();
				if (!e?.ok) return;
				let t = (Array.isArray(e.data?.model_families) ? e.data.model_families : []).map((e) => ({
					label: String(e?.label || e?.value || "").trim(),
					value: String(e?.value || e?.label || "").trim()
				})).filter((e) => e.value).slice(0, 200);
				p.value = [{
					label: L("filter.any", "Any"),
					value: ""
				}, ...t];
			} catch (e) {
				console.debug?.(e);
			}
		};
		Qn(() => {
			k();
		});
		let A = (e, { emit: t = !0 } = {}) => {
			n.kindFilter = String(e || ""), t && O();
		}, j = (e, { emit: t = !0 } = {}) => {
			n.workflowOnly = !!e, t && O();
		}, M = (e, { emit: t = !0 } = {}) => {
			n.workflowType = String(e || "").trim().toUpperCase(), t && O();
		}, N = (e, { emit: t = !0 } = {}) => {
			n.workflowId = String(e || "").trim(), t && O();
		}, ee = (e, { emit: t = !0 } = {}) => {
			n.workflowModelFilter = String(e || "").trim(), t && O();
		}, P = (e, { emit: t = !0 } = {}) => {
			n.workflowRunsOnFilter = String(e || "").trim().toLowerCase(), t && O();
		}, F = (e, { emit: t = !0 } = {}) => {
			n.minRating = Number(e || 0) || 0, t && O();
		}, te = () => {
			let e = D(h(r) || 0), t = D(h(i) || 0);
			t > 0 && e > 0 && t < e && (t = e, g(i, t)), n.minSizeMB = e > 0 ? e : 0, n.maxSizeMB = t > 0 ? t : 0, O();
		}, I = () => {
			let e = Math.max(0, Math.round(D(h(a) || 0))), t = Math.max(0, Math.round(D(h(o) || 0))), r = Math.max(0, Math.round(D(h(s) || 0))), i = Math.max(0, Math.round(D(h(c) || 0)));
			r > 0 && e > 0 && r < e && (r = e, g(s, r)), i > 0 && t > 0 && i < t && (i = t, g(c, i)), n.minWidth = e, n.minHeight = t, n.maxWidth = r, n.maxHeight = i, O();
		}, ne = (e, { emit: t = !0 } = {}) => {
			let [r, i] = {
				hd: [1280, 720],
				fhd: [1920, 1080],
				qhd: [2560, 1440],
				uhd: [3840, 2160]
			}[String(e || "").trim()] || [0, 0];
			n.minWidth = Number(r || 0), n.minHeight = Number(i || 0), n.maxWidth = 0, n.maxHeight = 0, g(a, n.minWidth || ""), g(o, n.minHeight || ""), g(s, ""), g(c, ""), t && O();
		}, re = (e, { emit: t = !0 } = {}) => {
			n.dateRangeFilter = String(e || ""), n.dateRangeFilter && n.dateExactFilter && (n.dateExactFilter = "", g(u, "")), t && O();
		}, ie = (e) => {
			n.dateExactFilter = String(e?.target?.value || "").trim(), n.dateExactFilter && n.dateRangeFilter && (n.dateRangeFilter = ""), O();
		}, ae = (e) => {
			let t = String(e || "").trim().toLowerCase();
			t && t in _.value && (_.value = {
				..._.value,
				[t]: !_.value[t]
			});
		}, oe = (e) => !!_.value[String(e || "").trim().toLowerCase()], se = ({ getValue: e, setValue: t }) => ({
			get value() {
				return e();
			},
			set value(e) {
				t(e, { emit: !1 });
			},
			addEventListener() {},
			removeEventListener() {},
			dispatchEvent() {
				return !0;
			}
		}), ce = ({ getChecked: e, setChecked: t }) => ({
			get checked() {
				return e();
			},
			set checked(e) {
				t(e, { emit: !1 });
			},
			addEventListener() {},
			removeEventListener() {},
			dispatchEvent() {
				return !0;
			}
		}), le = se({
			getValue: () => String(n.kindFilter || ""),
			setValue: A
		}), ue = ce({
			getChecked: () => !!n.workflowOnly,
			setChecked: j
		}), de = se({
			getValue: () => String(n.workflowType || "").trim().toUpperCase(),
			setValue: M
		}), fe = se({
			getValue: () => String(n.workflowId || "").trim(),
			setValue: N
		}), pe = se({
			getValue: () => String(n.workflowModelFilter || "").trim(),
			setValue: ee
		}), me = se({
			getValue: () => String(n.workflowRunsOnFilter || "").trim().toLowerCase(),
			setValue: P
		}), he = se({
			getValue: () => String(Number(n.minRating || 0) || 0),
			setValue: F
		}), ge = se({
			getValue: () => T.value,
			setValue: ne
		}), _e = se({
			getValue: () => String(n.dateRangeFilter || ""),
			setValue: re
		}), ve = q(() => {
			let e = 0;
			return String(n.kindFilter || "").trim() && (e += 1), n.workflowOnly && (e += 1), String(n.workflowType || "").trim() && (e += 1), String(n.workflowId || "").trim() && (e += 1), String(n.workflowModelFilter || "").trim() && (e += 1), String(n.workflowRunsOnFilter || "").trim() && (e += 1), (Number(n.minRating || 0) || 0) > 0 && (e += 1), ((Number(n.minSizeMB || 0) || 0) > 0 || (Number(n.maxSizeMB || 0) || 0) > 0) && (e += 1), ((Number(n.minWidth || 0) || 0) > 0 || (Number(n.minHeight || 0) || 0) > 0 || (Number(n.maxWidth || 0) || 0) > 0 || (Number(n.maxHeight || 0) || 0) > 0) && (e += 1), String(n.dateRangeFilter || "").trim() && (e += 1), String(n.dateExactFilter || "").trim() && (e += 1), e;
		}), ye = () => {
			n.kindFilter = "", n.workflowOnly = !1, n.workflowType = "", n.workflowId = "", n.workflowModelFilter = "", n.workflowRunsOnFilter = "", n.minRating = 0, n.minSizeMB = 0, n.maxSizeMB = 0, n.minWidth = 0, n.minHeight = 0, n.maxWidth = 0, n.maxHeight = 0, n.dateRangeFilter = "", n.dateExactFilter = "", g(r, ""), g(i, ""), g(a, ""), g(o, ""), g(s, ""), g(c, ""), g(u, ""), g(d, ""), g(f, ""), O();
		};
		return t({
			get kindSelect() {
				return le;
			},
			get wfCheckbox() {
				return ue;
			},
			get workflowTypeSelect() {
				return de;
			},
			get workflowIdInput() {
				return fe;
			},
			get workflowModelInput() {
				return pe;
			},
			get workflowModelFamilyOptions() {
				return x.value;
			},
			get workflowRunsOnSelect() {
				return me;
			},
			get ratingSelect() {
				return he;
			},
			get minSizeInput() {
				return m(r.value);
			},
			get maxSizeInput() {
				return m(i.value);
			},
			get resolutionPresetSelect() {
				return ge;
			},
			get minWidthInput() {
				return m(a.value);
			},
			get minHeightInput() {
				return m(o.value);
			},
			get maxWidthInput() {
				return m(s.value);
			},
			get maxHeightInput() {
				return m(c.value);
			},
			get dateRangeSelect() {
				return _e;
			},
			get dateExactInput() {
				return m(u.value);
			},
			get agendaContainer() {
				return l.value;
			}
		}), (e, t) => {
			let p = $n("MButton"), m = $n("MSelect"), h = $n("MCheckbox"), g = $n("MInputText");
			return J(), X("div", cy, [
				U("div", ly, [U("div", uy, [U("div", dy, Y(Q(L)("label.filters", "Filters")), 1), U("div", fy, Y(Q(L)("label.refineResults", "Refine your results")), 1)]), U("div", py, [U("span", my, Y(ve.value), 1), W(p, {
					type: "button",
					class: "mjr-filter-clear-all",
					severity: "secondary",
					text: "",
					disabled: ve.value === 0,
					onClick: ye
				}, {
					default: K(() => [mr(Y(Q(L)("action.clearAll", "Clear all")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				U("div", { class: Z(["mjr-filter-group mjr-filter-group--core", { "is-open": oe("core") }]) }, [W(p, {
					type: "button",
					class: "mjr-filter-group-toggle",
					severity: "secondary",
					text: "",
					"aria-expanded": String(oe("core")),
					onClick: t[0] ||= (e) => ae("core")
				}, {
					default: K(() => [U("span", hy, Y(Q(L)("group.core", "Core")), 1), U("span", gy, Y(oe("core") ? "▾" : "▸"), 1)]),
					_: 1
				}, 8, ["aria-expanded"]), qn(U("div", _y, [U("div", vy, [U("div", yy, [U("div", by, Y(Q(L)("label.type")), 1), W(m, {
					class: "mjr-select mjr-filter-select",
					"panel-class": "mjr-filter-select-panel",
					title: Q(L)("tooltip.filterByFileType", "Filter by file type"),
					"model-value": String(Q(n).kindFilter || ""),
					options: v.value,
					"option-label": "label",
					"option-value": "value",
					"onUpdate:modelValue": A
				}, null, 8, [
					"title",
					"model-value",
					"options"
				])]), U("div", xy, [U("div", Sy, Y(Q(L)("label.workflow")), 1), U("label", {
					class: "mjr-popover-toggle",
					title: Q(L)("tooltip.filterWorkflowOnly", "Show only assets with embedded workflow data")
				}, [W(h, {
					class: "mjr-checkbox",
					"model-value": !!Q(n).workflowOnly,
					binary: "",
					"onUpdate:modelValue": j
				}, null, 8, ["model-value"]), U("span", null, Y(Q(L)("filter.onlyWithWorkflow")), 1)], 8, Cy)])]), U("div", wy, [
					U("div", Ty, [U("div", Ey, Y(Q(L)("label.workflowType", "Workflow type")), 1), W(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": String(Q(n).workflowType || "").trim().toUpperCase(),
						options: y.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": M
					}, null, 8, ["model-value", "options"])]),
					U("div", Dy, [U("div", Oy, Y(Q(L)("label.sameWorkflow", "Generated with Same Workflow")), 1), W(g, {
						ref_key: "workflowIdInputRef",
						ref: d,
						class: "mjr-input",
						title: Q(L)("tooltip.filterWorkflowId", "Filter assets generated from the same embedded workflow id"),
						placeholder: Q(L)("placeholder.workflowId", "Workflow ID"),
						"model-value": String(Q(n).workflowId || ""),
						"onUpdate:modelValue": N,
						onChange: t[1] ||= (e) => N(e?.target?.value)
					}, null, 8, [
						"title",
						"placeholder",
						"model-value"
					])]),
					U("div", ky, [U("div", Ay, Y(Q(L)("label.workflowModelFamily", "Model family")), 1), U("div", jy, [W(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": String(Q(n).workflowModelFilter || ""),
						options: x.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": ee
					}, null, 8, ["model-value", "options"]), W(g, {
						ref_key: "workflowModelInputRef",
						ref: f,
						class: "mjr-input",
						placeholder: Q(L)("placeholder.workflowModelFamily", "Flux, Wan, SDXL..."),
						"model-value": String(Q(n).workflowModelFilter || ""),
						"onUpdate:modelValue": ee,
						onChange: t[2] ||= (e) => ee(e?.target?.value)
					}, null, 8, ["placeholder", "model-value"])])]),
					U("div", My, [U("div", Ny, Y(Q(L)("label.workflowRunsOn", "Runs on")), 1), W(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": String(Q(n).workflowRunsOnFilter || "").trim().toLowerCase(),
						options: b.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": P
					}, null, 8, ["model-value", "options"])]),
					U("div", Py, [U("div", Fy, Y(Q(L)("label.rating")), 1), W(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						title: Q(L)("tooltip.filterMinRating", "Filter by minimum rating"),
						"model-value": String(Number(Q(n).minRating || 0) || 0),
						options: S.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": F
					}, null, 8, [
						"title",
						"model-value",
						"options"
					])])
				])], 512), [[ur, oe("core")]])], 2),
				U("div", { class: Z(["mjr-filter-group mjr-filter-group--media", { "is-open": oe("media") }]) }, [W(p, {
					type: "button",
					class: "mjr-filter-group-toggle",
					severity: "secondary",
					text: "",
					"aria-expanded": String(oe("media")),
					onClick: t[3] ||= (e) => ae("media")
				}, {
					default: K(() => [U("span", Iy, Y(Q(L)("group.media", "Media")), 1), U("span", Ly, Y(oe("media") ? "▾" : "▸"), 1)]),
					_: 1
				}, 8, ["aria-expanded"]), qn(U("div", Ry, [U("div", zy, [
					U("div", By, [
						U("div", Vy, Y(Q(L)("label.fileSizeMB", "File size (MB)")), 1),
						W(g, {
							ref_key: "minSizeInputRef",
							ref: r,
							type: "number",
							min: "0",
							step: "0.1",
							class: "mjr-input",
							placeholder: Q(L)("label.min", "Min"),
							value: Q(n).minSizeMB || "",
							onChange: te
						}, null, 8, ["placeholder", "value"]),
						W(g, {
							ref_key: "maxSizeInputRef",
							ref: i,
							type: "number",
							min: "0",
							step: "0.1",
							class: "mjr-input",
							placeholder: Q(L)("label.max", "Max"),
							value: Q(n).maxSizeMB || "",
							onChange: te
						}, null, 8, ["placeholder", "value"])
					]),
					U("div", Hy, [U("div", Uy, Y(Q(L)("label.resolutionPx", "Resolution (px)")), 1), W(m, {
						class: "mjr-select mjr-filter-select",
						"panel-class": "mjr-filter-select-panel",
						"model-value": T.value,
						options: C.value,
						"option-label": "label",
						"option-value": "value",
						"onUpdate:modelValue": ne
					}, null, 8, ["model-value", "options"])]),
					U("div", Wy, [
						U("div", Gy, Y(Q(L)("label.resolutionMinWxH", "Min WxH (px)")), 1),
						W(g, {
							ref_key: "minWidthInputRef",
							ref: a,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Q(L)("label.widthPx", "W (px)"),
							title: Q(L)("tooltip.widthPx", "Minimum width in pixels"),
							value: Q(n).minWidth || "",
							onChange: I
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						]),
						W(g, {
							ref_key: "minHeightInputRef",
							ref: o,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Q(L)("label.heightPx", "H (px)"),
							title: Q(L)("tooltip.heightPx", "Minimum height in pixels"),
							value: Q(n).minHeight || "",
							onChange: I
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						])
					]),
					U("div", Ky, [
						U("div", qy, Y(Q(L)("label.resolutionMaxWxH", "Max WxH (px)")), 1),
						W(g, {
							ref_key: "maxWidthInputRef",
							ref: s,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Q(L)("label.widthPx", "W (px)"),
							title: Q(L)("tooltip.widthPx", "Maximum width in pixels"),
							value: Q(n).maxWidth || "",
							onChange: I
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						]),
						W(g, {
							ref_key: "maxHeightInputRef",
							ref: c,
							type: "number",
							min: "0",
							step: "1",
							class: "mjr-input",
							placeholder: Q(L)("label.heightPx", "H (px)"),
							title: Q(L)("tooltip.heightPx", "Maximum height in pixels"),
							value: Q(n).maxHeight || "",
							onChange: I
						}, null, 8, [
							"placeholder",
							"title",
							"value"
						])
					])
				])], 512), [[ur, oe("media")]])], 2),
				U("div", { class: Z(["mjr-filter-group mjr-filter-group--time", { "is-open": oe("time") }]) }, [W(p, {
					type: "button",
					class: "mjr-filter-group-toggle",
					severity: "secondary",
					text: "",
					"aria-expanded": String(oe("time")),
					onClick: t[4] ||= (e) => ae("time")
				}, {
					default: K(() => [U("span", Jy, Y(Q(L)("group.time", "Time")), 1), U("span", Yy, Y(oe("time") ? "▾" : "▸"), 1)]),
					_: 1
				}, 8, ["aria-expanded"]), qn(U("div", Xy, [U("div", Zy, [U("div", Qy, [U("div", $y, Y(Q(L)("label.dateRange")), 1), W(m, {
					class: "mjr-select mjr-filter-select",
					"panel-class": "mjr-filter-select-panel",
					title: Q(L)("tooltip.filterByDateRange", "Filter by date range"),
					"model-value": String(Q(n).dateRangeFilter || ""),
					options: w.value,
					"option-label": "label",
					"option-value": "value",
					"onUpdate:modelValue": re
				}, null, 8, [
					"title",
					"model-value",
					"options"
				])]), U("div", eb, [U("div", tb, Y(Q(L)("label.agenda")), 1), U("div", {
					ref_key: "agendaContainerRef",
					ref: l,
					class: "mjr-agenda-container"
				}, [W(g, {
					ref_key: "dateExactInputRef",
					ref: u,
					type: "date",
					class: Z(["mjr-input mjr-agenda-input", E.value]),
					value: Q(n).dateExactFilter,
					onChange: ie
				}, null, 8, ["class", "value"])], 512)])])], 512), [[ur, oe("time")]])], 2)
			]);
		};
	}
}), rb = 128, ib = Object.freeze([
	{
		key: "portraits",
		label: "Portraits",
		query: "portrait photo face person closeup",
		iconClass: "pi pi-user"
	},
	{
		key: "landscapes",
		label: "Landscapes",
		query: "landscape nature scenery mountains outdoor",
		iconClass: "pi pi-image"
	},
	{
		key: "anime",
		label: "Anime / Illustration",
		query: "anime illustration manga cartoon drawing",
		iconClass: "pi pi-palette"
	},
	{
		key: "cyberpunk",
		label: "Cyberpunk / Sci-Fi",
		query: "cyberpunk sci-fi futuristic neon city",
		iconClass: "pi pi-bolt"
	},
	{
		key: "fantasy",
		label: "Fantasy",
		query: "fantasy magic medieval dragon castle",
		iconClass: "pi pi-star"
	},
	{
		key: "abstract",
		label: "Abstract",
		query: "abstract art pattern geometric colors",
		iconClass: "pi pi-circle"
	}
]);
function ab(e) {
	try {
		let t = String(e ?? "").trim();
		if (!t || t.length > rb || t.includes("\0")) return "";
		for (let e = 0; e < t.length; e += 1) {
			let n = t.charCodeAt(e);
			if (n <= 31 || n === 127) return "";
		}
		return t;
	} catch {
		return "";
	}
}
function ob(e) {
	if (!e || typeof e != "object") return null;
	let t = String(e.filepath || "").trim();
	return t ? {
		filepath: t,
		filename: String(e.filename || "").trim(),
		subfolder: String(e.subfolder || "").trim(),
		type: String(e.type || "output").trim().toLowerCase() || "output",
		kind: String(e.kind || "").trim().toLowerCase(),
		root_id: String(e.root_id || e.rootId || e.custom_root_id || "").trim() || void 0
	} : null;
}
function sb(e) {
	let t = [], n = [], r = /* @__PURE__ */ new Set();
	for (let i of Array.isArray(e) ? e : []) {
		let e = ob(i);
		if (e?.filepath) {
			let n = e.filepath.toLowerCase();
			if (r.has(n)) continue;
			r.add(n), t.push(e);
			continue;
		}
		let a = Number(i?.asset_id ?? i?.id);
		Number.isFinite(a) && a > 0 && n.push(a);
	}
	return {
		assets: t,
		missingIds: n
	};
}
async function cb(e) {
	let t = Array.from(new Set((Array.isArray(e) ? e : []).map((e) => Number(e)).filter((e) => Number.isFinite(e) && e > 0)));
	if (!t.length) return {
		ok: !0,
		data: []
	};
	let n = await qe(t);
	if (!n?.ok) return {
		ok: !1,
		error: String(n?.error || "Failed to fetch assets")
	};
	let { assets: r } = sb(Array.isArray(n?.data) ? n.data : Array.isArray(n?.data?.assets) ? n.data.assets : []);
	return {
		ok: !0,
		data: r
	};
}
function lb(e) {
	let t = String(e?.label || "").trim();
	if (t && !/^group\b/i.test(t)) return t;
	let n = (Array.isArray(e?.dominant_tags) ? e.dominant_tags : []).map((e) => String(e || "").trim()).filter(Boolean);
	if (n.length) return n.slice(0, 2).join(" / ");
	let r = Array.isArray(e?.sample_assets) ? e.sample_assets : [], i = String(r.find((e) => String(e?.subfolder || "").trim())?.subfolder || "").trim(), a = i ? i.split(/[\\/]/).filter(Boolean).pop() : "", o = {
		image: 0,
		video: 0,
		audio: 0,
		other: 0
	};
	for (let e of r) {
		let t = String(e?.kind || "").toLowerCase();
		t in o ? o[t] += 1 : o.other += 1;
	}
	let s = Object.entries(o).sort((e, t) => t[1] - e[1])[0]?.[0] || "other", c = s === "image" ? "Images" : s === "video" ? "Videos" : s === "audio" ? "Audio" : "Media", l = Number(e?.cluster_id), u = Number.isFinite(l) ? ` ${l + 1}` : "";
	return a ? `${a} - ${c}` : `${c} Cluster${u}`;
}
function ub() {
	try {
		return !!(jt()?.ai?.vectorSearchEnabled ?? !0);
	} catch {
		return !0;
	}
}
// ui/vue/components/panel/CollectionsPopover.vue?vue&type=script&setup=true&lang.ts
var db = { class: "mjr-menu mjr-collections-menu" }, fb = { class: "mjr-menu-item-label" }, pb = { class: "mjr-menu-item-label" }, mb = { class: "mjr-menu-item-right" }, hb = {
	key: 0,
	class: "mjr-menu-item-hint"
}, gb = {
	key: 1,
	class: "mjr-muted"
}, _b = {
	key: 2,
	class: "mjr-state-block is-error"
}, vb = {
	key: 3,
	class: "mjr-muted"
}, yb = { class: "mjr-collection-row" }, bb = { class: "mjr-menu-item-label" }, xb = { class: "mjr-menu-item-right" }, Sb = {
	key: 0,
	class: "mjr-menu-item-hint"
}, Cb = { class: "mjr-state-block" }, wb = { class: "mjr-section-title mjr-section-title--cyan" }, Tb = { class: "mjr-section-hint" }, Eb = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Db = { class: "mjr-section-title mjr-section-title--violet" }, Ob = { class: "mjr-section-hint" }, kb = { class: "mjr-menu-item-label mjr-menu-item-label--icon" }, Ab = {
	key: 0,
	class: "mjr-state-block is-error"
}, jb = { class: "mjr-cluster-thumbs" }, Mb = ["src", "alt"], Nb = { class: "mjr-cluster-info" }, Pb = ["title"], Fb = { class: "mjr-cluster-count" }, Ib = "mjr:collections-changed", Lb = /* @__PURE__ */ nr({
	__name: "CollectionsPopover",
	setup(e, { expose: t }) {
		let n = vg(), r = $(null), a = $([]), o = $(!1), s = $(""), c = $(!1), l = $(!0), u = $(!1), d = $(!1), f = $(!1), m = $([]), h = $(""), g = $(""), _ = 0, v = null, b = !1, x = q(() => String(n.collectionId || "").trim()), S = q(() => String(n.collectionName || "").trim()), C = q(() => !!x.value), w = q(() => !l.value || d.value), T = q(() => l.value && u.value), E = q(() => `${Math.max(1, Math.min(a.value.length, 6)) * 48}px`);
		function D() {
			let e = r.value;
			return !!e && String(e.style.display || "").toLowerCase() !== "none";
		}
		function O({ collectionId: e = x.value, collectionName: t = S.value, close: n = !0, reload: r = !0 } = {}) {
			try {
				window.dispatchEvent(new CustomEvent(Ib, { detail: {
					collectionId: String(e || ""),
					collectionName: String(t || ""),
					close: n !== !1,
					reload: r !== !1
				} }));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function j(e) {
			try {
				return z(e) || "";
			} catch (e) {
				return console.debug?.(e), "";
			}
		}
		async function M() {
			if (!ub()) return {
				enabled: !1,
				vectorAvailable: !1,
				vectorDisabled: !1
			};
			try {
				let e = await i(), t = !e?.ok && (String(e?.code || "").toUpperCase() === "SERVICE_UNAVAILABLE" || /vector search is not enabled/i.test(String(e?.error || "")));
				return {
					enabled: !0,
					vectorAvailable: !!(e?.ok && e?.data?.total > 0),
					vectorDisabled: t
				};
			} catch (e) {
				return console.debug?.(e), {
					enabled: !0,
					vectorAvailable: !1,
					vectorDisabled: !1
				};
			}
		}
		function N(...e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let r of e) for (let e of Array.isArray(r) ? r : []) {
				let r = String(e?.filepath || "").trim().toLowerCase();
				r && !n.has(r) && (n.add(r), t.push(e));
			}
			return t;
		}
		async function ee() {
			let e = ++_;
			o.value = !0, c.value = !0, s.value = "", h.value = "";
			try {
				let [t, n] = await Promise.all([re(), M()]);
				if (e !== _) return;
				t?.ok ? a.value = Array.isArray(t?.data) ? t.data : [] : (s.value = String(t?.error || L("msg.failedLoadCollections", "Failed to load collections")), a.value = []), l.value = !!n.enabled, u.value = !!n.vectorAvailable, d.value = !!n.vectorDisabled, u.value || (m.value = [], f.value = !1);
			} catch (t) {
				if (e !== _) return;
				console.debug?.(t), s.value = L("msg.failedLoadCollections", "Failed to load collections"), a.value = [];
			} finally {
				e === _ && (o.value = !1, c.value = !1);
			}
		}
		function P(e, t) {
			return async (...n) => {
				if (!g.value) {
					g.value = e;
					try {
						await t(...n);
					} finally {
						g.value === e && (g.value = "");
					}
				}
			};
		}
		let F = P("create", async () => {
			let e = await Dt(L("dialog.createCollection", "Create collection"), L("dialog.collectionPlaceholder", "Collection name"));
			if (!e) return;
			let t = ab(e);
			if (!t) {
				A(L("toast.invalidCollectionName", "Invalid collection name"), "error");
				return;
			}
			let n = await y(t);
			n?.ok ? O({
				collectionId: String(n?.data?.id || ""),
				collectionName: String(n?.data?.name || t)
			}) : A(n?.error || L("toast.failedCreateCollection", "Failed to create collection"), "error");
		}), te = P("exit", async () => {
			O({
				collectionId: "",
				collectionName: ""
			});
		}), I = P("open", async (e) => {
			let t = String(e?.id || ""), n = String(e?.name || t);
			t && (t === x.value ? O({
				collectionId: t,
				collectionName: n,
				reload: !1
			}) : O({
				collectionId: t,
				collectionName: n
			}));
		}), ne = P("delete", async (e) => {
			let t = String(e?.id || ""), n = String(e?.name || t);
			if (!t || !await Tt(L("dialog.deleteCollection", "Delete collection \"{name}\"?", { name: n }))) return;
			let r = await p(t);
			r?.ok ? t === x.value ? O({
				collectionId: "",
				collectionName: ""
			}) : await ee() : A(r?.error || L("toast.failedDeleteCollection", "Failed to delete collection"), "error");
		});
		async function ie(e) {
			let t = String(e?.label || "").trim();
			if (!t) return;
			let n = await y(t);
			if (!n?.ok) {
				A(n?.error || L("toast.failedCreateSmartCollection", "Failed to create smart collection"), "error");
				return;
			}
			let r = String(n?.data?.id || "");
			if (!r) return;
			let i = await st(String(e?.query || ""), 50);
			if (i?.ok && Array.isArray(i?.data) && i.data.length > 0) {
				let e = sb(i.data), n = e.assets;
				if (e.missingIds.length) {
					let t = await cb(e.missingIds);
					t.ok && Array.isArray(t.data) && (n = N(n, t.data));
				}
				if (n.length) {
					let e = await De(r, n);
					if (!e?.ok) {
						A(e?.error || L("toast.failedAddAssetsToSmartCollection", "Failed to add assets to smart collection"), "error");
						return;
					}
					let i = Number(e?.data?.added || n.length || 0);
					A(L("toast.smartCollectionCreated", "Smart collection \"{name}\" created with {count} assets!", {
						name: t,
						count: i
					}), "success", 3e3);
				} else A(L("toast.smartCollectionEmpty", "Collection \"{name}\" created but no matching assets found. Index more assets first.", { name: t }), "info", 3e3);
			} else A(L("toast.smartCollectionEmpty", "Collection \"{name}\" created but no matching assets found. Index more assets first.", { name: t }), "info", 3e3);
			O({
				collectionId: r,
				collectionName: t
			});
		}
		async function ae(e) {
			if (!e?.key) return;
			let t = `smart:${e.key}`;
			if (!g.value) {
				g.value = t;
				try {
					await ie(e);
				} catch (e) {
					console.error("[Majoor] Smart collection creation failed:", e), A(L("toast.failedCreateSmartCollection", "Failed to create smart collection"), "error");
				} finally {
					g.value === t && (g.value = "");
				}
			}
		}
		async function oe() {
			if (!(f.value || g.value)) {
				f.value = !0, h.value = "", m.value = [];
				try {
					let e = await k(8);
					if (!e?.ok || !Array.isArray(e?.data) || !e.data.length) {
						A(L("toast.noGroupsFoundIndexFirst", "No groups found. Index more assets first."), "info", 3e3);
						return;
					}
					m.value = e.data.map((e) => ({
						...e,
						_label: lb(e)
					}));
				} catch (e) {
					console.error("[Majoor] Discover groups failed:", e), h.value = L("toast.clusterAnalysisFailed", "Cluster analysis failed"), A(L("toast.clusterAnalysisFailed", "Cluster analysis failed"), "error");
				} finally {
					f.value = !1;
				}
			}
		}
		async function se(e) {
			let t = `cluster:${String(e?.cluster_id ?? "")}`;
			if (!g.value) {
				g.value = t;
				try {
					let t = String(e?._label || lb(e) || "").trim();
					if (!t) return;
					let n = await y(t);
					if (!n?.ok) {
						A(n?.error || L("toast.failedCreateCollection", "Failed to create collection"), "error");
						return;
					}
					let r = String(n?.data?.id || ""), i = Array.isArray(e?.all_asset_ids) ? e.all_asset_ids : [];
					if (r && i.length) {
						let e = await cb(i);
						if (!e.ok) {
							A(e.error || L("toast.failedLoadClusterAssets", "Failed to load cluster assets"), "error");
							return;
						}
						let n = await De(r, e.data || []);
						if (!n?.ok) {
							A(n?.error || L("toast.failedAddAssetsToCollection", "Failed to add assets to collection"), "error");
							return;
						}
						let a = Number(n?.data?.added || e.data?.length || 0);
						A(L("toast.collectionCreatedWithAssets", "Collection \"{name}\" created with {count} assets!", {
							name: t,
							count: a
						}), "success", 3e3);
					} else A(L("toast.collectionCreatedNamed", "Collection \"{name}\" created.", { name: t }), "success", 2200);
					O({
						collectionId: r,
						collectionName: t
					});
				} catch (e) {
					console.error("[Majoor] Cluster collection creation failed:", e), A(L("toast.failedCreateCollection", "Failed to create collection"), "error");
				} finally {
					g.value === t && (g.value = "");
				}
			}
		}
		function ce() {
			let e = D();
			e && !b && ee().catch(() => {}), b = e;
		}
		return Qn(() => {
			ce(), typeof MutationObserver < "u" && r.value && (v = new MutationObserver(() => ce()), v.observe(r.value, {
				attributes: !0,
				attributeFilter: ["style"]
			}));
		}), ar(() => {
			try {
				v?.disconnect?.();
			} catch (e) {
				console.debug?.(e);
			}
			v = null;
		}), t({ refresh: ee }), (e, t) => {
			let n = $n("MButton"), i = $n("MVirtualScroller");
			return J(), X("div", {
				ref_key: "rootRef",
				ref: r,
				class: "mjr-popover mjr-collections-popover",
				style: { display: "none" }
			}, [U("div", db, [
				W(n, {
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: "",
					disabled: g.value !== "",
					onClick: Q(F)
				}, {
					default: K(() => [U("span", fb, Y(Q(L)("ctx.createCollection", "Create collection")), 1), t[0] ||= U("i", { class: "pi pi-plus mjr-menu-item-check mjr-menu-item-check--visible" }, null, -1)]),
					_: 1
				}, 8, ["disabled", "onClick"]),
				C.value ? (J(), Yn(n, {
					key: 0,
					type: "button",
					class: "mjr-menu-item",
					severity: "secondary",
					text: "",
					disabled: g.value !== "",
					onClick: Q(te)
				}, {
					default: K(() => [U("span", pb, Y(Q(L)("ctx.exitCollection", "Exit collection")), 1), U("span", mb, [S.value ? (J(), X("span", hb, Y(S.value), 1)) : G("", !0), t[1] ||= U("i", { class: "pi pi-times mjr-menu-item-check mjr-menu-item-check--visible" }, null, -1)])]),
					_: 1
				}, 8, ["disabled", "onClick"])) : G("", !0),
				t[9] ||= U("div", { class: "mjr-menu-divider" }, null, -1),
				o.value ? (J(), X("div", gb, Y(Q(L)("label.loading", "Loading...")), 1)) : s.value ? (J(), X("div", _b, Y(s.value), 1)) : a.value.length ? (J(), Yn(i, {
					key: 4,
					items: a.value,
					"item-size": 48,
					"scroll-height": E.value,
					"num-tolerated-items": 4,
					class: "mjr-collections-virtual-list"
				}, {
					item: K(({ item: e }) => [U("div", yb, [W(n, {
						type: "button",
						class: Z(["mjr-menu-item", { "is-active": x.value === String(e.id || "") }]),
						severity: "secondary",
						text: "",
						disabled: g.value !== "",
						onClick: (t) => Q(I)(e)
					}, {
						default: K(() => [U("span", bb, Y(e.name || e.id), 1), U("span", xb, [Number(e.count || 0) ? (J(), X("span", Sb, Y(Number(e.count || 0)), 1)) : G("", !0), t[2] ||= U("i", { class: "pi pi-check mjr-menu-item-check" }, null, -1)])]),
						_: 2
					}, 1032, [
						"class",
						"disabled",
						"onClick"
					]), W(n, {
						type: "button",
						class: "mjr-menu-item mjr-delete-btn",
						severity: "secondary",
						text: "",
						disabled: g.value !== "",
						title: Q(L)("tooltip.deleteCollection", "Delete collection"),
						onClick: ir((t) => Q(ne)(e), ["stop", "prevent"])
					}, {
						default: K(() => [...t[3] ||= [U("i", { class: "pi pi-trash" }, null, -1)]]),
						_: 1
					}, 8, [
						"disabled",
						"title",
						"onClick"
					])])]),
					_: 1
				}, 8, ["items", "scroll-height"])) : (J(), X("div", vb, Y(Q(L)("msg.noCollections", "No collections yet")), 1)),
				!c.value && w.value ? (J(), X(H, { key: 5 }, [t[4] ||= U("div", { class: "mjr-menu-divider" }, null, -1), U("div", Cb, Y(l.value ? "AI Smart Collections are disabled (enable vector search env var)." : "AI Smart Collections are disabled in settings."), 1)], 64)) : G("", !0),
				!c.value && T.value ? (J(), X(H, { key: 6 }, [
					t[7] ||= U("div", { class: "mjr-menu-divider" }, null, -1),
					U("div", wb, Y(Q(L)("label.smartSuggestions", "Smart Suggestions")), 1),
					U("div", Tb, Y(Q(L)("label.smartCollectionsHint", "Create collections from AI-detected themes")), 1),
					(J(!0), X(H, null, er(Q(ib), (e) => (J(), Yn(n, {
						key: e.key,
						type: "button",
						class: "mjr-menu-item mjr-menu-item--smart",
						severity: "secondary",
						text: "",
						disabled: g.value !== "",
						onClick: (t) => ae(e)
					}, {
						default: K(() => [U("span", Eb, [U("i", { class: Z(e.iconClass) }, null, 2), U("span", null, Y(e.label), 1)]), t[5] ||= U("i", { class: "pi pi-plus mjr-menu-item-check mjr-menu-item-check--visible" }, null, -1)]),
						_: 2
					}, 1032, ["disabled", "onClick"]))), 128)),
					t[8] ||= U("div", { class: "mjr-menu-divider" }, null, -1),
					U("div", Db, Y(Q(L)("label.discoverGroups", "Discover Groups")), 1),
					U("div", Ob, Y(Q(L)("label.discoverGroupsHint", "AI clusters assets by visual similarity")), 1),
					W(n, {
						type: "button",
						class: "mjr-menu-item mjr-menu-item--cluster",
						severity: "secondary",
						text: "",
						disabled: f.value || g.value !== "",
						onClick: oe
					}, {
						default: K(() => [U("span", kb, [t[6] ||= U("i", { class: "pi pi-search" }, null, -1), U("span", null, Y(f.value ? Q(L)("label.analyzing", "Analyzing...") : Q(L)("label.analyzeLibrary", "Analyze library")), 1)])]),
						_: 1
					}, 8, ["disabled"]),
					h.value ? (J(), X("div", Ab, Y(h.value), 1)) : G("", !0),
					(J(!0), X(H, null, er(m.value, (e) => (J(), X("div", {
						key: e.cluster_id,
						class: "mjr-cluster-row"
					}, [
						U("div", jb, [(J(!0), X(H, null, er(Array.isArray(e.sample_assets) ? e.sample_assets.slice(0, 3) : [], (t, n) => (J(), X("img", {
							key: `${e.cluster_id}-${n}`,
							class: "mjr-cluster-thumb",
							src: j(t),
							alt: String(t?.filename || e._label || ""),
							loading: "lazy"
						}, null, 8, Mb))), 128))]),
						U("div", Nb, [U("div", {
							class: "mjr-cluster-name",
							title: e._label
						}, Y(e._label), 9, Pb), U("div", Fb, Y(Number(e.size || 0)) + " " + Y(Q(L)("label.assets", "assets")), 1)]),
						W(n, {
							type: "button",
							class: "mjr-cluster-create-btn",
							severity: "secondary",
							disabled: g.value !== "",
							title: Q(L)("ctx.createCollection", "Create collection"),
							onClick: (t) => se(e)
						}, {
							default: K(() => [mr(Y(g.value === `cluster:${String(e.cluster_id ?? "")}` ? Q(L)("label.loading", "Loading...") : Q(L)("label.create", "Create")), 1)]),
							_: 2
						}, 1032, [
							"disabled",
							"title",
							"onClick"
						])
					]))), 128))
				], 64)) : G("", !0)
			])], 512);
		};
	}
}), Rb = { class: "mjr-popover mjr-pinned-folders-popover mjr-popover--hidden" }, zb = {
	key: 0,
	class: "mjr-muted mjr-pinned-folders-empty"
}, Bb = {
	key: 1,
	class: "mjr-muted mjr-pinned-folders-empty"
}, Vb = { class: "mjr-pinned-folder-label" }, Hb = {
	key: 0,
	class: "mjr-menu-item-hint mjr-pinned-folder-path"
}, Ub = /* @__PURE__ */ nr({
	__name: "PinnedFoldersPopover",
	setup(e, { expose: t }) {
		let n = $(null), r = $([]), i = $(!1), a = $("No pinned folders"), o = $("Loading..."), s = $("Unpin folder"), c = $(null), l = $(null);
		function u(e) {
			let t = String(e?.id || "").trim();
			return t ? {
				id: t,
				label: String(e?.label || e?.name || e?.path || t).trim() || t,
				path: String(e?.path || "").trim()
			} : null;
		}
		function d({ roots: e = [], emptyLabel: t = "", loadingLabel: n = "", unpinLabel: d = "", onOpen: f = null, onUnpin: p = null, loading: m = !1 } = {}) {
			r.value = Array.isArray(e) ? e.map(u).filter((e) => e !== null) : [], t && (a.value = String(t)), n && (o.value = String(n)), d && (s.value = String(d)), c.value = typeof f == "function" ? f : null, l.value = typeof p == "function" ? p : null, i.value = !!m;
		}
		function f(e, t = "") {
			i.value = !!e, t && (o.value = String(t));
		}
		function p(e) {
			c.value?.(e);
		}
		function m(e, t) {
			t?.preventDefault?.(), t?.stopPropagation?.(), l.value?.(e, t);
		}
		return t({
			get pinnedFoldersMenu() {
				return n.value;
			},
			setPinnedFolders: d,
			setPinnedFoldersLoading: f
		}), (e, t) => {
			let c = $n("MButton");
			return J(), X("div", Rb, [U("div", {
				ref_key: "menuRef",
				ref: n,
				class: "mjr-menu mjr-pinned-folders-menu",
				role: "menu"
			}, [i.value ? (J(), X("div", zb, Y(o.value), 1)) : r.value.length ? (J(!0), X(H, { key: 2 }, er(r.value, (e) => (J(), X("div", {
				key: e.id,
				class: "mjr-pinned-folder-row"
			}, [W(c, {
				type: "button",
				class: "mjr-menu-item mjr-pinned-folder-open",
				role: "menuitem",
				severity: "secondary",
				onClick: (t) => p(e)
			}, {
				default: K(() => [U("span", Vb, Y(e.label), 1), e.path ? (J(), X("span", Hb, Y(e.path), 1)) : G("", !0)]),
				_: 2
			}, 1032, ["onClick"]), W(c, {
				type: "button",
				class: "mjr-menu-item mjr-pinned-folder-unpin",
				role: "menuitem",
				severity: "danger",
				title: s.value,
				"aria-label": `${s.value}: ${e.label}`,
				onClick: (t) => m(e, t)
			}, {
				default: K(() => [...t[0] ||= [U("i", {
					class: "pi pi-times",
					"aria-hidden": "true"
				}, null, -1)]]),
				_: 1
			}, 8, [
				"title",
				"aria-label",
				"onClick"
			])]))), 128)) : (J(), X("div", Bb, Y(a.value), 1))], 512)]);
		};
	}
}), Wb = {
	class: "mjr-popover mjr-custom-popover",
	style: { display: "none" }
}, Gb = { class: "mjr-popover-row" }, Kb = { class: "mjr-popover-label" }, qb = { class: "mjr-popover-row mjr-popover-row--actions" }, Jb = /* @__PURE__ */ nr({
	__name: "CustomRootsPopover",
	setup(e, { expose: t }) {
		let n = $([{
			label: L("label.selectFolder", "Select folder..."),
			value: "",
			disabled: !1
		}]), r = $(""), i = $(!1), a = $(null), o = $(null), s = (e) => e?.$el || e || null, c = new EventTarget(), l = (e) => ({
			value: String(e?.value || ""),
			label: String(e?.textContent || e?.text || e?.label || ""),
			text: String(e?.text || e?.textContent || e?.label || ""),
			textContent: String(e?.textContent || e?.text || e?.label || ""),
			disabled: !!e?.disabled
		}), u = (e) => n.value.find((t) => String(t.value || "") === String(e || "")) || null, d = {
			get value() {
				return r.value;
			},
			set value(e) {
				let t = String(e || "");
				r.value = u(t) ? t : "";
			},
			get disabled() {
				return i.value;
			},
			set disabled(e) {
				i.value = !!e;
			},
			get options() {
				return n.value;
			},
			get selectedIndex() {
				return Math.max(0, n.value.findIndex((e) => String(e.value || "") === String(r.value || "")));
			},
			set selectedIndex(e) {
				let t = n.value[Number(e) || 0] || n.value[0];
				r.value = String(t?.value || "");
			},
			get selectedOptions() {
				let e = n.value[this.selectedIndex] || null;
				return e ? [e] : [];
			},
			get innerHTML() {
				return "";
			},
			set innerHTML(e) {
				n.value = [], r.value = "";
			},
			appendChild(e) {
				let t = l(e);
				return n.value = [...n.value, t], e;
			},
			querySelector(e) {
				return e === "option[value=\"\"]" ? u("") : null;
			},
			addEventListener(e, t, n) {
				c.addEventListener(e, t, n);
			},
			removeEventListener(e, t, n) {
				c.removeEventListener(e, t, n);
			},
			dispatchEvent(e) {
				return c.dispatchEvent(e);
			}
		};
		function f(e) {
			d.value = e;
			try {
				d.dispatchEvent(new Event("change"));
			} catch (e) {
				console.debug?.(e);
			}
		}
		return t({
			get customSelect() {
				return d;
			},
			get customAddBtn() {
				return s(a.value);
			},
			get customRemoveBtn() {
				return s(o.value);
			}
		}), (e, t) => {
			let s = $n("MSelect"), c = $n("MButton");
			return J(), X("div", Wb, [U("div", Gb, [U("div", Kb, Y(Q(L)("label.folder")), 1), W(s, {
				class: "mjr-select",
				"model-value": r.value,
				options: n.value,
				"option-label": "label",
				"option-value": "value",
				disabled: i.value,
				"onUpdate:modelValue": f
			}, null, 8, [
				"model-value",
				"options",
				"disabled"
			])]), U("div", qb, [W(c, {
				ref_key: "customAddBtnRef",
				ref: a,
				type: "button",
				class: "mjr-btn",
				severity: "secondary"
			}, {
				default: K(() => [mr(Y(Q(L)("btn.add")), 1)]),
				_: 1
			}, 512), W(c, {
				ref_key: "customRemoveBtnRef",
				ref: o,
				type: "button",
				class: "mjr-btn",
				severity: "secondary",
				disabled: ""
			}, {
				default: K(() => [mr(Y(Q(L)("btn.remove")), 1)]),
				_: 1
			}, 512)])]);
		};
	}
}), Yb = ["aria-label"], Xb = { class: "mjr-messages-head" }, Zb = { class: "mjr-messages-actions" }, Qb = ["title"], $b = { class: "mjr-messages-star-label" }, ex = {
	class: "mjr-messages-tabs",
	role: "tablist"
}, tx = { class: "mjr-messages-panels" }, nx = { class: "mjr-messages-empty" }, rx = "https://github.com/MajoorWaldi/ComfyUI-Majoor-AssetsManager", ix = /* @__PURE__ */ nr({
	__name: "MessagePopover",
	setup(e, { expose: t }) {
		let n = $(null), r = $(null), i = $(null), a = $(null), o = $(null), s = $(null), c = $(null), l = $(null), u = $(null), d = $(null), f = $(null), p = (e) => e?.$el || e || null;
		return t({
			get title() {
				return n.value;
			},
			get markReadBtn() {
				return p(r.value);
			},
			get messageTabBtn() {
				return p(i.value);
			},
			get messageTabBadge() {
				return a.value;
			},
			get historyTabBtn() {
				return p(o.value);
			},
			get historyTabBadge() {
				return s.value;
			},
			get historyTabCount() {
				return c.value;
			},
			get shortcutsTabBtn() {
				return p(l.value);
			},
			get messageList() {
				return u.value;
			},
			get historyPanel() {
				return d.value;
			},
			get shortcutsPanel() {
				return f.value;
			}
		}), (e, t) => {
			let p = $n("MButton"), m = $n("MDialog");
			return J(), X("div", {
				class: "mjr-popover mjr-messages-popover",
				id: "mjr-messages-popover",
				role: "dialog",
				"aria-label": Q(L)("label.messages", "Messages"),
				"aria-hidden": "true",
				tabindex: "-1",
				style: { display: "none" }
			}, [W(m, {
				visible: !0,
				modal: !1,
				"show-header": !1,
				closable: !1,
				"close-on-escape": !1,
				draggable: !1,
				"auto-z-index": !1,
				"append-to": "self",
				class: "mjr-inline-dialog mjr-messages-dialog",
				"content-class": "mjr-inline-dialog-content",
				pt: {
					mask: { class: "mjr-inline-dialog-mask" },
					root: { class: "mjr-inline-dialog-root" }
				}
			}, {
				default: K(() => [
					U("div", Xb, [U("div", {
						ref_key: "titleRef",
						ref: n,
						class: "mjr-messages-title"
					}, Y(Q(L)("label.messages", "Messages")), 513), U("div", Zb, [U("a", {
						href: rx,
						target: "_blank",
						rel: "noopener noreferrer",
						class: "mjr-btn mjr-messages-star-link",
						title: Q(L)("tooltip.starGithub", "Open GitHub and give a star")
					}, [t[0] ||= U("span", {
						class: "mjr-messages-star-icon",
						"aria-hidden": "true"
					}, "★", -1), U("span", $b, Y(Q(L)("btn.giveStar", "Give a star")), 1)], 8, Qb), W(p, {
						ref_key: "markReadBtnRef",
						ref: r,
						type: "button",
						class: "mjr-btn mjr-messages-mark-read-btn",
						severity: "secondary",
						title: Q(L)("tooltip.markMessagesRead", "Mark all messages as read")
					}, {
						default: K(() => [mr(Y(Q(L)("btn.markAllRead", "Mark all read")), 1)]),
						_: 1
					}, 8, ["title"])])]),
					U("div", ex, [
						W(p, {
							ref_key: "messageTabBtnRef",
							ref: i,
							type: "button",
							class: "mjr-messages-tab is-active",
							severity: "secondary",
							text: "",
							role: "tab",
							"aria-selected": "true",
							"aria-controls": "mjr-messages-panel",
							id: "mjr-messages-tab"
						}, {
							default: K(() => [U("span", null, Y(Q(L)("label.messages", "Messages")), 1), U("span", {
								ref_key: "messageTabBadgeRef",
								ref: a,
								class: "mjr-tab-count-badge",
								"aria-hidden": "true",
								style: { display: "none" }
							}, null, 512)]),
							_: 1
						}, 512),
						W(p, {
							ref_key: "historyTabBtnRef",
							ref: o,
							type: "button",
							class: "mjr-messages-tab",
							severity: "secondary",
							text: "",
							role: "tab",
							"aria-selected": "false",
							"aria-controls": "mjr-history-panel",
							id: "mjr-history-tab"
						}, {
							default: K(() => [
								U("span", null, Y(Q(L)("label.toastHistory", "History")), 1),
								U("span", {
									ref_key: "historyTabCountRef",
									ref: c,
									class: "mjr-tab-count-badge",
									"aria-hidden": "true",
									style: { display: "none" }
								}, null, 512),
								U("span", {
									ref_key: "historyTabBadgeRef",
									ref: s,
									class: "mjr-tab-unread-dot",
									"aria-hidden": "true",
									style: { display: "none" }
								}, null, 512)
							]),
							_: 1
						}, 512),
						W(p, {
							ref_key: "shortcutsTabBtnRef",
							ref: l,
							type: "button",
							class: "mjr-messages-tab",
							severity: "secondary",
							text: "",
							role: "tab",
							"aria-selected": "false",
							"aria-controls": "mjr-shortcuts-panel",
							id: "mjr-shortcuts-tab"
						}, {
							default: K(() => [mr(Y(Q(L)("msg.shortcuts.title", "Shortcut Guide")), 1)]),
							_: 1
						}, 512)
					]),
					U("div", tx, [
						U("div", {
							ref_key: "messageListRef",
							ref: u,
							class: "mjr-messages-list",
							id: "mjr-messages-panel",
							role: "tabpanel",
							"aria-labelledby": "mjr-messages-tab"
						}, [U("div", nx, Y(Q(L)("msg.noMessages", "No messages for now.")), 1)], 512),
						U("div", {
							ref_key: "historyPanelRef",
							ref: d,
							class: "mjr-messages-history-panel",
							id: "mjr-history-panel",
							role: "tabpanel",
							"aria-labelledby": "mjr-history-tab",
							hidden: ""
						}, null, 512),
						U("div", {
							ref_key: "shortcutsPanelRef",
							ref: f,
							class: "mjr-messages-shortcuts-panel",
							id: "mjr-shortcuts-panel",
							role: "tabpanel",
							"aria-labelledby": "mjr-shortcuts-tab",
							hidden: ""
						}, null, 512)
					])
				]),
				_: 1
			})], 8, Yb);
		};
	}
}), ax = { class: "mjr-am-header-row" }, ox = { class: "mjr-am-header-left" }, sx = ["title"], cx = { class: "mjr-title-full" }, lx = { class: "mjr-title-short" }, ux = ["data-mjr-version-channel", "title"], dx = { class: "mjr-tabs" }, fx = { class: "mjr-am-header-tools" }, px = {
	class: "mjr-popover-anchor",
	style: { display: "none" }
}, mx = { class: "mjr-popover-anchor" }, hx = { class: "mjr-popover-anchor" }, gx = { class: "mjr-popover-anchor" }, _x = { class: "mjr-popover-anchor" }, vx = { class: "mjr-popover-anchor" }, yx = "mjr-am-version-badge-label", bx = "V", xx = /* @__PURE__ */ nr({
	__name: "HeaderSection",
	setup(e, { expose: t }) {
		let n = null;
		function r() {
			return n ||= Promise.resolve({}).catch((e) => {
				throw n = null, e;
			}), n;
		}
		function i(e, t = "") {
			let n = String(e || "").trim().toLowerCase(), r = String(t || "").trim().toLowerCase();
			return [
				"nightly",
				"dev",
				"alpha",
				"experimental"
			].some((e) => n.includes(e) || r.includes(e)) || n.includes("+") || n.length > 10 && /^[a-f0-9]+$/i.test(n);
		}
		function a() {
			try {
				if (typeof window < "u" && window?.MajoorAssetsManagerBranch) return String(window.MajoorAssetsManagerBranch);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (typeof process < "u" && process?.env?.MAJOR_ASSETS_MANAGER_BRANCH) return String(process.env.MAJOR_ASSETS_MANAGER_BRANCH);
			} catch (e) {
				console.debug?.(e);
			}
			return "";
		}
		let o = {
			name_asc: "pi pi-sort-alpha-down",
			name_desc: "pi pi-sort-alpha-up",
			mtime_asc: "pi pi-sort-amount-up-alt",
			rating_desc: "pi pi-star-fill",
			size_desc: "pi pi-sort-numeric-down-alt",
			size_asc: "pi pi-sort-numeric-up-alt"
		}, s = vg(), c = a() === "nightly", l = $(null), u = $(null), d = $(null), f = $(null), p = $(null), m = $(null), h = $(null), g = $(null), _ = $(null), v = $(null), y = $(null), b = $(null), x = $(null), S = $(null), C = $(null), w = $(null), T = $(null), E = $(null), D = $(null), O = $(null), k = $(null), j = $(null), M = $(null), N = $(null), ee = $(null), P = $(null), F = (e) => e?.$el || e || null, te = $(c ? "nightly" : "v?"), ne = $(c ? "nightly" : "stable"), re = $(!1), ae = $(!1), oe = q(() => o[s.sort] ?? "pi pi-sort-amount-down"), se = q(() => String(s.viewScope || s.scope || "output").toLowerCase()), ce = q(() => se.value === "similar" || Array.isArray(s.similarResults) && s.similarResults.length > 0 || !!s.similarTitle), le = q(() => {
			let e = String(s.similarSourceAssetId || "");
			return e.startsWith("stack:") || e.startsWith("duplicates:") || e.startsWith("group:") || e.startsWith("node:") ? "group" : "similar";
		}), ue = q(() => le.value === "group" ? L("tab.group", "Group") : L("tab.similar", "Similar")), de = q(() => le.value === "group" ? L("tooltip.tab.group", "Browse current grouped assets") : L("tooltip.tab.similar", "Browse current similar findings")), fe = {
			get tabAll() {
				return F(k.value);
			},
			get tabInputs() {
				return F(j.value);
			},
			get tabOutputs() {
				return F(M.value);
			},
			get tabCustom() {
				return F(N.value);
			},
			get tabWorkflow() {
				return F(ee.value);
			},
			get tabSimilar() {
				return F(P.value);
			}
		}, pe = q(() => ({
			position: "relative",
			fontSize: "10px",
			opacity: re.value ? "1" : "0.6",
			marginLeft: "6px",
			padding: "2px 5px",
			borderRadius: "4px",
			background: re.value ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.08)",
			color: "inherit",
			textDecoration: "none",
			cursor: "pointer",
			transition: "opacity 0.2s, background 0.2s",
			verticalAlign: "middle"
		})), me = q(() => ae.value ? L("tooltip.closeMFV", "Close Majoor Floating Viewer") : L("tooltip.openMFV", "Open Majoor Floating Viewer")), he = q(() => "pi pi-eye"), ge = q(() => L("tooltip.openMajoorSettings", "Open Majoor Assets Manager settings"));
		async function _e() {
			let e = Ce();
			if (!e || typeof e != "object") {
				A(L("toast.workflowSerializeFailed", "Could not read the current ComfyUI workflow."), "error");
				return;
			}
			let t = await Hv({
				workflow: e,
				name: String(e?.name || e?.title || "workflow").trim()
			}), n = String(t?.name || "").trim();
			if (!n) return;
			let r = await ie({
				workflow: e,
				name: n,
				task: t?.task || "",
				model_family: t?.model_family || "",
				provider: t?.provider || "",
				runs_on: t?.runs_on || "",
				notes: t?.notes || ""
			}, { timeoutMs: 3e4 });
			if (!r?.ok) A(r?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
			else {
				A(L("toast.workflowSaved", "Workflow saved"), "success", 1800);
				try {
					window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-save" } }));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		async function ve() {
			let e = "";
			try {
				let t = await it(R.BROWSE_FOLDER, {});
				t?.ok && (e = String(t?.data?.path || "").trim());
			} catch (e) {
				console.debug?.(e);
			}
			if (!e) {
				let t = await Dt(L("dialog.enterWorkflowRootPath", "Workflow root folder"), "", L("tab.workflow", "Workflow"));
				e = String(t || "").trim();
			}
			if (!e) return;
			let t = await Oe(e, { timeoutMs: 3e4 });
			if (!t?.ok) A(t?.error || L("toast.failedSetWorkflowRoots", "Failed to set workflow roots"), "error");
			else {
				try {
					let n = jt();
					n.paths = n.paths || {}, n.paths.workflowRoots = String(t?.data?.workflow_roots_text || e).trim(), wt(n), window.dispatchEvent(new CustomEvent("mjr-settings-changed", { detail: {
						key: "paths.workflowRoots",
						value: e
					} })), window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-root-pick" } }));
				} catch (e) {
					console.debug?.(e);
				}
				A(L("toast.workflowRootsSaved", "Workflow roots saved"), "success", 1800);
			}
		}
		function ye() {
			let e = x.value;
			if (e) try {
				e.value = "", e.click();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function be(e) {
			return new Promise((t, n) => {
				let r = new FileReader();
				r.onload = () => {
					try {
						t(JSON.parse(String(r.result || "")));
					} catch (e) {
						n(e);
					}
				}, r.onerror = () => n(r.error || /* @__PURE__ */ Error("Failed to read workflow file")), r.readAsText(e, "utf-8");
			});
		}
		async function xe(e) {
			let t = Array.from(e?.target?.files || []).filter((e) => String(e?.name || "").toLowerCase().endsWith(".json"));
			if (!t.length) return;
			let n = 0;
			for (let e of t) try {
				let t = await be(e);
				if (!t || typeof t != "object") {
					A(L("toast.workflowImportInvalid", "Invalid workflow JSON."), "error");
					continue;
				}
				let r = String(e.name || "workflow.json").replace(/\.json$/i, "").trim() || "workflow", i = await ie({
					workflow: t,
					name: r
				}, { timeoutMs: 3e4 });
				if (!i?.ok) {
					A(i?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
					continue;
				}
				n += 1;
			} catch (e) {
				console.debug?.(e), A(L("toast.workflowImportInvalid", "Invalid workflow JSON."), "error");
			}
			if (n > 0) {
				A(n === 1 ? L("toast.workflowImported", "Workflow imported") : L("toast.workflowsImported", "{count} workflows imported", { count: n }), "success", 1800);
				try {
					window.dispatchEvent(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-import" } }));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		function Se(e, { channel: t = "" } = {}) {
			te.value = String(e || ""), t && (ne.value = t);
		}
		function we(e) {
			r().then((t) => {
				let n = ne.value.toLowerCase() === "nightly" || te.value.toLowerCase() === "nightly";
				if (!e && !n) {
					let e = (typeof t?.version == "string" ? t.version.trim() : "") || "";
					e && Se(`v${e}`, { channel: "stable" });
				}
			}).catch(() => {
				n = null;
			});
		}
		async function Te(e) {
			try {
				let t = await I(R.VERSION, { cache: "no-cache" });
				if (!t?.ok) return;
				let n = String(t.data?.version || "").trim();
				if (i(n, String(t.data?.branch || "").trim().toLowerCase()) || e) {
					Se("nightly", { channel: "nightly" });
					return;
				}
				n && Se(n.startsWith("v") ? n : `v${n}`, { channel: "stable" });
			} catch {}
		}
		function Ee() {
			try {
				Bt(F(g.value), me.value, bx);
			} catch (e) {
				console.debug?.(e);
			}
		}
		function De() {
			try {
				if (typeof document > "u") return;
				ae.value = !!document.querySelector(".mjr-mfv.is-visible");
			} catch (e) {
				console.debug?.(e);
			}
		}
		function ke(e) {
			ae.value = !!e?.detail?.visible;
		}
		function Ae() {
			window.dispatchEvent(new CustomEvent("mjr:add-indexed-folders"));
		}
		function je() {
			window.dispatchEvent(new CustomEvent(V.MFV_TOGGLE));
		}
		function Me() {
			Ut();
		}
		function Ne() {
			try {
				typeof window < "u" && window.removeEventListener(V.MFV_VISIBILITY_CHANGED, ke);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return sr(ae, () => {
			Ee();
		}), Qn(async () => {
			await Jn(), De(), Ee(), we(c), Te(c);
			try {
				typeof window < "u" && window.addEventListener(V.MFV_VISIBILITY_CHANGED, ke);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				l.value._mjrVersionUpdateCleanup = Ne;
			} catch (e) {
				console.debug?.(e);
			}
		}), ar(() => {
			Ne();
		}), t({
			isVueHeader: !0,
			get header() {
				return l.value;
			},
			get headerActions() {
				return u.value;
			},
			get tabButtons() {
				return fe;
			},
			get customMenuBtn() {
				return F(d.value);
			},
			get filterBtn() {
				return F(f.value);
			},
			get sortBtn() {
				return F(p.value);
			},
			get collectionsBtn() {
				return F(m.value);
			},
			get pinnedFoldersBtn() {
				return F(h.value);
			},
			get messageBtn() {
				return F(_.value);
			},
			get settingsBtn() {
				return F(v.value);
			},
			get customPopover() {
				return D.value?.$el ?? null;
			},
			get customSelect() {
				return D.value?.customSelect ?? null;
			},
			get customAddBtn() {
				return D.value?.customAddBtn ?? null;
			},
			get customRemoveBtn() {
				return D.value?.customRemoveBtn ?? null;
			},
			get filterPopover() {
				return w.value?.$el ?? null;
			},
			get kindSelect() {
				return w.value?.kindSelect ?? null;
			},
			get wfCheckbox() {
				return w.value?.wfCheckbox ?? null;
			},
			get workflowTypeSelect() {
				return w.value?.workflowTypeSelect ?? null;
			},
			get workflowIdInput() {
				return w.value?.workflowIdInput ?? null;
			},
			get workflowModelInput() {
				return w.value?.workflowModelInput ?? null;
			},
			get workflowRunsOnSelect() {
				return w.value?.workflowRunsOnSelect ?? null;
			},
			get ratingSelect() {
				return w.value?.ratingSelect ?? null;
			},
			get minSizeInput() {
				return w.value?.minSizeInput ?? null;
			},
			get maxSizeInput() {
				return w.value?.maxSizeInput ?? null;
			},
			get resolutionPresetSelect() {
				return w.value?.resolutionPresetSelect ?? null;
			},
			get minWidthInput() {
				return w.value?.minWidthInput ?? null;
			},
			get minHeightInput() {
				return w.value?.minHeightInput ?? null;
			},
			get maxWidthInput() {
				return w.value?.maxWidthInput ?? null;
			},
			get maxHeightInput() {
				return w.value?.maxHeightInput ?? null;
			},
			get dateRangeSelect() {
				return w.value?.dateRangeSelect ?? null;
			},
			get dateExactInput() {
				return w.value?.dateExactInput ?? null;
			},
			get agendaContainer() {
				return w.value?.agendaContainer ?? null;
			},
			get sortPopover() {
				return C.value?.$el ?? null;
			},
			sortMenu: document.createElement("div"),
			get collectionsPopover() {
				return T.value?.$el ?? null;
			},
			get refreshCollectionsPopover() {
				return T.value?.refresh ?? null;
			},
			get pinnedFoldersPopover() {
				return E.value?.$el ?? null;
			},
			get pinnedFoldersController() {
				return E.value ?? null;
			},
			get pinnedFoldersMenu() {
				return E.value?.pinnedFoldersMenu ?? null;
			},
			get messagePopover() {
				return O.value?.$el ?? null;
			},
			get messagePopoverTitle() {
				return O.value?.title ?? null;
			},
			get messageTabBtn() {
				return O.value?.messageTabBtn ?? null;
			},
			get messageTabBadge() {
				return O.value?.messageTabBadge ?? null;
			},
			get historyTabBtn() {
				return O.value?.historyTabBtn ?? null;
			},
			get historyTabBadge() {
				return O.value?.historyTabBadge ?? null;
			},
			get historyTabCount() {
				return O.value?.historyTabCount ?? null;
			},
			get historyPanel() {
				return O.value?.historyPanel ?? null;
			},
			get shortcutsTabBtn() {
				return O.value?.shortcutsTabBtn ?? null;
			},
			get messageList() {
				return O.value?.messageList ?? null;
			},
			get shortcutsPanel() {
				return O.value?.shortcutsPanel ?? null;
			},
			get markReadBtn() {
				return O.value?.markReadBtn ?? null;
			},
			get searchSection() {
				return S.value?.searchSection ?? null;
			},
			get searchInputEl() {
				return S.value?.searchInputEl ?? null;
			},
			get similarBtn() {
				return S.value?.similarBtn ?? null;
			},
			get similarPopover() {
				return S.value?.similarPopover ?? null;
			},
			get similarFindBtn() {
				return S.value?.similarFindBtn ?? null;
			},
			get similarDuplicatesBtn() {
				return S.value?.similarDuplicatesBtn ?? null;
			},
			get similarSameNodeBtn() {
				return S.value?.similarSameNodeBtn ?? null;
			},
			get similarSameWorkflowBtn() {
				return S.value?.similarSameWorkflowBtn ?? null;
			},
			setSemanticEnabled(e) {
				S.value?.setSemanticEnabled?.(e);
			},
			_headerDispose: Ne
		}), (e, t) => {
			let n = $n("MButton");
			return J(), X(H, null, [U("div", {
				ref_key: "headerRef",
				ref: l,
				class: "mjr-am-header"
			}, [U("div", ax, [U("div", ox, [
				t[2] ||= U("i", {
					class: "mjr-am-header-icon pi pi-folder",
					"aria-hidden": "true"
				}, null, -1),
				U("div", {
					class: "mjr-am-header-title",
					title: Q(L)("manager.title")
				}, [U("span", cx, Y(Q(L)("manager.title")), 1), U("span", lx, Y(Q(L)("manager.compactTitle", "Assets")), 1)], 8, sx),
				U("a", {
					href: "https://ko-fi.com/majoorwaldi",
					target: "_blank",
					rel: "noopener noreferrer",
					class: "mjr-am-version-badge",
					"data-mjr-version-channel": ne.value,
					title: Q(L)("tooltip.supportKofi"),
					style: pr(pe.value),
					onMouseenter: t[0] ||= (e) => re.value = !0,
					onMouseleave: t[1] ||= (e) => re.value = !1
				}, [U("span", { class: Z(yx) }, Y(te.value), 1)], 44, ux)
			]), U("div", {
				ref_key: "headerActionsRef",
				ref: u,
				class: "mjr-am-header-actions"
			}, [U("div", dx, [
				W(n, {
					ref_key: "tabAllRef",
					ref: k,
					type: "button",
					class: Z(["mjr-tab", { "is-active": se.value === "all" }]),
					severity: "secondary",
					text: "",
					"data-scope": "all",
					title: Q(L)("tooltip.tab.all")
				}, {
					default: K(() => [mr(Y(Q(L)("tab.all")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				W(n, {
					ref_key: "tabInputsRef",
					ref: j,
					type: "button",
					class: Z(["mjr-tab", { "is-active": se.value === "input" }]),
					severity: "secondary",
					text: "",
					"data-scope": "input",
					title: Q(L)("tooltip.tab.input")
				}, {
					default: K(() => [mr(Y(Q(L)("tab.input")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				W(n, {
					ref_key: "tabOutputsRef",
					ref: M,
					type: "button",
					class: Z(["mjr-tab", { "is-active": se.value === "output" }]),
					severity: "secondary",
					text: "",
					"data-scope": "output",
					title: Q(L)("tooltip.tab.output")
				}, {
					default: K(() => [mr(Y(Q(L)("tab.output")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				W(n, {
					ref_key: "tabCustomRef",
					ref: N,
					type: "button",
					class: Z(["mjr-tab", { "is-active": se.value === "custom" }]),
					severity: "secondary",
					text: "",
					"data-scope": "custom",
					title: Q(L)("tooltip.tab.custom")
				}, {
					default: K(() => [mr(Y(Q(L)("tab.custom")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				W(n, {
					ref_key: "tabWorkflowRef",
					ref: ee,
					type: "button",
					class: Z(["mjr-tab", { "is-active": se.value === "workflow" }]),
					severity: "secondary",
					text: "",
					"data-scope": "workflow",
					title: Q(L)("tooltip.tab.workflow", "Browse saved workflows")
				}, {
					default: K(() => [mr(Y(Q(L)("tab.workflow", "Workflow")), 1)]),
					_: 1
				}, 8, ["class", "title"]),
				W(n, {
					ref_key: "tabSimilarRef",
					ref: P,
					type: "button",
					class: Z(["mjr-tab", { "is-active": se.value === "similar" }]),
					severity: "secondary",
					text: "",
					"data-scope": "similar",
					style: pr({ display: ce.value ? "" : "none" }),
					title: de.value
				}, {
					default: K(() => [mr(Y(ue.value), 1)]),
					_: 1
				}, 8, [
					"class",
					"style",
					"title"
				])
			]), U("div", fx, [
				se.value === "workflow" ? (J(), Yn(n, {
					key: 0,
					ref_key: "saveWorkflowBtnRef",
					ref: y,
					type: "button",
					class: "mjr-icon-btn mjr-save-workflow-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("tooltip.saveCurrentWorkflow", "Save current workflow"),
					"aria-label": Q(L)("tooltip.saveCurrentWorkflow", "Save current workflow"),
					onClick: _e
				}, {
					default: K(() => [...t[3] ||= [U("i", {
						class: "pi pi-save",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])) : G("", !0),
				se.value === "workflow" ? (J(), Yn(n, {
					key: 1,
					ref_key: "pickWorkflowRootBtnRef",
					ref: b,
					type: "button",
					class: "mjr-icon-btn mjr-pick-workflow-root-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("tooltip.pickWorkflowRoot", "Pick saved workflow root"),
					"aria-label": Q(L)("tooltip.pickWorkflowRoot", "Pick saved workflow root"),
					onClick: ve
				}, {
					default: K(() => [...t[4] ||= [U("i", {
						class: "pi pi-folder-plus",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])) : G("", !0),
				se.value === "workflow" ? (J(), Yn(n, {
					key: 2,
					type: "button",
					class: "mjr-icon-btn mjr-import-workflow-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("tooltip.importWorkflow", "Import workflow"),
					"aria-label": Q(L)("tooltip.importWorkflow", "Import workflow"),
					onClick: ye
				}, {
					default: K(() => [...t[5] ||= [U("i", {
						class: "pi pi-upload",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])) : G("", !0),
				U("input", {
					ref_key: "importWorkflowInputRef",
					ref: x,
					type: "file",
					accept: ".json,application/json",
					multiple: "",
					style: { display: "none" },
					onChange: xe
				}, null, 544),
				U("div", px, [W(n, {
					ref_key: "customMenuBtnRef",
					ref: d,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("tooltip.browserFolders"),
					"aria-label": Q(L)("tooltip.browserFolders")
				}, {
					default: K(() => [...t[6] ||= [U("i", {
						class: "pi pi-folder-open",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), W(Jb, {
					ref_key: "customPopoverRef",
					ref: D
				}, null, 512)]),
				W(n, {
					ref_key: "mfvBtnRef",
					ref: g,
					type: "button",
					class: Z(["mjr-icon-btn", { "mjr-mfv-btn-active": ae.value }]),
					severity: "secondary",
					text: "",
					rounded: "",
					title: me.value,
					"aria-label": me.value,
					onClick: je
				}, {
					default: K(() => [U("i", {
						class: Z(he.value),
						"aria-hidden": "true"
					}, null, 2)]),
					_: 1
				}, 8, [
					"class",
					"title",
					"aria-label"
				]),
				W(n, {
					type: "button",
					class: "mjr-icon-btn mjr-add-indexed-folder-btn",
					"data-testid": "mjr-add-indexed-folder",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("tooltip.addIndexedFolder", "Add indexed folder"),
					"aria-label": Q(L)("tooltip.addIndexedFolder", "Add indexed folder"),
					onClick: Ae
				}, {
					default: K(() => [...t[7] ||= [U("i", {
						class: "pi pi-plus-circle",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]),
				U("div", mx, [W(n, {
					ref_key: "messageBtnRef",
					ref: _,
					type: "button",
					class: "mjr-icon-btn mjr-message-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("tooltip.openMessages", "Messages and updates"),
					"aria-label": Q(L)("tooltip.openMessages", "Messages and updates")
				}, {
					default: K(() => [...t[8] ||= [U("i", {
						class: "pi pi-info-circle",
						"aria-hidden": "true"
					}, null, -1), U("span", {
						class: "mjr-message-badge",
						style: { display: "none" },
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), W(ix, {
					ref_key: "messagePopoverRef",
					ref: O
				}, null, 512)]),
				W(n, {
					ref_key: "settingsBtnRef",
					ref: v,
					type: "button",
					class: "mjr-icon-btn mjr-settings-shortcut-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: ge.value,
					"aria-label": ge.value,
					onClick: Me
				}, {
					default: K(() => [...t[9] ||= [U("i", {
						class: "pi pi-cog",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"])
			])], 512)])], 512), W(iy, {
				ref_key: "searchBarRef",
				ref: S
			}, {
				"filter-anchor": K(() => [U("div", hx, [W(n, {
					ref_key: "filterBtnRef",
					ref: f,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("label.filters"),
					"aria-label": Q(L)("label.filters")
				}, {
					default: K(() => [...t[10] ||= [U("i", {
						class: "pi pi-filter",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), W(nb, {
					ref_key: "filterPopoverRef",
					ref: w
				}, null, 512)])]),
				"sort-anchor": K(() => [U("div", gx, [W(n, {
					ref_key: "sortBtnRef",
					ref: p,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("label.sort"),
					"aria-label": Q(L)("label.sort")
				}, {
					default: K(() => [U("i", {
						class: Z(oe.value),
						"aria-hidden": "true"
					}, null, 2)]),
					_: 1
				}, 8, ["title", "aria-label"]), W(sy, {
					ref_key: "sortPopoverRef",
					ref: C
				}, null, 512)])]),
				"collections-anchor": K(() => [U("div", _x, [W(n, {
					ref_key: "collectionsBtnRef",
					ref: m,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("label.collections"),
					"aria-label": Q(L)("label.collections")
				}, {
					default: K(() => [...t[11] ||= [U("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), W(Lb, {
					ref_key: "collectionsPopoverRef",
					ref: T
				}, null, 512)])]),
				"pinned-folders-anchor": K(() => [U("div", vx, [W(n, {
					ref_key: "pinnedFoldersBtnRef",
					ref: h,
					type: "button",
					class: "mjr-icon-btn",
					severity: "secondary",
					text: "",
					rounded: "",
					title: Q(L)("tooltip.pinnedFolders"),
					"aria-label": Q(L)("tooltip.pinnedFolders")
				}, {
					default: K(() => [...t[12] ||= [U("i", {
						class: "pi pi-folder",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title", "aria-label"]), W(Ub, {
					ref_key: "pinnedFoldersPopoverRef",
					ref: E
				}, null, 512)])]),
				_: 1
			}, 512)], 64);
		};
	}
}), Sx = (e) => {
	try {
		return String(e ?? "");
	} catch {
		return "";
	}
}, Cx = (e) => {
	let t = String(e || "");
	return L(t === "name_asc" ? "sort.nameAZ" : t === "name_desc" ? "sort.nameZA" : t === "mtime_asc" ? "sort.oldest" : "sort.newest");
}, wx = (e) => {
	let t = String(e || "").toLowerCase();
	return t === "similar" ? L("scope.similar", "Similar") : t === "custom" ? L("scope.customBrowser") : t === "workflow" ? L("scope.workflow", "Workflow") : L(t === "all" ? "tab.all" : t === "input" || t === "inputs" ? "scope.input" : "scope.output");
};
function Tx({ label: e, value: t, onClear: n } = {}) {
	let r = document.createElement("div");
	r.className = "mjr-context-pill";
	let i = document.createElement("span");
	if (i.className = "mjr-context-pill-text", i.textContent = t != null && String(t).length ? `${e}: ${String(t)}` : String(e || ""), r.appendChild(i), typeof n == "function") {
		let t = document.createElement("button");
		t.type = "button", t.className = "mjr-context-pill-x", t.title = L("tooltip.clearFilter", { label: e || L("label.filters") }), t.setAttribute("aria-label", L("tooltip.clearFilter", { label: e || L("label.filters") })), t.textContent = "x", t.addEventListener("click", (e) => {
			try {
				e.preventDefault(), e.stopPropagation();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				n();
			} catch (e) {
				console.debug?.(e);
			}
		}), r.appendChild(t);
	}
	return r;
}
function Ex() {
	let e = document.createElement("div");
	return e.className = "mjr-am-context-pills", {
		wrap: e,
		update: ({ state: t, rawQuery: n = "", actions: r = null } = {}) => {
			let i = r && typeof r == "object" ? r : {}, a = Sx(n || "").trim(), o = a.length > 0 && a !== "*", s = !!(Sx(t?.kindFilter || "").trim() || t?.workflowOnly || (Number(t?.minRating || 0) || 0) > 0 || (Number(t?.minSizeMB || 0) || 0) > 0 || (Number(t?.maxSizeMB || 0) || 0) > 0 || (Number(t?.minWidth || 0) || 0) > 0 || (Number(t?.minHeight || 0) || 0) > 0 || (Number(t?.maxWidth || 0) || 0) > 0 || (Number(t?.maxHeight || 0) || 0) > 0 || Sx(t?.workflowType || "").trim() || Sx(t?.workflowId || "").trim() || Sx(t?.workflowModelFilter || "").trim() || Sx(t?.workflowRunsOnFilter || "").trim() || Sx(t?.dateRangeFilter || "").trim() || Sx(t?.dateExactFilter || "").trim()), c = Sx(t?.sort || "mtime_desc").trim() !== "mtime_desc", l = Sx(t?.collectionId || "").trim().length > 0, u = String(t?.viewScope || t?.scope || "output").toLowerCase(), d = u === "similar", f = u === "custom", p = u !== "output", m = Sx(t?.similarSourceAssetId || "").trim();
			if (o || s || c || l || p || d || e.childElementCount) {
				try {
					e.replaceChildren();
				} catch (e) {
					console.debug?.(e);
				}
				if (!f && l && e.appendChild(Tx({
					label: L("label.collections"),
					value: Sx(t?.collectionName || t?.collectionId || "").trim(),
					onClear: () => i?.clearCollection?.()
				})), d && e.appendChild(Tx({
					label: L("search.findSimilar", "Find Similar"),
					value: m ? L("search.similarReference", "Reference #{id}", { id: m }) : L("scope.similar", "Similar"),
					onClear: () => i?.clearSimilarScope?.()
				})), p && e.appendChild(Tx({
					label: L("label.scope"),
					value: wx(u || "output"),
					onClear: () => d ? i?.clearSimilarScope?.() : i?.clearScope?.()
				})), o && e.appendChild(Tx({
					label: L("label.query"),
					value: a,
					onClear: () => i?.clearQuery?.()
				})), Sx(t?.kindFilter || "").trim() && e.appendChild(Tx({
					label: L("label.type"),
					value: Sx(t?.kindFilter || "").trim(),
					onClear: () => i?.clearKind?.()
				})), Number(t?.minRating || 0) > 0 && e.appendChild(Tx({
					label: L("label.rating"),
					value: `>= ${Number(t?.minRating || 0)}`,
					onClear: () => i?.clearMinRating?.()
				})), t?.workflowOnly && e.appendChild(Tx({
					label: L("label.workflow"),
					value: L("label.only"),
					onClear: () => i?.clearWorkflowOnly?.()
				})), Sx(t?.workflowType || "").trim() && e.appendChild(Tx({
					label: L("label.workflowType"),
					value: Sx(t?.workflowType || "").trim(),
					onClear: () => i?.clearWorkflowType?.()
				})), Sx(t?.workflowId || "").trim()) {
					let n = Sx(t?.workflowId || "").trim();
					e.appendChild(Tx({
						label: L("label.sameWorkflow", "Generated with Same Workflow"),
						value: n.length > 18 ? `${n.slice(0, 8)}...${n.slice(-6)}` : n,
						onClear: () => i?.clearWorkflowId?.()
					}));
				}
				if (Sx(t?.workflowModelFilter || "").trim() && e.appendChild(Tx({
					label: L("label.workflowModelFamily", "Model family"),
					value: Sx(t?.workflowModelFilter || "").trim(),
					onClear: () => i?.clearWorkflowModel?.()
				})), Sx(t?.workflowRunsOnFilter || "").trim() && e.appendChild(Tx({
					label: L("label.workflowRunsOn", "Runs on"),
					value: Sx(t?.workflowRunsOnFilter || "").trim(),
					onClear: () => i?.clearWorkflowRunsOn?.()
				})), (Number(t?.minSizeMB || 0) || 0) > 0 || (Number(t?.maxSizeMB || 0) || 0) > 0) {
					let n = Number(t?.minSizeMB || 0) || 0, r = Number(t?.maxSizeMB || 0) || 0, a = n > 0 && r > 0 ? `${n}-${r} MB` : n > 0 ? `>= ${n} MB` : `<= ${r} MB`;
					e.appendChild(Tx({
						label: L("sidebar.size"),
						value: a,
						onClear: () => i?.clearSize?.()
					}));
				}
				if ((Number(t?.minWidth || 0) || 0) > 0 || (Number(t?.minHeight || 0) || 0) > 0 || (Number(t?.maxWidth || 0) || 0) > 0 || (Number(t?.maxHeight || 0) || 0) > 0) {
					let n = String(t?.resolutionCompare || "gte") === "lte", r = Number(n ? t?.maxWidth : t?.minWidth || 0) || 0, a = Number(n ? t?.maxHeight : t?.minHeight || 0) || 0;
					e.appendChild(Tx({
						label: L("label.resolution"),
						value: `${n ? "<=" : ">="} ${r || 0}x${a || 0} px`,
						onClear: () => i?.clearResolution?.()
					}));
				}
				Sx(t?.dateRangeFilter || "").trim() && e.appendChild(Tx({
					label: L("sidebar.date"),
					value: Sx(t?.dateRangeFilter || "").trim(),
					onClear: () => i?.clearDateRange?.()
				})), Sx(t?.dateExactFilter || "").trim() && e.appendChild(Tx({
					label: L("label.day"),
					value: Sx(t?.dateExactFilter || "").trim(),
					onClear: () => i?.clearDateExact?.()
				})), c && e.appendChild(Tx({
					label: L("label.sort"),
					value: Cx(t?.sort),
					onClear: () => i?.clearSort?.()
				}));
			}
		}
	};
}
// ui/vue/components/panel/summaryBarState.ts
var Dx = (e, t = "") => L(e, t, void 0), Ox = (e) => {
	try {
		return String(e ?? "");
	} catch {
		return "";
	}
}, kx = (e) => {
	let t = String(e || "").toLowerCase();
	return t === "similar" ? Dx("scope.similar", "Similar") : t === "workflow" ? Dx("scope.workflow", "Workflow") : Dx(t === "input" || t === "inputs" ? "scope.input" : t === "custom" ? "scope.customBrowser" : t === "all" ? "tab.all" : "scope.output");
};
function Ax(e) {
	try {
		let t = e?._mjrGetRenderedCards;
		if (typeof t == "function") {
			let e = t();
			return Array.isArray(e) ? e : [];
		}
	} catch (e) {
		console.debug?.(e);
	}
	return [];
}
function jx(e) {
	try {
		let t = String(e?.dataset?.mjrSelectedAssetIds || "").trim();
		if (t) {
			let e = JSON.parse(t);
			if (Array.isArray(e)) return e.length;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		if (String(e?.dataset?.mjrSelectedAssetId || "").trim()) return 1;
	} catch (e) {
		console.debug?.(e);
	}
	return 0;
}
function Mx({ state: e, gridContainer: t, context: n = null } = {}) {
	let r = Ax(t), i = (() => {
		try {
			let e = 0;
			for (let t of r) String(t?._mjrAsset?.kind || "").toLowerCase() === "folder" && (e += 1);
			return {
				total: r.length,
				folders: e
			};
		} catch {
			return {
				total: 0,
				folders: 0
			};
		}
	})(), a = Number(r.length || 0) || 0, o = (() => {
		try {
			let t = Array.isArray(e?.selectedAssetIds) ? e.selectedAssetIds.length : 0;
			if (t > 0) return t;
		} catch (e) {
			console.debug?.(e);
		}
		return jx(t);
	})(), s = Number(t?.dataset?.mjrTotal || 0) || Math.max(0, Number(e?.lastGridTotal ?? 0) || 0), c = Number(t?.dataset?.mjrShown || 0) || Math.max(0, Number(e?.lastGridCount ?? 0) || 0) || a, l = String(e?.viewScope || e?.scope || t?.dataset?.mjrScope || "output").toLowerCase(), u = s && s >= c ? `${c}/${s}` : `${c}`, d = [`${c > 0 && i.total > 0 && i.folders === i.total ? Dx("summary.folders") : Dx("summary.assets")}: ${u}`];
	o > 0 && d.push(`${Dx("summary.selected")}: ${o}`), d.push(kx(l));
	try {
		let e = Number(t?.dataset?.mjrHiddenPngSiblings || 0) || 0;
		String(t?.dataset?.mjrHidePngSiblingsEnabled || "") === "1" && e > 0 && d.push(`${Dx("summary.hidden")}: ${e}`);
	} catch (e) {
		console.debug?.(e);
	}
	let f = n?.duplicatesAlert || null, p = Number(f?.exactCount || 0) || 0, m = Number(f?.similarCount || 0) || 0, h = l !== "similar" && (p > 0 || m > 0);
	return {
		shown: c,
		total: s,
		activeScope: l,
		summaryText: d.filter(Boolean).join(" | "),
		duplicateText: h ? `${Dx("summary.duplicates")}: ${p} | ${Dx("summary.similar")}: ${m}` : "",
		showDuplicates: h,
		rawQuery: Ox(n?.rawQuery || "").trim()
	};
}
// ui/vue/components/panel/SummaryBarSection.vue?vue&type=script&setup=true&lang.ts
var Nx = {
	key: 2,
	class: "mjr-folder-breadcrumb-separator"
}, Px = {
	key: 0,
	class: "mjr-folder-breadcrumb-separator"
}, Fx = { class: "mjr-am-summary-left" }, Ix = { class: "mjr-am-summary-text" }, Lx = { class: "mjr-am-summary-right" }, Rx = ["aria-label"], zx = /* @__PURE__ */ nr({
	__name: "SummaryBarSection",
	setup(e, { expose: t }) {
		let n = vg(), r = $(null), i = $(null), a = $(null), o = $(""), s = $(""), c = $(!1), l = $(!1), u = $(null), d = $(null), f = $([]), p = Ex(), m = q(() => !n.collectionId && (n.scope === "input" || n.scope === "output" || n.scope === "custom" && !!(n.customRootId || n.currentFolderRelativePath))), h = q(() => n.flatMode ? L("gallery.flatOff", "Flat mode on — return to folder view") : L("gallery.flatOn", "Flat mode — show media in this folder and all subfolders"));
		function g() {
			n.flatMode = !n.flatMode, S();
		}
		let _ = q(() => String(n.kindFilter || "").trim().toLowerCase()), v = q(() => {
			let e = L("label.type", "Type");
			return [
				{
					kind: "image",
					icon: "pi pi-image",
					title: `${e}: ${L("filter.images", "Images")}`
				},
				{
					kind: "video",
					icon: "pi pi-video",
					title: `${e}: ${L("filter.videos", "Videos")}`
				},
				{
					kind: "audio",
					icon: "pi pi-volume-up",
					title: `${e}: ${L("filter.audio", "Audio")}`
				},
				{
					kind: "model3d",
					icon: "pi pi-box",
					title: `${e}: 3D`
				}
			];
		}), y = null;
		function b() {
			try {
				y?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function x(e) {
			return _.value === String(e || "").trim().toLowerCase();
		}
		function S() {
			try {
				window.dispatchEvent(new CustomEvent("mjr:filters-changed"));
			} catch (e) {
				console.debug?.(e);
			}
		}
		function C(e) {
			let t = String(e || "").trim().toLowerCase();
			t && (n.kindFilter = x(t) ? "" : t, S());
		}
		function w({ state: e, gridContainer: t, context: r = null, actions: i = null } = {}) {
			let a = Mx({
				state: e,
				gridContainer: t,
				context: r
			});
			n.lastGridCount = a.shown, n.lastGridTotal = a.total, n.viewScope = a.activeScope, o.value = a.summaryText, s.value = a.duplicateText, c.value = a.showDuplicates, y = a.showDuplicates ? () => {
				try {
					i?.onDuplicateAlertClick?.(r?.duplicatesAlert || null);
				} catch (e) {
					console.debug?.(e);
				}
			} : null;
			try {
				p.update({
					state: e,
					gridContainer: t,
					rawQuery: a.rawQuery,
					actions: i
				});
			} catch (e) {
				console.debug?.(e);
			}
		}
		function T({ visible: e = !1, back: t = null, up: n = null, items: r = [] } = {}) {
			l.value = !!e, u.value = t && typeof t == "object" ? t : null, d.value = n && typeof n == "object" ? n : null, f.value = Array.isArray(r) ? r.map((e) => ({
				label: String(e?.label || ""),
				target: String(e?.target || ""),
				current: !!e?.current,
				onClick: typeof e?.onClick == "function" ? e.onClick : null
			})).filter((e) => e.label) : [];
		}
		function E(e) {
			if (e && !e.disabled && typeof e.onClick == "function") try {
				e.onClick();
			} catch (e) {
				console.debug?.(e);
			}
		}
		return Qn(() => {
			try {
				a.value?.appendChild?.(p.wrap);
			} catch (e) {
				console.debug?.(e);
			}
		}), t({
			summaryBar: r,
			updateSummaryBar: w,
			folderBreadcrumb: i,
			setFolderBreadcrumb: T
		}), (e, t) => {
			let p = $n("MButton");
			return J(), X(H, null, [U("div", {
				ref_key: "folderBreadcrumb",
				ref: i,
				class: Z(["mjr-folder-breadcrumb", { "is-visible": l.value }]),
				"aria-label": "Folder breadcrumb"
			}, [
				u.value ? (J(), Yn(p, {
					key: 0,
					type: "button",
					class: "mjr-btn-link mjr-folder-breadcrumb-action",
					severity: "secondary",
					text: "",
					disabled: u.value.disabled,
					onClick: t[0] ||= (e) => E(u.value)
				}, {
					default: K(() => [mr(Y(u.value.label), 1)]),
					_: 1
				}, 8, ["disabled"])) : G("", !0),
				d.value ? (J(), Yn(p, {
					key: 1,
					type: "button",
					class: "mjr-btn-link mjr-folder-breadcrumb-action",
					severity: "secondary",
					text: "",
					disabled: d.value.disabled,
					onClick: t[1] ||= (e) => E(d.value)
				}, {
					default: K(() => [mr(Y(d.value.label), 1)]),
					_: 1
				}, 8, ["disabled"])) : G("", !0),
				u.value || d.value ? (J(), X("span", Nx, " | ")) : G("", !0),
				(J(!0), X(H, null, er(f.value, (e, t) => (J(), X(H, { key: `${e.target}:${t}` }, [t > 0 ? (J(), X("span", Px, "/")) : G("", !0), W(p, {
					type: "button",
					class: Z(["mjr-btn-link mjr-folder-breadcrumb-segment", { "is-current": e.current }]),
					severity: "secondary",
					text: "",
					disabled: e.current,
					onClick: (t) => E(e)
				}, {
					default: K(() => [mr(Y(e.label), 1)]),
					_: 2
				}, 1032, [
					"class",
					"disabled",
					"onClick"
				])], 64))), 128))
			], 2), U("div", {
				ref_key: "summaryBar",
				ref: r,
				class: "mjr-am-summary",
				"aria-live": "polite"
			}, [U("div", Fx, [U("div", Ix, Y(o.value), 1)]), U("div", Lx, [
				U("div", {
					class: "mjr-media-shortcuts",
					"aria-label": Q(L)("label.type", "Type"),
					role: "group"
				}, [(J(!0), X(H, null, er(v.value, (e) => (J(), Yn(p, {
					key: e.kind,
					type: "button",
					class: Z(["mjr-icon-btn mjr-media-shortcut-btn", { "mjr-context-active": x(e.kind) }]),
					severity: "secondary",
					text: "",
					rounded: "",
					title: e.title,
					"aria-label": e.title,
					"aria-pressed": String(x(e.kind)),
					onClick: (t) => C(e.kind)
				}, {
					default: K(() => [U("i", {
						class: Z(e.icon),
						"aria-hidden": "true"
					}, null, 2)]),
					_: 2
				}, 1032, [
					"title",
					"aria-label",
					"aria-pressed",
					"class",
					"onClick"
				]))), 128)), m.value ? (J(), Yn(p, {
					key: 0,
					type: "button",
					class: Z(["mjr-icon-btn mjr-media-shortcut-btn mjr-flat-mode-btn", { "mjr-context-active": Q(n).flatMode }]),
					severity: "secondary",
					text: "",
					rounded: "",
					title: h.value,
					"aria-label": Q(L)("gallery.flatMode", "Flat mode"),
					"aria-pressed": String(Q(n).flatMode),
					onClick: g
				}, {
					default: K(() => [...t[2] ||= [U("svg", {
						width: "17",
						height: "17",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.8",
						"stroke-linejoin": "round",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [U("path", { d: "M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4" })], -1)]]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"aria-pressed",
					"class"
				])) : G("", !0)], 8, Rx),
				c.value ? (J(), Yn(p, {
					key: 0,
					type: "button",
					class: "mjr-am-dup-alert",
					severity: "secondary",
					text: "",
					title: s.value,
					onClick: b
				}, {
					default: K(() => [mr(Y(s.value), 1)]),
					_: 1
				}, 8, ["title"])) : G("", !0),
				U("div", {
					ref_key: "pillsHost",
					ref: a
				}, null, 512)
			])], 512)], 64);
		};
	}
});
// ui/vue/composables/useGridContextMenu.ts
function Bx(e, t) {
	let n = null;
	function r(e) {
		if (e && !e._mjrGridContextMenuBound) try {
			n = So({
				gridContainer: e,
				getState: t
			});
		} catch (e) {
			console.debug?.("[useGridContextMenu] bind failed", e);
		}
	}
	function i() {
		try {
			n?.();
		} catch {}
		n = null;
	}
	sr(e, (e, t) => {
		t && i(), e && r(e);
	}, { immediate: !0 }), ar(i);
}
// ui/vue/composables/useGridKeyboard.ts
function Vx(e) {
	if (!e) return () => {};
	let t = e;
	try {
		let n = ha({
			gridContainer: e,
			getState: () => t._mjrGetGridState?.() || {},
			getSelectedAssets: () => t._mjrGetSelectedAssets?.() || [],
			getActiveAsset: () => t._mjrGetActiveAsset?.() || null,
			onAssetChanged: (e) => {
				t._mjrOnKeyboardAssetChanged?.(e);
			},
			onOpenDetails: () => {
				t._mjrOpenKeyboardDetails?.();
			},
			onOpenTagsEditor: (n) => {
				let r = e.querySelector?.(`.mjr-asset-card[data-mjr-asset-id="${CSS?.escape ? CSS.escape(String(n?.id || "")) : n?.id || ""}"]`) || null, i = null;
				try {
					i = r?.getBoundingClientRect?.() || e.getBoundingClientRect();
				} catch (e) {
					console.debug?.("[useGridKeyboard] rect lookup failed", e);
				}
				bo(Math.round((i?.left || 0) + Math.min((i?.width || 0) * .5, 160)), Math.round((i?.top || 0) + Math.min((i?.height || 0) * .5, 120)), n, () => {
					t._mjrOnKeyboardAssetChanged?.(n);
				});
			}
		});
		return n.bind(), t._mjrGridKeyboard = n, () => {
			try {
				n.dispose?.();
			} catch (e) {
				console.debug?.("[useGridKeyboard] dispose failed", e);
			}
			t._mjrGridKeyboard === n && (t._mjrGridKeyboard = null);
		};
	} catch (e) {
		return console.debug?.("[useGridKeyboard] bind failed", e), () => {};
	}
}
function Hx(e) {
	let t = null, n = () => {
		try {
			t?.();
		} catch (e) {
			console.debug?.("[useGridKeyboard] cleanup failed", e);
		}
		t = null;
	};
	sr(e, (e, r) => {
		r && n(), e && (t = Vx(e));
	}, { immediate: !0 }), ar(n);
}
// ui/vue/components/grid/assetsGridHostState.ts
function Ux() {}
function Wx() {
	return new Promise((e) => {
		try {
			if (typeof requestAnimationFrame == "function") {
				requestAnimationFrame(() => e());
				return;
			}
		} catch (e) {
			console.debug?.(e);
		}
		e();
	});
}
function Gx(e, ...t) {
	try {
		return typeof e == "function" ? e(...t) : void 0;
	} catch (e) {
		console.debug?.(e);
		return;
	}
}
function Kx(e = {}) {
	let t = Array.isArray(e.selectedIds) ? e.selectedIds.map(String).filter(Boolean) : [];
	return {
		ids: t,
		activeId: String(e.activeId || t[0] || "").trim()
	};
}
function qx(e, t = {}, n = null) {
	return {
		count: Number(t.count ?? t.shown ?? e?.dataset?.mjrShown ?? n?.lastGridCount ?? 0) || 0,
		total: Number(t.total ?? e?.dataset?.mjrTotal ?? n?.lastGridTotal ?? 0) || 0
	};
}
function Jx(e, t = yg()) {
	if (!e || !t) return Ux;
	let n = 0, r = () => {
		if (n) return;
		let r = () => {
			let n = Math.max(0, Math.floor(Number(e?.scrollTop || 0) || 0));
			t.scrollTop !== n && (t.scrollTop = n);
		};
		try {
			n = requestAnimationFrame(() => {
				n = 0, r();
			});
		} catch (e) {
			console.debug?.(e), r();
		}
	};
	return e.addEventListener("scroll", r, { passive: !0 }), () => {
		try {
			e.removeEventListener("scroll", r);
		} catch (e) {
			console.debug?.(e);
		}
		if (n) {
			try {
				cancelAnimationFrame(n);
			} catch (e) {
				console.debug?.(e);
			}
			n = 0;
		}
	};
}
function Yx(e, { panelStore: t = yg(), onContextChanged: n = null, markUserInteraction: r = null } = {}) {
	if (!e) return Ux;
	let i = (r) => {
		let i = r?.detail || {};
		if (t) {
			let { count: n, total: r } = qx(e, i, t);
			t.lastGridCount = n, t.lastGridTotal = r;
		}
		Gx(n);
	}, a = (e) => {
		if (Gx(r), t) {
			let { ids: n, activeId: r } = Kx(e?.detail || {});
			t.selectedAssetIds = n, t.activeAssetId = r;
		}
		Gx(n);
	};
	e.addEventListener("mjr:grid-stats", i), e.addEventListener("mjr:selection-changed", a);
	try {
		globalThis?.window?.addEventListener?.("mjr-settings-changed", i);
	} catch (e) {
		console.debug?.(e);
	}
	return () => {
		try {
			e.removeEventListener("mjr:grid-stats", i);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.removeEventListener("mjr:selection-changed", a);
		} catch (e) {
			console.debug?.(e);
		}
		try {
			globalThis?.window?.removeEventListener?.("mjr-settings-changed", i);
		} catch (e) {
			console.debug?.(e);
		}
	};
}
async function Xx({ initialLoadPromise: e, gridWrapper: t, gridContainer: n, panelStore: r = yg(), onRestoreSidebar: i = null } = {}) {
	if (!t || !n || !r) return;
	try {
		await e;
	} catch (e) {
		console.debug?.(e);
	}
	await Wx();
	let a = Number(r.scrollTop || 0) || 0;
	if (a > 0) try {
		t.scrollTop = a;
	} catch (e) {
		console.debug?.(e);
	}
	let o = Array.isArray(r.selectedAssetIds) ? r.selectedAssetIds.map(String).filter(Boolean) : [], s = String(r.activeAssetId || o[0] || "").trim();
	if (o.length || s) {
		try {
			typeof n?._mjrSetSelection == "function" && n._mjrSetSelection(o, s);
		} catch (e) {
			console.debug?.(e);
		}
		if (s) {
			let e = () => {
				try {
					typeof n?._mjrScrollToAssetId == "function" ? n._mjrScrollToAssetId(s) : gu(n, s)?.scrollIntoView?.({
						block: "nearest",
						behavior: "instant"
					});
				} catch (e) {
					console.debug?.(e);
				}
			};
			e(), setTimeout(e, 160);
		}
	}
	r.sidebarOpen && s && Gx(i);
}
// ui/vue/components/grid/AssetsGrid.vue
var Zx = /* @__PURE__ */ nr({
	__name: "AssetsGrid",
	setup(e, { expose: t }) {
		let n = $(null), r = $(null), i = $(null), a = vg(), o = q(() => i.value?.gridContainer ?? null), s = null, c = null, l = null, u = null;
		function d() {
			try {
				l?.setVisibility?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function f() {
			try {
				let e = o.value;
				e && pt(e);
			} catch (e) {
				console.debug?.(e);
			}
			d();
		}
		function p() {
			try {
				u?.();
			} catch (e) {
				console.debug?.(e);
			}
			let e = [], t = 0, i = () => {
				if (!t) try {
					t = requestAnimationFrame(() => {
						t = 0, d();
					});
				} catch (e) {
					console.debug?.(e), t = 0, d();
				}
			};
			try {
				window.addEventListener("resize", i), e.push(() => window.removeEventListener("resize", i));
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (typeof ResizeObserver == "function") {
					let t = new ResizeObserver(() => {
						i();
					}), a = [
						n.value,
						r.value,
						n.value?.parentElement || null
					].filter((e) => !!e);
					for (let e of a) t.observe(e);
					e.push(() => t.disconnect());
				}
			} catch (e) {
				console.debug?.(e);
			}
			try {
				if (typeof MutationObserver == "function") {
					let t = new MutationObserver(() => {
						i();
					}), a = [
						n.value,
						r.value,
						n.value?.parentElement || null
					].filter((e) => !!e);
					for (let e of a) t.observe(e, {
						attributes: !0,
						attributeFilter: [
							"class",
							"style",
							"hidden",
							"aria-hidden"
						]
					});
					e.push(() => t.disconnect());
				}
			} catch (e) {
				console.debug?.(e);
			}
			u = () => {
				if (t) {
					try {
						cancelAnimationFrame(t);
					} catch (e) {
						console.debug?.(e);
					}
					t = 0;
				}
				for (; e.length;) {
					let t = e.pop();
					try {
						t?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			};
		}
		Zn("mjr-grid-container-ref", o), Bx(o, () => a), Hx(o);
		function m() {
			return o.value || null;
		}
		function h(e = {}) {
			let t = m();
			if (t) {
				try {
					c?.();
				} catch (e) {
					console.debug?.(e);
				}
				c = Yx(t, {
					panelStore: a,
					...e
				});
			}
		}
		return Qn(() => {
			s = Jx(r.value, a), r.value && Number(a.scrollTop || 0) > 0 && (r.value.scrollTop = Number(a.scrollTop || 0)), p();
			try {
				window.addEventListener("mjr:keepalive-attached", f), document.addEventListener("visibilitychange", d);
			} catch (e) {
				console.debug?.(e);
			}
			d();
		}), or(() => {
			try {
				_t(m());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				s?.();
			} catch (e) {
				console.debug?.(e);
			}
			s = null;
			try {
				u?.();
			} catch (e) {
				console.debug?.(e);
			}
			u = null;
			try {
				c?.();
			} catch (e) {
				console.debug?.(e);
			}
			c = null;
			try {
				l?.dispose?.();
			} catch (e) {
				console.debug?.(e);
			}
			l = null;
			try {
				window.removeEventListener("mjr:keepalive-attached", f), document.removeEventListener("visibilitychange", d);
			} catch (e) {
				console.debug?.(e);
			}
		}), sr(o, (e, t) => {
			try {
				t && t !== e && _t(t);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				e && pt(e);
			} catch (e) {
				console.debug?.(e);
			}
		}, { immediate: !0 }), t({
			get browseSection() {
				return n.value;
			},
			get gridWrapper() {
				return r.value;
			},
			get gridContainer() {
				return m();
			},
			onGridContainerReady(e) {
				return e && m(), m();
			},
			bindGridHostState(e = {}) {
				return h(e), () => {
					try {
						c?.();
					} catch (e) {
						console.debug?.(e);
					}
					c = null;
				};
			},
			restoreGridUiState(e, t = {}) {
				return Xx({
					initialLoadPromise: e,
					gridWrapper: r.value,
					gridContainer: m(),
					panelStore: a,
					...t
				});
			},
			initAssetsQueryController(e = {}) {
				let t = m();
				if (!t || !r.value) return null;
				try {
					l?.dispose?.();
				} catch (e) {
					console.debug?.(e);
				}
				return l = fv({
					gridContainer: t,
					gridWrapper: r.value,
					...e
				}), d(), l;
			},
			loadAssets(...e) {
				return i.value?.loadAssets?.(...e);
			},
			loadAssetsFromList(...e) {
				return i.value?.loadAssetsFromList?.(...e);
			},
			prepareGridForScopeSwitch(...e) {
				return i.value?.prepareGridForScopeSwitch?.(...e);
			},
			refreshGrid(...e) {
				return i.value?.refreshGrid?.(...e);
			},
			captureAnchor(...e) {
				return i.value?.captureAnchor?.(...e);
			},
			restoreAnchor(...e) {
				return i.value?.restoreAnchor?.(...e);
			},
			hydrateGridFromSnapshot(...e) {
				return i.value?.hydrateFromSnapshot?.(...e);
			},
			upsertAsset(...e) {
				return i.value?.upsertAsset?.(...e);
			},
			removeAssets(...e) {
				return i.value?.removeAssets?.(...e);
			},
			disposeGrid(...e) {
				return i.value?.dispose?.(...e);
			}
		}), (e, t) => (J(), X("div", {
			ref_key: "browseSectionRef",
			ref: n,
			class: "mjr-am-browse",
			style: {
				flex: "1",
				display: "flex",
				"flex-direction": "row",
				overflow: "hidden"
			}
		}, [U("div", {
			ref_key: "gridWrapperRef",
			ref: r,
			class: "mjr-am-grid-scroll",
			style: {
				flex: "1",
				overflow: "auto",
				position: "relative"
			}
		}, [W(nf, {
			ref_key: "gridHostRef",
			ref: i,
			"scroll-element": r.value
		}, null, 8, ["scroll-element"])], 512)], 512));
	}
}), Qx = {
	class: "mjr-sidebar-header",
	style: {
		display: "flex",
		"align-items": "center",
		"justify-content": "space-between",
		padding: "10px 12px",
		"border-bottom": "1px solid var(--mjr-border,rgba(255,255,255,0.12))",
		"flex-shrink": "0",
		background: "var(--mjr-surface-2,#2e2e2e)"
	}
}, $x = ["title"], eS = /* @__PURE__ */ nr({
	__name: "SidebarHeaderSection",
	props: { asset: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => {
			let i = $n("MButton");
			return J(), X("div", Qx, [U("div", {
				class: "mjr-sidebar-filename",
				title: e.asset.filename,
				style: {
					"font-size": "0.9em",
					"font-weight": "600",
					overflow: "hidden",
					"text-overflow": "ellipsis",
					"white-space": "nowrap",
					flex: "1",
					"min-width": "0",
					"padding-right": "8px"
				}
			}, Y(e.asset.filename), 9, $x), W(i, {
				type: "button",
				class: "mjr-sidebar-close",
				severity: "secondary",
				text: "",
				rounded: "",
				title: "Close sidebar (Esc)",
				"aria-label": "Close sidebar (Esc)",
				style: {
					background: "none",
					border: "1px solid transparent",
					"border-radius": "4px",
					color: "var(--mjr-text,#ccc)",
					cursor: "pointer",
					"font-size": "18px",
					"line-height": "1",
					padding: "2px 6px",
					"flex-shrink": "0",
					transition: "background 0.15s,border-color 0.15s"
				},
				onClick: r[0] ||= (e) => n("close"),
				onMouseenter: r[1] ||= (e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)") && (e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"),
				onMouseleave: r[2] ||= (e) => (e.currentTarget.style.background = "none") && (e.currentTarget.style.borderColor = "transparent")
			}, {
				default: K(() => [...r[3] ||= [mr("x", -1)]]),
				_: 1
			})]);
		};
	}
});
// ui/components/sidebar/utils/format.ts
function tS(e) {
	if (!e) return "Unknown";
	let t = e / 1024;
	if (t < 1024) return `${t.toFixed(1)} KB`;
	let n = t / 1024;
	return n < 1024 ? `${n.toFixed(1)} MB` : `${(n / 1024).toFixed(2)} GB`;
}
function nS(e) {
	if (!e) return "";
	let t = /* @__PURE__ */ new Date(Number(e) * 1e3);
	if (Number.isNaN(t.getTime())) return "";
	let n = (e) => String(e).padStart(2, "0");
	return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`;
}
// ui/components/VideoControls.ts
function rS(e, t) {
	let n = [];
	try {
		e.controls = !1, e.loop = !0, e.muted = !0, e.playsInline = !0, e.autoplay = !0;
	} catch (e) {
		console.debug?.(e);
	}
	let r = document.createElement("div");
	r.className = "mjr-video-controls mjr-video-controls--preview";
	try {
		r.setAttribute("role", "group"), r.setAttribute("aria-label", L("video.previewControls", "Video preview controls"));
	} catch (e) {
		console.debug?.(e);
	}
	let i = document.createElement("button");
	i.type = "button", i.className = "mjr-video-preview-btn", i.title = L("video.playPause", "Play/Pause");
	try {
		i.setAttribute("aria-label", L("video.playPause", "Play/Pause"));
	} catch (e) {
		console.debug?.(e);
	}
	let a = document.createElement("span");
	a.className = "pi pi-play";
	try {
		a.setAttribute("aria-hidden", "true");
	} catch (e) {
		console.debug?.(e);
	}
	i.appendChild(a), r.appendChild(i);
	let o = () => {
		try {
			let t = !!e?.paused;
			a.className = `pi ${t ? "pi-play" : "pi-pause"}`;
		} catch (e) {
			console.debug?.(e);
		}
	}, s = () => {
		try {
			let t = e.play?.();
			t && typeof t.catch == "function" && t.catch(() => {});
		} catch (e) {
			console.debug?.(e);
		}
	}, c = (t) => {
		try {
			t?.stopPropagation?.();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			e.paused ? s() : e.pause?.();
		} catch (e) {
			console.debug?.(e);
		}
		o();
	};
	try {
		t.appendChild(r);
	} catch (e) {
		console.debug?.(e);
	}
	try {
		s();
	} catch (e) {
		console.debug?.(e);
	}
	n.push(Pt(e, "loadedmetadata", () => s(), { passive: !0 })), n.push(Pt(e, "canplay", () => s(), { passive: !0 })), n.push(Pt(i, "click", c)), n.push(Pt(e, "play", o, { passive: !0 })), n.push(Pt(e, "pause", o, { passive: !0 })), n.push(Pt(e, "ended", () => s(), { passive: !0 }));
	try {
		o();
	} catch (e) {
		console.debug?.(e);
	}
	return {
		controlsEl: r,
		destroy: () => {
			try {
				for (let e of n) Ot(() => e?.());
			} catch (e) {
				console.debug?.(e);
			}
			try {
				r.remove?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
	};
}
function iS(e, t = {}) {
	try {
		let n = t?.hostEl || e?.parentElement;
		return !e || !n ? {
			controlsEl: null,
			destroy: At
		} : rS(e, n);
	} catch (e) {
		return console.debug?.(e), {
			controlsEl: null,
			destroy: At
		};
	}
}
// ui/vue/components/panel/sidebar/SidebarPreviewSection.vue?vue&type=script&setup=true&lang.ts
var aS = { class: "mjr-sidebar-preview" }, oS = ["src"], sS = ["src"], cS = ["src"], lS = {
	key: 3,
	style: {
		color: "rgba(255, 255, 255, 0.4)",
		"font-size": "14px"
	}
}, uS = {
	class: "mjr-sidebar-preview-meta",
	style: {
		"margin-top": "10px",
		"font-size": "12px",
		color: "var(--mjr-muted, rgba(255, 255, 255, 0.65))",
		display: "flex",
		"flex-wrap": "wrap",
		gap: "6px",
		"align-items": "center",
		"line-height": "1.3",
		"padding-bottom": "12px",
		"border-bottom": "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))"
	}
}, dS = /* @__PURE__ */ nr({
	__name: "SidebarPreviewSection",
	props: {
		asset: {},
		showPreviewThumb: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = $(null), r = null, i = q(() => z(t.asset) || ""), a = q(() => {
			let e = String(t.asset?.filename || ""), n = e.lastIndexOf(".");
			return n === -1 ? "" : e.slice(n + 1).toUpperCase();
		}), o = q(() => {
			let e = [];
			a.value && e.push(a.value), t.asset?.kind && e.push(String(t.asset.kind).toLowerCase());
			let n = tS(t.asset?.size);
			n && e.push(n);
			let r = nS(t.asset?.mtime);
			return r && e.push(r), e.join(" | ");
		});
		function s() {
			try {
				r?.destroy?.();
			} catch (e) {
				console.debug?.(e);
			}
			r = null;
		}
		function c(e) {
			try {
				let t = e?.play?.();
				t && typeof t.catch == "function" && t.catch(() => {});
			} catch (e) {
				console.debug?.(e);
			}
		}
		function l() {
			if (s(), !t.showPreviewThumb || String(t.asset?.kind || "").toLowerCase() !== "video") return;
			let e = n.value, i = e?.querySelector?.("video");
			if (e && i) {
				c(i);
				try {
					r = iS(i, {
						variant: "preview",
						hostEl: e
					});
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		return sr(() => [t.asset, t.showPreviewThumb], () => {
			s();
		}, { flush: "post" }), sr(i, () => {
			setTimeout(() => {
				l();
			}, 0);
		}), Qn(() => {
			l();
		}), or(() => {
			s();
		}), (t, r) => (J(), X("div", aS, [e.showPreviewThumb ? (J(), X("div", {
			key: 0,
			ref_key: "previewContainerRef",
			ref: n,
			style: {
				width: "100%",
				"aspect-ratio": "1",
				background: "black",
				"border-radius": "8px",
				overflow: "hidden",
				display: "flex",
				"align-items": "center",
				"justify-content": "center",
				position: "relative"
			}
		}, [e.asset.kind === "image" ? (J(), X("img", {
			key: 0,
			src: i.value,
			style: {
				"max-width": "100%",
				"max-height": "100%",
				"object-fit": "contain"
			}
		}, null, 8, oS)) : e.asset.kind === "video" ? (J(), X("video", {
			key: 1,
			src: i.value,
			muted: !0,
			autoplay: !0,
			loop: !0,
			playsinline: "",
			preload: "metadata",
			style: {
				"max-width": "100%",
				"max-height": "100%",
				"object-fit": "contain"
			}
		}, null, 8, sS)) : e.asset.kind === "audio" ? (J(), X("audio", {
			key: 2,
			src: i.value,
			controls: "",
			preload: "metadata",
			style: {
				width: "92%",
				"max-width": "560px"
			}
		}, null, 8, cS)) : (J(), X("div", lS, Y(String(e.asset.kind || "PREVIEW").toUpperCase()), 1))], 512)) : G("", !0), U("div", uS, Y(o.value), 1)]));
	}
}), fS = {
	class: "mjr-sidebar-section",
	style: {
		background: "rgba(255, 255, 255, 0.03)",
		border: "1px solid var(--mjr-border, rgba(255, 255, 255, 0.12))",
		"border-radius": "8px",
		padding: "10px"
	}
}, pS = { style: {
	"font-size": "12px",
	"font-weight": "700",
	color: "#26a69a",
	"margin-bottom": "8px",
	"text-transform": "uppercase",
	"letter-spacing": "0.4px"
} }, mS = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "6px"
} }, hS = { style: {
	"font-size": "12px",
	opacity: "0.68",
	"min-width": "92px"
} }, gS = ["title"], _S = /* @__PURE__ */ nr({
	__name: "SidebarFolderSection",
	props: { asset: {} },
	setup(e) {
		let t = e;
		function n(e) {
			let t = Number(e || 0);
			if (!Number.isFinite(t) || t <= 0) return "0 B";
			let n = [
				"B",
				"KB",
				"MB",
				"GB",
				"TB"
			], r = t, i = 0;
			for (; r >= 1024 && i < n.length - 1;) r /= 1024, i += 1;
			return `${r.toFixed(+(i > 0))} ${n[i]}`;
		}
		let r = q(() => {
			let e = t.asset || {}, r = e.folder_info || e.folderInfo || {}, i = String(r.path || e.filepath || e.subfolder || ""), a = String(r.name || e.filename || "").trim(), o = Number(r.files ?? 0), s = Number(r.folders ?? 0), c = Number(r.size ?? 0), l = Number(r.mtime ?? e.mtime ?? 0), u = Number(r.ctime ?? 0), d = !!r.truncated, f = [
				{
					label: L("sidebar.folder.name", "Name"),
					value: a || "-"
				},
				{
					label: L("sidebar.folder.path", "Path"),
					value: i || "-"
				},
				{
					label: L("sidebar.folder.folders", "Folders"),
					value: Number.isFinite(s) ? String(s) : "-"
				},
				{
					label: L("sidebar.folder.files", "Files"),
					value: Number.isFinite(o) ? String(o) : "-"
				},
				{
					label: L("sidebar.size", "Size"),
					value: n(c)
				}
			];
			return u > 0 && f.push({
				label: L("sidebar.folder.created", "Created"),
				value: `${bn(u) || "-"} ${Vn(u) || ""}`.trim()
			}), l > 0 && f.push({
				label: L("sidebar.folder.modified", "Modified"),
				value: `${bn(l) || "-"} ${Vn(l) || ""}`.trim()
			}), d && f.push({
				label: L("sidebar.folder.note", "Note"),
				value: L("sidebar.folder.scanTruncated", "Scan was truncated for performance"),
				valueStyle: "color:#FFB74D;font-weight:600;"
			}), f;
		});
		return (e, t) => (J(), X("div", fS, [U("div", pS, Y(Q(L)("sidebar.folder.details", "Folder Details")), 1), U("div", mS, [(J(!0), X(H, null, er(r.value, (e) => (J(), X("div", {
			key: e.label,
			style: {
				display: "flex",
				gap: "10px",
				"align-items": "flex-start",
				"justify-content": "space-between"
			}
		}, [U("div", hS, Y(e.label), 1), U("div", {
			style: pr(e.valueStyle || "font-size: 12px; text-align: right; word-break: break-word"),
			title: String(e.value || "")
		}, Y(e.value), 13, gS)]))), 128))])]));
	}
}), vS = ["aria-label"], yS = { class: "mjr-context-menu-title" }, bS = { class: "mjr-context-menu-item-left" }, xS = {
	key: 0,
	class: "mjr-context-menu-note"
}, SS = {
	key: 1,
	class: "mjr-context-menu-note is-error"
}, CS = {
	key: 2,
	class: "mjr-context-menu-note"
}, wS = { class: "mjr-context-menu-item-left" }, TS = {
	key: 0,
	class: "mjr-context-menu-hint"
}, ES = /* @__PURE__ */ nr({
	__name: "AddToCollectionMenu",
	setup(e) {
		let t = $(null), n = $(!1), r = $([]), i = $(""), a = 0, o = null, s = q(() => ({
			position: "fixed",
			left: `${Math.round(Number(Yi.x) || 0)}px`,
			top: `${Math.round(Number(Yi.y) || 0)}px`,
			display: "block",
			zIndex: "10004"
		})), c = q(() => Yi.assets.length || 0), l = q(() => L("ctx.addToCollection", "Add to collection") + (c.value > 1 ? ` (${c.value})` : ""));
		function u({ collectionName: e, selectedCount: t, addRes: n }) {
			let r = Number(n?.data?.added ?? 0) || 0, i = Number(n?.data?.skipped_existing ?? 0) || 0, a = Number(n?.data?.skipped_duplicate ?? 0) || 0, o = String(e || "").trim() || L("label.collection", "collection"), s = L("msg.collectionAdd.added", "Added {added} item(s) to \"{name}\".", {
				added: r,
				name: o
			});
			return i > 0 && (s += `\n\n${L("msg.collectionAdd.skippedExisting", "Skipped {count} item(s): already present in the collection.", { count: i })}`), a > 0 && (s += `\n\n${L("msg.collectionAdd.skippedDuplicate", "Ignored {count} duplicate(s) in selection.", { count: a })}`), r === 0 && i > 0 && t > 0 && (s = L("msg.collectionAdd.noneAddedExisting", "No new items added to \"{name}\" (all exist).", { name: o })), s;
		}
		function d() {
			let e = t.value;
			if (!Yi.open || !e) return;
			let n = e.getBoundingClientRect(), r = Number(window.innerWidth || 0), i = Number(window.innerHeight || 0), a = Number(Yi.x) || 0, o = Number(Yi.y) || 0;
			a + n.width > r && (a = Math.max(8, r - n.width - 10)), o + n.height > i && (o = Math.max(8, i - n.height - 10)), a < 8 && (a = 8), o < 8 && (o = 8), Yi.x = a, Yi.y = o;
		}
		async function f() {
			let e = ++a;
			n.value = !0, i.value = "";
			try {
				let t = await re();
				if (e !== a) return;
				r.value = Array.isArray(t?.data) ? t.data : [];
			} catch (t) {
				if (console.error("[AddToCollectionMenu.vue] listCollections failed:", t), e !== a) return;
				r.value = [], i.value = L("toast.failedLoadCollections", "Failed to load collections.");
			} finally {
				if (e === a) {
					n.value = !1, await Jn(), d();
					try {
						t.value?.querySelector?.(".mjr-context-menu-item:not([aria-disabled=\"true\"])")?.focus?.();
					} catch (e) {
						console.debug?.(e);
					}
				}
			}
		}
		async function p(e, t) {
			let n = Array.isArray(Yi.assets) ? Yi.assets : [];
			Qi();
			let r = await De(e, n);
			r?.ok ? A(u({
				collectionName: t,
				selectedCount: n.length,
				addRes: r
			}), "success", 4e3) : A(r?.error || L("toast.failedAddAssetsToCollection", "Failed to add assets to collection."), "error");
		}
		async function m() {
			let e = Array.isArray(Yi.assets) ? Yi.assets : [];
			Qi();
			let t = await Dt(L("dialog.createCollection", "Create collection"), L("dialog.collectionPlaceholder", "My collection"));
			if (!t) return;
			let n = await y(t);
			if (!n?.ok) {
				A(n?.error || L("toast.failedCreateCollectionDot", "Failed to create collection."), "error");
				return;
			}
			let r = n.data?.id, i = await De(r, e);
			i?.ok ? A(u({
				collectionName: n.data?.name || t,
				selectedCount: e.length,
				addRes: i
			}), "success", 4e3) : A(i?.error || L("toast.failedAddAssetsToCollection", "Failed to add assets to collection."), "error");
		}
		function h(e) {
			t.value?.contains?.(e?.target) || Qi();
		}
		function g(e) {
			e?.key === "Escape" && Qi();
		}
		function _() {
			Qi();
		}
		return sr(() => Yi.open, async (e) => {
			e && (r.value = [], await f());
		}), Qn(() => {
			o = new AbortController();
			let e = {
				capture: !0,
				passive: !0,
				signal: o.signal
			};
			window.addEventListener("pointerdown", h, e), window.addEventListener("keydown", g, {
				capture: !0,
				signal: o.signal
			}), window.addEventListener("scroll", _, e), window.addEventListener("wheel", _, e), window.addEventListener("resize", _, {
				passive: !0,
				signal: o.signal
			}), window.addEventListener("mjr-close-all-menus", _, { signal: o.signal });
		}), ar(() => {
			try {
				o?.abort();
			} catch (e) {
				console.debug?.(e);
			}
			o = null, Qi();
		}), (e, a) => {
			let o = $n("MButton");
			return J(), Yn(br, { to: "body" }, [Q(Yi).open ? (J(), X("div", {
				key: 0,
				ref_key: "menuRef",
				ref: t,
				class: "mjr-add-to-collection-menu mjr-context-menu",
				style: pr(s.value),
				role: "menu",
				"aria-label": l.value
			}, [
				U("div", yS, Y(l.value), 1),
				W(o, {
					type: "button",
					class: "mjr-context-menu-item",
					severity: "secondary",
					text: "",
					role: "menuitem",
					onClick: m
				}, {
					default: K(() => [U("span", bS, [a[0] ||= U("i", { class: "pi pi-plus" }, null, -1), U("span", null, Y(Q(L)("dialog.createCollection", "Create collection")) + "...", 1)])]),
					_: 1
				}),
				a[2] ||= U("div", { class: "mjr-context-menu-separator" }, null, -1),
				n.value ? (J(), X("div", xS, Y(Q(L)("msg.loadingCollections", "Loading collections...")), 1)) : i.value ? (J(), X("div", SS, Y(i.value), 1)) : r.value.length ? G("", !0) : (J(), X("div", CS, Y(Q(L)("msg.noCollections", "No collections yet.")), 1)),
				(J(!0), X(H, null, er(r.value, (e) => (J(), Yn(o, {
					key: String(e?.id || ""),
					type: "button",
					class: "mjr-context-menu-item",
					severity: "secondary",
					text: "",
					role: "menuitem",
					onClick: (t) => p(String(e?.id || ""), String(e?.name || e?.id || ""))
				}, {
					default: K(() => [U("span", wS, [a[1] ||= U("i", { class: "pi pi-bookmark" }, null, -1), U("span", null, Y(String(e?.name || e?.id || "")), 1)]), Number(e?.count || 0) > 0 ? (J(), X("span", TS, Y(Number(e?.count || 0)), 1)) : G("", !0)]),
					_: 2
				}, 1032, ["onClick"]))), 128))
			], 12, vS)) : G("", !0)]);
		};
	}
}), DS = ["aria-busy"], OS = { class: "mjr-bulk-tags-header" }, kS = ["aria-label"], AS = {
	key: 0,
	class: "mjr-tags-empty"
}, jS = ["title", "onClick"], MS = { class: "mjr-tags-input-wrap" }, NS = 50, PS = 100, FS = 500, IS = 200, LS = /* @__PURE__ */ nr({
	__name: "BulkTagsEditor",
	props: { assets: {} },
	setup(e, { expose: t }) {
		let n = e, r = $(null), i = $(""), a = $(!1), s = $(!1), c = (e) => e?.$el || e || null, l = (e) => String(e ?? "").trim().toLowerCase();
		function u(e) {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let r of Array.isArray(e) ? e : []) {
				let e = String(r ?? "").trim();
				if (!e) continue;
				let i = l(e);
				i && !n.has(i) && (n.add(i), t.push(e));
			}
			return t;
		}
		function d(e) {
			return String(e?.kind || e?.type || "").trim().toLowerCase() === "workflow";
		}
		let f = q(() => Array.isArray(n.assets) ? n.assets.filter((e) => e && typeof e == "object") : []), p = (e) => !d(e) && Number(e?.id) > 0, m = q(() => f.value.filter((e) => p(e))), h = q(() => f.value.filter((e) => d(e)).length), g = q(() => f.value.filter((e) => !p(e) && !d(e)).length), _ = q(() => h.value + g.value), v = q(() => m.value.length), y = $(/* @__PURE__ */ new Map()), b = q(() => {
			let e = /* @__PURE__ */ new Map();
			for (let t of y.value.values()) for (let n of t) {
				let t = l(n);
				if (!t) continue;
				let r = e.get(t);
				r ? r.count += 1 : e.set(t, {
					tag: n,
					count: 1
				});
			}
			return Array.from(e.values()).sort((e, t) => e.tag.localeCompare(t.tag));
		});
		t({ coverageEntries: b });
		function x(e) {
			y.value = new Map(e);
		}
		function S() {
			let e = /* @__PURE__ */ new Map();
			for (let t of m.value) Array.isArray(t?.tags) && e.set(String(t.id), u(t.tags));
			return e;
		}
		async function C() {
			s.value = !0;
			let e = 0;
			try {
				let t = S(), n = m.value.map((e) => Number(e.id));
				for (let r = 0; r < n.length; r += IS) {
					let i = n.slice(r, r + IS);
					try {
						let n = await qe(i);
						if (!n?.ok) {
							e += i.length;
							continue;
						}
						for (let e of n.data || []) e?.id != null && t.set(String(e.id), u(e?.tags));
					} catch (t) {
						e += i.length, console.debug?.(t);
					}
				}
				x(t);
			} finally {
				s.value = !1;
			}
			e > 0 && A(L("toast.bulkTagsHydrationIncomplete", "Couldn't load tags for {n} cards; counts may be incomplete", { n: e }), "warning", 3500);
			try {
				await Jn(), c(r.value)?.focus();
			} catch (e) {
				console.debug?.(e);
			}
		}
		Qn(() => {
			C();
		});
		function w(e, t) {
			let n = [];
			for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
			return n;
		}
		function T() {
			return h.value > 0 && g.value > 0 ? L("toast.bulkTagsSkippedMixed", ", {n} skipped ({workflow} workflow, {invalid} no id)", {
				n: _.value,
				workflow: h.value,
				invalid: g.value
			}) : h.value > 0 ? L("toast.bulkTagsSkippedWorkflow", ", {n} skipped (workflow)", { n: h.value }) : L("toast.bulkTagsSkippedInvalidId", ", {n} skipped (no id)", { n: g.value });
		}
		function E() {
			return h.value > 0 && g.value > 0 ? L("toast.bulkTagsSkippedOnlyMixed", "{n} asset(s) skipped ({workflow} workflow, {invalid} no id)", {
				n: _.value,
				workflow: h.value,
				invalid: g.value
			}) : h.value > 0 ? L("toast.bulkTagsSkippedOnlyWorkflow", "{n} workflow asset(s) skipped", { n: h.value }) : L("toast.bulkTagsSkippedOnlyInvalidId", "{n} asset(s) without id skipped", { n: g.value });
		}
		async function D(e, t) {
			if (a.value || s.value) return;
			let n = m.value.map((e) => Number(e.id));
			if (!n.length) return;
			let r = w(n, FS);
			r.length > 1 && A(L("toast.bulkTagsProgress", "Updating tags on {n} assets...", { n: n.length }), "info", 2500), a.value = !0;
			let i = 0, c = 0, l = "";
			try {
				for (let n of r) {
					let r = await o(n, {
						add: e,
						remove: t
					});
					if (!r?.ok) {
						c += n.length, l = String(r?.error || "");
						continue;
					}
					let a = r.data || {};
					c += Array.isArray(a.failed) ? a.failed.length : 0;
					let s = a.tags || {}, d = new Map(y.value);
					for (let [e, t] of Object.entries(s)) d.set(String(e), u(t));
					for (let e of Array.isArray(a.updated_ids) ? a.updated_ids : []) {
						i += 1;
						let t = String(e), n = d.get(t) || [];
						Ct(Ft, {
							assetId: t,
							tags: n
						}, { warnPrefix: "[BulkTagsEditor]" });
						let r = m.value.find((e) => String(e?.id || "") === t);
						r && (r.tags = [...n]);
					}
					x(d);
				}
			} finally {
				a.value = !1;
			}
			if (i > 0) {
				let e = L("toast.bulkTagsUpdated", "Tags updated on {n} asset(s)", { n: i });
				c > 0 && (e += L("toast.bulkTagsUpdatedWithFailed", ", {n} failed", { n: c })), _.value > 0 && (e += T()), A(e, c > 0 ? "warning" : "success", 2500);
			} else c > 0 ? A(l || L("toast.bulkTagsFailed", "Bulk tag update failed"), "error") : _.value > 0 && A(E(), "info", 2500);
		}
		function O(e) {
			let t = String(e ?? "").trim();
			if (!t || t.length > PS) return null;
			for (let e = 0; e < t.length; e += 1) {
				let n = t.charCodeAt(e);
				if (n <= 31 || n === 127) return null;
			}
			return t;
		}
		function k(e) {
			let t = b.value.find((t) => l(t.tag) === l(e));
			return t && t.count >= v.value ? !1 : !t && b.value.length >= NS ? (A(L("toast.maxTagsReached", "Maximum number of tags reached"), "warning"), !1) : (D([e], []), !0);
		}
		function j(e) {
			D([], [String(e)]);
		}
		function M(e) {
			a.value || s.value || e.count >= v.value || D([e.tag], []);
		}
		function N(e) {
			if (e.key !== "Enter") return;
			e.preventDefault();
			let t = i.value.trim();
			if (!t) return;
			let n = O(t);
			n ? k(n) && (i.value = "") : A(L("toast.bulkTagsInvalidTag", "Tag not added (empty, too long, or invalid characters)"), "warning");
		}
		return (e, t) => {
			let n = $n("MButton"), o = $n("MInputText");
			return J(), X("div", {
				class: Z(["mjr-tags-editor mjr-bulk-tags-editor", { "is-disabled": a.value || s.value }]),
				"aria-busy": a.value || s.value
			}, [
				U("div", OS, Y(Q(L)("tags.bulkTitle", "Tags across {n} assets", { n: v.value })), 1),
				U("div", {
					class: "mjr-tags-display",
					role: "list",
					"aria-label": Q(L)("tags.label", "Tags")
				}, [b.value.length === 0 ? (J(), X("span", AS, Y(Q(L)("msg.noTagsYet", "No tags yet...")), 1)) : (J(!0), X(H, { key: 1 }, er(b.value, (e) => (J(), X("div", {
					key: e.tag,
					class: Z(["mjr-tag-chip", { "is-partial": e.count < v.value }]),
					role: "listitem",
					title: e.count < v.value ? Q(L)("tags.bulkAddMissing", "Add to all assets") : "",
					onClick: (t) => M(e)
				}, [mr(Y(e.tag) + " (" + Y(e.count) + "/" + Y(v.value) + ") ", 1), W(n, {
					type: "button",
					class: "mjr-tag-chip-remove",
					severity: "secondary",
					text: "",
					rounded: "",
					"aria-label": Q(L)("tags.remove", "Remove tag"),
					disabled: a.value || s.value,
					onClick: ir((t) => j(e.tag), ["stop"])
				}, {
					default: K(() => [...t[1] ||= [mr(" x ", -1)]]),
					_: 1
				}, 8, [
					"aria-label",
					"disabled",
					"onClick"
				])], 10, jS))), 128))], 8, kS),
				U("div", MS, [W(o, {
					ref_key: "inputRef",
					ref: r,
					modelValue: i.value,
					"onUpdate:modelValue": t[0] ||= (e) => i.value = e,
					type: "text",
					class: "mjr-tag-input",
					placeholder: Q(L)("tags.bulkAddPlaceholder", "Add tag to all..."),
					disabled: a.value || s.value,
					"aria-label": Q(L)("tags.addLabel", "Add tag"),
					onKeydown: N
				}, null, 8, [
					"modelValue",
					"placeholder",
					"disabled",
					"aria-label"
				])])
			], 10, DS);
		};
	}
}), RS = {
	key: 0,
	class: "mjr-context-menu-separator"
}, zS = { class: "mjr-context-menu-item-left" }, BS = { class: "mjr-context-menu-item-right" }, VS = {
	key: 0,
	class: "mjr-context-menu-hint"
}, HS = {
	key: 1,
	class: "mjr-context-menu-submenu-arrow"
}, US = {
	key: 0,
	class: "mjr-context-menu-separator"
}, WS = { class: "mjr-context-menu-item-left" }, GS = {
	key: 0,
	class: "mjr-context-menu-hint"
}, KS = /* @__PURE__ */ nr({
	__name: "GridContextMenu",
	setup(e) {
		let t = $(null), n = $(null), r = $(null), i = null, a = null, o = q(() => l(cn.main, 10031)), s = q(() => l(cn.submenu, 10032)), c = q(() => l(cn.tags, 10033));
		function l(e, t) {
			return {
				position: "fixed",
				left: `${Math.round(Number(e?.x) || 0)}px`,
				top: `${Math.round(Number(e?.y) || 0)}px`,
				display: "block",
				zIndex: String(t)
			};
		}
		function u() {
			i &&= (clearTimeout(i), null);
		}
		function d() {
			u(), i = setTimeout(() => {
				tn();
			}, 180);
		}
		function f(e, t) {
			if (!e?.open || !t) return;
			let n = t.getBoundingClientRect(), r = Number(window.innerWidth || 0), i = Number(window.innerHeight || 0), a = Number(e.x) || 0, o = Number(e.y) || 0;
			a + n.width > r && (a = Math.max(8, r - n.width - 10)), o + n.height > i && (o = Math.max(8, i - n.height - 10)), a < 8 && (a = 8), o < 8 && (o = 8), e.x = a, e.y = o;
		}
		async function p(e, t) {
			await Jn(), f(e, t?.value || null);
		}
		function m(e) {
			try {
				e?.value?.querySelector?.(".mjr-context-menu-item:not([aria-disabled=\"true\"])")?.focus?.();
			} catch (e) {
				console.debug?.(e);
			}
		}
		function h(e, t) {
			if (!Array.isArray(e?.submenu) || !e.submenu.length) {
				tn();
				return;
			}
			u();
			let n = (t?.currentTarget)?.getBoundingClientRect?.();
			fn({
				x: Math.round((n?.right || cn.main.x || 0) + 6),
				y: Math.round((n?.top || cn.main.y || 0) - 4),
				items: e.submenu,
				title: e.label || ""
			});
		}
		async function g(e, t, n = "main") {
			if (e && e.type === "item" && !e.disabled) {
				if (Array.isArray(e.submenu) && e.submenu.length) h(e, t);
				else try {
					await e.action?.();
				} catch (e) {
					console.error("[GridContextMenu.vue] Action failed:", e);
				} finally {
					e.closeOnSelect === !1 ? n === "submenu" && tn() : $t();
				}
			}
		}
		function _(e, t) {
			Array.isArray(e?.submenu) && e.submenu.length ? h(e, t) : tn();
		}
		function v(e) {
			Array.isArray(e?.submenu) && e.submenu.length && d();
		}
		function y() {
			u();
		}
		function b() {
			d();
		}
		function x(e) {
			let i = e?.target;
			t.value?.contains?.(i) || n.value?.contains?.(i) || r.value?.contains?.(i) || $t();
		}
		function S(e) {
			e?.key === "Escape" && $t();
		}
		function C() {
			$t();
		}
		function w(e) {
			let t = e?.detail;
			String(t?.source || "") !== "grid" && $t();
		}
		function T(e) {
			let t = cn.tags.asset;
			t && (t.tags = Array.isArray(e) ? [...e] : []);
		}
		function E(e) {
			let t = Array.isArray(e?.tags) ? e.tags : [];
			try {
				cn.tags.onChanged?.(t);
			} catch (e) {
				console.debug?.(e);
			}
		}
		return sr(() => cn.main.open, async (e) => {
			e && (await p(cn.main, t), m(t));
		}), sr(() => cn.submenu.open, async (e) => {
			e && (await p(cn.submenu, n), m(n));
		}), sr(() => cn.tags.open, async (e) => {
			e && await p(cn.tags, r);
		}), Qn(() => {
			a = new AbortController();
			let e = {
				capture: !0,
				passive: !0,
				signal: a.signal
			};
			window.addEventListener("pointerdown", x, e), window.addEventListener("keydown", S, {
				capture: !0,
				signal: a.signal
			}), window.addEventListener("scroll", C, e), window.addEventListener("wheel", C, e), window.addEventListener("resize", C, {
				passive: !0,
				signal: a.signal
			}), window.addEventListener("mjr-close-all-menus", w, { signal: a.signal });
		}), ar(() => {
			u();
			try {
				a?.abort();
			} catch (e) {
				console.debug?.(e);
			}
			a = null, $t();
		}), (e, i) => {
			let a = $n("MButton");
			return J(), Yn(br, { to: "body" }, [
				Q(cn).main.open ? (J(), X("div", {
					key: 0,
					ref_key: "mainMenuRef",
					ref: t,
					class: "mjr-grid-context-menu mjr-context-menu",
					style: pr(o.value),
					role: "menu",
					"aria-label": "Grid context menu"
				}, [(J(!0), X(H, null, er(Q(cn).main.items, (e) => (J(), X(H, { key: e.id }, [e.type === "separator" ? (J(), X("div", RS)) : (J(), Yn(a, {
					key: 1,
					type: "button",
					class: Z(["mjr-context-menu-item", {
						"is-disabled": e.disabled,
						"has-submenu": Array.isArray(e.submenu) && e.submenu.length,
						"is-tone-graph-map": e.tone === "graph-map",
						"is-tone-rename": e.tone === "rename",
						"is-tone-delete": e.tone === "delete",
						"is-tone-floating-viewer": e.tone === "floating-viewer"
					}]),
					severity: "secondary",
					text: "",
					role: "menuitem",
					"aria-disabled": e.disabled ? "true" : "false",
					tabindex: e.disabled ? -1 : 0,
					onClick: (t) => g(e, t),
					onMouseenter: (t) => _(e, t),
					onMouseleave: (t) => v(e)
				}, {
					default: K(() => [U("span", zS, [e.iconClass ? (J(), X("i", {
						key: 0,
						class: Z(e.iconClass)
					}, null, 2)) : G("", !0), U("span", null, Y(e.label), 1)]), U("span", BS, [e.rightHint ? (J(), X("span", VS, Y(e.rightHint), 1)) : G("", !0), Array.isArray(e.submenu) && e.submenu.length ? (J(), X("span", HS, " > ")) : G("", !0)])]),
					_: 2
				}, 1032, [
					"class",
					"aria-disabled",
					"tabindex",
					"onClick",
					"onMouseenter",
					"onMouseleave"
				]))], 64))), 128))], 4)) : G("", !0),
				Q(cn).submenu.open ? (J(), X("div", {
					key: 1,
					ref_key: "submenuRef",
					ref: n,
					class: "mjr-grid-rating-submenu mjr-context-menu",
					style: pr(s.value),
					role: "menu",
					"aria-label": "Grid context submenu",
					onMouseenter: y,
					onMouseleave: b
				}, [(J(!0), X(H, null, er(Q(cn).submenu.items, (e) => (J(), X(H, { key: e.id }, [e.type === "separator" ? (J(), X("div", US)) : (J(), Yn(a, {
					key: 1,
					type: "button",
					class: Z(["mjr-context-menu-item", {
						"is-disabled": e.disabled,
						"is-tone-graph-map": e.tone === "graph-map",
						"is-tone-rename": e.tone === "rename",
						"is-tone-delete": e.tone === "delete",
						"is-tone-floating-viewer": e.tone === "floating-viewer"
					}]),
					severity: "secondary",
					text: "",
					role: "menuitem",
					"aria-disabled": e.disabled ? "true" : "false",
					tabindex: e.disabled ? -1 : 0,
					onClick: (t) => g(e, t, "submenu")
				}, {
					default: K(() => [U("span", WS, [e.iconClass ? (J(), X("i", {
						key: 0,
						class: Z(e.iconClass)
					}, null, 2)) : G("", !0), U("span", null, Y(e.label), 1)]), e.rightHint ? (J(), X("span", GS, Y(e.rightHint), 1)) : G("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-disabled",
					"tabindex",
					"onClick"
				]))], 64))), 128))], 36)) : G("", !0),
				Q(cn).tags.open && Q(cn).tags.assets ? (J(), X("div", {
					key: 2,
					ref_key: "tagsPopoverRef",
					ref: r,
					class: "mjr-grid-popover",
					style: pr(c.value)
				}, [W(LS, { assets: Q(cn).tags.assets }, null, 8, ["assets"])], 4)) : Q(cn).tags.open && Q(cn).tags.asset ? (J(), X("div", {
					key: 3,
					ref_key: "tagsPopoverRef",
					ref: r,
					class: "mjr-grid-popover",
					style: pr(c.value)
				}, [W(zn, {
					asset: Q(cn).tags.asset,
					"model-value": Q(cn).tags.asset?.tags || [],
					"onUpdate:modelValue": T,
					onTagsChange: E
				}, null, 8, ["asset", "model-value"])], 4)) : G("", !0)
			]);
		};
	}
}), qS = { class: "mjr-workflow-picker-dialog mjr-workflow-info-dialog" }, JS = { class: "mjr-workflow-picker-header" }, YS = { class: "mjr-workflow-picker-title" }, XS = { class: "mjr-workflow-picker-subtitle" }, ZS = { class: "mjr-workflow-info-form" }, QS = { class: "is-wide" }, $S = { class: "mjr-workflow-picker-footer" }, eC = /* @__PURE__ */ nr({
	__name: "WorkflowInfoDialog",
	setup(e) {
		let t = gr({
			task: "",
			model_family: "",
			provider: "",
			runs_on: "",
			notes: ""
		}), n = q(() => Ca.workflow || null), r = q(() => String(n.value?.display_name || n.value?.filename || "Workflow"));
		sr(() => Ca.open, (e) => {
			if (!e) return;
			let r = n.value || {};
			t.task = String(r.user_task || r.task || ""), t.model_family = String(r.user_model_family || r.model_family || ""), t.provider = String(r.user_provider || r.provider || ""), t.runs_on = String(r.user_runs_on || r.runs_on || ""), t.notes = String(r.notes || "");
		});
		function i() {
			Ta();
		}
		async function a() {
			let e = String(n.value?.filepath || "").trim();
			if (!e) {
				A(L("toast.workflowMissingPath", "Workflow file path is missing."), "error");
				return;
			}
			let r = await w({
				filepath: e,
				...t
			}, { timeoutMs: 2e4 });
			r?.ok ? (A(L("toast.workflowUpdated", "Workflow updated"), "success", 1800), window?.dispatchEvent?.(new CustomEvent("mjr:reload-grid", { detail: { reason: "workflow-info" } })), i()) : A(r?.error || L("toast.workflowSaveFailed", "Failed to save workflow."), "error");
		}
		return (e, n) => (J(), Yn(br, { to: "body" }, [Q(Ca).open ? (J(), X("div", {
			key: 0,
			class: "mjr-workflow-picker-backdrop",
			onClick: ir(i, ["self"])
		}, [U("section", qS, [
			U("header", JS, [U("div", null, [U("div", YS, Y(Q(L)("ctx.editWorkflowInfo", "Edit infos")), 1), U("div", XS, Y(r.value), 1)]), U("button", {
				type: "button",
				class: "mjr-workflow-picker-close",
				onClick: i
			}, [...n[5] ||= [U("i", { class: "pi pi-times" }, null, -1)]])]),
			U("div", ZS, [
				U("label", null, [n[6] ||= U("span", null, "Task", -1), qn(U("input", {
					"onUpdate:modelValue": n[0] ||= (e) => t.task = e,
					type: "text",
					placeholder: "I2V, I2I, T2V, Image Edit..."
				}, null, 512), [[Sr, t.task]])]),
				U("label", null, [n[7] ||= U("span", null, "Model family", -1), qn(U("input", {
					"onUpdate:modelValue": n[1] ||= (e) => t.model_family = e,
					type: "text",
					placeholder: "Flux, Qwen, Wan..."
				}, null, 512), [[Sr, t.model_family]])]),
				U("label", null, [n[8] ||= U("span", null, "Provider", -1), qn(U("input", {
					"onUpdate:modelValue": n[2] ||= (e) => t.provider = e,
					type: "text",
					placeholder: "Google, ByteDance, local..."
				}, null, 512), [[Sr, t.provider]])]),
				U("label", null, [n[10] ||= U("span", null, "Runs on", -1), qn(U("select", { "onUpdate:modelValue": n[3] ||= (e) => t.runs_on = e }, [...n[9] ||= [
					U("option", { value: "" }, "Auto", -1),
					U("option", { value: "local" }, "local", -1),
					U("option", { value: "api" }, "api", -1),
					U("option", { value: "cloud" }, "cloud", -1)
				]], 512), [[yr, t.runs_on]])]),
				U("label", QS, [n[11] ||= U("span", null, "Notes", -1), qn(U("textarea", {
					"onUpdate:modelValue": n[4] ||= (e) => t.notes = e,
					rows: "5",
					placeholder: "Notes displayed on workflow hover"
				}, null, 512), [[Sr, t.notes]])])
			]),
			U("footer", $S, [U("button", {
				type: "button",
				class: "mjr-workflow-picker-secondary",
				onClick: i
			}, Y(Q(L)("btn.cancel", "Cancel")), 1), U("button", {
				type: "button",
				class: "mjr-workflow-picker-primary",
				onClick: a
			}, Y(Q(L)("btn.apply", "Apply")), 1)])
		])])) : G("", !0)]));
	}
}), tC = { class: "mjr-workflow-picker-header" }, nC = { class: "mjr-workflow-picker-title" }, rC = {
	key: 0,
	class: "mjr-workflow-picker-source"
}, iC = { class: "mjr-workflow-picker-toolbar" }, aC = { class: "mjr-workflow-picker-search" }, oC = ["placeholder"], sC = { value: "" }, cC = ["value"], lC = { value: "" }, uC = ["value"], dC = { value: "" }, fC = ["value"], pC = { class: "mjr-workflow-picker-body" }, mC = {
	key: 0,
	class: "mjr-workflow-picker-empty"
}, hC = {
	key: 1,
	class: "mjr-workflow-picker-empty is-error"
}, gC = {
	key: 2,
	class: "mjr-workflow-picker-empty"
}, _C = ["onClick"], vC = { class: "mjr-workflow-picker-thumb" }, yC = ["src", "alt"], bC = {
	key: 1,
	class: "pi pi-sitemap"
}, xC = { class: "mjr-workflow-picker-card-info" }, SC = ["disabled"], CC = { class: "mjr-workflow-picker-card-info" }, wC = { class: "mjr-workflow-picker-footer" }, TC = ["disabled"], EC = 120, DC = /* @__PURE__ */ nr({
	__name: "WorkflowPickerDialog",
	setup(e) {
		let t = $(""), n = $(!1), r = $(!1), i = $(""), a = $([]), o = $(""), s = $(0), c = $(!1), l = 0, u = q(() => gn.sourceAsset || null), d = q(() => gn.workflow || null), f = q(() => String(gn.mode || "") === "asset"), p = q(() => String(u.value?.filename || u.value?.display_name || d.value?.display_name || d.value?.filename || u.value?.filepath || d.value?.filepath || "")), m = q(() => b("task")), h = q(() => b("model_family")), g = q(() => b("runs_on")), _ = $(""), v = $(""), y = $("");
		function b(e) {
			let t = /* @__PURE__ */ new Set();
			for (let n of a.value || []) {
				let r = String(n?.[e] || "").trim();
				r && t.add(r);
			}
			return Array.from(t).sort((e, t) => e.localeCompare(t));
		}
		let x = q(() => {
			let e = t.value.trim().toLowerCase();
			return (a.value || []).filter((t) => !f.value && (_.value && String(t?.task || "") !== _.value || v.value && String(t?.model_family || "") !== v.value || y.value && String(t?.runs_on || "") !== y.value) ? !1 : !e || [
				t?.display_name,
				t?.filename,
				t?.description,
				t?.task,
				t?.model_family,
				t?.provider,
				t?.subfolder,
				t?.kind,
				t?.filepath
			].join(" ").toLowerCase().includes(e));
		}), S = q(() => (a.value || []).find((e) => String(e?.filepath || "") === o.value) || null);
		function C(e) {
			return String(e?.display_name || e?.name || e?.filename || "Workflow");
		}
		function w(e) {
			return f.value ? [e?.kind, e?.mtime ? (/* @__PURE__ */ new Date(Number(e.mtime) * 1e3)).toLocaleString() : ""].map((e) => String(e || "").trim()).filter(Boolean).join(" / ") : [
				e?.task,
				e?.model_family,
				e?.runs_on,
				e?.subfolder
			].map((e) => String(e || "").trim()).filter(Boolean).join(" / ");
		}
		function T(e) {
			return String(e?.thumbnail_url || e?.animated_thumbnail_url || e?.thumb_url || e?.preview_url || e?.graph_map_thumbnail_url || "").trim();
		}
		async function E({ reset: e = !1 } = {}) {
			let t = ++l;
			e && (s.value = 0, c.value = !1);
			let u = e ? 0 : s.value;
			e ? n.value = !0 : r.value = !0, i.value = "";
			try {
				if (f.value) {
					a.value = Array.isArray(gn.items) ? gn.items.filter((e) => String(e?.filepath || "").trim()) : [], !o.value && a.value[0]?.filepath && (o.value = String(a.value[0].filepath));
					return;
				}
				let n = await _e({
					q: "*",
					limit: EC,
					offset: u,
					sort: "mtime"
				}, { timeoutMs: 2e4 });
				if (t !== l) return;
				if (!n?.ok) {
					i.value = String(n?.error || "Failed to load workflows"), e && (a.value = []);
					return;
				}
				let r = (Array.isArray(n?.data?.assets) ? n.data.assets : Array.isArray(n?.data) ? n.data : []).filter((e) => String(e?.filepath || "").trim());
				a.value = e ? r : [...a.value, ...r], s.value = u + r.length, c.value = r.length >= EC, !o.value && a.value[0]?.filepath && (o.value = String(a.value[0].filepath));
			} catch (e) {
				t === l && (i.value = String(e?.message || e || "Failed to load workflows"), a.value = []);
			} finally {
				t === l && (n.value = !1, r.value = !1);
			}
		}
		async function D() {
			return E({ reset: !0 });
		}
		async function O() {
			if (!(n.value || r.value || !c.value)) return E({ reset: !1 });
		}
		function k() {
			S.value && jn(S.value);
		}
		function A() {
			jn(null);
		}
		function j(e) {
			e.key === "Escape" && (e.preventDefault(), A());
		}
		return sr(() => gn.open, (e) => {
			if (e) {
				o.value = "", s.value = 0, c.value = !1, t.value = "", _.value = "", v.value = "", y.value = "", D();
				try {
					window.addEventListener("keydown", j);
				} catch {}
			} else try {
				window.removeEventListener("keydown", j);
			} catch {}
		}), or(() => {
			try {
				window.removeEventListener("keydown", j);
			} catch {}
		}), (e, a) => (J(), Yn(br, { to: "body" }, [Q(gn).open ? (J(), X("div", {
			key: 0,
			class: "mjr-workflow-picker-backdrop",
			onMousedown: ir(A, ["self"])
		}, [U("section", {
			class: Z(["mjr-workflow-picker-dialog", { "is-asset-mode": f.value }]),
			role: "dialog",
			"aria-modal": "true"
		}, [
			U("header", tC, [U("div", nC, [a[4] ||= U("i", { class: "pi pi-sitemap" }, null, -1), U("span", null, Y(Q(gn).title), 1)]), U("button", {
				class: "mjr-workflow-picker-icon-btn",
				type: "button",
				onClick: A
			}, [...a[5] ||= [U("i", { class: "pi pi-times" }, null, -1)]])]),
			p.value ? (J(), X("div", rC, [U("span", null, Y(f.value ? Q(L)("tab.workflow", "Workflow") : Q(L)("dialog.workflowThumbnailSource", "Source")), 1), U("strong", null, Y(p.value), 1)])) : G("", !0),
			U("div", iC, [
				U("label", aC, [a[6] ||= U("i", { class: "pi pi-search" }, null, -1), qn(U("input", {
					"onUpdate:modelValue": a[0] ||= (e) => t.value = e,
					type: "search",
					placeholder: Q(L)("search.workflows", "Search workflows...")
				}, null, 8, oC), [[Sr, t.value]])]),
				f.value ? G("", !0) : qn((J(), X("select", {
					key: 0,
					"onUpdate:modelValue": a[1] ||= (e) => _.value = e
				}, [U("option", sC, Y(Q(L)("filter.task", "Task")), 1), (J(!0), X(H, null, er(m.value, (e) => (J(), X("option", {
					key: e,
					value: e
				}, Y(e), 9, cC))), 128))], 512)), [[yr, _.value]]),
				f.value ? G("", !0) : qn((J(), X("select", {
					key: 1,
					"onUpdate:modelValue": a[2] ||= (e) => v.value = e
				}, [U("option", lC, Y(Q(L)("filter.model", "Model")), 1), (J(!0), X(H, null, er(h.value, (e) => (J(), X("option", {
					key: e,
					value: e
				}, Y(e), 9, uC))), 128))], 512)), [[yr, v.value]]),
				f.value ? G("", !0) : qn((J(), X("select", {
					key: 2,
					"onUpdate:modelValue": a[3] ||= (e) => y.value = e
				}, [U("option", dC, Y(Q(L)("filter.runsOn", "Runs on")), 1), (J(!0), X(H, null, er(g.value, (e) => (J(), X("option", {
					key: e,
					value: e
				}, Y(e), 9, fC))), 128))], 512)), [[yr, y.value]])
			]),
			U("div", pC, [n.value ? (J(), X("div", mC, Y(Q(L)("status.loading", "Loading...")), 1)) : i.value ? (J(), X("div", hC, Y(i.value), 1)) : x.value.length ? (J(), X(H, { key: 3 }, [(J(!0), X(H, null, er(x.value, (e) => (J(), X("button", {
				key: e.filepath,
				type: "button",
				class: Z(["mjr-workflow-picker-card", { "is-selected": o.value === String(e.filepath || "") }]),
				onClick: (t) => o.value = String(e.filepath || ""),
				onDblclick: k
			}, [U("div", vC, [T(e) ? (J(), X("img", {
				key: 0,
				src: T(e),
				alt: C(e),
				loading: "lazy"
			}, null, 8, yC)) : (J(), X("i", bC))]), U("div", xC, [
				U("strong", null, Y(C(e)), 1),
				U("span", null, Y(w(e)), 1),
				U("small", null, Y(e.filename), 1)
			])], 42, _C))), 128)), !f.value && c.value ? (J(), X("button", {
				key: 0,
				type: "button",
				class: "mjr-workflow-picker-card mjr-workflow-picker-load-more",
				disabled: r.value,
				onClick: O
			}, [a[7] ||= U("div", { class: "mjr-workflow-picker-thumb" }, [U("i", { class: "pi pi-angle-down" })], -1), U("div", CC, [
				U("strong", null, Y(r.value ? Q(L)("status.loading", "Loading...") : Q(L)("action.loadMore", "Load more")), 1),
				U("span", null, Y(Q(L)("tab.workflow", "Workflow")), 1),
				U("small", null, Y(s.value) + " loaded", 1)
			])], 8, SC)) : G("", !0)], 64)) : (J(), X("div", gC, Y(Q(L)("toast.noWorkflowsFound", "No workflows found.")), 1))]),
			U("footer", wC, [U("button", {
				type: "button",
				class: "mjr-workflow-picker-btn",
				onClick: A
			}, Y(Q(L)("action.cancel", "Cancel")), 1), U("button", {
				type: "button",
				class: "mjr-workflow-picker-btn is-primary",
				disabled: !S.value,
				onClick: k
			}, Y(Q(L)("action.apply", "Apply")), 9, TC)])
		], 2)], 32)) : G("", !0)]));
	}
}), OC = { class: "mjr-workflow-picker-dialog mjr-workflow-info-dialog" }, kC = { class: "mjr-workflow-picker-header" }, AC = { class: "mjr-workflow-picker-title" }, jC = { class: "mjr-workflow-picker-subtitle" }, MC = { class: "mjr-workflow-info-form" }, NC = { class: "is-wide" }, PC = { class: "is-wide" }, FC = { class: "mjr-workflow-picker-footer" }, IC = /* @__PURE__ */ nr({
	__name: "WorkflowSaveInfoDialog",
	setup(e) {
		let t = gr({
			name: "",
			task: "",
			model_family: "",
			provider: "",
			runs_on: "",
			notes: ""
		}), n = q(() => Vv.initial || {}), r = q(() => L("dialog.saveWorkflowWithInfo", "Save workflow")), i = q(() => L("dialog.workflowInfoAutoFallback", "Leave fields empty to use automatic workflow detection."));
		sr(() => Vv.open, (e) => {
			if (!e) return;
			let r = n.value || {};
			t.name = String(r.name || r.workflow?.name || r.workflow?.title || "workflow").trim(), t.task = String(r.task || ""), t.model_family = String(r.model_family || ""), t.provider = String(r.provider || ""), t.runs_on = String(r.runs_on || ""), t.notes = String(r.notes || "");
		});
		function a() {
			Uv(null);
		}
		function o() {
			let e = String(t.name || "").trim();
			e && Uv({
				name: e,
				task: String(t.task || "").trim(),
				model_family: String(t.model_family || "").trim(),
				provider: String(t.provider || "").trim(),
				runs_on: String(t.runs_on || "").trim(),
				notes: String(t.notes || "").trim()
			});
		}
		return (e, n) => {
			let s = $n("MButton"), c = $n("MInputText"), l = $n("MSelect"), u = $n("MTextarea");
			return J(), Yn(br, { to: "body" }, [Q(Vv).open ? (J(), X("div", {
				key: 0,
				class: "mjr-workflow-picker-backdrop",
				onClick: ir(a, ["self"])
			}, [U("section", OC, [
				U("header", kC, [U("div", null, [U("div", AC, Y(r.value), 1), U("div", jC, Y(i.value), 1)]), W(s, {
					type: "button",
					class: "mjr-workflow-picker-close",
					onClick: a
				}, {
					default: K(() => [...n[6] ||= [U("i", { class: "pi pi-times" }, null, -1)]]),
					_: 1
				})]),
				U("div", MC, [
					U("label", NC, [U("span", null, Y(Q(L)("dialog.workflowSaveName", "Workflow name")), 1), W(c, {
						modelValue: t.name,
						"onUpdate:modelValue": n[0] ||= (e) => t.name = e,
						type: "text",
						placeholder: "workflow",
						onKeydown: xr(ir(o, ["prevent"]), ["enter"])
					}, null, 8, ["modelValue", "onKeydown"])]),
					U("label", null, [n[7] ||= U("span", null, "Task", -1), W(c, {
						modelValue: t.task,
						"onUpdate:modelValue": n[1] ||= (e) => t.task = e,
						type: "text",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					U("label", null, [n[8] ||= U("span", null, "Model family", -1), W(c, {
						modelValue: t.model_family,
						"onUpdate:modelValue": n[2] ||= (e) => t.model_family = e,
						type: "text",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					U("label", null, [n[9] ||= U("span", null, "Provider", -1), W(c, {
						modelValue: t.provider,
						"onUpdate:modelValue": n[3] ||= (e) => t.provider = e,
						type: "text",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					U("label", null, [n[10] ||= U("span", null, "Runs on", -1), W(l, {
						modelValue: t.runs_on,
						"onUpdate:modelValue": n[4] ||= (e) => t.runs_on = e,
						options: [
							{
								label: "Auto",
								value: ""
							},
							{
								label: "local",
								value: "local"
							},
							{
								label: "api",
								value: "api"
							},
							{
								label: "cloud",
								value: "cloud"
							}
						],
						"option-label": "label",
						"option-value": "value",
						placeholder: "Auto"
					}, null, 8, ["modelValue"])]),
					U("label", PC, [n[11] ||= U("span", null, "Notes", -1), W(u, {
						modelValue: t.notes,
						"onUpdate:modelValue": n[5] ||= (e) => t.notes = e,
						rows: "5",
						placeholder: "Notes displayed on workflow hover"
					}, null, 8, ["modelValue"])])
				]),
				U("footer", FC, [W(s, {
					type: "button",
					class: "mjr-workflow-picker-secondary",
					onClick: a
				}, {
					default: K(() => [mr(Y(Q(L)("btn.cancel", "Cancel")), 1)]),
					_: 1
				}), W(s, {
					type: "button",
					class: "mjr-workflow-picker-primary",
					disabled: !String(t.name || "").trim(),
					onClick: o
				}, {
					default: K(() => [mr(Y(Q(L)("btn.save", "Save")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])])) : G("", !0)]);
		};
	}
}), LC = /* @__PURE__ */ nr({
	__name: "ContextMenuPortal",
	setup(e) {
		let t = $(""), n = q(() => Kn(t.value));
		return Qn(() => {
			t.value = Zt();
		}), ar(() => {
			dn(t.value), t.value = "";
		}), (e, t) => n.value ? (J(), X(H, { key: 0 }, [
			W(KS),
			W(ES),
			W(DC),
			W(eC),
			W(IC)
		], 64)) : G("", !0);
	}
}), RC = {
	class: "mjr-sidebar-content",
	style: {
		flex: "1",
		"overflow-y": "auto",
		padding: "10px 12px",
		display: "flex",
		"flex-direction": "column",
		gap: "16px"
	}
}, zC = {
	class: "mjr-sidebar-rating-tags",
	style: {
		display: "flex",
		"flex-direction": "column",
		gap: "10px"
	}
}, BC = { style: {
	display: "flex",
	"align-items": "center",
	gap: "8px"
} }, VC = { style: {
	"font-size": "0.8em",
	opacity: "0.6",
	"min-width": "44px"
} }, HC = { style: {
	display: "flex",
	"flex-direction": "column",
	gap: "4px"
} }, UC = { style: {
	"font-size": "0.8em",
	opacity: "0.6"
} }, WC = /* @__PURE__ */ nr({
	__name: "AssetSidebarContent",
	props: {
		asset: {},
		onUpdate: { type: [Function, null] },
		sidebar: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => String(n.asset?.kind || "").toLowerCase() === "folder"), a = q(() => {
			let e = String(n.asset?.kind || "").toLowerCase(), t = String(n.asset?.source || n.asset?.scope || "").toLowerCase(), r = String(n.asset?.filepath || n.asset?.path || "").toLowerCase();
			return e === "workflow" || t === "workflow" || r.endsWith(".json");
		}), o = q(() => Number(n.asset?.rating) || 0), s = q(() => n.asset?.tags || []), c = q(() => {
			try {
				return !!(jt()?.sidebar?.showPreviewThumb ?? !0);
			} catch {
				return !0;
			}
		});
		function l() {
			if (n.sidebar) try {
				sg(n.sidebar);
			} catch (e) {
				console.debug?.(e);
			}
			else r("close");
		}
		let u = $(!1), d = q(() => String(n.asset?.filepath || n.asset?.path || n.asset?.file_info?.filepath || "").trim());
		async function f() {
			if (!u.value && d.value) {
				u.value = !0;
				try {
					A(L("toast.collectingFiles", "Collecting files..."), "info", 2500);
					let e = await _(d.value);
					if (!e?.ok) {
						A(e?.error || L("toast.collectFilesFailed", "Collect files failed"), "error");
						return;
					}
					let t = e?.data || {}, n = Array.isArray(t.missing) ? t.missing.length : 0, r = t.fallback_used ? L("toast.collectFallbackDir", "output folder (source folder not writable)") : L("toast.collectSameDir", "asset folder"), i = L("toast.collectedFiles", "Collected {name} in {where}", {
						name: String(t.zip_name || "zip"),
						where: r
					});
					n > 0 && (i += ` \u2014 ${n} ${L("toast.collectMissingInputs", "input(s) missing")}`), A(i, n > 0 ? "warning" : "success", 6e3);
				} catch (e) {
					console.debug?.(e), A(L("toast.collectFilesFailed", "Collect files failed"), "error");
				} finally {
					u.value = !1;
				}
			}
		}
		return (t, n) => {
			let r = $n("MButton");
			return J(), X(H, null, [
				W(eS, {
					asset: e.asset,
					onClose: l
				}, null, 8, ["asset"]),
				U("div", RC, [i.value ? (J(), Yn(_S, {
					key: 0,
					asset: e.asset
				}, null, 8, ["asset"])) : (J(), X(H, { key: 1 }, [a.value ? G("", !0) : (J(), X(H, { key: 0 }, [
					W(dS, {
						asset: e.asset,
						"show-preview-thumb": c.value
					}, null, 8, ["asset", "show-preview-thumb"]),
					U("div", zC, [U("div", BC, [U("span", VC, Y(Q(L)("sidebar.rating", "Rating")), 1), W(Mn, {
						asset: e.asset,
						"model-value": o.value,
						size: 60
					}, null, 8, ["asset", "model-value"])]), U("div", HC, [U("span", UC, Y(Q(L)("sidebar.tags", "Tags")), 1), W(zn, {
						asset: e.asset,
						"model-value": s.value
					}, null, 8, ["asset", "model-value"])])]),
					W(_n, { asset: e.asset }, null, 8, ["asset"]),
					d.value ? (J(), Yn(r, {
						key: 0,
						type: "button",
						class: "mjr-btn mjr-sidebar-collect-btn",
						severity: "secondary",
						disabled: u.value,
						title: Q(L)("sidebar.collectFilesTooltip", "Create a ZIP next to this asset with the workflow JSON, its media inputs and a manifest"),
						style: {
							display: "flex",
							"align-items": "center",
							"justify-content": "center",
							gap: "6px",
							width: "100%"
						},
						onClick: f
					}, {
						default: K(() => [U("i", { class: Z(u.value ? "pi pi-spin pi-spinner" : "pi pi-box") }, null, 2), U("span", null, Y(u.value ? Q(L)("sidebar.collectingFiles", "Collecting...") : Q(L)("sidebar.collectFiles", "Collect files")), 1)]),
						_: 1
					}, 8, ["disabled", "title"])) : G("", !0),
					W(En, { asset: e.asset }, null, 8, ["asset"])
				], 64)), W(In, { asset: e.asset }, null, 8, ["asset"])], 64))]),
				W(LC)
			], 64);
		};
	}
}), GC = {
	key: 1,
	class: "mjr-sidebar-placeholder",
	style: {
		flex: "1",
		display: "flex",
		"align-items": "center",
		"justify-content": "center",
		padding: "20px",
		opacity: "0.4",
		"font-size": "0.85em",
		"text-align": "center"
	}
}, KC = /* @__PURE__ */ nr({
	__name: "SidebarSection",
	setup(e, { expose: t }) {
		let n = $(null), { activeAsset: r, onUpdateCallback: i } = Yh();
		return Qn(() => {
			let e = n.value;
			if (!e) return;
			e.style.flex = "0 0 0px", e.style.width = "0", e.style.maxWidth = "0", e.style.minWidth = "0", e.style.overflow = "hidden", e.style.borderLeft = "none", e.style.borderRight = "none", e._requestSeq = 0, e._currentAsset = null, e._currentFullAsset = null, e._ratingTagsSection = null;
			let t = (t) => {
				let n = e._currentAsset?.id ?? e._currentFullAsset?.id ?? r.value?.id;
				return n == null || t == null ? !1 : String(n) === String(t);
			}, a = (n) => {
				let r = n?.detail || {}, a = r.assetId ?? r.id ?? null, o = Number(r.rating);
				if (t(a) && Number.isFinite(o)) {
					Qh({ rating: o }, i.value);
					try {
						e._currentAsset && (e._currentAsset.rating = o), e._currentFullAsset && (e._currentFullAsset.rating = o);
					} catch (e) {
						console.debug?.(e);
					}
				}
			}, o = (n) => {
				let r = n?.detail || {}, a = r.assetId ?? r.id ?? null, o = Array.isArray(r.tags) ? r.tags : null;
				if (t(a) && o) {
					Qh({ tags: o }, i.value);
					try {
						e._currentAsset && (e._currentAsset.tags = o), e._currentFullAsset && (e._currentFullAsset.tags = o);
					} catch (e) {
						console.debug?.(e);
					}
				}
			}, s = [], c = typeof AbortController < "u" ? new AbortController() : null;
			e._mjrAbortController = c, e.dispose = () => {
				try {
					c?.abort?.();
				} catch (e) {
					console.debug?.(e);
				}
				for (let e of s.splice(0)) try {
					e?.();
				} catch (e) {
					console.debug?.(e);
				}
			}, e._dispose = e.dispose;
			let l = c ? { signal: c.signal } : void 0;
			try {
				window.addEventListener(It, a, l), window.addEventListener(Ft, o, l);
			} catch (e) {
				console.debug?.(e);
				try {
					window.addEventListener(It, a), window.addEventListener(Ft, o), s.push(() => window.removeEventListener(It, a)), s.push(() => window.removeEventListener(Ft, o));
				} catch (e) {
					console.debug?.(e);
				}
			}
		}), ar(() => {
			try {
				n.value?.dispose?.();
			} catch {}
			try {
				n.value?._currentFetchAbortController?.abort?.();
			} catch {}
		}), t({ get sidebar() {
			return n.value;
		} }), (e, t) => (J(), X("div", {
			ref_key: "sidebarEl",
			ref: n,
			class: "mjr-inline-sidebar",
			"data-position": "right",
			style: {
				display: "flex",
				"flex-direction": "column",
				background: "var(--mjr-surface-1,#262626)",
				transition: "width 140ms ease,max-width 140ms ease,flex-basis 140ms ease,border-color 140ms ease",
				contain: "layout paint style"
			}
		}, [Q(r) ? (J(), Yn(WC, {
			key: 0,
			asset: Q(r),
			"on-update": Q(i),
			sidebar: n.value
		}, null, 8, [
			"asset",
			"on-update",
			"sidebar"
		])) : (J(), X("div", GC, Y(Q(L)("sidebar.placeholderSelectAsset", "Select an asset to view details")), 1))], 512));
	}
}), qC = /* @__PURE__ */ nr({
	__name: "App",
	setup(e) {
		let t = $(null), n = $(null), r = $(null), i = $(null), a = $(null), o = $(null), s = null;
		return Qn(async () => {
			if (!t.value) return;
			let e = {};
			n.value && (e.statusSection = n.value.statusSection, e.statusDot = n.value.statusDot, e.statusText = n.value.statusText, e.capabilitiesSection = n.value.capabilitiesSection), r.value && (e.headerSection = r.value), i.value && (e.summaryBar = i.value.summaryBar, e.updateSummaryBar = i.value.updateSummaryBar, e.folderBreadcrumb = i.value.folderBreadcrumb, e.folderBreadcrumbController = i.value), a.value && (e.browseSection = a.value.browseSection, e.gridWrapper = a.value.gridWrapper, e.gridContainer = a.value.gridContainer, e.onGridContainerReady = (...e) => a.value?.onGridContainerReady?.(...e), e.bindGridHostState = (...e) => a.value?.bindGridHostState?.(...e), e.restoreGridUiState = (...e) => a.value?.restoreGridUiState?.(...e), e.initAssetsQueryController = (...e) => a.value?.initAssetsQueryController?.(...e), e.loadAssets = (e, t = "*", n = {}) => a.value?.loadAssets?.(t, n), e.loadAssetsFromList = (e, t = [], n = {}) => a.value?.loadAssetsFromList?.(t, n), e.prepareGridForScopeSwitch = (e) => a.value?.prepareGridForScopeSwitch?.(), e.refreshGrid = (e) => a.value?.refreshGrid?.(), e.captureAnchor = (e) => a.value?.captureAnchor?.(), e.restoreAnchor = (e, t) => a.value?.restoreAnchor?.(t), e.hydrateGridFromSnapshot = (e, t = {}, n = {}) => a.value?.hydrateGridFromSnapshot?.(t, n), e.upsertAsset = (e, t) => a.value?.upsertAsset?.(t), e.removeAssets = (e, t = [], n = {}) => a.value?.removeAssets?.(t, n), e.disposeGrid = (e) => a.value?.disposeGrid?.()), o.value && (e.sidebar = o.value.sidebar);
			try {
				s = await Rv(t.value, {
					useComfyThemeUI: !0,
					external: e
				});
			} catch (e) {
				console.warn("[Majoor] App.vue: mountAssetsManagerPanelRuntime failed", e);
			}
			try {
				vg().validatePersistedCustomRoot?.();
			} catch {}
		}), ar(() => {
			try {
				s?.dispose?.();
			} catch {}
			s = null;
		}), (e, s) => (J(), X(H, null, [
			W(Bv, {
				ref_key: "statusSectionRef",
				ref: n
			}, null, 512),
			W(xx, {
				ref_key: "headerSectionRef",
				ref: r
			}, null, 512),
			W(zx, {
				ref_key: "summaryBarSectionRef",
				ref: i
			}, null, 512),
			W(Zx, {
				ref_key: "assetsGridRef",
				ref: a
			}, null, 512),
			W(KC, {
				ref_key: "sidebarSectionRef",
				ref: o
			}, null, 512),
			W(LC),
			U("div", {
				ref_key: "containerRef",
				ref: t,
				class: "mjr-vue-root",
				style: {
					height: "100%",
					width: "100%",
					overflow: "hidden",
					"box-sizing": "border-box"
				}
			}, null, 512)
		], 64));
	}
}), JC = /* @__PURE__ */ nr({
	__name: "GeneratedFeedApp",
	setup(e) {
		let t = $(null), n = null;
		function r(e) {
			if (!e) return;
			let t = [
				e,
				e.parentElement,
				e.parentElement?.parentElement
			];
			for (let e = 0; e < t.length; e += 1) {
				let n = t[e];
				if (n && n instanceof HTMLElement) try {
					n.style.minHeight = "0", e <= 1 && (n.style.height = "100%", n.style.width = "100%", n.style.overflow = "hidden", n.style.display = "flex", n.style.flexDirection = "column");
				} catch (e) {
					console.debug?.(e);
				}
			}
		}
		return Qn(() => {
			if (t.value) try {
				r(t.value), n = tp(t.value);
			} catch (e) {
				console.warn("[Majoor] GeneratedFeedApp.vue: createGeneratedFeedHost failed", e);
			}
		}), ar(() => {
			try {
				np(n);
			} catch {}
			n = null;
		}), (e, n) => (J(), X(H, null, [W(LC), U("div", {
			ref_key: "containerRef",
			ref: t,
			class: "mjr-vue-feed-root",
			style: {
				height: "100%",
				width: "100%",
				"min-height": "0",
				overflow: "hidden",
				display: "flex",
				"flex-direction": "column",
				"box-sizing": "border-box"
			}
		}, null, 512)], 64));
	}
}), YC = "data-mjr-topbar-mfv-host", XC = "data-mjr-topbar-mfv-button", ZC = "data-mjr-topbar-mfv-slot", QC = "label.floatingViewer", $C = "Viewer", ew = "V", tw = "viewer.mfvTopbarButton", nw = null, rw = null, iw = null, aw = null, ow = null, sw = null, cw = null, lw = null, uw = !1, dw = null, fw = !1, pw = !1;
function mw(e) {
	if (!e) {
		!ow && typeof MutationObserver < "u" && (ow = new MutationObserver(() => {
			hw() && (ow?.disconnect?.(), ow = null, Aw());
		}), ow.observe(document.body, {
			childList: !0,
			subtree: !0
		}));
		return;
	}
	try {
		ow?.disconnect?.();
	} catch {}
	if (ow = null, rw !== e) {
		try {
			nw?.disconnect?.();
		} catch {}
		nw = new MutationObserver(() => {
			vw(e) || Aw();
		}), nw.observe(e, {
			childList: !0,
			subtree: !0
		}), rw = e;
	}
	let t = e.parentElement;
	if (t && aw !== t) {
		try {
			iw?.disconnect?.();
		} catch {}
		iw = new MutationObserver(() => Aw()), iw.observe(t, { childList: !0 }), aw = t;
	}
}
function hw() {
	return typeof document > "u" ? null : document.querySelector(".actionbar-container");
}
function gw(e = hw()) {
	if (typeof document > "u") return;
	let t = document.documentElement?.style;
	if (!t) return;
	if (!e) {
		t.setProperty("--mjr-mfv-top-offset", "60px");
		return;
	}
	let n = e.getBoundingClientRect(), r = Math.max(60, Math.ceil(n.bottom + 12));
	t.setProperty("--mjr-mfv-top-offset", `${r}px`);
}
function _w(e) {
	return e && e.querySelector(".queue-button-group") || null;
}
function vw(e) {
	try {
		let t = e?.querySelector?.(`[${ZC}]`), n = _w(e);
		return !t || !n ? !1 : t.parentElement === n.parentElement && t.previousElementSibling === n && !!t.querySelector(`[${YC}]`);
	} catch {
		return !1;
	}
}
function yw(e) {
	if (!e) return null;
	let t = e.querySelector(`[${ZC}]`);
	t || (t = document.createElement("div"), t.setAttribute(ZC, "1"), t.className = "flex h-full items-center pointer-events-auto", t.style.position = "relative", t.style.zIndex = "10030", t.style.padding = "0 4px");
	let n = _w(e), r = n?.parentElement || e;
	return t.parentElement === r ? n && r && t.previousElementSibling !== n ? r.insertBefore(t, n.nextSibling) : !n && t !== r.lastElementChild && r.appendChild(t) : n && r ? r.insertBefore(t, n.nextSibling) : r.appendChild(t), t;
}
function bw(e = "pi pi-eye") {
	let t = document.createElement("i");
	return t.className = e, t.setAttribute("aria-hidden", "true"), t;
}
function xw(e = "Viewer") {
	let t = document.createElement("span");
	return t.className = "mjr-topbar-mfv-label", t.textContent = e, t;
}
function Sw(e) {
	if (!e) return;
	let t = fw ? L("tooltip.closeMFV", "Close Floating Viewer") : L("tooltip.openMFV", "Open Floating Viewer");
	Bt(e, t, ew, { ariaLabel: t }), e.setAttribute("aria-pressed", fw ? "true" : "false"), e.classList.toggle("primary", fw), e.classList.toggle("mjr-topbar-mfv-active", fw), e.replaceChildren(bw(fw ? "pi pi-eye-slash" : "pi pi-eye"), xw(L(QC, $C)));
}
function Cw() {
	try {
		window.dispatchEvent(new Event(V.MFV_TOGGLE));
	} catch (e) {
		console.debug?.("[Majoor] top bar MFV launch failed", e);
	}
	Aw();
}
function ww() {
	let e = document.createElement("button");
	return e.type = "button", e.setAttribute(XC, "1"), e.className = "comfyui-button mjr-topbar-mfv-button", e.style.position = "relative", e.style.zIndex = "10030", e.style.width = "auto", e.style.height = "32px", e.style.minWidth = "32px", e.style.padding = "0 10px", e.style.gap = "6px", e.style.display = "inline-flex", e.style.alignItems = "center", e.style.justifyContent = "center", e.style.whiteSpace = "nowrap", e.addEventListener("click", Cw), Sw(e), e;
}
function Tw() {
	let e = document.createElement("div");
	return e.setAttribute(YC, "1"), e.className = "mjr-topbar-mfv-button-host", e.style.position = "relative", e.appendChild(ww()), e;
}
function Ew() {
	if (typeof document > "u" || pw) return;
	let e = !!document.querySelector(".mjr-mfv.is-visible");
	fw !== e && (fw = e);
}
function Dw() {
	return B.MFV_TOPBAR_BUTTON !== !1;
}
function Ow() {
	try {
		document.querySelector(`[${YC}]`)?.remove?.(), document.querySelector(`[${ZC}]`)?.remove?.();
	} catch (e) {
		console.debug?.(e);
	}
}
function kw() {
	let e = hw();
	if (!e) return gw(null), null;
	if (!Dw()) return Ow(), gw(e), null;
	mw(e), Ew();
	let t = yw(e);
	if (!t) return gw(e), null;
	let n = t.querySelector(`[${YC}]`);
	return n ||= Tw(), n.parentElement !== t && t.replaceChildren(n), gw(e), Sw(n.querySelector(`[${XC}]`)), t;
}
function Aw() {
	uw || (uw = !0, dw = window.setTimeout(() => {
		uw = !1, dw = null, kw();
	}, 32));
}
function jw() {
	return typeof window > "u" || typeof document > "u" || !document.body ? !1 : (Aw(), sw || (sw = (e) => {
		fw = !!e?.detail?.visible, pw = !0, Aw();
	}, window.addEventListener(V.MFV_VISIBILITY_CHANGED, sw)), cw || (cw = () => Aw(), window.addEventListener("resize", cw)), lw || (lw = (e) => {
		let t = e?.detail?.key;
		(t === tw || t === "storage") && Aw();
	}, window.addEventListener("mjr-settings-changed", lw)), mw(hw()), !0);
}
function Mw() {
	try {
		nw?.disconnect?.();
	} catch (e) {
		console.debug?.(e);
	}
	nw = null, rw = null;
	try {
		iw?.disconnect?.();
	} catch (e) {
		console.debug?.(e);
	}
	iw = null, aw = null;
	try {
		ow?.disconnect?.();
	} catch (e) {
		console.debug?.(e);
	}
	ow = null;
	try {
		dw && window.clearTimeout(dw);
	} catch (e) {
		console.debug?.(e);
	}
	dw = null, sw && typeof window < "u" && window.removeEventListener(V.MFV_VISIBILITY_CHANGED, sw), sw = null, cw && typeof window < "u" && window.removeEventListener("resize", cw), cw = null, lw && typeof window < "u" && window.removeEventListener("mjr-settings-changed", lw), lw = null, uw = !1, fw = !1, pw = !1;
	try {
		document.documentElement?.style?.setProperty("--mjr-mfv-top-offset", "60px"), document.querySelector(`[${YC}]`)?.remove?.(), document.querySelector(`[${ZC}]`)?.remove?.();
	} catch (e) {
		console.debug?.(e);
	}
}
// ui/features/runtime/entryUiRegistration.ts
var Nw = "mjr-global-runtime-root", Pw = "_mjrGlobalRuntimeVueApp", Fw = "_mjrSidebarVueApp", Iw = "_mjrFeedVueApp", Lw = "majoor-generated-feed", Rw = null;
function zw() {
	if (typeof document > "u" || !document?.body) return null;
	let e = document.getElementById(Nw);
	return e || (e = document.createElement("div"), e.id = Nw, e.setAttribute("role", "presentation"), e.style.cssText = "position:fixed;inset:0;overflow:visible;pointer-events:none;z-index:10020;", document.body.appendChild(e), e);
}
function Bw() {
	try {
		let e = zw();
		if (!e) return !1;
		let t = !!Cr(e, Vm, Pw);
		return jw(), t;
	} catch {
		return !1;
	}
}
function Vw() {
	try {
		Mw();
		let e = document.getElementById(Nw);
		if (!e) return;
		wr(e, Pw), e.remove?.();
	} catch {}
}
function Hw(e, t) {
	let n = c(e, t);
	if (Wp(), !n) try {
		window.dispatchEvent(new Event(V.OPEN_ASSETS_MANAGER));
	} catch (e) {
		console.debug?.(e);
	}
	return n;
}
function Uw() {
	try {
		window.dispatchEvent(new CustomEvent(V.RELOAD_GRID, { detail: { reason: "command" } }));
	} catch (e) {
		console.debug?.(e);
	}
}
function Ww(e) {
	let t = D(e, Lw);
	if (!t) try {
		Rf();
	} catch (e) {
		console.debug?.(e);
	}
	return t;
}
async function Gw() {
	try {
		let e = await it(R.BROWSE_FOLDER, {});
		if (e?.ok) return String(e?.data?.path || "").trim();
		let t = String(e?.code || "").trim();
		t && t !== "CANCELLED" && A(e?.error || L("toast.nativeFolderBrowserUnavailable", "Native folder browser unavailable. Please enter path manually."), "warning", 3500);
	} catch (e) {
		console.debug?.(e), A(L("toast.nativeFolderBrowserUnavailable", "Native folder browser unavailable. Please enter path manually."), "warning", 3500);
	}
	return "";
}
async function Kw(e, { settingId: t, settingsPathKey: n, save: r, successMessage: i, restartRequired: a = !1 }) {
	let o = await Gw();
	if (!o) return !1;
	let s = await r(o);
	if (!s?.ok) return A(s?.error || L("toast.settingsPathSaveFailed", "Failed to save path"), "error"), !1;
	try {
		let r = jt();
		r.paths = r.paths || {}, r.paths[n] = o, wt(r), ne(e, t, o), window.dispatchEvent(new CustomEvent(V.SETTINGS_CHANGED, { detail: {
			key: `paths.${n}`,
			value: o
		} }));
	} catch (e) {
		console.debug?.(e);
	}
	return A(a ? `${i} ${L("toast.restartComfyUiToApply", "Restart ComfyUI to apply.")}` : i, "success", 2800), !0;
}
function qw(e) {
	return hT(e).find(mT) || null;
}
function Jw(e) {
	let t = String(e?.id ?? e?.nodeId ?? e?.node_id ?? "").trim();
	if (!t) return null;
	let n = String(e?.comfyClass || e?.type || e?.constructor?.type || "").trim();
	return {
		source_node_id: t,
		sourceNodeId: t,
		source_node_type: n,
		sourceNodeType: n,
		title: String(e?.title || e?.properties?.title || e?.properties?.name || n || "").trim()
	};
}
async function Yw(e) {
	if (!e) return [];
	try {
		let t = (await import("./chunks/NodeStreamController-CgXvXp6z.mjs")).extractNodeFileData?.(e), n = String(t?.filename || "").trim();
		return n ? [{
			filename: n,
			subfolder: String(t?.subfolder || ""),
			type: String(t?.type || "output"),
			kind: String(t?.kind || "")
		}] : [];
	} catch (e) {
		return console.debug?.(e), [];
	}
}
function Xw(e) {
	try {
		if (typeof window > "u") return;
		window.MajoorAssetsManager = window.MajoorAssetsManager || {}, window.MajoorAssetsManager.pendingNodeContext = e, window.dispatchEvent(new CustomEvent(V.OPEN_NODE_CONTEXT, { detail: e }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function Zw(e, t, n) {
	Hw(e, t);
	let r = Jw(n) || {}, i = await Yw(n);
	i.length && (r.files = i);
	let a = String(n?.comfyClass || n?.type || "").toLowerCase();
	return i.length && /load|upload/.test(a) && (delete r.source_node_id, delete r.sourceNodeId), !r.source_node_id && !i.length ? (A(L("toast.nodeContextMissing", "Select an output node first."), "info", 2200), !1) : (Xw(r), !0);
}
async function Qw(e) {
	try {
		let t = await Yw(e);
		if (t.length) {
			let { floatingViewerManager: e } = await import("./chunks/floatingViewerManager-DncHDPVx.mjs").then((e) => e.n);
			if (await e.openAssets({
				assets: t,
				index: 0
			})) return !0;
		}
	} catch (e) {
		console.debug?.(e);
	}
	try {
		window.dispatchEvent(new Event(V.MFV_OPEN));
	} catch (e) {
		console.debug?.(e);
	}
	return !1;
}
function $w(e, t) {
	let n = Rw;
	return n ? (Zw(e, t, n), !0) : (A(L("toast.nodeContextMissing", "Select an output node first."), "info", 2200), !1);
}
function eT(e, { sidebarTabId: t, triggerStartupScan: n }) {
	return [
		{
			id: "mjr.openAssetsManager",
			label: L("manager.title", "Assets Manager"),
			tooltip: L("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
			title: L("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
			description: L("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
			icon: "pi pi-folder-open",
			function: () => Hw(e, t)
		},
		{
			id: "mjr.scanAssets",
			label: L("command.scanAssets", "Scan assets"),
			icon: "pi pi-refresh",
			function: () => n()
		},
		{
			id: "mjr.toggleFloatingViewer",
			label: L("command.toggleFloatingViewer", "Toggle floating viewer"),
			icon: "pi pi-images",
			function: () => {
				try {
					window.dispatchEvent(new Event(V.MFV_TOGGLE));
				} catch (e) {
					console.debug?.(e);
				}
			}
		},
		{
			id: "mjr.refreshAssetsGrid",
			label: L("command.refreshAssetsGrid", "Refresh assets grid"),
			icon: "pi pi-sync",
			function: () => Uw()
		},
		{
			id: "mjr.openFloatingViewer",
			label: L("command.openFloatingViewer", "Open floating viewer"),
			tooltip: L("tooltip.openFloatingViewer", "Open Majoor floating viewer"),
			title: L("tooltip.openFloatingViewer", "Open Majoor floating viewer"),
			description: L("tooltip.openFloatingViewer", "Open Majoor floating viewer"),
			icon: "pi pi-window-maximize",
			function: () => {
				try {
					window.dispatchEvent(new Event(V.MFV_OPEN));
				} catch (e) {
					console.debug?.(e);
				}
			}
		},
		{
			id: "mjr.openGeneratedFeed",
			label: L("command.openGeneratedFeed", "Open generated feed"),
			tooltip: L("tooltip.openGeneratedFeed", "Open the Majoor generated feed panel"),
			title: L("tooltip.openGeneratedFeed", "Open the Majoor generated feed panel"),
			description: L("tooltip.openGeneratedFeed", "Open the Majoor generated feed panel"),
			icon: "pi pi-list",
			function: () => Ww(e)
		},
		{
			id: "mjr.openSettings",
			label: L("command.openSettings", "Open Majoor settings"),
			icon: "pi pi-cog",
			function: () => Ut(e)
		},
		{
			id: "mjr.pickOutputDirectory",
			label: L("command.pickOutputDirectory", "Pick output directory"),
			tooltip: L("tooltip.pickOutputDirectory", "Use the native folder browser to set Majoor's generation output directory"),
			title: L("tooltip.pickOutputDirectory", "Use the native folder browser to set Majoor's generation output directory"),
			description: L("tooltip.pickOutputDirectory", "Use the native folder browser to set Majoor's generation output directory"),
			icon: "pi pi-folder",
			function: () => Kw(e, {
				settingId: "Majoor.Paths.OutputDirectory",
				settingsPathKey: "outputDirectory",
				save: E,
				successMessage: L("toast.outputDirectorySaved", "Output directory saved.")
			})
		},
		{
			id: "mjr.pickIndexDirectory",
			label: L("command.pickIndexDirectory", "Pick index directory"),
			tooltip: L("tooltip.pickIndexDirectory", "Use the native folder browser to set Majoor's index database directory"),
			title: L("tooltip.pickIndexDirectory", "Use the native folder browser to set Majoor's index database directory"),
			description: L("tooltip.pickIndexDirectory", "Use the native folder browser to set Majoor's index database directory"),
			icon: "pi pi-database",
			function: () => Kw(e, {
				settingId: "Majoor.Paths.IndexDirectory",
				settingsPathKey: "indexDirectory",
				save: te,
				successMessage: L("toast.indexDirectorySaved", "Index directory saved."),
				restartRequired: !0
			})
		},
		{
			id: "mjr.openNodeContext",
			label: L("command.openNodeContext", "Show assets from selected node"),
			tooltip: L("tooltip.openNodeContext", "Show the latest indexed assets produced by this node"),
			title: L("tooltip.openNodeContext", "Show the latest indexed assets produced by this node"),
			description: L("tooltip.openNodeContext", "Show the latest indexed assets produced by this node"),
			icon: "pi pi-sitemap",
			function: () => $w(e, t)
		},
		{
			id: "mjr.openNodeInFloatingViewer",
			label: L("command.openNodeInFloatingViewer", "Open node media in floating viewer"),
			tooltip: L("tooltip.openNodeInFloatingViewer", "Open this node's media in the Majoor floating viewer"),
			title: L("tooltip.openNodeInFloatingViewer", "Open this node's media in the Majoor floating viewer"),
			description: L("tooltip.openNodeInFloatingViewer", "Open this node's media in the Majoor floating viewer"),
			icon: "pi pi-window-maximize",
			function: () => {
				Qw(Rw);
			}
		}
	];
}
function tT() {
	return [{
		combo: {
			alt: !0,
			shift: !0,
			key: "a"
		},
		commandId: "mjr.openAssetsManager"
	}, {
		combo: {
			alt: !0,
			shift: !0,
			key: "v"
		},
		commandId: "mjr.toggleFloatingViewer"
	}];
}
function nT() {
	return [{
		path: ["Extensions", "Majoor Assets Manager"],
		commands: [
			"mjr.openAssetsManager",
			"mjr.openFloatingViewer",
			"mjr.openGeneratedFeed",
			"mjr.refreshAssetsGrid",
			"mjr.scanAssets",
			"mjr.openSettings",
			"mjr.pickOutputDirectory",
			"mjr.pickIndexDirectory"
		]
	}];
}
function rT(e, { sidebarTabId: t, triggerStartupScan: n }) {
	return [null, {
		content: "Majoor Assets Manager",
		submenu: { options: [
			{
				content: L("tooltip.openAssetsManager", "Open Majoor Assets Manager"),
				callback: () => Hw(e, t)
			},
			{
				content: L("command.openFloatingViewer", "Open floating viewer"),
				callback: () => {
					try {
						window.dispatchEvent(new Event(V.MFV_OPEN));
					} catch (e) {
						console.debug?.(e);
					}
				}
			},
			{
				content: L("command.openGeneratedFeed", "Open generated feed"),
				callback: () => Ww(e)
			},
			null,
			{
				content: L("command.refreshAssetsGrid", "Refresh assets grid"),
				callback: () => Uw()
			},
			{
				content: L("command.scanAssets", "Scan assets"),
				callback: () => n()
			},
			{
				content: L("command.openSettings", "Open Majoor settings"),
				callback: () => Ut(e)
			}
		] }
	}];
}
function iT() {
	return [
		{
			label: "Majoor Assets Manager",
			icon: "pi pi-folder"
		},
		{
			label: "v2.5.1",
			icon: "pi pi-tag"
		},
		{
			label: "Docs",
			icon: "pi pi-book",
			url: "https://github.com/MajoorWaldi/ComfyUI-Majoor-AssetsManager/blob/main/user_guide.html"
		}
	];
}
function aT(e, t) {
	for (let n of eT(e, t)) fe(e, n);
}
function oT(e) {
	for (let t of tT()) Xe(e, t);
}
function sT(e, { sidebarTabId: t }) {
	Hp({ sidebarTabId: t });
	try {
		jt()?.integration?.hideNativeAssetsTab && xt(!0);
	} catch (e) {
		console.debug?.(e);
	}
	return Ke(e, {
		id: t,
		icon: "pi pi-folder",
		title: L("manager.title"),
		label: L("manager.sidebarLabel"),
		tooltip: L("tooltip.sidebarTab"),
		type: "custom",
		render(e) {
			Wp(), ni({ idleOnly: !0 }).catch(() => null), Cr(e, qC, Fw), setTimeout(() => {
				let e = qp();
				if (e) try {
					window.dispatchEvent(new CustomEvent(V.RELOAD_GRID, { detail: {
						reason: "pending-generated-assets",
						pending: e
					} }));
				} catch (e) {
					console.debug?.(e);
				}
			}, 0);
		},
		destroy(e) {}
	});
}
function cT() {
	try {
		Et();
	} catch {}
	try {
		wr(null, Fw);
	} catch {}
	lT = !1;
	try {
		document.getElementById(uT)?.remove?.();
	} catch {}
}
var lT = !1, uT = "mjr-sidebar-prewarm-host";
function dT() {
	return {
		id: Lw,
		title: L("bottomFeed.title", "Generated Feed"),
		icon: "pi pi-images",
		type: "custom",
		render(e) {
			Cr(e, JC, Iw);
		},
		destroy(e) {}
	};
}
function fT() {
	return [dT()];
}
function pT() {
	try {
		wr(null, Iw);
	} catch {}
}
function mT(e) {
	let t = String(e?.comfyClass || e?.type || e?.constructor?.type || "").trim();
	return t ? /save|load|preview/i.test(t) : !1;
}
function hT(e) {
	return e ? Array.isArray(e) ? e.filter(Boolean) : e instanceof Set ? Array.from(e).filter(Boolean) : e instanceof Map ? Array.from(e.values()).filter(Boolean) : Array.isArray(e?.items) ? e.items.filter(Boolean) : Array.isArray(e?.nodes) ? e.nodes.filter(Boolean) : [e] : [];
}
function gT(e) {
	return Rw = qw(e), Rw ? [
		"mjr.openNodeContext",
		"mjr.openAssetsManager",
		"mjr.openNodeInFloatingViewer"
	] : [];
}
function _T(e, t) {
	return {
		content: e,
		callback: t
	};
}
function vT(e, t, { sidebarTabId: n }) {
	return mT(e) ? [
		_T("View in Assets Manager", () => {
			Zw(t, n, e);
		}),
		_T("Open in Floating Viewer", () => {
			Qw(e);
		}),
		_T("Index Output", () => {
			try {
				Uw(), A(L("toast.rescanningFile", "Rescanning file..."), "info", 1800);
			} catch (e) {
				console.debug?.(e);
			}
		})
	] : [];
}
// ui/features/runtime/entryRuntimeLifecycle.ts
var yT = "__MJR_ENTRY_RUNTIME__";
function bT(e, t) {
	if (e) try {
		e._mjrAssetUpdateReloadTimer &&= (clearTimeout(e._mjrAssetUpdateReloadTimer), null), e._mjrExecutedHandler && e.removeEventListener("executed", e._mjrExecutedHandler), e._mjrAssetAddedHandler && e.removeEventListener("mjr-asset-added", e._mjrAssetAddedHandler), e._mjrAssetUpdatedHandler && e.removeEventListener("mjr-asset-updated", e._mjrAssetUpdatedHandler), e._mjrStructuredEventHandler && e.removeEventListener(V.STRUCTURED_EVENT, e._mjrStructuredEventHandler), e._mjrScanCompleteHandler && e.removeEventListener(V.SCAN_COMPLETE, e._mjrScanCompleteHandler), e._mjrAssetsRemovedHandler && e.removeEventListener(V.ASSETS_REMOVED, e._mjrAssetsRemovedHandler), e._mjrScanProgressHandler && e.removeEventListener(V.SCAN_PROGRESS, e._mjrScanProgressHandler), e._mjrAssetIndexingHandler && e.removeEventListener(V.ASSET_INDEXING, e._mjrAssetIndexingHandler), e._mjrAssetIndexedHandler && e.removeEventListener(V.ASSET_INDEXED, e._mjrAssetIndexedHandler), e._mjrExecutionStartHandler && e.removeEventListener("execution_start", e._mjrExecutionStartHandler), e._mjrExecutionEndHandler && (e.removeEventListener("execution_success", e._mjrExecutionEndHandler), e.removeEventListener("execution_error", e._mjrExecutionEndHandler), e.removeEventListener("execution_interrupted", e._mjrExecutionEndHandler)), e._mjrStacksUpdatedHandler && e.removeEventListener("mjr.stacks.updated", e._mjrStacksUpdatedHandler), e._mjrEnrichmentStatusHandler && e.removeEventListener(V.ENRICHMENT_STATUS, e._mjrEnrichmentStatusHandler), e._mjrDbRestoreStatusHandler && e.removeEventListener(V.DB_RESTORE_STATUS, e._mjrDbRestoreStatusHandler), e._mjrRuntimeStatusHandler && (e.removeEventListener("progress", e._mjrRuntimeStatusHandler), e.removeEventListener("status", e._mjrRuntimeStatusHandler), e.removeEventListener(V.RUNTIME_STATUS, e._mjrRuntimeStatusHandler), e.removeEventListener("execution_cached", e._mjrExecutionCachedHandler));
	} catch (e) {
		t?.(e, "entry.removeApiHandlers");
	}
}
function xT(e, t) {
	try {
		let t = e?.assetsDeletedHandler;
		t && typeof window < "u" && window.removeEventListener(V.ASSETS_DELETED, t);
	} catch (e) {
		t?.(e, "entry.removeRuntimeWindowHandlers");
	}
}
function ST(e, { reportError: t } = {}) {
	if (e && typeof e == "object") {
		try {
			f();
		} catch (e) {
			console.debug?.(e);
		}
		try {
			let t = Array.isArray(e._listenerCleanupFns) ? e._listenerCleanupFns : [];
			for (let e of t) try {
				e?.();
			} catch (e) {
				console.debug?.(e);
			}
			e._listenerCleanupFns = [];
		} catch (e) {
			console.warn("[MJR teardown]", e);
		}
		try {
			let t = Array.isArray(e._cleanupControllers) ? e._cleanupControllers : [];
			for (let e of t) try {
				e?.abort?.();
			} catch (e) {
				console.debug?.(e);
			}
			e._cleanupControllers = [];
		} catch (e) {
			console.warn("[MJR teardown]", e);
		}
		try {
			bT(e.api || null, t), xT(e, t);
		} catch (e) {
			console.warn("[MJR teardown]", e);
		}
	}
}
function CT(e, t, n, r, i = void 0) {
	if (!e || !t?.addEventListener || typeof r != "function") return null;
	let a = i && typeof i == "object" ? { ...i } : i;
	if (typeof AbortController < "u") try {
		let i = new AbortController(), o = a && typeof a == "object" ? {
			...a,
			signal: i.signal
		} : { signal: i.signal };
		return t.addEventListener(n, r, o), e._cleanupControllers = Array.isArray(e._cleanupControllers) ? e._cleanupControllers : [], e._cleanupControllers.push(i), i;
	} catch (e) {
		console.debug?.(e);
	}
	return t.addEventListener(n, r, a), e._listenerCleanupFns = Array.isArray(e._listenerCleanupFns) ? e._listenerCleanupFns : [], e._listenerCleanupFns.push(() => {
		try {
			t.removeEventListener(n, r, a);
		} catch (e) {
			console.debug?.(e);
		}
	}), null;
}
function wT({ cleanupEntryRuntimeFn: e = ST, teardownLiveStreamTracker: t, teardownNodeStream: n, teardownFloatingViewerManager: r, teardownGeneratedFeed: i, teardownAssetsSidebar: a, teardownGlobalRuntime: o, teardownTopBarMfvButton: s, reportError: c }) {
	try {
		if (typeof window < "u") {
			try {
				let t = window[yT];
				e(t, { reportError: c });
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				t?.(window.__MJR_RUNTIME_APP__);
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				n?.(window.__MJR_RUNTIME_APP__);
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				r?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				a?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				i?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				s?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			try {
				o?.();
			} catch (e) {
				console.warn("[MJR teardown]", e);
			}
			window[yT] = {
				api: null,
				assetsDeletedHandler: null,
				_cleanupControllers: [],
				_listenerCleanupFns: []
			}, window.__MJR_RUNTIME_APP__ = null;
		}
	} catch (e) {
		console.warn("[MJR teardown]", e);
	}
}
// ui/entry.ts
var TT = null, ET = null, DT = null;
function OT() {
	return DT ||= import("./chunks/floatingViewerManager-DncHDPVx.mjs").then((e) => e.n), DT;
}
function kT() {
	DT && DT.then((e) => e?.teardownFloatingViewerManager?.()).catch((e) => console.debug?.("[Majoor] MFV teardown skipped", e));
}
var AT = "majoor-assets", jT = "__MJR_EXECUTION_RUNTIME__", MT = "Majoor.AssetsManager", NT = {
	active: null,
	promptId: ""
}, PT = null, FT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, IT = /^[0-9a-f]{20,}$/i;
function LT(...e) {
	for (let t of e) {
		let e = String(t || "").trim();
		if (e) return e;
	}
	return "";
}
function RT(e) {
	let t = String(e || "").trim();
	return FT.test(t) || IT.test(t);
}
function zT(e) {
	return LT(e?.title, e?.properties?.title, e?.properties?.name, e?.properties?.label, e?.name);
}
function BT(e) {
	if (!e || typeof e != "object") return [];
	if (Array.isArray(e.nodes)) return e.nodes.filter(Boolean);
	if (Array.isArray(e._nodes)) return e._nodes.filter(Boolean);
	let t = e._nodes_by_id ?? e.nodes_by_id ?? null;
	return t instanceof Map ? Array.from(t.values()).filter(Boolean) : t && typeof t == "object" ? Object.values(t).filter(Boolean) : [];
}
function VT(e) {
	return BT(e).length > 0;
}
function HT(e) {
	return !e || typeof e != "object" ? !1 : [
		e.subgraph,
		e._subgraph,
		e.subgraph?.graph,
		e.subgraph?.lgraph,
		e.properties?.subgraph,
		e.subgraph_instance,
		e.subgraph_instance?.graph,
		e.inner_graph,
		e.subgraph_graph
	].some(VT) || Array.isArray(e.nodes) && e.nodes.length > 0 && e.nodes !== e.graph?.nodes ? !0 : RT(e.type) && !!zT(e);
}
function UT(e, t) {
	let n = String(e?.type || t || "").trim(), r = zT(e);
	return RT(n) ? r || "Subgraph" : n || r || "Node";
}
function WT() {
	try {
		return typeof window > "u" ? {
			active_prompt_id: null,
			queue_remaining: null,
			progress_node: null,
			progress_value: null,
			progress_max: null,
			cached_nodes: []
		} : (window[jT] && typeof window[jT] == "object" || (window[jT] = {
			active_prompt_id: null,
			queue_remaining: null,
			progress_node: null,
			progress_value: null,
			progress_max: null,
			cached_nodes: []
		}), window[jT]);
	} catch (e) {
		return console.debug?.(e), {};
	}
}
function GT(e = {}) {
	try {
		let t = WT();
		Object.assign(t, e || {}), window.dispatchEvent(new CustomEvent(V.RUNTIME_STATUS, { detail: { ...t } }));
	} catch (e) {
		console.debug?.(e);
	}
}
async function KT({ active: e, promptId: t = "" } = {}) {
	let n = !!e, r = String(t || "").trim();
	if (NT.active !== n || NT.promptId !== r) {
		NT = {
			active: n,
			promptId: r
		};
		try {
			await it(R.RUNTIME_EXECUTION, {
				active: n,
				prompt_id: r || void 0,
				cooldown_ms: Number(B.EXECUTION_IDLE_GRACE_MS) || 6e3
			});
		} catch (e) {
			ct(e, "entry.execution_state_sync");
		}
	}
}
function qT() {
	try {
		return !!String(WT()?.active_prompt_id || "").trim();
	} catch (e) {
		return console.debug?.(e), !1;
	}
}
function JT(e = 1200) {
	try {
		PT && clearTimeout(PT);
	} catch (e) {
		console.debug?.(e);
	}
	PT = setTimeout(() => {
		if (PT = null, qT()) {
			JT(e);
			return;
		}
		let t = ht();
		t && fi(t);
	}, Math.max(250, Number(e) || 0));
}
function YT(e) {
	import("./chunks/LiveStreamTracker-tpplnB6d.mjs").then((t) => {
		TT = t;
		try {
			t.initLiveStreamTracker(e);
		} catch (e) {
			console.warn("[MJR setup] initLiveStreamTracker failed:", e);
		}
	}).catch((e) => console.warn("[MJR setup] LiveStreamTracker load failed:", e)), import("./chunks/NodeStreamController-CgXvXp6z.mjs").then((t) => {
		ET = t;
		try {
			t.initNodeStream({
				app: e,
				onOutput: (e) => {
					OT().then((t) => t?.floatingViewerManager?.feedNodeStream?.(e)).catch((e) => console.debug?.("[NodeStream] MFV output failed", e));
				},
				onStatus: (t, n) => {
					try {
						let r = (e?.graph ?? e?.canvas?.graph ?? null)?.getNodeById?.(Number(t)), i = HT(r), a = zT(r), o = i ? "Subgraph" : UT(r, n);
						OT().then((e) => {
							e?.floatingViewerManager?.setNodeStreamSelection?.(t, o, i ? a || UT(r, n) : a);
						}).catch((e) => console.debug?.("[NodeStream] MFV status failed", e));
					} catch (e) {
						console.debug?.("[NodeStream] onStatus failed", e);
					}
				}
			});
		} catch (e) {
			console.warn("[MJR setup] initNodeStream failed:", e);
		}
	}).catch((e) => console.warn("[MJR setup] NodeStream load failed:", e));
}
async function XT(e, t) {
	let n = await he({
		app: e,
		timeoutMs: 4e3
	}) || Ae(e);
	if (Qe(n || null), !n) {
		console.warn("Majoor API not available, real-time updates disabled");
		return;
	}
	Ht({
		api: n,
		app: e
	}).catch((e) => console.debug?.("[Majoor] MFV progress tracking init failed", e));
	let r = null;
	try {
		r = typeof window < "u" && window.__MJR_ENTRY_RUNTIME__ || null;
	} catch (e) {
		console.debug?.(e);
	}
	bT(r?.api || null, ct), n !== r?.api && bT(n, ct), xT(r, ct), await lm({
		api: n,
		runtime: r,
		executionRuntime: t,
		appRef: Mr,
		liveStreamModule: TT,
		ensureExecutionRuntime: WT,
		emitRuntimeStatus: GT,
		getActiveGridContainer: ht,
		pushGeneratedAsset: ep,
		upsertAsset: bi,
		upsertAssetNow: xi,
		removeAssetsFromGrid: yi,
		getEnrichmentState: Dn,
		setEnrichmentState: vn,
		comfyToast: A,
		t: L,
		reportError: ct,
		registerCleanableListener: CT,
		syncExecutionBackendState: KT
	});
}
var ZT = Sp({
	post: it,
	ENDPOINTS: R,
	reportError: ct,
	extractOutputFiles: Cp,
	ensureExecutionRuntime: WT,
	emitRuntimeStatus: GT,
	refreshGeneratedFeedHosts: Rf,
	getActiveGridContainer: ht
});
le(Mr), Qe(Mr.api), de(Mr);
var QT = {
	name: MT,
	settings: kt(Mr),
	commands: eT(Mr, {
		sidebarTabId: AT,
		triggerStartupScan: ei
	}),
	keybindings: tT(),
	menuCommands: nT(),
	aboutPageBadges: iT(),
	bottomPanelTabs: fT(),
	async setup() {
		wT({
			cleanupEntryRuntimeFn: ST,
			teardownLiveStreamTracker: (e) => TT?.teardownLiveStreamTracker(e),
			teardownNodeStream: (e) => ET?.teardownNodeStream(e),
			teardownFloatingViewerManager: kT,
			teardownGeneratedFeed: pT,
			teardownAssetsSidebar: cT,
			teardownGlobalRuntime: Vw,
			teardownTopBarMfvButton: Mw,
			reportError: ct
		}), le(Mr);
		let e = await Ue({ timeoutMs: 12e3 }) || Mr;
		le(e), zm(e);
		try {
			typeof window < "u" && (window.__MJR_RUNTIME_APP__ = e);
		} catch (e) {
			console.debug?.(e);
		}
		ii(), oi({ enabled: !0 }), Bw(), YT(e), St(e, () => {
			let e = ht();
			e && (B.DEFER_GRID_FETCH_DURING_EXECUTION && qT() ? JT() : fi(e));
		}), aT(e, {
			sidebarTabId: AT,
			triggerStartupScan: ei
		}), oT(e), XT(e, ZT).catch((e) => ct(e, "entry.api_setup")), sT(e, { sidebarTabId: AT }) ? ft("[Majoor] Sidebar tab registered (Vue)") : console.warn("Majoor Assets Manager: extensionManager.registerSidebarTab is unavailable"), um({ resolveNodeStreamModule: async () => (ET ||= await import("./chunks/NodeStreamController-CgXvXp6z.mjs"), ET) });
	},
	onNodeOutputsUpdated(e) {
		try {
			ZT.handleNodeOutputsUpdated(e);
		} catch (e) {
			console.debug?.("[Majoor] onNodeOutputsUpdated error", e);
		}
	},
	getNodeMenuItems(e) {
		return vT(e, Mr, { sidebarTabId: AT });
	},
	getCanvasMenuItems(e) {
		return rT(Mr, {
			sidebarTabId: AT,
			triggerStartupScan: ei
		});
	},
	getSelectionToolboxCommands(e) {
		return gT(e);
	}
};
try {
	Mr.registerExtension(QT);
} catch (e) {
	console.warn("[Majoor] registerExtension() threw (extension already registered) - re-running setup() directly", e), QT.setup().catch((e) => ct(e, "entry.setup_after_duplicate_registration"));
}
