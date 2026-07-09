import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/Checkbox-BhNoOKjX.mjs
var import_jsx_runtime = require_jsx_runtime();
var o = ({ className: i, checked: o, color: s = "var(--privy-color-accent)", ...n }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("label", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(l, {
	className: i,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {
		checked: o,
		...n
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(t, {
		color: s,
		checked: o,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, {
			viewBox: "0 0 24 24",
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("polyline", { points: "20 6 9 17 4 12" })
		})
	})]
}) });
gt.label`
  && {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    text-align: left;
    border-radius: 0.5rem;
    border: 1px solid var(--privy-color-foreground-4);
    width: 100%;
  }
`;
var l = gt.div`
  display: inline-block;
  vertical-align: middle;
`, c = gt.svg`
  fill: none;
  stroke: white;
  stroke-width: 3px;
`, d = gt.input.attrs({ type: "checkbox" })`
  border: 0;
  clip: rect(0 0 0 0);
  clippath: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`, t = gt.div`
  display: inline-block;
  width: 18px;
  height: 18px;
  transition: all 150ms;
  cursor: pointer;
  border-color: ${(e) => e.color};
  border-radius: 3px;
  background: ${(e) => e.checked ? e.color : "var(--privy-color-background)"};

  && {
    /* This is necessary to override css reset for border width */
    border-width: 1px;
  }

  ${d}:focus + & {
    box-shadow: 0 0 0 1px ${(e) => e.color};
  }

  ${c} {
    visibility: ${(e) => e.checked ? "visible" : "hidden"};
  }
`;
//#endregion
export { o as t };

//# sourceMappingURL=Checkbox-BhNoOKjX-CCK7m7oF.js.map