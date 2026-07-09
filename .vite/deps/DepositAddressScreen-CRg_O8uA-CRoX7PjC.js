import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { F as d, Kt as d$1, wt as r$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, bn as l$1, d as P, dt as require_lib, ft as A } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { _ as autoUpdate, a as useDismiss, c as useHover, d as useRole, f as useTransitionStyles, h as shift, i as useClick, m as offset, o as useFloating, p as flip, r as safePolygon, s as useFocus, t as FloatingPortal, u as useInteractions } from "./floating-ui.react-D5rmpwYm.js";
import { n as n$1, r as p, t as l$2 } from "./use-deposit-address-BG_UQGiY-AbsAOGuZ.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as Check } from "./check-BXS_iFBq.js";
import { t as ChevronDown } from "./chevron-down-7cMLt7H8.js";
import { t as Hourglass } from "./hourglass-CVUE8Vsc.js";
import { t as Info } from "./info-GTRszjDY.js";
import { t as TriangleAlert } from "./triangle-alert-DTYmEcPH.js";
import { c as m } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$2 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as m$1 } from "./CopyableText-ChtfBWx4-Kw7_d72F.js";
import { n as require_browser, t as C } from "./QrCode-BxAVhbx2-DUPHewxl.js";
import { r as n$3 } from "./styles-DVyDvTdj-C6LXP8wH.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var QrCode = createLucideIcon("qr-code", [
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "3",
		rx: "1",
		key: "1tu5fj"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "16",
		y: "3",
		rx: "1",
		key: "1v8r4q"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "1x03jg"
	}],
	["path", {
		d: "M21 16h-3a2 2 0 0 0-2 2v3",
		key: "177gqh"
	}],
	["path", {
		d: "M21 21v.01",
		key: "ents32"
	}],
	["path", {
		d: "M12 7v3a2 2 0 0 1-2 2H7",
		key: "8crl2c"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M12 3h.01",
		key: "n36tog"
	}],
	["path", {
		d: "M12 16v.01",
		key: "133mhm"
	}],
	["path", {
		d: "M16 12h1",
		key: "1slzba"
	}],
	["path", {
		d: "M21 12v.01",
		key: "1lwtk9"
	}],
	["path", {
		d: "M12 21v-1",
		key: "1880an"
	}]
]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Undo2 = createLucideIcon("undo-2", [["path", {
	d: "M9 14 4 9l5-5",
	key: "102s5s"
}], ["path", {
	d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
	key: "f3b9sd"
}]]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/DepositAddressScreen-CRg_O8uA.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
require_browser();
var X = class extends import_react.Component {
	static getDerivedStateFromError() {
		return { hasError: !0 };
	}
	componentDidCatch(e, r) {
		this.props.onError(e);
	}
	componentDidUpdate(e) {
		e.resetKey !== this.props.resetKey && this.state.hasError && this.setState({ hasError: !1 });
	}
	render() {
		return this.state.hasError ? null : this.props.children;
	}
	constructor(...e) {
		super(...e), this.state = { hasError: !1 };
	}
};
function Y(e, r, t) {
	let o = Number(e);
	if (!Number.isFinite(o) || 0 === o) return `1 ${r} ≈ ${e} ${t}`;
	if (o >= .01) return `1 ${r} ≈ ${K(o)} ${t}`;
	return `${K(1 / o)} ${r} ≈ 1 ${t}`;
}
function K(e) {
	return e >= 1e3 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(e)) : e >= 100 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(e) : e >= 1 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(e) : new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(e);
}
function H(e, r) {
	let t = Number(e);
	if (!Number.isFinite(t) || 0 === t) return e;
	let o = null != r ? t / 10 ** r : t;
	return o >= 1e3 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(o) : o >= 1 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(o) : o >= 1e-4 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 }).format(o) : new Intl.NumberFormat("en-US", { maximumSignificantDigits: 4 }).format(o);
}
function G({ address: e, caip2: r, config: t }) {
	for (let o of t.currencies) {
		let t = o.chains.find(((t) => t.caip2 === r && t.address.toLowerCase() === e.toLowerCase()));
		if (t) return {
			symbol: o.symbol.toUpperCase(),
			decimals: t.decimals
		};
	}
	return {
		symbol: e,
		decimals: void 0
	};
}
function J(e, r) {
	return r[e]?.displayName ?? e;
}
function Z(e, r) {
	if (!e.chains[r.destinationChain]) return `Unsupported destination chain: "${r.destinationChain}". Check that the chain is in CAIP-2 format (e.g. "eip155:8453") and is supported for deposit addresses.`;
	let t = r.destinationCurrency.toLowerCase();
	return e.currencies.some(((e) => e.chains.some(((e) => e.caip2 === r.destinationChain && e.address.toLowerCase() === t)))) ? null : `Unsupported destination currency "${r.destinationCurrency}" on chain "${r.destinationChain}". Check that this token address is supported on the specified chain.`;
}
var ee = new Set([
	"ROUTE_UNAVAILABLE",
	"UNEXPECTED_STATE",
	"TIMEOUT_WAITING_FOR_NEXT_ORDER",
	"TIMEOUT_ORDER_COMPLETION",
	"DEPOSIT_FAILED",
	"DEPOSIT_REFUNDED",
	"USER_EXITED",
	"AMOUNT_TOO_LOW",
	"INSUFFICIENT_LIQUIDITY",
	"UNSUPPORTED_CHAIN",
	"UNSUPPORTED_CURRENCY",
	"UNSUPPORTED_ROUTE",
	"NO_SWAP_ROUTES_FOUND",
	"NO_INTERNAL_SWAP_ROUTES_FOUND",
	"NO_QUOTES",
	"SANCTIONED_WALLET_ADDRESS",
	"REFUND_WALLET_CREATION_FAILED",
	"DEPOSIT_ADDRESSES_NOT_ENABLED",
	"NOT_AUTHENTICATED"
]);
function re(e) {
	return ee.has(e);
}
function te(e) {
	return re(e) ? e : "UNKNOWN_ERROR";
}
function oe() {
	let { params: e, setModalState: r } = l$2(), { privy: t } = l$1(), o = function() {
		let { privy: e, refreshSessionAndUser: r } = l$1();
		return (0, import_react.useCallback)(((t, o) => o ? Promise.resolve({
			ok: !0,
			address: o
		}) : d.resolveRefundAddress({
			privy: e,
			caip2: t,
			onWalletCreated: r
		})), [e, r]);
	}(), [a, s] = (0, import_react.useState)(!1);
	return {
		fetchQuote: (0, import_react.useCallback)((async (n, i, a) => {
			if (e) {
				s(!0);
				try {
					let s = await o(n.caip2, e.refundAddress);
					if (!s.ok) return void r({
						step: "error",
						code: te(s.error)
					});
					r({
						step: "address",
						selectedCurrency: i,
						selectedChain: n,
						availableChains: a,
						quote: await t.fetchPrivyRoute(d$1, { body: {
							source_chain: n.caip2,
							source_currency: n.currencyAddress,
							destination_chain: e.destinationChain,
							destination_currency: e.destinationCurrency,
							destination_address: e.destinationAddress,
							refund_address: s.address,
							...null != e.slippageBps ? { slippage_bps: e.slippageBps } : {}
						} })
					});
				} catch (e) {
					let t = e instanceof Error ? e : Error(String(e)), o = "status" in t && "number" == typeof t.status ? t.status : void 0;
					r({
						step: "error",
						code: t instanceof r$1 && "feature_not_enabled" === t.code ? "DEPOSIT_ADDRESSES_NOT_ENABLED" : o && o >= 500 ? "UNKNOWN_ERROR" : te(t.message),
						message: t.message
					});
				} finally {
					s(!1);
				}
			}
		}), [
			e,
			t,
			o,
			r
		]),
		isFetching: a
	};
}
function ne(e, r) {
	switch (e.status) {
		case "completed": return r({
			step: "complete",
			order: e
		});
		case "refunded": return r({
			step: "refunded",
			order: e
		});
		case "failed": return r({
			step: "failed",
			order: e
		});
		case "executing": return r({
			step: "processing",
			order: e
		});
		default: return;
	}
}
var ie = gt(n$2)`
  #privy-content-footer-container {
    margin-top: 0;
  }
`, ae = gt.p`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: var(--privy-color-foreground-3);
  margin: 0.25rem 0 0;
`, se = gt.img`
  width: 2rem;
  height: 2rem;
  border-radius: var(--privy-border-radius-full);
  object-fit: cover;
  flex-shrink: 0;
`, le = gt.img`
  width: 2rem;
  height: 2rem;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
`, ce = gt.span`
  font-weight: 500;
`, de = gt.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground-3);
  margin-left: auto;
