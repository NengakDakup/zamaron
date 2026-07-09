import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { B as i, C as le$1, st as I } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Mn as isAddress } from "./ccip-K-jgSw6Y.js";
import { O as gt, bn as l$1, x as k } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { a as g, c as m, f as ForwardRef, i as V$1, l as u, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { r as ForwardRef$1 } from "./KeyIcon-D2NbMnA8.js";
import { i as ForwardRef$2, r as ForwardRef$3 } from "./esm-Bql265Uy.js";
import { t as ForwardRef$4 } from "./ChevronDownIcon-BHypLY8Y.js";
import { t as ForwardRef$5 } from "./ExclamationCircleIcon-DNzRhjJm.js";
import { t as e$1 } from "./ErrorMessage-D8VaAP5m-qRWbjV2u.js";
import { a as t, i as s, n as n$1, r as t$1, t as e$2 } from "./Value-tcJV9e0L-BogrkLN4.js";
import { t as n$2 } from "./LoadingSkeleton-U6-3yFwI-DT0ZCODf.js";
import { t as r$1 } from "./Subtitle-CV-2yKE4-BvYjHrHj.js";
import { t as e$3 } from "./Title-BnzYV3Is-Dfs8kdvi.js";
import { t as d } from "./shared-FM0rljBt-DUpHa2dk.js";
import { t as d$1 } from "./Address-Wk5-LLxD-Dp1TIAdM.js";
import { t as r$2 } from "./LabelXs-oqZNqbm_-C4DFuLsB.js";
import { t as j } from "./WalletInfoCard-CHPsZtT1-DfnrGrmN.js";
import { t as t$2 } from "./WarningBanner-D5LqDt95-jdVBKCci.js";
import { t as o } from "./Checkbox-BhNoOKjX-CCK7m7oF.js";
import { t as t$3 } from "./ErrorBanner-CQERa7bL-DK7aG-Dz.js";
//#region node_modules/@privy-io/react-auth/dist/esm/TransactionErrorView-Dzu1RXAj.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var B = gt(e$2)`
  cursor: pointer;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: var(--privy-color-accent);
  svg {
    fill: var(--privy-color-accent);
  }
`;
var W = ({ iconUrl: n, value: i, symbol: o, usdValue: t, nftName: l, nftCount: a, decimals: s, $isLoading: c }) => {
	if (c) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(z, { $isLoading: c });
	let d = i && t && s ? function(e, r, n) {
		let i = parseFloat(e), o = parseFloat(n);
		if (0 === i || 0 === o || Number.isNaN(i) || Number.isNaN(o)) return e;
		let t = Math.ceil(-Math.log10(.01 / (o / i))), l = Math.pow(10, t = Math.max(t = Math.min(t, r), 1)), a = +(Math.floor(i * l) / l).toFixed(t).replace(/\.?0+$/, "");
		return Intl.NumberFormat(void 0, { maximumFractionDigits: r }).format(a);
	}(i, s, t) : i;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)("div", { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(z, {
		$isLoading: c,
		children: [
			n && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {
				src: n,
				alt: "Token icon"
			}),
			a && a > 1 ? a + "x" : void 0,
			" ",
			l,
			d,
			" ",
			o
		]
	}), t && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(R, {
		$isLoading: c,
		children: ["$", t]
	})] });
};
var z = gt.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  ${n$2}
`;
var R = gt.span`
  color: var(--privy-color-foreground-2);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  ${n$2}
`;
var V = gt.img`
  height: 14px;
  width: 14px;
  margin-right: 4px;
  object-fit: contain;
`;
var U = (i) => {
	let { chain: o, transactionDetails: t$4, isTokenContractInfoLoading: l, symbol: a } = i, { action: s$1, functionName: c } = t$4;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(d, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(t, { children: [
		"transaction" !== s$1 && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Action" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: c })] }),
		"mint" === c && "args" in t$4 && t$4.args.filter(((e) => e)).map(((n, i) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: `Param ${i}` }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: "string" == typeof n && isAddress(n) ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
			address: n,
			url: o?.blockExplorers?.default?.url,
			showCopyIcon: !1
		}) : n?.toString() })] }, i))),
		"setApprovalForAll" === c && t$4.operator && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Operator" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
			address: t$4.operator,
			url: o?.blockExplorers?.default?.url,
			showCopyIcon: !1
		}) })] }),
		"setApprovalForAll" === c && void 0 !== t$4.approved && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Set approval to" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: t$4.approved ? "true" : "false" })] }),
		"transfer" === c || "transferWithMemo" === c || "transferFrom" === c || "safeTransferFrom" === c || "approve" === c ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["formattedAmount" in t$4 && t$4.formattedAmount && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$1, {
			$isLoading: l,
			children: [
				t$4.formattedAmount,
				" ",
				a
			]
		})] }), "tokenId" in t$4 && t$4.tokenId && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token ID" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: t$4.tokenId.toString() })] })] }) : null,
		"safeBatchTransferFrom" === c && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["amounts" in t$4 && t$4.amounts && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amounts" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: t$4.amounts.join(", ") })] }), "tokenIds" in t$4 && t$4.tokenIds && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token IDs" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: t$4.tokenIds.join(", ") })] })] }),
		"approve" === c && t$4.spender && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Spender" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
			address: t$4.spender,
			url: o?.blockExplorers?.default?.url,
			showCopyIcon: !1
		}) })] }),
		("transferFrom" === c || "safeTransferFrom" === c || "safeBatchTransferFrom" === c) && t$4.transferFrom && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Transferring from" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
			address: t$4.transferFrom,
			url: o?.blockExplorers?.default?.url,
			showCopyIcon: !1
		}) })] }),
		("transferFrom" === c || "safeTransferFrom" === c || "safeBatchTransferFrom" === c) && t$4.transferTo && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Transferring to" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
			address: t$4.transferTo,
			url: o?.blockExplorers?.default?.url,
			showCopyIcon: !1
		}) })] })
	] }) });
}, q = ({ variant: i, setPreventMaliciousTransaction: o$1, colorScheme: t = "light", preventMaliciousTransaction: l }) => "warn" === i ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(H, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(t$2, {
	theme: t,
	children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {
			style: { fontWeight: "500" },
			children: "Warning: Suspicious transaction"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("br", {}),
		"This has been flagged as a potentially deceptive request. Approving could put your assets or funds at risk."
	]
}) }) : "error" === i ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(H, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$3, {
	theme: t,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("strong", { children: "This is a malicious transaction" }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("br", {}),
		"This transaction transfers tokens to a known malicious address. Proceeding may result in the loss of valuable assets."
	] })
}), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(J, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o, {
	color: "var(--privy-color-error)",
	checked: !l,
	readOnly: !0,
	onClick: () => o$1(!l)
}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: "I understand and want to proceed anyways." })] })] }) }) : null;
var H = gt.div`
  margin-top: 1.5rem;
`, J = gt.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
`;
var K = ({ transactionIndex: e, maxIndex: r }) => "number" != typeof e || 0 === r ? "" : ` (${e + 1} / ${r + 1})`, Q = ({ img: a, submitError: s$2, prepareError: u$1, onClose: v, action: I, title: S, subtitle: M, to: $, tokenAddress: j, network: E, missingFunds: O, fee: D, from: N, cta: F, disabled: L, chain: P, isSubmitting: z, isPreparing: R, isTokenPriceLoading: V, isTokenContractInfoLoading: H, isSponsored: J, symbol: Q, balance: G, onClick: Y, transactionDetails: ne, transactionIndex: ie, maxIndex: oe, onBack: te, chainName: le, validation: ae, hasScanDetails: se, setIsScanDetailsOpen: ce, preventMaliciousTransaction: de, setPreventMaliciousTransaction: he, tokensSent: me, tokensReceived: ue, isScanning: pe, isCancellable: ge, functionName: fe }) => {
	let { showTransactionDetails: ye, setShowTransactionDetails: ke, hasMoreDetails: xe, isErc20Ish: ve } = ((e) => {
		let [r, n] = (0, import_react.useState)(!1), i = !0, o = !1;
		return (!e || e.isErc20Ish || "transaction" === e.action) && (i = !1), i && (o = Object.entries(e || {}).some((([e, r]) => r && ![
			"action",
			"isErc20Ish",
			"isNFTIsh"
		].includes(e)))), {
			showTransactionDetails: r,
			setShowTransactionDetails: n,
			hasMoreDetails: i && o,
			isErc20Ish: e?.isErc20Ish
		};
	})(ne), be = le$1(), we = ve && H || R || V || pe;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			onClose: v,
			backFn: te
		}),
		a && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Z, { children: a }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(e$3, {
			style: { marginTop: a ? "1.5rem" : 0 },
			children: [S, /*#__PURE__*/ (0, import_jsx_runtime.jsx)(K, {
				maxIndex: oe,
				transactionIndex: ie
			})]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$1, { children: M }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(t, {
			style: { marginTop: "2rem" },
			children: [
				(!!me[0] || we) && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [ue.length > 0 ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Send" }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "approve" === I ? "Approval amount" : "Amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col",
					children: me.map(((r, n) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, {
						iconUrl: r.iconUrl,
						value: "setApprovalForAll" === fe ? "All" : r.value,
						usdValue: r.usdValue,
						symbol: r.symbol,
						nftName: r.nftName,
						nftCount: r.nftCount,
						decimals: r.decimals
					}, n)))
				})] }),
				ue.length > 0 && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Receive" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col",
					children: ue.map(((r, n) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, {
						iconUrl: r.iconUrl,
						value: r.value,
						usdValue: r.usdValue,
						symbol: r.symbol,
						nftName: r.nftName,
						nftCount: r.nftCount,
						decimals: r.decimals
					}, n)))
				})] }),
				ne && "spender" in ne && ne?.spender ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Spender" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
					address: ne.spender,
					url: P?.blockExplorers?.default?.url
				}) })] }) : null,
				$ && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "To" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
					address: $,
					url: P?.blockExplorers?.default?.url,
					showCopyIcon: !0
				}) })] }),
				j && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token address" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
					address: j,
					url: P?.blockExplorers?.default?.url
				}) })] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Network" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: E })] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Estimated fee" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
					$isLoading: R || V || void 0 === J,
					children: J ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ee, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(re, { children: ["Sponsored by ", be.name] }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$2, {
						height: 16,
						width: 16
					})] }) : D
				})] }),
				xe && !se && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, {
					className: "cursor-pointer",
					onClick: () => ke(!ye),
					children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(t$1, {
						className: "flex items-center gap-x-1",
						children: [
							"Details",
							" ",
							/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$4, { style: {
								width: "0.75rem",
								marginLeft: "0.25rem",
								transform: ye ? "rotate(180deg)" : void 0
							} })
						]
					})
				}), ye && ne && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(U, {
					action: I,
					chain: P,
					transactionDetails: ne,
					isTokenContractInfoLoading: H,
					symbol: Q
				})] }),
				se && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(B, {
					onClick: () => ce(!0),
					children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {
						className: "text-color-primary",
						children: "Details"
					}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
						height: "14px",
						width: "14px",
						strokeWidth: "2"
					})]
				}) })
			]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, {}),
		s$2 ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
			style: { marginTop: "2rem" },
			children: s$2.message
		}) : u$1 && 0 === ie ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
			style: { marginTop: "2rem" },
			children: u$1.shortMessage ?? _
		}) : null,
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(q, {
			variant: ae,
			preventMaliciousTransaction: de,
			setPreventMaliciousTransaction: he
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(X, {
			$useSmallMargins: !(!u$1 && !s$2 && "warn" !== ae && "error" !== ae),
			address: N,
			balance: G,
			errMsg: R || u$1 || s$2 || !O ? void 0 : `Add funds on ${P?.name ?? le} to complete transaction.`
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
			style: { marginTop: "1rem" },
			loading: z,
			disabled: L || R,
			onClick: Y,
			children: F
		}),
		ge && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V$1, {
			style: { marginTop: "1rem" },
			onClick: v,
			isSubmitting: !1,
			children: "Not now"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
}, G = ({ img: o, title: a, subtitle: h, cta: u$2, instructions: f, network: I, blockExplorerUrl: S, isMissingFunds: M, submitError: $, parseError: j, total: E, swap: O, transactingWalletAddress: D, fee: N, balance: F, disabled: L, isSubmitting: P, isPreparing: W, isTokenPriceLoading: z, onClick: R, onClose: V, onBack: U, isSponsored: q }) => {
	let H = W || z, [J, K] = (0, import_react.useState)(!1), Q = le$1();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			onClose: V,
			backFn: U
		}),
		o && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Z, { children: o }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$3, {
			style: { marginTop: o ? "1.5rem" : 0 },
			children: a
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$1, { children: h }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(t, {
			style: {
				marginTop: "2rem",
				marginBottom: ".5rem"
			},
			children: [
				(E || H) && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
					$isLoading: H,
					children: E
				})] }),
				O && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Swap" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: O })] }),
				I && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Network" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: I })] }),
				(N || H || void 0 !== q) && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Estimated fee" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
					$isLoading: H,
					children: q && !H ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ee, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(re, { children: ["Sponsored by ", Q.name] }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$2, {
						height: 16,
						width: 16
					})] }) : N
				})] })
			]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(B, {
			onClick: () => K(((e) => !e)),
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: "Advanced" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$4, {
				height: "16px",
				width: "16px",
				strokeWidth: "2",
				style: {
					transition: "all 300ms",
					transform: J ? "rotate(180deg)" : void 0
				}
			})]
		}) }),
		J && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: f.map(((n, i$1) => "sol-transfer" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: ["Transfer ", n.withSeed ? "with seed" : ""] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$1, { children: [
				i({
					amount: n.value,
					decimals: n.token.decimals
				}),
				" ",
				n.token.symbol
			] })] }),
			!!n.toAccount && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Destination" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.toAccount,
				url: S
			}) })] })
		] }, i$1) : "spl-transfer" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: ["Transfer ", n.token.symbol] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.value.toString() })] }),
			!!n.fromAta && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Source" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.fromAta,
				url: S
			}) })] }),
			!!n.toAta && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Destination" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.toAta,
				url: S
			}) })] }),
			!!n.token.address && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.token.address,
				url: S
			}) })] })
		] }, i$1) : "ata-creation" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$2, { children: "Create token account" }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Program ID" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.program,
				url: S
			}) })] }),
			!!n.owner && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Owner" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.owner,
				url: S
			}) })] })
		] }, i$1) : "create-account" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: ["Create account ", n.withSeed ? "with seed" : ""] }) }),
			!!n.account && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Account" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.account,
				url: S
			}) })] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$1, { children: [i({
				amount: n.value,
				decimals: 9
			}), " SOL"] })] })
		] }, i$1) : "spl-init-account" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$2, { children: "Initialize token account" }) }),
			!!n.account && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Account" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.account,
				url: S
			}) })] }),
			!!n.mint && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Mint" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mint,
				url: S
			}) })] }),
			!!n.owner && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Owner" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.owner,
				url: S
			}) })] })
		] }, i$1) : "spl-close-account" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$2, { children: "Close token account" }) }),
			!!n.source && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Source" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.source,
				url: S
			}) })] }),
			!!n.destination && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Destination" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.destination,
				url: S
			}) })] }),
			!!n.owner && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Owner" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.owner,
				url: S
			}) })] })
		] }, i$1) : "spl-sync-native" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$2, { children: "Sync native" }) }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Program ID" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
			address: n.program,
			url: S
		}) })] })] }, i$1) : "raydium-swap-base-input" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: [
				"Raydium swap",
				" ",
				n.tokenIn && n.tokenOut ? `${n.tokenIn.symbol} → ${n.tokenOut.symbol}` : ""
			] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount in" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.amountIn.toString() })] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Minimum amount out" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.minimumAmountOut.toString() })] }),
			n.mintIn && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token in" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintIn,
				url: S
			}) })] }),
			n.mintOut && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token out" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintOut,
				url: S
			}) })] })
		] }, i$1) : "raydium-swap-base-output" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: [
				"Raydium swap",
				" ",
				n.tokenIn && n.tokenOut ? `${n.tokenIn.symbol} → ${n.tokenOut.symbol}` : ""
			] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Max amount in" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.maxAmountIn.toString() })] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount out" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.amountOut.toString() })] }),
			n.mintIn && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token in" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintIn,
				url: S
			}) })] }),
			n.mintOut && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token out" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintOut,
				url: S
			}) })] })
		] }, i$1) : "jupiter-swap-shared-accounts-route" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: [
				"Jupiter swap",
				" ",
				n.tokenIn && n.tokenOut ? `${n.tokenIn.symbol} → ${n.tokenOut.symbol}` : ""
			] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "In amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.inAmount.toString() })] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Quoted out amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.quotedOutAmount.toString() })] }),
			n.mintIn && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token in" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintIn,
				url: S
			}) })] }),
			n.mintOut && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token out" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintOut,
				url: S
			}) })] })
		] }, i$1) : "jupiter-swap-exact-out-route" === n.type ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: [
				"Jupiter swap",
				" ",
				n.tokenIn && n.tokenOut ? `${n.tokenIn.symbol} → ${n.tokenOut.symbol}` : ""
			] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Quoted in amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.quotedInAmount.toString() })] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Amount out" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.outAmount.toString() })] }),
			n.mintIn && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token in" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintIn,
				url: S
			}) })] }),
			n.mintOut && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Token out" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
				address: n.mintOut,
				url: S
			}) })] })
		] }, i$1) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Y, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Program ID" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$1, {
			address: n.program,
			url: S
		}) })] }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Data" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: n.discriminator })] })] }, i$1))) }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, {}),
		$ ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
			style: { marginTop: "2rem" },
			children: $.message
		}) : j ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
			style: { marginTop: "2rem" },
			children: _
		}) : null,
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(X, {
			$useSmallMargins: !(!j && !$),
			title: "",
			address: D,
			balance: F,
			errMsg: W || j || $ || !M ? void 0 : "Add funds on Solana to complete transaction."
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
			style: { marginTop: "1rem" },
			loading: P,
			disabled: L || W,
			onClick: R,
			children: u$2
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
};
var X = gt(j)`
  ${(e) => e.$useSmallMargins ? "margin-top: 0.5rem;" : "margin-top: 2rem;"}
