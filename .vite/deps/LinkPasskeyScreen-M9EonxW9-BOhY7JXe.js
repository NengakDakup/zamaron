import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { n as G } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import { D as ft, O as gt, Yt as i, bn as l, dn as k$1, dt as require_lib, tn as t, v as _ } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as CircleCheckBig } from "./circle-check-big-BSLxC7Ok.js";
import { t as FingerprintPattern } from "./fingerprint-pattern-B-NhPpsL.js";
import { n as c, t as a$1 } from "./TodoList-CgrU7uwu-D_DsRyXg.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/LinkPasskeyScreen-M9EonxW9.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var k = ({ passkeys: i, name: n, isLoading: a, errorReason: s, success: c, expanded: l, onLinkPasskey: d, onUnlinkPasskey: m, onExpand: p, onBack: h, onClose: u }) => c ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: "Passkeys updated",
	icon: CircleCheckBig,
	iconVariant: "success",
	primaryCta: {
		label: "Done",
		onClick: u
	},
	onClose: u,
	watermark: !0
}) : l ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	icon: FingerprintPattern,
	title: "Your passkeys",
	onBack: h,
	onClose: u,
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
		passkeys: i,
		expanded: l,
		onUnlink: m,
		onExpand: p
	})
}) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$1, {
	icon: FingerprintPattern,
	title: "Set up passkey verification",
	subtitle: "Verify with passkey",
	primaryCta: {
		label: "Add new passkey",
		onClick: d,
		loading: a
	},
	onClose: u,
	watermark: !0,
	helpText: s || void 0,
	children: [0 === i.length ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, {}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
		passkeys: i,
		expanded: l,
		onUnlink: m,
		onExpand: p
	}) }), n ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(w, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(j, { children: "New Passkey Name" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, { children: n })] }) : null]
});
var x = gt.div`
  margin-bottom: 0.75rem;
`, w = gt.div`
  margin-top: 0.25rem;
`, j = gt.div`
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  margin-bottom: 0.25rem;
`, b = gt.div`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  line-height: 1.25rem;
`, C = ({ passkeys: o, expanded: t, onUnlink: a, onExpand: s }) => {
	let [c, d] = (0, import_react.useState)([]), m = t ? o.length : 2;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)("div", { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, { children: "Your passkeys" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(N, { children: [o.slice(0, m).map(((o) => {
		/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(T, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(S, { children: (t = o, t.authenticatorName ? t.createdWithBrowser ? `${t.authenticatorName} on ${t.createdWithBrowser}` : t.authenticatorName : t.createdWithBrowser ? t.createdWithOs ? `${t.createdWithBrowser} on ${t.createdWithOs}` : `${t.createdWithBrowser}` : "Unknown device") }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(M, { children: [
			"Last used:",
			" ",
			(o.latestVerifiedAt ?? o.firstVerifiedAt)?.toLocaleString() ?? "N/A"
		] })] }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, {
			disabled: c.includes(o.credentialId),
			onClick: () => (async (e) => {
				d(((r) => r.concat([e]))), await a(e), d(((r) => r.filter(((r) => r !== e))));
			})(o.credentialId),
			children: c.includes(o.credentialId) ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(_, {}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 })
		})] }, o.credentialId);
		var t;
	})), o.length > 2 && !t && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(L, {
		onClick: s,
		children: "View all"
	})] })] });
}, A = () => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(a$1, {
	style: { color: "var(--privy-color-foreground)" },
	children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, { children: "Verify with Touch ID, Face ID, PIN, or hardware key" }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, { children: "Takes seconds to set up and use" }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, { children: "Use your passkey to verify transactions and login to your account" })
	]
});
var I = { component: () => {
	let { user: r } = k$1(), { unlink: o } = G(), { linkWithPasskey: t$1, closePrivyModal: i$1 } = l(), { data: s } = g(), c = r?.linkedAccounts.filter(((e) => "passkey" === e.type)), [l$1, d] = (0, import_react.useState)(!1), [m, g$1] = (0, import_react.useState)(""), [x, w] = (0, import_react.useState)(!1), [j, b] = (0, import_react.useState)(!1);
	(0, import_react.useEffect)((() => {
		0 === c.length && b(!1);
	}), [c.length]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(k, {
		passkeys: c,
		name: s?.passkeyAuthModalData?.name,
		isLoading: l$1,
		errorReason: m,
		success: x,
		expanded: j,
		onLinkPasskey: () => {
			d(!0), t$1({ name: s?.passkeyAuthModalData?.name }).then((() => w(!0))).catch(((e) => {
				if (e instanceof t) {
					if (e.privyErrorCode === i.CANNOT_LINK_MORE_OF_TYPE) return void g$1("Cannot link more passkeys to account.");
					if (e.privyErrorCode === i.PASSKEY_NOT_ALLOWED) return void g$1("Passkey request timed out or rejected by user.");
				}
				g$1("Unknown error occurred.");
			})).finally((() => {
				d(!1);
			}));
		},
		onUnlinkPasskey: async (e) => (d(!0), await o({ credentialId: e }).then((() => w(!0))).catch(((e) => {
			e instanceof t && e.privyErrorCode === i.MISSING_MFA_CREDENTIALS ? g$1("Cannot unlink a passkey enrolled in MFA") : g$1("Unknown error occurred.");
		})).finally((() => {
			d(!1);
		}))),
		onExpand: () => b(!0),
		onBack: () => b(!1),
		onClose: () => i$1()
	});
} }, E = gt.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 90px;
  border-radius: 50%;
  svg + svg {
    margin-left: 12px;
  }
  > svg {
    z-index: 2;
    color: var(--privy-color-accent) !important;
    stroke: var(--privy-color-accent) !important;
    fill: var(--privy-color-accent) !important;
  }
`;
var P = ft`
  && {
    width: 100%;
    font-size: 0.875rem;
    line-height: 1rem;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    justify-content: center;

    padding: 6px 8px;
    background-color: var(--privy-color-background);
    transition: background-color 200ms ease;
    color: var(--privy-color-accent) !important;

    :focus {
      outline: none;
      box-shadow: none;
    }
  }
`;
var L = gt.button`
  ${P}
`;
var N = gt.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  padding: 0.5rem 0rem 0rem;
  flex-grow: 1;
  width: 100%;
`, z = gt.div`
  line-height: 20px;
  height: 20px;
  font-size: 1em;
  font-weight: 450;
  display: flex;
  justify-content: flex-beginning;
  width: 100%;
`, S = gt.div`
  font-size: 1em;
  line-height: 1.3em;
  font-weight: 500;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`, M = gt.div`
  font-size: 0.875rem;
  line-height: 1rem;
  color: #64668b;
  padding: 0.2em 0;
`, T = gt.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1em;
  gap: 10px;
  font-size: 0.875rem;
  line-height: 1rem;
  text-align: left;
  border-radius: 8px;
  border: 1px solid #e2e3f0 !important;
  width: 100%;
  height: 5em;
`, U = ft`
  :focus,
  :hover,
  :active {
    outline: none;
  }
  display: flex;
  width: 2em;
  height: 2em;
  justify-content: center;
  align-items: center;
  svg {
    color: var(--privy-color-error);
  }
  svg:hover {
    color: var(--privy-color-foreground-3);
  }
`, W = gt.button`
  ${U}
`;
//#endregion
export { E as DoubleIconWrapper, L as LinkButton, I as LinkPasskeyScreen, I as default, k as LinkPasskeyView };

//# sourceMappingURL=LinkPasskeyScreen-M9EonxW9-BOhY7JXe.js.map