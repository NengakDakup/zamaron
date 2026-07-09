import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { $t as r$1, Yt as i, bn as l, dt as require_lib, en as s, f as Q } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { O as oi } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
//#region node_modules/@privy-io/react-auth/dist/esm/CrossAppAuthScreen-nbIqfMY_.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var h = ({ providerApp: t, success: o, error: i, onClose: a }) => {
	let { title: s, subtitle: n$1 } = (0, import_react.useMemo)((() => o ? {
		title: `Successfully connected with ${t.name}`,
		subtitle: "You're good to go!"
	} : i ? {
		title: "Authentication failed",
		subtitle: i.message
	} : {
		title: `Connecting to ${t.name}`,
		subtitle: `Please check the pop-up from ${t.name} to continue`
	}), [
		o,
		i,
		t.name
	]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: s,
		subtitle: n$1,
		icon: t.logoUrl,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: o,
			fail: !!i
		},
		onBack: a,
		watermark: !0
	});
}, j = {
	component: () => {
		let r = le(), { data: f, navigate: j, setModalData: v, onUserCloseViaDialogOrKeybindRef: y } = g$1(), { crossAppAuthFlow: g$2, updateWallets: A, closePrivyModal: S, createAnalyticsEvent: b } = l(), { logout: w } = Q(), [C, I] = (0, import_react.useState)({}), k = f?.crossAppAuth, x = new r$1(`There was an issue connecting your ${k?.name} account. Please try again.`), T = new oi((async (e) => {
			if (k?.popup) try {
				I({ data: await g$2({
					appId: e,
					popup: k.popup,
					action: k.action,
					disableSignup: k.disableSignup
				}) });
			} catch (e) {
				if (e instanceof r$1) I({ error: e });
				else if (e instanceof s) {
					if (e.privyErrorCode === i.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return v({ accountTransfer: {
						nonce: e.data?.data?.nonce,
						account: e.data?.data?.subject,
						displayName: e.data?.data?.account?.displayName,
						linkMethod: `privy:${k.appId}`,
						embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress,
						oAuthUserInfo: e.data?.data?.otherUser?.oAuthUserInfo
					} }), void j("LinkConflictScreen");
					k.popup && k.popup.close(), I({ error: x });
				} else I({ error: x });
			}
			else I({ error: x });
		})), U = () => {
			C.data && (A(), k?.onSuccess(C.data), S({
				shouldCallAuthOnSuccess: !0,
				isSuccess: !0
			})), k?.onError(C.error ?? new r$1("User canceled flow")), S({
				shouldCallAuthOnSuccess: !1,
				isSuccess: !1
			});
		};
		return y.current = U, (0, import_react.useEffect)((() => {
			k?.appId?.length && T.execute(k.appId);
		}), [k?.appId]), (0, import_react.useEffect)((() => {
			if (!C.data) return;
			let e = C.data;
			if (r.legal.requireUsersAcceptTerms && !e.hasAcceptedTerms) {
				let e = setTimeout((() => {
					j("AffirmativeConsentScreen");
				}), g);
				return () => clearTimeout(e);
			}
			if (a(e, r.embeddedWallets)) {
				let e = setTimeout((() => {
					v({ createWallet: {
						onSuccess: () => {},
						onFailure: (e) => {
							console.error(e), b({
								eventName: "embedded_wallet_creation_failure_logout",
								payload: {
									error: e,
									provider: `privy:${k?.appId}`,
									screen: "CrossAppAuthScreen"
								}
							}), w();
						},
						callAuthOnSuccessOnClose: !0
					} }), j("EmbeddedWalletOnAccountCreateScreen");
				}), g);
				return () => clearTimeout(e);
			}
			let t = setTimeout(U, g);
			return () => clearTimeout(t);
		}), [C.data]), k?.appId ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, {
			providerApp: {
				id: k?.appId,
				logoUrl: k?.logoUrl,
				name: k?.name
			},
			success: !!C.data,
			error: C.error,
			onClose: U
		}) : (console.warn("Missing data for Screen"), null);
	},
	isShownBeforeReady: !0
};
//#endregion
export { j as CrossAppAuthScreen, j as default, h as CrossAppAuthScreenView };

//# sourceMappingURL=CrossAppAuthScreen-nbIqfMY_-CMi74MGm.js.map