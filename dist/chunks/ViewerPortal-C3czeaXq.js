import { Gt as e, P as t, Xn as n, an as r, ar as i, d as a, dr as o, l as s, o as c, w as l } from "./client-Bh3d_v6Q.js";
import { a as u, i as d, m as f, r as p, s as ee } from "./floatingViewerManager-DOxcI5-u.js";
import { i as m, r as h, t as g } from "./events-CKNQKBLk.js";
import { G as _, H as v, U as y, V as te, W as ne, a as re, i as ie, n as b, r as ae, t as oe } from "./TagsEditor--XbWLJ6j.js";
import { $ as x, A as S, B as se, C, D as w, E as T, H as E, J as ce, K as D, M as O, O as k, P as A, Q as j, S as M, T as N, U as P, V as le, W as F, X as I, Y as L, b as ue, gt as R, ht as z, j as B, k as V, lt as de, mt as H, ot as fe, pt as U, q as pe, rt as me, st as W, w as he, z as G } from "./mjr-primevue-DzKZkDgl.js";
import { C as K, _ as q, a as ge, b as _e, c as J, d as Y, f as ve, g as ye, h as be, i as xe, l as Se, m as Ce, n as we, o as Te, p as Ee, r as De, s as Oe, t as ke, u as Ae, v as X, x as je, y as Me } from "./genInfo-CMWaQ-dL.js";
//#endregion
//#region ui/vue/components/viewer/FloatingViewerHost.vue
var Z = /* @__PURE__ */ A({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = W(null), n = null;
		return E(() => {
			n = u(t.value);
		}), P(() => {
			n?.(), n = null;
		}), (e, n) => (F(), V("div", {
			ref_key: "hostRef",
			ref: t,
			class: "mjr-viewer-runtime-host mjr-viewer-runtime-host--floating",
			style: {
				position: "fixed",
				inset: "0",
				"pointer-events": "none",
				overflow: "visible"
			}
		}, null, 512));
	}
}), Ne = null, Pe = null;
function Fe(e, t, n) {
	let r = e || document.createElement("canvas");
	return r.width !== t && (r.width = t), r.height !== n && (r.height = n), {
		c: r,
		ctx: r.getContext("2d", { willReadFrequently: !0 })
	};
}
function Q(e) {
	return e ? e instanceof HTMLVideoElement ? {
		w: e.videoWidth || 0,
		h: e.videoHeight || 0
	} : e instanceof HTMLImageElement ? {
		w: e.naturalWidth || 0,
		h: e.naturalHeight || 0
	} : {
		w: e.width || 0,
		h: e.height || 0
	} : {
		w: 0,
		h: 0
	};
}
function $(e) {
	return e ? e instanceof HTMLVideoElement ? e.readyState >= 2 && e.videoWidth > 0 : e instanceof HTMLImageElement ? e.complete && e.naturalWidth > 0 : e.width > 0 : !1;
}
function Ie(e, t = 256) {
	if (!$(e)) return null;
	let { w: n, h: r } = Q(e), i = je(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = Fe(Ne, i.w, i.h);
		return Ne = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function Le(e, t, n) {
	if (!$(e)) return null;
	let { w: r, h: i } = Q(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = Fe(Pe, 1, 1);
		if (Pe = t, !n) return null;
		n.clearRect(0, 0, 1, 1), n.drawImage(e, a, o, 1, 1, 0, 0, 1, 1);
		let r = n.getImageData(0, 0, 1, 1).data;
		return [
			r[0],
			r[1],
			r[2],
			r[3]
		];
	} catch {
		return null;
	}
}
function Re(e, t, n, r, i) {
	if (!$(t)) return !1;
	let a = e.getContext("2d");
	if (!a) return !1;
	let o = e.width / Math.max(1, i);
	try {
		return a.imageSmoothingEnabled = !1, a.fillStyle = "#111", a.fillRect(0, 0, e.width, e.height), a.drawImage(t, Math.floor(n - o / 2), Math.floor(r - o / 2), Math.ceil(o), Math.ceil(o), 0, 0, e.width, e.height), !0;
	} catch {
		return !1;
	}
}
async function ze(e) {
	if (!$(e)) return null;
	let { w: t, h: n } = Q(e), r = document.createElement("canvas");
	r.width = t, r.height = n;
	try {
		return r.getContext("2d")?.drawImage(e, 0, 0), await new Promise((e) => r.toBlob(e, "image/png"));
	} catch {
		return null;
	}
}
//#endregion
//#region ui/vue/components/viewer/studio/StudioFxDefs.vue?vue&type=script&setup=true&lang.ts
var Be = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, Ve = ["id"], He = ["href"], Ue = ["in"], We = ["slope"], Ge = ["slope"], Ke = ["slope"], qe = {
	in: "mjrExposed",
	result: "mjrGamma"
}, Je = ["exponent"], Ye = ["exponent"], Xe = ["exponent"], Ze = ["values"], Qe = /* @__PURE__ */ A({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let t = e, n = N(() => Se(t.channel)), r = N(() => be(t.exposure)), i = N(() => q(t.gamma));
		return (t, a) => (F(), V("svg", Be, [T("defs", null, [T("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (F(), V(C, { key: 0 }, [T("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, He), a[0] ||= S("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : k("", !0),
			T("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				T("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, We),
				T("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, Ge),
				T("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke)
			], 8, Ue),
			T("feComponentTransfer", qe, [
				T("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Je),
				T("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ye),
				T("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Xe)
			]),
			n.value ? (F(), V("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, Ze)) : k("", !0)
		], 8, Ve)])]));
	}
}), $e = ["viewBox"], et = ["d", "fill"], tt = [
	"x",
	"y",
	"width",
	"height"
], nt = [
	"x1",
	"y1",
	"x2",
	"y2"
], rt = [
	"x",
	"y",
	"width",
	"height"
], it = /* @__PURE__ */ A({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = N(() => X(t.width, t.height, t.grid)), r = N(() => J(t.width, t.height, t.aspect)), i = N(() => {
			let e = r.value;
			if (!e) return "";
			let { width: n, height: i } = t;
			return `M0 0H${n}V${i}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), a = N(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!r.value));
		return (t, o) => a.value ? (F(), V("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			i.value ? (F(), V("path", {
				key: 0,
				d: i.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, et)) : k("", !0),
			r.value ? (F(), V("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, tt)) : k("", !0),
			(F(!0), V(C, null, D(n.value.lines, (e, t) => (F(), V("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt))), 128)),
			(F(!0), V(C, null, D(n.value.rects, (e, t) => (F(), V("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt))), 128))
		], 8, $e)) : k("", !0);
	}
}), at = ["src", "alt"], ot = ["src"], st = ["src"], ct = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, lt = { class: "is-sep" }, ut = {
	key: 1,
	class: "mjr-studio-stage__error"
}, dt = .05, ft = 32, pt = 16, mt = /* @__PURE__ */ A({
	__name: "StudioImageStage",
	props: {
		src: {},
		alt: { default: "" },
		checker: {
			type: Boolean,
			default: !1
		},
		mediaFilter: { default: "" },
		compareSrc: { default: null },
		compare: { default: "off" },
		wipe: { default: 50 }
	},
	emits: [
		"zoom",
		"loaded",
		"update:wipe",
		"dismiss"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = W(null), o = W(null), s = W(null), c = W({
			w: 0,
			h: 0
		}), l = W(1), u = W({
			x: 0,
			y: 0
		}), d = W(!0), f = W(!1), p = W(!1), ee = W(!1), m = null, h = null, g = N(() => !!r.compareSrc && r.compare !== "off"), _ = N(() => g.value && r.compare === "side"), v = N(() => g.value && (r.compare === "wipe" || r.compare === "wipeV")), y = N(() => g.value ? Ae(r.compare) : null), te = N(() => g.value && r.compare !== "subtract");
		function ne() {
			return _.value ? c.value.w * 2 + pt : c.value.w;
		}
		function re() {
			let e = a.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function ie() {
			let { w: e, h: t } = re();
			return !c.value.w || !c.value.h || !e || !t ? 1 : Math.min(e / ne(), t / c.value.h);
		}
		function b() {
			d.value = !0, l.value = ie(), u.value = {
				x: _.value ? -((c.value.w + pt) / 2) * l.value : 0,
				y: 0
			}, i("zoom", l.value);
		}
		function ae(e, t) {
			let n = Math.max(dt, Math.min(ft, e)), { w: r, h: a } = re(), o = t ? t.x - r / 2 : 0, s = t ? t.y - a / 2 : 0, c = n / l.value;
			u.value = {
				x: o - (o - u.value.x) * c,
				y: s - (s - u.value.y) * c
			}, l.value = n, d.value = !1, i("zoom", l.value);
		}
		function oe(e) {
			ae(l.value * e);
		}
		function S() {
			ae(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function se() {
			d.value ? S() : b();
		}
		function C(e) {
			e.preventDefault();
			let t = a.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			ae(l.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function w(e) {
			e.button === 0 && (m = {
				x: e.clientX,
				y: e.clientY,
				ox: u.value.x,
				oy: u.value.y,
				id: e.pointerId,
				t: Date.now()
			}, p.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function ce(e) {
			m && (u.value = {
				x: m.ox + e.clientX - m.x,
				y: m.oy + e.clientY - m.y
			}, Math.abs(e.clientX - m.x) + Math.abs(e.clientY - m.y) > 2 && (d.value = !1));
		}
		function D(e) {
			let t = m;
			t && e.currentTarget?.releasePointerCapture?.(t.id), m = null, p.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === a.value && i("dismiss");
		}
		function O(e) {
			let t = o.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = r.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			i("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function A(e) {
			ee.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), O(e);
		}
		function j(e) {
			ee.value && O(e);
		}
		function P() {
			ee.value = !1;
		}
		function L(e) {
			let t = e.target;
			c.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, f.value = !1, i("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), b();
		}
		let B = N(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), de = N(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), fe = N(() => {
			if (y.value) return { mixBlendMode: y.value };
			if (v.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), U = N(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return I(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), I(_, () => {
			d.value && b();
		}), E(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && b();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), le(() => h?.disconnect()), t({
			zoomBy: oe,
			fit: b,
			actualSize: S,
			toggleFitActual: se,
			getSource: () => s.value && !f.value ? s.value : null,
			getBox: () => o.value,
			naturalSize: () => ({ ...c.value })
		}), (t, n) => (F(), V("div", {
			ref_key: "stage",
			ref: a,
			class: H(["mjr-studio-stage", {
				"is-checker": e.checker,
				"is-dragging": p.value
			}]),
			onWheel: C,
			onPointerdown: w,
			onPointermove: ce,
			onPointerup: D,
			onPointercancel: D,
			onDblclick: se
		}, [
			x(T("div", {
				class: "mjr-studio-stage__box",
				style: z(B.value)
			}, [
				T("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: z(de.value)
				}, [(F(), V("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: L,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, at)), te.value && !_.value ? (F(), V("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: z(fe.value)
				}, null, 12, ot)) : k("", !0)], 4),
				pe(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				v.value ? (F(), V("div", {
					key: 0,
					class: H(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: z(U.value),
					onPointerdown: M(A, ["stop"]),
					onPointermove: j,
					onPointerup: P,
					onPointercancel: P,
					onDblclick: n[1] ||= M((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [T("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : k("", !0),
				te.value && _.value ? (F(), V("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: z({
						left: `calc(100% + ${pt}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(F(), V("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, st))], 4)) : k("", !0)
			], 4), [[ue, !f.value]]),
			g.value ? (F(), V("div", ct, [
				n[3] ||= T("span", null, "A", -1),
				T("span", lt, R(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= T("span", null, "B", -1)
			])) : k("", !0),
			f.value ? (F(), V("div", ut, [n[5] ||= T("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), T("span", null, R(e.alt), 1)])) : k("", !0)
		], 34));
	}
}), ht = /* @__PURE__ */ A({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = W(null), r = null;
		function i() {
			try {
				r?.querySelectorAll?.("canvas").forEach((e) => {
					e?._mjrProc?.destroy?.(), e._mjrProc = null;
				});
			} catch (e) {
				console.debug?.(e);
			}
			r?.remove(), r = null;
		}
		return E(() => {
			if (n.value && t.src) try {
				r = K(t.asset, t.src, {
					hostClassName: "mjr-model3d-host mjr-studio-model3d__host",
					canvasClassName: "mjr-model3d-render-canvas mjr-studio-model3d__canvas",
					hintText: "Rotate: left drag  Pan: right drag  Zoom: wheel or middle drag",
					disableViewerTransform: !0
				}), r && n.value.appendChild(r);
			} catch (e) {
				console.debug?.(e);
			}
		}), le(i), (e, t) => (F(), V("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= M(() => {}, ["stop"]),
			onPointerdown: t[1] ||= M(() => {}, ["stop"]),
			onContextmenu: t[2] ||= M(() => {}, ["prevent"])
		}, null, 544));
	}
}), gt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, _t = ["width", "height"], vt = { class: "is-dim" }, yt = { class: "is-dim" }, bt = /* @__PURE__ */ A({
	__name: "StudioProbe",
	props: {
		getSource: { type: Function },
		getBox: { type: Function },
		probe: { type: Boolean },
		loupe: { type: Boolean },
		loupeSize: {},
		loupeZoom: {},
		mediaFilter: {}
	},
	setup(e) {
		let t = e, n = W(null), r = W(null), i = de(null), a = 0, o = null;
		function s() {
			a = 0;
			let e = o;
			o = null;
			let s = t.getBox(), c = t.getSource();
			if (!e || !s || !c) return;
			let l = s.getBoundingClientRect();
			if (!(e.clientX >= l.left && e.clientX <= l.right && e.clientY >= l.top && e.clientY <= l.bottom) || l.width <= 0 || l.height <= 0) {
				r.value = null, i.value = null;
				return;
			}
			let { w: u, h: d } = Q(c), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Re(n.value, c, f, p, t.loupeZoom), t.probe) {
				let e = Le(c, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					...ye(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function c(e) {
			o = e, a ||= requestAnimationFrame(s);
		}
		return E(() => window.addEventListener("pointermove", c, { passive: !0 })), le(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (F(), V("div", gt, [e.loupe ? (F(), V("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: z({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + 18}px`,
				width: `${e.loupeSize}px`,
				height: `${e.loupeSize}px`
			})
		}, [T("canvas", {
			ref_key: "loupeCanvas",
			ref: n,
			width: e.loupeSize,
			height: e.loupeSize,
			style: z(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, _t), a[0] ||= T("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : k("", !0), e.probe && i.value ? (F(), V("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: z({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			T("span", {
				class: "mjr-studio-probe__swatch",
				style: z({ background: i.value.hex })
			}, null, 4),
			T("span", null, R(i.value.hex), 1),
			T("span", vt, R(i.value.rgb), 1),
			T("span", yt, "L " + R(i.value.luma) + " · " + R(i.value.x) + "," + R(i.value.y), 1)
		], 4)) : k("", !0)])) : k("", !0);
	}
}), xt = {
	class: "mjr-studio-scopes",
	"aria-label": "Scopes"
}, St = {
	key: 0,
	class: "mjr-studio-scopes__panel"
}, Ct = { class: "mjr-studio-scopes__label" }, wt = {
	key: 1,
	class: "mjr-studio-scopes__panel"
}, Tt = { class: "mjr-studio-scopes__label" }, Et = /* @__PURE__ */ A({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = W(null), i = W(null);
		function a(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let i = Y(e);
			r.clearRect(0, 0, t.width, t.height), r.globalCompositeOperation = "lighter";
			let a = (e, n) => {
				r.fillStyle = n;
				for (let n = 0; n < 256; n++) {
					let a = Math.min(1, e[n] / i.max) * t.height;
					r.fillRect(n / 256 * t.width, t.height - a, t.width / 256 + .5, a);
				}
			};
			a(i.r, "rgba(255,70,70,0.75)"), a(i.g, "rgba(70,255,90,0.75)"), a(i.b, "rgba(80,140,255,0.75)"), r.globalCompositeOperation = "source-over", r.strokeStyle = "rgba(255,255,255,0.85)", r.beginPath();
			for (let e = 0; e < 256; e++) {
				let n = t.height - Math.min(1, i.l[e] / i.max) * t.height;
				e === 0 ? r.moveTo(0, n) : r.lineTo(e / 255 * t.width, n);
			}
			r.stroke();
		}
		function o(e, t, n) {
			let r = i.value, a = r?.getContext("2d");
			if (!r || !a) return;
			let o = ve(e, t, n, 256), s = a.createImageData(o.columns, 256);
			for (let e = 0; e < o.columns; e++) for (let t = 0; t < 256; t++) {
				let n = o.bins[e * 256 + t];
				if (!n) continue;
				let r = Math.min(255, 40 + n / o.max * 1200), i = ((255 - t) * o.columns + e) * 4;
				s.data[i] = 120, s.data[i + 1] = 255, s.data[i + 2] = 150, s.data[i + 3] = r;
			}
			r.width = o.columns, r.height = 256, a.putImageData(s, 0, 0);
		}
		function s() {
			if (t.mode === "off") return;
			let e = Ie(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && a(e.data), (t.mode === "wave" || t.mode === "both") && o(e.data, e.width, e.height));
		}
		return I(() => [t.tick, t.mode], () => requestAnimationFrame(s)), E(s), (t, a) => (F(), V("div", xt, [e.mode === "hist" || e.mode === "both" ? (F(), V("div", St, [T("span", Ct, R(U(r)("viewer.studio.histogram", "Histogram")), 1), T("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : k("", !0), e.mode === "wave" || e.mode === "both" ? (F(), V("div", wt, [T("span", Tt, R(U(r)("viewer.studio.waveform", "Waveform")), 1), T("canvas", {
			ref_key: "wave",
			ref: i,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : k("", !0)]));
	}
}), Dt = ["title"], Ot = { class: "mjr-studio-slider__head" }, kt = { class: "mjr-studio-slider__value" }, At = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], jt = /* @__PURE__ */ A({
	__name: "StudioSlider",
	props: /*@__PURE__*/ G({
		label: {},
		min: {},
		max: {},
		step: { default: .01 },
		defaultValue: { default: void 0 },
		format: {
			type: Function,
			default: void 0
		}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = L(e, "modelValue"), r = W(null), i = W(!1), a = N(() => (n.value - t.min) / (t.max - t.min) * 100), o = N(() => t.format ? t.format(n.value) : String(n.value));
		function s(e) {
			let n = Math.round((e - t.min) / t.step) * t.step + t.min;
			return Number(Math.max(t.min, Math.min(t.max, n)).toFixed(4));
		}
		function c(e) {
			let i = r.value?.getBoundingClientRect();
			if (!i || i.width <= 0) return;
			let a = Math.max(0, Math.min(1, (e.clientX - i.left) / i.width));
			n.value = s(t.min + a * (t.max - t.min));
		}
		function l(e) {
			i.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), c(e);
		}
		function u(e) {
			i.value && c(e);
		}
		function d() {
			i.value = !1;
		}
		function f(e) {
			let r = e.shiftKey ? 10 : 1;
			if (e.key === "ArrowLeft" || e.key === "ArrowDown") n.value = s(n.value - t.step * r);
			else if (e.key === "ArrowRight" || e.key === "ArrowUp") n.value = s(n.value + t.step * r);
			else return;
			e.preventDefault(), e.stopPropagation();
		}
		function p() {
			t.defaultValue != null && (n.value = t.defaultValue);
		}
		return (t, i) => (F(), V("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: p
		}, [T("div", Ot, [T("span", null, R(e.label), 1), T("span", kt, R(o.value), 1)]), T("div", {
			ref_key: "track",
			ref: r,
			class: "mjr-studio-slider__track",
			role: "slider",
			tabindex: "0",
			"aria-label": e.label,
			"aria-valuemin": e.min,
			"aria-valuemax": e.max,
			"aria-valuenow": n.value,
			onPointerdown: l,
			onPointermove: u,
			onPointerup: d,
			onPointercancel: d,
			onKeydown: f
		}, [T("div", {
			class: "mjr-studio-slider__fill",
			style: z({ width: `${a.value}%` })
		}, null, 4), T("div", {
			class: "mjr-studio-slider__knob",
			style: z({ left: `${a.value}%` })
		}, null, 4)], 40, At)], 40, Dt));
	}
}), Mt = ["aria-label"], Nt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Pt = { class: "mjr-studio-rail__title" }, Ft = { class: "mjr-studio-seg" }, It = { class: "mjr-studio-rail__title" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-seg" }, zt = { class: "mjr-studio-rail__title" }, Bt = { class: "mjr-studio-seg is-wrap" }, Vt = { class: "mjr-studio-rail__title" }, Ht = { class: "mjr-studio-seg is-wrap" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__title" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-seg is-wrap" }, Jt = { class: "mjr-studio-rail__b" }, Yt = ["title"], Xt = { class: "mjr-studio-seg" }, Zt = /* @__PURE__ */ A({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ G({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ G([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let i = L(e, "tools"), a = e, o = n, s = W(null), c = W(0), l = W(null), u = [
			{
				value: "rgb",
				label: "RGB"
			},
			{
				value: "r",
				label: "R"
			},
			{
				value: "g",
				label: "G"
			},
			{
				value: "b",
				label: "B"
			},
			{
				value: "a",
				label: "A"
			},
			{
				value: "l",
				label: "Luma"
			}
		], d = [
			{
				value: "off",
				label: "Off"
			},
			{
				value: "hist",
				label: "Histogram"
			},
			{
				value: "wave",
				label: "Waveform"
			},
			{
				value: "both",
				label: "Both"
			}
		], f = [
			{
				value: "off",
				label: "Off"
			},
			{
				value: "thirds",
				label: "Thirds"
			},
			{
				value: "golden",
				label: "Golden"
			},
			{
				value: "center",
				label: "Center"
			},
			{
				value: "safe",
				label: "Safe areas"
			}
		], p = [
			{
				value: "off",
				label: "Off"
			},
			{
				value: "16:9",
				label: "16:9"
			},
			{
				value: "9:16",
				label: "9:16"
			},
			{
				value: "1:1",
				label: "1:1"
			},
			{
				value: "4:3",
				label: "4:3"
			},
			{
				value: "2.39",
				label: "2.39"
			}
		], ee = N(() => Oe.filter((e) => !(a.isVideo && e.imageOnly))), m = N(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
		function h(e, t) {
			if (s.value === e) {
				s.value = null;
				return;
			}
			let n = t.currentTarget, r = l.value?.getBoundingClientRect().top ?? 0;
			c.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), s.value = e;
		}
		function g() {
			let e = Ce();
			i.value.exposure = e.exposure, i.value.gamma = e.gamma;
		}
		function _() {
			let e = Ce();
			Object.assign(i.value, {
				...e,
				loupeSize: i.value.loupeSize,
				loupeZoom: i.value.loupeZoom
			}), s.value = null;
		}
		function v(e) {
			i.value.compare = i.value.compare === e ? "off" : e;
		}
		function y(e) {
			s.value && (l.value?.contains(e.target) || (s.value = null));
		}
		E(() => {
			document.addEventListener("pointerdown", y, !0);
		}), le(() => {
			document.removeEventListener("pointerdown", y, !0);
		});
		let te = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, ne = (e) => e.toFixed(2), re = (e) => `${Math.round(e * 100)}%`, ie = (e) => `${e}×`, b = (e) => `${e}px`;
		function ae() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return t({ closePanel: ae }), (t, n) => {
			let a = ce("MButton");
			return F(), V("div", {
				ref_key: "rail",
				ref: l,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= M(() => {}, ["stop"]),
				onWheel: n[25] ||= M(() => {}, ["stop"]),
				onDblclick: n[26] ||= M(() => {}, ["stop"])
			}, [T("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": U(r)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (F(), V(C, { key: 0 }, [
					O(a, {
						type: "button",
						class: H(["mjr-studio-rail__btn", {
							"is-on": i.value.channel !== "rgb",
							"is-open": s.value === "channels"
						}]),
						title: U(r)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => h("channels", e)
					}, {
						default: j(() => [n[27] ||= T("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), i.value.channel === "rgb" ? k("", !0) : (F(), V("span", Nt, R(i.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					O(a, {
						type: "button",
						class: H(["mjr-studio-rail__btn", {
							"is-on": m.value,
							"is-open": s.value === "exposure"
						}]),
						title: U(r)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: n[1] ||= (e) => h("exposure", e)
					}, {
						default: j(() => [...n[28] ||= [T("i", {
							class: "pi pi-bolt",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					O(a, {
						type: "button",
						class: H(["mjr-studio-rail__btn", {
							"is-on": i.value.zebra,
							"is-open": s.value === "zebra"
						}]),
						title: U(r)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: n[2] ||= (e) => h("zebra", e)
					}, {
						default: j(() => [...n[29] ||= [T("i", {
							class: "pi pi-exclamation-triangle",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					O(a, {
						type: "button",
						class: H(["mjr-studio-rail__btn", {
							"is-on": i.value.scopes !== "off",
							"is-open": s.value === "scopes"
						}]),
						title: U(r)("viewer.studio.scopes", "Scopes (S)"),
						onClick: n[3] ||= (e) => h("scopes", e)
					}, {
						default: j(() => [...n[30] ||= [T("i", {
							class: "pi pi-chart-bar",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					n[31] ||= T("span", { class: "mjr-studio-rail__sep" }, null, -1)
				], 64)) : k("", !0),
				O(a, {
					type: "button",
					class: H(["mjr-studio-rail__btn", {
						"is-on": i.value.grid !== "off",
						"is-open": s.value === "grid"
					}]),
					title: U(r)("viewer.studio.grid", "Guides (G)"),
					onClick: n[4] ||= (e) => h("grid", e)
				}, {
					default: j(() => [...n[32] ||= [T("i", {
						class: "pi pi-th-large",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				O(a, {
					type: "button",
					class: H(["mjr-studio-rail__btn", {
						"is-on": i.value.aspect !== "off",
						"is-open": s.value === "aspect"
					}]),
					title: U(r)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => h("aspect", e)
				}, {
					default: j(() => [...n[33] ||= [T("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (F(), V(C, { key: 1 }, [
					n[36] ||= T("span", { class: "mjr-studio-rail__sep" }, null, -1),
					O(a, {
						type: "button",
						class: H(["mjr-studio-rail__btn", { "is-on": i.value.probe }]),
						title: U(r)("viewer.studio.probe", "Pixel probe (P)"),
						onClick: n[6] ||= (e) => i.value.probe = !i.value.probe
					}, {
						default: j(() => [...n[34] ||= [T("i", {
							class: "pi pi-map-marker",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					O(a, {
						type: "button",
						class: H(["mjr-studio-rail__btn", {
							"is-on": i.value.loupe,
							"is-open": s.value === "loupe"
						}]),
						title: U(r)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: n[7] ||= (e) => i.value.loupe = !i.value.loupe,
						onContextmenu: n[8] ||= M((e) => h("loupe", e), ["prevent"])
					}, {
						default: j(() => [...n[35] ||= [T("i", {
							class: "pi pi-search-plus",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"])
				], 64)) : k("", !0),
				e.canCompare ? (F(), V(C, { key: 2 }, [n[38] ||= T("span", { class: "mjr-studio-rail__sep" }, null, -1), O(a, {
					type: "button",
					class: H(["mjr-studio-rail__btn", {
						"is-on": i.value.compare !== "off",
						"is-open": s.value === "compare"
					}]),
					title: U(r)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: n[9] ||= (e) => h("compare", e)
				}, {
					default: j(() => [...n[37] ||= [T("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"])], 64)) : k("", !0),
				n[41] ||= T("span", { class: "mjr-studio-rail__sep" }, null, -1),
				e.canAnalyse ? (F(), w(a, {
					key: 3,
					type: "button",
					class: "mjr-studio-rail__btn",
					title: U(r)("viewer.studio.copy", "Copy image / frame to clipboard"),
					onClick: n[10] ||= (e) => o("copy")
				}, {
					default: j(() => [...n[39] ||= [T("i", {
						class: "pi pi-copy",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])) : k("", !0),
				O(a, {
					type: "button",
					class: "mjr-studio-rail__btn",
					title: U(r)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: _
				}, {
					default: j(() => [...n[40] ||= [T("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Mt), s.value ? (F(), V("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: z({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (F(), V(C, { key: 0 }, [T("div", Pt, R(U(r)("viewer.studio.channels", "Channels")), 1), T("div", Ft, [(F(), V(C, null, D(u, (e) => O(a, {
				key: e.value,
				type: "button",
				class: H({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: j(() => [B(R(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (F(), V(C, { key: 1 }, [
				T("div", It, R(U(r)("viewer.studio.exposure", "Exposure / gamma")), 1),
				O(jt, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => i.value.exposure = e,
					label: U(r)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: te
				}, null, 8, ["modelValue", "label"]),
				O(jt, {
					modelValue: i.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => i.value.gamma = e,
					label: U(r)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: ne
				}, null, 8, ["modelValue", "label"]),
				O(a, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: g
				}, {
					default: j(() => [B(R(U(r)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (F(), V(C, { key: 2 }, [
				T("div", Lt, R(U(r)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				T("div", Rt, [O(a, {
					type: "button",
					class: H({ "is-on": !i.value.zebra }),
					onClick: n[13] ||= (e) => i.value.zebra = !1
				}, {
					default: j(() => [...n[42] ||= [B("Off", -1)]]),
					_: 1
				}, 8, ["class"]), O(a, {
					type: "button",
					class: H({ "is-on": i.value.zebra }),
					onClick: n[14] ||= (e) => i.value.zebra = !0
				}, {
					default: j(() => [...n[43] ||= [B("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				O(jt, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => i.value.zebraThreshold = e,
					label: U(r)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: re
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (F(), V(C, { key: 3 }, [T("div", zt, R(U(r)("viewer.studio.scopes", "Scopes (S)")), 1), T("div", Bt, [(F(), V(C, null, D(d, (e) => O(a, {
				key: e.value,
				type: "button",
				class: H({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: j(() => [B(R(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (F(), V(C, { key: 4 }, [T("div", Vt, R(U(r)("viewer.studio.grid", "Guides (G)")), 1), T("div", Ht, [(F(), V(C, null, D(f, (e) => O(a, {
				key: e.value,
				type: "button",
				class: H({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: j(() => [B(R(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (F(), V(C, { key: 5 }, [
				T("div", Ut, R(U(r)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				T("div", Wt, [(F(), V(C, null, D(p, (e) => O(a, {
					key: e.value,
					type: "button",
					class: H({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: j(() => [B(R(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				O(jt, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => i.value.maskOpacity = e,
					label: U(r)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: re
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (F(), V(C, { key: 6 }, [
				T("div", Gt, R(U(r)("viewer.studio.loupeTitle", "Loupe")), 1),
				O(jt, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => i.value.loupeZoom = e,
					label: U(r)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ie
				}, null, 8, ["modelValue", "label"]),
				O(jt, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => i.value.loupeSize = e,
					label: U(r)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: b
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (F(), V(C, { key: 7 }, [
				T("div", Kt, R(U(r)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				T("div", qt, [(F(!0), V(C, null, D(ee.value, (e) => (F(), w(a, {
					key: e.value,
					type: "button",
					class: H({ "is-on": i.value.compare === e.value }),
					onClick: (t) => v(e.value)
				}, {
					default: j(() => [B(R(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				T("div", Jt, [
					n[46] ||= T("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					O(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: U(r)("viewer.studio.prevB", "Previous B"),
						onClick: n[19] ||= (e) => o("cycle-b", -1)
					}, {
						default: j(() => [...n[44] ||= [T("i", {
							class: "pi pi-chevron-left",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"]),
					T("span", {
						class: "mjr-studio-rail__b-name",
						title: e.compareName
					}, R(e.compareName || "—"), 9, Yt),
					O(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: U(r)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => o("cycle-b", 1)
					}, {
						default: j(() => [...n[45] ||= [T("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				T("div", Xt, [O(a, {
					type: "button",
					title: U(r)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => o("pin-b")
				}, {
					default: j(() => [n[47] ||= T("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), B(" " + R(U(r)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), O(a, {
					type: "button",
					title: U(r)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => o("swap")
				}, {
					default: j(() => [n[48] ||= T("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), B(" " + R(U(r)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (F(), w(jt, {
					key: 0,
					modelValue: i.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => i.value.wipe = e,
					label: U(r)("viewer.studio.wipe", "Wipe"),
					min: 0,
					max: 100,
					step: 1,
					"default-value": 50,
					format: (e) => `${e}%`
				}, null, 8, [
					"modelValue",
					"label",
					"format"
				])) : k("", !0)
			], 64)) : k("", !0)], 4)) : k("", !0)], 544);
		};
	}
}), Qt = /* @__PURE__ */ A({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = W(null), r = 0;
		function i() {
			let e = n.value, i = Ie(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = Ee(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return I(() => [t.tick, t.threshold], i), E(i), (e, t) => (F(), V("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "mjr-studio-zebra",
			"aria-hidden": "true"
		}, null, 512));
	}
}), $t = ["aria-label"], en = { class: "mjr-studio__header" }, tn = { class: "mjr-studio__nav" }, nn = { class: "mjr-studio__counter" }, rn = { class: "mjr-studio__title" }, an = ["title"], on = { class: "mjr-studio__summary" }, sn = { class: "mjr-studio__actions" }, cn = ["title"], ln = { class: "mjr-studio__body" }, un = {
	key: 4,
	class: "mjr-studio__unsupported"
}, dn = { class: "mjr-studio__review" }, fn = { class: "mjr-studio__review-row" }, pn = { class: "mjr-studio__label" }, mn = {
	class: "mjr-studio__tabs",
	role: "tablist"
}, hn = { class: "mjr-studio__tab-body" }, gn = ["aria-label"], _n = ["src"], vn = {
	key: 1,
	class: "pi pi-file",
	"aria-hidden": "true"
}, yn = {
	key: 2,
	class: "pi pi-play mjr-studio__thumb-badge",
	"aria-hidden": "true"
}, bn = /* @__PURE__ */ A({
	__name: "StudioViewer",
	setup(u) {
		let d = W(null), p = W(null), h = W(null), y = W(null), x = W(!0), S = W(!1), E = N(() => S.value ? r("viewer.studio.restoreInspector", "Restore Generation info (Shift+Tab)") : r("viewer.studio.expandInspector", "Expand Generation info (Shift+Tab)"));
		function A() {
			S.value = !x.value || !S.value, x.value = !0;
		}
		let P = W("generation"), L = W(!1), ue = W(1), z = de(null), pe = de(null), G = null, K = N(() => _.assets[_.index] ?? null), q = N(() => z.value ?? K.value), J = N(() => Te(K.value)), Y = N(() => K.value ? n(K.value) : ""), ve = N(() => _.assets.length), ye = N(() => De(q.value)), be = N(() => ge(q.value, pe.value)), Se = N(() => Number(pe.value?.frame_count) || null), Ee = N(() => Number(q.value?.rating) || 0), Oe = N(() => Array.isArray(q.value?.tags) ? q.value.tags : []), Ae = N(() => {
			let { start: e, end: t } = xe(ve.value, _.index);
			return _.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), X = fe(Ce()), je = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, Z = W(null), Ne = W(0), Pe = null, Fe = -1, Q = N(() => J.value === "image" || J.value === "video"), $ = N(() => {
			if (!Q.value) return null;
			let e = Z.value, t = _.assets, n = _.index;
			return e != null && e !== n && t[e] && Te(t[e]) === J.value ? e : _e(t, n, 1, (e) => Te(e) === J.value);
		}), Ie = N(() => $.value != null), Le = N(() => $.value == null ? null : _.assets[$.value]), Re = N(() => X.compare !== "off" && !!Le.value), Be = N(() => Re.value && Le.value ? n(Le.value) : null), Ve = N(() => Re.value && X.compare === "subtract" && J.value === "image" ? Be.value : null), He = N(() => Q.value && (Me(X) || Ve.value) ? `url(#${je})` : ""), Ue = N(() => Q.value && (X.zebra || X.scopes !== "off"));
		function We() {
			return J.value === "image" ? p.value?.getSource?.() ?? null : J.value === "video" ? h.value?.getSource?.() ?? null : null;
		}
		function Ge() {
			return J.value === "image" ? p.value?.getBox?.() ?? null : J.value === "video" ? h.value?.getBox?.() ?? null : null;
		}
		function Ke() {
			Ne.value += 1;
		}
		function qe() {
			Pe && clearInterval(Pe), Pe = null;
		}
		I([
			Ue,
			J,
			() => _.open
		], ([e, t, n]) => {
			qe(), e && n && t === "video" && (Fe = -1, Pe = setInterval(() => {
				let e = We()?.currentTime ?? -1;
				e !== Fe && (Fe = e, Ke());
			}, 120));
		}, { immediate: !0 }), I(Ue, (e) => {
			e && se(Ke);
		});
		function Je(e) {
			let t = $.value ?? _.index, n = _e(_.assets, t, e, (e, t) => t !== _.index && Te(e) === J.value);
			n != null && (Z.value = n);
		}
		function Ye() {
			Z.value = _.index;
			let e = _e(_.assets, _.index, 1, (e) => Te(e) === J.value);
			e != null && v(e), X.compare === "off" && (X.compare = "wipe");
		}
		function Xe() {
			let e = $.value;
			e != null && (Z.value = _.index, v(e));
		}
		function Ze() {
			Ie.value && (X.compare = X.compare === "off" ? "wipe" : "off");
		}
		async function $e() {
			let t = await ze(We()), n = window.ClipboardItem;
			if (!t || !n || !navigator.clipboard?.write) {
				e(r("viewer.studio.copyFailed", "Could not copy this image"), "error");
				return;
			}
			try {
				await navigator.clipboard.write([new n({ "image/png": t })]), e(r("viewer.studio.copied", "Copied to clipboard"), "success");
			} catch (t) {
				console.debug?.(t), e(r("viewer.studio.copyFailed", "Could not copy this image"), "error");
			}
		}
		let et = [
			"off",
			"hist",
			"wave",
			"both"
		], tt = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function nt(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		I(() => _.session, () => {
			Z.value = null, X.compare = _.compare || "off", se(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && dt(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function rt(e) {
			if (G?.abort(), z.value = null, pe.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			G = t;
			try {
				let n = await ke(e, {
					getAssetMetadata: c,
					getFileMetadataScoped: s,
					signal: t?.signal
				});
				G === t && K.value === e && (z.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = Te(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await a(e.id, t ? { signal: t.signal } : {});
				G === t && n?.ok && (pe.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		I(K, (e) => void rt(e), { immediate: !0 }), I(() => _.open, async (e) => {
			e ? (await se(), d.value?.focus?.(), window.addEventListener("keydown", ft, !0)) : (window.removeEventListener("keydown", ft, !0), qe(), h.value?.release?.(), G?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), le(() => {
			window.removeEventListener("keydown", ft, !0), qe(), G?.abort();
		});
		function at() {
			let e = K.value;
			te(), e?.id != null && window.dispatchEvent(new CustomEvent(m, { detail: { assetId: String(e.id) } }));
		}
		function ot() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		function st() {
			if (!Y.value) return;
			let e = document.createElement("a");
			e.href = Y.value, e.download = String(K.value?.filename || ""), e.click();
		}
		async function ct(t) {
			let n = K.value;
			if (!n) return;
			let i = Math.max(0, Math.min(5, t)), a = await l(n, i);
			if (!a?.ok) {
				e(a?.error || r("toast.ratingUpdateFailed", "Rating update failed"), "error");
				return;
			}
			n.rating = i, z.value = z.value ? {
				...z.value,
				rating: i
			} : n, window.dispatchEvent(new CustomEvent(g, { detail: {
				assetId: n.id == null ? "" : String(n.id),
				rating: i
			} }));
		}
		let lt = !1;
		async function ut() {
			let n = K.value;
			if (lt || !n || !n.id && !n.filepath) return;
			let { session: i, assets: a } = _, s = f();
			lt = !0;
			try {
				let c = await t(n);
				if (!c?.ok) {
					e(c?.error || r("toast.fileDeleteFailed"), "error");
					return;
				}
				if (o(n.id) || s?._mjrRefreshGrid?.(), _.session !== i) return;
				let l = a.indexOf(n);
				if (l < 0) return;
				let u = _.index, d = Z.value;
				d === l ? Z.value = null : d != null && d > l && (Z.value = d - 1), a.splice(l, 1), a.length ? _.index = Math.min(u - Number(l < u), a.length - 1) : te();
			} catch {
				e(r("toast.fileDeleteFailed"), "error");
			} finally {
				lt = !1;
			}
		}
		function dt(e) {
			let t = e;
			return !!t?.isContentEditable || !!t?.closest?.("input, textarea, select, [contenteditable], [role=textbox]");
		}
		function ft(e) {
			if (!_.open) return;
			if (dt(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = J.value === "video" || J.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Q.value && i, o = !0;
			n === "Delete" ? i && !e.shiftKey && !e.repeat && !e.isComposing && !e.defaultPrevented && !ee() && ut() : n === "Escape" && y.value?.closePanel?.() || (n === "Escape" ? at() : r === "c" && (e.ctrlKey || e.metaKey) && Q.value ? $e() : n === "ArrowLeft" && !e.shiftKey ? ne(-1) : n === "ArrowRight" && !e.shiftKey ? ne(1) : n === "ArrowLeft" && e.shiftKey && t ? h.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? h.value?.seekBy?.(5) : n === "Home" ? v(0) : n === "End" ? v(ve.value - 1) : n === " " && t ? h.value?.togglePlay?.() : n === "," && t ? h.value?.stepFrame?.(-1) : n === "." && t ? h.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? h.value?.setLoopA?.() : (n === "o" || n === "O") && t ? h.value?.setLoopB?.() : (n === "u" || n === "U") && t ? h.value?.clearLoop?.() : (n === "m" || n === "M") && t ? h.value?.toggleMute?.() : n === "]" && t ? h.value?.cycleRate?.(1) : n === "[" && t ? h.value?.cycleRate?.(-1) : n === "Tab" && e.shiftKey ? A() : n === "Tab" ? x.value = !x.value : n === "f" || n === "F" ? ot() : (n === "+" || n === "=") && J.value === "image" ? p.value?.zoomBy?.(1.25) : n === "-" && J.value === "image" ? p.value?.zoomBy?.(.8) : n === "0" && J.value === "image" && e.altKey ? p.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? ct(Number(n)) : r === "c" && i && Ie.value ? Ze() : r === "b" && i && Ie.value ? Ye() : r === "x" && i && Re.value ? Xe() : r === "z" && a ? X.zebra = !X.zebra : r === "s" && a ? X.scopes = nt(et, X.scopes) : r === "g" && i && Q.value ? X.grid = nt(tt, X.grid) : r === "p" && a ? X.probe = !X.probe : r === "l" && a ? X.loupe = !X.loupe : r === "r" && a ? Object.assign(X, Ce(), {
				loupeSize: X.loupeSize,
				loupeZoom: X.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function pt(e) {
			return i(e, 192) || "";
		}
		return (e, t) => {
			let n = ce("MButton");
			return F(), w(he, { to: "body" }, [U(_).open ? (F(), V("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: H(["mjr-assets-manager mjr-studio", {
					"is-inspector-closed": !x.value,
					"is-inspector-expanded": x.value && S.value
				}]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": U(r)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				T("header", en, [
					T("div", tn, [
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: U(r)("viewer.studio.prev", "Previous (←)"),
							disabled: ve.value < 2,
							onClick: t[0] ||= (e) => U(ne)(-1)
						}, {
							default: j(() => [...t[14] ||= [T("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						T("span", nn, R(U(_).index + 1) + " / " + R(ve.value), 1),
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: U(r)("viewer.studio.next", "Next (→)"),
							disabled: ve.value < 2,
							onClick: t[1] ||= (e) => U(ne)(1)
						}, {
							default: j(() => [...t[15] ||= [T("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					T("div", rn, [T("span", {
						class: "mjr-studio__filename",
						title: q.value?.filepath || q.value?.filename
					}, R(q.value?.filename), 9, an), T("span", on, R(ye.value), 1)]),
					T("div", sn, [
						J.value === "image" ? (F(), V(C, { key: 0 }, [
							T("span", {
								class: "mjr-studio-chip",
								title: U(r)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, R(Math.round(ue.value * 100)) + "%", 9, cn),
							O(n, {
								type: "button",
								class: "mjr-studio-btn",
								title: U(r)("viewer.studio.fit", "Fit"),
								onClick: t[2] ||= (e) => p.value?.fit()
							}, {
								default: j(() => [...t[16] ||= [T("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							O(n, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: U(r)("viewer.studio.actualSize", "Actual size"),
								onClick: t[3] ||= (e) => p.value?.actualSize()
							}, {
								default: j(() => [...t[17] ||= [B("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							O(n, {
								type: "button",
								class: H(["mjr-studio-btn", { "is-on": L.value }]),
								title: U(r)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: t[4] ||= (e) => L.value = !L.value
							}, {
								default: j(() => [...t[18] ||= [T("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : k("", !0),
						Ie.value ? (F(), w(n, {
							key: 1,
							type: "button",
							class: H(["mjr-studio-btn", { "is-on": Re.value }]),
							title: U(r)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Ze
						}, {
							default: j(() => [...t[19] ||= [T("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : k("", !0),
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: U(r)("viewer.studio.download", "Download"),
							onClick: st
						}, {
							default: j(() => [...t[20] ||= [T("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						O(n, {
							type: "button",
							class: H(["mjr-studio-btn", { "is-on": x.value }]),
							title: U(r)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: t[5] ||= (e) => x.value = !x.value
						}, {
							default: j(() => [...t[21] ||= [T("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						x.value ? (F(), w(n, {
							key: 2,
							type: "button",
							class: "mjr-studio-btn mjr-studio__resize-inspector",
							title: E.value,
							"aria-label": E.value,
							"aria-keyshortcuts": "Shift+Tab",
							onClick: A
						}, {
							default: j(() => [T("i", {
								class: H(["pi", S.value ? "pi-angle-double-right" : "pi-angle-double-left"]),
								"aria-hidden": "true"
							}, null, 2)]),
							_: 1
						}, 8, ["title", "aria-label"])) : k("", !0),
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: U(r)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: ot
						}, {
							default: j(() => [...t[22] ||= [T("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						O(n, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: U(r)("viewer.studio.close", "Close (Esc)"),
							onClick: at
						}, {
							default: j(() => [...t[23] ||= [T("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				T("main", ln, [T("section", { class: H(["mjr-studio__stage", { "has-rail": Q.value }]) }, [
					He.value ? (F(), w(Qe, {
						key: 0,
						"filter-id": je,
						channel: U(X).channel,
						exposure: U(X).exposure,
						gamma: U(X).gamma,
						"subtract-src": Ve.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : k("", !0),
					J.value === "image" ? (F(), w(mt, {
						ref_key: "imageStage",
						ref: p,
						key: `img:${Y.value}`,
						wipe: U(X).wipe,
						"onUpdate:wipe": t[6] ||= (e) => U(X).wipe = e,
						src: Y.value,
						alt: K.value?.filename,
						checker: L.value,
						"media-filter": He.value,
						"compare-src": Be.value,
						compare: U(X).compare,
						class: H({ "is-probing": U(X).probe || U(X).loupe }),
						onZoom: t[7] ||= (e) => ue.value = e,
						onLoaded: Ke,
						onDismiss: at
					}, {
						overlay: j(({ width: e, height: t }) => [U(X).zebra ? (F(), w(Qt, {
							key: 0,
							"get-source": We,
							threshold: U(X).zebraThreshold,
							tick: Ne.value
						}, null, 8, ["threshold", "tick"])) : k("", !0), O(it, {
							width: e,
							height: t,
							grid: U(X).grid,
							aspect: U(X).aspect,
							"mask-opacity": U(X).maskOpacity
						}, null, 8, [
							"width",
							"height",
							"grid",
							"aspect",
							"mask-opacity"
						])]),
						_: 1
					}, 8, [
						"wipe",
						"src",
						"alt",
						"checker",
						"media-filter",
						"compare-src",
						"compare",
						"class"
					])) : J.value === "video" || J.value === "audio" ? (F(), w(we, {
						ref_key: "player",
						ref: h,
						key: `media:${Y.value}`,
						wipe: U(X).wipe,
						"onUpdate:wipe": t[8] ||= (e) => U(X).wipe = e,
						src: Y.value,
						kind: J.value,
						fps: be.value,
						"frame-count": Se.value,
						filename: K.value?.filename,
						"media-filter": He.value,
						"compare-src": Be.value,
						compare: U(X).compare,
						class: H({ "is-probing": U(X).probe || U(X).loupe }),
						"light-dismiss": "",
						onDismiss: at
					}, {
						overlay: j(({ width: e, height: t }) => [U(X).zebra ? (F(), w(Qt, {
							key: 0,
							"get-source": We,
							threshold: U(X).zebraThreshold,
							tick: Ne.value
						}, null, 8, ["threshold", "tick"])) : k("", !0), O(it, {
							width: e,
							height: t,
							grid: U(X).grid,
							aspect: U(X).aspect,
							"mask-opacity": U(X).maskOpacity
						}, null, 8, [
							"width",
							"height",
							"grid",
							"aspect",
							"mask-opacity"
						])]),
						_: 1
					}, 8, [
						"wipe",
						"src",
						"kind",
						"fps",
						"frame-count",
						"filename",
						"media-filter",
						"compare-src",
						"compare",
						"class"
					])) : J.value === "model3d" ? (F(), w(ht, {
						key: `3d:${Y.value}`,
						asset: K.value,
						src: Y.value
					}, null, 8, ["asset", "src"])) : (F(), V("div", un, [t[24] ||= T("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), T("span", null, R(U(r)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Q.value ? (F(), w(Zt, {
						key: 5,
						ref_key: "toolRail",
						ref: y,
						tools: U(X),
						"onUpdate:tools": t[9] ||= (e) => me(X) ? X.value = e : X = e,
						"is-video": J.value === "video",
						"can-analyse": Q.value,
						"can-compare": Ie.value,
						"compare-name": Le.value?.filename,
						onCycleB: Je,
						onPinB: Ye,
						onSwap: Xe,
						onCopy: $e
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : k("", !0),
					Q.value && U(X).scopes !== "off" ? (F(), w(Et, {
						key: 6,
						"get-source": We,
						mode: U(X).scopes,
						tick: Ne.value
					}, null, 8, ["mode", "tick"])) : k("", !0),
					Q.value && (U(X).probe || U(X).loupe) ? (F(), w(bt, {
						key: 7,
						"get-source": We,
						"get-box": Ge,
						probe: U(X).probe,
						loupe: U(X).loupe,
						"loupe-size": U(X).loupeSize,
						"loupe-zoom": U(X).loupeZoom,
						"media-filter": Ve.value ? "" : He.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : k("", !0)
				], 2), x.value && q.value ? (F(), V("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: t[13] ||= M(() => {}, ["stop"])
				}, [
					T("div", dn, [T("div", fn, [T("span", pn, R(U(r)("sidebar.rating", "Rating")), 1), (F(), w(b, {
						key: `r:${q.value.id}`,
						asset: q.value,
						"model-value": Ee.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (F(), w(oe, {
						key: `t:${q.value.id}`,
						asset: q.value,
						"model-value": Oe.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					T("nav", mn, [
						O(n, {
							type: "button",
							role: "tab",
							class: H({ "is-active": P.value === "generation" }),
							onClick: t[10] ||= (e) => P.value = "generation"
						}, {
							default: j(() => [B(R(U(r)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						O(n, {
							type: "button",
							role: "tab",
							class: H({ "is-active": P.value === "workflow" }),
							onClick: t[11] ||= (e) => P.value = "workflow"
						}, {
							default: j(() => [B(R(U(r)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						O(n, {
							type: "button",
							role: "tab",
							class: H({ "is-active": P.value === "file" }),
							onClick: t[12] ||= (e) => P.value = "file"
						}, {
							default: j(() => [B(R(U(r)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					T("div", hn, [P.value === "generation" ? (F(), w(ie, {
						key: `g:${q.value.id}`,
						asset: q.value
					}, null, 8, ["asset"])) : P.value === "workflow" ? (F(), w(ae, {
						key: `w:${q.value.id}`,
						asset: q.value
					}, null, 8, ["asset"])) : (F(), w(re, {
						key: `f:${q.value.id}`,
						asset: q.value
					}, null, 8, ["asset"]))])
				], 32)) : k("", !0)]),
				ve.value > 1 ? (F(), V("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": U(r)("viewer.studio.filmstrip", "Filmstrip")
				}, [(F(!0), V(C, null, D(Ae.value, (e) => (F(), w(n, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: H(["mjr-studio__thumb", { "is-current": e.index === U(_).index }]),
					"aria-selected": e.index === U(_).index,
					title: e.asset?.filename,
					onClick: (t) => U(v)(e.index)
				}, {
					default: j(() => [pt(e.asset) ? (F(), V("img", {
						key: 0,
						src: pt(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, _n)) : (F(), V("i", vn)), U(Te)(e.asset) === "video" ? (F(), V("i", yn)) : k("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, gn)) : k("", !0)
			], 10, $t)) : k("", !0)]);
		};
	}
}), xn = /* @__PURE__ */ A({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function r(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			if (!n.length) return;
			let r = Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), i = String(t?.mode || "").trim().toLowerCase();
			y(n, r, i) && (t.handled = !0);
		}
		return E(() => {
			try {
				p();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener(h.OPEN_VIEWER, r);
			} catch (e) {
				console.debug?.(e);
			}
			n("ready");
		}), P(() => {
			try {
				window.removeEventListener(h.OPEN_VIEWER, r);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				d();
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, t) => (F(), V(C, null, [O(bn), O(Z)], 64));
	}
});
//#endregion
export { xn as default };
