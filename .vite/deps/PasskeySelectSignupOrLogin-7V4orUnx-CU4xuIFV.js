import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as FingerprintPattern } from "./fingerprint-pattern-B-NhPpsL.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/PasskeySelectSignupOrLogin-7V4orUnx.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var s = ({ title: o = "Log in or create a new account?", subtitle: i = "Create a new account with a passkey or use a passkey to log in to an existing account.", onSignup: r, onLogin: s }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: o,
	subtitle: i,
	icon: FingerprintPattern,
	primaryCta: {
		label: "Create new account",
		onClick: r
	},
	secondaryCta: {
		label: "Log in with a passkey",
		onClick: s
	},
	watermark: !0
}), n = { component: () => {
	let { enabled: e, token: a } = jr(), { navigate: n, setModalData: m } = g(), { initSignupWithPasskey: p, initLoginWithPasskey: c } = l();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(s, {
		onSignup: async () => {
			e && !a ? (m({
				passkeyAuthModalData: { passkeySignupFlow: !0 },
				captchaModalData: {
					callback: (t) => p({
						captchaToken: t,
						withPrivyUi: !0
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "PasskeyStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				}
			}), n("CaptchaScreen")) : (await p({
				withPrivyUi: !0,
				captchaToken: a
			}), m({ passkeyAuthModalData: { passkeySignupFlow: !0 } }), n("PasskeyStatusScreen"));
		},
		onLogin: async () => {
			e && !a ? (m({
				passkeyAuthModalData: { passkeySignupFlow: !1 },
				captchaModalData: {
					callback: (t) => c({
						captchaToken: t,
						withPrivyUi: !0
					}),
					userIntentRequired: !1,
					onSuccessNavigateTo: "PasskeyStatusScreen",
					onErrorNavigateTo: "ErrorScreen"
				}
			}), n("CaptchaScreen")) : (await c({
				withPrivyUi: !0,
				captchaToken: a
			}), m({ passkeyAuthModalData: { passkeySignupFlow: !1 } }), n("PasskeyStatusScreen"));
		}
	});
} };
//#endregion
export { n as PasskeySelectSignupOrLogin, n as default, s as PasskeySelectSignupOrLoginView };

//# sourceMappingURL=PasskeySelectSignupOrLogin-7V4orUnx-CU4xuIFV.js.map