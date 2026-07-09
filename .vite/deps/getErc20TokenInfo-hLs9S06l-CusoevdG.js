import { r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import { Wt as n$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/getErc20TokenInfo-hLs9S06l.mjs
var n = async ({ address: n, chain: s, rpcConfig: r, privyAppId: o }) => {
	try {
		let l = createPublicClient({
			chain: s,
			transport: http(n$1(s, r, o))
		}), [m, c] = await Promise.all([l.readContract({
			abi: i,
			address: n,
			functionName: "symbol"
		}), l.readContract({
			abi: i,
			address: n,
			functionName: "decimals"
		})]);
		return {
			decimals: c,
			symbol: m
		};
	} catch (t) {
		return console.log(t), null;
	}
};
var i = [{
	inputs: [],
	name: "decimals",
	outputs: [{
		internalType: "uint8",
		name: "",
		type: "uint8"
	}],
	stateMutability: "view",
	type: "function"
}, {
	inputs: [],
	name: "symbol",
	outputs: [{
		internalType: "string",
		name: "",
		type: "string"
	}],
	stateMutability: "view",
	type: "function"
}];
//#endregion
export { n as t };

//# sourceMappingURL=getErc20TokenInfo-hLs9S06l-CusoevdG.js.map