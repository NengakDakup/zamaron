import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Ot as ra } from "./index-D-3aiQ0j-1MTGw9An.js";
import { n, t as c } from "./useGetTokenPrice-DqGxnhWh-CpNZYc9n.js";
import { mn as formatUnits } from "./ccip-K-jgSw6Y.js";
import { a as custom, d as publicActions, o as createWalletClient, r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import "./esm-B3XjN45Q.js";
import { $t as r, Wt as n$1, Yt as i$1, bn as l, dt as require_lib, ft as A, rt as P, z as p } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { n as Z, t as U } from "./BridgeNetworkSelectionView-BXhF9Ght-D9E7aIBo.js";
import { l as u } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as t$1 } from "./index-Dq_xe9dz-VFMyEjCm.js";
import { t as ForwardRef } from "./CheckCircleIcon-CEeuzsC5.js";
import "./ChevronDownIcon-BHypLY8Y.js";
import "./GlobeAltIcon-D4eDjN_w.js";
import "./WalletIcon-CYQxKLVs.js";
import { n as c$1, o as n$2, u as s } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { n as o$1 } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { t as t$2 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import "./analytics-mkkvFRju-C8T6hf56.js";
import { c as s$1, l as u$1, n as h, o as o$2, r as l$1, s as r$1 } from "./reservoir-DKpzKPcU-C-EN-tc3.js";
import { t as e$1 } from "./getChainName-DjpPdUSc-CACj8aHk.js";
import { n as t$4, t as n$3 } from "./transaction-CnfuREWo-WO1pmY_i.js";
import { t as I } from "./TransferOrBridgeLoadingScreen-BpWspIMo-BAT93ayk.js";
//#region node_modules/@privy-io/react-auth/dist/esm/AwaitingEvmToSolBridgingScreen-0YvHzVEi.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var _ = { component: () => {
	let _ = le(), { rpcConfig: V, appId: z, closePrivyModal: Q, createAnalyticsEvent: X } = l(), { navigate: K, setModalData: Y, data: J } = g(), Z$1 = le(), { wallets: ee } = p(), [te, ie] = (0, import_react.useState)(null), [re, ae] = (0, import_react.useState)(null), [oe, ne] = (0, import_react.useState)([]), [se, me] = (0, import_react.useState)(0), [de, ce] = (0, import_react.useState)(!1), [le$1, pe] = (0, import_react.useState)(!1), [ue, he] = (0, import_react.useState)(!1), [ge, fe] = (0, import_react.useState)(!1), [ve, je] = (0, import_react.useState)(), [ye, we] = (0, import_react.useState)();
	if (!J?.funding || "solana" !== J.funding.chainType) throw Error("Invalid funding data");
	let { address: Ie, chain: Te, connectedWallet: Ce } = J.funding, [be, Se] = (0, import_react.useState)(J.funding.amount), xe = ("ethereum" === Ce?.type ? Ce : void 0) ?? ee[0], ke = P(xe?.walletClientType || "unknown")?.name || "wallet", [Ae, Fe] = (0, import_react.useState)(null);
	(0, import_react.useEffect)((() => {
		(async () => {
			if (!xe) return;
			let e = await xe.getEthereumProvider();
			Fe(createWalletClient({
				account: xe.address,
				transport: custom(e)
			}).extend(publicActions));
		})().catch(console.error);
	}), [xe]);
	let [Pe, Ee] = (0, import_react.useState)(0n), Be = t$4(Pe);
	(0, import_react.useEffect)((() => {
		let e = _.solanaRpcs[Te];
		e ? ra({
			rpc: e.rpc,
			address: Ie
		}).then(((e) => Ee(BigInt(e)))).catch(console.error) : console.warn("Unable to load solana rpc, skipping balance");
	}), []);
	let [Le, Ue] = (0, import_react.useState)(), { tokenPrice: Me } = c("solana"), { fundingAmountInBaseUnit: We, fundingAmountInUsd: He } = n$3({
		amount: be,
		fee: 0n,
		tokenPrice: Me,
		isUsdc: J.funding.isUSDC
	});
	if ((0, import_react.useEffect)((() => {
		(async () => {
			if (!Ae || !xe) return;
			let e = ["solana:testnet", "solana:devnet"].includes(Te);
			e && console.warn("Solana testnets are not supported for bridging");
			let i = (await U({
				chains: n(Z$1.chains).filter((({ testnet: t }) => !!t === e)),
				address: xe.address,
				appId: z,
				rpcConfig: V
			})).filter(((e) => e.balance > 0n));
			if (i.length < 1) return void ie(new r(`Wallet ${A(xe.address)} does not have enough funds.`, void 0, i$1.INSUFFICIENT_BALANCE));
			i.sort(((e, t) => Number(t.balance - e.balance)));
			let r$2 = (await Promise.allSettled(i.map((async (e) => ({
				...e,
				quote: await l$1({
					isTestnet: !1,
					input: o$2({
						appId: z,
						amount: We.toString(),
						user: xe.address,
						recipient: Ie,
						destinationChainId: 792703809,
						destinationCurrency: "11111111111111111111111111111111",
						originChainId: e.chain.id
					})
				})
			}))))).filter(((e) => "fulfilled" === e.status)).map(((e) => e.value));
			if (r$2.length < 1) return void ie(new r(`Unable to fetch quotes for bridging. Wallet ${A(xe.address)} does not have enough funds.`, void 0, i$1.INSUFFICIENT_BALANCE));
			let a = r$2.map((({ quote: e, balance: t, chain: i }) => ({
				bridgeTx: u$1(e),
				balance: t,
				chain: i,
				isErc20Quote: !1
			}))).filter((({ bridgeTx: e }) => !!e));
			if (a.length > 1) return void ne(a);
			let o = a.at(0);
			o ? (pe(!0), Ue({
				data: o.bridgeTx.data,
				to: o.bridgeTx.to,
				value: o.bridgeTx.value,
				chain: o.chain
			})) : ie(new r(`Unable to select bridge option from quotes. Wallet ${A(xe.address)} does not have enough funds.`, void 0, i$1.INSUFFICIENT_BALANCE));
		})().catch(console.error);
	}), [Ae]), (0, import_react.useEffect)((() => {
		(async () => {
			let e, t;
			if (!Ae || !xe || de || ue || !Le) return;
			ce(!0);
			let i = createPublicClient({
				chain: Le.chain,
				transport: http(n$1(Le.chain, V, z))
			});
			try {
				e = await i.prepareTransactionRequest({
					account: xe.address,
					to: Le.to,
					chain: Le.chain,
					data: Le.data,
					value: BigInt(Le.value ?? 0)
				});
			} catch (e) {
				console.error(e), oe.length > 1 && ae(e.shortMessage ?? "Something went wrong");
			}
			if (e) {
				"eip1559" === e.type || "eip4844" === e.type || "eip7702" === e.type ? void 0 !== e.gasPrice && delete e.gasPrice : ("legacy" === e.type || "eip2930" === e.type) && (void 0 !== e.maxFeePerGas && delete e.maxFeePerGas, void 0 !== e.maxPriorityFeePerGas && delete e.maxPriorityFeePerGas), ce(!1), he(!0);
				try {
					await Ae.switchChain({ id: Le.chain.id });
				} catch (e) {
					await Ae.addChain({ chain: Le.chain }), await Ae.switchChain({ id: Le.chain.id });
				}
				try {
					t = await Ae.sendTransaction(e);
				} catch (e) {
					console.error(e), "TransactionExecutionError" === e.name && (oe.length < 1 ? ie(new r(e.shortMessage, void 0, i$1.TRANSACTION_FAILURE)) : ae(e.shortMessage ?? "Something went wrong"));
				}
				if (t) return await Ae.waitForTransactionReceipt({ hash: t }), le$1 ? (we("pending"), void je(t)) : (he(!1), fe(!0), void X({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						provider: "external",
						status: "success",
						txHash: t,
						address: xe.address,
						chainId: Le.chain.id,
						chainType: "ethereum",
						value: Le.value ? formatUnits(BigInt(Le.value), 18) : void 0,
						token: "ETH",
						destination: Ie,
						destinationClusterName: "mainnet-beta",
						destinationChainType: "solana",
						destinationValue: formatUnits(We, 9),
						destinationToken: "SOL"
					}
				}));
				he(!1);
			} else ce(!1);
		})().catch(console.error);
	}), [Ae, Le]), h({
		transactionHash: ve,
		isTestnet: !1,
		bridgingStatus: ye,
		setBridgingStatus: we,
		onSuccess({ transactionHash: e }) {
			pe(!1), fe(!0), X({
				eventName: "sdk_fiat_on_ramp_completed_with_status",
				payload: {
					provider: "external",
					status: "success",
					txHash: e,
					address: xe?.address,
					chainId: Le?.chain.id,
					chainType: "ethereum",
					value: Le?.value ? formatUnits(BigInt(Le.value), 18) : void 0,
					token: "ETH",
					destination: Ie,
					destinationClusterName: "mainnet-beta",
					destinationChainType: "solana",
					destinationValue: formatUnits(We, 9),
					destinationToken: "SOL"
				}
			});
		},
		onFailure({ error: e }) {
			pe(!1), ie(e);
		}
	}), (0, import_react.useEffect)((() => {
		te && (Y({
			funding: J?.funding,
			solanaFundingData: J?.solanaFundingData,
			sendTransaction: J?.sendTransaction,
			errorModalData: {
				error: te,
				previousScreen: "TransferFromWalletScreen"
			}
		}), K("ErrorScreen", !1));
	}), [te]), (0, import_react.useEffect)((() => {
		if (!ge) return;
		let e = setTimeout(Q, 4e3);
		return () => clearTimeout(e);
	}), [ge]), ge) return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$1, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$2, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$1, {
			title: "Success!",
			description: `You’ve successfully added ${be} SOL to your ${Z$1.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
	let qe = oe[se];
	return oe.length > 1 && qe ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Z, {
		displayName: ke,
		configuredFundingChain: Te,
		formattedBalance: Be,
		fundingAmount: be,
		fundingCurrency: "SOL",
		fundingAmountInUsd: He,
		options: oe,
		selectedOption: qe,
		isPreparing: de,
		isSubmitting: ue,
		addressToFund: Ie,
		fundingWalletAddress: xe?.address || "",
		errorMessage: re,
		onSubmit: () => {
			J.funding?.amount !== be ? async function() {
				if (xe && qe) try {
					let t = u$1(await l$1({
						isTestnet: !1,
						input: o$2({
							appId: z,
							amount: We.toString(),
							user: xe.address,
							recipient: Ie,
							destinationChainId: r$1,
							destinationCurrency: s$1,
							originChainId: qe.chain.id
						})
					}));
					if (!t) throw Error("Invalid transaction request");
					pe(!0), Ue({
						data: t.data,
						to: t.to,
						value: t.value,
						chain: qe.chain
					});
				} catch (e) {
					console.error(e), ie(new r("Unable to fetch quotes for bridging", e, i$1.INSUFFICIENT_BALANCE));
				}
			}().catch(console.error) : Ue({
				to: qe.bridgeTx.to,
				data: qe.bridgeTx.data,
				value: qe.bridgeTx.value,
				chain: qe.chain
			});
		},
		onSelect: (e) => {
			e !== se && (ae(null), me(e));
		},
		onAmountChange: Se
	}) : ue && xe ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
		walletClientType: xe?.walletClientType || "unknown",
		displayName: ke,
		addressToFund: Ie,
		isBridging: le$1,
		isErc20Flow: !1,
		chainId: "solana",
		chainName: e$1(Te),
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
export { _ as AwaitingEvmToSolBridgingScreen, _ as default };

//# sourceMappingURL=AwaitingEvmToSolBridgingScreen-0YvHzVEi-D8oBRAR3.js.map