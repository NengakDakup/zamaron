import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { C as Ki } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { O as gt, b as j, bn as l, dn as k, dt as require_lib, un as h } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { c as m, d as ForwardRef, l as u, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as ForwardRef$1 } from "./LockClosedIcon-DgspD0V1.js";
import { t as ForwardRef$2 } from "./PencilSquareIcon-BArYzNHB.js";
import { n as o$1 } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { i as p, n as e$1, r as o$2, t as d } from "./styles-BsotlekN-CZdCyN1d.js";
//#region node_modules/@privy-io/react-auth/dist/esm/RecoverySelectionScreen-Dd4maAo3.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var S = gt.div`
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
`, x = {
	"google-drive": "Google Drive",
	icloud: "iCloud",
	"user-passcode": "password",
	privy: "Privy",
	"privy-v2": "Privy"
}, A = ({ onClose: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(p, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$1, {
	title: "Why do I need to secure my account?",
	icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, { width: 48 }),
	description: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("p", { children: "Your app uses cryptography to secure your account. App secrets are split and encrypted so only you can access them." }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("p", { children: "To use this app on new devices, secure account secrets using a password, your Google or your Apple account. It’s important you don’t lose access to the method you choose." })] })
}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
	onClick: t,
	children: "Select backup method"
})] });
var P = { component: () => {
	let [s, n] = (0, import_react.useState)(!1), { navigate: d$1, lastScreen: C, navigateBack: P, setModalData: b, data: I, onUserCloseViaDialogOrKeybindRef: M } = g(), { user: O } = k(), { embeddedWallets: R } = le(), { closePrivyModal: W } = l(), F = h(O), B = null === F, { isInAccountCreateFlow: D, isResettingPassword: E, shouldCreateEth: G, shouldCreateSol: U } = I.recoverySelection, q = F && "privy" !== F.recoveryMethod, H = q ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("span", { children: [
		"Your account is currently secured using",
		" ",
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("strong", { children: x[F?.recoveryMethod || "user-passcode"] }),
		"."
	] }) : "Select a method for logging in on new devices and recovering your account.";
	function L(e) {
		b({ recoveryOAuthStatus: {
			provider: e,
			action: B ? "create-wallet" : "set-recovery",
			isInAccountCreateFlow: D,
			shouldCreateEth: G,
			shouldCreateSol: U
		} }), d$1("RecoveryOAuthScreen");
	}
	function V() {
		I?.setWalletPassword?.onFailure(Error("User exited set recovery flow")), W({ shouldCallAuthOnSuccess: I?.setWalletPassword?.callAuthOnSuccessOnClose ?? !1 });
	}
	return M.current = V, /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			onClose: V,
			backFn: s ? () => n(!1) : C ? P : void 0,
			infoFn: C || s ? void 0 : () => n(!0)
		}, "header"),
		s ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, { onClose: () => n(!1) }) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$1, {
			title: q ? "Update backup method" : "Secure your account",
			icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, { width: 48 }),
			description: H
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$2, { children: R.userOwnedRecoveryOptions.filter(((e) => !["icloud", "google-drive"].includes(F?.recoveryMethod || "") || e !== F?.recoveryMethod)).sort().map(((r) => {
			switch (r) {
				case "google-drive": /*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(j, {
					onClick: () => L("google-drive"),
					children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(S, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, { style: { width: 18 } }) }), "Back up to Google Drive"]
				}, r);
				case "icloud": /*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(j, {
					onClick: () => L("icloud"),
					children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(S, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, { style: { width: 24 } }) }), "Back up to Apple iCloud"]
				}, r);
				case "user-passcode": /*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(j, {
					onClick: () => {
						d$1(Ki({
							isCreatingWallet: B,
							skipSplashScreen: !0
						}));
					},
					children: [
						/*#__PURE__*/ (0, import_jsx_runtime.jsx)(S, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$2, { style: { width: 18 } }) }),
						E ? "Reset your" : "Set a",
						" password"
					]
				}, r);
				default: return null;
			}
		})) })] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
//#endregion
export { P as RecoverySelectionScreen, P as default };

//# sourceMappingURL=RecoverySelectionScreen-Dd4maAo3-D76-RwDF.js.map