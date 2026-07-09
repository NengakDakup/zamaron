import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le$1, I as r$2 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { D as Ml, Ht as yl, It as vl, J as Zl, a as Al, gt as kl } from "./index-D-3aiQ0j-1MTGw9An.js";
import { v as t$2 } from "./usePrivy-ZfpG8YvQ-Bcy20dls.js";
import "./esm-B3XjN45Q.js";
import { O as gt$1, dt as require_lib, ft as A } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import { t as Check } from "./check-BXS_iFBq.js";
import { t as CircleX } from "./circle-x-D70QcGJE.js";
import { t as Info } from "./info-GTRszjDY.js";
import { t as Lock } from "./lock-D6bz9TFF.js";
import { t as Smartphone } from "./smartphone-BaD54loI.js";
import { t as TriangleAlert } from "./triangle-alert-DTYmEcPH.js";
import { t as Wallet } from "./wallet-BdQIngpB.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import { t as m } from "./CopyableText-ChtfBWx4-Kw7_d72F.js";
import { t as w } from "./ConnectPhoneForm-DOpPLfRT-BIfuTDLJ.js";
import { n as p$1, r as y, t as c } from "./SelectSourceAsset-BSIZrvmo-B-sUaED8.js";
import { n as t$3, t as h } from "./GooglePay-DA-Ff7zK-C_fedqHL.js";
//#region node_modules/@privy-io/routes/dist/esm/stripe-onramp.mjs
var t$1 = {
	path: "/api/v1/onramp/stripe/create_link_auth_intent",
	method: "POST"
}, e$1 = {
	path: "/api/v1/onramp/stripe/exchange_tokens",
	method: "POST"
}, p = {
	path: "/api/v1/onramp/stripe/customer",
	method: "GET"
}, a = {
	path: "/api/v1/onramp/stripe/customer/wallets",
	method: "GET"
}, o = {
	path: "/api/v1/onramp/stripe/customer/payment_tokens",
	method: "GET"
}, s = {
	path: "/api/v1/onramp/stripe/create_onramp_session",
	method: "POST"
}, i = {
	path: "/api/v1/onramp/stripe/quote/:session_id",
	method: "POST"
}, r$1 = {
	path: "/api/v1/onramp/stripe/checkout/:session_id",
	method: "POST"
};
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Building = createLucideIcon("building", [
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M12 6h.01",
		key: "1vi96p"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M16 6h.01",
		key: "1x0f13"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M8 6h.01",
		key: "1dz90k"
	}],
	["path", {
		d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",
		key: "cabbwy"
	}],
	["rect", {
		x: "4",
		y: "2",
		width: "16",
		height: "20",
		rx: "2",
		key: "1uxh74"
	}]
]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calendar = createLucideIcon("calendar", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}]
]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CreditCard = createLucideIcon("credit-card", [["rect", {
	width: "20",
	height: "14",
	x: "2",
	y: "5",
	rx: "2",
	key: "ynyp8z"
}], ["line", {
	x1: "2",
	x2: "22",
	y1: "10",
	y2: "10",
	key: "1b3vmo"
}]]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Landmark = createLucideIcon("landmark", [
	["path", {
		d: "M10 18v-7",
		key: "wt116b"
	}],
	["path", {
		d: "M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",
		key: "1m329m"
	}],
	["path", {
		d: "M14 18v-7",
		key: "vav6t3"
	}],
	["path", {
		d: "M18 18v-7",
		key: "aexdmj"
	}],
	["path", {
		d: "M3 22h18",
		key: "8prr45"
	}],
	["path", {
		d: "M6 18v-7",
		key: "1ivflk"
	}]
]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Plus = createLucideIcon("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/FiatOnrampScreen-NobpZoyQ.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var [X, Q] = ((e, t = 750) => {
	let r;
	return [(...o) => {
		r && clearTimeout(r), r = setTimeout((() => {
			e(...o);
		}), t);
	}, () => {
		r && clearTimeout(r);
	}];
})((async (e, t) => {
	vl({ isLoading: !0 });
	try {
		let { getQuotes: r } = Al(), o = await r({
			source: {
				asset: t.source.selectedAsset.toUpperCase(),
				amount: e
			},
			destination: {
				asset: t.destination.asset.toUpperCase(),
				chain: t.destination.chain,
				address: t.destination.address
			},
			environment: t.environment
		}), a = o.quotes ?? [], l = o.provider_errors, c = yl(a, e);
		vl({
			localQuotes: a,
			localSelectedQuote: a[0] ?? null,
			isLoading: !1,
			quotesWarning: c,
			quotesErrors: l ?? null,
			destinationCurrencyIconUrl: o.destination_currency_icon_url ?? null,
			destinationNetworkIconUrl: o.destination_network_icon_url ?? null
		});
	} catch {
		vl({
			localQuotes: [],
			localSelectedQuote: null,
			quotesWarning: "provider_errors",
			quotesErrors: null
		});
	}
})), G = (e) => {
	vl({ amount: e });
	let { opts: t } = Al();
	X(e, t);
}, Z = () => {
	let { stripeSession: e, controller: t } = Al();
	e && (t.current?.abort(), e.onramp.destroy(), vl({ stripeSession: null }));
}, J = async () => {
	let { error: e, state: t, onFailure: r, onSuccess: o } = Al();
	Q(), Z();
	let n = ((e, t) => t ? {
		type: "failure",
		error: t
	} : "provider-success" === e.status ? {
		type: "success",
		value: { status: "confirmed" }
	} : "provider-confirming" === e.status ? {
		type: "success",
		value: { status: "submitted" }
	} : {
		type: "failure",
		error: Error("User exited flow")
	})(t, e);
	"success" === n.type ? await o(n.value) : r(n.error);
}, ee = async (e, { environment: t }) => (await e.fetchPrivyRoute(p, { query: { environment: t } })).data, te = () => {
	let e = Al().stripeSession;
	if (!e) throw Error("No active Stripe onramp session");
	return e;
}, re = () => {
	let { stripeSession: e, controller: t } = Al();
	return null !== e && !(t.current?.signal.aborted ?? 1);
}, oe = () => {
	let { controller: e } = Al();
	if (!e.current) throw Error("No active abort controller");
	return e.current.signal;
}, ne = (e, t, r) => {
	let { promise: o, reject: n } = Promise.withResolvers(), i = setTimeout((() => n(Error(`Timed out after ${t}ms`))), t);
	return r.addEventListener("abort", (() => clearTimeout(i)), { once: !0 }), Promise.race([e, o]);
}, ie = async (e, { environment: t }) => (await e.fetchPrivyRoute(o, { query: { environment: t } })).data, se = [
	"aptos",
	"avalanche",
	"base",
	"bitcoin",
	"ethereum",
	"optimism",
	"polygon",
	"solana",
	"stellar",
	"sui",
	"tempo",
	"worldchain",
	"xrpl"
];
var ae = (e) => {
	if (((e) => se.some(((t) => t === e)))(e)) return e;
	throw Error(`Unsupported Stripe onramp network: ${e}`);
}, le = async (e, t) => await e.fetchPrivyRoute(s, { body: {
	session_id: t.sessionId,
	environment: t.environment,
	session: t.session
} }), ce = (e) => {
	let t = de(e?.source_currency?.toLowerCase());
	return {
		currencySymbol: t,
		paymentMethodLabel: null,
		fee: e?.fee && t ? `${t}${e.fee}` : null,
		destinationAmount: ue(e?.destination_amount),
		destinationToken: e?.destination_currency?.toUpperCase() ?? null,
		destinationNetwork: me(e?.destination_network),
		sourceAmount: e?.source_total_amount ?? null,
		quoteExpiresAt: e?.quote_expiration ?? null
	};
};
var de = (e) => "usd" === e ? "$" : "eur" === e ? "€" : "gbp" === e ? "£" : null, ue = (e) => e ? e.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1") : null, me = (e) => e ? e.split(/[-_]/).map(((e) => `${e.slice(0, 1).toUpperCase()}${e.slice(1)}`)).join(" ") : null;
var pe = (e, t, r = "us", o) => {
	if ("eu" === r) return he(t, o);
	let n = (e) => t.includes(e), i = n("first_name") && n("last_name"), s = n("address_line_1") && n("address_city") && n("address_state") && n("address_postal_code"), a = n("dob"), l = n("id_number");
	return "l0" === e ? i ? s ? null : "collect-address" : "collect-name" : i ? a ? l ? s ? null : "collect-address" : "collect-ssn" : "collect-dob" : "collect-name";
}, he = (e, t) => {
	let r = (t) => e.includes(t);
	return r("first_name") && r("last_name") ? r("dob") ? r("nationalities") ? r("birth_city") && r("birth_country") ? r("address_line_1") ? r("identifiers") ? r("attestation") ? "verified" !== t ? "verify-documents" : null : "eu-attestation" : "collect-identifiers" : "collect-address" : "collect-birth-location" : "collect-nationality" : "collect-dob" : "collect-name";
}, ye = (e) => {
	let t = fe(e);
	if ("crypto_onramp_missing_minimum_identity_verification" === t) return "l0";
	if ("crypto_onramp_missing_identity_verification" === t) return "l1";
	if ("crypto_onramp_missing_document_verification" === t) return "l2";
	let r = ve(e);
	return r.includes("crypto_onramp_missing_minimum_identity_verification") ? "l0" : r.includes("crypto_onramp_missing_identity_verification") ? "l1" : r.includes("crypto_onramp_missing_document_verification") ? "l2" : r.toLowerCase().includes("minimum identity verification") ? "l0" : r.toLowerCase().includes("identity verification") ? "l1" : r.toLowerCase().includes("document verification") ? "l2" : null;
};
var fe = (e) => {
	if (!e || "object" != typeof e) return null;
	if ("code" in e && "string" == typeof e.code) return e.code;
	if ("error" in e) {
		let t = e.error;
		if (t && "object" == typeof t && "code" in t && "string" == typeof t.code) return t.code;
	}
	return null;
}, ve = (e) => {
	if (!e) return "";
	let t = [];
	if (e instanceof Error ? t.push(e.name, e.message) : t.push(String(e)), "object" == typeof e && ("code" in e && t.push(String(e.code)), "type" in e && t.push(String(e.type)), "error" in e)) {
		let r = e.error;
		"object" == typeof r && r && "message" in r && t.push(String(r.message)), "object" == typeof r && r && "code" in r && t.push(String(r.code));
	}
	return t.join(" ");
};
var ge = (e, t) => {
	let r = e.find(((e) => e.id === t));
	if (!r?.card) return null;
	let o = r.card.brand ? `${r.card.brand.charAt(0).toUpperCase()}${r.card.brand.slice(1)}` : "Card";
	return r.card.last4 ? `${o} •••• ${r.card.last4}` : o;
}, we = (e) => {
	let t = e instanceof Error ? e : Error(String(e));
	console.error("[FiatOnramp:Stripe]", t), vl({
		state: { status: "provider-error" },
		error: t,
		isLoading: !1
	});
}, Ce = async ({ paymentToken: e, loader: t }) => {
	let r = te();
	try {
		let o, s, { opts: a, amount: l } = Al(), { config: c, cryptoCustomerId: d } = r.context;
		if (!d) throw Error("Missing cryptoCustomerId");
		"inline" === t ? vl({
			stripeSession: {
				...r,
				context: {
					...r.context,
					paymentToken: e
				}
			},
			isLoading: !0
		}) : "screen" === t && vl({
			stripeSession: {
				...r,
				context: {
					...r.context,
					paymentToken: e
				}
			},
			state: {
				status: "stripe-flow",
				step: "checkout"
			},
			isLoading: !1
		});
		let u = {
			crypto_customer_id: d,
			payment_token: e,
			source_amount: l || "0",
			source_currency: a.source.selectedAsset.toUpperCase(),
			destination_currency: a.destination.asset.toUpperCase(),
			destination_network: c.network,
			wallet_address: a.destination.address
		};
		try {
			let e = await le(r.privy, {
				sessionId: c.sessionId,
				environment: c.environment,
				session: u
			});
			o = e.id, s = e.transaction_details;
		} catch (e) {
			let t = ye(e);
			if (!t) throw e;
			if (!re()) return;
			let i = await ee(r.privy, { environment: c.environment });
			if (!re()) return;
			let a = "active" === i.status ? i.provided_fields : [];
			if ("l2" !== t) {
				let e = te(), r = pe(t, a);
				if (!r) throw Error(`Unexpected: all fields already provided for KYC tier '${t}'`);
				vl({
					stripeSession: {
						...e,
						context: {
							...e.context,
							kycTier: t,
							kycProvidedFields: a
						}
					},
					state: {
						status: "stripe-flow",
						step: r
					},
					isLoading: !1
				});
				return;
			}
			if (vl({
				state: {
					status: "stripe-flow",
					step: "kyc"
				},
				isLoading: !1
			}), await r.onramp.verifyDocuments(), !re()) return;
			let l = await le(r.privy, {
				sessionId: c.sessionId,
				environment: c.environment,
				session: u
			});
			o = l.id, s = l.transaction_details;
		}
		if (!re()) return;
		let m = te().context.paymentMethodLabel ?? null;
		if (!m) try {
			m = ge(await ie(r.privy, { environment: c.environment }), e);
		} catch {}
		let p = {
			...ce(s),
			paymentMethodLabel: m
		}, h = te();
		vl({
			stripeSession: {
				...h,
				context: {
					...h.context,
					stripeSessionId: o,
					checkoutDetails: p
				}
			},
			stripeConfirmCheckoutDetails: p,
			state: {
				status: "stripe-flow",
				step: "confirm-checkout"
			},
			isLoading: !1
		});
	} catch (e) {
		we(e);
	}
}, be = async (e) => {
	let t = te();
	try {
		let { opts: r } = Al(), o = t.context.config.network, s = await (async (e, { environment: t }) => (await e.fetchPrivyRoute(a, { query: { environment: t } })).data)(t.privy, { environment: t.context.config.environment });
		if (!re()) return;
		if (!s.some(((e) => e.wallet_address === r.destination.address && e.network === o))) {
			try {
				await t.onramp.registerWalletAddress(r.destination.address, ae(o));
			} catch (e) {
				console.warn("[FiatOnramp:Stripe] registerWalletAddress failed:", e);
			}
			if (!re()) return;
		}
		if (!e?.skipTokenCheck) {
			let e = [];
			try {
				e = await ie(t.privy, { environment: t.context.config.environment });
			} catch {}
			if (!re()) return;
			if (e.length > 0) {
				let t = /* @__PURE__ */ new Set(), r = e.filter(((e) => {
					let r = `${e.type}:${e.card?.brand ?? ""}:${e.card?.last4 ?? ""}`;
					return !t.has(r) && (t.add(r), !0);
				})), o = te();
				vl({
					stripeSession: {
						...o,
						context: {
							...o.context,
							savedPaymentTokens: r
						}
					},
					state: {
						status: "stripe-flow",
						step: "select-payment"
					},
					isLoading: !1
				});
				return;
			}
		}
		vl({
			stripeElement: null,
			state: {
				status: "stripe-flow",
				step: "payment"
			},
			isLoading: !1
		});
		let a$1 = await ne(t.onramp.collectPaymentMethod({
			payment_method_types: ["card", "us_bank_account"],
			wallets: {
				applePay: "auto",
				googlePay: "auto"
			}
		}, ((e) => {
			if (re()) {
				if (!e.cryptoPaymentToken) return void we(Error("Payment method selection was cancelled"));
				Ce({
					paymentToken: e.cryptoPaymentToken,
					loader: "screen"
				});
			}
		})), 3e4, oe());
		re() && a$1 && vl({ stripeElement: a$1 });
	} catch (e) {
		we(e);
	}
}, ke = async () => {
	let e, t = kl();
	if (!t) return;
	let r = t.provider;
	if ("stripe" === r || "stripe-sandbox" === r) {
		vl({ isLoading: !0 });
		let { opts: e, amount: o, getProviderUrl: s, email: a, phone: l } = Al();
		try {
			let d = _e(await s({
				source: {
					asset: e.source.selectedAsset.toUpperCase(),
					amount: o || "0"
				},
				destination: {
					asset: e.destination.asset.toUpperCase(),
					chain: e.destination.chain,
					address: e.destination.address
				},
				provider: t.provider,
				sub_provider: t.sub_provider ?? void 0,
				payment_method: t.payment_method
			})), u = "stripe" === r ? "production" : "sandbox";
			await (async (e, t) => {
				let r;
				Z();
				try {
					({loadCryptoOnrampAndInitialize: r} = await import("./react-auth-C5AffQKc.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)));
				} catch {
					throw Error("@stripe/crypto is required for Stripe onramp but could not be loaded. Ensure the package is installed.");
				}
				let { controller: o } = Al();
				o.current = new AbortController();
				let s = await ne(Promise.resolve(r(t.publishableKey, { theme: "stripe" })), 15e3, o.current.signal);
				if (!s) throw Error("Stripe crypto SDK unavailable");
				let a = crypto.randomUUID();
				vl({ stripeSession: {
					id: a,
					onramp: s,
					privy: e,
					context: {
						sessionId: a,
						config: t
					}
				} });
			})(Al().privy, {
				publishableKey: d.publishable_key,
				network: d.network,
				sessionId: d.session_id,
				userEmail: a ?? "",
				userPhone: l,
				environment: u
			});
			let m = te();
			if (!m) return;
			let p = await ee(m.privy, { environment: u });
			if (!re()) return;
			if ("active" === p.status) {
				let e = te();
				vl({ stripeSession: {
					...e,
					context: {
						...e.context,
						cryptoCustomerId: p.crypto_customer_id
					}
				} }), await be();
			} else vl({
				state: {
					status: "stripe-flow",
					step: "choose-email"
				},
				isLoading: !1
			});
		} catch (e) {
			console.error("[FiatOnramp:Stripe] Init failed:", e), vl({
				state: { status: "provider-error" },
				isLoading: !1,
				error: Error("Something went wrong setting up checkout. Please try again.")
			});
		}
		return;
	}
	let o = t$2();
	if (!o) return void vl({
		state: { status: "provider-error" },
		error: Error("Unable to open payment window")
	});
	vl({ isLoading: !0 });
	let { opts: s, amount: l, getProviderUrl: c, getStatus: m, controller: p } = Al(), h = () => {
		try {
			o.closed || o.close();
		} catch {}
	};
	p.current = new AbortController();
	try {
		let r = await c({
			source: {
				asset: s.source.selectedAsset.toUpperCase(),
				amount: l || "0"
			},
			destination: {
				asset: s.destination.asset.toUpperCase(),
				chain: s.destination.chain,
				address: s.destination.address
			},
			provider: t.provider,
			sub_provider: t.sub_provider ?? void 0,
			payment_method: t.payment_method,
			redirect_url: window.location.origin
		});
		if ("url" !== r.type) throw Error("Expected URL response for popup-based provider");
		o.location.href = r.url, e = r.session_id;
	} catch (e) {
		h(), vl({
			state: { status: "provider-error" },
			isLoading: !1,
			error: Error("Unable to start payment session")
		});
		return;
	}
	vl({ isLoading: !1 }), vl({ state: { status: "provider-confirming" } });
	let y = await r$2({
		operation: () => m({
			session_id: e,
			provider: t.provider
		}),
		until: (e) => "completed" === e.status || "failed" === e.status || "cancelled" === e.status,
		delay: 0,
		interval: 2e3,
		attempts: 60,
		signal: p.current.signal
	});
	if ("aborted" !== y.status) {
		if ("max_attempts" === y.status) return h(), y.error ? (console.error(y.error), void vl({
			state: { status: "select-amount" },
			isLoading: !1,
			error: Error("Unable to check payment status. Please try again.")
		})) : void vl({
			state: { status: "provider-error" },
			error: Error("Could not confirm payment status yet.")
		});
		"completed" === y.result?.status ? (h(), vl({ state: { status: "provider-success" } })) : (h(), vl({
			state: { status: "provider-error" },
			error: Error(`Transaction ${y.result?.status ?? "failed"}`)
		}));
	}
};
var _e = (e) => {
	if (e && "object" == typeof e && "publishable_key" in e && "network" in e && "session_id" in e) return e;
	throw Error("Unexpected response shape from provider_session_url for Stripe");
};
var xe = () => {
	let e = Zl();
	e && e.length > 0 && vl({ state: {
		status: "select-payment-method",
		quotes: e
	} });
}, Ee = () => {
	vl({ state: { status: "select-source-asset" } });
}, Se = () => {
	vl({
		error: null,
		state: { status: "select-amount" }
	});
}, Ae = (e) => {
	vl({
		localSelectedQuote: e,
		state: { status: "select-amount" }
	});
}, Pe = (e) => {
	let { opts: t, amount: r } = Al(), o = {
		...t,
		source: {
			...t.source,
			selectedAsset: e
		}
	};
	vl({
		opts: o,
		state: { status: "select-amount" }
	}), X(r, o);
}, Le = ({ element: t }) => {
	let r = (0, import_react.useRef)(null);
	return (0, import_react.useEffect)((() => (r.current && t && r.current.replaceChildren(t), () => {
		r.current && r.current.replaceChildren();
	})), [t]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
		ref: r,
		style: { minHeight: 480 }
	});
}, Ie = async (e, t) => (await e.fetchPrivyRoute(r$1, { params: { session_id: t } })).client_secret, Te = async (e, t) => {
	let r = await e.fetchPrivyRoute(i, { params: { session_id: t } });
	return {
		quoteExpiresAt: r.quote_expiration,
		sourceTotalAmount: r.source_total_amount,
		fee: r.fee,
		destinationAmount: r.destination_amount
	};
}, Ne = (e) => {
	if (!e || "object" != typeof e) return null;
	return e.transaction_details?.last_error ?? null;
}, $e = (e) => {
	re() && vl({ state: {
		status: "stripe-flow",
		step: e
	} });
};
var je = new Set([
	"transaction_limit_reached",
	"location_not_supported",
	"transaction_failed"
]);
var De = async () => {
	let e = te();
	try {
		let { stripeSessionId: t } = e.context;
		if (!t) throw Error("Missing stripeSessionId");
		vl({ isLoading: !0 });
		for (let r = 0; r < 3; r++) {
			if (!re()) return;
			let r = null, o = await ne(e.onramp.performCheckout(t, (async (t) => {
				try {
					return await Ie(e.privy, t);
				} catch (t) {
					return r = t, "";
				}
			})), 6e4, oe());
			if (r) throw r;
			if (o.successful) {
				if (!re()) return;
				vl({
					state: { status: "provider-success" },
					isLoading: !1
				});
				return;
			}
			let s = Ne(o);
			if (!s || je.has(s)) throw Error(`Checkout failed: ${s ?? "unknown error"}`);
			if (!re()) return;
			if ("charged_with_expired_quote" === s) await Te(e.privy, t);
			else if ("quote_rate_drifted" === s) {
				let { opts: r, amount: o } = Al(), { config: s, cryptoCustomerId: a, paymentToken: l } = e.context;
				if (!a || !l) throw Error("Cannot recreate session: missing customer or payment token");
				t = (await le(e.privy, {
					sessionId: s.sessionId,
					environment: s.environment,
					session: {
						crypto_customer_id: a,
						payment_token: l,
						source_amount: o || "0",
						source_currency: r.source.selectedAsset.toUpperCase(),
						destination_currency: r.destination.asset.toUpperCase(),
						destination_network: s.network,
						wallet_address: r.destination.address
					}
				})).id;
				let c = te();
				vl({ stripeSession: {
					...c,
					context: {
						...c.context,
						stripeSessionId: t
					}
				} });
			} else {
				if ("missing_kyc" === s) {
					let t = await ee(e.privy, { environment: e.context.config.environment });
					if (!re()) return;
					let r = "active" === t.status ? t.provided_fields : [], o = pe("l0", r);
					if (!o) throw Error("Checkout failed: missing_kyc but all fields already provided");
					let i = te();
					vl({
						stripeSession: {
							...i,
							context: {
								...i.context,
								kycTier: "l0",
								kycProvidedFields: r
							}
						},
						state: {
							status: "stripe-flow",
							step: o
						}
					});
					return;
				}
				if ("missing_document_verification" === s) $e("kyc"), await e.onramp.verifyDocuments();
				else {
					if ("missing_consumer_wallet" !== s) throw Error(`Checkout failed: ${s}`);
					{
						let { opts: t } = Al();
						await e.onramp.registerWalletAddress(t.destination.address, ae(e.context.config.network));
					}
				}
			}
		}
		throw Error("Checkout failed after maximum retry attempts");
	} catch (e) {
		we(e);
	}
}, Me = async (e, { email: t, environment: r }) => (await e.fetchPrivyRoute(t$1, { body: {
	email: t,
	environment: r
} })).data, qe = async (e, t) => {
	let r = te();
	try {
		if (await (async (e, { authIntentId: t, cryptoCustomerId: r, environment: o }) => {
			await e.fetchPrivyRoute(e$1, { body: {
				auth_intent_id: t,
				crypto_customer_id: r,
				environment: o
			} });
		})(r.privy, {
			authIntentId: t,
			cryptoCustomerId: e,
			environment: r.context.config.environment
		}), !re()) return;
		((e) => {
			let t = te();
			vl({ stripeSession: {
				...t,
				context: {
					...t.context,
					...e
				}
			} });
		})({ cryptoCustomerId: e });
		let o = await ee(r.privy, { environment: r.context.config.environment });
		if (!re()) return;
		if ("active" !== o.status) throw Error("Session unexpectedly inactive after authentication");
		o.verifications.some(((e) => "verified" === e.status)) ? await be() : $e("collect-name");
	} catch (e) {
		we(e);
	}
}, ze = async (e) => {
	let t = te();
	try {
		vl({ isLoading: !0 });
		let r = await Me(t.privy, {
			email: e,
			environment: t.context.config.environment
		});
		if (!re()) return;
		if (vl({ isLoading: !1 }), "no_account" === r.status) vl({
			stripeSession: {
				...t,
				context: {
					...t.context,
					pendingEmail: e
				}
			},
			state: {
				status: "stripe-flow",
				step: "create-link-account"
			},
			email: e
		});
		else {
			vl({
				stripeSession: {
					...t,
					context: {
						...t.context,
						authIntentId: r.id,
						pendingEmail: e
					}
				},
				state: {
					status: "stripe-flow",
					step: "authenticating"
				},
				email: e
			});
			let o = await ne(t.onramp.authenticate(r.id, ((e) => {
				re() && ("success" === e.result && e.crypto_customer_id ? qe(e.crypto_customer_id, r.id) : we(Error(`Link authentication ${e.result}`)));
			})), 3e4, oe());
			re() && o && vl({ stripeElement: o });
		}
	} catch (e) {
		we(e);
	}
}, Ue = async () => {
	let e = te();
	try {
		let { kycName: t, kycDob: r, kycSsn: o, kycAddress: i, kycTier: s, config: a } = e.context, l = {
			...t ? {
				given_name: t.firstName,
				surname: t.lastName
			} : {},
			...r ? { date_of_birth: {
				day: r.day,
				month: r.month,
				year: r.year
			} } : {},
			...o ? { id_number: {
				type: "us_ssn",
				value: o
			} } : {},
			...i ? { address: {
				line1: i.addressLine1,
				city: i.city,
				state: i.state,
				postal_code: i.postalCode,
				country: i.country
			} } : {}
		};
		if ($e("kyc"), await e.onramp.submitKycInfo(l), o) {
			let e = te();
			vl({ stripeSession: {
				...e,
				context: {
					...e.context,
					kycSsn: void 0
				}
			} });
		}
		if (!re()) return;
		let c = s ?? "l0", u = await r$2({
			operation: () => ee(e.privy, { environment: a.environment }),
			until: (e) => {
				if ("active" !== e.status) return !1;
				if (e.kyc_tiers?.length) {
					let t = e.kyc_tiers.find(((e) => e.tier === c));
					if (t) return "verified" === t.verification_status;
				}
				return e.verifications.some(((e) => "verified" === e.status));
			},
			delay: 0,
			interval: 2e3,
			attempts: Math.ceil(30),
			signal: oe()
		});
		if (!re() || "aborted" === u.status) return;
		if ("max_attempts" === u.status) throw Error("KYC verification timed out");
		if ("l2" === s && ($e("kyc"), await e.onramp.verifyDocuments(), !re())) return;
		await be();
	} catch (e) {
		we(e);
	}
}, Fe = async (e) => {
	let t = te(), r = t.context;
	vl({ stripeSession: {
		...t,
		context: {
			...r,
			kycAddress: e,
			kycProvidedFields: [
				...r.kycProvidedFields ?? [],
				"address_line_1",
				"address_city",
				"address_state",
				"address_postal_code"
			]
		}
	} }), await Ue();
}, Re = ({ day: e, month: t, year: r }) => {
	let o = te(), i = o.context, s = i.kycTier ?? "l1", a = [...i.kycProvidedFields ?? [], "dob"], l = pe(s, a);
	vl({
		stripeSession: {
			...o,
			context: {
				...i,
				kycDob: {
					day: e,
					month: t,
					year: r
				},
				kycProvidedFields: a
			}
		},
		...l ? { state: {
			status: "stripe-flow",
			step: l
		} } : {}
	}), l || Ue();
}, Be = ({ firstName: e, lastName: t }) => {
	let r = te(), o = r.context, i = o.kycTier ?? "l0", s = [
		...o.kycProvidedFields ?? [],
		"first_name",
		"last_name"
	], a = pe(i, s);
	vl({
		stripeSession: {
			...r,
			context: {
				...o,
				kycName: {
					firstName: e,
					lastName: t
				},
				kycProvidedFields: s
			}
		},
		...a ? { state: {
			status: "stripe-flow",
			step: a
		} } : {}
	}), a || Ue();
}, Ve = (e) => {
	let t = te(), r = t.context, o = r.kycTier ?? "l1", i = [...r.kycProvidedFields ?? [], "id_number"], s = pe(o, i);
	vl({
		stripeSession: {
			...t,
			context: {
				...r,
				kycSsn: e,
				kycProvidedFields: i
			}
		},
		...s ? { state: {
			status: "stripe-flow",
			step: s
		} } : {}
	}), s || Ue();
}, Ke = async (e) => {
	let t = te();
	try {
		let r = t.context.pendingEmail;
		if (!r) throw Error("No email in session context");
		if ("create" === e) {
			let e = t.context.config.userPhone;
			if (!e) return void $e("collect-contact");
			let o = await t.onramp.registerLinkUser(r, e, "US");
			if (!re()) return;
			if (!o.created) throw Error("Failed to register Stripe Link account");
		}
		let o = await Me(t.privy, {
			email: r,
			environment: t.context.config.environment
		});
		if (!re()) return;
		if ("created" !== o.status) throw Error("Failed to create Link auth intent after registration");
		vl({
			stripeSession: {
				...t,
				context: {
					...t.context,
					authIntentId: o.id
				}
			},
			state: {
				status: "stripe-flow",
				step: "authenticating"
			}
		});
		let i = await ne(t.onramp.authenticate(o.id, ((e) => {
			re() && ("success" === e.result && e.crypto_customer_id ? qe(e.crypto_customer_id, o.id) : we(Error(`Link authentication ${e.result}`)));
		})), 3e4, oe());
		re() && i && vl({ stripeElement: i });
	} catch (e) {
		we(e);
	}
}, Ye = (e) => {
	let t = te(), r = ge([e], e.id);
	vl({ stripeSession: {
		...t,
		context: {
			...t.context,
			paymentToken: e.id,
			paymentMethodLabel: r
		}
	} }), Ce({
		paymentToken: e.id,
		loader: "inline"
	});
}, We = async (e) => {
	let t = te();
	try {
		let r = t.context.pendingEmail;
		if (!r) throw Error("No email in session context");
		let o = await t.onramp.registerLinkUser(r, e, "US");
		if (!re()) return;
		if (!o.created) throw Error("Failed to register Stripe Link account");
		await Ke("connect");
	} catch (e) {
		we(e);
	}
}, He = async () => {
	try {
		if (!re()) return;
		let e = te(), t = e.context.stripeSessionId;
		if (!t) return;
		let r = await Te(e.privy, t);
		if (!re()) return;
		let o = e.context.checkoutDetails;
		if (o) {
			let e = o.currencySymbol;
			vl({ stripeConfirmCheckoutDetails: {
				...o,
				quoteExpiresAt: r.quoteExpiresAt,
				sourceAmount: r.sourceTotalAmount ?? o.sourceAmount,
				destinationAmount: r.destinationAmount ?? o.destinationAmount,
				fee: r.fee && e ? `${e}${r.fee}` : o.fee
			} });
		}
	} catch (e) {
		we(e);
	}
}, Oe = ({ height: r = 24, ...o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	height: r,
	viewBox: "120 0 72 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...o,
	children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M132.258 24C138.856 24 144.205 18.6274 144.205 12C144.205 5.37257 138.856 0 132.258 0C125.66 0 120.312 5.37257 120.312 12C120.312 18.6274 125.66 24 132.258 24Z",
			fill: "#00D66F"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M156.317 3.81824C156.317 2.69024 157.263 1.77344 158.377 1.77344C159.49 1.77344 160.436 2.69504 160.436 3.81824C160.436 4.94144 159.524 5.88704 158.377 5.88704C157.23 5.88704 156.317 4.97024 156.317 3.81824Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M150.205 2.06143H153.789V22.2214H150.205V2.06143Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M160.188 7.82143H156.575V22.2214H160.188V7.82143Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M186.16 14.5319C188.879 12.8519 190.728 10.3511 191.459 7.81665H187.847C186.905 10.2359 184.745 12.0551 182.37 12.8279V2.05665H178.758V22.2167H182.37V16.2214C185.128 16.9126 187.307 19.3079 188.052 22.2167H191.689C191.134 19.1639 189.056 16.3079 186.16 14.5319Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M166.591 9.43425C167.537 8.17185 169.382 7.43744 170.878 7.43744C173.668 7.43744 175.976 9.48705 175.981 12.5831V22.2167H172.369V13.3846C172.369 12.1126 171.805 10.6438 169.974 10.6438C167.824 10.6438 166.586 12.5591 166.586 14.8007V22.2262H162.974V7.83104H166.591V9.43425Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "M131.61 4.7998H127.958C128.668 7.80941 130.743 10.3822 133.339 11.9998C130.738 13.6174 128.668 16.1902 127.958 19.1998H131.61C132.515 16.4158 135.021 13.9966 138.1 13.5022V10.4926C135.016 10.003 132.51 7.58381 131.61 4.7998Z",
			fill: "#011E0F"
		})
	]
}), Xe = gt$1.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`, Qe = gt$1.input`
  && {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--privy-color-foreground);
    background: var(--privy-color-background);
    border: 1px solid
      ${(e) => e.$hasError ? "var(--privy-color-error, #dc3545)" : "var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md, 0.5rem);
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.15s ease;

    &:focus {
      border-color: var(--privy-color-accent);
      box-shadow: 0 0 0 1px var(--privy-color-accent-light);
    }

    &::placeholder {
      color: var(--privy-color-foreground-3);
    }

    @media (min-width: 441px) {
      font-size: 0.875rem;
    }
  }
