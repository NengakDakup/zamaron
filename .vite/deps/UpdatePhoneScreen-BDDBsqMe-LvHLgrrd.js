import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l, dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as ForwardRef } from "./PhoneIcon-Top24MYB.js";
import { t as w } from "./ConnectPhoneForm-DOpPLfRT-BIfuTDLJ.js";
//#region node_modules/@privy-io/react-auth/dist/esm/UpdatePhoneScreen-BDDBsqMe.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var s = ({ title: i = "Update your phone number", subtitle: n$1 = "Add the phone number you'd like to use going forward. We'll send you a confirmation code", onSubmit: m, isSubmitting: s = !1 }) => {
	let [c, p] = (0, import_react.useState)(null);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: i,
		subtitle: n$1,
		icon: ForwardRef,
		primaryCta: {
			label: s ? "Submitting" : "Update",
			onClick: async () => {
				c?.qualifiedPhoneNumber && await m(c);
			},
			disabled: !c?.isValid || s
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
			onChange: (e) => {
				p(e);
			},
			onSubmit: async () => {},
			noIncludeSubmitButton: !0,
			hideRecent: !0
		})
	});
}, c = { component: () => {
	let { currentScreen: t, data: r, navigate: a, setModalData: c } = g(), { user: p } = k(), { initUpdatePhone: u } = l(), [l$1, d] = (0, import_react.useState)(!1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(s, {
		onSubmit: async (e) => {
			d(!0);
			try {
				if (!p?.phone?.number) throw Error("User is required to have an phone number to update it.");
				await u(p?.phone?.number, e.qualifiedPhoneNumber), a("AwaitingPasswordlessCodeScreen");
			} catch (e) {
				c({ errorModalData: {
					error: e,
					previousScreen: r?.errorModalData?.previousScreen || t || "LinkPhoneScreen"
				} }), a("ErrorScreen");
			} finally {
				d(!1);
			}
		},
		isSubmitting: l$1
	});
} };
//#endregion
export { c as UpdatePhoneScreen, c as default, s as UpdatePhoneScreenView };

//# sourceMappingURL=UpdatePhoneScreen-BDDBsqMe-LvHLgrrd.js.map