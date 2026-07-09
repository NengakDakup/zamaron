import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Kt as zr, l as Dr, mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { Xt as l$1, Yt as i, bn as l, dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
import { t as c } from "./telegram-B-JqnkqZ-BI5ITaL3.js";
//#region node_modules/@privy-io/react-auth/dist/esm/TelegramAuthScreen-B9Sr4ik4.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var y = ({ success: t, errorMessage: r, onRetry: o }) => {
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: t ? "Successfully connected with Telegram" : r ? r.message : "Verifying connection to Telegram",
		subtitle: t ? "You're good to go!" : r ? r.detail : "Just a few moments more",
		icon: c,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: t,
			fail: !!r
		},
		secondaryCta: r?.retryable && o ? {
			label: "Retry",
			onClick: o
		} : void 0,
		watermark: !0
	});
}, f = {
	component: () => {
		let { authenticated: g$2, logout: v, ready: f, user: h } = k(), { setModalData: j, navigate: A, resetNavigation: b, data: S } = g$1(), T = le(), { initLoginWithTelegram: C, loginWithTelegram: w, updateWallets: R, setReadyToTrue: E, closePrivyModal: W, createAnalyticsEvent: k$1, getAuthMeta: x } = l(), [_, L] = (0, import_react.useState)(!1), [M, I] = (0, import_react.useState)(void 0), D = jr();
		async function N() {
			try {
				await w({ captchaToken: await async function() {
					let e;
					if (!g$2) {
						if (D.enabled && "error" === D.status) throw new Dr(D.error, null, i.CAPTCHA_FAILURE);
						return D.enabled && "success" !== D.status && (D.execute(), e = await D.waitForResult()), e;
					}
				}() }), L(!0), E(!0);
			} catch (e) {
				if (e?.privyErrorCode === i.ALLOWLIST_REJECTED) return I(void 0), b(), void A("AllowlistRejectionScreen");
				if (e?.privyErrorCode === i.USER_LIMIT_REACHED) return console.error(new l$1(e).toString()), I(void 0), b(), void A("UserLimitReachedScreen");
				if (e?.privyErrorCode === i.USER_DOES_NOT_EXIST) return I(void 0), b(), void A("AccountNotFoundScreen");
				if (e?.privyErrorCode === i.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return I(void 0), b(), j({ accountTransfer: {
					nonce: e.data?.data?.nonce,
					account: e.data?.data?.subject,
					telegramAuthResult: x()?.telegramAuthResult,
					telegramWebAppData: x()?.telegramWebAppData,
					displayName: e.data?.data?.account?.displayName,
					linkMethod: "telegram",
					embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress
				} }), void A("LinkConflictScreen");
				let { retryable: t, detail: r } = zr(e);
				I({
					retryable: t,
					detail: r,
					message: "Authentication failed"
				});
			}
		}
		(0, import_react.useEffect)((() => {
			N();
		}), []), (0, import_react.useEffect)((() => {
			if (!(f && g$2 && _ && h)) return;
			if (T?.legal.requireUsersAcceptTerms && !h.hasAcceptedTerms) {
				let e = setTimeout((() => {
					A("AffirmativeConsentScreen");
				}), g);
				return () => clearTimeout(e);
			}
			if (a(h, T.embeddedWallets)) {
				let e = setTimeout((() => {
					j({ createWallet: {
						onSuccess: () => {},
						onFailure: (e) => {
							console.error(e), k$1({
								eventName: "embedded_wallet_creation_failure_logout",
								payload: {
									error: e,
									provider: "telegram",
									screen: "TelegramAuthScreen"
								}
							}), v();
						},
						callAuthOnSuccessOnClose: !0
					} }), A("EmbeddedWalletOnAccountCreateScreen");
				}), g);
				return () => clearTimeout(e);
			}
			R();
			let e = setTimeout((() => W({
				shouldCallAuthOnSuccess: !0,
				isSuccess: !0
			})), g);
			return () => clearTimeout(e);
		}), [
			f,
			g$2,
			_,
			h
		]);
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(y, {
			success: _,
			errorMessage: M,
			onRetry: M?.retryable ? async () => {
				try {
					I(void 0), S?.telegramAuthModalData?.seamlessAuth || await C(void 0, S?.login?.disableSignup), await N();
				} catch (e) {
					let { retryable: t, detail: r } = zr(e);
					I({
						retryable: t,
						detail: r,
						message: "Authentication failed"
					});
				}
			} : void 0
		});
	},
	isCaptchaRequired: !0,
	isShownBeforeReady: !0
};
//#endregion
export { f as TelegramAuthScreen, f as default, y as TelegramAuthScreenView };

//# sourceMappingURL=TelegramAuthScreen-B9Sr4ik4-DU30Aqqo.js.map