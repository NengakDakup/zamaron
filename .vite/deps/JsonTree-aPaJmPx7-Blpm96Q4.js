import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/JsonTree-aPaJmPx7.mjs
var import_jsx_runtime = require_jsx_runtime();
var o = ({ data: t }) => {
	let o = (t) => "object" == typeof t && null !== t ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, { children: Object.entries(t).map((([r, t]) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("li", { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("strong", { children: [r, ":"] }),
		" ",
		o(t)
	] }, r))) }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: String(t) });
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)("div", { children: o(t) });
};
var i = gt.div`
  margin-top: 1.5rem;
  background-color: var(--privy-color-background-2);
  border-radius: var(--privy-border-radius-md);
  padding: 12px;
  text-align: left;
  max-height: 310px;
  overflow: scroll;
  white-space: pre-wrap;
  width: 100%;
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--privy-color-foreground);
  line-height: 1.5;

  // hide the scrollbars
  -ms-overflow-style: none; /* Internet Explorer 10+ */
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Safari and Chrome */
  }
`;
var n = gt.ul`
  margin-left: 12px !important;
  white-space: nowrap;

  &:first-child {
    margin-left: 0 !important;
  }

  strong {
    font-weight: 500 !important;
  }
`;
var a = ({ data: e, className: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i, {
	className: t,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(o, { data: e })
});
//#endregion
export { i as n, a as t };

//# sourceMappingURL=JsonTree-aPaJmPx7-Blpm96Q4.js.map