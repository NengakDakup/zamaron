import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le, L as r$1, _ as f } from "./context-CwQoLGKR-k5GKgxbg.js";
import { p as j } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import { g as parseEther } from "./_esm-RR3wDLH9.js";
import { $t as r$2, Vt as y, Yt as i$1, bn as l, dt as require_lib, rt as P$1, vt as G } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { n as n$1 } from "./PrivyPluginContext-DA-yS5vO-BvnWOsE_.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { l as u } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as t$1 } from "./index-Dq_xe9dz-VFMyEjCm.js";
import { t as ForwardRef } from "./CheckCircleIcon-CEeuzsC5.js";
import "./GlobeAltIcon-D4eDjN_w.js";
import "./WalletIcon-CYQxKLVs.js";
import { n as c, o as n$2, u as s$1 } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { n as o } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { t as t$2 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import { t as t$3 } from "./analytics-mkkvFRju-C8T6hf56.js";
import { a as n$3, c as s$2, n as h, o as o$1, r as l$1, s as r$3 } from "./reservoir-DKpzKPcU-C-EN-tc3.js";
import { t as I } from "./TransferOrBridgeLoadingScreen-BpWspIMo-BAT93ayk.js";
//#region node_modules/@privy-io/react-auth/dist/esm/AwaitingSolToEvmBridgingScreen-C5rddhrm.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var P = { component: function() {
	let P = le(), { closePrivyModal: B, createAnalyticsEvent: D, connectors: $ } = l(), { navigate: H, setModalData: M, data: q } = g(), O = le(), _ = (0, import_react.useRef)(!1), [Q, V] = (0, import_react.useState)(!1), [z, G$1] = (0, import_react.useState)(!1), [X, Y] = (0, import_react.useState)(null), [J, K] = (0, import_react.useState)(), [Z, ee] = (0, import_react.useState)();
	if (!q?.funding || "ethereum" !== q.funding.chainType) throw Error("Invalid funding data");
	let { amount: te, connectedWallet: re, chain: oe, solanaChain: ne, isUSDC: ae } = q.funding, ie = q.funding.address, se = q.funding.erc20Address, ce = q.funding.isUSDC ? "USDC" : oe.nativeCurrency.symbol, le$1 = (0, import_react.useMemo)((() => "solana" === re?.type ? re.provider : function({ connectors: e, connectedWalletAddress: t }) {
		let r = e.find(((e) => "solana" === e.chainType && e.wallets.some(((e) => e.address === t)))), o = r?.wallet.accounts.find(((e) => e.address === t));
		if (!r || !o) throw new r$2("Unable to find source wallet connector");
		return new r$1({
			wallet: r.wallet,
			account: o
		});
	}({
		connectors: $,
		connectedWalletAddress: re?.address || ""
	})), [re, $]), de = (0, import_react.useMemo)((() => {
		let e = n$1(j);
		if (!e) throw new r$2("Unable to load solana plugin");
		let t = P.solanaRpcs["solana:mainnet"];
		if (!t) throw new r$2("Unable to load mainnet RPC");
		return e.getSolanaRpcClient({
			rpc: t.rpc,
			rpcSubscriptions: t.rpcSubscriptions,
			chain: "solana:mainnet",
			blockExplorerUrl: t.blockExplorerUrl ?? "https://explorer.solana.com"
		});
	}), []), ue = P$1(G(le$1?.standardWallet.name || "unknown"))?.name || "wallet";
	return (0, import_react.useEffect)((() => {
		(async function() {
			if (!le$1 || !oe || _.current) return;
			let e = n$1(j);
			if (!e) return void Y(new r$2("Unable to solana plugin"));
			_.current = !0, oe?.testnet && console.warn("Solana testnets are not supported for bridging");
			let t = ae ? 1e6 * parseFloat(te) : parseEther(te), r = await l$1({
				isTestnet: !!oe.testnet,
				input: o$1({
					appId: O.id,
					amount: t.toString(),
					user: le$1.address,
					recipient: ie,
					destinationChainId: oe.id,
					originChainId: r$3,
					originCurrency: ae ? n$3 : s$2,
					destinationCurrency: ae ? se : void 0
				})
			}).catch(console.error);
			if (!r) return void Y(new r$2(`Unable to fetch quotes for bridging. Wallet ${y(le$1.address)} does not have enough funds.`, void 0, i$1.INSUFFICIENT_BALANCE));
			let o = await e.createTransactionFromRelayQuote({
				quote: r,
				source: le$1.address,
				solanaClient: de
			});
			if (o) try {
				V(!0);
				let t = await e.simulateTransaction({
					solanaClient: de,
					tx: o
				});
				if (t.hasError) return t.hasFunds ? (console.error("Transaction failed:", t.error), void Y(new r$2("Something went wrong", void 0, i$1.TRANSACTION_FAILURE))) : void Y(new r$2(`Wallet ${y(le$1?.address)} does not have enough funds. ${r.details.currencyIn.amountFormatted} ${ce} are needed to complete the transaction.`, void 0, i$1.INSUFFICIENT_BALANCE));
				let { signature: n } = await le$1.signAndSendTransaction({
					chain: "solana:mainnet",
					transaction: o
				});
				K(e.getAddressFromBuffer(n)), ee("pending");
			} catch (e) {
				if (console.error(e), /user rejected the request/gi.test(e.message || "")) return void Y(new r$2("Transaction was rejected by the user", void 0, i$1.TRANSACTION_FAILURE));
				Y(new r$2("Something went wrong", void 0, i$1.TRANSACTION_FAILURE));
			}
			else Y(new r$2(`Unable to select bridge option from quotes. Wallet ${y(le$1.address)} does not have enough funds.`, void 0, i$1.INSUFFICIENT_BALANCE));
		})().catch(console.error);
	}), []), h({
		transactionHash: J,
		isTestnet: !1,
		bridgingStatus: Z,
		setBridgingStatus: ee,
		onSuccess({ transactionHash: e }) {
			V(!1), G$1(!0), D({
				eventName: t$3,
				payload: {
					provider: "external",
					status: "success",
					txHash: e,
					address: le$1.address,
					chainType: "solana",
					clusterName: ne,
					token: "SOL",
					destinationAddress: ie,
					destinationChainId: oe.id,
					destinationChainType: "ethereum",
					destinationValue: te,
					destinationToken: ae ? "USDC" : "ETH"
				}
			});
		},
		onFailure({ error: e }) {
			V(!1), Y(e);
		}
	}), (0, import_react.useEffect)((() => {
		if (!z) return;
		let e = setTimeout(B, f);
		return () => clearTimeout(e);
	}), [z]), (0, import_react.useEffect)((() => {
		X && (M({
			funding: q?.funding,
			solanaFundingData: q?.solanaFundingData,
			sendTransaction: q?.sendTransaction,
			errorModalData: {
				error: X,
				previousScreen: "TransferFromWalletScreen"
			}
		}), H("ErrorScreen", !1));
	}), [X]), z ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$2, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(o, {
			title: "Success!",
			description: `You’ve successfully added ${te} ${ce} to your ${O.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s$1, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] }) : Q && le$1 ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
		walletClientType: G(le$1?.standardWallet.name || "unknown"),
		displayName: ue,
		addressToFund: ie,
		isBridging: Q,
		isErc20Flow: !1,
		chainId: oe.id,
		chainName: oe.name,
		totalPriceInUsd: void 0,
		totalPriceInNativeCurrency: void 0,
		gasPriceInUsd: void 0,
		gasPriceInNativeCurrency: void 0
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$1, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { style: { marginTop: "1rem" } }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
//#endregion
export { P as AwaitingSolToEvmBridgingScreen, P as default };

//# sourceMappingURL=AwaitingSolToEvmBridgingScreen-C5rddhrm-DBnS5xSN.js.map