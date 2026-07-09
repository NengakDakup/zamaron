import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, y as h } from "./context-CwQoLGKR-k5GKgxbg.js";
import { $t as r, bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as CircleAlert } from "./circle-alert-DW-rsr6L.js";
import { t as CircleCheckBig } from "./circle-check-big-BSLxC7Ok.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Ban = createLucideIcon("ban", [["path", {
	d: "M4.929 4.929 19.07 19.071",
	key: "196cmz"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/DelegatedActionsRevokeScreen-O7Kav57w.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var u = ({ appName: i, success: n, error: s, onRevoke: m, onDeny: c, onClose: a }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, n || s ? {
	title: s ? "Something went wrong" : "Success!",
	subtitle: s ? "Please try again." : "You've successfully revoked permissions.",
	icon: s ? CircleAlert : CircleCheckBig,
	iconVariant: s ? "error" : "success",
	onBack: a,
	watermark: !0
} : {
	title: "Revoke offline access to wallet",
	subtitle: `By confirming, ${i} will no longer be able to use this wallet on your behalf when you are not online.`,
	icon: Ban,
	primaryCta: {
		label: "Confirm",
		onClick: m
	},
	secondaryCta: {
		label: "Deny",
		onClick: c
	},
	onBack: a,
	watermark: !0
}), d = { component: () => {
	let { data: o } = g(), t = le(), { closePrivyModal: r$1 } = l(), [p, d] = (0, import_react.useState)(!1), [y, f] = (0, import_react.useState)(), { onRevoke: v, onSuccess: j, onError: h$1 } = o.delegatedActions.revoke, k = async () => {
		p ? j() : h$1(y ?? new r("User declined revoking access to their delegated wallet.")), r$1({ shouldCallAuthOnSuccess: !1 });
	};
	return (0, import_react.useEffect)((() => {
		if (!p && !y) return;
		let e = setTimeout(k, h);
		return () => clearTimeout(e);
	}), [p, y]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {
		appName: t.name,
		success: p,
		error: y,
		onRevoke: async () => {
			try {
				await v(), d(!0);
			} catch (e) {
				f(e);
			}
		},
		onDeny: () => {
			k();
		},
		onClose: k
	});
} };
//#endregion
export { d as DelegatedActionsRevokeScreen, d as default, u as DelegatedActionsRevokeScreenView };

//# sourceMappingURL=DelegatedActionsRevokeScreen-O7Kav57w-C2QbmDg6.js.map