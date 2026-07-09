import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { n as c, t as a } from "./TodoList-CgrU7uwu-D_DsRyXg.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as n$1 } from "./Link-DJ5gq9Di-CpdbTwzZ.js";
//#region node_modules/@privy-io/react-auth/dist/esm/InstallWalletScreen-pVok3Fx7.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var s = ({ walletName: a$1, installLink: s, title: m, subtitle: c$1 = "Follow the instructions below to get started.", onReload: p, onBack: d }) => {
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: m || `Create a ${a$1} wallet`.replace(/wallet wallet/gi, "wallet"),
		subtitle: c$1,
		onBack: d,
		showBack: !0,
		primaryCta: {
			label: "Reload the page to use your wallet",
			onClick: p
		},
		helpText: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: "Still not sure? " }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
			size: "sm",
			target: "_blank",
			href: "https://solana.com/docs/intro/wallets",
			children: "Learn more"
		})] }),
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(a, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: "Install the " }),
				" ",
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$1, {
					href: s,
					target: "_blank",
					children: [a$1, " browser extension"]
				})
			] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, { children: "Set up your first wallet" }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, { children: "Store your recovery phrase in a safe place!" })
		] })
	});
}, m = { component: () => {
	let { navigateBack: e, data: r } = g();
	if (!r?.installWalletModalData) throw Error("Wallet data is missing");
	let { walletConfig: o } = r.installWalletModalData;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(s, {
		walletName: o.name,
		installLink: o.installLink,
		onReload: () => {
			window.location.reload();
		},
		onBack: e
	});
} };
//#endregion
export { m as InstallWalletScreen, m as default, s as InstallWalletScreenView };

//# sourceMappingURL=InstallWalletScreen-pVok3Fx7-BMbmEHnt.js.map