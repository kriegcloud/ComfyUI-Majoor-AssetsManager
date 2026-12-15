import { Gt as e, P as t, Zn as n, an as r, d as i, fr as a, l as o, o as s, or as c, w as l } from "./client-1ewKyKiZ.js";
import { a as u, i as d, m as f, r as p, s as ee } from "./floatingViewerManager-CzdPcGSJ.js";
import { w as m } from "./minimap-CfZjw_j-.js";
import { i as h, r as g, t as _ } from "./events-CKNQKBLk.js";
import { G as v, H as y, U as te, V as ne, W as b, a as re, i as ie, n as ae, r as oe, t as se } from "./TagsEditor-CrcKZS5i.js";
import { $ as x, A as S, B as ce, C, D as w, E as T, H as E, J as le, K as D, M as O, O as k, P as A, Q as j, S as M, T as N, U as P, V as ue, W as F, X as I, Y as L, b as R, gt as z, ht as B, j as V, k as H, lt as de, mt as U, ot as fe, pt as W, q as G, rt as pe, st as K, w as me, z as q } from "./mjr-primevue-DzKZkDgl.js";
import { C as J, _ as he, a as ge, b as _e, c as ve, d as ye, f as be, g as xe, h as Se, i as Ce, l as we, m as Te, n as Ee, o as De, p as Y, r as Oe, s as ke, t as Ae, u as X, v as je, x as Me, y as Ne } from "./genInfo-BCmZiES3.js";
//#endregion
//#region ui/vue/components/viewer/FloatingViewerHost.vue
var Pe = /* @__PURE__ */ A({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = K(null), n = null;
		return E(() => {
			n = u(t.value);
		}), P(() => {
			n?.(), n = null;
		}), (e, n) => (F(), H("div", {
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
}, Ye = ["exponent"], Xe = ["exponent"], Ze = ["exponent"], Qe = ["values"], $e = /* @__PURE__ */ A({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let t = e, n = N(() => we(t.channel)), r = N(() => Se(t.exposure)), i = N(() => he(t.gamma));
		return (t, a) => (F(), H("svg", Ve, [T("defs", null, [T("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (F(), H(C, { key: 0 }, [T("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, Ue), a[0] ||= S("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : k("", !0),
			T("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				T("feFuncR", {
					type: "linear",
					slope: r.value
				}, null, 8, Ge),
				T("feFuncG", {
					type: "linear",
					slope: r.value
				}, null, 8, Ke),
				T("feFuncB", {
					type: "linear",
					slope: r.value
				}, null, 8, qe)
			], 8, We),
			T("feComponentTransfer", Je, [
				T("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ye),
				T("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Xe),
				T("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: i.value,
					offset: "0"
				}, null, 8, Ze)
			]),
			n.value ? (F(), H("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: n.value
			}, null, 8, Qe)) : k("", !0)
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
], at = /* @__PURE__ */ A({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = N(() => je(t.width, t.height, t.grid)), r = N(() => ve(t.width, t.height, t.aspect)), i = N(() => {
			let e = r.value;
			if (!e) return "";
			let { width: n, height: i } = t;
			return `M0 0H${n}V${i}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), a = N(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!r.value));
		return (t, o) => a.value ? (F(), H("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			i.value ? (F(), H("path", {
				key: 0,
				d: i.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, tt)) : k("", !0),
			r.value ? (F(), H("rect", {
				key: 1,
				x: r.value.x,
				y: r.value.y,
				width: r.value.w,
				height: r.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, nt)) : k("", !0),
			(F(!0), H(C, null, D(n.value.lines, (e, t) => (F(), H("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt))), 128)),
			(F(!0), H(C, null, D(n.value.rects, (e, t) => (F(), H("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, it))), 128))
		], 8, et)) : k("", !0);
	}
}), ot = ["src", "alt"], st = ["src"], ct = ["src"], lt = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, ut = { class: "is-sep" }, dt = {
	key: 1,
	class: "mjr-studio-stage__error"
}, ft = .05, pt = 32, mt = 16, ht = /* @__PURE__ */ A({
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
		let r = e, i = n, a = K(null), o = K(null), s = K(null), c = K({
			w: 0,
			h: 0
		}), l = K(1), u = K({
			x: 0,
			y: 0
		}), d = K(!0), f = K(!1), p = K(!1), ee = K(!1), m = null, h = null, g = N(() => !!r.compareSrc && r.compare !== "off"), _ = N(() => g.value && r.compare === "side"), v = N(() => g.value && (r.compare === "wipe" || r.compare === "wipeV")), y = N(() => g.value ? X(r.compare) : null), te = N(() => g.value && r.compare !== "subtract");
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
		function ie() {
			d.value = !0, l.value = re(), u.value = {
				x: _.value ? -((c.value.w + mt) / 2) * l.value : 0,
				y: 0
			}, i("zoom", l.value);
		}
		function ae(e, t) {
			let n = Math.max(ft, Math.min(pt, e)), { w: r, h: a } = b(), o = t ? t.x - r / 2 : 0, s = t ? t.y - a / 2 : 0, c = n / l.value;
			u.value = {
				x: o - (o - u.value.x) * c,
				y: s - (s - u.value.y) * c
			}, l.value = n, d.value = !1, i("zoom", l.value);
		}
		function oe(e) {
			ae(l.value * e);
		}
		function se() {
			ae(1), u.value = {
				x: 0,
				y: 0
			};
		}
		function S() {
			d.value ? se() : ie();
		}
		function ce(e) {
			e.preventDefault();
			let t = a.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			ae(l.value * n, t ? {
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
		function w(e) {
			m && (u.value = {
				x: m.ox + e.clientX - m.x,
				y: m.oy + e.clientY - m.y
			}, Math.abs(e.clientX - m.x) + Math.abs(e.clientY - m.y) > 2 && (d.value = !1));
		}
		function le(e) {
			let t = m;
			t && e.currentTarget?.releasePointerCapture?.(t.id), m = null, p.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === a.value && i("dismiss");
		}
		function D(e) {
			let t = o.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = r.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			i("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function O(e) {
			ee.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), D(e);
		}
		function A(e) {
			ee.value && D(e);
		}
		function j() {
			ee.value = !1;
		}
		function P(e) {
			let t = e.target;
			c.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, f.value = !1, i("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), ie();
		}
		let L = N(() => ({
			width: `${c.value.w}px`,
			height: `${c.value.h}px`,
			transform: `translate(-50%, -50%) translate(${u.value.x}px, ${u.value.y}px) scale(${l.value})`,
			imageRendering: l.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (l.value || 1))
		})), V = N(() => r.mediaFilter ? { filter: r.mediaFilter } : {}), de = N(() => {
			if (y.value) return { mixBlendMode: y.value };
			if (v.value) {
				let e = Math.max(0, Math.min(100, r.wipe));
				return { clipPath: r.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), fe = N(() => r.compare === "wipeV" ? { top: `${r.wipe}%` } : { left: `${r.wipe}%` });
		return I(() => r.src, () => {
			c.value = {
				w: 0,
				h: 0
			}, f.value = !1;
		}), I(_, () => {
			d.value && ie();
		}), E(() => {
			try {
				h = new ResizeObserver(() => {
					d.value && ie();
				}), a.value && h.observe(a.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), ue(() => h?.disconnect()), t({
			zoomBy: oe,
			fit: ie,
			actualSize: se,
			toggleFitActual: S,
			getSource: () => s.value && !f.value ? s.value : null,
			getBox: () => o.value,
			naturalSize: () => ({ ...c.value })
		}), (t, n) => (F(), H("div", {
			ref_key: "stage",
			ref: a,
			class: U(["mjr-studio-stage", {
				"is-checker": e.checker,
				"is-dragging": p.value
			}]),
			onWheel: ce,
			onPointerdown: C,
			onPointermove: w,
			onPointerup: le,
			onPointercancel: le,
			onDblclick: S
		}, [
			x(T("div", {
				class: "mjr-studio-stage__box",
				style: B(L.value)
			}, [
				T("div", {
					ref_key: "box",
					ref: o,
					class: "mjr-studio-stage__layers",
					style: B(V.value)
				}, [(F(), H("img", {
					ref_key: "img",
					ref: s,
					key: e.src,
					class: "mjr-studio-stage__img",
					src: e.src,
					alt: e.alt,
					draggable: "false",
					onLoad: P,
					onError: n[0] ||= (e) => f.value = !0
				}, null, 40, ot)), te.value && !_.value ? (F(), H("img", {
					key: `b:${e.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false",
					style: B(de.value)
				}, null, 12, st)) : k("", !0)], 4),
				G(t.$slots, "overlay", {
					width: c.value.w,
					height: c.value.h
				}),
				v.value ? (F(), H("div", {
					key: 0,
					class: U(["mjr-studio-stage__divider", {
						"is-vertical": e.compare === "wipeV",
						"is-active": ee.value
					}]),
					style: B(fe.value),
					onPointerdown: M(O, ["stop"]),
					onPointermove: A,
					onPointerup: j,
					onPointercancel: j,
					onDblclick: n[1] ||= M((e) => i("update:wipe", 50), ["stop"])
				}, [...n[2] ||= [T("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : k("", !0),
				te.value && _.value ? (F(), H("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: B({
						left: `calc(100% + ${mt}px)`,
						filter: e.mediaFilter || void 0
					})
				}, [(F(), H("img", {
					key: `side:${e.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: e.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, ct))], 4)) : k("", !0)
			], 4), [[R, !f.value]]),
			g.value ? (F(), H("div", lt, [
				n[3] ||= T("span", null, "A", -1),
				T("span", ut, z(e.compare === "wipeV" ? "/" : "|"), 1),
				n[4] ||= T("span", null, "B", -1)
			])) : k("", !0),
			f.value ? (F(), H("div", dt, [n[5] ||= T("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), T("span", null, z(e.alt), 1)])) : k("", !0)
		], 34));
	}
}), gt = /* @__PURE__ */ A({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = K(null), r = null;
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
				r = J(t.asset, t.src, {
					hostClassName: "mjr-model3d-host mjr-studio-model3d__host",
					canvasClassName: "mjr-model3d-render-canvas mjr-studio-model3d__canvas",
					hintText: "Rotate: left drag  Pan: right drag  Zoom: wheel or middle drag",
					disableViewerTransform: !0
				}), r && n.value.appendChild(r);
			} catch (e) {
				console.debug?.(e);
			}
		}), ue(i), (e, t) => (F(), H("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= M(() => {}, ["stop"]),
			onPointerdown: t[1] ||= M(() => {}, ["stop"]),
			onContextmenu: t[2] ||= M(() => {}, ["prevent"])
		}, null, 544));
	}
}), _t = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, vt = ["width", "height"], yt = { class: "is-dim" }, bt = { class: "is-dim" }, xt = /* @__PURE__ */ A({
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
		let t = e, n = K(null), r = K(null), i = de(null), a = 0, o = null;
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
					...xe(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function c(e) {
			o = e, a ||= requestAnimationFrame(s);
		}
		return E(() => window.addEventListener("pointermove", c, { passive: !0 })), ue(() => {
			window.removeEventListener("pointermove", c), a && cancelAnimationFrame(a);
		}), (t, a) => r.value ? (F(), H("div", _t, [e.loupe ? (F(), H("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: B({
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
			style: B(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, vt), a[0] ||= T("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : k("", !0), e.probe && i.value ? (F(), H("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: B({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			T("span", {
				class: "mjr-studio-probe__swatch",
				style: B({ background: i.value.hex })
			}, null, 4),
			T("span", null, z(i.value.hex), 1),
			T("span", yt, z(i.value.rgb), 1),
			T("span", bt, "L " + z(i.value.luma) + " · " + z(i.value.x) + "," + z(i.value.y), 1)
		], 4)) : k("", !0)])) : k("", !0);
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
}, Et = { class: "mjr-studio-scopes__label" }, Dt = /* @__PURE__ */ A({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = K(null), i = K(null);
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
			let e = Le(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && a(e.data), (t.mode === "wave" || t.mode === "both") && o(e.data, e.width, e.height));
		}
		return I(() => [t.tick, t.mode], () => requestAnimationFrame(s)), E(s), (t, a) => (F(), H("div", St, [e.mode === "hist" || e.mode === "both" ? (F(), H("div", Ct, [T("span", wt, z(W(r)("viewer.studio.histogram", "Histogram")), 1), T("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : k("", !0), e.mode === "wave" || e.mode === "both" ? (F(), H("div", Tt, [T("span", Et, z(W(r)("viewer.studio.waveform", "Waveform")), 1), T("canvas", {
			ref_key: "wave",
			ref: i,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : k("", !0)]));
	}
}), Ot = ["title"], kt = { class: "mjr-studio-slider__head" }, At = { class: "mjr-studio-slider__value" }, jt = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], Mt = /* @__PURE__ */ A({
	__name: "StudioSlider",
	props: /*@__PURE__*/ q({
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
		let t = e, n = L(e, "modelValue"), r = K(null), i = K(!1), a = N(() => (n.value - t.min) / (t.max - t.min) * 100), o = N(() => t.format ? t.format(n.value) : String(n.value));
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
		return (t, i) => (F(), H("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: p
		}, [T("div", kt, [T("span", null, z(e.label), 1), T("span", At, z(o.value), 1)]), T("div", {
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
			style: B({ width: `${a.value}%` })
		}, null, 4), T("div", {
			class: "mjr-studio-slider__knob",
			style: B({ left: `${a.value}%` })
		}, null, 4)], 40, jt)], 40, Ot));
	}
}), Nt = ["aria-label"], Pt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Ft = { class: "mjr-studio-rail__title" }, It = { class: "mjr-studio-seg" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-rail__title" }, zt = { class: "mjr-studio-seg" }, Bt = { class: "mjr-studio-rail__title" }, Vt = { class: "mjr-studio-seg is-wrap" }, Ht = { class: "mjr-studio-rail__title" }, Ut = { class: "mjr-studio-seg is-wrap" }, Wt = { class: "mjr-studio-rail__title" }, Gt = { class: "mjr-studio-seg is-wrap" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-rail__title" }, Jt = { class: "mjr-studio-seg is-wrap" }, Yt = { class: "mjr-studio-rail__b" }, Xt = ["title"], Zt = { class: "mjr-studio-seg" }, Qt = /* @__PURE__ */ A({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ q({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ q([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let i = L(e, "tools"), a = e, o = n, s = K(null), c = K(0), l = K(null), u = [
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
		], ee = N(() => ke.filter((e) => !(a.isVideo && e.imageOnly))), m = N(() => Math.abs(i.value.exposure) > .001 || Math.abs(i.value.gamma - 1) > .001);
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
		function _() {
			let e = Te();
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
		}), ue(() => {
			document.removeEventListener("pointerdown", y, !0);
		});
		let te = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, ne = (e) => e.toFixed(2), b = (e) => `${Math.round(e * 100)}%`, re = (e) => `${e}×`, ie = (e) => `${e}px`;
		function ae() {
			return s.value ? (s.value = null, !0) : !1;
		}
		return t({ closePanel: ae }), (t, n) => {
			let a = le("MButton");
			return F(), H("div", {
				ref_key: "rail",
				ref: l,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= M(() => {}, ["stop"]),
				onWheel: n[25] ||= M(() => {}, ["stop"]),
				onDblclick: n[26] ||= M(() => {}, ["stop"])
			}, [T("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": W(r)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (F(), H(C, { key: 0 }, [
					O(a, {
						type: "button",
						class: U(["mjr-studio-rail__btn", {
							"is-on": i.value.channel !== "rgb",
							"is-open": s.value === "channels"
						}]),
						title: W(r)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => h("channels", e)
					}, {
						default: j(() => [n[27] ||= T("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), i.value.channel === "rgb" ? k("", !0) : (F(), H("span", Pt, z(i.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					O(a, {
						type: "button",
						class: U(["mjr-studio-rail__btn", {
							"is-on": m.value,
							"is-open": s.value === "exposure"
						}]),
						title: W(r)("viewer.studio.exposure", "Exposure / gamma"),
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
						class: U(["mjr-studio-rail__btn", {
							"is-on": i.value.zebra,
							"is-open": s.value === "zebra"
						}]),
						title: W(r)("viewer.studio.zebra", "Zebra highlights (Z)"),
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
						class: U(["mjr-studio-rail__btn", {
							"is-on": i.value.scopes !== "off",
							"is-open": s.value === "scopes"
						}]),
						title: W(r)("viewer.studio.scopes", "Scopes (S)"),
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
					class: U(["mjr-studio-rail__btn", {
						"is-on": i.value.grid !== "off",
						"is-open": s.value === "grid"
					}]),
					title: W(r)("viewer.studio.grid", "Guides (G)"),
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
					class: U(["mjr-studio-rail__btn", {
						"is-on": i.value.aspect !== "off",
						"is-open": s.value === "aspect"
					}]),
					title: W(r)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => h("aspect", e)
				}, {
					default: j(() => [...n[33] ||= [T("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (F(), H(C, { key: 1 }, [
					n[36] ||= T("span", { class: "mjr-studio-rail__sep" }, null, -1),
					O(a, {
						type: "button",
						class: U(["mjr-studio-rail__btn", { "is-on": i.value.probe }]),
						title: W(r)("viewer.studio.probe", "Pixel probe (P)"),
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
						class: U(["mjr-studio-rail__btn", {
							"is-on": i.value.loupe,
							"is-open": s.value === "loupe"
						}]),
						title: W(r)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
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
				e.canCompare ? (F(), H(C, { key: 2 }, [n[38] ||= T("span", { class: "mjr-studio-rail__sep" }, null, -1), O(a, {
					type: "button",
					class: U(["mjr-studio-rail__btn", {
						"is-on": i.value.compare !== "off",
						"is-open": s.value === "compare"
					}]),
					title: W(r)("viewer.studio.compareTool", "Compare A/B (C)"),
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
					title: W(r)("viewer.studio.copy", "Copy image / frame to clipboard"),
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
					title: W(r)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: _
				}, {
					default: j(() => [...n[40] ||= [T("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Nt), s.value ? (F(), H("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: B({ top: `${c.value}px` }),
				role: "dialog"
			}, [s.value === "channels" ? (F(), H(C, { key: 0 }, [T("div", Ft, z(W(r)("viewer.studio.channels", "Channels")), 1), T("div", It, [(F(), H(C, null, D(u, (e) => O(a, {
				key: e.value,
				type: "button",
				class: U({ "is-on": i.value.channel === e.value }),
				onClick: (t) => i.value.channel = e.value
			}, {
				default: j(() => [V(z(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "exposure" ? (F(), H(C, { key: 1 }, [
				T("div", Lt, z(W(r)("viewer.studio.exposure", "Exposure / gamma")), 1),
				O(Mt, {
					modelValue: i.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => i.value.exposure = e,
					label: W(r)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: te
				}, null, 8, ["modelValue", "label"]),
				O(Mt, {
					modelValue: i.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => i.value.gamma = e,
					label: W(r)("viewer.studio.gamma", "Gamma"),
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
					default: j(() => [V(z(W(r)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : s.value === "zebra" ? (F(), H(C, { key: 2 }, [
				T("div", Rt, z(W(r)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				T("div", zt, [O(a, {
					type: "button",
					class: U({ "is-on": !i.value.zebra }),
					onClick: n[13] ||= (e) => i.value.zebra = !1
				}, {
					default: j(() => [...n[42] ||= [V("Off", -1)]]),
					_: 1
				}, 8, ["class"]), O(a, {
					type: "button",
					class: U({ "is-on": i.value.zebra }),
					onClick: n[14] ||= (e) => i.value.zebra = !0
				}, {
					default: j(() => [...n[43] ||= [V("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				O(Mt, {
					modelValue: i.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => i.value.zebraThreshold = e,
					label: W(r)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: b
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "scopes" ? (F(), H(C, { key: 3 }, [T("div", Bt, z(W(r)("viewer.studio.scopes", "Scopes (S)")), 1), T("div", Vt, [(F(), H(C, null, D(d, (e) => O(a, {
				key: e.value,
				type: "button",
				class: U({ "is-on": i.value.scopes === e.value }),
				onClick: (t) => i.value.scopes = e.value
			}, {
				default: j(() => [V(z(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "grid" ? (F(), H(C, { key: 4 }, [T("div", Ht, z(W(r)("viewer.studio.grid", "Guides (G)")), 1), T("div", Ut, [(F(), H(C, null, D(f, (e) => O(a, {
				key: e.value,
				type: "button",
				class: U({ "is-on": i.value.grid === e.value }),
				onClick: (t) => i.value.grid = e.value
			}, {
				default: j(() => [V(z(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : s.value === "aspect" ? (F(), H(C, { key: 5 }, [
				T("div", Wt, z(W(r)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				T("div", Gt, [(F(), H(C, null, D(p, (e) => O(a, {
					key: e.value,
					type: "button",
					class: U({ "is-on": i.value.aspect === e.value }),
					onClick: (t) => i.value.aspect = e.value
				}, {
					default: j(() => [V(z(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				O(Mt, {
					modelValue: i.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => i.value.maskOpacity = e,
					label: W(r)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: b
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "loupe" ? (F(), H(C, { key: 6 }, [
				T("div", Kt, z(W(r)("viewer.studio.loupeTitle", "Loupe")), 1),
				O(Mt, {
					modelValue: i.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => i.value.loupeZoom = e,
					label: W(r)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: re
				}, null, 8, ["modelValue", "label"]),
				O(Mt, {
					modelValue: i.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => i.value.loupeSize = e,
					label: W(r)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : s.value === "compare" ? (F(), H(C, { key: 7 }, [
				T("div", qt, z(W(r)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				T("div", Jt, [(F(!0), H(C, null, D(ee.value, (e) => (F(), w(a, {
					key: e.value,
					type: "button",
					class: U({ "is-on": i.value.compare === e.value }),
					onClick: (t) => v(e.value)
				}, {
					default: j(() => [V(z(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				T("div", Yt, [
					n[46] ||= T("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					O(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: W(r)("viewer.studio.prevB", "Previous B"),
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
					}, z(e.compareName || "—"), 9, Xt),
					O(a, {
						type: "button",
						class: "mjr-studio-btn",
						title: W(r)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => o("cycle-b", 1)
					}, {
						default: j(() => [...n[45] ||= [T("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				T("div", Zt, [O(a, {
					type: "button",
					title: W(r)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => o("pin-b")
				}, {
					default: j(() => [n[47] ||= T("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), V(" " + z(W(r)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), O(a, {
					type: "button",
					title: W(r)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => o("swap")
				}, {
					default: j(() => [n[48] ||= T("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), V(" " + z(W(r)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				i.value.compare === "wipe" || i.value.compare === "wipeV" ? (F(), w(Mt, {
					key: 0,
					modelValue: i.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => i.value.wipe = e,
					label: W(r)("viewer.studio.wipe", "Wipe"),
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
}), $t = /* @__PURE__ */ A({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = K(null), r = 0;
		function i() {
			let e = n.value, i = Le(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = Y(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return I(() => [t.tick, t.threshold], i), E(i), (e, t) => (F(), H("canvas", {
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
}, xn = /* @__PURE__ */ A({
	__name: "StudioViewer",
	setup(u) {
		let d = K(null), p = K(null), g = K(null), te = K(null), x = K(!0), S = K("generation"), E = K(!1), A = K(1), P = de(null), L = de(null), R = null, B = N(() => v.assets[v.index] ?? null), G = N(() => P.value ?? B.value), q = N(() => De(B.value)), J = N(() => B.value ? n(B.value) : ""), he = N(() => v.assets.length), ve = N(() => Oe(G.value)), ye = N(() => ge(G.value, L.value)), be = N(() => Number(L.value?.frame_count) || null), xe = N(() => Number(G.value?.rating) || 0), Se = N(() => Array.isArray(G.value?.tags) ? G.value.tags : []), we = N(() => {
			let { start: e, end: t } = Ce(he.value, v.index);
			return v.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), Y = fe(Te()), ke = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, X = K(null), je = K(0), Me = null, Pe = -1, Z = N(() => q.value === "image" || q.value === "video"), Fe = N(() => {
			if (!Z.value) return null;
			let e = X.value, t = v.assets, n = v.index;
			return e != null && e !== n && t[e] && De(t[e]) === q.value ? e : _e(t, n, 1, (e) => De(e) === q.value);
		}), Ie = N(() => Fe.value != null), Q = N(() => Fe.value == null ? null : v.assets[Fe.value]), $ = N(() => Y.compare !== "off" && !!Q.value), Le = N(() => $.value && Q.value ? n(Q.value) : null), Re = N(() => $.value && Y.compare === "subtract" && q.value === "image" ? Le.value : null), ze = N(() => Z.value && (Ne(Y) || Re.value) ? `url(#${ke})` : ""), Ve = N(() => Z.value && (Y.zebra || Y.scopes !== "off"));
		function He() {
			return q.value === "image" ? p.value?.getSource?.() ?? null : q.value === "video" ? g.value?.getSource?.() ?? null : null;
		}
		function Ue() {
			return q.value === "image" ? p.value?.getBox?.() ?? null : q.value === "video" ? g.value?.getBox?.() ?? null : null;
		}
		function We() {
			je.value += 1;
		}
		function Ge() {
			Me && clearInterval(Me), Me = null;
		}
		I([
			Ve,
			q,
			() => v.open
		], ([e, t, n]) => {
			Ge(), e && n && t === "video" && (Pe = -1, Me = setInterval(() => {
				let e = He()?.currentTime ?? -1;
				e !== Pe && (Pe = e, We());
			}, 120));
		}, { immediate: !0 }), I(Ve, (e) => {
			e && ce(We);
		});
		function Ke(e) {
			let t = Fe.value ?? v.index, n = _e(v.assets, t, e, (e, t) => t !== v.index && De(e) === q.value);
			n != null && (X.value = n);
		}
		function qe() {
			X.value = v.index;
			let e = _e(v.assets, v.index, 1, (e) => De(e) === q.value);
			e != null && y(e), Y.compare === "off" && (Y.compare = "wipe");
		}
		function Je() {
			let e = Fe.value;
			e != null && (X.value = v.index, y(e));
		}
		function Ye() {
			Ie.value && (Y.compare = Y.compare === "off" ? "wipe" : "off");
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
		I(() => v.session, () => {
			X.value = null, Y.compare = v.compare || "off", ce(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && dt(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function tt(e) {
			if (R?.abort(), P.value = null, L.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			R = t;
			try {
				let n = await Ae(e, {
					getAssetMetadata: s,
					getFileMetadataScoped: o,
					signal: t?.signal
				});
				R === t && B.value === e && (P.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = De(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await i(e.id, t ? { signal: t.signal } : {});
				R === t && n?.ok && (L.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		I(B, (e) => void tt(e), { immediate: !0 }), I(() => v.open, async (e) => {
			e ? (await ce(), d.value?.focus?.(), window.addEventListener("keydown", ft, !0)) : (window.removeEventListener("keydown", ft, !0), Ge(), g.value?.release?.(), R?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), ue(() => {
			window.removeEventListener("keydown", ft, !0), Ge(), R?.abort();
		});
		function nt() {
			let e = B.value;
			ne(), e?.id != null && window.dispatchEvent(new CustomEvent(h, { detail: { assetId: String(e.id) } }));
		}
		function rt() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		let it = K(!1);
		async function ot() {
			let e = G.value;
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
			if (!J.value) return;
			let e = document.createElement("a");
			e.href = J.value, e.download = String(B.value?.filename || ""), e.click();
		}
		async function ct(t) {
			let n = B.value;
			if (!n) return;
			let i = Math.max(0, Math.min(5, t)), a = await l(n, i);
			if (!a?.ok) {
				e(a?.error || r("toast.ratingUpdateFailed", "Rating update failed"), "error");
				return;
			}
			n.rating = i, P.value = P.value ? {
				...P.value,
				rating: i
			} : n, window.dispatchEvent(new CustomEvent(_, { detail: {
				assetId: n.id == null ? "" : String(n.id),
				rating: i
			} }));
		}
		let lt = !1;
		async function ut() {
			let n = B.value;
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
				let u = v.index, d = X.value;
				d === l ? X.value = null : d != null && d > l && (X.value = d - 1), o.splice(l, 1), o.length ? v.index = Math.min(u - Number(l < u), o.length - 1) : ne();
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
			let t = q.value === "video" || q.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Z.value && i, o = !0;
			n === "Delete" ? i && !e.shiftKey && !e.repeat && !e.isComposing && !e.defaultPrevented && !ee() && ut() : n === "Escape" && te.value?.closePanel?.() || (n === "Escape" ? nt() : r === "c" && (e.ctrlKey || e.metaKey) && Z.value ? Xe() : n === "ArrowLeft" && !e.shiftKey ? b(-1) : n === "ArrowRight" && !e.shiftKey ? b(1) : n === "ArrowLeft" && e.shiftKey && t ? g.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? g.value?.seekBy?.(5) : n === "Home" ? y(0) : n === "End" ? y(he.value - 1) : n === " " && t ? g.value?.togglePlay?.() : n === "," && t ? g.value?.stepFrame?.(-1) : n === "." && t ? g.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? g.value?.setLoopA?.() : (n === "o" || n === "O") && t ? g.value?.setLoopB?.() : (n === "u" || n === "U") && t ? g.value?.clearLoop?.() : (n === "m" || n === "M") && t ? g.value?.toggleMute?.() : n === "]" && t ? g.value?.cycleRate?.(1) : n === "[" && t ? g.value?.cycleRate?.(-1) : n === "Tab" ? x.value = !x.value : n === "f" || n === "F" ? rt() : (n === "+" || n === "=") && q.value === "image" ? p.value?.zoomBy?.(1.25) : n === "-" && q.value === "image" ? p.value?.zoomBy?.(.8) : n === "0" && q.value === "image" && e.altKey ? p.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? ct(Number(n)) : r === "c" && i && Ie.value ? Ye() : r === "b" && i && Ie.value ? qe() : r === "x" && i && $.value ? Je() : r === "z" && a ? Y.zebra = !Y.zebra : r === "s" && a ? Y.scopes = et(Ze, Y.scopes) : r === "g" && i && Z.value ? Y.grid = et(Qe, Y.grid) : r === "p" && a ? Y.probe = !Y.probe : r === "l" && a ? Y.loupe = !Y.loupe : r === "r" && a ? Object.assign(Y, Te(), {
				loupeSize: Y.loupeSize,
				loupeZoom: Y.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function pt(e) {
			return c(e, 192) || "";
		}
		return (e, t) => {
			let n = le("MButton");
			return F(), w(me, { to: "body" }, [W(v).open ? (F(), H("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: U(["mjr-assets-manager mjr-studio", { "is-inspector-closed": !x.value }]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": W(r)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				T("header", tn, [
					T("div", nn, [
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: W(r)("viewer.studio.prev", "Previous (←)"),
							disabled: he.value < 2,
							onClick: t[0] ||= (e) => W(b)(-1)
						}, {
							default: j(() => [...t[14] ||= [T("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						T("span", rn, z(W(v).index + 1) + " / " + z(he.value), 1),
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: W(r)("viewer.studio.next", "Next (→)"),
							disabled: he.value < 2,
							onClick: t[1] ||= (e) => W(b)(1)
						}, {
							default: j(() => [...t[15] ||= [T("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					T("div", an, [T("span", {
						class: "mjr-studio__filename",
						title: G.value?.filepath || G.value?.filename
					}, z(G.value?.filename), 9, on), T("span", sn, z(ve.value), 1)]),
					T("div", cn, [
						q.value === "image" ? (F(), H(C, { key: 0 }, [
							T("span", {
								class: "mjr-studio-chip",
								title: W(r)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, z(Math.round(A.value * 100)) + "%", 9, ln),
							O(n, {
								type: "button",
								class: "mjr-studio-btn",
								title: W(r)("viewer.studio.fit", "Fit"),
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
								title: W(r)("viewer.studio.actualSize", "Actual size"),
								onClick: t[3] ||= (e) => p.value?.actualSize()
							}, {
								default: j(() => [...t[17] ||= [V("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							O(n, {
								type: "button",
								class: U(["mjr-studio-btn", { "is-on": E.value }]),
								title: W(r)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: t[4] ||= (e) => E.value = !E.value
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
							class: U(["mjr-studio-btn", { "is-on": $.value }]),
							title: W(r)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: Ye
						}, {
							default: j(() => [...t[19] ||= [T("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : k("", !0),
						O(n, {
							type: "button",
							class: "mjr-studio-btn mjr-open-workflow-btn",
							disabled: !G.value || it.value,
							"aria-busy": it.value,
							title: W(r)("tooltip.openAssetWorkflow", "Open this media's saved workflow or execution settings in a new ComfyUI tab"),
							onClick: ot
						}, {
							default: j(() => [...t[20] ||= [T("i", {
								class: "pi pi-sitemap",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, [
							"disabled",
							"aria-busy",
							"title"
						]),
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: W(r)("viewer.studio.download", "Download"),
							onClick: st
						}, {
							default: j(() => [...t[21] ||= [T("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						O(n, {
							type: "button",
							class: U(["mjr-studio-btn", { "is-on": x.value }]),
							title: W(r)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: t[5] ||= (e) => x.value = !x.value
						}, {
							default: j(() => [...t[22] ||= [T("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						O(n, {
							type: "button",
							class: "mjr-studio-btn",
							title: W(r)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: rt
						}, {
							default: j(() => [...t[23] ||= [T("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						O(n, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: W(r)("viewer.studio.close", "Close (Esc)"),
							onClick: nt
						}, {
							default: j(() => [...t[24] ||= [T("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				T("main", un, [T("section", { class: U(["mjr-studio__stage", { "has-rail": Z.value }]) }, [
					ze.value ? (F(), w($e, {
						key: 0,
						"filter-id": ke,
						channel: W(Y).channel,
						exposure: W(Y).exposure,
						gamma: W(Y).gamma,
						"subtract-src": Re.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : k("", !0),
					q.value === "image" ? (F(), w(ht, {
						ref_key: "imageStage",
						ref: p,
						key: `img:${J.value}`,
						wipe: W(Y).wipe,
						"onUpdate:wipe": t[6] ||= (e) => W(Y).wipe = e,
						src: J.value,
						alt: B.value?.filename,
						checker: E.value,
						"media-filter": ze.value,
						"compare-src": Le.value,
						compare: W(Y).compare,
						class: U({ "is-probing": W(Y).probe || W(Y).loupe }),
						onZoom: t[7] ||= (e) => A.value = e,
						onLoaded: We,
						onDismiss: nt
					}, {
						overlay: j(({ width: e, height: t }) => [W(Y).zebra ? (F(), w($t, {
							key: 0,
							"get-source": He,
							threshold: W(Y).zebraThreshold,
							tick: je.value
						}, null, 8, ["threshold", "tick"])) : k("", !0), O(at, {
							width: e,
							height: t,
							grid: W(Y).grid,
							aspect: W(Y).aspect,
							"mask-opacity": W(Y).maskOpacity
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
					])) : q.value === "video" || q.value === "audio" ? (F(), w(Ee, {
						ref_key: "player",
						ref: g,
						key: `media:${J.value}`,
						wipe: W(Y).wipe,
						"onUpdate:wipe": t[8] ||= (e) => W(Y).wipe = e,
						src: J.value,
						kind: q.value,
						fps: ye.value,
						"frame-count": be.value,
						filename: B.value?.filename,
						"media-filter": ze.value,
						"compare-src": Le.value,
						compare: W(Y).compare,
						class: U({ "is-probing": W(Y).probe || W(Y).loupe }),
						"light-dismiss": "",
						onDismiss: nt
					}, {
						overlay: j(({ width: e, height: t }) => [W(Y).zebra ? (F(), w($t, {
							key: 0,
							"get-source": He,
							threshold: W(Y).zebraThreshold,
							tick: je.value
						}, null, 8, ["threshold", "tick"])) : k("", !0), O(at, {
							width: e,
							height: t,
							grid: W(Y).grid,
							aspect: W(Y).aspect,
							"mask-opacity": W(Y).maskOpacity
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
					])) : q.value === "model3d" ? (F(), w(gt, {
						key: `3d:${J.value}`,
						asset: B.value,
						src: J.value
					}, null, 8, ["asset", "src"])) : (F(), H("div", dn, [t[25] ||= T("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), T("span", null, z(W(r)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Z.value ? (F(), w(Qt, {
						key: 5,
						ref_key: "toolRail",
						ref: te,
						tools: W(Y),
						"onUpdate:tools": t[9] ||= (e) => pe(Y) ? Y.value = e : Y = e,
						"is-video": q.value === "video",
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
					])) : k("", !0),
					Z.value && W(Y).scopes !== "off" ? (F(), w(Dt, {
						key: 6,
						"get-source": He,
						mode: W(Y).scopes,
						tick: je.value
					}, null, 8, ["mode", "tick"])) : k("", !0),
					Z.value && (W(Y).probe || W(Y).loupe) ? (F(), w(xt, {
						key: 7,
						"get-source": He,
						"get-box": Ue,
						probe: W(Y).probe,
						loupe: W(Y).loupe,
						"loupe-size": W(Y).loupeSize,
						"loupe-zoom": W(Y).loupeZoom,
						"media-filter": Re.value ? "" : ze.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : k("", !0)
				], 2), x.value && G.value ? (F(), H("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: t[13] ||= M(() => {}, ["stop"])
				}, [
					T("div", fn, [T("div", pn, [T("span", mn, z(W(r)("sidebar.rating", "Rating")), 1), (F(), w(ae, {
						key: `r:${G.value.id}`,
						asset: G.value,
						"model-value": xe.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (F(), w(se, {
						key: `t:${G.value.id}`,
						asset: G.value,
						"model-value": Se.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					T("nav", hn, [
						O(n, {
							type: "button",
							role: "tab",
							class: U({ "is-active": S.value === "generation" }),
							onClick: t[10] ||= (e) => S.value = "generation"
						}, {
							default: j(() => [V(z(W(r)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						O(n, {
							type: "button",
							role: "tab",
							class: U({ "is-active": S.value === "workflow" }),
							onClick: t[11] ||= (e) => S.value = "workflow"
						}, {
							default: j(() => [V(z(W(r)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						O(n, {
							type: "button",
							role: "tab",
							class: U({ "is-active": S.value === "file" }),
							onClick: t[12] ||= (e) => S.value = "file"
						}, {
							default: j(() => [V(z(W(r)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					T("div", gn, [S.value === "generation" ? (F(), w(ie, {
						key: `g:${G.value.id}`,
						asset: G.value
					}, null, 8, ["asset"])) : S.value === "workflow" ? (F(), w(oe, {
						key: `w:${G.value.id}`,
						asset: G.value
					}, null, 8, ["asset"])) : (F(), w(re, {
						key: `f:${G.value.id}`,
						asset: G.value
					}, null, 8, ["asset"]))])
				], 32)) : k("", !0)]),
				he.value > 1 ? (F(), H("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": W(r)("viewer.studio.filmstrip", "Filmstrip")
				}, [(F(!0), H(C, null, D(we.value, (e) => (F(), w(n, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: U(["mjr-studio__thumb", { "is-current": e.index === W(v).index }]),
					"aria-selected": e.index === W(v).index,
					title: e.asset?.filename,
					onClick: (t) => W(y)(e.index)
				}, {
					default: j(() => [pt(e.asset) ? (F(), H("img", {
						key: 0,
						src: pt(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, vn)) : (F(), H("i", yn)), W(De)(e.asset) === "video" ? (F(), H("i", bn)) : k("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, _n)) : k("", !0)
			], 10, en)) : k("", !0)]);
		};
	}
}), Sn = /* @__PURE__ */ A({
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
		return E(() => {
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
		}), P(() => {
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
		}), (e, t) => (F(), H(C, null, [O(xn), O(Pe)], 64));
	}
});
//#endregion
export { Sn as default };
