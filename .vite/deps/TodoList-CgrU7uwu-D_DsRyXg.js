import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as Check } from "./check-BXS_iFBq.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/TodoList-CgrU7uwu.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var a = gt.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 10px; /* 10px gap between items */
  padding-left: 8px; /* 8px indentation container */
`;
gt.div`
  &&& {
    margin-left: 6px; /* Center the line under the checkbox (12px/2) */
    border-left: 2px solid var(--privy-color-foreground-4);
    height: 10px; /* 10px H padding between paragraphs */
    margin-top: 0;
    margin-bottom: 0;
  }
`;
var c = ({ children: n, variant: a = "default", icon: c }) => {
	let p = () => {
		switch (a) {
			case "success": return "var(--privy-color-icon-success)";
			case "error": return "var(--privy-color-icon-error)";
			default: return "var(--privy-color-icon-muted)";
		}
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(l, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, {
		$variant: a,
		"data-variant": a,
		children: (() => {
			if (c)
 /*#__PURE__*/ return import_react.isValidElement(c) ? /*#__PURE__*/ import_react.cloneElement(c, {
				stroke: p(),
				strokeWidth: 2
			}) : c;
			switch (a) {
				case "success":
				default: /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Check, {
					size: 12,
					stroke: p(),
					strokeWidth: 3
				});
				case "error": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(X, {
					size: 12,
					stroke: p(),
					strokeWidth: 3
				});
			}
		})()
	}), n] });
};
var s = gt.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: ${({ $variant: r }) => {
	switch (r) {
		case "success": return "var(--privy-color-success-bg, #EAFCEF)";
		case "error": return "var(--privy-color-error-bg, #FEE2E2)";
		default: return "var(--privy-color-background-2)";
	}
}};
  flex-shrink: 0;
`, l = gt.div`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start; /* Align all elements to the top */
  text-align: left;
  gap: 8px;

  && {
    a {
      color: var(--privy-color-accent);
    }
  }
`;
//#endregion
export { c as n, a as t };

//# sourceMappingURL=TodoList-CgrU7uwu-D_DsRyXg.js.map