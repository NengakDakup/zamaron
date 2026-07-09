import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as Check } from "./check-BXS_iFBq.js";
import { t as Copy } from "./copy-C4p7yyxP.js";
import { t as $ } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as e$1 } from "./ErrorMessage-D8VaAP5m-qRWbjV2u.js";
import { t as d } from "./shared-FM0rljBt-DUpHa2dk.js";
import { t as d$1 } from "./Address-Wk5-LLxD-Dp1TIAdM.js";
import { t as r$1 } from "./LabelXs-oqZNqbm_-C4DFuLsB.js";
//#region node_modules/@privy-io/react-auth/dist/esm/WalletInfoCard-CHPsZtT1.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var h = gt(d)`
  && {
    padding: 0.75rem;
    height: 56px;
  }
`, f = gt.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`, g = gt.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`, u = gt.div`
  font-size: 12px;
  line-height: 1rem;
  color: var(--privy-color-foreground-3);
`, x = gt(r$1)`
  text-align: left;
  margin-bottom: 0.5rem;
`, v = gt(e$1)`
  margin-top: 0.25rem;
`, y = gt($)`
  && {
    gap: 0.375rem;
    font-size: 14px;
  }
`;
var j = ({ errMsg: n, balance: m, address: l, className: d, title: p, showCopyButton: j = !1 }) => {
	let [b, w] = (0, import_react.useState)(!1);
	return (0, import_react.useEffect)((() => {
		if (b) {
			let e = setTimeout((() => w(!1)), 3e3);
			return () => clearTimeout(e);
		}
	}), [b]), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [
		p && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, { children: p }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, {
			className: d,
			$state: n ? "error" : void 0,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(f, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(g, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: l,
				showCopyIcon: !1
			}), void 0 !== m && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, { children: m })] }), j && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, {
				onClick: function(e) {
					e.stopPropagation(), navigator.clipboard.writeText(l).then((() => w(!0))).catch(console.error);
				},
				size: "sm",
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, b ? { children: ["Copied", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Check, { size: 14 })] } : { children: ["Copy", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Copy, { size: 14 })] })
			})] })
		}),
		n && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(v, { children: n })
	] });
};
//#endregion
export { j as t };

//# sourceMappingURL=WalletInfoCard-CHPsZtT1-DfnrGrmN.js.map