`, Y = gt(t)`
  margin-top: 0.5rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-sm);
  padding: 0.5rem;
`, _ = "There was an error preparing your transaction. Your transaction request will likely fail.", Z = gt.div`
  display: flex;
  width: 100%;
  justify-content: center;
  max-height: 40px;

  > img {
    object-fit: contain;
    border-radius: var(--privy-border-radius-sm);
  }
`, ee = gt.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`, re = gt.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`;
var ne = (e) => e?.code === I.COMPLIANCE_BLOCKED, ie = () => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(se, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(de, {}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ce, {})] });
var oe = ({ transactionError: i, chainId: o, onClose: t, onRetry: a, chainType: s, transactionHash: d }) => {
	let { chains: h } = l$1(), [m, p] = (0, import_react.useState)(!1), { errorCode: g$1, errorMessage: f } = ((e, r) => {
		if ("ethereum" === r) return ne(e) ? {
			errorCode: "Transaction blocked",
			errorMessage: e.message
		} : {
			errorCode: e.details ?? e.message,
			errorMessage: e.shortMessage
		};
		let n = e.txSignature, i = e?.transactionMessage || "Something went wrong.";
		if (Array.isArray(e.logs)) {
			let r = e.logs.find(((e) => /insufficient (lamports|funds)/gi.test(e)));
			r && (i = r);
		}
		return {
			transactionHash: n,
			errorMessage: i
		};
	})(i, s), y = ne(i), k = (({ chains: e, chainId: r, chainType: n, transactionHash: i }) => "ethereum" === n ? e.find(((e) => e.id === r))?.blockExplorers?.default.url ?? "https://etherscan.io" : function(e, r) {
		return `https://explorer.solana.com/tx/${e}?chain=${r}`;
	}(i || "", r))({
		chains: h,
		chainId: o,
		chainType: s,
		transactionHash: d
	});
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: t }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(te, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ie, {}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(le, { children: g$1 }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ae, { children: y ? "This transaction cannot be completed." : "Please try again." }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ue, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(me, { children: "Error message" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ge, {
				$clickable: !1,
				children: f
			})] }),
			d && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ue, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(me, { children: "Transaction hash" }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(pe, { children: [
					"Copy this hash to view details about the transaction on a",
					" ",
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)("u", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("a", {
						href: k,
						children: "block explorer"
					}) }),
					"."
				] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ge, {
					$clickable: !0,
					onClick: async () => {
						await navigator.clipboard.writeText(d), p(!0);
					},
					children: [d, /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ke, { clicked: m })]
				})
			] }),
			!y && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(he, {
				onClick: () => a({ resetNonce: !!d }),
				children: "Retry transaction"
			})
		] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {})
	] });
};
var te = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`, le = gt.span`
  color: var(--privy-color-foreground);
  text-align: center;
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.25rem; /* 111.111% */
  text-align: center;
  margin: 10px;
