import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { Dt as Z, Et as H } from "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t } from "./useGetSolPrice-BXthjmot-DoiEvpgG.js";
//#region node_modules/@privy-io/chains/dist/esm/ethereum/add-chain-to-default-chains.mjs
function n(n) {
	let t = n.filter(((o) => !Z.has(o.id)));
	return H.concat(t);
}
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/useGetTokenPrice-DqGxnhWh.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function c(c) {
	let { tokenPrice: a, isTokenPriceLoading: s, tokenPriceError: l$2 } = ((t) => {
		let { showFiatPrices: c, getUsdTokenPrice: a, chains: s } = l(), [l$1, P] = (0, import_react.useState)(!0), [d, k] = (0, import_react.useState)(void 0), [m, f] = (0, import_react.useState)(void 0);
		return (0, import_react.useEffect)((() => {
			t ||= 1;
			let r = n(s).find(((r) => r.id === Number(t)));
			(async () => {
				if (c) {
					if (!r) return P(!1), void k(Error(`Unable to fetch token price on chain id ${t}`));
					try {
						P(!0);
						let e = await a(r);
						e ? f(e) : k(Error(`Unable to fetch token price on chain id ${r.id}`));
					} catch (r) {
						k(r);
					} finally {
						P(!1);
					}
				} else P(!1);
			})();
		}), [t]), {
			tokenPrice: m,
			isTokenPriceLoading: l$1,
			tokenPriceError: d
		};
	})("solana" === c ? -1 : c), { solPrice: P, isSolPriceLoading: d, solPriceError: k } = t({ enabled: "solana" === c });
	return "solana" === c ? {
		tokenPrice: P,
		isTokenPriceLoading: d,
		tokenPriceError: k
	} : {
		tokenPrice: a,
		isTokenPriceLoading: s,
		tokenPriceError: l$2
	};
}
//#endregion
export { n, c as t };

//# sourceMappingURL=useGetTokenPrice-DqGxnhWh-CpNZYc9n.js.map