`, Ge = gt$1.p`
  color: var(--privy-color-error, #dc3545);
  font-size: 0.8125rem;
  margin: 0.375rem 0 0;
`, Ze = gt$1.select`
  && {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--privy-color-foreground);
    background: var(--privy-color-background);
    border: 1px solid
      ${(e) => e.$hasError ? "var(--privy-color-error, #dc3545)" : "var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md, 0.5rem);
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.15s ease;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 0.75rem center;
    padding-right: 2rem;

    &:focus {
      border-color: var(--privy-color-accent);
      box-shadow: 0 0 0 1px var(--privy-color-accent-light);
    }

    @media (min-width: 441px) {
      font-size: 0.875rem;
    }
  }
`, Je = gt$1.div`
  display: flex;
  gap: 0.5rem;
`;
gt$1.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem;
  background: var(--privy-color-background-2, #f9f9f9);
  border-radius: var(--privy-border-radius-md, 0.5rem);
`, gt$1.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`, gt$1.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground-3);
`, gt$1.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--privy-color-foreground);
`;
var et = gt$1.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  padding: 1rem 1rem 0.75rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: 0.75rem;
`, tt = gt$1.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`, rt = gt$1.span`
  position: relative;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
`, ot = gt$1.img`
  width: 2rem;
  height: 2rem;
  border-radius: 100px;
