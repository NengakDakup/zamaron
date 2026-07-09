import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, bn as l, d as P, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { n as require_browser, t as C$1 } from "./QrCode-BxAVhbx2-DUPHewxl.js";
import { t as l$1 } from "./farcaster-DPlSjvF5-NmXDxHb6.js";
import { t as n$1 } from "./OpenLink-DZHy38vr-BmHL34B5.js";
import { t as h } from "./CopyToClipboard-DSTf_eKU-gF-SQcFf.js";
//#region node_modules/@privy-io/react-auth/dist/esm/FarcasterSignerStatusScreen-BJKbfyuq.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
require_browser();
var y = "#8a63d2";
var j = ({ appName: r, loading: o, success: a, errorMessage: n$2, connectUri: d, onBack: u, onClose: g, onOpenFarcaster: h$1 }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, import_lib.isMobile || o ? import_lib.isIOS ? {
	title: n$2 ? n$2.message : "Add a signer to Farcaster",
	subtitle: n$2 ? n$2.detail : `This will allow ${r} to add casts, likes, follows, and more on your behalf.`,
	icon: l$1,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: a,
		fail: !!n$2
	},
	primaryCta: d && h$1 ? {
		label: "Open Farcaster app",
		onClick: h$1
	} : void 0,
	onBack: u,
	onClose: g,
	watermark: !0
} : {
	title: n$2 ? n$2.message : "Requesting signer from Farcaster",
	subtitle: n$2 ? n$2.detail : "This should only take a moment",
	icon: l$1,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: a,
		fail: !!n$2
	},
	onBack: u,
	onClose: g,
	watermark: !0,
	children: d && import_lib.isMobile && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
		text: "Take me to Farcaster",
		url: d,
		color: y
	}) })
} : {
	title: "Add a signer to Farcaster",
	subtitle: `This will allow ${r} to add casts, likes, follows, and more on your behalf.`,
	onBack: u,
	onClose: g,
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, { children: d ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C$1, {
		url: d,
		size: 275,
		squareLogoElement: l$1
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {}) }) }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(C, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(S, { children: "Or copy this link and paste it into a phone browser to open the Farcaster app." }), d && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, {
		text: d,
		itemName: "link",
		color: y
	})] })] })
});
var x = gt.div`
  margin-top: 24px;
`, k = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`, w = gt.div`
  padding: 24px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`, C = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`, S = gt.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`, b = gt.div`
  position: relative;
  width: 82px;
  height: 82px;
`;
var I = { component: () => {
	let { lastScreen: t, navigateBack: i, data: s } = g$1(), n = le(), { requestFarcasterSignerStatus: l$2, closePrivyModal: c } = l(), [m, p] = (0, import_react.useState)(void 0), [f, v] = (0, import_react.useState)(!1), [y, x] = (0, import_react.useState)(!1), k = (0, import_react.useRef)([]), w = s?.farcasterSigner;
	(0, import_react.useEffect)((() => {
		let e = Date.now(), t = setInterval((async () => {
			if (!w?.public_key) return clearInterval(t), void p({
				retryable: !0,
				message: "Connect failed",
				detail: "Something went wrong. Please try again."
			});
			"approved" === w.status && (clearInterval(t), v(!1), x(!0), k.current.push(setTimeout((() => c({
				shouldCallAuthOnSuccess: !1,
				isSuccess: !0
			})), 1400)));
			let r = await l$2(w?.public_key), o = Date.now() - e;
			"approved" === r.status ? (clearInterval(t), v(!1), x(!0), k.current.push(setTimeout((() => c({
				shouldCallAuthOnSuccess: !1,
				isSuccess: !0
			})), g))) : o > 3e5 ? (clearInterval(t), p({
				retryable: !0,
				message: "Connect failed",
				detail: "The request timed out. Try again."
			})) : "revoked" === r.status && (clearInterval(t), p({
				retryable: !0,
				message: "Request rejected",
				detail: "The request was rejected. Please try again."
			}));
		}), 2e3);
		return () => {
			clearInterval(t), k.current.forEach(((e) => clearTimeout(e)));
		};
	}), []);
	let C = "pending_approval" === w?.status ? w.signer_approval_url : void 0;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(j, {
		appName: n.name,
		loading: f,
		success: y,
		errorMessage: m,
		connectUri: C,
		onBack: t ? i : void 0,
		onClose: c,
		onOpenFarcaster: () => {
			C && (window.location.href = C);
		}
	});
} };
//#endregion
export { I as FarcasterSignerStatusScreen, I as default, j as FarcasterSignerStatusView };

//# sourceMappingURL=FarcasterSignerStatusScreen-BJKbfyuq-XcXT_9oD.js.map