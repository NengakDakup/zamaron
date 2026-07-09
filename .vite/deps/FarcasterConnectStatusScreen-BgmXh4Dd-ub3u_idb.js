import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { O as gt, Xt as l$1, Yt as i$1, bn as l, d as P, dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as Check } from "./check-BXS_iFBq.js";
import { t as Copy } from "./copy-C4p7yyxP.js";
import { t as $$1 } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a$1 } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
import { n as require_browser, t as C } from "./QrCode-BxAVhbx2-DUPHewxl.js";
import { t as l$2 } from "./farcaster-DPlSjvF5-NmXDxHb6.js";
import { t as r$1 } from "./LabelXs-oqZNqbm_-C4DFuLsB.js";
import { t as n$2 } from "./OpenLink-DZHy38vr-BmHL34B5.js";
//#region node_modules/@privy-io/react-auth/dist/esm/FarcasterConnectStatusScreen-BgmXh4Dd.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
require_browser();
var E = gt.div`
  width: 100%;
`, T = gt.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem;
  height: 56px;
  background: ${(e) => e.$disabled ? "var(--privy-color-background-2)" : "var(--privy-color-background)"};
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-md);

  &:hover {
    border-color: ${(e) => e.$disabled ? "var(--privy-color-foreground-4)" : "var(--privy-color-foreground-3)"};
  }
