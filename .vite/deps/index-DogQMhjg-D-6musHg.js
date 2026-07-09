import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { E as q, f as U, u as P, x as j } from "./context-CwQoLGKR-k5GKgxbg.js";
import { bn as l$1, rn as ofetch } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import "./analytics-mkkvFRju-C8T6hf56.js";
//#region node_modules/@privy-io/react-auth/dist/esm/index-DogQMhjg.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var m = "moonpay";
function l(e) {
	return parseFloat(e);
}
function y(l, y = !1) {
	let [f, p] = (0, import_react.useState)(null), { createAnalyticsEvent: g$1 } = l$1(), { data: h, navigate: v, setModalData: A } = g(), F = h?.funding, w = (0, import_react.useRef)(0);
	return (0, import_react.useEffect)((() => {
		let t = setInterval((async () => {
			if (l) try {
				let [n] = await async function(t, n) {
					return ofetch(`${n ? P : U}/transactions/ext/${t}`, { query: { apiKey: n ? j : q } });
				}(l, y), a = "waitingAuthorization" === n.status && "credit_debit_card" === n.paymentMethod ? "pending" : n.status;
				if ([
					"failed",
					"completed",
					"awaitingAuthorization"
				].includes(a) && (g$1({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						status: a,
						provider: m,
						paymentMethod: n.paymentMethod,
						cardPaymentType: n.cardPaymentType,
						currency: n.currency?.code,
						baseCurrencyAmount: n.baseCurrencyAmount,
						quoteCurrencyAmount: n.quoteCurrencyAmount,
						feeAmount: n.feeAmount,
						extraFeeAmount: n.extraFeeAmount,
						networkFeeAmount: n.networkFeeAmount,
						isSandbox: y
					}
				}), clearInterval(t)), "failed" === a || "serviceFailure" === a) return A({
					funding: {
						...F,
						errorMessage: "Something went wrong adding funds from Moonpay. Please try again or use another method to fund your wallet."
					},
					solanaFundingData: h?.solanaFundingData
				}), void v("FundingMethodSelectionScreen");
				p(a);
			} catch (e) {
				404 !== e.response?.status && (w.current += 1), w.current >= 3 && (g$1({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						status: "serviceFailure",
						provider: m
					}
				}), clearInterval(t), A({
					funding: {
						...F,
						errorMessage: "Something went wrong adding funds from Moonpay. Please try again or use another method to fund your wallet."
					},
					solanaFundingData: h?.solanaFundingData
				}), v("FundingMethodSelectionScreen"));
			}
		}), 3e3);
		return () => clearInterval(t);
	}), [l, w]), f;
}
//#endregion
export { y as n, l as t };

//# sourceMappingURL=index-DogQMhjg-D-6musHg.js.map