`, nt = gt$1.img`
  position: absolute;
  top: -2px;
  right: -2px;
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 100px;
  border: 1.5px solid white;
`, it = gt$1.div`
  display: flex;
  flex-direction: column;
  text-align: left;
`, st = gt$1.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: var(--privy-color-foreground-3);
`, at = gt$1.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--privy-color-foreground);
`, lt = gt$1.div`
  display: flex;
  flex-direction: column;
`, ct = gt$1.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.625rem 0;
  border-bottom: 1px solid var(--privy-color-foreground-4);
  font-size: 0.75rem;
  line-height: 1.125rem;

  &:last-child {
    border-bottom: none;
  }
`, dt = gt$1.span`
  color: var(--privy-color-foreground);
  font-weight: 400;
`, ut = gt$1.span`
  color: var(--privy-color-foreground);
  font-weight: 500;
  text-align: right;
  white-space: nowrap;
`, mt = gt$1.div`
  display: inline-flex;
  align-items: center;
  align-self: center;
  padding: 0.75rem 1rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: 999px;
  color: var(--privy-color-foreground);
  background: var(--privy-color-background);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
`, pt = ({ onClose: r, onEmailChosen: o, onEmailBack: n$1, userEmail: i }) => {
	let [s, a] = (0, import_react.useState)(i ?? ""), [l, c] = (0, import_react.useState)(null), [d, u] = (0, import_react.useState)(!1), m = async () => {
		let e = s.trim();
		if (e) if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
			u(!0);
			try {
				await o?.(e);
			} catch {
				u(!1);
			}
		} else c("Enter a valid email address");
		else c("Email is required");
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		showBack: !!n$1,
		onBack: n$1 ?? void 0,
		icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Oe, { height: 24 }),
		iconVariant: "logo",
		title: "Add email",
		subtitle: "Enter your email address to continue with\xA0Link.",
		primaryCta: {
			label: "Submit",
			onClick: m,
			loading: d
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Xe, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
			type: "email",
			placeholder: "email@example.com",
			value: s,
			onChange: (e) => {
				a(e.target.value), c(null);
			},
			onKeyDown: (e) => "Enter" === e.key && m(),
			$hasError: !!l,
			autoFocus: !0
		}), l && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ge, { children: l })] })
	});
};
var ht = [
	"AL",
	"AK",
	"AZ",
	"AR",
	"CA",
	"CO",
	"CT",
	"DE",
	"FL",
	"GA",
	"HI",
	"ID",
	"IL",
	"IN",
	"IA",
	"KS",
	"KY",
	"LA",
	"ME",
	"MD",
	"MA",
	"MI",
	"MN",
	"MS",
	"MO",
	"MT",
	"NE",
	"NV",
	"NH",
	"NJ",
	"NM",
	"NY",
	"NC",
	"ND",
	"OH",
	"OK",
	"OR",
	"PA",
	"RI",
	"SC",
	"SD",
	"TN",
	"TX",
	"UT",
	"VT",
	"VA",
	"WA",
	"WV",
	"WI",
	"WY",
	"DC"
];
var yt = ({ onClose: r, onAddressSubmitted: o, onBack: n$2 }) => {
	let [i, s] = (0, import_react.useState)(""), [a, l] = (0, import_react.useState)(""), [c, d] = (0, import_react.useState)(""), [u, m] = (0, import_react.useState)(""), [p, h] = (0, import_react.useState)(null), [y, f] = (0, import_react.useState)(!1), v = () => {
		i.trim() && a.trim() && c.trim() && u.trim() ? (f(!0), o?.({
			addressLine1: i.trim(),
			city: a.trim(),
			state: c.trim(),
			postalCode: u.trim(),
			country: "US"
		})) : h("Complete address is required");
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		showBack: !!n$2,
		onBack: n$2 ?? void 0,
		icon: MapPin,
		title: "Add address",
		subtitle: "Enter your residential address as it appears on your government-issued ID.",
		primaryCta: {
			label: "Continue",
			onClick: v,
			loading: y
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Xe, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
				placeholder: "Street address",
				value: i,
				onChange: (e) => {
					s(e.target.value), h(null);
				},
				onKeyDown: (e) => "Enter" === e.key && v(),
				$hasError: !!p && !i.trim(),
				autoFocus: !0
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Je, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
					placeholder: "City",
					value: a,
					onChange: (e) => {
						l(e.target.value), h(null);
					},
					$hasError: !!p && !a.trim()
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Ze, {
					value: c,
					onChange: (e) => {
						d(e.target.value), h(null);
					},
					$hasError: !!p && !c,
					style: { maxWidth: "5.5rem" },
					children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						disabled: !0,
						children: "State"
					}), ht.map(((t) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("option", {
						value: t,
						children: t
					}, t)))]
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
					placeholder: "ZIP",
					value: u,
					onChange: (e) => {
						m(e.target.value), h(null);
					},
					onKeyDown: (e) => "Enter" === e.key && v(),
					$hasError: !!p && !u.trim(),
					style: { maxWidth: "6.25rem" }
				})
			] }),
			p && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ge, { children: p })
		] })
	});
}, ft = ({ onClose: r, onDobSubmitted: o }) => {
	let [n$3, i] = (0, import_react.useState)(""), [s, a] = (0, import_react.useState)(""), [l, c] = (0, import_react.useState)(""), [d, u] = (0, import_react.useState)(null), m = () => {
		let e = Number.parseInt(n$3, 10), t = Number.parseInt(s, 10), r = Number.parseInt(l, 10);
		!e || !t || !r || e < 1 || e > 12 || t < 1 || t > 31 || r < 1900 || r > (/* @__PURE__ */ new Date()).getFullYear() ? u("Enter a valid date of birth") : o?.({
			day: t,
			month: e,
			year: r
		});
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		icon: Calendar,
		title: "Add date of birth",
		subtitle: "You must be at least 18 years old.",
		primaryCta: {
			label: "Continue",
			onClick: m
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Xe, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Je, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
				placeholder: "MM",
				value: n$3,
				onChange: (e) => {
					i(e.target.value), u(null);
				},
				$hasError: !!d,
				style: { flex: 1 },
				inputMode: "numeric",
				autoFocus: !0
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
				placeholder: "DD",
				value: s,
				onChange: (e) => {
					a(e.target.value), u(null);
				},
				$hasError: !!d,
				style: { flex: 1 },
				inputMode: "numeric"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
				placeholder: "YYYY",
				value: l,
				onChange: (e) => {
					c(e.target.value), u(null);
				},
				onKeyDown: (e) => "Enter" === e.key && m(),
				$hasError: !!d,
				style: { flex: 2 },
				inputMode: "numeric"
			})
		] }), d && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ge, { children: d })] })
	});
}, vt = ({ onClose: r, onNameSubmitted: o, isSandbox: n$4 }) => {
	let [i, s] = (0, import_react.useState)(""), [a, l] = (0, import_react.useState)(n$4 ? "Verified" : ""), [c, d] = (0, import_react.useState)(null), u = () => {
		i.trim() && a.trim() ? o?.({
			firstName: i.trim(),
			lastName: a.trim()
		}) : d("First and last name are required");
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		icon: User,
		title: "Add name",
		subtitle: "Please enter your full legal name as it appears on your government-issued ID.",
		primaryCta: {
			label: "Continue",
			onClick: u
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Xe, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
				placeholder: "First name",
				value: i,
				onChange: (e) => {
					s(e.target.value), d(null);
				},
				onKeyDown: (e) => "Enter" === e.key && u(),
				$hasError: !!c && !i.trim(),
				autoFocus: !0
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
				placeholder: "Last name",
				value: a,
				onChange: (e) => {
					l(e.target.value), d(null);
				},
				onKeyDown: (e) => "Enter" === e.key && u(),
				$hasError: !!c && !a.trim(),
				readOnly: n$4
			}),
			c && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ge, { children: c })
		] })
	});
};
var gt = (e) => e.replace(/[\s()-]/g, "");
var wt = ({ onClose: t, onPhoneSubmitted: r, onPhoneBack: o }) => {
	let n$5 = (0, import_react.useRef)(null), [i, s] = (0, import_react.useState)(!1), [a, l] = (0, import_react.useState)(!1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: t,
		showBack: !!o,
		onBack: o ?? void 0,
		icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Oe, { height: 24 }),
		iconVariant: "logo",
		title: "Add phone number",
		subtitle: "Enter your phone number to continue with Link.",
		primaryCta: {
			label: "Submit",
			onClick: () => {
				n$5.current?.isValid && (l(!0), r?.(gt(n$5.current.qualifiedPhoneNumber)));
			},
			disabled: !i,
			loading: a
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
			stacked: !0,
			noIncludeSubmitButton: !0,
			hideRecent: !0,
			onChange: (e) => {
				n$5.current = e, s(e.isValid);
			},
			onSubmit: async (e) => {
				l(!0), r?.(gt(e.qualifiedPhoneNumber));
			}
		})
	});
}, Ct = ({ onClose: r, onSsnSubmitted: o, appName: n$6 }) => {
	let [i, s] = (0, import_react.useState)(""), [a, l] = (0, import_react.useState)(null), c = () => {
		let e = i.replace(/\D/g, "");
		9 === e.length ? o?.(e) : l("Enter your full 9-digit SSN");
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		icon: Lock,
		title: "Add social security number",
		subtitle: `Required to verify your identity. ${n$6} will not store your SSN.`,
		primaryCta: {
			label: "Continue",
			onClick: c
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Xe, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Qe, {
			placeholder: "XXX-XX-XXXX",
			value: i,
			onChange: (e) => {
				s(e.target.value), l(null);
			},
			onKeyDown: (e) => "Enter" === e.key && c(),
			$hasError: !!a,
			type: "password",
			inputMode: "numeric",
			autoComplete: "off",
			autoFocus: !0
		}), a && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ge, { children: a })] })
	});
}, bt = ({ onClose: r, amount: o, appName: n$7, currencySymbol: i, paymentMethodLabel: s, fee: a, destinationAmount: l, destinationToken: c, destinationNetwork: d, tokenIconUrl: u, networkIconUrl: m$1, opts: p, onConfirmCheckout: h, quoteExpiresAt: y, onRefreshQuote: f, initialLoading: v = !1 }) => {
	let [g, w] = (0, import_react.useState)(v), [C, b] = (0, import_react.useState)(!1), k = (0, import_react.useRef)(null);
	(0, import_react.useEffect)((() => {
		if (!y || !f) return;
		let e = Math.max(y - Date.now() - 5e3, 0);
		return k.current = setTimeout((() => {
			b(!0), f().finally((() => b(!1)));
		}), e), () => {
			k.current && clearTimeout(k.current);
		};
	}), [y, f]);
	let _ = p?.destination.address ?? "", A$1 = A(_, 4, 4);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		title: "Approve transaction",
		subtitle: `${n$7} wants your permission for this transaction.`,
		primaryCta: {
			label: "Approve",
			onClick: () => {
				k.current && clearTimeout(k.current), w(!0), h?.();
			},
			loading: g,
			disabled: C
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(et, { children: [u || m$1 ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(tt, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(rt, { children: [u && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ot, {
			src: u,
			alt: c
		}), m$1 && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(nt, {
			src: m$1,
			alt: d
		})] }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(it, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(st, { children: "You receive" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(at, { children: [
			l,
			" ",
			c,
			" on ",
			d
		] })] })] }) : /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(it, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(st, { children: "You receive" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(at, { children: [
			l,
			" ",
			c,
			" on ",
			d
		] })] }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(lt, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ct, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(dt, { children: "Total amount" }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ut, { children: [i, o] })] }),
			s && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ct, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(dt, { children: "From" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ut, { children: s })] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ct, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(dt, { children: "To" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
				iconOnly: !0,
				value: _,
				iconSize: 16,
				children: A$1
			})] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ct, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(dt, { children: "Estimated fee" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ut, { children: a })] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ct, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(dt, { children: "Processing time" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ut, { children: "Instant" })] })
		] })] })
	});
}, kt = ({ size: r = 64, ...o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	width: r,
	height: r,
	viewBox: "0 0 64 64",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...o,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
		d: "M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z",
		fill: "#00D66F"
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
		d: "M30.5274 12.8003H20.6587C22.5787 20.8259 28.1851 27.6867 35.1995 32.0003C28.1723 36.3139 22.5787 43.1747 20.6587 51.2003H30.5274C32.9722 43.7763 39.7435 37.3251 48.0634 36.0067V27.9811C39.7307 26.6755 32.9594 20.2243 30.5274 12.8003Z",
		fill: "#011E0F"
	})]
}), _t = ({ mode: t, onClose: r, onLinkAccountConfirmed: o, onLinkAccountBack: n$8, userEmail: i }) => {
	let a = le$1()?.name ?? "This app", l = "connect" === t ? {
		title: "Connect to Link",
		subtitle: `${a} uses Link for quicker and easier checkout.`,
		description: `${a} will be able to view your Link account details, identity information, and saved payments.`,
		cta: "Continue"
	} : {
		title: "Create a Link account",
		subtitle: "With Link, you can securely save your information for faster checkout.",
		description: null,
		cta: "Continue"
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		showBack: !!n$8,
		onBack: n$8 ?? void 0,
		icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(kt, { size: 64 }),
		iconVariant: "logo",
		title: l.title,
		subtitle: l.subtitle,
		primaryCta: {
			label: l.cta,
			onClick: () => o?.()
		},
		helpText: l.description ?? void 0,
		watermark: !0,
		children: "create" === t && i && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(mt, { children: i })
	});
}, xt = ({ onClose: r, tokens: o, onSelectToken: n$9, onAddNew: i, isLoading: s }) => {
	let [a, l] = (0, import_react.useState)(o[0]?.id ?? null);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
		showClose: !0,
		onClose: r,
		icon: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Oe, { height: 24 }),
		iconVariant: "logo",
		title: "Select payment method",
		subtitle: "Choose from your saved cards. Debit cards typically have higher success rates than credit cards.",
		primaryCta: {
			label: "Continue",
			onClick: () => {
				let e = o.find(((e) => e.id === a));
				e && n$9(e);
			},
			loading: s,
			disabled: !a
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(St, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(At, { children: [o.map(((r) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Pt, {
			$selected: a === r.id,
			onClick: () => l(r.id),
			disabled: s,
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Lt, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CreditCard, { size: 16 }) }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(It, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Tt, { children: Et(r.card?.brand, r.card?.funding) }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Nt, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)($t, { children: "••••" }),
				" ",
				r.card?.last4 ?? ""
			] })] })]
		}, r.id))), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(jt, {
			onClick: i,
			disabled: s,
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("span", { children: "Add new card" })]
		})] }) })
	});
};
var Et = (e, t) => {
	if (!e) return "Card";
	let r = e.charAt(0).toUpperCase() + e.slice(1);
	return t ? `${r} ${t.charAt(0).toUpperCase()}${t.slice(1)}` : r;
}, St = gt$1.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`, At = gt$1.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`, Pt = gt$1.button`
  && {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.75rem;
    background: ${(e) => e.$selected ? "var(--privy-color-background-2, #f8f9ff)" : "transparent"};
    border: ${(e) => e.$selected ? "1.5px solid var(--privy-color-accent)" : "1px solid var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md, 0.5rem);
    cursor: pointer;
    transition: border-color 0.15s ease;
    box-shadow: ${(e) => e.$selected ? "0px 2px 6px rgba(50, 50, 93, 0.06), 0px 1px 1.5px rgba(0, 0, 0, 0.06)" : "none"};
    outline: none;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`, Lt = gt$1.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1rem;
  flex-shrink: 0;
  color: var(--privy-color-foreground-3);
