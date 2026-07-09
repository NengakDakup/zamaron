import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt, ft as A } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as Check } from "./check-BXS_iFBq.js";
import { t as Copy } from "./copy-C4p7yyxP.js";
import { t as $ } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
//#region node_modules/@privy-io/react-auth/dist/esm/Address-Wk5-LLxD.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var d = ({ address: s, showCopyIcon: d, url: h, className: u }) => {
	let [g, x] = (0, import_react.useState)(!1);
	function y(e) {
		e.stopPropagation(), navigator.clipboard.writeText(s).then((() => x(!0))).catch(console.error);
	}
	return (0, import_react.useEffect)((() => {
		if (g) {
			let e = setTimeout((() => x(!1)), 3e3);
			return () => clearTimeout(e);
		}
	}), [g]), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(m, h ? { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(f, {
		title: s,
		className: u,
		href: `${h}/address/${s}`,
		target: "_blank",
		children: A(s)
	}), d && /*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
		onClick: y,
		size: "sm",
		style: { gap: "0.375rem" },
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, g ? { children: ["Copied", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Check, { size: 16 })] } : { children: ["Copy", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Copy, { size: 16 })] })
	})] } : { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(p, {
		title: s,
		className: u,
		children: A(s)
	}), d && /*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
		onClick: y,
		size: "sm",
		style: {
			gap: "0.375rem",
			fontSize: "14px"
		},
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, g ? { children: ["Copied", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Check, { size: 14 })] } : { children: ["Copy", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Copy, { size: 14 })] })
	})] });
};
var m = gt.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`, p = gt.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`, f = gt.a`
  font-size: 14px;
  color: var(--privy-color-foreground);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
//#endregion
export { d as t };

//# sourceMappingURL=Address-Wk5-LLxD-Dp1TIAdM.js.map