`;
gt.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  min-height: 2.25rem;
  border-radius: 6.25rem;
  border: none;
  background-color: var(--privy-color-background-2);

  input {
    flex: 1;
    border: none;
    outline: none;
    box-shadow: none;
    font-size: 0.875rem;
    line-height: 1.25rem;
    background: transparent;
    color: var(--privy-color-foreground);

    &:focus {
      outline: none;
      box-shadow: none;
    }

    &::placeholder {
      color: var(--privy-color-foreground-3);
    }
  }
`;
var ue = gt.button`
  && {
    position: relative;
    width: 100%;
    display: flex;
    gap: 0.75rem;
    align-items: center;
    padding: 0.625rem 0.75rem;
    min-height: 3.5rem;
    border: 1px solid
      ${(e) => e.$selected ? "var(--privy-color-icon-interactive)" : "var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md);
    background-color: ${(e) => e.$selected ? "var(--privy-color-info-bg)" : "transparent"};
    color: var(--privy-color-foreground);
    font-size: 0.875rem;
    line-height: 1.5rem;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      opacity: ${(e) => e.$selected ? 1 : .5};
      cursor: not-allowed;
    }

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`, me = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 3rem 0;
`, pe = gt.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0.5rem 0;
`, he = gt.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`, fe = gt.div`
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: ${(e) => "done" === e.$status ? "var(--privy-color-success-light, #DCFCE7)" : "var(--privy-color-background-2)"};
`, ge = gt.div`
  width: 2px;
  height: 1rem;
  background-color: var(--privy-color-background-2);
  margin-left: 0.6875rem;
