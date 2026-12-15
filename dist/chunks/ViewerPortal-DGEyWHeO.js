import { Gt as e, P as t, Xn as n, an as r, ar as i, d as a, dr as o, l as s, o as c, w as l } from "./client-CvWjSg-O.js";
import { a as u, i as d, m as f, r as p, s as ee } from "./floatingViewerManager-BvxVeyV2.js";
import { i as m, r as h, t as te } from "./events-CKNQKBLk.js";
import { G as g, H as _, U as ne, V as re, W as ie, a as ae, i as oe, n as v, r as se, t as ce } from "./TagsEditor-BCcAxcJl.js";
import { $ as y, A as b, B as le, C as x, D as S, E as C, H as w, J as ue, K as T, M as E, O as D, P as O, Q as k, S as A, T as j, U as M, V as de, W as N, X as P, Y as F, b as I, gt as L, ht as R, j as z, k as B, lt as fe, mt as V, ot as pe, pt as H, q as U, rt as me, st as W, w as he, z as G } from "./mjr-primevue-DzKZkDgl.js";
import { C as K, _ as q, a as ge, b as _e, c as ve, d as ye, f as be, g as xe, h as Se, i as Ce, l as we, m as Te, n as Ee, o as J, p as Y, r as De, s as Oe, t as ke, u as X, v as Ae, x as je, y as Me } from "./genInfo-DQ2wr5E_.js";
//#endregion
//#region ui/vue/components/viewer/FloatingViewerHost.vue
var Ne = /* @__PURE__ */ O({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = W(null), n = null;
		return w(() => {
			n = u(t.value);
		}), M(() => {
			n?.(), n = null;
		}), (e, n) => (N(), B("div", {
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
}), Z = null, Pe = null;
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
		let { c: t, ctx: n } = Fe(Z, i.w, i.h);
		return Z = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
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
}, Je = ["exponent"], Ye = ["exponent"], Xe = ["exponent"], Ze = ["values"], Qe = /* @__PURE__ */ O({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let t = e, n = j(() => we(t.channel)), r = j(() => Se(t.exposure)), i = j(() => q(t.gamma));
		return (t, a) => (N(), B("svg", Be, [C("defs", null, [C("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (N(), B(x, { key: 0 }, [C("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, He), a[0] ||= b("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : D("", !0),
			C("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				C("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, We),
				C("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, Ge),
				C("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke)
			], 8, Ue),
			C("feComponentTransfer", qe, [
				C("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Je),
				C("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ye),
				C("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Xe)
			]),
			n.value ? (N(), B("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, Ze)) : D("", !0)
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
], it = /* @__PURE__ */ O({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = j(() => Ae(t.width, t.height, t.grid)), r = j(() => ve(t.width, t.height, t.aspect)), i = j(() => {
			let e = r.value;
			if (!e) return "";
			let { width: n, height: i } = t;
			return `M0 0H${n}V${i}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), a = j(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!r.value));
		return (t, o) => a.value ? (N(), B("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			i.value ? (N(), B("path", {
				key: 0,
				d: i.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, et)) : D("", !0),
			r.value ? (N(), B("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, tt)) : D("", !0),
			(N(!0), B(x, null, T(n.value.lines, (e, t) => (N(), B("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt))), 128)),
			(N(!0), B(x, null, T(n.value.rects, (e, t) => (N(), B("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt))), 128))
		], 8, $e)) : D("", !0);
	}
}), at = ["src", "alt"], ot = ["src"], st = ["src"], ct = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, lt = { class: "is-sep" }, ut = {
	key: 1,
	class: "mjr-studio-stage__error"
}, dt = .05, ft = 32, pt = 16, mt = /* @__PURE__ */ O({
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
		}), d = W(!0), f = W(!1), p = W(!1), ee = W(!1), m = null, h = null, te = j(() => !!r.compareSrc && r.compare !== "off"), g = j(() => te.value && r.compare === "side"), _ = j(() => te.value && (r.compare === "wipe" || r.compare === "wipeV")), ne = j(() => te.value ? X(r.compare) : null), re = j(() => te.value && r.compare !== "subtract");
		function ie() {
			return g.value ? c.value.w * 2 + pt : c.value.w;
		}
		function ae() {
			let e = a.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function oe() {
			let { w: e, h: t } = ae();
			return !c.value.w || !c.value.h || !e || !t ? 1 : Math.min(e / ie(), t / c.value.h);
		}
		function v() {
			d.value = !0, l.value = oe(), u.value = {
				x: g.value ? -((c.value.w + pt) / 2) * l.value : 0,
				y: 0
			}, i("zoom", l.value);
		}
		function se(e, t) {
			let n = Math.max(dt, Math.min(ft, e)), { w: r, h: a } = ae(), o = t ? t.x - r / 2 : 0, s = t ? t.y - a / 2 : 0, c = n / l.value;
			u.value = {
				x: o - (o - u.value.x) * c,
				y: s - (s - u.value.y) * c
			}, l.value = n, d.value = !1, i("zoom", l.value);
		}
		function ce(e) {
			se(l.value * e);
		}
		function b() {
			se(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function le() {
			d.value ? b() : v();
		}
		function x(e) {
			e.preventDefault();
			let t = a.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			se(l.value * n, t ? {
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
		function ue(e) {
			m && (u.value = {
				x: m.ox + e.clientX - m.x,
				y: m.oy + e.clientY - m.y
			}, Math.abs(e.clientX - m.x) + Math.abs(e.clientY - m.y) > 2 && (d.value = !1));
		}
		function T(e) {
			let t = m;
			t && e.currentTarget?.releasePointerCapture?.(t.id), m = null, p.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === a.value && i("dismiss");
		}
		function E(e) {
			let t = o.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = r.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			i("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function O(e) {
			ee.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), E(e);
		}
		function k(e) {
			ee.value && E(e);
		}
		function M() {
			ee.value = !1;
		}
		function F(e) {
			let t = e.target;
			c.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, f.value = !1, i("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), v();
		}
		let z = j(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), fe = j(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), pe = j(() => {
			if (ne.value) return { mixBlendMode: ne.value };
			if (_.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), H = j(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return P(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), P(g, () => {
			d.value && v();
		}), w(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && v();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), de(() => h?.disconnect()), t({
			zoomBy: ce,
			fit: v,
			actualSize: b,
			toggleFitActual: le,
			getSource: () => s.value && !f.value ? s.value : null,
			getBox: () => o.value,
			naturalSize: () => ({ ...c.value })
		}), (t, n) => (N(), B("div", {
			ref_key: "stage",
			ref: a,
			class: V(["mjr-studio-stage", {
				"is-checker": e.checker,
				"is-dragging": p.value
			}]),
			onWheel: x,
			onPointerdown: S,
			onPointermove: ue,
			onPointerup: T,
			onPointercancel: T,
			onDblclick: le
		}, [
			y(C("div", {
				class: "mjr-studio-stage__box",
				style: R(z.value)
			}, [
				C("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: R(fe.value)
				}, [(N(), B("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: F,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, at)), re.value && !g.value ? (N(), B("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: R(pe.value)
				}, null, 12, ot)) : D("", !0)], 4),
				U(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				_.value ? (N(), B("div", {
					key: 0,
					class: V(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: R(H.value),
					onPointerdown: A(O, ["stop"]),
					onPointermove: k,
					onPointerup: M,
					onPointercancel: M,
					onDblclick: n[1] ||= A((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [C("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : D("", !0),
				re.value && g.value ? (N(), B("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: R({
						left: `calc(100% + ${pt}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(N(), B("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, st))], 4)) : D("", !0)
			], 4), [[I, !f.value]]),
			te.value ? (N(), B("div", ct, [
				n[3] ||= C("span", null, "A", -1),
				C("span", lt, L(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= C("span", null, "B", -1)
			])) : D("", !0),
			f.value ? (N(), B("div", ut, [n[5] ||= C("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), C("span", null, L(e.alt), 1)])) : D("", !0)
		], 34));
	}
}), ht = /* @__PURE__ */ O({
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
		return w(() => {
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
		}), de(i), (e, t) => (N(), B("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= A(() => {}, ["stop"]),
			onPointerdown: t[1] ||= A(() => {}, ["stop"]),
			onContextmenu: t[2] ||= A(() => {}, ["prevent"])
		}, null, 544));
	}
}), gt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, _t = ["width", "height"], vt = { class: "is-dim" }, yt = { class: "is-dim" }, bt = /* @__PURE__ */ O({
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
		let t = e, n = W(null), r = W(null), i = fe(null), a = 0, o = null;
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
					...xe(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function c(e) {
			o = e, a ||= requestAnimationFrame(s);
		}
		return w(() => window.addEventListener("pointermove", c, { passive: !0 })), de(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (N(), B("div", gt, [e.loupe ? (N(), B("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: R({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + 18}px`,
				width: `${e.loupeSize}px`,
				height: `${e.loupeSize}px`
			})
		}, [C("canvas", {
			ref_key: "loupeCanvas",
			ref: n,
			width: e.loupeSize,
			height: e.loupeSize,
			style: R(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, _t), a[0] ||= C("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : D("", !0), e.probe && i.value ? (N(), B("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: R({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			C("span", {
				class: "mjr-studio-probe__swatch",
				style: R({ background: i.value.hex })
			}, null, 4),
			C("span", null, L(i.value.hex), 1),
			C("span", vt, L(i.value.rgb), 1),
			C("span", yt, "L " + L(i.value.luma) + " · " + L(i.value.x) + "," + L(i.value.y), 1)
		], 4)) : D("", !0)])) : D("", !0);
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
}, Tt = { class: "mjr-studio-scopes__label" }, Et = /* @__PURE__ */ O({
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
			let i = ye(e);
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
			let e = Ie(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && a(e.data), (t.mode === "wave" || t.mode === "both") && o(e.data, e.width, e.height));
		}
		return P(() => [t.tick, t.mode], () => requestAnimationFrame(s)), w(s), (t, a) => (N(), B("div", xt, [e.mode === "hist" || e.mode === "both" ? (N(), B("div", St, [C("span", Ct, L(H(r)("viewer.studio.histogram", "Histogram")), 1), C("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : D("", !0), e.mode === "wave" || e.mode === "both" ? (N(), B("div", wt, [C("span", Tt, L(H(r)("viewer.studio.waveform", "Waveform")), 1), C("canvas", {
			ref_key: "wave",
			ref: i,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : D("", !0)]));
	}
}), Dt = ["title"], Ot = { class: "mjr-studio-slider__head" }, kt = { class: "mjr-studio-slider__value" }, At = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], jt = /* @__PURE__ */ O({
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
		let t = e, n = F(e, "modelValue"), r = W(null), i = W(!1), a = j(() => (n.value - t.min) / (t.max - t.min) * 100), o = j(() => t.format ? t.format(n.value) : String(n.value));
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
		return (t, i) => (N(), B("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: p
		}, [C("div", Ot, [C("span", null, L(e.label), 1), C("span", kt, L(o.value), 1)]), C("div", {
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
		}, [C("div", {
			class: "mjr-studio-slider__fill",
			style: R({ width: `${a.value}%` })
		}, null, 4), C("div", {
			class: "mjr-studio-slider__knob",
			style: R({ left: `${a.value}%` })
		}, null, 4)], 40, At)], 40, Dt));
	}
}), Mt = ["aria-label"], Nt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Pt = { class: "mjr-studio-rail__title" }, Ft = { class: "mjr-studio-seg" }, It = { class: "mjr-studio-rail__title" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-seg" }, zt = { class: "mjr-studio-rail__title" }, Bt = { class: "mjr-studio-seg is-wrap" }, Vt = { class: "mjr-studio-rail__title" }, Ht = { class: "mjr-studio-seg is-wrap" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__title" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-seg is-wrap" }, Jt = { class: "mjr-studio-rail__b" }, Yt = ["title"], Xt = { class: "mjr-studio-seg" }, Zt = /* @__PURE__ */ O({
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
		let i = F(e, "tools"), a = e, o = n, s = W(null), c = W(0), l = W(null), u = [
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
		], ee = j(() => Oe.filter((e) => !(a.isVideo && e.imageOnly))), m = j(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
		function h(e, t) {
			if (s.value === e) {
				s.value = null;
				return;
			}
			let n = t.currentTarget, r = l.value?.getBoundingClientRect().top ?? 0;
			c.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), s.value = e;
		}
		function te() {
			let e = Te();
			i.value.exposure = e.exposure, i.value.gamma = e.gamma;
		}
		function g() {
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
		function ne(e) {
			s.value && (l.value?.contains(e.target) || (s.value = null));
		}
		w(() => {
			document.addEventListener("pointerdown", ne, !0);
		}), de(() => {
			document.removeEventListener("pointerdown", ne, !0);
		});
		let re = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, ie = (e) => e.toFixed(2), ae = (e) => `${Math.round(e * 100)}%`, oe = (e) => `${e}×`, v = (e) => `${e}px`;
		function se() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return t({ closePanel: se }), (t, n) => {
			let a = ue("MButton");
			return N(), B("div", {
				ref_key: "rail",
				ref: l,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= A(() => {}, ["stop"]),
				onWheel: n[25] ||= A(() => {}, ["stop"]),
				onDblclick: n[26] ||= A(() => {}, ["stop"])
			}, [C("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": H(r)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (N(), B(x, { key: 0 }, [
					E(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.channel !== "rgb",
							"is-open": s.value === "channels"
						}]),
						title: H(r)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => h("channels", e)
					}, {
						default: k(() => [n[27] ||= C("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), i.value.channel === "rgb" ? D("", !0) : (N(), B("span", Nt, L(i.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					E(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": m.value,
							"is-open": s.value === "exposure"
						}]),
						title: H(r)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: n[1] ||= (e) => h("exposure", e)
					}, {
						default: k(() => [...n[28] ||= [C("i", {
							class: "pi pi-bolt",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					E(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.zebra,
							"is-open": s.value === "zebra"
						}]),
						title: H(r)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: n[2] ||= (e) => h("zebra", e)
					}, {
						default: k(() => [...n[29] ||= [C("i", {
							class: "pi pi-exclamation-triangle",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					E(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.scopes !== "off",
							"is-open": s.value === "scopes"
						}]),
						title: H(r)("viewer.studio.scopes", "Scopes (S)"),
						onClick: n[3] ||= (e) => h("scopes", e)
					}, {
						default: k(() => [...n[30] ||= [C("i", {
							class: "pi pi-chart-bar",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					n[31] ||= C("span", { class: "mjr-studio-rail__sep" }, null, -1)
				], 64)) : D("", !0),
				E(a, {
					type: "button",
					class: V(["mjr-studio-rail__btn", {
						"is-on": i.value.grid !== "off",
						"is-open": s.value === "grid"
					}]),
					title: H(r)("viewer.studio.grid", "Guides (G)"),
					onClick: n[4] ||= (e) => h("grid", e)
				}, {
					default: k(() => [...n[32] ||= [C("i", {
						class: "pi pi-th-large",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				E(a, {
					type: "button",
					class: V(["mjr-studio-rail__btn", {
						"is-on": i.value.aspect !== "off",
						"is-open": s.value === "aspect"
					}]),
					title: H(r)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => h("aspect", e)
				}, {
					default: k(() => [...n[33] ||= [C("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (N(), B(x, { key: 1 }, [
					n[36] ||= C("span", { class: "mjr-studio-rail__sep" }, null, -1),
					E(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", { "is-on": i.value.probe }]),
						title: H(r)("viewer.studio.probe", "Pixel probe (P)"),
						onClick: n[6] ||= (e) => i.value.probe = !i.value.probe
					}, {
						default: k(() => [...n[34] ||= [C("i", {
							class: "pi pi-map-marker",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					E(a, {
						type: "button",
						class: V(["mjr-studio-rail__btn", {
							"is-on": i.value.loupe,
							"is-open": s.value === "loupe"
						}]),
						title: H(r)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: n[7] ||= (e) => i.value.loupe = !i.value.loupe,
						onContextmenu: n[8] ||= A((e) => h("loupe", e), ["prevent"])
					}, {
						default: k(() => [...n[35] ||= [C("i", {
							class: "pi pi-search-plus",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"])
				], 64)) : D("", !0),
				e.canCompare ? (N(), B(x, { key: 2 }, [n[38] ||= C("span", { class: "mjr-studio-rail__sep" }, null, -1), E(a, {
					type: "button",
					class: V(["mjr-studio-rail__btn", {
						"is-on": i.value.compare !== "off",
						"is-open": s.value === "compare"
					}]),
					title: H(r)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: n[9] ||= (e) => h("compare", e)
				}, {
					default: k(() => [...n[37] ||= [C("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"])], 64)) : D("", !0),
				n[41] ||= C("span", { class: "mjr-studio-rail__sep" }, null, -1),
				e.canAnalyse ? (N(), S(a, {
					key: 3,
					type: "button",
					class: "mjr-studio-rail__btn",
					title: H(r)("viewer.studio.copy", "Copy image / frame to clipboard"),
					onClick: n[10] ||= (e) => o("copy")
				}, {
					default: k(() => [...n[39] ||= [C("i", {
						class: "pi pi-copy",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])) : D("", !0),
				E(a, {
					type: "button",
					class: "mjr-studio-rail__btn",
					title: H(r)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: g
				}, {
					default: k(() => [...n[40] ||= [C("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Mt), s.value ? (N(), B("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: R({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (N(), B(x, { key: 0 }, [C("div", Pt, L(H(r)("viewer.studio.channels", "Channels")), 1), C("div", Ft, [(N(), B(x, null, T(u, (e) => E(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: k(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (N(), B(x, { key: 1 }, [
				C("div", It, L(H(r)("viewer.studio.exposure", "Exposure / gamma")), 1),
				E(jt, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => i.value.exposure = e,
					label: H(r)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: re
				}, null, 8, ["modelValue", "label"]),
				E(jt, {
					modelValue: i.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => i.value.gamma = e,
					label: H(r)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: ie
				}, null, 8, ["modelValue", "label"]),
				E(a, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: te
				}, {
					default: k(() => [z(L(H(r)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (N(), B(x, { key: 2 }, [
				C("div", Lt, L(H(r)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				C("div", Rt, [E(a, {
					type: "button",
					class: V({ "is-on": !i.value.zebra }),
					onClick: n[13] ||= (e) => i.value.zebra = !1
				}, {
					default: k(() => [...n[42] ||= [z("Off", -1)]]),
					_: 1
				}, 8, ["class"]), E(a, {
					type: "button",
					class: V({ "is-on": i.value.zebra }),
					onClick: n[14] ||= (e) => i.value.zebra = !0
				}, {
					default: k(() => [...n[43] ||= [z("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				E(jt, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => i.value.zebraThreshold = e,
					label: H(r)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: ae
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (N(), B(x, { key: 3 }, [C("div", zt, L(H(r)("viewer.studio.scopes", "Scopes (S)")), 1), C("div", Bt, [(N(), B(x, null, T(d, (e) => E(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: k(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (N(), B(x, { key: 4 }, [C("div", Vt, L(H(r)("viewer.studio.grid", "Guides (G)")), 1), C("div", Ht, [(N(), B(x, null, T(f, (e) => E(a, {
				key: e.value,
				type: "button",
				class: V({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: k(() => [z(L(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (N(), B(x, { key: 5 }, [
				C("div", Ut, L(H(r)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				C("div", Wt, [(N(), B(x, null, T(p, (e) => E(a, {
					key: e.value,
					type: "button",
					class: V({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: k(() => [z(L(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				E(jt, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => i.value.maskOpacity = e,
					label: H(r)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: ae
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (N(), B(x, { key: 6 }, [
				C("div", Gt, L(H(r)("viewer.studio.loupeTitle", "Loupe")), 1),
				E(jt, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => i.value.loupeZoom = e,
					label: H(r)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: oe
				}, null, 8, ["modelValue", "label"]),
				E(jt, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => i.value.loupeSize = e,
					label: H(r)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: v
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (N(), B(x, { key: 7 }, [
				C("div", Kt, L(H(r)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				C("div", qt, [(N(!0), B(x, null, T(ee.value, (e) => (N(), S(a, {
					key: e.value,
					type: "button",
					class: V({ "is-on": i.value.compare === e.value }),
					onClick: (t) => _(e.value)
				}, {
					default: k(() => [z(L(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				C("div", Jt, [
					n[46] ||= C("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					E(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: H(r)("viewer.studio.prevB", "Previous B"),
						onClick: n[19] ||= (e) => o("cycle-b", -1)
					}, {
						default: k(() => [...n[44] ||= [C("i", {
							class: "pi pi-chevron-left",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"]),
					C("span", {
						class: "mjr-studio-rail__b-name",
						title: e.compareName
					}, L(e.compareName || "—"), 9, Yt),
					E(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: H(r)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => o("cycle-b", 1)
					}, {
						default: k(() => [...n[45] ||= [C("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				C("div", Xt, [E(a, {
					type: "button",
					title: H(r)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => o("pin-b")
				}, {
					default: k(() => [n[47] ||= C("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), z(" " + L(H(r)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), E(a, {
					type: "button",
					title: H(r)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => o("swap")
				}, {
					default: k(() => [n[48] ||= C("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), z(" " + L(H(r)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (N(), S(jt, {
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
				])) : D("", !0)
			], 64)) : D("", !0)], 4)) : D("", !0)], 544);
		};
	}
}), Qt = /* @__PURE__ */ O({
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
			let a = Y(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return P(() => [t.tick, t.threshold], i), w(i), (e, t) => (N(), B("canvas", {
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
}, bn = /* @__PURE__ */ O({
	__name: "StudioViewer",
	setup(u) {
		let d = W(null), p = W(null), h = W(null), ne = W(null), y = W(!0), b = W("generation"), w = W(!1), O = W(1), M = fe(null), F = fe(null), I = null, R = j(() => g.assets[g.index] ?? null), U = j(() => M.value ?? R.value), G = j(() => J(R.value)), K = j(() => R.value ? n(R.value) : ""), q = j(() => g.assets.length), ve = j(() => De(U.value)), ye = j(() => ge(U.value, F.value)), be = j(() => Number(F.value?.frame_count) || null), xe = j(() => Number(U.value?.rating) || 0), Se = j(() => Array.isArray(U.value?.tags) ? U.value.tags : []), we = j(() => {
			let { start: e, end: t } = Ce(q.value, g.index);
			return g.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), Y = pe(Te()), Oe = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, X = W(null), Ae = W(0), je = null, Ne = -1, Z = j(() => G.value === "image" || G.value === "video"), Pe = j(() => {
			if (!Z.value) return null;
			let e = X.value, t = g.assets, n = g.index;
			return e != null && e !== n && t[e] && J(t[e]) === G.value ? e : _e(t, n, 1, (e) => J(e) === G.value);
		}), Fe = j(() => Pe.value != null), Q = j(() => Pe.value == null ? null : g.assets[Pe.value]), $ = j(() => Y.compare !== "off" && !!Q.value), Ie = j(() => $.value && Q.value ? n(Q.value) : null), Le = j(() => $.value && Y.compare === "subtract" && G.value === "image" ? Ie.value : null), Re = j(() => Z.value && (Me(Y) || Le.value) ? `url(#${Oe})` : ""), Be = j(() => Z.value && (Y.zebra || Y.scopes !== "off"));
		function Ve() {
			return G.value === "image" ? p.value?.getSource?.() ?? null : G.value === "video" ? h.value?.getSource?.() ?? null : null;
		}
		function He() {
			return G.value === "image" ? p.value?.getBox?.() ?? null : G.value === "video" ? h.value?.getBox?.() ?? null : null;
		}
		function Ue() {
			Ae.value += 1;
		}
		function We() {
			je && clearInterval(je), je = null;
		}
		P([
			Be,
			G,
			() => g.open
		], ([e, t, n]) => {
			We(), e && n && t === "video" && (Ne = -1, je = setInterval(() => {
				let e = Ve()?.currentTime ?? -1;
				e !== Ne && (Ne = e, Ue());
			}, 120));
		}, { immediate: !0 }), P(Be, (e) => {
			e && le(Ue);
		});
		function Ge(e) {
			let t = Pe.value ?? g.index, n = _e(g.assets, t, e, (e, t) => t !== g.index && J(e) === G.value);
			n != null && (X.value = n);
		}
		function Ke() {
			X.value = g.index;
			let e = _e(g.assets, g.index, 1, (e) => J(e) === G.value);
			e != null && _(e), Y.compare === "off" && (Y.compare = "wipe");
		}
		function qe() {
			let e = Pe.value;
			e != null && (X.value = g.index, _(e));
		}
		function Je() {
			Fe.value && (Y.compare = Y.compare === "off" ? "wipe" : "off");
		}
		async function Ye() {
			let t = await ze(Ve()), n = window.ClipboardItem;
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
		let Xe = [
			"off",
			"hist",
			"wave",
			"both"
		], Ze = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function $e(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		P(() => g.session, () => {
			X.value = null, Y.compare = g.compare || "off", le(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && ct(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function et(e) {
			if (I?.abort(), M.value = null, F.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			I = t;
			try {
				let n = await ke(e, {
					getAssetMetadata: c,
					getFileMetadataScoped: s,
					signal: t?.signal
				});
				I === t && R.value === e && (M.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = J(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await a(e.id, t ? { signal: t.signal } : {});
				I === t && n?.ok && (F.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		P(R, (e) => void et(e), { immediate: !0 }), P(() => g.open, async (e) => {
			e ? (await le(), d.value?.focus?.(), window.addEventListener("keydown", lt, !0)) : (window.removeEventListener("keydown", lt, !0), We(), h.value?.release?.(), I?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), de(() => {
			window.removeEventListener("keydown", lt, !0), We(), I?.abort();
		});
		function tt() {
			let e = R.value;
			re(), e?.id != null && window.dispatchEvent(new CustomEvent(m, { detail: { assetId: String(e.id) } }));
		}
		function nt() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		function rt() {
			if (!K.value) return;
			let e = document.createElement("a");
			e.href = K.value, e.download = String(R.value?.filename || ""), e.click();
		}
		async function at(t) {
			let n = R.value;
			if (!n) return;
			let i = Math.max(0, Math.min(5, t)), a = await l(n, i);
			if (!a?.ok) {
				e(a?.error || r("toast.ratingUpdateFailed", "Rating update failed"), "error");
				return;
			}
			n.rating = i, M.value = M.value ? {
				...M.value,
				rating: i
			} : n, window.dispatchEvent(new CustomEvent(te, { detail: {
				assetId: n.id == null ? "" : String(n.id),
				rating: i
			} }));
		}
		let ot = !1;
		async function st() {
			let n = R.value;
			if (ot || !n || !n.id && !n.filepath) return;
			let { session: i, assets: a } = g, s = f();
			ot = !0;
			try {
				let c = await t(n);
				if (!c?.ok) {
					e(c?.error || r("toast.fileDeleteFailed"), "error");
					return;
				}
				if (o(n.id) || s?._mjrRefreshGrid?.(), g.session !== i) return;
				let l = a.indexOf(n);
				if (l < 0) return;
				let u = g.index, d = X.value;
				d === l ? X.value = null : d != null && d > l && (X.value = d - 1), a.splice(l, 1), a.length ? g.index = Math.min(u - Number(l < u), a.length - 1) : re();
			} catch {
				e(r("toast.fileDeleteFailed"), "error");
			} finally {
				ot = !1;
			}
		}
		function ct(e) {
			let t = e;
			return !!t?.isContentEditable || !!t?.closest?.("input, textarea, select, [contenteditable], [role=textbox]");
		}
		function lt(e) {
			if (!g.open) return;
			if (ct(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = G.value === "video" || G.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Z.value && i, o = !0;
			n === "Delete" ? i && !e.shiftKey && !e.repeat && !e.isComposing && !e.defaultPrevented && !ee() && st() : n === "Escape" && ne.value?.closePanel?.() || (n === "Escape" ? tt() : r === "c" && (e.ctrlKey || e.metaKey) && Z.value ? Ye() : n === "ArrowLeft" && !e.shiftKey ? ie(-1) : n === "ArrowRight" && !e.shiftKey ? ie(1) : n === "ArrowLeft" && e.shiftKey && t ? h.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? h.value?.seekBy?.(5) : n === "Home" ? _(0) : n === "End" ? _(q.value - 1) : n === " " && t ? h.value?.togglePlay?.() : n === "," && t ? h.value?.stepFrame?.(-1) : n === "." && t ? h.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? h.value?.setLoopA?.() : (n === "o" || n === "O") && t ? h.value?.setLoopB?.() : (n === "u" || n === "U") && t ? h.value?.clearLoop?.() : (n === "m" || n === "M") && t ? h.value?.toggleMute?.() : n === "]" && t ? h.value?.cycleRate?.(1) : n === "[" && t ? h.value?.cycleRate?.(-1) : n === "Tab" ? y.value = !y.value : n === "f" || n === "F" ? nt() : (n === "+" || n === "=") && G.value === "image" ? p.value?.zoomBy?.(1.25) : n === "-" && G.value === "image" ? p.value?.zoomBy?.(.8) : n === "0" && G.value === "image" && e.altKey ? p.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? at(Number(n)) : r === "c" && i && Fe.value ? Je() : r === "b" && i && Fe.value ? Ke() : r === "x" && i && $.value ? qe() : r === "z" && a ? Y.zebra = !Y.zebra : r === "s" && a ? Y.scopes = $e(Xe, Y.scopes) : r === "g" && i && Z.value ? Y.grid = $e(Ze, Y.grid) : r === "p" && a ? Y.probe = !Y.probe : r === "l" && a ? Y.loupe = !Y.loupe : r === "r" && a ? Object.assign(Y, Te(), {
				loupeSize: Y.loupeSize,
				loupeZoom: Y.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function ut(e) {
			return i(e, 192) || "";
		}
		return (e, t) => {
			let n = ue("MButton");
			return N(), S(he, { to: "body" }, [H(g).open ? (N(), B("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: V(["mjr-assets-manager mjr-studio", { "is-inspector-closed": !y.value }]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": H(r)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				C("header", en, [
					C("div", tn, [
						E(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.prev", "Previous (←)"),
							disabled: q.value < 2,
							onClick: t[0] ||= (e) => H(ie)(-1)
						}, {
							default: k(() => [...t[14] ||= [C("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						C("span", nn, L(H(g).index + 1) + " / " + L(q.value), 1),
						E(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.next", "Next (→)"),
							disabled: q.value < 2,
							onClick: t[1] ||= (e) => H(ie)(1)
						}, {
							default: k(() => [...t[15] ||= [C("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					C("div", rn, [C("span", {
						class: "mjr-studio__filename",
						title: U.value?.filepath || U.value?.filename
					}, L(U.value?.filename), 9, an), C("span", on, L(ve.value), 1)]),
					C("div", sn, [
						G.value === "image" ? (N(), B(x, { key: 0 }, [
							C("span", {
								class: "mjr-studio-chip",
								title: H(r)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, L(Math.round(O.value * 100)) + "%", 9, cn),
							E(n, {
								type: "button",
								class: "mjr-studio-btn",
								title: H(r)("viewer.studio.fit", "Fit"),
								onClick: t[2] ||= (e) => p.value?.fit()
							}, {
								default: k(() => [...t[16] ||= [C("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							E(n, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: H(r)("viewer.studio.actualSize", "Actual size"),
								onClick: t[3] ||= (e) => p.value?.actualSize()
							}, {
								default: k(() => [...t[17] ||= [z("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							E(n, {
								type: "button",
								class: V(["mjr-studio-btn", { "is-on": w.value }]),
								title: H(r)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: t[4] ||= (e) => w.value = !w.value
							}, {
								default: k(() => [...t[18] ||= [C("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : D("", !0),
						Fe.value ? (N(), S(n, {
							key: 1,
							type: "button",
							class: V(["mjr-studio-btn", { "is-on": $.value }]),
							title: H(r)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Je
						}, {
							default: k(() => [...t[19] ||= [C("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : D("", !0),
						E(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.download", "Download"),
							onClick: rt
						}, {
							default: k(() => [...t[20] ||= [C("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						E(n, {
							type: "button",
							class: V(["mjr-studio-btn", { "is-on": y.value }]),
							title: H(r)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: t[5] ||= (e) => y.value = !y.value
						}, {
							default: k(() => [...t[21] ||= [C("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						E(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: H(r)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: nt
						}, {
							default: k(() => [...t[22] ||= [C("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						E(n, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: H(r)("viewer.studio.close", "Close (Esc)"),
							onClick: tt
						}, {
							default: k(() => [...t[23] ||= [C("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				C("main", ln, [C("section", { class: V(["mjr-studio__stage", { "has-rail": Z.value }]) }, [
					Re.value ? (N(), S(Qe, {
						key: 0,
						"filter-id": Oe,
						channel: H(Y).channel,
						exposure: H(Y).exposure,
						gamma: H(Y).gamma,
						"subtract-src": Le.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : D("", !0),
					G.value === "image" ? (N(), S(mt, {
						ref_key: "imageStage",
						ref: p,
						key: `img:${K.value}`,
						wipe: H(Y).wipe,
						"onUpdate:wipe": t[6] ||= (e) => H(Y).wipe = e,
						src: K.value,
						alt: R.value?.filename,
						checker: w.value,
						"media-filter": Re.value,
						"compare-src": Ie.value,
						compare: H(Y).compare,
						class: V({ "is-probing": H(Y).probe || H(Y).loupe }),
						onZoom: t[7] ||= (e) => O.value = e,
						onLoaded: Ue,
						onDismiss: tt
					}, {
						overlay: k(({ width: e, height: t }) => [H(Y).zebra ? (N(), S(Qt, {
							key: 0,
							"get-source": Ve,
							threshold: H(Y).zebraThreshold,
							tick: Ae.value
						}, null, 8, ["threshold", "tick"])) : D("", !0), E(it, {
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
					])) : G.value === "video" || G.value === "audio" ? (N(), S(Ee, {
						ref_key: "player",
						ref: h,
						key: `media:${K.value}`,
						wipe: H(Y).wipe,
						"onUpdate:wipe": t[8] ||= (e) => H(Y).wipe = e,
						src: K.value,
						kind: G.value,
						fps: ye.value,
						"frame-count": be.value,
						filename: R.value?.filename,
						"media-filter": Re.value,
						"compare-src": Ie.value,
						compare: H(Y).compare,
						class: V({ "is-probing": H(Y).probe || H(Y).loupe }),
						"light-dismiss": "",
						onDismiss: tt
					}, {
						overlay: k(({ width: e, height: t }) => [H(Y).zebra ? (N(), S(Qt, {
							key: 0,
							"get-source": Ve,
							threshold: H(Y).zebraThreshold,
							tick: Ae.value
						}, null, 8, ["threshold", "tick"])) : D("", !0), E(it, {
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
					])) : G.value === "model3d" ? (N(), S(ht, {
						key: `3d:${K.value}`,
						asset: R.value,
						src: K.value
					}, null, 8, ["asset", "src"])) : (N(), B("div", un, [t[24] ||= C("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), C("span", null, L(H(r)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Z.value ? (N(), S(Zt, {
						key: 5,
						ref_key: "toolRail",
						ref: ne,
						tools: H(Y),
						"onUpdate:tools": t[9] ||= (e) => me(Y) ? Y.value = e : Y = e,
						"is-video": G.value === "video",
						"can-analyse": Z.value,
						"can-compare": Fe.value,
						"compare-name": Q.value?.filename,
						onCycleB: Ge,
						onPinB: Ke,
						onSwap: qe,
						onCopy: Ye
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : D("", !0),
					Z.value && H(Y).scopes !== "off" ? (N(), S(Et, {
						key: 6,
						"get-source": Ve,
						mode: H(Y).scopes,
						tick: Ae.value
					}, null, 8, ["mode", "tick"])) : D("", !0),
					Z.value && (H(Y).probe || H(Y).loupe) ? (N(), S(bt, {
						key: 7,
						"get-source": Ve,
						"get-box": He,
						probe: H(Y).probe,
						loupe: H(Y).loupe,
						"loupe-size": H(Y).loupeSize,
						"loupe-zoom": H(Y).loupeZoom,
						"media-filter": Le.value ? "" : Re.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : D("", !0)
				], 2), y.value && U.value ? (N(), B("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: t[13] ||= A(() => {}, ["stop"])
				}, [
					C("div", dn, [C("div", fn, [C("span", pn, L(H(r)("sidebar.rating", "Rating")), 1), (N(), S(v, {
						key: `r:${U.value.id}`,
						asset: U.value,
						"model-value": xe.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (N(), S(ce, {
						key: `t:${U.value.id}`,
						asset: U.value,
						"model-value": Se.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					C("nav", mn, [
						E(n, {
							type: "button",
							role: "tab",
							class: V({ "is-active": b.value === "generation" }),
							onClick: t[10] ||= (e) => b.value = "generation"
						}, {
							default: k(() => [z(L(H(r)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						E(n, {
							type: "button",
							role: "tab",
							class: V({ "is-active": b.value === "workflow" }),
							onClick: t[11] ||= (e) => b.value = "workflow"
						}, {
							default: k(() => [z(L(H(r)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						E(n, {
							type: "button",
							role: "tab",
							class: V({ "is-active": b.value === "file" }),
							onClick: t[12] ||= (e) => b.value = "file"
						}, {
							default: k(() => [z(L(H(r)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					C("div", hn, [b.value === "generation" ? (N(), S(oe, {
						key: `g:${U.value.id}`,
						asset: U.value
					}, null, 8, ["asset"])) : b.value === "workflow" ? (N(), S(se, {
						key: `w:${U.value.id}`,
						asset: U.value
					}, null, 8, ["asset"])) : (N(), S(ae, {
						key: `f:${U.value.id}`,
						asset: U.value
					}, null, 8, ["asset"]))])
				], 32)) : D("", !0)]),
				q.value > 1 ? (N(), B("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": H(r)("viewer.studio.filmstrip", "Filmstrip")
				}, [(N(!0), B(x, null, T(we.value, (e) => (N(), S(n, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: V(["mjr-studio__thumb", { "is-current": e.index === H(g).index }]),
					"aria-selected": e.index === H(g).index,
					title: e.asset?.filename,
					onClick: (t) => H(_)(e.index)
				}, {
					default: k(() => [ut(e.asset) ? (N(), B("img", {
						key: 0,
						src: ut(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, _n)) : (N(), B("i", vn)), H(J)(e.asset) === "video" ? (N(), B("i", yn)) : D("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, gn)) : D("", !0)
			], 10, $t)) : D("", !0)]);
		};
	}
}), xn = /* @__PURE__ */ O({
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
		return w(() => {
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
		}), M(() => {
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
		}), (e, t) => (N(), B(x, null, [E(bn), E(Ne)], 64));
	}
});
//#endregion
export { xn as default };
