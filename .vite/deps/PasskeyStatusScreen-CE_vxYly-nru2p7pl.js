import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { O as gt, Yt as i$1, bn as l, dn as k, dt as require_lib, tn as t$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as FingerprintPattern } from "./fingerprint-pattern-B-NhPpsL.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
//#region node_modules/@privy-io/react-auth/dist/esm/PasskeyStatusScreen-CE_vxYly.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var f = ({ status: t, passkeySignupFlow: o = !1, error: i, onRetry: s }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	title: (() => {
		switch (t) {
			case "loading": return "Waiting for passkey";
			case "success": return "Success";
			case "error": return "Something went wrong";
		}
	})(),
	subtitle: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(v, { children: (() => {
		switch (t) {
			case "loading": return o ? "Please follow prompts to register your passkey." : "Please follow prompts to verify your passkey.\nYou will have to sign up with another method first to register a passkey for your account.";
			case "success": return "You've successfully logged in with your passkey.";
			case "error":
				if (i instanceof t$1) {
					if (i.privyErrorCode === i$1.CANNOT_LINK_MORE_OF_TYPE) return "Cannot link more passkeys to account.";
					if (i.privyErrorCode === i$1.PASSKEY_NOT_ALLOWED) return "Passkey request timed out or rejected by user.\nYou will have to sign up with another method first to register a passkey for your account.";
				}
				return "An unknown error occurred.\nYou will have to sign up with another method first to register a passkey for your account.";
		}
	})() }),
	icon: FingerprintPattern,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: "success" === t,
		fail: "error" === t
	},
	primaryCta: "error" === t && s ? {
		label: "Retry",
		onClick: s
	} : "success" === t ? {
		label: "Continue",
		disabled: !0
	} : void 0,
	watermark: !0
}), h = { component: () => {
	let { data: r, setModalData: s, navigate: c } = g$1(), y = le(), { loginWithPasskey: h, signupWithPasskey: v, closePrivyModal: g$2, createAnalyticsEvent: j } = l(), { user: w, logout: k$1, ready: S, authenticated: E } = k(), { passkeySignupFlow: C } = r?.passkeyAuthModalData ?? {}, A = g - 500, [b, _] = (0, import_react.useState)("loading"), [P, T] = (0, import_react.useState)(null), x = (0, import_react.useRef)([]), O = (e) => {
		x.current = [e, ...x.current];
	};
	(0, import_react.useEffect)((() => () => {
		x.current.forEach(((e) => clearTimeout(e))), x.current = [];
	}), []);
	let R = async () => {
		_("loading");
		try {
			C ? await v() : await h(), _("success");
		} catch (e) {
			if (e?.privyErrorCode === i$1.USER_DOES_NOT_EXIST) return void c("AccountNotFoundScreen");
			if (e?.privyErrorCode === i$1.ALLOWLIST_REJECTED) return void c("AllowlistRejectionScreen");
			if (e?.privyErrorCode === i$1.USER_LIMIT_REACHED) return void c("UserLimitReachedScreen");
			T(e), _("error");
		}
	};
	return (0, import_react.useEffect)((() => {
		if (S && E && "success" === b && w) {
			if (y?.legal.requireUsersAcceptTerms && !w.hasAcceptedTerms) return void O(setTimeout((() => {
				c("AffirmativeConsentScreen");
			}), A));
			if (!a(w, y?.embeddedWallets)) return void O(setTimeout((() => {
				g$2({
					shouldCallAuthOnSuccess: !0,
					isSuccess: !0
				});
			}), g));
			O(setTimeout((() => {
				s({ createWallet: {
					onSuccess: () => {},
					onFailure: (e) => {
						console.error(e), j({
							eventName: "embedded_wallet_creation_failure_logout",
							payload: {
								error: e,
								screen: "PasskeyStatusScreen"
							}
						}), k$1();
					},
					callAuthOnSuccessOnClose: !0
				} }), c("EmbeddedWalletOnAccountCreateScreen");
			}), A));
		}
	}), [
		S,
		E,
		w,
		b
	]), (0, import_react.useEffect)((() => {
		R();
	}), []), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(f, {
		status: b,
		passkeySignupFlow: C,
		error: P,
		onRetry: R
	});
} };
var v = gt.span`
  white-space: pre-wrap;
`;
//#endregion
export { h as PasskeyStatusScreen, h as default, f as PasskeyStatusScreenView };

//# sourceMappingURL=PasskeyStatusScreen-CE_vxYly-nru2p7pl.js.map