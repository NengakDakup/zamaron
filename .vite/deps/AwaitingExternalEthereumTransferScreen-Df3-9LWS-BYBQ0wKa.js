import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { P as Qi } from "./index-D-3aiQ0j-1MTGw9An.js";
import { n as n$1, t as c } from "./useGetTokenPrice-DqGxnhWh-CpNZYc9n.js";
import { mn as formatUnits, xn as encodeFunctionData } from "./ccip-K-jgSw6Y.js";
import { a as custom, d as publicActions, g as parseEther, o as createWalletClient, r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import "./esm-B3XjN45Q.js";
import { $t as r$1, Wt as n$2, Yt as i, bn as l, dt as require_lib, ft as A, rt as P, z as p } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { n as Z, t as U } from "./BridgeNetworkSelectionView-BXhF9Ght-D9E7aIBo.js";
import { l as u } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as t$1 } from "./index-Dq_xe9dz-VFMyEjCm.js";
import { t as ForwardRef } from "./CheckCircleIcon-CEeuzsC5.js";
import "./ChevronDownIcon-BHypLY8Y.js";
import "./GlobeAltIcon-D4eDjN_w.js";
import "./WalletIcon-CYQxKLVs.js";
import { n as c$1, o as n$3, u as s } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { n as o } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { t as t$2 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import { t as t$3 } from "./analytics-mkkvFRju-C8T6hf56.js";
import { l as u$1, n as h, o as o$1, r as l$1, t as f$1 } from "./reservoir-DKpzKPcU-C-EN-tc3.js";
import { t as n$4 } from "./getErc20Balance-CiyFDFQT-DVisiZZi.js";
import { t as I } from "./TransferOrBridgeLoadingScreen-BpWspIMo-BAT93ayk.js";
import { t as t$4 } from "./formatErc20TokenAmount-BuPk9xcy-CiDy4JrN.js";
import { a as n$5, i as m, o as o$2, t as c$2 } from "./ethers-BwspWcmN-By8HhHeX.js";
import { n as t$5, t as a$1 } from "./transfer-6YztDh-t-Bz4sxgFb.js";
//#region node_modules/@privy-io/react-auth/dist/esm/AwaitingExternalEthereumTransferScreen-Df3-9LWS.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var Y = { component: () => {
	let { rpcConfig: Y, appId: Z$1, closePrivyModal: J, createAnalyticsEvent: ee } = l(), { navigate: te, setModalData: re, data: ie } = g(), ae = le(), { wallets: ne } = p(), [oe, se] = (0, import_react.useState)(!1), [de, ce] = (0, import_react.useState)(0n), [le$1, me] = (0, import_react.useState)(!1), [ue, pe] = (0, import_react.useState)(null), [he, fe] = (0, import_react.useState)(null), [ge, ve] = (0, import_react.useState)([]), [ye, je] = (0, import_react.useState)(0), [Ce, Ie] = (0, import_react.useState)([]), [we, Te] = (0, import_react.useState)(!1), [be, Ee] = (0, import_react.useState)(!1), [Se, Ae] = (0, import_react.useState)(!1), [Ne, xe] = (0, import_react.useState)(!1), [Fe, ke] = (0, import_react.useState)(), [Be, Pe] = (0, import_react.useState)();
	if (!ie?.funding || "ethereum" !== ie.funding.chainType) throw Error("Invalid funding data");
	let { erc20ContractInfo: Me, chain: Le, connectedWallet: We } = ie.funding, He = ie.funding.address, Ue = ie.funding.erc20Address, [qe, $e] = (0, import_react.useState)(ie.funding.amount);
	(0, import_react.useEffect)((() => {
		Ue && !Me && pe(Error("Unable to fetch token details"));
	}), []);
	let Re = !!Ue && !!Me, _e = Re ? BigInt(parseFloat(qe) * 10 ** Me.decimals) : parseEther(qe), De = ("ethereum" === We?.type ? We : void 0) ?? ne[0], Qe = P(De?.walletClientType || "unknown")?.name || "wallet", [Ve, Oe] = (0, import_react.useState)(null);
	(0, import_react.useEffect)((() => {
		(async () => {
			if (!De) return;
			let e = await De.getEthereumProvider();
			Oe(createWalletClient({
				account: De.address,
				transport: custom(e)
			}).extend(publicActions));
		})().catch(console.error);
	}), [De]);
	let [ze, Xe] = (0, import_react.useState)(0n);
	(0, import_react.useEffect)((() => {
		createPublicClient({
			chain: Le,
			transport: http(n$2(Le, Y, Z$1))
		}).getBalance({ address: He }).then(Xe).catch(console.error);
	}), []);
	let [Ke, Ye] = (0, import_react.useState)(0n);
	(0, import_react.useEffect)((() => {
		Re && n$4({
			chain: Le,
			address: He,
			appId: Z$1,
			rpcConfig: Y,
			erc20Address: Ue
		}).then(((e) => Ye(e.balance))).catch(console.error);
	}), []);
	let { tokenPrice: Ze } = c(Le.id), [Je, et] = (0, import_react.useState)({
		to: He,
		chain: Le,
		value: _e,
		data: void 0
	});
	(0, import_react.useEffect)((() => {
		(async () => {
			let e, t;
			if (!Ve || !De || we || Se) return;
			Te(!0);
			let r = createPublicClient({
				chain: Je.chain,
				transport: http(n$2(Je.chain, Y, Z$1))
			});
			if (Re && !Je.data) return await r.simulateContract({
				address: Ue,
				chain: Je.chain,
				abi: t$5,
				functionName: "transfer",
				args: [He, _e],
				account: De.address
			}).catch(((e) => {
				if ("ContractFunctionZeroDataError" === e?.cause?.name || e?.message?.includes("returned no data")) return r.simulateContract({
					address: Ue,
					chain: Je.chain,
					abi: a$1,
					functionName: "transfer",
					args: [He, _e],
					account: De.address
				}).catch(((e) => {
					console.warn("Simulated token transfer failed with error, fetching bridge options.", e);
				}));
				console.warn("Simulated token transfer failed with error, fetching bridge options.", e);
			})) ? (Te(!1), void et({
				to: Ue,
				chain: Je.chain,
				data: encodeFunctionData({
					abi: t$5,
					functionName: "transfer",
					args: [He, _e]
				}),
				value: "0x0"
			})) : (Te(!1), void me(!0));
			try {
				e = await r.prepareTransactionRequest({
					account: De.address,
					to: Je.to,
					chain: Je.chain,
					data: Je.data,
					value: BigInt(Je.value ?? 0)
				});
			} catch (e) {
				if (console.error(e), ge.length > 1) fe(e.shortMessage ?? "Something went wrong");
				else if (be && 0 === ge.length) return void pe(new r$1(`Wallet ${A(De.address)} does not have enough funds.`, void 0, i.INSUFFICIENT_BALANCE));
			}
			if (!e) return Te(!1), void me(!0);
			"eip1559" === e.type || "eip4844" === e.type || "eip7702" === e.type ? void 0 !== e.gasPrice && delete e.gasPrice : ("legacy" === e.type || "eip2930" === e.type) && (void 0 !== e.maxFeePerGas && delete e.maxFeePerGas, void 0 !== e.maxPriorityFeePerGas && delete e.maxPriorityFeePerGas), Te(!1), Ae(!0), se(!0), ce(e.gas);
			try {
				await Ve.switchChain({ id: Je.chain.id });
			} catch (e) {
				await Ve.addChain({ chain: Je.chain }), await Ve.switchChain({ id: Je.chain.id });
			}
			try {
				t = await Ve.sendTransaction(e);
			} catch (e) {
				if (console.error(e), "TransactionExecutionError" === e.name) if (ge.length < 1) {
					let t = e.shortMessage;
					(e.shortMessage.includes("rejected the request") || e.details.includes("rejected the request")) && (t = "User rejected the request."), pe(new r$1(t, void 0, i.TRANSACTION_FAILURE));
				} else fe(e.shortMessage ?? "Something went wrong");
			}
			if (t) {
				if (await Ve.waitForTransactionReceipt({ hash: t }), Ae(!1), be) {
					if (Ce.length > 0) {
						let [e, ...t] = Ce;
						if (!e) return;
						Ie(t), et(e);
						return;
					}
					ke(t), Pe("pending");
					return;
				}
				xe(!0), re(Qi(ie, "completed", t, De?.walletClientType, Re, Me, Le)), ee({
					eventName: t$3,
					payload: {
						provider: "external",
						status: "success",
						txHash: t,
						address: De.address,
						chainId: Je.chain.id,
						chainType: "ethereum",
						value: Je.value ? formatUnits(BigInt(Je.value), Me?.decimals ?? 18) : void 0,
						token: Me?.symbol ?? Ue ?? "ETH",
						destinationAddress: He,
						destinationChainId: Le.id,
						destinationChainType: "ethereum",
						destinationValue: _e ? formatUnits(_e, Me?.decimals ?? 18) : void 0,
						destinationToken: Me?.symbol ?? Ue ?? Le.nativeCurrency.name
					}
				});
			} else Ae(!1);
		})().catch(console.error);
	}), [Ve, Je]), (0, import_react.useEffect)((() => {
		(async () => {
			if (!le$1 || !Ve || !De) return;
			let e = n$1(ae.chains).filter(((e) => e.id !== Le.id && !!e.testnet == !!Le.testnet));
			Re && e.unshift(Le);
			let t = await U({
				chains: e,
				address: De.address,
				appId: Z$1,
				rpcConfig: Y
			}), r = Re ? t.filter(((e) => e.balance > 0n)) : t.filter(((e) => e.balance > _e)), i$1 = Re && t.every(((e) => 0n === e.balance));
			if (r.length < 1) return void pe(new r$1(i$1 ? `Wallet ${A(De.address)} doesn't have enough funds to cover gas fees. Top up your wallet and try again.` : `Wallet ${A(De.address)} does not have enough funds.`, void 0, i.INSUFFICIENT_BALANCE));
			r.sort(((e, t) => Number(Re ? (t.erc20Balance ?? 0n) - (e.erc20Balance ?? 0n) : t.balance - e.balance)));
			let a = r.flatMap(((e) => {
				let t = [{
					...e,
					isErc20Quote: !1,
					isTestnet: !!Le.testnet,
					input: o$1({
						appId: Z$1,
						amount: _e.toString(),
						user: De.address,
						recipient: He,
						destinationChainId: Le.id,
						destinationCurrency: Ue,
						originChainId: e.chain.id
					})
				}];
				return Re && Ue && (e.erc20Balance ?? 0n) > 0n && t.push({
					...e,
					isErc20Quote: !0,
					isTestnet: !!Le.testnet,
					input: o$1({
						appId: Z$1,
						amount: _e.toString(),
						user: De.address,
						recipient: He,
						destinationChainId: Le.id,
						destinationCurrency: Ue,
						originChainId: e.chain.id,
						originCurrency: e.erc20Address
					})
				}), t;
			})), n = (await Promise.allSettled(a.map((async (e) => ({
				...e,
				quote: await l$1(e)
			}))))).filter(((e) => "fulfilled" === e.status)).map(((e) => e.value));
			if (n.length < 1) return void pe(new r$1(`Wallet ${A(De.address)} does not have enough funds.`, void 0, i.INSUFFICIENT_BALANCE));
			let o = n.map(((e) => ({
				bridgeTx: u$1(e.quote),
				allTxSteps: f$1(e.quote),
				balance: e.balance,
				chain: e.chain,
				erc20Balance: e.erc20Balance,
				isErc20Quote: e.isErc20Quote
			}))).filter(((e) => !!e.bridgeTx));
			if (o.length > 1) return void ve(o);
			let s = o[0];
			if (!s) return void pe(new r$1(`Wallet ${A(De.address)} does not have enough funds.`, void 0, i.INSUFFICIENT_BALANCE));
			let [d, ...c] = s.allTxSteps ?? [s.bridgeTx];
			d ? (Ee(!0), Ie(c.map(((e) => ({
				...e,
				chain: s.chain
			})))), et({
				data: d.data,
				to: d.to,
				value: d.value,
				chain: s.chain
			})) : pe(new r$1(`Wallet ${A(De.address)} does not have enough funds.`, void 0, i.INSUFFICIENT_BALANCE));
		})().catch(console.error);
	}), [le$1]), h({
		transactionHash: Fe,
		isTestnet: !!Le.testnet,
		bridgingStatus: Be,
		setBridgingStatus: Pe,
		onSuccess({ transactionHash: e }) {
			Ee(!1), xe(!0), re(Qi(ie, "completed", e, De?.walletClientType, Re, Me, Le)), ee({
				eventName: t$3,
				payload: {
					provider: "external",
					status: "success",
					txHash: e,
					address: De?.address,
					chainId: Je.chain.id,
					chainType: "ethereum",
					value: Je.value ? formatUnits(BigInt(Je.value), Me?.decimals ?? 18) : void 0,
					token: Me?.symbol ?? Ue ?? "ETH",
					destinationAddress: He,
					destinationChainId: Le.id,
					destinationChainType: "ethereum",
					destinationValue: _e ? formatUnits(_e, Me?.decimals ?? 18) : void 0,
					destinationToken: Me?.symbol ?? Ue ?? Le.nativeCurrency.name
				}
			});
		},
		onFailure({ error: e }) {
			Ee(!1), pe(e);
		}
	}), (0, import_react.useEffect)((() => {
		ue && (re({
			funding: ie?.funding,
			solanaFundingData: ie?.solanaFundingData,
			sendTransaction: ie?.sendTransaction,
			errorModalData: {
				error: ue,
				previousScreen: "TransferFromWalletScreen"
			}
		}), te("ErrorScreen", !1));
	}), [ue]);
	let tt = !Re && Ze ? n$5(qe ?? "0", Ze) : void 0, rt = Re ? de : m([de, _e]), it = rt && Ze ? o$2(rt, Ze) : void 0, at = rt ? c$2(rt, ie?.funding?.erc20Address ? ie?.funding?.erc20ContractInfo?.symbol || "ETH" : ie?.funding?.chain.nativeCurrency.symbol || "ETH") : void 0, nt = de && Ze ? o$2(de, Ze) : void 0, ot = de ? c$2(de, Le?.nativeCurrency?.symbol || "ETH") : void 0;
	if ((0, import_react.useEffect)((() => {
		if (!Ne) return;
		let e = setTimeout(J, 4e3);
		return () => clearTimeout(e);
	}), [Ne]), Ne) return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$1, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$3, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(o, {
			title: "Success!",
			description: `You’ve successfully added ${qe} ${Re ? Me.symbol : Le.nativeCurrency.symbol} to your ${ae.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
	let st = Re ? `${t$4({
		amount: Ke,
		decimals: Me.decimals
	})}  ${Me.symbol}` : c$2(ze, Le.nativeCurrency.symbol, 3, !0), dt = ge[ye];
	return ge.length > 1 && dt ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Z, {
		displayName: Qe,
		configuredFundingChain: Le,
		formattedBalance: st,
		fundingAmount: qe,
		fundingCurrency: Re ? Me.symbol : Le.nativeCurrency.symbol,
		fundingAmountInUsd: tt,
		options: ge,
		selectedOption: dt,
		isPreparing: we,
		isSubmitting: Se,
		addressToFund: He,
		fundingWalletAddress: De?.address || "",
		errorMessage: he,
		onSubmit: () => {
			if (ie.funding?.amount === qe) {
				let [e, ...t] = dt.allTxSteps ?? [dt.bridgeTx];
				if (!e) return;
				Ee(!0), Ie(t.map(((e) => ({
					...e,
					chain: dt.chain
				})))), et({
					to: e.to,
					data: e.data,
					value: e.value,
					chain: dt.chain
				});
				return;
			}
			(async function() {
				if (De && dt) try {
					let [t, ...r] = f$1(await l$1({
						isTestnet: !!Le.testnet,
						input: o$1({
							appId: Z$1,
							amount: _e.toString(),
							user: De.address,
							recipient: He,
							destinationChainId: Le.id,
							destinationCurrency: Ue,
							originChainId: dt.chain.id
						})
					}));
					if (!t) throw Error("Invalid transaction request");
					Ee(!0), Ie(r.map(((e) => ({
						...e,
						chain: dt.chain
					})))), et({
						data: t.data,
						to: t.to,
						value: t.value,
						chain: dt.chain
					});
				} catch (e) {
					console.error(e), pe(new r$1("Unable to fetch quotes for bridging", e, i.INSUFFICIENT_BALANCE));
				}
			})().catch(console.error);
		},
		onSelect: (e) => {
			e !== ye && (fe(null), je(e));
		},
		onAmountChange: $e
	}) : oe && de && De && ie?.funding ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
		walletClientType: De?.walletClientType || "unknown",
		displayName: Qe,
		addressToFund: He,
		isBridging: be,
		isErc20Flow: Re,
		totalPriceInUsd: it,
		totalPriceInNativeCurrency: at,
		gasPriceInUsd: nt,
		gasPriceInNativeCurrency: ot,
		chainId: Le.id,
		chainName: Le.name
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$1, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { style: { marginTop: "1rem" } }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
//#endregion
export { Y as AwaitingExternalEthereumTransferScreen, Y as default };

//# sourceMappingURL=AwaitingExternalEthereumTransferScreen-Df3-9LWS-BYBQ0wKa.js.map