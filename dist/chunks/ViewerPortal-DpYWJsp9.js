import { Gt as e, P as t, Xn as n, an as r, ar as i, d as a, dr as o, l as s, o as c, w as l } from "./client-Bh3d_v6Q.js";
import { a as u, i as d, m as f, r as p, s as ee } from "./floatingViewerManager-DOxcI5-u.js";
import { i as m, r as h, t as te } from "./events-CKNQKBLk.js";
import { G as g, H as ne, K as _, U as v, W as re, a as ie, i as ae, n as y, r as oe, t as se } from "./TagsEditor-_jksjaRX.js";
import { $ as b, A as x, B as ce, C as S, D as C, E as w, H as T, J as le, K as E, M as D, O, P as k, Q as A, S as j, T as M, U as N, V as ue, W as P, X as F, Y as I, b as de, gt as L, ht as R, j as z, k as B, lt as fe, mt as V, ot as pe, pt as H, q as me, rt as he, st as U, w as ge, z as W } from "./mjr-primevue-DzKZkDgl.js";
import { C as G, _ as K, a as _e, b as ve, c as q, d as J, f as Y, g as ye, h as be, i as xe, l as Se, m as Ce, n as we, o as Te, p as Ee, r as De, s as Oe, t as ke, u as Ae, v as X, x as je, y as Me } from "./genInfo-CMWaQ-dL.js";
//#endregion
//#region ui/vue/components/viewer/FloatingViewerHost.vue
var Z = /* @__PURE__ */ k({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = U(null), n = null;
		return T(() => {
			n = u(t.value);
		}), N(() => {
			n?.(), n = null;
		}), (e, n) => (P(), B("div", {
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
}, Je = ["exponent"], Ye = ["exponent"], Xe = ["exponent"], Ze = ["values"], Qe = /* @__PURE__ */ k({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let t = e, n = M(() => Se(t.channel)), r = M(() => be(t.exposure)), i = M(() => K(t.gamma));
		return (t, a) => (P(), B("svg", Be, [w("defs", null, [w("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (P(), B(S, { key: 0 }, [w("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, He), a[0] ||= x("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : O("", !0),
			w("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				w("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, We),
				w("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, Ge),
				w("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke)
			], 8, Ue),
			w("feComponentTransfer", qe, [
				w("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Je),
				w("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ye),
				w("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Xe)
			]),
			n.value ? (P(), B("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, Ze)) : O("", !0)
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
], it = /* @__PURE__ */ k({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = M(() => X(t.width, t.height, t.grid)), r = M(() => q(t.width, t.height, t.aspect)), i = M(() => {
			let e = r.value;
			if (!e) return "";
			let { width: n, height: i } = t;
			return `M0 0H${n}V${i}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), a = M(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!r.value));
		return (t, o) => a.value ? (P(), B("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			i.value ? (P(), B("path", {
				key: 0,
				d: i.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, et)) : O("", !0),
			r.value ? (P(), B("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, tt)) : O("", !0),
			(P(!0), B(S, null, E(n.value.lines, (e, t) => (P(), B("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt))), 128)),
			(P(!0), B(S, null, E(n.value.rects, (e, t) => (P(), B("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt))), 128))
		], 8, $e)) : O("", !0);
	}
}), at = ["src", "alt"], ot = ["src"], st = ["src"], ct = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, lt = { class: "is-sep" }, ut = {
	key: 1,
	class: "mjr-studio-stage__error"
}, dt = .05, ft = 32, pt = 16, mt = /* @__PURE__ */ k({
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
		let r = e, i = n, a = U(null), o = U(null), s = U(null), c = U({
			w: 0,
			h: 0
		}), l = U(1), u = U({
			x: 0,
			y: 0
		}), d = U(!0), f = U(!1), p = U(!1), ee = U(!1), m = null, h = null, te = M(() => !!r.compareSrc && r.compare !== "off"), g = M(() => te.value && r.compare === "side"), ne = M(() => te.value && (r.compare === "wipe" || r.compare === "wipeV")), _ = M(() => te.value ? Ae(r.compare) : null), v = M(() => te.value && r.compare !== "subtract");
		function re() {
			return g.value ? c.value.w * 2 + pt : c.value.w;
		}
		function ie() {
			let e = a.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function ae() {
			let { w: e, h: t } = ie();
			return !c.value.w || !c.value.h || !e || !t ? 1 : Math.min(e / re(), t / c.value.h);
		}
		function y() {
			d.value = !0, l.value = ae(), u.value = {
				x: g.value ? -((c.value.w + pt) / 2) * l.value : 0,
				y: 0
			}, i("zoom", l.value);
		}
		function oe(e, t) {
			let n = Math.max(dt, Math.min(ft, e)), { w: r, h: a } = ie(), o = t ? t.x - r / 2 : 0, s = t ? t.y - a / 2 : 0, c = n / l.value;
			u.value = {
				x: o - (o - u.value.x) * c,
				y: s - (s - u.value.y) * c
			}, l.value = n, d.value = !1, i("zoom", l.value);
		}
		function se(e) {
			oe(l.value * e);
		}
		function x() {
			oe(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function ce() {
			d.value ? x() : y();
		}
		function S(e) {
			e.preventDefault();
			let t = a.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			oe(l.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function C(e) {
			e.button === 0 && (m = {
				x: e.clientX,
				y: e.clientY,
				ox: u.value.x,
				oy: u.value.y,
				id: e.pointerId,
				t: Date.now()
			}, p.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function le(e) {
			m && (u.value = {
				x: m.ox + e.clientX - m.x,
				y: m.oy + e.clientY - m.y
			}, Math.abs(e.clientX - m.x) + Math.abs(e.clientY - m.y) > 2 && (d.value = !1));
		}
		function E(e) {
			let t = m;
			t && e.currentTarget?.releasePointerCapture?.(t.id), m = null, p.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === a.value && i("dismiss");
		}
		function D(e) {
			let t = o.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = r.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			i("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function k(e) {
			ee.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), D(e);
		}
		function A(e) {
			ee.value && D(e);
		}
		function N() {
			ee.value = !1;
		}
		function I(e) {
			let t = e.target;
			c.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, f.value = !1, i("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), y();
		}
		let z = M(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), fe = M(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), pe = M(() => {
			if (_.value) return { mixBlendMode: _.value };
			if (ne.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), H = M(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return F(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), F(g, () => {
			d.value && y();
		}), T(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && y();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), ue(() => h?.disconnect()), t({
			zoomBy: se,
			fit: y,
			actualSize: x,
			toggleFitActual: ce,
			getSource: () => s.value && !f.value ? s.value : null,
			getBox: () => o.value,
			naturalSize: () => ({ ...c.value })
		}), (t, n) => (P(), B("div", {
			ref_key: "stage",
			ref: a,
			class: V(["mjr-studio-stage", {
				"is-checker": e.checker,
				"is-dragging": p.value
			}]),
			onWheel: S,
			onPointerdown: C,
			onPointermove: le,
			onPointerup: E,
			onPointercancel: E,
			onDblclick: ce
		}, [
			b(w("div", {
				class: "mjr-studio-stage__box",
				style: R(z.value)
			}, [
				w("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: R(fe.value)
				}, [(P(), B("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: I,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, at)), v.value && !g.value ? (P(), B("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: R(pe.value)
				}, null, 12, ot)) : O("", !0)], 4),
				me(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				ne.value ? (P(), B("div", {
					key: 0,
					class: V(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: R(H.value),
					onPointerdown: j(k, ["stop"]),
					onPointermove: A,
					onPointerup: N,
					onPointercancel: N,
					onDblclick: n[1] ||= j((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [w("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : O("", !0),
				v.value && g.value ? (P(), B("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: R({
						left: `calc(100% + ${pt}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(P(), B("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, st))], 4)) : O("", !0)
			], 4), [[de, !f.value]]),
			te.value ? (P(), B("div", ct, [
				n[3] ||= w("span", null, "A", -1),
				w("span", lt, L(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= w("span", null, "B", -1)
			])) : O("", !0),
			f.value ? (P(), B("div", ut, [n[5] ||= w("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), w("span", null, L(e.alt), 1)])) : O("", !0)
		], 34));
	}
}), ht = /* @__PURE__ */ k({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = U(null), r = null;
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
		return T(() => {
			if (n.value && t.src) try {
				r = G(t.asset, t.src, {
					hostClassName: "mjr-model3d-host mjr-studio-model3d__host",
					canvasClassName: "mjr-model3d-render-canvas mjr-studio-model3d__canvas",
					hintText: "Rotate: left drag  Pan: right drag  Zoom: wheel or middle drag",
					disableViewerTransform: !0
				}), r && n.value.appendChild(r);
			} catch (e) {
				console.debug?.(e);
			}
		}), ue(i), (e, t) => (P(), B("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= j(() => {}, ["stop"]),
			onPointerdown: t[1] ||= j(() => {}, ["stop"]),
			onContextmenu: t[2] ||= j(() => {}, ["prevent"])
		}, null, 544));
	}
}), gt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, _t = ["width", "height"], vt = { class: "is-dim" }, yt = { class: "is-dim" }, bt = /* @__PURE__ */ k({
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
		let t = e, n = U(null), r = U(null), i = fe(null), a = 0, o = null;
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
		return T(() => window.addEventListener("pointermove", c, { passive: !0 })), ue(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (P(), B("div", gt, [e.loupe ? (P(), B("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: R({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + 18}px`,
				width: `${e.loupeSize}px`,
				height: `${e.loupeSize}px`
			})
		}, [w("canvas", {
			ref_key: "loupeCanvas",
			ref: n,
			width: e.loupeSize,
			height: e.loupeSize,
			style: R(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, _t), a[0] ||= w("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : O("", !0), e.probe && i.value ? (P(), B("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: R({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			w("span", {
				class: "mjr-studio-probe__swatch",
				style: R({ background: i.value.hex })
			}, null, 4),
			w("span", null, L(i.value.hex), 1),
			w("span", vt, L(i.value.rgb), 1),
			w("span", yt, "L " + L(i.value.luma) + " · " + L(i.value.x) + "," + L(i.value.y), 1)
		], 4)) : O("", !0)])) : O("", !0);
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
}, Tt = { class: "mjr-studio-scopes__label" }, Et = /* @__PURE__ */ k({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = U(null), i = U(null);
		function a(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let i = J(e);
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
			let o = Y(e, t, n, 256), s = a.createImageData(o.columns, 256);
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
		return F(() => [t.tick, t.mode], () => requestAnimationFrame(s)), T(s), (t, a) => (P(), B("div", xt, [e.mode === "hist" || e.mode === "both" ? (P(), B("div", St, [w("span", Ct, L(H(r)("viewer.studio.histogram", "Histogram")), 1), w("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : O("", !0), e.mode === "wave" || e.mode === "both" ? (P(), B("div", wt, [w("span", Tt, L(H(r)("viewer.studio.waveform", "Waveform")), 1), w("canvas", {
			ref_key: "wave",
			ref: i,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : O("", !0)]));
	}
}), Dt = ["title"], Ot = { class: "mjr-studio-slider__head" }, kt = { class: "mjr-studio-slider__value" }, At = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], jt = /* @__PURE__ */ k({
	__name: "StudioSlider",
	props: /*@__PURE__*/ W({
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
		let t = e, n = I(e, "modelValue"), r = U(null), i = U(!1), a = M(() => (n.value - t.min) / (t.max - t.min) * 100), o = M(() => t.format ? t.format(n.value) : String(n.value));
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
		return (t, i) => (P(), B("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: p
		}, [w("div", Ot, [w("span", null, L(e.label), 1), w("span", kt, L(o.value), 1)]), w("div", {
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
		}, [w("div", {
			class: "mjr-studio-slider__fill",
			style: R({ width: `${a.value}%` })
		}, null, 4), w("div", {
			class: "mjr-studio-slider__knob",
			style: R({ left: `${a.value}%` })
		}, null, 4)], 40, At)], 40, Dt));
	}
}), Mt = ["aria-label"], Nt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Pt = { class: "mjr-studio-rail__title" }, Ft = { class: "mjr-studio-seg" }, It = { class: "mjr-studio-rail__title" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-seg" }, zt = { class: "mjr-studio-rail__title" }, Bt = { class: "mjr-studio-seg is-wrap" }, Vt = { class: "mjr-studio-rail__title" }, Ht = { class: "mjr-studio-seg is-wrap" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__title" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-seg is-wrap" }, Jt = { class: "mjr-studio-rail__b" }, Yt = ["title"], Xt = { class: "mjr-studio-seg" }, Zt = /* @__PURE__ */ k({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ W({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ W([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let i = I(e, "tools"), a = e, o = n, s = U(null), c = U(0), l = U(null), u = [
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
		], ee = M(() => Oe.filter((e) => !(a.isVideo && e.imageOnly))), m = M(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
		function h(e, t) {
			if (s.value === e) {
				s.value = null;
				return;
			}
			let n = t.currentTarget, r = l.value?.getBoundingClientRect().top ?? 0;
			c.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), s.value = e;
		}
		function te() {
			let e = Ce();
			i.value.exposure = e.exposure, i.value.gamma = e.gamma;
		}
		function g() {
			let e = Ce();
			Object.assign(i.value, {
				...e,
				loupeSize: i.value.loupeSize,
				loupeZoom: i.value.loupeZoom
			}), s.value = null;
		}
		function ne(e) {
			i.value.compare = i.value.compare === e ? "off" : e;
		}
		function _(e) {
			s.value && (l.value?.contains(e.target) || (s.value = null));
		}
		T(() => {
			document.addEventListener("pointerdown", _, !0);
		}), ue(() => {
			document.removeEventListener("pointerdown", _, !0);
		});
		let v = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, re = (e) => e.toFixed(2), ie = (e) => `${Math.round(e * 100)}%`, ae = (e) => `${e}×`, y = (e) => `${e}px`;
		function oe() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return t({ closePanel: oe }), (t, n) => {
			let a = le("MButton");
			return P(), B("div", {
				ref_key: "rail",
				ref: l,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= j(() => {}, ["stop"]),
				onWheel: n[25] ||= j(() => {}, ["stop"]),
				onDblclick: n[26] ||= j(() => {}, ["stop"])
			}, [w("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": H(r)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (P(), B(S, { key: 0 }, [
					D(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.channel !== "rgb",
							"is-open": s.value === "channels"
						}]),
						title: H(r)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => h("channels", e)
					}, {
						default: A(() => [n[27] ||= w("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), i.value.channel === "rgb" ? O("", !0) : (P(), B("span", Nt, L(i.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					D(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": m.value,
							"is-open": s.value === "exposure"
						}]),
						title: H(r)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: n[1] ||= (e) => h("exposure", e)
					}, {
						default: A(() => [...n[28] ||= [w("i", {
							class: "pi pi-bolt",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					D(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.zebra,
							"is-open": s.value === "zebra"
						}]),
						title: H(r)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: n[2] ||= (e) => h("zebra", e)
					}, {
						default: A(() => [...n[29] ||= [w("i", {
							class: "pi pi-exclamation-triangle",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					D(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.scopes !== "off",
							"is-open": s.value === "scopes"
						}]),
						title: H(r)("viewer.studio.scopes", "Scopes (S)"),
						onClick: n[3] ||= (e) => h("scopes", e)
					}, {
						default: A(() => [...n[30] ||= [w("i", {
							class: "pi pi-chart-bar",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					n[31] ||= w("span", { class: "mjr-studio-rail__sep" }, null, -1)
				], 64)) : O("", !0),
				D(a, {
					type: "button",
					class: V(["mjr-studio-rail__btn", {
						"is-on": i.value.grid !== "off",
						"is-open": s.value === "grid"
					}]),
					title: H(r)("viewer.studio.grid", "Guides (G)"),
					onClick: n[4] ||= (e) => h("grid", e)
				}, {
					default: A(() => [...n[32] ||= [w("i", {
						class: "pi pi-th-large",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				D(a, {
					type: "button",
					class: V(["mjr-studio-rail__btn", {
						"is-on": i.value.aspect !== "off",
						"is-open": s.value === "aspect"
					}]),
					title: H(r)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => h("aspect", e)
				}, {
					default: A(() => [...n[33] ||= [w("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (P(), B(S, { key: 1 }, [
					n[36] ||= w("span", { class: "mjr-studio-rail__sep" }, null, -1),
					D(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", { "is-on": i.value.probe }]),
						title: H(r)("viewer.studio.probe", "Pixel probe (P)"),
						onClick: n[6] ||= (e) => i.value.probe = !i.value.probe
					}, {
						default: A(() => [...n[34] ||= [w("i", {
							class: "pi pi-map-marker",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					D(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.loupe,
							"is-open": s.value === "loupe"
						}]),
						title: H(r)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: n[7] ||= (e) => i.value.loupe = !i.value.loupe,
						onContextmenu: n[8] ||= j((e) => h("loupe", e), ["prevent"])
					}, {
						default: A(() => [...n[35] ||= [w("i", {
							class: "pi pi-search-plus",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"])
				], 64)) : O("", !0),
				e.canCompare ? (P(), B(S, { key: 2 }, [n[38] ||= w("span", { class: "mjr-studio-rail__sep" }, null, -1), D(a, {
					type: "button",
					class: V(["mjr-studio-rail__btn", {
						"is-on": i.value.compare !== "off",
						"is-open": s.value === "compare"
					}]),
					title: H(r)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: n[9] ||= (e) => h("compare", e)
				}, {
					default: A(() => [...n[37] ||= [w("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"])], 64)) : O("", !0),
				n[41] ||= w("span", { class: "mjr-studio-rail__sep" }, null, -1),
				e.canAnalyse ? (P(), C(a, {
					key: 3,
					type: "button",
					class: "mjr-studio-rail__btn",
					title: H(r)("viewer.studio.copy", "Copy image / frame to clipboard"),
					onClick: n[10] ||= (e) => o("copy")
				}, {
					default: A(() => [...n[39] ||= [w("i", {
						class: "pi pi-copy",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])) : O("", !0),
				D(a, {
					type: "button",
					class: "mjr-studio-rail__btn",
					title: H(r)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: g
				}, {
					default: A(() => [...n[40] ||= [w("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Mt), s.value ? (P(), B("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: R({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (P(), B(S, { key: 0 }, [w("div", Pt, L(H(r)("viewer.studio.channels", "Channels")), 1), w("div", Ft, [(P(), B(S, null, E(u, (e) => D(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: A(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (P(), B(S, { key: 1 }, [
				w("div", It, L(H(r)("viewer.studio.exposure", "Exposure / gamma")), 1),
				D(jt, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => i.value.exposure = e,
					label: H(r)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: v
				}, null, 8, ["modelValue", "label"]),
				D(jt, {
					modelValue: i.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => i.value.gamma = e,
					label: H(r)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: re
				}, null, 8, ["modelValue", "label"]),
				D(a, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: te
				}, {
					default: A(() => [z(L(H(r)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (P(), B(S, { key: 2 }, [
				w("div", Lt, L(H(r)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				w("div", Rt, [D(a, {
					type: "button",
					class: V({ "is-on": !i.value.zebra }),
					onClick: n[13] ||= (e) => i.value.zebra = !1
				}, {
					default: A(() => [...n[42] ||= [z("Off", -1)]]),
					_: 1
				}, 8, ["class"]), D(a, {
					type: "button",
					class: V({ "is-on": i.value.zebra }),
					onClick: n[14] ||= (e) => i.value.zebra = !0
				}, {
					default: A(() => [...n[43] ||= [z("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				D(jt, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => i.value.zebraThreshold = e,
					label: H(r)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (P(), B(S, { key: 3 }, [w("div", zt, L(H(r)("viewer.studio.scopes", "Scopes (S)")), 1), w("div", Bt, [(P(), B(S, null, E(d, (e) => D(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: A(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (P(), B(S, { key: 4 }, [w("div", Vt, L(H(r)("viewer.studio.grid", "Guides (G)")), 1), w("div", Ht, [(P(), B(S, null, E(f, (e) => D(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: A(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (P(), B(S, { key: 5 }, [
				w("div", Ut, L(H(r)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				w("div", Wt, [(P(), B(S, null, E(p, (e) => D(a, {
					key: e.value,
					type: "button",
					class: V({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: A(() => [z(L(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				D(jt, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => i.value.maskOpacity = e,
					label: H(r)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (P(), B(S, { key: 6 }, [
				w("div", Gt, L(H(r)("viewer.studio.loupeTitle", "Loupe")), 1),
				D(jt, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => i.value.loupeZoom = e,
					label: H(r)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ae
				}, null, 8, ["modelValue", "label"]),
				D(jt, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => i.value.loupeSize = e,
					label: H(r)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: y
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (P(), B(S, { key: 7 }, [
				w("div", Kt, L(H(r)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				w("div", qt, [(P(!0), B(S, null, E(ee.value, (e) => (P(), C(a, {
					key: e.value,
					type: "button",
					class: V({ "is-on": i.value.compare === e.value }),
					onClick: (t) => ne(e.value)
				}, {
					default: A(() => [z(L(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				w("div", Jt, [
					n[46] ||= w("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					D(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: H(r)("viewer.studio.prevB", "Previous B"),
						onClick: n[19] ||= (e) => o("cycle-b", -1)
					}, {
						default: A(() => [...n[44] ||= [w("i", {
							class: "pi pi-chevron-left",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"]),
					w("span", {
						class: "mjr-studio-rail__b-name",
						title: e.compareName
					}, L(e.compareName || "—"), 9, Yt),
					D(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: H(r)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => o("cycle-b", 1)
					}, {
						default: A(() => [...n[45] ||= [w("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				w("div", Xt, [D(a, {
					type: "button",
					title: H(r)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => o("pin-b")
				}, {
					default: A(() => [n[47] ||= w("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), z(" " + L(H(r)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), D(a, {
					type: "button",
					title: H(r)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => o("swap")
				}, {
					default: A(() => [n[48] ||= w("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), z(" " + L(H(r)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (P(), C(jt, {
					key: 0,
					modelValue: i.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => i.value.wipe = e,
					label: H(r)("viewer.studio.wipe", "Wipe"),
					min: 0,
					max: 100,
					step: 1,
					"default-value": 50,
					format: (e) => `${e}%`
				}, null, 8, [
					"modelValue",
					"label",
					"format"
				])) : O("", !0)
			], 64)) : O("", !0)], 4)) : O("", !0)], 544);
		};
	}
}), Qt = /* @__PURE__ */ k({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = U(null), r = 0;
		function i() {
			let e = n.value, i = Ie(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = Ee(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return F(() => [t.tick, t.threshold], i), T(i), (e, t) => (P(), B("canvas", {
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
}, bn = /* @__PURE__ */ k({
	__name: "StudioViewer",
	setup(u) {
		let d = U(null), p = U(null), h = U(null), re = U(null), b = U(!0), x = U(!1), T = M(() => x.value ? r("viewer.studio.restoreInspector", "Restore Generation info (Shift+Tab)") : r("viewer.studio.expandInspector", "Expand Generation info (Shift+Tab)"));
		function k() {
			x.value = !b.value || !x.value, b.value = !0;
		}
		let N = U("generation"), I = U(!1), de = U(1), R = fe(null), me = fe(null), W = null, G = M(() => _.assets[_.index] ?? null), K = M(() => R.value ?? G.value), q = M(() => Te(G.value)), J = M(() => G.value ? n(G.value) : ""), Y = M(() => _.assets.length), ye = M(() => De(K.value)), be = M(() => _e(K.value, me.value)), Se = M(() => Number(me.value?.frame_count) || null), Ee = M(() => Number(K.value?.rating) || 0), Oe = M(() => Array.isArray(K.value?.tags) ? K.value.tags : []), Ae = M(() => {
			let { start: e, end: t } = xe(Y.value, _.index);
			return _.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), X = pe(Ce()), je = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, Z = U(null), Ne = U(0), Pe = null, Fe = -1, Q = M(() => q.value === "image" || q.value === "video"), $ = M(() => {
			if (!Q.value) return null;
			let e = Z.value, t = _.assets, n = _.index;
			return e != null && e !== n && t[e] && Te(t[e]) === q.value ? e : ve(t, n, 1, (e) => Te(e) === q.value);
		}), Ie = M(() => $.value != null), Le = M(() => $.value == null ? null : _.assets[$.value]), Re = M(() => X.compare !== "off" && !!Le.value), Be = M(() => Re.value && Le.value ? n(Le.value) : null), Ve = M(() => Re.value && X.compare === "subtract" && q.value === "image" ? Be.value : null), He = M(() => Q.value && (Me(X) || Ve.value) ? `url(#${je})` : ""), Ue = M(() => Q.value && (X.zebra || X.scopes !== "off"));
		function We() {
			return q.value === "image" ? p.value?.getSource?.() ?? null : q.value === "video" ? h.value?.getSource?.() ?? null : null;
		}
		function Ge() {
			return q.value === "image" ? p.value?.getBox?.() ?? null : q.value === "video" ? h.value?.getBox?.() ?? null : null;
		}
		function Ke() {
			Ne.value += 1;
		}
		function qe() {
			Pe && clearInterval(Pe), Pe = null;
		}
		F([
			Ue,
			q,
			() => _.open
		], ([e, t, n]) => {
			qe(), e && n && t === "video" && (Fe = -1, Pe = setInterval(() => {
				let e = We()?.currentTime ?? -1;
				e !== Fe && (Fe = e, Ke());
			}, 120));
		}, { immediate: !0 }), F(Ue, (e) => {
			e && ce(Ke);
		});
		function Je(e) {
			let t = $.value ?? _.index, n = ve(_.assets, t, e, (e, t) => t !== _.index && Te(e) === q.value);
			n != null && (Z.value = n);
		}
		function Ye() {
			Z.value = _.index;
			let e = ve(_.assets, _.index, 1, (e) => Te(e) === q.value);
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
		F(() => _.session, () => {
			Z.value = null, X.compare = _.compare || "off", ce(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && dt(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function rt(e) {
			if (W?.abort(), R.value = null, me.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			W = t;
			try {
				let n = await ke(e, {
					getAssetMetadata: c,
					getFileMetadataScoped: s,
					signal: t?.signal
				});
				W === t && G.value === e && (R.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = Te(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await a(e.id, t ? { signal: t.signal } : {});
				W === t && n?.ok && (me.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		F(G, (e) => void rt(e), { immediate: !0 }), F(() => _.open, async (e) => {
			e ? (await ce(), d.value?.focus?.(), window.addEventListener("keydown", ft, !0)) : (window.removeEventListener("keydown", ft, !0), qe(), h.value?.release?.(), W?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), ue(() => {
			window.removeEventListener("keydown", ft, !0), qe(), W?.abort();
		});
		function at() {
			let e = G.value;
			ne(), e?.id != null && window.dispatchEvent(new CustomEvent(m, { detail: { assetId: String(e.id) } }));
		}
		function ot() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		function st() {
			if (!J.value) return;
			let e = document.createElement("a");
			e.href = J.value, e.download = String(G.value?.filename || ""), e.click();
		}
		async function ct(t) {
			let n = G.value;
			if (!n) return;
			let i = Math.max(0, Math.min(5, t)), a = await l(n, i);
			if (!a?.ok) {
				e(a?.error || r("toast.ratingUpdateFailed", "Rating update failed"), "error");
				return;
			}
			n.rating = i, R.value = R.value ? {
				...R.value,
				rating: i
			} : n, window.dispatchEvent(new CustomEvent(te, { detail: {
				assetId: n.id == null ? "" : String(n.id),
				rating: i
			} }));
		}
		let lt = !1;
		async function ut() {
			let n = G.value;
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
				d === l ? Z.value = null : d != null && d > l && (Z.value = d - 1), a.splice(l, 1), a.length ? _.index = Math.min(u - Number(l < u), a.length - 1) : ne();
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
			let t = q.value === "video" || q.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Q.value && i, o = !0;
			n === "Delete" ? i && !e.shiftKey && !e.repeat && !e.isComposing && !e.defaultPrevented && !ee() && ut() : n === "Escape" && re.value?.closePanel?.() || (n === "Escape" ? at() : r === "c" && (e.ctrlKey || e.metaKey) && Q.value ? $e() : n === "ArrowLeft" && !e.shiftKey ? g(-1) : n === "ArrowRight" && !e.shiftKey ? g(1) : n === "ArrowLeft" && e.shiftKey && t ? h.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? h.value?.seekBy?.(5) : n === "Home" ? v(0) : n === "End" ? v(Y.value - 1) : n === " " && t ? h.value?.togglePlay?.() : n === "," && t ? h.value?.stepFrame?.(-1) : n === "." && t ? h.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? h.value?.setLoopA?.() : (n === "o" || n === "O") && t ? h.value?.setLoopB?.() : (n === "u" || n === "U") && t ? h.value?.clearLoop?.() : (n === "m" || n === "M") && t ? h.value?.toggleMute?.() : n === "]" && t ? h.value?.cycleRate?.(1) : n === "[" && t ? h.value?.cycleRate?.(-1) : n === "Tab" && e.shiftKey ? k() : n === "Tab" ? b.value = !b.value : n === "f" || n === "F" ? ot() : (n === "+" || n === "=") && q.value === "image" ? p.value?.zoomBy?.(1.25) : n === "-" && q.value === "image" ? p.value?.zoomBy?.(.8) : n === "0" && q.value === "image" && e.altKey ? p.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? ct(Number(n)) : r === "c" && i && Ie.value ? Ze() : r === "b" && i && Ie.value ? Ye() : r === "x" && i && Re.value ? Xe() : r === "z" && a ? X.zebra = !X.zebra : r === "s" && a ? X.scopes = nt(et, X.scopes) : r === "g" && i && Q.value ? X.grid = nt(tt, X.grid) : r === "p" && a ? X.probe = !X.probe : r === "l" && a ? X.loupe = !X.loupe : r === "r" && a ? Object.assign(X, Ce(), {
				loupeSize: X.loupeSize,
				loupeZoom: X.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function pt(e) {
			return i(e, 192) || "";
		}
		return (e, t) => {
			let n = le("MButton");
			return P(), C(ge, { to: "body" }, [H(_).open ? (P(), B("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: V(["mjr-assets-manager mjr-studio", {
					"is-inspector-closed": !b.value,
					"is-inspector-expanded": b.value && x.value
				}]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": H(r)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				w("header", en, [
					w("div", tn, [
						D(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.prev", "Previous (←)"),
							disabled: Y.value < 2,
							onClick: t[0] ||= (e) => H(g)(-1)
						}, {
							default: A(() => [...t[14] ||= [w("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						w("span", nn, L(H(_).index + 1) + " / " + L(Y.value), 1),
						D(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.next", "Next (→)"),
							disabled: Y.value < 2,
							onClick: t[1] ||= (e) => H(g)(1)
						}, {
							default: A(() => [...t[15] ||= [w("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					w("div", rn, [w("span", {
						class: "mjr-studio__filename",
						title: K.value?.filepath || K.value?.filename
					}, L(K.value?.filename), 9, an), w("span", on, L(ye.value), 1)]),
					w("div", sn, [
						q.value === "image" ? (P(), B(S, { key: 0 }, [
							w("span", {
								class: "mjr-studio-chip",
								title: H(r)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, L(Math.round(de.value * 100)) + "%", 9, cn),
							D(n, {
								type: "button",
								class: "mjr-studio-btn",
								title: H(r)("viewer.studio.fit", "Fit"),
								onClick: t[2] ||= (e) => p.value?.fit()
							}, {
								default: A(() => [...t[16] ||= [w("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							D(n, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: H(r)("viewer.studio.actualSize", "Actual size"),
								onClick: t[3] ||= (e) => p.value?.actualSize()
							}, {
								default: A(() => [...t[17] ||= [z("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							D(n, {
								type: "button",
								class: V(["mjr-studio-btn", { "is-on": I.value }]),
								title: H(r)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: t[4] ||= (e) => I.value = !I.value
							}, {
								default: A(() => [...t[18] ||= [w("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : O("", !0),
						Ie.value ? (P(), C(n, {
							key: 1,
							type: "button",
							class: V(["mjr-studio-btn", { "is-on": Re.value }]),
							title: H(r)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Ze
						}, {
							default: A(() => [...t[19] ||= [w("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : O("", !0),
						D(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.download", "Download"),
							onClick: st
						}, {
							default: A(() => [...t[20] ||= [w("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						D(n, {
							type: "button",
							class: V(["mjr-studio-btn", { "is-on": b.value }]),
							title: H(r)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: t[5] ||= (e) => b.value = !b.value
						}, {
							default: A(() => [...t[21] ||= [w("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						b.value ? (P(), C(n, {
							key: 2,
							type: "button",
							class: "mjr-studio-btn mjr-studio__resize-inspector",
							title: T.value,
							"aria-label": T.value,
							"aria-keyshortcuts": "Shift+Tab",
							onClick: k
						}, {
							default: A(() => [w("i", {
								class: V(["pi", x.value ? "pi-angle-double-right" : "pi-angle-double-left"]),
								"aria-hidden": "true"
							}, null, 2)]),
							_: 1
						}, 8, ["title", "aria-label"])) : O("", !0),
						D(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: ot
						}, {
							default: A(() => [...t[22] ||= [w("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						D(n, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: H(r)("viewer.studio.close", "Close (Esc)"),
							onClick: at
						}, {
							default: A(() => [...t[23] ||= [w("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				w("main", ln, [w("section", { class: V(["mjr-studio__stage", { "has-rail": Q.value }]) }, [
					He.value ? (P(), C(Qe, {
						key: 0,
						"filter-id": je,
						channel: H(X).channel,
						exposure: H(X).exposure,
						gamma: H(X).gamma,
						"subtract-src": Ve.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : O("", !0),
					q.value === "image" ? (P(), C(mt, {
						ref_key: "imageStage",
						ref: p,
						key: `img:${J.value}`,
						wipe: H(X).wipe,
						"onUpdate:wipe": t[6] ||= (e) => H(X).wipe = e,
						src: J.value,
						alt: G.value?.filename,
						checker: I.value,
						"media-filter": He.value,
						"compare-src": Be.value,
						compare: H(X).compare,
						class: V({ "is-probing": H(X).probe || H(X).loupe }),
						onZoom: t[7] ||= (e) => de.value = e,
						onLoaded: Ke,
						onDismiss: at
					}, {
						overlay: A(({ width: e, height: t }) => [H(X).zebra ? (P(), C(Qt, {
							key: 0,
							"get-source": We,
							threshold: H(X).zebraThreshold,
							tick: Ne.value
						}, null, 8, ["threshold", "tick"])) : O("", !0), D(it, {
							width: e,
							height: t,
							grid: H(X).grid,
							aspect: H(X).aspect,
							"mask-opacity": H(X).maskOpacity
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
					])) : q.value === "video" || q.value === "audio" ? (P(), C(we, {
						ref_key: "player",
						ref: h,
						key: `media:${J.value}`,
						wipe: H(X).wipe,
						"onUpdate:wipe": t[8] ||= (e) => H(X).wipe = e,
						src: J.value,
						kind: q.value,
						fps: be.value,
						"frame-count": Se.value,
						filename: G.value?.filename,
						"media-filter": He.value,
						"compare-src": Be.value,
						compare: H(X).compare,
						class: V({ "is-probing": H(X).probe || H(X).loupe }),
						"light-dismiss": "",
						onDismiss: at
					}, {
						overlay: A(({ width: e, height: t }) => [H(X).zebra ? (P(), C(Qt, {
							key: 0,
							"get-source": We,
							threshold: H(X).zebraThreshold,
							tick: Ne.value
						}, null, 8, ["threshold", "tick"])) : O("", !0), D(it, {
							width: e,
							height: t,
							grid: H(X).grid,
							aspect: H(X).aspect,
							"mask-opacity": H(X).maskOpacity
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
					])) : q.value === "model3d" ? (P(), C(ht, {
						key: `3d:${J.value}`,
						asset: G.value,
						src: J.value
					}, null, 8, ["asset", "src"])) : (P(), B("div", un, [t[24] ||= w("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), w("span", null, L(H(r)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Q.value ? (P(), C(Zt, {
						key: 5,
						ref_key: "toolRail",
						ref: re,
						tools: H(X),
						"onUpdate:tools": t[9] ||= (e) => he(X) ? X.value = e : X = e,
						"is-video": q.value === "video",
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
					])) : O("", !0),
					Q.value && H(X).scopes !== "off" ? (P(), C(Et, {
						key: 6,
						"get-source": We,
						mode: H(X).scopes,
						tick: Ne.value
					}, null, 8, ["mode", "tick"])) : O("", !0),
					Q.value && (H(X).probe || H(X).loupe) ? (P(), C(bt, {
						key: 7,
						"get-source": We,
						"get-box": Ge,
						probe: H(X).probe,
						loupe: H(X).loupe,
						"loupe-size": H(X).loupeSize,
						"loupe-zoom": H(X).loupeZoom,
						"media-filter": Ve.value ? "" : He.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : O("", !0)
				], 2), b.value && K.value ? (P(), B("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: t[13] ||= j(() => {}, ["stop"])
				}, [
					w("div", dn, [w("div", fn, [w("span", pn, L(H(r)("sidebar.rating", "Rating")), 1), (P(), C(y, {
						key: `r:${K.value.id}`,
						asset: K.value,
						"model-value": Ee.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (P(), C(se, {
						key: `t:${K.value.id}`,
						asset: K.value,
						"model-value": Oe.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					w("nav", mn, [
						D(n, {
							type: "button",
							role: "tab",
							class: V({ "is-active": N.value === "generation" }),
							onClick: t[10] ||= (e) => N.value = "generation"
						}, {
							default: A(() => [z(L(H(r)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						D(n, {
							type: "button",
							role: "tab",
							class: V({ "is-active": N.value === "workflow" }),
							onClick: t[11] ||= (e) => N.value = "workflow"
						}, {
							default: A(() => [z(L(H(r)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						D(n, {
							type: "button",
							role: "tab",
							class: V({ "is-active": N.value === "file" }),
							onClick: t[12] ||= (e) => N.value = "file"
						}, {
							default: A(() => [z(L(H(r)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					w("div", hn, [N.value === "generation" ? (P(), C(ae, {
						key: `g:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : N.value === "workflow" ? (P(), C(oe, {
						key: `w:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : (P(), C(ie, {
						key: `f:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"]))])
				], 32)) : O("", !0)]),
				Y.value > 1 ? (P(), B("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": H(r)("viewer.studio.filmstrip", "Filmstrip")
				}, [(P(!0), B(S, null, E(Ae.value, (e) => (P(), C(n, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: V(["mjr-studio__thumb", { "is-current": e.index === H(_).index }]),
					"aria-selected": e.index === H(_).index,
					title: e.asset?.filename,
					onClick: (t) => H(v)(e.index)
				}, {
					default: A(() => [pt(e.asset) ? (P(), B("img", {
						key: 0,
						src: pt(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, _n)) : (P(), B("i", vn)), H(Te)(e.asset) === "video" ? (P(), B("i", yn)) : O("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, gn)) : O("", !0)
			], 10, $t)) : O("", !0)]);
		};
	}
}), xn = /* @__PURE__ */ k({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function r(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			if (!n.length) return;
			let r = Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), i = String(t?.mode || "").trim().toLowerCase();
			re(n, r, i) && (t.handled = !0);
		}
		return T(() => {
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
		}), N(() => {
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
		}), (e, t) => (P(), B(S, null, [D(bn), D(Z)], 64));
	}
});
//#endregion
export { xn as default };
