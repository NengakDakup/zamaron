import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import { y as Ir } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { Xt as l$1, Yt as i, bn as l, dn as k$1, dt as require_lib, mn as r$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
import { t as ForwardRef } from "./GlobeAltIcon-D4eDjN_w.js";
import { a as h, c as n$1, d as s, i as e$1, l as o$1, n as C, o as i$1, r as d, s as l$2, t as B, u as r$2 } from "./twitch-5IOe4sIQ-WasH5DA6.js";
import { t as e$2 } from "./capitalizeFirstLetter-DmLYqXsO-Vjj2lsRF.js";
//#region node_modules/@privy-io/react-auth/dist/esm/OAuthStatusScreen-CHDiMsB2.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var O = ({ style: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, { style: {
	color: "var(--privy-color-error)",
	...t
} });
var R = {
	google: {
		name: "Google",
		component: r$2
	},
	discord: {
		name: "Discord",
		component: e$1
	},
	github: {
		name: "Github",
		component: l$2
	},
	linkedin: {
		name: "LinkedIn",
		component: n$1
	},
	twitter: {
		name: "Twitter",
		component: d
	},
	spotify: {
		name: "Spotify",
		component: s
	},
	instagram: {
		name: "Instagram",
		component: h
	},
	tiktok: {
		name: "Tiktok",
		component: o$1
	},
	line: {
		name: "LINE",
		component: C
	},
	twitch: {
		name: "Twitch",
		component: B
	},
	apple: {
		name: "Apple",
		component: i$1
	}
}, N = ({ iconUrl: e, ...r }) => import_react.createElement("svg", {
	width: "33",
	height: "32",
	viewBox: "0 0 33 32",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...r
}, import_react.createElement("foreignObject", {
	x: "2",
	y: "2",
	width: "29",
	height: "28"
}, import_react.createElement("img", {
	src: e,
	width: "29",
	height: "28",
	style: {
		display: "block",
		objectFit: "contain",
		borderRadius: "4px"
	},
	alt: "Provider icon"
})));
var k = (e, r) => {
	if (e in R) return R[e];
	if (r$1(e) && r) {
		let o = r.find(((t) => t.provider === e));
		if (o) return {
			name: o.provider_display_name,
			component: (e) => import_react.createElement(N, {
				...e,
				iconUrl: o.provider_icon_url
			})
		};
	}
	return {
		name: "Unknown",
		component: O
	};
};
function U(e, t, r) {
	let o = {
		detail: "",
		retryable: !1
	}, i$2 = e$2(t);
	if (e?.privyErrorCode === i.LINKED_TO_ANOTHER_USER && (o.detail = "This account has already been linked to another user."), e?.privyErrorCode === i.INVALID_CREDENTIALS && (o.retryable = !0, o.detail = "Something went wrong. Try again."), e.privyErrorCode === i.OAUTH_USER_DENIED && (o.detail = `Retry and check ${i$2} to finish connecting your account.`, o.retryable = !0), e?.privyErrorCode === i.TOO_MANY_REQUESTS && (o.detail = "Too many requests. Please wait before trying again."), e?.privyErrorCode === i.TOO_MANY_REQUESTS && e.message.includes("provider rate limit")) o.detail = `Request limit reached for ${k(t, r).name}. Please wait a moment and try again.`;
	if (e?.privyErrorCode === i.OAUTH_ACCOUNT_SUSPENDED) o.detail = `Your ${k(t, r).name} account is suspended. Please try another login method.`;
	return e?.privyErrorCode === i.CANNOT_LINK_MORE_OF_TYPE && (o.detail = "You cannot authorize more than one account for this user."), e?.privyErrorCode === i.OAUTH_UNEXPECTED && t.startsWith("privy:") && (o.detail = "Something went wrong. Please try again."), o;
}
var I = ({ providerName: t, ProviderLogo: r, success: o, errorMessage: i, onRetry: n$2 }) => {
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: o ? `Successfully connected with ${t}` : i ? i.message : `Verifying connection to ${t}`,
		subtitle: o ? "You're good to go!" : i ? i.detail : "Just a few moments more",
		icon: r,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: o,
			fail: !!i
		},
		secondaryCta: i?.retryable && n$2 ? {
			label: "Retry",
			onClick: n$2
		} : void 0,
		watermark: !0
	});
}, L = {
	component: () => {
		let { authenticated: t, logout: i$3, ready: a$1, user: s } = k$1(), { setModalData: m, navigate: c, resetNavigation: l$3 } = g$1(), d = le(), { getAuthMeta: p, initLoginWithOAuth: u, loginWithOAuth: v, updateWallets: h, setReadyToTrue: y, closePrivyModal: g$2, createAnalyticsEvent: C } = l(), [_, O] = (0, import_react.useState)(!1), [R, N] = (0, import_react.useState)(void 0), L = p()?.provider || "google", P = "telegram" === L ? "google" : L, { name: x, component: D } = k(P, d.customOAuthProviders);
		return (0, import_react.useEffect)((() => {
			v(P).then((() => {
				O(!0), y(!0);
			})).catch(((e) => {
				if (y(!1), e?.privyErrorCode === i.ALLOWLIST_REJECTED) return N(void 0), l$3(), void c("AllowlistRejectionScreen");
				if (e?.privyErrorCode === i.USER_LIMIT_REACHED) return console.error(new l$1(e).toString()), N(void 0), l$3(), void c("UserLimitReachedScreen");
				if (e?.privyErrorCode === i.USER_DOES_NOT_EXIST) return N(void 0), l$3(), void c("AccountNotFoundScreen");
				if (e?.privyErrorCode === i.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return N(void 0), l$3(), m({ accountTransfer: {
					nonce: e.data?.data?.nonce,
					account: e.data?.data?.subject,
					displayName: e.data?.data?.account?.displayName,
					linkMethod: p()?.provider,
					embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress,
					oAuthUserInfo: e.data?.data?.otherUser?.oAuthUserInfo
				} }), void c("LinkConflictScreen");
				let { retryable: t, detail: r } = U(e, P, d.customOAuthProviders);
				N({
					retryable: t,
					detail: r,
					message: "Authentication failed"
				});
			})).finally((() => {
				Ir();
			}));
		}), [x, P]), (0, import_react.useEffect)((() => {
			if (a$1 && t && _ && s) {
				if (d?.legal.requireUsersAcceptTerms && !s.hasAcceptedTerms) {
					let e = setTimeout((() => {
						c("AffirmativeConsentScreen");
					}), g);
					return () => clearTimeout(e);
				}
				if (a(s, d.embeddedWallets)) {
					let e = setTimeout((() => {
						m({ createWallet: {
							onSuccess: () => {},
							onFailure: (e) => {
								console.error(e), C({
									eventName: "embedded_wallet_creation_failure_logout",
									payload: {
										error: e,
										provider: P,
										screen: "OAuthStatusScreen"
									}
								}), i$3();
							},
							callAuthOnSuccessOnClose: !0
						} }), c("EmbeddedWalletOnAccountCreateScreen");
					}), g);
					return () => clearTimeout(e);
				}
				{
					let e = setTimeout((() => g$2({
						shouldCallAuthOnSuccess: !0,
						isSuccess: !0
					})), g);
					return h(), () => clearTimeout(e);
				}
			}
		}), [
			a$1,
			t,
			_,
			s
		]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
			providerName: x,
			ProviderLogo: D,
			success: _,
			errorMessage: R,
			onRetry: R?.retryable ? () => {
				Ir(), u(P), N(void 0);
			} : void 0
		});
	},
	isShownBeforeReady: !0
};
//#endregion
export { L as OAuthStatusScreen, L as default, I as OAuthStatusScreenView };

//# sourceMappingURL=OAuthStatusScreen-CHDiMsB2-NhyFKJWI.js.map