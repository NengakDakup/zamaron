import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, K as t } from "./context-CwQoLGKR-k5GKgxbg.js";
import { T as La, Tt as pa, Wt as zi, o as Ca, rt as da } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { bn as l, dn as k, dt as require_lib, qt as c } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { O as oi } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as d } from "./PrivyPluginContext-DA-yS5vO-BvnWOsE_.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as CircleX } from "./circle-x-D70QcGJE.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletOnAccountCreateScreen-Cr26eEv8.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var j = ({ errorMessage: r, onClose: o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, r ? {
	title: "Something went wrong",
	subtitle: r,
	icon: CircleX,
	iconVariant: "error",
	primaryCta: {
		label: "Close",
		onClick: o
	},
	watermark: !0
} : {
	title: "Creating your wallet",
	subtitle: "Please wait...",
	iconVariant: "loading",
	watermark: !1
}), f = { component: () => {
	let { setModalData: t$2, navigate: v, data: f, onUserCloseViaDialogOrKeybindRef: g$1 } = g(), C = le(), [b, x] = (0, import_react.useState)(""), { embeddedWallets: S } = le(), { authenticated: W, user: k$1 } = k(), { closePrivyModal: A, walletProxy: O, client: P } = l(), { onSuccess: I, onFailure: R, callAuthOnSuccessOnClose: M, shouldCreateEth: U, shouldCreateSol: E } = f.createWallet, K = d(), L = k$1 ? K(La)?.shouldCreateWallet({ user: k$1 }) : void 0, T = !!k$1 && da(k$1, C.embeddedWallets.ethereum.createOnLogin, L), V = !!k$1 && Ca(k$1, C.embeddedWallets.solana.createOnLogin, L), F = "legacy-embedded-wallets-only" === C.embeddedWallets.mode && !0 === C?.embeddedWallets.requireUserOwnedRecoveryOnCreate, [q, D] = (0, import_react.useState)(null), { create: X } = pa(), z = U ?? T, H = E ?? V, Q = new oi((async () => {
		let e = await P.getAccessToken();
		if (k$1 && e && O) try {
			let e, t$1 = await t(k$1.id, "ethereum"), r = await t(k$1.id, "solana");
			if (z && H) e = await X({
				chainType: "ethereum",
				walletIndex: 0,
				latestUser: k$1,
				idempotencyKey: t$1
			}), e = await X({
				chainType: "solana",
				walletIndex: 0,
				latestUser: e.user,
				idempotencyKey: r
			});
			else if (H) e = await X({
				chainType: "solana",
				walletIndex: 0,
				latestUser: k$1,
				idempotencyKey: r
			});
			else {
				if (!z) return void A({ shouldCallAuthOnSuccess: M });
				e = await X({
					chainType: "ethereum",
					walletIndex: 0,
					latestUser: k$1,
					idempotencyKey: t$1
				});
			}
			D(e), v("EmbeddedWalletCreatedScreen");
		} catch (e) {
			x(e.message);
		}
	}));
	return (0, import_react.useEffect)((() => W && k$1 ? F ? (t$2({
		...f,
		createWallet: {
			...f.createWallet,
			shouldCreateEth: z,
			shouldCreateSol: H
		},
		recoverySelection: {
			...f?.recoverySelection,
			isInAccountCreateFlow: !0,
			shouldCreateEth: z,
			shouldCreateSol: H
		}
	}), v(zi({
		walletAction: "create",
		showAutomaticRecovery: !1,
		availableRecoveryMethods: S.userOwnedRecoveryOptions,
		legacySetWalletPasswordFlow: !1,
		isResettingPassword: !1
	}))) : void Q.execute() : (v("LandingScreen"), void R(Error("User must be authenticated before creating a Privy wallet")))), [F, W]), g$1.current = () => null, (0, import_jsx_runtime.jsx)(j, {
		errorMessage: b || void 0,
		onClose: () => {
			q ? (I(q), A({ shouldCallAuthOnSuccess: M })) : (R(new c("User wallet creation failed")), A({ shouldCallAuthOnSuccess: !1 }));
		}
	});
} };
//#endregion
export { f as EmbeddedWalletOnAccountCreateScreen, f as default, j as EmbeddedWalletOnAccountCreateView };

//# sourceMappingURL=EmbeddedWalletOnAccountCreateScreen-Cr26eEv8-Cv6H0EPf.js.map