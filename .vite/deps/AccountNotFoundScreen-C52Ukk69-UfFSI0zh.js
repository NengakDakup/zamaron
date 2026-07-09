import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/AccountNotFoundScreen-C52Ukk69.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var n = ({ title: e = "Account not found", subtitle: i, appName: r = "this app", ctaText: n = "Try logging in again", onRetry: a }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: e,
	subtitle: i || `Please try logging in again or go to ${r} to create an account.`,
	icon: CircleQuestionMark,
	iconVariant: "warning",
	primaryCta: {
		label: n,
		onClick: a
	},
	watermark: !0
}), a = { component: () => {
	let { navigate: o, setModalData: m, data: a } = g(), s = le(), { getAuthMeta: c, client: p } = l();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		appName: s?.name,
		onRetry: () => {
			let t = c();
			m({
				...a,
				login: {
					...a?.login,
					...t?.disableSignup ? { disableSignup: !0 } : {}
				}
			}), p?.authFlow && (p.authFlow = void 0), o("LandingScreen");
		}
	});
} };
//#endregion
export { a as AccountNotFoundScreen, a as default, n as AccountNotFoundScreenView };

//# sourceMappingURL=AccountNotFoundScreen-C52Ukk69-UfFSI0zh.js.map