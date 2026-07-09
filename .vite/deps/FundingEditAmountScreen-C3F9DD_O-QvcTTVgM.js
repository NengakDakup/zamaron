import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { t as c } from "./useGetTokenPrice-DqGxnhWh-CpNZYc9n.js";
import { dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { l as u, s as k } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as t$1 } from "./index-Dq_xe9dz-VFMyEjCm.js";
import { r as d } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { t as t$2 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import { t as e$1 } from "./Title-BnzYV3Is-Dfs8kdvi.js";
import { a as n } from "./ethers-BwspWcmN-By8HhHeX.js";
import { l as p, n as c$1, o as l, r as d$1, t as a } from "./styles-BN0iUUfS-Beu-BU_E.js";
//#region node_modules/@privy-io/react-auth/dist/esm/FundingEditAmountScreen-C3F9DD_O.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var y = { component: () => {
	let { data: y, setModalData: g$1 } = g(), C = y?.funding, x = "solana" === C.chainType, k$1 = (0, import_react.useRef)(null), { tokenPrice: S } = c(x ? "solana" : C.chain.id), D = x ? void 0 : C, T = !(!D?.erc20Address || D?.erc20ContractInfo), A = x ? C.isUSDC ? "USDC" : "SOL" : C.erc20Address ? C.erc20ContractInfo?.symbol : C.chain.nativeCurrency.symbol || "ETH", F = parseFloat(C.amount), w = !isNaN(F) && F > 0, I = S ? n(C.amount, S) : void 0;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, { children: "Confirm or edit amount" }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(d, {
			style: { marginTop: "32px" },
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(a, { children: T ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$1, { size: "50px" }) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(p, {
				onClick: () => k$1.current?.focus(),
				children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
					ref: k$1,
					value: C.amount,
					onChange: (t) => {
						let o = t.target.value;
						/^[0-9.]*$/.test(o) && o.split(".").length - 1 <= 1 && g$1({
							...y,
							funding: {
								...C,
								amount: o
							},
							solanaFundingData: y?.solanaFundingData ? {
								...y.solanaFundingData,
								amount: o
							} : void 0
						});
					}
				}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$1, { children: A })]
			}), !D?.erc20Address && !(x && C.isUSDC) && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(l, { children: I && w ? `${I} USD` : "" })] }) }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, {
				style: { marginTop: "1rem" },
				disabled: !w,
				onClick: C.onContinueWithExternalWallet,
				children: "Continue"
			})]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
//#endregion
export { y as FundingAmountEditScreen, y as default };

//# sourceMappingURL=FundingEditAmountScreen-C3F9DD_O-QvcTTVgM.js.map