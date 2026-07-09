import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, y as h } from "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l, cn as d, dn as k, dt as require_lib, ln as f } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as CircleCheckBig } from "./circle-check-big-BSLxC7Ok.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletCreatedScreen-DuwZShPy.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var u = ({ title: o, description: r, onClose: i }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	title: o,
	subtitle: r,
	icon: CircleCheckBig,
	iconVariant: "success",
	watermark: !0,
	onBack: i
}), p = { component: () => {
	let { user: t } = k(), { closePrivyModal: l$1, isNewUserThisSession: p, updateWallets: d$1 } = l(), { data: j, onUserCloseViaDialogOrKeybindRef: f$1 } = g(), h$1 = le(), { onSuccess: v, onFailure: y, callAuthOnSuccessOnClose: x } = j.createWallet, S = () => {
		let e = d(t) ?? f(t);
		t && e ? (d$1(), v({
			user: t,
			account: e
		})) : y(Error("Failed to create wallet")), l$1({ shouldCallAuthOnSuccess: x });
	};
	(0, import_react.useEffect)((() => {
		let e = setTimeout(S, h);
		return () => clearTimeout(e);
	}), []), f$1.current = S;
	let A = p && !((t?.linkedAccounts?.length ?? 0) > 1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(u, {
		title: A ? "Welcome" + (h$1?.name ? ` to ${h$1?.name}` : "") : "All set!",
		description: A ? "You've successfully created an account." : "Your account is secured.",
		onClose: S
	});
} };
//#endregion
export { p as EmbeddedWalletCreatedScreen, p as default, u as EmbeddedWalletCreatedScreenView };

//# sourceMappingURL=EmbeddedWalletCreatedScreen-DuwZShPy-BdLBmaxp.js.map