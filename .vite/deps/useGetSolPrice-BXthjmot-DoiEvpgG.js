import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { bn as l } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/useGetSolPrice-BXthjmot.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var t = ({ enabled: t = !0 } = {}) => {
	let { showFiatPrices: i, getUsdPriceForSol: c } = l(), [a, l$1] = (0, import_react.useState)(!0), [s, n] = (0, import_react.useState)(void 0), [d, f] = (0, import_react.useState)(void 0);
	return (0, import_react.useEffect)((() => {
		(async () => {
			if (i && t) try {
				l$1(!0);
				let r = await c();
				r ? f(r) : n(Error("Unable to fetch SOL price"));
			} catch (r) {
				n(r);
			} finally {
				l$1(!1);
			}
			else l$1(!1);
		})();
	}), []), {
		solPrice: d,
		isSolPriceLoading: a,
		solPriceError: s
	};
};
//#endregion
export { t };

//# sourceMappingURL=useGetSolPrice-BXthjmot-DoiEvpgG.js.map