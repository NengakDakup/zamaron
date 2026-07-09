import { r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import { Wt as n$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/getErc20Balance-CiyFDFQT.mjs
var n = async ({ chain: n, address: s, appId: c, rpcConfig: i, erc20Address: o }) => {
	return {
		balance: await createPublicClient({
			chain: n,
			transport: http(n$1(n, i, c))
		}).readContract({
			address: o,
			abi: r,
			functionName: "balanceOf",
			args: [s]
		}).catch((() => 0n)),
		chain: n
	};
};
var r = [{
	constant: !0,
	inputs: [{
		name: "_owner",
		type: "address"
	}],
	name: "balanceOf",
	outputs: [{
		name: "balance",
		type: "uint256"
	}],
	payable: !1,
	stateMutability: "view",
	type: "function"
}];
//#endregion
export { n as t };

//# sourceMappingURL=getErc20Balance-CiyFDFQT-DVisiZZi.js.map