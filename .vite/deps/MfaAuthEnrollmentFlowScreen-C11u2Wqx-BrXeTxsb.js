import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { d as P, dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { a as g$1, c as m, d as ForwardRef, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./FingerPrintIcon-BpIhFzOh.js";
import "./PhoneIcon-Top24MYB.js";
import { t as ForwardRef$1 } from "./ShieldCheckIcon-C7phFYXM.js";
import { n as require_browser } from "./QrCode-BxAVhbx2-DUPHewxl.js";
import { a, c as d, f as l, m as p, p as m$1, v as w } from "./PinInput-B8vD-umi-CmbH_A8X.js";
import { i as te, n as ie, r as le$1, t as fe } from "./EnrollTotp--ZvjWiXW-DvRCQluh.js";
//#region node_modules/@privy-io/react-auth/dist/esm/MfaAuthEnrollmentFlowScreen-C11u2Wqx.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
require_browser();
var M = { component: () => {
	let { user: M, ready: b } = k(), { data: I, onUserCloseViaDialogOrKeybindRef: A } = g(), S = le(), [P$1, R] = (0, import_react.useState)(null), [x, E] = (0, import_react.useState)(null), [L, T$1] = (0, import_react.useState)(null), [F, B] = (0, import_react.useState)(!1), [U, O] = (0, import_react.useState)(!1), [W, X] = (0, import_react.useState)(), q = async () => {
		W ? z(W) : M ? await D({ user: M }) : z(Error("Must be logged in to manage MFA")), setTimeout((() => {
			R(null), E(null);
		}), 500);
	};
	if (A.current = q, !I?.mfaEnroll) throw Error("Missing modal data for MFA enrollment screen.");
	let { onFailure: z, onSuccess: D, onBack: H, mfaMethods: Q, verify: V, generateTotpSecret: $, enrollTotp: K, unenrollTotp: N, enrollPasskey: Y } = I.mfaEnroll, G = M?.mfaMethods.includes("sms"), J = M?.mfaMethods.includes("totp"), Z = M?.mfaMethods.includes("passkey"), _ = !!M?.phone, ee = M?.linkedAccounts.filter(((e) => "passkey" === e.type)).map(((e) => e.credentialId)) ?? [];
	function oe() {
		R(null), E(null), X(void 0);
	}
	async function te$1(e = ee) {
		try {
			X(void 0), O(!0);
			return await D({ user: await Y(e) });
		} catch (e) {
			X(e);
		} finally {
			O(!1), B(!1);
		}
	}
	if (!b || !M || !S) /*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			onClose: q,
			backFn: H
		}, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(a, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(te, {}) }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {}) }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g$1, {})
	] });
	if ("sms" === P$1) return null;
	if ("totp" === P$1) /*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			backFn: oe,
			onClose: q
		}, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {})
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(l, { children: "Remove authenticator app verification?" }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(p, { children: [
			"MFA adds an extra layer of security to your ",
			S?.name,
			" account. Make sure you have other methods to secure your account."
		] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(m$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
			$warn: !0,
			onClick: async function() {
				try {
					X(void 0), O(!0);
					return await D({ user: await N() });
				} catch (e) {
					X(e);
				} finally {
					O(!1), R(null);
				}
			},
			loading: U,
			children: "Remove"
		}) }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g$1, {})
	] });
	if ("passkey" === P$1) {
		let i = I.mfaEnroll.shouldUnlinkOnUnenrollMfa ?? !0;
		/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
				backFn: oe,
				onClose: q
			}, "header"),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
				style: { marginBottom: "1.5rem" },
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {})
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(l, { children: "Are you sure you want to remove this passkey?" }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(p, { children: i ? "Removing your passkey will remove as both a verification method and a login method." : "Removing your passkey will remove as a verification method." }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(m$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
				$warn: !0,
				onClick: async function() {
					try {
						X(void 0), O(!0);
						return await D({ user: await Y([]) });
					} catch (e) {
						X(e);
					} finally {
						O(!1), R(null);
					}
				},
				loading: U,
				children: "Remove"
			}) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g$1, {})
		] });
	}
	return 0 !== Q.length || G || J || Z ? "sms" === x ? null : "totp" === x && L ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(fe, {
		onClose: q,
		onReset: oe,
		submitEnrollmentWithTotp: (e) => async function(e) {
			try {
				X(void 0), O(!0);
				return await D({ user: await K(e) });
			} catch (e) {
				X(e);
			} finally {
				O(!1), R(null);
			}
		}(e.mfaCode),
		error: W,
		totpInfo: {
			...L,
			appName: S?.name || "Privy"
		}
	}) : "passkey" === x ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(le$1, {
		onReset: oe,
		onClose: q,
		submitEnrollmentWithPasskey: te$1
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ie, {
		showIntro: !0,
		userMfaMethods: M.mfaMethods,
		appMfaMethods: S.mfa.methods,
		userHasAuthSms: _,
		backFn: H,
		handleSelectMethod: async function(e) {
			X(void 0);
			try {
				await V();
			} catch (e) {
				X(e);
				return;
			}
			return "totp" === e ? (E(e), T$1(null), void $().then((({ totpSecret: e, totpAuthUrl: o }) => {
				T$1({
					authUrl: o,
					secret: e
				});
			})).catch((() => {
				T$1(null), oe();
			}))) : "passkey" === e && 1 === ee.length ? await te$1() : void E(e);
		},
		isTotpLoading: "totp" === x && !L,
		isPasskeyLoading: F,
		error: W,
		onClose: q,
		setRemovingMfaMethod: async function(e) {
			X(void 0);
			try {
				await V();
			} catch (e) {
				X(e);
				return;
			}
			R(e);
		}
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			onClose: q,
			backFn: H
		}, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, {})
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(l, { children: "Add more security" }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(p, { children: [S?.name, " does not have any verification methods enabled."] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(m$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
			onClick: q,
			children: "Close"
		}) }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g$1, {})
	] });
} };
//#endregion
export { M as MfaAuthEnrollmentFlowScreen, M as default };

//# sourceMappingURL=MfaAuthEnrollmentFlowScreen-C11u2Wqx-BrXeTxsb.js.map