`, ye = gt.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground);
`;
gt.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: var(--privy-border-radius-md);
  background-color: var(--privy-color-background-2);
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-foreground-3);
`;
var be = gt.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8125rem;
  line-height: 1.25rem;
`, ve = gt.span`
  color: var(--privy-color-foreground);
  font-weight: 400;
`, Ce = gt.span`
  color: var(--privy-color-foreground);
  font-weight: 500;
  text-align: right;
  max-width: 60%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`, we = gt(P)`
  && {
    margin-left: auto;
    height: 1.5rem;
    width: 1.5rem;
    border-width: 2px;
    flex-shrink: 0;
  }
`, Ee = ({ sourceAmount: r, sourceSymbol: t, sourceChainName: o, sourceDecimals: n, destinationAmount: i, destSymbol: a, destChainName: s, destDecimals: l, onClose: c }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ie, {
	icon: Check,
	iconVariant: "success",
	title: "Transfer complete",
	subtitle: i ? `Received ${H(r, n)} ${t} on ${o} and converted it to ${H(i, l)} ${a} on ${s}. Funds are available to use.` : `Your ${t} has been received and is now available in your wallet.`,
	showClose: !0,
	onClose: c,
	primaryCta: {
		label: "Done",
		onClick: c
	},
	watermark: !1
});
function ke() {
	let { state: r, configData: t, close: o } = p("complete"), { order: n } = r, { sourceSymbol: i, sourceChainName: a, sourceDecimals: l, destSymbol: c, destChainName: d, destDecimals: u } = (0, import_react.useMemo)((() => {
		let e = G({
			address: n.source_currency,
			caip2: n.source_chain,
			config: t
		}), r = G({
			address: n.destination_currency,
			caip2: n.destination_chain,
			config: t
		});
		return {
			sourceSymbol: e.symbol,
			sourceChainName: J(n.source_chain, t.chains),
			sourceDecimals: e.decimals,
			destSymbol: r.symbol,
			destChainName: J(n.destination_chain, t.chains),
			destDecimals: r.decimals
		};
	}), [n, t]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ee, {
		sourceAmount: n.source_amount,
		sourceSymbol: i,
		sourceChainName: a,
		sourceDecimals: l,
		destinationAmount: n.destination_amount,
		destSymbol: c,
		destChainName: d,
		destDecimals: u,
		onClose: o
	});
}
function _e() {
	let { modalState: r, setModalState: t, config: o, retryConfig: n, close: a } = l$2();
	if ("error" !== r.step) throw Error("UNEXPECTED_STATE");
	let { code: s } = r, { title: l, subtitle: c, detail: u, iconVariant: m } = ((e) => {
		switch (e) {
			case "AMOUNT_TOO_LOW": return {
				title: "Amount too low",
				subtitle: "The deposit amount is below the minimum for this route.",
				detail: "Try a larger amount or a different token.",
				iconVariant: "warning"
			};
			case "INSUFFICIENT_LIQUIDITY": return {
				title: "Insufficient liquidity",
				subtitle: "There isn't enough liquidity for this route right now.",
				detail: "Try a smaller amount or a different network.",
				iconVariant: "warning"
			};
			case "UNSUPPORTED_CHAIN": return {
				title: "Unsupported chain",
				subtitle: "Deposits from this chain type aren't supported yet. Try a different network.",
				iconVariant: "warning"
			};
			case "UNSUPPORTED_CURRENCY":
			case "UNSUPPORTED_ROUTE":
			case "ROUTE_UNAVAILABLE":
			case "NO_SWAP_ROUTES_FOUND":
			case "NO_INTERNAL_SWAP_ROUTES_FOUND":
			case "NO_QUOTES": return {
				title: "Route not available",
				subtitle: "This deposit route isn't supported right now. Try a different token or network.",
				iconVariant: "warning"
			};
			case "SANCTIONED_WALLET_ADDRESS": return {
				title: "Address restricted",
				subtitle: "This address cannot be used for deposits due to compliance restrictions.",
				iconVariant: "warning"
			};
			case "REFUND_WALLET_CREATION_FAILED": return {
				title: "Unable to set up refund address",
				subtitle: "We couldn't create a wallet to receive refunds on this chain. Please try again or select a different network.",
				iconVariant: "warning"
			};
			case "DEPOSIT_ADDRESSES_NOT_ENABLED": return {
				title: "Not enabled",
				subtitle: "Deposit addresses are not enabled for this app.",
				iconVariant: "warning"
			};
			case "NOT_AUTHENTICATED": return {
				title: "Not signed in",
				subtitle: "Please sign in to continue with your deposit.",
				iconVariant: "warning"
			};
			case "TIMEOUT_WAITING_FOR_NEXT_ORDER":
			case "TIMEOUT_ORDER_COMPLETION": return {
				title: "Taking longer than expected",
				subtitle: "Your funds are safe. The deposit is still being processed — check back later.",
				iconVariant: "subtle"
			};
			default: return {
				title: "Something went wrong",
				subtitle: "We couldn't complete your request. Please try again.",
				iconVariant: "subtle"
			};
		}
	})(s), [p, f] = (0, import_react.useState)(!1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ie, {
		icon: TriangleAlert,
		iconVariant: m,
		title: l,
		subtitle: u ? `${c} ${u}` : c,
		showClose: !0,
		onClose: a,
		primaryCta: {
			label: "Try again",
			onClick: async () => {
				if ("ready" !== o.status) {
					f(!0);
					try {
						await n(), t({ step: "token" });
					} catch {
						f(!1);
					}
				} else t({ step: "token" });
			},
			loading: p
		},
		watermark: !0
	});
}
function Te() {
	let { state: t, close: o } = p("failed"), { order: n } = t;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n$2, {
		icon: TriangleAlert,
		iconVariant: "error",
		title: "Transfer failed",
		subtitle: "Something went wrong processing your transfer.",
		showClose: !0,
		onClose: o,
		primaryCta: {
			label: "Done",
			onClick: o
		},
		secondaryCta: {
			label: "Learn about manual recovery",
			onClick: () => window.open("https://docs.privy.io", "_blank", "noopener,noreferrer")
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Ne, {
			href: n.tracking_url,
			target: "_blank",
			rel: "noopener noreferrer",
			children: ["Reference: ", n.provider_request_id]
		})
	});
}
var Ne = gt.a`
  text-align: center;
  font-size: 0.75rem;
  opacity: 0.7;
  text-decoration: underline;
  cursor: pointer;
  color: var(--privy-color-foreground-3);
`;
function Se() {
	let { close: r, setModalState: t, config: o, params: n } = l$2(), [s, l] = (0, import_react.useState)(!1);
	return (0, import_react.useEffect)((() => {
		if (s && n) {
			if ("ready" === o.status) {
				let e = Z(o.data, n);
				t(e ? {
					step: "error",
					code: "ROUTE_UNAVAILABLE",
					message: e
				} : { step: "token" });
			}
			"error" === o.status && t({
				step: "error",
				code: "ROUTE_UNAVAILABLE"
			});
		}
	}), [
		s,
		o,
		n,
		t
	]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ie, {
		icon: QrCode,
		iconVariant: "subtle",
		title: "Add funds",
		subtitle: "Top up your account by sending crypto from any wallet. Conversion and routing handled by Relay.",
		showClose: !0,
		onClose: r,
		primaryCta: {
			label: "Continue",
			onClick: () => {
				if ("ready" === o.status && n) {
					let e = Z(o.data, n);
					t(e ? {
						step: "error",
						code: "ROUTE_UNAVAILABLE",
						message: e
					} : { step: "token" });
				} else "error" === o.status ? t({
					step: "error",
					code: "ROUTE_UNAVAILABLE"
				}) : l(!0);
			},
			loading: s && "loading" === o.status,
			loadingText: null
		},
		watermark: !0
	});
}
function xe() {
	let { state: t, setModalState: o, close: a } = p("network"), [s, l] = (0, import_react.useState)(-1), { availableChains: c } = t, { confirm: p$1, isFetching: h } = function() {
		let e = n$1(), { params: r } = l$2(), { fetchQuote: t, isFetching: o } = oe();
		return {
			confirm: (0, import_react.useCallback)((async (o) => {
				if (!o || !r) return;
				let n = e?.modalState;
				n && "network" === n.step && await t(o, n.selectedCurrency, n.availableChains);
			}), [
				r,
				e,
				t
			]),
			isFetching: o
		};
	}();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n$2, {
		title: "Select network",
		eyebrow: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("span", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: "0.375rem"
			},
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("img", {
					src: t.selectedCurrency.logoURI,
					alt: "",
					style: {
						width: "1rem",
						height: "1rem",
						borderRadius: "50%"
					}
				}),
				"Send ",
				t.selectedCurrency.symbol
			]
		}),
		showBack: !0,
		onBack: () => o({ step: "token" }),
		showClose: !0,
		onClose: a,
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$3, {
			style: {
				marginTop: "1rem",
				height: "22rem"
			},
			$colorScheme: "light",
			children: c.map(((t, o) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ue, {
				$selected: s === o,
				disabled: h,
				onClick: () => {
					l(o), p$1(t);
				},
				children: [
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(le, {
						src: t.iconUrl,
						alt: t.displayName
					}),
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ce, { children: t.displayName }),
					h && o === s && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(we, {})
				]
			}, t.caip2)))
		})
	});
}
var Ue = ({ trackingUrl: t, onClose: o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
	icon: Hourglass,
	iconVariant: "subtle",
	title: "Transfer in progress",
	subtitle: "Your deposit was received and the transfer is now processing.",
	showClose: !0,
	onClose: o,
	secondaryCta: {
		label: "View on block explorer ↗",
		onClick: () => window.open(t, "_blank", "noopener,noreferrer")
	},
	watermark: !1,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(pe, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(he, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(fe, {
			$status: "done",
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Check, {
				size: 14,
				color: "var(--privy-color-icon-success)",
				strokeWidth: 2
			})
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ye, { children: "Deposit received" })] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ge, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(he, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(fe, {
			$status: "active",
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ie, {})
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ye, { children: "Bridging" })] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ge, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(he, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(fe, { $status: "pending" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ye, { children: "Funds arrived" })] })
	] })
});
var Ie = gt.span`
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--privy-color-foreground-3);
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
function Oe() {
	let { state: r, close: t } = p("processing");
	return function({ orderId: e, enabled: r }) {
		let { privy: t } = l$1(), { setModalState: o } = l$2();
		(0, import_react.useEffect)((() => {
			let r = new AbortController();
			return d.waitForCompletion({
				privy: t,
				orderId: e,
				signal: r.signal
			}).then(((e) => {
				r.signal.aborted || ("success" === e.status ? ne(e.order, o) : "timeout" === e.status && o({
					step: "error",
					code: "TIMEOUT_ORDER_COMPLETION"
				}));
			})), () => {
				r.abort();
			};
		}), [
			r,
			e,
			t,
			o
		]);
	}({
		orderId: r.order.id,
		enabled: !0
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ue, {
		trackingUrl: r.order.tracking_url,
		onClose: t
	});
}
function Ae() {
	let { state: r, close: t } = p("refunded"), { order: o } = r;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ie, {
		icon: Undo2,
		iconVariant: "subtle",
		title: "Transfer refunded",
		subtitle: "Your transfer was received, but the swap couldn't be completed. A refund has been started automatically.",
		showClose: !0,
		onClose: t,
		primaryCta: {
			label: "Done",
			onClick: t
		},
		secondaryCta: {
			label: "View transaction details",
			onClick: () => window.open(o.tracking_url, "_blank", "noopener,noreferrer")
		},
		watermark: !0
	});
}
function De() {
	let { close: t, setModalState: o, config: a } = l$2(), { confirm: s, currencies: l, isFetching: c } = function() {
		let { config: e, setModalState: r } = l$2(), { fetchQuote: t, isFetching: o } = oe(), i = "ready" === e.status ? e.data.currencies : [];
		return {
			confirm: (0, import_react.useCallback)((async (o) => {
				if ("ready" !== e.status || !o) return;
				let n = function(e, r) {
					return e.chains.map(((e) => {
						let t = r.chains[e.caip2];
						return t ? {
							caip2: e.caip2,
							displayName: t.displayName,
							iconUrl: t.iconUrl,
							vmType: t.vmType,
							currencyAddress: e.address,
							currencyDecimals: e.decimals
						} : null;
					})).filter(((e) => null !== e));
				}(o, e.data);
				if (1 !== n.length) r({
					step: "network",
					selectedCurrency: o,
					availableChains: n
				});
				else {
					let e = n[0];
					await t(e, o, n);
				}
			}), [
				e,
				t,
				r
			]),
			currencies: i,
			isFetching: o
		};
	}(), [u, m] = (0, import_react.useState)(-1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n$2, {
		title: "Select token",
		showBack: !0,
		onBack: () => o({ step: "intro" }),
		showClose: !0,
		onClose: t,
		watermark: !0,
		children: "error" === a.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(me, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ae, { children: "Failed to load tokens" }) }) : "loading" === a.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(me, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {}) }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$3, {
			style: {
				marginTop: "1rem",
				height: "22rem"
			},
			$colorScheme: "light",
			children: l.map(((t, o) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ue, {
				$selected: u === o,
				disabled: c,
				onClick: () => {
					m(o), s(t);
				},
				children: [
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(se, {
						src: t.logoURI,
						alt: t.symbol
					}),
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ce, { children: t.name }),
					c && o === u ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(we, {}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(de, { children: t.symbol })
				]
			}, t.symbol)))
		})
	});
}
function Re({ address: o, onClick: n }) {
	let [a, s] = (0, import_react.useState)(!1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: a ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Fe, {
		onClick: () => s(!1),
		style: { marginTop: "1.5rem" },
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
			url: o,
			size: 312,
			hideLogo: !0
		})
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Le, {
		title: "Click to copy address",
		onClick: n,
		style: { marginTop: "1.5rem" },
		children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)($e, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Pe, { children: "Deposit address" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(je, { children: o })] }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Me, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ze, {
			type: "button",
			onClick: (e) => {
				e.stopPropagation(), s(!0);
			},
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(QrCode, {
				size: 16,
				color: "var(--privy-color-icon-muted)"
			})
		}) })]
	}) });
}
var Fe = gt.div`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  overflow: hidden;
`, Le = gt.div`
  display: flex;
  border-radius: var(--privy-border-radius-md);
  background: var(--privy-color-background-clicked, #f1f2f9);
  padding: 1rem;
  cursor: pointer;
  gap: 0.5rem;
`, $e = gt.div`
  flex: 1;
  min-width: 0;
  text-align: left;
`, Pe = gt.div`
  font-size: 0.75rem;
  color: var(--privy-color-icon-muted);
  line-height: 1rem;
  margin-bottom: 0.25rem;
`, je = gt.div`
  word-break: break-all;
  font-size: 0.875rem;
  font-family: ui-monospace, monospace;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--privy-color-foreground);
