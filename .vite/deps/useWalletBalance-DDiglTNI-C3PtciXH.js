import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import { Wt as n, bn as l } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/useWalletBalance-DDiglTNI.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function s({ rpcConfig: s, appId: l$1, address: m, chain: p }) {
	let { chains: d } = l(), [f, u] = (0, import_react.useState)(0n), [h, g] = (0, import_react.useState)(!1), b = (0, import_react.useMemo)((() => {
		let r = p || d[0];
		if (r) return createPublicClient({
			chain: p,
			transport: http(n(r, s, l$1))
		});
	}), [
		p,
		s,
		l$1
	]), j = (0, import_react.useCallback)((async () => {
		if (!m || !b) return;
		g(!0);
		let r = await b.getBalance({ address: m }).catch(console.error);
		return r ? (u(r), g(!1), r) : void 0;
	}), [
		b,
		m,
		u
	]);
	return (0, import_react.useEffect)((() => {
		j().catch(console.error);
	}), []), {
		balance: f,
		isLoading: h,
		reloadBalance: j
	};
}
//#endregion
export { s as t };

//# sourceMappingURL=useWalletBalance-DDiglTNI-C3PtciXH.js.map