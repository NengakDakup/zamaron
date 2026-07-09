import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { l as Dr, mt as jr } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as CircleCheckBig } from "./circle-check-big-BSLxC7Ok.js";
import { t as CircleX } from "./circle-x-D70QcGJE.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/CaptchaScreen-BCnKOyi4.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var p = ({ status: i, title: o, description: s, userIntentRequired: n$1, retriesRemaining: m, hasSelectedCta: c, onContinue: p, onRetry: l }) => {
	let d = (0, import_react.useMemo)((() => {
		switch (i) {
			case "loading":
			default: return;
			case "success": return n$1 ? {
				label: c ? "Continuing..." : "Continue",
				onClick: p,
				disabled: c,
				loading: c
			} : void 0;
			case "error": return m > 0 ? {
				label: "Retry",
				onClick: l
			} : void 0;
		}
	}), [
		i,
		c,
		p,
		l
	]), j = (0, import_react.useMemo)((() => ({
		loading: "loading",
		ready: "subtle",
		disabled: "subtle",
		success: "success",
		error: "error"
	})[i] || "loading"), [i]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		icon: "loading" === i || "ready" === i ? void 0 : "success" === i ? CircleCheckBig : CircleX,
		iconVariant: j,
		title: o,
		subtitle: s,
		primaryCta: d,
		watermark: !0
	});
}, l = { component: () => {
	let { lastScreen: t, data: r, navigate: a, setModalData: u } = g(), { status: l, token: d, waitForResult: j, reset: y, execute: g$1 } = jr(), h = (0, import_react.useRef)([]), v = (e) => {
		h.current = [e, ...h.current];
	}, [f, C] = (0, import_react.useState)(!0);
	(0, import_react.useEffect)((() => (v(setTimeout(C, 1e3, !1)), () => {
		h.current.forEach(((e) => clearTimeout(e))), h.current = [];
	})), []);
	let [b, k] = (0, import_react.useState)(""), [w, R] = (0, import_react.useState)("Checking that you are a human..."), [S, x] = (0, import_react.useState)(!1), [I, T] = (0, import_react.useState)(3), A = r?.captchaModalData, P = async (e) => {
		try {
			await A?.callback(e), A?.onSuccessNavigateTo && a(A?.onSuccessNavigateTo, !1);
		} catch (e) {
			if (e instanceof Dr) return;
			u({ errorModalData: {
				error: e,
				previousScreen: t || "LandingScreen"
			} }), a(A?.onErrorNavigateTo || "ErrorScreen", !1);
		}
	};
	(0, import_react.useEffect)((() => {
		"success" === l ? v(setTimeout((async () => {
			let e = await j();
			!e || A?.userIntentRequired || P(e);
		}), 1e3)) : "ready" === l && v(setTimeout((() => {
			"ready" === l && g$1();
		}), 500));
	}), [l]), (0, import_react.useEffect)((() => {
		if (!f) switch (l) {
			case "success":
				k("Success!"), R("CAPTCHA passed successfully."), A?.userIntentRequired || setTimeout((() => {
					x(!0), P(d);
				}), 2e3);
				break;
			case "loading":
				k(""), R("Checking that you are a human...");
				break;
			case "error": k("Something went wrong"), R(I <= 0 ? "If you use an adblocker or VPN, try disabling and re-attempting." : "You did not pass CAPTCHA. Please try again.");
		}
	}), [
		l,
		f,
		S
	]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(p, {
		status: l,
		title: b,
		description: w,
		userIntentRequired: A?.userIntentRequired,
		retriesRemaining: I,
		hasSelectedCta: S,
		onContinue: () => {
			x(!0), P(d);
		},
		onRetry: async () => {
			if (I <= 0) return;
			T(((e) => e - 1)), y(), g$1();
			let e = await j();
			!e || A?.userIntentRequired || P(e);
		}
	});
} };
//#endregion
export { l as CaptchaScreen, l as default, p as CaptchaScreenView };

//# sourceMappingURL=CaptchaScreen-BCnKOyi4-DduGUgAU.js.map