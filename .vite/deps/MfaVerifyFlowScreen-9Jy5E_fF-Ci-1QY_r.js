import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { t as $a } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./ChevronDownIcon-BHypLY8Y.js";
import "./FingerPrintIcon-BpIhFzOh.js";
import "./ExclamationTriangleIcon-b7VoIo-L.js";
import "./PhoneIcon-Top24MYB.js";
import { i as q, n as O, r as Q, t as K } from "./to-ui-error-JJp4L8XM-cBILmct5.js";
//#region node_modules/@privy-io/react-auth/dist/esm/MfaVerifyFlowScreen-9Jy5E_fF.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var u = ({ onClose: u }) => {
	let { user: d } = k(), h = le(), j = (0, import_react.useMemo)((() => d?.mfaMethods.filter(((o) => "passkey" !== o || !h.globalDisablePasskeys)) ?? []), [d?.mfaMethods, h.globalDisablePasskeys]), [f, v] = (0, import_react.useState)(j[0] ?? null), { init: y, cancel: k$1, submit: g } = $a(), [b, w] = (0, import_react.useState)(!1), [x, C] = (0, import_react.useState)(null), [I, P] = (0, import_react.useState)();
	(0, import_react.useEffect)((() => {
		v(j[0] ?? null);
	}), [j]);
	let S = (0, import_react.useRef)(!1);
	async function M(o) {
		P(void 0);
		try {
			if (!o || !f) return;
			await g(f, o), w(!0), P(void 0), u();
		} catch (o) {
			throw Q(o).error;
		}
	}
	async function A(o) {
		if ("passkey" !== o) try {
			v(o), await y(o);
		} catch (o) {
			console.error(o);
		}
		else try {
			v(o);
			let t = await y(o);
			if (!t) throw Error("something went wrong");
			C(t), await g(o, t), w(!0), P(void 0), u();
		} catch (o) {
			P(Q(o));
		}
	}
	(0, import_react.useEffect)((() => {
		!S.current && f && (S.current = !0, A(f).finally((() => {
			S.current = !1;
		})));
	}), []);
	let B = () => {
		v(null), P(void 0), k$1(), u();
	};
	return d ? "passkey" === f ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(K, {
		account: d.linkedAccounts.filter(((o) => "passkey" === o.type && o.enrolledInMfa)).sort(((o, t) => t.firstVerifiedAt.valueOf() - o.firstVerifiedAt.valueOf()))[0],
		submitSuccess: b,
		hasBlockingError: I?.isBlocking ?? !1,
		error: I?.error,
		onClose: B,
		onBack: () => {
			v(null), P(void 0);
		},
		handleSubmit: () => M(x).catch(P)
	}) : f ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(O, {
		submitSuccess: b,
		hasBlockingError: I?.isBlocking ?? !1,
		handleSubmitCode: M,
		selectedMethod: f,
		onClose: B,
		onBack: j.length > 1 ? () => v(null) : void 0
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(q, {
		mfaMethods: j,
		onSelect: A,
		handleClose: B
	}) : null;
};
//#endregion
export { u as MfaVerifyFlowScreen, u as default };

//# sourceMappingURL=MfaVerifyFlowScreen-9Jy5E_fF-Ci-1QY_r.js.map