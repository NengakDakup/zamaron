import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as Lock } from "./lock-D6bz9TFF.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/AllowlistRejectionScreen-Bj-gDUvF.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var n = ({ title: e = "You don't have access to this app", subtitle: i = "Have you been invited?", ctaText: n = "Try another account", ctaLink: m, onCtaClick: a }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: e,
	subtitle: i,
	icon: Lock,
	iconVariant: "warning",
	primaryCta: {
		label: n,
		onClick: () => {
			m ? window.open(m, "_blank") : a?.();
		}
	},
	watermark: !0
}), m = { component: () => {
	let { navigate: o } = g(), r = le(), m = r?.allowlistConfig.errorTitle || "You don't have access to this app", a = r?.allowlistConfig.errorDetail || "Have you been invited?", c = r?.allowlistConfig.errorCtaText || "Try another account", s = r?.allowlistConfig.errorCtaLink;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: m,
		subtitle: a,
		ctaText: c,
		ctaLink: s ?? void 0,
		onCtaClick: () => {
			o("LandingScreen");
		}
	});
} };
//#endregion
export { m as AllowlistRejectionScreen, m as default, n as AllowlistRejectionScreenView };

//# sourceMappingURL=AllowlistRejectionScreen-Bj-gDUvF-CAFpb3Fl.js.map