import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { St as n$1, l as O, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Zn as hexToString, mr as isHex } from "./ccip-K-jgSw6Y.js";
import { r as base64 } from "./esm-B3XjN45Q.js";
import { O as gt, bn as l, dn as k, dt as require_lib, wt as S$1, xt as N } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$2 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { t as h } from "./CopyToClipboard-DSTf_eKU-gF-SQcFf.js";
import { n as i, t as a$1 } from "./JsonTree-aPaJmPx7-Blpm96Q4.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SquarePen = createLucideIcon("square-pen", [["path", {
	d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
	key: "1m0v6g"
}], ["path", {
	d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
	key: "ohrbg2"
}]]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/SignRequestScreen-B-Y7vp8x.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var w = gt.img`
  && {
    height: ${(e) => "sm" === e.size ? "65px" : "140px"};
    width: ${(e) => "sm" === e.size ? "65px" : "140px"};
    border-radius: 16px;
    margin-bottom: 12px;
  }
`;
var T = (e) => {
	if (!isHex(e)) return e;
	try {
		let t = hexToString(e);
		return t.includes("�") ? e : t;
	} catch {
		return e;
	}
}, S = (e) => {
	try {
		let t = base64.decode(e), o = new TextDecoder().decode(t);
		return o.includes("�") ? e : o;
	} catch {
		return e;
	}
}, E = (r) => {
	let { types: i, primaryType: n, ...s } = r.typedData;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, { data: s }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, {
			text: (a = r.typedData, JSON.stringify(a, null, 2)),
			itemName: "full payload to clipboard"
		}),
		" "
	] });
	var a;
};
var R = ({ method: o, messageData: r, copy: n, iconUrl: s, isLoading: a$2, success: l, walletProxyIsLoading: c, errorMessage: m, isCancellable: p, onSign: u, onCancel: g, onClose: h }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
	title: n.title,
	subtitle: n.description,
	showClose: !0,
	onClose: h,
	icon: SquarePen,
	iconVariant: "subtle",
	helpText: m ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(L, { children: m }) : void 0,
	primaryCta: {
		label: n.buttonText,
		onClick: u,
		disabled: a$2 || l || c,
		loading: a$2
	},
	secondaryCta: p ? {
		label: "Not now",
		onClick: g,
		disabled: a$2 || l || c
	} : void 0,
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(a, { children: [s ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
		style: { alignSelf: "center" },
		size: "sm",
		src: s,
		alt: "app image"
	}) : null, /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(D, { children: [
		"personal_sign" === o && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(U, { children: T(r) }),
		"eth_signTypedData_v4" === o && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(E, { typedData: r }),
		"solana_signMessage" === o && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(U, { children: S(r) })
	] })] })
}), _ = { component: () => {
	let { authenticated: t } = k(), { initializeWalletProxy: o, closePrivyModal: r } = l(), { navigate: i, data: a, onUserCloseViaDialogOrKeybindRef: l$1 } = g$1(), [c, p] = (0, import_react.useState)(!0), [d, u] = (0, import_react.useState)(""), [g$2, b] = (0, import_react.useState)(), [w, T] = (0, import_react.useState)(null), [S, E] = (0, import_react.useState)(!1);
	(0, import_react.useEffect)((() => {
		t || i("LandingScreen");
	}), [t]), (0, import_react.useEffect)((() => {
		o(O).then(((e) => {
			p(!1), e || (u("An error has occurred, please try again."), b(new S$1(new N(d, n$1.E32603_DEFAULT_INTERNAL_ERROR.eipCode))));
		}));
	}), []);
	let { method: _, data: D, confirmAndSign: L, onSuccess: A, onFailure: U, uiOptions: M } = a.signMessage, I = {
		title: M?.title || "Sign message",
		description: M?.description || "Signing this message will not cost you any fees.",
		buttonText: M?.buttonText || "Sign and continue"
	}, k$1 = (e) => {
		e ? A(e) : U(g$2 || new S$1(new N("The user rejected the request.", n$1.E4001_USER_REJECTED_REQUEST.eipCode))), r({ shouldCallAuthOnSuccess: !1 }), setTimeout((() => {
			T(null), u(""), b(void 0);
		}), 200);
	};
	l$1.current = () => {
		k$1(w);
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(R, {
		method: _,
		messageData: D,
		copy: I,
		iconUrl: M?.iconUrl && "string" == typeof M.iconUrl ? M.iconUrl : void 0,
		isLoading: S,
		success: null !== w,
		walletProxyIsLoading: c,
		errorMessage: d,
		isCancellable: M?.isCancellable,
		onSign: async () => {
			E(!0), u("");
			try {
				let e = await L();
				T(e), E(!1), setTimeout((() => {
					k$1(e);
				}), g);
			} catch (e) {
				console.error(e), u("An error has occurred, please try again."), b(new S$1(new N(d, n$1.E32603_DEFAULT_INTERNAL_ERROR.eipCode))), E(!1);
			}
		},
		onCancel: () => k$1(null),
		onClose: () => k$1(w)
	});
} };
var D = gt.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`, L = gt.p`
  && {
    margin: 0;
    width: 100%;
    text-align: center;
    color: var(--privy-color-error-dark);
    font-size: 14px;
    line-height: 22px;
  }
`, A = gt(a$1)`
  margin-top: 0;
`, U = gt(i)`
  margin-top: 0;
`;
//#endregion
export { _ as SignRequestScreen, _ as default, R as SignRequestView };

//# sourceMappingURL=SignRequestScreen-B-Y7vp8x-Br6KYzWk.js.map