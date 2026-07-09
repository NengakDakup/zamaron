import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { I as f, bn as l, dn as k, dt as require_lib, nn as u$1, qt as c, un as h } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./KeyIcon-D2NbMnA8.js";
import "./EyeIcon-FHiVD2hw.js";
import "./ExclamationTriangleIcon-b7VoIo-L.js";
import "./CheckCircleIcon-DDZ_p4Vy.js";
import { n as ue, r as require_es5, t as oe } from "./SetWalletPasswordForm-B4kN2AUp-Br4zJQzo.js";
//#region node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletPasswordUpdateScreen-BMKUvlDW.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
require_es5();
var u = { component: () => {
	let [u, y] = (0, import_react.useState)(null), [w, h$1] = (0, import_react.useState)(!1), [v, g$1] = (0, import_react.useState)(null), [f$1, j] = (0, import_react.useState)(""), { authenticated: _, user: A } = k(), { client: I, walletProxy: M, refreshSessionAndUser: x, closePrivyModal: C, createAnalyticsEvent: R } = l(), { navigate: b, data: P, onUserCloseViaDialogOrKeybindRef: S } = g(), E = le(), { onSuccess: k$1, onFailure: N } = P.setWalletPassword, D = h(A), O = "user-passcode" === u?.recoveryMethod, L = "user-passcode" === D?.recoveryMethod;
	(0, import_react.useEffect)((() => {
		_ || (b("LandingScreen"), N(new u$1("User must be authenticated before setting a password on a Privy wallet")));
	}), [_]);
	let T = () => v ? (N(v), void C({ shouldCallAuthOnSuccess: !1 })) : O ? (k$1(u), void C({ shouldCallAuthOnSuccess: !1 })) : (N(new c("Exited before password was added to wallet")), void C({ shouldCallAuthOnSuccess: !1 }));
	S.current = T;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ue, {
		appName: E?.name || "privy",
		config: {
			initiatedBy: "user",
			onCancel: T
		},
		error: v ? "An error has occurred, please try again." : void 0,
		buttonLoading: w,
		buttonHideAnimations: !1,
		password: f$1,
		isResettingPassword: L,
		onPasswordGenerate: () => j(oe()),
		onPasswordChange: j,
		onSubmit: async () => {
			O ? (k$1(u), C({ shouldCallAuthOnSuccess: !1 })) : (h$1(!0), g$1(null), await (async () => {
				let e = await I.getAccessToken();
				if (e && A && D?.address && f$1 && M) try {
					R({
						eventName: "embedded_wallet_set_recovery_started",
						payload: {
							walletAddress: D.address,
							existingRecoveryMethod: D.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: L
						}
					});
					let { entropyId: o, entropyIdVerifier: r } = f(A);
					if (!(await M.setRecovery({
						accessToken: e,
						entropyId: o,
						entropyIdVerifier: r,
						recoveryPassword: f$1,
						recoveryMethod: "user-passcode"
					})).entropyId) return g$1(new c("Error setting password on privy wallet")), void R({
						eventName: "embedded_wallet_set_recovery_failed",
						payload: {
							walletAddress: D.address,
							existingRecoveryMethod: D.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: L,
							reason: "error setting password"
						}
					});
					let i = h(await x());
					if (!i) return g$1(new c("Error setting password on privy wallet")), void R({
						eventName: "embedded_wallet_set_recovery_failed",
						payload: {
							walletAddress: D.address,
							existingRecoveryMethod: D.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: L,
							reason: "wallet disconnected"
						}
					});
					y(i), R({
						eventName: "embedded_wallet_set_recovery_completed",
						payload: {
							walletAddress: D.address,
							existingRecoveryMethod: D.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: L
						}
					});
				} catch (e) {
					console.warn(e), g$1(e instanceof Error ? e : Error("Error setting password on privy wallet")), R({
						eventName: "embedded_wallet_set_password_failed",
						payload: {
							walletAddress: D.address,
							reason: e
						}
					});
				}
			})(), h$1(!1));
		},
		onClose: T
	});
} };
//#endregion
export { u as EmbeddedWalletPasswordUpdateScreen, u as default };

//# sourceMappingURL=EmbeddedWalletPasswordUpdateScreen-BMKUvlDW-BWgcYLnz.js.map