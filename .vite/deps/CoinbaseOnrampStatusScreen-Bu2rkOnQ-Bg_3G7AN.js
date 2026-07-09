import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, bn as l, d as P, dt as require_lib, p as R } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { y as bt } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { c as m, l as u, r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as a$1 } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { t as t$1 } from "./analytics-mkkvFRju-C8T6hf56.js";
import { t as ForwardRef } from "./ArrowsRightLeftIcon-CLX_SLFl.js";
import { t as ForwardRef$1 } from "./CheckCircleIcon-DDZ_p4Vy.js";
//#region node_modules/@privy-io/react-auth/dist/esm/CoinbaseOnrampStatusScreen-Bu2rkOnQ.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var w = { component: () => {
	let { data: o, setModalData: i, navigate: c, navigateBack: m } = g(), { closePrivyModal: u$1, createAnalyticsEvent: p, client: g$1 } = l(), [f, j] = (0, import_react.useState)("pending-in-flow"), w = (0, import_react.useRef)(0), C = {
		...o?.funding,
		showAlternateFundingMethod: !0
	};
	C.usingDefaultFundingMethod && (C.usingDefaultFundingMethod = !1);
	let { partnerUserId: k, popup: x } = o?.coinbaseOnrampStatus ?? {};
	return (0, import_react.useEffect)((() => {
		if ("pending-in-flow" === f || "pending-after-flow" === f) {
			let e = setInterval((async () => {
				if (k) try {
					let { status: e } = await g$1.getCoinbaseOnRampStatus({ partnerUserId: k });
					if ("success" === e) return void j("success");
					if ("failure" === e) throw Error("There was an error completing Coinbase Onramp flow.");
					if (w.current >= 3) return i({
						funding: C,
						solanaFundingData: o?.solanaFundingData
					}), void c("FundingMethodSelectionScreen");
					x?.closed && (w.current = w.current + 1, j("pending-after-flow"));
				} catch (e) {
					console.error(e), j("error"), p({
						eventName: t$1,
						payload: {
							status: "failure",
							provider: "coinbase-onramp",
							error: e.message
						}
					}), i({
						funding: {
							...C,
							errorMessage: "Something went wrong adding funds. Please try again or use another method."
						},
						solanaFundingData: o?.solanaFundingData
					}), c("FundingMethodSelectionScreen");
				}
			}), 1500);
			return () => clearInterval(e);
		}
	}), [
		k,
		x,
		f
	]), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, {
			title: "Fund account",
			backFn: () => {
				i({
					funding: C,
					solanaFundingData: o?.solanaFundingData
				}), m();
			}
		}, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, {
			status: f,
			onClickCta: u$1
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
var b = ({ status: o, onClickCta: i }) => {
	let { title: n, body: a, cta: s } = (0, import_react.useMemo)((() => ((e) => {
		switch (e) {
			case "success": return {
				title: "You've funded your account!",
				body: "It may take a few minutes for the assets to appear.",
				cta: "Continue"
			};
			case "pending-after-flow": return {
				title: "In Progress",
				body: "Almost done. Retrieving transaction status from Coinbase",
				cta: ""
			};
			case "error":
			case "pending-in-flow": return {
				title: "In Progress",
				body: "Go back to Coinbase Onramp to finish funding your account.",
				cta: ""
			};
		}
	})(o)), [o]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(x, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, { isSucccess: "success" === o }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(a$1, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("h3", { children: n }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { children: a })] })] }), s && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
		onClick: i,
		children: s
	})] });
}, C = ({ isSucccess: r }) => {
	if (!r) {
		let r = "var(--privy-color-foreground-4)";
		/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)("div", {
			style: { position: "relative" },
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {
					color: r,
					style: { position: "absolute" }
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(R, { color: r }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(bt, { style: {
					position: "absolute",
					width: "2.8rem",
					height: "2.8rem",
					top: "1.2rem",
					left: "1.2rem"
				} })
			]
		});
	}
	let n = r ? ForwardRef$1 : () => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
		width: "3rem",
		height: "3rem",
		style: {
			backgroundColor: "var(--privy-color-foreground-4)",
			color: "var(--privy-color-background)",
			borderRadius: "100%",
			padding: "0.5rem",
			margin: "0.5rem"
		}
	}), a = r ? "var(--privy-color-success)" : "var(--privy-color-foreground-4)";
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)("div", {
		style: {
			borderColor: a,
			display: "flex",
			justifyContent: "center",
			alignItems: "center",
			borderRadius: "100%",
			borderWidth: 2,
			padding: "0.5rem",
			marginBottom: "0.5rem"
		},
		children: n && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
			width: "4rem",
			height: "4rem",
			color: a
		})
	});
}, k = gt.p`
  font-size: 1rem;
  color: var(--privy-color-foreground-3);
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`, x = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-left: 1.75rem;
  margin-right: 1.75rem;
  padding: 2rem 0;
`;
//#endregion
export { w as CoinbaseOnrampStatusScreen, w as default };

//# sourceMappingURL=CoinbaseOnrampStatusScreen-Bu2rkOnQ-Bg_3G7AN.js.map