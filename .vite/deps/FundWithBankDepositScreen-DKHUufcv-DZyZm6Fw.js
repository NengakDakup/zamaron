import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { I as r$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { ct as fl } from "./index-D-3aiQ0j-1MTGw9An.js";
import { v as t$1 } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import "./esm-B3XjN45Q.js";
import { O as gt, dn as k, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as Check } from "./check-BXS_iFBq.js";
import { t as CircleX } from "./circle-x-D70QcGJE.js";
import { t as Hourglass } from "./hourglass-CVUE8Vsc.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { n as p } from "./CopyableText-ChtfBWx4-Kw7_d72F.js";
import { n as p$1, r as y, t as c } from "./SelectSourceAsset-BSIZrvmo-B-sUaED8.js";
import { t as i$1 } from "./InfoBanner-DkQEPd77-DLn4jLB0.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserCheck = createLucideIcon("user-check", [
	["path", {
		d: "m16 11 2 2 4-4",
		key: "9rsbq5"
	}],
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/FundWithBankDepositScreen-DKHUufcv.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var j = (e) => {
	try {
		return e.location.origin;
	} catch {
		return;
	}
}, x = ({ data: r, onClose: o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: o,
	title: "Initiate bank transfer",
	subtitle: "Use the details below to complete a bank transfer from your bank.",
	primaryCta: {
		label: "Done",
		onClick: o
	},
	watermark: !1,
	footerText: "Exchange rates and fees are set when you authorize and determine the amount you receive. You'll see the applicable rates and fees for your transaction separately",
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, { children: (fl[r.deposit_instructions.asset] || []).map((([o, s], i) => {
		let a = r.deposit_instructions[o];
		if (!a || Array.isArray(a)) return null;
		let n = "asset" === o ? a.toUpperCase() : a, c = n.length > 100 ? `${n.slice(0, 9)}...${n.slice(-9)}` : n;
		/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(S, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(E, { children: s }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(p, {
			value: n,
			includeChildren: import_lib.isMobile,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(U, { children: c })
		})] }, i);
	})) })
});
var A = gt.ol`
  border-color: var(--privy-color-border-default);
  border-width: 1px;
  border-radius: var(--privy-border-radius-mdlg);
  border-style: solid;
  display: flex;
  flex-direction: column;

  && {
    padding: 0 1rem;
  }
`, S = gt.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;

  &:not(:first-of-type) {
    border-top: 1px solid var(--privy-color-border-default);
  }

  & > {
    :nth-child(1) {
      flex-basis: 30%;
    }

    :nth-child(2) {
      flex-basis: 60%;
    }
  }
`, E = gt.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-variant-numeric: lining-nums proportional-nums;
  font-feature-settings: 'calt' off;

  /* text-xs/font-regular */
  font-size: 0.75rem;
  font-style: normal;
  font-weight: 400;
  line-height: 1.125rem; /* 150% */

  text-align: left;
  flex-shrink: 0;
`, U = gt.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;

  /* text-sm/font-medium */
  font-size: 0.875rem;
  font-style: normal;
  font-weight: 500;
  line-height: 1.375rem; /* 157.143% */

  text-align: right;
  word-break: break-all;
