import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { N as u, Yt as i, bn as l, dt as require_lib, tn as t$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { n as G } from "./ConnectWalletView-DdLbYDM1-CkBhLk7G.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./esm-Bql265Uy.js";
import { n as require_browser } from "./QrCode-BxAVhbx2-DUPHewxl.js";
//#region node_modules/@privy-io/react-auth/dist/esm/AuthenticateWithWalletScreen-CjSN3QLQ.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
require_browser();
var s = {
	component: () => {
		let { setWalletConnectionStatus: s, closePrivyModal: p, inProgressAuthFlowRef: u$1 } = l(), { data: d, navigate: j } = g(), C = le(), W = u(), x = d?.externalConnectWallet?.description, f = (0, import_react.useRef)(d?.externalConnectWallet?.walletList ?? C.appearance.walletList), v = (0, import_react.useRef)(d?.externalConnectWallet?.walletChainType ?? C.appearance.walletChainType), w = f.current, y = v.current, E = "link" === u$1.current ? void 0 : () => j("LandingScreen");
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(G, {
			walletList: w,
			walletChainType: y,
			onClose: p,
			onConnect: (0, import_react.useCallback)((({ connector: e, wallet: t }) => {
				W("connectWallet", "onSuccess", { wallet: t }), s({
					status: "connected",
					connectedWallet: t,
					connector: e,
					connectError: null,
					connectRetry: () => null
				}), j("ConnectionStatusScreen", !d?.externalConnectWallet?.preSelectedWalletId);
			}), [
				s,
				j,
				d?.login?.disableSignup,
				d?.externalConnectWallet?.preSelectedWalletId
			]),
			onConnectError: (e) => {
				e instanceof t$1 ? (console.warn(e.cause ? e.cause : e.message), W("connectWallet", "onError", e.privyErrorCode || i.GENERIC_CONNECT_WALLET_ERROR)) : (console.warn(e), W("connectWallet", "onError", i.UNKNOWN_CONNECT_WALLET_ERROR));
			},
			onBack: E,
			customDescription: x || "",
			preSelectedWalletId: d?.externalConnectWallet?.preSelectedWalletId,
			app: C
		});
	},
	isUnauthenticatedScreem: !0
};
//#endregion
export { s as AuthenticateWithWalletScreen, s as default };

//# sourceMappingURL=AuthenticateWithWalletScreen-CjSN3QLQ-BkSlRY2L.js.map