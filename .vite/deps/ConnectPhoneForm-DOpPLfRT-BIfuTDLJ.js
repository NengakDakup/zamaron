import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, Q as m, X as b, Y as a, Z as i$1, et as s, nt as getCountryCallingCode, tt as u } from "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, a as H } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { c as m$1, i as V } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./Chip-D2-wZOHJ-jen2KaJn.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ConnectPhoneForm-DOpPLfRT.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var f = ({ value: r, onChange: n }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("select", {
	value: r,
	onChange: n,
	children: u.map(((o) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("option", {
		value: o.code,
		children: [
			o.code,
			" +",
			o.callCode
		]
	}, o.code)))
}), w = /*#__PURE__*/ (0, import_react.forwardRef)(((n, a$1) => {
	let d = le(), [w, k] = (0, import_react.useState)(!1), { accountType: $ } = H(), [N, P] = (0, import_react.useState)(""), [S, j] = (0, import_react.useState)(d?.intl.defaultCountry ?? "US"), V$1 = i$1(N, S), z = a(S), T = s(S), U = getCountryCallingCode(S), L = !V$1, [q, E] = (0, import_react.useState)(!1), B = U.length, D = (o) => {
		let e = o.target.value;
		j(e), P(""), n.onChange && n.onChange({
			rawPhoneNumber: N,
			qualifiedPhoneNumber: m(N, e),
			countryCode: e,
			isValid: i$1(N, S)
		});
	}, I = (o, e) => {
		try {
			let r = o.replace(/\D/g, "") === N.replace(/\D/g, "") ? o : z.input(o);
			P(r), n.onChange && n.onChange({
				rawPhoneNumber: r,
				qualifiedPhoneNumber: m(o, e),
				countryCode: e,
				isValid: i$1(o, e)
			});
		} catch (o) {
			console.error("Error processing phone number:", o);
		}
	}, R = () => {
		E(!0);
		let o = m(N, S);
		n.onSubmit({
			rawPhoneNumber: N,
			qualifiedPhoneNumber: o,
			countryCode: S,
			isValid: i$1(N, S)
		}).finally((() => E(!1)));
	};
	return (0, import_react.useEffect)((() => {
		if (n.defaultValue) {
			let o = b(n.defaultValue);
			z.reset(), D({ target: { value: o.countryCode } }), I(o.phone, o.countryCode);
		}
	}), [n.defaultValue]), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(C, {
		$callingCodeLength: B,
		$stacked: n.stacked,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(f, {
				value: S,
				onChange: D
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
				ref: a$1,
				id: "phone-number-input",
				className: "login-method-button",
				type: "tel",
				placeholder: T,
				onFocus: () => k(!0),
				onChange: (o) => {
					I(o.target.value, S);
				},
				onKeyUp: (o) => {
					"Enter" === o.key && R();
				},
				value: N,
				autoComplete: "tel"
			}),
			"phone" !== $ || w || n.hideRecent ? n.stacked || n.noIncludeSubmitButton ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {
				isSubmitting: q,
				onClick: R,
				disabled: L,
				children: "Submit"
			}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
				color: "gray",
				children: "Recent"
			})
		]
	}) }), n.stacked && !n.noIncludeSubmitButton ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m$1, {
		loading: q,
		loadingText: null,
		onClick: R,
		disabled: L,
		children: "Submit"
	}) : null] });
}));
var y = gt.div`
  width: 100%;
`, C = gt.label`
  --country-code-dropdown-width: calc(54px + calc(12 * ${(o) => o.$callingCodeLength}px));
  --phone-input-extra-padding-left: calc(12px + calc(3 * ${(o) => o.$callingCodeLength}px));
  display: block;
  position: relative;
  width: 100%;

  /* Tablet and Up */
  @media (min-width: 441px) {
    --country-code-dropdown-width: calc(52px + calc(10 * ${(o) => o.$callingCodeLength}px));
  }

  && > select {
    font-size: 16px;
    height: 24px;
    position: absolute;
    margin: 13px calc(var(--country-code-dropdown-width) / 4);
    line-height: 24px;
    width: var(--country-code-dropdown-width);
    background-color: var(--privy-color-background);
    background-size: auto;
    background-position-x: right;
    cursor: pointer;

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      width: var(--country-code-dropdown-width);
    }

    :focus {
      outline: none;
      box-shadow: none;
    }
  }

  && > input {
    font-size: 16px;
    line-height: 24px;
    color: var(--privy-color-foreground);

    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    width: calc(100% - var(--country-code-dropdown-width));

    padding: 12px 88px 12px
      calc(var(--country-code-dropdown-width) + var(--phone-input-extra-padding-left));
    padding-right: ${(o) => o.$stacked ? "16px" : "88px"};
    flex-grow: 1;
    background: var(--privy-color-background);
    border: 1px solid var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
    width: 100%;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }

    :autofill,
    :-webkit-autofill {
      background: var(--privy-color-background);
    }

    /* Tablet and Up */
    @media (min-width: 441px) {
      font-size: 14px;
      padding-right: 78px;
    }
  }

  && > :last-child {
    right: 16px;
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
  }

  && > button:last-child {
    right: 0px;
    line-height: 24px;
    padding: 13px 17px;

    :focus {
      outline: none;
      border-color: var(--privy-color-accent);
    }
  }

  && > input::placeholder {
    color: var(--privy-color-foreground-3);
  }
`;
//#endregion
export { w as t };

//# sourceMappingURL=ConnectPhoneForm-DOpPLfRT-BIfuTDLJ.js.map