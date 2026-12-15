import { Gt as e, P as t, Xn as n, an as r, ar as i, d as a, dr as o, l as s, o as c, w as l } from "./client-5M4aJou9.js";
import { a as u, i as d, m as f, r as p, s as ee } from "./floatingViewerManager-Dcqqnfh2.js";
import { i as m, r as h, t as g } from "./events-CKNQKBLk.js";
import { G as _, H as v, U as te, V as ne, W as re, a as ie, i as ae, n as y, r as oe, t as se } from "./TagsEditor-541IE3EH.js";
import { $ as b, A as ce, B as le, C as x, D as S, E as C, H as w, J as ue, K as T, M as E, O as D, P as O, Q as k, S as A, T as j, U as M, V as de, W as N, X as P, Y as F, b as fe, gt as I, ht as L, j as R, k as z, lt as pe, mt as B, ot as me, pt as V, q as he, rt as ge, st as H, w as _e, z as ve } from "./mjr-primevue-DzKZkDgl.js";
import { C as ye, _ as be, a as xe, b as Se, c as Ce, d as we, f as Te, g as Ee, h as U, i as De, l as Oe, m as ke, n as Ae, o as W, p as je, r as Me, s as G, t as Ne, u as Pe, v as Fe, x as K, y as Ie } from "./genInfo-DeItRNNt.js";
//#endregion
//#region ui/vue/components/viewer/FloatingViewerHost.vue
var q = /* @__PURE__ */ O({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = H(null), n = null;
		return w(() => {
			n = u(t.value);
		}), M(() => {
			n?.(), n = null;
		}), (e, n) => (N(), z("div", {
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
}), J = null, Y = null;
function X(e, t, n) {
	let r = e || document.createElement("canvas");
	return r.width !== t && (r.width = t), r.height !== n && (r.height = n), {
		c: r,
		ctx: r.getContext("2d", { willReadFrequently: !0 })
	};
}
function Le(e) {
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
function Re(e) {
	return e ? e instanceof HTMLVideoElement ? e.readyState >= 2 && e.videoWidth > 0 : e instanceof HTMLImageElement ? e.complete && e.naturalWidth > 0 : e.width > 0 : !1;
}
function ze(e, t = 256) {
	if (!Re(e)) return null;
	let { w: n, h: r } = Le(e), i = K(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = X(J, i.w, i.h);
		return J = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function Be(e, t, n) {
	if (!Re(e)) return null;
	let { w: r, h: i } = Le(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = X(Y, 1, 1);
		if (Y = t, !n) return null;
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
function Ve(e, t, n, r, i) {
	if (!Re(t)) return !1;
	let a = e.getContext("2d");
	if (!a) return !1;
	let o = e.width / Math.max(1, i);
	try {
		return a.imageSmoothingEnabled = !1, a.fillStyle = "#111", a.fillRect(0, 0, e.width, e.height), a.drawImage(t, Math.floor(n - o / 2), Math.floor(r - o / 2), Math.ceil(o), Math.ceil(o), 0, 0, e.width, e.height), !0;
	} catch {
		return !1;
	}
}
async function He(e) {
	if (!Re(e)) return null;
	let { w: t, h: n } = Le(e), r = document.createElement("canvas");
	r.width = t, r.height = n;
	try {
		return r.getContext("2d")?.drawImage(e, 0, 0), await new Promise((e) => r.toBlob(e, "image/png"));
	} catch {
		return null;
	}
}
//#endregion
//#region ui/vue/components/viewer/studio/StudioFxDefs.vue?vue&type=script&setup=true&lang.ts
var Ue = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, Z = ["id"], We = ["href"], Q = ["in"], Ge = ["slope"], Ke = ["slope"], qe = ["slope"], $ = {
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
		let t = e, n = j(() => Oe(t.channel)), r = j(() => U(t.exposure)), i = j(() => be(t.gamma));
		return (t, a) => (N(), z("svg", Ue, [C("defs", null, [C("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (N(), z(x, { key: 0 }, [C("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, We), a[0] ||= ce("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : D("", !0),
			C("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				C("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, Ge),
				C("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke),
				C("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, qe)
			], 8, Q),
			C("feComponentTransfer", $, [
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
			n.value ? (N(), z("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, Ze)) : D("", !0)
		], 8, Z)])]));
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
		let t = e, n = j(() => Fe(t.width, t.height, t.grid)), r = j(() => Ce(t.width, t.height, t.aspect)), i = j(() => {
			let e = r.value;
			if (!e) return "";
			let { width: n, height: i } = t;
			return `M0 0H${n}V${i}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), a = j(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!r.value));
		return (t, o) => a.value ? (N(), z("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			i.value ? (N(), z("path", {
				key: 0,
				d: i.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, et)) : D("", !0),
			r.value ? (N(), z("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, tt)) : D("", !0),
			(N(!0), z(x, null, T(n.value.lines, (e, t) => (N(), z("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt))), 128)),
			(N(!0), z(x, null, T(n.value.rects, (e, t) => (N(), z("rect", {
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
		let r = e, i = n, a = H(null), o = H(null), s = H(null), c = H({
			w: 0,
			h: 0
		}), l = H(1), u = H({
			x: 0,
			y: 0
		}), d = H(!0), f = H(!1), p = H(!1), ee = H(!1), m = null, h = null, g = j(() => !!r.compareSrc && r.compare !== "off"), _ = j(() => g.value && r.compare === "side"), v = j(() => g.value && (r.compare === "wipe" || r.compare === "wipeV")), te = j(() => g.value ? Pe(r.compare) : null), ne = j(() => g.value && r.compare !== "subtract");
		function re() {
			return _.value ? c.value.w * 2 + pt : c.value.w;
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
				x: _.value ? -((c.value.w + pt) / 2) * l.value : 0,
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
		function ce() {
			oe(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function le() {
			d.value ? ce() : y();
		}
		function x(e) {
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
			}), y();
		}
		let R = j(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), pe = j(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), me = j(() => {
			if (te.value) return { mixBlendMode: te.value };
			if (v.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), V = j(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return P(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), P(_, () => {
			d.value && y();
		}), w(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && y();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), de(() => h?.disconnect()), t({
			zoomBy: se,
			fit: y,
			actualSize: ce,
			toggleFitActual: le,
			getSource: () => s.value && !f.value ? s.value : null,
			getBox: () => o.value,
			naturalSize: () => ({ ...c.value })
		}), (t, n) => (N(), z("div", {
			ref_key: "stage",
			ref: a,
			class: B(["mjr-studio-stage", {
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
			b(C("div", {
				class: "mjr-studio-stage__box",
				style: L(R.value)
			}, [
				C("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: L(pe.value)
				}, [(N(), z("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: F,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, at)), ne.value && !_.value ? (N(), z("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: L(me.value)
				}, null, 12, ot)) : D("", !0)], 4),
				he(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				v.value ? (N(), z("div", {
					key: 0,
					class: B(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: L(V.value),
					onPointerdown: A(O, ["stop"]),
					onPointermove: k,
					onPointerup: M,
					onPointercancel: M,
					onDblclick: n[1] ||= A((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [C("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : D("", !0),
				ne.value && _.value ? (N(), z("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: L({
						left: `calc(100% + ${pt}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(N(), z("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, st))], 4)) : D("", !0)
			], 4), [[fe, !f.value]]),
			g.value ? (N(), z("div", ct, [
				n[3] ||= C("span", null, "A", -1),
				C("span", lt, I(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= C("span", null, "B", -1)
			])) : D("", !0),
			f.value ? (N(), z("div", ut, [n[5] ||= C("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), C("span", null, I(e.alt), 1)])) : D("", !0)
		], 34));
	}
}), ht = /* @__PURE__ */ O({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = H(null), r = null;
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
				r = ye(t.asset, t.src, {
					hostClassName: "mjr-model3d-host mjr-studio-model3d__host",
					canvasClassName: "mjr-model3d-render-canvas mjr-studio-model3d__canvas",
					hintText: "Rotate: left drag  Pan: right drag  Zoom: wheel or middle drag",
					disableViewerTransform: !0
				}), r && n.value.appendChild(r);
			} catch (e) {
				console.debug?.(e);
			}
		}), de(i), (e, t) => (N(), z("div", {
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
		let t = e, n = H(null), r = H(null), i = pe(null), a = 0, o = null;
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
			let { w: u, h: d } = Le(c), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Ve(n.value, c, f, p, t.loupeZoom), t.probe) {
				let e = Be(c, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					...Ee(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function c(e) {
			o = e, a ||= requestAnimationFrame(s);
		}
		return w(() => window.addEventListener("pointermove", c, { passive: !0 })), de(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (N(), z("div", gt, [e.loupe ? (N(), z("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: L({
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
			style: L(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, _t), a[0] ||= C("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : D("", !0), e.probe && i.value ? (N(), z("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: L({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			C("span", {
				class: "mjr-studio-probe__swatch",
				style: L({ background: i.value.hex })
			}, null, 4),
			C("span", null, I(i.value.hex), 1),
			C("span", vt, I(i.value.rgb), 1),
			C("span", yt, "L " + I(i.value.luma) + " · " + I(i.value.x) + "," + I(i.value.y), 1)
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
		let t = e, n = H(null), i = H(null);
		function a(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let i = we(e);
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
			let o = Te(e, t, n, 256), s = a.createImageData(o.columns, 256);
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
			let e = ze(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && a(e.data), (t.mode === "wave" || t.mode === "both") && o(e.data, e.width, e.height));
		}
		return P(() => [t.tick, t.mode], () => requestAnimationFrame(s)), w(s), (t, a) => (N(), z("div", xt, [e.mode === "hist" || e.mode === "both" ? (N(), z("div", St, [C("span", Ct, I(V(r)("viewer.studio.histogram", "Histogram")), 1), C("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : D("", !0), e.mode === "wave" || e.mode === "both" ? (N(), z("div", wt, [C("span", Tt, I(V(r)("viewer.studio.waveform", "Waveform")), 1), C("canvas", {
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
	props: /*@__PURE__*/ ve({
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
		let t = e, n = F(e, "modelValue"), r = H(null), i = H(!1), a = j(() => (n.value - t.min) / (t.max - t.min) * 100), o = j(() => t.format ? t.format(n.value) : String(n.value));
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
		return (t, i) => (N(), z("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: p
		}, [C("div", Ot, [C("span", null, I(e.label), 1), C("span", kt, I(o.value), 1)]), C("div", {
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
			style: L({ width: `${a.value}%` })
		}, null, 4), C("div", {
			class: "mjr-studio-slider__knob",
			style: L({ left: `${a.value}%` })
		}, null, 4)], 40, At)], 40, Dt));
	}
}), Mt = ["aria-label"], Nt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Pt = { class: "mjr-studio-rail__title" }, Ft = { class: "mjr-studio-seg" }, It = { class: "mjr-studio-rail__title" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-seg" }, zt = { class: "mjr-studio-rail__title" }, Bt = { class: "mjr-studio-seg is-wrap" }, Vt = { class: "mjr-studio-rail__title" }, Ht = { class: "mjr-studio-seg is-wrap" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__title" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-seg is-wrap" }, Jt = { class: "mjr-studio-rail__b" }, Yt = ["title"], Xt = { class: "mjr-studio-seg" }, Zt = /* @__PURE__ */ O({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ ve({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ ve([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let i = F(e, "tools"), a = e, o = n, s = H(null), c = H(0), l = H(null), u = [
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
		], ee = j(() => G.filter((e) => !(a.isVideo && e.imageOnly))), m = j(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
		function h(e, t) {
			if (s.value === e) {
				s.value = null;
				return;
			}
			let n = t.currentTarget, r = l.value?.getBoundingClientRect().top ?? 0;
			c.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), s.value = e;
		}
		function g() {
			let e = ke();
			i.value.exposure = e.exposure, i.value.gamma = e.gamma;
		}
		function _() {
			let e = ke();
			Object.assign(i.value, {
				...e,
				loupeSize: i.value.loupeSize,
				loupeZoom: i.value.loupeZoom
			}), s.value = null;
		}
		function v(e) {
			i.value.compare = i.value.compare === e ? "off" : e;
		}
		function te(e) {
			s.value && (l.value?.contains(e.target) || (s.value = null));
		}
		w(() => {
			document.addEventListener("pointerdown", te, !0);
		}), de(() => {
			document.removeEventListener("pointerdown", te, !0);
		});
		let ne = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, re = (e) => e.toFixed(2), ie = (e) => `${Math.round(e * 100)}%`, ae = (e) => `${e}×`, y = (e) => `${e}px`;
		function oe() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return t({ closePanel: oe }), (t, n) => {
			let a = ue("MButton");
			return N(), z("div", {
				ref_key: "rail",
				ref: l,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= A(() => {}, ["stop"]),
				onWheel: n[25] ||= A(() => {}, ["stop"]),
				onDblclick: n[26] ||= A(() => {}, ["stop"])
			}, [C("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": V(r)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (N(), z(x, { key: 0 }, [
					E(a, {
						type: "button",
						class: B(["mjr-studio-rail__btn", {
							"is-on": i.value.channel !== "rgb",
							"is-open": s.value === "channels"
						}]),
						title: V(r)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => h("channels", e)
					}, {
						default: k(() => [n[27] ||= C("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), i.value.channel === "rgb" ? D("", !0) : (N(), z("span", Nt, I(i.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					E(a, {
						type: "button",
						class: B(["mjr-studio-rail__btn", {
							"is-on": m.value,
							"is-open": s.value === "exposure"
						}]),
						title: V(r)("viewer.studio.exposure", "Exposure / gamma"),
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
						class: B(["mjr-studio-rail__btn", {
							"is-on": i.value.zebra,
							"is-open": s.value === "zebra"
						}]),
						title: V(r)("viewer.studio.zebra", "Zebra highlights (Z)"),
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
						class: B(["mjr-studio-rail__btn", {
							"is-on": i.value.scopes !== "off",
							"is-open": s.value === "scopes"
						}]),
						title: V(r)("viewer.studio.scopes", "Scopes (S)"),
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
					class: B(["mjr-studio-rail__btn", {
						"is-on": i.value.grid !== "off",
						"is-open": s.value === "grid"
					}]),
					title: V(r)("viewer.studio.grid", "Guides (G)"),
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
					class: B(["mjr-studio-rail__btn", {
						"is-on": i.value.aspect !== "off",
						"is-open": s.value === "aspect"
					}]),
					title: V(r)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => h("aspect", e)
				}, {
					default: k(() => [...n[33] ||= [C("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (N(), z(x, { key: 1 }, [
					n[36] ||= C("span", { class: "mjr-studio-rail__sep" }, null, -1),
					E(a, {
						type: "button",
						class: B(["mjr-studio-rail__btn", { "is-on": i.value.probe }]),
						title: V(r)("viewer.studio.probe", "Pixel probe (P)"),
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
						class: B(["mjr-studio-rail__btn", {
							"is-on": i.value.loupe,
							"is-open": s.value === "loupe"
						}]),
						title: V(r)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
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
				e.canCompare ? (N(), z(x, { key: 2 }, [n[38] ||= C("span", { class: "mjr-studio-rail__sep" }, null, -1), E(a, {
					type: "button",
					class: B(["mjr-studio-rail__btn", {
						"is-on": i.value.compare !== "off",
						"is-open": s.value === "compare"
					}]),
					title: V(r)("viewer.studio.compareTool", "Compare A/B (C)"),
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
					title: V(r)("viewer.studio.copy", "Copy image / frame to clipboard"),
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
					title: V(r)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: _
				}, {
					default: k(() => [...n[40] ||= [C("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Mt), s.value ? (N(), z("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: L({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (N(), z(x, { key: 0 }, [C("div", Pt, I(V(r)("viewer.studio.channels", "Channels")), 1), C("div", Ft, [(N(), z(x, null, T(u, (e) => E(a, {
				key: e.value,
				type: "button",
				class: B({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: k(() => [R(I(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (N(), z(x, { key: 1 }, [
				C("div", It, I(V(r)("viewer.studio.exposure", "Exposure / gamma")), 1),
				E(jt, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => i.value.exposure = e,
					label: V(r)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: ne
				}, null, 8, ["modelValue", "label"]),
				E(jt, {
					modelValue: i.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => i.value.gamma = e,
					label: V(r)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: re
				}, null, 8, ["modelValue", "label"]),
				E(a, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: g
				}, {
					default: k(() => [R(I(V(r)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (N(), z(x, { key: 2 }, [
				C("div", Lt, I(V(r)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				C("div", Rt, [E(a, {
					type: "button",
					class: B({ "is-on": !i.value.zebra }),
					onClick: n[13] ||= (e) => i.value.zebra = !1
				}, {
					default: k(() => [...n[42] ||= [R("Off", -1)]]),
					_: 1
				}, 8, ["class"]), E(a, {
					type: "button",
					class: B({ "is-on": i.value.zebra }),
					onClick: n[14] ||= (e) => i.value.zebra = !0
				}, {
					default: k(() => [...n[43] ||= [R("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				E(jt, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => i.value.zebraThreshold = e,
					label: V(r)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (N(), z(x, { key: 3 }, [C("div", zt, I(V(r)("viewer.studio.scopes", "Scopes (S)")), 1), C("div", Bt, [(N(), z(x, null, T(d, (e) => E(a, {
				key: e.value,
				type: "button",
				class: B({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: k(() => [R(I(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (N(), z(x, { key: 4 }, [C("div", Vt, I(V(r)("viewer.studio.grid", "Guides (G)")), 1), C("div", Ht, [(N(), z(x, null, T(f, (e) => E(a, {
				key: e.value,
				type: "button",
				class: B({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: k(() => [R(I(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (N(), z(x, { key: 5 }, [
				C("div", Ut, I(V(r)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				C("div", Wt, [(N(), z(x, null, T(p, (e) => E(a, {
					key: e.value,
					type: "button",
					class: B({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: k(() => [R(I(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				E(jt, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => i.value.maskOpacity = e,
					label: V(r)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (N(), z(x, { key: 6 }, [
				C("div", Gt, I(V(r)("viewer.studio.loupeTitle", "Loupe")), 1),
				E(jt, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => i.value.loupeZoom = e,
					label: V(r)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ae
				}, null, 8, ["modelValue", "label"]),
				E(jt, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => i.value.loupeSize = e,
					label: V(r)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: y
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (N(), z(x, { key: 7 }, [
				C("div", Kt, I(V(r)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				C("div", qt, [(N(!0), z(x, null, T(ee.value, (e) => (N(), S(a, {
					key: e.value,
					type: "button",
					class: B({ "is-on": i.value.compare === e.value }),
					onClick: (t) => v(e.value)
				}, {
					default: k(() => [R(I(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				C("div", Jt, [
					n[46] ||= C("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					E(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: V(r)("viewer.studio.prevB", "Previous B"),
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
					}, I(e.compareName || "—"), 9, Yt),
					E(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: V(r)("viewer.studio.nextB", "Next B"),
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
					title: V(r)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => o("pin-b")
				}, {
					default: k(() => [n[47] ||= C("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), R(" " + I(V(r)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), E(a, {
					type: "button",
					title: V(r)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => o("swap")
				}, {
					default: k(() => [n[48] ||= C("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), R(" " + I(V(r)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (N(), S(jt, {
					key: 0,
					modelValue: i.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => i.value.wipe = e,
					label: V(r)("viewer.studio.wipe", "Wipe"),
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
		let t = e, n = H(null), r = 0;
		function i() {
			let e = n.value, i = ze(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = je(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return P(() => [t.tick, t.threshold], i), w(i), (e, t) => (N(), z("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "mjr-studio-zebra",
			"aria-hidden": "true"
		}, null, 512));
	}
}), $t = ["aria-label"], en = { class: "mjr-studio__header" }, tn = { class: "mjr-studio__nav" }, nn = { class: "mjr-studio__counter" }, rn = { class: "mjr-studio__title" }, an = ["title"], on = { class: "mjr-studio__summary" }, sn = { class: "mjr-studio__actions" }, cn = ["title"], ln = {
	key: 4,
	class: "mjr-studio__unsupported"
}, un = ["aria-label", "title"], dn = { class: "mjr-studio__review" }, fn = { class: "mjr-studio__review-row" }, pn = { class: "mjr-studio__label" }, mn = {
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
}, bn = "mjr.studio.inspectorWidth", xn = 380, Sn = /* @__PURE__ */ O({
	__name: "StudioViewer",
	setup(u) {
		let d = H(null), p = H(null), h = H(null), te = H(null), b = H(!0);
		function ce() {
			try {
				let e = Number(localStorage.getItem(bn));
				return Number.isFinite(e) && e > xn ? e : null;
			} catch {
				return null;
			}
		}
		let w = H(ce()), O = H(w.value !== null && window.innerWidth > 900), M = H(null), F = null;
		P(M, (e, t, n) => {
			let r = e?.parentElement;
			if (!e || !r || typeof ResizeObserver > "u") return;
			let i = new ResizeObserver(() => {
				e.setAttribute("aria-valuenow", String(r.offsetWidth)), e.setAttribute("aria-valuemax", String(Math.floor(window.innerWidth * .7)));
			});
			i.observe(r), r.parentElement && i.observe(r.parentElement), n(() => {
				i.disconnect(), F = null;
			});
		});
		function fe() {
			try {
				w.value === null ? localStorage.removeItem(bn) : localStorage.setItem(bn, String(w.value));
			} catch {}
		}
		function he(e) {
			let t = Math.floor(window.innerWidth * .7), n = Math.max(xn, Math.min(Math.round(e), t));
			O.value = n > xn, w.value = O.value ? n : null;
		}
		function ve(e) {
			let t = M.value;
			t?.parentElement && e.button === 0 && e.isPrimary && (t.setPointerCapture(e.pointerId), F = {
				id: e.pointerId,
				x: e.clientX,
				width: t.parentElement.offsetWidth
			});
		}
		function ye(e) {
			F && F.id === e.pointerId && he(F.width + F.x - e.clientX);
		}
		function be(e) {
			F && F.id === e.pointerId && (F = null, fe());
		}
		function Ce() {
			he(xn), fe();
		}
		function we(e) {
			let t = M.value?.parentElement;
			if (t) {
				if (e.key === "Home") Ce();
				else if (e.key === "ArrowLeft" || e.key === "ArrowRight") he(t.offsetWidth + (e.key === "ArrowLeft" ? 32 : -32)), fe();
				else return;
				e.preventDefault(), e.stopPropagation();
			}
		}
		let Te = j(() => O.value ? r("viewer.studio.restoreInspector", "Restore Generation info (Shift+Tab)") : r("viewer.studio.expandInspector", "Expand Generation info (Shift+Tab)"));
		function Ee() {
			O.value = !b.value || !O.value, b.value = !0;
		}
		let U = H("generation"), Oe = H(!1), je = H(1), G = pe(null), Pe = pe(null), Fe = null, K = j(() => _.assets[_.index] ?? null), q = j(() => G.value ?? K.value), J = j(() => W(K.value)), Y = j(() => K.value ? n(K.value) : ""), X = j(() => _.assets.length), Le = j(() => Me(q.value)), Re = j(() => xe(q.value, Pe.value)), ze = j(() => Number(Pe.value?.frame_count) || null), Be = j(() => Number(q.value?.rating) || 0), Ve = j(() => Array.isArray(q.value?.tags) ? q.value.tags : []), Ue = j(() => {
			let { start: e, end: t } = De(X.value, _.index);
			return _.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), Z = me(ke()), We = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, Q = H(null), Ge = H(0), Ke = null, qe = -1, $ = j(() => J.value === "image" || J.value === "video"), Je = j(() => {
			if (!$.value) return null;
			let e = Q.value, t = _.assets, n = _.index;
			return e != null && e !== n && t[e] && W(t[e]) === J.value ? e : Se(t, n, 1, (e) => W(e) === J.value);
		}), Ye = j(() => Je.value != null), Xe = j(() => Je.value == null ? null : _.assets[Je.value]), Ze = j(() => Z.compare !== "off" && !!Xe.value), $e = j(() => Ze.value && Xe.value ? n(Xe.value) : null), et = j(() => Ze.value && Z.compare === "subtract" && J.value === "image" ? $e.value : null), tt = j(() => $.value && (Ie(Z) || et.value) ? `url(#${We})` : ""), nt = j(() => $.value && (Z.zebra || Z.scopes !== "off"));
		function rt() {
			return J.value === "image" ? p.value?.getSource?.() ?? null : J.value === "video" ? h.value?.getSource?.() ?? null : null;
		}
		function at() {
			return J.value === "image" ? p.value?.getBox?.() ?? null : J.value === "video" ? h.value?.getBox?.() ?? null : null;
		}
		function ot() {
			Ge.value += 1;
		}
		function st() {
			Ke && clearInterval(Ke), Ke = null;
		}
		P([
			nt,
			J,
			() => _.open
		], ([e, t, n]) => {
			st(), e && n && t === "video" && (qe = -1, Ke = setInterval(() => {
				let e = rt()?.currentTime ?? -1;
				e !== qe && (qe = e, ot());
			}, 120));
		}, { immediate: !0 }), P(nt, (e) => {
			e && le(ot);
		});
		function ct(e) {
			let t = Je.value ?? _.index, n = Se(_.assets, t, e, (e, t) => t !== _.index && W(e) === J.value);
			n != null && (Q.value = n);
		}
		function lt() {
			Q.value = _.index;
			let e = Se(_.assets, _.index, 1, (e) => W(e) === J.value);
			e != null && v(e), Z.compare === "off" && (Z.compare = "wipe");
		}
		function ut() {
			let e = Je.value;
			e != null && (Q.value = _.index, v(e));
		}
		function dt() {
			Ye.value && (Z.compare = Z.compare === "off" ? "wipe" : "off");
		}
		async function ft() {
			let t = await He(rt()), n = window.ClipboardItem;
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
		let pt = [
			"off",
			"hist",
			"wave",
			"both"
		], gt = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function _t(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		P(() => _.session, () => {
			Q.value = null, Z.compare = _.compare || "off", le(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && Dt(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function vt(e) {
			if (Fe?.abort(), G.value = null, Pe.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			Fe = t;
			try {
				let n = await Ne(e, {
					getAssetMetadata: c,
					getFileMetadataScoped: s,
					signal: t?.signal
				});
				Fe === t && K.value === e && (G.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = W(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await a(e.id, t ? { signal: t.signal } : {});
				Fe === t && n?.ok && (Pe.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		P(K, (e) => void vt(e), { immediate: !0 }), P(() => _.open, async (e) => {
			e ? (await le(), d.value?.focus?.(), window.addEventListener("keydown", Ot, !0)) : (window.removeEventListener("keydown", Ot, !0), st(), h.value?.release?.(), Fe?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), de(() => {
			window.removeEventListener("keydown", Ot, !0), st(), Fe?.abort();
		});
		function yt() {
			let e = K.value;
			ne(), e?.id != null && window.dispatchEvent(new CustomEvent(m, { detail: { assetId: String(e.id) } }));
		}
		function xt() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		function St() {
			if (!Y.value) return;
			let e = document.createElement("a");
			e.href = Y.value, e.download = String(K.value?.filename || ""), e.click();
		}
		async function Ct(t) {
			let n = K.value;
			if (!n) return;
			let i = Math.max(0, Math.min(5, t)), a = await l(n, i);
			if (!a?.ok) {
				e(a?.error || r("toast.ratingUpdateFailed", "Rating update failed"), "error");
				return;
			}
			n.rating = i, G.value = G.value ? {
				...G.value,
				rating: i
			} : n, window.dispatchEvent(new CustomEvent(g, { detail: {
				assetId: n.id == null ? "" : String(n.id),
				rating: i
			} }));
		}
		let wt = !1;
		async function Tt() {
			let n = K.value;
			if (wt || !n || !n.id && !n.filepath) return;
			let { session: i, assets: a } = _, s = f();
			wt = !0;
			try {
				let c = await t(n);
				if (!c?.ok) {
					e(c?.error || r("toast.fileDeleteFailed"), "error");
					return;
				}
				if (o(n.id) || s?._mjrRefreshGrid?.(), _.session !== i) return;
				let l = a.indexOf(n);
				if (l < 0) return;
				let u = _.index, d = Q.value;
				d === l ? Q.value = null : d != null && d > l && (Q.value = d - 1), a.splice(l, 1), a.length ? _.index = Math.min(u - Number(l < u), a.length - 1) : ne();
			} catch {
				e(r("toast.fileDeleteFailed"), "error");
			} finally {
				wt = !1;
			}
		}
		function Dt(e) {
			let t = e;
			return !!t?.isContentEditable || !!t?.closest?.("input, textarea, select, [contenteditable], [role=textbox]");
		}
		function Ot(e) {
			if (!_.open || e.target === M.value && e.target && (we(e), e.defaultPrevented)) return;
			if (Dt(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = J.value === "video" || J.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = $.value && i, o = !0;
			n === "Delete" ? i && !e.shiftKey && !e.repeat && !e.isComposing && !e.defaultPrevented && !ee() && Tt() : n === "Escape" && te.value?.closePanel?.() || (n === "Escape" ? yt() : r === "c" && (e.ctrlKey || e.metaKey) && $.value ? ft() : n === "ArrowLeft" && !e.shiftKey ? re(-1) : n === "ArrowRight" && !e.shiftKey ? re(1) : n === "ArrowLeft" && e.shiftKey && t ? h.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? h.value?.seekBy?.(5) : n === "Home" ? v(0) : n === "End" ? v(X.value - 1) : n === " " && t ? h.value?.togglePlay?.() : n === "," && t ? h.value?.stepFrame?.(-1) : n === "." && t ? h.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? h.value?.setLoopA?.() : (n === "o" || n === "O") && t ? h.value?.setLoopB?.() : (n === "u" || n === "U") && t ? h.value?.clearLoop?.() : (n === "m" || n === "M") && t ? h.value?.toggleMute?.() : n === "]" && t ? h.value?.cycleRate?.(1) : n === "[" && t ? h.value?.cycleRate?.(-1) : n === "Tab" && e.shiftKey ? Ee() : n === "Tab" ? b.value = !b.value : n === "f" || n === "F" ? xt() : (n === "+" || n === "=") && J.value === "image" ? p.value?.zoomBy?.(1.25) : n === "-" && J.value === "image" ? p.value?.zoomBy?.(.8) : n === "0" && J.value === "image" && e.altKey ? p.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? Ct(Number(n)) : r === "c" && i && Ye.value ? dt() : r === "b" && i && Ye.value ? lt() : r === "x" && i && Ze.value ? ut() : r === "z" && a ? Z.zebra = !Z.zebra : r === "s" && a ? Z.scopes = _t(pt, Z.scopes) : r === "g" && i && $.value ? Z.grid = _t(gt, Z.grid) : r === "p" && a ? Z.probe = !Z.probe : r === "l" && a ? Z.loupe = !Z.loupe : r === "r" && a ? Object.assign(Z, ke(), {
				loupeSize: Z.loupeSize,
				loupeZoom: Z.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function kt(e) {
			return i(e, 192) || "";
		}
		return (e, t) => {
			let n = ue("MButton");
			return N(), S(_e, { to: "body" }, [V(_).open ? (N(), z("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: B(["mjr-assets-manager mjr-studio", {
					"is-inspector-closed": !b.value,
					"is-inspector-expanded": b.value && O.value
				}]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": V(r)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				C("header", en, [
					C("div", tn, [
						E(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: V(r)("viewer.studio.prev", "Previous (←)"),
							disabled: X.value < 2,
							onClick: t[0] ||= (e) => V(re)(-1)
						}, {
							default: k(() => [...t[14] ||= [C("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						C("span", nn, I(V(_).index + 1) + " / " + I(X.value), 1),
						E(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: V(r)("viewer.studio.next", "Next (→)"),
							disabled: X.value < 2,
							onClick: t[1] ||= (e) => V(re)(1)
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
						title: q.value?.filepath || q.value?.filename
					}, I(q.value?.filename), 9, an), C("span", on, I(Le.value), 1)]),
					C("div", sn, [
						J.value === "image" ? (N(), z(x, { key: 0 }, [
							C("span", {
								class: "mjr-studio-chip",
								title: V(r)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, I(Math.round(je.value * 100)) + "%", 9, cn),
							E(n, {
								type: "button",
								class: "mjr-studio-btn",
								title: V(r)("viewer.studio.fit", "Fit"),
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
								title: V(r)("viewer.studio.actualSize", "Actual size"),
								onClick: t[3] ||= (e) => p.value?.actualSize()
							}, {
								default: k(() => [...t[17] ||= [R("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							E(n, {
								type: "button",
								class: B(["mjr-studio-btn", { "is-on": Oe.value }]),
								title: V(r)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: t[4] ||= (e) => Oe.value = !Oe.value
							}, {
								default: k(() => [...t[18] ||= [C("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : D("", !0),
						Ye.value ? (N(), S(n, {
							key: 1,
							type: "button",
							class: B(["mjr-studio-btn", { "is-on": Ze.value }]),
							title: V(r)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: dt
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
							title: V(r)("viewer.studio.download", "Download"),
							onClick: St
						}, {
							default: k(() => [...t[20] ||= [C("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						E(n, {
							type: "button",
							class: B(["mjr-studio-btn", { "is-on": b.value }]),
							title: V(r)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: t[5] ||= (e) => b.value = !b.value
						}, {
							default: k(() => [...t[21] ||= [C("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						b.value ? (N(), S(n, {
							key: 2,
							type: "button",
							class: "mjr-studio-btn mjr-studio__resize-inspector",
							title: Te.value,
							"aria-label": Te.value,
							"aria-keyshortcuts": "Shift+Tab",
							onClick: Ee
						}, {
							default: k(() => [C("i", {
								class: B(["pi", O.value ? "pi-angle-double-right" : "pi-angle-double-left"]),
								"aria-hidden": "true"
							}, null, 2)]),
							_: 1
						}, 8, ["title", "aria-label"])) : D("", !0),
						E(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: V(r)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: xt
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
							title: V(r)("viewer.studio.close", "Close (Esc)"),
							onClick: yt
						}, {
							default: k(() => [...t[23] ||= [C("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				C("main", {
					class: "mjr-studio__body",
					style: L(w.value ? { "--mjr-inspector-width": w.value + "px" } : {})
				}, [C("section", { class: B(["mjr-studio__stage", { "has-rail": $.value }]) }, [
					tt.value ? (N(), S(Qe, {
						key: 0,
						"filter-id": We,
						channel: V(Z).channel,
						exposure: V(Z).exposure,
						gamma: V(Z).gamma,
						"subtract-src": et.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : D("", !0),
					J.value === "image" ? (N(), S(mt, {
						ref_key: "imageStage",
						ref: p,
						key: `img:${Y.value}`,
						wipe: V(Z).wipe,
						"onUpdate:wipe": t[6] ||= (e) => V(Z).wipe = e,
						src: Y.value,
						alt: K.value?.filename,
						checker: Oe.value,
						"media-filter": tt.value,
						"compare-src": $e.value,
						compare: V(Z).compare,
						class: B({ "is-probing": V(Z).probe || V(Z).loupe }),
						onZoom: t[7] ||= (e) => je.value = e,
						onLoaded: ot,
						onDismiss: yt
					}, {
						overlay: k(({ width: e, height: t }) => [V(Z).zebra ? (N(), S(Qt, {
							key: 0,
							"get-source": rt,
							threshold: V(Z).zebraThreshold,
							tick: Ge.value
						}, null, 8, ["threshold", "tick"])) : D("", !0), E(it, {
							width: e,
							height: t,
							grid: V(Z).grid,
							aspect: V(Z).aspect,
							"mask-opacity": V(Z).maskOpacity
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
					])) : J.value === "video" || J.value === "audio" ? (N(), S(Ae, {
						ref_key: "player",
						ref: h,
						key: `media:${Y.value}`,
						wipe: V(Z).wipe,
						"onUpdate:wipe": t[8] ||= (e) => V(Z).wipe = e,
						src: Y.value,
						kind: J.value,
						fps: Re.value,
						"frame-count": ze.value,
						filename: K.value?.filename,
						"media-filter": tt.value,
						"compare-src": $e.value,
						compare: V(Z).compare,
						class: B({ "is-probing": V(Z).probe || V(Z).loupe }),
						"light-dismiss": "",
						onDismiss: yt
					}, {
						overlay: k(({ width: e, height: t }) => [V(Z).zebra ? (N(), S(Qt, {
							key: 0,
							"get-source": rt,
							threshold: V(Z).zebraThreshold,
							tick: Ge.value
						}, null, 8, ["threshold", "tick"])) : D("", !0), E(it, {
							width: e,
							height: t,
							grid: V(Z).grid,
							aspect: V(Z).aspect,
							"mask-opacity": V(Z).maskOpacity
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
					])) : J.value === "model3d" ? (N(), S(ht, {
						key: `3d:${Y.value}`,
						asset: K.value,
						src: Y.value
					}, null, 8, ["asset", "src"])) : (N(), z("div", ln, [t[24] ||= C("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), C("span", null, I(V(r)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					$.value ? (N(), S(Zt, {
						key: 5,
						ref_key: "toolRail",
						ref: te,
						tools: V(Z),
						"onUpdate:tools": t[9] ||= (e) => ge(Z) ? Z.value = e : Z = e,
						"is-video": J.value === "video",
						"can-analyse": $.value,
						"can-compare": Ye.value,
						"compare-name": Xe.value?.filename,
						onCycleB: ct,
						onPinB: lt,
						onSwap: ut,
						onCopy: ft
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : D("", !0),
					$.value && V(Z).scopes !== "off" ? (N(), S(Et, {
						key: 6,
						"get-source": rt,
						mode: V(Z).scopes,
						tick: Ge.value
					}, null, 8, ["mode", "tick"])) : D("", !0),
					$.value && (V(Z).probe || V(Z).loupe) ? (N(), S(bt, {
						key: 7,
						"get-source": rt,
						"get-box": at,
						probe: V(Z).probe,
						loupe: V(Z).loupe,
						"loupe-size": V(Z).loupeSize,
						"loupe-zoom": V(Z).loupeZoom,
						"media-filter": et.value ? "" : tt.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : D("", !0)
				], 2), b.value && q.value ? (N(), z("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: t[13] ||= A(() => {}, ["stop"])
				}, [
					C("div", {
						ref_key: "inspectorDivider",
						ref: M,
						class: "mjr-studio__divider",
						role: "separator",
						"aria-orientation": "vertical",
						"aria-valuemin": xn,
						"aria-label": V(r)("viewer.studio.resizeInfo", "Resize Generation info"),
						title: V(r)("viewer.studio.dragInfo", "Drag to resize · Double-click to reset"),
						tabindex: "0",
						onPointerdown: ve,
						onPointermove: ye,
						onLostpointercapture: be,
						onDblclick: Ce
					}, null, 40, un),
					C("div", dn, [C("div", fn, [C("span", pn, I(V(r)("sidebar.rating", "Rating")), 1), (N(), S(y, {
						key: `r:${q.value.id}`,
						asset: q.value,
						"model-value": Be.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (N(), S(se, {
						key: `t:${q.value.id}`,
						asset: q.value,
						"model-value": Ve.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					C("nav", mn, [
						E(n, {
							type: "button",
							role: "tab",
							class: B({ "is-active": U.value === "generation" }),
							onClick: t[10] ||= (e) => U.value = "generation"
						}, {
							default: k(() => [R(I(V(r)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						E(n, {
							type: "button",
							role: "tab",
							class: B({ "is-active": U.value === "workflow" }),
							onClick: t[11] ||= (e) => U.value = "workflow"
						}, {
							default: k(() => [R(I(V(r)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						E(n, {
							type: "button",
							role: "tab",
							class: B({ "is-active": U.value === "file" }),
							onClick: t[12] ||= (e) => U.value = "file"
						}, {
							default: k(() => [R(I(V(r)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					C("div", hn, [U.value === "generation" ? (N(), S(ae, {
						key: `g:${q.value.id}`,
						asset: q.value
					}, null, 8, ["asset"])) : U.value === "workflow" ? (N(), S(oe, {
						key: `w:${q.value.id}`,
						asset: q.value
					}, null, 8, ["asset"])) : (N(), S(ie, {
						key: `f:${q.value.id}`,
						asset: q.value
					}, null, 8, ["asset"]))])
				], 32)) : D("", !0)], 4),
				X.value > 1 ? (N(), z("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": V(r)("viewer.studio.filmstrip", "Filmstrip")
				}, [(N(!0), z(x, null, T(Ue.value, (e) => (N(), S(n, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: B(["mjr-studio__thumb", { "is-current": e.index === V(_).index }]),
					"aria-selected": e.index === V(_).index,
					title: e.asset?.filename,
					onClick: (t) => V(v)(e.index)
				}, {
					default: k(() => [kt(e.asset) ? (N(), z("img", {
						key: 0,
						src: kt(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, _n)) : (N(), z("i", vn)), V(W)(e.asset) === "video" ? (N(), z("i", yn)) : D("", !0)]),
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
}), Cn = /* @__PURE__ */ O({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function r(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			if (!n.length) return;
			let r = Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), i = String(t?.mode || "").trim().toLowerCase();
			te(n, r, i) && (t.handled = !0);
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
		}), (e, t) => (N(), z(x, null, [E(Sn), E(q)], 64));
	}
});
//#endregion
export { Cn as default };
