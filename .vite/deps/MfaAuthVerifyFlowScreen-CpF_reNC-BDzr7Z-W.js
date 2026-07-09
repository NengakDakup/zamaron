import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./ChevronDownIcon-BHypLY8Y.js";
import "./FingerPrintIcon-BpIhFzOh.js";
import "./ExclamationTriangleIcon-b7VoIo-L.js";
import "./PhoneIcon-Top24MYB.js";
import { i as q, n as O, r as Q, t as K } from "./to-ui-error-JJp4L8XM-cBILmct5.js";
//#region node_modules/@privy-io/react-auth/dist/esm/MfaAuthVerifyFlowScreen-CpF_reNC.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var u = { component: () => {
	let { user: u } = k(), d = le(), h = (0, import_react.useMemo)((() => u?.mfaMethods.filter(((o) => "passkey" !== o || !d.globalDisablePasskeys)) ?? []), [u?.mfaMethods, d.globalDisablePasskeys]), { data: j } = g(), [f, y] = (0, import_react.useState)(h[0]), [v, k$1] = (0, import_react.useState)(!1), [g$1, w] = (0, import_react.useState)(), [b, C] = (0, import_react.useState)();
	if ((0, import_react.useEffect)((() => {
		y(h[0]);
	}), [h]), !j?.mfaVerify) throw Error("Missing modal data for MFA verification screen.");
	let { onFailure: S, onSuccess: x, generateOptions: I, verifyTotpCode: M, verifyPasskey: P, verifySmsCode: A, sendSmsCode: E } = j.mfaVerify, B = async (o) => {
		if ("passkey" !== o) try {
			y(o), "sms" === o && (y(o), await E()), "totp" === o && y(o);
		} catch (o) {
			console.error(o);
		}
		else try {
			y(o);
			let e = await I();
			if (!e) throw Error("something went wrong");
			w(e), await P(e), k$1(!0), C(void 0), x();
		} catch (o) {
			C(Q(o));
		}
	}, F = async (o) => {
		C(void 0);
		try {
			if (!o || !f) return;
			if ("passkey" === f) {
				if (!g$1) throw Error("Missing passkey challenge");
				await P(g$1);
			} else "sms" === f ? await A(o) : "totp" === f && await M(o);
			C(void 0), k$1(!0), x();
		} catch (o) {
			throw Q(o).error;
		}
	}, V = () => {
		b || !v ? S(b?.error ?? Error("Canceled MFA verification.")) : x();
	}, D = (0, import_react.useRef)(!1);
	return (0, import_react.useEffect)((() => {
		!D.current && f && (D.current = !0, B(f).finally((() => {
			D.current = !1;
		})));
	}), [open]), u ? "passkey" === f ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(K, {
		account: u.linkedAccounts.filter(((o) => "passkey" === o.type && o.enrolledInMfa)).sort(((o, e) => e.firstVerifiedAt.valueOf() - o.firstVerifiedAt.valueOf()))[0],
		submitSuccess: v,
		hasBlockingError: b?.isBlocking ?? !1,
		error: b?.error,
		onClose: V,
		onBack: () => {
			y(void 0), C(void 0);
		},
		handleSubmit: () => F(g$1).catch(C)
	}) : "sms" === f || "totp" === f ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(O, {
		selectedMethod: f,
		submitSuccess: v,
		hasBlockingError: b?.isBlocking ?? !1,
		handleSubmitCode: F,
		onClose: V,
		onBack: h.length > 1 ? () => y(void 0) : void 0
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(q, {
		mfaMethods: h,
		onSelect: B,
		handleClose: V
	}) : null;
} };
//#endregion
export { u as MfaAuthVerifyFlowScreen, u as default };

//# sourceMappingURL=MfaAuthVerifyFlowScreen-CpF_reNC-BDzr7Z-W.js.map