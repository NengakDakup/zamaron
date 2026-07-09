import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, y as h } from "./context-CwQoLGKR-k5GKgxbg.js";
import { $t as r, bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as CircleAlert } from "./circle-alert-DW-rsr6L.js";
import { t as CircleCheckBig } from "./circle-check-big-BSLxC7Ok.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as j$1 } from "./WalletInfoCard-CHPsZtT1-DfnrGrmN.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CloudUpload = createLucideIcon("cloud-upload", [
	["path", {
		d: "M12 13v8",
		key: "1l5pq0"
	}],
	["path", {
		d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
		key: "1pljnt"
	}],
	["path", {
		d: "m8 17 4-4 4 4",
		key: "1quai1"
	}]
]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/DelegatedActionsConsentScreen-Cieqxgie.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var d = ({ appName: i, address: s, success: m, error: a, onAccept: c, onDecline: l, onClose: p }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, m || a ? {
	title: a ? "Something went wrong" : "Success!",
	subtitle: a ? "Please try again." : `You've successfully granted delegated action permissions to ${i}.`,
	icon: a ? CircleAlert : CircleCheckBig,
	iconVariant: a ? "error" : "success",
	onBack: p,
	watermark: !0
} : {
	title: "Enable offline access",
	subtitle: `By confirming, ${i} will be able to use your wallet for you even when you're not around. You can revoke this later.`,
	icon: CloudUpload,
	primaryCta: {
		label: "Accept",
		onClick: c
	},
	secondaryCta: {
		label: "Not now",
		onClick: l
	},
	onBack: p,
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(j$1, {
		address: s,
		title: "Wallet"
	})
}), j = { component: () => {
	let { data: t } = g(), o = le(), { closePrivyModal: r$1 } = l(), [n, u] = (0, import_react.useState)(!1), [j, f] = (0, import_react.useState)(), { address: y, onDelegate: h$1, onSuccess: g$1, onError: v } = t.delegatedActions.consent, w = async () => {
		n ? g$1() : v(j ?? new r("User declined delegating actions.")), r$1({ shouldCallAuthOnSuccess: !1 });
	};
	return (0, import_react.useEffect)((() => {
		if (!n && !j) return;
		let e = setTimeout(w, h);
		return () => clearTimeout(e);
	}), [n, j]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {
		appName: o.name,
		address: y,
		success: n,
		error: j,
		onAccept: async () => {
			try {
				await h$1(), u(!0);
			} catch (e) {
				f(e);
			}
		},
		onDecline: () => {
			w();
		},
		onClose: w
	});
} };
//#endregion
export { j as DelegatedActionsConsentScreen, j as default, d as DelegatedActionsConsentScreenView };

//# sourceMappingURL=DelegatedActionsConsentScreen-Cieqxgie-C9TXX11o.js.map