import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import { Ft as m, O as gt, a as H, bn as l, dn as k$1, o as I } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as Mail } from "./mail-0f8-YhU4.js";
import { c as m$1, i as V } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as e$1 } from "./ErrorMessage-D8VaAP5m-qRWbjV2u.js";
import { r as t, t as a$1 } from "./EmailInputForm-Dgoii4vf-0zYGdvAm.js";
import { t as n } from "./Chip-D2-wZOHJ-jen2KaJn.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ConnectEmailForm-C2Fn17gX.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var j = /*#__PURE__*/ (0, import_react.forwardRef)(((i, n$1) => {
	let [u, v] = (0, import_react.useState)(i.defaultValue || ""), [S, j] = (0, import_react.useState)(""), [C, w] = (0, import_react.useState)(!1), { authenticated: P } = k$1(), { initLoginWithEmail: T } = l(), { navigate: M, setModalData: A, currentScreen: D, data: I } = g(), { enabled: N, token: U } = jr(), [F, K] = (0, import_react.useState)(!1), { accountType: L } = H(), R = le(), W = m(u) && (R.disablePlusEmails && u.includes("+") ? (S || j("Please enter a valid email address without a '+'."), !1) : (S && j(""), !0)), q = C || !W, H$1 = () => {
		var e;
		q || (A({
			login: I?.login,
			inlineError: void 0
		}), !N || U || P ? (e = U, w(!0), T({
			email: u,
			captchaToken: e,
			disableSignup: I?.login?.disableSignup,
			withPrivyUi: !0
		}).then((() => {
			M("AwaitingPasswordlessCodeScreen");
		})).catch(((e) => {
			A({ errorModalData: {
				error: e,
				previousScreen: D || "LandingScreen"
			} }), M("ErrorScreen");
		})).finally((() => {
			w(!1);
		}))) : (A({ captchaModalData: {
			callback: (e) => T({
				email: u,
				captchaToken: e,
				withPrivyUi: !0
			}),
			userIntentRequired: !1,
			onSuccessNavigateTo: "AwaitingPasswordlessCodeScreen",
			onErrorNavigateTo: "ErrorScreen"
		} }), M("CaptchaScreen")));
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k, { children: [S && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
		style: {
			display: "block",
			marginTop: "0.25rem",
			textAlign: "left"
		},
		children: S
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(E, {
		stacked: i.stacked,
		$error: !!S,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Mail, {}) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
				ref: n$1,
				id: "email-input",
				className: "login-method-button",
				type: "email",
				placeholder: "your@email.com",
				onFocus: () => K(!0),
				onChange: (e) => v(e.target.value),
				onKeyUp: (e) => {
					"Enter" === e.key && H$1();
				},
				value: u,
				autoComplete: "email"
			}),
			"email" !== L || F ? i.stacked ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {
				isSubmitting: C,
				onClick: H$1,
				disabled: q,
				children: "Submit"
			}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
				color: "gray",
				children: "Recent"
			})
		]
	})] }), i.stacked ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m$1, {
		loadingText: null,
		loading: C,
		disabled: q,
		onClick: H$1,
		style: { width: "100%" },
		children: "Submit"
	}) : null] });
}));
var k = t, E = a$1, x = gt(I)`
  display: inline-flex;
`;
//#endregion
export { j as t };

//# sourceMappingURL=ConnectEmailForm-C2Fn17gX-1f3fy3B-.js.map