import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { O as gt, Xt as l$1, Yt as i, bn as l, dn as k$1, dt as require_lib, en as s$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as a$1 } from "./shouldProceedtoEmbeddedWalletCreationFlow-CBt9hKD6-CjX1D-1Q.js";
import { t as ForwardRef$1 } from "./EnvelopeIcon-C2w8q62y.js";
import { t as ForwardRef$2 } from "./PhoneIcon-Top24MYB.js";
import { t as n$2 } from "./Link-DJ5gq9Di-CpdbTwzZ.js";
import { s as o } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
//#region node_modules/@heroicons/react/20/solid/esm/CheckIcon.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
function CheckIcon({ title, titleId, ...props }, svgRef) {
	return /*#__PURE__*/ import_react.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 20 20",
		fill: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: svgRef,
		"aria-labelledby": titleId
	}, props), title ? /*#__PURE__*/ import_react.createElement("title", { id: titleId }, title) : null, /*#__PURE__*/ import_react.createElement("path", {
		fillRule: "evenodd",
		d: "M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z",
		clipRule: "evenodd"
	}));
}
var ForwardRef = /*#__PURE__*/ import_react.forwardRef(CheckIcon);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/AwaitingPasswordlessCodeScreen-B3HOepZf.mjs
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var b = ({ contactMethod: c, authFlow: m, emailDomain: p, appName: u = "Privy", whatsAppEnabled: f = !1, onBack: v, onCodeSubmit: h, onResend: y, errorMessage: g, success: x = !1, resendCountdown: b = 0, onInvalidInput: j, onClearError: A }) => {
	let [w, k] = (0, import_react.useState)(S);
	(0, import_react.useEffect)((() => {
		g || k(S);
	}), [g]);
	let T = async (e) => {
		e.preventDefault();
		let r = e.currentTarget.value.replace(" ", "");
		if ("" === r) return;
		if (isNaN(Number(r))) return void j?.("Code should be numeric");
		A?.();
		let o = Number(e.currentTarget.name?.charAt(5)), t = [...r || [""]].slice(0, C - o), i = [
			...w.slice(0, o),
			...t,
			...w.slice(o + t.length)
		];
		k(i);
		let n = Math.min(Math.max(o + t.length, 0), C - 1);
		if (!isNaN(Number(e.currentTarget.value))) document.querySelector(`input[name=code-${n}]`)?.focus();
		if (i.every(((e) => e && !isNaN(+e)))) document.querySelector(`input[name=code-${n}]`)?.blur(), await h?.(i.join(""));
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n$1, {
		title: "Enter confirmation code",
		subtitle: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("span", "email" === m ? { children: [
			"Please check ",
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(M, { children: c }),
			" for an email from",
			" ",
			p ?? "privy.io",
			" and enter your code below."
		] } : { children: [
			"Please check ",
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(M, { children: c }),
			" for a",
			f ? " WhatsApp" : "",
			" message from ",
			u,
			" and enter your code below."
		] }),
		icon: "email" === m ? ForwardRef$1 : ForwardRef$2,
		onBack: v,
		showBack: !0,
		helpText: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(L, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("span", { children: [
			"Didn't get ",
			"email" === m ? "an email" : "a message",
			"?"
		] }), b ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(R, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
			color: "var(--privy-color-foreground)",
			strokeWidth: 1.33,
			height: "12px",
			width: "12px"
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: "Code sent" })] }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
			as: "button",
			size: "sm",
			onClick: y,
			children: "Resend code"
		})] }),
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(N, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(o, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(_, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { children: w.map(((r, o) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
			name: `code-${o}`,
			type: "text",
			value: w[o],
			onChange: T,
			onKeyUp: (e) => {
				"Backspace" === e.key && ((e) => {
					if (A?.(), k([
						...w.slice(0, e),
						"",
						...w.slice(e + 1)
					]), e > 0) document.querySelector(`input[name=code-${e - 1}]`)?.focus();
				})(o);
			},
			inputMode: "numeric",
			autoFocus: 0 === o,
			pattern: "[0-9]",
			className: `${x ? "success" : ""} ${g ? "fail" : ""}`,
			autoComplete: import_lib.isMobile ? "one-time-code" : "off"
		}, o))) }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
			$fail: !!g,
			$success: x,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: "Invalid or expired verification code" === g ? "Incorrect code" : g || (x ? "Success!" : "") })
		})] }) }) })
	});
};
var C = 6, S = Array(6).fill("");
var j, A, w = ((j = w || {})[j.RESET_AFTER_DELAY = 0] = "RESET_AFTER_DELAY", j[j.CLEAR_ON_NEXT_VALID_INPUT = 1] = "CLEAR_ON_NEXT_VALID_INPUT", j), k = ((A = k || {})[A.EMAIL = 0] = "EMAIL", A[A.SMS = 1] = "SMS", A);
var T = { component: () => {
	let { navigate: r, lastScreen: o, navigateBack: t, setModalData: i$1, onUserCloseViaDialogOrKeybindRef: s } = g$1(), c = le(), { closePrivyModal: l$2, resendEmailCode: d, resendSmsCode: E, getAuthMeta: C, loginWithCode: S, updateWallets: j, createAnalyticsEvent: A } = l(), { authenticated: w, logout: k, user: T } = k$1(), { whatsAppEnabled: N } = le(), [_, I] = (0, import_react.useState)(!1), [L, R] = (0, import_react.useState)(null), [M, D] = (0, import_react.useState)(null), [O, P] = (0, import_react.useState)(0);
	s.current = () => null;
	let U = C()?.email ? 0 : 1, W = 0 === U ? C()?.email || "" : C()?.phoneNumber || "", $ = g - 500;
	(0, import_react.useEffect)((() => {
		if (O) {
			let e = setTimeout((() => {
				P(O - 1);
			}), 1e3);
			return () => clearTimeout(e);
		}
	}), [O]), (0, import_react.useEffect)((() => {
		if (w && _ && T) {
			if (c?.legal.requireUsersAcceptTerms && !T.hasAcceptedTerms) {
				let e = setTimeout((() => {
					r("AffirmativeConsentScreen");
				}), $);
				return () => clearTimeout(e);
			}
			if (a$1(T, c.embeddedWallets)) {
				let e = setTimeout((() => {
					i$1({ createWallet: {
						onSuccess: () => {},
						onFailure: (e) => {
							console.error(e), A({
								eventName: "embedded_wallet_creation_failure_logout",
								payload: {
									error: e,
									screen: "AwaitingPasswordlessCodeScreen"
								}
							}), k();
						},
						callAuthOnSuccessOnClose: !0
					} }), r("EmbeddedWalletOnAccountCreateScreen");
				}), $);
				return () => clearTimeout(e);
			}
			{
				j();
				let e = setTimeout((() => l$2({
					shouldCallAuthOnSuccess: !0,
					isSuccess: !0
				})), g);
				return () => clearTimeout(e);
			}
		}
	}), [
		w,
		_,
		T
	]), (0, import_react.useEffect)((() => {
		if (L && 0 === M) {
			let e = setTimeout((() => {
				R(null), D(null);
				document.querySelector("input[name=code-0]")?.focus();
			}), 1400);
			return () => clearTimeout(e);
		}
	}), [L, M]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(b, {
		contactMethod: W,
		authFlow: 0 === U ? "email" : "sms",
		emailDomain: c?.appearance.emailDomain,
		appName: c?.name,
		whatsAppEnabled: N,
		onBack: () => t(),
		onCodeSubmit: async (e) => {
			try {
				await S(e), I(!0);
			} catch (e) {
				if (e instanceof s$1 && e.privyErrorCode === i.INVALID_CREDENTIALS) R("Invalid or expired verification code"), D(0);
				else if (e instanceof s$1 && e.privyErrorCode === i.CANNOT_LINK_MORE_OF_TYPE) R(e.message);
				else {
					if (e instanceof s$1 && e.privyErrorCode === i.USER_LIMIT_REACHED) return console.error(new l$1(e).toString()), void r("UserLimitReachedScreen");
					if (e instanceof s$1 && e.privyErrorCode === i.USER_DOES_NOT_EXIST) return void r("AccountNotFoundScreen");
					if (e instanceof s$1 && e.privyErrorCode === i.LINKED_TO_ANOTHER_USER) return i$1({ errorModalData: {
						error: e,
						previousScreen: o ?? "AwaitingPasswordlessCodeScreen"
					} }), void r("ErrorScreen", !1);
					if (e instanceof s$1 && e.privyErrorCode === i.DISALLOWED_PLUS_EMAIL) return i$1({ inlineError: { error: e } }), void r("ConnectOrCreateScreen", !1);
					if (e instanceof s$1 && e.privyErrorCode === i.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return i$1({ accountTransfer: {
						nonce: e.data?.data?.nonce,
						account: W,
						displayName: e.data?.data?.account?.displayName,
						linkMethod: 0 === U ? "email" : "sms",
						embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress
					} }), void r("LinkConflictScreen");
					R("Issue verifying code"), D(0);
				}
			}
		},
		onResend: async () => {
			P(30), 0 === U ? await d() : await E();
		},
		errorMessage: L || void 0,
		success: _,
		resendCountdown: O,
		onInvalidInput: (e) => {
			R(e), D(1);
		},
		onClearError: () => {
			1 === M && (R(null), D(null));
		}
	});
} };
var N = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: auto;
  gap: 16px;
  flex-grow: 1;
  width: 100%;
`, _ = gt.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 12px;

  > div:first-child {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    border-radius: var(--privy-border-radius-sm);

    > input {
      border: 1px solid var(--privy-color-foreground-4);
      background: var(--privy-color-background);
      border-radius: var(--privy-border-radius-sm);
      padding: 8px 10px;
      height: 48px;
      width: 40px;
      text-align: center;
      font-size: 18px;
      font-weight: 600;
      color: var(--privy-color-foreground);
      transition: all 0.2s ease;
    }

    > input:focus {
      border: 1px solid var(--privy-color-foreground);
      box-shadow: 0 0 0 1px var(--privy-color-foreground);
    }

    > input:invalid {
      border: 1px solid var(--privy-color-error);
    }

    > input.success {
      border: 1px solid var(--privy-color-border-success);
      background: var(--privy-color-success-bg);
    }

    > input.fail {
      border: 1px solid var(--privy-color-border-error);
      background: var(--privy-color-error-bg);
      animation: shake 180ms;
      animation-iteration-count: 2;
    }
  }

  @keyframes shake {
    0% {
      transform: translate(1px, 0px);
    }
    33% {
      transform: translate(-1px, 0px);
    }
    67% {
      transform: translate(-1px, 0px);
    }
    100% {
      transform: translate(1px, 0px);
    }
  }
`, I = gt.div`
  line-height: 20px;
  min-height: 20px;
  font-size: 14px;
  font-weight: 400;
  color: ${(e) => e.$success ? "var(--privy-color-success-dark)" : e.$fail ? "var(--privy-color-error-dark)" : "transparent"};
  display: flex;
  justify-content: center;
  width: 100%;
  text-align: center;
`, L = gt.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: 100%;
  color: var(--privy-color-foreground-2);
`, R = gt.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--privy-border-radius-sm);
  padding: 2px 8px;
  gap: 4px;
  background: var(--privy-color-background-2);
  color: var(--privy-color-foreground-2);
`, M = gt.span`
  font-weight: 500;
  word-break: break-all;
  color: var(--privy-color-foreground);
`;
//#endregion
export { T as AwaitingPasswordlessCodeScreen, T as default, b as AwaitingPasswordlessCodeScreenView };

//# sourceMappingURL=AwaitingPasswordlessCodeScreen-B3HOepZf-Dvh9MAnT.js.map