`, It = gt$1.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
  min-width: 0;
`, Tt = gt$1.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: var(--privy-color-foreground);
  letter-spacing: -0.15px;
`, Nt = gt$1.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1rem;
  color: var(--privy-color-foreground-3);
`, $t = gt$1.span`
  font-weight: 500;
`, jt = gt$1.button`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    padding: 1rem;
    background: none;
    border: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
    color: var(--privy-color-accent);
    cursor: pointer;
  }

  &:focus,
  &:focus-visible {
    outline: none;
  }

  &:hover:not(:disabled) {
    opacity: 0.8;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`, Dt = [];
var Mt = ({ step: t, element: r, onClose: o, isLoading: i }) => {
	let a = le$1()?.name ?? "This app", l = Ml(((e) => e?.email ?? null)), d = Ml(((e) => e?.amount ?? "")), u = Ml(((e) => e?.opts ?? null)), m = Ml(((e) => e?.stripeConfirmCheckoutDetails ?? null)), p = Ml(((e) => e?.destinationCurrencyIconUrl ?? null)), h = Ml(((e) => e?.destinationNetworkIconUrl ?? null)), y = Ml(((e) => e?.stripeSession?.context.savedPaymentTokens)) ?? Dt, f = () => {
		Z(), vl({
			state: { status: "select-amount" },
			isLoading: !1
		});
	};
	switch (t) {
		case "choose-email": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(pt, {
			onClose: o,
			onEmailChosen: ze,
			onEmailBack: f,
			userEmail: l
		});
		case "connect-link": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(_t, {
			mode: "connect",
			onClose: o,
			onLinkAccountConfirmed: () => {
				Ke("connect");
			},
			onLinkAccountBack: f,
			userEmail: l
		});
		case "create-link-account": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(_t, {
			mode: "create",
			onClose: o,
			onLinkAccountConfirmed: () => {
				Ke("create");
			},
			onLinkAccountBack: f,
			userEmail: l
		});
		case "collect-contact": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(wt, {
			onClose: o,
			onPhoneSubmitted: We,
			onPhoneBack: f
		});
		case "collect-name": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(vt, {
			onClose: o,
			onNameSubmitted: Be,
			isSandbox: "production" !== u?.environment
		});
		case "collect-dob": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(ft, {
			onClose: o,
			onDobSubmitted: Re
		});
		case "collect-ssn": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Ct, {
			onClose: o,
			onSsnSubmitted: Ve,
			appName: a
		});
		case "collect-address": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(yt, {
			onClose: o,
			onAddressSubmitted: Fe,
			onBack: f
		});
		case "authenticating": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(Le, { element: r });
		case "kyc": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
			showClose: !0,
			onClose: o,
			iconVariant: "loading",
			title: "Verifying identity",
			subtitle: "This may take a moment...",
			watermark: !0
		});
		case "select-payment": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(xt, {
			onClose: o,
			tokens: y,
			onSelectToken: Ye,
			onAddNew: () => {
				be({ skipTokenCheck: !0 });
			},
			isLoading: i
		});
		case "payment": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
			showClose: !0,
			onClose: o,
			showBack: !0,
			onBack: f,
			headerTitle: "Add payment method",
			watermark: !0,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Le, { element: r })
		});
		case "confirm-checkout": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(bt, {
			onClose: o,
			amount: m?.sourceAmount ?? d,
			appName: a,
			currencySymbol: m?.currencySymbol ?? "$",
			paymentMethodLabel: m?.paymentMethodLabel ?? null,
			fee: m?.fee ?? "Included",
			destinationAmount: m?.destinationAmount ?? d,
			destinationToken: m?.destinationToken ?? u?.destination.asset?.toUpperCase() ?? "",
			destinationNetwork: m?.destinationNetwork ?? "",
			tokenIconUrl: p,
			networkIconUrl: h,
			opts: u,
			onConfirmCheckout: De,
			quoteExpiresAt: m?.quoteExpiresAt ?? null,
			onRefreshQuote: He
		});
		case "checkout": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
			showClose: !0,
			onClose: o,
			iconVariant: "loading",
			watermark: !0
		});
		case "collect-country":
		case "collect-nationality":
		case "collect-birth-location":
		case "collect-identifiers":
		case "eu-attestation":
		case "verify-documents": /*#__PURE__*/ return (0, import_jsx_runtime.jsx)(n, {
			showClose: !0,
			onClose: o,
			iconVariant: "loading",
			title: "Verifying identity",
			watermark: !0
		});
		default: return null;
	}
}, qt = ({ onClose: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: t,
	iconVariant: "loading",
	title: "Processing transaction",
	subtitle: "Your purchase is in progress. You can leave this screen — we’ll notify you when it’s complete.",
	primaryCta: {
		label: "Done",
		onClick: t
	},
	watermark: !0
}), zt = ({ onClose: t, onRetry: r }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: t,
	icon: CircleX,
	iconVariant: "error",
	title: "Something went wrong",
	subtitle: "We couldn't complete your transaction. Please try again.",
	primaryCta: {
		label: "Try again",
		onClick: r
	},
	secondaryCta: {
		label: "Close",
		onClick: t
	},
	watermark: !0
}), Ut = ({ onClose: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: t,
	icon: Check,
	iconVariant: "success",
	title: "Transaction confirmed",
	subtitle: "Your purchase is processing. Funds should arrive in your wallet within a few minutes.",
	primaryCta: {
		label: "Done",
		onClick: t
	},
	watermark: !0
});
var Ft = {
	CREDIT_DEBIT_CARD: "card",
	APPLE_PAY: "Apple Pay",
	GOOGLE_PAY: "Google Pay",
	BANK: "bank deposit",
	BANK_TRANSFER: "bank deposit",
	SEPA: "bank deposit",
	PIX: "PIX",
	STRIPE_LINK: "Link"
}, Rt = (e) => Ft[e] ?? e.replace(/_/g, " ").toLowerCase().replace(/^\w/, ((e) => e.toUpperCase())), Bt = {
	CREDIT_DEBIT_CARD: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CreditCard, { size: 14 }),
	APPLE_PAY: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Smartphone, { size: 14 }),
	GOOGLE_PAY: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Smartphone, { size: 14 }),
	BANK: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Building, { size: 14 }),
	BANK_TRANSFER: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Building, { size: 14 }),
	SEPA: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Building, { size: 14 }),
	PIX: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Wallet, { size: 14 }),
	STRIPE_LINK: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(kt, { size: 14 })
}, Vt = (t) => Bt[t] ?? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CreditCard, { size: 14 });
var Kt = ({ opts: o, onClose: n$10, onEditSourceAsset: i, onEditPaymentMethod: s, onContinue: a, onAmountChange: l, amount: c$1, selectedQuote: d, quotesWarning: u, quotesErrors: m, quotesCount: p, isLoading: h }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n, {
	showClose: !0,
	onClose: n$10,
	headerTitle: `Buy ${o.destination.asset.toLocaleUpperCase()}`,
	primaryCta: {
		label: "Continue",
		onClick: a,
		loading: h,
		disabled: !d
	},
	helpText: u ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Yt, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(TriangleAlert, {
		size: 16,
		strokeWidth: 2
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ht, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, "amount_too_low" === u ? { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ot, { children: "Amount too low" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Xt, { children: "Please choose a higher amount to continue." })] } : { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ot, { children: "Unable to get quotes" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Xt, { children: m?.[0]?.error ?? "Something went wrong. Please try again." })] }) })] }) : d && p > 1 ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Qt, {
		onClick: s,
		children: [
			Vt(d.payment_method_category ?? d.payment_method),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("span", { children: [
				"Pay with",
				" ",
				Rt(d.payment_method_category ?? d.payment_method)
			] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })
		]
	}) : null,
	watermark: !0,
	children: [
		d?.warning && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Wt, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Info, {
			size: 16,
			strokeWidth: 2
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ht, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Xt, { children: d.warning }) })] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c, {
			currency: o.source.selectedAsset,
			value: c$1,
			onChange: l,
			inputMode: "decimal",
			autoFocus: !0
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(p$1, {
			selectedAsset: o.source.selectedAsset,
			onEditSourceAsset: i
		})
	]
});
var Yt = gt$1.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background-color: var(--privy-color-warn-bg, #fffbbb);
  border: 1px solid var(--privy-color-border-warning, #facd63);
  overflow: clip;
  width: 100%;

  svg {
    flex-shrink: 0;
    color: var(--privy-color-icon-warning, #facd63);
  }
`, Wt = gt$1.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background-color: var(--privy-color-info-bg, #f0f4ff);
  border: 1px solid var(--privy-color-border-info, #bfcfff);
  overflow: clip;
  width: 100%;
  margin-bottom: 0.75rem;

  svg {
    flex-shrink: 0;
    color: var(--privy-color-icon-info, #6b8aed);
  }
`, Ht = gt$1.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  flex: 1;
  min-width: 0;
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: var(--privy-color-foreground);
  font-feature-settings:
    'calt' 0,
    'kern' 0;
  text-align: left;
`, Ot = gt$1.span`
  font-weight: 600;
`, Xt = gt$1.span`
  font-weight: 400;
`, Qt = gt$1.button`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: none;
  border: none;
  cursor: pointer;

  && {
    padding: 0;
    color: var(--privy-color-accent);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.375rem;
  }
`, Gt = {
	CREDIT_DEBIT_CARD: "Credit / debit card",
	APPLE_PAY: "Apple Pay",
	GOOGLE_PAY: "Google Pay",
	BANK: "Bank transfer",
	BANK_TRANSFER: "Bank transfer",
	SEPA: "SEPA",
	PIX: "PIX",
	STRIPE_LINK: "Link"
}, Zt = (e) => Gt[e] ?? e.replace(/_/g, " ").toLowerCase().replace(/^\w/, ((e) => e.toUpperCase())), Jt = {
	CREDIT_DEBIT_CARD: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CreditCard, { size: 20 }),
	APPLE_PAY: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, {
		width: 20,
		height: 20
	}),
	GOOGLE_PAY: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$3, {
		width: 20,
		height: 20
	}),
	BANK: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Landmark, { size: 20 }),
	BANK_TRANSFER: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Landmark, { size: 20 }),
	SEPA: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Landmark, { size: 20 }),
	PIX: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Landmark, { size: 20 }),
	STRIPE_LINK: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(kt, { size: 20 })
}, er = (t) => Jt[t] ?? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(CreditCard, { size: 20 });
var tr = ({ onClose: r, onSelectPaymentMethod: o, quotes: n$11, isLoading: i }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	showClose: !0,
	onClose: r,
	title: "Select payment method",
	subtitle: "Choose how you'd like to pay",
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(rr, { children: n$11.map(((r, n) => {
		let s = r.payment_method_category ?? r.payment_method;
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(or, {
			onClick: () => o(r),
			disabled: i,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(nr, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ir, { children: er(s) }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(sr, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ar, { children: Zt(s) }) })] })
		}, `${r.provider}-${r.payment_method}-${n}`);
	})) })
});
var rr = gt$1.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`, or = gt$1.button`
  border-color: var(--privy-color-border-default);
  border-width: 1px;
  border-radius: var(--privy-border-radius-md);
  border-style: solid;
  display: flex;

  && {
    padding: 1rem 1rem;
  }
`, nr = gt$1.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
`, ir = gt$1.div`
  color: var(--privy-color-foreground-3);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`, sr = gt$1.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.125rem;
  flex: 1;
`, ar = gt$1.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.25rem;
`;
var lr = ({ onClose: t, onContinue: r, onAmountChange: o, onSelectSource: n, onEditSourceAsset: i, onEditPaymentMethod: s, onSelectPaymentMethod: a, onRetry: l, opts: c, state: d, amount: u, selectedQuote: m, quotesWarning: p, quotesErrors: h, quotesCount: y$1, isLoading: f, stripeElement: v }) => "select-amount" === d.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Kt, {
	onClose: t,
	onContinue: r,
	onAmountChange: o,
	onEditSourceAsset: i,
	onEditPaymentMethod: s,
	opts: c,
	amount: u,
	selectedQuote: m,
	quotesWarning: p,
	quotesErrors: h,
	quotesCount: y$1,
	isLoading: f
}) : "select-source-asset" === d.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, {
	onSelectSource: n,
	opts: c,
	isLoading: f
}) : "select-payment-method" === d.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(tr, {
	onClose: t,
	onSelectPaymentMethod: a,
	quotes: d.quotes,
	isLoading: f
}) : "stripe-flow" === d.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Mt, {
	step: d.step,
	element: v,
	onClose: t,
	isLoading: f
}) : "provider-confirming" === d.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(qt, { onClose: t }) : "provider-error" === d.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(zt, {
	onClose: t,
	onRetry: l
}) : "provider-success" === d.status ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Ut, { onClose: t }) : null, cr = { component: () => {
	let { onUserCloseViaDialogOrKeybindRef: t } = g(), r = Ml();
	if (!r) return null;
	let { opts: n, state: i, isLoading: s, amount: a, quotesWarning: l, quotesErrors: d, localQuotes: u, localSelectedQuote: m, initialQuotes: p, initialSelectedQuote: h, stripeElement: y } = r;
	return t.current = J, /*#__PURE__*/ (0, import_jsx_runtime.jsx)(lr, {
		onClose: J,
		opts: n,
		state: i,
		isLoading: s,
		amount: a,
		selectedQuote: m ?? h,
		quotesWarning: l,
		quotesErrors: d,
		quotesCount: (u ?? p)?.length ?? 0,
		onAmountChange: G,
		onContinue: ke,
		onSelectSource: Pe,
		onEditSourceAsset: Ee,
		onEditPaymentMethod: xe,
		onSelectPaymentMethod: Ae,
		onRetry: Se,
		stripeElement: y
	});
} };
//#endregion
export { cr as FiatOnrampScreen, cr as default };

//# sourceMappingURL=FiatOnrampScreen-NobpZoyQ-6hovwIxI.js.map