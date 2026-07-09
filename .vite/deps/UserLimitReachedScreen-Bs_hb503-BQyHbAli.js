import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/UserLimitReachedScreen-Bs_hb503.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var r = ({ style: o, ...e }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("svg", {
	width: "40",
	height: "40",
	viewBox: "0 0 40 40",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	style: {
		height: "38px",
		width: "38px",
		...o
	},
	...e,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
		d: "M20 13.6V20M20 26.4H20.016M36 20C36 28.8365 28.8366 36 20 36C11.1635 36 4.00001 28.8365 4.00001 20C4.00001 11.1634 11.1635 3.99999 20 3.99999C28.8366 3.99999 36 11.1634 36 20Z",
		stroke: "currentColor",
		strokeWidth: "3.2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), i = ({ title: o = "Unable to sign in", subtitle: i = "This is a test application that has reached its user limit. To allow more users, this app needs to be upgraded to production.", onGoBack: n }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: o,
	subtitle: i,
	icon: r,
	iconVariant: "subtle",
	primaryCta: {
		label: "Go back",
		onClick: n
	},
	showBack: !0,
	onBack: n,
	watermark: !0
}), n = { component: () => {
	let { navigate: e } = g();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(i, { onGoBack: () => {
		e("LandingScreen");
	} });
} };
//#endregion
export { n as UserLimitReachedScreen, n as default, i as UserLimitReachedScreenView };

//# sourceMappingURL=UserLimitReachedScreen-Bs_hb503-BQyHbAli.js.map