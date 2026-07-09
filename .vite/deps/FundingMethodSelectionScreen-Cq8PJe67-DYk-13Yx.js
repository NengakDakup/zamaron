import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { Bt as a, C as le, G as m, Ht as t$3, Nt as t$2, Pt as t$1, Rt as e$1, Tt as t$4, U as b, W as h, at as p, it as E, jt as o } from "./context-CwQoLGKR-k5GKgxbg.js";
import { v as t$5 } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import { Pn as getAddress } from "./ccip-K-jgSw6Y.js";
import { $t as r$1, X as F, b as j, bn as l, dt as require_lib, rt as P, z as p$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { l as u } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { n as ForwardRef, t as ForwardRef$1 } from "./QrCodeIcon-BeFnS04q.js";
import { t as e$2 } from "./WalletCards-DH1rqayz-GG89aPEU.js";
import { t as t$6 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import { a as f, c as n$1, i as e$3, s as m$1 } from "./styles-BN0iUUfS-Beu-BU_E.js";
import { t as ForwardRef$2 } from "./ArrowsRightLeftIcon-CLX_SLFl.js";
import { n as t$7, t as h$1 } from "./GooglePay-DA-Ff7zK-C_fedqHL.js";
import { t as i } from "./InfoBanner-DkQEPd77-DLn4jLB0.js";
import { t as t$8 } from "./ErrorBanner-CQERa7bL-DK7aG-Dz.js";
import { t as n$2 } from "./getErc20TokenInfo-hLs9S06l-CusoevdG.js";
import { t as l$1 } from "./index-DogQMhjg-D-6musHg.js";
//#region node_modules/@privy-io/react-auth/dist/esm/FundingMethodSelectionScreen-Cq8PJe67.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var G = (e) => {
	let [n, t] = (0, import_react.useState)();
	return (0, import_react.useEffect)((() => {
		e().then(((e) => {
			t(e);
		})).catch((() => {}));
	}), []), n;
};
function H(e) {
	let n = Q[e];
	if (!n) throw new r$1(`Unsupported chainId: ${e} for Coinbase Onramp`);
	return n;
}
var Q = {
	[t$1.id]: "ethereum",
	[e$1.id]: "base",
	[t$2.id]: "optimism",
	[o.id]: "polygon",
	[t$3.id]: "arbitrum",
	[a.id]: "avacchain",
	[t$4.id]: "monad"
};
var X = (e, n, t, a, o, i) => new Promise((async (r, d) => {
	let s = t$5();
	if (!s) return void d(Error("Unable to initialize flow"));
	let c = "ethereum" === n.chainType ? H(n.chain.id) : "solana", l = n.isUSDC ? "USDC" : "ethereum" === n.chainType ? h(n.chain.id, "native-currency") : "SOL", m = await e.initCoinbaseOnRamp({
		addresses: [{
			address: n.address,
			blockchains: [c]
		}],
		assets: [l]
	}), { url: p } = b({
		appId: e.getAppId(),
		input: m,
		amount: n.amount,
		blockchain: c,
		asset: l,
		experience: i
	});
	s.location = p.toString();
	let u = {
		...o?.funding,
		showAlternateFundingMethod: !0
	};
	n.usingDefaultFundingMethod && (u.usingDefaultFundingMethod = !1), t({
		funding: u,
		solanaFundingData: o?.solanaFundingData,
		coinbaseOnrampStatus: { popup: s }
	}), a("CoinbaseOnrampStatusScreen"), e.createAnalyticsEvent({
		eventName: "sdk_fiat_on_ramp_started",
		payload: {
			provider: "coinbase-onramp",
			value: n.amount,
			chainType: n.chainType,
			chainId: "ethereum" === n.chainType ? n.chain.id : n.chain
		}
	}), setTimeout((() => {
		t({
			funding: u,
			solanaFundingData: o?.solanaFundingData,
			coinbaseOnrampStatus: {
				partnerUserId: m.partner_user_id,
				popup: s
			}
		});
	}), 5e3), r();
})), $ = async (e, n, t, a, o, i, r, d) => {
	let s = t$5();
	if (!s) throw Error("Unable to initialize flow");
	let c = "ethereum" === n.chainType ? E(n.chain.id, a) : n.isUSDC ? "USDC_SOL" : "SOL", { signedUrl: l, externalTransactionId: m } = await e.signMoonpayOnRampUrl({
		address: n.address,
		useSandbox: t.fundingMethodConfig.moonpay.useSandbox ?? !1,
		config: {
			uiConfig: {
				accentColor: t.appearance.palette.accent,
				theme: t.appearance.palette.colorScheme
			},
			paymentMethod: d,
			currencyCode: c,
			quoteCurrencyAmount: l$1(n.amount)
		}
	});
	e.createAnalyticsEvent({
		eventName: "sdk_fiat_on_ramp_started",
		payload: {
			provider: "moonpay",
			value: n.amount,
			chainType: n.chainType,
			chainId: "ethereum" === n.chainType ? n.chain.id : n.chain
		}
	}), s.location = l;
	let p = {
		...r?.funding,
		showAlternateFundingMethod: !0
	};
	n.usingDefaultFundingMethod && (p.usingDefaultFundingMethod = !1), o({
		moonpayStatus: {},
		funding: p,
		solanaFundingData: r?.solanaFundingData
	}), i("MoonpayStatusScreen"), setTimeout((() => {
		o({
			moonpayStatus: { externalTransactionId: m },
			funding: p,
			solanaFundingData: r?.solanaFundingData
		});
	}), 8e3);
};
var J = async (e) => "undefined" != typeof window && "PaymentRequest" in window && await new window.PaymentRequest([{ supportedMethods: e }], {
	id: "0",
	total: {
		label: "Item",
		amount: {
			currency: "USD",
			value: "1.00"
		}
	}
}).canMakePayment();
var K = () => J("https://apple.com/apple-pay"), V = () => J("https://google.com/pay"), Y = { component: () => {
	let { wallets: r } = p$1(), { connectors: S } = l(), W = S.filter(F).flatMap(((e) => e.wallets)), { navigate: x, data: I, setModalData: M } = g(), { client: D } = l(), T = le(), k = I?.funding, A = G(K), E = G(V), _ = "solana" === k.chainType, P$1 = _ ? void 0 : k, L = (0, import_react.useMemo)((() => ((e, n, t, a, o, i) => {
		let r, d, s = "solana" === t.chainType, c = s ? void 0 : t, l = t.isUSDC ? "USDC" : c?.erc20Address ? void 0 : "native-currency", m$2 = !!s || l && p(Number(t.chain.id), l), p$2 = !!s || l && m(Number(t.chain.id), l), u = [];
		for (let r of (t.preferredCardProvider && t.supportedOptions.sort(((e) => e.provider === t.preferredCardProvider ? -1 : 1)), t.supportedOptions)) "card" === r.method && "coinbase" === r.provider && p$2 && u.push((() => X(n, t, a, o, i, "buy"))), "card" === r.method && "moonpay" === r.provider && m$2 && l && u.push((() => $(n, t, e, l, a, o, i, "credit_debit_card")));
		for (let e of t.supportedOptions) "exchange" === e.method && "coinbase" === e.provider && p$2 && (r = () => X(n, t, a, o, i, "buy"));
		for (let e of i?.funding?.supportedOptions ?? []) "wallets" === e.method && (d = () => o("TransferFromWalletScreen"));
		return {
			onFundWithCard: u,
			onFundWithExchange: r,
			onFundWithWallet: d
		};
	})(T, D, k, M, x, I)), [
		T,
		D,
		k,
		I,
		M,
		x
	]), H = _ ? W.find((({ address: e }) => e === k.address)) : r.find((({ address: e }) => getAddress(e) === getAddress(k.address))), J = P(H?.walletClientType || "unknown")?.name || "wallet", Y = H && "privy" !== H.walletClientType ? J : T.name, Z = (0, import_react.useMemo)((() => k.uiConfig?.landing?.title ? k.uiConfig?.landing?.title : `Add funds to your ${Y?.toLowerCase().endsWith("wallet") ? Y : Y + " wallet"}`), [k.uiConfig?.landing?.title, Y]);
	(0, import_react.useEffect)((() => {
		if (k?.defaultFundingMethod && k.usingDefaultFundingMethod) switch (M({
			funding: {
				...k,
				usingDefaultFundingMethod: !1
			},
			solanaFundingData: I?.solanaFundingData
		}), k?.defaultFundingMethod) {
			case "card":
				L.onFundWithCard[0] && L.onFundWithCard[0]();
				break;
			case "exchange":
				L.onFundWithExchange && L.onFundWithExchange();
				break;
			case "wallet":
				L.onFundWithWallet && L.onFundWithWallet();
				break;
			case "manual": x("ManualTransferScreen");
		}
	}), []), (0, import_react.useEffect)((() => {
		P$1?.erc20Address && !P$1.erc20ContractInfo && n$2({
			address: P$1.erc20Address,
			chain: P$1.chain,
			rpcConfig: T.rpcConfig,
			privyAppId: T.id
		}).then(((e) => {
			M({
				...I,
				funding: {
					...P$1,
					erc20ContractInfo: e ? {
						symbol: e.symbol,
						decimals: e.decimals
					} : void 0
				}
			});
		})).catch(console.error);
	}), [P$1?.erc20Address, P$1?.chain]);
	let ee = !(!P$1?.erc20Address || P$1?.erc20ContractInfo);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$6, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("h3", { children: Z }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(e$3, { children: [
			k.errorMessage && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$8, {
				theme: T.appearance.palette.colorScheme,
				children: k.errorMessage
			}),
			L.onFundWithCard?.[0] && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
				disabled: ee,
				onClick: L.onFundWithCard[0],
				children: [
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, { style: { width: 24 } }) }),
					"Pay with card",
					A ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h$1, { style: {
						marginLeft: "auto",
						maxWidth: "100%",
						width: "auto",
						height: "0.875rem"
					} }) : E ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$7, { style: {
						marginLeft: "auto",
						maxWidth: "100%",
						width: "auto",
						height: "0.875rem"
					} }) : null
				]
			}),
			L.onFundWithExchange && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
				disabled: ee,
				onClick: L.onFundWithExchange,
				children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$2, { style: { width: 24 } }) }), "Transfer from an exchange"]
			}),
			L.onFundWithWallet && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
				disabled: ee,
				onClick: L.onFundWithWallet,
				children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { style: { width: 24 } }) }), "Transfer from wallet"]
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
				disabled: ee,
				onClick: () => x("ManualTransferScreen"),
				children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, { style: { width: 24 } }) }), "Receive funds"]
			}),
			k?.showAlternateFundingMethod && L.onFundWithCard?.[1] && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i, {
				theme: T.appearance.palette.colorScheme,
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(m$1, { children: [
					"Having trouble or facing location restrictions?",
					" ",
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(f, {
						onClick: L.onFundWithCard[1],
						children: "Try a different provider."
					})
				] })
			})
		] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
//#endregion
export { Y as FundingMethodSelectionScreen, Y as default };

//# sourceMappingURL=FundingMethodSelectionScreen-Cq8PJe67-DYk-13Yx.js.map