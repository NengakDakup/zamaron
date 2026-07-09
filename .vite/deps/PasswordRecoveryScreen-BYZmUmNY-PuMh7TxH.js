import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { d as Ei } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { D as ft, O as gt, an as _, bn as l, dn as k$1, dt as require_lib, qt as c } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { c as m } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as w } from "./Screen-CdOj1bUg-Dc8mhwF2.js";
import "./EyeIcon-FHiVD2hw.js";
import { t as ForwardRef } from "./ShieldCheckIcon-C7phFYXM.js";
import { a as l$1 } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { a as g$1, d as u, n as b$1, o as h, s as k$2 } from "./shared-Mx6bnMlK-BaYHzUBG.js";
//#region node_modules/@privy-io/react-auth/dist/esm/PasswordRecoveryScreen-BYZmUmNY.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var b = { component: () => {
	let [s, a] = (0, import_react.useState)(!0), { authenticated: c$1, user: b } = k$1(), { walletProxy: C, closePrivyModal: I, createAnalyticsEvent: P, client: S } = l(), { navigate: R, data: T, onUserCloseViaDialogOrKeybindRef: W } = g(), [_$1, E] = (0, import_react.useState)(void 0), [H, M] = (0, import_react.useState)(""), [U, V] = (0, import_react.useState)(!1), { entropyId: N, entropyIdVerifier: O, onCompleteNavigateTo: $, onSuccess: z, onFailure: F } = T.recoverWallet, L = (e = "User exited before their wallet could be recovered") => {
		I({ shouldCallAuthOnSuccess: !1 }), F("string" == typeof e ? new c(e) : e);
	};
	W.current = L, (0, import_react.useEffect)((() => {
		if (!c$1) return L("User must be authenticated and have a Privy wallet before it can be recovered");
	}), [c$1]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(w, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Header, {
			icon: ForwardRef,
			title: "Enter your password",
			subtitle: "Please provision your account on this new device. To continue, enter your recovery password.",
			showClose: !0,
			onClose: L
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Body, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(g$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, {
			type: s ? "password" : "text",
			onChange: (e) => ((e) => {
				e && E(e);
			})(e.target.value),
			disabled: U,
			style: { paddingRight: "2.3rem" }
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {
			style: { right: "0.75rem" },
			children: s ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(b$1, { onClick: () => a(!1) }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(k$2, { onClick: () => a(!0) })
		})] }), !!H && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { children: H })] }) }) }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(w.Footer, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.HelpText, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(l$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("h4", { children: "Why is this necessary?" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("p", { children: "You previously set a password for this wallet. This helps ensure only you can access it" })] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Actions, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, {
				loading: U || !C,
				disabled: !_$1,
				onClick: async () => {
					V(!0);
					let e = await S.getAccessToken(), r = _(b, N);
					if (!e || !r || null === _$1) return L("User must be authenticated and have a Privy wallet before it can be recovered");
					try {
						P({
							eventName: "embedded_wallet_recovery_started",
							payload: { walletAddress: r.address }
						}), await C?.recover({
							accessToken: e,
							entropyId: N,
							entropyIdVerifier: O,
							recoveryPassword: _$1
						}), M(""), $ ? R($) : I({ shouldCallAuthOnSuccess: !1 }), z?.(r), P({
							eventName: "embedded_wallet_recovery_completed",
							payload: { walletAddress: r.address }
						});
					} catch (e) {
						Ei(e) ? M("Invalid recovery password, please try again.") : M("An error has occurred, please try again.");
					} finally {
						V(!1);
					}
				},
				$hideAnimations: !N && U,
				children: "Recover your account"
			}) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Watermark, {})
		] })
	] });
} };
var x = gt.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`, k = gt.div`
  line-height: 20px;
  height: 20px;
  font-size: 13px;
  color: var(--privy-color-error);
  text-align: left;
  margin-top: 0.5rem;
`, A = gt(m)`
  ${({ $hideAnimations: e }) => e && ft`
      && {
        // Remove animations because the recoverWallet task on the iframe partially
        // blocks the renderer, so the animation stutters and doesn't look good
        transition: none;
      }
    `}
`;
//#endregion
export { b as PasswordRecoveryScreen, b as default };

//# sourceMappingURL=PasswordRecoveryScreen-BYZmUmNY-PuMh7TxH.js.map