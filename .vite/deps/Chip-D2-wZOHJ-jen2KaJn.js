import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { D as ft, O as gt, T as Et } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as n$1 } from "./LoadingSkeleton-U6-3yFwI-DT0ZCODf.js";
//#region node_modules/@privy-io/react-auth/dist/esm/Chip-D2-wZOHJ.mjs
var import_jsx_runtime = require_jsx_runtime();
var n = ({ children: o, color: i, isLoading: e, isPulsing: l, ...n }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(a, {
	$color: i,
	$isLoading: e,
	$isPulsing: l,
	...n,
	children: o
});
var a = gt.span`
  padding: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem; /* 150% */
  border-radius: var(--privy-border-radius-xs);
  display: flex;
  align-items: center;
  ${(r) => {
	let e, l;
	"green" === r.$color && (e = "var(--privy-color-success-dark)", l = "var(--privy-color-success-light)"), "red" === r.$color && (e = "var(--privy-color-error)", l = "var(--privy-color-error-light)"), "gray" === r.$color && (e = "var(--privy-color-foreground-2)", l = "var(--privy-color-background-2)");
	let n = Et`
      from, to {
        background-color: ${l};
      }

      50% {
        background-color: rgba(${l}, 0.8);
      }
    `;
	return ft`
      color: ${e};
      background-color: ${l};
      ${r.$isPulsing && ft`
        animation: ${n} 3s linear infinite;
      `};
    `;
}}

  ${n$1}
`;
//#endregion
export { n as t };

//# sourceMappingURL=Chip-D2-wZOHJ-jen2KaJn.js.map