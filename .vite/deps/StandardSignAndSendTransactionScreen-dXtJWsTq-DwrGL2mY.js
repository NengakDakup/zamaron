import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { B as i, C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import "./index-D-3aiQ0j-1MTGw9An.js";
import "./esm-B3XjN45Q.js";
import { O as gt, bn as l, dn as k$1, dt as require_lib, fn as o$1, un as h, x as k } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { C as decompileTransactionMessage, N as pipe, O as setTransactionMessageLifetimeUsingBlockhash, ct as getBase58Decoder, g as compileTransaction, o as fetchAddressesForLookupTables, w as getCompiledTransactionMessageDecoder, y as getTransactionEncoder } from "./use-sign-with-user-signer-GjpJ3jYV-9FoTax-C.js";
import { c as m, l as u, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import "./KeyIcon-D2NbMnA8.js";
import "./esm-Bql265Uy.js";
import { t as ForwardRef } from "./CheckCircleIcon-CEeuzsC5.js";
import "./ExclamationTriangleIcon-b7VoIo-L.js";
import { u as s } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { n as o$2 } from "./ScreenHeader-CHmc4-Lu-Df1_zhO0.js";
import { t as t$1 } from "./useGetSolPrice-BXthjmot-DoiEvpgG.js";
import { l as t$2, n as a$1, r as d, s as r$1, t as C } from "./getFormattedUsdFromLamports-B6EqSEho-CmS7juTM.js";
import { n as t$3 } from "./transaction-CnfuREWo-WO1pmY_i.js";
import { a as t$4, i as s$1, n as n$2, t as e$2 } from "./Value-tcJV9e0L-BogrkLN4.js";
import { ErrorScreenView as h$1 } from "./ErrorScreen-CuK0EZs_-CrWh4gqN.js";
import { a as p, i as m$1, o as u$1, r as f, t as b } from "./useSolanaRpcClient-CbafcAyE-D9d1bMKx.js";
import { t as i$1 } from "./StackedContainer-B2vaEl56-DQX3_w2G.js";
import { n as f$1, t as S } from "./WalletLink-BfK-fCTT-CyT-DQGD.js";
import { r as oe, t as G } from "./TransactionErrorView-Dzu1RXAj-U48kMk-Z.js";
//#region node_modules/@privy-io/react-auth/dist/esm/StandardSignAndSendTransactionScreen-dXtJWsTq.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var tt = gt.span`
  && {
    width: 82px;
    height: 82px;
    border-width: 4px;
    border-style: solid;
    border-color: ${(t) => t.color ?? "var(--privy-color-accent)"};
    background-color: ${(t) => t.color ?? "var(--privy-color-accent)"};
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
  }
`, nt = ({ instruction: e, fees: a, transactionInfo: r, solPrice: o, chain: i }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(t$4, { children: [
	r?.action && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Action" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, { children: r.action })] }),
	null != e?.total && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Total" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, { children: e.total })] }),
	!e?.total && null != e?.amount && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Total" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(f$1, {
		quantities: [e.amount, a],
		tokenPrice: o
	}) })] }),
	/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "Fees" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(f$1, {
		quantities: [a],
		tokenPrice: o
	}) })] }),
	e?.to && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, { children: "To" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(S, {
		walletAddress: e.to,
		chainId: i,
		chainType: "solana"
	}) })] })
] }), et = ({ fees: a, onClose: r, receiptHeader: o, receiptDescription: i, transactionInfo: s$2, solPrice: c, signOnly: l, instruction: d, chain: u$2 }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: r }),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1, {
		style: { marginBottom: "16px" },
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(tt, { color: "var(--privy-color-success-light)" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
			height: 38,
			width: 38,
			strokeWidth: 2,
			stroke: "var(--privy-color-success)"
		})] })
	}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(o$2, {
		title: o ?? `Transaction ${l ? "signed" : "complete"}!`,
		description: i ?? "You're all set."
	}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(nt, {
		solPrice: c,
		instruction: d,
		fees: a,
		transactionInfo: s$2,
		chain: u$2
	}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, {}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(at, {
		loading: !1,
		onClick: r,
		children: "Close"
	}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, {}),
	/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
] });
var at = gt(m)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`;
async function rt(t, n) {
	try {
		return await t;
	} catch {
		return n;
	}
}
function ot(t) {
	switch (t) {
		case "solana:mainnet": return "mainnet-beta";
		case "solana:devnet": return "devnet";
		case "solana:testnet": return "testnet";
	}
}
async function it({ privyClient: t, chain: n, mint: e }) {
	let a = t$2[n];
	if (!a[e]) {
		let r = await t.getSplTokenMetadata({
			mintAddress: e,
			cluster: ot(n)
		});
		r && (a[e] = {
			address: e,
			symbol: r.symbol,
			decimals: r.decimals
		});
	}
	return a[e];
}
async function st({ tx: t, solanaClient: n, privyClient: e, checkFunds: a }) {
	let r = getCompiledTransactionMessageDecoder().decode(u$1(t)), o = r.staticAccounts[0] ?? "", i = await f({
		solanaClient: n,
		tx: t
	}), c = (a ? await rt(p({
		solanaClient: n,
		tx: t
	})) : void 0)?.hasFunds ?? !0, l = {}, d$1 = [], u = await async function({ solanaClient: t, message: n }) {
		if (!("addressTableLookups" in n) || !n.addressTableLookups) return [...n.staticAccounts];
		let e = n.addressTableLookups.map(((t) => t.lookupTableAddress)), a = await fetchAddressesForLookupTables(e, t.rpc), r = e.map(((t, e) => [...n.addressTableLookups[e]?.writableIndexes.map(((n) => {
			let r = a[t]?.[n];
			if (r) return {
				key: r,
				isWritable: !0,
				altIdx: e
			};
		})) ?? [], ...n.addressTableLookups[e]?.readonlyIndexes.map(((n) => {
			let r = a[t]?.[n];
			if (r) return {
				key: r,
				isWritable: !1,
				altIdx: e
			};
		})) ?? []])).flat().filter(((t) => !!t)).sort(((t, n) => t.isWritable !== n.isWritable ? t.isWritable ? -1 : 1 : t.altIdx - n.altIdx)).map((({ key: t }) => t));
		return [...n.staticAccounts, ...r];
	}({
		solanaClient: n,
		message: r
	});
	for (let t of r.instructions) {
		let a = r.staticAccounts[t.programAddressIndex] || "";
		if (a !== "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" && a !== "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb") if (a !== "11111111111111111111111111111111") {
			if (a === "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL") {
				let n = await rt(function(t, n, e) {
					let [a, r, o, i] = t.accountIndices?.map(((t) => n[t])) ?? [];
					return {
						type: "ata-creation",
						program: e,
						payer: a,
						ata: r,
						owner: o,
						mint: i
					};
				}(t, u, a));
				if (!n) {
					d$1.push({
						type: "unknown",
						program: a,
						discriminator: t.data?.[0]
					});
					continue;
				}
				if (d$1.push(n), n.ata && n.owner && n.mint) {
					l[n.ata] = {
						owner: n.owner,
						mint: n.mint
					};
					continue;
				}
			}
			if (d.includes(a)) {
				let r = await rt(ut(t, u, n, e, a));
				if (!r) {
					d$1.push({
						type: "unknown",
						program: a,
						discriminator: t.data?.[0]
					});
					continue;
				}
				d$1.push(r);
			} else if (r$1.includes(a)) {
				let r = await rt(mt(t, u, n, e, a));
				if (!r) {
					d$1.push({
						type: "unknown",
						program: a,
						discriminator: t.data?.[0]
					});
					continue;
				}
				d$1.push(r);
			} else d$1.push({
				type: "unknown",
				program: a,
				discriminator: t.data?.[0]
			});
		} else {
			let n = await rt(dt(t, u));
			if (!n) {
				d$1.push({
					type: "unknown",
					program: a,
					discriminator: t.data?.[0]
				});
				continue;
			}
			d$1.push(n);
		}
		else {
			let r = await rt(lt(t, u, n, e, l, a));
			if (!r) {
				d$1.push({
					type: "unknown",
					program: a,
					discriminator: t.data?.[0]
				});
				continue;
			}
			d$1.push(r), "spl-transfer" === r.type && (r.fromAta && r.fromAccount && r.token.address && (l[r.fromAta] ??= {
				owner: r.fromAccount,
				mint: r.token.address
			}), r.toAta && r.toAccount && r.token.address && (l[r.toAta] ??= {
				owner: r.toAccount,
				mint: r.token.address
			}));
		}
	}
	return {
		spender: o,
		fee: i,
		instructions: d$1,
		hasFunds: !!c
	};
}
function ct(t, n = 0) {
	try {
		return function(t, n = 0) {
			let e = 0n;
			for (let a = 0; a < 8; a++) e |= BigInt(t[n + a]) << BigInt(8 * a);
			return e;
		}(t, n);
	} catch {}
	try {
		return t.readBigInt64LE(n);
	} catch {}
	let e = m$1(t);
	try {
		return ((t, n = 0) => {
			let e = t[n], a = t[n + 7];
			if (!e || !a) throw Error(`Buffer offset out of range: first: ${e}, last: ${a}.`);
			return (BigInt(t[n + 4] + 256 * t[n + 5] + 65536 * t[n + 6] + (a << 24)) << 32n) + BigInt(e + 256 * t[++n] + 65536 * t[++n] + 16777216 * t[++n]);
		})(e);
	} catch {}
	try {
		return e.subarray(n).readBigInt64LE();
	} catch {}
	try {
		return e.readBigInt64LE(n);
	} catch {}
	return 0n;
}
async function lt(t, n, e, a, r, o) {
	let i = t.data?.[0], s = t.accountIndices?.map(((t) => n[t])) ?? [];
	if (1 === i) {
		let [t, n, e] = s;
		return {
			type: "spl-init-account",
			program: o,
			account: t,
			mint: n,
			owner: e
		};
	}
	if (3 === i) {
		let n, i, [c, l, d] = s, u = "", m = l ? r[l] : void 0;
		if (m) n = m.owner, u = m.mint;
		else if (l) {
			let a = (await e.rpc.getAccountInfo(l, {
				commitment: "confirmed",
				encoding: "jsonParsed"
			}).send()).value?.data;
			n = a?.parsed?.info?.owner, u = a?.parsed?.info?.mint ?? "", i = a?.parsed?.info?.tokenAmount?.decimals;
		}
		if (!u && c) u = ((await e.rpc.getAccountInfo(c, {
			commitment: "confirmed",
			encoding: "jsonParsed"
		}).send()).value?.data)?.parsed?.info?.mint ?? "";
		let p = await it({
			privyClient: a,
			chain: e.chain,
			mint: u
		}), f = p?.symbol ?? "";
		return i ??= p?.decimals ?? 9, {
			type: "spl-transfer",
			program: o,
			fromAta: c,
			fromAccount: d,
			toAta: l,
			toAccount: n,
			value: ct(t.data, 1),
			token: {
				symbol: f,
				decimals: i,
				address: u
			}
		};
	}
	if (9 === i) {
		let [t, n, e] = s;
		return {
			type: "spl-close-account",
			program: o,
			source: t,
			destination: n,
			owner: e
		};
	}
	if (17 === i) return {
		type: "spl-sync-native",
		program: o
	};
	throw Error(`Token program instruction type ${i} not supported`);
}
async function dt(t, n) {
	let e = t.data?.[0], a = t.accountIndices?.map(((t) => n[t])) ?? [];
	if (0 === e) {
		let [, n] = a;
		return {
			type: "create-account",
			program: a$1,
			account: n?.toString(),
			value: ct(t.data, 4),
			withSeed: !1
		};
	}
	if (2 === e) {
		let [n, e] = a;
		return {
			type: "sol-transfer",
			program: a$1,
			fromAccount: n,
			toAccount: e,
			token: {
				symbol: "SOL",
				decimals: 9
			},
			value: ct(t.data, 4),
			withSeed: !1
		};
	}
	if (3 === e) {
		let [, n] = a;
		return {
			type: "create-account",
			program: a$1,
			account: n,
			withSeed: !0,
			value: ct(t.data.slice(t.data.length - 32 - 8 - 8))
		};
	}
	if (11 === e) {
		let [n, e] = a;
		return {
			type: "sol-transfer",
			program: a$1,
			fromAccount: n,
			toAccount: e,
			value: ct(t.data, 4),
			token: {
				symbol: "SOL",
				decimals: 9
			},
			withSeed: !0
		};
	}
	throw Error(`System program instruction type ${e} not supported`);
}
async function ut(t, n, e, a, r) {
	let o = t.accountIndices?.map(((t) => n[t])) ?? [], i = t.data?.[0];
	if (143 === i) {
		let n = o[10], i = o[11];
		return {
			type: "raydium-swap-base-input",
			program: r,
			mintIn: n,
			mintOut: i,
			tokenIn: n ? await it({
				privyClient: a,
				chain: e.chain,
				mint: n
			}) : void 0,
			tokenOut: i ? await it({
				privyClient: a,
				chain: e.chain,
				mint: i
			}) : void 0,
			amountIn: ct(t.data, 8),
			minimumAmountOut: ct(t.data, 16)
		};
	}
	if (55 === i) {
		let n = o[10], i = o[11];
		return {
			type: "raydium-swap-base-output",
			program: r,
			mintIn: n,
			mintOut: i,
			tokenIn: n ? await it({
				privyClient: a,
				chain: e.chain,
				mint: n
			}) : void 0,
			tokenOut: i ? await it({
				privyClient: a,
				chain: e.chain,
				mint: i
			}) : void 0,
			maxAmountIn: ct(t.data, 8),
			amountOut: ct(t.data, 16)
		};
	}
	throw Error(`Raydium swap program instruction type ${i} not supported`);
}
async function mt(t, n, e, a, r) {
	let o = t.data?.[0], i = t.accountIndices?.map(((t) => n[t])) ?? [];
	if ([
		208,
		51,
		239,
		151,
		123,
		43,
		237,
		92
	].includes(o)) {
		let n = i[5], o = i[6];
		return {
			type: "jupiter-swap-exact-out-route",
			program: r,
			mintIn: n,
			mintOut: o,
			tokenIn: n ? await it({
				privyClient: a,
				chain: e.chain,
				mint: n
			}) : void 0,
			tokenOut: o ? await it({
				privyClient: a,
				chain: e.chain,
				mint: o
			}) : void 0,
			outAmount: ct(t.data, t.data.length - 1 - 2 - 8 - 8),
			quotedInAmount: ct(t.data, t.data.length - 1 - 2 - 8)
		};
	}
	if ([
		176,
		209,
		105,
		168,
		154,
		125,
		69,
		62
	].includes(o)) {
		let n = i[7], o = i[8];
		return {
			type: "jupiter-swap-exact-out-route",
			program: r,
			mintIn: n,
			mintOut: o,
			tokenIn: n ? await it({
				privyClient: a,
				chain: e.chain,
				mint: n
			}) : void 0,
			tokenOut: o ? await it({
				privyClient: a,
				chain: e.chain,
				mint: o
			}) : void 0,
			outAmount: ct(t.data, t.data.length - 1 - 2 - 8 - 8),
			quotedInAmount: ct(t.data, t.data.length - 1 - 2 - 8)
		};
	}
	if ([
		193,
		32,
		155,
		51,
		65,
		214,
		156,
		129
	].includes(o)) {
		let n = i[7], o = i[8];
		return {
			type: "jupiter-swap-shared-accounts-route",
			program: r,
			mintIn: n,
			mintOut: o,
			tokenIn: n ? await it({
				privyClient: a,
				chain: e.chain,
				mint: n
			}) : void 0,
			tokenOut: o ? await it({
				privyClient: a,
				chain: e.chain,
				mint: o
			}) : void 0,
			inAmount: ct(t.data, t.data.length - 1 - 2 - 8 - 8),
			quotedOutAmount: ct(t.data, t.data.length - 1 - 2 - 8)
		};
	}
	throw [
		62,
		198,
		214,
		193,
		213,
		159,
		108,
		210
	].includes(o) && console.warn("Jupiter swap program instruction 'claim' not implemented"), [
		116,
		206,
		27,
		191,
		166,
		19,
		0,
		73
	].includes(o) && console.warn("Jupiter swap program instruction 'claim_token' not implemented"), [
		26,
		74,
		236,
		151,
		104,
		64,
		183,
		249
	].includes(o) && console.warn("Jupiter swap program instruction 'close_token' not implemented"), [
		229,
		194,
		212,
		172,
		8,
		10,
		134,
		147
	].includes(o) && console.warn("Jupiter swap program instruction 'create_open_orders' not implemented"), [
		28,
		226,
		32,
		148,
		188,
		136,
		113,
		171
	].includes(o) && console.warn("Jupiter swap program instruction 'create_program_open_orders' not implemented"), [
		232,
		242,
		197,
		253,
		240,
		143,
		129,
		52
	].includes(o) && console.warn("Jupiter swap program instruction 'create_token_ledger' not implemented"), [
		147,
		241,
		123,
		100,
		244,
		132,
		174,
		118
	].includes(o) && console.warn("Jupiter swap program instruction 'create_token_account' not implemented"), [
		229,
		23,
		203,
		151,
		122,
		227,
		173,
		42
	].includes(o) && console.warn("Jupiter swap program instruction 'route' not implemented"), [
		150,
		86,
		71,
		116,
		167,
		93,
		14,
		104
	].includes(o) && console.warn("Jupiter swap program instruction 'route_with_token_ledger' not implemented"), [
		228,
		85,
		185,
		112,
		78,
		79,
		77,
		2
	].includes(o) && console.warn("Jupiter swap program instruction 'set_token_ledger' not implemented"), [
		230,
		121,
		143,
		80,
		119,
		159,
		106,
		170
	].includes(o) && console.warn("Jupiter swap program instruction 'shared_accounts_route_with_token_ledger' not implemented"), Error(`Jupiter swap program instruction type ${o} not supported`);
}
var pt = { component: () => {
	let { data: t, onUserCloseViaDialogOrKeybindRef: e, setModalData: g$1, navigate: h$2 } = g(), { client: y, closePrivyModal: w, walletProxy: k, showFiatPrices: v } = l(), b$1 = le(), { user: A } = k$1(), I = b()(t?.standardSignAndSendTransaction?.chain ?? "solana:mainnet"), [S, j] = (0, import_react.useState)(t?.standardSignAndSendTransaction?.transaction), [C$1, T] = (0, import_react.useState)(), [x, O] = (0, import_react.useState)(), [M, q] = (0, import_react.useState)({
		value: 0n,
		isLoading: !1
	}), [U, V] = (0, import_react.useState)(!1), [z, X] = (0, import_react.useState)({}), [G$1, K] = (0, import_react.useState)(), Q = t?.standardSignAndSendTransaction?.account, Y = !!t?.standardSignAndSendTransaction?.signOnly, Z = !!t?.standardSignAndSendTransaction?.isSponsored, tt = Q?.imported ? o$1(A).find(((t) => t.address === Q.address)) : h(A), { solPrice: nt, isSolPriceLoading: at } = t$1({ enabled: v }), rt = (0, import_react.useMemo)((() => {
		if (!C$1) return;
		let t = C$1.spender, n = t$3(C$1.fee), e = t$3(M.value, 3, !0), a = C$1.instructions.filter(((t) => [
			"sol-transfer",
			"spl-transfer",
			"raydium-swap-base-input",
			"raydium-swap-base-output",
			"jupiter-swap-shared-accounts-route",
			"jupiter-swap-exact-out-route"
		].includes(t.type))), r = a.at(0);
		if (!r || a.length > 1) return {
			fee: n,
			spender: t,
			balance: e
		};
		if ("sol-transfer" === r.type) return {
			fee: n,
			spender: t,
			balance: e,
			total: t$3(r.value)
		};
		if ("spl-transfer" === r.type) return {
			fee: n,
			spender: t,
			balance: e,
			total: `${i({
				amount: r.value,
				decimals: r.token.decimals
			})} ${r.token.symbol}`
		};
		if ("raydium-swap-base-input" === r.type && r.tokenIn && r.tokenOut) return {
			fee: n,
			spender: t,
			balance: e,
			swap: `${`${i({
				amount: r.amountIn,
				decimals: r.tokenIn.decimals
			})} ${r.tokenIn.symbol}`} → ${`${i({
				amount: r.minimumAmountOut,
				decimals: r.tokenOut.decimals
			})} ${r.tokenOut.symbol}`}`
		};
		if ("raydium-swap-base-output" === r.type && r.tokenIn && r.tokenOut) return {
			fee: n,
			spender: t,
			balance: e,
			swap: `${`${i({
				amount: r.maxAmountIn,
				decimals: r.tokenIn.decimals
			})} ${r.tokenIn.symbol}`} → ${`${i({
				amount: r.amountOut,
				decimals: r.tokenOut.decimals
			})} ${r.tokenOut.symbol}`}`
		};
		if ("jupiter-swap-shared-accounts-route" === r.type && r.tokenIn && r.tokenOut) return {
			fee: n,
			spender: t,
			balance: e,
			swap: `${`${i({
				amount: r.inAmount,
				decimals: r.tokenIn.decimals
			})} ${r.tokenIn.symbol}`} → ${`${i({
				amount: r.quotedOutAmount,
				decimals: r.tokenOut.decimals
			})} ${r.tokenOut.symbol}`}`
		};
		if ("jupiter-swap-exact-out-route" === r.type && r.tokenIn && r.tokenOut) return {
			fee: n,
			spender: t,
			balance: e,
			swap: `${`${i({
				amount: r.quotedInAmount,
				decimals: r.tokenIn.decimals
			})} ${r.tokenIn.symbol}`} → ${`${i({
				amount: r.outAmount,
				decimals: r.tokenOut.decimals
			})} ${r.tokenOut.symbol}`}`
		};
		return {
			fee: n,
			spender: t,
			balance: e
		};
	}), [
		C$1,
		Q?.address,
		M
	]), ot = (0, import_react.useMemo)((() => {
		let t;
		if (!C$1 || !v || !nt || at) return;
		function n(...t) {
			return C(t.reduce(((t, n) => t + n), 0n), nt ?? 0);
		}
		Q?.address === C$1.spender && (t = n(C$1.fee));
		let e = n(M.value), a = C$1.instructions.filter(((t) => "sol-transfer" === t.type || "spl-transfer" === t.type)).at(0);
		return !a || C$1.instructions.length > 1 ? {
			fee: t,
			balance: e
		} : "sol-transfer" === a.type ? {
			fee: t,
			balance: e,
			total: n(a.value, Q?.address === C$1.spender ? C$1.fee : 0n)
		} : "spl-transfer" === a.type ? {
			fee: t,
			balance: e,
			total: `${i({
				amount: a.value,
				decimals: a.token.decimals
			})} ${a.token.symbol}`
		} : {
			fee: t,
			balance: e
		};
	}), [
		C$1,
		v,
		nt,
		at,
		Q?.address,
		M
	]);
	if ((0, import_react.useEffect)((() => {
		(async function() {
			if (S && y) try {
				O(void 0);
				T(await st({
					tx: S,
					solanaClient: I,
					privyClient: y,
					checkFunds: !Y && !Z
				}));
			} catch (t) {
				console.error("Failed to prepare transaction", t), O(t);
			}
		})();
	}), [
		S,
		I,
		y,
		Y
	]), (0, import_react.useEffect)((() => {
		(async function() {
			if (!Q) return;
			q({
				value: M.value,
				isLoading: !0
			});
			let { value: t } = await I.rpc.getBalance(Q.address, { commitment: "confirmed" }).send();
			q({
				value: t ?? 0n,
				isLoading: !1
			});
		})().catch(console.error);
	}), [C$1]), !S || !t?.standardSignAndSendTransaction || !Q) {
		let e = Error("Invalid transaction request");
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(h$1, {
			error: e,
			allowlistConfig: b$1.allowlistConfig,
			onRetry: () => {
				t?.standardSignAndSendTransaction?.onFailure(e), w({ shouldCallAuthOnSuccess: !1 });
			}
		});
	}
	let it = () => {
		if (!U) return z.signature || z.signedTransaction ? t?.standardSignAndSendTransaction?.onSuccess({
			signature: z.signature,
			signedTransaction: z.signedTransaction
		}) : t?.standardSignAndSendTransaction?.onFailure(G$1 ?? x ?? Error("User exited the modal before submitting the transaction")), w({ shouldCallAuthOnSuccess: !1 });
	};
	e.current = it;
	let ct = t.standardSignAndSendTransaction?.uiOptions?.transactionInfo?.contractInfo?.imgUrl ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)("img", {
		src: t.standardSignAndSendTransaction.uiOptions.transactionInfo.contractInfo.imgUrl,
		alt: t.standardSignAndSendTransaction.uiOptions.transactionInfo.contractInfo.imgAltText
	}) : null, lt = !!(t.funding && t.funding.supportedOptions.length > 0), dt = !C$1?.hasFunds && lt && !Z;
	if (z.signature || z.signedTransaction) {
		let e = C$1?.instructions.filter(((t) => "sol-transfer" === t.type || "spl-transfer" === t.type)), a = 1 === e?.length ? e?.at(0) : void 0;
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(et, {
			fees: z.fees ?? 0n,
			onClose: it,
			transactionInfo: t.standardSignAndSendTransaction?.uiOptions.transactionInfo,
			solPrice: nt,
			receiptHeader: t.standardSignAndSendTransaction?.uiOptions.successHeader,
			receiptDescription: t.standardSignAndSendTransaction?.uiOptions.successDescription,
			chain: I.chain,
			signOnly: Y,
			instruction: "sol-transfer" === a?.type ? {
				to: a.toAccount,
				amount: a.value
			} : {
				to: a?.toAccount || a?.toAta,
				total: rt?.total
			}
		});
	}
	return G$1 ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(oe, {
		transactionError: G$1,
		chainId: I.chain,
		onClose: it,
		chainType: "solana",
		onRetry: async () => {
			K(void 0);
			let { value: t } = await I.rpc.getLatestBlockhash().send();
			var n, e;
			j((n = S, e = t, pipe(getCompiledTransactionMessageDecoder().decode(u$1(n)), ((t) => decompileTransactionMessage(t)), ((t) => setTransactionMessageLifetimeUsingBlockhash(e, t)), ((t) => compileTransaction(t)), ((t) => new Uint8Array(getTransactionEncoder().encode(t))))));
		}
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(G, {
		img: ct,
		title: t.standardSignAndSendTransaction?.uiOptions?.transactionInfo?.title || "Confirm transaction",
		subtitle: t.standardSignAndSendTransaction?.uiOptions?.description || `${b$1.name} wants your permission to approve the following transaction.`,
		cta: dt ? "Add funds" : t.standardSignAndSendTransaction?.uiOptions?.buttonText || "Approve",
		instructions: C$1?.instructions ?? [],
		network: "solana:mainnet" == I.chain ? "Solana" : I.chain.replace("solana:", ""),
		blockExplorerUrl: I.blockExplorerUrl,
		total: v ? ot?.total : rt?.total,
		fee: v ? ot?.fee : rt?.fee,
		balance: v ? ot?.balance : rt?.balance,
		swap: rt?.swap,
		transactingWalletAddress: Q.address,
		disabled: !C$1?.hasFunds && !lt,
		isSubmitting: U,
		isPreparing: !C$1 || M.isLoading,
		isTokenPriceLoading: v && at,
		isMissingFunds: !C$1?.hasFunds,
		submitError: G$1 ?? void 0,
		isSponsored: !!t.standardSignAndSendTransaction?.isSponsored,
		parseError: x,
		onClick: dt ? async () => {
			if (!Q) return;
			if (!lt) throw Error("Funding wallet is not enabled");
			let n = "FundingMethodSelectionScreen";
			g$1({
				...t,
				funding: {
					...t.funding,
					methodScreen: n
				},
				solanaFundingData: t?.solanaFundingData
			}), h$2(n);
		} : async () => {
			try {
				if (V(!0), U || !Q || !k || !A || !tt) return;
				let n = await t.standardSignAndSendTransaction.onConfirm(S);
				if ("signature" in n) {
					let t = await async function({ solanaClient: t, signature: n }) {
						let e = getBase58Decoder().decode(n), a = await t.rpc.getTransaction(e, {
							maxSupportedTransactionVersion: 0,
							commitment: "confirmed",
							encoding: "base64"
						}).send().catch((() => null));
						return a ? { fee: a.meta?.fee ?? 0n } : null;
					}({
						solanaClient: I,
						signature: n.signature
					});
					X({
						...n,
						fees: t?.fee
					});
					return;
				}
				X(n);
			} catch (t) {
				console.warn({
					transaction: S,
					error: t
				}), K(t);
			} finally {
				V(!1);
			}
		},
		onClose: it
	});
} };
//#endregion
export { pt as StandardSignAndSendTransactionScreen, pt as default };

//# sourceMappingURL=StandardSignAndSendTransactionScreen-dXtJWsTq-DwrGL2mY.js.map