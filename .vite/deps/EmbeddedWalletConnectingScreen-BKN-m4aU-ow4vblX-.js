import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { ht as ki, n as $i } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { bn as l, dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as CircleX } from "./circle-x-D70QcGJE.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletConnectingScreen-BKN-m4aU.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var p = ({ connectionFailed: r, onClose: o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, r ? {
	title: "Something went wrong",
	subtitle: "We're on it. Please try again later.",
	icon: CircleX,
	iconVariant: "error",
	primaryCta: {
		label: "Close",
		onClick: o
	},
	watermark: !0
} : {
	title: "Connecting to your wallet",
	subtitle: "Please wait...",
	iconVariant: "loading",
	showClose: !0,
	onClose: o,
	watermark: !1
}), d = { component: () => {
	let { authenticated: t, user: l$1 } = k(), { client: d, closePrivyModal: u, createAnalyticsEvent: y, walletProxy: v } = l(), { navigate: h, data: f, setModalData: w, onUserCloseViaDialogOrKeybindRef: j } = g(), b = (0, import_react.useMemo)((() => Date.now()), []), [g$1, C] = (0, import_react.useState)(!1), { onCompleteNavigateTo: k$1, onFailure: A, shouldForceMFA: I, entropyId: x, entropyIdVerifier: P, recoveryMethod: S, connectingWalletAddress: T, isUnifiedWallet: V = !1 } = f?.connectWallet ?? {}, F = (e) => {
		g$1 || (C(!0), A("string" == typeof e ? Error(e) : e));
	};
	(0, import_react.useEffect)((() => {
		let e;
		return t ? v ? ((async () => {
			let t = await d.getAccessToken();
			if (!t) return F("User must be authenticated and have a Privy wallet before it can be connected");
			try {
				if (!V) {
					if (!x || !P) return F("For on-device first-class chain wallets, entropyId and entropyIdVerifier are required");
					await v.connect({
						accessToken: t,
						entropyId: x,
						entropyIdVerifier: P
					});
				}
				I && await v.verifyMfa({ accessToken: t });
				let r = (Date.now() - b) / 1e3;
				"EmbeddedWalletKeyExportScreen" === k$1 && r < 1 ? e = setTimeout((() => {
					h(k$1, !1);
				}), 1e3 * (1 - r)) : h(k$1, !1);
			} catch (e) {
				if (ki(e) && "privy" === S) {
					let e = await d.getAccessToken();
					if (!e) return F("User must be authenticated and have a Privy wallet before it can be recovered");
					try {
						y({
							eventName: "embedded_wallet_pinless_recovery_started",
							payload: { walletAddress: T }
						});
						(await v?.recover({
							accessToken: e,
							entropyId: x,
							entropyIdVerifier: P
						}))?.entropyId || F(Error("Unable to recover wallet")), k$1 ? h(k$1) : u({ shouldCallAuthOnSuccess: !1 }), y({
							eventName: "embedded_wallet_recovery_completed",
							payload: { walletAddress: T }
						}), h(k$1);
					} catch (e) {
						F("An error has occurred, please try again.");
					}
				} else ki(e) && "privy" !== S && "privy-v2" !== S ? (w({
					...f,
					recoverWallet: {
						entropyId: x,
						entropyIdVerifier: P,
						onCompleteNavigateTo: k$1,
						onFailure: A
					},
					recoveryOAuthStatus: {
						provider: S,
						action: "recover",
						isInAccountCreateFlow: !1,
						shouldCreateEth: !1,
						shouldCreateSol: !1
					}
				}), h($i(S))) : F(e);
			}
		})(), () => clearTimeout(e)) : void 0 : F("User must be authenticated and have a Privy wallet before it can be connected");
	}), [
		t,
		l$1,
		v
	]);
	let M = () => {
		F("User exited before wallet could be connected"), u({ shouldCallAuthOnSuccess: !1 });
	};
	return j.current = M, /*#__PURE__*/ (0, import_jsx_runtime.jsx)(p, {
		connectionFailed: g$1,
		onClose: M
	});
} };
//#endregion
export { d as EmbeddedWalletConnectingScreen, d as default, p as EmbeddedWalletConnectingView };

//# sourceMappingURL=EmbeddedWalletConnectingScreen-BKN-m4aU-ow4vblX-.js.map