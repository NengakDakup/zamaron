import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { qt as p$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { U as e, bn as l$1, in as create } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/use-deposit-address-BG_UQGiY.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var n = create((() => null)), i = (r) => {
	null !== n.getState() && n.setState(r);
}, d = () => n.setState(null);
async function c(r) {
	let t = await r.fetchPrivyRoute(p$1, {});
	i({ config: {
		status: "ready",
		data: {
			currencies: t.currencies,
			chains: t.chains
		}
	} });
}
function l() {
	let t = n(), { closePrivyModal: e, privy: a } = l$1(), s = t?.params ?? null, d = t?.config ?? { status: "loading" }, l = (0, import_react.useCallback)(((r) => {
		i({ modalState: r });
	}), []), p = (0, import_react.useCallback)((async () => {
		if (s) {
			i({ config: { status: "loading" } });
			try {
				await c(a);
			} catch (r) {
				throw i({ config: {
					status: "error",
					error: r instanceof Error ? r : Error("Failed to load deposit config")
				} }), r;
			}
		}
	}), [s, a]), u = (0, import_react.useCallback)((() => {
		if (!t) return;
		let { modalState: r } = t;
		"complete" === r.step ? t.onComplete() : "failed" === r.step ? t.onError(Error("DEPOSIT_FAILED")) : "error" === r.step ? t.onError(Error(r.code)) : "refunded" === r.step ? t.onError(Error("DEPOSIT_REFUNDED")) : t.onError(Error("USER_EXITED")), e({ shouldCallAuthOnSuccess: !1 });
	}), [t, e]);
	return {
		modalState: t?.modalState ?? { step: "intro" },
		setModalState: l,
		config: d,
		retryConfig: p,
		params: s,
		close: u
	};
}
function p(r) {
	let { modalState: t, config: e, params: o, ...a } = l();
	if (function(r, t) {
		if (r.step !== t) throw Error("UNEXPECTED_STATE");
	}(t, r), !o || "ready" !== e.status) throw Error("UNEXPECTED_STATE");
	return {
		state: t,
		configData: e.data,
		params: o,
		...a
	};
}
var u = () => {
	let { openModal: r, privy: e$1 } = l$1();
	return (0, import_react.useMemo)((() => ({ createDepositAddress: async (t) => {
		let { resolve: o, reject: a, promise: l } = Promise.withResolvers();
		if (!e.getState().user) throw Error("User must be authenticated to create a deposit address");
		if (!t.destinationChain) throw Error("Invalid input: expected destinationChain");
		if (!t.destinationCurrency) throw Error("Invalid input: expected destinationCurrency");
		if (!t.destinationAddress) throw Error("Invalid input: expected destinationAddress");
		if (n.getState()) return a(Error("Existing deposit address flow in progress")), await l;
		n.setState({
			onComplete: () => {
				d(), o();
			},
			onError: (r) => {
				d(), a(r);
			},
			params: {
				destinationChain: t.destinationChain,
				destinationCurrency: t.destinationCurrency,
				destinationAddress: t.destinationAddress,
				refundAddress: t.refundAddress,
				slippageBps: t.slippageBps
			},
			config: { status: "loading" },
			modalState: { step: "intro" }
		}), r("DepositAddressScreen");
		try {
			await c(e$1);
		} catch (t) {
			i({
				config: {
					status: "error",
					error: t instanceof Error ? t : Error("Failed to load deposit config")
				},
				modalState: {
					step: "error",
					code: "ROUTE_UNAVAILABLE"
				}
			});
		}
		return await l;
	} })), [r, e$1]);
};
//#endregion
export { u as i, n, p as r, l as t };

//# sourceMappingURL=use-deposit-address-BG_UQGiY-AbsAOGuZ.js.map