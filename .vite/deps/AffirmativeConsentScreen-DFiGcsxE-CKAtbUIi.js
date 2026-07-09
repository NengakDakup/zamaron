import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { O as gt, bn as l, dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as ExternalLink } from "./external-link-DssGat6N.js";
import { u as y$1 } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileCheck = createLucideIcon("file-check", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "m9 15 2 2 4-4",
		key: "1grp1n"
	}]
]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/AffirmativeConsentScreen-DFiGcsxE.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var d = { component: () => {
	let { user: t, logout: r } = k(), { onUserCloseViaDialogOrKeybindRef: o, setModalData: i, navigate: s } = g(), p = le(), { acceptTerms: d, closePrivyModal: y, createAnalyticsEvent: j } = l(), v = (e) => {
		e?.preventDefault(), y({ shouldCallAuthOnSuccess: !1 }), r();
	};
	o.current = v;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(u, {
		termsAndConditionsUrl: p?.legal.termsAndConditionsUrl,
		privacyPolicyUrl: p?.legal.privacyPolicyUrl,
		onAccept: async (e) => {
			e?.preventDefault(), await d(), t && a(t, p.embeddedWallets) ? (i({ createWallet: {
				onSuccess: () => {},
				onFailure: (e) => {
					console.error(e), j({
						eventName: "embedded_wallet_creation_failure_logout",
						payload: {
							error: e,
							screen: "AffirmativeConsentScreen"
						}
					}), r();
				},
				callAuthOnSuccessOnClose: !0
			} }), s("EmbeddedWalletOnAccountCreateScreen")) : y();
		},
		onDecline: v
	});
} }, u = ({ termsAndConditionsUrl: i, privacyPolicyUrl: m, onAccept: n$1, onDecline: a, title: l = "One last step", subtitle: c = "By signing up, you agree to our terms and privacy policy." }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	title: l,
	subtitle: c,
	icon: FileCheck,
	primaryCta: {
		label: "Accept",
		onClick: n$1
	},
	secondaryCta: {
		label: "No thanks",
		onClick: a
	},
	watermark: !0,
	children: (i || m) && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(y, { children: [i && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(y$1, {
		variant: "muted",
		href: i,
		target: "_blank",
		size: "lg",
		style: { justifyContent: "space-between" },
		as: "a",
		children: ["View Terms", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ExternalLink, {
			width: 16,
			height: 16,
			strokeWidth: 2.25
		})]
	}), m && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(y$1, {
		variant: "muted",
		href: m,
		target: "_blank",
		size: "lg",
		style: { justifyContent: "space-between" },
		as: "a",
		children: ["View Privacy Policy", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ExternalLink, {
			width: 16,
			height: 16,
			strokeWidth: 2.25
		})]
	})] })
});
var y = gt.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: var(--screen-space);
`;
//#endregion
export { d as AffirmativeConsentScreen, d as default, u as AffirmativeConsentScreenView };

//# sourceMappingURL=AffirmativeConsentScreen-DFiGcsxE-CKAtbUIi.js.map