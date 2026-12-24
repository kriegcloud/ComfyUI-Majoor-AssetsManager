import { $ as e, A as t, B as n, C as r, D as i, E as a, H as o, J as s, K as c, M as l, O as u, P as d, Q as f, S as p, T as m, U as h, V as ee, W as g, X as _, Y as v, b as y, gt as b, ht as x, j as S, k as C, lt as w, mt as T, ot as E, pt as D, q as O, rt as k, st as A, w as te, z as j } from "./mjr-primevue-CUzPNqJq.js";
import { i as M, r as N, t as P } from "./events-1iwo5blr.js";
import { a as F, i as ne, m as re, r as I, s as L } from "./floatingViewerManager-C2Ua3OPx.js";
import { Gt as R, P as ie, Zn as ae, an as z, d as oe, fr as se, l as ce, o as le, or as ue, w as de } from "./client-CiXHSgkr.js";
import { C as fe, _ as pe, a as me, b as he, c as ge, d as _e, f as ve, g as ye, h as be, i as xe, l as B, m as Se, n as Ce, o as V, p as we, r as Te, s as Ee, t as De, u as H, v as Oe, x as U, y as ke } from "./genInfo-B872N_Je.js";
import { w as Ae } from "./minimap-FaDm8nUj.js";
import { G as W, H as je, U as G, V as Me, W as Ne, a as Pe, i as Fe, n as Ie, r as Le, t as Re } from "./TagsEditor-DDtaJ_yt.js";
// ui/vue/components/viewer/FloatingViewerHost.vue
var K = /* @__PURE__ */ d({
	__name: "FloatingViewerHost",
	setup(e) {
		let t = A(null), n = null;
		return o(() => {
			n = F(t.value);
		}), h(() => {
			n?.(), n = null;
		}), (e, n) => (g(), C("div", {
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
}), q = null, J = null;
function Y(e, t, n) {
	let r = e || document.createElement("canvas");
	return r.width !== t && (r.width = t), r.height !== n && (r.height = n), {
		c: r,
		ctx: r.getContext("2d", { willReadFrequently: !0 })
	};
}
function ze(e) {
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
function Be(e) {
	return e ? e instanceof HTMLVideoElement ? e.readyState >= 2 && e.videoWidth > 0 : e instanceof HTMLImageElement ? e.complete && e.naturalWidth > 0 : e.width > 0 : !1;
}
function Ve(e, t = 256) {
	if (!Be(e)) return null;
	let { w: n, h: r } = ze(e), i = U(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = Y(q, i.w, i.h);
		return q = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function He(e, t, n) {
	if (!Be(e)) return null;
	let { w: r, h: i } = ze(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = Y(J, 1, 1);
		if (J = t, !n) return null;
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
function Ue(e, t, n, r, i) {
	if (!Be(t)) return !1;
	let a = e.getContext("2d");
	if (!a) return !1;
	let o = e.width / Math.max(1, i);
	try {
		return a.imageSmoothingEnabled = !1, a.fillStyle = "#111", a.fillRect(0, 0, e.width, e.height), a.drawImage(t, Math.floor(n - o / 2), Math.floor(r - o / 2), Math.ceil(o), Math.ceil(o), 0, 0, e.width, e.height), !0;
	} catch {
		return !1;
	}
}
async function We(e) {
	if (!Be(e)) return null;
	let { w: t, h: n } = ze(e), r = document.createElement("canvas");
	r.width = t, r.height = n;
	try {
		return r.getContext("2d")?.drawImage(e, 0, 0), await new Promise((e) => r.toBlob(e, "image/png"));
	} catch {
		return null;
	}
}
// ui/vue/components/viewer/studio/StudioFxDefs.vue?vue&type=script&setup=true&lang.ts
var Ge = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, X = ["id"], Ke = ["href"], Z = ["in"], qe = ["slope"], Je = ["slope"], Ye = ["slope"], Q = {
	in: "mjrExposed",
	result: "mjrGamma"
}, Xe = ["exponent"], Ze = ["exponent"], Qe = ["exponent"], $e = ["values"], et = /* @__PURE__ */ d({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let n = e, i = m(() => B(n.channel)), o = m(() => be(n.exposure)), s = m(() => pe(n.gamma));
		return (n, c) => (g(), C("svg", Ge, [a("defs", null, [a("filter", {
			id: e.filterId,
			x: "0",
			y: "0",
			width: "1",
			height: "1",
			filterUnits: "objectBoundingBox",
			primitiveUnits: "objectBoundingBox",
			"color-interpolation-filters": "sRGB"
		}, [
			e.subtractSrc ? (g(), C(r, { key: 0 }, [a("feImage", {
				href: e.subtractSrc,
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				preserveAspectRatio: "none",
				result: "mjrB"
			}, null, 8, Ke), c[0] ||= t("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : u("", !0),
			a("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				a("feFuncR", {
					type: "linear",
					slope: o.value
				}, null, 8, qe),
				a("feFuncG", {
					type: "linear",
					slope: o.value
				}, null, 8, Je),
				a("feFuncB", {
					type: "linear",
					slope: o.value
				}, null, 8, Ye)
			], 8, Z),
			a("feComponentTransfer", Q, [
				a("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Xe),
				a("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Ze),
				a("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, Qe)
			]),
			i.value ? (g(), C("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: i.value
			}, null, 8, $e)) : u("", !0)
		], 8, X)])]));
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
], ot = /* @__PURE__ */ d({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = m(() => Oe(t.width, t.height, t.grid)), i = m(() => ge(t.width, t.height, t.aspect)), a = m(() => {
			let e = i.value;
			if (!e) return "";
			let { width: n, height: r } = t;
			return `M0 0H${n}V${r}H0Z M${e.x} ${e.y}V${e.y + e.h}H${e.x + e.w}V${e.y}Z`;
		}), o = m(() => t.width > 0 && t.height > 0 && (t.grid !== "off" || !!i.value));
		return (t, s) => o.value ? (g(), C("svg", {
			key: 0,
			class: "mjr-studio-guides",
			viewBox: `0 0 ${e.width} ${e.height}`,
			preserveAspectRatio: "none",
			"aria-hidden": "true"
		}, [
			a.value ? (g(), C("path", {
				key: 0,
				d: a.value,
				"fill-rule": "evenodd",
				fill: `rgba(0,0,0,${e.maskOpacity})`
			}, null, 8, nt)) : u("", !0),
			i.value ? (g(), C("rect", {
				key: 1,
				x: i.value.x,
				y: i.value.y,
				width: i.value.w,
				height: i.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, rt)) : u("", !0),
			(g(!0), C(r, null, c(n.value.lines, (e, t) => (g(), C("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, it))), 128)),
			(g(!0), C(r, null, c(n.value.rects, (e, t) => (g(), C("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, at))), 128))
		], 8, tt)) : u("", !0);
	}
}), st = ["src", "alt"], ct = ["src"], lt = ["src"], ut = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, dt = { class: "is-sep" }, ft = {
	key: 1,
	class: "mjr-studio-stage__error"
}, pt = .05, mt = 32, ht = 16, gt = /* @__PURE__ */ d({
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
	setup(t, { expose: n, emit: r }) {
		let i = t, s = r, c = A(null), l = A(null), d = A(null), f = A({
			w: 0,
			h: 0
		}), h = A(1), v = A({
			x: 0,
			y: 0
		}), S = A(!0), w = A(!1), E = A(!1), D = A(!1), k = null, te = null, j = m(() => !!i.compareSrc && i.compare !== "off"), M = m(() => j.value && i.compare === "side"), N = m(() => j.value && (i.compare === "wipe" || i.compare === "wipeV")), P = m(() => j.value ? H(i.compare) : null), F = m(() => j.value && i.compare !== "subtract");
		function ne() {
			return M.value ? f.value.w * 2 + ht : f.value.w;
		}
		function re() {
			let e = c.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function I() {
			let { w: e, h: t } = re();
			return !f.value.w || !f.value.h || !e || !t ? 1 : Math.min(e / ne(), t / f.value.h);
		}
		function L() {
			S.value = !0, h.value = I(), v.value = {
				x: M.value ? -((f.value.w + ht) / 2) * h.value : 0,
				y: 0
			}, s("zoom", h.value);
		}
		function R(e, t) {
			let n = Math.max(pt, Math.min(mt, e)), { w: r, h: i } = re(), a = t ? t.x - r / 2 : 0, o = t ? t.y - i / 2 : 0, c = n / h.value;
			v.value = {
				x: a - (a - v.value.x) * c,
				y: o - (o - v.value.y) * c
			}, h.value = n, S.value = !1, s("zoom", h.value);
		}
		function ie(e) {
			R(h.value * e);
		}
		function ae() {
			R(1), v.value = {
				x: 0,
				y: 0
			};
		}
		function z() {
			S.value ? ae() : L();
		}
		function oe(e) {
			e.preventDefault();
			let t = c.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			R(h.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function se(e) {
			e.button === 0 && (k = {
				x: e.clientX,
				y: e.clientY,
				ox: v.value.x,
				oy: v.value.y,
				id: e.pointerId,
				t: Date.now()
			}, E.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function ce(e) {
			k && (v.value = {
				x: k.ox + e.clientX - k.x,
				y: k.oy + e.clientY - k.y
			}, Math.abs(e.clientX - k.x) + Math.abs(e.clientY - k.y) > 2 && (S.value = !1));
		}
		function le(e) {
			let t = k;
			t && e.currentTarget?.releasePointerCapture?.(t.id), k = null, E.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === c.value && s("dismiss");
		}
		function ue(e) {
			let t = l.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = i.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			s("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function de(e) {
			D.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), ue(e);
		}
		function fe(e) {
			D.value && ue(e);
		}
		function pe() {
			D.value = !1;
		}
		function me(e) {
			let t = e.target;
			f.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, w.value = !1, s("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), L();
		}
		let he = m(() => ({
			width: `${f.value.w}px`,
			height: `${f.value.h}px`,
			transform: `translate(-50%, -50%) translate(${v.value.x}px, ${v.value.y}px) scale(${h.value})`,
			imageRendering: h.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (h.value || 1))
		})), ge = m(() => i.mediaFilter ? { filter: i.mediaFilter } : {}), _e = m(() => {
			if (P.value) return { mixBlendMode: P.value };
			if (N.value) {
				let e = Math.max(0, Math.min(100, i.wipe));
				return { clipPath: i.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), ve = m(() => i.compare === "wipeV" ? { top: `${i.wipe}%` } : { left: `${i.wipe}%` });
		return _(() => i.src, () => {
			f.value = {
				w: 0,
				h: 0
			}, w.value = !1;
		}), _(M, () => {
			S.value && L();
		}), o(() => {
			try {
				te = new ResizeObserver(() => {
					S.value && L();
				}), c.value && te.observe(c.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), ee(() => te?.disconnect()), n({
			zoomBy: ie,
			fit: L,
			actualSize: ae,
			toggleFitActual: z,
			getSource: () => d.value && !w.value ? d.value : null,
			getBox: () => l.value,
			naturalSize: () => ({ ...f.value })
		}), (n, r) => (g(), C("div", {
			ref_key: "stage",
			ref: c,
			class: T(["mjr-studio-stage", {
				"is-checker": t.checker,
				"is-dragging": E.value
			}]),
			onWheel: oe,
			onPointerdown: se,
			onPointermove: ce,
			onPointerup: le,
			onPointercancel: le,
			onDblclick: z
		}, [
			e(a("div", {
				class: "mjr-studio-stage__box",
				style: x(he.value)
			}, [
				a("div", {
					ref_key: "box",
					ref: l,
					class: "mjr-studio-stage__layers",
					style: x(ge.value)
				}, [(g(), C("img", {
					ref_key: "img",
					ref: d,
					key: t.src,
					class: "mjr-studio-stage__img",
					src: t.src,
					alt: t.alt,
					draggable: "false",
					onLoad: me,
					onError: r[0] ||= (e) => w.value = !0
				}, null, 40, st)), F.value && !M.value ? (g(), C("img", {
					key: `b:${t.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false",
					style: x(_e.value)
				}, null, 12, ct)) : u("", !0)], 4),
				O(n.$slots, "overlay", {
					width: f.value.w,
					height: f.value.h
				}),
				N.value ? (g(), C("div", {
					key: 0,
					class: T(["mjr-studio-stage__divider", {
						"is-vertical": t.compare === "wipeV",
						"is-active": D.value
					}]),
					style: x(ve.value),
					onPointerdown: p(de, ["stop"]),
					onPointermove: fe,
					onPointerup: pe,
					onPointercancel: pe,
					onDblclick: r[1] ||= p((e) => s("update:wipe", 50), ["stop"])
				}, [...r[2] ||= [a("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : u("", !0),
				F.value && M.value ? (g(), C("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: x({
						left: `calc(100% + ${ht}px)`,
						filter: t.mediaFilter || void 0
					})
				}, [(g(), C("img", {
					key: `side:${t.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, lt))], 4)) : u("", !0)
			], 4), [[y, !w.value]]),
			j.value ? (g(), C("div", ut, [
				r[3] ||= a("span", null, "A", -1),
				a("span", dt, b(t.compare === "wipeV" ? "/" : "|"), 1),
				r[4] ||= a("span", null, "B", -1)
			])) : u("", !0),
			w.value ? (g(), C("div", ft, [r[5] ||= a("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), a("span", null, b(t.alt), 1)])) : u("", !0)
		], 34));
	}
}), _t = /* @__PURE__ */ d({
	__name: "StudioModel3D",
	props: {
		asset: {},
		src: {}
	},
	setup(e) {
		let t = e, n = A(null), r = null;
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
		return o(() => {
			if (n.value && t.src) try {
				r = fe(t.asset, t.src, {
					hostClassName: "mjr-model3d-host mjr-studio-model3d__host",
					canvasClassName: "mjr-model3d-render-canvas mjr-studio-model3d__canvas",
					hintText: "Rotate: left drag  Pan: right drag  Zoom: wheel or middle drag",
					disableViewerTransform: !0
				}), r && n.value.appendChild(r);
			} catch (e) {
				console.debug?.(e);
			}
		}), ee(i), (e, t) => (g(), C("div", {
			ref_key: "host",
			ref: n,
			class: "mjr-studio-model3d",
			onWheel: t[0] ||= p(() => {}, ["stop"]),
			onPointerdown: t[1] ||= p(() => {}, ["stop"]),
			onContextmenu: t[2] ||= p(() => {}, ["prevent"])
		}, null, 544));
	}
}), vt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, yt = ["width", "height"], bt = { class: "is-dim" }, xt = { class: "is-dim" }, St = /* @__PURE__ */ d({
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
		let t = e, n = A(null), r = A(null), i = w(null), s = 0, c = null;
		function l() {
			s = 0;
			let e = c;
			c = null;
			let a = t.getBox(), o = t.getSource();
			if (!e || !a || !o) return;
			let l = a.getBoundingClientRect();
			if (!(e.clientX >= l.left && e.clientX <= l.right && e.clientY >= l.top && e.clientY <= l.bottom) || l.width <= 0 || l.height <= 0) {
				r.value = null, i.value = null;
				return;
			}
			let { w: u, h: d } = ze(o), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Ue(n.value, o, f, p, t.loupeZoom), t.probe) {
				let e = He(o, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					...ye(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function d(e) {
			c = e, s ||= requestAnimationFrame(l);
		}
		return o(() => window.addEventListener("pointermove", d, { passive: !0 })), ee(() => {
			window.removeEventListener("pointermove", d), s && cancelAnimationFrame(s);
		}), (t, o) => r.value ? (g(), C("div", vt, [e.loupe ? (g(), C("div", {
			key: 0,
			class: "mjr-studio-probe__loupe",
			style: x({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + 18}px`,
				width: `${e.loupeSize}px`,
				height: `${e.loupeSize}px`
			})
		}, [a("canvas", {
			ref_key: "loupeCanvas",
			ref: n,
			width: e.loupeSize,
			height: e.loupeSize,
			style: x(e.mediaFilter ? { filter: e.mediaFilter } : void 0)
		}, null, 12, yt), o[0] ||= a("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : u("", !0), e.probe && i.value ? (g(), C("div", {
			key: 1,
			class: "mjr-studio-probe__chip",
			style: x({
				left: `${r.value.x + 18}px`,
				top: `${r.value.y + (e.loupe ? e.loupeSize + 26 : 18)}px`
			})
		}, [
			a("span", {
				class: "mjr-studio-probe__swatch",
				style: x({ background: i.value.hex })
			}, null, 4),
			a("span", null, b(i.value.hex), 1),
			a("span", bt, b(i.value.rgb), 1),
			a("span", xt, "L " + b(i.value.luma) + " · " + b(i.value.x) + "," + b(i.value.y), 1)
		], 4)) : u("", !0)])) : u("", !0);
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
}, Dt = { class: "mjr-studio-scopes__label" }, Ot = /* @__PURE__ */ d({
	__name: "StudioScopes",
	props: {
		getSource: { type: Function },
		mode: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = A(null), r = A(null);
		function i(e) {
			let t = n.value, r = t?.getContext("2d");
			if (!t || !r) return;
			let i = _e(e);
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
		function s(e, t, n) {
			let i = r.value, a = i?.getContext("2d");
			if (!i || !a) return;
			let o = ve(e, t, n, 256), s = a.createImageData(o.columns, 256);
			for (let e = 0; e < o.columns; e++) for (let t = 0; t < 256; t++) {
				let n = o.bins[e * 256 + t];
				if (!n) continue;
				let r = Math.min(255, 40 + n / o.max * 1200), i = ((255 - t) * o.columns + e) * 4;
				s.data[i] = 120, s.data[i + 1] = 255, s.data[i + 2] = 150, s.data[i + 3] = r;
			}
			i.width = o.columns, i.height = 256, a.putImageData(s, 0, 0);
		}
		function c() {
			if (t.mode === "off") return;
			let e = Ve(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && i(e.data), (t.mode === "wave" || t.mode === "both") && s(e.data, e.width, e.height));
		}
		return _(() => [t.tick, t.mode], () => requestAnimationFrame(c)), o(c), (t, i) => (g(), C("div", Ct, [e.mode === "hist" || e.mode === "both" ? (g(), C("div", wt, [a("span", Tt, b(D(z)("viewer.studio.histogram", "Histogram")), 1), a("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : u("", !0), e.mode === "wave" || e.mode === "both" ? (g(), C("div", Et, [a("span", Dt, b(D(z)("viewer.studio.waveform", "Waveform")), 1), a("canvas", {
			ref_key: "wave",
			ref: r,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : u("", !0)]));
	}
}), kt = ["title"], At = { class: "mjr-studio-slider__head" }, jt = { class: "mjr-studio-slider__value" }, Mt = [
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], $ = /* @__PURE__ */ d({
	__name: "StudioSlider",
	props: /*@__PURE__*/ j({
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
		let t = e, n = v(e, "modelValue"), r = A(null), i = A(!1), o = m(() => (n.value - t.min) / (t.max - t.min) * 100), s = m(() => t.format ? t.format(n.value) : String(n.value));
		function c(e) {
			let n = Math.round((e - t.min) / t.step) * t.step + t.min;
			return Number(Math.max(t.min, Math.min(t.max, n)).toFixed(4));
		}
		function l(e) {
			let i = r.value?.getBoundingClientRect();
			if (!i || i.width <= 0) return;
			let a = Math.max(0, Math.min(1, (e.clientX - i.left) / i.width));
			n.value = c(t.min + a * (t.max - t.min));
		}
		function u(e) {
			i.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), l(e);
		}
		function d(e) {
			i.value && l(e);
		}
		function f() {
			i.value = !1;
		}
		function p(e) {
			let r = e.shiftKey ? 10 : 1;
			if (e.key === "ArrowLeft" || e.key === "ArrowDown") n.value = c(n.value - t.step * r);
			else if (e.key === "ArrowRight" || e.key === "ArrowUp") n.value = c(n.value + t.step * r);
			else return;
			e.preventDefault(), e.stopPropagation();
		}
		function h() {
			t.defaultValue != null && (n.value = t.defaultValue);
		}
		return (t, i) => (g(), C("div", {
			class: "mjr-studio-slider",
			title: e.defaultValue == null ? void 0 : "Double-click to reset",
			onDblclick: h
		}, [a("div", At, [a("span", null, b(e.label), 1), a("span", jt, b(s.value), 1)]), a("div", {
			ref_key: "track",
			ref: r,
			class: "mjr-studio-slider__track",
			role: "slider",
			tabindex: "0",
			"aria-label": e.label,
			"aria-valuemin": e.min,
			"aria-valuemax": e.max,
			"aria-valuenow": n.value,
			onPointerdown: u,
			onPointermove: d,
			onPointerup: f,
			onPointercancel: f,
			onKeydown: p
		}, [a("div", {
			class: "mjr-studio-slider__fill",
			style: x({ width: `${o.value}%` })
		}, null, 4), a("div", {
			class: "mjr-studio-slider__knob",
			style: x({ left: `${o.value}%` })
		}, null, 4)], 40, Mt)], 40, kt));
	}
}), Nt = ["aria-label"], Pt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Ft = { class: "mjr-studio-rail__title" }, It = { class: "mjr-studio-seg" }, Lt = { class: "mjr-studio-rail__title" }, Rt = { class: "mjr-studio-rail__title" }, zt = { class: "mjr-studio-seg" }, Bt = { class: "mjr-studio-rail__title" }, Vt = { class: "mjr-studio-seg is-wrap" }, Ht = { class: "mjr-studio-rail__title" }, Ut = { class: "mjr-studio-seg is-wrap" }, Wt = { class: "mjr-studio-rail__title" }, Gt = { class: "mjr-studio-seg is-wrap" }, Kt = { class: "mjr-studio-rail__title" }, qt = { class: "mjr-studio-rail__title" }, Jt = { class: "mjr-studio-seg is-wrap" }, Yt = { class: "mjr-studio-rail__b" }, Xt = ["title"], Zt = { class: "mjr-studio-seg" }, Qt = /* @__PURE__ */ d({
	__name: "StudioToolRail",
	props: /*@__PURE__*/ j({
		isVideo: { type: Boolean },
		canAnalyse: { type: Boolean },
		canCompare: { type: Boolean },
		compareName: {}
	}, {
		tools: { required: !0 },
		toolsModifiers: {}
	}),
	emits: /*@__PURE__*/ j([
		"cycle-b",
		"pin-b",
		"swap",
		"copy"
	], ["update:tools"]),
	setup(e, { expose: t, emit: n }) {
		let d = v(e, "tools"), h = e, _ = n, y = A(null), w = A(0), E = A(null), O = [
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
		], k = [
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
		], te = [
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
		], j = [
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
		], M = m(() => Ee.filter((e) => !(h.isVideo && e.imageOnly))), N = m(() => Math.abs(d.value.exposure) > .001 || Math.abs(d.value.gamma - 1) > .001);
		function P(e, t) {
			if (y.value === e) {
				y.value = null;
				return;
			}
			let n = t.currentTarget, r = E.value?.getBoundingClientRect().top ?? 0;
			w.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), y.value = e;
		}
		function F() {
			let e = Se();
			d.value.exposure = e.exposure, d.value.gamma = e.gamma;
		}
		function ne() {
			let e = Se();
			Object.assign(d.value, {
				...e,
				loupeSize: d.value.loupeSize,
				loupeZoom: d.value.loupeZoom
			}), y.value = null;
		}
		function re(e) {
			d.value.compare = d.value.compare === e ? "off" : e;
		}
		function I(e) {
			y.value && (E.value?.contains(e.target) || (y.value = null));
		}
		o(() => {
			document.addEventListener("pointerdown", I, !0);
		}), ee(() => {
			document.removeEventListener("pointerdown", I, !0);
		});
		let L = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, R = (e) => e.toFixed(2), ie = (e) => `${Math.round(e * 100)}%`, ae = (e) => `${e}×`, oe = (e) => `${e}px`;
		function se() {
			return y.value ? (y.value = null, !0) : !1;
		}
		return t({ closePanel: se }), (t, n) => {
			let o = s("MButton");
			return g(), C("div", {
				ref_key: "rail",
				ref: E,
				class: "mjr-studio-rail",
				onPointerdown: n[24] ||= p(() => {}, ["stop"]),
				onWheel: n[25] ||= p(() => {}, ["stop"]),
				onDblclick: n[26] ||= p(() => {}, ["stop"])
			}, [a("div", {
				class: "mjr-studio-rail__bar",
				role: "toolbar",
				"aria-label": D(z)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (g(), C(r, { key: 0 }, [
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.channel !== "rgb",
							"is-open": y.value === "channels"
						}]),
						title: D(z)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => P("channels", e)
					}, {
						default: f(() => [n[27] ||= a("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), d.value.channel === "rgb" ? u("", !0) : (g(), C("span", Pt, b(d.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": N.value,
							"is-open": y.value === "exposure"
						}]),
						title: D(z)("viewer.studio.exposure", "Exposure / gamma"),
						onClick: n[1] ||= (e) => P("exposure", e)
					}, {
						default: f(() => [...n[28] ||= [a("i", {
							class: "pi pi-bolt",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.zebra,
							"is-open": y.value === "zebra"
						}]),
						title: D(z)("viewer.studio.zebra", "Zebra highlights (Z)"),
						onClick: n[2] ||= (e) => P("zebra", e)
					}, {
						default: f(() => [...n[29] ||= [a("i", {
							class: "pi pi-exclamation-triangle",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.scopes !== "off",
							"is-open": y.value === "scopes"
						}]),
						title: D(z)("viewer.studio.scopes", "Scopes (S)"),
						onClick: n[3] ||= (e) => P("scopes", e)
					}, {
						default: f(() => [...n[30] ||= [a("i", {
							class: "pi pi-chart-bar",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					n[31] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1)
				], 64)) : u("", !0),
				l(o, {
					type: "button",
					class: T(["mjr-studio-rail__btn", {
						"is-on": d.value.grid !== "off",
						"is-open": y.value === "grid"
					}]),
					title: D(z)("viewer.studio.grid", "Guides (G)"),
					onClick: n[4] ||= (e) => P("grid", e)
				}, {
					default: f(() => [...n[32] ||= [a("i", {
						class: "pi pi-th-large",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				l(o, {
					type: "button",
					class: T(["mjr-studio-rail__btn", {
						"is-on": d.value.aspect !== "off",
						"is-open": y.value === "aspect"
					}]),
					title: D(z)("viewer.studio.aspect", "Aspect ratio mask"),
					onClick: n[5] ||= (e) => P("aspect", e)
				}, {
					default: f(() => [...n[33] ||= [a("i", {
						class: "pi pi-stop",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"]),
				e.canAnalyse ? (g(), C(r, { key: 1 }, [
					n[36] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", { "is-on": d.value.probe }]),
						title: D(z)("viewer.studio.probe", "Pixel probe (P)"),
						onClick: n[6] ||= (e) => d.value.probe = !d.value.probe
					}, {
						default: f(() => [...n[34] ||= [a("i", {
							class: "pi pi-map-marker",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.loupe,
							"is-open": y.value === "loupe"
						}]),
						title: D(z)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
						onClick: n[7] ||= (e) => d.value.loupe = !d.value.loupe,
						onContextmenu: n[8] ||= p((e) => P("loupe", e), ["prevent"])
					}, {
						default: f(() => [...n[35] ||= [a("i", {
							class: "pi pi-search-plus",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["class", "title"])
				], 64)) : u("", !0),
				e.canCompare ? (g(), C(r, { key: 2 }, [n[38] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1), l(o, {
					type: "button",
					class: T(["mjr-studio-rail__btn", {
						"is-on": d.value.compare !== "off",
						"is-open": y.value === "compare"
					}]),
					title: D(z)("viewer.studio.compareTool", "Compare A/B (C)"),
					onClick: n[9] ||= (e) => P("compare", e)
				}, {
					default: f(() => [...n[37] ||= [a("i", {
						class: "pi pi-clone",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["class", "title"])], 64)) : u("", !0),
				n[41] ||= a("span", { class: "mjr-studio-rail__sep" }, null, -1),
				e.canAnalyse ? (g(), i(o, {
					key: 3,
					type: "button",
					class: "mjr-studio-rail__btn",
					title: D(z)("viewer.studio.copy", "Copy image / frame to clipboard"),
					onClick: n[10] ||= (e) => _("copy")
				}, {
					default: f(() => [...n[39] ||= [a("i", {
						class: "pi pi-copy",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])) : u("", !0),
				l(o, {
					type: "button",
					class: "mjr-studio-rail__btn",
					title: D(z)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: ne
				}, {
					default: f(() => [...n[40] ||= [a("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, Nt), y.value ? (g(), C("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: x({ top: `${w.value}px` }),
				role: "dialog"
			}, [y.value === "channels" ? (g(), C(r, { key: 0 }, [a("div", Ft, b(D(z)("viewer.studio.channels", "Channels")), 1), a("div", It, [(g(), C(r, null, c(O, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.channel === e.value }),
				onClick: (t) => d.value.channel = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "exposure" ? (g(), C(r, { key: 1 }, [
				a("div", Lt, b(D(z)("viewer.studio.exposure", "Exposure / gamma")), 1),
				l($, {
					modelValue: d.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => d.value.exposure = e,
					label: D(z)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: L
				}, null, 8, ["modelValue", "label"]),
				l($, {
					modelValue: d.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => d.value.gamma = e,
					label: D(z)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: R
				}, null, 8, ["modelValue", "label"]),
				l(o, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: F
				}, {
					default: f(() => [S(b(D(z)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : y.value === "zebra" ? (g(), C(r, { key: 2 }, [
				a("div", Rt, b(D(z)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				a("div", zt, [l(o, {
					type: "button",
					class: T({ "is-on": !d.value.zebra }),
					onClick: n[13] ||= (e) => d.value.zebra = !1
				}, {
					default: f(() => [...n[42] ||= [S("Off", -1)]]),
					_: 1
				}, 8, ["class"]), l(o, {
					type: "button",
					class: T({ "is-on": d.value.zebra }),
					onClick: n[14] ||= (e) => d.value.zebra = !0
				}, {
					default: f(() => [...n[43] ||= [S("On", -1)]]),
					_: 1
				}, 8, ["class"])]),
				l($, {
					modelValue: d.value.zebraThreshold,
					"onUpdate:modelValue": n[15] ||= (e) => d.value.zebraThreshold = e,
					label: D(z)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "scopes" ? (g(), C(r, { key: 3 }, [a("div", Bt, b(D(z)("viewer.studio.scopes", "Scopes (S)")), 1), a("div", Vt, [(g(), C(r, null, c(k, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.scopes === e.value }),
				onClick: (t) => d.value.scopes = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "grid" ? (g(), C(r, { key: 4 }, [a("div", Ht, b(D(z)("viewer.studio.grid", "Guides (G)")), 1), a("div", Ut, [(g(), C(r, null, c(te, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.grid === e.value }),
				onClick: (t) => d.value.grid = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "aspect" ? (g(), C(r, { key: 5 }, [
				a("div", Wt, b(D(z)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				a("div", Gt, [(g(), C(r, null, c(j, (e) => l(o, {
					key: e.value,
					type: "button",
					class: T({ "is-on": d.value.aspect === e.value }),
					onClick: (t) => d.value.aspect = e.value
				}, {
					default: f(() => [S(b(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"])), 64))]),
				l($, {
					modelValue: d.value.maskOpacity,
					"onUpdate:modelValue": n[16] ||= (e) => d.value.maskOpacity = e,
					label: D(z)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: ie
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "loupe" ? (g(), C(r, { key: 6 }, [
				a("div", Kt, b(D(z)("viewer.studio.loupeTitle", "Loupe")), 1),
				l($, {
					modelValue: d.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => d.value.loupeZoom = e,
					label: D(z)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ae
				}, null, 8, ["modelValue", "label"]),
				l($, {
					modelValue: d.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => d.value.loupeSize = e,
					label: D(z)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: oe
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "compare" ? (g(), C(r, { key: 7 }, [
				a("div", qt, b(D(z)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				a("div", Jt, [(g(!0), C(r, null, c(M.value, (e) => (g(), i(o, {
					key: e.value,
					type: "button",
					class: T({ "is-on": d.value.compare === e.value }),
					onClick: (t) => re(e.value)
				}, {
					default: f(() => [S(b(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				a("div", Yt, [
					n[46] ||= a("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(z)("viewer.studio.prevB", "Previous B"),
						onClick: n[19] ||= (e) => _("cycle-b", -1)
					}, {
						default: f(() => [...n[44] ||= [a("i", {
							class: "pi pi-chevron-left",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"]),
					a("span", {
						class: "mjr-studio-rail__b-name",
						title: e.compareName
					}, b(e.compareName || "—"), 9, Xt),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(z)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => _("cycle-b", 1)
					}, {
						default: f(() => [...n[45] ||= [a("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				a("div", Zt, [l(o, {
					type: "button",
					title: D(z)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => _("pin-b")
				}, {
					default: f(() => [n[47] ||= a("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(z)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), l(o, {
					type: "button",
					title: D(z)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => _("swap")
				}, {
					default: f(() => [n[48] ||= a("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(z)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				d.value.compare === "wipe" || d.value.compare === "wipeV" ? (g(), i($, {
					key: 0,
					modelValue: d.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => d.value.wipe = e,
					label: D(z)("viewer.studio.wipe", "Wipe"),
					min: 0,
					max: 100,
					step: 1,
					"default-value": 50,
					format: (e) => `${e}%`
				}, null, 8, [
					"modelValue",
					"label",
					"format"
				])) : u("", !0)
			], 64)) : u("", !0)], 4)) : u("", !0)], 544);
		};
	}
}), $t = /* @__PURE__ */ d({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = A(null), r = 0;
		function i() {
			let e = n.value, i = Ve(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = we(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return _(() => [t.tick, t.threshold], i), o(i), (e, t) => (g(), C("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "mjr-studio-zebra",
			"aria-hidden": "true"
		}, null, 512));
	}
}), en = ["aria-label"], tn = { class: "mjr-studio__header" }, nn = { class: "mjr-studio__nav" }, rn = { class: "mjr-studio__counter" }, an = { class: "mjr-studio__title" }, on = ["title"], sn = { class: "mjr-studio__summary" }, cn = { class: "mjr-studio__actions" }, ln = ["title"], un = {
	key: 4,
	class: "mjr-studio__unsupported"
}, dn = ["aria-label", "title"], fn = { class: "mjr-studio__review" }, pn = { class: "mjr-studio__review-row" }, mn = { class: "mjr-studio__label" }, hn = {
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
}, xn = "mjr.studio.inspectorWidth", Sn = 380, Cn = /* @__PURE__ */ d({
	__name: "StudioViewer",
	setup(e) {
		let t = A(null), o = A(null), d = A(null), h = A(null), v = A(!0);
		function y() {
			try {
				let e = Number(localStorage.getItem(xn));
				return Number.isFinite(e) && e > Sn ? e : null;
			} catch {
				return null;
			}
		}
		let O = A(y()), j = A(O.value !== null && window.innerWidth > 900), N = A(null), F = null;
		_(N, (e, t, n) => {
			let r = e?.parentElement;
			if (!e || !r || typeof ResizeObserver > "u") return;
			let i = new ResizeObserver(() => {
				e.setAttribute("aria-valuenow", String(r.offsetWidth)), e.setAttribute("aria-valuemax", String(Math.floor(window.innerWidth * .7)));
			});
			i.observe(r), r.parentElement && i.observe(r.parentElement), n(() => {
				i.disconnect(), F = null;
			});
		});
		function ne() {
			try {
				O.value === null ? localStorage.removeItem(xn) : localStorage.setItem(xn, String(O.value));
			} catch {}
		}
		function I(e) {
			let t = Math.floor(window.innerWidth * .7), n = Math.max(Sn, Math.min(Math.round(e), t));
			j.value = n > Sn, O.value = j.value ? n : null;
		}
		function fe(e) {
			let t = N.value;
			t?.parentElement && e.button === 0 && e.isPrimary && (t.setPointerCapture(e.pointerId), F = {
				id: e.pointerId,
				x: e.clientX,
				width: t.parentElement.offsetWidth
			});
		}
		function pe(e) {
			F && F.id === e.pointerId && I(F.width + F.x - e.clientX);
		}
		function ge(e) {
			F && F.id === e.pointerId && (F = null, ne());
		}
		function _e() {
			I(Sn), ne();
		}
		function ve(e) {
			let t = N.value?.parentElement;
			if (t) {
				if (e.key === "Home") _e();
				else if (e.key === "ArrowLeft" || e.key === "ArrowRight") I(t.offsetWidth + (e.key === "ArrowLeft" ? 32 : -32)), ne();
				else return;
				e.preventDefault(), e.stopPropagation();
			}
		}
		let ye = m(() => j.value ? z("viewer.studio.restoreInspector", "Restore Generation info (Shift+Tab)") : z("viewer.studio.expandInspector", "Expand Generation info (Shift+Tab)"));
		function be() {
			j.value = !v.value || !j.value, v.value = !0;
		}
		let B = A("generation"), we = A(!1), Ee = A(1), H = w(null), Oe = w(null), U = null, G = m(() => W.assets[W.index] ?? null), K = m(() => H.value ?? G.value), q = m(() => V(G.value)), J = m(() => G.value ? ae(G.value) : ""), Y = m(() => W.assets.length), ze = m(() => Te(K.value)), Be = m(() => me(K.value, Oe.value)), Ve = m(() => Number(Oe.value?.frame_count) || null), He = m(() => Number(K.value?.rating) || 0), Ue = m(() => Array.isArray(K.value?.tags) ? K.value.tags : []), Ge = m(() => {
			let { start: e, end: t } = xe(Y.value, W.index);
			return W.assets.slice(e, t).map((t, n) => ({
				asset: t,
				index: e + n
			}));
		}), X = E(Se()), Ke = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, Z = A(null), qe = A(0), Je = null, Ye = -1, Q = m(() => q.value === "image" || q.value === "video"), Xe = m(() => {
			if (!Q.value) return null;
			let e = Z.value, t = W.assets, n = W.index;
			return e != null && e !== n && t[e] && V(t[e]) === q.value ? e : he(t, n, 1, (e) => V(e) === q.value);
		}), Ze = m(() => Xe.value != null), Qe = m(() => Xe.value == null ? null : W.assets[Xe.value]), $e = m(() => X.compare !== "off" && !!Qe.value), tt = m(() => $e.value && Qe.value ? ae(Qe.value) : null), nt = m(() => $e.value && X.compare === "subtract" && q.value === "image" ? tt.value : null), rt = m(() => Q.value && (ke(X) || nt.value) ? `url(#${Ke})` : ""), it = m(() => Q.value && (X.zebra || X.scopes !== "off"));
		function at() {
			return q.value === "image" ? o.value?.getSource?.() ?? null : q.value === "video" ? d.value?.getSource?.() ?? null : null;
		}
		function st() {
			return q.value === "image" ? o.value?.getBox?.() ?? null : q.value === "video" ? d.value?.getBox?.() ?? null : null;
		}
		function ct() {
			qe.value += 1;
		}
		function lt() {
			Je && clearInterval(Je), Je = null;
		}
		_([
			it,
			q,
			() => W.open
		], ([e, t, n]) => {
			lt(), e && n && t === "video" && (Ye = -1, Je = setInterval(() => {
				let e = at()?.currentTime ?? -1;
				e !== Ye && (Ye = e, ct());
			}, 120));
		}, { immediate: !0 }), _(it, (e) => {
			e && n(ct);
		});
		function ut(e) {
			let t = Xe.value ?? W.index, n = he(W.assets, t, e, (e, t) => t !== W.index && V(e) === q.value);
			n != null && (Z.value = n);
		}
		function dt() {
			Z.value = W.index;
			let e = he(W.assets, W.index, 1, (e) => V(e) === q.value);
			e != null && je(e), X.compare === "off" && (X.compare = "wipe");
		}
		function ft() {
			let e = Xe.value;
			e != null && (Z.value = W.index, je(e));
		}
		function pt() {
			Ze.value && (X.compare = X.compare === "off" ? "wipe" : "off");
		}
		async function mt() {
			let e = await We(at()), t = window.ClipboardItem;
			if (!e || !t || !navigator.clipboard?.write) R(z("viewer.studio.copyFailed", "Could not copy this image"), "error");
			else try {
				await navigator.clipboard.write([new t({ "image/png": e })]), R(z("viewer.studio.copied", "Copied to clipboard"), "success");
			} catch (e) {
				console.debug?.(e), R(z("viewer.studio.copyFailed", "Could not copy this image"), "error");
			}
		}
		let ht = [
			"off",
			"hist",
			"wave",
			"both"
		], vt = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function yt(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		_(() => W.session, () => {
			Z.value = null, X.compare = W.compare || "off", n(() => {
				let e = document.activeElement;
				e && t.value?.contains(e) && jt(e) && e.blur(), t.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function bt(e) {
			if (U?.abort(), H.value = null, Oe.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			U = t;
			try {
				let n = await De(e, {
					getAssetMetadata: le,
					getFileMetadataScoped: ce,
					signal: t?.signal
				});
				U === t && G.value === e && (H.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = V(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await oe(e.id, t ? { signal: t.signal } : {});
				U === t && n?.ok && (Oe.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		_(G, (e) => void bt(e), { immediate: !0 }), _(() => W.open, async (e) => {
			e ? (await n(), t.value?.focus?.(), window.addEventListener("keydown", Mt, !0)) : (window.removeEventListener("keydown", Mt, !0), lt(), d.value?.release?.(), U?.abort(), document.fullscreenElement && t.value?.contains(document.fullscreenElement) && document.exitFullscreen?.());
		}, { immediate: !0 }), ee(() => {
			window.removeEventListener("keydown", Mt, !0), lt(), U?.abort();
		});
		function xt() {
			let e = G.value;
			Me(), e?.id != null && window.dispatchEvent(new CustomEvent(M, { detail: { assetId: String(e.id) } }));
		}
		function Ct() {
			document.fullscreenElement ? document.exitFullscreen?.() : t.value?.requestFullscreen?.();
		}
		let wt = A(!1);
		async function Tt() {
			let e = K.value;
			if (e && !wt.value) {
				wt.value = !0;
				try {
					await Ae(e) && xt();
				} finally {
					wt.value = !1;
				}
			}
		}
		function Et() {
			if (!J.value) return;
			let e = document.createElement("a");
			e.href = J.value, e.download = String(G.value?.filename || ""), e.click();
		}
		async function Dt(e) {
			let t = G.value;
			if (!t) return;
			let n = Math.max(0, Math.min(5, e)), r = await de(t, n);
			r?.ok ? (t.rating = n, H.value = H.value ? {
				...H.value,
				rating: n
			} : t, window.dispatchEvent(new CustomEvent(P, { detail: {
				assetId: t.id == null ? "" : String(t.id),
				rating: n
			} }))) : R(r?.error || z("toast.ratingUpdateFailed", "Rating update failed"), "error");
		}
		let kt = !1;
		async function At() {
			let e = G.value;
			if (kt || !e || !e.id && !e.filepath) return;
			let { session: t, assets: n } = W, r = re();
			kt = !0;
			try {
				let i = await ie(e);
				if (!i?.ok) {
					R(i?.error || z("toast.fileDeleteFailed"), "error");
					return;
				}
				if (se(e.id) || r?._mjrRefreshGrid?.(), W.session !== t) return;
				let a = n.indexOf(e);
				if (a < 0) return;
				let o = W.index, s = Z.value;
				s === a ? Z.value = null : s != null && s > a && (Z.value = s - 1), n.splice(a, 1), n.length ? W.index = Math.min(o - Number(a < o), n.length - 1) : Me();
			} catch {
				R(z("toast.fileDeleteFailed"), "error");
			} finally {
				kt = !1;
			}
		}
		function jt(e) {
			let t = e;
			return !!t?.isContentEditable || !!t?.closest?.("input, textarea, select, [contenteditable], [role=textbox]");
		}
		function Mt(e) {
			if (!W.open || e.target === N.value && e.target && (ve(e), e.defaultPrevented)) return;
			if (jt(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = q.value === "video" || q.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Q.value && i, s = !0;
			n === "Delete" ? !i || e.shiftKey || e.repeat || e.isComposing || e.defaultPrevented || L() || At() : n === "Escape" && h.value?.closePanel?.() || (n === "Escape" ? xt() : r === "c" && (e.ctrlKey || e.metaKey) && Q.value ? mt() : n === "ArrowLeft" && !e.shiftKey ? Ne(-1) : n === "ArrowRight" && !e.shiftKey ? Ne(1) : n === "ArrowLeft" && e.shiftKey && t ? d.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? d.value?.seekBy?.(5) : n === "Home" ? je(0) : n === "End" ? je(Y.value - 1) : n === " " && t ? d.value?.togglePlay?.() : n === "," && t ? d.value?.stepFrame?.(-1) : n === "." && t ? d.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? d.value?.setLoopA?.() : (n === "o" || n === "O") && t ? d.value?.setLoopB?.() : (n === "u" || n === "U") && t ? d.value?.clearLoop?.() : (n === "m" || n === "M") && t ? d.value?.toggleMute?.() : n === "]" && t ? d.value?.cycleRate?.(1) : n === "[" && t ? d.value?.cycleRate?.(-1) : n === "Tab" && e.shiftKey ? be() : n === "Tab" ? v.value = !v.value : n === "f" || n === "F" ? Ct() : (n === "+" || n === "=") && q.value === "image" ? o.value?.zoomBy?.(1.25) : n === "-" && q.value === "image" ? o.value?.zoomBy?.(.8) : n === "0" && q.value === "image" && e.altKey ? o.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? Dt(Number(n)) : r === "c" && i && Ze.value ? pt() : r === "b" && i && Ze.value ? dt() : r === "x" && i && $e.value ? ft() : r === "z" && a ? X.zebra = !X.zebra : r === "s" && a ? X.scopes = yt(ht, X.scopes) : r === "g" && i && Q.value ? X.grid = yt(vt, X.grid) : r === "p" && a ? X.probe = !X.probe : r === "l" && a ? X.loupe = !X.loupe : r === "r" && a ? Object.assign(X, Se(), {
				loupeSize: X.loupeSize,
				loupeZoom: X.loupeZoom
			}) : s = !1), s && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function $(e) {
			return ue(e, 192) || "";
		}
		return (e, n) => {
			let m = s("MButton");
			return g(), i(te, { to: "body" }, [D(W).open ? (g(), C("div", {
				key: 0,
				ref_key: "overlay",
				ref: t,
				class: T(["mjr-assets-manager mjr-studio", {
					"is-inspector-closed": !v.value,
					"is-inspector-expanded": v.value && j.value
				}]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": D(z)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				a("header", tn, [
					a("div", nn, [
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.prev", "Previous (←)"),
							disabled: Y.value < 2,
							onClick: n[0] ||= (e) => D(Ne)(-1)
						}, {
							default: f(() => [...n[14] ||= [a("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						a("span", rn, b(D(W).index + 1) + " / " + b(Y.value), 1),
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.next", "Next (→)"),
							disabled: Y.value < 2,
							onClick: n[1] ||= (e) => D(Ne)(1)
						}, {
							default: f(() => [...n[15] ||= [a("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					a("div", an, [a("span", {
						class: "mjr-studio__filename",
						title: K.value?.filepath || K.value?.filename
					}, b(K.value?.filename), 9, on), a("span", sn, b(ze.value), 1)]),
					a("div", cn, [
						q.value === "image" ? (g(), C(r, { key: 0 }, [
							a("span", {
								class: "mjr-studio-chip",
								title: D(z)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, b(Math.round(Ee.value * 100)) + "%", 9, ln),
							l(m, {
								type: "button",
								class: "mjr-studio-btn",
								title: D(z)("viewer.studio.fit", "Fit"),
								onClick: n[2] ||= (e) => o.value?.fit()
							}, {
								default: f(() => [...n[16] ||= [a("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							l(m, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: D(z)("viewer.studio.actualSize", "Actual size"),
								onClick: n[3] ||= (e) => o.value?.actualSize()
							}, {
								default: f(() => [...n[17] ||= [S("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							l(m, {
								type: "button",
								class: T(["mjr-studio-btn", { "is-on": we.value }]),
								title: D(z)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: n[4] ||= (e) => we.value = !we.value
							}, {
								default: f(() => [...n[18] ||= [a("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : u("", !0),
						Ze.value ? (g(), i(m, {
							key: 1,
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": $e.value }]),
							title: D(z)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: pt
						}, {
							default: f(() => [...n[19] ||= [a("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : u("", !0),
						l(m, {
							type: "button",
							class: "mjr-studio-btn mjr-open-workflow-btn",
							disabled: !K.value || wt.value,
							"aria-busy": wt.value,
							title: D(z)("tooltip.openAssetWorkflow", "Open this media's saved workflow or execution settings in a new ComfyUI tab"),
							onClick: Tt
						}, {
							default: f(() => [...n[20] ||= [a("i", {
								class: "pi pi-sitemap",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, [
							"disabled",
							"aria-busy",
							"title"
						]),
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.download", "Download"),
							onClick: Et
						}, {
							default: f(() => [...n[21] ||= [a("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(m, {
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": v.value }]),
							title: D(z)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: n[5] ||= (e) => v.value = !v.value
						}, {
							default: f(() => [...n[22] ||= [a("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						v.value ? (g(), i(m, {
							key: 2,
							type: "button",
							class: "mjr-studio-btn mjr-studio__resize-inspector",
							title: ye.value,
							"aria-label": ye.value,
							"aria-keyshortcuts": "Shift+Tab",
							onClick: be
						}, {
							default: f(() => [a("i", {
								class: T(["pi", j.value ? "pi-angle-double-right" : "pi-angle-double-left"]),
								"aria-hidden": "true"
							}, null, 2)]),
							_: 1
						}, 8, ["title", "aria-label"])) : u("", !0),
						l(m, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(z)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: Ct
						}, {
							default: f(() => [...n[23] ||= [a("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(m, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: D(z)("viewer.studio.close", "Close (Esc)"),
							onClick: xt
						}, {
							default: f(() => [...n[24] ||= [a("i", {
								class: "pi pi-times",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"])
					])
				]),
				a("main", {
					class: "mjr-studio__body",
					style: x(O.value ? { "--mjr-inspector-width": O.value + "px" } : {})
				}, [a("section", { class: T(["mjr-studio__stage", { "has-rail": Q.value }]) }, [
					rt.value ? (g(), i(et, {
						key: 0,
						"filter-id": Ke,
						channel: D(X).channel,
						exposure: D(X).exposure,
						gamma: D(X).gamma,
						"subtract-src": nt.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : u("", !0),
					q.value === "image" ? (g(), i(gt, {
						ref_key: "imageStage",
						ref: o,
						key: `img:${J.value}`,
						wipe: D(X).wipe,
						"onUpdate:wipe": n[6] ||= (e) => D(X).wipe = e,
						src: J.value,
						alt: G.value?.filename,
						checker: we.value,
						"media-filter": rt.value,
						"compare-src": tt.value,
						compare: D(X).compare,
						class: T({ "is-probing": D(X).probe || D(X).loupe }),
						onZoom: n[7] ||= (e) => Ee.value = e,
						onLoaded: ct,
						onDismiss: xt
					}, {
						overlay: f(({ width: e, height: t }) => [D(X).zebra ? (g(), i($t, {
							key: 0,
							"get-source": at,
							threshold: D(X).zebraThreshold,
							tick: qe.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(ot, {
							width: e,
							height: t,
							grid: D(X).grid,
							aspect: D(X).aspect,
							"mask-opacity": D(X).maskOpacity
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
					])) : q.value === "video" || q.value === "audio" ? (g(), i(Ce, {
						ref_key: "player",
						ref: d,
						key: `media:${J.value}`,
						wipe: D(X).wipe,
						"onUpdate:wipe": n[8] ||= (e) => D(X).wipe = e,
						src: J.value,
						kind: q.value,
						fps: Be.value,
						"frame-count": Ve.value,
						filename: G.value?.filename,
						"media-filter": rt.value,
						"compare-src": tt.value,
						compare: D(X).compare,
						class: T({ "is-probing": D(X).probe || D(X).loupe }),
						"light-dismiss": "",
						onDismiss: xt
					}, {
						overlay: f(({ width: e, height: t }) => [D(X).zebra ? (g(), i($t, {
							key: 0,
							"get-source": at,
							threshold: D(X).zebraThreshold,
							tick: qe.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(ot, {
							width: e,
							height: t,
							grid: D(X).grid,
							aspect: D(X).aspect,
							"mask-opacity": D(X).maskOpacity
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
					])) : q.value === "model3d" ? (g(), i(_t, {
						key: `3d:${J.value}`,
						asset: G.value,
						src: J.value
					}, null, 8, ["asset", "src"])) : (g(), C("div", un, [n[25] ||= a("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), a("span", null, b(D(z)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Q.value ? (g(), i(Qt, {
						key: 5,
						ref_key: "toolRail",
						ref: h,
						tools: D(X),
						"onUpdate:tools": n[9] ||= (e) => k(X) ? X.value = e : X = e,
						"is-video": q.value === "video",
						"can-analyse": Q.value,
						"can-compare": Ze.value,
						"compare-name": Qe.value?.filename,
						onCycleB: ut,
						onPinB: dt,
						onSwap: ft,
						onCopy: mt
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : u("", !0),
					Q.value && D(X).scopes !== "off" ? (g(), i(Ot, {
						key: 6,
						"get-source": at,
						mode: D(X).scopes,
						tick: qe.value
					}, null, 8, ["mode", "tick"])) : u("", !0),
					Q.value && (D(X).probe || D(X).loupe) ? (g(), i(St, {
						key: 7,
						"get-source": at,
						"get-box": st,
						probe: D(X).probe,
						loupe: D(X).loupe,
						"loupe-size": D(X).loupeSize,
						"loupe-zoom": D(X).loupeZoom,
						"media-filter": nt.value ? "" : rt.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : u("", !0)
				], 2), v.value && K.value ? (g(), C("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: n[13] ||= p(() => {}, ["stop"])
				}, [
					a("div", {
						ref_key: "inspectorDivider",
						ref: N,
						class: "mjr-studio__divider",
						role: "separator",
						"aria-orientation": "vertical",
						"aria-valuemin": Sn,
						"aria-label": D(z)("viewer.studio.resizeInfo", "Resize Generation info"),
						title: D(z)("viewer.studio.dragInfo", "Drag to resize · Double-click to reset"),
						tabindex: "0",
						onPointerdown: fe,
						onPointermove: pe,
						onLostpointercapture: ge,
						onDblclick: _e
					}, null, 40, dn),
					a("div", fn, [a("div", pn, [a("span", mn, b(D(z)("sidebar.rating", "Rating")), 1), (g(), i(Ie, {
						key: `r:${K.value.id}`,
						asset: K.value,
						"model-value": He.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (g(), i(Re, {
						key: `t:${K.value.id}`,
						asset: K.value,
						"model-value": Ue.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					a("nav", hn, [
						l(m, {
							type: "button",
							role: "tab",
							class: T({ "is-active": B.value === "generation" }),
							onClick: n[10] ||= (e) => B.value = "generation"
						}, {
							default: f(() => [S(b(D(z)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(m, {
							type: "button",
							role: "tab",
							class: T({ "is-active": B.value === "workflow" }),
							onClick: n[11] ||= (e) => B.value = "workflow"
						}, {
							default: f(() => [S(b(D(z)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(m, {
							type: "button",
							role: "tab",
							class: T({ "is-active": B.value === "file" }),
							onClick: n[12] ||= (e) => B.value = "file"
						}, {
							default: f(() => [S(b(D(z)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					a("div", gn, [B.value === "generation" ? (g(), i(Fe, {
						key: `g:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : B.value === "workflow" ? (g(), i(Le, {
						key: `w:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : (g(), i(Pe, {
						key: `f:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"]))])
				], 32)) : u("", !0)], 4),
				Y.value > 1 ? (g(), C("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": D(z)("viewer.studio.filmstrip", "Filmstrip")
				}, [(g(!0), C(r, null, c(Ge.value, (e) => (g(), i(m, {
					key: `${e.index}:${e.asset?.id ?? e.asset?.filename}`,
					type: "button",
					role: "option",
					class: T(["mjr-studio__thumb", { "is-current": e.index === D(W).index }]),
					"aria-selected": e.index === D(W).index,
					title: e.asset?.filename,
					onClick: (t) => D(je)(e.index)
				}, {
					default: f(() => [$(e.asset) ? (g(), C("img", {
						key: 0,
						src: $(e.asset),
						alt: "",
						loading: "lazy",
						draggable: "false"
					}, null, 8, vn)) : (g(), C("i", yn)), D(V)(e.asset) === "video" ? (g(), C("i", bn)) : u("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, _n)) : u("", !0)
			], 10, en)) : u("", !0)]);
		};
	}
}), wn = /* @__PURE__ */ d({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function i(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			if (!n.length) return;
			let r = Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), i = String(t?.mode || "").trim().toLowerCase();
			G(n, r, i) && (t.handled = !0);
		}
		return o(() => {
			try {
				I();
			} catch (e) {
				console.debug?.(e);
			}
			try {
				window.addEventListener(N.OPEN_VIEWER, i);
			} catch (e) {
				console.debug?.(e);
			}
			n("ready");
		}), h(() => {
			try {
				window.removeEventListener(N.OPEN_VIEWER, i);
			} catch (e) {
				console.debug?.(e);
			}
			try {
				ne();
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, t) => (g(), C(r, null, [l(Cn), l(K)], 64));
	}
});
export { wn as default };
