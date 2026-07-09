import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as ForwardRef } from "./ChevronDownIcon-BHypLY8Y.js";
import { r as d } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { t as c } from "./ethers-BwspWcmN-By8HhHeX.js";
import { i as p$1, r as h$1, t as S$1 } from "./WalletLink-BfK-fCTT-CyT-DQGD.js";
//#region node_modules/@privy-io/react-auth/dist/esm/TransactionDetails-BVBOfy3P.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var g = ({ label: t, children: n, valueStyles: r }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(f, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { children: t }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(x, {
	style: { ...r },
	children: n
})] });
var f = gt.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  > :first-child {
    color: var(--privy-color-foreground-3);
    text-align: left;
  }

  > :last-child {
    color: var(--privy-color-foreground-2);
    text-align: right;
  }
`, x = gt.div`
  font-size: 14px;
  line-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-2);
  padding: 4px 8px;
`;
var m = ({ gas: t, tokenPrice: n, tokenSymbol: l }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(d, {
	style: { paddingBottom: "12px" },
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(b, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { children: "Est. Fees" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h$1, {
		weiQuantities: [BigInt(t)],
		tokenPrice: n,
		tokenSymbol: l
	}) })] }), n && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, { children: `${c(BigInt(t), l)}` })]
}), y = ({ value: t, gas: n, tokenPrice: l, tokenSymbol: o }) => {
	let c$1 = BigInt(t ?? 0) + BigInt(n);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(d, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(b, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { children: "Total (including fees)" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h$1, {
		weiQuantities: [BigInt(t || 0), BigInt(n)],
		tokenPrice: l,
		tokenSymbol: o
	}) })] }), l && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, { children: c(c$1, o) })] });
};
var b = gt.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 4px;
`, w = gt.div`
  display: flex;
  flex-direction: row;
  height: 12px;

  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
  font-weight: 400;
`, k = gt.div`
  font-size: 14px;
  line-height: 22.4px;
  font-weight: 400;
`;
var P = /*#__PURE__*/ (0, import_react.createContext)(void 0), I = /*#__PURE__*/ (0, import_react.createContext)(void 0), S = ({ defaultValue: e, children: t }) => {
	let [n, r] = (0, import_react.useState)(e || null);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(P.Provider, {
		value: {
			activePanel: n,
			togglePanel: (e) => {
				r(n === e ? null : e);
			}
		},
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, { children: t })
	});
}, j = ({ value: e, children: t }) => {
	let { activePanel: n, togglePanel: r } = (0, import_react.useContext)(P), l = n === e;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(I.Provider, {
		value: {
			onToggle: () => r(e),
			value: e
		},
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
			isActive: l ? "true" : "false",
			"data-open": String(l),
			children: t
		})
	});
}, B = ({ children: n }) => {
	let { activePanel: r } = (0, import_react.useContext)(P), { onToggle: l, value: o } = (0, import_react.useContext)(I), d = r === o;
	/*#__PURE__*/
	return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(F, {
		onClick: l,
		"data-open": String(d),
		children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, { children: n }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {
			isactive: d ? "true" : "false",
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
				height: "16px",
				width: "16px",
				strokeWidth: "2"
			})
		})]
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Q, {})] });
}, T = ({ children: e }) => {
	let { activePanel: t } = (0, import_react.useContext)(P), { value: n } = (0, import_react.useContext)(I);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(D, {
		"data-open": String(t === n),
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(L, { children: e })
	});
}, A = ({ children: e }) => {
	let { activePanel: t } = (0, import_react.useContext)(P), { value: n } = (0, import_react.useContext)(I);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(L, { children: "function" == typeof e ? e({ isActive: t === n }) : e });
};
var z = gt.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
`, F = gt.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  cursor: pointer;
  padding-bottom: 8px;
`, Q = gt.div`
  width: 100%;

  && {
    border-top: 1px solid;
    border-color: var(--privy-color-foreground-4);
  }
  padding-bottom: 12px;
`, W = gt.div`
  font-size: 14px;
  font-weight: 500;
  line-height: 19.6px;
  width: 100%;
  padding-right: 8px;
`, C = gt.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  padding: 12px;

  && {
    border: 1px solid;
    border-color: var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
  }
`, D = gt.div`
  position: relative;
  overflow: hidden;
  transition: max-height 25ms ease-out;

  &[data-open='true'] {
    max-height: 700px;
  }

  &[data-open='false'] {
    max-height: 0;
  }
`, L = gt.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 1px;
`, V = gt.div`
  transform: ${(e) => "true" === e.isactive ? "rotate(180deg)" : "rotate(0deg)"};
`;
var $ = ({ from: t, to: n, txn: r, transactionInfo: d, tokenPrice: a, gas: c, tokenSymbol: s }) => {
	let h = BigInt(r?.value || 0);
	/*#__PURE__*/
	return (0, import_jsx_runtime.jsx)(S, {
		...le().render.standalone ? { defaultValue: "details" } : {},
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
			value: "details",
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(B, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(E, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { children: d?.title || "Details" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(H, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(p$1, {
					weiQuantities: [h],
					tokenPrice: a,
					tokenSymbol: s
				}) })] }) }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(T, { children: [
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {
						label: "From",
						children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(S$1, {
							walletAddress: t,
							chainId: r.chainId || 1,
							chainType: "ethereum"
						})
					}),
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {
						label: "To",
						children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(S$1, {
							walletAddress: n,
							chainId: r.chainId || 1,
							chainType: "ethereum"
						})
					}),
					d && d.action && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {
						label: "Action",
						children: d.action
					}),
					c && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
						value: r.value,
						gas: c,
						tokenPrice: a,
						tokenSymbol: s
					})
				] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, { children: ({ isActive: e }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, {
					value: r.value,
					displayFee: e,
					gas: c || "0x0",
					tokenPrice: a,
					tokenSymbol: s
				}) })
			]
		})
	});
};
var E = gt.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`, H = gt.div`
  flex-shrink: 0;
  padding-left: 8px;
`;
//#endregion
export { $ as t };

//# sourceMappingURL=TransactionDetails-BVBOfy3P-B7bn8sNS.js.map