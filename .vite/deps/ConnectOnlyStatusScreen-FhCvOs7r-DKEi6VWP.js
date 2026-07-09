import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { _t as F, bn as l, dt as require_lib, rt as P } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { f as Ut } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { getErrorDetails as x } from "./ConnectionStatusScreen-DKYXvzAg-D3D9N7II.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ConnectOnlyStatusScreen-FhCvOs7r.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var u = ({ walletLogo: t, success: o, errorMessage: r, title: n$1, subtitle: a, onRetry: s, onUseDifferentWallet: m, onBack: c, numRetries: p, maxRetries: u }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	title: n$1,
	subtitle: a,
	icon: t,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: o,
		fail: !!r
	},
	primaryCta: r === F.ERROR_USER_EXISTS ? {
		label: "Use a different wallet",
		onClick: m
	} : !o && r?.retryable && p < u ? {
		label: "Retry",
		onClick: s,
		disabled: !r?.retryable || p >= u
	} : !o && r && p >= u ? {
		label: "Use a different wallet",
		onClick: m
	} : void 0,
	onBack: c,
	watermark: !0
}), d = { component: () => {
	let i, { navigateBack: l$1, navigate: d, lastScreen: w, currentScreen: j, data: f, setModalData: y } = g$1(), { walletConnectionStatus: g$2, closePrivyModal: v } = l(), [h, k] = (0, import_react.useState)(void 0), [C, b] = (0, import_react.useState)(0), x$1 = P(g$2?.connector?.walletClientType || "unknown"), S = "connected" === g$2?.status, R = "switching_to_supported_chain" === g$2?.status;
	(0, import_react.useEffect)((() => {
		if (S) {
			let e;
			if (f?.externalConnectWallet?.onCompleteNavigateTo) {
				let t = f.externalConnectWallet.onCompleteNavigateTo, o = g$2.connectedWallet?.address;
				e = setTimeout((() => {
					if (f.funding && g$2.connector) {
						let e = g$2.connector.wallets.find(((e) => e.address === o));
						y({
							...f,
							funding: {
								...f.funding,
								connectedWallet: e
							}
						});
					}
					d(t({
						address: o,
						walletClientType: g$2.connector?.walletClientType,
						walletChainType: g$2.connector?.chainType
					}));
				}), g);
			} else e = setTimeout(v, g);
			return () => clearTimeout(e);
		}
	}), [S]);
	(0, import_react.useEffect)((() => {
		var e;
		g$2?.connectError && (e = g$2?.connectError, k(x(e)));
	}), [g$2]);
	let T = g$2?.connector?.connectorType || "injected", W = g$2?.connector?.walletClientType || "unknown", B = x$1?.metadata?.shortName || x$1?.name || g$2?.connector?.walletBranding.name || "Browser Extension", E = x$1?.image_url?.md || g$2?.connector?.walletBranding.icon || ((t) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ut, { ...t })), M = "Browser Extension" === B ? B.toLowerCase() : B;
	i = S ? `Successfully connected with ${M}` : h ? h.message : R ? "Switching networks" : `Waiting for ${M}`;
	let _ = "Don’t see your wallet? Check your other browser windows.";
	return S ? _ = "You’re good to go!" : C >= 2 && h ? _ = "Unable to connect wallet" : h ? _ = h.detail : R ? _ = "Switch your wallet to the requested network." : "metamask" === W && import_lib.isMobile ? _ = "Click to continue to open and connect MetaMask." : "metamask" === W ? _ = "For the best experience, connect only one wallet at a time." : "wallet_connect_v2" === T ? _ = "Open your mobile wallet app to continue" : "coinbase_wallet" === T && (_ = "Confirm in the Coinbase app/popup to continue."), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {
		walletName: B,
		walletLogo: E,
		success: S,
		errorMessage: h,
		title: i,
		subtitle: _,
		onRetry: () => {
			b(C + 1), k(void 0), g$2?.connectRetry();
		},
		onUseDifferentWallet: l$1,
		onBack: j === w ? void 0 : l$1,
		numRetries: C,
		maxRetries: 2
	});
} };
//#endregion
export { d as ConnectOnlyStatusScreen, d as default, u as ConnectOnlyStatusScreenView };

//# sourceMappingURL=ConnectOnlyStatusScreen-FhCvOs7r-DKEi6VWP.js.map