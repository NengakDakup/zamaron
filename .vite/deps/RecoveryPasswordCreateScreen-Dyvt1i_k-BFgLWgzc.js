import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Tt as pa } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { bn as l, dn as k, dt as require_lib, qt as c } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { O as oi } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./KeyIcon-D2NbMnA8.js";
import "./EyeIcon-FHiVD2hw.js";
import "./ExclamationTriangleIcon-b7VoIo-L.js";
import "./CheckCircleIcon-DDZ_p4Vy.js";
import { n as ue, r as require_es5, t as oe } from "./SetWalletPasswordForm-B4kN2AUp-Br4zJQzo.js";
//#region node_modules/@privy-io/react-auth/dist/esm/RecoveryPasswordCreateScreen-Dyvt1i_k.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
require_es5();
var u = { component: () => {
	let { navigate: u, data: d, onUserCloseViaDialogOrKeybindRef: h } = g(), w = le(), [y, j] = (0, import_react.useState)(""), [v, f] = (0, import_react.useState)(!1), [g$1, C] = (0, import_react.useState)(), [x, I] = (0, import_react.useState)(null), { create: b } = pa(), { authenticated: P, user: S } = k(), { closePrivyModal: k$1, isNewUserThisSession: A, initializeWalletProxy: U } = l(), { onSuccess: E, onFailure: M, callAuthOnSuccessOnClose: T, shouldCreateEth: O, shouldCreateSol: W } = d.createWallet, [D, L] = (0, import_react.useState)(null), R = new oi((async () => {
		try {
			let e;
			if (O && W) e = await b({
				recoveryMethod: "user-passcode",
				recoveryPassword: g$1,
				chainType: "ethereum",
				walletIndex: 0,
				latestUser: S
			}), e = await b({
				chainType: "solana",
				walletIndex: 0,
				latestUser: e.user
			});
			else if (W) e = await b({
				recoveryMethod: "user-passcode",
				recoveryPassword: g$1,
				chainType: "solana",
				walletIndex: 0,
				latestUser: S
			});
			else {
				if (!O) throw Error("Invalid args to create wallet");
				e = await b({
					recoveryMethod: "user-passcode",
					recoveryPassword: g$1,
					chainType: "ethereum",
					walletIndex: 0,
					latestUser: S
				});
			}
			L(e), A ? u("EmbeddedWalletCreatedScreen") : (E(e), k$1({ shouldCallAuthOnSuccess: T }));
		} catch (e) {
			j(e.message);
		}
	}));
	(0, import_react.useEffect)((() => {
		x || U(3e4).then(((e) => I(e)));
	}), [x]), (0, import_react.useEffect)((() => {
		if (!P || !S) return u("LandingScreen"), void M(Error("User must be authenticated before creating a Privy wallet"));
	}), [P]), h.current = () => null;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ue, {
		config: { initiatedBy: "automatic" },
		appName: w?.name || "privy",
		loading: !x,
		buttonLoading: v,
		buttonHideAnimations: !D && v,
		isResettingPassword: !1,
		error: y,
		password: g$1 || "",
		onClose: () => {
			D && "user-passcode" !== D.account.recoveryMethod ? (M(new c("User created a wallet but failed to set a password for it")), k$1({ shouldCallAuthOnSuccess: !1 })) : D ? (E(D), k$1({ shouldCallAuthOnSuccess: T })) : (M(new c("User wallet creation failed")), k$1({ shouldCallAuthOnSuccess: !1 }));
		},
		onPasswordChange: C,
		onPasswordGenerate: () => C(oe()),
		onSubmit: async () => (f(!0), R.execute().then((() => new Promise(((e) => setTimeout(e, 250))))).finally((() => f(!1))))
	});
} };
//#endregion
export { u as EmbeddedWalletPasswordCreateScreen, u as default };

//# sourceMappingURL=RecoveryPasswordCreateScreen-Dyvt1i_k-BFgLWgzc.js.map