import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/WalletInterstitialScreen-BWJhRpKH.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var n = ({ title: e, subtitle: o, buttonText: i, buttonHref: n, isLoading: l = !1, helpText: a, onButtonClick: m }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: e,
	subtitle: o,
	primaryCta: {
		label: i,
		onClick: () => {
			n && window.open(n, "_self"), m?.();
		},
		disabled: l
	},
	helpText: a,
	watermark: !0
}), l = { component: () => {
	let { ready: r } = k(), { data: l } = g(), [a, m] = (0, import_react.useState)(!1);
	if (!l?.installWalletModalData) throw Error("Wallet data is missing");
	let { walletConfig: s, connectOnly: c, chainType: p } = l.installWalletModalData, u = s.getMobileRedirect({
		useUniversalLink: !a,
		isSolana: "solana" === p,
		connectOnly: c
	}), d = s.name.replace(/ wallet/gi, ""), h = {
		title: `Redirecting to ${d} Mobile Wallet`,
		description: `We'll take you to the ${d} Mobile Wallet app to continue your login experience.`,
		footnote: ""
	};
	return r && (h.description = `For the best experience, we'll automatically log you into the ${d} Mobile Wallet in-app browser.`, h.footnote = "You can always return here to login via other methods."), a && (h.title = "Still here?", h.description = `You may need to install the ${s.name} mobile app.`, h.footnote = `Once you're done, you can connect with ${s.name} wallet to complete the login.`), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
		title: h.title,
		subtitle: h.description,
		buttonText: a ? "Go to App Store" : "Continue",
		buttonHref: u,
		isLoading: r && !u,
		helpText: h.footnote || void 0,
		onButtonClick: () => {
			setTimeout((() => m(!0)), 1e3);
		}
	});
} };
//#endregion
export { l as WalletInterstitialScreen, l as default, n as WalletInterstitialScreenView };

//# sourceMappingURL=WalletInterstitialScreen-BWJhRpKH-B4YHuXMl.js.map