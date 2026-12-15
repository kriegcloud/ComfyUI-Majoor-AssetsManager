import { Gt as e, P as t, Zn as n, an as r, d as i, fr as a, l as o, o as s, or as c, w as l } from "./client-1ewKyKiZ.js";
import { a as u, i as d, m as f, r as p, s as ee } from "./floatingViewerManager-CzlR6joH.js";
import { w as m } from "./minimap-DGL9-bHg.js";
import { i as h, r as g, t as _ } from "./events-CKNQKBLk.js";
import { G as v, H as y, U as te, V as ne, W as b, a as re, i as x, n as ie, r as ae, t as oe } from "./TagsEditor-CQqfyyWq.js";
import { $ as S, A as C, B as se, C as w, D as T, E, H as D, J as ce, K as O, M as k, O as A, P as j, Q as M, S as N, T as P, U as F, V as le, W as I, X as L, Y as R, b as z, gt as B, ht as V, j as H, k as U, lt as ue, mt as W, ot as de, pt as G, q as K, rt as fe, st as q, w as pe, z as J } from "./mjr-primevue-DzKZkDgl.js";
import { C as Y, _ as me, a as he, b as ge, c as _e, d as ve, f as ye, g as be, h as xe, i as Se, l as Ce, m as we, n as Te, o as Ee, p as X, r as De, s as Oe, t as ke, u as Ae, v as je, x as Me, y as Ne } from "./genInfo-CWBF3W11.js";
//#endregion
//#region ui/vue/components/viewer/FloatingViewerHost.vue
var Pe = /* @__PURE__ */ j({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = q(null), n = null;
		return D(() => {
			n = u(t.value);
		}), F(() => {
			n?.(), n = null;
		}), (e, n) => (I(), U("div", {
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
}), Z = null, Fe = null;
function Ie(e, t, n) {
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
function Le(e, t = 256) {
	if (!$(e)) return null;
	let { w: n, h: r } = Q(e), i = Me(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = Ie(Z, i.w, i.h);
		return Z = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function Re(e, t, n) {
	if (!$(e)) return null;
	let { w: r, h: i } = Q(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = Ie(Fe, 1, 1);
		if (Fe = t, !n) return null;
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
function ze(e, t, n, r, i) {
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
async function Be(e) {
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
var Ve = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, He = ["id"], Ue = ["href"], We = ["in"], Ge = ["slope"], Ke = ["slope"], qe = ["slope"], Je = {
	in: "mjrExposed",
	result: "mjrGamma"
}, Ye = ["exponent"], Xe = ["exponent"], Ze = ["exponent"], Qe = ["values"], $e = /* @__PURE__ */ j({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let t = e, n = P(() => Ce(t.channel)), r = P(() => xe(t.exposure)), i = P(() => me(t.gamma));
		return (t, a) => (I(), U("svg", Ve, [E("defs", null, [E("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (I(), U(w, { key: 0 }, [E("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, Ue), a[0] ||= C("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : A("", !0),
			E("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				E("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, Ge),
				E("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke),
				E("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, qe)
			], 8, We),
			E("feComponentTransfer", Je, [
				E("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ye),
				E("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Xe),
				E("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ze)
			]),
			n.value ? (I(), U("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, Qe)) : A("", !0)
		], 8, He)])]));
	}
}), et = ["viewBox"], tt = ["d", "fill"], nt = [
	"x",
	"y",
	"width",
	"height"
], rt = [
	"x1",
	"y1",
	"x2",
	"y2"
], it = [
	"x",
	"y",
	"width",
	"height"
], at = /* @__PURE__ */ j({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = P(() => je(t.width, t.height, t.grid)), r = P(() => _e(t.width, t.height, t.aspect)), i = P(() => {
			let e = r.value;
			if (!e) return "";
			let { width: n, height: i } = t;
			return `M0 0H${n}V${i}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), a = P(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!r.value));
		return (t, o) => a.value ? (I(), U("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			i.value ? (I(), U("path", {
				key: 0,
				d: i.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, tt)) : A("", !0),
			r.value ? (I(), U("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt)) : A("", !0),
			(I(!0), U(w, null, O(n.value.lines, (e, t) => (I(), U("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt))), 128)),
			(I(!0), U(w, null, O(n.value.rects, (e, t) => (I(), U("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, it))), 128))
		], 8, et)) : A("", !0);
	}
}), ot = ["src", "alt"], st = ["src"], ct = ["src"], lt = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, ut = { class: "is-sep" }, dt = {
	key: 1,
	class: "mjr-studio-stage__error"
}, ft = .05, pt = 32, mt = 16, ht = /* @__PURE__ */ j({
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
		let r = e, i = n, a = q(null), o = q(null), s = q(null), c = q({
			w: 0,
			h: 0
		}), l = q(1), u = q({
			x: 0,
			y: 0
		}), d = q(!0), f = q(!1), p = q(!1), ee = q(!1), m = null, h = null, g = P(() => !!r.compareSrc && r.compare !== "off"), _ = P(() => g.value && r.compare === "side"), v = P(() => g.value && (r.compare === "wipe" || r.compare === "wipeV")), y = P(() => g.value ? Ae(r.compare) : null), te = P(() => g.value && r.compare !== "subtract");
		function ne() {
			return _.value ? c.value.w * 2 + mt : c.value.w;
		}
		function b() {
			let e = a.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function re() {
			let { w: e, h: t } = b();
			return !c.value.w || !c.value.h || !e || !t ? 1 : Math.min(e / ne(), t / c.value.h);
		}
		function x() {
			d.value = !0, l.value = re(), u.value = {
				x: _.value ? -((c.value.w + mt) / 2) * l.value : 0,
				y: 0
			}, i("zoom", l.value);
		}
		function ie(e, t) {
			let n = Math.max(ft, Math.min(pt, e)), { w: r, h: a } = b(), o = t ? t.x - r / 2 : 0, s = t ? t.y - a / 2 : 0, c = n / l.value;
			u.value = {
				x: o - (o - u.value.x) * c,
				y: s - (s - u.value.y) * c
			}, l.value = n, d.value = !1, i("zoom", l.value);
		}
		function ae(e) {
			ie(l.value * e);
		}
		function oe() {
			ie(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function C() {
			d.value ? oe() : x();
		}
		function se(e) {
			e.preventDefault();
			let t = a.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			ie(l.value * n, t ? {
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
		function T(e) {
			m && (u.value = {
				x: m.ox + e.clientX - m.x,
				y: m.oy + e.clientY - m.y
			}, Math.abs(e.clientX - m.x) + Math.abs(e.clientY - m.y) > 2 && (d.value = !1));
		}
		function ce(e) {
			let t = m;
			t && e.currentTarget?.releasePointerCapture?.(t.id), m = null, p.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === a.value && i("dismiss");
		}
		function O(e) {
			let t = o.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = r.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			i("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function k(e) {
			ee.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), O(e);
		}
		function j(e) {
			ee.value && O(e);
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
			}), x();
		}
		let R = P(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), H = P(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), ue = P(() => {
			if (y.value) return { mixBlendMode: y.value };
			if (v.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), de = P(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return L(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), L(_, () => {
			d.value && x();
		}), D(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && x();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), le(() => h?.disconnect()), t({
			zoomBy: ae,
			fit: x,
			actualSize: oe,
			toggleFitActual: C,
			getSource: () => s.value && !f.value ? s.value : null,
			getBox: () => o.value,
			naturalSize: () => ({ ...c.value })
		}), (t, n) => (I(), U("div", {
			ref_key: "stage",
			ref: a,
			class: W(["mjr-studio-stage", {
				"is-checker": e.checker,
				"is-dragging": p.value
			}]),
			onWheel: se,
			onPointerdown: w,
			onPointermove: T,
			onPointerup: ce,
			onPointercancel: ce,
			onDblclick: C
		}, [
			S(E("div", {
				class: "mjr-studio-stage__box",
				style: V(R.value)
			}, [
				E("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: V(H.value)
				}, [(I(), U("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: F,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, ot)), te.value && !_.value ? (I(), U("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: V(ue.value)
				}, null, 12, st)) : A("", !0)], 4),
				K(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				v.value ? (I(), U("div", {
					key: 0,
					class: W(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: V(de.value),
					onPointerdown: N(k, ["stop"]),
					onPointermove: j,
					onPointerup: M,
					onPointercancel: M,
					onDblclick: n[1] ||= N((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [E("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : A("", !0),
				te.value && _.value ? (I(), U("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: V({
						left: `calc(100% + ${mt}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(I(), U("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, ct))], 4)) : A("", !0)
			], 4), [[z, !f.value]]),
			g.value ? (I(), U("div", lt, [
				n[3] ||= E("span", null, "A", -1),
				E("span", ut, B(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= E("span", null, "B", -1)
			])) : A("", !0),
			f.value ? (I(), U("div", dt, [n[5] ||= E("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), E("span", null, B(e.alt), 1)])) : A("", !0)
		], 34));
	}
}), gt = /* @__PURE__ */ j({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = q(null), r = null;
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
		return D(() => {
			if (n.value && t.src) try {
				r = Y(t.asset, t.src, {
					hostClassName: "mjr-model3d-host mjr-studio-model3d__host",
					canvasClassName: "mjr-model3d-render-canvas mjr-studio-model3d__canvas",
					hintText: "Rotate: left drag  Pan: right drag  Zoom: wheel or middle drag",
					disableViewerTransform: !0
				}), r && n.value.appendChild(r);
			} catch (e) {
				console.debug?.(e);
			}
		}), le(i), (e, t) => (I(), U("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= N(() => {}, ["stop"]),
			onPointerdown: t[1] ||= N(() => {}, ["stop"]),
			onContextmenu: t[2] ||= N(() => {}, ["prevent"])
		}, null, 544));
	}
}), _t = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, vt = ["width", "height"], yt = { class: "is-dim" }, bt = { class: "is-dim" }, xt = /* @__PURE__ */ j({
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
		let t = e, n = q(null), r = q(null), i = ue(null), a = 0, o = null;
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
			}, t.loupe && n.value && ze(n.value, c, f, p, t.loupeZoom), t.probe) {
				let e = Re(c, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					...be(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function c(e) {
			o = e, a ||= requestAnimationFrame(s);
		}
		return D(() => window.addEventListener("pointermove", c, { passive: !0 })), le(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (I(), U("div", _t, [e.loupe ? (I(), U("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: V({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + 18}px`,
				width: `${e.loupeSize}px`,
				height: `${e.loupeSize}px`
			})
		}, [E("canvas", {
			ref_key: "loupeCanvas",
			ref: n,
			width: e.loupeSize,
			height: e.loupeSize,
			style: V(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, vt), a[0] ||= E("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : A("", !0), e.probe && i.value ? (I(), U("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: V({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			E("span", {
				class: "mjr-studio-probe__swatch",
				style: V({ background: i.value.hex })
			}, null, 4),
			E("span", null, B(i.value.hex), 1),
			E("span", yt, B(i.value.rgb), 1),
			E("span", bt, "L " + B(i.value.luma) + " · " + B(i.value.x) + "," + B(i.value.y), 1)
		], 4)) : A("", !0)])) : A("", !0);
	}
}), St = {
	class: "mjr-studio-scopes",
	"aria-label": "Scopes"
}, Ct = {
	key: 0,
	class: "mjr-studio-scopes__panel"
}, wt = { class: "mjr-studio-scopes__label" }, Tt = {
	key: 1,
	class: "mjr-studio-scopes__panel"
}, Et = { class: "mjr-studio-scopes__label" }, Dt = /* @__PURE__ */ j({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = q(null), i = q(null);
		function a(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let i = ve(e);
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
			let o = ye(e, t, n, 256), s = a.createImageData(o.columns, 256);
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
			let e = Le(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && a(e.data), (t.mode === "wave" || t.mode === "both") && o(e.data, e.width, e.height));
		}
		return L(() => [t.tick, t.mode], () => requestAnimationFrame(s)), D(s), (t, a) => (I(), U("div", St, [e.mode === "hist" || e.mode === "both" ? (I(), U("div", Ct, [E("span", wt, B(G(r)("viewer.studio.histogram", "Histogram")), 1), E("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : A("", !0), e.mode === "wave" || e.mode === "both" ? (I(), U("div", Tt, [E("span", Et, B(G(r)("viewer.studio.waveform", "Waveform")), 1), E("canvas", {
			ref_key: "wave",
			ref: i,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : A("", !0)]));
	}
}), Ot = ["title"], kt = { class: "mjr-studio-slider__head" }, At = { class: "mjr-studio-slider__value" }, jt = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], Mt = /* @__PURE__ */ j({
	__name: "StudioSlider",
	props: /*@__PURE__*/ J({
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
		let t = e, n = R(e, "modelValue"), r = q(null), i = q(!1), a = P(() => (n.value - t.min) / (t.max - t.min) * 100), o = P(() => t.format ? t.format(n.value) : String(n.value));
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
		return (t, i) => (I(), U("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: p
		}, [E("div", kt, [E("span", null, B(e.label), 1), E("span", At, B(o.value), 1)]), E("div", {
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
		}, [E("div", {
			class: "mjr-studio-slider__fill",
			style: V({ width: `${a.value}%` })
		}, null, 4), E("div", {
			class: "mjr-studio-slider__knob",
			style: V({ left: `${a.value}%` })
		}, null, 4)], 40, jt)], 40, Ot));
	}
}), Nt = ["aria-label"], Pt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Ft = { class: "mjr-studio-rail__title" }, It = { class: "mjr-studio-seg" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-rail__title" }, zt = { class: "mjr-studio-seg" }, Bt = { class: "mjr-studio-rail__title" }, Vt = { class: "mjr-studio-seg is-wrap" }, Ht = { class: "mjr-studio-rail__title" }, Ut = { class: "mjr-studio-seg is-wrap" }, Wt = { class: "mjr-studio-rail__title" }, Gt = { class: "mjr-studio-seg is-wrap" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-rail__title" }, Jt = { class: "mjr-studio-seg is-wrap" }, Yt = { class: "mjr-studio-rail__b" }, Xt = ["title"], Zt = { class: "mjr-studio-seg" }, Qt = /* @__PURE__ */ j({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ J({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ J([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let i = R(e, "tools"), a = e, o = n, s = q(null), c = q(0), l = q(null), u = [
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
		], ee = P(() => Oe.filter((e) => !(a.isVideo && e.imageOnly))), m = P(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
		function h(e, t) {
			if (s.value === e) {
				s.value = null;
				return;
			}
			let n = t.currentTarget, r = l.value?.getBoundingClientRect().top ?? 0;
			c.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), s.value = e;
		}
		function g() {
			let e = we();
			i.value.exposure = e.exposure, i.value.gamma = e.gamma;
		}
		function _() {
			let e = we();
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
		D(() => {
			document.addEventListener("pointerdown", y, !0);
		}), le(() => {
			document.removeEventListener("pointerdown", y, !0);
		});
		let te = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, ne = (e) => e.toFixed(2), b = (e) => `${Math.round(e * 100)}%`, re = (e) => `${e}×`, x = (e) => `${e}px`;
		function ie() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return t({ closePanel: ie }), (t, n) => {
			let a = ce("MButton");
			return I(), U("div", {
				ref_key: "rail",
				ref: l,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= N(() => {}, ["stop"]),
				onWheel: n[25] ||= N(() => {}, ["stop"]),
				onDblclick: n[26] ||= N(() => {}, ["stop"])
			}, [E("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": G(r)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (I(), U(w, { key: 0 }, [
					k(a, {
						type: "button",
						class: W(["mjr-studio-rail__btn", {
							"is-on": i.value.channel !== "rgb",
							"is-open": s.value === "channels"
						}]),
						title: G(r)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => h("channels", e)
					}, {
						default: M(() => [n[27] ||= E("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), i.value.channel === "rgb" ? A("", !0) : (I(), U("span", Pt, B(i.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					k(a, {
						type: "button",
						class: W(["mjr-studio-rail__btn", {
							"is-on": m.value,
							"is-open": s.value === "exposure"
						}]),
						title: G(r)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: n[1] ||= (e) => h("exposure", e)
					}, {
						default: M(() => [...n[28] ||= [E("i", {
							class: "pi pi-bolt",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					k(a, {
						type: "button",
						class: W(["mjr-studio-rail__btn", {
							"is-on": i.value.zebra,
							"is-open": s.value === "zebra"
						}]),
						title: G(r)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: n[2] ||= (e) => h("zebra", e)
					}, {
						default: M(() => [...n[29] ||= [E("i", {
							class: "pi pi-exclamation-triangle",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					k(a, {
						type: "button",
						class: W(["mjr-studio-rail__btn", {
							"is-on": i.value.scopes !== "off",
							"is-open": s.value === "scopes"
						}]),
						title: G(r)("viewer.studio.scopes", "Scopes (S)"),
						onClick: n[3] ||= (e) => h("scopes", e)
					}, {
						default: M(() => [...n[30] ||= [E("i", {
							class: "pi pi-chart-bar",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					n[31] ||= E("span", { class: "mjr-studio-rail__sep" }, null, -1)
				], 64)) : A("", !0),
				k(a, {
					type: "button",
					class: W(["mjr-studio-rail__btn", {
						"is-on": i.value.grid !== "off",
						"is-open": s.value === "grid"
					}]),
					title: G(r)("viewer.studio.grid", "Guides (G)"),
					onClick: n[4] ||= (e) => h("grid", e)
				}, {
					default: M(() => [...n[32] ||= [E("i", {
						class: "pi pi-th-large",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				k(a, {
					type: "button",
					class: W(["mjr-studio-rail__btn", {
						"is-on": i.value.aspect !== "off",
						"is-open": s.value === "aspect"
					}]),
					title: G(r)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => h("aspect", e)
				}, {
					default: M(() => [...n[33] ||= [E("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (I(), U(w, { key: 1 }, [
					n[36] ||= E("span", { class: "mjr-studio-rail__sep" }, null, -1),
					k(a, {
						type: "button",
						class: W(["mjr-studio-rail__btn", { "is-on": i.value.probe }]),
						title: G(r)("viewer.studio.probe", "Pixel probe (P)"),
						onClick: n[6] ||= (e) => i.value.probe = !i.value.probe
					}, {
						default: M(() => [...n[34] ||= [E("i", {
							class: "pi pi-map-marker",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					k(a, {
						type: "button",
						class: W(["mjr-studio-rail__btn", {
							"is-on": i.value.loupe,
							"is-open": s.value === "loupe"
						}]),
						title: G(r)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: n[7] ||= (e) => i.value.loupe = !i.value.loupe,
						onContextmenu: n[8] ||= N((e) => h("loupe", e), ["prevent"])
					}, {
						default: M(() => [...n[35] ||= [E("i", {
							class: "pi pi-search-plus",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"])
				], 64)) : A("", !0),
				e.canCompare ? (I(), U(w, { key: 2 }, [n[38] ||= E("span", { class: "mjr-studio-rail__sep" }, null, -1), k(a, {
					type: "button",
					class: W(["mjr-studio-rail__btn", {
						"is-on": i.value.compare !== "off",
						"is-open": s.value === "compare"
					}]),
					title: G(r)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: n[9] ||= (e) => h("compare", e)
				}, {
					default: M(() => [...n[37] ||= [E("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"])], 64)) : A("", !0),
				n[41] ||= E("span", { class: "mjr-studio-rail__sep" }, null, -1),
				e.canAnalyse ? (I(), T(a, {
					key: 3,
					type: "button",
					class: "mjr-studio-rail__btn",
					title: G(r)("viewer.studio.copy", "Copy image / frame to clipboard"),
					onClick: n[10] ||= (e) => o("copy")
				}, {
					default: M(() => [...n[39] ||= [E("i", {
						class: "pi pi-copy",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])) : A("", !0),
				k(a, {
					type: "button",
					class: "mjr-studio-rail__btn",
					title: G(r)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: _
				}, {
					default: M(() => [...n[40] ||= [E("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Nt), s.value ? (I(), U("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: V({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (I(), U(w, { key: 0 }, [E("div", Ft, B(G(r)("viewer.studio.channels", "Channels")), 1), E("div", It, [(I(), U(w, null, O(u, (e) => k(a, {
				key: e.value,
				type: "button",
				class: W({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: M(() => [H(B(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (I(), U(w, { key: 1 }, [
				E("div", Lt, B(G(r)("viewer.studio.exposure", "Exposure / gamma")), 1),
				k(Mt, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => i.value.exposure = e,
					label: G(r)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: te
				}, null, 8, ["modelValue", "label"]),
				k(Mt, {
					modelValue: i.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => i.value.gamma = e,
					label: G(r)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: ne
				}, null, 8, ["modelValue", "label"]),
				k(a, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: g
				}, {
					default: M(() => [H(B(G(r)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (I(), U(w, { key: 2 }, [
				E("div", Rt, B(G(r)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				E("div", zt, [k(a, {
					type: "button",
					class: W({ "is-on": !i.value.zebra }),
					onClick: n[13] ||= (e) => i.value.zebra = !1
				}, {
					default: M(() => [...n[42] ||= [H("Off", -1)]]),
					_: 1
				}, 8, ["class"]), k(a, {
					type: "button",
					class: W({ "is-on": i.value.zebra }),
					onClick: n[14] ||= (e) => i.value.zebra = !0
				}, {
					default: M(() => [...n[43] ||= [H("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				k(Mt, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => i.value.zebraThreshold = e,
					label: G(r)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: b
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (I(), U(w, { key: 3 }, [E("div", Bt, B(G(r)("viewer.studio.scopes", "Scopes (S)")), 1), E("div", Vt, [(I(), U(w, null, O(d, (e) => k(a, {
				key: e.value,
				type: "button",
				class: W({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: M(() => [H(B(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (I(), U(w, { key: 4 }, [E("div", Ht, B(G(r)("viewer.studio.grid", "Guides (G)")), 1), E("div", Ut, [(I(), U(w, null, O(f, (e) => k(a, {
				key: e.value,
				type: "button",
				class: W({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: M(() => [H(B(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (I(), U(w, { key: 5 }, [
				E("div", Wt, B(G(r)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				E("div", Gt, [(I(), U(w, null, O(p, (e) => k(a, {
					key: e.value,
					type: "button",
					class: W({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: M(() => [H(B(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				k(Mt, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => i.value.maskOpacity = e,
					label: G(r)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: b
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (I(), U(w, { key: 6 }, [
				E("div", Kt, B(G(r)("viewer.studio.loupeTitle", "Loupe")), 1),
				k(Mt, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => i.value.loupeZoom = e,
					label: G(r)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: re
				}, null, 8, ["modelValue", "label"]),
				k(Mt, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => i.value.loupeSize = e,
					label: G(r)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: x
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (I(), U(w, { key: 7 }, [
				E("div", qt, B(G(r)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				E("div", Jt, [(I(!0), U(w, null, O(ee.value, (e) => (I(), T(a, {
					key: e.value,
					type: "button",
					class: W({ "is-on": i.value.compare === e.value }),
					onClick: (t) => v(e.value)
				}, {
					default: M(() => [H(B(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				E("div", Yt, [
					n[46] ||= E("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					k(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: G(r)("viewer.studio.prevB", "Previous B"),
						onClick: n[19] ||= (e) => o("cycle-b", -1)
					}, {
						default: M(() => [...n[44] ||= [E("i", {
							class: "pi pi-chevron-left",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"]),
					E("span", {
						class: "mjr-studio-rail__b-name",
						title: e.compareName
					}, B(e.compareName || "—"), 9, Xt),
					k(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: G(r)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => o("cycle-b", 1)
					}, {
						default: M(() => [...n[45] ||= [E("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				E("div", Zt, [k(a, {
					type: "button",
					title: G(r)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => o("pin-b")
				}, {
					default: M(() => [n[47] ||= E("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), H(" " + B(G(r)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), k(a, {
					type: "button",
					title: G(r)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => o("swap")
				}, {
					default: M(() => [n[48] ||= E("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), H(" " + B(G(r)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (I(), T(Mt, {
					key: 0,
					modelValue: i.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => i.value.wipe = e,
					label: G(r)("viewer.studio.wipe", "Wipe"),
					min: 0,
					max: 100,
					step: 1,
					"default-value": 50,
					format: (e) => `${e}%`
				}, null, 8, [
					"modelValue",
					"label",
					"format"
				])) : A("", !0)
			], 64)) : A("", !0)], 4)) : A("", !0)], 544);
		};
	}
}), $t = /* @__PURE__ */ j({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = q(null), r = 0;
		function i() {
			let e = n.value, i = Le(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = X(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return L(() => [t.tick, t.threshold], i), D(i), (e, t) => (I(), U("canvas", {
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
}, xn = /* @__PURE__ */ j({
	__name: "StudioViewer",
	setup(u) {
		let d = q(null), p = q(null), g = q(null), te = q(null), S = q(!0), C = q("generation"), D = q(!1), j = q(1), F = ue(null), R = ue(null), z = null, V = P(() => v.assets[v.index] ?? null), K = P(() => F.value ?? V.value), J = P(() => Ee(V.value)), Y = P(() => V.value ? n(V.value) : ""), me = P(() => v.assets.length), _e = P(() => De(K.value)), ve = P(() => he(K.value, R.value)), ye = P(() => Number(R.value?.frame_count) || null), be = P(() => Number(K.value?.rating) || 0), xe = P(() => Array.isArray(K.value?.tags) ? K.value.tags : []), Ce = P(() => {
			let { start: e, end: t } = Se(me.value, v.index);
			return v.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), X = de(we()), Oe = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, Ae = q(null), je = q(0), Me = null, Pe = -1, Z = P(() => J.value === "image" || J.value === "video"), Fe = P(() => {
			if (!Z.value) return null;
			let e = Ae.value, t = v.assets, n = v.index;
			return e != null && e !== n && t[e] && Ee(t[e]) === J.value ? e : ge(t, n, 1, (e) => Ee(e) === J.value);
		}), Ie = P(() => Fe.value != null), Q = P(() => Fe.value == null ? null : v.assets[Fe.value]), $ = P(() => X.compare !== "off" && !!Q.value), Le = P(() => $.value && Q.value ? n(Q.value) : null), Re = P(() => $.value && X.compare === "subtract" && J.value === "image" ? Le.value : null), ze = P(() => Z.value && (Ne(X) || Re.value) ? `url(#${Oe})` : ""), Ve = P(() => Z.value && (X.zebra || X.scopes !== "off"));
		function He() {
			return J.value === "image" ? p.value?.getSource?.() ?? null : J.value === "video" ? g.value?.getSource?.() ?? null : null;
		}
		function Ue() {
			return J.value === "image" ? p.value?.getBox?.() ?? null : J.value === "video" ? g.value?.getBox?.() ?? null : null;
		}
		function We() {
			je.value += 1;
		}
		function Ge() {
			Me && clearInterval(Me), Me = null;
		}
		L([
			Ve,
			J,
			() => v.open
		], ([e, t, n]) => {
			Ge(), e && n && t === "video" && (Pe = -1, Me = setInterval(() => {
				let e = He()?.currentTime ?? -1;
				e !== Pe && (Pe = e, We());
			}, 120));
		}, { immediate: !0 }), L(Ve, (e) => {
			e && se(We);
		});
		function Ke(e) {
			let t = Fe.value ?? v.index, n = ge(v.assets, t, e, (e, t) => t !== v.index && Ee(e) === J.value);
			n != null && (Ae.value = n);
		}
		function qe() {
			Ae.value = v.index;
			let e = ge(v.assets, v.index, 1, (e) => Ee(e) === J.value);
			e != null && y(e), X.compare === "off" && (X.compare = "wipe");
		}
		function Je() {
			let e = Fe.value;
			e != null && (Ae.value = v.index, y(e));
		}
		function Ye() {
			Ie.value && (X.compare = X.compare === "off" ? "wipe" : "off");
		}
		async function Xe() {
			let t = await Be(He()), n = window.ClipboardItem;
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
		let Ze = [
			"off",
			"hist",
			"wave",
			"both"
		], Qe = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function et(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		L(() => v.session, () => {
			Ae.value = null, X.compare = v.compare || "off", se(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && dt(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function tt(e) {
			if (z?.abort(), F.value = null, R.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			z = t;
			try {
				let n = await ke(e, {
					getAssetMetadata: s,
					getFileMetadataScoped: o,
					signal: t?.signal
				});
				z === t && V.value === e && (F.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = Ee(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await i(e.id, t ? { signal: t.signal } : {});
				z === t && n?.ok && (R.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		L(V, (e) => void tt(e), { immediate: !0 }), L(() => v.open, async (e) => {
			e ? (await se(), d.value?.focus?.(), window.addEventListener("keydown", ft, !0)) : (window.removeEventListener("keydown", ft, !0), Ge(), g.value?.release?.(), z?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), le(() => {
			window.removeEventListener("keydown", ft, !0), Ge(), z?.abort();
		});
		function nt() {
			let e = V.value;
			ne(), e?.id != null && window.dispatchEvent(new CustomEvent(h, { detail: { assetId: String(e.id) } }));
		}
		function rt() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		let it = q(!1);
		async function ot() {
			let e = K.value;
			if (e && !it.value) {
				it.value = !0;
				try {
					await m(e) && nt();
				} finally {
					it.value = !1;
				}
			}
		}
		function st() {
			if (!Y.value) return;
			let e = document.createElement("a");
			e.href = Y.value, e.download = String(V.value?.filename || ""), e.click();
		}
		async function ct(t) {
			let n = V.value;
			if (!n) return;
			let i = Math.max(0, Math.min(5, t)), a = await l(n, i);
			if (!a?.ok) {
				e(a?.error || r("toast.ratingUpdateFailed", "Rating update failed"), "error");
				return;
			}
			n.rating = i, F.value = F.value ? {
				...F.value,
				rating: i
			} : n, window.dispatchEvent(new CustomEvent(_, { detail: {
				assetId: n.id == null ? "" : String(n.id),
				rating: i
			} }));
		}
		let lt = !1;
		async function ut() {
			let n = V.value;
			if (lt || !n || !n.id && !n.filepath) return;
			let { session: i, assets: o } = v, s = f();
			lt = !0;
			try {
				let c = await t(n);
				if (!c?.ok) {
					e(c?.error || r("toast.fileDeleteFailed"), "error");
					return;
				}
				if (a(n.id) || s?._mjrRefreshGrid?.(), v.session !== i) return;
				let l = o.indexOf(n);
				if (l < 0) return;
				let u = v.index;
				o.splice(l, 1), o.length ? v.index = Math.min(u - Number(l < u), o.length - 1) : ne();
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
			if (!v.open) return;
			if (dt(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = J.value === "video" || J.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Z.value && i, o = !0;
			n === "Delete" ? i && !e.shiftKey && !e.repeat && !e.isComposing && !e.defaultPrevented && !ee() && ut() : n === "Escape" && te.value?.closePanel?.() || (n === "Escape" ? nt() : r === "c" && (e.ctrlKey || e.metaKey) && Z.value ? Xe() : n === "ArrowLeft" && !e.shiftKey ? b(-1) : n === "ArrowRight" && !e.shiftKey ? b(1) : n === "ArrowLeft" && e.shiftKey && t ? g.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? g.value?.seekBy?.(5) : n === "Home" ? y(0) : n === "End" ? y(me.value - 1) : n === " " && t ? g.value?.togglePlay?.() : n === "," && t ? g.value?.stepFrame?.(-1) : n === "." && t ? g.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? g.value?.setLoopA?.() : (n === "o" || n === "O") && t ? g.value?.setLoopB?.() : (n === "u" || n === "U") && t ? g.value?.clearLoop?.() : (n === "m" || n === "M") && t ? g.value?.toggleMute?.() : n === "]" && t ? g.value?.cycleRate?.(1) : n === "[" && t ? g.value?.cycleRate?.(-1) : n === "Tab" ? S.value = !S.value : n === "f" || n === "F" ? rt() : (n === "+" || n === "=") && J.value === "image" ? p.value?.zoomBy?.(1.25) : n === "-" && J.value === "image" ? p.value?.zoomBy?.(.8) : n === "0" && J.value === "image" && e.altKey ? p.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? ct(Number(n)) : r === "c" && i && Ie.value ? Ye() : r === "b" && i && Ie.value ? qe() : r === "x" && i && $.value ? Je() : r === "z" && a ? X.zebra = !X.zebra : r === "s" && a ? X.scopes = et(Ze, X.scopes) : r === "g" && i && Z.value ? X.grid = et(Qe, X.grid) : r === "p" && a ? X.probe = !X.probe : r === "l" && a ? X.loupe = !X.loupe : r === "r" && a ? Object.assign(X, we(), {
				loupeSize: X.loupeSize,
				loupeZoom: X.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function pt(e) {
			return c(e, 192) || "";
		}
		return (e, t) => {
			let n = ce("MButton");
			return I(), T(pe, { to: "body" }, [G(v).open ? (I(), U("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: W(["mjr-assets-manager mjr-studio", { "is-inspector-closed": !S.value }]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": G(r)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				E("header", tn, [
					E("div", nn, [
						k(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: G(r)("viewer.studio.prev", "Previous (←)"),
							disabled: me.value < 2,
							onClick: t[0] ||= (e) => G(b)(-1)
						}, {
							default: M(() => [...t[14] ||= [E("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						E("span", rn, B(G(v).index + 1) + " / " + B(me.value), 1),
						k(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: G(r)("viewer.studio.next", "Next (→)"),
							disabled: me.value < 2,
							onClick: t[1] ||= (e) => G(b)(1)
						}, {
							default: M(() => [...t[15] ||= [E("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					E("div", an, [E("span", {
						class: "mjr-studio__filename",
						title: K.value?.filepath || K.value?.filename
					}, B(K.value?.filename), 9, on), E("span", sn, B(_e.value), 1)]),
					E("div", cn, [
						J.value === "image" ? (I(), U(w, { key: 0 }, [
							E("span", {
								class: "mjr-studio-chip",
								title: G(r)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, B(Math.round(j.value * 100)) + "%", 9, ln),
							k(n, {
								type: "button",
								class: "mjr-studio-btn",
								title: G(r)("viewer.studio.fit", "Fit"),
								onClick: t[2] ||= (e) => p.value?.fit()
							}, {
								default: M(() => [...t[16] ||= [E("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							k(n, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: G(r)("viewer.studio.actualSize", "Actual size"),
								onClick: t[3] ||= (e) => p.value?.actualSize()
							}, {
								default: M(() => [...t[17] ||= [H("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							k(n, {
								type: "button",
								class: W(["mjr-studio-btn", { "is-on": D.value }]),
								title: G(r)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: t[4] ||= (e) => D.value = !D.value
							}, {
								default: M(() => [...t[18] ||= [E("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : A("", !0),
						Ie.value ? (I(), T(n, {
							key: 1,
							type: "button",
							class: W(["mjr-studio-btn", { "is-on": $.value }]),
							title: G(r)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Ye
						}, {
							default: M(() => [...t[19] ||= [E("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : A("", !0),
						k(n, {
							type: "button",
							class: "mjr-studio-btn mjr-open-workflow-btn",
							disabled: !K.value || it.value,
							"aria-busy": it.value,
							title: G(r)("tooltip.openAssetWorkflow", "Open this media's saved workflow or execution settings in a new ComfyUI tab"),
							onClick: ot
						}, {
							default: M(() => [...t[20] ||= [E("i", {
								class: "pi pi-sitemap",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, [
							"disabled",
							"aria-busy",
							"title"
						]),
						k(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: G(r)("viewer.studio.download", "Download"),
							onClick: st
						}, {
							default: M(() => [...t[21] ||= [E("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						k(n, {
							type: "button",
							class: W(["mjr-studio-btn", { "is-on": S.value }]),
							title: G(r)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: t[5] ||= (e) => S.value = !S.value
						}, {
							default: M(() => [...t[22] ||= [E("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						k(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: G(r)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: rt
						}, {
							default: M(() => [...t[23] ||= [E("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						k(n, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: G(r)("viewer.studio.close", "Close (Esc)"),
							onClick: nt
						}, {
							default: M(() => [...t[24] ||= [E("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				E("main", un, [E("section", { class: W(["mjr-studio__stage", { "has-rail": Z.value }]) }, [
					ze.value ? (I(), T($e, {
						key: 0,
						"filter-id": Oe,
						channel: G(X).channel,
						exposure: G(X).exposure,
						gamma: G(X).gamma,
						"subtract-src": Re.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : A("", !0),
					J.value === "image" ? (I(), T(ht, {
						ref_key: "imageStage",
						ref: p,
						key: `img:${Y.value}`,
						wipe: G(X).wipe,
						"onUpdate:wipe": t[6] ||= (e) => G(X).wipe = e,
						src: Y.value,
						alt: V.value?.filename,
						checker: D.value,
						"media-filter": ze.value,
						"compare-src": Le.value,
						compare: G(X).compare,
						class: W({ "is-probing": G(X).probe || G(X).loupe }),
						onZoom: t[7] ||= (e) => j.value = e,
						onLoaded: We,
						onDismiss: nt
					}, {
						overlay: M(({ width: e, height: t }) => [G(X).zebra ? (I(), T($t, {
							key: 0,
							"get-source": He,
							threshold: G(X).zebraThreshold,
							tick: je.value
						}, null, 8, ["threshold", "tick"])) : A("", !0), k(at, {
							width: e,
							height: t,
							grid: G(X).grid,
							aspect: G(X).aspect,
							"mask-opacity": G(X).maskOpacity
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
					])) : J.value === "video" || J.value === "audio" ? (I(), T(Te, {
						ref_key: "player",
						ref: g,
						key: `media:${Y.value}`,
						wipe: G(X).wipe,
						"onUpdate:wipe": t[8] ||= (e) => G(X).wipe = e,
						src: Y.value,
						kind: J.value,
						fps: ve.value,
						"frame-count": ye.value,
						filename: V.value?.filename,
						"media-filter": ze.value,
						"compare-src": Le.value,
						compare: G(X).compare,
						class: W({ "is-probing": G(X).probe || G(X).loupe }),
						"light-dismiss": "",
						onDismiss: nt
					}, {
						overlay: M(({ width: e, height: t }) => [G(X).zebra ? (I(), T($t, {
							key: 0,
							"get-source": He,
							threshold: G(X).zebraThreshold,
							tick: je.value
						}, null, 8, ["threshold", "tick"])) : A("", !0), k(at, {
							width: e,
							height: t,
							grid: G(X).grid,
							aspect: G(X).aspect,
							"mask-opacity": G(X).maskOpacity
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
					])) : J.value === "model3d" ? (I(), T(gt, {
						key: `3d:${Y.value}`,
						asset: V.value,
						src: Y.value
					}, null, 8, ["asset", "src"])) : (I(), U("div", dn, [t[25] ||= E("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), E("span", null, B(G(r)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Z.value ? (I(), T(Qt, {
						key: 5,
						ref_key: "toolRail",
						ref: te,
						tools: G(X),
						"onUpdate:tools": t[9] ||= (e) => fe(X) ? X.value = e : X = e,
						"is-video": J.value === "video",
						"can-analyse": Z.value,
						"can-compare": Ie.value,
						"compare-name": Q.value?.filename,
						onCycleB: Ke,
						onPinB: qe,
						onSwap: Je,
						onCopy: Xe
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : A("", !0),
					Z.value && G(X).scopes !== "off" ? (I(), T(Dt, {
						key: 6,
						"get-source": He,
						mode: G(X).scopes,
						tick: je.value
					}, null, 8, ["mode", "tick"])) : A("", !0),
					Z.value && (G(X).probe || G(X).loupe) ? (I(), T(xt, {
						key: 7,
						"get-source": He,
						"get-box": Ue,
						probe: G(X).probe,
						loupe: G(X).loupe,
						"loupe-size": G(X).loupeSize,
						"loupe-zoom": G(X).loupeZoom,
						"media-filter": Re.value ? "" : ze.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : A("", !0)
				], 2), S.value && K.value ? (I(), U("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: t[13] ||= N(() => {}, ["stop"])
				}, [
					E("div", fn, [E("div", pn, [E("span", mn, B(G(r)("sidebar.rating", "Rating")), 1), (I(), T(ie, {
						key: `r:${K.value.id}`,
						asset: K.value,
						"model-value": be.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (I(), T(oe, {
						key: `t:${K.value.id}`,
						asset: K.value,
						"model-value": xe.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					E("nav", hn, [
						k(n, {
							type: "button",
							role: "tab",
							class: W({ "is-active": C.value === "generation" }),
							onClick: t[10] ||= (e) => C.value = "generation"
						}, {
							default: M(() => [H(B(G(r)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						k(n, {
							type: "button",
							role: "tab",
							class: W({ "is-active": C.value === "workflow" }),
							onClick: t[11] ||= (e) => C.value = "workflow"
						}, {
							default: M(() => [H(B(G(r)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						k(n, {
							type: "button",
							role: "tab",
							class: W({ "is-active": C.value === "file" }),
							onClick: t[12] ||= (e) => C.value = "file"
						}, {
							default: M(() => [H(B(G(r)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					E("div", gn, [C.value === "generation" ? (I(), T(x, {
						key: `g:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : C.value === "workflow" ? (I(), T(ae, {
						key: `w:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : (I(), T(re, {
						key: `f:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"]))])
				], 32)) : A("", !0)]),
				me.value > 1 ? (I(), U("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": G(r)("viewer.studio.filmstrip", "Filmstrip")
				}, [(I(!0), U(w, null, O(Ce.value, (e) => (I(), T(n, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: W(["mjr-studio__thumb", { "is-current": e.index === G(v).index }]),
					"aria-selected": e.index === G(v).index,
					title: e.asset?.filename,
					onClick: (t) => G(y)(e.index)
				}, {
					default: M(() => [pt(e.asset) ? (I(), U("img", {
						key: 0,
						src: pt(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, vn)) : (I(), U("i", yn)), G(Ee)(e.asset) === "video" ? (I(), U("i", bn)) : A("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, _n)) : A("", !0)
			], 10, en)) : A("", !0)]);
		};
	}
}), Sn = /* @__PURE__ */ j({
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
		return D(() => {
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
		}), F(() => {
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
		}), (e, t) => (I(), U(w, null, [k(xn), k(Pe)], 64));
	}
});
//#endregion
export { Sn as default };
