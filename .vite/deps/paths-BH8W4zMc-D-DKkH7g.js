import { c as __toESM } from "./react-FyEs_KFe.js";
import { Gt as encode, i as D$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { $t as r$1, dt as require_lib, pt as B$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/pkce-DLBgNR3z.mjs
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
function a$1(e) {
	return {
		name: e.metadata?.shortName || e.name || "",
		universalLink: e.mobile.universal,
		deepLink: e.mobile.native
	};
}
function c$1(r, i) {
	let o = a$1(i);
	if (import_lib.isMobile && import_lib.isAndroid && o.universalLink) return h$1(o.universalLink, r);
	if (o.deepLink) return p$1(o.deepLink, r);
	if (o.universalLink) return h$1(o.universalLink, r);
	throw new r$1(`Unsupported wallet ${i.id}`);
}
function u$1(e, n) {
	let t = a$1(n);
	if (t.universalLink) return h$1(t.universalLink, e);
}
var s$1 = "WALLETCONNECT_DEEPLINK_CHOICE";
function f$1() {
	try {
		localStorage.removeItem(s$1);
	} catch {}
}
function l$1({ href: e, name: n }) {
	try {
		localStorage.setItem(s$1, JSON.stringify({
			href: e,
			name: n
		}));
	} catch {}
}
function m$1() {
	try {
		localStorage.removeItem(s$1);
	} catch {}
}
function d$1(e) {
	return e.startsWith("http://") || e.startsWith("https://");
}
function p$1(e, n) {
	if (d$1(e)) return h$1(e, n);
	let t = e;
	return t.includes("://") || (t = e.replaceAll("/", "").replaceAll(":", ""), t = `${t}://`), t.endsWith("/") || (t = `${t}/`), {
		redirect: `${t}wc?uri=${encodeURIComponent(n)}`,
		href: t
	};
}
function h$1(e, n) {
	if (!d$1(e)) return p$1(e, n);
	let t = e;
	return t.endsWith("/") || (t = `${t}/`), {
		redirect: `${t}wc?uri=${encodeURIComponent(n)}`,
		href: t
	};
}
function w$1(e, n) {
	window.open(e, n, "noreferrer noopener");
}
function L$1(e) {
	return crypto.getRandomValues(new Uint8Array(e));
}
function v$1() {
	return encode(L$1(36));
}
function k$1() {
	return v$1();
}
async function y$1(e, n = "S256") {
	if ("S256" != n) return e;
	return encode(await async function(e) {
		let n = new TextEncoder().encode(e);
		return new Uint8Array(await crypto.subtle.digest("SHA-256", n));
	}(e));
}
function g$1() {
	let e = B$1.get(D$1);
	if (!e) throw new r$1("Authentication error.");
	return e;
}
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/paths-BH8W4zMc.mjs
var a = "/api/v1/sessions", s = "/api/v1/sessions/logout", i = "/api/v1/siwe/init", t = "/api/v1/siwe/authenticate", e = "/api/v1/siwe/link", p = "/api/v1/siwe/link_smart_wallet", n = "/api/v1/siwe/unlink", v = "/api/v1/siwe/transfer", r = "/api/v1/siws/init", o = "/api/v1/siws/authenticate", u = "/api/v1/siws/link", l = "/api/v1/siws/unlink", c = "/api/v1/siws/transfer", w = "/api/v1/farcaster/init", k = "/api/v1/farcaster/authenticate", m = "/api/v1/farcaster/link", h = "/api/v1/farcaster/status", _ = "/api/v1/farcaster/unlink", f = "/api/v1/farcaster/transfer", d = "api/v2/farcaster/init", g = "api/v2/farcaster/authenticate", y = "/api/v1/passwordless/init", b = "/api/v1/passwordless/authenticate", j = "/api/v1/passwordless/link", x = "/api/v1/passwordless/unlink", q = "/api/v1/passwordless/update", z = "/api/v1/passwordless/transfer", A = "/api/v1/passwordless_sms/init", B = "/api/v1/passwordless_sms/link", C = "/api/v1/passwordless_sms/unlink", D = "/api/v1/passwordless_sms/authenticate", E = "/api/v1/passwordless_sms/update", F = "/api/v1/passwordless_sms/transfer", G = "/api/v1/oauth/init", H = "/api/v1/oauth/authenticate", I = "/api/v1/oauth/link", J = "/api/v1/oauth/unlink", K = "/api/v1/oauth/transfer", L = "/api/v1/recovery/oauth/init", M = "/api/v1/recovery/oauth/init_icloud", N = "/api/v1/recovery/oauth/authenticate", O = "/api/v1/passkeys/link/init", P = "/api/v1/passkeys/authenticate/init", Q = "/api/v1/passkeys/register/init", R = "/api/v1/passkeys/link", S = "/api/v1/passkeys/authenticate", T = "/api/v1/passkeys/register", U = "/api/v1/telegram/authenticate", V = "/api/v1/telegram/link", W = "/api/v1/telegram/unlink", X = "/api/v1/telegram/transfer", Z = "/api/v1/mfa/passwordless_sms/init", $ = "/api/v1/mfa/passkeys/init", aa = "/api/v1/users/me/accept_terms", sa = "/api/v1/analytics_events", ia = "/api/v1/custom_jwt_account/authenticate", ta = "/api/v1/custom_jwt_account/link", ea = "/api/v1/guest/authenticate", pa = "/api/v1/plugins/moonpay_on_ramp/sign", na = "/api/v1/funding/coinbase_on_ramp/init", va = "/api/v1/funding/coinbase_on_ramp/status", ra = "/api/v1/wallets/revoke", oa = "/api/v1/users/me", ua = "/api/v1/scan/transaction";
//#endregion
export { s as $, b as A, j as B, V as C, _ as D, Z as E, f as F, na as G, l as H, g as I, p as J, o as K, h as L, d as M, e as N, a as O, ea as P, ra as Q, i as R, U as S, X as T, m as U, k as V, n as W, q as X, pa as Y, r as Z, P as _, m$1 as _t, D as a, v as at, S as b, w$1 as bt, G as c, x as ct, J as d, L$1 as dt, sa as et, K as f, c$1 as ft, O as g, l$1 as gt, N as h, k$1 as ht, C as i, ua as it, c as j, aa as k, H as l, y as lt, M as m, g$1 as mt, A as n, ta as nt, E as o, va as ot, L as p, f$1 as pt, oa as q, B as r, u as rt, F as s, w as st, $ as t, t as tt, I as u, z as ut, Q as v, u$1 as vt, W as w, T as x, y$1 as xt, R as y, v$1 as yt, ia as z };

//# sourceMappingURL=paths-BH8W4zMc-D-DKkH7g.js.map