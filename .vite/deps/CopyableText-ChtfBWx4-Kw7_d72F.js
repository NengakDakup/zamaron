import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as Check } from "./check-BXS_iFBq.js";
import { t as Copy } from "./copy-C4p7yyxP.js";
//#region node_modules/@privy-io/react-auth/dist/esm/CopyableText-ChtfBWx4.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var l = gt.button`
  display: flex;
  align-items: center;
  justify-content: end;
  gap: 0.5rem;

  && {
    color: var(--privy-color-foreground);
    font-weight: 500;
  }

  svg {
    width: 0.875rem;
    height: 0.875rem;
  }
`, a = gt.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  color: var(--privy-color-foreground-2);
`, s = gt(Check)`
  color: var(--privy-color-icon-success);
  flex-shrink: 0;
`, d = gt(Copy)`
  color: var(--privy-color-icon-muted);
  flex-shrink: 0;
`;
function m({ children: o, iconOnly: i, value: n, hideCopyIcon: c, iconSize: m = 14, ...p }) {
	let [h, u] = (0, import_react.useState)(!1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(l, {
		...p,
		onClick: () => {
			navigator.clipboard.writeText(n || ("string" == typeof o ? o : "")).catch(console.error), u(!0), setTimeout((() => u(!1)), 1500);
		},
		children: [
			o,
			" ",
			h ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(a, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { size: m }),
				" ",
				!i && "Copied"
			] }) : !c && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, { size: m })
		]
	});
}
var p = ({ value: i, includeChildren: n, children: c, ...m }) => {
	let [p, h] = (0, import_react.useState)(!1), u = () => {
		navigator.clipboard.writeText(i).catch(console.error), h(!0), setTimeout((() => h(!1)), 1500);
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [n ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(l, {
		...m,
		onClick: u,
		children: c
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: c }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(l, {
		...m,
		onClick: u,
		children: p ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(a, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, {}) }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {})
	})] });
};
//#endregion
export { p as n, m as t };

//# sourceMappingURL=CopyableText-ChtfBWx4-Kw7_d72F.js.map