`, ae = gt.span`
  margin-top: 4px;
  margin-bottom: 10px;
  color: var(--privy-color-foreground-3);
  text-align: center;

  font-size: 0.875rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 142.857% */
  letter-spacing: -0.008px;
`, se = gt.div`
  position: relative;
  width: 60px;
  height: 60px;
  margin: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
`, ce = gt(ForwardRef$5)`
  position: absolute;
  width: 35px;
  height: 35px;
  color: var(--privy-color-error);
`, de = gt.div`
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: var(--privy-color-error);
  opacity: 0.1;
`, he = gt(m)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`, me = gt.span`
  width: 100%;
  text-align: left;
  font-size: 0.825rem;
  color: var(--privy-color-foreground);
  padding: 4px;
`, ue = gt.div`
  width: 100%;
  margin: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`, pe = gt.text`
  position: relative;
  width: 100%;
  padding: 5px;
  font-size: 0.8rem;
  color: var(--privy-color-foreground-3);
  text-align: left;
  word-wrap: break-word;
`, ge = gt.span`
  position: relative;
  width: 100%;
  background-color: var(--privy-color-background-2);
  padding: 8px 12px;
  border-radius: 10px;
  margin-top: 5px;
  font-size: 14px;
  color: var(--privy-color-foreground-3);
  text-align: left;
  word-wrap: break-word;
  ${(e) => e.$clickable && "cursor: pointer;\n  transition: background-color 0.3s;\n  padding-right: 45px;\n\n  &:hover {\n    background-color: var(--privy-color-foreground-4);\n  }"}
`, fe = gt(ForwardRef$3)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`, ye = gt(ForwardRef$1)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`, ke = ({ clicked: r }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r ? ye : fe, {});
//#endregion
export { Q as n, oe as r, G as t };

//# sourceMappingURL=TransactionErrorView-Dzu1RXAj-U48kMk-Z.js.map