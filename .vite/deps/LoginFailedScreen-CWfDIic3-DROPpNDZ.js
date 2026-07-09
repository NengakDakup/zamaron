import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as CircleX } from "./circle-x-D70QcGJE.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/LoginFailedScreen-CWfDIic3.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var n = ({ title: o = "Could not connect with wallet", subtitle: r = "Please check that Phantom multichain is enabled and try again.", primaryCtaText: n = "Try again", secondaryCtaText: m = "Cancel", onTryAgain: a, onCancel: c }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: o,
	subtitle: r,
	icon: CircleX,
	iconVariant: "error",
	primaryCta: {
		label: n,
		onClick: a
	},
	secondaryCta: {
		label: m,
		onClick: c
	},
	watermark: !0
}), m = { component: () => {
	let { closePrivyModal: e } = l(), { navigate: i } = g();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		onTryAgain: () => {
			i("LandingScreen");
		},
		onCancel: async () => {
			await e();
		}
	});
} };
//#endregion
export { m as LoginFailedScreen, m as default, n as LoginFailedScreenView };

//# sourceMappingURL=LoginFailedScreen-CWfDIic3-DROPpNDZ.js.map