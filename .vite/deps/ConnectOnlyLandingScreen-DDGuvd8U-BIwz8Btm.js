import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { N as u, Yt as i, bn as l, dt as require_lib, tn as t$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { n as G } from "./ConnectWalletView-DdLbYDM1-CkBhLk7G.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./esm-Bql265Uy.js";
import { n as require_browser } from "./QrCode-BxAVhbx2-DUPHewxl.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ConnectOnlyLandingScreen-DDGuvd8U.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
require_browser();
var c = {
	component: () => {
		let { closePrivyModal: c } = l(), { data: s, navigate: p } = g(), d = le(), u$1 = u(), C = s?.externalConnectWallet?.description, j = (0, import_react.useRef)(s?.externalConnectWallet?.walletList ?? d.appearance.walletList), E = (0, import_react.useRef)(s?.externalConnectWallet?.walletChainType ?? d.appearance.walletChainType);
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(G, {
			walletList: j.current,
			walletChainType: E.current,
			preSelectedWalletId: s?.externalConnectWallet?.preSelectedWalletId,
			hideHeader: s?.externalConnectWallet?.hideHeader,
			onBack: s?.funding ? () => p("FundingMethodSelectionScreen") : void 0,
			onClose: () => {
				u$1("connectWallet", "onError", i.GENERIC_CONNECT_WALLET_ERROR), c();
			},
			onConnect: ({ connector: e, wallet: t }) => {
				u$1("connectWallet", "onSuccess", { wallet: t });
				let o = s?.externalConnectWallet?.onCompleteNavigateTo;
				o ? p(o({
					address: t.address,
					walletClientType: e?.walletClientType,
					walletChainType: e?.chainType
				})) : c();
			},
			onConnectError: (e) => {
				e instanceof t$1 ? (console.warn(e.cause ? e.cause : e.message), u$1("connectWallet", "onError", e.privyErrorCode || i.GENERIC_CONNECT_WALLET_ERROR)) : (console.warn(e), u$1("connectWallet", "onError", i.UNKNOWN_CONNECT_WALLET_ERROR));
			},
			customDescription: C,
			app: d,
			connectOnly: !0
		});
	},
	isUnauthenticatedScreem: !0
};
//#endregion
export { c as ConnectOnlyLandingScreen, c as default };

//# sourceMappingURL=ConnectOnlyLandingScreen-DDGuvd8U-BIwz8Btm.js.map