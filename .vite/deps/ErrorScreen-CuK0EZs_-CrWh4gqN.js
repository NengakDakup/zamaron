import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { i as Ai, mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { $t as r$1, O as gt, Yt as i, dt as require_lib, en as s, tn as t$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as Lock } from "./lock-D6bz9TFF.js";
import { t as TriangleAlert } from "./triangle-alert-DTYmEcPH.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { i as m } from "./reservoir-DKpzKPcU-C-EN-tc3.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Phone = createLucideIcon("phone", [["path", {
	d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
	key: "9njp5v"
}]]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/ErrorScreen-CuK0EZs_.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var h = ({ error: n$1, allowlistConfig: s$2, onRetry: c, onCaptchaReset: T, onBack: h }) => {
	let f = ((n, s$1) => {
		if (n instanceof m) return {
			title: "Transaction failed",
			detail: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: n.message }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("span", { children: [
				" ",
				"Check the",
				" ",
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
					href: n.relayLink,
					target: "_blank",
					children: "refund status"
				}),
				"."
			] })] }),
			ctaText: "Try again",
			icon: TriangleAlert
		};
		if (n instanceof r$1) switch (n.privyErrorCode) {
			case i.CLIENT_REQUEST_TIMEOUT: return {
				title: "Timed out",
				detail: n.message,
				ctaText: "Try again",
				icon: TriangleAlert
			};
			case i.INSUFFICIENT_BALANCE: return {
				title: "Insufficient balance",
				detail: n.message,
				ctaText: "Try again",
				icon: TriangleAlert
			};
			case i.TRANSACTION_FAILURE: return {
				title: "Transaction failure",
				detail: n.message,
				ctaText: "Try again",
				icon: TriangleAlert
			};
			default: return {
				title: "Something went wrong",
				detail: "Try again later",
				ctaText: "Try again",
				icon: TriangleAlert
			};
		}
		else {
			if (n instanceof Ai && "twilio_verification_failed" === n.type) return {
				title: "Something went wrong",
				detail: n.message,
				ctaText: "Try again",
				icon: Phone
			};
			if (!(n instanceof t$1)) return n instanceof s && n.status && [400, 422].includes(n.status) ? {
				title: "Something went wrong",
				detail: n.message,
				ctaText: "Try again",
				icon: TriangleAlert
			} : {
				title: "Something went wrong",
				detail: "Try again later",
				ctaText: "Try again",
				icon: TriangleAlert
			};
			switch (n.privyErrorCode) {
				case i.INVALID_CAPTCHA: return {
					title: "Something went wrong",
					detail: "Please try again.",
					ctaText: "Try again",
					icon: TriangleAlert
				};
				case i.DISALLOWED_LOGIN_METHOD: return {
					title: "Not allowed",
					detail: n.message,
					ctaText: "Try another method",
					icon: TriangleAlert
				};
				case i.ALLOWLIST_REJECTED: return {
					title: s$1.errorTitle || "You don't have access to this app",
					detail: s$1.errorDetail || "Have you been invited?",
					ctaText: s$1.errorCtaText || "Try another account",
					icon: Lock
				};
				case i.CAPTCHA_FAILURE: return {
					title: "Something went wrong",
					detail: "You did not pass CAPTCHA. Please try again.",
					ctaText: "Try again",
					icon: null
				};
				case i.CAPTCHA_TIMEOUT: return {
					title: "Something went wrong",
					detail: "Something went wrong! Please try again later.",
					ctaText: "Try again",
					icon: null
				};
				case i.LINKED_TO_ANOTHER_USER: return {
					title: "Authentication failed",
					detail: "This account has already been linked to another user.",
					ctaText: "Try again",
					icon: TriangleAlert
				};
				case i.NOT_SUPPORTED: return {
					title: "This region is not supported",
					detail: "SMS authentication from this region is not available",
					ctaText: "Try another method",
					icon: TriangleAlert
				};
				case i.TOO_MANY_REQUESTS: return {
					title: "Request failed",
					detail: "Too many attempts.",
					ctaText: "Try again later",
					icon: TriangleAlert
				};
				default: return {
					title: "Something went wrong",
					detail: "Try again later",
					ctaText: "Try again",
					icon: TriangleAlert
				};
			}
		}
	})(n$1, s$2);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: f.title,
		subtitle: f.detail,
		icon: f.icon,
		onBack: h,
		iconVariant: "error",
		primaryCta: {
			label: f.ctaText,
			onClick: () => {
				n$1 instanceof t$1 && (n$1.privyErrorCode === i.INVALID_CAPTCHA && T?.(), n$1.privyErrorCode === i.ALLOWLIST_REJECTED && s$2.errorCtaLink) ? window.location.href = s$2.errorCtaLink : c?.();
			},
			variant: "error"
		},
		watermark: !0
	});
}, f = { component: () => {
	let { navigate: e, data: r, lastScreen: i, currentScreen: o } = g(), a = le(), { reset: n } = jr(), m = r?.errorModalData?.previousScreen || (i === o ? void 0 : i);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(h, {
		error: r?.errorModalData?.error || Error(),
		allowlistConfig: a.allowlistConfig,
		onRetry: () => {
			e(m || "LandingScreen", !1);
		},
		onCaptchaReset: n
	});
} };
var w = gt.a`
  color: var(--privy-color-accent) !important;
  font-weight: 600;
`;
//#endregion
export { f as ErrorScreen, f as default, h as ErrorScreenView };

//# sourceMappingURL=ErrorScreen-CuK0EZs_-CrWh4gqN.js.map