`, A = gt.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
`, L = gt.span`
  display: block;
  font-size: 16px;
  line-height: 24px;
  color: ${(e) => e.$disabled ? "var(--privy-color-foreground-2)" : "var(--privy-color-foreground)"};
  overflow: hidden;
  text-overflow: ellipsis;
  /* Use single-line truncation without nowrap to respect container width */
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;

  @media (min-width: 441px) {
    font-size: 14px;
    line-height: 20px;
  }
`, F = gt(L)`
  color: var(--privy-color-foreground-3);
  font-style: italic;
`, O = gt(r$1)`
  margin-bottom: 0.5rem;
`, _ = gt($$1)`
  && {
    gap: 0.375rem;
    font-size: 14px;
    flex-shrink: 0;
  }
`;
var I = ({ value: a, title: n, placeholder: s, className: l, showCopyButton: c = !0, truncate: d, maxLength: m = 40, disabled: h = !1 }) => {
	let [v, f] = (0, import_react.useState)(!1), g = d && a ? ((e, r, t) => {
		if ((e = e.startsWith("https://") ? e.slice(8) : e).length <= t) return e;
		if ("middle" === r) {
			let r = Math.ceil(t / 2) - 2, o = Math.floor(t / 2) - 1;
			return `${e.slice(0, r)}...${e.slice(-o)}`;
		}
		return `${e.slice(0, t - 3)}...`;
	})(a, d, m) : a;
	return (0, import_react.useEffect)((() => {
		if (v) {
			let e = setTimeout((() => f(!1)), 3e3);
			return () => clearTimeout(e);
		}
	}), [v]), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(E, {
		className: l,
		children: [n && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(O, { children: n }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(T, {
			$disabled: h,
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, { children: a ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(L, {
				$disabled: h,
				title: a,
				children: g
			}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(F, {
				$disabled: h,
				children: s || "No value"
			}) }), c && a && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(_, {
				onClick: function(e) {
					e.stopPropagation(), navigator.clipboard.writeText(a).then((() => f(!0))).catch(console.error);
				},
				size: "sm",
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, v ? { children: ["Copied", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Check, { size: 14 })] } : { children: ["Copy", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Copy, { size: 14 })] })
			})]
		})]
	});
}, R = ({ connectUri: t, loading: o, success: i, errorMessage: a, onBack: l, onClose: p, onOpenFarcaster: u }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, import_lib.isMobile || o ? import_lib.isIOS ? {
	title: a ? a.message : "Sign in with Farcaster",
	subtitle: a ? a.detail : "To sign in with Farcaster, please open the Farcaster app.",
	icon: l$2,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: i,
		fail: !!a
	},
	primaryCta: t && u ? {
		label: "Open Farcaster app",
		onClick: u
	} : void 0,
	onBack: l,
	onClose: p,
	watermark: !0
} : {
	title: a ? a.message : "Signing in with Farcaster",
	subtitle: a ? a.detail : "This should only take a moment",
	icon: l$2,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: i,
		fail: !!a
	},
	onBack: l,
	onClose: p,
	watermark: !0,
	children: t && import_lib.isMobile && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(U, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
		text: "Take me to Farcaster",
		url: t,
		color: "#8a63d2"
	}) })
} : {
	title: "Sign in with Farcaster",
	subtitle: "Scan with your phone's camera to continue.",
	onBack: l,
	onClose: p,
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(M, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)($, { children: t ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
		url: t,
		size: 275,
		squareLogoElement: l$2
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {}) }) }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(W, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(D, { children: "Or copy this link and paste it into a phone browser to open the Farcaster app." }), t && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
		value: t,
		truncate: "end",
		maxLength: 30,
		showCopyButton: !0,
		disabled: !0
	})] })] })
}), N = { component: () => {
	let { authenticated: e, logout: t, ready: n, user: s } = k(), { lastScreen: l$3, navigate: c, navigateBack: d, setModalData: m } = g$1(), p = le(), { getAuthFlow: u, loginWithFarcaster: h, closePrivyModal: v, createAnalyticsEvent: C } = l(), [S, E] = (0, import_react.useState)(void 0), [T, A] = (0, import_react.useState)(!1), [L, F] = (0, import_react.useState)(!1), O = (0, import_react.useRef)([]), _ = u(), I = _?.meta.connectUri;
	return (0, import_react.useEffect)((() => {
		let e = Date.now(), r = setInterval((async () => {
			let t = await _.pollForReady.execute(), o = Date.now() - e;
			if (t) {
				clearInterval(r), A(!0);
				try {
					await h(), F(!0);
				} catch (e) {
					let r = {
						retryable: !1,
						message: "Authentication failed"
					};
					if (e?.privyErrorCode === i$1.ALLOWLIST_REJECTED) return void c("AllowlistRejectionScreen");
					if (e?.privyErrorCode === i$1.USER_LIMIT_REACHED) return console.error(new l$1(e).toString()), void c("UserLimitReachedScreen");
					if (e?.privyErrorCode === i$1.USER_DOES_NOT_EXIST) return void c("AccountNotFoundScreen");
					if (e?.privyErrorCode === i$1.LINKED_TO_ANOTHER_USER) r.detail = e.message ?? "This account has already been linked to another user.";
					else {
						if (e?.privyErrorCode === i$1.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return m({ accountTransfer: {
							nonce: e.data?.data?.nonce,
							account: e.data?.data?.subject,
							displayName: e.data?.data?.account?.displayName,
							linkMethod: "farcaster",
							embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress,
							farcasterEmbeddedAddress: e.data?.data?.otherUser?.farcasterEmbeddedAddress
						} }), void c("LinkConflictScreen");
						e?.privyErrorCode === i$1.INVALID_CREDENTIALS ? (r.retryable = !0, r.detail = "Something went wrong. Try again.") : e?.privyErrorCode === i$1.TOO_MANY_REQUESTS && (r.detail = "Too many requests. Please wait before trying again.");
					}
					E(r);
				}
			} else o > 12e4 && (clearInterval(r), E({
				retryable: !0,
				message: "Authentication failed",
				detail: "The request timed out. Try again."
			}));
		}), 2e3);
		return () => {
			clearInterval(r), O.current.forEach(((e) => clearTimeout(e)));
		};
	}), []), (0, import_react.useEffect)((() => {
		if (n && e && L && s) {
			if (p?.legal.requireUsersAcceptTerms && !s.hasAcceptedTerms) {
				let e = setTimeout((() => {
					c("AffirmativeConsentScreen");
				}), g);
				return () => clearTimeout(e);
			}
			L && (a$1(s, p.embeddedWallets) ? O.current.push(setTimeout((() => {
				m({ createWallet: {
					onSuccess: () => {},
					onFailure: (e) => {
						console.error(e), C({
							eventName: "embedded_wallet_creation_failure_logout",
							payload: {
								error: e,
								screen: "FarcasterConnectStatusScreen"
							}
						}), t();
					},
					callAuthOnSuccessOnClose: !0
				} }), c("EmbeddedWalletOnAccountCreateScreen");
			}), 1400)) : O.current.push(setTimeout((() => v({
				shouldCallAuthOnSuccess: !0,
				isSuccess: !0
			})), 1400)));
		}
	}), [
		L,
		n,
		e,
		s
	]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(R, {
		connectUri: I,
		loading: T,
		success: L,
		errorMessage: S,
		onBack: l$3 ? d : void 0,
		onClose: v,
		onOpenFarcaster: () => {
			I && (window.location.href = I);
		}
	});
} };
var U = gt.div`
  margin-top: 24px;
`, M = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`, $ = gt.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`, W = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`, D = gt.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`, z = gt.div`
  position: relative;
  width: 82px;
  height: 82px;
`;
//#endregion
export { N as FarcasterConnectStatusScreen, N as default, R as FarcasterConnectStatusView };

//# sourceMappingURL=FarcasterConnectStatusScreen-BgmXh4Dd-ub3u_idb.js.map