import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as ForwardRef } from "./PhoneIcon-Top24MYB.js";
import { t as w } from "./ConnectPhoneForm-DOpPLfRT-BIfuTDLJ.js";
//#region node_modules/@privy-io/react-auth/dist/esm/LinkPhoneScreen-Bid5vkw_.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var s = ({ title: i = "Connect your phone", subtitle: n$1 = "Add your number to your account", onSubmit: m, isSubmitting: s = !1 }) => {
	let [c, u] = (0, import_react.useState)(null), p = async () => {
		c?.qualifiedPhoneNumber && await m(c);
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		title: i,
		subtitle: n$1,
		icon: ForwardRef,
		primaryCta: {
			label: s ? "Submitting" : "Submit",
			onClick: p,
			disabled: !c?.isValid || s
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
			onChange: (t) => {
				u(t);
			},
			onSubmit: p,
			noIncludeSubmitButton: !0,
			hideRecent: !0
		})
	});
}, c = { component: () => {
	let { currentScreen: e, data: r, navigate: a, setModalData: c } = g(), u = le(), { initLoginWithSms: p } = l(), [l$1, d] = (0, import_react.useState)(!1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(s, {
		subtitle: `Add your number to your ${u?.name} account`,
		onSubmit: async (t) => {
			d(!0);
			try {
				await p({
					phoneNumber: t.qualifiedPhoneNumber,
					withPrivyUi: !0
				}), a("AwaitingPasswordlessCodeScreen");
			} catch (t) {
				c({ errorModalData: {
					error: t,
					previousScreen: r?.errorModalData?.previousScreen || e || "LinkPhoneScreen"
				} }), a("ErrorScreen");
			} finally {
				d(!1);
			}
		},
		isSubmitting: l$1
	});
} };
//#endregion
export { c as LinkPhoneScreen, c as default, s as LinkPhoneScreenView };

//# sourceMappingURL=LinkPhoneScreen-Bid5vkw_-CzRNmkaU.js.map