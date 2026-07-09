import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { At as o$1, Bt as a, C as le, Ht as t$6, Lt as e$5, Mt as t$4, Nt as t$3, Pt as t$2, Rt as e$4, Tt as t$7, Vt as r$1, jt as o, kt as e$3, l as O$1, xt as r$2, zt as t$5 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Mn as isAddress, qn as toHex } from "./ccip-K-jgSw6Y.js";
import { $t as r$3, I as f, L as l$1, N as u, Qt as o$2, Yt as i, an as _, bn as l, bt as M$2, cn as d, dn as k, fn as o$3, gn as v, hn as s, j as s$1, ln as f$1, pn as p, un as h$1, yt as I$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { c as G$1, ht as k$1, l as H$1, u as I$2, xt as y, yt as v$1 } from "./paths-BH8W4zMc-D-DKkH7g.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/hyperEVMMainnet.mjs
var e$2 = {
	id: 999,
	name: "HyperEVM Mainnet",
	network: "hyperevm",
	nativeCurrency: {
		name: "HYPE",
		symbol: "HYPE",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://hyperevm-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.hyperliquid.xyz/evm"] },
		public: { http: ["https://rpc.hyperliquid.xyz/evm"] }
	},
	blockExplorers: { default: {
		name: "HyperEVM Mainnet Explorer",
		url: ""
	} }
};
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/use-unlink-wallet-cFCGm2jE.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function F$1(e) {
	return ["ethereum", "solana"].includes(e.chainType);
}
function B$1(e) {
	let n = e.replace("eip155:", "");
	if (n) return parseInt(n);
	throw Error("Chain ID not compatible with CAIP-2 format.");
}
var W = (e) => e.filter(((e) => "wallets" === e.method || ("exchange" === e.method ? "coinbase" === e.provider : "card" === e.method || "payment-request" === e.method ? "coinbase" === e.provider || "moonpay" === e.provider : (e.method, !1)))), I = {
	[t$2.id]: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
	[e$3.id]: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
	[t$3.id]: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
	[t$4.id]: "0x5fd84259d66Cd46123540766Be93DFE6D43130D7",
	[o.id]: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
	[o$1.id]: "0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582",
	[e$4.id]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
	[e$5.id]: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
	[a.id]: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
	[t$5.id]: "0x5425890298aed601595a70ab815c96711a31bc65",
	[t$6.id]: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
	[r$1.id]: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d",
	[e$2.id]: "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
	[t$7.id]: "0x754704Bc059F8C67012fEd69BC8A327a5aafb603"
}, U = ({ address: n, appConfig: r, fundWalletConfig: t, methodScreen: i, chainIdOverride: o, comingFromSendTransactionScreen: a = !1, onComplete: d, onError: s }) => {
	let l, c;
	if (!r.fundingConfig) throw Error("Wallet funding is not enabled");
	let f = W(r.fundingConfig.options);
	if (f.length < 1) throw Error("Wallet funding is not enabled");
	l = o || (t?.chain ? t.chain.id : B$1(r.fundingConfig.defaultRecommendedCurrency.chain));
	let u = r.chains.find(((e) => e.id === l));
	if (!u) throw new r$3(`Funding chain ${l} is not in PrivyProvider chains list`);
	let m = t?.amount ?? r.fundingConfig.defaultRecommendedAmount, p = !1;
	function h() {
		if (!l) return;
		let e = I[l];
		f.find(((e) => "wallets" === e.method)) && !e && console.warn("Attempting to fund with USDC on chain where USDC address is not known. Funding via external wallet will be disabled."), c = e, p = !0;
	}
	var g;
	t && "asset" in t ? "USDC" === t.asset ? h() : "string" != typeof t.asset && "erc20" in t.asset && (g = c = t.asset.erc20, p = g === I[u.id]) : "USDC" === r.fundingConfig.defaultRecommendedCurrency.asset && h();
	let C = t?.defaultFundingMethod;
	return {
		chainType: "ethereum",
		address: n,
		amount: m,
		chain: u,
		erc20Address: c,
		erc20ContractInfo: p ? {
			symbol: "USDC",
			decimals: 6
		} : void 0,
		isUSDC: p,
		methodScreen: i,
		supportedOptions: f,
		comingFromSendTransactionScreen: a,
		defaultFundingMethod: C,
		usingDefaultFundingMethod: !!C,
		preferredCardProvider: t?.card?.preferredProvider,
		crossChainBridgingEnabled: r.fundingConfig.crossChainBridgingEnabled ?? !1,
		solanaChain: "solana:mainnet",
		uiConfig: t && "uiConfig" in t ? t.uiConfig : void 0,
		externalSolanaFundingScreen: null,
		onComplete: d ?? (() => {}),
		onError: s ?? (() => {})
	};
};
function A({ address: e, fundWalletConfig: n, appConfig: r, comingFromSendTransactionScreen: t, externalSolanaFundingScreen: i, methodScreen: o }) {
	if (!r.fundingConfig) throw Error("Wallet funding is not enabled");
	let a = W(r.fundingConfig.options);
	if (a.length < 1) throw Error("Wallet funding is not enabled");
	if ("USDC" === n?.asset && "solana:testnet" === n?.chain) throw Error("USDC funding is not supported on the Solana testnet");
	let d = n?.amount ?? r.fundingConfig.defaultRecommendedAmount, s = n?.defaultFundingMethod;
	return {
		chainType: "solana",
		address: e,
		supportedOptions: a,
		amount: d,
		isUSDC: "USDC" === n?.asset,
		methodScreen: o,
		comingFromSendTransactionScreen: t,
		chain: n?.chain || "solana:mainnet",
		crossChainBridgingEnabled: r.fundingConfig.crossChainBridgingEnabled ?? !1,
		defaultFundingMethod: s,
		preferredCardProvider: n?.card?.preferredProvider,
		usingDefaultFundingMethod: !!s,
		uiConfig: n?.uiConfig,
		externalSolanaFundingScreen: i,
		onComplete: () => {},
		onError: () => {}
	};
}
function M$1() {
	let { user: n, getAccessToken: r } = k(), { walletProxy: t, openModal: i, client: o } = l(), { setModalData: a } = g$1(), d$2 = le();
	return (0, import_react.useMemo)((() => ({ exportWallet: (s$2) => new Promise((async (l, c) => {
		if (!n) return void c(Error("User must be authenticated before exporting their Privy wallet"));
		s$2 && "target" in s$2 && s$2 && (s$2 = void 0);
		let f$2 = s$2?.address ? _(n, s$2.address) : d(n);
		if (!f$2) return void c(new r$3("User must have an embedded wallet."));
		let u = f$2.address, { entropyId: m, entropyIdVerifier: p } = f(n, f$2), h = s(f$2);
		if (!u) return void c(Error("User does not have an HD Ethereum wallet. To export an imported wallet, pass the `address` of the wallet to `exportWallet`."));
		if (!isAddress(u)) return void c(Error("Must provide a valid Ethereum address."));
		let g = {
			recoveryMethod: f$2.recoveryMethod,
			connectingWalletAddress: f$2.address,
			isUnifiedWallet: h,
			entropyId: m,
			entropyIdVerifier: p,
			onCompleteNavigateTo: "EmbeddedWalletKeyExportScreen",
			onFailure: c,
			shouldForceMFA: !0
		};
		await r() && t ? F$1(f$2) ? (a({
			keyExport: {
				appId: d$2.id,
				appClientId: d$2.appClientId,
				origin: o.apiUrl,
				address: f$2.address,
				entropyId: m,
				entropyIdVerifier: p,
				hdWalletIndex: f$2.walletIndex,
				chainType: f$2.chainType,
				walletId: f$2.id,
				isUnifiedWallet: h,
				imported: f$2.imported,
				onSuccess: l,
				onFailure: c,
				showBackButton: s$2?.showBackButton
			},
			connectWallet: g
		}), i("EmbeddedWalletConnectingScreen")) : c(Error(`Export is not supported for ${f$2.chainType} wallets`)) : c(Error("Must have valid access token."));
	})) })), [
		n,
		r,
		t,
		i,
		o,
		a,
		d$2
	]);
}
var T = () => {
	let { client: e, setUser: n } = l();
	return { unlink: (0, import_react.useCallback)((async ({ address: r }) => {
		let t;
		return n(t = r.startsWith("0x") ? await e.unlinkEthereumWallet(r) : await e.unlinkSolanaWallet(r)), t;
	}), [e, n]) };
};
//#endregion
//#region node_modules/@privy-io/popup/dist/esm/get-options.mjs
var e$1 = ({ w: e, h: n }) => {
	let t = void 0 !== window.screenLeft ? window.screenLeft : window.screenX, i = void 0 !== window.screenTop ? window.screenTop : window.screenY, o = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width, d = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;
	return `toolbar=0,location=0,menubar=0,height=${n},width=${e},popup=1,left=${(o - e) / 2 / (o / window.screen.availWidth) + t},top=${(d - n) / 2 / (d / window.screen.availHeight) + i}`;
};
//#endregion
//#region node_modules/@privy-io/popup/dist/esm/trigger.mjs
var t$1 = (t) => window.open(t?.location, void 0, e$1({
	w: 440,
	h: 680
}));
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/usePrivy-ZfpG8YvQ.mjs
var M = ({ address: e, nonce: t }) => `${window.location.host} wants you to sign in with your Solana account:\n${e}\n\n${`You are proving you own ${e}.`}\n\nURI: ${window.location.origin}\nVersion: 1\nChain ID: mainnet\nNonce: ${t}\nIssued At: ${(/* @__PURE__ */ new Date()).toISOString()}\nResources:\n- https://privy.io`;
var x = class {
	async authenticate() {
		if (!this.api) throw new r$3("Auth flow has no API instance");
		try {
			return await this.api.post(H$1, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: this.meta.codeVerifier,
				provider: this.meta.provider,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw o$2(e);
		}
	}
	async link() {
		if (!this.api) throw new r$3("Auth flow has no API instance");
		try {
			return await this.api.post(I$2, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: this.meta.codeVerifier,
				provider: this.meta.provider
			});
		} catch (e) {
			throw o$2(e);
		}
	}
	constructor(e) {
		this.meta = e;
	}
};
async function N({ api: e, requesterAppId: t, providerAppId: r }) {
	let a = (await e.get(`/api/v1/apps/${t}/cross-app/connections`)).connections.find(((e) => e.provider_app_id === r));
	if (!a) throw new r$3("Invalid connected app");
	return {
		name: a.provider_app_name,
		logoUrl: a.provider_app_icon_url || void 0,
		apiUrl: a.provider_app_custom_api_url,
		readOnly: a.read_only,
		customAuthAuthorizeUrl: a.provider_app_custom_auth_authorize_url,
		customAuthTransactUrl: a.provider_app_custom_auth_transact_url
	};
}
async function O({ api: e, appId: t }) {
	let r = v$1(), a = k$1(), n = await y(r);
	try {
		let { url: i } = await e.post(G$1, {
			provider: `privy:${t}`,
			redirect_to: window.location.href,
			code_challenge: n,
			state_code: a
		});
		return {
			url: i,
			stateCode: a,
			codeVerifier: r
		};
	} catch (e) {
		throw o$2(e);
	}
}
async function q({ appId: e, stateCode: t, codeVerifier: r, authorizationCode: a, action: n, client: i$1, disableSignup: s }) {
	if (!a || !t) throw new r$3("[Cross-App AuthFlow] Authorization and state codes code must be set prior to calling authenicate.");
	if ("undefined" === a) throw new r$3("User denied confirmation during cross-app auth flow");
	try {
		let o = new x({
			authorizationCode: a,
			stateCode: t,
			codeVerifier: r,
			provider: `privy:${e}`,
			disableSignup: !!s
		});
		i$1.startAuthFlow(o);
		let d = ("link" === n ? await i$1.link() : await i$1.authenticate()).oAuthTokens?.accessToken;
		return console.debug(), d;
	} catch (e) {
		let t = o$2(e);
		if (t.privyErrorCode === i.ACCOUNT_TRANSFER_REQUIRED) throw t;
		if (t.privyErrorCode) throw new r$3(t.message || "Invalid code during cross-app auth flow.", void 0, t.privyErrorCode);
		if ("User denied confirmation during cross-app auth flow" === t.message) throw new r$3("Invalid code during cross-app auth flow.", void 0, i.OAUTH_USER_DENIED);
		throw new r$3("Invalid code during cross-app auth flow.", void 0, i.UNKNOWN_AUTH_ERROR);
	}
}
var j = Symbol("solana-funding-plugin"), L = Symbol("solana-ledger-plugin"), z = async ({ user: e, accessToken: t, proxy: r, refreshSessionAndUser: a, privy: n, appConfig: o, recoverEmbeddedWallet: l, setUser: d$1, walletIndex: c, chainType: p, recoveryMethod: u, recoveryPassword: h, recoveryAccessToken: m, idempotencyKey: y, additionalSigners: v }) => {
	if (0 === c) if ("user-controlled-server-wallets-only" === o.embeddedWallets.mode) await r$2(n, {
		request: {
			chain_type: p,
			additional_signers: v ? M$2(v) : void 0
		},
		headers: y ? { "privy-idempotency-key": y } : void 0
	});
	else if ("ethereum" === p) {
		let a = f$1(e);
		a && await l({ address: a.address }), await r.create({
			accessToken: t,
			solanaAddress: a?.address,
			recoveryMethod: u,
			recoveryPassword: h,
			recoveryAccessToken: m
		});
	} else {
		if ("solana" !== p) throw Error("Invalid input to create wallet");
		{
			let a = d(e);
			a && await l({ address: a.address }), await r.createSolana({
				accessToken: t,
				ethereumAddress: a?.address,
				recoveryMethod: u,
				recoveryPassword: h,
				recoveryAccessToken: m
			});
		}
	}
	else if ("user-controlled-server-wallets-only" === o.embeddedWallets.mode) await r$2(n, { request: {
		chain_type: p,
		additional_signers: v ? M$2(v) : void 0
	} });
	else {
		let { entropyId: a, entropyIdVerifier: n } = f(e);
		await l(), await r.addWallet({
			accessToken: t,
			entropyId: a,
			entropyIdVerifier: n,
			chainType: p,
			hdWalletIndex: c
		});
	}
	let w = await a(), A = l$1(w, {
		chainType: p,
		walletIndex: c
	})[0];
	return d$1(w), {
		user: w,
		account: A
	};
}, K = async ({ user: e, address: t, client: r, request: a, requesterAppId: n, reconnect: i }) => {
	r.createAnalyticsEvent({
		eventName: "cross_app_request_started",
		payload: {
			address: t,
			method: a.method
		}
	});
	let s = e?.linkedAccounts.find(((e) => "cross_app" === e.type && (e.embeddedWallets.some(((e) => e.address === t)) || e.smartWallets.some(((e) => e.address === t)))));
	if (!e || !s) throw r.createAnalyticsEvent({
		eventName: "cross_app_request_error",
		payload: {
			error: "Cannot request a signature with this wallet address",
			address: t
		}
	}), new r$3("Cannot request a signature with this wallet address");
	let o = r.getProviderAccessToken(s.providerApp.id), l = await N({
		api: r.api,
		requesterAppId: n,
		providerAppId: s.providerApp.id
	});
	if (!o) {
		if (l.readOnly) throw console.error("cannot transact against a read-only provider app"), new r$3("Cannot transact against a read-only provider app");
		await i({
			appId: s.providerApp.id,
			action: "link"
		}) && (o = r.getProviderAccessToken(s.providerApp.id));
	}
	if (!o) throw r.createAnalyticsEvent({
		eventName: "cross_app_request_error",
		payload: {
			error: "Transactions require a valid token",
			address: t
		}
	}), new r$3("Transactions require a valid token");
	let d = new URL(l.customAuthTransactUrl || `${l.apiUrl}/oauth/transact`);
	d.searchParams.set("token", o || ""), d.searchParams.set("request", $(a));
	let c = t$1({ location: d.href });
	if (!c) throw r.createAnalyticsEvent({
		eventName: "cross_app_request_error",
		payload: {
			error: "Missing token",
			address: t
		}
	}), new r$3("Failed to initialize signature request");
	return new Promise(((e, n) => {
		let i = setTimeout((() => {
			d(), n(new r$3("Request timeout")), r.createAnalyticsEvent({
				eventName: "cross_app_request_error",
				payload: {
					error: "Request timeout",
					address: t
				}
			});
		}), 12e4), o = setInterval((() => {
			c.closed && (d(), n(new r$3("User rejected request")), r.createAnalyticsEvent({
				eventName: "cross_app_request_error",
				payload: {
					error: "User rejected request",
					address: t
				}
			}));
		}), 300), l = (i) => {
			i.data && ("set" === i.data.token?.action && void 0 !== i.data.token?.value ? r.storeProviderAccessToken(s.providerApp.id, i.data.token.value) : "clear" === i.data.token?.action && r.storeProviderAccessToken(s.providerApp.id, null), "PRIVY_CROSS_APP_ACTION_RESPONSE" === i.data.type && i.data.result && (d(), e(i.data.result), r.createAnalyticsEvent({
				eventName: "cross_app_request_success",
				payload: {
					address: t,
					method: a.method
				}
			})), "PRIVY_CROSS_APP_ACTION_ERROR" === i.data.type && i.data.error && (d(), n(i.data.error), r.createAnalyticsEvent({
				eventName: "cross_app_request_error",
				payload: {
					error: i.data.error,
					address: t
				}
			})));
		};
		window.addEventListener("message", l);
		let d = () => {
			c.close(), clearInterval(o), clearTimeout(i), window.removeEventListener("message", l);
		};
	}));
};
var $ = (e) => JSON.stringify({
	content: { request: { request: F(e, toHex) } },
	timestamp: Date.now(),
	callbackUrl: window.origin
});
var F = (e, t) => "bigint" == typeof e ? t(e) : Array.isArray(e) ? e.map(((e) => F(e, t))) : e && "object" == typeof e ? Object.fromEntries(Object.entries(e).map((([e, r]) => [e, F(r, t)]))) : e, B = () => {
	let { user: r, getAccessToken: a } = k(), { client: n, setUser: i$3, openModal: s, inProgressAuthFlowRef: l$2, inProgressLoginOrLinkMethodRef: d } = l(), c = le(), p = u(), { setModalData: m } = g$1(), v = (0, import_react.useCallback)(((e) => r?.linkedAccounts.some(((t) => "cross_app" === t.type && t.smartWallets.some(((t) => t.address === e)))) ?? !1), [r]), A = (0, import_react.useCallback)((async ({ appId: e, action: t, disableSignup: r }) => {
		let i$2 = await a();
		if ("link" === t && !i$2) throw p("linkAccount", "onError", i.MUST_BE_AUTHENTICATED, { linkMethod: `privy:${e}` }), new r$3("User must be authenticated before linking an account.");
		if ("login" === t && i$2) throw p("login", "onError", i.UNKNOWN_AUTH_ERROR), new r$3("Attempted to log in, but user is already logged in. Use a `link` helper instead.");
		d.current = `privy:${e}`, l$2.current = t;
		let o = t$1();
		return n.createAnalyticsEvent({
			eventName: "cross_app_auth_started",
			payload: { providerAppId: e }
		}), new Promise((async (a, i) => {
			let { name: l, logoUrl: d } = await N({
				api: n.api,
				providerAppId: e,
				requesterAppId: c.id
			});
			m({ crossAppAuth: {
				appId: e,
				name: l,
				logoUrl: d,
				action: t,
				popup: o,
				disableSignup: r,
				onSuccess: a,
				onError: i
			} }), s("CrossAppAuthScreen");
		}));
	}), [
		a,
		p,
		d,
		l$2,
		n,
		c.id,
		m,
		s
	]), E = (0, import_react.useCallback)((async ({ subject: e }) => {
		let t = r?.linkedAccounts.find(((t) => "cross_app" === t.type && t.subject === e))?.providerApp;
		if (!t) throw new r$3("Invalid subject");
		n.storeProviderAccessToken(t.id, null);
		let a = await n.unlinkOAuth(`privy:${t.id}`, e);
		return i$3(a), a;
	}), [
		r,
		n,
		i$3
	]), f = (0, import_react.useCallback)(((e, { address: t, chainId: a }) => K({
		user: r,
		client: n,
		address: t,
		requesterAppId: c.id,
		request: {
			method: v(t) ? "privy_signSmartWalletMessage" : "personal_sign",
			params: [e, t],
			chainId: a
		},
		reconnect: A
	})), [
		r,
		n,
		c.id,
		v,
		A
	]), g = (0, import_react.useCallback)(((e, { address: t, chainId: a }) => {
		let i = I$1(e);
		return K({
			user: r,
			client: n,
			address: t,
			requesterAppId: c.id,
			request: {
				method: v(t) ? "privy_signSmartWalletTypedData" : "eth_signTypedData_v4",
				params: [t, i],
				chainId: a
			},
			reconnect: A
		});
	}), [
		r,
		n,
		c.id,
		v,
		A
	]), _ = (0, import_react.useCallback)(((e, { address: t }) => K({
		user: r,
		client: n,
		address: t,
		requesterAppId: c.id,
		request: {
			method: v(t) ? "privy_sendSmartWalletTx" : "eth_sendTransaction",
			params: [e],
			chainId: e.chainId
		},
		reconnect: A
	})), [
		r,
		n,
		c.id,
		v,
		A
	]), k$2 = (0, import_react.useCallback)(((e, { address: t }) => K({
		user: r,
		client: n,
		address: t,
		requesterAppId: c.id,
		request: {
			method: v(t) ? "privy_signSmartWalletTx" : "eth_signTransaction",
			params: [e],
			chainId: e.chainId
		},
		reconnect: A
	})), [
		r,
		n,
		c.id,
		v,
		A
	]);
	return (0, import_react.useMemo)((() => ({
		startCrossAppAuthFlow: A,
		unlinkCrossAppAccount: E,
		signMessageWithCrossAppWallet: f,
		signTypedDataWithCrossAppWallet: g,
		sendTransactionWithCrossAppWallet: _,
		signTransactionWithCrossAppWallet: k$2
	})), [
		A,
		E,
		f,
		g,
		_,
		k$2
	]);
}, V = () => {
	let { client: t, setUser: r } = l();
	return { unlink: (0, import_react.useCallback)((async ({ address: e }) => {
		let a = await t.unlinkEmail(e);
		return r(a), a;
	}), [t, r]) };
}, H = () => {
	let { client: t, setUser: r } = l();
	return { unlink: (0, import_react.useCallback)((async ({ fid: e }) => {
		let a = await t.unlinkFarcaster(e);
		return r(a), a;
	}), [t, r]) };
}, Y = () => {
	let { client: t, setUser: r } = l();
	return { unlink: (0, import_react.useCallback)((async ({ provider: e, subject: a }) => {
		let n = await t.unlinkOAuth(e, a);
		return r(n), n;
	}), [t, r]) };
}, G = () => {
	let { client: t, setUser: r, walletProxy: a } = l(), { getAccessToken: n } = k(), s = le()?.passkeys?.shouldUnenrollMfaOnUnlink ?? !1;
	return { unlink: (0, import_react.useCallback)((async ({ credentialId: e }) => {
		let i = await n();
		if (!i) throw Error("Must have valid access token to enroll in MFA");
		if (!a) throw Error("Wallet proxy not initialized.");
		await a.unlinkPasskeyAccount({
			credentialId: e,
			accessToken: i,
			removeAsMfa: s
		});
		let o = await t.getAuthenticatedUser();
		return r(o), o;
	}), [
		s,
		t,
		n,
		r,
		a
	]) };
}, J = () => {
	let { client: t, setUser: r } = l();
	return { unlink: (0, import_react.useCallback)((async ({ phoneNumber: e }) => {
		let a = await t.unlinkPhone(e);
		return r(a), a;
	}), [t, r]) };
}, Q = () => {
	let { client: t, setUser: r } = l();
	return { unlink: (0, import_react.useCallback)((async ({ telegramUserId: e }) => {
		let a = await t.unlinkTelegram(e);
		return r(a), a;
	}), [t, r]) };
}, X = (e) => e.reduce(((e, t) => !e || e.walletIndex < t.walletIndex ? t : e), null), Z = async ({ appConfig: e, getAccessToken: t, initializeWalletProxy: r, user: a, privy: n, emitPrivyEvent: i$4, recoverEmbeddedWallet: s, setModalData: o, openModal: l, setUser: d, options: c, timeoutDuration: p, refreshSessionAndUser: u, chainType: h, idempotencyKey: m, additionalSigners: v }) => {
	let [A, E] = await Promise.all([r(p), t()]);
	if (!E || !a) throw i$4("createWallet", "onError", i.MUST_BE_AUTHENTICATED), Error("User must be authenticated before creating a Privy wallet");
	if (!A && e.customAuth?.enabled) throw i$4("createWallet", "onError", i.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to connect to wallet proxy");
	if (v && "user-controlled-server-wallets-only" !== e.embeddedWallets.mode) throw new r$3("Specifying additionalSigners is only supported for TEE execution and this app uses on-device execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
	if (c && "walletIndex" in c && "number" == typeof c.walletIndex) {
		if ("user-controlled-server-wallets-only" === e.embeddedWallets.mode) throw i$4("createWallet", "onError", i.INVALID_DATA), Error("Invalid input, use `createAdditional` instead of `walletIndex` to create additional wallets.");
		return ee({
			accessToken: E,
			appConfig: e,
			privy: n,
			emitPrivyEvent: i$4,
			openModal: l,
			proxy: A,
			refreshSessionAndUser: u,
			recoverEmbeddedWallet: s,
			setModalData: o,
			user: a,
			walletIndex: c.walletIndex,
			chainType: h,
			setUser: d,
			additionalSigners: v
		});
	}
	let f = c && "createAdditional" in c && c.createAdditional, g = l$1(a, { chainType: h });
	if (g[0] && !f) throw i$4("createWallet", "onError", i.EMBEDDED_WALLET_ALREADY_EXISTS), Error("User already has an embedded wallet.");
	return ee({
		accessToken: E,
		appConfig: e,
		privy: n,
		emitPrivyEvent: i$4,
		openModal: l,
		proxy: A,
		recoverEmbeddedWallet: s,
		setModalData: o,
		user: a,
		walletIndex: (X(g)?.walletIndex ?? -1) + 1,
		chainType: h,
		refreshSessionAndUser: u,
		setUser: d,
		idempotencyKey: m,
		additionalSigners: v
	});
};
var ee = async ({ accessToken: e, appConfig: t, privy: r, emitPrivyEvent: a, proxy: n, refreshSessionAndUser: i$5, recoverEmbeddedWallet: s, user: o, walletIndex: d, setModalData: c, openModal: p, chainType: u, setUser: h, idempotencyKey: m, additionalSigners: y }) => {
	if (d < 0) throw a("createWallet", "onError", i.EMBEDDED_WALLET_CREATE_ERROR), Error(`A negative walletIndex (${d}) is invalid.`);
	let v = h$1(o);
	if (d > 0 && !v) throw a("createWallet", "onError", i.EMBEDDED_WALLET_NOT_FOUND), Error("Must have an existing embedded wallet to create an additional wallet.");
	if (t.embeddedWallets.requireUserOwnedRecoveryOnCreate && "user-controlled-server-wallets-only" === t.embeddedWallets.mode) throw a("createWallet", "onError", i.EMBEDDED_WALLET_CREATE_ERROR), Error("User owned recovery not yet supported for this app.");
	if (!v && t.embeddedWallets.requireUserOwnedRecoveryOnCreate) return await te({
		emitPrivyEvent: a,
		setModalData: c,
		openModal: p,
		chainType: u
	});
	let A = l$1(o, {
		chainType: u,
		walletIndex: d
	})[0];
	if (A) return {
		user: o,
		account: A
	};
	if (0 === d && !n) return te({
		emitPrivyEvent: a,
		setModalData: c,
		openModal: p,
		chainType: u
	});
	if (!n) throw a("createWallet", "onError", i.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to connect to wallet proxy");
	return z({
		appConfig: t,
		walletIndex: d,
		chainType: u,
		user: o,
		accessToken: e,
		proxy: n,
		refreshSessionAndUser: i$5,
		privy: r,
		recoverEmbeddedWallet: s,
		setUser: h,
		idempotencyKey: m,
		additionalSigners: y
	});
}, te = async ({ emitPrivyEvent: e, setModalData: t, openModal: r, chainType: a }) => new Promise(((n, i$6) => {
	t({ createWallet: {
		onSuccess: ({ user: t, account: r }) => {
			e("createWallet", "onSuccess", { wallet: r }), n({
				user: t,
				account: r
			});
		},
		onFailure: (t) => {
			e("createWallet", "onError", i.UNKNOWN_EMBEDDED_WALLET_ERROR), i$6(t);
		},
		callAuthOnSuccessOnClose: !1,
		shouldCreateEth: "ethereum" === a,
		shouldCreateSol: "solana" === a
	} }), r("EmbeddedWalletOnAccountCreateScreen");
}));
var re = () => {
	let e = le(), t = u(), { setModalData: r } = g$1(), { initializeWalletProxy: a, recoverEmbeddedWallet: n, setUser: i$7, openModal: s, refreshSessionAndUser: o, privy: l$3, client: d } = l();
	return { create: async ({ chainType: c, options: p, latestUser: u, idempotencyKey: h }) => {
		let y = u;
		if (y || (y = await o()), !y) throw t("createWallet", "onError", i.MUST_BE_AUTHENTICATED), Error("User must be authenticated before creating a Privy wallet");
		return await Z({
			appConfig: e,
			privy: l$3,
			getAccessToken: () => d.getAccessToken(),
			refreshSessionAndUser: o,
			initializeWalletProxy: a,
			user: y,
			emitPrivyEvent: t,
			recoverEmbeddedWallet: n,
			setModalData: r,
			openModal: s,
			setUser: i$7,
			options: p,
			timeoutDuration: O$1,
			chainType: c,
			idempotencyKey: h,
			additionalSigners: p?.signers
		});
	} };
};
function ae(e) {
	let { create: t } = re();
	return s$1("createWallet", e), { createWallet: async (e) => {
		e && "target" in e && e && (e = void 0);
		let { account: r } = await t({
			chainType: "ethereum",
			options: e
		});
		return r;
	} };
}
var ne = async ({ emitPrivyEvent: e, getAccessToken: t, initializeWalletProxy: r, refreshSessionAndUser: a, user: n, appConfig: i$8 }, { privateKey: s, chainType: o, additionalSigners: l }) => {
	if (!n) throw e("linkAccount", "onError", i.MUST_BE_AUTHENTICATED, { linkMethod: "siwe" }), new r$3("User must be authenticated before linking an account.");
	let p$1 = "user-controlled-server-wallets-only" === i$8.embeddedWallets.mode ? "tee" : "on-device";
	if (l && "on-device" === p$1) throw new r$3("Specifying additionalSigners is only supported for TEE execution and this app uses on-device execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
	let [u, h] = await Promise.all([t(), r(15e3)]);
	if (!h || !u) throw e("linkAccount", "onError", i.MUST_BE_AUTHENTICATED, { linkMethod: "siwe" }), new r$3("User must be authenticated before linking an account.");
	let { address: m } = await h.importWallet({
		privateKey: s,
		accessToken: u,
		chainType: o,
		mode: p$1,
		additionalSigners: l
	}), v = await a(), E = ("solana" === o ? o$3(v) : p(v))?.find(((e) => e.address === m));
	if (!E) throw e("createWallet", "onError", i.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to import wallet");
	return e("createWallet", "onSuccess", { wallet: E }), E;
}, ie = () => {
	let { user: t } = k(), { client: r, refreshSessionAndUser: a, initializeWalletProxy: n } = l(), i = u(), s = le();
	return { importWallet: (0, import_react.useCallback)((({ privateKey: e, additionalSigners: o }) => ne({
		getAccessToken: () => r.getAccessToken(),
		user: t,
		initializeWalletProxy: n,
		refreshSessionAndUser: a,
		emitPrivyEvent: i,
		appConfig: s
	}, {
		privateKey: e,
		chainType: "ethereum",
		additionalSigners: o
	})), [
		t,
		r,
		a,
		n,
		i,
		s
	]) };
}, se = () => {
	let { importWallet: t } = ie(), { exportWallet: i } = M$1(), { createWallet: s } = ae(), { unlinkCrossAppAccount: o } = B(), { unlink: l } = T(), { unlink: d } = V(), { unlink: c } = J(), { unlink: u } = H(), { unlink: h } = Q(), { unlink: m } = G(), { unlink: y } = Y(), v$2 = (0, import_react.useCallback)(((e) => l({ address: e })), [l]), w = (0, import_react.useCallback)(((e) => d({ address: e })), [d]), A = (0, import_react.useCallback)(((e) => c({ phoneNumber: e })), [c]), E = (0, import_react.useCallback)(((e) => u({ fid: e })), [u]), f = (0, import_react.useCallback)(((e) => h({ telegramUserId: e })), [h]), g = (0, import_react.useCallback)(((e) => m({ credentialId: e })), [m]), _ = (0, import_react.useCallback)(((e) => y(e)), [y]), k = (0, import_react.useCallback)(((e) => y({
		provider: "google",
		subject: e
	})), [y]), T$1 = (0, import_react.useCallback)(((e) => y({
		provider: "twitter",
		subject: e
	})), [y]), I = (0, import_react.useCallback)(((e) => y({
		provider: "twitch",
		subject: e
	})), [y]), W = (0, import_react.useCallback)(((e) => y({
		provider: "discord",
		subject: e
	})), [y]), U = (0, import_react.useCallback)(((e) => y({
		provider: "github",
		subject: e
	})), [y]), b = (0, import_react.useCallback)(((e) => y({
		provider: "spotify",
		subject: e
	})), [y]), S = (0, import_react.useCallback)(((e) => y({
		provider: "instagram",
		subject: e
	})), [y]), D = (0, import_react.useCallback)(((e) => y({
		provider: "tiktok",
		subject: e
	})), [y]), C = (0, import_react.useCallback)(((e) => y({
		provider: "line",
		subject: e
	})), [y]), P = (0, import_react.useCallback)(((e) => y({
		provider: "linkedin",
		subject: e
	})), [y]), R = (0, import_react.useCallback)(((e) => y({
		provider: "apple",
		subject: e
	})), [y]);
	return {
		...(0, import_react.useContext)(v),
		importWallet: t,
		createWallet: s,
		exportWallet: i,
		unlinkCrossAppAccount: o,
		unlinkWallet: v$2,
		unlinkEmail: w,
		unlinkPhone: A,
		unlinkGoogle: k,
		unlinkTwitter: T$1,
		unlinkTwitch: I,
		unlinkDiscord: W,
		unlinkGithub: U,
		unlinkSpotify: b,
		unlinkInstagram: S,
		unlinkTiktok: D,
		unlinkLine: C,
		unlinkLinkedIn: P,
		unlinkApple: R,
		unlinkFarcaster: E,
		unlinkTelegram: f,
		unlinkPasskey: g,
		unlinkOAuth: _
	};
};
//#endregion
export { T as C, M$1 as S, W as T, z as _, L as a, B$1 as b, Q as c, ae as d, ie as f, se as g, re as h, J as i, V as l, q as m, G as n, M as o, j as p, H as r, O as s, B as t, Y as u, t$1 as v, U as w, F$1 as x, A as y };

//# sourceMappingURL=usePrivy-ZfpG8YvQ-Bcy20dls.js.map