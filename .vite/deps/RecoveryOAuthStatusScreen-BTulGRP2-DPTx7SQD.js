import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Tt as pa, y as Ir } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { $t as r$1, I as f, N as u, Qt as o$1, Yt as i$1, bn as l, dn as k, dt as require_lib, un as h } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { O as oi } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { h as N, ht as k$1, m as M$1, p as L, xt as y, yt as v } from "./paths-BH8W4zMc-D-DKkH7g.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { c as m, l as u$1, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { n as o$2 } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { n as e$1, r as o$3, t as d } from "./styles-BsotlekN-CZdCyN1d.js";
//#region node_modules/@privy-io/react-auth/dist/esm/RecoveryOAuthStatusScreen-BTulGRP2.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
async function S({ url: e, popup: t, provider: r }) {
	return t.location = e, new Promise(((e, r) => {
		function o() {
			t?.close(), window.removeEventListener("message", a);
		}
		function a(t) {
			t.data && ("PRIVY_OAUTH_RESPONSE" === t.data.type && t.data.stateCode && t.data.authorizationCode && (e(t.data), o()), "https://cdn.apple-cloudkit.com" === t.origin && t.data.ckSession && (e({
				type: "PRIVY_OAUTH_RESPONSE",
				ckWebAuthToken: t.data.ckSession
			}), o()), "PRIVY_OAUTH_ERROR" === t.data.type && (r(t.data.error), o()));
		}
		window.addEventListener("message", a);
	}));
}
async function I({ api: e, provider: t, stateCode: r, codeVerifier: o, authorizationCode: a }) {
	if (!a || !r) throw new r$1("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling authenicate.");
	if ("undefined" === a) throw new r$1("User denied confirmation during OAuth flow");
	try {
		return (await e.post(N, {
			authorization_code: a,
			state_code: r,
			code_verifier: o,
			provider: t
		})).access_token;
	} catch (e) {
		let t = o$1(e);
		if (t.privyErrorCode) throw new r$1(t.message || "Invalid code during OAuth flow.", void 0, t.privyErrorCode);
		if ("User denied confirmation during OAuth flow" === t.message) throw new r$1("Invalid code during oauth flow.", void 0, i$1.OAUTH_USER_DENIED);
		throw new r$1("Invalid code during OAuth flow.", void 0, i$1.UNKNOWN_AUTH_ERROR);
	}
}
async function M({ api: e, provider: t }) {
	let r = v(), o = k$1(), a = await y(r);
	try {
		return "icloud" === t ? { url: (await e.post(M$1, { client_type: "web" })).url } : {
			url: (await e.post(L, {
				redirect_to: window.location.href,
				code_challenge: a,
				state_code: o
			})).url,
			codeVerifier: r,
			stateCode: o,
			provider: t
		};
	} catch (e) {
		throw o$1(e);
	}
}
var U = {
	"google-drive": {
		name: "Google Drive",
		component: e$1
	},
	icloud: {
		name: "iCloud",
		component: d
	}
};
var W = { component: () => {
	let { logout: w } = k(), { navigate: f$1, setModalData: _, data: A } = g$1(), { closePrivyModal: E, createAnalyticsEvent: g$2 } = l(), { execute: C } = (() => {
		let { client: e, walletProxy: t, refreshSessionAndUser: r } = l(), { data: o } = g$1(), { user: a } = k(), i = u(), { create: c } = pa();
		return { execute: async ({ provider: s, action: n, popup: l, shouldCreateEth: d, shouldCreateSol: p }) => {
			let m, u;
			if (!e) throw new r$1("Missing client");
			function w(t) {
				if (!t && e) throw e.createAnalyticsEvent({
					eventName: "recovery_oauth_error",
					payload: {
						error: "Unable to open recovery OAuth popup",
						provider: s
					}
				}), new r$1("Recovery OAuth failed");
			}
			switch (s) {
				case "google-drive": {
					let t, r, { url: o, codeVerifier: a, stateCode: i } = await M({
						api: e.api,
						provider: s
					});
					w(o);
					try {
						let a = await S({
							url: o,
							popup: l,
							provider: s
						});
						if (t = a.stateCode, r = a.authorizationCode, t !== i) throw e.createAnalyticsEvent({
							eventName: "possible_phishing_attempt",
							payload: {
								provider: s,
								storedStateCode: i ?? "",
								returnedStateCode: t ?? ""
							}
						}), new r$1("Unexpected auth flow. This may be a phishing attempt.", void 0, i$1.OAUTH_UNEXPECTED);
					} catch (t) {
						throw e.createAnalyticsEvent({
							eventName: "recovery_oauth_error",
							payload: {
								error: t.toString(),
								provider: s
							}
						}), new r$1("Recovery OAuth failed");
					}
					[m, u] = await Promise.all([e.getAccessToken(), I({
						api: e.api,
						provider: s,
						codeVerifier: a,
						stateCode: t,
						authorizationCode: r
					})]);
					break;
				}
				case "icloud": {
					let { url: t } = await M({
						api: e.api,
						provider: s
					});
					w(t);
					let { ckWebAuthToken: r } = await S({
						url: t,
						popup: l,
						provider: s
					});
					u = r, m = await e.getAccessToken();
				}
			}
			if (!t) throw new r$1("Cannot connect to wallet proxy");
			if (!m) throw new r$1("Unable to authorize user");
			switch (n) {
				case "recover": {
					let r = o?.recoverWallet?.entropyId, a = o?.recoverWallet?.entropyIdVerifier;
					if (!r || !a) throw new r$1("Recovery OAuth failed");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_recovery_started",
						payload: {
							walletAddress: r,
							recoveryMethod: s
						}
					}), await t.recover({
						accessToken: m,
						entropyId: r,
						entropyIdVerifier: a,
						recoveryAccessToken: u
					}), e.createAnalyticsEvent({
						eventName: "embedded_wallet_recovery_completed",
						payload: {
							walletAddress: r,
							recoveryMethod: s
						}
					});
					break;
				}
				case "create-wallet": {
					let t;
					if (e.createAnalyticsEvent({ eventName: "embedded_wallet_creation_started" }), d && p) t = await c({
						recoveryMethod: s,
						recoveryAccessToken: u,
						chainType: "ethereum",
						walletIndex: 0,
						latestUser: a
					}), t = await c({
						chainType: "solana",
						walletIndex: 0,
						latestUser: t.user
					});
					else if (p) t = await c({
						recoveryMethod: s,
						recoveryAccessToken: u,
						chainType: "solana",
						walletIndex: 0,
						latestUser: a
					});
					else {
						if (!d) throw Error("Invalid args to create wallet");
						t = await c({
							recoveryMethod: s,
							recoveryAccessToken: u,
							chainType: "ethereum",
							walletIndex: 0,
							latestUser: a
						});
					}
					if (!t) throw i("createWallet", "onError", i$1.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to create wallet");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_creation_completed",
						payload: { walletAddress: t.account.address }
					}), i("createWallet", "onSuccess", { wallet: t.account });
					break;
				}
				case "set-recovery": {
					let o = h(a);
					if (!o) throw i("setWalletRecovery", "onError", i$1.EMBEDDED_WALLET_NOT_FOUND), Error("Embedded wallet not found");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_set_recovery_started",
						payload: {
							walletAddress: o.address,
							existingRecoveryMethod: o.recoveryMethod,
							targetRecoveryMethod: s
						}
					});
					let { entropyId: c, entropyIdVerifier: n } = f(a);
					await t.setRecovery({
						accessToken: m,
						entropyId: c,
						entropyIdVerifier: n,
						recoveryMethod: s,
						recoveryAccessToken: u
					});
					let l = h(await r());
					if (!l) throw i("createWallet", "onError", i$1.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to set recovery on wallet");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_set_recovery_completed",
						payload: {
							walletAddress: o.address,
							existingRecoveryMethod: o.recoveryMethod,
							targetRecoveryMethod: s
						}
					}), i("setWalletRecovery", "onSuccess", {
						method: s,
						wallet: l
					});
					break;
				}
				default: throw new r$1("Unsupported recovery action");
			}
		} };
	})(), [O, x] = (0, import_react.useState)(!1), { provider: W, action: P, isInAccountCreateFlow: D, shouldCreateEth: V, shouldCreateSol: L } = A?.recoveryOAuthStatus ?? {}, [z, H] = (0, import_react.useState)(void 0), [$, B] = (0, import_react.useState)("create-wallet" === P);
	if ("user-passcode" === W) throw Error("RecoveryOAuthScreen should never be called with a wallet that specifies recoveryMethod: `user-passcode`");
	let F = U[W].name, G = U[W].component, K = A?.recoverWallet?.onCompleteNavigateTo, Y = new oi((async (e = "create-wallet") => (B(!0), new Promise(((t, r) => {
		setTimeout((async () => {
			try {
				await C({
					provider: W,
					action: e,
					popup: window.open(),
					shouldCreateEth: V,
					shouldCreateSol: L
				}), x(!0), t();
			} catch (t) {
				H({
					message: `${"recover" === e ? "Recovery" : "Back up"} with ${F} unsuccessful`,
					detail: "recover" === P ? `Please verify that you are selecting the ${F} account associated with your backup.` : "",
					retryable: !0
				}), r();
			}
		}), 0);
	})))));
	(0, import_react.useEffect)((() => {
		"recover" !== P && Y.execute(D ? "create-wallet" : "set-recovery");
	}), []), (0, import_react.useEffect)((() => {
		if (!O) return;
		let e = setTimeout((() => {
			D ? (_({ createWallet: {
				onSuccess: () => {},
				onFailure: (e) => {
					g$2({
						eventName: "embedded_wallet_creation_failure_logout",
						payload: {
							error: e,
							screen: "RecoveryOAuthScreen"
						}
					}), w();
				},
				callAuthOnSuccessOnClose: !0,
				shouldCreateEth: !1,
				shouldCreateSol: !1
			} }), f$1("EmbeddedWalletCreatedScreen")) : E({ shouldCallAuthOnSuccess: !1 });
		}), g);
		return () => clearTimeout(e);
	}), [O]);
	let X = (0, import_react.useCallback)((async () => {
		await Y.execute("recover"), K ? f$1(K) : x(!0);
	}), []), q = "google-drive" === W ? "Google Drive" : "Apple iCloud", Q = O && `Successfully ${"recover" === P ? "recovered" : "backed up"} with ${q}.` || z && z.message || `${"recover" === P ? "Recovering" : "Backing up"} with ${q}...`, J = z ? z.detail : "";
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {}),
		$ ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(o$3, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$2, {
			title: Q,
			icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(G, { style: {
				width: "38px",
				height: "38px"
			} }),
			description: J
		}), z && z?.retryable ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
			onClick: () => {
				Ir(), H(void 0), "create-wallet" === P ? Y.execute("create-wallet") : X();
			},
			disabled: !O && !z?.retryable,
			children: "Try again"
		}) : null] }) }) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(o$3, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$2, {
			title: "Confirm it's really you",
			icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(G, { style: {
				height: 42,
				width: 48
			} }),
			description: `To confirm your identity, please log in to ${q} where your account is backed up.`
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(m, {
			onClick: X,
			children: ["Confirm with ", q]
		})] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u$1, {})
	] });
} };
//#endregion
export { W as RecoveryOAuthScreen, W as default };

//# sourceMappingURL=RecoveryOAuthStatusScreen-BTulGRP2-DPTx7SQD.js.map