import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import { j as Or, mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import { a as L } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import { Pn as getAddress, mr as isHex } from "./ccip-K-jgSw6Y.js";
import "./esm-B3XjN45Q.js";
import { Ct as R, It as p, O as gt, Xt as l$1, Yt as i$1, _t as F, bn as l, dn as k, dt as require_lib, mt as C, rt as P, wt as S } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { b as ci, f as Ut, k as qt } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { n as n$1 } from "./PrivyPluginContext-DA-yS5vO-BvnWOsE_.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$2 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a$1 } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
import { t as n$3 } from "./Link-DJ5gq9Di-CpdbTwzZ.js";
import { t as n$4 } from "./useI18n-xIkcAUSo-FMaVYayz.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ConnectionStatusScreen-DKYXvzAg.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var N = (e) => {
	let t = localStorage.getItem("-walletlink:https://www.walletlink.org:Addresses")?.split(" ").filter(((e) => isHex(e, { strict: !0 }))).map(((e) => getAddress(e)));
	return !!t?.length && !!e?.linkedAccounts.filter(((e) => "wallet" == e.type && t.includes(e.address))).length;
};
var x = (e) => e?.privyErrorCode === i$1.LINKED_TO_ANOTHER_USER ? F.ERROR_USER_EXISTS : e instanceof S && !e.details.default ? e.details : e instanceof R ? F.ERROR_TIMED_OUT : e?.privyErrorCode === i$1.CANNOT_LINK_MORE_OF_TYPE ? F.ERROR_USER_LIMIT_REACHED : F.ERROR_WALLET_CONNECTION, M = ({ walletLogo: o, title: i, subtitle: r, signSuccess: a, errorMessage: c, connectSuccess: l, separateConnectAndSign: s, signing: m, walletConnectRedirectUri: d, walletConnectFallbackUniversalUri: p, hasTabbedAway: u, showCoinbaseWalletResetCta: w, numRetries: h, onBack: f, onSign: C, onRetry: v, onCoinbaseReset: b, onDifferentWallet: T }) => {
	let { t: _ } = n$4(), E = w ? {
		label: "Use a different wallet",
		onClick: b,
		disabled: a
	} : c === F.ERROR_USER_EXISTS && f ? {
		label: "Use a different wallet",
		onClick: T
	} : l && !a && s ? {
		label: m ? "Signing" : "Sign with your wallet",
		onClick: C,
		disabled: m
	} : !a && c?.retryable && h < 2 ? {
		label: "Retry",
		onClick: v,
		disabled: !1
	} : a || c ? void 0 : {
		label: _("connectionStatus.connecting"),
		onClick: () => {},
		disabled: !0
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n$2, {
		title: i,
		subtitle: r,
		icon: o,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: a,
			fail: !!c
		},
		primaryCta: E,
		onBack: f,
		watermark: !0,
		children: !l && d && !u && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(B, { children: [
			_("connectionStatus.stillHere"),
			" ",
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$3, {
				href: d,
				target: "_blank",
				variant: "underlined",
				size: "sm",
				children: _("connectionStatus.tryConnectingAgain")
			}),
			p && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				" ",
				_("connectionStatus.or"),
				" ",
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$3, {
					href: p,
					target: "_blank",
					variant: "underlined",
					size: "sm",
					children: _("connectionStatus.useDifferentLink")
				})
			] })
		] })
	});
}, D = { component: () => {
	let t, [n, l$2] = (0, import_react.useState)(!1), [g$2, v] = (0, import_react.useState)(!1), [b, T] = (0, import_react.useState)(void 0), { authenticated: _, logout: O } = k(), { navigate: D, navigateBack: B, lastScreen: F$1, currentScreen: P$1, setModalData: q, data: X } = g$1(), H = le(), { t: z } = n$4(), { getAuthFlow: Q, walletConnectionStatus: Y, closePrivyModal: K, initLoginWithWallet: V, loginWithWallet: J, updateWallets: $, createAnalyticsEvent: G } = l(), { walletConnectors: Z } = k(), [ee, te] = (0, import_react.useState)(0), { user: ne } = k(), [oe] = (0, import_react.useState)(ne?.linkedAccounts.length || 0), [ie, re] = (0, import_react.useState)(""), [ae, ce] = (0, import_react.useState)(""), [le$1, se] = (0, import_react.useState)(!1), { hasTabbedAway: me } = function() {
		let [e, t] = (0, import_react.useState)(!1), n = (0, import_react.useCallback)((() => {
			document.hidden && t(!0);
		}), []);
		return (0, import_react.useEffect)((() => (document.addEventListener("visibilitychange", n), () => document.removeEventListener("visibilitychange", n))), [n]), {
			hasTabbedAway: e,
			reset: () => t(!1)
		};
	}(), { enabled: de, token: pe } = jr(), ue = P(Y?.connector?.walletClientType || "unknown"), ge = import_lib.isMobile && "wallet_connect_v2" === Y?.connector?.connectorType || import_lib.isMobile && "coinbase_wallet" === Y?.connector?.connectorType || import_lib.isMobile && "base_account" === Y?.connector?.connectorType || import_lib.isMobile && "injected" === Y?.connector?.connectorType && "phantom" === Y?.connector?.walletClientType || import_lib.isMobile && "solana_adapter" === Y?.connector?.connectorType && "mobile_wallet_adapter" === Y.connector.walletClientType, we = "connected" === Y?.status, he = "switching_to_supported_chain" === Y?.status;
	(0, import_react.useEffect)((() => {
		let e = Q(), t = e instanceof ci || e instanceof Or ? e : void 0;
		we && "solana" === Y.connector?.chainType && "phantom" === Y.connector?.walletClientType && n$1(L) && void 0 === X?.login?.isSigningInWithLedgerSolana ? D("ConnectLedgerScreen", !1) : (we && !t && (!de || pe || _ ? V(Y.connectedWallet, pe, X?.login?.disableSignup, X?.login?.isSigningInWithLedgerSolana ? "transaction" : "plain").then((() => {
			se(!0);
		})) : (q({ captchaModalData: {
			callback: (e) => V(Y.connectedWallet, e, X?.login?.disableSignup, X?.login?.isSigningInWithLedgerSolana ? "transaction" : "plain").then((() => {
				se(!0);
			})),
			userIntentRequired: !1,
			onSuccessNavigateTo: "ConnectionStatusScreen",
			onErrorNavigateTo: "ErrorScreen"
		} }), D("CaptchaScreen", !1))), t instanceof Or && X?.login?.isSigningInWithLedgerSolana && (t.messageType = "transaction"), t && ge && we && !t.preparedMessage ? t.buildMessage() : t && !ge && we && (g$2 || (async () => {
			v(!0), T(void 0);
			try {
				"wallet_connect_v2" === Y?.connector?.connectorType && "metamask" === Y?.connector?.walletClientType && await C(2500), await ye();
			} catch (e) {
				console.warn("Auto-prompted signature failed", e);
			} finally {
				v(!1);
			}
		})()));
	}), [
		ee,
		we,
		le$1
	]), (0, import_react.useEffect)((() => {
		if (ne && n) {
			let e = g - 500;
			if (H?.legal.requireUsersAcceptTerms && !ne.hasAcceptedTerms) {
				let t = setTimeout((() => {
					D("AffirmativeConsentScreen");
				}), e);
				return () => clearTimeout(t);
			}
			if (a$1(ne, H.embeddedWallets)) {
				let t = setTimeout((() => {
					q({ createWallet: {
						onSuccess: () => {},
						onFailure: (e) => {
							console.error(e), G({
								eventName: "embedded_wallet_creation_failure_logout",
								payload: {
									error: e,
									screen: "ConnectionStatusScreen"
								}
							}), O();
						},
						callAuthOnSuccessOnClose: !0
					} }), D("EmbeddedWalletOnAccountCreateScreen");
				}), e);
				return () => clearTimeout(t);
			}
			$();
			let t = setTimeout((() => K({
				shouldCallAuthOnSuccess: !0,
				isSuccess: !0
			})), g);
			return () => clearTimeout(t);
		}
	}), [ne, n]);
	let Se = (e) => {
		if (e?.privyErrorCode !== i$1.ALLOWLIST_REJECTED) {
			if (e?.privyErrorCode === i$1.USER_LIMIT_REACHED) return console.error(new l$1(e).toString()), void D("UserLimitReachedScreen");
			if (e?.privyErrorCode !== i$1.USER_DOES_NOT_EXIST) return e?.privyErrorCode === i$1.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce ? (q({ accountTransfer: {
				nonce: e.data?.data?.nonce,
				account: Q()?.meta.address,
				displayName: e.data?.data?.account?.displayName,
				externalWalletMetadata: {
					walletClientType: Q()?.meta.walletClientType,
					chainId: Q()?.meta.chainId,
					connectorType: Q()?.meta.connectorType
				},
				linkMethod: Q() instanceof ci ? "siwe" : "siws",
				embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress
			} }), void D("LinkConflictScreen")) : void T(x(e));
			D("AccountNotFoundScreen");
		} else D("AllowlistRejectionScreen");
	};
	async function ye() {
		try {
			await J(), l$2(!0);
		} catch (e) {
			Se(e);
		} finally {
			v(!1);
		}
	}
	(0, import_react.useEffect)((() => {
		Y?.connectError && Se(Y?.connectError);
	}), [Y]), ((e, t) => {
		let n = (0, import_react.useRef)((() => {}));
		(0, import_react.useEffect)((() => {
			n.current = e;
		})), (0, import_react.useEffect)((() => {
			if (null !== t) {
				let e = setInterval((() => n.current()), t || 0);
				return () => clearInterval(e);
			}
		}), [t]);
	})((() => {
		let e = "wallet_connect_v2" === fe && Y?.connector instanceof qt ? Y.connector.redirectUri : void 0;
		e && re(e);
		let t = "wallet_connect_v2" === fe && Y?.connector instanceof qt ? Y.connector.fallbackUniversalRedirectUri : void 0;
		t && ce(t);
	}), Y?.connector instanceof qt && !ie ? 500 : null);
	let fe = Y?.connector?.connectorType || "injected", Ce = Y?.connector?.walletClientType || "unknown", ve = ue?.metadata?.shortName || ue?.name || Y?.connector?.walletBranding.name || "Browser Extension", be = ue?.image_url?.md || Y?.connector?.walletBranding.icon || ((t) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ut, { ...t })), Te = "Browser Extension" === ve ? ve.toLowerCase() : ve;
	t = n ? z("connectionStatus.successfullyConnected", { walletName: Te }) : b ? z("connectionStatus.errorTitle", { errorMessage: b.message }) : he ? "Switching networks" : we ? g$2 && ge ? "Signing" : "Sign to verify" : `Waiting for ${Te}`;
	let _e = z("connectionStatus.checkOtherWindows");
	n ? _e = oe === (ne?.linkedAccounts.length || 0) ? "Wallet was already linked." : "You're good to go!" : ee >= 2 && b ? _e = "Unable to connect wallet" : b ? _e = b.detail : he ? _e = "Switch your wallet to the requested network." : we && ge ? _e = "Sign the message in your wallet to verify it belongs to you." : "metamask" === Ce && import_lib.isMobile ? _e = "Click continue to open and connect MetaMask." : "metamask" === Ce ? _e = "For the best experience, connect only one wallet at a time." : "wallet_connect" === fe ? _e = "Open your mobile wallet app to continue" : "coinbase_wallet" === fe ? p() || (_e = N(ne) ? "Continue with the Coinbase app. Not the right wallet? Reset your connection below." : "Confirm in the Coinbase app/popup to continue.") : X?.login?.isSigningInWithLedgerSolana && (_e = "Ledger requires a transaction to verify your identity. You'll sign a transaction that performs no onchain action.");
	let Ee = Z?.walletConnectors?.find(((e) => "coinbase_wallet" === e.walletClientType)), Re = "coinbase_wallet" === Ce && (N(ne) || b === F.ERROR_USER_EXISTS);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(M, {
		walletLogo: be,
		title: t,
		subtitle: _e,
		signSuccess: n,
		errorMessage: b,
		connectSuccess: we,
		separateConnectAndSign: ge,
		signing: g$2,
		walletConnectRedirectUri: ie,
		walletConnectFallbackUniversalUri: ae,
		hasTabbedAway: me,
		showCoinbaseWalletResetCta: Re,
		numRetries: ee,
		onBack: F$1 && P$1 !== F$1 ? B : void 0,
		onSign: () => {
			v(!0), ye();
		},
		onRetry: () => {
			te(ee + 1), T(void 0), we ? (v(!0), ye()) : Y?.connectRetry();
		},
		onCoinbaseReset: () => {
			Ee && Ee?.disconnect();
		},
		onDifferentWallet: B
	});
} };
var B = gt.p`
  text-align: center;
  color: var(--privy-color-foreground-2);
  font-size: 14px;
  line-height: 22px;
  margin: 16px 0;
`;
//#endregion
export { D as ConnectionStatusScreen, D as default, M as ConnectionStatusView, x as getErrorDetails };

//# sourceMappingURL=ConnectionStatusScreen-DKYXvzAg-D3D9N7II.js.map