`, Me = gt.div`
  width: 1.5rem;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  padding-top: 0.25rem;
`, ze = gt.button`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: none;
    background: transparent;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    border-radius: var(--privy-border-radius-xs);

    &:hover {
      background: var(--privy-color-background);
    }

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`;
function Ve({ quote: t, selectedCurrency: o, selectedChain: a, destinationSymbol: s }) {
	let [c, d] = (0, import_react.useState)(!1), u = o.symbol.toUpperCase(), m = a.displayName, p = (0, import_react.useRef)(null);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(Be, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(We, {
			onClick: (0, import_react.useCallback)((() => {
				let e = document.getElementById("privy-modal-content");
				e && (p.current && clearTimeout(p.current), e.style.transition = "none", p.current = setTimeout((() => {
					e.style.transition = "", p.current = null;
				}), 160)), d(((e) => !e));
			}), []),
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(qe, { children: [o.logoURI && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(se, {
					src: o.logoURI,
					alt: u,
					style: {
						width: "2rem",
						height: "2rem"
					}
				}), a.iconUrl && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
					src: a.iconUrl,
					alt: m
				})] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Xe, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ye, { children: "You send" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Ke, { children: [
					u,
					" on ",
					m
				] })] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(He, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(c ? ChevronUp : ChevronDown, { size: 16 }) })
			]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(er, {
			$expanded: c,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(rr, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Ge, { children: [
				t.indicative_rate && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(be, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ve, { children: "Conversion rate" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Ce, {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "0.25rem"
					},
					children: [Y(t.indicative_rate, u, s.toUpperCase()), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(tr, { content: "Estimated rate based on current market conditions. Final execution price may vary depending on transfer size and routing." })]
				})] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(be, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ve, { children: "Max slippage" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Ce, { children: [(t.slippage_bps / 100).toFixed(1), "%"] })] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(be, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ve, { children: "Refund address" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ce, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m$1, {
					value: t.refund_address,
					iconOnly: !0,
					iconSize: 11,
					children: A(t.refund_address, 4, 4)
				}) })] })
			] }) })
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Je, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(TriangleAlert, {
			size: 16,
			color: "var(--privy-color-icon-muted)",
			style: { flexShrink: 0 }
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Ze, { children: [
			"Only send ",
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("strong", { children: u }),
			" on ",
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("strong", { children: m }),
			". Other assets may be lost."
		] })] })
	] });
}
var Be = gt.div`
  border-radius: var(--privy-border-radius-md);
  border: 1px solid var(--privy-color-foreground-4);
  overflow: hidden;
