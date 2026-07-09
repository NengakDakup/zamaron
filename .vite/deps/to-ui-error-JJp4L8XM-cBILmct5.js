import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { L as Si, Y as _i, et as bi } from "./index-D-3aiQ0j-1MTGw9An.js";
import { t as c } from "./useGetTokenPrice-DqGxnhWh-CpNZYc9n.js";
import { qn as toHex } from "./ccip-K-jgSw6Y.js";
import { O as gt, Ut as l$1, b as j, bn as l, n as A$1, o as I, z as p } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { o as Ii } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { a as g, c as m, r as T, t as $ } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as ForwardRef } from "./CalendarIcon-BU78WxdF.js";
import { n as ForwardRef$1, t as ForwardRef$2 } from "./FingerPrintIcon-BpIhFzOh.js";
import { t as ForwardRef$3 } from "./ExclamationTriangleIcon-b7VoIo-L.js";
import { t as ForwardRef$4 } from "./PhoneIcon-Top24MYB.js";
import { t as ForwardRef$5 } from "./ShieldCheckIcon-C7phFYXM.js";
import { t as i } from "./StackedContainer-B2vaEl56-DQX3_w2G.js";
import { c as d, f as l$2, g as u, h as s, i as V$1, m as p$1, n as E, o as b, r as T$1, s as c$1, v as w, y as x } from "./PinInput-B8vD-umi-CmbH_A8X.js";
import { t as $$1 } from "./TransactionDetails-BVBOfy3P-B7bn8sNS.js";
//#region node_modules/@privy-io/react-auth/dist/esm/to-ui-error-JJp4L8XM.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var q = ({ handleClose: r, mfaMethods: c, onSelect: l }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n, {
	title: "Verify your identity",
	subtitle: "Choose a verification method",
	icon: ForwardRef$5,
	iconVariant: "subtle",
	onClose: r,
	showClose: !0,
	watermark: !0,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(u, { children: [
		c.includes("totp") && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
			onClick: () => l("totp"),
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, {}) }), "Authenticator app"]
		}, "totp"),
		c.includes("sms") && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
			onClick: () => l("sms"),
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$4, {}) }), "SMS"]
		}, "sms"),
		c.includes("passkey") && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
			onClick: () => l("passkey"),
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$2, {}) }), "Passkey"]
		}, "passkey")
	] }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {})]
}), z = ({ pendingTransaction: e }) => {
	let { wallets: r } = p(), { walletProxy: n, rpcConfig: i, chains: t, appId: a, nativeTokenSymbolForChainId: s } = l(), [c$2, l$3] = (0, import_react.useState)(null), [d, m] = (0, import_react.useState)(e), { tokenPrice: h } = c(d.chainId), p$2 = s(e.chainId) || "ETH", u = (0, import_react.useMemo)((() => r.find(((e) => "privy" === e.walletClientType))), [r]);
	return (0, import_react.useEffect)((() => {
		(async function() {
			if (!n || !u) return d;
			let o = await Ii(d, l$1(d.chainId, t, i, { appId: a }), u.address);
			return l$3(toHex(BigInt(o.gas ?? 0))), o;
		})().then(m).catch(console.error);
	}), [n]), u ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(J, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)($$1, {
		from: u.address,
		to: d.to,
		txn: d,
		gas: c$2 ?? void 0,
		tokenPrice: h,
		tokenSymbol: p$2
	}) }) : null;
};
var J = gt.div`
  width: 100%;
  padding: 1rem 0;
`;
var K = ({ hasBlockingError: n, error: i$1, onClose: t, onBack: d$1, handleSubmit: m$1, account: h, submitSuccess: p }) => {
	let { pendingTransaction: f } = l();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: t }, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(i, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(A$1, {
			success: p,
			fail: !!i$1
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1 ? ForwardRef$3 : E, { style: {
			width: "38px",
			height: "38px"
		} })] }) }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(l$2, {
			style: { marginTop: "1rem" },
			children: "Verifying with passkey"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(x, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$5, {}) }), "Approve this action using your touch, face, PIN, or hardware key."] }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(x, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {}) }),
			"You last added a passkey on",
			" ",
			h?.firstVerifiedAt?.toLocaleDateString(void 0, {
				month: "short",
				day: "numeric",
				year: "numeric"
			}),
			"."
		] })] }),
		f && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, { pendingTransaction: f }) }),
		i$1 && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(V$1, {
			style: { marginTop: "1.25rem" },
			children: i$1.message
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
			disabled: n,
			onClick: m$1,
			style: { margin: "1.25rem auto 0" },
			children: "Try again"
		})] }),
		d$1 && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, {
			style: { marginTop: "1rem" },
			onClick: d$1,
			children: "Choose another method"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {})
	] });
}, O = ({ selectedMethod: i, submitSuccess: a, hasBlockingError: l$4, onClose: m, onBack: h, handleSubmitCode: p }) => {
	let u = le(), { pendingTransaction: f } = l();
	switch (i) {
		case "sms": /*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: m }, "header"),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
				style: { marginBottom: "1.5rem" },
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$4, {})
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(l$2, { children: "Enter verification code" }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(d, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T$1, {
					success: a,
					disabled: l$4,
					onChange: p
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(p$1, { children: ["To continue, please enter the 6-digit code sent to your ", /*#__PURE__*/ (0, import_jsx_runtime.jsx)("strong", { children: "mobile device" })] }),
				f && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, { pendingTransaction: f })
			] }),
			h && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, {
				theme: u?.appearance.palette.colorScheme,
				onClick: h,
				children: "Choose another method"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
				onClick: m,
				children: "Cancel"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {})
		] });
		case "totp": /*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: m }, "header"),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
				style: { marginBottom: "1.5rem" },
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, {})
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(l$2, { children: "Enter verification code" }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(d, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T$1, {
					success: a,
					disabled: l$4,
					onChange: p
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(p$1, { children: [
					"To continue, please enter the 6-digit code generated from your",
					" ",
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)("strong", { children: "authenticator app" })
				] }),
				f && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, { pendingTransaction: f })
			] }),
			h && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, {
				theme: u?.appearance.palette.colorScheme,
				onClick: h,
				children: "Choose another method"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
				onClick: m,
				children: "Cancel"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {})
		] });
		default: return null;
	}
}, Q = (e) => Si(e) ? {
	isBlocking: !0,
	error: Error("You have exceeded the maximum number of attempts. Please close this window and try again in 10 seconds.")
} : bi(e) ? {
	isBlocking: !1,
	error: Error("The code you entered is not valid")
} : _i(e) ? {
	isBlocking: !0,
	error: Error("You have exceeded the time limit for code entry. Please try again in 30 seconds.")
} : (console.error(e), {
	isBlocking: !1,
	error: Error("Something went wrong.")
});
//#endregion
export { q as i, O as n, Q as r, K as t };

//# sourceMappingURL=to-ui-error-JJp4L8XM-cBILmct5.js.map