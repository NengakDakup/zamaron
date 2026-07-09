import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { mn as formatUnits } from "./ccip-K-jgSw6Y.js";
import { O as gt, ft as A } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as C } from "./getFormattedUsdFromLamports-B6EqSEho-CmS7juTM.js";
import { n as t$1 } from "./transaction-CnfuREWo-WO1pmY_i.js";
import { i as m, n as i, o, t as c } from "./ethers-BwspWcmN-By8HhHeX.js";
//#region node_modules/@privy-io/react-auth/dist/esm/WalletLink-BfK-fCTT.mjs
var import_jsx_runtime = require_jsx_runtime();
var p = ({ weiQuantities: t, tokenPrice: r, tokenSymbol: n }) => {
	let i = m(t), l = r ? o(i, r) : void 0, c$1 = c(i, n);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(u, { children: l || c$1 });
}, h = ({ weiQuantities: n, tokenPrice: i, tokenSymbol: l }) => {
	let c$2 = m(n), d = i ? o(c$2, i) : void 0, m$1 = c(c$2, l);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(u, { children: d ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, { children: "USD" }), "<$0.01" === d ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, { children: "<" }), "$0.01"] }) : d] }) : m$1 });
}, f = ({ quantities: n, tokenPrice: o, tokenSymbol: s = "SOL", tokenDecimals: a = 9 }) => {
	let l = n.reduce(((e, t) => e + t), 0n), m = o && "SOL" === s && 9 === a ? C(l, o) : void 0, p = "SOL" === s && 9 === a ? t$1(l) : `${formatUnits(l, a)} ${s}`;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(u, { children: m ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "<$0.01" === m ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, { children: "<" }), "$0.01"] }) : m }) : p });
};
var u = gt.span`
  font-size: 14px;
  line-height: 140%;
  display: flex;
  gap: 4px;
  align-items: center;
`, g = gt.span`
  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
`, x = gt.span`
  font-size: 10px;
`, k = gt.span`
  display: flex;
  align-items: center;
`;
function y(e, t) {
	return `https://explorer.solana.com/account/${e}?chain=${t}`;
}
var S = (t) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
	href: "ethereum" === t.chainType ? i(t.chainId, t.walletAddress) : y(t.walletAddress, t.chainId),
	target: "_blank",
	children: A(t.walletAddress)
});
var $ = gt.a`
  &:hover {
    text-decoration: underline;
  }
`;
//#endregion
export { p as i, f as n, h as r, S as t };

//# sourceMappingURL=WalletLink-BfK-fCTT-CyT-DQGD.js.map