`, We = gt.button`
  && {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--privy-color-foreground);
    outline: none;
    box-shadow: none;

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`, qe = gt.span`
  position: relative;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
`, Qe = gt(le)`
  && {
    position: absolute;
    top: -0.125rem;
    right: -0.25rem;
    width: 0.75rem;
    height: 0.75rem;
    box-sizing: content-box;
    border: 1.5px solid #fff;
    background-color: #fff;
  }
`, Xe = gt.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`, Ye = gt.span`
  font-size: 0.75rem;
  color: var(--privy-color-foreground-3);
  line-height: 1rem;
`, Ke = gt.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
`, He = gt.span`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-clicked, #f1f2f9);
  color: var(--privy-color-foreground-3);
`, Ge = gt.div`
  display: flex;
  flex-direction: column;
  padding: 0 1rem 0.75rem;

  & > * {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--privy-color-foreground-4);
  }

  & > *:last-child {
    border-bottom: none;
  }
`, Je = gt.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0.75rem 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--privy-border-radius-sm);
  background: #f8f9fc;
`, Ze = gt.span`
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-icon-muted);
  text-align: left;
`, er = gt.div`
  display: grid;
  grid-template-rows: ${({ $expanded: e }) => e ? "1fr" : "0fr"};
  transition: grid-template-rows 150ms ease-out;
`, rr = gt.div`
  overflow: hidden;
`;
function tr({ content: o }) {
	let [n, a] = (0, import_react.useState)(!1), { refs: s, floatingStyles: l, context: c } = useFloating({
		open: n,
		onOpenChange: a,
		placement: "top",
		whileElementsMounted: autoUpdate,
		middleware: [
			offset(6),
			flip(),
			shift({ padding: 8 })
		]
	}), { getReferenceProps: m, getFloatingProps: p } = useInteractions([
		useHover(c, {
			move: !1,
			handleClose: safePolygon()
		}),
		useFocus(c),
		useClick(c),
		useDismiss(c),
		useRole(c, { role: "tooltip" })
	]), { isMounted: h, styles: f } = useTransitionStyles(c, { duration: 150 });
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("button", {
		ref: s.setReference,
		type: "button",
		"aria-label": "More information about conversion rate",
		style: {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			padding: 0,
			border: "none",
			background: "none",
			color: "var(--privy-color-icon-muted)",
			cursor: "pointer"
		},
		...m(),
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Info, { size: 14 })
	}), h && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(FloatingPortal, {
		root: document.getElementById("privy-modal-content") ?? void 0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(or, {
			ref: s.setFloating,
			style: {
				...l,
				...f
			},
			...p(),
			children: o
		})
	})] });
}
var or = gt.div`
  max-width: 13rem;
  padding: 0.5rem 0.625rem;
  border-radius: var(--privy-border-radius-sm, 0.375rem);
  background: var(--privy-color-foreground);
  color: var(--privy-color-background);
  font-size: 0.6875rem;
  line-height: 1rem;
  font-weight: 400;
  text-align: left;
  z-index: 10;
`;
var nr = ({ quote: o, selectedCurrency: n, selectedChain: a, destinationSymbol: s, onBack: l, onClose: c }) => {
	let [d, u] = (0, import_react.useState)(!1), m$2 = n?.symbol?.toUpperCase() ?? "funds", h = a?.displayName ?? "", f = async () => {
		d || (await navigator.clipboard.writeText(o.deposit_address), u(!0), setTimeout((() => u(!1)), 2e3));
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(n$2, {
		title: `Send ${m$2}${h ? ` on ${h}` : ""}`,
		subtitle: "Send funds to the address below. Conversion and routing handled by Relay.",
		showBack: !0,
		onBack: l,
		showClose: !0,
		onClose: c,
		watermark: !1,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ve, {
				quote: o,
				selectedCurrency: n,
				selectedChain: a,
				destinationSymbol: s
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Re, {
				address: o.deposit_address,
				onClick: f
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
				style: {
					marginTop: "1rem",
					marginBottom: "0.5rem",
					...d ? {
						backgroundColor: "var(--privy-color-icon-success)",
						borderColor: "var(--privy-color-icon-success)"
					} : {}
				},
				onClick: f,
				children: d ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Copied ", /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Check, {
					size: 16,
					style: { marginLeft: "0.25rem" }
				})] }) : "Copy address"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ir, { children: "Routing and bridging are handled by Relay. Privy does not control execution timing, liquidity, or transaction outcomes." })
		]
	});
};
var ir = gt.p`
  && {
    margin: 0.5rem 0 0;
    font-size: 0.6875rem;
    line-height: 1.125rem;
    color: var(--privy-color-icon-muted);
    text-align: center;
  }
`;
function ar() {
	let { state: r, configData: t, setModalState: o, close: n, params: i } = p("address"), { quote: l, selectedCurrency: c, selectedChain: u, availableChains: p$2 } = r;
	return function({ depositAddressId: e, enabled: r, quoteCreatedAt: t }) {
		let { privy: o } = l$1(), { setModalState: n } = l$2();
		(0, import_react.useEffect)((() => {
			if (!e) return;
			let r = new AbortController();
			return d.waitForDeposit({
				privy: o,
				depositAddressId: e,
				quoteCreatedAt: t,
				signal: r.signal
			}).then(((e) => {
				r.signal.aborted || ("success" === e.status ? ne(e.order, n) : "timeout" === e.status && n({
					step: "error",
					code: "TIMEOUT_WAITING_FOR_NEXT_ORDER"
				}));
			})), () => {
				r.abort();
			};
		}), [
			r,
			e,
			o,
			t,
			n
		]);
	}({
		depositAddressId: l.id,
		enabled: !0,
		quoteCreatedAt: l.created_at
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(nr, {
		quote: l,
		selectedCurrency: c,
		selectedChain: u,
		destinationSymbol: (0, import_react.useMemo)((() => G({
			address: i.destinationCurrency,
			caip2: i.destinationChain,
			config: t
		}).symbol), [i, t]),
		onBack: () => o({
			step: "network",
			selectedCurrency: c,
			availableChains: p$2
		}),
		onClose: n
	});
}
function sr() {
	let { modalState: r, setModalState: t } = l$2();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(X, {
		onError: (e) => t({
			step: "error",
			code: "UNEXPECTED_STATE",
			message: e.message
		}),
		resetKey: r.step,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(lr, {})
	});
}
function lr() {
	let { modalState: r } = l$2();
	switch (r.step) {
		case "intro": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Se, {});
		case "token": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(De, {});
		case "network": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(xe, {});
		case "address": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ar, {});
		case "processing": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Oe, {});
		case "complete": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ke, {});
		case "refunded": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ae, {});
		case "failed": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Te, {});
		case "error": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(_e, {});
		default: return null;
	}
}
var cr = { component: () => {
	let { onUserCloseViaDialogOrKeybindRef: r } = g(), t = n$1(), { close: o, config: n } = l$2();
	return (0, import_react.useEffect)((() => {
		r.current = o;
	}), [r, o]), (0, import_react.useEffect)((() => {
		if ("ready" === n.status) {
			for (let e of n.data.currencies) new Image().src = e.logoURI;
			for (let e of Object.values(n.data.chains)) new Image().src = e.iconUrl;
		}
	}), [n]), t ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(sr, {}) : null;
} };
//#endregion
export { cr as default };

//# sourceMappingURL=DepositAddressScreen-CRg_O8uA-CRoX7PjC.js.map