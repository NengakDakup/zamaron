import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l, dt as require_lib, qt as c$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as Lock } from "./lock-D6bz9TFF.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletPasswordUpdateSplashScreen-CVLJnoJP.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var c = ({ onClose: i, onProceed: s }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: "Secure Your Account",
	subtitle: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		"Please set a password to secure your account.",
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("br", {}),
		"Losing access to this password and this device will make your account inaccessible."
	] }),
	icon: Lock,
	primaryCta: {
		label: "Add password",
		onClick: s
	},
	onClose: i,
	watermark: !0
}), n = { component: () => {
	let { closePrivyModal: o } = l(), { data: t, navigate: r, onUserCloseViaDialogOrKeybindRef: a } = g(), { onFailure: n } = t.setWalletPassword, l$1 = () => {
		n(new c$1("Exited before password was added to wallet")), o({ shouldCallAuthOnSuccess: !1 });
	};
	return a.current = l$1, /*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, {
		onClose: l$1,
		onProceed: () => {
			r("EmbeddedWalletPasswordUpdateScreen");
		}
	});
} };
//#endregion
export { n as EmbeddedWalletPasswordUpdateSplashScreen, n as default, c as EmbeddedWalletPasswordUpdateSplashView };

//# sourceMappingURL=EmbeddedWalletPasswordUpdateSplashScreen-CVLJnoJP-C7LVgGJz.js.map