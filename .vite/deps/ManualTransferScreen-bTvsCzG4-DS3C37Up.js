import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { B as i$1, C as le, H as t$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Ot as ra, u as Ea } from "./index-D-3aiQ0j-1MTGw9An.js";
import { mn as formatUnits } from "./ccip-K-jgSw6Y.js";
import "./esm-B3XjN45Q.js";
import { X as F, bn as l, dt as require_lib, ft as A, z as p } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { c as m, l as u } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { n as require_browser, t as C } from "./QrCode-BxAVhbx2-DUPHewxl.js";
import { r as d } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { t as t$2 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import "./analytics-mkkvFRju-C8T6hf56.js";
import { t as e$1 } from "./getChainName-DjpPdUSc-CACj8aHk.js";
import { n as t$4 } from "./transaction-CnfuREWo-WO1pmY_i.js";
import { t as n } from "./getErc20Balance-CiyFDFQT-DVisiZZi.js";
import { t as r$1 } from "./Subtitle-CV-2yKE4-BvYjHrHj.js";
import { t as e$2 } from "./Title-BnzYV3Is-Dfs8kdvi.js";
import { t as j } from "./WalletInfoCard-CHPsZtT1-DfnrGrmN.js";
import { t as r$2 } from "./getUsdcMintAddress-DFI1hv05-BqpW6XiB.js";
import { t as i$2 } from "./InfoBanner-DkQEPd77-DLn4jLB0.js";
import { t as s$1 } from "./useWalletBalance-DDiglTNI-C3PtciXH.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ManualTransferScreen-bTvsCzG4.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_browser();
require_lib();
var B = { component: () => {
	let { wallets: A$1 } = p(), { connectors: B } = l(), E = B.filter(F).flatMap(((e) => e.wallets)), { data: $, setModalData: L, navigate: P, lastScreen: O } = g(), { rpcConfig: W, appId: q, createAnalyticsEvent: z, closePrivyModal: H } = l(), N = le(), [Q, R] = (0, import_react.useState)(void 0), [X, K] = (0, import_react.useState)(!1), V = $?.funding, { reloadBalance: Y } = s$1({
		rpcConfig: W,
		appId: q,
		address: "ethereum" === V.chainType ? V.address : void 0,
		chain: "ethereum" === V.chainType ? V.chain : void 0
	}), G = "solana" === V.chainType, J = G ? V.isUSDC ? "USDC" : "SOL" : V.erc20Address ? V.erc20ContractInfo?.symbol : V.chain.nativeCurrency.symbol, Z = G ? E.find((({ address: e }) => e === V.address)) : A$1.find((({ address: e }) => A(e) === A(V.address)));
	if (!V) return L({
		errorModalData: {
			error: Error("Couldn't find funding config"),
			previousScreen: O || "FundingMethodSelectionScreen"
		},
		funding: $?.funding,
		solanaFundingData: $?.solanaFundingData,
		sendTransaction: $?.sendTransaction
	}), P("ErrorScreen"), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, {});
	(0, import_react.useEffect)((() => {
		let e = G ? async function() {
			if ("solana" !== V.chainType) return;
			let e = N.solanaRpcs[V.chain];
			e ? (V.isUSDC ? async function({ rpc: e, address: r, mintAddress: t }) {
				let i = (await e.getTokenAccountsByOwner(r, { mint: t }, {
					encoding: "jsonParsed",
					commitment: "confirmed"
				}).send()).value[0]?.account;
				return i ? BigInt(i.data.parsed.info.tokenAmount.amount) : 0n;
			}({
				rpc: e.rpc,
				address: V.address,
				mintAddress: r$2(V.chain)
			}) : ra({
				rpc: e.rpc,
				address: V.address
			})).then(((e) => {
				let r = BigInt(e);
				Q && r > Q && (K(!0), z({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						provider: "manual",
						status: "success",
						chainType: "solana",
						address: Z?.address,
						value: V.isUSDC ? formatUnits(r - Q, 6) : formatUnits(r - Q, 9),
						token: V.isUSDC ? "USDC" : "SOL"
					}
				})), R(r);
			})) : console.warn("Unable to load solana rpc, skipping balance");
		} : async function() {
			"ethereum" === V.chainType && (async () => {
				if (!V.erc20Address) return await Y() ?? BigInt(0);
				{
					let { balance: e } = await n({
						chain: V.chain,
						address: V.address,
						erc20Address: V.erc20Address,
						rpcConfig: W,
						appId: q
					});
					return e;
				}
			})().then(((e) => {
				Q && e > Q && (K(!0), z({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						provider: "manual",
						status: "success",
						chainType: "ethereum",
						address: Z?.address,
						chainId: V.chain.id,
						value: formatUnits(e - Q, V.erc20ContractInfo?.decimals ?? 18),
						token: V.erc20ContractInfo?.symbol ?? V.erc20Address ?? "ETH"
					}
				})), R(e);
			})).catch((() => R(void 0)));
		}, r = setInterval(e, 2e3);
		return e(), () => clearInterval(r);
	}), [Q]);
	let _ = (0, import_react.useMemo)((() => null == Q ? "" : V.isUSDC ? i$1({
		amount: Q,
		decimals: 6
	}) : G ? t$4(Q, 3, !0, !0) : null != V.erc20ContractInfo?.decimals ? i$1({
		amount: Q,
		decimals: V.erc20ContractInfo.decimals
	}) : t$1({ wei: Q })), [
		Q,
		G,
		V
	]), ee = "ethereum" === V.chainType ? V.chain.name : e$1(V.chain), re = (0, import_react.useMemo)((() => "" === V.uiConfig?.receiveFundsTitle ? null : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: V.uiConfig?.receiveFundsTitle ?? `Receive ${V.amount} ${J ?? ""}`.trim() })), [
		V.uiConfig?.receiveFundsTitle,
		V.amount,
		J
	]), te = (0, import_react.useMemo)((() => "" === V.uiConfig?.receiveFundsSubtitle ? null : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$1, { children: V.uiConfig?.receiveFundsSubtitle ?? `Scan this code or copy your wallet address to receive funds on ${ee}.` })), [V.uiConfig?.receiveFundsSubtitle, ee]), oe = "solana" === V.chainType && V.isUSDC && r$2(V.chain) ? `?spl-token=${r$2(V.chain)}` : "";
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		re,
		te,
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(d, {
			style: {
				gap: "1rem",
				margin: re || te ? "1rem 0" : "0"
			},
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
					url: `${V.chainType}:${V.address}${oe}`,
					size: 200,
					squareLogoElement: U
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(i$2, {
					theme: N.appearance.palette.colorScheme,
					children: [
						"Make sure to send funds on ",
						ee,
						"."
					]
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(j, {
					title: "Your wallet",
					errMsg: void 0,
					showCopyButton: !0,
					balance: `${_} ${J}`,
					address: V.address
				}),
				X && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
					onClick: () => H({
						shouldCallAuthOnSuccess: !1,
						isSuccess: !0
					}),
					children: "Continue"
				})
			]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
var U = ({ ...r }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ea, {
	color: "black",
	...r
});
//#endregion
export { B as ManualTransferScreen, B as default };

//# sourceMappingURL=ManualTransferScreen-bTvsCzG4-DS3C37Up.js.map