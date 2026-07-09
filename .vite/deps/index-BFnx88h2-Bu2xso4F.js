import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { B as i$1, C as le$1, St as n$1, v as g, vt as s$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import { t as c } from "./useGetTokenPrice-DqGxnhWh-CpNZYc9n.js";
import { n as decodeFunctionData, pn as formatEther, qn as toHex, vn as decodeAbiParameters } from "./ccip-K-jgSw6Y.js";
import { r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import "./esm-B3XjN45Q.js";
import { O as gt, Ut as l$1, bn as l, dn as k$1, dt as require_lib, ft as A, wt as S, x as k, xt as N } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { o as Ii } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { c as m, l as u, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./KeyIcon-D2NbMnA8.js";
import "./esm-Bql265Uy.js";
import "./ChevronDownIcon-BHypLY8Y.js";
import "./ExclamationTriangleIcon-b7VoIo-L.js";
import { u as s$2 } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { t as n$2 } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { t as t$1 } from "./formatErc20TokenAmount-BuPk9xcy-CiDy4JrN.js";
import { o as o$1, r as l$2, t as c$1 } from "./ethers-BwspWcmN-By8HhHeX.js";
import { t as d } from "./Address-Wk5-LLxD-Dp1TIAdM.js";
import { n as t$2 } from "./transfer-6YztDh-t-Bz4sxgFb.js";
import { ErrorScreenView as h } from "./ErrorScreen-CuK0EZs_-CrWh4gqN.js";
import { t as n$3 } from "./getErc20TokenInfo-hLs9S06l-CusoevdG.js";
import { t as s$3 } from "./useWalletBalance-DDiglTNI-C3PtciXH.js";
import { t as $ } from "./TransactionDetails-BVBOfy3P-B7bn8sNS.js";
import { t as a$1 } from "./JsonTree-aPaJmPx7-Blpm96Q4.js";
import { n as Q$1, r as oe$1 } from "./TransactionErrorView-Dzu1RXAj-U48kMk-Z.js";
//#region node_modules/@privy-io/react-auth/dist/esm/index-BFnx88h2.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var z = [{
	constant: !0,
	inputs: [{
		name: "_owner",
		type: "address"
	}],
	name: "balanceOf",
	outputs: [{
		name: "balance",
		type: "uint256"
	}],
	payable: !1,
	stateMutability: "view",
	type: "function"
}], X = gt.div`
  display: flex;
  flex-direction: column;
  min-height: 72px;
`;
var J = ({ onBack: n, details: a }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(X, { children: [
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { backFn: n }),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(a$1, { data: a }),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
] });
var K = ({ gasUsed: e, effectiveGasPrice: t }) => {
	if (e && t) try {
		return toHex(e * t);
	} catch (e) {
		return;
	}
};
var Q = ({ txn: a, receipt: s, transactionInfo: i, onClose: o, tokenPrice: r, tokenSymbol: p, receiptHeader: l, receiptDescription: m }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: o }),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
		title: l ?? "Transaction complete!",
		description: m ?? "You're all set."
	}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
		tokenPrice: r,
		from: s.from,
		to: s.to,
		gas: K(s),
		txn: a,
		transactionInfo: i,
		tokenSymbol: p
	}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, {}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Y, {
		loading: !1,
		onClick: o,
		children: "All Done"
	}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s$2, {}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
] });
var Y = gt(m)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`;
var Z = [{
	constant: !1,
	inputs: [{
		name: "_salt",
		type: "bytes32"
	}, {
		name: "_initializer",
		type: "bytes"
	}],
	name: "deployAccount",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], ee = [
	{
		name: "from",
		type: "address"
	},
	{
		name: "param2",
		type: "address"
	},
	{
		name: "param3",
		type: "bytes"
	},
	{
		name: "param4",
		type: "tuple",
		components: []
	},
	{
		type: "tuple",
		components: [
			{
				name: "param5",
				type: "address"
			},
			{
				name: "param6",
				type: "uint256"
			},
			{
				name: "param7",
				type: "uint256"
			},
			{
				name: "encodedInitData",
				type: "bytes"
			}
		]
	}
], te = [{
	constant: !1,
	inputs: [{
		name: "spender",
		type: "address"
	}, {
		name: "value",
		type: "uint256"
	}],
	name: "approve",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], ne = [{
	inputs: [
		{
			name: "to",
			type: "address"
		},
		{
			name: "amount",
			type: "uint256"
		},
		{
			name: "memo",
			type: "bytes32"
		}
	],
	name: "transferWithMemo",
	outputs: [{
		name: "",
		type: "bool"
	}],
	stateMutability: "nonpayable",
	type: "function"
}], ae = [
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "uint256",
				name: "quantity",
				type: "uint256"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "uint256",
				name: "quantity",
				type: "uint256"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256[]",
				name: "tokenIds",
				type: "uint256[]"
			},
			{
				internalType: "uint256[]",
				name: "quantities",
				type: "uint256[]"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mintBatch",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256[]",
				name: "tokenIds",
				type: "uint256[]"
			},
			{
				internalType: "uint256[]",
				name: "quantities",
				type: "uint256[]"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mintBatch",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "uint256",
			name: "quantity",
			type: "uint256"
		}],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "uint256",
			name: "quantity",
			type: "uint256"
		}],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "string",
			name: "uri",
			type: "string"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "string",
			name: "uri",
			type: "string"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "tokenId",
			type: "uint256"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "tokenId",
			type: "uint256"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "string",
				name: "uri",
				type: "string"
			}
		],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "string",
				name: "uri",
				type: "string"
			}
		],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "batchMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "batchMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	}
], se = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenId",
			type: "uint256"
		}
	],
	name: "safeTransferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], ie = [{
	constant: !1,
	inputs: [{
		name: "_operator",
		type: "address"
	}, {
		name: "_approved",
		type: "bool"
	}],
	name: "setApprovalForAll",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], oe = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenId",
			type: "uint256"
		}
	],
	name: "transferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], re = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenIds",
			type: "uint256[]"
		},
		{
			name: "_amounts",
			type: "uint256[]"
		},
		{
			name: "_data",
			type: "bytes"
		}
	],
	name: "safeBatchTransferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], pe = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenId",
			type: "uint256"
		},
		{
			name: "_amount",
			type: "uint256"
		},
		{
			name: "_data",
			type: "bytes"
		}
	],
	name: "safeTransferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], le = (e, t) => {
	let n = me(te, e);
	if (n) return {
		action: "approve",
		functionName: "approve",
		isErc20Ish: !0,
		isNFTIsh: !1,
		spender: n.args[0],
		amount: n.args[1]
	};
	let a = me(t$2, e);
	if (a) return {
		action: "transfer",
		functionName: "transfer",
		isErc20Ish: !0,
		isNFTIsh: !1,
		transferTo: a.args[0],
		amount: a.args[1]
	};
	let s = me(ne, e);
	if (s) return {
		action: "transfer",
		functionName: "transferWithMemo",
		isErc20Ish: !0,
		isNFTIsh: !1,
		transferTo: s.args[0],
		amount: s.args[1]
	};
	if (!t) return {
		action: "transaction",
		functionName: "",
		isErc20Ish: !1,
		isNFTIsh: !1
	};
	let i = me(Z, e);
	if (i && "string" == typeof i.args[1]) {
		let e = ue(i.args[1]);
		if (e && e[4].encodedInitData) return le(e[4].encodedInitData, t);
	}
	let o = me(ie, e);
	if (o) return {
		action: "approve",
		functionName: "setApprovalForAll",
		isNFTIsh: !0,
		isErc20Ish: !1,
		operator: o.args[0],
		approved: o.args[1]
	};
	let r = me(oe, e);
	if (r) return {
		action: "transfer",
		functionName: "transferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: r.args[0],
		transferTo: r.args[1],
		tokenId: r.args[2]
	};
	let p = me(se, e);
	if (p) return {
		action: "transfer",
		functionName: "safeTransferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: p.args[0],
		transferTo: p.args[1],
		tokenId: p.args[2]
	};
	let l = me(pe, e);
	if (l) return {
		action: "transfer",
		functionName: "safeTransferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: l.args[0],
		transferTo: l.args[1],
		tokenId: l.args[2],
		amount: l.args[3]
	};
	let m = me(re, e);
	if (m) return {
		action: "batch transfer",
		functionName: "safeBatchTransferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: m.args[0],
		transferTo: m.args[1],
		tokenIds: m.args[2],
		amounts: m.args[3]
	};
	let u = me(ae, e);
	return u ? {
		action: "mint",
		functionName: u.functionName,
		isNFTIsh: !0,
		isErc20Ish: !1,
		args: u.args
	} : {
		action: "transaction",
		isErc20Ish: !1,
		isNFTIsh: !1
	};
};
var me = (e, t) => {
	try {
		let n = decodeFunctionData({
			abi: e,
			data: t
		});
		return {
			functionName: n.functionName,
			args: n.args || []
		};
	} catch (e) {
		return null;
	}
}, ue = (e) => {
	try {
		if ("string" == typeof e) return decodeAbiParameters(ee, `0x${e.slice(10)}`);
	} catch (e) {
		return null;
	}
}, ce = (e) => `${parseFloat(e).toFixed(2)}`;
function de(e, t) {
	let n = [], a = /* @__PURE__ */ new Map();
	if (e) {
		for (let t of e) if (t.in[0]) {
			let e;
			e = "ERC721" === t.asset.type || "approve_for_all" === t.in[0].value ? {
				id: `nft:${t.asset.name}`,
				nftName: t.asset.name,
				nftCount: t.in.length
			} : {
				id: `token:${t.asset.type}:${t.asset.symbol}:${t.asset.name}`,
				iconUrl: t.asset.logo_url,
				value: t.in[0].value,
				symbol: t.asset.symbol,
				usdValue: t.in[0].usd_price ? ce(t.in[0].usd_price) : void 0,
				decimals: t.asset.decimals
			}, n.push(e);
		} else if (t.out[0]?.value) {
			let e;
			e = "ERC721" === t.asset.type || "approve_for_all" === t.out[0].value ? {
				id: `nft:${t.asset.name}`,
				nftName: t.asset.name
			} : {
				id: `token:${t.asset.type}:${t.asset.symbol}:${t.asset.name}`,
				iconUrl: t.asset.logo_url,
				value: t.out[0].value,
				symbol: t.asset.symbol,
				usdValue: t.out[0].usd_price ? ce(t.out[0].usd_price) : void 0,
				decimals: t.asset.decimals
			}, a.has(e.id) || a.set(e.id, e);
		}
	}
	for (let e of t) for (let t of Object.keys(e.spenders)) {
		let n;
		n = "ERC721" === e.asset.type || "approve_for_all" === e.spenders[t]?.value ? {
			id: `nft:${e.asset.name}`,
			nftName: e.asset.name
		} : {
			id: `token:${e.asset.type}:${e.asset.symbol}:${e.asset.name}`,
			iconUrl: e.asset.logo_url,
			value: e.spenders[t]?.value,
			symbol: e.asset.symbol,
			usdValue: e.spenders[t]?.usd_price ? ce(e.spenders[t]?.usd_price) : void 0,
			decimals: e.asset.decimals
		}, a.has(n.id) || a.set(n.id, n);
	}
	return {
		assetsIn: n,
		assetsOut: Array.from(a.values())
	};
}
var ye = (e, t, n, s) => {
	let [i, r] = (0, import_react.useState)(null), { walletProxy: p } = l();
	return (0, import_react.useEffect)((() => {
		i && r(null), (async () => {
			if (!p || !t) return null;
			let a = [], i = !0, o = await Ii(e, n, t, s).catch(((t) => (t.message && t.message.includes("Insufficient balance for transaction") || t.message && t.message.includes("Insufficient funds for gas * price + value") || t.details && t.details.includes("insufficient funds") || t.details && t.details.includes("gas required exceeds allowance") ? i = !1 : a.push(t), e)));
			return {
				tx: o,
				totalGasEstimate: o.gas,
				hasFunds: i,
				errors: a
			};
		})().then(r);
	}), [e]), i;
};
var fe = new S(new N("There was an issue preparing your transaction", n$1.E32603_DEFAULT_INTERNAL_ERROR.eipCode)), be = (e, t) => e?.sendTransaction ? "transactionRequest" in e.sendTransaction ? e.sendTransaction.transactionRequest : e.sendTransaction.transactionRequests[t] : void 0;
var Te = { component: () => {
	let { data: l$3, onUserCloseViaDialogOrKeybindRef: m, setModalData: u, navigate: R } = g$1(), { client: O, rpcConfig: D, chains: P, closePrivyModal: $, walletProxy: L, showFiatPrices: W } = l(), { user: U } = k$1(), G = le$1(), [V, H] = (0, import_react.useState)(0), [X, K] = (0, import_react.useState)(0), [Y, Z] = (0, import_react.useState)(be(l$3, V)), [ee, te] = (0, import_react.useState)(null), [ne, ae] = (0, import_react.useState)(), [se, ie] = (0, import_react.useState)(!1), [oe, re] = (0, import_react.useState)(null), [pe, me] = (0, import_react.useState)(null), [ue, ce] = (0, import_react.useState)(null), [Te, he] = (0, import_react.useState)(void 0), [ge, ve] = (0, import_react.useState)(void 0), [Ie, ke] = (0, import_react.useState)(!1), [je, Ee] = (0, import_react.useState)(!1), [Me, Ce] = (0, import_react.useState)([]), [we, _e] = (0, import_react.useState)([]), [xe, Fe] = (0, import_react.useState)("uninitiated"), [Ne, Ae] = (0, import_react.useState)(void 0);
	if (!Y || !l$3?.sendTransaction || !l$3?.sendTransaction) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(h, {
		error: Error("Invalid transaction request"),
		allowlistConfig: G.allowlistConfig,
		onRetry: () => {
			l$3?.sendTransaction?.onFailure(fe), $({ shouldCallAuthOnSuccess: !1 });
		}
	});
	let { transactingWalletAddress: Se } = l$3.sendTransaction, Re = (0, import_react.useMemo)((() => P.find(((e) => Number(e.id) === Number(Y.chainId)))), [Y.chainId]), Oe = Re?.nativeCurrency.symbol ?? "ETH", De = (0, import_react.useMemo)((() => le(Y.data, !!G.embeddedWallets.extendedCalldataDecoding)), [Y.data]), { action: Pe, isErc20Ish: $e, isNFTIsh: Be, functionName: qe } = De, { toAddress: Le, tokenAddress: We } = (0, import_react.useMemo)((() => ({
		toAddress: De.isErc20Ish ? De.transferTo : Y.to ?? void 0,
		tokenAddress: De.isErc20Ish ? Y.to : void 0
	})), [De]);
	(0, import_react.useEffect)((() => {
		Y.to && Re && $e && n$3({
			address: Y.to,
			chain: Re,
			rpcConfig: G.rpcConfig,
			privyAppId: G.id
		}).then(te).catch(console.error);
	}), [Y.to, Re]);
	let { tokenPrice: Ue, isTokenPriceLoading: Ge } = c(Y.chainId), { balance: Ve } = s$3({
		rpcConfig: G.rpcConfig,
		appId: G.id,
		address: Se,
		chain: Re
	}), He = function({ rpcConfig: e, appId: t, address: n, chain: l$4, tokenInfo: m }) {
		let { chains: u } = l(), [c, f] = (0, import_react.useState)(null), [b, T] = (0, import_react.useState)(!1), h = (0, import_react.useMemo)((() => {
			let n = l$4 || u[0];
			if (n) return createPublicClient({
				chain: l$4,
				transport: http(s$1(n, e, t))
			});
		}), [
			l$4,
			e,
			t
		]), g = (0, import_react.useCallback)((async () => {
			if (n && h && m.address) try {
				return T(!0), await h.readContract({
					address: m.address,
					abi: z,
					functionName: "balanceOf",
					args: [n]
				});
			} catch (e) {
				console.error(e);
			} finally {
				T(!1);
			}
		}), [
			h,
			n,
			m?.address,
			l$4
		]);
		return (0, import_react.useEffect)((() => {
			g().then(((e) => null != e && f(e)));
		}), [g]), {
			balance: c,
			isLoading: b && null == c,
			formattedBalance: i$1({
				amount: c ?? BigInt(0),
				decimals: m.decimals
			})
		};
	}({
		rpcConfig: G.rpcConfig,
		appId: G.id,
		address: Se,
		tokenInfo: {
			address: We || "",
			decimals: ee?.decimals ?? 18
		},
		chain: Re
	}), ze = (0, import_react.useMemo)((() => l$1(Number(Y.chainId), P, D, { appId: G.id })), [Y.chainId, D]), Xe = ye(Y, Se, ze, l$3?.sendTransaction?.prepareTransactionRequest);
	(0, import_react.useEffect)((() => {
		Z(be(l$3, V));
	}), [V]), (0, import_react.useEffect)((() => {
		l$3.sendTransaction?.getIsSponsored ? l$3.sendTransaction.getIsSponsored().then(ae).catch(console.error) : ae(!1);
	}), [l$3.sendTransaction.getIsSponsored]);
	let Je = () => {
		if (!se) return oe ? l$3?.sendTransaction?.onSuccess({ hash: oe }) : ue || Xe?.errors[0] ? l$3?.sendTransaction?.onFailure(ue ?? Xe?.errors[0] ?? fe) : l$3?.sendTransaction?.onFailure(new S(new N("The user rejected the request", n$1.E4001_USER_REJECTED_REQUEST.eipCode))), $({ shouldCallAuthOnSuccess: !1 });
	};
	m.current = Je;
	let Ke = !!(l$3.funding && l$3.funding.supportedOptions.length > 0), Qe = c$1(BigInt(Xe?.totalGasEstimate ?? 0n), Oe), Ye = W && Ue ? o$1(BigInt(Xe?.totalGasEstimate ?? 0n), Ue) : void 0, Ze = c$1(Ve ?? 0n, Oe, void 0, !0), et = W && Ue ? o$1(Ve ?? 0n, Ue) : void 0, tt = ee && !He.isLoading && $e && "approve" !== Pe ? `${He.formattedBalance} ${ee.symbol}` : void 0, nt = l$3.sendTransaction?.uiOptions?.transactionInfo?.title;
	nt || (nt = "approve" === Pe ? $e ? "Confirm address" : "Confirm action" : `Approve ${Pe}`);
	let at = (0, import_react.useMemo)((() => {
		if (l$3.sendTransaction?.uiOptions?.description) return l$3.sendTransaction?.uiOptions?.description;
		if ("approve" === Pe && "setApprovalForAll" === qe && De.approved) {
			let a = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {
				address: De.operator || "",
				url: Re?.blockExplorers?.default?.url
			});
			/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				G.name,
				" would like your permission for ",
				a,
				" to transfer tokens on your behalf."
			] });
		}
		if ("approve" === Pe && "setApprovalForAll" === qe && !De.approved) {
			let a = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {
				address: De.operator || "",
				url: Re?.blockExplorers?.default?.url
			});
			/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				G.name,
				" would like your permission to revoke permissions of ",
				a,
				" from transferring tokens on your behalf."
			] });
		}
		return $e && "approve" === Pe || $e && "approve" === Pe ? `${G.name} would like your permission for ${A(De.spender)} to spend tokens on your behalf.` : `${G.name} wants your permission to approve the following transaction.`;
	}), [
		G.name,
		$e,
		De,
		l$3.sendTransaction?.uiOptions.description,
		qe
	]), st = l$3.sendTransaction?.uiOptions?.transactionInfo?.contractInfo?.imgUrl ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("img", {
		src: l$3.sendTransaction.uiOptions.transactionInfo.contractInfo.imgUrl,
		alt: l$3.sendTransaction.uiOptions.transactionInfo.contractInfo.imgAltText
	}) : null, it = !(!Xe || Xe.errors[0] || Xe.hasFunds || !1 !== ne), ot = it && Ke, rt = ot ? "Add funds" : l$3.sendTransaction?.uiOptions?.buttonText || (V < X ? "Continue" : "Approve"), pt = (e) => {
		if (!e) throw Error("Transaction scan failed");
		if ("Success" === e.validation.status && ("Benign" === e.validation.result_type ? ve("safe") : "Warning" === e.validation.result_type ? ve("warn") : "Malicious" === e.validation.result_type && (ve("error"), Ee(!0))), "Success" !== e.simulation.status) throw Error("Simulation failed");
		{
			he(e.simulation.params);
			let { assetsIn: t, assetsOut: n } = de(e.simulation.assets_diffs, e.simulation.exposures);
			if (0 === n.length && 0 === t.length) throw Error("No tokens found");
			Ce(n), _e(t);
		}
	};
	if ((0, import_react.useEffect)((() => {
		l$3.sendTransaction?.scanTransaction && G.embeddedWallets.transactionScanning.enabled && "uninitiated" === xe && (Fe("in progress"), l$3.sendTransaction.scanTransaction().then(((e) => {
			pt(e), Fe("completed");
		})).catch((() => Fe("failed"))));
	}), [!!l$3.sendTransaction?.scanTransaction]), (0, import_react.useEffect)((() => {
		l$3.sendTransaction?.scanTransaction && "failed" !== xe || ((e, t, n) => {
			if (K(((e) => e?.sendTransaction ? "transactionRequest" in e.sendTransaction ? 0 : e.sendTransaction.transactionRequests.length - 1 : 0)(l$3)), t.isErc20Ish && t.amount && n) {
				let e = t$1({
					amount: t.amount,
					decimals: n.decimals
				});
				Ae(e), Ce([{
					value: e,
					symbol: n?.symbol,
					decimals: n?.decimals
				}]);
			} else if (e.value) {
				let t = BigInt(e.value), n = Ue ? o$1(t, Ue) : void 0;
				Ce(W && n ? [{ value: n }] : [{
					value: l$2(t),
					symbol: Oe,
					decimals: 18,
					usdValue: n
				}]);
			} else Ce(W ? [{ value: "$0" }] : [{
				value: "0",
				symbol: Oe,
				decimals: 18
			}]);
		})(Xe?.tx ?? Y, De, ee);
	}), [
		Y,
		Xe?.tx,
		De,
		ee,
		xe
	]), pe) return (0, import_jsx_runtime.jsx)(Q, {
		txn: Xe?.tx ?? Y,
		onClose: Je,
		receipt: pe,
		transactionInfo: l$3.sendTransaction?.uiOptions.transactionInfo,
		tokenPrice: Ue,
		tokenSymbol: Oe,
		receiptHeader: l$3.sendTransaction?.uiOptions.successHeader,
		receiptDescription: l$3.sendTransaction?.uiOptions.successDescription
	});
	if (ue) /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(oe$1, {
		transactionError: ue,
		transactionHash: oe ?? void 0,
		chainType: "ethereum",
		chainId: Xe?.tx.chainId ?? Y.chainId,
		onClose: Je,
		onRetry: ({ resetNonce: e }) => {
			ce(null);
			let t = { ...Xe?.tx ?? Y };
			e && (t.nonce = void 0), Z(t);
		}
	});
	return Ie && Te ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(J, {
		details: Te,
		onBack: () => ke(!1)
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Q$1, {
		transactionIndex: V,
		onBack: 0 !== X && "number" == typeof V && 0 !== V ? () => {
			H(V - 1);
		} : void 0,
		maxIndex: X,
		disabled: it && !Ke || je,
		isSubmitting: se,
		submitError: ue,
		isPreparing: !Xe,
		isTokenPriceLoading: Ge,
		isTokenContractInfoLoading: !Be && !ee,
		prepareError: Xe?.errors[0],
		symbol: ee?.symbol,
		chain: Re,
		img: st,
		title: nt,
		subtitle: at,
		txValue: Y.value,
		fee: Ye ?? Qe,
		isSponsored: ne,
		from: Se ?? "",
		to: Le,
		tokenAddress: We ?? void 0,
		network: G.chains.find(((e) => e.id === Y.chainId))?.name ?? "",
		transactionDetails: {
			...De,
			formattedAmount: Ne
		},
		cta: rt,
		missingFunds: it,
		action: Pe,
		balance: tt ?? et ?? Ze,
		onClose: Je,
		onClick: ot ? async () => {
			if (!Se) return;
			if (!Ke) throw Error("Funding wallet is not enabled");
			let e = "FundingMethodSelectionScreen";
			u({
				...l$3,
				funding: {
					...l$3.funding,
					methodScreen: e,
					chainType: "ethereum",
					amount: formatEther(BigInt(Xe?.tx.value ?? 0) + BigInt(Xe?.totalGasEstimate?.toString() ?? 0)),
					chain: Re
				},
				solanaFundingData: l$3?.solanaFundingData
			}), R(e);
		} : async () => {
			if (V < X) H(V + 1);
			else {
				ie(!0);
				try {
					let e = await O.getAccessToken();
					if (se || !e || !L || !U) return;
					let t = await l$3.sendTransaction.onConfirm({ transactionRequest: Xe?.tx ?? Y });
					if (re(t), l$3.sendTransaction?.signOnly) return await new Promise(((e) => setTimeout(e, g))), l$3?.sendTransaction?.onSuccess({ hash: t }), $({ shouldCallAuthOnSuccess: !1 });
					let n = await ze.waitForTransactionReceipt({ hash: t });
					if ("reverted" === n.status) throw Error("Transaction failed");
					me(n);
				} catch (e) {
					console.warn({
						transaction: Xe?.tx ?? Y,
						error: e
					}), ce(e);
				} finally {
					ie(!1);
				}
			}
		},
		validation: ge,
		hasScanDetails: !!Te,
		setIsScanDetailsOpen: ke,
		preventMaliciousTransaction: je,
		setPreventMaliciousTransaction: Ee,
		tokensSent: Me,
		tokensReceived: we,
		isScanning: "in progress" === xe,
		isCancellable: l$3.sendTransaction?.uiOptions?.isCancellable ?? !1,
		functionName: qe
	});
} };
//#endregion
export { Te as SendTransactionScreen, Te as default };

//# sourceMappingURL=index-BFnx88h2-Bu2xso4F.js.map