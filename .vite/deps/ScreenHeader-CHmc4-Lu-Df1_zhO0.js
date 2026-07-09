import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ScreenHeader-CHmc4-Lu.mjs
var import_jsx_runtime = require_jsx_runtime();
var n = ({ title: e, description: n, children: o, ...c }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(l, {
	...c,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("h3", { children: e }),
		"string" == typeof n ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("p", { children: n }) : n,
		o
	] })
});
gt(n)`
  margin-bottom: 24px;
`;
var o = ({ title: i, description: e, icon: n, children: o, ...l }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(c, {
	...l,
	children: [
		n || null,
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("h3", { children: i }),
		e && "string" == typeof e ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("p", { children: e }) : e,
		o
	]
});
var l = gt.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  gap: 8px;
  width: 100%;
  margin-bottom: 24px;

  && h3 {
    font-size: 17px;
    color: var(--privy-color-foreground);
  }

  /* Sugar assuming children are paragraphs. Otherwise, handling styling on your own */
  && p {
    color: var(--privy-color-foreground-2);
    font-size: 14px;
  }
`, c = gt(l)`
  align-items: center;
  text-align: center;
  gap: 16px;

  h3 {
    margin-bottom: 24px;
  }
`;
//#endregion
export { o as n, n as t };

//# sourceMappingURL=ScreenHeader-CHmc4-Lu-Df1_zhO0.js.map