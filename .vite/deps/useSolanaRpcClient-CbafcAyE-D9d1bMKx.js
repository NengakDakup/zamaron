import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { $t as r, Yt as i } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as d$1 } from "./PrivyPluginContext-DA-yS5vO-BvnWOsE_.js";
import { lt as getBase58Encoder, ut as getBase64Decoder, v as getTransactionDecoder } from "./use-sign-with-user-signer-GjpJ3jYV-9FoTax-C.js";
//#region node_modules/@privy-io/react-auth/dist/esm/useSolanaRpcClient-CbafcAyE.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var l = Symbol("default-solana-rpcs-plugin");
function u(n) {
	return new Uint8Array(getTransactionDecoder().decode(n).messageBytes);
}
async function f({ solanaClient: r, tx: e }) {
	let t = getBase64Decoder().decode(u(e)), { value: o } = await r.rpc.getFeeForMessage(t).send();
	return o ?? 0n;
}
async function p({ solanaClient: r, tx: e, replaceRecentBlockhash: t }) {
	let { value: o } = await r.rpc.simulateTransaction(getBase64Decoder().decode(e), {
		commitment: "confirmed",
		encoding: "base64",
		sigVerify: !1,
		replaceRecentBlockhash: t
	}).send();
	if ("BlockhashNotFound" === o.err && t) throw Error("Simulation failed: Blockhash not found");
	return "BlockhashNotFound" === o.err ? await p({
		solanaClient: r,
		tx: e,
		replaceRecentBlockhash: !0
	}) : {
		logs: o.logs ?? [],
		error: o.err,
		hasError: !!o.err,
		hasFunds: o.logs?.every(((r) => !/insufficient funds/gi.test(r) && !/insufficient lamports/gi.test(r))) ?? !0
	};
}
var m = (...r$1) => {
	if ("undefined" == typeof Buffer) throw new r("Buffer is not defined.", void 0, i.BUFFER_NOT_DEFINED);
	return Buffer.from(...r$1);
};
async function d({ rpcSubscriptions: r, signature: n, timeout: e }) {
	let t = new AbortController(), o = await r.signatureNotifications(n, { commitment: "confirmed" }).subscribe({ abortSignal: t.signal }), a = await Promise.race([new Promise(((r) => {
		setTimeout((() => {
			t.abort(), r(Error("Transaction confirmation timed out"));
		}), e);
	})), new Promise((async (r) => {
		for await (let n of o) {
			if (t.abort(), n.value.err) return r(Error("Transaction confirmation failed"));
			r(void 0);
		}
	}))]);
	if (a instanceof Error) throw a;
}
function h({ rpc: r, rpcSubscriptions: n, chain: t, blockExplorerUrl: o }) {
	return {
		rpc: r,
		rpcSubscriptions: n,
		chain: t,
		blockExplorerUrl: o,
		sendAndConfirmTransaction: function({ rpc: r, rpcSubscriptions: n }) {
			return async (t) => new Promise((async (o, a) => {
				try {
					let a = await r.sendTransaction(m(t).toString("base64"), {
						preflightCommitment: "confirmed",
						encoding: "base64"
					}).send();
					await d({
						rpcSubscriptions: n,
						signature: a,
						timeout: 1e4
					}), o({ signature: new Uint8Array(getBase58Encoder().encode(a)) });
				} catch (r) {
					a(r);
				}
			}));
		}({
			rpc: r,
			rpcSubscriptions: n
		})
	};
}
function b() {
	let r = le(), n = d$1(), e = (0, import_react.useMemo)((() => {
		let t = n(l)?.getDefaultRpcs({ appId: r.id });
		return Object.fromEntries([
			"solana:mainnet",
			"solana:devnet",
			"solana:testnet"
		].map(((n) => {
			let e = r.solanaRpcs[n] ?? t?.[n] ?? null;
			return [n, e ? h({
				chain: n,
				rpc: e.rpc,
				rpcSubscriptions: e.rpcSubscriptions,
				blockExplorerUrl: e.blockExplorerUrl ?? `https://explorer.solana.com?cluster=${n.replace("solana:", "")}`
			}) : null];
		})));
	}), [
		r.solanaRpcs,
		r.id,
		n
	]);
	return (0, import_react.useCallback)(((r) => {
		if (!e[r]) throw Error(`No RPC configuration found for chain ${r}`);
		return e[r];
	}), [e]);
}
//#endregion
export { p as a, m as i, d as n, u as o, f as r, b as t };

//# sourceMappingURL=useSolanaRpcClient-CbafcAyE-D9d1bMKx.js.map