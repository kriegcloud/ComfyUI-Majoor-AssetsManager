import { Gt as e, P as t, Zn as n, an as r, d as i, fr as a, l as o, o as s, or as c, w as l } from "./client-Bol340Aa.js";
import { a as u, i as d, m as f, r as p, s as ee } from "./floatingViewerManager-Bdj9FX2F.js";
import { w as m } from "./minimap-B9DpnGsj.js";
import { i as h, r as g, t as te } from "./events-CKNQKBLk.js";
import { G as _, H as v, U as ne, V as re, W as y, a as ie, i as ae, n as oe, r as se, t as ce } from "./TagsEditor-DuSDFJWd.js";
import { $ as b, A as x, B as le, C as S, D as C, E as w, H as T, J as ue, K as E, M as D, O, P as k, Q as A, S as j, T as M, U as N, V as de, W as P, X as F, Y as I, b as fe, gt as L, ht as R, j as z, k as B, lt as pe, mt as V, ot as me, pt as H, q as he, rt as ge, st as U, w as _e, z as W } from "./mjr-primevue-DzKZkDgl.js";
import { C as G, _ as K, a as ve, b as ye, c as q, d as J, f as be, g as xe, h as Se, i as Ce, l as we, m as Te, n as Ee, o as De, p as Oe, r as ke, s as Ae, t as je, u as Me, v as Y, x as Ne, y as Pe } from "./genInfo-CCwXoi_o.js";
//#endregion
//#region ui/vue/components/viewer/FloatingViewerHost.vue
var X = /* @__PURE__ */ k({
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
}), Fe = null, Ie = null;
function Le(e, t, n) {
	let r = e || document.createElement("canvas");
	return r.width !== t && (r.width = t), r.height !== n && (r.height = n), {
		c: r,
		ctx: r.getContext("2d", { willReadFrequently: !0 })
	};
}
function Z(e) {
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
function Q(e) {
	return e ? e instanceof HTMLVideoElement ? e.readyState >= 2 && e.videoWidth > 0 : e instanceof HTMLImageElement ? e.complete && e.naturalWidth > 0 : e.width > 0 : !1;
}
function Re(e, t = 256) {
	if (!Q(e)) return null;
	let { w: n, h: r } = Z(e), i = Ne(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = Le(Fe, i.w, i.h);
		return Fe = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function ze(e, t, n) {
	if (!Q(e)) return null;
	let { w: r, h: i } = Z(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = Le(Ie, 1, 1);
		if (Ie = t, !n) return null;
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
function Be(e, t, n, r, i) {
	if (!Q(t)) return !1;
	let a = e.getContext("2d");
	if (!a) return !1;
	let o = e.width / Math.max(1, i);
	try {
		return a.imageSmoothingEnabled = !1, a.fillStyle = "#111", a.fillRect(0, 0, e.width, e.height), a.drawImage(t, Math.floor(n - o / 2), Math.floor(r - o / 2), Math.ceil(o), Math.ceil(o), 0, 0, e.width, e.height), !0;
	} catch {
		return !1;
	}
}
async function Ve(e) {
	if (!Q(e)) return null;
	let { w: t, h: n } = Z(e), r = document.createElement("canvas");
	r.width = t, r.height = n;
	try {
		return r.getContext("2d")?.drawImage(e, 0, 0), await new Promise((e) => r.toBlob(e, "image/png"));
	} catch {
		return null;
	}
}
//#endregion
//#region ui/vue/components/viewer/studio/StudioFxDefs.vue?vue&type=script&setup=true&lang.ts
var He = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, Ue = ["id"], We = ["href"], Ge = ["in"], Ke = ["slope"], qe = ["slope"], Je = ["slope"], Ye = {
	in: "mjrExposed",
	result: "mjrGamma"
}, Xe = ["exponent"], Ze = ["exponent"], Qe = ["exponent"], $e = ["values"], et = /* @__PURE__ */ k({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let t = e, n = M(() => we(t.channel)), r = M(() => Se(t.exposure)), i = M(() => K(t.gamma));
		return (t, a) => (P(), B("svg", He, [w("defs", null, [w("filter", {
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
			}, null, 8, We), a[0] ||= x("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : O("", !0),
			w("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				w("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke),
				w("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, qe),
				w("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, Je)
			], 8, Ge),
			w("feComponentTransfer", Ye, [
				w("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Xe),
				w("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ze),
				w("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Qe)
			]),
			n.value ? (P(), B("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, $e)) : O("", !0)
		], 8, Ue)])]));
	}
}), tt = ["viewBox"], nt = ["d", "fill"], rt = [
	"x",
	"y",
	"width",
	"height"
], it = [
	"x1",
	"y1",
	"x2",
	"y2"
], at = [
	"x",
	"y",
	"width",
	"height"
], ot = /* @__PURE__ */ k({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = M(() => Y(t.width, t.height, t.grid)), r = M(() => q(t.width, t.height, t.aspect)), i = M(() => {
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
			}, null, 8, nt)) : O("", !0),
			r.value ? (P(), B("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt)) : O("", !0),
			(P(!0), B(S, null, E(n.value.lines, (e, t) => (P(), B("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, it))), 128)),
			(P(!0), B(S, null, E(n.value.rects, (e, t) => (P(), B("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, at))), 128))
		], 8, tt)) : O("", !0);
	}
}), st = ["src", "alt"], ct = ["src"], lt = ["src"], ut = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, dt = { class: "is-sep" }, ft = {
	key: 1,
	class: "mjr-studio-stage__error"
}, pt = .05, mt = 32, ht = 16, gt = /* @__PURE__ */ k({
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
		}), d = U(!0), f = U(!1), p = U(!1), ee = U(!1), m = null, h = null, g = M(() => !!r.compareSrc && r.compare !== "off"), te = M(() => g.value && r.compare === "side"), _ = M(() => g.value && (r.compare === "wipe" || r.compare === "wipeV")), v = M(() => g.value ? Me(r.compare) : null), ne = M(() => g.value && r.compare !== "subtract");
		function re() {
			return te.value ? c.value.w * 2 + ht : c.value.w;
		}
		function y() {
			let e = a.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function ie() {
			let { w: e, h: t } = y();
			return !c.value.w || !c.value.h || !e || !t ? 1 : Math.min(e / re(), t / c.value.h);
		}
		function ae() {
			d.value = !0, l.value = ie(), u.value = {
				x: te.value ? -((c.value.w + ht) / 2) * l.value : 0,
				y: 0
			}, i("zoom", l.value);
		}
		function oe(e, t) {
			let n = Math.max(pt, Math.min(mt, e)), { w: r, h: a } = y(), o = t ? t.x - r / 2 : 0, s = t ? t.y - a / 2 : 0, c = n / l.value;
			u.value = {
				x: o - (o - u.value.x) * c,
				y: s - (s - u.value.y) * c
			}, l.value = n, d.value = !1, i("zoom", l.value);
		}
		function se(e) {
			oe(l.value * e);
		}
		function ce() {
			oe(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function x() {
			d.value ? ce() : ae();
		}
		function le(e) {
			e.preventDefault();
			let t = a.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			oe(l.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function S(e) {
			e.button === 0 && (m = {
				x: e.clientX,
				y: e.clientY,
				ox: u.value.x,
				oy: u.value.y,
				id: e.pointerId,
				t: Date.now()
			}, p.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function C(e) {
			m && (u.value = {
				x: m.ox + e.clientX - m.x,
				y: m.oy + e.clientY - m.y
			}, Math.abs(e.clientX - m.x) + Math.abs(e.clientY - m.y) > 2 && (d.value = !1));
		}
		function ue(e) {
			let t = m;
			t && e.currentTarget?.releasePointerCapture?.(t.id), m = null, p.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === a.value && i("dismiss");
		}
		function E(e) {
			let t = o.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = r.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			i("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function D(e) {
			ee.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), E(e);
		}
		function k(e) {
			ee.value && E(e);
		}
		function A() {
			ee.value = !1;
		}
		function N(e) {
			let t = e.target;
			c.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, f.value = !1, i("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), ae();
		}
		let I = M(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), z = M(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), pe = M(() => {
			if (v.value) return { mixBlendMode: v.value };
			if (_.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), me = M(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return F(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), F(te, () => {
			d.value && ae();
		}), T(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && ae();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), de(() => h?.disconnect()), t({
			zoomBy: se,
			fit: ae,
			actualSize: ce,
			toggleFitActual: x,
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
			onWheel: le,
			onPointerdown: S,
			onPointermove: C,
			onPointerup: ue,
			onPointercancel: ue,
			onDblclick: x
		}, [
			b(w("div", {
				class: "mjr-studio-stage__box",
				style: R(I.value)
			}, [
				w("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: R(z.value)
				}, [(P(), B("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: N,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, st)), ne.value && !te.value ? (P(), B("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: R(pe.value)
				}, null, 12, ct)) : O("", !0)], 4),
				he(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				_.value ? (P(), B("div", {
					key: 0,
					class: V(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: R(me.value),
					onPointerdown: j(D, ["stop"]),
					onPointermove: k,
					onPointerup: A,
					onPointercancel: A,
					onDblclick: n[1] ||= j((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [w("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : O("", !0),
				ne.value && te.value ? (P(), B("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: R({
						left: `calc(100% + ${ht}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(P(), B("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, lt))], 4)) : O("", !0)
			], 4), [[fe, !f.value]]),
			g.value ? (P(), B("div", ut, [
				n[3] ||= w("span", null, "A", -1),
				w("span", dt, L(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= w("span", null, "B", -1)
			])) : O("", !0),
			f.value ? (P(), B("div", ft, [n[5] ||= w("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), w("span", null, L(e.alt), 1)])) : O("", !0)
		], 34));
	}
}), _t = /* @__PURE__ */ k({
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
		}), de(i), (e, t) => (P(), B("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= j(() => {}, ["stop"]),
			onPointerdown: t[1] ||= j(() => {}, ["stop"]),
			onContextmenu: t[2] ||= j(() => {}, ["prevent"])
		}, null, 544));
	}
}), vt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, yt = ["width", "height"], bt = { class: "is-dim" }, xt = { class: "is-dim" }, St = /* @__PURE__ */ k({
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
		let t = e, n = U(null), r = U(null), i = pe(null), a = 0, o = null;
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
			let { w: u, h: d } = Z(c), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Be(n.value, c, f, p, t.loupeZoom), t.probe) {
				let e = ze(c, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					...xe(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function c(e) {
			o = e, a ||= requestAnimationFrame(s);
		}
		return T(() => window.addEventListener("pointermove", c, { passive: !0 })), de(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (P(), B("div", vt, [e.loupe ? (P(), B("div", {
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
		}, null, 12, yt), a[0] ||= w("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : O("", !0), e.probe && i.value ? (P(), B("div", {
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
			w("span", bt, L(i.value.rgb), 1),
			w("span", xt, "L " + L(i.value.luma) + " · " + L(i.value.x) + "," + L(i.value.y), 1)
		], 4)) : O("", !0)])) : O("", !0);
	}
}), Ct = {
	class: "mjr-studio-scopes",
	"aria-label": "Scopes"
}, wt = {
	key: 0,
	class: "mjr-studio-scopes__panel"
}, Tt = { class: "mjr-studio-scopes__label" }, Et = {
	key: 1,
	class: "mjr-studio-scopes__panel"
}, Dt = { class: "mjr-studio-scopes__label" }, Ot = /* @__PURE__ */ k({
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
			let o = be(e, t, n, 256), s = a.createImageData(o.columns, 256);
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
			let e = Re(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && a(e.data), (t.mode === "wave" || t.mode === "both") && o(e.data, e.width, e.height));
		}
		return F(() => [t.tick, t.mode], () => requestAnimationFrame(s)), T(s), (t, a) => (P(), B("div", Ct, [e.mode === "hist" || e.mode === "both" ? (P(), B("div", wt, [w("span", Tt, L(H(r)("viewer.studio.histogram", "Histogram")), 1), w("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : O("", !0), e.mode === "wave" || e.mode === "both" ? (P(), B("div", Et, [w("span", Dt, L(H(r)("viewer.studio.waveform", "Waveform")), 1), w("canvas", {
			ref_key: "wave",
			ref: i,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : O("", !0)]));
	}
}), kt = ["title"], At = { class: "mjr-studio-slider__head" }, jt = { class: "mjr-studio-slider__value" }, Mt = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], $ = /* @__PURE__ */ k({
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
		}, [w("div", At, [w("span", null, L(e.label), 1), w("span", jt, L(o.value), 1)]), w("div", {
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
		}, null, 4)], 40, Mt)], 40, kt));
	}
}), Nt = ["aria-label"], Pt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Ft = { class: "mjr-studio-rail__title" }, It = { class: "mjr-studio-seg" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-rail__title" }, zt = { class: "mjr-studio-seg" }, Bt = { class: "mjr-studio-rail__title" }, Vt = { class: "mjr-studio-seg is-wrap" }, Ht = { class: "mjr-studio-rail__title" }, Ut = { class: "mjr-studio-seg is-wrap" }, Wt = { class: "mjr-studio-rail__title" }, Gt = { class: "mjr-studio-seg is-wrap" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-rail__title" }, Jt = { class: "mjr-studio-seg is-wrap" }, Yt = { class: "mjr-studio-rail__b" }, Xt = ["title"], Zt = { class: "mjr-studio-seg" }, Qt = /* @__PURE__ */ k({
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
		], ee = M(() => Ae.filter((e) => !(a.isVideo && e.imageOnly))), m = M(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
		function h(e, t) {
			if (s.value === e) {
				s.value = null;
				return;
			}
			let n = t.currentTarget, r = l.value?.getBoundingClientRect().top ?? 0;
			c.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), s.value = e;
		}
		function g() {
			let e = Te();
			i.value.exposure = e.exposure, i.value.gamma = e.gamma;
		}
		function te() {
			let e = Te();
			Object.assign(i.value, {
				...e,
				loupeSize: i.value.loupeSize,
				loupeZoom: i.value.loupeZoom
			}), s.value = null;
		}
		function _(e) {
			i.value.compare = i.value.compare === e ? "off" : e;
		}
		function v(e) {
			s.value && (l.value?.contains(e.target) || (s.value = null));
		}
		T(() => {
			document.addEventListener("pointerdown", v, !0);
		}), de(() => {
			document.removeEventListener("pointerdown", v, !0);
		});
		let ne = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, re = (e) => e.toFixed(2), y = (e) => `${Math.round(e * 100)}%`, ie = (e) => `${e}×`, ae = (e) => `${e}px`;
		function oe() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return t({ closePanel: oe }), (t, n) => {
			let a = ue("MButton");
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
						}, null, -1), i.value.channel === "rgb" ? O("", !0) : (P(), B("span", Pt, L(i.value.channel.toUpperCase()), 1))]),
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
					onClick: te
				}, {
					default: A(() => [...n[40] ||= [w("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Nt), s.value ? (P(), B("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: R({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (P(), B(S, { key: 0 }, [w("div", Ft, L(H(r)("viewer.studio.channels", "Channels")), 1), w("div", It, [(P(), B(S, null, E(u, (e) => D(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: A(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (P(), B(S, { key: 1 }, [
				w("div", Lt, L(H(r)("viewer.studio.exposure", "Exposure / gamma")), 1),
				D($, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => i.value.exposure = e,
					label: H(r)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: ne
				}, null, 8, ["modelValue", "label"]),
				D($, {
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
					onClick: g
				}, {
					default: A(() => [z(L(H(r)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (P(), B(S, { key: 2 }, [
				w("div", Rt, L(H(r)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				w("div", zt, [D(a, {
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
				D($, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => i.value.zebraThreshold = e,
					label: H(r)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: y
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (P(), B(S, { key: 3 }, [w("div", Bt, L(H(r)("viewer.studio.scopes", "Scopes (S)")), 1), w("div", Vt, [(P(), B(S, null, E(d, (e) => D(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: A(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (P(), B(S, { key: 4 }, [w("div", Ht, L(H(r)("viewer.studio.grid", "Guides (G)")), 1), w("div", Ut, [(P(), B(S, null, E(f, (e) => D(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: A(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (P(), B(S, { key: 5 }, [
				w("div", Wt, L(H(r)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				w("div", Gt, [(P(), B(S, null, E(p, (e) => D(a, {
					key: e.value,
					type: "button",
					class: V({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: A(() => [z(L(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				D($, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => i.value.maskOpacity = e,
					label: H(r)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: y
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (P(), B(S, { key: 6 }, [
				w("div", Kt, L(H(r)("viewer.studio.loupeTitle", "Loupe")), 1),
				D($, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => i.value.loupeZoom = e,
					label: H(r)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ie
				}, null, 8, ["modelValue", "label"]),
				D($, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => i.value.loupeSize = e,
					label: H(r)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: ae
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (P(), B(S, { key: 7 }, [
				w("div", qt, L(H(r)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				w("div", Jt, [(P(!0), B(S, null, E(ee.value, (e) => (P(), C(a, {
					key: e.value,
					type: "button",
					class: V({ "is-on": i.value.compare === e.value }),
					onClick: (t) => _(e.value)
				}, {
					default: A(() => [z(L(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				w("div", Yt, [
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
					}, L(e.compareName || "—"), 9, Xt),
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
				w("div", Zt, [D(a, {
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
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (P(), C($, {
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
}), $t = /* @__PURE__ */ k({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = U(null), r = 0;
		function i() {
			let e = n.value, i = Re(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = Oe(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return F(() => [t.tick, t.threshold], i), T(i), (e, t) => (P(), B("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "mjr-studio-zebra",
			"aria-hidden": "true"
		}, null, 512));
	}
}), en = ["aria-label"], tn = { class: "mjr-studio__header" }, nn = { class: "mjr-studio__nav" }, rn = { class: "mjr-studio__counter" }, an = { class: "mjr-studio__title" }, on = ["title"], sn = { class: "mjr-studio__summary" }, cn = { class: "mjr-studio__actions" }, ln = ["title"], un = { class: "mjr-studio__body" }, dn = {
	key: 4,
	class: "mjr-studio__unsupported"
}, fn = { class: "mjr-studio__review" }, pn = { class: "mjr-studio__review-row" }, mn = { class: "mjr-studio__label" }, hn = {
	class: "mjr-studio__tabs",
	role: "tablist"
}, gn = { class: "mjr-studio__tab-body" }, _n = ["aria-label"], vn = ["src"], yn = {
	key: 1,
	class: "pi pi-file",
	"aria-hidden": "true"
}, bn = {
	key: 2,
	class: "pi pi-play mjr-studio__thumb-badge",
	"aria-hidden": "true"
}, xn = /* @__PURE__ */ k({
	__name: "StudioViewer",
	setup(u) {
		let d = U(null), p = U(null), g = U(null), ne = U(null), b = U(!0), x = U(!1), T = M(() => x.value ? r("viewer.studio.restoreInspector", "Restore Generation info (Shift+Tab)") : r("viewer.studio.expandInspector", "Expand Generation info (Shift+Tab)"));
		function k() {
			x.value = !b.value || !x.value, b.value = !0;
		}
		let N = U("generation"), I = U(!1), fe = U(1), R = pe(null), he = pe(null), W = null, G = M(() => _.assets[_.index] ?? null), K = M(() => R.value ?? G.value), q = M(() => De(G.value)), J = M(() => G.value ? n(G.value) : ""), be = M(() => _.assets.length), xe = M(() => ke(K.value)), Se = M(() => ve(K.value, he.value)), we = M(() => Number(he.value?.frame_count) || null), Oe = M(() => Number(K.value?.rating) || 0), Ae = M(() => Array.isArray(K.value?.tags) ? K.value.tags : []), Me = M(() => {
			let { start: e, end: t } = Ce(be.value, _.index);
			return _.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), Y = me(Te()), Ne = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, X = U(null), Fe = U(0), Ie = null, Le = -1, Z = M(() => q.value === "image" || q.value === "video"), Q = M(() => {
			if (!Z.value) return null;
			let e = X.value, t = _.assets, n = _.index;
			return e != null && e !== n && t[e] && De(t[e]) === q.value ? e : ye(t, n, 1, (e) => De(e) === q.value);
		}), Re = M(() => Q.value != null), ze = M(() => Q.value == null ? null : _.assets[Q.value]), Be = M(() => Y.compare !== "off" && !!ze.value), He = M(() => Be.value && ze.value ? n(ze.value) : null), Ue = M(() => Be.value && Y.compare === "subtract" && q.value === "image" ? He.value : null), We = M(() => Z.value && (Pe(Y) || Ue.value) ? `url(#${Ne})` : ""), Ge = M(() => Z.value && (Y.zebra || Y.scopes !== "off"));
		function Ke() {
			return q.value === "image" ? p.value?.getSource?.() ?? null : q.value === "video" ? g.value?.getSource?.() ?? null : null;
		}
		function qe() {
			return q.value === "image" ? p.value?.getBox?.() ?? null : q.value === "video" ? g.value?.getBox?.() ?? null : null;
		}
		function Je() {
			Fe.value += 1;
		}
		function Ye() {
			Ie && clearInterval(Ie), Ie = null;
		}
		F([
			Ge,
			q,
			() => _.open
		], ([e, t, n]) => {
			Ye(), e && n && t === "video" && (Le = -1, Ie = setInterval(() => {
				let e = Ke()?.currentTime ?? -1;
				e !== Le && (Le = e, Je());
			}, 120));
		}, { immediate: !0 }), F(Ge, (e) => {
			e && le(Je);
		});
		function Xe(e) {
			let t = Q.value ?? _.index, n = ye(_.assets, t, e, (e, t) => t !== _.index && De(e) === q.value);
			n != null && (X.value = n);
		}
		function Ze() {
			X.value = _.index;
			let e = ye(_.assets, _.index, 1, (e) => De(e) === q.value);
			e != null && v(e), Y.compare === "off" && (Y.compare = "wipe");
		}
		function Qe() {
			let e = Q.value;
			e != null && (X.value = _.index, v(e));
		}
		function $e() {
			Re.value && (Y.compare = Y.compare === "off" ? "wipe" : "off");
		}
		async function tt() {
			let t = await Ve(Ke()), n = window.ClipboardItem;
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
		let nt = [
			"off",
			"hist",
			"wave",
			"both"
		], rt = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function it(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		F(() => _.session, () => {
			X.value = null, Y.compare = _.compare || "off", le(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && ht(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function at(e) {
			if (W?.abort(), R.value = null, he.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			W = t;
			try {
				let n = await je(e, {
					getAssetMetadata: s,
					getFileMetadataScoped: o,
					signal: t?.signal
				});
				W === t && G.value === e && (R.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = De(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await i(e.id, t ? { signal: t.signal } : {});
				W === t && n?.ok && (he.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		F(G, (e) => void at(e), { immediate: !0 }), F(() => _.open, async (e) => {
			e ? (await le(), d.value?.focus?.(), window.addEventListener("keydown", vt, !0)) : (window.removeEventListener("keydown", vt, !0), Ye(), g.value?.release?.(), W?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), de(() => {
			window.removeEventListener("keydown", vt, !0), Ye(), W?.abort();
		});
		function st() {
			let e = G.value;
			re(), e?.id != null && window.dispatchEvent(new CustomEvent(h, { detail: { assetId: String(e.id) } }));
		}
		function ct() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		let lt = U(!1);
		async function ut() {
			let e = K.value;
			if (e && !lt.value) {
				lt.value = !0;
				try {
					await m(e) && st();
				} finally {
					lt.value = !1;
				}
			}
		}
		function dt() {
			if (!J.value) return;
			let e = document.createElement("a");
			e.href = J.value, e.download = String(G.value?.filename || ""), e.click();
		}
		async function ft(t) {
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
		let pt = !1;
		async function mt() {
			let n = G.value;
			if (pt || !n || !n.id && !n.filepath) return;
			let { session: i, assets: o } = _, s = f();
			pt = !0;
			try {
				let c = await t(n);
				if (!c?.ok) {
					e(c?.error || r("toast.fileDeleteFailed"), "error");
					return;
				}
				if (a(n.id) || s?._mjrRefreshGrid?.(), _.session !== i) return;
				let l = o.indexOf(n);
				if (l < 0) return;
				let u = _.index, d = X.value;
				d === l ? X.value = null : d != null && d > l && (X.value = d - 1), o.splice(l, 1), o.length ? _.index = Math.min(u - Number(l < u), o.length - 1) : re();
			} catch {
				e(r("toast.fileDeleteFailed"), "error");
			} finally {
				pt = !1;
			}
		}
		function ht(e) {
			let t = e;
			return !!t?.isContentEditable || !!t?.closest?.("input, textarea, select, [contenteditable], [role=textbox]");
		}
		function vt(e) {
			if (!_.open) return;
			if (ht(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = q.value === "video" || q.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Z.value && i, o = !0;
			n === "Delete" ? i && !e.shiftKey && !e.repeat && !e.isComposing && !e.defaultPrevented && !ee() && mt() : n === "Escape" && ne.value?.closePanel?.() || (n === "Escape" ? st() : r === "c" && (e.ctrlKey || e.metaKey) && Z.value ? tt() : n === "ArrowLeft" && !e.shiftKey ? y(-1) : n === "ArrowRight" && !e.shiftKey ? y(1) : n === "ArrowLeft" && e.shiftKey && t ? g.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? g.value?.seekBy?.(5) : n === "Home" ? v(0) : n === "End" ? v(be.value - 1) : n === " " && t ? g.value?.togglePlay?.() : n === "," && t ? g.value?.stepFrame?.(-1) : n === "." && t ? g.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? g.value?.setLoopA?.() : (n === "o" || n === "O") && t ? g.value?.setLoopB?.() : (n === "u" || n === "U") && t ? g.value?.clearLoop?.() : (n === "m" || n === "M") && t ? g.value?.toggleMute?.() : n === "]" && t ? g.value?.cycleRate?.(1) : n === "[" && t ? g.value?.cycleRate?.(-1) : n === "Tab" && e.shiftKey ? k() : n === "Tab" ? b.value = !b.value : n === "f" || n === "F" ? ct() : (n === "+" || n === "=") && q.value === "image" ? p.value?.zoomBy?.(1.25) : n === "-" && q.value === "image" ? p.value?.zoomBy?.(.8) : n === "0" && q.value === "image" && e.altKey ? p.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? ft(Number(n)) : r === "c" && i && Re.value ? $e() : r === "b" && i && Re.value ? Ze() : r === "x" && i && Be.value ? Qe() : r === "z" && a ? Y.zebra = !Y.zebra : r === "s" && a ? Y.scopes = it(nt, Y.scopes) : r === "g" && i && Z.value ? Y.grid = it(rt, Y.grid) : r === "p" && a ? Y.probe = !Y.probe : r === "l" && a ? Y.loupe = !Y.loupe : r === "r" && a ? Object.assign(Y, Te(), {
				loupeSize: Y.loupeSize,
				loupeZoom: Y.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function yt(e) {
			return c(e, 192) || "";
		}
		return (e, t) => {
			let n = ue("MButton");
			return P(), C(_e, { to: "body" }, [H(_).open ? (P(), B("div", {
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
				w("header", tn, [
					w("div", nn, [
						D(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.prev", "Previous (←)"),
							disabled: be.value < 2,
							onClick: t[0] ||= (e) => H(y)(-1)
						}, {
							default: A(() => [...t[14] ||= [w("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						w("span", rn, L(H(_).index + 1) + " / " + L(be.value), 1),
						D(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.next", "Next (→)"),
							disabled: be.value < 2,
							onClick: t[1] ||= (e) => H(y)(1)
						}, {
							default: A(() => [...t[15] ||= [w("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					w("div", an, [w("span", {
						class: "mjr-studio__filename",
						title: K.value?.filepath || K.value?.filename
					}, L(K.value?.filename), 9, on), w("span", sn, L(xe.value), 1)]),
					w("div", cn, [
						q.value === "image" ? (P(), B(S, { key: 0 }, [
							w("span", {
								class: "mjr-studio-chip",
								title: H(r)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, L(Math.round(fe.value * 100)) + "%", 9, ln),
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
						Re.value ? (P(), C(n, {
							key: 1,
							type: "button",
							class: V(["mjr-studio-btn", { "is-on": Be.value }]),
							title: H(r)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: $e
						}, {
							default: A(() => [...t[19] ||= [w("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : O("", !0),
						D(n, {
							type: "button",
							class: "mjr-studio-btn mjr-open-workflow-btn",
							disabled: !K.value || lt.value,
							"aria-busy": lt.value,
							title: H(r)("tooltip.openAssetWorkflow", "Open this media's saved workflow or execution settings in a new ComfyUI tab"),
							onClick: ut
						}, {
							default: A(() => [...t[20] ||= [w("i", {
								class: "pi pi-sitemap",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, [
							"disabled",
							"aria-busy",
							"title"
						]),
						D(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.download", "Download"),
							onClick: dt
						}, {
							default: A(() => [...t[21] ||= [w("i", {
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
							default: A(() => [...t[22] ||= [w("i", {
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
							onClick: ct
						}, {
							default: A(() => [...t[23] ||= [w("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						D(n, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: H(r)("viewer.studio.close", "Close (Esc)"),
							onClick: st
						}, {
							default: A(() => [...t[24] ||= [w("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				w("main", un, [w("section", { class: V(["mjr-studio__stage", { "has-rail": Z.value }]) }, [
					We.value ? (P(), C(et, {
						key: 0,
						"filter-id": Ne,
						channel: H(Y).channel,
						exposure: H(Y).exposure,
						gamma: H(Y).gamma,
						"subtract-src": Ue.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : O("", !0),
					q.value === "image" ? (P(), C(gt, {
						ref_key: "imageStage",
						ref: p,
						key: `img:${J.value}`,
						wipe: H(Y).wipe,
						"onUpdate:wipe": t[6] ||= (e) => H(Y).wipe = e,
						src: J.value,
						alt: G.value?.filename,
						checker: I.value,
						"media-filter": We.value,
						"compare-src": He.value,
						compare: H(Y).compare,
						class: V({ "is-probing": H(Y).probe || H(Y).loupe }),
						onZoom: t[7] ||= (e) => fe.value = e,
						onLoaded: Je,
						onDismiss: st
					}, {
						overlay: A(({ width: e, height: t }) => [H(Y).zebra ? (P(), C($t, {
							key: 0,
							"get-source": Ke,
							threshold: H(Y).zebraThreshold,
							tick: Fe.value
						}, null, 8, ["threshold", "tick"])) : O("", !0), D(ot, {
							width: e,
							height: t,
							grid: H(Y).grid,
							aspect: H(Y).aspect,
							"mask-opacity": H(Y).maskOpacity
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
					])) : q.value === "video" || q.value === "audio" ? (P(), C(Ee, {
						ref_key: "player",
						ref: g,
						key: `media:${J.value}`,
						wipe: H(Y).wipe,
						"onUpdate:wipe": t[8] ||= (e) => H(Y).wipe = e,
						src: J.value,
						kind: q.value,
						fps: Se.value,
						"frame-count": we.value,
						filename: G.value?.filename,
						"media-filter": We.value,
						"compare-src": He.value,
						compare: H(Y).compare,
						class: V({ "is-probing": H(Y).probe || H(Y).loupe }),
						"light-dismiss": "",
						onDismiss: st
					}, {
						overlay: A(({ width: e, height: t }) => [H(Y).zebra ? (P(), C($t, {
							key: 0,
							"get-source": Ke,
							threshold: H(Y).zebraThreshold,
							tick: Fe.value
						}, null, 8, ["threshold", "tick"])) : O("", !0), D(ot, {
							width: e,
							height: t,
							grid: H(Y).grid,
							aspect: H(Y).aspect,
							"mask-opacity": H(Y).maskOpacity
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
					])) : q.value === "model3d" ? (P(), C(_t, {
						key: `3d:${J.value}`,
						asset: G.value,
						src: J.value
					}, null, 8, ["asset", "src"])) : (P(), B("div", dn, [t[25] ||= w("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), w("span", null, L(H(r)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Z.value ? (P(), C(Qt, {
						key: 5,
						ref_key: "toolRail",
						ref: ne,
						tools: H(Y),
						"onUpdate:tools": t[9] ||= (e) => ge(Y) ? Y.value = e : Y = e,
						"is-video": q.value === "video",
						"can-analyse": Z.value,
						"can-compare": Re.value,
						"compare-name": ze.value?.filename,
						onCycleB: Xe,
						onPinB: Ze,
						onSwap: Qe,
						onCopy: tt
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : O("", !0),
					Z.value && H(Y).scopes !== "off" ? (P(), C(Ot, {
						key: 6,
						"get-source": Ke,
						mode: H(Y).scopes,
						tick: Fe.value
					}, null, 8, ["mode", "tick"])) : O("", !0),
					Z.value && (H(Y).probe || H(Y).loupe) ? (P(), C(St, {
						key: 7,
						"get-source": Ke,
						"get-box": qe,
						probe: H(Y).probe,
						loupe: H(Y).loupe,
						"loupe-size": H(Y).loupeSize,
						"loupe-zoom": H(Y).loupeZoom,
						"media-filter": Ue.value ? "" : We.value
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
					w("div", fn, [w("div", pn, [w("span", mn, L(H(r)("sidebar.rating", "Rating")), 1), (P(), C(oe, {
						key: `r:${K.value.id}`,
						asset: K.value,
						"model-value": Oe.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (P(), C(ce, {
						key: `t:${K.value.id}`,
						asset: K.value,
						"model-value": Ae.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					w("nav", hn, [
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
					w("div", gn, [N.value === "generation" ? (P(), C(ae, {
						key: `g:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : N.value === "workflow" ? (P(), C(se, {
						key: `w:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : (P(), C(ie, {
						key: `f:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"]))])
				], 32)) : O("", !0)]),
				be.value > 1 ? (P(), B("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": H(r)("viewer.studio.filmstrip", "Filmstrip")
				}, [(P(!0), B(S, null, E(Me.value, (e) => (P(), C(n, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: V(["mjr-studio__thumb", { "is-current": e.index === H(_).index }]),
					"aria-selected": e.index === H(_).index,
					title: e.asset?.filename,
					onClick: (t) => H(v)(e.index)
				}, {
					default: A(() => [yt(e.asset) ? (P(), B("img", {
						key: 0,
						src: yt(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, vn)) : (P(), B("i", yn)), H(De)(e.asset) === "video" ? (P(), B("i", bn)) : O("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, _n)) : O("", !0)
			], 10, en)) : O("", !0)]);
		};
	}
}), Sn = /* @__PURE__ */ k({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function r(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			if (!n.length) return;
			let r = Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), i = String(t?.mode || "").trim().toLowerCase();
			ne(n, r, i) && (t.handled = !0);
		}
		return T(() => {
			try {
				p();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener(g.OPEN_VIEWER, r);
			} catch (e) {
				console.debug?.(e);
			}
			n("ready");
		}), N(() => {
			try {
				window.removeEventListener(g.OPEN_VIEWER, r);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				d();
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, t) => (P(), B(S, null, [D(xn), D(X)], 64));
	}
});
//#endregion
export { Sn as default };
