import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as ExternalLink } from "./external-link-DssGat6N.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/InAppBrowserLoginNotPossible-DJIh-BdG.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var i = ({ onClose: r }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	title: "Could not log in with provider",
	subtitle: "It looks like you're using an in-app browser. To log in, please try again using an external browser.",
	icon: ExternalLink,
	primaryCta: {
		label: "Close",
		onClick: r
	},
	watermark: !0
}), m = { component: () => {
	let { closePrivyModal: t } = l();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(i, { onClose: () => t() });
} };
//#endregion
export { m as InAppBrowserLoginNotPossible, m as default, i as InAppBrowserLoginNotPossibleView };

//# sourceMappingURL=InAppBrowserLoginNotPossible-DJIh-BdG-o7TWhcgw.js.map