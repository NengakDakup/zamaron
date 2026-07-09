import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { Ft as m, bn as l, dn as k, dt as require_lib, o as I } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as Mail } from "./mail-0f8-YhU4.js";
import { c as m$1, i as V } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as ForwardRef } from "./EnvelopeIcon-C2w8q62y.js";
import { t as e$1 } from "./ErrorMessage-D8VaAP5m-qRWbjV2u.js";
import { n as e$2, r as t$1 } from "./EmailInputForm-Dgoii4vf-0zYGdvAm.js";
import { i as e$3 } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
//#region node_modules/@privy-io/react-auth/dist/esm/UpdateEmailScreen-POPzyMAZ.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var w = /*#__PURE__*/ (0, import_react.forwardRef)(((o, i) => {
	let [s, f] = (0, import_react.useState)(""), [y, k$1] = (0, import_react.useState)(""), [w, E] = (0, import_react.useState)(!1), { authenticated: x, user: A } = k(), { initUpdateEmail: C } = l(), { navigate: P, setModalData: I$1, currentScreen: M } = g(), { enabled: T, token: U } = jr(), q = le(), L = m(s) && (q.disablePlusEmails && s.includes("+") ? (y || k$1("Please enter a valid email address without a '+'."), !1) : (y && k$1(""), !0)), D = w || !L, R = () => {
		D || (!T || U || x ? (async (e) => {
			if (!A?.email) throw Error("User is required to have an email address to update it.");
			E(!0);
			try {
				await C({
					oldAddress: A.email.address,
					newAddress: s,
					captchaToken: e
				}), P("AwaitingPasswordlessCodeScreen");
			} catch (e) {
				I$1({ errorModalData: {
					error: e,
					previousScreen: M || "LandingScreen"
				} }), P("ErrorScreen");
			}
			E(!1);
		})(U) : (I$1({ captchaModalData: {
			callback: (e) => {
				if (!A?.email) throw Error("User is required to have an email address to update it.");
				return C({
					oldAddress: A.email.address,
					newAddress: s,
					captchaToken: e
				});
			},
			userIntentRequired: !1,
			onSuccessNavigateTo: "AwaitingPasswordlessCodeScreen",
			onErrorNavigateTo: "ErrorScreen"
		} }), P("CaptchaScreen")));
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(b, { children: [y && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
		style: {
			marginTop: "0.25rem",
			textAlign: "left"
		},
		children: y
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(S, {
		$error: !!y,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Mail, {}) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
				ref: i,
				id: "email-input",
				type: "email",
				placeholder: "your@email.com",
				onChange: (e) => f(e.target.value),
				onKeyUp: (e) => {
					"Enter" === e.key && R();
				},
				value: s,
				autoComplete: "email"
			}),
			o.stacked ? null : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {
				isSubmitting: w,
				onClick: R,
				disabled: D,
				children: "Submit"
			})
		]
	})] }), o.stacked ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m$1, {
		loadingText: null,
		loading: w,
		disabled: D,
		onClick: R,
		style: { width: "100%" },
		children: "Submit"
	}) : null] });
}));
var b = t$1, S = e$2;
var E = ({ title: e = "Update your email", subtitle: r = "Add the email address you'd like to use going forward. We'll send you a confirmation code" }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	title: e,
	subtitle: r,
	icon: ForwardRef,
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$3, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, { stacked: !0 }) })
}), x = { component: () => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(E, {}) };
//#endregion
export { x as UpdateEmailScreen, x as default, E as UpdateEmailScreenView };

//# sourceMappingURL=UpdateEmailScreen-POPzyMAZ-CIzftPSS.js.map