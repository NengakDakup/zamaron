import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Mt as ta } from "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { It as p, O as gt, X as F$1, a as H, b as j, bn as l$1, dt as require_lib, et as M$1, m as S, rt as P, st as W, z as p$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { l as u, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./WalletIcon-CYQxKLVs.js";
import { n as o } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { t as t$1 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import { t as r } from "./Subtitle-CV-2yKE4-BvYjHrHj.js";
import { t as n$1 } from "./Chip-D2-wZOHJ-jen2KaJn.js";
import { c as n$2 } from "./styles-BN0iUUfS-Beu-BU_E.js";
import { t as i } from "./InjectedWalletIcon-DLcYOGDj-JwtCY5kx.js";
import { t as l$2 } from "./WalletOverflowButton-BBkzIwGN-D9yp28ls.js";
//#region node_modules/@privy-io/react-auth/dist/esm/TransferFromWalletScreen-D-KrgRs9.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var I = ({ provider: t, displayName: o, logo: i$1, connectOnly: r, connector: c }) => {
	let p$2, { navigate: m, setModalData: d } = g(), { connectWallet: w, walletConnectionStatus: C } = l$1(), g$1 = H(), [v, j] = (0, import_react.useState)(!1), x = "wallet_connect_v2" === c.connectorType ? t : c.walletClientType, [k, $] = (0, import_react.useState)(!1);
	(0, import_react.useEffect)((() => {
		k && ("connected" === C?.status || C?.connectError) && (m(r ? "ConnectOnlyStatusScreen" : "ConnectionStatusScreen"), $(!1));
	}), [k, C]);
	let O = P(t), I = window.matchMedia("(display-mode: standalone)").matches, A = W({
		connectorType: c.connectorType,
		walletClientType: x
	});
	p$2 = A && A.chainTypes.includes(c.chainType) ? () => {
		A.isInstalled || "solana" === c.chainType && "isInstalled" in c && c.isInstalled ? (w(c, x), m(r ? "ConnectOnlyStatusScreen" : "ConnectionStatusScreen")) : M$1({
			isMobile: import_lib.isMobile,
			walletConfig: A
		}) ? (d(((e) => ({
			...e,
			externalConnectWallet: {
				...e?.externalConnectWallet,
				preSelectedWalletId: t,
				walletChainType: "solana" === c.chainType ? "solana-only" : "ethereum-only"
			}
		}))), m(r ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen")) : import_lib.isMobile ? (d({ installWalletModalData: {
			walletConfig: A,
			chainType: c.chainType,
			connectOnly: r
		} }), m("WalletInterstitialScreen")) : (d({ installWalletModalData: {
			walletConfig: A,
			chainType: c.chainType,
			connectOnly: r
		} }), m("InstallWalletScreen"));
	} : "coinbase_wallet" !== c.connectorType || "eoaOnly" !== c.coinbaseWalletConfig.preference?.options || !import_lib.isMobile || I || p() ? () => {
		if (!ta(window.navigator.userAgent) || event?.isTrusted) {
			if ("mobile_wallet_adapter" === c.walletClientType) return w(c, x), void $(!0);
			w(c, x), r ? "wallet_connect_v2" === c.connectorType ? (d(((e) => ({
				...e,
				externalConnectWallet: {
					...e?.externalConnectWallet,
					preSelectedWalletId: "wallet_connect_qr"
				}
			}))), m("ConnectOnlyLandingScreen")) : m("ConnectOnlyStatusScreen") : m("ConnectionStatusScreen");
		}
	} : () => {
		window.location.href = `https://go.cb-w.com/dapp?cb_url=${encodeURI(window.location.href)}`;
	};
	let E = o || O?.metadata?.shortName || O?.name || c.walletClientType;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(D, {
		onClick: () => {
			v || (j(!0), setTimeout((() => j(!1)), 2e3), p$2());
		},
		disabled: v,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(i, {
				icon: i$1 || O?.image_url?.md,
				name: E
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: E }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(B, {
				id: "chip-container",
				children: [g$1?.walletClientType === x && g$1?.chainType === c.chainType ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(M, {
					color: "gray",
					children: "Recent"
				}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", {
					id: "connect-text",
					children: "Connect"
				}), "solana" === c.chainType && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(M, {
					color: "gray",
					children: "Solana"
				})]
			})
		]
	});
};
var D = gt(j)`
  /* Wallet name text color */
  > span {
    color: var(--privy-color-foreground);
  }

  /* Show "Connect" on hover */
  > #chip-container > #connect-text {
    font-weight: 500;
    color: var(--privy-color-accent);
    opacity: 0;
    transition: opacity 0.1s ease-out;
  }

  :hover > #chip-container > #connect-text {
    opacity: 1;
  }

  @media (max-width: 440px) {
    > #chip-container > #connect-text {
      display: none;
    }
  }
`, M = gt(n$1)`
  margin-left: auto;
`, B = gt.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-left: auto;
`;
var A = ["coinbase_wallet", "base_account"];
var E = [
	"metamask",
	"okx_wallet",
	"rainbow",
	"uniswap",
	"bybit_wallet",
	"ronin_wallet",
	"haha_wallet",
	"uniswap_extension",
	"zerion",
	"rabby_wallet",
	"cryptocom",
	"binance",
	"kraken_wallet"
];
var F = ["safe"], L = [
	"phantom",
	"backpack",
	"solflare",
	"jupiter",
	"universal_profile"
], N = { component: () => {
	let s, { connectors: p } = l$1(), { setModalData: y, data: u$1, navigate: h } = g(), _ = le(), { wallets: x } = p$1(), S$1 = p.filter(F$1).flatMap(((e) => e.wallets)), [W, b] = (0, import_react.useState)("default"), k = "solana" === u$1?.funding?.chainType, O = !!u$1?.funding?.crossChainBridgingEnabled;
	s = "ethereum" === u$1?.funding?.chainType ? u$1.funding.erc20Address && !u$1.funding.isUSDC ? "ethereum-only" : O && !u$1.funding.chain.testnet ? "ethereum-and-solana" : "ethereum-only" : O && !u$1.funding?.isUSDC ? "ethereum-and-solana" : "solana-only";
	let D = x.filter(((e) => "privy" !== e.walletClientType)), M = D.map(((e) => e.walletClientType)), B = S$1.filter(((e) => "privy" !== e.walletClientType)), N = B.map(((e) => e.walletClientType)), P = [], R = { ...u$1.funding };
	R.usingDefaultFundingMethod && (R.usingDefaultFundingMethod = !1);
	let z = ({ wallet: e, walletChainType: n }) => {
		y({
			...u$1,
			funding: {
				...R,
				connectedWallet: e,
				onContinueWithExternalWallet: () => h(U({
					destChainType: k ? "solana" : "ethereum",
					sourceChainType: n
				}))
			},
			solanaFundingData: u$1?.solanaFundingData ? {
				...u$1.solanaFundingData,
				sourceWalletData: {
					address: e.address,
					walletClientType: e.walletClientType
				}
			} : void 0
		}), h("FundingAmountEditScreen");
	};
	"solana-only" !== s && P.push(...D.map(((e, t) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(q, {
		onClick: () => z({
			wallet: e,
			walletChainType: "ethereum"
		}),
		icon: e.meta.icon,
		name: e.meta.name,
		chainType: e.type
	}, t)))), "ethereum-only" !== s && P.push(...B.map(((e, t) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(q, {
		onClick: () => z({
			wallet: e,
			walletChainType: "solana"
		}),
		icon: e.meta.icon,
		name: e.meta.name,
		chainType: e.type
	}, t)))), P.push(...(({ walletList: e, walletChainType: t, connectors: l, connectOnly: a, ignore: o, walletConnectEnabled: i, forceWallet: r }) => {
		let c = [], s = [], p = [], m = l.filter(((e) => "ethereum-only" === t ? "ethereum" === e.chainType : "solana-only" !== t || "solana" === e.chainType)), d = m.find(((e) => "wallet_connect_v2" === e.connectorType));
		for (let [l, y] of (r ? [r.wallet] : e).entries()) {
			if ("detected_ethereum_wallets" === y) for (let [e, t] of m.filter((({ chainType: e, connectorType: n, walletClientType: t }) => "solana" !== e && ("uniswap_wallet_extension" === t || "uniswap_extension" === t ? !o.includes("uniswap") : "crypto.com_wallet_extension" === t || "crypto.com_onchain" === t ? !o.includes("cryptocom") : "injected" === n && !o.includes(t)))).entries()) {
				let { walletClientType: o, walletBranding: i, chainType: r } = t;
				("unknown" === o ? s : c).push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
					connectOnly: a,
					provider: o,
					logo: i.icon,
					displayName: i.name,
					connector: t
				}, `${l}-${y}-${o}-${r}-${e}`));
			}
			if ("detected_solana_wallets" === y) for (let [e, i] of m.filter((({ chainType: e, walletClientType: n }) => {
				if ("solana" === e) return "ethereum-only" !== t && !o.includes(n);
			})).entries()) {
				let { walletClientType: t, walletBranding: o, chainType: r } = i;
				("unknown" === t ? s : c).push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
					connectOnly: a,
					provider: t,
					logo: o.icon,
					displayName: o.name,
					connector: i
				}, `${l}-${y}-${t}-${r}-${e}`));
			}
			if (L.includes(y)) {
				let e = m.find(((e) => "injected" === e.connectorType && e.walletClientType === y || e.connectorType === y));
				if (e && c.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
					connectOnly: a,
					provider: y,
					connector: e
				}, `${l}-${y}`)), "solana-only" === t || "ethereum-and-solana" === t) {
					let e = m.find((({ chainType: e, walletClientType: n }) => "solana" === e && n === y));
					e && c.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
						connectOnly: a,
						provider: y,
						connector: e
					}, `${y}-solana`));
				}
			} else if (E.includes(y)) {
				let e = m.find(((e) => "uniswap" === y ? "uniswap_wallet_extension" === e.walletClientType || "uniswap_extension" === e.walletClientType : "cryptocom" === y ? "crypto.com_wallet_extension" === e.walletClientType || "crypto.com_onchain" === e.walletClientType : "injected" === e.connectorType && e.walletClientType === y));
				if (i && !e && (e = d), e && c.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
					connectOnly: a,
					provider: y,
					connector: e,
					logo: "injected" === e.connectorType ? e.walletBranding.icon : void 0,
					displayName: "injected" === e.connectorType ? e.walletBranding.name : void 0
				}, `${l}-${y}`)), "solana-only" === t || "ethereum-and-solana" === t) {
					let e = m.find((({ chainType: e, walletClientType: n }) => "solana" === e && n === y));
					e && c.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
						connectOnly: a,
						provider: y,
						connector: e
					}, `${y}-solana`));
				}
			} else if (A.includes(y)) {
				let e = m.find((({ connectorType: e }) => e === y));
				e && c.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
					connectOnly: a,
					provider: y,
					connector: e,
					displayName: "coinbase_wallet" === e.walletClientType ? "Coinbase" : "Base",
					logo: "coinbase_wallet" === e.walletClientType ? "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PScwIDAgMTAyNCAxMDI0JyBmaWxsPSdub25lJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHN0eWxlPSdoZWlnaHQ6MjhweDt3aWR0aDoyOHB4Jz48cmVjdCB3aWR0aD0nMTAyNCcgaGVpZ2h0PScxMDI0JyBmaWxsPScjMDA1MkZGJyByeD0nMTAwJyByeT0nMTAwJz48L3JlY3Q+PHBhdGggZmlsbC1ydWxlPSdldmVub2RkJyBjbGlwLXJ1bGU9J2V2ZW5vZGQnIGQ9J00xNTIgNTEyQzE1MiA3MTAuODIzIDMxMy4xNzcgODcyIDUxMiA4NzJDNzEwLjgyMyA4NzIgODcyIDcxMC44MjMgODcyIDUxMkM4NzIgMzEzLjE3NyA3MTAuODIzIDE1MiA1MTIgMTUyQzMxMy4xNzcgMTUyIDE1MiAzMTMuMTc3IDE1MiA1MTJaTTQyMCAzOTZDNDA2Ljc0NSAzOTYgMzk2IDQwNi43NDUgMzk2IDQyMFY2MDRDMzk2IDYxNy4yNTUgNDA2Ljc0NSA2MjggNDIwIDYyOEg2MDRDNjE3LjI1NSA2MjggNjI4IDYxNy4yNTUgNjI4IDYwNFY0MjBDNjI4IDQwNi43NDUgNjE3LjI1NSAzOTYgNjA0IDM5Nkg0MjBaJyBmaWxsPSd3aGl0ZSc+PC9wYXRoPjwvc3ZnPg==" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAALZJREFUaEPtmjEOhDAMBNc/O14GvOzys3CAKK6eAlmaVGl2Zc+kTOU685vkc9/bnD2prZK5/TZY24z9P+g4F5hNh7/GdoG37WlAA5CATwgCxHENYISwQAMQII5rACOEBRqAAHFcAxghLNAABIjjGsAIYYEGIEAc1wBGCAs0AAHiuAYwQligAQgQxzWAEcICDUCAOK4BjBAWaAACxHENYISwQAMQII6fBjr+VHkW3+u+tfyxMpJaDgYzYxb/ALZVAAAAAElFTkSuQmCC"
				}, `${l}-${y}`));
			} else if (F.includes(y)) d && p.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
				connectOnly: a,
				provider: y,
				connector: d
			}, `${l}-${y}`));
			else if ("wallet_connect" === y) d && p.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
				connectOnly: a,
				provider: y,
				connector: d,
				logo: d.walletBranding.icon,
				displayName: "WalletConnect"
			}, `${l}-${y}`));
			else if (y === r?.wallet) {
				let t = "ethereum" === r.chainType && e.includes("detected_ethereum_wallets"), o = "solana" === r.chainType && e.includes("detected_solana_wallets");
				if (t || o) {
					let e = m.find((({ walletClientType: e }) => e === y));
					e && c.push(/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, {
						connectOnly: a,
						provider: y,
						displayName: e.walletBranding?.name,
						logo: e.walletBranding?.icon,
						connector: e
					}, `${l}-${y}`));
				}
			}
		}
		return [
			...s,
			...c,
			...p
		];
	})({
		walletList: _.appearance.walletList.filter(((e) => !D.some(((n) => n.walletClientType === e)) && !B.some(((n) => n.walletClientType === e)))),
		walletChainType: s,
		connectors: p,
		connectOnly: !0,
		ignore: [
			..._.appearance.walletList,
			...M,
			...N
		],
		walletConnectEnabled: _.externalWallets.walletConnect.enabled
	}));
	let H = /*#__PURE__*/ (0, import_jsx_runtime.jsx)(l$2, {
		text: "More wallets",
		onClick: () => b("overflow")
	}), U = ({ sourceChainType: e, destChainType: n }) => "ethereum" === e && "solana" === n ? "AwaitingEvmToSolBridgingScreen" : "ethereum" === e && "ethereum" === n ? "AwaitingExternalEthereumTransferScreen" : "solana" === e && "ethereum" === n ? "AwaitingSolToEvmBridgingScreen" : R.externalSolanaFundingScreen;
	return (0, import_react.useEffect)((() => {
		y({
			...u$1,
			externalConnectWallet: { onCompleteNavigateTo: ({ address: e, walletClientType: n, walletChainType: t }) => {
				let l = t ?? "ethereum", a = "ethereum" === l ? D.find(((t) => t.address === e && t.walletClientType === n)) : B.find(((t) => t.address === e && t.walletClientType === n));
				return y({
					...u$1,
					funding: {
						...R,
						connectedWallet: a,
						onContinueWithExternalWallet: () => {
							h(U({
								destChainType: k ? "solana" : "ethereum",
								sourceChainType: l
							}));
						}
					},
					solanaFundingData: u$1?.solanaFundingData ? {
						...u$1.solanaFundingData,
						sourceWalletData: {
							address: e || "",
							walletClientType: n || ""
						}
					} : void 0
				}), "FundingAmountEditScreen";
			} }
		});
	}), []), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, "overflow" === W ? { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { backFn: () => b("default") }, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(S, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(r, {
			style: {
				color: "var(--privy-color-foreground-3)",
				textAlign: "left"
			},
			children: "More wallets"
		}), P] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] } : { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$1, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o, {
			title: "Transfer from wallet",
			description: "Connect a wallet to deposit funds or send funds manually to your wallet address."
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(S, { children: [P.length > 4 ? P.slice(0, 3) : P, P.length > 4 && H] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
var q = ({ onClick: t, icon: l, name: a, chainType: o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(j, {
	onClick: t,
	children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
			style: { width: 20 },
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i, {
				icon: l,
				name: a
			})
		}),
		a,
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
			color: "gray",
			style: { marginLeft: "auto" },
			children: "Connected"
		}),
		"solana" === o && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
			color: "gray",
			children: "Solana"
		})
	]
});
//#endregion
export { N as TransferFromWalletScreen, N as default };

//# sourceMappingURL=TransferFromWalletScreen-D-KrgRs9-cckdeLi6.js.map