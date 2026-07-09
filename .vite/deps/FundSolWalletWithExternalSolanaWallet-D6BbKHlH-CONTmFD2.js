import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le$1, L as r$2, V as n, _ as f, dt as y, gt as eventemitter3_default, lt as a$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { t as c } from "./useGetTokenPrice-DqGxnhWh-CpNZYc9n.js";
import { g as se$1, y as A } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import { n as base58 } from "./esm-B3XjN45Q.js";
import { $t as r$3, I as f$1, Yt as i$1, an as _, bn as l, dt as require_lib, fn as o$1, hn as s$1, sn as c$1, vn as a$2, vt as G$1, z as p } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { M as upgradeRoleToSigner, N as pipe, O as setTransactionMessageLifetimeUsingBlockhash, Q as getU64Encoder, S as createTransactionMessage, W as getStructEncoder, X as getU32Encoder, _t as transformEncoder, a as getTransferInstruction, b as appendTransactionMessageInstruction, ct as getBase58Decoder, d as isTransactionSigner$1, g as compileTransaction, i as getCreateAssociatedTokenIdempotentInstruction, j as AccountRole, p as setTransactionMessageFeePayerSigner, r as findAssociatedTokenPda, t as i$2, tt as address, v as getTransactionDecoder, y as getTransactionEncoder } from "./use-sign-with-user-signer-GjpJ3jYV-9FoTax-C.js";
import { c as m, l as u } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as t$1 } from "./index-Dq_xe9dz-VFMyEjCm.js";
import { t as ForwardRef } from "./CheckCircleIcon-CEeuzsC5.js";
import "./WalletIcon-CYQxKLVs.js";
import { d as t$2, n as c$2, o as n$1, u as s$2 } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { n as o$2 } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { t as t$3 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import "./analytics-mkkvFRju-C8T6hf56.js";
import { t as e$1 } from "./getChainName-DjpPdUSc-CACj8aHk.js";
import { c as s$3, i as e$2, t as C$1 } from "./getFormattedUsdFromLamports-B6EqSEho-CmS7juTM.js";
import { a as t$5, i as s$4, n as n$2, t as e$3 } from "./Value-tcJV9e0L-BogrkLN4.js";
import { t as i$3 } from "./InjectedWalletIcon-DLcYOGDj-JwtCY5kx.js";
import { a as p$1, i as m$1, n as d, o as u$1, r as f$2, t as b } from "./useSolanaRpcClient-CbafcAyE-D9d1bMKx.js";
import { t as r$4 } from "./getUsdcMintAddress-DFI1hv05-BqpW6XiB.js";
//#region node_modules/@privy-io/react-auth/dist/esm/useWallets-BGXT-Nxj.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var M = [
	"solana:mainnet",
	"solana:devnet",
	"solana:testnet"
];
function P(n) {
	return getBase58Decoder().decode(n);
}
function F(e, n) {
	if (!Object.prototype.hasOwnProperty.call(e, n)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var C = 0, U = "__private_" + C++ + "__implementation";
function D(e, n) {
	if (!Object.prototype.hasOwnProperty.call(e, n)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var N = 0;
function B(e) {
	return "__private_" + N++ + "_" + e;
}
var x = /*#__PURE__*/ B("_address"), R = /*#__PURE__*/ B("_publicKey"), L = /*#__PURE__*/ B("_chains"), V = /*#__PURE__*/ B("_features"), Q = /*#__PURE__*/ B("_label"), G = /*#__PURE__*/ B("_icon");
var K$1 = class K$1 {
	get address() {
		return D(this, x)[x];
	}
	get publicKey() {
		return D(this, R)[R].slice();
	}
	get chains() {
		return D(this, L)[L].slice();
	}
	get features() {
		return D(this, V)[V].slice();
	}
	get label() {
		return D(this, Q)[Q];
	}
	get icon() {
		return D(this, G)[G];
	}
	constructor({ address: e, publicKey: n, label: t, icon: a }) {
		Object.defineProperty(this, x, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, R, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, L, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, V, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Q, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, G, {
			writable: !0,
			value: void 0
		}), D(this, x)[x] = e, D(this, R)[R] = n, D(this, L)[L] = M, D(this, Q)[Q] = t, D(this, G)[G] = a, D(this, V)[V] = [
			"solana:signAndSendTransaction",
			"solana:signTransaction",
			"solana:signMessage"
		], new.target === K$1 && Object.freeze(this);
	}
};
function k(e, n) {
	if (!Object.prototype.hasOwnProperty.call(e, n)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var J = 0;
function Y(e) {
	return "__private_" + J++ + "_" + e;
}
var H = /*#__PURE__*/ Y("_listeners"), Z$1 = /*#__PURE__*/ Y("_version"), z = /*#__PURE__*/ Y("_name"), q = /*#__PURE__*/ Y("_icon"), X = /*#__PURE__*/ Y("_injection"), $ = /*#__PURE__*/ Y("_isPrivyWallet"), ee = /*#__PURE__*/ Y("_accounts"), ne = /*#__PURE__*/ Y("_on"), te = /*#__PURE__*/ Y("_emit"), ae = /*#__PURE__*/ Y("_off"), se = /*#__PURE__*/ Y("_connected"), ie = /*#__PURE__*/ Y("_connect"), re = /*#__PURE__*/ Y("_disconnect"), oe = /*#__PURE__*/ Y("_signMessage"), ce = /*#__PURE__*/ Y("_signAndSendTransaction"), le = /*#__PURE__*/ Y("_signTransaction");
function de(e, ...n) {
	k(this, H)[H][e]?.forEach(((e) => e.apply(null, n)));
}
function ue(e, n) {
	k(this, H)[H][e] = k(this, H)[H][e]?.filter(((e) => n !== e));
}
function ge(e, s, i) {
	let r = structuredClone(getTransactionDecoder().decode(e)), o = address(s);
	return o in r.signatures && (r.signatures[o] = i), new Uint8Array(getTransactionEncoder().encode(r));
}
function he() {
	let { isHeadlessSigning: e, walletProxy: n, initializeWalletProxy: t, recoverEmbeddedWallet: a, openModal: s, privy: i, client: r } = l(), { user: c } = se$1(), { setModalData: d } = g(), { signWithUserSigner: h } = i$2();
	return { signMessage: ({ message: l, address: p, options: f }) => new Promise((async (y, A) => {
		let m = _(c, p);
		if ("privy" !== m?.walletClientType) return void A(new r$3("Wallet is not a Privy wallet", void 0, i$1.EMBEDDED_WALLET_NOT_FOUND));
		let { entropyId: v, entropyIdVerifier: O } = f$1(c, m), S = s$1(m), E = m$1(l).toString("base64");
		if (E.length < 1) return void A(new r$3("Message must be a non-empty string", void 0, i$1.INVALID_MESSAGE));
		let I = async () => {
			let e;
			if (!c) throw Error("User must be authenticated before signing with a Privy wallet");
			let s = await r.getAccessToken();
			if (!s) throw Error("User must be authenticated to use their embedded wallet.");
			let l = n ?? await t(15e3);
			if (!l) throw Error("Failed to initialize embedded wallet proxy.");
			if (!await a({ address: m.address })) throw Error("Unable to connect to wallet");
			if (S) {
				let n = await a$1(i, h, {
					chain_type: "solana",
					method: "signMessage",
					params: {
						message: E,
						encoding: "base64"
					},
					wallet_id: m.id
				});
				if (!n.data || !("signature" in n.data)) throw Error("Failed to sign message");
				e = n.data.signature;
			} else {
				let { response: n } = await l.rpc({
					accessToken: s,
					entropyId: v,
					entropyIdVerifier: O,
					chainType: "solana",
					hdWalletIndex: m.walletIndex ?? 0,
					requesterAppId: f?.uiOptions?.requesterAppId,
					request: {
						method: "signMessage",
						params: { message: E }
					}
				});
				e = n.data.signature;
			}
			return e;
		};
		if (e({ showWalletUIs: f?.uiOptions?.showWalletUIs })) try {
			let e = await I();
			y({ signature: new Uint8Array(m$1(e, "base64")) });
		} catch (e) {
			A(e);
		}
		else d({
			signMessage: {
				method: "solana_signMessage",
				data: E,
				confirmAndSign: I,
				onSuccess: (e) => {
					y({ signature: new Uint8Array(m$1(e, "base64")) });
				},
				onFailure: (e) => {
					A(e);
				},
				uiOptions: f?.uiOptions ?? {}
			},
			connectWallet: {
				recoveryMethod: m.recoveryMethod,
				connectingWalletAddress: m.address,
				entropyId: v,
				entropyIdVerifier: O,
				isUnifiedWallet: S,
				onCompleteNavigateTo: "SignRequestScreen",
				onFailure: (e) => {
					A(new r$3("Failed to connect to wallet", e, i$1.UNKNOWN_CONNECT_WALLET_ERROR));
				}
			}
		}), s("EmbeddedWalletConnectingScreen");
	})) };
}
function pe() {
	let { isHeadlessSigning: e, openModal: n, privy: t } = l(), { setModalData: a } = g(), { signMessage: s } = he(), { signWithUserSigner: i } = i$2(), { user: r } = se$1();
	return { signTransaction: async ({ transaction: c, options: l, chain: d = "solana:mainnet", address: h }) => {
		let p = _(r, h);
		if ("privy" !== p?.walletClientType) throw new r$3("Wallet is not a Privy wallet", void 0, i$1.EMBEDDED_WALLET_NOT_FOUND);
		let f = s$1(p);
		async function y$1(e) {
			if (f) {
				let n = await a$1(t, i, {
					chain_type: "solana",
					method: "signTransaction",
					params: {
						transaction: y.base64.fromBytes(e),
						encoding: "base64"
					},
					wallet_id: p.id
				});
				if (n.data && "signed_transaction" in n.data && null != n.data.signed_transaction) return { signedTransaction: new Uint8Array(y.base64.toBytes(n.data.signed_transaction)) };
				throw Error("Failed to sign transaction");
			}
			let { signature: n } = await s({
				message: u$1(e),
				address: h,
				options: {
					...l,
					uiOptions: {
						...l?.uiOptions,
						showWalletUIs: !1
					}
				}
			});
			return { signedTransaction: ge(e, h, n) };
		}
		return e({ showWalletUIs: l?.uiOptions?.showWalletUIs }) ? y$1(c) : new Promise((async (e, t) => {
			let { entropyId: s, entropyIdVerifier: i } = f$1(r, p);
			function o(e) {
				return (n) => {
					t(n instanceof r$3 ? n : new r$3("Failed to connect to wallet", n, e));
				};
			}
			let u = {
				account: p,
				transaction: c,
				chain: d,
				signOnly: !0,
				uiOptions: l?.uiOptions || {},
				onConfirm: y$1,
				onSuccess: e,
				onFailure: o(i$1.TRANSACTION_FAILURE)
			};
			a({
				connectWallet: {
					recoveryMethod: p.recoveryMethod,
					connectingWalletAddress: p.address,
					entropyId: s,
					entropyIdVerifier: i,
					isUnifiedWallet: f,
					onCompleteNavigateTo: "StandardSignAndSendTransactionScreen",
					onFailure: o(i$1.UNKNOWN_CONNECT_WALLET_ERROR)
				},
				standardSignAndSendTransaction: u
			}), n("EmbeddedWalletConnectingScreen");
		}));
	} };
}
var fe = new class extends eventemitter3_default {
	setImplementation(e) {
		F(this, U)[U] = e;
	}
	async signMessage(e) {
		return F(this, U)[U].signMessage(e);
	}
	async signAndSendTransaction(e) {
		return F(this, U)[U].signAndSendTransaction(e);
	}
	async signTransaction(e) {
		return F(this, U)[U].signTransaction(e);
	}
	constructor(e) {
		super(), Object.defineProperty(this, U, {
			writable: !0,
			value: void 0
		}), F(this, U)[U] = e;
	}
}({
	signTransaction: a$2("signTransaction was not injected"),
	signAndSendTransaction: a$2("signAndSendTransaction was not injected"),
	signMessage: a$2("signMessage was not injected")
}), we = new class {
	get version() {
		return k(this, Z$1)[Z$1];
	}
	get name() {
		return k(this, z)[z];
	}
	get icon() {
		return k(this, q)[q];
	}
	get chains() {
		return M.slice();
	}
	get features() {
		return {
			"standard:connect": {
				version: "1.0.0",
				connect: k(this, ie)[ie]
			},
			"standard:disconnect": {
				version: "1.0.0",
				disconnect: k(this, re)[re]
			},
			"standard:events": {
				version: "1.0.0",
				on: k(this, ne)[ne]
			},
			"solana:signAndSendTransaction": {
				version: "1.0.0",
				supportedTransactionVersions: ["legacy", 0],
				signAndSendTransaction: k(this, ce)[ce]
			},
			"solana:signTransaction": {
				version: "1.0.0",
				supportedTransactionVersions: ["legacy", 0],
				signTransaction: k(this, le)[le]
			},
			"solana:signMessage": {
				version: "1.0.0",
				signMessage: k(this, oe)[oe]
			},
			"privy:": { privy: {
				signMessage: k(this, X)[X].signMessage,
				signTransaction: k(this, X)[X].signTransaction,
				signAndSendTransaction: k(this, X)[X].signAndSendTransaction
			} }
		};
	}
	get accounts() {
		return k(this, ee)[ee].slice();
	}
	get isPrivyWallet() {
		return k(this, $)[$];
	}
	constructor({ name: e, icon: n, version: t, injection: a, wallets: s }) {
		Object.defineProperty(this, te, { value: de }), Object.defineProperty(this, ae, { value: ue }), Object.defineProperty(this, H, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, Z$1, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, z, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, q, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, X, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, $, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, ee, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, ne, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, se, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, ie, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, re, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, oe, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, ce, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, le, {
			writable: !0,
			value: void 0
		}), k(this, H)[H] = {}, k(this, ne)[ne] = (e, n) => (k(this, H)[H][e]?.push(n) || (k(this, H)[H][e] = [n]), () => k(this, ae)[ae](e, n)), k(this, se)[se] = (e) => {
			null != e && (k(this, ee)[ee] = e.map((({ address: e }) => new K$1({
				address: e,
				publicKey: base58.decode(e)
			})))), k(this, te)[te]("change", { accounts: this.accounts });
		}, k(this, ie)[ie] = async () => (k(this, te)[te]("change", { accounts: this.accounts }), { accounts: this.accounts }), k(this, re)[re] = async () => {
			k(this, te)[te]("change", { accounts: this.accounts });
		}, k(this, oe)[oe] = async (...e) => {
			let n = [];
			for (let { account: t, ...a } of e) {
				let { signature: e } = await k(this, X)[X].signMessage({
					...a,
					address: t.address
				});
				n.push({
					signedMessage: a.message,
					signature: e
				});
			}
			return n;
		}, k(this, ce)[ce] = async (...e) => {
			let n = [];
			for (let t of e) {
				let { signature: e } = await k(this, X)[X].signAndSendTransaction({
					...t,
					transaction: t.transaction,
					address: t.account.address,
					chain: t.chain || "solana:mainnet",
					options: t.options
				});
				n.push({ signature: e });
			}
			return n;
		}, k(this, le)[le] = async (...e) => {
			let n = [];
			for (let { transaction: t, account: a, options: s, chain: i } of e) {
				let { signedTransaction: e } = await k(this, X)[X].signTransaction({
					transaction: t,
					address: a.address,
					chain: i || "solana:mainnet",
					options: s
				});
				n.push({ signedTransaction: e });
			}
			return n;
		}, k(this, z)[z] = e, k(this, q)[q] = n, k(this, Z$1)[Z$1] = t, k(this, X)[X] = a, k(this, ee)[ee] = [], k(this, $)[$] = !0, a.on("accountChanged", k(this, se)[se], this), k(this, se)[se](s);
	}
}({
	name: "Privy",
	version: "1.0.0",
	icon: "data:image/png;base64,AAABAAEAFBQAAAAAIABlAQAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAUAAAAFAgGAAAAjYkdDQAAAAlwSFlzAAAOwwAADsMBx2+oZAAAAQVJREFUeJxiYMANZIC4E4ivAPFPIP4FxDeAuB+IlfDowwBMQFwJxF+B+D8O/AOI66Bq8QJGIF6ExyB0vAqImfEZmEeCYTDcgMswPiB+T4aB34FYApuBsWQYBsP52AycToGBK7EZuJECAw9jM3AVBQbuwWZgIwUGTsZmoDkFBnpiMxAEjpJh2FV8iVsbiD+TYBgoDVrgMgwGnID4HRGGgTKBGyHDYEAaiBdCSxh0g/5AU4Q8sYYhAzEgjoGmABBOgFo2eACowFABYn0oVgViAVINkQTiZUD8DIj/ATF6GILEXgLxCiCWIsZAbiAuBeKtQHwHiEHJ6C8UfwHie0C8E4jLoWpRAAAAAP//rcbhsQAAAAZJREFUAwBYFs3VKJ0cuQAAAABJRU5ErkJggg==",
	wallets: [],
	injection: fe
});
function ye() {
	let { ready: e } = p(), { user: n } = se$1(), { signMessage: t } = he(), { signTransaction: a } = pe(), { signAndSendTransaction: r } = function() {
		let e = le$1(), { isHeadlessSigning: n, openModal: t, privy: a } = l(), { setModalData: s } = g(), { signTransaction: i } = pe(), r = b(), { user: c } = se$1(), { signWithUserSigner: d } = i$2();
		return { signAndSendTransaction: async ({ transaction: l, address: h, chain: p = "solana:mainnet", options: f }) => {
			let y = _(c, h);
			if ("privy" !== y?.walletClientType) throw new r$3("Wallet is not a Privy wallet", void 0, i$1.EMBEDDED_WALLET_NOT_FOUND);
			let A$1 = s$1(y);
			async function v(e) {
				if (f?.sponsor) return await (async (e) => {
					if (!A$1) throw new r$3("Sponsoring transactions is only supported for wallets on the TEE stack", i$1.INVALID_DATA);
					let n = await a$1(a, d, {
						chain_type: "solana",
						method: "signAndSendTransaction",
						sponsor: !0,
						params: {
							transaction: m$1(e).toString("base64"),
							encoding: "base64"
						},
						caip2: `solana:${(await r(p).rpc.getGenesisHash().send()).substring(0, 32)}`,
						wallet_id: y.id
					});
					if (n.data && "hash" in n.data) return { signature: base58.decode(n.data.hash) };
					throw Error("Failed to sign and send transaction");
				})(e);
				let { signedTransaction: n } = await i({
					transaction: e,
					address: h,
					chain: p,
					options: {
						...f,
						uiOptions: {
							...f?.uiOptions,
							showWalletUIs: !1
						}
					}
				}), { signature: t } = await r(p).sendAndConfirmTransaction(n);
				return { signature: t };
			}
			return n({ showWalletUIs: f?.uiOptions?.showWalletUIs }) ? v(l) : new Promise((async (n, a) => {
				let i, r, { entropyId: o, entropyIdVerifier: d } = f$1(c, y);
				function u(e) {
					return (n) => {
						a(n instanceof r$3 ? n : new r$3("Failed to connect to wallet", n, e));
					};
				}
				let g = {
					account: y,
					transaction: l,
					chain: p,
					signOnly: !1,
					uiOptions: f?.uiOptions || {},
					onConfirm: v,
					onSuccess: n,
					onFailure: u(i$1.TRANSACTION_FAILURE),
					isSponsored: !!f?.sponsor
				}, m = {
					recoveryMethod: y.recoveryMethod,
					connectingWalletAddress: y.address,
					entropyId: o,
					entropyIdVerifier: d,
					isUnifiedWallet: A$1,
					onCompleteNavigateTo: "StandardSignAndSendTransactionScreen",
					onFailure: u(i$1.UNKNOWN_CONNECT_WALLET_ERROR)
				};
				e.fundingConfig && (i = A({
					address: h,
					appConfig: e,
					methodScreen: "FundingMethodSelectionScreen",
					fundWalletConfig: {
						...f,
						asset: "native-currency",
						chain: p
					},
					externalSolanaFundingScreen: "FundSolWalletWithExternalSolanaWallet"
				}), r = {
					amount: e.fundingConfig.defaultRecommendedAmount,
					asset: "SOL",
					chain: p,
					destinationAddress: h,
					afterSuccessScreen: "StandardSignAndSendTransactionScreen",
					sourceWalletData: void 0
				}), s({
					connectWallet: m,
					standardSignAndSendTransaction: g,
					funding: i,
					solanaFundingData: r
				}), t("EmbeddedWalletConnectingScreen");
			}));
		} };
	}(), c = (0, import_react.useMemo)((() => {
		let e = [...c$1(n).sort(((e, n) => (e.walletIndex ?? 0) - (n.walletIndex ?? 0)))], t = o$1(n);
		return t.length ? [...e, ...t] : e;
	}), [n]), d = (0, import_react.useMemo)((() => ({
		signMessage: async ({ message: e, address: n, options: a }) => await t({
			message: e,
			address: n,
			options: a
		}),
		signTransaction: async ({ transaction: e, address: n, chain: t, options: s }) => await a({
			transaction: e,
			address: n,
			chain: t,
			options: s
		}),
		async signAndSendTransaction({ transaction: e, address: n, chain: t, options: a }) {
			let { signature: s } = await r({
				transaction: e,
				address: n,
				chain: t,
				options: a
			});
			return { signature: s };
		}
	})), [
		t,
		a,
		r
	]);
	return (0, import_react.useEffect)((() => {
		fe?.setImplementation(d);
	}), [d]), (0, import_react.useEffect)((() => {
		var n;
		!e || (n = we.accounts).length === c.length && n.every(((e, n) => e.address === c[n]?.address)) || fe?.emit("accountChanged", c);
	}), [e, c]), {
		ready: e,
		wallet: we
	};
}
function Ae() {
	let { client: e } = l(), { ready: n, wallet: t } = ye(), [a, s] = (0, import_react.useState)([]), [o, c] = (0, import_react.useState)([]);
	return (0, import_react.useEffect)((() => {
		let e = [t, ...a.filter(((e) => "solana" === e.chainType && !!e.wallet.features)).map(((e) => e.wallet))];
		c(e);
		let n = a.flatMap(((n) => {
			let t = () => c([...e]);
			return n.on("walletsUpdated", t), {
				connector: n,
				off: t
			};
		})), s = e.map(((n) => n.features["standard:events"]?.on("change", (() => {
			c([...e]);
		}))));
		return () => {
			s.forEach(((e) => e?.())), n.forEach((({ connector: e, off: n }) => e.off("walletsUpdated", n)));
		};
	}), [a]), (0, import_react.useEffect)((() => {
		s(e.connectors?.walletConnectors.filter(((e) => "solana" === e.chainType)) ?? []);
		let n = () => {
			s(e.connectors?.walletConnectors.filter(((e) => "solana" === e.chainType)) ?? []);
		};
		return e.connectors?.on("connectorInitialized", n), () => {
			e.connectors?.off("connectorInitialized", n);
		};
	}), [n, e.connectors]), {
		ready: n,
		wallets: o
	};
}
function me() {
	let { ready: e, wallets: n } = Ae();
	return {
		ready: e,
		wallets: (0, import_react.useMemo)((() => n.flatMap(((e) => e.accounts.map(((n) => new r$2({
			wallet: e,
			account: n
		})))))), [n])
	};
}
function expectAddress(value) {
	if (!value) throw new Error("Expected a Address.");
	if (typeof value === "object" && "address" in value) return value.address;
	if (Array.isArray(value)) return value[0];
	return value;
}
function getAccountMetaFactory(programAddress, optionalAccountStrategy) {
	return (account) => {
		if (!account.value) return;
		const writableRole = account.isWritable ? AccountRole.WRITABLE : AccountRole.READONLY;
		return Object.freeze({
			address: expectAddress(account.value),
			role: isTransactionSigner(account.value) ? upgradeRoleToSigner(writableRole) : writableRole,
			...isTransactionSigner(account.value) ? { signer: account.value } : {}
		});
	};
}
function isTransactionSigner(value) {
	return !!value && typeof value === "object" && "address" in value && isTransactionSigner$1(value);
}
function getTransferSolInstructionDataEncoder() {
	return transformEncoder(getStructEncoder([["discriminator", getU32Encoder()], ["amount", getU64Encoder()]]), (value) => ({
		...value,
		discriminator: 2
	}));
}
function getTransferSolInstruction(input, config) {
	const programAddress = config?.programAddress ?? "11111111111111111111111111111111";
	const accounts = {
		source: {
			value: input.source ?? null,
			isWritable: true
		},
		destination: {
			value: input.destination ?? null,
			isWritable: true
		}
	};
	const args = { ...input };
	const getAccountMeta = getAccountMetaFactory();
	return Object.freeze({
		accounts: [getAccountMeta(accounts.source), getAccountMeta(accounts.destination)],
		data: getTransferSolInstructionDataEncoder().encode(args),
		programAddress
	});
}
require_lib();
function K({ rows: a }) {
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(t$5, { children: a.filter(((t) => !!t)).map(((a, n) => null != a.value || a.isLoading ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$4, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$3, { children: a.label }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
		$isLoading: a.isLoading,
		children: a.value
	})] }, n) : null)) });
}
function Z(t) {
	return BigInt(Math.floor(1e9 * parseFloat(t)));
}
function tt(t) {
	return +et.format(parseFloat(t.toString()) / 1e9);
}
var et = Intl.NumberFormat(void 0, { maximumFractionDigits: 8 });
async function at({ tx: t, solanaClient: e, amount: a, asset: n, tokenPrice: o }) {
	if (!t) return null;
	if ("SOL" === n && o) {
		let n = Z(a), r = C$1(n, o), i = await f$2({
			solanaClient: e,
			tx: t
		});
		return {
			amountInUsd: r,
			feeInUsd: o ? C$1(i, o) : void 0,
			totalInUsd: C$1(n + i, o)
		};
	}
	if ("USDC" === n && o) {
		let n = "$" + a, r = await f$2({
			solanaClient: e,
			tx: t
		}), i = function(t, e) {
			let a = parseFloat(t.toString()) / s$3 * e;
			return a < .01 ? 0 : a;
		}(r, o);
		return {
			amountInUsd: n,
			feeInUsd: C$1(r, o),
			totalInUsd: "$" + (parseFloat(a) + i).toFixed(2)
		};
	}
	if ("SOL" === n) {
		let n = Z(a), o = await f$2({
			solanaClient: e,
			tx: t
		});
		return {
			amountInSol: a + " SOL",
			feeInSol: tt(o) + " SOL",
			totalInSol: tt(n + o) + " SOL"
		};
	}
	return {
		amountInUsdc: a + " USDC",
		feeInSol: tt(await f$2({
			solanaClient: e,
			tx: t
		})) + " SOL"
	};
}
var nt = { component: function() {
	let v = le$1(), { closePrivyModal: j, createAnalyticsEvent: w } = l(), { data: I, setModalData: V, navigate: z } = g(), { wallets: tt } = me(), [et, nt] = (0, import_react.useState)("preparing"), [ot, rt] = (0, import_react.useState)(), [it, st] = (0, import_react.useState)(), [lt, mt] = (0, import_react.useState)();
	if (!I?.solanaFundingData) throw Error("Funding config is missing");
	if (!I.solanaFundingData.sourceWalletData) throw Error("Funding config is missing source wallet data");
	let { amount: ct, asset: dt, chain: ut, sourceWalletData: pt, destinationAddress: ft, afterSuccessScreen: gt } = I.solanaFundingData, ht = tt.find(((t) => t.address === pt.address && G$1(pt.walletClientType) === G$1(t.standardWallet.name))), vt = b()(ut), { tokenPrice: jt, isTokenPriceLoading: wt } = c("solana");
	return (0, import_react.useEffect)((() => {
		if ("preparing" !== et || wt || !ht) return;
		let t = "SOL" === dt ? Z(ct) : function(t) {
			return BigInt(Math.floor(1e6 * parseFloat(t)));
		}(ct);
		st({ amount: ("SOL" === dt && jt ? C$1(t, jt) : ct) ?? ct }), ("SOL" === dt ? async function({ solanaClient: t, source: e, destination: a, amountInLamports: n }) {
			let { value: o } = await t.rpc.getLatestBlockhash().send(), r = { address: e }, i = pipe(createTransactionMessage({ version: 0 }), ((t) => setTransactionMessageFeePayerSigner(r, t)), ((t) => setTransactionMessageLifetimeUsingBlockhash(o, t)), ((t) => appendTransactionMessageInstruction(getTransferSolInstruction({
				amount: n,
				source: r,
				destination: a
			}), t)), ((t) => compileTransaction(t)));
			return new Uint8Array(getTransactionEncoder().encode(i));
		}({
			solanaClient: vt,
			source: ht.address,
			destination: ft,
			amountInLamports: t
		}) : async function({ solanaClient: t, source: e, destination: a, amountInBaseUnits: n }) {
			let o = r$4(t.chain), { value: r } = await t.rpc.getLatestBlockhash().send(), i = { address: e }, [s] = await findAssociatedTokenPda({
				mint: o,
				owner: e,
				tokenProgram: e$2
			}), [l] = await findAssociatedTokenPda({
				mint: o,
				owner: a,
				tokenProgram: e$2
			}), [m, c] = await Promise.all([t.rpc.getAccountInfo(s, {
				commitment: "confirmed",
				encoding: "jsonParsed"
			}).send().catch((() => null)), t.rpc.getAccountInfo(l, {
				commitment: "confirmed",
				encoding: "jsonParsed"
			}).send().catch((() => null))]);
			if (!m?.value) throw Error(`Source token account does not exist for address: ${e}`);
			let d = getCreateAssociatedTokenIdempotentInstruction({
				payer: i,
				ata: l,
				owner: a,
				mint: o
			}), u = pipe(createTransactionMessage({ version: 0 }), ((t) => setTransactionMessageFeePayerSigner(i, t)), ((t) => setTransactionMessageLifetimeUsingBlockhash(r, t)), ((t) => c?.value ? t : appendTransactionMessageInstruction(d, t)), ((t) => appendTransactionMessageInstruction(getTransferInstruction({
				source: s,
				destination: l,
				authority: i,
				amount: n
			}), t)), ((t) => compileTransaction(t)));
			return new Uint8Array(getTransactionEncoder().encode(u));
		}({
			solanaClient: vt,
			source: ht.address,
			destination: ft,
			amountInBaseUnits: t
		})).then(rt).catch(((t) => {
			nt("error"), mt(t);
		}));
	}), [
		et,
		ct,
		dt,
		ut,
		ht,
		ft,
		wt,
		jt
	]), (0, import_react.useEffect)((() => {
		"preparing" === et && ot && at({
			tx: ot,
			solanaClient: vt,
			amount: ct,
			asset: dt,
			tokenPrice: jt
		}).then(((t) => {
			nt("loaded"), st({
				amount: t?.amountInUsd ?? t?.amountInUsdc ?? t?.amountInSol ?? ct,
				fee: t?.feeInUsd ?? t?.feeInSol,
				total: t?.totalInUsd ?? t?.totalInSol
			});
		})).catch(((t) => {
			nt("error"), mt(t);
		}));
	}), [
		ot,
		ct,
		dt,
		et,
		jt
	]), (0, import_react.useEffect)((() => {
		"error" === et && lt && (V({
			errorModalData: {
				error: lt,
				previousScreen: "FundSolWalletWithExternalSolanaWallet"
			},
			solanaFundingData: I.solanaFundingData
		}), z("ErrorScreen", !1));
	}), [et, z]), (0, import_react.useEffect)((() => {
		if ("success" !== et) return;
		let t = setTimeout(gt ? () => z(gt) : j, f);
		return () => clearTimeout(t);
	}), [et]), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, "success" === et ? { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$3, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$2, {
			title: "Success!",
			description: `You’ve successfully added ${ct} ${dt} to your ${v.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] } : "preparing" === et || "loaded" === et || "sending" === et ? { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$3, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {
			style: { marginTop: "16px" },
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$3, {
				icon: ht?.standardWallet.icon,
				name: ht?.standardWallet.name
			})
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$2, {
			style: {
				marginTop: "8px",
				marginBottom: "12px"
			},
			title: "sending" === et && ht ? `Confirming with ${ht.standardWallet.name}` : "Confirm transaction"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(K, { rows: [
			{
				label: "Source",
				value: n(pt.address)
			},
			{
				label: "Destination",
				value: n(ft)
			},
			{
				label: "Network",
				value: e$1(ut)
			},
			{
				label: "Amount",
				value: it?.amount,
				isLoading: "preparing" === et
			},
			{
				label: "Estimated fee",
				value: it?.fee,
				isLoading: "preparing" === et
			},
			{
				label: "Total",
				value: it?.total,
				isLoading: "preparing" === et
			}
		] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
			style: { marginTop: "1rem" },
			loading: "preparing" === et || "sending" === et,
			onClick: function() {
				"loaded" === et && ot && ht && (nt("sending"), async function({ transaction: t, chain: e, sourceWallet: a, solanaClient: n$3 }) {
					let { hasFunds: o } = await p$1({
						solanaClient: n$3,
						tx: t
					});
					if (!o) throw new r$3(`Wallet ${n(a.address)} does not have enough funds.`, void 0, i$1.INSUFFICIENT_BALANCE);
					let r = P((await a.signAndSendTransaction({
						transaction: t,
						chain: e
					}).catch(((t) => {
						throw new r$3("Transaction was rejected by the user", t, i$1.TRANSACTION_FAILURE);
					}))).signature);
					return await d({
						rpcSubscriptions: n$3.rpcSubscriptions,
						signature: r,
						timeout: 2e4
					}), r;
				}({
					solanaClient: vt,
					transaction: ot,
					chain: ut,
					sourceWallet: ht
				}).then(((t) => {
					nt("success"), w({
						eventName: "sdk_fiat_on_ramp_completed_with_status",
						payload: {
							provider: "external",
							status: "success",
							txHash: t,
							address: ht.address,
							value: ct,
							chainType: "solana",
							clusterName: ut,
							token: dt,
							destinationAddress: ft,
							destinationValue: ct,
							destinationChainType: "solana",
							destinationClusterName: ut,
							destinationToken: dt
						}
					});
				})).catch(((t) => {
					nt("error"), mt(t);
				})));
			},
			children: "Confirm"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] } : { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$3, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$1, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", { style: { marginTop: "1rem" } }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
//#endregion
export { nt as FundSolWalletWithExternalSolanaWallet, nt as default };

//# sourceMappingURL=FundSolWalletWithExternalSolanaWallet-D6BbKHlH-CONTmFD2.js.map