`;
var I = ({ onClose: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: t,
	icon: CircleX,
	iconVariant: "error",
	title: "Something went wrong",
	subtitle: "We couldn't complete account setup. This isn't caused by anything you did.",
	primaryCta: {
		label: "Close",
		onClick: t
	},
	watermark: !0
}), T = ({ onClose: t, reason: r }) => {
	let o = r ? r.charAt(0).toLowerCase() + r.slice(1) : void 0;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: t,
		icon: CircleX,
		iconVariant: "error",
		title: "Identity verification failed",
		subtitle: o ? `We can't complete identity verification because ${o}. Please try again or contact support for assistance.` : "We couldn't verify your identity. Please try again or contact support for assistance.",
		primaryCta: {
			label: "Close",
			onClick: t
		},
		watermark: !0
	});
}, _ = ({ onClose: r, email: o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: r,
	icon: Hourglass,
	title: "Identity verification in progress",
	subtitle: "We're waiting for Persona to approve your identity verification. This usually takes a few minutes, but may take up to 24 hours.",
	primaryCta: {
		label: "Done",
		onClick: r
	},
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(i$1, {
		theme: "light",
		children: [
			"You'll receive an email at ",
			o,
			" once approved with instructions for completing your deposit."
		]
	})
}), L = ({ onClose: o, onAcceptTerms: s, isLoading: i }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: o,
	icon: UserCheck,
	title: "Verify your identity to continue",
	subtitle: "Finish verification with Persona — it takes just a few minutes and requires a government ID.",
	helpText: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		"This app uses Bridge to securely connect accounts and move funds. By clicking \"Accept,\" you agree to Bridge's",
		" ",
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("a", {
			href: "https://www.bridge.xyz/legal",
			target: "_blank",
			rel: "noopener noreferrer",
			children: "Terms of Service"
		}),
		" ",
		"and",
		" ",
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("a", {
			href: "https://www.bridge.xyz/legal/row-privacy-policy/bridge-building-limited",
			target: "_blank",
			rel: "noopener noreferrer",
			children: "Privacy Policy"
		}),
		"."
	] }),
	primaryCta: {
		label: "Accept and continue",
		onClick: s,
		loading: i
	},
	watermark: !0
}), P = ({ onClose: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: t,
	icon: Check,
	iconVariant: "success",
	title: "Identity verified successfully",
	subtitle: "We've successfully verified your identity. Now initiate a bank transfer to view instructions.",
	primaryCta: {
		label: "Initiate bank transfer",
		onClick: () => {},
		loading: !0
	},
	watermark: !0
}), W = ({ opts: r, onClose: o, onEditSourceAsset: s, onSelectAmount: i, isLoading: a }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n, {
	showClose: !0,
	onClose: o,
	headerTitle: `Buy ${r.destination.asset.toLocaleUpperCase()}`,
	primaryCta: {
		label: "Continue",
		onClick: i,
		loading: a
	},
	watermark: !0,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, {
		currency: r.source.selectedAsset,
		inputMode: "decimal",
		autoFocus: !0
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(p$1, {
		selectedAsset: r.source.selectedAsset,
		onEditSourceAsset: s
	})]
}), B = ({ onClose: t, onAcceptTerms: r, onSelectAmount: o, onSelectSource: s, onEditSourceAsset: i, opts: a, state: n, email: c, isLoading: l }) => "select-amount" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, {
	onClose: t,
	onSelectAmount: o,
	onEditSourceAsset: i,
	opts: a,
	isLoading: l
}) : "select-source-asset" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, {
	onSelectSource: s,
	opts: a,
	isLoading: l
}) : "kyc-prompt" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(L, {
	onClose: t,
	onAcceptTerms: r,
	opts: a,
	isLoading: l
}) : "kyc-incomplete" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(_, {
	onClose: t,
	email: c
}) : "kyc-success" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, { onClose: t }) : "kyc-error" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
	onClose: t,
	reason: n.reason
}) : "account-details" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, {
	onClose: t,
	data: n.data
}) : "create-customer-error" === n.status || "get-customer-error" === n.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { onClose: t }) : null, z = { component: () => {
	let { user: t } = k(), r = g().data;
	if (!r?.FundWithBankDepositScreen) throw Error("Missing data");
	let { onSuccess: u, onFailure: m, opts: d, createOrUpdateCustomer: p, getCustomer: f, getOrCreateVirtualAccount: y } = r.FundWithBankDepositScreen, [h, g$1] = (0, import_react.useState)(d), [v, C] = (0, import_react.useState)({ status: "select-amount" }), [w, b] = (0, import_react.useState)(null), [k$1, x] = (0, import_react.useState)(!1), A = (0, import_react.useRef)(null), S = (0, import_react.useCallback)((async () => {
		let e;
		x(!0), b(null);
		try {
			e = await f({ kycRedirectUrl: window.location.origin });
		} catch (e) {
			if (!e || "object" != typeof e || !("status" in e) || 404 !== e.status) return C({ status: "get-customer-error" }), b(e), void x(!1);
		}
		if (!e) try {
			e = await p({
				hasAcceptedTerms: !1,
				kycRedirectUrl: window.location.origin
			});
		} catch (e) {
			C({ status: "create-customer-error" }), b(e), x(!1);
			return;
		}
		if (!e) return C({ status: "create-customer-error" }), b(Error("Unable to create customer")), void x(!1);
		if ("not_started" === e.status && e.kyc_url) return C({
			status: "kyc-prompt",
			kycUrl: e.kyc_url
		}), void x(!1);
		if ("not_started" === e.status) return C({ status: "get-customer-error" }), b(Error("Unexpected user state")), void x(!1);
		if ("rejected" === e.status) return C({
			status: "kyc-error",
			reason: e.rejection_reasons?.[0]?.reason
		}), b(Error("User KYC rejected.")), void x(!1);
		if ("incomplete" === e.status) return C({ status: "kyc-incomplete" }), void x(!1);
		if ("active" !== e.status) return C({ status: "get-customer-error" }), b(Error("Unexpected user state")), void x(!1);
		e.status;
		try {
			C({
				status: "account-details",
				data: await y({
					destination: h.destination,
					provider: h.provider,
					source: { asset: h.source.selectedAsset }
				})
			});
		} catch (e) {
			C({ status: "create-customer-error" }), b(e), x(!1);
			return;
		}
	}), [h]), E = (0, import_react.useCallback)((async () => {
		if (b(null), x(!0), "kyc-prompt" !== v.status) return b(Error("Unexpected state")), void x(!1);
		let e = t$1({ location: v.kycUrl });
		if (await p({ hasAcceptedTerms: !0 }), !e) return b(Error("Unable to begin kyc flow.")), x(!1), void C({ status: "create-customer-error" });
		A.current = new AbortController();
		let t = await (async (e, t) => {
			let r = await r$1({
				operation: async () => ({
					done: j(e) === window.location.origin,
					closed: e.closed
				}),
				until: ({ done: e, closed: t }) => e || t,
				delay: 0,
				interval: 500,
				attempts: 360,
				signal: t
			});
			return "aborted" === r.status ? (e.close(), { status: "aborted" }) : "max_attempts" === r.status ? { status: "timeout" } : r.result.done ? (e.close(), { status: "redirected" }) : { status: "closed" };
		})(e, A.current.signal);
		if ("aborted" === t.status) return;
		if ("closed" === t.status) return void x(!1);
		t.status;
		let r = await r$1({
			operation: () => f({}),
			until: (e) => "active" === e.status || "rejected" === e.status,
			delay: 0,
			interval: 2e3,
			attempts: 60,
			signal: A.current.signal
		});
		if ("aborted" !== r.status) {
			if ("max_attempts" === r.status) return C({ status: "kyc-incomplete" }), void x(!1);
			if (r.status, "rejected" === r.result.status) return C({
				status: "kyc-error",
				reason: r.result.rejection_reasons?.[0]?.reason
			}), b(Error("User KYC rejected.")), void x(!1);
			if ("active" !== r.result.status) return C({ status: "kyc-incomplete" }), void x(!1);
			e.closed || e.close(), r.result.status;
			try {
				C({ status: "kyc-success" });
				C({
					status: "account-details",
					data: await y({
						destination: h.destination,
						provider: h.provider,
						source: { asset: h.source.selectedAsset }
					})
				});
			} catch (e) {
				C({ status: "create-customer-error" }), b(e);
			} finally {
				x(!1);
			}
		}
	}), [
		C,
		b,
		x,
		p,
		y,
		v,
		h,
		A
	]), U = (0, import_react.useCallback)(((e) => {
		C({ status: "select-amount" }), g$1({
			...h,
			source: {
				...h.source,
				selectedAsset: e
			}
		});
	}), [C, g$1]), I = (0, import_react.useCallback)((() => {
		C({ status: "select-source-asset" });
	}), [C]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(B, {
		onClose: (0, import_react.useCallback)((async () => {
			A.current?.abort(), w ? m(w) : await u();
		}), [w, A]),
		opts: h,
		state: v,
		isLoading: k$1,
		email: t.email.address,
		onAcceptTerms: E,
		onSelectAmount: S,
		onSelectSource: U,
		onEditSourceAsset: I
	});
} };
//#endregion
export { z as FundWithBankDepositScreen, z as default };

//# sourceMappingURL=FundWithBankDepositScreen-DKHUufcv-DZyZm6Fw.js.map