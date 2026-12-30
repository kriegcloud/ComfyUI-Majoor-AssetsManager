import { $ as e, A as t, B as n, C as r, D as i, E as a, H as o, J as s, K as c, M as l, O as u, P as d, Q as f, S as p, T as m, U as h, V as ee, W as g, X as _, Y as v, b as y, gt as b, ht as x, j as S, k as C, lt as w, mt as T, ot as E, pt as D, q as O, rt as k, st as A, w as te, z as j } from "./mjr-primevue-DsQqTbK4.mjs";
import { i as M, r as N, t as P } from "./events-1iwo5blr.mjs";
import { a as F, i as I, m as ne, r as L, s as R } from "./floatingViewerManager-6Ib23qUF.mjs";
import { P as re, Wt as z, d as ie, gr as ae, in as B, l as oe, o as se, un as ce, w as le, yn as ue } from "./client-C2-JSb3c.mjs";
import { G as de, J as V, K as fe, W as pe, a as me, d as he, f as ge, i as _e, n as ve, p as ye, q as be, r as xe, t as Se } from "./TagsEditor-Bt6LYNup.mjs";
import { C as Ce, _ as we, a as Te, b as Ee, c as De, d as Oe, f as ke, g as Ae, h as je, i as Me, l as Ne, m as Pe, n as Fe, o as Ie, p as H, r as Le, s as Re, t as ze, u as Be, v as U, x as Ve, y as He } from "./genInfo-CqFFvlew.mjs";
import { w as Ue } from "./minimap-CflDeOdX.mjs";
// ui/vue/components/viewer/FloatingViewerHost.vue
var W = /* @__PURE__ */ d({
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
}), G = null, K = null;
function q(e, t, n) {
	let r = e || document.createElement("canvas");
	return r.width !== t && (r.width = t), r.height !== n && (r.height = n), {
		c: r,
		ctx: r.getContext("2d", { willReadFrequently: !0 })
	};
}
function J(e) {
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
function Y(e) {
	return e ? e instanceof HTMLVideoElement ? e.readyState >= 2 && e.videoWidth > 0 : e instanceof HTMLImageElement ? e.complete && e.naturalWidth > 0 : e.width > 0 : !1;
}
function We(e, t = 256) {
	if (!Y(e)) return null;
	let { w: n, h: r } = J(e), i = Ve(n, r, t);
	if (!i.w || !i.h) return null;
	try {
		let { c: t, ctx: n } = q(G, i.w, i.h);
		return G = t, n ? (n.clearRect(0, 0, i.w, i.h), n.drawImage(e, 0, 0, i.w, i.h), {
			data: n.getImageData(0, 0, i.w, i.h).data,
			width: i.w,
			height: i.h
		}) : null;
	} catch {
		return null;
	}
}
function Ge(e, t, n) {
	if (!Y(e)) return null;
	let { w: r, h: i } = J(e), a = Math.floor(t), o = Math.floor(n);
	if (a < 0 || o < 0 || a >= r || o >= i) return null;
	try {
		let { c: t, ctx: n } = q(K, 1, 1);
		if (K = t, !n) return null;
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
function Ke(e, t, n, r, i) {
	if (!Y(t)) return !1;
	let a = e.getContext("2d");
	if (!a) return !1;
	let o = e.width / Math.max(1, i);
	try {
		return a.imageSmoothingEnabled = !1, a.fillStyle = "#111", a.fillRect(0, 0, e.width, e.height), a.drawImage(t, Math.floor(n - o / 2), Math.floor(r - o / 2), Math.ceil(o), Math.ceil(o), 0, 0, e.width, e.height), !0;
	} catch {
		return !1;
	}
}
async function qe(e) {
	if (!Y(e)) return null;
	let { w: t, h: n } = J(e), r = document.createElement("canvas");
	r.width = t, r.height = n;
	try {
		return r.getContext("2d")?.drawImage(e, 0, 0), await new Promise((e) => r.toBlob(e, "image/png"));
	} catch {
		return null;
	}
}
// ui/vue/components/viewer/studio/StudioFxDefs.vue?vue&type=script&setup=true&lang.ts
var Je = {
	class: "mjr-studio-fx-defs",
	width: "0",
	height: "0",
	"aria-hidden": "true",
	focusable: "false"
}, Ye = ["id"], Xe = ["href"], Ze = ["in"], Qe = ["slope"], X = ["slope"], $e = ["slope"], Z = {
	in: "mjrExposed",
	result: "mjrGamma"
}, et = ["exponent"], tt = ["exponent"], nt = ["exponent"], Q = ["values"], rt = /* @__PURE__ */ d({
	__name: "StudioFxDefs",
	props: {
		filterId: {},
		channel: {},
		exposure: {},
		gamma: {},
		subtractSrc: {}
	},
	setup(e) {
		let n = e, i = m(() => Ne(n.channel)), o = m(() => je(n.exposure)), s = m(() => we(n.gamma));
		return (n, c) => (g(), C("svg", Je, [a("defs", null, [a("filter", {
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
			}, null, 8, Xe), c[0] ||= t("<feComponentTransfer in=\"mjrB\" result=\"mjrInvB\"><feFuncR type=\"table\" tableValues=\"1 0\"></feFuncR><feFuncG type=\"table\" tableValues=\"1 0\"></feFuncG><feFuncB type=\"table\" tableValues=\"1 0\"></feFuncB></feComponentTransfer><feComposite in=\"SourceGraphic\" in2=\"mjrInvB\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"-1\" result=\"mjrBase\"></feComposite>", 2)], 64)) : u("", !0),
			a("feComponentTransfer", {
				in: e.subtractSrc ? "mjrBase" : "SourceGraphic",
				result: "mjrExposed"
			}, [
				a("feFuncR", {
					type: "linear",
					slope: o.value
				}, null, 8, Qe),
				a("feFuncG", {
					type: "linear",
					slope: o.value
				}, null, 8, X),
				a("feFuncB", {
					type: "linear",
					slope: o.value
				}, null, 8, $e)
			], 8, Ze),
			a("feComponentTransfer", Z, [
				a("feFuncR", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, et),
				a("feFuncG", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, tt),
				a("feFuncB", {
					type: "gamma",
					amplitude: "1",
					exponent: s.value,
					offset: "0"
				}, null, 8, nt)
			]),
			i.value ? (g(), C("feColorMatrix", {
				key: 1,
				in: "mjrGamma",
				type: "matrix",
				values: i.value
			}, null, 8, Q)) : u("", !0)
		], 8, Ye)])]));
	}
}), it = ["viewBox"], at = ["d", "fill"], ot = [
	"x",
	"y",
	"width",
	"height"
], st = [
	"x1",
	"y1",
	"x2",
	"y2"
], ct = [
	"x",
	"y",
	"width",
	"height"
], lt = /* @__PURE__ */ d({
	__name: "StudioGuides",
	props: {
		width: {},
		height: {},
		grid: {},
		aspect: {},
		maskOpacity: {}
	},
	setup(e) {
		let t = e, n = m(() => U(t.width, t.height, t.grid)), i = m(() => De(t.width, t.height, t.aspect)), a = m(() => {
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
			}, null, 8, at)) : u("", !0),
			i.value ? (g(), C("rect", {
				key: 1,
				x: i.value.x,
				y: i.value.y,
				width: i.value.w,
				height: i.value.h,
				fill: "none",
				class: "mjr-studio-guides__mask-edge",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, ot)) : u("", !0),
			(g(!0), C(r, null, c(n.value.lines, (e, t) => (g(), C("line", {
				key: `l${t}`,
				x1: e.x1,
				y1: e.y1,
				x2: e.x2,
				y2: e.y2,
				class: "mjr-studio-guides__line",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, st))), 128)),
			(g(!0), C(r, null, c(n.value.rects, (e, t) => (g(), C("rect", {
				key: `r${t}`,
				x: e.x,
				y: e.y,
				width: e.w,
				height: e.h,
				fill: "none",
				class: "mjr-studio-guides__safe",
				"vector-effect": "non-scaling-stroke"
			}, null, 8, ct))), 128))
		], 8, it)) : u("", !0);
	}
}), ut = ["src", "alt"], dt = ["src"], ft = ["src"], pt = {
	key: 0,
	class: "mjr-studio-stage__ab"
}, mt = { class: "is-sep" }, ht = {
	key: 1,
	class: "mjr-studio-stage__error"
}, gt = .05, _t = 32, vt = 16, yt = /* @__PURE__ */ d({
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
		}), S = A(!0), w = A(!1), E = A(!1), D = A(!1), k = null, te = null, j = m(() => !!i.compareSrc && i.compare !== "off"), M = m(() => j.value && i.compare === "side"), N = m(() => j.value && (i.compare === "wipe" || i.compare === "wipeV")), P = m(() => j.value ? Be(i.compare) : null), F = m(() => j.value && i.compare !== "subtract");
		function I() {
			return M.value ? f.value.w * 2 + vt : f.value.w;
		}
		function ne() {
			let e = c.value?.getBoundingClientRect();
			return {
				w: e?.width || 0,
				h: e?.height || 0
			};
		}
		function L() {
			let { w: e, h: t } = ne();
			return !f.value.w || !f.value.h || !e || !t ? 1 : Math.min(e / I(), t / f.value.h);
		}
		function R() {
			S.value = !0, h.value = L(), v.value = {
				x: M.value ? -((f.value.w + vt) / 2) * h.value : 0,
				y: 0
			}, s("zoom", h.value);
		}
		function re(e, t) {
			let n = Math.max(gt, Math.min(_t, e)), { w: r, h: i } = ne(), a = t ? t.x - r / 2 : 0, o = t ? t.y - i / 2 : 0, c = n / h.value;
			v.value = {
				x: a - (a - v.value.x) * c,
				y: o - (o - v.value.y) * c
			}, h.value = n, S.value = !1, s("zoom", h.value);
		}
		function z(e) {
			re(h.value * e);
		}
		function ie() {
			re(1), v.value = {
				x: 0,
				y: 0
			};
		}
		function ae() {
			S.value ? ie() : R();
		}
		function B(e) {
			e.preventDefault();
			let t = c.value?.getBoundingClientRect(), n = Math.exp(-e.deltaY * .0015);
			re(h.value * n, t ? {
				x: e.clientX - t.left,
				y: e.clientY - t.top
			} : void 0);
		}
		function oe(e) {
			e.button === 0 && (k = {
				x: e.clientX,
				y: e.clientY,
				ox: v.value.x,
				oy: v.value.y,
				id: e.pointerId,
				t: Date.now()
			}, E.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId));
		}
		function se(e) {
			k && (v.value = {
				x: k.ox + e.clientX - k.x,
				y: k.oy + e.clientY - k.y
			}, Math.abs(e.clientX - k.x) + Math.abs(e.clientY - k.y) > 2 && (S.value = !1));
		}
		function ce(e) {
			let t = k;
			t && e.currentTarget?.releasePointerCapture?.(t.id), k = null, E.value = !1, t && e.type === "pointerup" && e.button === 0 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 6 && Date.now() - t.t <= 600 && document.elementFromPoint(e.clientX, e.clientY) === c.value && s("dismiss");
		}
		function le(e) {
			let t = l.value?.getBoundingClientRect();
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = i.compare === "wipeV" ? (e.clientY - t.top) / t.height : (e.clientX - t.left) / t.width;
			s("update:wipe", Math.round(Math.max(0, Math.min(1, n)) * 1e3) / 10);
		}
		function ue(e) {
			D.value = !0, e.currentTarget?.setPointerCapture?.(e.pointerId), le(e);
		}
		function de(e) {
			D.value && le(e);
		}
		function V() {
			D.value = !1;
		}
		function fe(e) {
			let t = e.target;
			f.value = {
				w: t.naturalWidth,
				h: t.naturalHeight
			}, w.value = !1, s("loaded", {
				width: t.naturalWidth,
				height: t.naturalHeight
			}), R();
		}
		let pe = m(() => ({
			width: `${f.value.w}px`,
			height: `${f.value.h}px`,
			transform: `translate(-50%, -50%) translate(${v.value.x}px, ${v.value.y}px) scale(${h.value})`,
			imageRendering: h.value >= 2 ? "pixelated" : "auto",
			"--mjr-inv-scale": String(1 / (h.value || 1))
		})), me = m(() => i.mediaFilter ? { filter: i.mediaFilter } : {}), he = m(() => {
			if (P.value) return { mixBlendMode: P.value };
			if (N.value) {
				let e = Math.max(0, Math.min(100, i.wipe));
				return { clipPath: i.compare === "wipeV" ? `inset(${e}% 0 0 0)` : `inset(0 0 0 ${e}%)` };
			}
			return {};
		}), ge = m(() => i.compare === "wipeV" ? { top: `${i.wipe}%` } : { left: `${i.wipe}%` });
		return _(() => i.src, () => {
			f.value = {
				w: 0,
				h: 0
			}, w.value = !1;
		}), _(M, () => {
			S.value && R();
		}), o(() => {
			try {
				te = new ResizeObserver(() => {
					S.value && R();
				}), c.value && te.observe(c.value);
			} catch (e) {
				console.debug?.(e);
			}
		}), ee(() => te?.disconnect()), n({
			zoomBy: z,
			fit: R,
			actualSize: ie,
			toggleFitActual: ae,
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
			onWheel: B,
			onPointerdown: oe,
			onPointermove: se,
			onPointerup: ce,
			onPointercancel: ce,
			onDblclick: ae
		}, [
			e(a("div", {
				class: "mjr-studio-stage__box",
				style: x(pe.value)
			}, [
				a("div", {
					ref_key: "box",
					ref: l,
					class: "mjr-studio-stage__layers",
					style: x(me.value)
				}, [(g(), C("img", {
					ref_key: "img",
					ref: d,
					key: t.src,
					class: "mjr-studio-stage__img",
					src: t.src,
					alt: t.alt,
					draggable: "false",
					onLoad: fe,
					onError: r[0] ||= (e) => w.value = !0
				}, null, 40, ut)), F.value && !M.value ? (g(), C("img", {
					key: `b:${t.compareSrc}`,
					class: "mjr-studio-stage__img is-b",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false",
					style: x(he.value)
				}, null, 12, dt)) : u("", !0)], 4),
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
					style: x(ge.value),
					onPointerdown: p(ue, ["stop"]),
					onPointermove: de,
					onPointerup: V,
					onPointercancel: V,
					onDblclick: r[1] ||= p((e) => s("update:wipe", 50), ["stop"])
				}, [...r[2] ||= [a("span", { class: "mjr-studio-stage__divider-grip" }, null, -1)]], 38)) : u("", !0),
				F.value && M.value ? (g(), C("div", {
					key: 1,
					class: "mjr-studio-stage__side",
					style: x({
						left: `calc(100% + ${vt}px)`,
						filter: t.mediaFilter || void 0
					})
				}, [(g(), C("img", {
					key: `side:${t.compareSrc}`,
					class: "mjr-studio-stage__img",
					src: t.compareSrc || "",
					alt: "",
					draggable: "false"
				}, null, 8, ft))], 4)) : u("", !0)
			], 4), [[y, !w.value]]),
			j.value ? (g(), C("div", pt, [
				r[3] ||= a("span", null, "A", -1),
				a("span", mt, b(t.compare === "wipeV" ? "/" : "|"), 1),
				r[4] ||= a("span", null, "B", -1)
			])) : u("", !0),
			w.value ? (g(), C("div", ht, [r[5] ||= a("i", {
				class: "pi pi-image",
				"aria-hidden": "true"
			}, null, -1), a("span", null, b(t.alt), 1)])) : u("", !0)
		], 34));
	}
}), bt = /* @__PURE__ */ d({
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
				r = Ce(t.asset, t.src, {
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
}), xt = {
	key: 0,
	class: "mjr-studio-probe",
	"aria-hidden": "true"
}, St = ["width", "height"], Ct = { class: "is-dim" }, wt = { class: "is-dim" }, Tt = /* @__PURE__ */ d({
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
			let { w: u, h: d } = J(o), f = (e.clientX - l.left) / l.width * u, p = (e.clientY - l.top) / l.height * d;
			if (r.value = {
				x: e.clientX,
				y: e.clientY
			}, t.loupe && n.value && Ke(n.value, o, f, p, t.loupeZoom), t.probe) {
				let e = Ge(o, f, p);
				i.value = e ? {
					x: Math.floor(f),
					y: Math.floor(p),
					...Ae(e[0], e[1], e[2], e[3])
				} : null;
			}
		}
		function d(e) {
			c = e, s ||= requestAnimationFrame(l);
		}
		return o(() => window.addEventListener("pointermove", d, { passive: !0 })), ee(() => {
			window.removeEventListener("pointermove", d), s && cancelAnimationFrame(s);
		}), (t, o) => r.value ? (g(), C("div", xt, [e.loupe ? (g(), C("div", {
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
		}, null, 12, St), o[0] ||= a("span", { class: "mjr-studio-probe__cross" }, null, -1)], 4)) : u("", !0), e.probe && i.value ? (g(), C("div", {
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
			a("span", Ct, b(i.value.rgb), 1),
			a("span", wt, "L " + b(i.value.luma) + " · " + b(i.value.x) + "," + b(i.value.y), 1)
		], 4)) : u("", !0)])) : u("", !0);
	}
}), Et = {
	class: "mjr-studio-scopes",
	"aria-label": "Scopes"
}, Dt = {
	key: 0,
	class: "mjr-studio-scopes__panel"
}, Ot = { class: "mjr-studio-scopes__label" }, kt = {
	key: 1,
	class: "mjr-studio-scopes__panel"
}, At = { class: "mjr-studio-scopes__label" }, jt = /* @__PURE__ */ d({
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
			let i = Oe(e);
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
			let o = ke(e, t, n, 256), s = a.createImageData(o.columns, 256);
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
			let e = We(t.getSource(), 256);
			e && ((t.mode === "hist" || t.mode === "both") && i(e.data), (t.mode === "wave" || t.mode === "both") && s(e.data, e.width, e.height));
		}
		return _(() => [t.tick, t.mode], () => requestAnimationFrame(c)), o(c), (t, i) => (g(), C("div", Et, [e.mode === "hist" || e.mode === "both" ? (g(), C("div", Dt, [a("span", Ot, b(D(B)("viewer.studio.histogram", "Histogram")), 1), a("canvas", {
			ref_key: "hist",
			ref: n,
			width: "256",
			height: "110"
		}, null, 512)])) : u("", !0), e.mode === "wave" || e.mode === "both" ? (g(), C("div", kt, [a("span", At, b(D(B)("viewer.studio.waveform", "Waveform")), 1), a("canvas", {
			ref_key: "wave",
			ref: r,
			width: "256",
			height: "256",
			class: "is-wave"
		}, null, 512)])) : u("", !0)]));
	}
}), Mt = ["title"], Nt = { class: "mjr-studio-slider__head" }, Pt = { class: "mjr-studio-slider__value" }, Ft = [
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
		}, [a("div", Nt, [a("span", null, b(e.label), 1), a("span", Pt, b(s.value), 1)]), a("div", {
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
		}, null, 4)], 40, Ft)], 40, Mt));
	}
}), It = ["aria-label"], Lt = {
	key: 0,
	class: "mjr-studio-rail__tag"
}, Rt = { class: "mjr-studio-rail__title" }, zt = { class: "mjr-studio-seg" }, Bt = { class: "mjr-studio-rail__title" }, Vt = { class: "mjr-studio-rail__title" }, Ht = { class: "mjr-studio-seg" }, Ut = { class: "mjr-studio-rail__title" }, Wt = { class: "mjr-studio-seg is-wrap" }, Gt = { class: "mjr-studio-rail__title" }, Kt = { class: "mjr-studio-seg is-wrap" }, qt = { class: "mjr-studio-rail__title" }, Jt = { class: "mjr-studio-seg is-wrap" }, Yt = { class: "mjr-studio-rail__title" }, Xt = { class: "mjr-studio-rail__title" }, Zt = { class: "mjr-studio-seg is-wrap" }, Qt = { class: "mjr-studio-rail__b" }, $t = ["title"], en = { class: "mjr-studio-seg" }, tn = /* @__PURE__ */ d({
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
		], M = m(() => Re.filter((e) => !(h.isVideo && e.imageOnly))), N = m(() => Math.abs(d.value.exposure) > .001 || Math.abs(d.value.gamma - 1) > .001);
		function P(e, t) {
			if (y.value === e) {
				y.value = null;
				return;
			}
			let n = t.currentTarget, r = E.value?.getBoundingClientRect().top ?? 0;
			w.value = Math.max(0, (n?.getBoundingClientRect().top ?? r) - r), y.value = e;
		}
		function F() {
			let e = Pe();
			d.value.exposure = e.exposure, d.value.gamma = e.gamma;
		}
		function I() {
			let e = Pe();
			Object.assign(d.value, {
				...e,
				loupeSize: d.value.loupeSize,
				loupeZoom: d.value.loupeZoom
			}), y.value = null;
		}
		function ne(e) {
			d.value.compare = d.value.compare === e ? "off" : e;
		}
		function L(e) {
			y.value && (E.value?.contains(e.target) || (y.value = null));
		}
		o(() => {
			document.addEventListener("pointerdown", L, !0);
		}), ee(() => {
			document.removeEventListener("pointerdown", L, !0);
		});
		let R = (e) => `${e > 0 ? "+" : ""}${e.toFixed(2)} EV`, re = (e) => e.toFixed(2), z = (e) => `${Math.round(e * 100)}%`, ie = (e) => `${e}×`, ae = (e) => `${e}px`;
		function oe() {
			return y.value ? (y.value = null, !0) : !1;
		}
		return t({ closePanel: oe }), (t, n) => {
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
				"aria-label": D(B)("viewer.studio.tools", "Review tools")
			}, [
				e.canAnalyse ? (g(), C(r, { key: 0 }, [
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": d.value.channel !== "rgb",
							"is-open": y.value === "channels"
						}]),
						title: D(B)("viewer.studio.channels", "Channels"),
						onClick: n[0] ||= (e) => P("channels", e)
					}, {
						default: f(() => [n[27] ||= a("i", {
							class: "pi pi-palette",
							"aria-hidden": "true"
						}, null, -1), d.value.channel === "rgb" ? u("", !0) : (g(), C("span", Lt, b(d.value.channel.toUpperCase()), 1))]),
						_: 1
					}, 8, ["class", "title"]),
					l(o, {
						type: "button",
						class: T(["mjr-studio-rail__btn", {
							"is-on": N.value,
							"is-open": y.value === "exposure"
						}]),
						title: D(B)("viewer.studio.exposure", "Exposure / gamma"),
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
						title: D(B)("viewer.studio.zebra", "Zebra highlights (Z)"),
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
						title: D(B)("viewer.studio.scopes", "Scopes (S)"),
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
					title: D(B)("viewer.studio.grid", "Guides (G)"),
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
					title: D(B)("viewer.studio.aspect", "Aspect ratio mask"),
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
						title: D(B)("viewer.studio.probe", "Pixel probe (P)"),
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
						title: D(B)("viewer.studio.loupe", "Loupe (L) - right-click for settings"),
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
					title: D(B)("viewer.studio.compareTool", "Compare A/B (C)"),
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
					title: D(B)("viewer.studio.copy", "Copy image / frame to clipboard"),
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
					title: D(B)("viewer.studio.resetTools", "Reset all tools (R)"),
					onClick: I
				}, {
					default: f(() => [...n[40] ||= [a("i", {
						class: "pi pi-refresh",
						"aria-hidden": "true"
					}, null, -1)]]),
					_: 1
				}, 8, ["title"])
			], 8, It), y.value ? (g(), C("div", {
				key: 0,
				class: "mjr-studio-rail__panel",
				style: x({ top: `${w.value}px` }),
				role: "dialog"
			}, [y.value === "channels" ? (g(), C(r, { key: 0 }, [a("div", Rt, b(D(B)("viewer.studio.channels", "Channels")), 1), a("div", zt, [(g(), C(r, null, c(O, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.channel === e.value }),
				onClick: (t) => d.value.channel = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "exposure" ? (g(), C(r, { key: 1 }, [
				a("div", Bt, b(D(B)("viewer.studio.exposure", "Exposure / gamma")), 1),
				l($, {
					modelValue: d.value.exposure,
					"onUpdate:modelValue": n[11] ||= (e) => d.value.exposure = e,
					label: D(B)("viewer.studio.ev", "Exposure"),
					min: -5,
					max: 5,
					step: .05,
					"default-value": 0,
					format: R
				}, null, 8, ["modelValue", "label"]),
				l($, {
					modelValue: d.value.gamma,
					"onUpdate:modelValue": n[12] ||= (e) => d.value.gamma = e,
					label: D(B)("viewer.studio.gamma", "Gamma"),
					min: .1,
					max: 3,
					step: .01,
					"default-value": 1,
					format: re
				}, null, 8, ["modelValue", "label"]),
				l(o, {
					type: "button",
					class: "mjr-studio-btn is-text",
					onClick: F
				}, {
					default: f(() => [S(b(D(B)("viewer.studio.reset", "Reset")), 1)]),
					_: 1
				})
			], 64)) : y.value === "zebra" ? (g(), C(r, { key: 2 }, [
				a("div", Vt, b(D(B)("viewer.studio.zebra", "Zebra highlights (Z)")), 1),
				a("div", Ht, [l(o, {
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
					label: D(B)("viewer.studio.threshold", "Threshold"),
					min: .5,
					max: 1,
					step: .01,
					"default-value": .95,
					format: z
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "scopes" ? (g(), C(r, { key: 3 }, [a("div", Ut, b(D(B)("viewer.studio.scopes", "Scopes (S)")), 1), a("div", Wt, [(g(), C(r, null, c(k, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.scopes === e.value }),
				onClick: (t) => d.value.scopes = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "grid" ? (g(), C(r, { key: 4 }, [a("div", Gt, b(D(B)("viewer.studio.grid", "Guides (G)")), 1), a("div", Kt, [(g(), C(r, null, c(te, (e) => l(o, {
				key: e.value,
				type: "button",
				class: T({ "is-on": d.value.grid === e.value }),
				onClick: (t) => d.value.grid = e.value
			}, {
				default: f(() => [S(b(e.label), 1)]),
				_: 2
			}, 1032, ["class", "onClick"])), 64))])], 64)) : y.value === "aspect" ? (g(), C(r, { key: 5 }, [
				a("div", qt, b(D(B)("viewer.studio.aspect", "Aspect ratio mask")), 1),
				a("div", Jt, [(g(), C(r, null, c(j, (e) => l(o, {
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
					label: D(B)("viewer.studio.opacity", "Opacity"),
					min: 0,
					max: 1,
					step: .05,
					"default-value": .65,
					format: z
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "loupe" ? (g(), C(r, { key: 6 }, [
				a("div", Yt, b(D(B)("viewer.studio.loupeTitle", "Loupe")), 1),
				l($, {
					modelValue: d.value.loupeZoom,
					"onUpdate:modelValue": n[17] ||= (e) => d.value.loupeZoom = e,
					label: D(B)("viewer.studio.magnification", "Magnification"),
					min: 2,
					max: 32,
					step: 1,
					"default-value": 8,
					format: ie
				}, null, 8, ["modelValue", "label"]),
				l($, {
					modelValue: d.value.loupeSize,
					"onUpdate:modelValue": n[18] ||= (e) => d.value.loupeSize = e,
					label: D(B)("viewer.studio.size", "Size"),
					min: 80,
					max: 320,
					step: 10,
					"default-value": 140,
					format: ae
				}, null, 8, ["modelValue", "label"])
			], 64)) : y.value === "compare" ? (g(), C(r, { key: 7 }, [
				a("div", Xt, b(D(B)("viewer.studio.compareTool", "Compare A/B (C)")), 1),
				a("div", Zt, [(g(!0), C(r, null, c(M.value, (e) => (g(), i(o, {
					key: e.value,
					type: "button",
					class: T({ "is-on": d.value.compare === e.value }),
					onClick: (t) => ne(e.value)
				}, {
					default: f(() => [S(b(e.label), 1)]),
					_: 2
				}, 1032, ["class", "onClick"]))), 128))]),
				a("div", Qt, [
					n[46] ||= a("span", { class: "mjr-studio-rail__b-label" }, "B", -1),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(B)("viewer.studio.prevB", "Previous B"),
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
					}, b(e.compareName || "—"), 9, $t),
					l(o, {
						type: "button",
						class: "mjr-studio-btn",
						title: D(B)("viewer.studio.nextB", "Next B"),
						onClick: n[20] ||= (e) => _("cycle-b", 1)
					}, {
						default: f(() => [...n[45] ||= [a("i", {
							class: "pi pi-chevron-right",
							"aria-hidden": "true"
						}, null, -1)]]),
						_: 1
					}, 8, ["title"])
				]),
				a("div", en, [l(o, {
					type: "button",
					title: D(B)("viewer.studio.pinB", "Use the current asset as B (B)"),
					onClick: n[21] ||= (e) => _("pin-b")
				}, {
					default: f(() => [n[47] ||= a("i", {
						class: "pi pi-bookmark",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(B)("viewer.studio.pinBShort", "Set B")), 1)]),
					_: 1
				}, 8, ["title"]), l(o, {
					type: "button",
					title: D(B)("viewer.studio.swap", "Swap A and B (X)"),
					onClick: n[22] ||= (e) => _("swap")
				}, {
					default: f(() => [n[48] ||= a("i", {
						class: "pi pi-arrow-right-arrow-left",
						"aria-hidden": "true"
					}, null, -1), S(" " + b(D(B)("viewer.studio.swapShort", "Swap")), 1)]),
					_: 1
				}, 8, ["title"])]),
				d.value.compare === "wipe" || d.value.compare === "wipeV" ? (g(), i($, {
					key: 0,
					modelValue: d.value.wipe,
					"onUpdate:modelValue": n[23] ||= (e) => d.value.wipe = e,
					label: D(B)("viewer.studio.wipe", "Wipe"),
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
}), nn = /* @__PURE__ */ d({
	__name: "StudioZebra",
	props: {
		getSource: { type: Function },
		threshold: {},
		tick: {}
	},
	setup(e) {
		let t = e, n = A(null), r = 0;
		function i() {
			let e = n.value, i = We(t.getSource(), 480);
			if (!e || !i) return;
			e.width = i.width, e.height = i.height, r = (r + 1) % 8;
			let a = H(i.data, i.width, i.height, t.threshold, r);
			e.getContext("2d")?.putImageData(new ImageData(a, i.width, i.height), 0, 0);
		}
		return _(() => [t.tick, t.threshold], i), o(i), (e, t) => (g(), C("canvas", {
			ref_key: "canvas",
			ref: n,
			class: "mjr-studio-zebra",
			"aria-hidden": "true"
		}, null, 512));
	}
}), rn = ["aria-label"], an = { class: "mjr-studio__header" }, on = { class: "mjr-studio__nav" }, sn = { class: "mjr-studio__counter" }, cn = { class: "mjr-studio__title" }, ln = ["title"], un = { class: "mjr-studio__summary" }, dn = { class: "mjr-studio__actions" }, fn = ["title"], pn = {
	key: 4,
	class: "mjr-studio__unsupported"
}, mn = ["aria-label", "title"], hn = { class: "mjr-studio__review" }, gn = { class: "mjr-studio__review-row" }, _n = { class: "mjr-studio__label" }, vn = {
	class: "mjr-studio__tabs",
	role: "tablist"
}, yn = { class: "mjr-studio__tab-body" }, bn = ["aria-label"], xn = {
	key: 0,
	alt: "",
	loading: "lazy",
	draggable: "false"
}, Sn = {
	key: 1,
	class: "pi pi-file",
	"aria-hidden": "true"
}, Cn = {
	key: 2,
	class: "pi pi-play mjr-studio__thumb-badge",
	"aria-hidden": "true"
}, wn = "mjr.studio.inspectorWidth", Tn = 380, En = /* @__PURE__ */ d({
	__name: "StudioViewer",
	setup(t) {
		let d = A(null), h = A(null), v = A(null), y = A(null), O = A(!0);
		function j() {
			try {
				let e = Number(localStorage.getItem(wn));
				return Number.isFinite(e) && e > Tn ? e : null;
			} catch {
				return null;
			}
		}
		let N = A(j()), F = A(N.value !== null && window.innerWidth > 900), I = A(null), L = null;
		_(I, (e, t, n) => {
			let r = e?.parentElement;
			if (!e || !r || typeof ResizeObserver > "u") return;
			let i = new ResizeObserver(() => {
				e.setAttribute("aria-valuenow", String(r.offsetWidth)), e.setAttribute("aria-valuemax", String(Math.floor(window.innerWidth * .7)));
			});
			i.observe(r), r.parentElement && i.observe(r.parentElement), n(() => {
				i.disconnect(), L = null;
			});
		});
		function fe() {
			try {
				N.value === null ? localStorage.removeItem(wn) : localStorage.setItem(wn, String(N.value));
			} catch {}
		}
		function Ce(e) {
			let t = Math.floor(window.innerWidth * .7), n = Math.max(Tn, Math.min(Math.round(e), t));
			F.value = n > Tn, N.value = F.value ? n : null;
		}
		function we(e) {
			let t = I.value;
			t?.parentElement && e.button === 0 && e.isPrimary && (t.setPointerCapture(e.pointerId), L = {
				id: e.pointerId,
				x: e.clientX,
				width: t.parentElement.offsetWidth
			});
		}
		function De(e) {
			L && L.id === e.pointerId && Ce(L.width + L.x - e.clientX);
		}
		function Oe(e) {
			L && L.id === e.pointerId && (L = null, fe());
		}
		function ke() {
			Ce(Tn), fe();
		}
		function Ae(e) {
			let t = I.value?.parentElement;
			if (t) {
				if (e.key === "Home") ke();
				else if (e.key === "ArrowLeft" || e.key === "ArrowRight") Ce(t.offsetWidth + (e.key === "ArrowLeft" ? 32 : -32)), fe();
				else return;
				e.preventDefault(), e.stopPropagation();
			}
		}
		let je = m(() => F.value ? B("viewer.studio.restoreInspector", "Restore Generation info (Shift+Tab)") : B("viewer.studio.expandInspector", "Expand Generation info (Shift+Tab)"));
		function Ne() {
			F.value = !O.value || !F.value, O.value = !0;
		}
		let H = A("generation"), Re = A(!1), Be = A(1), U = w(null), Ve = w(null), W = null, G = m(() => V.assets[V.index] ?? null), K = m(() => U.value ?? G.value), q = m(() => Ie(G.value)), J = he(() => G.value ? ce(G.value) : ""), Y = m(() => V.assets.length), We = m(() => Le(K.value)), Ge = m(() => Te(K.value, Ve.value)), Ke = m(() => Number(Ve.value?.frame_count) || null), Je = m(() => Number(K.value?.rating) || 0), Ye = m(() => Array.isArray(K.value?.tags) ? K.value.tags : []), Xe = A(0), Ze = () => {
			Xe.value = d.value?.clientWidth || window.innerWidth;
		};
		o(() => {
			Ze(), window.addEventListener("resize", Ze);
		}), ee(() => window.removeEventListener("resize", Ze));
		let Qe = m(() => {
			let e = Math.max(3, Math.ceil(Xe.value / 140) + 2), { start: t, end: n } = Me(Y.value, V.index, e);
			return V.assets.slice(t, n).map((e, n) => ({
				asset: e,
				index: t + n
			}));
		}), X = E(Pe()), $e = `mjr-studio-fx-${Math.random().toString(36).slice(2, 9)}`, Z = A(null), et = A(0), tt = null, nt = -1, Q = m(() => q.value === "image" || q.value === "video"), it = m(() => {
			if (!Q.value) return null;
			let e = Z.value, t = V.assets, n = V.index;
			return e != null && e !== n && t[e] && Ie(t[e]) === q.value ? e : Ee(t, n, 1, (e) => Ie(e) === q.value);
		}), at = m(() => it.value != null), ot = m(() => it.value == null ? null : V.assets[it.value]), st = m(() => X.compare !== "off" && !!ot.value), ct = he(() => st.value && ot.value ? ce(ot.value) : ""), ut = m(() => st.value && X.compare === "subtract" && q.value === "image" ? ct.value : null), dt = m(() => Q.value && (He(X) || ut.value) ? `url(#${$e})` : ""), ft = m(() => Q.value && (X.zebra || X.scopes !== "off"));
		function pt() {
			return q.value === "image" ? h.value?.getSource?.() ?? null : q.value === "video" ? v.value?.getSource?.() ?? null : null;
		}
		function mt() {
			return q.value === "image" ? h.value?.getBox?.() ?? null : q.value === "video" ? v.value?.getBox?.() ?? null : null;
		}
		function ht() {
			et.value += 1;
		}
		function gt() {
			tt && clearInterval(tt), tt = null;
		}
		_([
			ft,
			q,
			() => V.open
		], ([e, t, n]) => {
			gt(), e && n && t === "video" && (nt = -1, tt = setInterval(() => {
				let e = pt()?.currentTime ?? -1;
				e !== nt && (nt = e, ht());
			}, 120));
		}, { immediate: !0 }), _(ft, (e) => {
			e && n(ht);
		});
		function _t(e) {
			let t = it.value ?? V.index, n = Ee(V.assets, t, e, (e, t) => t !== V.index && Ie(e) === q.value);
			n != null && (Z.value = n);
		}
		function vt() {
			Z.value = V.index;
			let e = Ee(V.assets, V.index, 1, (e) => Ie(e) === q.value);
			e != null && de(e), X.compare === "off" && (X.compare = "wipe");
		}
		function xt() {
			let e = it.value;
			e != null && (Z.value = V.index, de(e));
		}
		function St() {
			at.value && (X.compare = X.compare === "off" ? "wipe" : "off");
		}
		async function Ct() {
			let e = await qe(pt()), t = window.ClipboardItem;
			if (!e || !t || !navigator.clipboard?.write) z(B("viewer.studio.copyFailed", "Could not copy this image"), "error");
			else try {
				await navigator.clipboard.write([new t({ "image/png": e })]), z(B("viewer.studio.copied", "Copied to clipboard"), "success");
			} catch (e) {
				console.debug?.(e), z(B("viewer.studio.copyFailed", "Could not copy this image"), "error");
			}
		}
		let wt = [
			"off",
			"hist",
			"wave",
			"both"
		], Et = [
			"off",
			"thirds",
			"golden",
			"center",
			"safe"
		];
		function Dt(e, t) {
			return e[(e.indexOf(t) + 1) % e.length];
		}
		_(() => V.session, () => {
			Z.value = null, X.compare = V.compare || "off", n(() => {
				let e = document.activeElement;
				e && d.value?.contains(e) && zt(e) && e.blur(), d.value?.focus?.({ preventScroll: !0 });
			});
		}, { immediate: !0 });
		async function Ot(e) {
			if (W?.abort(), U.value = null, Ve.value = null, !e) return;
			let t = typeof AbortController < "u" ? new AbortController() : null;
			W = t;
			try {
				let n = await ze(e, {
					getAssetMetadata: se,
					getFileMetadataScoped: oe,
					signal: t?.signal
				});
				W === t && G.value === e && (U.value = n && typeof n == "object" ? n : e);
			} catch (e) {
				console.debug?.(e);
			}
			let n = Ie(e);
			if ((n === "video" || n === "audio") && e?.id != null) try {
				let n = await ie(e.id, t ? { signal: t.signal } : {});
				W === t && n?.ok && (Ve.value = n.data || null);
			} catch (e) {
				console.debug?.(e);
			}
		}
		_(G, (e) => void Ot(e), { immediate: !0 });
		let kt = null;
		function At() {
			kt?.isConnected && kt.focus({ preventScroll: !0 }), kt = null;
		}
		_(() => V.open, async (e) => {
			if (e) {
				if (kt = document.activeElement instanceof HTMLElement ? document.activeElement : null, await n(), !V.open) return;
				d.value?.focus?.(), window.addEventListener("keydown", Bt, !0);
			} else At(), window.removeEventListener("keydown", Bt, !0), gt(), v.value?.release?.(), W?.abort(), document.fullscreenElement && d.value?.contains(document.fullscreenElement) && document.exitFullscreen?.();
		}, { immediate: !0 }), ee(() => {
			At(), window.removeEventListener("keydown", Bt, !0), gt(), W?.abort();
		});
		function Mt() {
			let e = G.value;
			pe(), e?.id != null && window.dispatchEvent(new CustomEvent(M, { detail: { assetId: String(e.id) } }));
		}
		function Nt() {
			document.fullscreenElement ? document.exitFullscreen?.() : d.value?.requestFullscreen?.();
		}
		let Pt = A(!1);
		async function Ft() {
			let e = K.value;
			if (e && !Pt.value) {
				Pt.value = !0;
				try {
					await Ue(e) && Mt();
				} finally {
					Pt.value = !1;
				}
			}
		}
		function $() {
			if (!J.value) return;
			let e = document.createElement("a");
			e.href = J.value, e.download = String(G.value?.filename || ""), e.click();
		}
		async function It(e) {
			let t = G.value;
			if (!t) return;
			let n = Math.max(0, Math.min(5, e)), r = await le(t, n);
			r?.ok ? (t.rating = n, U.value = U.value ? {
				...U.value,
				rating: n
			} : t, window.dispatchEvent(new CustomEvent(P, { detail: {
				assetId: t.id == null ? "" : String(t.id),
				rating: n
			} }))) : z(r?.error || B("toast.ratingUpdateFailed", "Rating update failed"), "error");
		}
		let Lt = !1;
		async function Rt() {
			let e = G.value;
			if (Lt || !e || !e.id && !e.filepath) return;
			let { session: t, assets: n } = V, r = ne();
			Lt = !0;
			try {
				let i = await re(e);
				if (!i?.ok) {
					z(i?.error || B("toast.fileDeleteFailed"), "error");
					return;
				}
				if (ae(e.id) || r?._mjrRefreshGrid?.(), V.session !== t) return;
				let a = n.indexOf(e);
				if (a < 0) return;
				let o = V.index, s = Z.value;
				s === a ? Z.value = null : s != null && s > a && (Z.value = s - 1), n.splice(a, 1), n.length ? V.index = Math.min(o - Number(a < o), n.length - 1) : pe();
			} catch {
				z(B("toast.fileDeleteFailed"), "error");
			} finally {
				Lt = !1;
			}
		}
		function zt(e) {
			let t = e;
			return !!t?.isContentEditable || !!t?.closest?.("input, textarea, select, [contenteditable], [role=textbox]");
		}
		function Bt(e) {
			if (!V.open || e.target === I.value && e.target && (Ae(e), e.defaultPrevented)) return;
			if (zt(e.target)) {
				e.key === "Escape" && e.target?.blur?.();
				return;
			}
			let t = q.value === "video" || q.value === "audio", n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !e.ctrlKey && !e.metaKey && !e.altKey, a = Q.value && i, o = !0;
			n === "Delete" ? !i || e.shiftKey || e.repeat || e.isComposing || e.defaultPrevented || R() || Rt() : n === "Escape" && y.value?.closePanel?.() || (n === "Escape" ? Mt() : r === "c" && (e.ctrlKey || e.metaKey) && Q.value ? Ct() : n === "ArrowLeft" && !e.shiftKey ? be(-1) : n === "ArrowRight" && !e.shiftKey ? be(1) : n === "ArrowLeft" && e.shiftKey && t ? v.value?.seekBy?.(-5) : n === "ArrowRight" && e.shiftKey && t ? v.value?.seekBy?.(5) : n === "Home" ? de(0) : n === "End" ? de(Y.value - 1) : n === " " && t ? v.value?.togglePlay?.() : n === "," && t ? v.value?.stepFrame?.(-1) : n === "." && t ? v.value?.stepFrame?.(1) : (n === "i" || n === "I") && t ? v.value?.setLoopA?.() : (n === "o" || n === "O") && t ? v.value?.setLoopB?.() : (n === "u" || n === "U") && t ? v.value?.clearLoop?.() : (n === "m" || n === "M") && t ? v.value?.toggleMute?.() : n === "]" && t ? v.value?.cycleRate?.(1) : n === "[" && t ? v.value?.cycleRate?.(-1) : n === "Tab" && e.shiftKey ? Ne() : n === "Tab" ? O.value = !O.value : n === "f" || n === "F" ? Nt() : (n === "+" || n === "=") && q.value === "image" ? h.value?.zoomBy?.(1.25) : n === "-" && q.value === "image" ? h.value?.zoomBy?.(.8) : n === "0" && q.value === "image" && e.altKey ? h.value?.fit?.() : /^[0-5]$/.test(n) && !e.ctrlKey && !e.metaKey && !e.altKey ? It(Number(n)) : r === "c" && i && at.value ? St() : r === "b" && i && at.value ? vt() : r === "x" && i && st.value ? xt() : r === "z" && a ? X.zebra = !X.zebra : r === "s" && a ? X.scopes = Dt(wt, X.scopes) : r === "g" && i && Q.value ? X.grid = Dt(Et, X.grid) : r === "p" && a ? X.probe = !X.probe : r === "l" && a ? X.loupe = !X.loupe : r === "r" && a ? Object.assign(X, Pe(), {
				loupeSize: X.loupeSize,
				loupeZoom: X.loupeZoom
			}) : o = !1), o && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.());
		}
		function Vt(e) {
			let t = Math.min(768, Math.round(320 * (globalThis.devicePixelRatio || 1))), n = ue(e, t);
			return n && ye.hasBlob?.(n) ? n : ue(e, 192) || "";
		}
		return (t, n) => {
			let o = s("MButton");
			return g(), i(te, { to: "body" }, [D(V).open ? (g(), C("div", {
				key: 0,
				ref_key: "overlay",
				ref: d,
				class: T(["mjr-assets-manager mjr-studio", {
					"is-inspector-closed": !O.value,
					"is-inspector-expanded": O.value && F.value
				}]),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": D(B)("viewer.studio.title", "Viewer"),
				tabindex: "-1"
			}, [
				a("header", an, [
					a("div", on, [
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.prev", "Previous (←)"),
							disabled: Y.value < 2,
							onClick: n[0] ||= (e) => D(be)(-1)
						}, {
							default: f(() => [...n[14] ||= [a("i", {
								class: "pi pi-chevron-left",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"]),
						a("span", sn, b(D(V).index + 1) + " / " + b(Y.value), 1),
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.next", "Next (→)"),
							disabled: Y.value < 2,
							onClick: n[1] ||= (e) => D(be)(1)
						}, {
							default: f(() => [...n[15] ||= [a("i", {
								class: "pi pi-chevron-right",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title", "disabled"])
					]),
					a("div", cn, [a("span", {
						class: "mjr-studio__filename",
						title: K.value?.filepath || K.value?.filename
					}, b(K.value?.filename), 9, ln), a("span", un, b(We.value), 1)]),
					a("div", dn, [
						q.value === "image" ? (g(), C(r, { key: 0 }, [
							a("span", {
								class: "mjr-studio-chip",
								title: D(B)("viewer.studio.zoomHint", "Wheel to zoom, double-click for fit / 100 %")
							}, b(Math.round(Be.value * 100)) + "%", 9, fn),
							l(o, {
								type: "button",
								class: "mjr-studio-btn",
								title: D(B)("viewer.studio.fit", "Fit"),
								onClick: n[2] ||= (e) => h.value?.fit()
							}, {
								default: f(() => [...n[16] ||= [a("i", {
									class: "pi pi-arrows-alt",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["title"]),
							l(o, {
								type: "button",
								class: "mjr-studio-btn is-text",
								title: D(B)("viewer.studio.actualSize", "Actual size"),
								onClick: n[3] ||= (e) => h.value?.actualSize()
							}, {
								default: f(() => [...n[17] ||= [S("1:1", -1)]]),
								_: 1
							}, 8, ["title"]),
							l(o, {
								type: "button",
								class: T(["mjr-studio-btn", { "is-on": Re.value }]),
								title: D(B)("viewer.studio.checker", "Transparency checkerboard"),
								onClick: n[4] ||= (e) => Re.value = !Re.value
							}, {
								default: f(() => [...n[18] ||= [a("i", {
									class: "pi pi-th-large",
									"aria-hidden": "true"
								}, null, -1)]]),
								_: 1
							}, 8, ["class", "title"])
						], 64)) : u("", !0),
						at.value ? (g(), i(o, {
							key: 1,
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": st.value }]),
							title: D(B)("viewer.studio.compare", "Compare A/B (C)"),
							onClick: St
						}, {
							default: f(() => [...n[19] ||= [a("i", {
								class: "pi pi-clone",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"])) : u("", !0),
						l(o, {
							type: "button",
							class: "mjr-studio-btn mjr-open-workflow-btn",
							disabled: !K.value || Pt.value,
							"aria-busy": Pt.value,
							title: D(B)("tooltip.openAssetWorkflow", "Open this media's saved workflow or execution settings in a new ComfyUI tab"),
							onClick: Ft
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
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.download", "Download"),
							onClick: $
						}, {
							default: f(() => [...n[21] ||= [a("i", {
								class: "pi pi-download",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(o, {
							type: "button",
							class: T(["mjr-studio-btn", { "is-on": O.value }]),
							title: D(B)("viewer.studio.inspector", "Generation info (Tab)"),
							onClick: n[5] ||= (e) => O.value = !O.value
						}, {
							default: f(() => [...n[22] ||= [a("i", {
								class: "pi pi-info-circle",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["class", "title"]),
						O.value ? (g(), i(o, {
							key: 2,
							type: "button",
							class: "mjr-studio-btn mjr-studio__resize-inspector",
							title: je.value,
							"aria-label": je.value,
							"aria-keyshortcuts": "Shift+Tab",
							onClick: Ne
						}, {
							default: f(() => [a("i", {
								class: T(["pi", F.value ? "pi-angle-double-right" : "pi-angle-double-left"]),
								"aria-hidden": "true"
							}, null, 2)]),
							_: 1
						}, 8, ["title", "aria-label"])) : u("", !0),
						l(o, {
							type: "button",
							class: "mjr-studio-btn",
							title: D(B)("viewer.studio.fullscreen", "Fullscreen (F)"),
							onClick: Nt
						}, {
							default: f(() => [...n[23] ||= [a("i", {
								class: "pi pi-window-maximize",
								"aria-hidden": "true"
							}, null, -1)]]),
							_: 1
						}, 8, ["title"]),
						l(o, {
							type: "button",
							class: "mjr-studio-btn is-close",
							title: D(B)("viewer.studio.close", "Close (Esc)"),
							onClick: Mt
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
					style: x(N.value ? { "--mjr-inspector-width": N.value + "px" } : {})
				}, [a("section", { class: T(["mjr-studio__stage", { "has-rail": Q.value }]) }, [
					dt.value ? (g(), i(rt, {
						key: 0,
						"filter-id": $e,
						channel: D(X).channel,
						exposure: D(X).exposure,
						gamma: D(X).gamma,
						"subtract-src": ut.value
					}, null, 8, [
						"channel",
						"exposure",
						"gamma",
						"subtract-src"
					])) : u("", !0),
					q.value === "image" ? (g(), i(yt, {
						ref_key: "imageStage",
						ref: h,
						key: `img:${D(J)}`,
						wipe: D(X).wipe,
						"onUpdate:wipe": n[6] ||= (e) => D(X).wipe = e,
						src: D(J),
						alt: G.value?.filename,
						checker: Re.value,
						"media-filter": dt.value,
						"compare-src": D(ct),
						compare: D(X).compare,
						class: T({ "is-probing": D(X).probe || D(X).loupe }),
						onZoom: n[7] ||= (e) => Be.value = e,
						onLoaded: ht,
						onDismiss: Mt
					}, {
						overlay: f(({ width: e, height: t }) => [D(X).zebra ? (g(), i(nn, {
							key: 0,
							"get-source": pt,
							threshold: D(X).zebraThreshold,
							tick: et.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(lt, {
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
					])) : q.value === "video" || q.value === "audio" ? (g(), i(Fe, {
						ref_key: "player",
						ref: v,
						key: `media:${D(J)}`,
						wipe: D(X).wipe,
						"onUpdate:wipe": n[8] ||= (e) => D(X).wipe = e,
						src: D(J),
						kind: q.value,
						fps: Ge.value,
						"frame-count": Ke.value,
						filename: G.value?.filename,
						"media-filter": dt.value,
						"compare-src": D(ct),
						compare: D(X).compare,
						class: T({ "is-probing": D(X).probe || D(X).loupe }),
						"light-dismiss": "",
						onDismiss: Mt
					}, {
						overlay: f(({ width: e, height: t }) => [D(X).zebra ? (g(), i(nn, {
							key: 0,
							"get-source": pt,
							threshold: D(X).zebraThreshold,
							tick: et.value
						}, null, 8, ["threshold", "tick"])) : u("", !0), l(lt, {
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
					])) : q.value === "model3d" ? (g(), i(bt, {
						key: `3d:${D(J)}`,
						asset: G.value,
						src: D(J)
					}, null, 8, ["asset", "src"])) : (g(), C("div", pn, [n[25] ||= a("i", {
						class: "pi pi-file",
						"aria-hidden": "true"
					}, null, -1), a("span", null, b(D(B)("viewer.studio.unsupported", "No preview for this file type.")), 1)])),
					Q.value ? (g(), i(tn, {
						key: 5,
						ref_key: "toolRail",
						ref: y,
						tools: D(X),
						"onUpdate:tools": n[9] ||= (e) => k(X) ? X.value = e : X = e,
						"is-video": q.value === "video",
						"can-analyse": Q.value,
						"can-compare": at.value,
						"compare-name": ot.value?.filename,
						onCycleB: _t,
						onPinB: vt,
						onSwap: xt,
						onCopy: Ct
					}, null, 8, [
						"tools",
						"is-video",
						"can-analyse",
						"can-compare",
						"compare-name"
					])) : u("", !0),
					Q.value && D(X).scopes !== "off" ? (g(), i(jt, {
						key: 6,
						"get-source": pt,
						mode: D(X).scopes,
						tick: et.value
					}, null, 8, ["mode", "tick"])) : u("", !0),
					Q.value && (D(X).probe || D(X).loupe) ? (g(), i(Tt, {
						key: 7,
						"get-source": pt,
						"get-box": mt,
						probe: D(X).probe,
						loupe: D(X).loupe,
						"loupe-size": D(X).loupeSize,
						"loupe-zoom": D(X).loupeZoom,
						"media-filter": ut.value ? "" : dt.value
					}, null, 8, [
						"probe",
						"loupe",
						"loupe-size",
						"loupe-zoom",
						"media-filter"
					])) : u("", !0)
				], 2), O.value && K.value ? (g(), C("aside", {
					key: 0,
					class: "mjr-studio__inspector",
					onKeydown: n[13] ||= p(() => {}, ["stop"])
				}, [
					a("div", {
						ref_key: "inspectorDivider",
						ref: I,
						class: "mjr-studio__divider",
						role: "separator",
						"aria-orientation": "vertical",
						"aria-valuemin": Tn,
						"aria-label": D(B)("viewer.studio.resizeInfo", "Resize Generation info"),
						title: D(B)("viewer.studio.dragInfo", "Drag to resize · Double-click to reset"),
						tabindex: "0",
						onPointerdown: we,
						onPointermove: De,
						onLostpointercapture: Oe,
						onDblclick: ke
					}, null, 40, mn),
					a("div", hn, [a("div", gn, [a("span", _n, b(D(B)("sidebar.rating", "Rating")), 1), (g(), i(ve, {
						key: `r:${K.value.id}`,
						asset: K.value,
						"model-value": Je.value,
						size: 40
					}, null, 8, ["asset", "model-value"]))]), (g(), i(Se, {
						key: `t:${K.value.id}`,
						asset: K.value,
						"model-value": Ye.value,
						autofocus: !1
					}, null, 8, ["asset", "model-value"]))]),
					a("nav", vn, [
						l(o, {
							type: "button",
							role: "tab",
							class: T({ "is-active": H.value === "generation" }),
							onClick: n[10] ||= (e) => H.value = "generation"
						}, {
							default: f(() => [S(b(D(B)("viewer.studio.tabGeneration", "Generation")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(o, {
							type: "button",
							role: "tab",
							class: T({ "is-active": H.value === "workflow" }),
							onClick: n[11] ||= (e) => H.value = "workflow"
						}, {
							default: f(() => [S(b(D(B)("viewer.studio.tabWorkflow", "Workflow")), 1)]),
							_: 1
						}, 8, ["class"]),
						l(o, {
							type: "button",
							role: "tab",
							class: T({ "is-active": H.value === "file" }),
							onClick: n[12] ||= (e) => H.value = "file"
						}, {
							default: f(() => [S(b(D(B)("viewer.studio.tabFile", "File")), 1)]),
							_: 1
						}, 8, ["class"])
					]),
					a("div", yn, [H.value === "generation" ? (g(), i(_e, {
						key: `g:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : H.value === "workflow" ? (g(), i(xe, {
						key: `w:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"])) : (g(), i(me, {
						key: `f:${K.value.id}`,
						asset: K.value
					}, null, 8, ["asset"]))])
				], 32)) : u("", !0)], 4),
				Y.value > 1 ? (g(), C("footer", {
					key: 0,
					class: "mjr-studio__filmstrip",
					role: "listbox",
					"aria-label": D(B)("viewer.studio.filmstrip", "Filmstrip")
				}, [(g(!0), C(r, null, c(Qe.value, (t) => (g(), i(o, {
					key: `${t.index}:${t.asset?.id ?? t.asset?.filename}`,
					type: "button",
					role: "option",
					class: T(["mjr-studio__thumb", { "is-current": t.index === D(V).index }]),
					"aria-selected": t.index === D(V).index,
					title: t.asset?.filename,
					onClick: (e) => D(de)(t.index)
				}, {
					default: f(() => [Vt(t.asset) ? e((g(), C("img", xn, null, 512)), [[D(ge), Vt(t.asset)]]) : (g(), C("i", Sn)), D(Ie)(t.asset) === "video" ? (g(), C("i", Cn)) : u("", !0)]),
					_: 2
				}, 1032, [
					"class",
					"aria-selected",
					"title",
					"onClick"
				]))), 128))], 8, bn)) : u("", !0)
			], 10, rn)) : u("", !0)]);
		};
	}
}), Dn = /* @__PURE__ */ d({
	__name: "ViewerPortal",
	emits: ["ready"],
	setup(e, { emit: t }) {
		let n = t;
		function i(e) {
			let t = e?.detail || {}, n = Array.isArray(t?.assets) ? t.assets.filter(Boolean) : t?.asset ? [t.asset] : [];
			if (!n.length) return;
			let r = Math.max(0, Math.min(Number(t?.index) || 0, n.length - 1)), i = String(t?.mode || "").trim().toLowerCase();
			fe(n, r, i) && (t.handled = !0);
		}
		return o(() => {
			try {
				L();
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
				I();
			} catch (e) {
				console.debug?.(e);
			}
		}), (e, t) => (g(), C(r, null, [l(En), l(W)], 64));
	}
});
export { Dn as default };
