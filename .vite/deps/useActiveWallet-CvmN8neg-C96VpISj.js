import { c as __toESM, n as __commonJSMin, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le$1, L as r$7, St as n$7, bt as tempo, d as S$4, gt as eventemitter3_default, p as W$4, s as L$4, yt as tempoModerato } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Mn as isAddress, Pn as getAddress, qn as toHex } from "./ccip-K-jgSw6Y.js";
import { r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import { t as destr } from "./dist-E0ZIB4gX.js";
//#region node_modules/@privy-io/are-addresses-equal/dist/esm/are-addresses-equal.mjs
var s$6 = (s, i) => s === i || !(!s.startsWith("0x") || !i.startsWith("0x")) && 42 === s.length && 42 === i.length && getAddress(s) === getAddress(i);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/internal-context-dfitw7Ot.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var i$5 = () => {
	throw Error("You need to wrap your application with the <PrivyProvider> initialized with your app id.");
}, a$4 = (t) => () => {
	throw Error(t.trim());
}, n$6 = () => {}, s$5 = /*#__PURE__*/ (0, import_react.createContext)({
	setAuthenticated: i$5,
	setUser: i$5,
	setIsNewUser: i$5,
	isNewUserThisSession: !1,
	walletConnectionStatus: null,
	setWalletConnectionStatus: i$5,
	connectors: [],
	rpcConfig: { rpcUrls: {} },
	showFiatPrices: !0,
	chains: [],
	clientAnalyticsId: null,
	pendingTransaction: null,
	client: null,
	privy: null,
	appId: "notAdded",
	hideWalletUIs: { current: !1 },
	nativeTokenSymbolForChainId: i$5,
	initializeWalletProxy: i$5,
	getAuthMeta: i$5,
	getAuthFlow: i$5,
	closePrivyModal: i$5,
	openPrivyModal: i$5,
	connectWallet: i$5,
	initLoginWithWallet: i$5,
	loginWithWallet: i$5,
	initLoginWithFarcaster: i$5,
	loginWithFarcaster: i$5,
	loginWithCode: i$5,
	initLoginWithEmail: i$5,
	initLoginWithSms: i$5,
	initUpdateEmail: i$5,
	initUpdatePhone: i$5,
	resendEmailCode: i$5,
	resendSmsCode: i$5,
	initLoginWithHeadlessOAuth: i$5,
	loginWithHeadlessOAuth: i$5,
	crossAppAuthFlow: i$5,
	initLoginWithOAuth: i$5,
	loginWithOAuth: i$5,
	passkeyAuthState: { status: "initial" },
	setPasskeyAuthState: i$5,
	initSignupWithPasskey: i$5,
	signupWithPasskey: i$5,
	initLoginWithPasskey: i$5,
	loginWithPasskey: i$5,
	initLinkWithPasskey: i$5,
	linkWithPasskey: i$5,
	refreshSessionAndUser: i$5,
	walletProxy: null,
	createAnalyticsEvent: i$5,
	acceptTerms: i$5,
	getUsdTokenPrice: i$5,
	getUsdPriceForSol: i$5,
	getSplTokenMetadata: i$5,
	recoverEmbeddedWallet: i$5,
	updateWallets: i$5,
	fundWallet: i$5,
	openModal: i$5,
	setReadyToTrue: i$5,
	requestFarcasterSignerStatus: i$5,
	initLoginWithTelegram: i$5,
	loginWithTelegram: i$5,
	generateSiweMessage: i$5,
	generateSiweMessageForSmartWallet: i$5,
	loginWithSiwe: i$5,
	linkWithSiwe: i$5,
	linkSmartWallet: i$5,
	delegateWallet: i$5,
	revokeDelegatedWallets: i$5,
	connectCoinbaseSmartWallet: i$5,
	connectBaseAccount: i$5,
	initiateAccountTransfer: i$5,
	emailOtpState: { status: "initial" },
	setEmailOtpState: i$5,
	smsOtpState: { status: "initial" },
	setSmsOtpState: i$5,
	siweState: { status: "initial" },
	setSiweState: i$5,
	oAuthState: { status: "initial" },
	setOAuthState: i$5,
	telegramAuthState: { status: "initial" },
	setTelegramAuthState: i$5,
	isHeadlessOAuthLoading: !1,
	isHeadlessSigning: i$5,
	inProgressAuthFlowRef: { current: null },
	inProgressLoginOrLinkMethodRef: { current: null },
	baseAccountSdk: void 0,
	setBaseAccountSdk: i$5
}), l$5 = () => (0, import_react.useContext)(s$5);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/privy-context-Bi6vqCPc.mjs
function r$6(e) {
	return "string" == typeof e && /^custom:[a-zA-Z0-9_-]+$/i.test(e);
}
var s$4 = (e) => !!e.id && "privy-v2" === e.recoveryMethod;
function l$4(e) {
	return e ? /* @__PURE__ */ new Date(1e3 * e) : null;
}
function n$5(e, t) {
	return e.slice().sort(((e, t) => (e.firstVerifiedAt?.getTime() ?? 0) - (t.firstVerifiedAt?.getTime() ?? 0))).find(((e) => e.type === t));
}
var d$4 = (e) => e ? u$5(e).find(((e) => 0 === e.walletIndex)) ?? null : null, u$5 = (e) => e ? m$3(e, "ethereum") : [], m$3 = (e, t) => e.linkedAccounts.filter(((e) => "wallet" === e.type && "privy" === e.walletClientType && !e.imported && e.chainType === t)), c$6 = (e) => e ? m$3(e, "solana") : [], f$3 = (e) => e ? c$6(e).find(((e) => 0 === e.walletIndex)) ?? null : null, p$3 = (e) => (e?.linkedAccounts ?? []).filter(((e) => "wallet" === e.type && "privy" === e.walletClientType && e.imported && "ethereum" === e.chainType)), o$3 = (e) => (e?.linkedAccounts ?? []).filter(((e) => "wallet" === e.type && e.imported && "privy" === e.walletClientType && "solana" === e.chainType)), _$4 = (t, i) => t?.linkedAccounts.find(((t) => "wallet" === t.type && "privy" === t.walletClientType && s$6(t.address, i))) || null, y$3 = (t, i) => t.find(((t) => s$6(t.address, i))) || null, h$2 = (e) => {
	let t = d$4(e), i = f$3(e);
	return t && i && !s$4(i) && s$4(t) ? i : d$4(e) ?? f$3(e);
};
function b$3(e) {
	if (!e) return null;
	let t = function(e) {
		let t = [];
		for (let i of e) {
			let e = i.type;
			switch (i.type) {
				case "wallet":
					let a = {
						id: i.id,
						address: i.address,
						type: i.type,
						imported: i.imported,
						delegated: i.delegated,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at),
						chainType: i.chain_type,
						walletClientType: i.wallet_client_type,
						connectorType: i.connector_type,
						recoveryMethod: i.recovery_method,
						walletIndex: i.wallet_index,
						publicKey: i.public_key
					};
					t.push(a);
					break;
				case "smart_wallet":
					let s = {
						address: i.address,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at),
						smartWalletType: i.smart_wallet_type,
						smartWalletVersion: i.smart_wallet_version
					};
					t.push(s);
					break;
				case "cross_app":
					let n = {
						type: i.type,
						subject: i.subject,
						embeddedWallets: i.embedded_wallets,
						smartWallets: i.smart_wallets,
						providerApp: { id: i.provider_app_id },
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(n);
					break;
				case "email":
					let d = {
						address: i.address,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(d);
					break;
				case "phone":
					let u = {
						number: i.phoneNumber,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(u);
					break;
				case "google_oauth":
					let m = {
						subject: i.subject,
						email: i.email,
						name: i.name,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(m);
					break;
				case "spotify_oauth":
					let c = {
						subject: i.subject,
						email: i.email,
						name: i.name,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(c);
					break;
				case "instagram_oauth":
					let f = {
						subject: i.subject,
						username: i.username,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(f);
					break;
				case "twitter_oauth":
					let p = {
						subject: i.subject,
						username: i.username,
						name: i.name,
						type: i.type,
						profilePictureUrl: i.profile_picture_url,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(p);
					break;
				case "discord_oauth":
					let o = {
						subject: i.subject,
						username: i.username,
						email: i.email,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(o);
					break;
				case "github_oauth":
					let _ = {
						subject: i.subject,
						username: i.username,
						name: i.name,
						email: i.email,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(_);
					break;
				case "tiktok_oauth":
					let y = {
						subject: i.subject,
						username: i.username,
						name: i.name,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(y);
					break;
				case "line_oauth":
					let h = {
						subject: i.subject,
						name: i.name,
						email: i.email,
						profilePictureUrl: i.profile_picture_url,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(h);
					break;
				case "twitch_oauth":
					let b = {
						subject: i.subject,
						username: i.username,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(b);
					break;
				case "linkedin_oauth":
					let v = {
						subject: i.subject,
						name: i.name,
						email: i.email,
						vanityName: i.vanity_name,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(v);
					break;
				case "apple_oauth":
					let k = {
						subject: i.subject,
						email: i.email,
						type: i.type,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(k);
					break;
				case "custom_auth":
					t.push({
						type: i.type,
						customUserId: i.custom_user_id,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					});
					break;
				case "farcaster":
					let A = {
						type: i.type,
						fid: i.fid,
						ownerAddress: i.owner_address,
						displayName: i.display_name,
						username: i.username,
						bio: i.bio,
						pfp: i.profile_picture_url,
						url: i.homepage_url,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at),
						signerPublicKey: i.signer_public_key
					};
					t.push(A);
					break;
				case "passkey":
					let j = {
						type: i.type,
						enrolledInMfa: i.enrolled_in_mfa,
						credentialId: i.credential_id,
						publicKey: i.public_key,
						authenticatorName: i.authenticator_name,
						createdWithDevice: i.created_with_device,
						createdWithOs: i.created_with_os,
						createdWithBrowser: i.created_with_browser,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(j);
					break;
				case "telegram":
					let w = {
						type: i.type,
						telegramUserId: i.telegram_user_id,
						firstName: i.first_name,
						lastName: i.last_name,
						username: i.username,
						photoUrl: i.photo_url,
						firstVerifiedAt: l$4(i.first_verified_at),
						latestVerifiedAt: l$4(i.latest_verified_at)
					};
					t.push(w);
					break;
				default:
					if (r$6(i.type)) {
						let e = {
							type: i.type,
							subject: i.subject,
							name: i.name,
							username: i.username,
							email: i.email,
							profilePictureUrl: i.profile_picture_url,
							firstVerifiedAt: l$4(i.first_verified_at),
							latestVerifiedAt: l$4(i.latest_verified_at)
						};
						t.push(e);
						break;
					}
					console.warn(`Unrecognized account type: ${e}. Please consider upgrading the Privy SDK.`);
			}
		}
		return t;
	}(e.linked_accounts), i = n$5(t, "wallet"), a = n$5(t, "smart_wallet"), s = n$5(t, "email"), d = n$5(t, "phone"), u = n$5(t, "google_oauth"), m = n$5(t, "twitter_oauth"), c = n$5(t, "discord_oauth"), f = n$5(t, "github_oauth"), p = n$5(t, "spotify_oauth"), o = n$5(t, "instagram_oauth"), _ = n$5(t, "tiktok_oauth"), y = n$5(t, "line_oauth"), h = n$5(t, "twitch_oauth"), b = n$5(t, "linkedin_oauth"), v = n$5(t, "apple_oauth"), k = n$5(t, "farcaster"), A = n$5(t, "telegram"), j = e.mfa_methods.map((({ type: e, verified_at: t }) => ({
		type: e,
		verifiedAt: l$4(t)
	})));
	return {
		id: e.id,
		createdAt: l$4(e.created_at),
		linkedAccounts: t,
		email: s && { address: s?.address },
		phone: d && { number: d?.number },
		wallet: i && {
			id: i.id,
			address: i.address,
			chainType: i.chainType,
			walletClientType: i.walletClientType,
			connectorType: i.connectorType,
			recoveryMethod: i.recoveryMethod,
			imported: i.imported,
			delegated: i.delegated,
			walletIndex: i.walletIndex,
			publicKey: i.publicKey
		},
		smartWallet: a && {
			address: a.address,
			smartWalletType: a.smartWalletType,
			smartWalletVersion: a.smartWalletVersion
		},
		google: u && {
			subject: u.subject,
			email: u.email,
			name: u.name
		},
		twitter: m && {
			subject: m.subject,
			username: m.username,
			name: m.name,
			profilePictureUrl: m.profilePictureUrl
		},
		discord: c && {
			subject: c.subject,
			username: c.username,
			email: c.email
		},
		github: f && {
			subject: f.subject,
			username: f.username,
			name: f.name,
			email: f.email
		},
		spotify: p && {
			subject: p.subject,
			email: p.email,
			name: p.name
		},
		instagram: o && {
			subject: o.subject,
			username: o.username
		},
		tiktok: _ && {
			subject: _.subject,
			username: _.username,
			name: _.name
		},
		line: y && {
			subject: y.subject,
			name: y.name,
			email: y.email,
			profilePictureUrl: y.profilePictureUrl
		},
		twitch: h && {
			subject: h.subject,
			username: h.username
		},
		linkedin: b && {
			subject: b.subject,
			name: b.name,
			email: b.email,
			vanityName: b.vanityName
		},
		apple: v && {
			subject: v.subject,
			email: v.email
		},
		farcaster: k && {
			fid: k.fid,
			ownerAddress: k.ownerAddress,
			displayName: k.displayName,
			username: k.username,
			bio: k.bio,
			pfp: k.pfp,
			url: k.url,
			signerPublicKey: k.signerPublicKey
		},
		telegram: A && {
			telegramUserId: A.telegramUserId,
			firstName: A.firstName,
			lastName: A.lastName,
			username: A.username,
			photoUrl: A.photoUrl
		},
		delegatedWallets: [],
		mfaMethods: j.map(((e) => e.type)),
		hasAcceptedTerms: e.has_accepted_terms ?? !1,
		isGuest: e.is_guest,
		customMetadata: e.custom_metadata
	};
}
var v$3 = /*#__PURE__*/ (0, import_react.createContext)({
	ready: !1,
	authenticated: !1,
	user: null,
	error: null,
	walletConnectors: null,
	connectWallet: i$5,
	login: i$5,
	connectOrCreateWallet: i$5,
	linkEmail: i$5,
	linkPhone: i$5,
	linkFarcaster: i$5,
	linkWallet: i$5,
	linkGoogle: i$5,
	linkTwitter: i$5,
	linkTwitch: i$5,
	linkDiscord: i$5,
	linkGithub: i$5,
	linkSpotify: i$5,
	linkInstagram: i$5,
	linkTelegram: i$5,
	linkTiktok: i$5,
	linkLine: i$5,
	linkLinkedIn: i$5,
	linkApple: i$5,
	linkPasskey: i$5,
	linkOAuth: i$5,
	updateEmail: i$5,
	updatePhone: i$5,
	logout: i$5,
	getAccessToken: i$5,
	signMessage: i$5,
	signTypedData: i$5,
	enrollInMfa: i$5,
	initEnrollmentWithSms: i$5,
	initEnrollmentWithTotp: i$5,
	initEnrollmentWithPasskey: i$5,
	promptMfa: i$5,
	init: i$5,
	submitEnrollmentWithSms: i$5,
	submitEnrollmentWithTotp: i$5,
	submitEnrollmentWithPasskey: i$5,
	unenroll: i$5,
	clear: i$5,
	submit: i$5,
	cancel: i$5,
	sendTransaction: i$5,
	signTransaction: i$5,
	setWalletPassword: i$5,
	setWalletRecovery: i$5,
	isModalOpen: !1,
	mfaMethods: []
}), k$4 = () => (0, import_react.useContext)(v$3);
//#endregion
//#region node_modules/zustand/esm/vanilla.mjs
var createStoreImpl = (createState) => {
	let state;
	const listeners = /* @__PURE__ */ new Set();
	const setState = (partial, replace) => {
		const nextState = typeof partial === "function" ? partial(state) : partial;
		if (!Object.is(nextState, state)) {
			const previousState = state;
			state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
			listeners.forEach((listener) => listener(state, previousState));
		}
	};
	const getState = () => state;
	const getInitialState = () => initialState;
	const subscribe = (listener) => {
		listeners.add(listener);
		return () => listeners.delete(listener);
	};
	const api = {
		setState,
		getState,
		getInitialState,
		subscribe
	};
	const initialState = state = createState(setState, getState, api);
	return api;
};
var createStore = ((createState) => createState ? createStoreImpl(createState) : createStoreImpl);
//#endregion
//#region node_modules/zustand/esm/react.mjs
var identity = (arg) => arg;
function useStore(api, selector = identity) {
	const slice = import_react.useSyncExternalStore(api.subscribe, import_react.useCallback(() => selector(api.getState()), [api, selector]), import_react.useCallback(() => selector(api.getInitialState()), [api, selector]));
	import_react.useDebugValue(slice);
	return slice;
}
var createImpl = (createState) => {
	const api = createStore(createState);
	const useBoundStore = (selector) => useStore(api, selector);
	Object.assign(useBoundStore, api);
	return useBoundStore;
};
var create = ((createState) => createState ? createImpl(createState) : createImpl);
String.fromCharCode;
var HASH_RE = /#/g;
var AMPERSAND_RE = /&/g;
var SLASH_RE = /\//g;
var EQUAL_RE = /=/g;
var PLUS_RE = /\+/g;
var ENC_CARET_RE = /%5e/gi;
var ENC_BACKTICK_RE = /%60/gi;
var ENC_PIPE_RE = /%7c/gi;
var ENC_SPACE_RE = /%20/gi;
function encode(text) {
	return encodeURI("" + text).replace(ENC_PIPE_RE, "|");
}
function encodeQueryValue(input) {
	return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
	return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function decode(text = "") {
	try {
		return decodeURIComponent("" + text);
	} catch {
		return "" + text;
	}
}
function decodeQueryKey(text) {
	return decode(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
	return decode(text.replace(PLUS_RE, " "));
}
function parseQuery(parametersString = "") {
	const object = /* @__PURE__ */ Object.create(null);
	if (parametersString[0] === "?") parametersString = parametersString.slice(1);
	for (const parameter of parametersString.split("&")) {
		const s = parameter.match(/([^=]+)=?(.*)/) || [];
		if (s.length < 2) continue;
		const key = decodeQueryKey(s[1]);
		if (key === "__proto__" || key === "constructor") continue;
		const value = decodeQueryValue(s[2] || "");
		if (object[key] === void 0) object[key] = value;
		else if (Array.isArray(object[key])) object[key].push(value);
		else object[key] = [object[key], value];
	}
	return object;
}
function encodeQueryItem(key, value) {
	if (typeof value === "number" || typeof value === "boolean") value = String(value);
	if (!value) return encodeQueryKey(key);
	if (Array.isArray(value)) return value.map((_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`).join("&");
	return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
	return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}
var PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
var PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
var PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
var TRAILING_SLASH_RE = /\/$|\/\?|\/#/;
var JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
	if (typeof opts === "boolean") opts = { acceptRelative: opts };
	if (opts.strict) return PROTOCOL_STRICT_REGEX.test(inputString);
	return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return input.endsWith("/");
	return TRAILING_SLASH_RE.test(input);
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
	if (!hasTrailingSlash(input, true)) return input || "/";
	let path = input;
	let fragment = "";
	const fragmentIndex = input.indexOf("#");
	if (fragmentIndex !== -1) {
		path = input.slice(0, fragmentIndex);
		fragment = input.slice(fragmentIndex);
	}
	const [s0, ...s] = path.split("?");
	return ((s0.endsWith("/") ? s0.slice(0, -1) : s0) || "/") + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
	if (!respectQueryAndFragment) return input.endsWith("/") ? input : input + "/";
	if (hasTrailingSlash(input, true)) return input || "/";
	let path = input;
	let fragment = "";
	const fragmentIndex = input.indexOf("#");
	if (fragmentIndex !== -1) {
		path = input.slice(0, fragmentIndex);
		fragment = input.slice(fragmentIndex);
		if (!path) return fragment;
	}
	const [s0, ...s] = path.split("?");
	return s0 + "/" + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withBase(input, base) {
	if (isEmptyURL(base) || hasProtocol(input)) return input;
	const _base = withoutTrailingSlash(base);
	if (input.startsWith(_base)) {
		const nextChar = input[_base.length];
		if (!nextChar || nextChar === "/" || nextChar === "?") return input;
	}
	return joinURL(_base, input);
}
function withQuery(input, query) {
	const parsed = parseURL(input);
	parsed.search = stringifyQuery({
		...parseQuery(parsed.search),
		...query
	});
	return stringifyParsedURL(parsed);
}
function isEmptyURL(url) {
	return !url || url === "/";
}
function isNonEmptyURL(url) {
	return url && url !== "/";
}
function joinURL(base, ...input) {
	let url = base || "";
	for (const segment of input.filter((url2) => isNonEmptyURL(url2))) if (url) {
		const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
		url = withTrailingSlash(url) + _segment;
	} else url = segment;
	return url;
}
var protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
	const _specialProtoMatch = input.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
	if (_specialProtoMatch) {
		const [, _proto, _pathname = ""] = _specialProtoMatch;
		return {
			protocol: _proto.toLowerCase(),
			pathname: _pathname,
			href: _proto + _pathname,
			auth: "",
			host: "",
			search: "",
			hash: ""
		};
	}
	if (!hasProtocol(input, { acceptRelative: true })) return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
	const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
	let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
	if (protocol === "file:") path = path.replace(/\/(?=[A-Za-z]:)/, "");
	const { pathname, search, hash } = parsePath(path);
	return {
		protocol: protocol.toLowerCase(),
		auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
		host,
		pathname,
		search,
		hash,
		[protocolRelative]: !protocol
	};
}
function parsePath(input = "") {
	const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
	return {
		pathname,
		search,
		hash
	};
}
function stringifyParsedURL(parsed) {
	const pathname = parsed.pathname || "";
	const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
	const hash = parsed.hash || "";
	const auth = parsed.auth ? parsed.auth + "@" : "";
	const host = parsed.host || "";
	return (parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "") + auth + host + pathname + search + hash;
}
//#endregion
//#region node_modules/ofetch/dist/shared/ofetch.CWycOUEr.mjs
var FetchError = class extends Error {
	constructor(message, opts) {
		super(message, opts);
		this.name = "FetchError";
		if (opts?.cause && !this.cause) this.cause = opts.cause;
	}
};
function createFetchError(ctx) {
	const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
	const method = ctx.request?.method || ctx.options?.method || "GET";
	const url = ctx.request?.url || String(ctx.request) || "/";
	const fetchError = new FetchError(`${`[${method}] ${JSON.stringify(url)}`}: ${ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>"}${errorMessage ? ` ${errorMessage}` : ""}`, ctx.error ? { cause: ctx.error } : void 0);
	for (const key of [
		"request",
		"options",
		"response"
	]) Object.defineProperty(fetchError, key, { get() {
		return ctx[key];
	} });
	for (const [key, refKey] of [
		["data", "_data"],
		["status", "status"],
		["statusCode", "status"],
		["statusText", "statusText"],
		["statusMessage", "statusText"]
	]) Object.defineProperty(fetchError, key, { get() {
		return ctx.response && ctx.response[refKey];
	} });
	return fetchError;
}
var payloadMethods = new Set(Object.freeze([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]));
function isPayloadMethod(method = "GET") {
	return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
	if (value === void 0) return false;
	const t = typeof value;
	if (t === "string" || t === "number" || t === "boolean" || t === null) return true;
	if (t !== "object") return false;
	if (Array.isArray(value)) return true;
	if (value.buffer) return false;
	if (value instanceof FormData || value instanceof URLSearchParams) return false;
	return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
var textTypes = /* @__PURE__ */ new Set([
	"image/svg",
	"application/xml",
	"application/xhtml",
	"application/html"
]);
var JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
	if (!_contentType) return "json";
	const contentType = _contentType.split(";").shift() || "";
	if (JSON_RE.test(contentType)) return "json";
	if (contentType === "text/event-stream") return "stream";
	if (textTypes.has(contentType) || contentType.startsWith("text/")) return "text";
	return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
	const headers = mergeHeaders(input?.headers ?? request?.headers, defaults?.headers, Headers);
	let query;
	if (defaults?.query || defaults?.params || input?.params || input?.query) query = {
		...defaults?.params,
		...defaults?.query,
		...input?.params,
		...input?.query
	};
	return {
		...defaults,
		...input,
		query,
		params: query,
		headers
	};
}
function mergeHeaders(input, defaults, Headers) {
	if (!defaults) return new Headers(input);
	const headers = new Headers(defaults);
	if (input) for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) headers.set(key, value);
	return headers;
}
async function callHooks(context, hooks) {
	if (hooks) if (Array.isArray(hooks)) for (const hook of hooks) await hook(context);
	else await hooks(context);
}
var retryStatusCodes = /* @__PURE__ */ new Set([
	408,
	409,
	425,
	429,
	500,
	502,
	503,
	504
]);
var nullBodyResponses = /* @__PURE__ */ new Set([
	101,
	204,
	205,
	304
]);
function createFetch(globalOptions = {}) {
	const { fetch = globalThis.fetch, Headers = globalThis.Headers, AbortController = globalThis.AbortController } = globalOptions;
	async function onError(context) {
		const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
		if (context.options.retry !== false && !isAbort) {
			let retries;
			if (typeof context.options.retry === "number") retries = context.options.retry;
			else retries = isPayloadMethod(context.options.method) ? 0 : 1;
			const responseCode = context.response && context.response.status || 500;
			if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
				const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
				if (retryDelay > 0) await new Promise((resolve) => setTimeout(resolve, retryDelay));
				return $fetchRaw(context.request, {
					...context.options,
					retry: retries - 1
				});
			}
		}
		const error = createFetchError(context);
		if (Error.captureStackTrace) Error.captureStackTrace(error, $fetchRaw);
		throw error;
	}
	const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
		const context = {
			request: _request,
			options: resolveFetchOptions(_request, _options, globalOptions.defaults, Headers),
			response: void 0,
			error: void 0
		};
		if (context.options.method) context.options.method = context.options.method.toUpperCase();
		if (context.options.onRequest) {
			await callHooks(context, context.options.onRequest);
			if (!(context.options.headers instanceof Headers)) context.options.headers = new Headers(context.options.headers || {});
		}
		if (typeof context.request === "string") {
			if (context.options.baseURL) context.request = withBase(context.request, context.options.baseURL);
			if (context.options.query) {
				context.request = withQuery(context.request, context.options.query);
				delete context.options.query;
			}
			if ("query" in context.options) delete context.options.query;
			if ("params" in context.options) delete context.options.params;
		}
		if (context.options.body && isPayloadMethod(context.options.method)) {
			if (isJSONSerializable(context.options.body)) {
				const contentType = context.options.headers.get("content-type");
				if (typeof context.options.body !== "string") context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(context.options.body).toString() : JSON.stringify(context.options.body);
				if (!contentType) context.options.headers.set("content-type", "application/json");
				if (!context.options.headers.has("accept")) context.options.headers.set("accept", "application/json");
			} else if ("pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || typeof context.options.body.pipe === "function") {
				if (!("duplex" in context.options)) context.options.duplex = "half";
			}
		}
		let abortTimeout;
		if (!context.options.signal && context.options.timeout) {
			const controller = new AbortController();
			abortTimeout = setTimeout(() => {
				const error = /* @__PURE__ */ new Error("[TimeoutError]: The operation was aborted due to timeout");
				error.name = "TimeoutError";
				error.code = 23;
				controller.abort(error);
			}, context.options.timeout);
			context.options.signal = controller.signal;
		}
		try {
			context.response = await fetch(context.request, context.options);
		} catch (error) {
			context.error = error;
			if (context.options.onRequestError) await callHooks(context, context.options.onRequestError);
			return await onError(context);
		} finally {
			if (abortTimeout) clearTimeout(abortTimeout);
		}
		if ((context.response.body || context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD") {
			const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
			switch (responseType) {
				case "json": {
					const data = await context.response.text();
					const parseFunction = context.options.parseResponse || destr;
					context.response._data = parseFunction(data);
					break;
				}
				case "stream":
					context.response._data = context.response.body || context.response._bodyInit;
					break;
				default: context.response._data = await context.response[responseType]();
			}
		}
		if (context.options.onResponse) await callHooks(context, context.options.onResponse);
		if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
			if (context.options.onResponseError) await callHooks(context, context.options.onResponseError);
			return await onError(context);
		}
		return context.response;
	};
	const $fetch = async function $fetch2(request, options) {
		return (await $fetchRaw(request, options))._data;
	};
	$fetch.raw = $fetchRaw;
	$fetch.native = (...args) => fetch(...args);
	$fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
		...globalOptions,
		...customGlobalOptions,
		defaults: {
			...globalOptions.defaults,
			...customGlobalOptions.defaults,
			...defaultOptions
		}
	});
	return $fetch;
}
//#endregion
//#region node_modules/ofetch/dist/index.mjs
var _globalThis = (function() {
	if (typeof globalThis !== "undefined") return globalThis;
	if (typeof self !== "undefined") return self;
	if (typeof window !== "undefined") return window;
	if (typeof global !== "undefined") return global;
	throw new Error("unable to locate global object");
})();
var fetch$1 = _globalThis.fetch ? (...args) => _globalThis.fetch(...args) : () => Promise.reject(/* @__PURE__ */ new Error("[ofetch] global.fetch is not supported!"));
var Headers = _globalThis.Headers;
var AbortController = _globalThis.AbortController;
var ofetch = createFetch({
	fetch: fetch$1,
	Headers,
	AbortController
});
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/errors-Dd6zfYtp.mjs
var e$5;
var t$4 = class extends Error {
	toString() {
		return `${this.type}${this.privyErrorCode ? `-${this.privyErrorCode}` : ""}: ${this.message}${this.cause ? ` [cause: ${this.cause}]` : ""}`;
	}
	constructor(_, e, t) {
		super(_), e instanceof Error && (this.cause = e), this.privyErrorCode = t;
	}
};
var s$3 = class extends t$4 {
	constructor(_, e, t, s, r, a) {
		super(t, s, r), this.type = _, this.status = e, this.data = a;
	}
};
var r$4 = class extends t$4 {
	constructor(_, e, t) {
		super(_, e, t), this.type = "client_error";
	}
};
var a$3 = class extends r$4 {
	constructor() {
		super("Request timed out", void 0, "client_request_timeout");
	}
};
var n$4 = class extends t$4 {
	constructor(_, e, t) {
		super(_, e, t), this.type = "connector_error";
	}
};
var o$2 = (e) => {
	if (e instanceof t$4) return e;
	if (!(e instanceof FetchError)) return E$4(e);
	if (!e.response) return new s$3("api_error", null, e.message, e);
	let { type: r, message: a, error: n, code: o } = e.data;
	return new s$3(r || "ApiError", e.response.status, a || n, e, o, e.data);
}, E$4 = (_) => _ instanceof t$4 ? _ : _ instanceof Error ? new r$4(_.message, _) : new r$4(`Internal error: ${_}`);
var i$3 = ((e$5 = {}).OAUTH_ACCOUNT_SUSPENDED = "oauth_account_suspended", e$5.MISSING_OR_INVALID_PRIVY_APP_ID = "missing_or_invalid_privy_app_id", e$5.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID = "missing_or_invalid_privy_account_id", e$5.MISSING_OR_INVALID_TOKEN = "missing_or_invalid_token", e$5.INVALID_DATA = "invalid_data", e$5.INVALID_CAPTCHA = "invalid_captcha", e$5.LINKED_TO_ANOTHER_USER = "linked_to_another_user", e$5.CANNOT_LINK_MORE_OF_TYPE = "cannot_link_more_of_type", e$5.FAILED_TO_LINK_ACCOUNT = "failed_to_link_account", e$5.FAILED_TO_UPDATE_ACCOUNT = "failed_to_update_account", e$5.USER_EXITED_UPDATE_FLOW = "exited_update_flow", e$5.ALLOWLIST_REJECTED = "allowlist_rejected", e$5.OAUTH_USER_DENIED = "oauth_user_denied", e$5.OAUTH_UNEXPECTED = "oauth_unexpected", e$5.UNKNOWN_AUTH_ERROR = "unknown_auth_error", e$5.USER_EXITED_AUTH_FLOW = "exited_auth_flow", e$5.USER_EXITED_LINK_FLOW = "exited_link_flow", e$5.USER_EXITED_SET_PASSWORD_FLOW = "user_exited_set_password_flow", e$5.MUST_BE_AUTHENTICATED = "must_be_authenticated", e$5.UNKNOWN_CONNECT_WALLET_ERROR = "unknown_connect_wallet_error", e$5.GENERIC_CONNECT_WALLET_ERROR = "generic_connect_wallet_error", e$5.CLIENT_REQUEST_TIMEOUT = "client_request_timeout", e$5.INVALID_CREDENTIALS = "invalid_credentials", e$5.MISSING_MFA_CREDENTIALS = "missing_or_invalid_mfa", e$5.UNKNOWN_MFA_ERROR = "unknown_mfa_error", e$5.EMBEDDED_WALLET_ALREADY_EXISTS = "embedded_wallet_already_exists", e$5.EMBEDDED_WALLET_NOT_FOUND = "embedded_wallet_not_found", e$5.EMBEDDED_WALLET_CREATE_ERROR = "embedded_wallet_create_error", e$5.UNKNOWN_EMBEDDED_WALLET_ERROR = "unknown_embedded_wallet_error", e$5.EMBEDDED_WALLET_PASSWORD_UNCONFIRMED = "embedded_wallet_password_unconfirmed", e$5.EMBEDDED_WALLET_PASSWORD_ALREADY_EXISTS = "embedded_wallet_password_already_exists", e$5.EMBEDDED_WALLET_RECOVERY_ALREADY_EXISTS = "embedded_wallet_recovery_already_exists", e$5.TRANSACTION_FAILURE = "transaction_failure", e$5.UNSUPPORTED_CHAIN_ID = "unsupported_chain_id", e$5.NOT_SUPPORTED = "not_supported", e$5.CAPTCHA_TIMEOUT = "captcha_timeout", e$5.INVALID_MESSAGE = "invalid_message", e$5.UNABLE_TO_SIGN = "unable_to_sign", e$5.CAPTCHA_FAILURE = "captcha_failure", e$5.CAPTCHA_DISABLED = "captcha_disabled", e$5.SESSION_STORAGE_UNAVAILABLE = "session_storage_unavailable", e$5.TOO_MANY_REQUESTS = "too_many_requests", e$5.USER_LIMIT_REACHED = "max_accounts_reached", e$5.DISALLOWED_LOGIN_METHOD = "disallowed_login_method", e$5.DISALLOWED_PLUS_EMAIL = "disallowed_plus_email", e$5.PASSKEY_NOT_ALLOWED = "passkey_not_allowed", e$5.USER_DOES_NOT_EXIST = "user_does_not_exist", e$5.INSUFFICIENT_BALANCE = "insufficient_balance", e$5.ACCOUNT_TRANSFER_REQUIRED = "account_transfer_required", e$5.BUFFER_NOT_DEFINED = "buffer_not_defined", e$5.UNSUPPORTED_WALLET_TYPE = "unsupported_wallet_type", e$5.NO_SOLANA_ACCOUNTS = "no_solana_accounts", e$5.UNKNOWN_FUNDING_ERROR = "unknown_funding_error", e$5);
var d$3 = class extends r$4 {
	constructor() {
		super("Method called before `ready`. Ensure you wait until `ready` is true before calling.");
	}
};
var c$5 = class extends r$4 {
	constructor(_ = "Embedded wallet error", e) {
		super(_, e, "unknown_embedded_wallet_error");
	}
};
var u$4 = class extends r$4 {
	constructor(_ = "User must be authenticated") {
		super(_, void 0, "must_be_authenticated");
	}
};
var l$3 = class extends r$4 {
	constructor(_) {
		super("This application is in development mode and must be upgraded to production to log in new users.", _, "max_accounts_reached");
	}
};
var A$4 = class extends n$4 {
	constructor() {
		super("No Solana accounts found in wallet", void 0, "no_solana_accounts");
	}
};
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/getPublicClient-EuXZUeOE.mjs
var l$2 = (l, s, c, a) => {
	let o = Number(l), d = s.find(((r) => r.id === o));
	if (!d) throw new n$4(`Unsupported chainId ${l}`, 4901);
	let f = n$3(d, c, a.appId);
	if (o === tempo.id || o === tempoModerato.id) {
		let i = o === tempo.id ? tempo : tempoModerato;
		return createPublicClient({
			transport: http(f),
			chain: i
		});
	}
	return createPublicClient({
		transport: http(f),
		chain: d
	});
};
var n$3 = (r, t, p) => {
	let e, l = r.id, s = Number(r.id);
	if (r.rpcUrls.privyWalletOverride && r.rpcUrls.privyWalletOverride.http[0]) e = r.rpcUrls.privyWalletOverride.http[0];
	else if (t.rpcUrls && t.rpcUrls[s]) e = t.rpcUrls[s];
	else if (r.rpcUrls.privy?.http[0]) {
		let t = new URL(r.rpcUrls.privy.http[0]);
		t.searchParams.append("privyAppId", p), e = t.toString();
	} else e = r.rpcUrls.public?.http[0] ? r.rpcUrls.public.http[0] : r.rpcUrls.default?.http[0];
	if (!e) throw new n$4(`No RPC url found for ${l}`);
	return e;
};
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/wallet-connect-BSUQac-m.mjs
var u$3 = (e) => e.isApexWallet ? "Apex Wallet" : e.isAvalanche ? "Core Wallet" : e.isBackpack ? "Backpack" : e.isBifrost ? "Bifrost Wallet" : e.isBitKeep ? "BitKeep" : e.isBitski ? "Bitski" : e.isBlockWallet ? "BlockWallet" : e.isBraveWallet ? "Brave Wallet" : e.isClover ? "Clover" : e.isCoin98 ? "Coin98 Wallet" : e.isCoinbaseWallet ? "Coinbase Wallet" : e.isDawn ? "Dawn Wallet" : e.isDefiant ? "Defiant" : e.isDesig ? "Desig Wallet" : e.isEnkrypt ? "Enkrypt" : e.isExodus ? "Exodus" : e.isFordefi ? "Fordefi" : e.isFrame ? "Frame" : e.isFrontier ? "Frontier Wallet" : e.isGamestop ? "GameStop Wallet" : e.isHaqqWallet ? "HAQQ Wallet" : e.isHyperPay ? "HyperPay Wallet" : e.isImToken ? "ImToken" : e.isHaloWallet ? "Halo Wallet" : e.isKuCoinWallet ? "KuCoin Wallet" : e.isMathWallet ? "MathWallet" : e.isNovaWallet ? "Nova Wallet" : e.isOkxWallet || e.isOKExWallet ? "OKX Wallet" : e.isOneInchIOSWallet || e.isOneInchAndroidWallet ? "1inch Wallet" : e.isOneKey ? "OneKey Wallet" : e.isOpera ? "Opera" : e.isPhantom || "isPhantom" in e ? "Phantom" : e.isPortal ? "Ripio Portal" : e.isRabby ? "Rabby Wallet" : e.isRainbow ? "Rainbow" : e.isSafePal ? "SafePal Wallet" : e.isStatus ? "Status" : e.isSubWallet ? "SubWallet" : e.isTalisman ? "Talisman" : e.isTally || e.isTaho ? "Taho" : e.isTokenPocket ? "TokenPocket" : e.isTokenary ? "Tokenary" : e.isTrust || e.isTrustWallet ? "Trust Wallet" : e.isTTWallet ? "TTWallet" : e.isXDEFI ? "XDEFI Wallet" : e.isZeal ? "Zeal" : e.isZerion ? "Zerion" : e.isMetaMask ? "MetaMask" : void 0, h$1 = (e, t) => {
	if (!e.isMetaMask) return !1;
	if (e.isMetaMask && !t) return !0;
	if (e.isBraveWallet && !e._events && !e._state || "MetaMask" !== u$3(e)) return !1;
	if (e.providers) {
		for (let t of e.providers) if (!h$1(t)) return !1;
	}
	return !0;
}, p$2 = () => {
	let e = window;
	if (!e.ethereum) return !1;
	if (e.ethereum.isCoinbaseWallet) return !0;
	if (e.ethereum.providers) {
		for (let t of e.ethereum.providers) if (t && t.isCoinbaseWallet) return !0;
	}
	return !1;
}, w$2 = (e, t) => {
	let n = [], a = [];
	for (let [s, i] of e.entries()) s < t ? n.push(i) : a.push(i);
	return [n, a];
}, m$2 = (e) => !!String(e).toLowerCase().match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/), f$2 = (e, t) => {
	let n = e.slice(0), a = [];
	for (; n.length;) a.push(n.splice(0, t));
	return a;
}, A$3 = (e, t = 3, n = 4, a = "ethereum") => {
	if (!e) return "";
	let s = "ethereum" === a ? 2 : 0;
	return t + n + s + 3 >= e.length ? e : `${e.slice(0, s + t)}...${e.slice(e.length - n, e.length)}`;
}, y$2 = (e, t = 3, n = 4) => A$3(e, t, n, "solana"), C$2 = (e) => new Promise(((t) => setTimeout(t, e)));
function g$1(e, { interval: t = 100, timeout: n = 5e3 } = {}) {
	return new Promise(((a, s) => {
		let i, l = 0, r = () => {
			l >= n ? s("Max attempts reached without result") : (i = e(), l += t, null == i ? setTimeout(r, t) : a(i));
		};
		r();
	}));
}
var b$2 = (e, t = {}) => {
	let n = t.delayMs || 150, a = t.maxAttempts || 270;
	return new Promise((async (s, i) => {
		let l = !1, r = 0;
		for (; !l && r < a;) {
			if (t.abortSignal?.aborted) return;
			e().then(((e) => {
				l = !0, s(e);
			}), ((...e) => {
				l = !0, i(...e);
			})), r += 1, await C$2(n);
		}
		l || i(Error("Exceeded max attempts before resolving function"));
	}));
}, W$3 = (e) => e.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, ""), E$3 = (e) => "string" == typeof e ? e : "0x" + e.toString(16);
async function T$3({ store: e, walletList: t, externalWalletConfig: n, walletChainType: a, timeout: s = 3e3 }) {
	let i = !1, l = window;
	return new Promise(((r) => {
		function o() {
			if (i) return;
			i = !0, window.removeEventListener("ethereum#initialized", o);
			let s = e.getProviders();
			console.debug("Detected injected providers:", s.map(((e) => e.info)));
			let l = [];
			for (let e of s) t.includes("coinbase_wallet") && "com.coinbase.wallet" === e.info.rdns || "solana-only" === a && "app.phantom" === e.info.rdns || l.push({
				type: e.info.name.toLowerCase().replace(/\s/g, "_"),
				eip6963InjectedProvider: e
			});
			if ("solana-only" !== a) for (let e of function() {
				let e = window, t = e.ethereum;
				if (!t) return [];
				let n = [];
				if (t.providers?.length) for (let e of t.providers) e && n.push(e);
				return n.push(e.ethereum), n;
			}()) {
				let t = u$3(e);
				if (!s.some(((e) => e.info.name === t))) {
					if (h$1(e, !0) && !l.find(((e) => "metamask" === e.type))) {
						l.push({
							type: "metamask",
							legacyInjectedProvider: e
						});
						continue;
					}
					if ("Phantom" === t && !l.find(((e) => "phantom" === e.type))) {
						l.push({
							type: "phantom",
							legacyInjectedProvider: e
						});
						continue;
					}
					if ("Coinbase Wallet" === t && !l.find(((e) => "coinbase_wallet" === e.type && "smartWalletOnly" !== n.coinbaseWallet?.config?.preference?.options))) {
						l.push({
							type: "coinbase_wallet",
							legacyInjectedProvider: e
						});
						continue;
					}
					l.find(((e) => "unknown_browser_extension" === e.type)) || l.push({
						type: "unknown_browser_extension",
						legacyInjectedProvider: e
					});
				}
			}
			r(l);
		}
		l.ethereum ? o() : (window.addEventListener("ethereum#initialized", o, { once: !0 }), setTimeout((() => {
			o();
		}), s));
	}));
}
function v$2(e) {
	return `eip155:${String(Number(e))}`;
}
var D$3 = (t, n, s, i) => {
	let l = Number(t), r = n.find(((e) => e.id === l));
	if (!r) throw new n$4(`Unsupported chainId ${t}`, 4901);
	return n$3(r, s, i);
}, O$3 = (t, n) => {
	let a = Number(t), s = n.find(((e) => e.id === a));
	if (!s) throw new n$4(`Unsupported chainId ${t}`, 4901);
	return s.blockExplorers?.default.url;
}, I$3 = (e) => {
	let t = {
		name: "string",
		version: "string",
		chainId: "uint256",
		verifyingContract: "address",
		salt: "bytes32"
	}, n = e.types.EIP712Domain ?? Object.entries(e.domain).map((([e, n]) => {
		if (null != n && "string" == typeof e && e in t) return {
			name: e,
			type: t[e]
		};
	})).filter(((e) => void 0 !== e));
	return {
		...e,
		types: {
			...e.types,
			EIP712Domain: n
		}
	};
};
function x$2(e, { min: t, max: n }) {
	return Math.min(Math.max(e, t), n);
}
var M$3 = (e) => e?.map(((e) => ({
	signer_id: e.signerId,
	override_policy_ids: e.policyIds
})));
var P$3 = "[Privy:Connectors]";
function _$3(e) {
	if (!e || 0 === Object.keys(e).length) return "";
	let t = Object.entries(e).filter((([, e]) => null != e)).map((([e, t]) => `${e}=${String(t)}`));
	return t.length > 0 ? ` (${t.join(", ")})` : "";
}
var k$3 = new class {
	setEnabled(e) {
		this._enabled = e, e && this.info("Debug logging enabled");
	}
	get enabled() {
		return this._enabled;
	}
	debug(e, t) {
		this._enabled && console.debug(`${P$3} ${e}${_$3(t)}`);
	}
	info(e, t) {
		this._enabled && console.info(`${P$3} ${e}${_$3(t)}`);
	}
	warn(e, t) {
		this._enabled && console.warn(`${P$3} ${e}${_$3(t)}`);
	}
	error(e, t, n) {
		if (!this._enabled) return;
		let a = t instanceof Error ? t.message : t ? String(t) : void 0, s = a ? {
			...n,
			error: a
		} : n;
		console.error(`${P$3} ${e}${_$3(s)}`);
	}
	connectionStart(e, t, n) {
		this.info("Connection attempt started", {
			wallet: e,
			method: t,
			...n
		});
	}
	connectionSuccess(e, t) {
		this.info("Connection successful", {
			wallet: e,
			...t
		});
	}
	connectionFailed(e, t, n) {
		this.error("Connection failed", t, {
			wallet: e,
			...n
		});
	}
	connectorInit(e, t, n) {
		this.debug("Connector initialized", {
			connector: e,
			wallet: t,
			...n
		});
	}
	connectorCreated(e, t, n) {
		this.debug("Connector created", {
			connector: e,
			wallet: t,
			...n
		});
	}
	providerEvent(e, t, n) {
		this.debug(`Provider event: ${e}`, {
			wallet: t,
			...n
		});
	}
	rpcRequest(e, t, n) {
		this.debug(`RPC request: ${e}`, {
			wallet: t,
			...n
		});
	}
	rpcResponse(e, t, n) {
		this.debug(`RPC response: ${e}`, {
			wallet: t,
			...n
		});
	}
	constructor() {
		this._enabled = !1;
	}
}();
var R$3 = class extends n$4 {
	constructor() {
		super("Wallet timeout"), this.type = "wallet_error", k$3.warn("Wallet request timed out");
	}
};
var j$3 = (t) => {
	if (t instanceof n$4) return k$3.debug("Connector error (already formatted)", { error: t.message }), t;
	if ("number" == typeof t?.code) {
		let e = new S$3(t);
		return k$3.debug("Provider RPC error", {
			code: e.code,
			error: e.message
		}), e;
	}
	let n = t instanceof Error ? t.message : String(t);
	return k$3.debug("Unknown connector error", { error: n }), new n$4(n || "Unknown connector error", t);
};
var N$3 = class extends t$4 {
	constructor(e, t, n) {
		super(e), this.type = "provider_error", this.code = t, this.data = n;
	}
};
var S$3 = class extends N$3 {
	constructor(e) {
		super(e.message, e.code, e.data);
		let t = Object.values(n$7).find(((t) => t.eipCode === e.code));
		this.details = t || n$7.UNKNOWN_ERROR, -32002 === e.code && (e.message?.includes("already pending for origin") ? e.message?.includes("wallet_requestPermissions") ? this.details = n$7.E32002_CONNECTION_ALREADY_PENDING : this.details = n$7.E32002_REQUEST_ALREADY_PENDING : e.message?.includes("Already processing") && e.message.includes("eth_requestAccounts") && (this.details = n$7.E32002_WALLET_LOCKED));
	}
};
var F$3 = {
	ERROR_USER_EXISTS: {
		message: "User already exists for this address",
		detail: "Try another address!",
		retryable: !1
	},
	ERROR_TIMED_OUT: {
		message: "Wallet request timed out",
		detail: "Please try connecting again.",
		retryable: !0
	},
	ERROR_WALLET_CONNECTION: {
		message: "Could not log in with wallet",
		detail: "Please try connecting again.",
		retryable: !0
	},
	ERROR_USER_LIMIT_REACHED: {
		message: "Unable to link",
		detail: "You've reached the maximum number of linked wallets.",
		retryable: !1
	},
	...n$7
};
var L$3 = class {
	get(e) {
		let t = localStorage.getItem(e);
		return null === t ? void 0 : JSON.parse(t);
	}
	put(e, t) {
		void 0 !== t ? localStorage.setItem(e, JSON.stringify(t)) : this.del(e);
	}
	del(e) {
		localStorage.removeItem(e);
	}
	getKeys() {
		return Object.entries(localStorage).map((([e]) => e));
	}
};
function z$3() {
	try {
		let e = "privy:__session_storage__test", t = new L$3();
		return t.put(e, "blobby"), t.del(e), !0;
	} catch (e) {
		return !1;
	}
}
var B$3 = "undefined" != typeof window && window.localStorage ? new L$3() : new class {
	get(e) {
		return this._cache[e];
	}
	put(e, t) {
		void 0 !== t ? this._cache[e] = t : this.del(e);
	}
	del(e) {
		delete this._cache[e];
	}
	getKeys() {
		return Object.keys(this._cache);
	}
	constructor() {
		this._cache = {};
	}
}();
var Y$2 = class extends eventemitter3_default {
	constructor(e) {
		super(), this.walletClientType = e, this.connected = !1, this.initialized = !1;
	}
};
var Z$2 = () => {
	let e = B$3.get(S$4);
	return e && Array.isArray(e) && e.map(((e) => ((e) => e && "string" == typeof e.address && "string" == typeof e.connectorType && "string" == typeof e.walletClientType && "number" == typeof e.connectedAt)(e))).every(Boolean) ? e : [];
};
var J$3 = [
	"phantom",
	"glow",
	"solflare",
	"backpack",
	"okx_wallet",
	"walletconnect",
	"mobile_wallet_adapter",
	"jupiter",
	"tokenpocket"
];
function G$2(e) {
	return e.toLowerCase().split(" ").join("_");
}
var U$3 = class extends Y$2 {
	get isInstalled() {
		return !0;
	}
	get wallet() {
		return this._wallet;
	}
	buildConnectedWallet() {
		return this._wallet.accounts.map(((e) => ({
			type: "solana",
			provider: new r$7({
				wallet: this._wallet,
				account: e
			}),
			address: e.address,
			connectedAt: Date.now(),
			walletClientType: this._wallet.name,
			connectorType: this.connectorType,
			imported: !1,
			meta: {
				name: this._wallet.name,
				id: this._wallet.name,
				icon: this._wallet.icon
			},
			isConnected: async () => this._wallet.accounts.length > 0,
			disconnect: async () => {
				await this.disconnect();
			}
		})));
	}
	async syncAccounts() {
		this.wallets = this.buildConnectedWallet(), this.emit("walletsUpdated");
	}
	get walletBranding() {
		return {
			id: H$2(this.wallet) ? "walletconnect_solana" : this.wallet.name,
			name: this.wallet.name,
			icon: this.wallet.icon
		};
	}
	async initialize() {
		k$3.debug("Initializing Solana connector", { wallet: this.walletClientType }), this.subscribeListeners(), await this.syncAccounts(), this.shouldAttemptAutoConnect() && (k$3.debug("Attempting Solana auto-connect", { wallet: this.walletClientType }), await this.wallet.features["standard:connect"]?.connect({ silent: !0 }).catch((() => {})), await this.isConnected() && (k$3.debug("Solana auto-connect successful", { wallet: this.walletClientType }), await this.syncAccounts())), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		if (k$3.connectionStart(this.walletClientType, "solana_adapter", { showPrompt: e.showPrompt }), e.showPrompt) try {
			await this.promptConnection();
		} catch (e) {
			if (0 === this._wallet.accounts.length) throw k$3.warn("Solana wallet connected but has no accounts", { wallet: this.walletClientType }), new A$4();
			throw k$3.connectionFailed(this.walletClientType, e, { method: "solana_adapter" }), e;
		}
		if (!await this.isConnected()) throw k$3.warn("Solana wallet not connected after prompt", { wallet: this.walletClientType }), new A$4();
		await this.syncAccounts();
		let t = await this.getConnectedWallet();
		return t && k$3.connectionSuccess(this.walletClientType), t;
	}
	async getConnectedWallet() {
		return this.wallets.sort(((e, t) => t.connectedAt - e.connectedAt))[0] || null;
	}
	async isConnected() {
		return this._wallet.accounts.length > 0;
	}
	subscribeListeners() {
		this._unsubscribeListeners = this.wallet.features["standard:events"]?.on("change", this.onChange);
	}
	unsubscribeListeners() {
		this._unsubscribeListeners?.();
	}
	shouldAttemptAutoConnect() {
		return !(!this.autoConnectEnabled || !J$3.includes(this.walletClientType)) && ("phantom" !== this.walletClientType || Z$2().some((({ walletClientType: e }) => "phantom" === e)));
	}
	constructor(e, t) {
		super(G$2(H$2(e) ? "walletconnect_solana" : e.name)), this.chainType = "solana", this.connectorType = "solana_adapter", this.disconnect = async () => {
			k$3.debug("Disconnecting Solana wallet", { wallet: this.walletClientType }), await this.wallet.features["standard:disconnect"]?.disconnect().catch(((e) => {
				k$3.error("Error disconnecting Solana wallet", e, { wallet: this.walletClientType });
			})), await this.syncAccounts();
		}, this.promptConnection = async () => {
			k$3.debug("Prompting Solana connection", { wallet: this.walletClientType });
			try {
				await this.wallet.features["standard:connect"]?.connect();
			} catch (e) {
				throw k$3.connectionFailed(this.walletClientType, e, { method: "solana_adapter" }), j$3(e);
			}
		}, this.onChange = () => {
			this.syncAccounts();
		}, this._wallet = e, this.autoConnectEnabled = t, this.wallets = [];
	}
};
function H$2(e) {
	return "isWalletConnectSolana" in e && e.isWalletConnectSolana;
}
var X$2 = ({ style: e, ...t }) => {
	let n = le$1();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)("svg", {
		width: "28",
		height: "28",
		viewBox: "0 0 28 28",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		style: {
			height: "28px",
			width: "28px",
			...e
		},
		...t,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("rect", {
				width: "28",
				height: "28",
				rx: "3",
				fill: "dark" === n?.appearance.palette.colorScheme ? "#3396ff" : "#141414"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("g", {
				clipPath: "url(#clip0_1765_9946)",
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					d: "M8.09448 10.3941C11.3558 7.20196 16.6442 7.20196 19.9055 10.3941L20.2982 10.7782C20.3369 10.8157 20.3677 10.8606 20.3887 10.9102C20.4097 10.9599 20.4206 11.0132 20.4206 11.0671C20.4206 11.121 20.4097 11.1744 20.3887 11.224C20.3677 11.2737 20.3369 11.3186 20.2982 11.3561L18.9554 12.6702C18.9158 12.7086 18.8628 12.7301 18.8077 12.7301C18.7526 12.7301 18.6996 12.7086 18.66 12.6702L18.1198 12.1415C15.8448 9.91503 12.1557 9.91503 9.88015 12.1415L9.30167 12.7075C9.26207 12.7459 9.20909 12.7673 9.15395 12.7673C9.0988 12.7673 9.04582 12.7459 9.00622 12.7075L7.66346 11.3934C7.62475 11.3559 7.59397 11.3109 7.57295 11.2613C7.55193 11.2117 7.5411 11.1583 7.5411 11.1044C7.5411 11.0505 7.55193 10.9971 7.57295 10.9475C7.59397 10.8979 7.62475 10.8529 7.66346 10.8154L8.09448 10.3941ZM22.6829 13.1115L23.8776 14.2814C23.9163 14.319 23.9471 14.3639 23.9681 14.4135C23.9892 14.4632 24 14.5165 24 14.5704C24 14.6243 23.9892 14.6777 23.9681 14.7273C23.9471 14.777 23.9163 14.8219 23.8776 14.8594L18.4893 20.1332C18.4102 20.2101 18.3042 20.2531 18.1938 20.2531C18.0835 20.2531 17.9775 20.2101 17.8984 20.1332L14.0743 16.3901C14.0545 16.3708 14.0279 16.36 14.0003 16.36C13.9726 16.36 13.9461 16.3708 13.9263 16.3901L10.1021 20.1332C10.023 20.2101 9.91703 20.2531 9.8067 20.2531C9.69636 20.2531 9.59038 20.2101 9.51124 20.1332L4.12236 14.8594C4.08365 14.8219 4.05287 14.777 4.03185 14.7273C4.01083 14.6777 4 14.6243 4 14.5704C4 14.5165 4.01083 14.4632 4.03185 14.4135C4.05287 14.3639 4.08365 14.319 4.12236 14.2814L5.31767 13.1115C5.39678 13.0348 5.50265 12.9919 5.61285 12.9919C5.72305 12.9919 5.82892 13.0348 5.90803 13.1115L9.73216 16.8546C9.75194 16.874 9.7785 16.8848 9.80616 16.8848C9.83381 16.8848 9.86037 16.874 9.88015 16.8546L13.7043 13.1115C13.7834 13.0346 13.8894 12.9916 13.9997 12.9916C14.1101 12.9916 14.216 13.0346 14.2952 13.1115L18.1198 16.8546C18.1396 16.874 18.1662 16.8848 18.1938 16.8848C18.2215 16.8848 18.2481 16.874 18.2678 16.8546L22.092 13.1115C22.1711 13.0346 22.2771 12.9916 22.3874 12.9916C22.4977 12.9916 22.6037 13.0346 22.6829 13.1115Z",
					fill: "white"
				})
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("defs", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("clipPath", {
				id: "clip0_1765_9946",
				children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("rect", {
					width: "20",
					height: "12.2531",
					fill: "white",
					transform: "translate(4 8)"
				})
			}) })
		]
	});
}, q$3 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAAHdElNRQfoDAIVODUC+w+GAAAGsUlEQVRYw6WXbYwWVxXHf+fOLAtCXYS2QJdIaClipGCTknXXNqBQMVHbfmhItH4Aral+IAEaG03UxJgYKQJGTUxtDWjaxDSNtcZqIGDwpRuW1oYiVqpdpZSlpC3qysu+PHPP3w/3mXnmeXZbPzjJZO7cefn/z/mfe865xlscq3dGDIguGiHLaMQVLja4s87FShcLo5jtApdddnHexUmHIy475JmdUkPRAQMu7gzT4ljnxJpdk0QPmMFkyAKN2OfOFpc2uuh1J3MZDrjAvXmVEQUuoosRxw642FcEG7IoDxiFxNiu8NYE+vcUYIFYRKKs113bXWx2Z34CoQZsVHOiCZ7mopdzdsFhv8NexEgRDHMxUSNREbh1bwNZwBsFblmfu/a4a6AEENYO5i3AOoEWeEUCF4MOOxBDMQAOk99OJALA2u80sBCwWGBZWG/yRwMaCAbBIAsQTJT3gea1OWfNeaPzvjoHEI85rA8ObtB1v7cIdJkIHgkh9AXpocy0LJjIKvB2wPpZB0v3wkrw5jdNEjeYeMhFX3BAyfn2ke9NUrgB9LrrcZcGJFCld4fWNddXbvbWfWzGR6xJFZsBGh0cBh3bBIxIEGTQ3W0h4NuDaSAzyAxCmGq11Vzf5uaa1aG8p+WFtrEYQGwvjICJkAEqvC+YNmcmMlMNvEaCdrcbyUvQAWDTjVuESHObM6cPGWHmzDwLaEtmzG9Z3qF1zUpXmuuZBb1z4bqeNC6f0WE1NtUTwHzEloiy3BvFisy0sYoLlQtT6XW15md2Qf9SY+2Ngfdca/TMSm/9ewz+/Boc/It45h/i4kSTsKw90SQJsPTvjSZbkWemDW7qTRZ0JEYJWSKxZJ7xmf6M224MzMzbX1s8F1YugjtvMg6eErt/4/z1jUrz1rXUKxnZC2zIg2mdBTK1mFUOKC1fOt/48kdzVixIz86Nij+eEacvpJWyZJ5xy7th8VzjjpuMJfMCW58QL73ekXPVlhsyE+vyzFiplJyauEIyrGIquruMq7qTxk+dcB495rzyTzFepCUWLIFv/kBg081Gd55WUk1IDGFTS89K++TDYxddzKnWcbluHd450xgdh7EGrOo1rr868PMTzqWJRGZ2d8oB/xpL33Xnxl2rjeNn4blXRXduzJ4B5y+28kWscAwXl+yeR654FFZPHoUb710YuPeDOUdPO48di1xptKpeEeHqOcYXNwQKGd88EDk3mqxtxPSfGRlsXRtYt8z4ytPOH/7eqpg1Aso7fYKgK4NPrMpYvsC4/poMA34yVJIQC3sCD9yecdsNyaV5yPj6ryJnR1PAvSNP4J+/1cgDfLbfePaMGGtM7Qdyl12WmKOmXgKKAp54vmBRTxfLrjE+tSYjBPjRM5FrrzIeuD2jf2lLzw8vN4JlfPVp581LsO1DgXv7jSzAiXPw/d+JiYLpjsu26Yfjf5O0rF5WoxsNT9G/bX0XKxakmPjlSee6HlizJJXSX7/oRDc+vjKR+f2wODcKd78/gR8/C9uedF44myJxmhh4OY/ipMQyqaWxmjn95TfEroMFOzbkvG+RceeqViPx1Aln1yEnOow1AnffHCpJAJ5/Vex4UvzptZRdY/O/1dJIS/NkcNmR6MTYah6qzseA4TfFtw4UvHBW1bc/O+7sPhwZHYf/jMODh5yfPudVbXj2TAJ/8XxrOZagNamj4Ei2/GNfuyRxh8t6BG2l15up+MIVODEiFr8rcPS0+O6RBF6mrrEGHHtFzOo2Lo7Dl37hvPQ6mNV6R9JYKgnYWcE37K5HlE2OT/5A0udaPUBHH+BQOMzuNsYLuDyZflTW+fTcmJFDHhJhaZqewMuewXDxcDR9IYyPN6Jj+6K4MF2vV8qBtZJScqVRNi6lpGONVJis5mpKi1WbgwsY+zIsBpcR8mzIZfuTRVZrtdu9odrptR/Xx5XONXJqBmCN0P6YMUQq9WJiwt0Je102WHdbpxSqydMObBWYdwDWLVcqcIMYe3NPjg0Ht84od0Ajju1w2XCr9e6QoqM9V23ZtnmI6cfAMMb9AY0YEHdb6oobEh4y3H3Ize6LsmGvN5IdUnhttdQ9UVrfLk/ljWEZ9wXsqAdQk1EA+O22GcgdZTke/bAs3OPY4HSdcB20HhvVtTMu0jmI8ekAhz2IICj2hKpNqI60NcuIRUHEej1quzubXa2tmZhenrfZmv3YYQ9ipDAIgvHptmblccuDjdRcmjFpWbDi/9ycZjZkRbk5jYztai/AUwiUx+qdEQB/m+25i9lxyvbcjrg45Lmd0uT/3p7/Fw6ODf+WO019AAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI0LTEyLTAyVDIxOjU2OjQ4KzAwOjAwMVpslgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNC0xMi0wMlQyMTo1Njo0OCswMDowMEAH1CoAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjQtMTItMDJUMjE6NTY6NTMrMDA6MDDZv6GRAAAAAElFTkSuQmCC";
//#endregion
//#region node_modules/ua-parser-js/dist/ua-parser.min.js
var require_ua_parser_min = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(window, undefined) {
		"use strict";
		var LIBVERSION = "1.0.41", EMPTY = "", UNKNOWN = "?", FUNC_TYPE = "function", UNDEF_TYPE = "undefined", OBJ_TYPE = "object", STR_TYPE = "string", MAJOR = "major", MODEL = "model", NAME = "name", TYPE = "type", VENDOR = "vendor", VERSION = "version", ARCHITECTURE = "architecture", CONSOLE = "console", MOBILE = "mobile", TABLET = "tablet", SMARTTV = "smarttv", WEARABLE = "wearable", EMBEDDED = "embedded", UA_MAX_LENGTH = 500;
		var AMAZON = "Amazon", APPLE = "Apple", ASUS = "ASUS", BLACKBERRY = "BlackBerry", BROWSER = "Browser", CHROME = "Chrome", EDGE = "Edge", FIREFOX = "Firefox", GOOGLE = "Google", HONOR = "Honor", HUAWEI = "Huawei", LENOVO = "Lenovo", LG = "LG", MICROSOFT = "Microsoft", MOTOROLA = "Motorola", NVIDIA = "Nvidia", ONEPLUS = "OnePlus", OPERA = "Opera", OPPO = "OPPO", SAMSUNG = "Samsung", SHARP = "Sharp", SONY = "Sony", XIAOMI = "Xiaomi", ZEBRA = "Zebra", FACEBOOK = "Facebook", CHROMIUM_OS = "Chromium OS", MAC_OS = "Mac OS", SUFFIX_BROWSER = " Browser";
		var extend = function(regexes, extensions) {
			var mergedRegexes = {};
			for (var i in regexes) if (extensions[i] && extensions[i].length % 2 === 0) mergedRegexes[i] = extensions[i].concat(regexes[i]);
			else mergedRegexes[i] = regexes[i];
			return mergedRegexes;
		}, enumerize = function(arr) {
			var enums = {};
			for (var i = 0; i < arr.length; i++) enums[arr[i].toUpperCase()] = arr[i];
			return enums;
		}, has = function(str1, str2) {
			return typeof str1 === STR_TYPE ? lowerize(str2).indexOf(lowerize(str1)) !== -1 : false;
		}, lowerize = function(str) {
			return str.toLowerCase();
		}, majorize = function(version) {
			return typeof version === STR_TYPE ? version.replace(/[^\d\.]/g, EMPTY).split(".")[0] : undefined;
		}, trim = function(str, len) {
			if (typeof str === STR_TYPE) {
				str = str.replace(/^\s\s*/, EMPTY);
				return typeof len === UNDEF_TYPE ? str : str.substring(0, UA_MAX_LENGTH);
			}
		};
		var rgxMapper = function(ua, arrays) {
			var i = 0, j, k, p, q, matches, match;
			while (i < arrays.length && !matches) {
				var regex = arrays[i], props = arrays[i + 1];
				j = k = 0;
				while (j < regex.length && !matches) {
					if (!regex[j]) break;
					matches = regex[j++].exec(ua);
					if (!!matches) for (p = 0; p < props.length; p++) {
						match = matches[++k];
						q = props[p];
						if (typeof q === OBJ_TYPE && q.length > 0) {
							if (q.length === 2) if (typeof q[1] == FUNC_TYPE) this[q[0]] = q[1].call(this, match);
							else this[q[0]] = q[1];
							else if (q.length === 3) if (typeof q[1] === FUNC_TYPE && !(q[1].exec && q[1].test)) this[q[0]] = match ? q[1].call(this, match, q[2]) : undefined;
							else this[q[0]] = match ? match.replace(q[1], q[2]) : undefined;
							else if (q.length === 4) this[q[0]] = match ? q[3].call(this, match.replace(q[1], q[2])) : undefined;
						} else this[q] = match ? match : undefined;
					}
				}
				i += 2;
			}
		}, strMapper = function(str, map) {
			for (var i in map) if (typeof map[i] === OBJ_TYPE && map[i].length > 0) {
				for (var j = 0; j < map[i].length; j++) if (has(map[i][j], str)) return i === UNKNOWN ? undefined : i;
			} else if (has(map[i], str)) return i === UNKNOWN ? undefined : i;
			return map.hasOwnProperty("*") ? map["*"] : str;
		};
		var oldSafariMap = {
			"1.0": "/8",
			1.2: "/1",
			1.3: "/3",
			"2.0": "/412",
			"2.0.2": "/416",
			"2.0.3": "/417",
			"2.0.4": "/419",
			"?": "/"
		}, windowsVersionMap = {
			ME: "4.90",
			"NT 3.11": "NT3.51",
			"NT 4.0": "NT4.0",
			2e3: "NT 5.0",
			XP: ["NT 5.1", "NT 5.2"],
			Vista: "NT 6.0",
			7: "NT 6.1",
			8: "NT 6.2",
			8.1: "NT 6.3",
			10: ["NT 6.4", "NT 10.0"],
			RT: "ARM"
		};
		var regexes = {
			browser: [
				[/\b(?:crmo|crios)\/([\w\.]+)/i],
				[VERSION, [NAME, "Chrome"]],
				[/edg(?:e|ios|a)?\/([\w\.]+)/i],
				[VERSION, [NAME, "Edge"]],
				[
					/(opera mini)\/([-\w\.]+)/i,
					/(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
					/(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
				],
				[NAME, VERSION],
				[/opios[\/ ]+([\w\.]+)/i],
				[VERSION, [NAME, OPERA + " Mini"]],
				[/\bop(?:rg)?x\/([\w\.]+)/i],
				[VERSION, [NAME, OPERA + " GX"]],
				[/\bopr\/([\w\.]+)/i],
				[VERSION, [NAME, OPERA]],
				[/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
				[VERSION, [NAME, "Baidu"]],
				[/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
				[VERSION, [NAME, "Maxthon"]],
				[
					/(kindle)\/([\w\.]+)/i,
					/(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
					/(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
					/(?:ms|\()(ie) ([\w\.]+)/i,
					/(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,
					/(heytap|ovi|115)browser\/([\d\.]+)/i,
					/(weibo)__([\d\.]+)/i
				],
				[NAME, VERSION],
				[/quark(?:pc)?\/([-\w\.]+)/i],
				[VERSION, [NAME, "Quark"]],
				[/\bddg\/([\w\.]+)/i],
				[VERSION, [NAME, "DuckDuckGo"]],
				[/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
				[VERSION, [NAME, "UC" + BROWSER]],
				[
					/microm.+\bqbcore\/([\w\.]+)/i,
					/\bqbcore\/([\w\.]+).+microm/i,
					/micromessenger\/([\w\.]+)/i
				],
				[VERSION, [NAME, "WeChat"]],
				[/konqueror\/([\w\.]+)/i],
				[VERSION, [NAME, "Konqueror"]],
				[/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
				[VERSION, [NAME, "IE"]],
				[/ya(?:search)?browser\/([\w\.]+)/i],
				[VERSION, [NAME, "Yandex"]],
				[/slbrowser\/([\w\.]+)/i],
				[VERSION, [NAME, "Smart Lenovo " + BROWSER]],
				[/(avast|avg)\/([\w\.]+)/i],
				[[
					NAME,
					/(.+)/,
					"$1 Secure " + BROWSER
				], VERSION],
				[/\bfocus\/([\w\.]+)/i],
				[VERSION, [NAME, FIREFOX + " Focus"]],
				[/\bopt\/([\w\.]+)/i],
				[VERSION, [NAME, OPERA + " Touch"]],
				[/coc_coc\w+\/([\w\.]+)/i],
				[VERSION, [NAME, "Coc Coc"]],
				[/dolfin\/([\w\.]+)/i],
				[VERSION, [NAME, "Dolphin"]],
				[/coast\/([\w\.]+)/i],
				[VERSION, [NAME, OPERA + " Coast"]],
				[/miuibrowser\/([\w\.]+)/i],
				[VERSION, [NAME, "MIUI" + SUFFIX_BROWSER]],
				[/fxios\/([\w\.-]+)/i],
				[VERSION, [NAME, FIREFOX]],
				[/\bqihoobrowser\/?([\w\.]*)/i],
				[VERSION, [NAME, "360"]],
				[/\b(qq)\/([\w\.]+)/i],
				[[
					NAME,
					/(.+)/,
					"$1Browser"
				], VERSION],
				[/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
				[[
					NAME,
					/(.+)/,
					"$1" + SUFFIX_BROWSER
				], VERSION],
				[/samsungbrowser\/([\w\.]+)/i],
				[VERSION, [NAME, SAMSUNG + " Internet"]],
				[/metasr[\/ ]?([\d\.]+)/i],
				[VERSION, [NAME, "Sogou Explorer"]],
				[/(sogou)mo\w+\/([\d\.]+)/i],
				[[NAME, "Sogou Mobile"], VERSION],
				[
					/(electron)\/([\w\.]+) safari/i,
					/(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
					/m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
				],
				[NAME, VERSION],
				[/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
				[NAME],
				[/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
				[VERSION, NAME],
				[/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
				[[NAME, FACEBOOK], VERSION],
				[
					/(Klarna)\/([\w\.]+)/i,
					/(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
					/(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
					/(daum)apps[\/ ]([\w\.]+)/i,
					/safari (line)\/([\w\.]+)/i,
					/\b(line)\/([\w\.]+)\/iab/i,
					/(alipay)client\/([\w\.]+)/i,
					/(twitter)(?:and| f.+e\/([\w\.]+))/i,
					/(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i
				],
				[NAME, VERSION],
				[/\bgsa\/([\w\.]+) .*safari\//i],
				[VERSION, [NAME, "GSA"]],
				[/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
				[VERSION, [NAME, "TikTok"]],
				[/headlesschrome(?:\/([\w\.]+)| )/i],
				[VERSION, [NAME, CHROME + " Headless"]],
				[/ wv\).+(chrome)\/([\w\.]+)/i],
				[[NAME, CHROME + " WebView"], VERSION],
				[/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
				[VERSION, [NAME, "Android " + BROWSER]],
				[/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
				[NAME, VERSION],
				[/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
				[VERSION, [NAME, "Mobile Safari"]],
				[/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
				[VERSION, NAME],
				[/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
				[NAME, [
					VERSION,
					strMapper,
					oldSafariMap
				]],
				[/(webkit|khtml)\/([\w\.]+)/i],
				[NAME, VERSION],
				[/(navigator|netscape\d?)\/([-\w\.]+)/i],
				[[NAME, "Netscape"], VERSION],
				[/(wolvic|librewolf)\/([\w\.]+)/i],
				[NAME, VERSION],
				[/mobile vr; rv:([\w\.]+)\).+firefox/i],
				[VERSION, [NAME, FIREFOX + " Reality"]],
				[
					/ekiohf.+(flow)\/([\w\.]+)/i,
					/(swiftfox)/i,
					/(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
					/(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
					/(firefox)\/([\w\.]+)/i,
					/(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
					/(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
					/\b(links) \(([\w\.]+)/i
				],
				[NAME, [
					VERSION,
					/_/g,
					"."
				]],
				[/(cobalt)\/([\w\.]+)/i],
				[NAME, [
					VERSION,
					/master.|lts./,
					""
				]]
			],
			cpu: [
				[/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
				[[ARCHITECTURE, "amd64"]],
				[/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
				[[ARCHITECTURE, "ia32"]],
				[/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
				[[ARCHITECTURE, "arm64"]],
				[/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
				[[ARCHITECTURE, "armhf"]],
				[/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
				[[ARCHITECTURE, "arm"]],
				[/((ppc|powerpc)(64)?)( mac|;|\))/i],
				[[
					ARCHITECTURE,
					/ower/,
					EMPTY,
					lowerize
				]],
				[/ sun4\w[;\)]/i],
				[[ARCHITECTURE, "sparc"]],
				[/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
				[[ARCHITECTURE, lowerize]]
			],
			device: [
				[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
				[
					MODEL,
					[VENDOR, SAMSUNG],
					[TYPE, TABLET]
				],
				[
					/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
					/samsung[- ]((?!sm-[lr])[-\w]+)/i,
					/sec-(sgh\w+)/i
				],
				[
					MODEL,
					[VENDOR, SAMSUNG],
					[TYPE, MOBILE]
				],
				[/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
				[
					MODEL,
					[VENDOR, APPLE],
					[TYPE, MOBILE]
				],
				[
					/\((ipad);[-\w\),; ]+apple/i,
					/applecoremedia\/[\w\.]+ \((ipad)/i,
					/\b(ipad)\d\d?,\d\d?[;\]].+ios/i
				],
				[
					MODEL,
					[VENDOR, APPLE],
					[TYPE, TABLET]
				],
				[/(macintosh);/i],
				[MODEL, [VENDOR, APPLE]],
				[/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
				[
					MODEL,
					[VENDOR, SHARP],
					[TYPE, MOBILE]
				],
				[/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
				[
					MODEL,
					[VENDOR, HONOR],
					[TYPE, TABLET]
				],
				[/honor([-\w ]+)[;\)]/i],
				[
					MODEL,
					[VENDOR, HONOR],
					[TYPE, MOBILE]
				],
				[/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
				[
					MODEL,
					[VENDOR, HUAWEI],
					[TYPE, TABLET]
				],
				[/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
				[
					MODEL,
					[VENDOR, HUAWEI],
					[TYPE, MOBILE]
				],
				[/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
				[
					[
						MODEL,
						/_/g,
						" "
					],
					[VENDOR, XIAOMI],
					[TYPE, TABLET]
				],
				[
					/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
					/\b; (\w+) build\/hm\1/i,
					/\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
					/\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
					/oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
					/\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
					/ ([\w ]+) miui\/v?\d/i
				],
				[
					[
						MODEL,
						/_/g,
						" "
					],
					[VENDOR, XIAOMI],
					[TYPE, MOBILE]
				],
				[/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
				[
					MODEL,
					[VENDOR, OPPO],
					[TYPE, MOBILE]
				],
				[/\b(opd2(\d{3}a?))(?: bui|\))/i],
				[
					MODEL,
					[
						VENDOR,
						strMapper,
						{
							OnePlus: [
								"304",
								"403",
								"203"
							],
							"*": OPPO
						}
					],
					[TYPE, TABLET]
				],
				[/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
				[
					MODEL,
					[VENDOR, "Vivo"],
					[TYPE, MOBILE]
				],
				[/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
				[
					MODEL,
					[VENDOR, "Realme"],
					[TYPE, MOBILE]
				],
				[
					/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
					/\bmot(?:orola)?[- ](\w*)/i,
					/((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i
				],
				[
					MODEL,
					[VENDOR, MOTOROLA],
					[TYPE, MOBILE]
				],
				[/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
				[
					MODEL,
					[VENDOR, MOTOROLA],
					[TYPE, TABLET]
				],
				[/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
				[
					MODEL,
					[VENDOR, LG],
					[TYPE, TABLET]
				],
				[
					/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
					/\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
					/\blg-?([\d\w]+) bui/i
				],
				[
					MODEL,
					[VENDOR, LG],
					[TYPE, MOBILE]
				],
				[/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
				[
					MODEL,
					[VENDOR, LENOVO],
					[TYPE, TABLET]
				],
				[/(nokia) (t[12][01])/i],
				[
					VENDOR,
					MODEL,
					[TYPE, TABLET]
				],
				[/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
				[
					[
						MODEL,
						/_/g,
						" "
					],
					[TYPE, MOBILE],
					[VENDOR, "Nokia"]
				],
				[/(pixel (c|tablet))\b/i],
				[
					MODEL,
					[VENDOR, GOOGLE],
					[TYPE, TABLET]
				],
				[/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
				[
					MODEL,
					[VENDOR, GOOGLE],
					[TYPE, MOBILE]
				],
				[/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
				[
					MODEL,
					[VENDOR, SONY],
					[TYPE, MOBILE]
				],
				[/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
				[
					[MODEL, "Xperia Tablet"],
					[VENDOR, SONY],
					[TYPE, TABLET]
				],
				[/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
				[
					MODEL,
					[VENDOR, ONEPLUS],
					[TYPE, MOBILE]
				],
				[
					/(alexa)webm/i,
					/(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
					/(kf[a-z]+)( bui|\)).+silk\//i
				],
				[
					MODEL,
					[VENDOR, AMAZON],
					[TYPE, TABLET]
				],
				[/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
				[
					[
						MODEL,
						/(.+)/g,
						"Fire Phone $1"
					],
					[VENDOR, AMAZON],
					[TYPE, MOBILE]
				],
				[/(playbook);[-\w\),; ]+(rim)/i],
				[
					MODEL,
					VENDOR,
					[TYPE, TABLET]
				],
				[/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
				[
					MODEL,
					[VENDOR, BLACKBERRY],
					[TYPE, MOBILE]
				],
				[/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
				[
					MODEL,
					[VENDOR, ASUS],
					[TYPE, TABLET]
				],
				[/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
				[
					MODEL,
					[VENDOR, ASUS],
					[TYPE, MOBILE]
				],
				[/(nexus 9)/i],
				[
					MODEL,
					[VENDOR, "HTC"],
					[TYPE, TABLET]
				],
				[
					/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
					/(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
					/(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
				],
				[
					VENDOR,
					[
						MODEL,
						/_/g,
						" "
					],
					[TYPE, MOBILE]
				],
				[/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
				[
					MODEL,
					[VENDOR, "TCL"],
					[TYPE, TABLET]
				],
				[/(itel) ((\w+))/i],
				[
					[VENDOR, lowerize],
					MODEL,
					[
						TYPE,
						strMapper,
						{
							tablet: ["p10001l", "w7001"],
							"*": "mobile"
						}
					]
				],
				[/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
				[
					MODEL,
					[VENDOR, "Acer"],
					[TYPE, TABLET]
				],
				[/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
				[
					MODEL,
					[VENDOR, "Meizu"],
					[TYPE, MOBILE]
				],
				[/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
				[
					MODEL,
					[VENDOR, "Ulefone"],
					[TYPE, MOBILE]
				],
				[/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
				[
					MODEL,
					[VENDOR, "Energizer"],
					[TYPE, MOBILE]
				],
				[/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
				[
					MODEL,
					[VENDOR, "Cat"],
					[TYPE, MOBILE]
				],
				[/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
				[
					MODEL,
					[VENDOR, "Smartfren"],
					[TYPE, MOBILE]
				],
				[/droid.+; (a(?:015|06[35]|142p?))/i],
				[
					MODEL,
					[VENDOR, "Nothing"],
					[TYPE, MOBILE]
				],
				[/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
				[
					MODEL,
					[VENDOR, "Archos"],
					[TYPE, TABLET]
				],
				[/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
				[
					MODEL,
					[VENDOR, "Archos"],
					[TYPE, MOBILE]
				],
				[/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
				[
					VENDOR,
					MODEL,
					[TYPE, TABLET]
				],
				[
					/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
					/; (hmd|imo) ([\w ]+?)(?: bui|\))/i,
					/(hp) ([\w ]+\w)/i,
					/(microsoft); (lumia[\w ]+)/i,
					/(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,
					/(oppo) ?([\w ]+) bui/i
				],
				[
					VENDOR,
					MODEL,
					[TYPE, MOBILE]
				],
				[
					/(kobo)\s(ereader|touch)/i,
					/(hp).+(touchpad(?!.+tablet)|tablet)/i,
					/(kindle)\/([\w\.]+)/i,
					/(nook)[\w ]+build\/(\w+)/i,
					/(dell) (strea[kpr\d ]*[\dko])/i,
					/(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
					/(trinity)[- ]*(t\d{3}) bui/i,
					/(gigaset)[- ]+(q\w{1,9}) bui/i,
					/(vodafone) ([\w ]+)(?:\)| bui)/i
				],
				[
					VENDOR,
					MODEL,
					[TYPE, TABLET]
				],
				[/(surface duo)/i],
				[
					MODEL,
					[VENDOR, MICROSOFT],
					[TYPE, TABLET]
				],
				[/droid [\d\.]+; (fp\du?)(?: b|\))/i],
				[
					MODEL,
					[VENDOR, "Fairphone"],
					[TYPE, MOBILE]
				],
				[/(u304aa)/i],
				[
					MODEL,
					[VENDOR, "AT&T"],
					[TYPE, MOBILE]
				],
				[/\bsie-(\w*)/i],
				[
					MODEL,
					[VENDOR, "Siemens"],
					[TYPE, MOBILE]
				],
				[/\b(rct\w+) b/i],
				[
					MODEL,
					[VENDOR, "RCA"],
					[TYPE, TABLET]
				],
				[/\b(venue[\d ]{2,7}) b/i],
				[
					MODEL,
					[VENDOR, "Dell"],
					[TYPE, TABLET]
				],
				[/\b(q(?:mv|ta)\w+) b/i],
				[
					MODEL,
					[VENDOR, "Verizon"],
					[TYPE, TABLET]
				],
				[/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
				[
					MODEL,
					[VENDOR, "Barnes & Noble"],
					[TYPE, TABLET]
				],
				[/\b(tm\d{3}\w+) b/i],
				[
					MODEL,
					[VENDOR, "NuVision"],
					[TYPE, TABLET]
				],
				[/\b(k88) b/i],
				[
					MODEL,
					[VENDOR, "ZTE"],
					[TYPE, TABLET]
				],
				[/\b(nx\d{3}j) b/i],
				[
					MODEL,
					[VENDOR, "ZTE"],
					[TYPE, MOBILE]
				],
				[/\b(gen\d{3}) b.+49h/i],
				[
					MODEL,
					[VENDOR, "Swiss"],
					[TYPE, MOBILE]
				],
				[/\b(zur\d{3}) b/i],
				[
					MODEL,
					[VENDOR, "Swiss"],
					[TYPE, TABLET]
				],
				[/\b((zeki)?tb.*\b) b/i],
				[
					MODEL,
					[VENDOR, "Zeki"],
					[TYPE, TABLET]
				],
				[/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
				[
					[VENDOR, "Dragon Touch"],
					MODEL,
					[TYPE, TABLET]
				],
				[/\b(ns-?\w{0,9}) b/i],
				[
					MODEL,
					[VENDOR, "Insignia"],
					[TYPE, TABLET]
				],
				[/\b((nxa|next)-?\w{0,9}) b/i],
				[
					MODEL,
					[VENDOR, "NextBook"],
					[TYPE, TABLET]
				],
				[/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
				[
					[VENDOR, "Voice"],
					MODEL,
					[TYPE, MOBILE]
				],
				[/\b(lvtel\-)?(v1[12]) b/i],
				[
					[VENDOR, "LvTel"],
					MODEL,
					[TYPE, MOBILE]
				],
				[/\b(ph-1) /i],
				[
					MODEL,
					[VENDOR, "Essential"],
					[TYPE, MOBILE]
				],
				[/\b(v(100md|700na|7011|917g).*\b) b/i],
				[
					MODEL,
					[VENDOR, "Envizen"],
					[TYPE, TABLET]
				],
				[/\b(trio[-\w\. ]+) b/i],
				[
					MODEL,
					[VENDOR, "MachSpeed"],
					[TYPE, TABLET]
				],
				[/\btu_(1491) b/i],
				[
					MODEL,
					[VENDOR, "Rotor"],
					[TYPE, TABLET]
				],
				[/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
				[
					MODEL,
					[VENDOR, NVIDIA],
					[TYPE, TABLET]
				],
				[/(sprint) (\w+)/i],
				[
					VENDOR,
					MODEL,
					[TYPE, MOBILE]
				],
				[/(kin\.[onetw]{3})/i],
				[
					[
						MODEL,
						/\./g,
						" "
					],
					[VENDOR, MICROSOFT],
					[TYPE, MOBILE]
				],
				[/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
				[
					MODEL,
					[VENDOR, ZEBRA],
					[TYPE, TABLET]
				],
				[/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
				[
					MODEL,
					[VENDOR, ZEBRA],
					[TYPE, MOBILE]
				],
				[/smart-tv.+(samsung)/i],
				[VENDOR, [TYPE, SMARTTV]],
				[/hbbtv.+maple;(\d+)/i],
				[
					[
						MODEL,
						/^/,
						"SmartTV"
					],
					[VENDOR, SAMSUNG],
					[TYPE, SMARTTV]
				],
				[/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
				[[VENDOR, LG], [TYPE, SMARTTV]],
				[/(apple) ?tv/i],
				[
					VENDOR,
					[MODEL, APPLE + " TV"],
					[TYPE, SMARTTV]
				],
				[/crkey/i],
				[
					[MODEL, CHROME + "cast"],
					[VENDOR, GOOGLE],
					[TYPE, SMARTTV]
				],
				[/droid.+aft(\w+)( bui|\))/i],
				[
					MODEL,
					[VENDOR, AMAZON],
					[TYPE, SMARTTV]
				],
				[/(shield \w+ tv)/i],
				[
					MODEL,
					[VENDOR, NVIDIA],
					[TYPE, SMARTTV]
				],
				[/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
				[
					MODEL,
					[VENDOR, SHARP],
					[TYPE, SMARTTV]
				],
				[/(bravia[\w ]+)( bui|\))/i],
				[
					MODEL,
					[VENDOR, SONY],
					[TYPE, SMARTTV]
				],
				[/(mi(tv|box)-?\w+) bui/i],
				[
					MODEL,
					[VENDOR, XIAOMI],
					[TYPE, SMARTTV]
				],
				[/Hbbtv.*(technisat) (.*);/i],
				[
					VENDOR,
					MODEL,
					[TYPE, SMARTTV]
				],
				[/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
				[
					[VENDOR, trim],
					[MODEL, trim],
					[TYPE, SMARTTV]
				],
				[/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
				[MODEL, [TYPE, SMARTTV]],
				[/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
				[[TYPE, SMARTTV]],
				[/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
				[
					VENDOR,
					MODEL,
					[TYPE, CONSOLE]
				],
				[/droid.+; (shield)( bui|\))/i],
				[
					MODEL,
					[VENDOR, NVIDIA],
					[TYPE, CONSOLE]
				],
				[/(playstation \w+)/i],
				[
					MODEL,
					[VENDOR, SONY],
					[TYPE, CONSOLE]
				],
				[/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
				[
					MODEL,
					[VENDOR, MICROSOFT],
					[TYPE, CONSOLE]
				],
				[/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
				[
					MODEL,
					[VENDOR, SAMSUNG],
					[TYPE, WEARABLE]
				],
				[/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
				[
					VENDOR,
					MODEL,
					[TYPE, WEARABLE]
				],
				[/(ow(?:19|20)?we?[1-3]{1,3})/i],
				[
					MODEL,
					[VENDOR, OPPO],
					[TYPE, WEARABLE]
				],
				[/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
				[
					MODEL,
					[VENDOR, APPLE],
					[TYPE, WEARABLE]
				],
				[/(opwwe\d{3})/i],
				[
					MODEL,
					[VENDOR, ONEPLUS],
					[TYPE, WEARABLE]
				],
				[/(moto 360)/i],
				[
					MODEL,
					[VENDOR, MOTOROLA],
					[TYPE, WEARABLE]
				],
				[/(smartwatch 3)/i],
				[
					MODEL,
					[VENDOR, SONY],
					[TYPE, WEARABLE]
				],
				[/(g watch r)/i],
				[
					MODEL,
					[VENDOR, LG],
					[TYPE, WEARABLE]
				],
				[/droid.+; (wt63?0{2,3})\)/i],
				[
					MODEL,
					[VENDOR, ZEBRA],
					[TYPE, WEARABLE]
				],
				[/droid.+; (glass) \d/i],
				[
					MODEL,
					[VENDOR, GOOGLE],
					[TYPE, WEARABLE]
				],
				[/(pico) (4|neo3(?: link|pro)?)/i],
				[
					VENDOR,
					MODEL,
					[TYPE, WEARABLE]
				],
				[/; (quest( \d| pro)?)/i],
				[
					MODEL,
					[VENDOR, FACEBOOK],
					[TYPE, WEARABLE]
				],
				[/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
				[VENDOR, [TYPE, EMBEDDED]],
				[/(aeobc)\b/i],
				[
					MODEL,
					[VENDOR, AMAZON],
					[TYPE, EMBEDDED]
				],
				[/(homepod).+mac os/i],
				[
					MODEL,
					[VENDOR, APPLE],
					[TYPE, EMBEDDED]
				],
				[/windows iot/i],
				[[TYPE, EMBEDDED]],
				[/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
				[MODEL, [TYPE, MOBILE]],
				[/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
				[MODEL, [TYPE, TABLET]],
				[/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
				[[TYPE, TABLET]],
				[/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
				[[TYPE, MOBILE]],
				[/droid .+?; ([\w\. -]+)( bui|\))/i],
				[MODEL, [VENDOR, "Generic"]]
			],
			engine: [
				[/windows.+ edge\/([\w\.]+)/i],
				[VERSION, [NAME, EDGE + "HTML"]],
				[/(arkweb)\/([\w\.]+)/i],
				[NAME, VERSION],
				[/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
				[VERSION, [NAME, "Blink"]],
				[
					/(presto)\/([\w\.]+)/i,
					/(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
					/ekioh(flow)\/([\w\.]+)/i,
					/(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
					/(icab)[\/ ]([23]\.[\d\.]+)/i,
					/\b(libweb)/i
				],
				[NAME, VERSION],
				[/ladybird\//i],
				[[NAME, "LibWeb"]],
				[/rv\:([\w\.]{1,9})\b.+(gecko)/i],
				[VERSION, NAME]
			],
			os: [
				[/microsoft (windows) (vista|xp)/i],
				[NAME, VERSION],
				[/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
				[NAME, [
					VERSION,
					strMapper,
					windowsVersionMap
				]],
				[
					/windows nt 6\.2; (arm)/i,
					/windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
					/(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
				],
				[[
					VERSION,
					strMapper,
					windowsVersionMap
				], [NAME, "Windows"]],
				[
					/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
					/(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
					/cfnetwork\/.+darwin/i
				],
				[[
					VERSION,
					/_/g,
					"."
				], [NAME, "iOS"]],
				[/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
				[[NAME, MAC_OS], [
					VERSION,
					/_/g,
					"."
				]],
				[/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
				[VERSION, NAME],
				[/(ubuntu) ([\w\.]+) like android/i],
				[[
					NAME,
					/(.+)/,
					"$1 Touch"
				], VERSION],
				[/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
				[NAME, VERSION],
				[/\(bb(10);/i],
				[VERSION, [NAME, BLACKBERRY]],
				[/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
				[VERSION, [NAME, "Symbian"]],
				[/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
				[VERSION, [NAME, FIREFOX + " OS"]],
				[/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
				[VERSION, [NAME, "webOS"]],
				[/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
				[VERSION, [NAME, "watchOS"]],
				[/crkey\/([\d\.]+)/i],
				[VERSION, [NAME, CHROME + "cast"]],
				[/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
				[[NAME, CHROMIUM_OS], VERSION],
				[
					/panasonic;(viera)/i,
					/(netrange)mmh/i,
					/(nettv)\/(\d+\.[\w\.]+)/i,
					/(nintendo|playstation) ([wids345portablevuch]+)/i,
					/(xbox); +xbox ([^\);]+)/i,
					/\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
					/(mint)[\/\(\) ]?(\w*)/i,
					/(mageia|vectorlinux)[; ]/i,
					/([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
					/(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,
					/(gnu) ?([\w\.]*)/i,
					/\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
					/(haiku) (\w+)/i
				],
				[NAME, VERSION],
				[/(sunos) ?([\w\.\d]*)/i],
				[[NAME, "Solaris"], VERSION],
				[
					/((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
					/(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
					/\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
					/(unix) ?([\w\.]*)/i
				],
				[NAME, VERSION]
			]
		};
		var UAParser = function(ua, extensions) {
			if (typeof ua === OBJ_TYPE) {
				extensions = ua;
				ua = undefined;
			}
			if (!(this instanceof UAParser)) return new UAParser(ua, extensions).getResult();
			var _navigator = typeof window !== UNDEF_TYPE && window.navigator ? window.navigator : undefined;
			var _ua = ua || (_navigator && _navigator.userAgent ? _navigator.userAgent : EMPTY);
			var _uach = _navigator && _navigator.userAgentData ? _navigator.userAgentData : undefined;
			var _rgxmap = extensions ? extend(regexes, extensions) : regexes;
			var _isSelfNav = _navigator && _navigator.userAgent == _ua;
			this.getBrowser = function() {
				var _browser = {};
				_browser[NAME] = undefined;
				_browser[VERSION] = undefined;
				rgxMapper.call(_browser, _ua, _rgxmap.browser);
				_browser[MAJOR] = majorize(_browser[VERSION]);
				if (_isSelfNav && _navigator && _navigator.brave && typeof _navigator.brave.isBrave == FUNC_TYPE) _browser[NAME] = "Brave";
				return _browser;
			};
			this.getCPU = function() {
				var _cpu = {};
				_cpu[ARCHITECTURE] = undefined;
				rgxMapper.call(_cpu, _ua, _rgxmap.cpu);
				return _cpu;
			};
			this.getDevice = function() {
				var _device = {};
				_device[VENDOR] = undefined;
				_device[MODEL] = undefined;
				_device[TYPE] = undefined;
				rgxMapper.call(_device, _ua, _rgxmap.device);
				if (_isSelfNav && !_device[TYPE] && _uach && _uach.mobile) _device[TYPE] = MOBILE;
				if (_isSelfNav && _device[MODEL] == "Macintosh" && _navigator && typeof _navigator.standalone !== UNDEF_TYPE && _navigator.maxTouchPoints && _navigator.maxTouchPoints > 2) {
					_device[MODEL] = "iPad";
					_device[TYPE] = TABLET;
				}
				return _device;
			};
			this.getEngine = function() {
				var _engine = {};
				_engine[NAME] = undefined;
				_engine[VERSION] = undefined;
				rgxMapper.call(_engine, _ua, _rgxmap.engine);
				return _engine;
			};
			this.getOS = function() {
				var _os = {};
				_os[NAME] = undefined;
				_os[VERSION] = undefined;
				rgxMapper.call(_os, _ua, _rgxmap.os);
				if (_isSelfNav && !_os[NAME] && _uach && _uach.platform && _uach.platform != "Unknown") _os[NAME] = _uach.platform.replace(/chrome os/i, CHROMIUM_OS).replace(/macos/i, MAC_OS);
				return _os;
			};
			this.getResult = function() {
				return {
					ua: this.getUA(),
					browser: this.getBrowser(),
					engine: this.getEngine(),
					os: this.getOS(),
					device: this.getDevice(),
					cpu: this.getCPU()
				};
			};
			this.getUA = function() {
				return _ua;
			};
			this.setUA = function(ua) {
				_ua = typeof ua === STR_TYPE && ua.length > UA_MAX_LENGTH ? trim(ua, UA_MAX_LENGTH) : ua;
				return this;
			};
			this.setUA(_ua);
			return this;
		};
		UAParser.VERSION = LIBVERSION;
		UAParser.BROWSER = enumerize([
			NAME,
			VERSION,
			MAJOR
		]);
		UAParser.CPU = enumerize([ARCHITECTURE]);
		UAParser.DEVICE = enumerize([
			MODEL,
			VENDOR,
			TYPE,
			CONSOLE,
			MOBILE,
			SMARTTV,
			TABLET,
			WEARABLE,
			EMBEDDED
		]);
		UAParser.ENGINE = UAParser.OS = enumerize([NAME, VERSION]);
		if (typeof exports !== UNDEF_TYPE) {
			if (typeof module !== UNDEF_TYPE && module.exports) exports = module.exports = UAParser;
			exports.UAParser = UAParser;
		} else if (typeof define === FUNC_TYPE && define.amd) define(function() {
			return UAParser;
		});
		else if (typeof window !== UNDEF_TYPE) window.UAParser = UAParser;
		var $ = typeof window !== UNDEF_TYPE && (window.jQuery || window.Zepto);
		if ($ && !$.ua) {
			var parser = new UAParser();
			$.ua = parser.getResult();
			$.ua.get = function() {
				return parser.getUA();
			};
			$.ua.set = function(ua) {
				parser.setUA(ua);
				var result = parser.getResult();
				for (var prop in result) $.ua[prop] = result[prop];
			};
		}
	})(typeof window === "object" ? window : exports);
}));
//#endregion
//#region node_modules/react-device-detect/dist/lib.js
var require_lib = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	function _interopDefault(ex) {
		return ex && typeof ex === "object" && "default" in ex ? ex["default"] : ex;
	}
	_interopDefault(require_react());
	var ClientUAInstance = new (require_ua_parser_min())();
	var browser = ClientUAInstance.getBrowser();
	ClientUAInstance.getCPU();
	var device = ClientUAInstance.getDevice();
	var engine = ClientUAInstance.getEngine();
	var os = ClientUAInstance.getOS();
	var ua = ClientUAInstance.getUA();
	var DeviceTypes = {
		Mobile: "mobile",
		Tablet: "tablet",
		SmartTv: "smarttv",
		Console: "console",
		Wearable: "wearable",
		Embedded: "embedded",
		Browser: void 0
	};
	var BrowserTypes = {
		Chrome: "Chrome",
		Firefox: "Firefox",
		Opera: "Opera",
		Yandex: "Yandex",
		Safari: "Safari",
		InternetExplorer: "Internet Explorer",
		Edge: "Edge",
		Chromium: "Chromium",
		Ie: "IE",
		MobileSafari: "Mobile Safari",
		EdgeChromium: "Edge Chromium",
		MIUI: "MIUI Browser",
		SamsungBrowser: "Samsung Browser"
	};
	var OsTypes = {
		IOS: "iOS",
		Android: "Android",
		WindowsPhone: "Windows Phone",
		Windows: "Windows",
		MAC_OS: "Mac OS"
	};
	var setDefaults = function setDefaults(p) {
		var d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "none";
		return p ? p : d;
	};
	var getNavigatorInstance = function getNavigatorInstance() {
		if (typeof window !== "undefined") {
			if (window.navigator || navigator) return window.navigator || navigator;
		}
		return false;
	};
	var isIOS13Check = function isIOS13Check(type) {
		var nav = getNavigatorInstance();
		return nav && nav.platform && (nav.platform.indexOf(type) !== -1 || nav.platform === "MacIntel" && nav.maxTouchPoints > 1 && !window.MSStream);
	};
	var isMobileType = function isMobileType(_ref) {
		return _ref.type === DeviceTypes.Mobile;
	};
	var isTabletType = function isTabletType(_ref2) {
		return _ref2.type === DeviceTypes.Tablet;
	};
	var isMobileAndTabletType = function isMobileAndTabletType(_ref3) {
		var type = _ref3.type;
		return type === DeviceTypes.Mobile || type === DeviceTypes.Tablet;
	};
	var isSmartTVType = function isSmartTVType(_ref4) {
		return _ref4.type === DeviceTypes.SmartTv;
	};
	var isBrowserType = function isBrowserType(_ref5) {
		return _ref5.type === DeviceTypes.Browser;
	};
	var isWearableType = function isWearableType(_ref6) {
		return _ref6.type === DeviceTypes.Wearable;
	};
	var isConsoleType = function isConsoleType(_ref7) {
		return _ref7.type === DeviceTypes.Console;
	};
	var isEmbeddedType = function isEmbeddedType(_ref8) {
		return _ref8.type === DeviceTypes.Embedded;
	};
	var getMobileVendor = function getMobileVendor(_ref9) {
		var vendor = _ref9.vendor;
		return setDefaults(vendor);
	};
	var getMobileModel = function getMobileModel(_ref10) {
		var model = _ref10.model;
		return setDefaults(model);
	};
	var getDeviceType = function getDeviceType(_ref11) {
		var type = _ref11.type;
		return setDefaults(type, "browser");
	};
	var isAndroidType = function isAndroidType(_ref12) {
		return _ref12.name === OsTypes.Android;
	};
	var isWindowsType = function isWindowsType(_ref13) {
		return _ref13.name === OsTypes.Windows;
	};
	var isMacOsType = function isMacOsType(_ref14) {
		return _ref14.name === OsTypes.MAC_OS;
	};
	var isWinPhoneType = function isWinPhoneType(_ref15) {
		return _ref15.name === OsTypes.WindowsPhone;
	};
	var isIOSType = function isIOSType(_ref16) {
		return _ref16.name === OsTypes.IOS;
	};
	var getOsVersion = function getOsVersion(_ref17) {
		var version = _ref17.version;
		return setDefaults(version);
	};
	var getOsName = function getOsName(_ref18) {
		var name = _ref18.name;
		return setDefaults(name);
	};
	var isChromeType = function isChromeType(_ref19) {
		return _ref19.name === BrowserTypes.Chrome;
	};
	var isFirefoxType = function isFirefoxType(_ref20) {
		return _ref20.name === BrowserTypes.Firefox;
	};
	var isChromiumType = function isChromiumType(_ref21) {
		return _ref21.name === BrowserTypes.Chromium;
	};
	var isEdgeType = function isEdgeType(_ref22) {
		return _ref22.name === BrowserTypes.Edge;
	};
	var isYandexType = function isYandexType(_ref23) {
		return _ref23.name === BrowserTypes.Yandex;
	};
	var isSafariType = function isSafariType(_ref24) {
		var name = _ref24.name;
		return name === BrowserTypes.Safari || name === BrowserTypes.MobileSafari;
	};
	var isMobileSafariType = function isMobileSafariType(_ref25) {
		return _ref25.name === BrowserTypes.MobileSafari;
	};
	var isOperaType = function isOperaType(_ref26) {
		return _ref26.name === BrowserTypes.Opera;
	};
	var isIEType = function isIEType(_ref27) {
		var name = _ref27.name;
		return name === BrowserTypes.InternetExplorer || name === BrowserTypes.Ie;
	};
	var isMIUIType = function isMIUIType(_ref28) {
		return _ref28.name === BrowserTypes.MIUI;
	};
	var isSamsungBrowserType = function isSamsungBrowserType(_ref29) {
		return _ref29.name === BrowserTypes.SamsungBrowser;
	};
	var getBrowserFullVersion = function getBrowserFullVersion(_ref30) {
		var version = _ref30.version;
		return setDefaults(version);
	};
	var getBrowserVersion = function getBrowserVersion(_ref31) {
		var major = _ref31.major;
		return setDefaults(major);
	};
	var getBrowserName = function getBrowserName(_ref32) {
		var name = _ref32.name;
		return setDefaults(name);
	};
	var getEngineName = function getEngineName(_ref33) {
		var name = _ref33.name;
		return setDefaults(name);
	};
	var getEngineVersion = function getEngineVersion(_ref34) {
		var version = _ref34.version;
		return setDefaults(version);
	};
	var isElectronType = function isElectronType() {
		var nav = getNavigatorInstance();
		var ua = nav && nav.userAgent && nav.userAgent.toLowerCase();
		return typeof ua === "string" ? /electron/.test(ua) : false;
	};
	var isEdgeChromiumType = function isEdgeChromiumType(ua) {
		return typeof ua === "string" && ua.indexOf("Edg/") !== -1;
	};
	var getIOS13 = function getIOS13() {
		var nav = getNavigatorInstance();
		return nav && (/iPad|iPhone|iPod/.test(nav.platform) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1) && !window.MSStream;
	};
	var getIPad13 = function getIPad13() {
		return isIOS13Check("iPad");
	};
	var getIphone13 = function getIphone13() {
		return isIOS13Check("iPhone");
	};
	var getIPod13 = function getIPod13() {
		return isIOS13Check("iPod");
	};
	var getUseragent = function getUseragent(userAg) {
		return setDefaults(userAg);
	};
	isSmartTVType(device);
	isConsoleType(device);
	isWearableType(device);
	isEmbeddedType(device);
	isMobileSafariType(browser) || getIPad13();
	isChromiumType(browser);
	var isMobile = isMobileAndTabletType(device) || getIPad13();
	isMobileType(device);
	isTabletType(device) || getIPad13();
	isBrowserType(device);
	isBrowserType(device);
	var isAndroid = isAndroidType(os);
	isWinPhoneType(os);
	var isIOS = isIOSType(os) || getIPad13();
	isChromeType(browser);
	var isFirefox = isFirefoxType(browser);
	var isSafari = isSafariType(browser);
	isOperaType(browser);
	isIEType(browser);
	getOsVersion(os);
	getOsName(os);
	getBrowserFullVersion(browser);
	getBrowserVersion(browser);
	getBrowserName(browser);
	getMobileVendor(device);
	getMobileModel(device);
	getEngineName(engine);
	getEngineVersion(engine);
	getUseragent(ua);
	isEdgeType(browser) || isEdgeChromiumType(ua);
	isYandexType(browser);
	getDeviceType(device);
	getIOS13();
	getIPad13();
	getIphone13();
	getIPod13();
	isElectronType();
	isEdgeChromiumType(ua);
	isEdgeType(browser) && isEdgeChromiumType(ua);
	isWindowsType(os);
	isMacOsType(os);
	isMIUIType(browser);
	isSamsungBrowserType(browser);
	exports.isAndroid = isAndroid;
	exports.isFirefox = isFirefox;
	exports.isIOS = isIOS;
	exports.isMobile = isMobile;
	exports.isSafari = isSafari;
}));
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/index-DYwrlAcV.mjs
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var k$2 = create((() => ({
	listings: [],
	loading: !1
}))), _$2 = k$2.setState, x$1 = (e) => k$2.getState().listings.find((({ slug: t }) => j$2(t) === j$2(e))), T$2 = (e) => {
	let t;
	try {
		t = new URL(e).hostname;
	} catch (e) {
		return;
	}
	return k$2.getState().listings.find((({ homepage: e }) => {
		let n;
		try {
			n = new URL(e).hostname;
		} catch (e) {
			return !1;
		}
		return t.includes(n);
	}));
}, z$2 = (t = !0) => {
	let i = le$1(), a = k$2(((e) => e.listings)), l = k$2(((e) => e.loading)), s = !!a.length;
	return (0, import_react.useEffect)((() => {
		t && !s && (_$2({
			listings: [],
			loading: !0
		}), (async (e) => {
			let t = new URL("v3/wallets", "https://explorer-api.walletconnect.com");
			t.searchParams.append("projectId", e);
			let n = await fetch(t);
			return n.ok ? Object.values((await n.json()).listings).sort((({ slug: e }, { slug: t }) => "rainbow" === e && "metamask" === t ? 1 : "metamask" === e || "rainbow" === e ? -1 : 1)) : (console.debug(`Failed to fetch WalletConnect listings: ${await n.text().catch((() => "No response."))}`), []);
		})(i.walletConnectCloudProjectId).then(((e) => _$2({
			listings: e,
			loading: !1
		}))).catch(((e) => {
			console.error(e), _$2({
				listings: [],
				loading: !1
			});
		})));
	}), [
		t,
		s,
		i.walletConnectCloudProjectId
	]), {
		listings: a,
		loading: l
	};
}, P$2 = (e) => {
	let { listings: t } = z$2();
	return t.find((({ slug: t }) => j$2(t) === j$2(e)));
};
function j$2(e) {
	return "cryptocom" === e ? "cryptocom-defi" : "binance" === e ? "binance-defi" : e.replace(/[-_]wallet$/, "");
}
function I$2(e) {
	return [
		"wallet_connect",
		"backpack",
		"binance",
		"binanceus",
		"bitget_wallet",
		"bybit_wallet",
		"cryptocom",
		"haha_wallet",
		"jupiter",
		"metamask",
		"okx_wallet",
		"phantom",
		"rabby_wallet",
		"rainbow",
		"ronin_wallet",
		"safe",
		"solflare",
		"uniswap",
		"zerion",
		"kraken_wallet"
	].some(((t) => e?.includes(t)));
}
function S$2(e) {
	return "ethereum" === e.type;
}
function E$2(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) {
		let i = e[n], a = t[n];
		if (i?.address !== a?.address || i && a && S$2(i) && S$2(a) && i?.chainId !== a?.chainId || i?.connectorType !== a?.connectorType || i?.connectedAt !== a?.connectedAt || i?.walletClientType !== a?.walletClientType || i?.isConnected !== a?.isConnected || i?.linked !== a?.linked) return !1;
	}
	return !0;
}
var N$2 = (e, t) => e.rpcTimeouts && e.rpcTimeouts[t] || 12e4;
function L$2(e) {
	return "ethereum" === e.chainType;
}
var $$2 = class extends Y$2 {
	buildConnectedWallet(e, t, n, i) {
		let a = async () => !!this.wallets.find(((t) => getAddress(t.address) === getAddress(e)));
		return {
			type: "ethereum",
			address: getAddress(e),
			chainId: t,
			meta: n,
			imported: i,
			switchChain: async (n) => {
				let i, l;
				if (!a) throw new n$4("Wallet is not currently connected.");
				let s = this.wallets.find(((t) => getAddress(t.address) === getAddress(e)))?.chainId;
				if (!s) throw new n$4("Unable to determine current chainId.");
				if ("number" == typeof n ? (i = `0x${n.toString(16)}`, l = n) : (i = n, l = Number(n)), s === v$2(i)) return;
				let r = this.chains.find(((e) => e.id === l));
				if (!r) throw new n$4(`Unsupported chainId: ${n}`);
				let h = async () => {
					await this.proxyProvider.request({
						method: "wallet_switchEthereumChain",
						params: [{ chainId: i }]
					});
				};
				try {
					return await h();
				} catch (e) {
					if (((e, t) => {
						switch (t) {
							case "coinbase_wallet":
							case "base_account": return e.message.includes("addEthereumChain");
							case "rabby_wallet": return e.message.includes("Unrecognized chain ID");
							default: return 4902 === e.code || e.message?.includes("4902");
						}
					})(e, this.walletClientType)) return "rabby_wallet" === this.walletClientType && await C$2(300), await this.proxyProvider.request({
						method: "wallet_addEthereumChain",
						params: [{
							chainId: i,
							chainName: r.name,
							nativeCurrency: r.nativeCurrency,
							rpcUrls: [r.rpcUrls.default?.http[0] ?? ""],
							blockExplorerUrls: [r.blockExplorers?.default.url ?? ""]
						}]
					}), h();
					if ("rainbow" === this.walletClientType && e.message?.includes("wallet_switchEthereumChain")) throw new n$4(`Rainbow does not support the chainId ${t}`);
					throw e;
				}
			},
			connectedAt: Date.now(),
			walletClientType: this.walletClientType,
			connectorType: this.connectorType,
			isConnected: a,
			getEthereumProvider: async () => {
				if (!await a()) throw new n$4("Wallet is not currently connected.");
				return this.proxyProvider;
			},
			sign: async (e) => {
				if (!await a()) throw new n$4("Wallet is not currently connected.");
				return await this.sign(e);
			},
			disconnect: () => {
				this.disconnect();
			}
		};
	}
	async syncAccounts(e) {
		let t;
		k$3.debug("Syncing accounts", { wallet: this.walletClientType });
		let n = e;
		try {
			if (void 0 === n) {
				k$3.rpcRequest("eth_accounts", this.walletClientType);
				let e = await b$2((() => this.proxyProvider.request({ method: "eth_accounts" })), {
					maxAttempts: 10,
					delayMs: 500
				});
				k$3.rpcResponse("eth_accounts", this.walletClientType), Array.isArray(e) && (n = e);
			}
		} catch (e) {
			k$3.warn("Wallet did not respond to eth_accounts, using prefetched accounts", { wallet: this.walletClientType });
		}
		if (!n || !Array.isArray(n) || n.length <= 0 || !n[0]) return void k$3.debug("No accounts found", { wallet: this.walletClientType });
		let i = n[0];
		if (!isAddress(i)) return;
		let r = getAddress(i), c = [];
		if ("privy" === this.walletClientType) {
			let e = B$3.get(W$4(r));
			this.chains.find(((t) => t.id === Number(e))) || (B$3.del(W$4(r)), e = null), t = e || `0x${this.defaultChain.id.toString(16)}`;
			try {
				await this.proxyProvider.request({
					method: "wallet_switchEthereumChain",
					params: [{ chainId: t }]
				});
			} catch (e) {
				k$3.warn("Unable to switch embedded wallet chain on initialization", {
					wallet: this.walletClientType,
					chainId: t
				});
			}
		} else try {
			k$3.rpcRequest("eth_chainId", this.walletClientType);
			let e = await b$2((() => this.proxyProvider.request({ method: "eth_chainId" })), {
				maxAttempts: 10,
				delayMs: 500
			});
			if (k$3.rpcResponse("eth_chainId", this.walletClientType), "string" == typeof e) t = e;
			else {
				if ("number" != typeof e) throw Error("Invalid chainId returned from provider");
				t = `0x${e.toString(16)}`;
			}
		} catch (e) {
			k$3.warn("Failed to get chainId from provider, using default", {
				wallet: this.walletClientType,
				defaultChainId: "0x1"
			}), t = "0x1";
		}
		let h = v$2(t);
		if (!c.find(((e) => getAddress(e.address) === r))) {
			let e = {
				name: this.walletBranding.name,
				icon: this.walletBranding.icon,
				id: this.walletBranding.id
			};
			c.push(this.buildConnectedWallet(getAddress(i), h, e, "embedded_imported" === this.connectorType));
		}
		E$2(c, this.wallets) || (k$3.debug("Wallets updated", {
			wallet: this.walletClientType,
			address: r,
			chainId: h
		}), this.wallets = c, this.emit("walletsUpdated"));
	}
	async getConnectedWallet() {
		let e = await this.proxyProvider.request({ method: "eth_accounts" });
		return this.wallets.sort(((e, t) => t.connectedAt - e.connectedAt)).find(((t) => e.find(((e) => getAddress(e) === getAddress(t.address))))) || null;
	}
	async isConnected() {
		let e = await this.proxyProvider.request({ method: "eth_accounts" });
		return Array.isArray(e) && e.length > 0;
	}
	async sign(e) {
		return await this.connect({ showPrompt: !1 }), this.proxyProvider.request({
			method: "personal_sign",
			params: [toHex(e), this.wallets[0]?.address]
		});
	}
	subscribeListeners() {
		this.proxyProvider.on("accountsChanged", this.onAccountsChanged), this.proxyProvider.on("chainChanged", this.onChainChanged), this.proxyProvider.on("disconnect", this.onDisconnect), this.proxyProvider.on("connect", this.onConnect);
	}
	unsubscribeListeners() {
		this.proxyProvider.removeListener("accountsChanged", this.onAccountsChanged), this.proxyProvider.removeListener("chainChanged", this.onChainChanged), this.proxyProvider.removeListener("disconnect", this.onDisconnect), this.proxyProvider.removeListener("connect", this.onConnect);
	}
	constructor(e, t, n, i) {
		super(e), this.chainType = "ethereum", this.onAccountsChanged = (e) => {
			k$3.providerEvent("accountsChanged", this.walletClientType, { accountsCount: e.length }), 0 === e.length ? this.onDisconnect() : this.syncAccounts(e);
		}, this.onChainChanged = (e) => {
			k$3.providerEvent("chainChanged", this.walletClientType, { chainId: e }), this.wallets.forEach(((t) => {
				t.chainId = v$2(e), "privy" === this.walletClientType && B$3.put(W$4(t.address), e);
			})), this.emit("walletsUpdated");
		}, this.onDisconnect = () => {
			k$3.providerEvent("disconnect", this.walletClientType), this.connected = !1, this.wallets = [], this.emit("walletsUpdated");
		}, this.onConnect = async () => {
			k$3.providerEvent("connect", this.walletClientType), "base_account" === this.connectorType && this.connected || (this.connected = !0, "coinbase_wallet" === this.connectorType && await C$2(500), this.syncAccounts());
		}, this.wallets = [], this.walletClientType = e, this.chains = t, this.defaultChain = n, this.rpcConfig = i, this.rpcTimeoutDuration = N$2(i, e), this.connected = !1, this.initialized = !1;
	}
};
var U$2 = class {
	on(e, t) {
		if (this.walletProvider) return this.walletProvider.on(e, t);
		this._subscriptions.push({
			eventName: e,
			listener: t
		});
	}
	async request(e) {
		if (!this.walletProvider) throw new n$4(`A wallet request of type ${e.method} was made before setting a wallet provider.`);
		return Promise.race([this.walletProvider.request(e), this.walletTimeout()]).catch(((e) => {
			throw j$3(e);
		}));
	}
	constructor(e, t) {
		this.removeListener = (e, t) => {
			if (this.walletProvider) try {
				return this.walletProvider.removeListener(e, t);
			} catch (e) {
				console.warn("Unable to remove wallet provider listener");
			}
		}, this.walletTimeout = (e = new R$3(), t = this.rpcTimeoutDuration) => new Promise(((n, i) => setTimeout((() => {
			i(e);
		}), t))), this.setWalletProvider = (e) => {
			this.walletProvider && this._subscriptions.forEach(((e) => {
				this.removeListener(e.eventName, e.listener);
			})), this.walletProvider = e, this._subscriptions.forEach(((e) => {
				this.walletProvider?.on(e.eventName, e.listener);
			}));
		}, this.walletProvider = e, this.rpcTimeoutDuration = t || 12e4, this._subscriptions = [];
	}
};
var A$2 = class extends $$2 {
	get walletBranding() {
		return {
			id: this.id,
			name: this.name,
			icon: this.icon
		};
	}
	async initialize() {
		this.initialized = !0, this.emit("initialized");
	}
	async connect() {
		throw Error("connect called for an uninstalled wallet via the EthereumNullConnector");
	}
	disconnect() {
		throw Error("disconnect called for an uninstalled wallet via the EthereumNullConnector");
	}
	promptConnection(e) {
		throw Error(`promptConnection called for an uninstalled wallet via the EthereumNullConnector for ${e}`);
	}
	constructor({ id: e, name: t, icon: n, walletClientType: a, defaultChain: l }) {
		super(a, [], l, {}), this.connectorType = "null", this.proxyProvider = new U$2(void 0, L$4), this.id = e, this.name = t, this.icon = n;
	}
};
var O$2 = ({ ...e } = {}) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "32",
	height: "32",
	viewBox: "0 0 32 32",
	fill: "none",
	...e,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("rect", {
		width: "32",
		height: "32",
		rx: "6",
		fill: "#121314"
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("g", {
		transform: "translate(4, 4)",
		children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
			width: "24",
			height: "24",
			viewBox: "0 0 318.6 318.6",
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("style", { children: ".s1{stroke-linecap:round;stroke-linejoin:round}.s2{fill:#e4761b;stroke:#e4761b}.s3{fill:#f6851b;stroke:#f6851b}" }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#e2761b",
					stroke: "#e2761b",
					className: "s1",
					d: "m274.1 35.5-99.5 73.9L193 65.8z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					d: "m44.4 35.5 98.7 74.6-17.5-44.3zm193.9 171.3-26.5 40.6 56.7 15.6 16.3-55.3zm-204.4.9L50.1 263l56.7-15.6-26.5-40.6z",
					className: "s1 s2"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					d: "m103.6 138.2-15.8 23.9 56.3 2.5-2-60.5zm111.3 0-39-34.8-1.3 61.2 56.2-2.5zM106.8 247.4l33.8-16.5-29.2-22.8zm71.1-16.5 33.9 16.5-4.7-39.3z",
					className: "s1 s2"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#d7c1b3",
					stroke: "#d7c1b3",
					className: "s1",
					d: "m211.8 247.4-33.9-16.5 2.7 22.1-.3 9.3zm-105 0 31.5 14.9-.2-9.3 2.5-22.1z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#233447",
					stroke: "#233447",
					className: "s1",
					d: "m138.8 193.5-28.2-8.3 19.9-9.1zm40.9 0 8.3-17.4 20 9.1z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#cd6116",
					stroke: "#cd6116",
					className: "s1",
					d: "m106.8 247.4 4.8-40.6-31.3.9zM207 206.8l4.8 40.6 26.5-39.7zm23.8-44.7-56.2 2.5 5.2 28.9 8.3-17.4 20 9.1zm-120.2 23.1 20-9.1 8.2 17.4 5.3-28.9-56.3-2.5z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#e4751f",
					stroke: "#e4751f",
					className: "s1",
					d: "m87.8 162.1 23.6 46-.8-22.9zm120.3 23.1-1 22.9 23.7-46zm-64-20.6-5.3 28.9 6.6 34.1 1.5-44.9zm30.5 0-2.7 18 1.2 45 6.7-34.1z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					d: "m179.8 193.5-6.7 34.1 4.8 3.3 29.2-22.8 1-22.9zm-69.2-8.3.8 22.9 29.2 22.8 4.8-3.3-6.6-34.1z",
					className: "s3"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#c0ad9e",
					stroke: "#c0ad9e",
					className: "s1",
					d: "m180.3 262.3.3-9.3-2.5-2.2h-37.7l-2.3 2.2.2 9.3-31.5-14.9 11 9 22.3 15.5h38.3l22.4-15.5 11-9z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#161616",
					stroke: "#161616",
					className: "s1",
					d: "m177.9 230.9-4.8-3.3h-27.7l-4.8 3.3-2.5 22.1 2.3-2.2h37.7l2.5 2.2z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					fill: "#763d16",
					stroke: "#763d16",
					className: "s1",
					d: "m278.3 114.2 8.5-40.8-12.7-37.9-96.2 71.4 37 31.3 52.3 15.3 11.6-13.5-5-3.6 8-7.3-6.2-4.8 8-6.1zM31.8 73.4l8.5 40.8-5.4 4 8 6.1-6.1 4.8 8 7.3-5 3.6 11.5 13.5 52.3-15.3 37-31.3-96.2-71.4z"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
					d: "m267.2 153.5-52.3-15.3 15.9 23.9-23.7 46 31.2-.4h46.5zm-163.6-15.3-52.3 15.3-17.4 54.2h46.4l31.1.4-23.6-46zm71 26.4 3.3-57.7 15.2-41.1h-67.5l15 41.1 3.5 57.7 1.2 18.2.1 44.8h27.7l.2-44.8z",
					className: "s3"
				})
			]
		})
	})]
}), R$2 = [
	"metamask",
	"phantom",
	"brave_wallet",
	"rainbow",
	"uniswap_wallet_extension",
	"uniswap_extension",
	"rabby_wallet",
	"bybit_wallet",
	"ronin_wallet",
	"haha_wallet",
	"crypto.com_wallet_extension",
	"crypto.com_onchain",
	"binance",
	"bitget_wallet",
	"coinbase_wallet",
	"coinbase_smart_wallet",
	"base_account",
	"metamask",
	"trust",
	"safe",
	"rainbow",
	"uniswap",
	"zerion",
	"argent",
	"spot",
	"omni",
	"cryptocom",
	"blockchain",
	"safepal",
	"bitget_wallet",
	"zengo",
	"1inch",
	"binance",
	"exodus",
	"mew_wallet",
	"alphawallet",
	"keyring_pro",
	"mathwallet",
	"unstoppable",
	"obvious",
	"ambire",
	"internet_money_wallet",
	"coin98",
	"abc_wallet",
	"arculus_wallet",
	"haha",
	"cling_wallet",
	"broearn",
	"copiosa",
	"burrito_wallet",
	"enjin_wallet",
	"plasma_wallet",
	"avacus",
	"bee",
	"pitaka",
	"pltwallet",
	"minerva",
	"kryptogo",
	"prema",
	"slingshot",
	"kriptonio",
	"timeless",
	"secux",
	"bitizen",
	"blocto",
	"okx_wallet",
	"safemoon",
	"rabby_wallet",
	"bybit_wallet",
	"ronin_wallet",
	"haha_wallet",
	"privy",
	"unknown",
	"phantom",
	"solflare",
	"glow",
	"backpack",
	"jupiter",
	"mobile_wallet_adapter"
], q$2 = Object.freeze({
	phantom: {
		client: "phantom",
		name: "Phantom",
		installLink: import_lib.isFirefox ? "https://addons.mozilla.org/en-US/firefox/addon/phantom-app/" : "https://chrome.google.com/webstore/detail/phantom/bfnaelmomeimhlpmgjnjophhpkkoljpa?hl=en",
		chainTypes: ["ethereum", "solana"],
		get isInstalled() {
			if ("phantom" in window) {
				let e = window;
				if (e?.phantom?.ethereum?.isPhantom && e?.phantom?.ethereum?.chainId || e?.phantom?.solana?.isPhantom) return !0;
			}
			return !1;
		},
		getMobileRedirect({ useUniversalLink: e, isSolana: t, connectOnly: n }) {
			let i = B$2({
				client: this.client,
				isSolana: t,
				connectOnly: n
			});
			return `${e ? "phantom://" : "https://phantom.app/ul/"}browse/${i}?ref=${i}`;
		}
	},
	solflare: {
		client: "solflare",
		name: "Solflare",
		installLink: import_lib.isFirefox ? "https://addons.mozilla.org/es/firefox/addon/solflare-wallet/" : "https://chromewebstore.google.com/detail/solflare-wallet/bhhhlbepdkbapadjdnnojkbgioiodbic",
		chainTypes: ["solana"],
		get isInstalled() {
			return "solflare" in window && !!window?.solflare?.isSolflare;
		},
		getMobileRedirect({ useUniversalLink: e, isSolana: t, connectOnly: n }) {
			let i = B$2({
				client: this.client,
				isSolana: t,
				connectOnly: n
			});
			return `${e ? "solflare://ul/v1/" : "https://solflare.com/ul/v1/"}browse/${i}?ref=${i}`;
		}
	},
	jupiter: {
		client: "jupiter",
		name: "Jupiter Wallet",
		installLink: "https://chromewebstore.google.com/detail/jupiter-wallet/iledlaeogohbilgbfhmbgkgmpplbfboh",
		chainTypes: ["solana"],
		get isInstalled() {
			return "jupiter" in window && !!window?.jupiter?.isJupiter;
		},
		getMobileRedirect({ isSolana: e, connectOnly: t }) {
			let n = B$2({
				client: this.client,
				isSolana: e,
				connectOnly: t
			});
			return `jupjupjup://jup.ag/browse/${n}?ref=${n}`;
		}
	},
	backpack: {
		client: "backpack",
		name: "Backpack",
		installLink: "https://chromewebstore.google.com/detail/backpack/aflkmfhebedbjioipglgcbcmnbpgliof",
		chainTypes: ["ethereum", "solana"],
		get isInstalled() {
			return !(!("backpack" in window) || !window?.backpack?.ethereum?.isBackpack && !window?.backpack?.solana?.isBackpack);
		},
		getMobileRedirect({ useUniversalLink: e, isSolana: t, connectOnly: n }) {
			let i = B$2({
				client: this.client,
				isSolana: t,
				connectOnly: n
			});
			return `${e ? "backpack://ul/v1/" : "https://backpack.app/ul/v1/"}browse/${i}?ref=${i}`;
		}
	},
	okx_wallet: {
		client: "okx_wallet",
		name: "OKX Wallet",
		installLink: "https://chromewebstore.google.com/detail/okx-wallet/mcohilncbfahbmgdjkbpemcciiolgcge",
		chainTypes: ["ethereum", "solana"],
		get isInstalled() {
			return "okxwallet" in window && !!window?.okxwallet?.isOkxWallet;
		},
		getMobileRedirect({ isSolana: e, connectOnly: t }) {
			return `okx://wallet/dapp/url?dappUrl=${B$2({
				client: this.client,
				isSolana: e,
				connectOnly: t
			})}`;
		}
	}
});
function W$2({ connectorType: e, walletClientType: t }) {
	for (let n of R$2) if (e === n || t === n) return q$2[n];
}
function M$2({ isMobile: e, walletConfig: t }) {
	return !e && "phantom" === t?.client;
}
function B$2({ client: e, isSolana: t, connectOnly: n }) {
	let i = new URL(window.location.href);
	return i.searchParams.set("privy_connector", t ? "solana_adapter" : "injected"), i.searchParams.set("privy_wallet_client", e), i.searchParams.set("privy_connect_only", String(n)), encodeURIComponent(i.href.replace(/\/$/g, ""));
}
var D$2 = class extends U$3 {
	get walletBranding() {
		return {
			id: this.id,
			name: this.name,
			icon: this.icon
		};
	}
	async initialize() {
		this.initialized = !0, this.emit("initialized");
	}
	async connect() {
		throw Error("connect called for an uninstalled wallet via the SolanaNullConnector");
	}
	constructor({ id: e, name: t, icon: n }) {
		super({ name: t }, !1), this.connectorType = "null", this.proxyProvider = new U$2(void 0, L$4), this.disconnect = async () => {
			throw Error("disconnect called for an uninstalled wallet via the SolanaNullConnector");
		}, this.promptConnection = async () => {
			throw Error("promptConnection called for an uninstalled wallet via the SolanaNullConnector");
		}, this.id = e, this.name = t, this.icon = n;
	}
};
function F$2(e) {
	return "solana" === e.chainType;
}
function J$2(e) {
	return "solana" === e.type;
}
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/user-D5cqJNp9.mjs
var e$3 = create((() => ({
	user: null,
	authenticated: !1,
	hasResolvedInitialUser: !1
}))), s$2 = (t) => e$3.setState({ user: t }), a$2 = (t) => e$3.setState({ authenticated: t }), i$2 = (t) => e$3.setState({ hasResolvedInitialUser: t });
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/get-entropy-details-for-user-CEeg-rS9.mjs
var l$1 = (e, { chainType: r, walletIndex: t } = {}) => e?.linkedAccounts.filter(((e) => !("wallet" !== e.type || "privy" !== e.walletClientType || void 0 !== t && e.walletIndex !== t || void 0 !== r && e.chainType !== r))) ?? [], d$1 = create((() => ({
	ethereumExternal: [],
	areExternalConnectorsReady: !1,
	ethereumEmbedded: []
}))), c$3 = (e) => d$1.setState({ areExternalConnectorsReady: e }), m$1 = /*#__PURE__*/ (0, import_react.createContext)(!1), u$2 = () => {
	if ((0, import_react.useContext)(m$1)) throw new r$4("Multiple PrivyProvider instances found", "Found multiple instances of PrivyProvider, ensure there is only one mounted in your application tree.");
};
function p$1() {
	let r = (0, import_react.useContext)(m$1), a = l$5(), i = d$1(((e) => e.ethereumEmbedded)), s = d$1(((e) => e.ethereumExternal)), c = d$1(((e) => e.areExternalConnectorsReady)), u = e$3(((e) => e.user)), p = e$3(((e) => e.hasResolvedInitialUser)), y = (0, import_react.useMemo)((() => [...i, ...s].sort(((e, r) => r.connectedAt - e.connectedAt))), [i, s]), f = l$1(u, { chainType: "ethereum" }).length > 0, h = i.length > 0, w = !!c && !!p && !!a.walletProxy && (!f || h);
	return r ? (0, import_react.useMemo)((() => ({
		wallets: y,
		ready: w
	})), [y, w]) : (console.warn("`useWallets` was called outside the PrivyProvider component"), {
		wallets: [],
		ready: !1
	});
}
var y$1 = (e) => {
	if ("ethereum" === e.chainType) return {
		entropyId: e.address,
		entropyIdVerifier: "ethereum-address-verifier"
	};
	if ("solana" === e.chainType) return {
		entropyId: e.address,
		entropyIdVerifier: "solana-address-verifier"
	};
	throw Error("Failed to get account entropy details");
}, f$1 = (e, r) => {
	if (r?.imported) return y$1(r);
	let t = h$2(e);
	if (!t) throw Error("Failed to find primary wallet");
	return y$1(t);
};
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/events-context-BJ75xIIf.mjs
var r$2 = {
	login: {
		onComplete: [],
		onError: []
	},
	logout: { onSuccess: [] },
	connectWallet: {
		onSuccess: [],
		onError: []
	},
	connectOrCreateWallet: {
		onSuccess: [],
		onError: []
	},
	createWallet: {
		onSuccess: [],
		onError: []
	},
	linkAccount: {
		onSuccess: [],
		onError: []
	},
	update: {
		onSuccess: [],
		onError: []
	},
	configureMfa: { onMfaRequired: [] },
	setWalletPassword: {
		onSuccess: [],
		onError: []
	},
	setWalletRecovery: {
		onSuccess: [],
		onError: []
	},
	signMessage: {
		onSuccess: [],
		onError: []
	},
	signTypedData: {
		onSuccess: [],
		onError: []
	},
	sendTransaction: {
		onSuccess: [],
		onError: []
	},
	signTransaction: {
		onSuccess: [],
		onError: []
	},
	accessToken: {
		onAccessTokenGranted: [],
		onAccessTokenRemoved: []
	},
	oAuthAuthorization: { onOAuthTokenGrant: [] },
	fundWallet: { onUserExited: [] },
	fundSolanaWallet: { onUserExited: [] },
	customAuth: {
		onAuthenticated: [],
		onUnauthenticated: []
	}
}, t$2 = /*#__PURE__*/ (0, import_react.createContext)(void 0);
var c$2 = () => (0, import_react.useContext)(t$2);
function s$1(e, n) {
	if (!n) return;
	let r = c$2().current[e];
	return (0, import_react.useEffect)((() => {
		for (let [o, t] of Object.entries(n)) Object.prototype.hasOwnProperty.call(r, o) || console.warn(`Invalid event type "${o}" for action "${e}"`), r[o]?.push(t);
		return () => {
			for (let [o, t] of Object.entries(n)) Object.prototype.hasOwnProperty.call(r, o) || console.warn(`Invalid event type "${o}" for action "${e}"`), r[o] = r[o]?.filter(((o) => o !== t));
		};
	}), [n]);
}
function a$1(o, e, n, ...r) {
	for (let t of o.current[e][n]) t(...r);
}
function u$1() {
	let o = c$2();
	return (e, n, ...r) => a$1(o, e, n, ...r);
}
//#endregion
//#region node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
function memoize(fn) {
	var cache = Object.create(null);
	return function(arg) {
		if (cache[arg] === void 0) cache[arg] = fn(arg);
		return cache[arg];
	};
}
//#endregion
//#region node_modules/@emotion/is-prop-valid/dist/emotion-is-prop-valid.esm.js
var reactPropsRegex = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/;
var isPropValid = /* #__PURE__ */ memoize(function(prop) {
	return reactPropsRegex.test(prop) || prop.charCodeAt(0) === 111 && prop.charCodeAt(1) === 110 && prop.charCodeAt(2) < 91;
});
//#endregion
//#region node_modules/styled-components/node_modules/stylis/src/Enum.js
var MS = "-ms-";
var MOZ = "-moz-";
var WEBKIT = "-webkit-";
var COMMENT = "comm";
var RULESET = "rule";
var DECLARATION = "decl";
var IMPORT = "@import";
var NAMESPACE = "@namespace";
var KEYFRAMES = "@keyframes";
var LAYER = "@layer";
//#endregion
//#region node_modules/styled-components/node_modules/stylis/src/Utility.js
/**
* @param {number}
* @return {number}
*/
var abs = Math.abs;
/**
* @param {number}
* @return {string}
*/
var from = String.fromCharCode;
/**
* @param {object}
* @return {object}
*/
var assign = Object.assign;
/**
* @param {string} value
* @param {number} length
* @return {number}
*/
function hash(value, length) {
	return charat(value, 0) ^ 45 ? (((length << 2 ^ charat(value, 0)) << 2 ^ charat(value, 1)) << 2 ^ charat(value, 2)) << 2 ^ charat(value, 3) : 0;
}
/**
* @param {string} value
* @return {string}
*/
function trim(value) {
	return value.trim();
}
/**
* @param {string} value
* @param {RegExp} pattern
* @return {string?}
*/
function match(value, pattern) {
	return (value = pattern.exec(value)) ? value[0] : value;
}
/**
* @param {string} value
* @param {(string|RegExp)} pattern
* @param {string} replacement
* @return {string}
*/
function replace(value, pattern, replacement) {
	return value.replace(pattern, replacement);
}
/**
* @param {string} value
* @param {string} search
* @param {number} position
* @return {number}
*/
function indexof(value, search, position) {
	return value.indexOf(search, position);
}
/**
* @param {string} value
* @param {number} index
* @return {number}
*/
function charat(value, index) {
	return value.charCodeAt(index) | 0;
}
/**
* @param {string} value
* @param {number} begin
* @param {number} end
* @return {string}
*/
function substr(value, begin, end) {
	return value.slice(begin, end);
}
/**
* @param {string} value
* @return {number}
*/
function strlen(value) {
	return value.length;
}
/**
* @param {any[]} value
* @return {number}
*/
function sizeof(value) {
	return value.length;
}
/**
* @param {any} value
* @param {any[]} array
* @return {any}
*/
function append(value, array) {
	return array.push(value), value;
}
/**
* @param {string[]} array
* @param {function} callback
* @return {string}
*/
function combine(array, callback) {
	return array.map(callback).join("");
}
/**
* @param {string[]} array
* @param {RegExp} pattern
* @return {string[]}
*/
function filter(array, pattern) {
	return array.filter(function(value) {
		return !match(value, pattern);
	});
}
//#endregion
//#region node_modules/styled-components/node_modules/stylis/src/Tokenizer.js
var line = 1;
var column = 1;
var length = 0;
var position = 0;
var character = 0;
var characters = "";
/**
* @param {string} value
* @param {object | null} root
* @param {object | null} parent
* @param {string} type
* @param {string[] | string} props
* @param {object[] | string} children
* @param {object[]} siblings
* @param {number} length
*/
function node(value, root, parent, type, props, children, length, siblings) {
	return {
		value,
		root,
		parent,
		type,
		props,
		children,
		line,
		column,
		length,
		return: "",
		siblings
	};
}
/**
* @param {object} root
* @param {object} props
* @return {object}
*/
function copy(root, props) {
	return assign(node("", null, null, "", null, null, 0, root.siblings), root, { length: -root.length }, props);
}
/**
* @param {object} root
*/
function lift(root) {
	while (root.root) root = copy(root.root, { children: [root] });
	append(root, root.siblings);
}
/**
* @return {number}
*/
function char() {
	return character;
}
/**
* @return {number}
*/
function prev() {
	character = position > 0 ? charat(characters, --position) : 0;
	if (column--, character === 10) column = 1, line--;
	return character;
}
/**
* @return {number}
*/
function next() {
	character = position < length ? charat(characters, position++) : 0;
	if (column++, character === 10) column = 1, line++;
	return character;
}
/**
* @return {number}
*/
function peek() {
	return charat(characters, position);
}
/**
* @return {number}
*/
function caret() {
	return position;
}
/**
* @param {number} begin
* @param {number} end
* @return {string}
*/
function slice(begin, end) {
	return substr(characters, begin, end);
}
/**
* @param {number} type
* @return {number}
*/
function token(type) {
	switch (type) {
		case 0:
		case 9:
		case 10:
		case 13:
		case 32: return 5;
		case 33:
		case 43:
		case 44:
		case 47:
		case 62:
		case 64:
		case 126:
		case 59:
		case 123:
		case 125: return 4;
		case 58: return 3;
		case 34:
		case 39:
		case 40:
		case 91: return 2;
		case 41:
		case 93: return 1;
	}
	return 0;
}
/**
* @param {string} value
* @return {any[]}
*/
function alloc(value) {
	return line = column = 1, length = strlen(characters = value), position = 0, [];
}
/**
* @param {any} value
* @return {any}
*/
function dealloc(value) {
	return characters = "", value;
}
/**
* @param {number} type
* @return {string}
*/
function delimit(type) {
	return trim(slice(position - 1, delimiter(type === 91 ? type + 2 : type === 40 ? type + 1 : type)));
}
/**
* @param {number} type
* @return {string}
*/
function whitespace(type) {
	while (character = peek()) if (character < 33) next();
	else break;
	return token(type) > 2 || token(character) > 3 ? "" : " ";
}
/**
* @param {number} index
* @param {number} count
* @return {string}
*/
function escaping(index, count) {
	while (--count && next()) if (character < 48 || character > 102 || character > 57 && character < 65 || character > 70 && character < 97) break;
	return slice(index, caret() + (count < 6 && peek() == 32 && next() == 32));
}
/**
* @param {number} type
* @return {number}
*/
function delimiter(type) {
	while (next()) switch (character) {
		case type: return position;
		case 34:
		case 39:
			if (type !== 34 && type !== 39) delimiter(character);
			break;
		case 40:
			if (type === 41) delimiter(type);
			break;
		case 92:
			next();
			break;
	}
	return position;
}
/**
* @param {number} type
* @param {number} index
* @return {number}
*/
function commenter(type, index) {
	while (next()) if (type + character === 57) break;
	else if (type + character === 84 && peek() === 47) break;
	return "/*" + slice(index, position - 1) + "*" + from(type === 47 ? type : next());
}
/**
* @param {number} index
* @return {string}
*/
function identifier(index) {
	while (!token(peek())) next();
	return slice(index, position);
}
//#endregion
//#region node_modules/styled-components/node_modules/stylis/src/Parser.js
/**
* @param {string} value
* @return {object[]}
*/
function compile(value) {
	return dealloc(parse("", null, null, null, [""], value = alloc(value), 0, [0], value));
}
/**
* @param {string} value
* @param {object} root
* @param {object?} parent
* @param {string[]} rule
* @param {string[]} rules
* @param {string[]} rulesets
* @param {number[]} pseudo
* @param {number[]} points
* @param {string[]} declarations
* @return {object}
*/
function parse(value, root, parent, rule, rules, rulesets, pseudo, points, declarations) {
	var index = 0;
	var offset = 0;
	var length = pseudo;
	var atrule = 0;
	var property = 0;
	var previous = 0;
	var variable = 1;
	var scanning = 1;
	var ampersand = 1;
	var character = 0;
	var type = "";
	var props = rules;
	var children = rulesets;
	var reference = rule;
	var characters = type;
	while (scanning) switch (previous = character, character = next()) {
		case 40: if (previous != 108 && charat(characters, length - 1) == 58) {
			if (indexof(characters += replace(delimit(character), "&", "&\f"), "&\f", abs(index ? points[index - 1] : 0)) != -1) ampersand = -1;
			break;
		}
		case 34:
		case 39:
		case 91:
			characters += delimit(character);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			characters += whitespace(previous);
			break;
		case 92:
			characters += escaping(caret() - 1, 7);
			continue;
		case 47:
			switch (peek()) {
				case 42:
				case 47:
					append(comment(commenter(next(), caret()), root, parent, declarations), declarations);
					if ((token(previous || 1) == 5 || token(peek() || 1) == 5) && strlen(characters) && substr(characters, -1, void 0) !== " ") characters += " ";
					break;
				default: characters += "/";
			}
			break;
		case 123 * variable: points[index++] = strlen(characters) * ampersand;
		case 125 * variable:
		case 59:
		case 0:
			switch (character) {
				case 0:
				case 125: scanning = 0;
				case 59 + offset:
					if (ampersand == -1) characters = replace(characters, /\f/g, "");
					if (property > 0 && (strlen(characters) - length || variable === 0 && previous === 47)) append(property > 32 ? declaration(characters + ";", rule, parent, length - 1, declarations) : declaration(replace(characters, " ", "") + ";", rule, parent, length - 2, declarations), declarations);
					break;
				case 59: characters += ";";
				default:
					append(reference = ruleset(characters, root, parent, index, offset, rules, points, type, props = [], children = [], length, rulesets), rulesets);
					if (character === 123) if (offset === 0) parse(characters, root, reference, reference, props, rulesets, length, points, children);
					else {
						switch (atrule) {
							case 99: if (charat(characters, 3) === 110) break;
							case 108: if (charat(characters, 2) === 97) break;
							default: offset = 0;
							case 100:
							case 109:
							case 115:
						}
						if (offset) parse(value, reference, reference, rule && append(ruleset(value, reference, reference, 0, 0, rules, points, type, rules, props = [], length, children), children), rules, children, length, points, rule ? props : children);
						else parse(characters, reference, reference, reference, [""], children, 0, points, children);
					}
			}
			index = offset = property = 0, variable = ampersand = 1, type = characters = "", length = pseudo;
			break;
		case 58: length = 1 + strlen(characters), property = previous;
		default:
			if (variable < 1) {
				if (character == 123) --variable;
				else if (character == 125 && variable++ == 0 && prev() == 125) continue;
			}
			switch (characters += from(character), character * variable) {
				case 38:
					ampersand = offset > 0 ? 1 : (characters += "\f", -1);
					break;
				case 44:
					points[index++] = (strlen(characters) - 1) * ampersand, ampersand = 1;
					break;
				case 64:
					if (peek() === 45) characters += delimit(next());
					atrule = peek(), offset = length = strlen(type = characters += identifier(caret())), character++;
					break;
				case 45: if (previous === 45 && strlen(characters) == 2) variable = 0;
			}
	}
	return rulesets;
}
/**
* @param {string} value
* @param {object} root
* @param {object?} parent
* @param {number} index
* @param {number} offset
* @param {string[]} rules
* @param {number[]} points
* @param {string} type
* @param {string[]} props
* @param {string[]} children
* @param {number} length
* @param {object[]} siblings
* @return {object}
*/
function ruleset(value, root, parent, index, offset, rules, points, type, props, children, length, siblings) {
	var post = offset - 1;
	var rule = offset === 0 ? rules : [""];
	var size = sizeof(rule);
	for (var i = 0, j = 0, k = 0; i < index; ++i) for (var x = 0, y = substr(value, post + 1, post = abs(j = points[i])), z = value; x < size; ++x) if (z = trim(j > 0 ? rule[x] + " " + y : replace(y, /&\f/g, rule[x]))) props[k++] = z;
	return node(value, root, parent, offset === 0 ? RULESET : type, props, children, length, siblings);
}
/**
* @param {number} value
* @param {object} root
* @param {object?} parent
* @param {object[]} siblings
* @return {object}
*/
function comment(value, root, parent, siblings) {
	return node(value, root, parent, COMMENT, from(char()), substr(value, 2, -2), 0, siblings);
}
/**
* @param {string} value
* @param {object} root
* @param {object?} parent
* @param {number} length
* @param {object[]} siblings
* @return {object}
*/
function declaration(value, root, parent, length, siblings) {
	return node(value, root, parent, DECLARATION, substr(value, 0, length), substr(value, length + 1, -1), length, siblings);
}
//#endregion
//#region node_modules/styled-components/node_modules/stylis/src/Prefixer.js
/**
* @param {string} value
* @param {number} length
* @param {object[]} children
* @return {string}
*/
function prefix(value, length, children) {
	switch (hash(value, length)) {
		case 5103: return WEBKIT + "print-" + value + value;
		case 5737:
		case 4201:
		case 3177:
		case 3433:
		case 1641:
		case 4457:
		case 2921:
		case 5572:
		case 6356:
		case 5844:
		case 3191:
		case 6645:
		case 3005:
		case 4215:
		case 6389:
		case 5109:
		case 5365:
		case 5621:
		case 3829:
		case 6391:
		case 5879:
		case 5623:
		case 6135:
		case 4599: return WEBKIT + value + value;
		case 4855: return WEBKIT + value.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + value;
		case 4789: return MOZ + value + value;
		case 5349:
		case 4246:
		case 4810:
		case 6968:
		case 2756: return WEBKIT + value + MOZ + value + MS + value + value;
		case 5936: switch (charat(value, length + 11)) {
			case 114: return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb") + value;
			case 108: return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb-rl") + value;
			case 45: return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "lr") + value;
		}
		case 6828:
		case 4268:
		case 2903: return WEBKIT + value + MS + value + value;
		case 6165: return WEBKIT + value + MS + "flex-" + value + value;
		case 5187: return WEBKIT + value + replace(value, /(\w+).+(:[^]+)/, WEBKIT + "box-$1$2" + MS + "flex-$1$2") + value;
		case 5443: return WEBKIT + value + MS + "flex-item-" + replace(value, /flex-|-self/g, "") + (!match(value, /flex-|baseline/) ? MS + "grid-row-" + replace(value, /flex-|-self/g, "") : "") + value;
		case 4675: return WEBKIT + value + MS + "flex-line-pack" + replace(value, /align-content|flex-|-self/g, "") + value;
		case 5548: return WEBKIT + value + MS + replace(value, "shrink", "negative") + value;
		case 5292: return WEBKIT + value + MS + replace(value, "basis", "preferred-size") + value;
		case 6060: return WEBKIT + "box-" + replace(value, "-grow", "") + WEBKIT + value + MS + replace(value, "grow", "positive") + value;
		case 4554: return WEBKIT + replace(value, /([^-])(transform)/g, "$1" + WEBKIT + "$2") + value;
		case 6187: return replace(replace(replace(value, /(zoom-|grab)/, WEBKIT + "$1"), /(image-set)/, WEBKIT + "$1"), value, "") + value;
		case 5495:
		case 3959: return replace(value, /(image-set\([^]*)/, WEBKIT + "$1$`$1");
		case 4968: return replace(replace(value, /(.+:)(flex-)?(.*)/, WEBKIT + "box-pack:$3" + MS + "flex-pack:$3"), /space-between/, "justify") + WEBKIT + value + value;
		case 4200:
			if (!match(value, /flex-|baseline/)) return MS + "grid-column-align" + substr(value, length) + value;
			break;
		case 2592:
		case 3360: return MS + replace(value, "template-", "") + value;
		case 4384:
		case 3616:
			if (children && children.some(function(element, index) {
				return length = index, match(element.props, /grid-\w+-end/);
			})) return ~indexof(value + (children = children[length].value), "span", 0) ? value : MS + replace(value, "-start", "") + value + MS + "grid-row-span:" + (~indexof(children, "span", 0) ? match(children, /\d+/) : +match(children, /\d+/) - +match(value, /\d+/)) + ";";
			return MS + replace(value, "-start", "") + value;
		case 4896:
		case 4128: return children && children.some(function(element) {
			return match(element.props, /grid-\w+-start/);
		}) ? value : MS + replace(replace(value, "-end", "-span"), "span ", "") + value;
		case 4095:
		case 3583:
		case 4068:
		case 2532: return replace(value, /(.+)-inline(.+)/, WEBKIT + "$1$2") + value;
		case 8116:
		case 7059:
		case 5753:
		case 5535:
		case 5445:
		case 5701:
		case 4933:
		case 4677:
		case 5533:
		case 5789:
		case 5021:
		case 4765:
			if (strlen(value) - 1 - length > 6) switch (charat(value, length + 1)) {
				case 109: if (charat(value, length + 4) !== 45) break;
				case 102: return replace(value, /(.+:)(.+)-([^]+)/, "$1" + WEBKIT + "$2-$3$1" + MOZ + (charat(value, length + 3) == 108 ? "$3" : "$2-$3")) + value;
				case 115: return ~indexof(value, "stretch", 0) ? prefix(replace(value, "stretch", "fill-available"), length, children) + value : value;
			}
			break;
		case 5152:
		case 5920: return replace(value, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(_, a, b, c, d, e, f) {
			return MS + a + ":" + b + f + (c ? MS + a + "-span:" + (d ? e : +e - +b) + f : "") + value;
		});
		case 4949:
			if (charat(value, length + 6) === 121) return replace(value, ":", ":" + WEBKIT) + value;
			break;
		case 6444:
			switch (charat(value, charat(value, 14) === 45 ? 18 : 11)) {
				case 120: return replace(value, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + WEBKIT + (charat(value, 14) === 45 ? "inline-" : "") + "box$3$1" + WEBKIT + "$2$3$1" + MS + "$2box$3") + value;
				case 100: return replace(value, ":", ":" + MS) + value;
			}
			break;
		case 5719:
		case 2647:
		case 2135:
		case 3927:
		case 2391: return replace(value, "scroll-", "scroll-snap-") + value;
	}
	return value;
}
//#endregion
//#region node_modules/styled-components/node_modules/stylis/src/Serializer.js
/**
* @param {object[]} children
* @param {function} callback
* @return {string}
*/
function serialize(children, callback) {
	var output = "";
	for (var i = 0; i < children.length; i++) output += callback(children[i], i, children, callback) || "";
	return output;
}
/**
* @param {object} element
* @param {number} index
* @param {object[]} children
* @param {function} callback
* @return {string}
*/
function stringify(element, index, children, callback) {
	switch (element.type) {
		case LAYER: if (element.children.length) break;
		case IMPORT:
		case NAMESPACE:
		case DECLARATION: return element.return = element.return || element.value;
		case COMMENT: return "";
		case KEYFRAMES: return element.return = element.value + "{" + serialize(element.children, callback) + "}";
		case RULESET: if (!strlen(element.value = element.props.join(","))) return "";
	}
	return strlen(children = serialize(element.children, callback)) ? element.return = element.value + "{" + children + "}" : "";
}
//#endregion
//#region node_modules/styled-components/node_modules/stylis/src/Middleware.js
/**
* @param {function[]} collection
* @return {function}
*/
function middleware(collection) {
	var length = sizeof(collection);
	return function(element, index, children, callback) {
		var output = "";
		for (var i = 0; i < length; i++) output += collection[i](element, index, children, callback) || "";
		return output;
	};
}
/**
* @param {function} callback
* @return {function}
*/
function rulesheet(callback) {
	return function(element) {
		if (!element.root) {
			if (element = element.return) callback(element);
		}
	};
}
/**
* @param {object} element
* @param {number} index
* @param {object[]} children
* @param {function} callback
*/
function prefixer(element, index, children, callback) {
	if (element.length > -1) {
		if (!element.return) switch (element.type) {
			case DECLARATION:
				element.return = prefix(element.value, element.length, children);
				return;
			case KEYFRAMES: return serialize([copy(element, { value: replace(element.value, "@", "@" + WEBKIT) })], callback);
			case RULESET: if (element.length) return combine(children = element.props, function(value) {
				switch (match(value, callback = /(::plac\w+|:read-\w+)/)) {
					case ":read-only":
					case ":read-write":
						lift(copy(element, { props: [replace(value, /:(read-\w+)/, ":" + MOZ + "$1")] }));
						lift(copy(element, { props: [value] }));
						assign(element, { props: filter(children, callback) });
						break;
					case "::placeholder":
						lift(copy(element, { props: [replace(value, /:(plac\w+)/, ":" + WEBKIT + "input-$1")] }));
						lift(copy(element, { props: [replace(value, /:(plac\w+)/, ":" + MOZ + "$1")] }));
						lift(copy(element, { props: [replace(value, /:(plac\w+)/, MS + "input-$1")] }));
						lift(copy(element, { props: [value] }));
						assign(element, { props: filter(children, callback) });
						break;
				}
				return "";
			});
		}
	}
}
//#endregion
//#region node_modules/styled-components/dist/styled-components.browser.esm.js
var r$1, i$1;
var c$1 = "undefined" != typeof process && void 0 !== process.env && (process.env.REACT_APP_SC_ATTR || process.env.SC_ATTR) || "data-styled", a = "active", l = "data-styled-version", u = "6.4.3", h = "/*!sc*/\n", d = "undefined" != typeof window && "undefined" != typeof document;
function p(e) {
	if ("undefined" != typeof process && void 0 !== process.env) {
		const t = process.env[e];
		if (void 0 !== t && "" !== t) return "false" !== t;
	}
}
var f = Boolean("boolean" == typeof SC_DISABLE_SPEEDY ? SC_DISABLE_SPEEDY : null !== (i$1 = null !== (r$1 = p("REACT_APP_SC_DISABLE_SPEEDY")) && void 0 !== r$1 ? r$1 : p("SC_DISABLE_SPEEDY")) && void 0 !== i$1 ? i$1 : "undefined" != typeof process && void 0 !== process.env && true), m = "sc-keyframes-", y = {}, g = {
	1: "Cannot create styled-component for component: %s.\n\n",
	2: "Can't collect styles once you've consumed a `ServerStyleSheet`'s styles! `ServerStyleSheet` is a one off instance for each server-side render cycle.\n\n- Are you trying to reuse it across renders?\n- Are you accidentally calling collectStyles twice?\n\n",
	3: "Streaming SSR is only supported in a Node.js environment; Please do not try to call this method in the browser.\n\n",
	4: "The `StyleSheetManager` expects a valid target or sheet prop!\n\n- Does this error occur on the client and is your target falsy?\n- Does this error occur on the server and is the sheet falsy?\n\n",
	5: "The clone method cannot be used on the client!\n\n- Are you running in a client-like environment on the server?\n- Are you trying to run SSR on the client?\n\n",
	6: "Trying to insert a new style tag, but the given Node is unmounted!\n\n- Are you using a custom target that isn't mounted?\n- Does your document not have a valid head element?\n- Have you accidentally removed a style tag manually?\n\n",
	7: "ThemeProvider: Please return an object from your \"theme\" prop function, e.g.\n\n```js\ntheme={() => ({})}\n```\n\n",
	8: "ThemeProvider: Please make your \"theme\" prop an object.\n\n",
	9: "Missing document `<head>`\n\n",
	10: "Cannot find a StyleSheet instance. Usually this happens if there are multiple copies of styled-components loaded at once. Check out this issue for how to troubleshoot and fix the common cases where this situation can happen: https://github.com/styled-components/styled-components/issues/1941#issuecomment-417862021\n\n",
	11: "_This error was replaced with a dev-time warning, it will be deleted for v4 final._ [createGlobalStyle] received children which will not be rendered. Please use the component without passing children elements.\n\n",
	12: "It seems you are interpolating a keyframe declaration (%s) into an untagged string. Please wrap your string in the css\\`\\` helper which ensures the styles are injected correctly. See https://styled-components.com/docs/api#css\n\n",
	13: "%s is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.\n\n",
	14: "ThemeProvider: \"theme\" prop is required.\n\n",
	15: "A stylis plugin has been supplied that is not named. We need a name for each plugin to be able to prevent styling collisions between different stylis configurations within the same app. Before you pass your plugin to `<StyleSheetManager stylisPlugins={[]}>`, please make sure each plugin is uniquely-named, e.g.\n\n```js\nObject.defineProperty(importedPlugin, 'name', { value: 'some-unique-name' });\n```\n\n",
	16: "Reached the limit of how many styled components may be created at group %s.\nYou may only create up to 1,073,741,824 components. If you're creating components dynamically,\nas for instance in your render method then you may be running into this limitation.\n\n",
	17: "CSSStyleSheet could not be found on HTMLStyleElement.\nHas styled-components' style tag been unmounted or altered by another script?\n\n",
	18: "Accessing `useTheme` hook outside of a `<ThemeProvider>` element.\n\n```jsx\nimport { useTheme } from 'styled-components';\nexport function StyledCompoent({ children }) {\n  const theme = useTheme();\n  return <div style={{ width: theme.sizes.full }}>{children}</div>;\n}\n\nimport { StyledComponent } from './StyledComponent';\nimport { theme } from './theme';\nexport function App() {\n  return (\n    <ThemeProvider theme={theme}>\n      <StyledComponent />\n    </ThemeProvider>\n  );\n}\n```\n\nIf you need access to the theme in an uncertain composition scenario, `React.useContext(ThemeContext)` will not emit an error if there is no `ThemeProvider` ancestor.\n"
};
function v(e, ...t) {
	return new Error(function(...e) {
		let t = e[0];
		const n = [];
		for (let t = 1, o = e.length; t < o; t += 1) n.push(e[t]);
		return n.forEach((e) => {
			t = t.replace(/%[a-z]/, e);
		}), t;
	}(g[e], ...t).trim());
}
var S$1 = 1 << 30;
var b = /* @__PURE__ */ new Map(), w$1 = /* @__PURE__ */ new Map(), N$1 = 1;
var C$1 = (e) => {
	if (b.has(e)) return b.get(e);
	for (; w$1.has(N$1);) N$1++;
	const t = N$1++;
	if ((0 | t) < 0 || t > S$1) throw v(16, `${t}`);
	return b.set(e, t), w$1.set(t, e), t;
}, O$1 = (e) => w$1.get(e), E$1 = (e, t) => {
	N$1 = t + 1, b.set(e, t), w$1.set(t, e);
}, A$1 = /invalid hook call/i, P$1 = /* @__PURE__ */ new Set(), _$1 = (e, n) => {
	{
		const o = `The component ${e}${n ? ` with the id of "${n}"` : ""} has been created dynamically.\nYou may see this warning because you've called styled inside another component.\nTo resolve this only create new StyledComponents outside of any render method and function component.\nSee https://styled-components.com/docs/basics#define-styled-components-outside-of-the-render-method for more info.\n`, s = console.error;
		try {
			let e = !0;
			console.error = (t, ...n) => {
				A$1.test(t) ? (e = !1, P$1.delete(o)) : s(t, ...n);
			}, "function" == typeof import_react.useState && import_react.useState(null), e && !P$1.has(o) && (console.warn(o), P$1.add(o));
		} catch (e) {
			A$1.test(e.message) && P$1.delete(o);
		} finally {
			console.error = s;
		}
	}
}, I$1 = Object.freeze([]), $$1 = Object.freeze({});
function R$1(e, t, n = $$1) {
	return e.theme !== n.theme && e.theme || t || n.theme;
}
var j$1 = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, x = /(^-|-$)/g;
function T$1(e) {
	return e.replace(j$1, "-").replace(x, "");
}
var k$1 = /(a)(d)/gi, D$1 = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function V$1(e) {
	let t, n = "";
	for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = D$1(t % 52) + n;
	return (D$1(t % 52) + n).replace(k$1, "$1-$2");
}
var M$1 = 5381, G$1 = (e, t) => {
	let n = t.length;
	for (; n;) e = 33 * e ^ t.charCodeAt(--n);
	return e;
}, F$1 = (e) => G$1(M$1, e);
function z$1(e) {
	return V$1(F$1(e) >>> 0);
}
function W$1(e) {
	return "string" == typeof e && e || e.displayName || e.name || "Component";
}
function L$1(e) {
	return "string" == typeof e && e.charAt(0) === e.charAt(0).toLowerCase();
}
function B$1(e) {
	return L$1(e) ? `styled.${e}` : `Styled(${W$1(e)})`;
}
var q$1 = Symbol.for("react.memo"), H$1 = Symbol.for("react.forward_ref"), Y$1 = {
	contextType: !0,
	defaultProps: !0,
	displayName: !0,
	getDerivedStateFromError: !0,
	getDerivedStateFromProps: !0,
	propTypes: !0,
	type: !0
}, U$1 = {
	name: !0,
	length: !0,
	prototype: !0,
	caller: !0,
	callee: !0,
	arguments: !0,
	arity: !0
}, J$1 = {
	$$typeof: !0,
	compare: !0,
	defaultProps: !0,
	displayName: !0,
	propTypes: !0,
	type: !0
}, X$1 = {
	[H$1]: {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0
	},
	[q$1]: J$1
};
function K$1(e) {
	return ("type" in (t = e) && t.type.$$typeof) === q$1 ? J$1 : "$$typeof" in e ? X$1[e.$$typeof] : Y$1;
	var t;
}
var Q$1 = Object.defineProperty, Z$1 = Object.getOwnPropertyNames, ee$1 = Object.getOwnPropertySymbols, te$1 = Object.getOwnPropertyDescriptor, ne$1 = Object.getPrototypeOf, oe$1 = Object.prototype;
function se(e, t, n) {
	if ("string" != typeof t) {
		const o = ne$1(t);
		o && o !== oe$1 && se(e, o, n);
		const s = Z$1(t).concat(ee$1(t)), r = K$1(e), i = K$1(t);
		for (let o = 0; o < s.length; ++o) {
			const c = s[o];
			if (!(c in U$1 || n && n[c] || i && c in i || r && c in r)) {
				const n = te$1(t, c);
				try {
					Q$1(e, c, n);
				} catch (e) {}
			}
		}
	}
	return e;
}
function re$1(e) {
	return "function" == typeof e;
}
var ie$1 = Symbol.for("react.forward_ref");
function ce(e) {
	return null != e && ("object" == typeof e || "function" == typeof e) && e.$$typeof === ie$1 && "styledComponentId" in e;
}
function ae$1(e, t) {
	return e && t ? e + " " + t : e || t || "";
}
function le(e, t) {
	return e.join(t || "");
}
function ue(e) {
	return null !== e && "object" == typeof e && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function he(e, t, n = !1) {
	if (!n && !ue(e) && !Array.isArray(e)) return t;
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) e[n] = he(e[n], t[n]);
	else if (ue(t)) for (const n in t) e[n] = he(e[n], t[n]);
	return e;
}
function de(e, t) {
	Object.defineProperty(e, "toString", { value: t });
}
var pe = class {
	constructor(e) {
		this.groupSizes = new Uint32Array(512), this.length = 512, this.tag = e, this._cGroup = 0, this._cIndex = 0;
	}
	indexOfGroup(e) {
		if (e === this._cGroup) return this._cIndex;
		let t = this._cIndex;
		if (e > this._cGroup) for (let n = this._cGroup; n < e; n++) t += this.groupSizes[n];
		else for (let n = this._cGroup - 1; n >= e; n--) t -= this.groupSizes[n];
		return this._cGroup = e, this._cIndex = t, t;
	}
	insertRules(e, t) {
		if (e >= this.groupSizes.length) {
			const t = this.groupSizes, n = t.length;
			let o = n;
			for (; e >= o;) if (o <<= 1, o < 0) throw v(16, `${e}`);
			this.groupSizes = new Uint32Array(o), this.groupSizes.set(t), this.length = o;
			for (let e = n; e < o; e++) this.groupSizes[e] = 0;
		}
		let n = this.indexOfGroup(e + 1), o = 0;
		for (let s = 0, r = t.length; s < r; s++) this.tag.insertRule(n, t[s]) && (this.groupSizes[e]++, n++, o++);
		o > 0 && this._cGroup > e && (this._cIndex += o);
	}
	clearGroup(e) {
		if (e < this.length) {
			const t = this.groupSizes[e], n = this.indexOfGroup(e), o = n + t;
			this.groupSizes[e] = 0;
			for (let e = n; e < o; e++) this.tag.deleteRule(n);
			t > 0 && this._cGroup > e && (this._cIndex -= t);
		}
	}
	getGroup(e) {
		let t = "";
		if (e >= this.length || 0 === this.groupSizes[e]) return t;
		const n = this.groupSizes[e], o = this.indexOfGroup(e), s = o + n;
		for (let e = o; e < s; e++) t += this.tag.getRule(e) + h;
		return t;
	}
}, fe = `style[${c$1}][${l}="${u}"]`, me = new RegExp(`^${c$1}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), ye = (e) => "undefined" != typeof ShadowRoot && e instanceof ShadowRoot || "host" in e && 11 === e.nodeType, ge = (e) => {
	if (!e) return document;
	if (ye(e)) return e;
	if ("getRootNode" in e) {
		const t = e.getRootNode();
		if (ye(t)) return t;
	}
	return document;
}, ve = (e, t, n) => {
	const o = n.split(",");
	let s;
	for (let n = 0, r = o.length; n < r; n++) (s = o[n]) && e.registerName(t, s);
}, Se = (e, t) => {
	var n;
	const o = (null !== (n = t.textContent) && void 0 !== n ? n : "").split(h), s = [];
	for (let t = 0, n = o.length; t < n; t++) {
		const n = o[t].trim();
		if (!n) continue;
		const r = n.match(me);
		if (r) {
			const t = 0 | parseInt(r[1], 10), n = r[2];
			0 !== t && (E$1(n, t), ve(e, n, r[3]), e.getTag().insertRules(t, s)), s.length = 0;
		} else s.push(n);
	}
}, be = (e) => {
	const t = ge(e.options.target).querySelectorAll(fe);
	for (let n = 0, o = t.length; n < o; n++) {
		const o = t[n];
		o && o.getAttribute(c$1) !== a && (Se(e, o), o.parentNode && o.parentNode.removeChild(o));
	}
};
var we = !1;
function Ne() {
	if (!1 !== we) return we;
	if ("undefined" != typeof document) {
		const e = document.head.querySelector("meta[property=\"csp-nonce\"]");
		if (e) return we = e.nonce || e.getAttribute("content") || void 0;
		const t = document.head.querySelector("meta[name=\"sc-nonce\"]");
		if (t) return we = t.getAttribute("content") || void 0;
	}
	return we = "undefined" != typeof __webpack_nonce__ ? __webpack_nonce__ : void 0;
}
var Ce = (e, t) => {
	const n = document.head, o = e || n, s = document.createElement("style"), r = ((e) => {
		const t = Array.from(e.querySelectorAll(`style[${c$1}]`));
		return t[t.length - 1];
	})(o), i = void 0 !== r ? r.nextSibling : null;
	s.setAttribute(c$1, a), s.setAttribute(l, u);
	const h = t || Ne();
	return h && s.setAttribute("nonce", h), o.insertBefore(s, i), s;
}, Oe = class {
	constructor(e, t) {
		this.element = Ce(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((e) => {
			var t;
			if (e.sheet) return e.sheet;
			const n = null !== (t = e.getRootNode().styleSheets) && void 0 !== t ? t : document.styleSheets;
			for (let t = 0, o = n.length; t < o; t++) {
				const o = n[t];
				if (o.ownerNode === e) return o;
			}
			throw v(17);
		})(this.element), this.length = 0;
	}
	insertRule(e, t) {
		try {
			return this.sheet.insertRule(t, e), this.length++, !0;
		} catch (e) {
			return !1;
		}
	}
	deleteRule(e) {
		this.sheet.deleteRule(e), this.length--;
	}
	getRule(e) {
		const t = this.sheet.cssRules[e];
		return t && t.cssText ? t.cssText : "";
	}
}, Ee = class {
	constructor(e, t) {
		this.element = Ce(e, t), this.nodes = this.element.childNodes, this.length = 0;
	}
	insertRule(e, t) {
		if (e <= this.length && e >= 0) {
			const n = document.createTextNode(t);
			return this.element.insertBefore(n, this.nodes[e] || null), this.length++, !0;
		}
		return !1;
	}
	deleteRule(e) {
		this.element.removeChild(this.nodes[e]), this.length--;
	}
	getRule(e) {
		return e < this.length ? this.nodes[e].textContent : "";
	}
};
var Ae = d;
var Pe = {
	isServer: !d,
	useCSSOMInjection: !f
};
var _e = class _e {
	static registerId(e) {
		return C$1(e);
	}
	constructor(e = $$1, t = {}, n) {
		this.options = Object.assign(Object.assign({}, Pe), e), this.gs = t, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(n), this.server = !!e.isServer, !this.server && d && Ae && (Ae = !1, be(this)), de(this, () => ((e) => {
			const t = e.getTag(), { length: n } = t;
			let o = "";
			for (let s = 0; s < n; s++) {
				const n = O$1(s);
				if (void 0 === n) continue;
				const r = e.names.get(n);
				if (void 0 === r || !r.size) continue;
				const i = t.getGroup(s);
				if (0 === i.length) continue;
				const a = c$1 + ".g" + s + "[id=\"" + n + "\"]";
				let l = "";
				for (const e of r) e.length > 0 && (l += e + ",");
				o += i + a + "{content:\"" + l + "\"}/*!sc*/\n";
			}
			return o;
		})(this));
	}
	rehydrate() {
		!this.server && d && be(this);
	}
	reconstructWithOptions(e, t = !0) {
		const n = new _e(Object.assign(Object.assign({}, this.options), e), this.gs, t && this.names || void 0);
		return n.keyframeIds = new Set(this.keyframeIds), !this.server && d && e.target !== this.options.target && ge(this.options.target) !== ge(e.target) && be(n), n;
	}
	allocateGSInstance(e) {
		return this.gs[e] = (this.gs[e] || 0) + 1;
	}
	getTag() {
		return this.tag || (this.tag = (e = (({ useCSSOMInjection: e, target: t, nonce: n }) => e ? new Oe(t, n) : new Ee(t, n))(this.options), new pe(e)));
		var e;
	}
	hasNameForId(e, t) {
		var n, o;
		return null !== (o = null === (n = this.names.get(e)) || void 0 === n ? void 0 : n.has(t)) && void 0 !== o && o;
	}
	registerName(e, t) {
		C$1(e), e.startsWith(m) && this.keyframeIds.add(e);
		const n = this.names.get(e);
		n ? n.add(t) : this.names.set(e, new Set([t]));
	}
	insertRules(e, t, n) {
		this.registerName(e, t), this.getTag().insertRules(C$1(e), n);
	}
	clearNames(e) {
		this.names.has(e) && this.names.get(e).clear();
	}
	clearRules(e) {
		this.getTag().clearGroup(C$1(e)), this.clearNames(e);
	}
	clearTag() {
		this.tag = void 0;
	}
};
var Ie = /* @__PURE__ */ new WeakSet(), $e = {
	animationIterationCount: 1,
	aspectRatio: 1,
	borderImageOutset: 1,
	borderImageSlice: 1,
	borderImageWidth: 1,
	columnCount: 1,
	columns: 1,
	flex: 1,
	flexGrow: 1,
	flexShrink: 1,
	gridRow: 1,
	gridRowEnd: 1,
	gridRowSpan: 1,
	gridRowStart: 1,
	gridColumn: 1,
	gridColumnEnd: 1,
	gridColumnSpan: 1,
	gridColumnStart: 1,
	fontWeight: 1,
	lineHeight: 1,
	opacity: 1,
	order: 1,
	orphans: 1,
	scale: 1,
	tabSize: 1,
	widows: 1,
	zIndex: 1,
	zoom: 1,
	WebkitLineClamp: 1,
	fillOpacity: 1,
	floodOpacity: 1,
	stopOpacity: 1,
	strokeDasharray: 1,
	strokeDashoffset: 1,
	strokeMiterlimit: 1,
	strokeOpacity: 1,
	strokeWidth: 1
};
function Re(e, t) {
	return null == t || "boolean" == typeof t || "" === t ? "" : "number" != typeof t || 0 === t || e in $e || e.startsWith("--") ? String(t).trim() : t + "px";
}
var je = 47;
function xe(e) {
	if (45 === e.charCodeAt(0) && 45 === e.charCodeAt(1)) return e;
	let t = "";
	for (let n = 0; n < e.length; n++) {
		const o = e.charCodeAt(n);
		t += o >= 65 && o <= 90 ? "-" + String.fromCharCode(o + 32) : e[n];
	}
	return t.startsWith("ms-") ? "-" + t : t;
}
var Te = Symbol.for("sc-keyframes");
function ke(e) {
	return "object" == typeof e && null !== e && Te in e;
}
function De(e) {
	return re$1(e) && !(e.prototype && e.prototype.isReactComponent);
}
var Ve = (e) => null == e || !1 === e || "" === e, Me = Symbol.for("react.client.reference");
function Ge(e) {
	return e.$$typeof === Me;
}
function Fe(e) {
	const t = e.$$id, n = (t && t.includes("#") ? t.split("#").pop() : t) || e.name || "unknown";
	console.warn(`Interpolating a client component (${n}) as a selector is not supported in server components. The component selector pattern requires access to the component's internal class name, which is not available across the server/client boundary. Use a plain CSS class selector instead.`);
}
function ze(e, t) {
	for (const n in e) {
		const o = e[n];
		e.hasOwnProperty(n) && !Ve(o) && (Array.isArray(o) && Ie.has(o) || re$1(o) ? t.push(xe(n) + ":", o, ";") : ue(o) ? (t.push(n + " {"), ze(o, t), t.push("}")) : t.push(xe(n) + ": " + Re(n, o) + ";"));
	}
}
function We(e, t, n, o, s = []) {
	if (Ve(e)) return s;
	const r = typeof e;
	if ("string" === r) return s.push(e), s;
	if ("function" === r) {
		if (Ge(e)) return Fe(e), s;
		if (De(e) && t) {
			const r = e(t);
			return "object" != typeof r || Array.isArray(r) || ke(r) || ue(r) || null === r || console.error(`${W$1(e)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), We(r, t, n, o, s);
		}
		return s.push(e), s;
	}
	if (Array.isArray(e)) {
		for (let r = 0; r < e.length; r++) We(e[r], t, n, o, s);
		return s;
	}
	return ce(e) ? (s.push(`.${e.styledComponentId}`), s) : ke(e) ? (n ? (e.inject(n, o), s.push(e.getName(o))) : s.push(e), s) : Ge(e) ? (Fe(e), s) : ue(e) ? e.toString !== Object.prototype.toString ? (s.push(e.toString()), s) : (ze(e, s), s) : (s.push(e.toString()), s);
}
var Le = F$1(u);
var Be = class {
	constructor(e, t, n) {
		this.rules = e, this.componentId = t, this.baseHash = G$1(Le, t), this.baseStyle = n, _e.registerId(t);
	}
	generateAndInjectStyles(e, t, n) {
		let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(e, t, n) : "";
		{
			let s = "";
			for (let o = 0; o < this.rules.length; o++) {
				const r = this.rules[o];
				if ("string" == typeof r) s += r;
				else if (r) if (De(r)) {
					const o = r(e);
					"string" == typeof o ? s += o : null != o && !1 !== o && ("object" != typeof o || Array.isArray(o) || ke(o) || ue(o) || console.error(`${W$1(r)} is not a styled component and cannot be referred to via component selector. See https://styled-components.com/docs/advanced#referring-to-other-components for more details.`), s += le(We(o, e, t, n)));
				} else s += le(We(r, e, t, n));
			}
			if (s) {
				this.dynamicNameCache || (this.dynamicNameCache = /* @__PURE__ */ new Map());
				const e = n.hash ? n.hash + s : s;
				let r = this.dynamicNameCache.get(e);
				if (!r) {
					if (r = V$1(G$1(G$1(this.baseHash, n.hash), s) >>> 0), this.dynamicNameCache.size >= 200) {
						const e = this.dynamicNameCache.keys().next().value;
						void 0 !== e && this.dynamicNameCache.delete(e);
					}
					this.dynamicNameCache.set(e, r);
				}
				if (!t.hasNameForId(this.componentId, r)) {
					const e = n(s, "." + r, void 0, this.componentId);
					t.insertRules(this.componentId, r, e);
				}
				o = ae$1(o, r);
			}
		}
		return o;
	}
};
var qe = /&/g;
function He(e, t) {
	let n = 0;
	for (; --t >= 0 && 92 === e.charCodeAt(t);) n++;
	return !(1 & ~n);
}
function Ye(e) {
	const t = e.length;
	let n = "", o = 0, s = 0, r = 0, i = !1, c = !1;
	for (let a = 0; a < t; a++) {
		const l = e.charCodeAt(a);
		if (0 !== r || i || l !== je || 42 !== e.charCodeAt(a + 1)) if (i) 42 === l && e.charCodeAt(a + 1) === je && (i = !1, a++);
		else if (34 !== l && 39 !== l || He(e, a)) {
			if (0 === r) if (123 === l) s++;
			else if (125 === l) {
				if (s--, s < 0) {
					c = !0;
					let n = a + 1;
					for (; n < t;) {
						const t = e.charCodeAt(n);
						if (59 === t || 10 === t) break;
						n++;
					}
					n < t && 59 === e.charCodeAt(n) && n++, s = 0, a = n - 1, o = n;
					continue;
				}
				0 === s && (n += e.substring(o, a + 1), o = a + 1);
			} else 59 === l && 0 === s && (n += e.substring(o, a + 1), o = a + 1);
		} else 0 === r ? r = l : r === l && (r = 0);
		else i = !0, a++;
	}
	return c || 0 !== s || 0 !== r ? (o < t && 0 === s && 0 === r && (n += e.substring(o)), n) : e;
}
function Ue(e, t) {
	const n = t + " ", o = "," + n;
	for (let s = 0; s < e.length; s++) {
		const r = e[s];
		if ("rule" === r.type) {
			r.value = (n + r.value).replaceAll(",", o);
			const e = r.props, t = [];
			for (let o = 0; o < e.length; o++) t[o] = n + e[o];
			r.props = t;
		}
		Array.isArray(r.children) && "@keyframes" !== r.type && Ue(r.children, t);
	}
	return e;
}
function Je({ options: e = $$1, plugins: t = I$1 } = $$1) {
	let n, s, r;
	const i = (e, t, o) => o.startsWith(s) && o.endsWith(s) && o.replaceAll(s, "").length > 0 ? `.${n}` : e, c = t.slice();
	c.push((e) => {
		e.type === "rule" && e.value.includes("&") && (r || (r = new RegExp(`\\${s}\\b`, "g")), e.props[0] = e.props[0].replace(qe, s).replace(r, i));
	}), e.prefix && c.push(prefixer), c.push(stringify);
	let a = [];
	const l = middleware(c.concat(rulesheet((e) => a.push(e)))), u = (t, i = "", c = "", u = "&") => {
		n = u, s = i, r = void 0;
		const h = function(e) {
			const t = -1 !== e.indexOf("//"), n = -1 !== e.indexOf("}");
			if (!t && !n) return e;
			if (!t) return Ye(e);
			const o = e.length;
			let s = "", r = 0, i = 0, c = 0, a = 0, l = 0, u = !1;
			for (; i < o;) {
				const t = e.charCodeAt(i);
				if (34 !== t && 39 !== t || He(e, i)) if (0 === c) if (t === je && i + 1 < o && 42 === e.charCodeAt(i + 1)) {
					for (i += 2; i + 1 < o && (42 !== e.charCodeAt(i) || e.charCodeAt(i + 1) !== je);) i++;
					i += 2;
				} else if (40 !== t) if (41 !== t) if (a > 0) i++;
				else if (42 === t && i + 1 < o && e.charCodeAt(i + 1) === je) s += e.substring(r, i), i += 2, r = i, u = !0;
				else if (t === je && i + 1 < o && e.charCodeAt(i + 1) === je) {
					for (s += e.substring(r, i); i < o && 10 !== e.charCodeAt(i);) i++;
					r = i, u = !0;
				} else 123 === t ? l++ : 125 === t && l--, i++;
				else a > 0 && a--, i++;
				else a++, i++;
				else i++;
				else 0 === c ? c = t : c === t && (c = 0), i++;
			}
			return u ? (r < o && (s += e.substring(r)), 0 === l ? s : Ye(s)) : 0 === l ? e : Ye(e);
		}(t);
		let d = compile(c || i ? c + " " + i + " { " + h + " }" : h);
		return e.namespace && (d = Ue(d, e.namespace)), a = [], serialize(d, l), a;
	}, h = e;
	let d = M$1;
	for (let e = 0; e < t.length; e++) t[e].name || v(15), d = G$1(d, t[e].name);
	return null != h && h.namespace && (d = G$1(d, h.namespace)), null != h && h.prefix && (d = G$1(d, "p")), u.hash = d !== M$1 ? d.toString() : "", u;
}
var Xe = new _e(), Ke = Je(), Qe = import_react.createContext({
	shouldForwardProp: void 0,
	styleSheet: Xe,
	stylis: Ke,
	stylisPlugins: void 0
});
Qe.Consumer;
function et() {
	return import_react.useContext(Qe);
}
var nt = import_react.createContext(void 0);
nt.Consumer;
var it = Object.prototype.hasOwnProperty, ct = {};
function at(e, t) {
	const n = "string" != typeof e ? "sc" : T$1(e);
	ct[n] = (ct[n] || 0) + 1;
	const o = n + "-" + z$1(u + n + ct[n]);
	return t ? t + "-" + o : o;
}
var lt;
function ut(o, s, r) {
	const i = ce(o), c = o, a = !L$1(o), { attrs: l = I$1, componentId: u = at(s.displayName, s.parentComponentId), displayName: h = B$1(o) } = s, d = s.displayName && s.componentId ? T$1(s.displayName) + "-" + s.componentId : s.componentId || u, p = i && c.attrs ? c.attrs.concat(l).filter(Boolean) : l;
	let { shouldForwardProp: f } = s;
	if (i && c.shouldForwardProp) {
		const e = c.shouldForwardProp;
		if (s.shouldForwardProp) {
			const t = s.shouldForwardProp;
			f = (n, o) => e(n, o) && t(n, o);
		} else f = e;
	}
	const m = new Be(r, d, i ? c.componentStyle : void 0);
	function y(o, s) {
		return function(o, s, r) {
			const { attrs: i, componentStyle: c, defaultProps: a, foldedComponentIds: l, styledComponentId: u, target: h } = o, d = import_react.useContext(nt), p = et(), f = o.shouldForwardProp || p.shouldForwardProp;
			import_react.useDebugValue && import_react.useDebugValue(u);
			const m = R$1(s, d, a) || $$1;
			let y, g;
			{
				const e = import_react.useRef(null), n = e.current;
				if (null !== n && n[1] === m && n[2] === p.styleSheet && n[3] === p.stylis && n[7] === c && function(e, t, n) {
					const o = e, s = t;
					let r = 0;
					for (const e in s) if (it.call(s, e) && (r++, o[e] !== s[e])) return !1;
					return r === n;
				}(n[0], s, n[4])) y = n[5], g = n[6];
				else {
					y = function(e, t, n) {
						const o = Object.assign(Object.assign({}, t), {
							className: void 0,
							theme: n
						}), s = e.length > 1;
						for (let n = 0; n < e.length; n++) {
							const r = e[n], i = re$1(r) ? r(s ? Object.assign({}, o) : o) : r;
							for (const e in i) "className" === e ? o.className = ae$1(o.className, i[e]) : "style" === e ? o.style = Object.assign(Object.assign({}, o.style), i[e]) : e in t && void 0 === t[e] || (o[e] = i[e]);
						}
						return "className" in t && "string" == typeof t.className && (o.className = ae$1(o.className, t.className)), o;
					}(i, s, m), g = function(e, n, o, s) {
						const r = e.generateAndInjectStyles(n, o, s);
						return import_react.useDebugValue && import_react.useDebugValue(r), r;
					}(c, y, p.styleSheet, p.stylis);
					let n = 0;
					for (const e in s) it.call(s, e) && n++;
					e.current = [
						s,
						m,
						p.styleSheet,
						p.stylis,
						n,
						y,
						g,
						c
					];
				}
			}
			o.warnTooManyClasses && o.warnTooManyClasses(g);
			const v = y.as || h, S = function(t, n, o, s) {
				const r = {};
				for (const i in t) void 0 === t[i] || "$" === i[0] || "as" === i || "theme" === i && t.theme === o || ("forwardedAs" === i ? r.as = t.forwardedAs : s && !s(i, n) || (r[i] = t[i], s || isPropValid(i) || (lt || (lt = /* @__PURE__ */ new Set())).has(i) || !L$1(n) || n.includes("-") || (lt.add(i), console.warn(`styled-components: it looks like an unknown prop "${i}" is being sent through to the DOM, which will likely trigger a React console error. If you would like automatic filtering of unknown props, you can opt-into that behavior via \`<StyleSheetManager shouldForwardProp={...}>\` (connect an API like \`@emotion/is-prop-valid\`) or consider using transient props (\`$\` prefix for automatic filtering.)`))));
				return r;
			}(y, v, m, f);
			let b = ae$1(l, u);
			return g && (b += " " + g), y.className && (b += " " + y.className), S[L$1(v) && v.includes("-") ? "class" : "className"] = b, r && (S.ref = r), (0, import_react.createElement)(v, S);
		}(g, o, s);
	}
	y.displayName = h;
	let g = import_react.forwardRef(y);
	return g.attrs = p, g.componentStyle = m, g.displayName = h, g.shouldForwardProp = f, g.foldedComponentIds = i ? ae$1(c.foldedComponentIds, c.styledComponentId) : "", g.styledComponentId = d, g.target = i ? c.target : o, Object.defineProperty(g, "defaultProps", {
		get() {
			return this._foldedDefaultProps;
		},
		set(e) {
			this._foldedDefaultProps = i ? function(e, ...t) {
				for (const n of t) he(e, n, !0);
				return e;
			}({}, c.defaultProps, e) : e;
		}
	}), _$1(h, d), g.warnTooManyClasses = ((e, t) => {
		let n = {}, o = !1;
		return (s) => {
			!o && (n[s] = !0, Object.keys(n).length >= 200) && (console.warn(`Over 200 classes were generated for component ${e}${t ? ` with the id of "${t}"` : ""}.\nConsider using the attrs method, together with a style object for frequently changed styles.\nExample:\n  const Component = styled.div.attrs(props => ({\n    style: {\n      background: props.background,\n    },\n  }))\`width: 100%;\`\n\n  <Component />`), o = !0, n = {});
		};
	})(h, d), de(g, () => `.${g.styledComponentId}`), a && se(g, o, {
		attrs: !0,
		componentStyle: !0,
		displayName: !0,
		foldedComponentIds: !0,
		shouldForwardProp: !0,
		styledComponentId: !0,
		target: !0
	}), g;
}
var ht = new Set([
	"a",
	"abbr",
	"address",
	"area",
	"article",
	"aside",
	"audio",
	"b",
	"bdi",
	"bdo",
	"blockquote",
	"body",
	"button",
	"br",
	"canvas",
	"caption",
	"cite",
	"code",
	"col",
	"colgroup",
	"data",
	"datalist",
	"dd",
	"del",
	"details",
	"dfn",
	"dialog",
	"div",
	"dl",
	"dt",
	"em",
	"embed",
	"fieldset",
	"figcaption",
	"figure",
	"footer",
	"form",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"header",
	"hgroup",
	"hr",
	"html",
	"i",
	"iframe",
	"img",
	"input",
	"ins",
	"kbd",
	"label",
	"legend",
	"li",
	"main",
	"map",
	"mark",
	"menu",
	"meter",
	"nav",
	"object",
	"ol",
	"optgroup",
	"option",
	"output",
	"p",
	"picture",
	"pre",
	"progress",
	"q",
	"rp",
	"rt",
	"ruby",
	"s",
	"samp",
	"search",
	"section",
	"select",
	"slot",
	"small",
	"span",
	"strong",
	"sub",
	"summary",
	"sup",
	"table",
	"tbody",
	"td",
	"template",
	"textarea",
	"tfoot",
	"th",
	"thead",
	"time",
	"tr",
	"u",
	"ul",
	"var",
	"video",
	"wbr",
	"circle",
	"clipPath",
	"defs",
	"ellipse",
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence",
	"filter",
	"foreignObject",
	"g",
	"image",
	"line",
	"linearGradient",
	"marker",
	"mask",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"radialGradient",
	"rect",
	"stop",
	"svg",
	"switch",
	"symbol",
	"text",
	"textPath",
	"tspan",
	"use"
]);
function dt(e, t) {
	const n = [e[0]];
	for (let o = 0, s = t.length; o < s; o += 1) n.push(t[o], e[o + 1]);
	return n;
}
var pt = (e) => (Ie.add(e), e);
function ft(e, ...t) {
	if (re$1(e) || ue(e)) return pt(We(dt(I$1, [e, ...t])));
	const n = e;
	return 0 === t.length && 1 === n.length && "string" == typeof n[0] ? We(n) : pt(We(dt(n, t)));
}
function mt(e, t, n = $$1) {
	if (!t) throw v(1, t);
	const o = (o, ...s) => e(t, n, ft(o, ...s));
	return o.attrs = (o) => mt(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, o).filter(Boolean) })), o.withConfig = (o) => mt(e, t, Object.assign(Object.assign({}, n), o)), o;
}
var yt = (e) => mt(ut, e), gt = yt;
ht.forEach((e) => {
	gt[e] = yt(e);
});
var vt = class {
	constructor(e, t) {
		this.instanceRules = /* @__PURE__ */ new Map(), this.rules = e, this.componentId = t, this.isStatic = function(e) {
			for (let t = 0; t < e.length; t += 1) {
				const n = e[t];
				if (re$1(n) && !ce(n)) return !1;
			}
			return !0;
		}(e), _e.registerId(this.componentId);
	}
	removeStyles(e, t) {
		this.instanceRules.delete(e), this.rebuildGroup(t);
	}
	renderStyles(e, t, n, o) {
		const s = this.componentId;
		if (this.isStatic) {
			if (n.hasNameForId(s, s + e)) this.instanceRules.has(e) || this.computeRules(e, t, n, o);
			else {
				const r = this.computeRules(e, t, n, o);
				n.insertRules(s, r.name, r.rules);
			}
			return;
		}
		const r = this.instanceRules.get(e);
		if (this.computeRules(e, t, n, o), !n.server && r) {
			const t = r.rules, n = this.instanceRules.get(e).rules;
			if (t.length === n.length) {
				let e = !0;
				for (let o = 0; o < t.length; o++) if (t[o] !== n[o]) {
					e = !1;
					break;
				}
				if (e) return;
			}
		}
		this.rebuildGroup(n);
	}
	computeRules(e, t, n, o) {
		const s = le(We(this.rules, t, n, o)), r = {
			name: this.componentId + e,
			rules: o(s, "")
		};
		return this.instanceRules.set(e, r), r;
	}
	rebuildGroup(e) {
		const t = this.componentId;
		e.clearRules(t);
		for (const n of this.instanceRules.values()) e.insertRules(t, n.name, n.rules);
	}
};
function St(e, ...n) {
	const o = ft(e, ...n), s = `sc-global-${z$1(JSON.stringify(o))}`, r = new vt(o, s);
	_$1(s);
	const i = (e) => {
		const n = et(), i = import_react.useContext(nt);
		let a;
		{
			const e = import_react.useRef(null);
			null === e.current && (e.current = n.styleSheet.allocateGSInstance(s)), a = e.current;
		}
		import_react.Children.count(e.children) && console.warn(`The global style component ${s} was given child JSX. createGlobalStyle does not render children.`), o.some((e) => "string" == typeof e && -1 !== e.indexOf("@import")) && console.warn("Please do not use @import CSS syntax in createGlobalStyle at this time, as the CSSOM APIs we use in production do not handle it well. Instead, we recommend using a library such as react-helmet to inject a typical <link> meta tag to the stylesheet, or simply embedding it manually in your index.html <head> section for a simpler app."), n.styleSheet.server && c(a, e, n.styleSheet, i, n.stylis);
		{
			const o = r.isStatic ? [
				a,
				n.styleSheet,
				r
			] : [
				a,
				e,
				n.styleSheet,
				i,
				n.stylis,
				r
			], l = import_react.useRef(r);
			import_react.useLayoutEffect(() => {
				n.styleSheet.server || (l.current !== r && (n.styleSheet.clearRules(s), l.current = r), c(a, e, n.styleSheet, i, n.stylis));
			}, o), import_react.useLayoutEffect(() => () => {
				n.styleSheet.server || r.removeStyles(a, n.styleSheet);
			}, [
				a,
				n.styleSheet,
				r
			]);
		}
		return n.styleSheet.server && r.instanceRules.delete(a), null;
	};
	function c(e, t, n, o, s) {
		if (r.isStatic) r.renderStyles(e, y, n, s);
		else {
			const c = Object.assign(Object.assign({}, t), { theme: R$1(t, o, i.defaultProps) });
			r.renderStyles(e, c, n, s);
		}
	}
	return import_react.memo(i);
}
var Ct;
var Ot = class {
	constructor(e, t) {
		this[Ct] = !0, this.inject = (e, t = Ke) => {
			const n = this.getName(t);
			if (!e.hasNameForId(this.id, n)) {
				const o = t(this.rules, n, "@keyframes");
				e.insertRules(this.id, n, o);
			}
		}, this.name = e, this.id = m + e, this.rules = t, C$1(this.id), de(this, () => {
			throw v(12, String(this.name));
		});
	}
	getName(e = Ke) {
		return e.hash ? this.name + V$1(+e.hash >>> 0) : this.name;
	}
};
function Et(e, ...t) {
	"undefined" != typeof navigator && "ReactNative" === navigator.product && console.warn("`keyframes` cannot be used on ReactNative, only on the web. To do animation in ReactNative please use Animated.");
	const n = le(ft(e, ...t));
	return new Ot(z$1(n), n);
}
Ct = Te;
"undefined" != typeof navigator && "ReactNative" === navigator.product && console.warn("It looks like you've imported 'styled-components' on React Native.\nPerhaps you're looking to import 'styled-components/native'?\nRead more about this at https://styled-components.com/docs/basics#react-native");
var It = `__sc-${c$1}__`;
"undefined" != typeof window && (window[It] || (window[It] = 0), 1 === window[It] && console.warn("It looks like there are several instances of 'styled-components' initialized in this application. This may cause dynamic styles to not render properly, errors during the rehydration process, a missing theme prop, and makes your application bigger without good reason.\n\nSee https://styled-components.com/docs/faqs#why-am-i-getting-a-warning-about-several-instances-of-module-on-the-page for more info."), window[It] += 1);
`${c$1}`;
`${c$1}`;
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/useActiveWallet-CvmN8neg.mjs
var w = (r) => {
	let [o, i] = (0, import_react.useState)("auto");
	return (0, import_react.useEffect)((() => {
		let e = new ResizeObserver(((e) => {
			i(e[0]?.contentRect.height ?? "auto");
		}));
		return r.current && e.observe(r.current), () => {
			r.current && e.unobserve(r.current);
		};
	}), [r.current]), o;
}, k = gt.div`
  text-align: left;
  flex-grow: 1;
`, $ = gt.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex-grow: 1;
`, S = gt.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  /* for Internet Explorer, Edge */
  -ms-overflow-style: none;

  /* for Firefox */
  scrollbar-width: none;

  /* for Chrome, Safari, and Opera */
  &::-webkit-scrollbar {
    display: none;
  }
`, C = gt(S)`
  ${(e) => "light" === e.$colorScheme ? "background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;" : "dark" === e.$colorScheme ? "background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;" : void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
  max-height: 400px;
  overflow-y: auto;
  scrollbar-width: none;
  padding: 3px;
`;
var T = ft`
  && {
    width: 100%;
    font-size: 16px;
    line-height: 24px;
    min-height: 56px;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    align-items: center;
    color: var(--privy-color-foreground);

    padding: 10px 12px;
    border: 1px solid var(--privy-color-foreground-4) !important;
    border-radius: var(--privy-border-radius-md);
    transition: background-color 200ms ease;

    cursor: pointer;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      cursor: pointer;
      background-color: var(--privy-color-background-2);
    }
  }
`;
var z = gt.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`, j = gt.button.attrs({ className: "login-method-button" })`
  ${T}
`;
gt.a`
  ${T}
`;
var I = gt.div`
  width: 32px;
  height: 32px;
  border-radius: ${(e) => e.$fullSize ? "0" : "4px"};
  background: ${(e) => e.$fullSize ? "transparent" : "var(--privy-color-background-2)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: ${(e) => e.$fullSize ? "32px" : "18px"};
    height: ${(e) => e.$fullSize ? "32px" : "18px"};
    color: ${(e) => e.$fullSize ? "inherit" : "var(--privy-color-icon-muted)"};
  }
`, O = gt.div`
  width: 100%;
  height: 100%;
  min-height: inherit;
  display: flex;
  flex-direction: column;
  ${(e) => e.$if ? "display: none;" : ""}
`, W = gt.div`
  width: 100%;
  height: 100%;
  padding: ${(e) => e.$withPadding ? "64px 0px" : "0px"};
`, M = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  gap: 12px;
  & h3 {
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px;
  }
  & p {
    max-width: 300px;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }
`, A = ({ success: e, fail: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(N, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(E, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(R, { className: e ? "success" : t ? "fail" : "" }) }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(E, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, { className: e ? "success" : t ? "fail" : "" }) })] });
var E = gt.span`
  && {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
  }
`, N = gt.span`
  position: relative;
  width: 82px;
  height: 82px;
  display: inline-block;
`;
var P = gt.span`
  && {
    width: 82px;
    height: 82px;
    border-width: 4px;
    border-style: solid;
    border-color: ${(e) => e.color ?? "var(--privy-color-icon-subtle)"};
    border-bottom-color: transparent;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    animation: rotation 1.2s linear infinite;
    transition: border-color 800ms;
  }

  @keyframes rotation {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  &&&.success {
    border-color: var(--privy-color-icon-success);
    border-bottom-color: var(--privy-color-icon-success);
  }

  &&&.fail {
    border-color: var(--privy-color-icon-error);
    border-bottom-color: var(--privy-color-icon-error);
  }
`, R = gt(P)`
  && {
    border-bottom-color: ${(e) => e.color ?? "var(--privy-color-border-default)"};
    border-color: ${(e) => e.color ?? "var(--privy-color-border-default)"};
    animation: none;
    opacity: 0.5;
  }
`, _ = (e) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(L, { color: e.color || "var(--privy-color-foreground-3)" });
var L = gt(P)`
  && {
    height: 1rem;
    width: 1rem;
    margin: 2px 0;
    border-width: 1.5px;

    /* Override default Loader to match button transitions */
    transition: border-color 200ms ease;
  }
`;
async function U(e, t, r) {
	if (!t.shouldEnforceDefaultChainOnConnect) return;
	let o = Number(e.chainId.replace("eip155:", ""));
	if (!t.chains.find(((e) => e.id === o)) && ("wallet_connect_v2" !== e.connectorType || "metamask" !== e.walletClientType)) {
		r?.();
		try {
			await e.switchChain(t.defaultChain.id), e.chainId = v$2(toHex(t.defaultChain.id));
		} catch {
			k$3.warn("Unable to switch to default chain after connect", { chainId: t.defaultChain.id });
		}
	}
}
var q = /*#__PURE__*/ (0, import_react.createContext)({});
var B = ({ children: r }) => {
	let o = le$1(), [i, n] = (0, import_react.useState)({});
	return s$1("login", { onComplete: ({ loginAccount: e }) => {
		e && "passkey" !== e.type && "cross_app" !== e.type && ("wallet" !== e.type || "privy" !== e.walletClientType) && (B$3.put(D(o.id), e.type), "wallet" === e.type ? (B$3.put(F(o.id), e.walletClientType), B$3.put(G(o.id), e.chainType), n({
			accountType: e.type,
			walletClientType: e.walletClientType,
			chainType: e.chainType
		})) : (B$3.del(F(o.id)), B$3.del(G(o.id)), n({ accountType: e.type })));
	} }), (0, import_react.useEffect)((() => {
		if (!o.id) return;
		let e = B$3.get(D(o.id)), t = B$3.get(F(o.id)), r = B$3.get(G(o.id));
		e && n("wallet" === e ? {
			accountType: e,
			walletClientType: t,
			chainType: r
		} : { accountType: e });
	}), [o.id]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(q.Provider, {
		value: i,
		children: r
	});
};
var D = (e) => `privy:${e}:recent-login-method`, F = (e) => `privy:${e}:recent-login-wallet-client`, G = (e) => `privy:${e}:recent-login-chain-type`;
var H = () => (0, import_react.useContext)(q), J = (e) => {
	s$1("fundWallet", e);
	let { fundWallet: t } = l$5();
	return { fundWallet: ({ address: e, options: r }) => t(e, r) };
};
function K(e) {
	let { login: t } = (0, import_react.useContext)(v$3);
	return s$1("login", e), { login: t };
}
function Q(e) {
	let { logout: t } = (0, import_react.useContext)(v$3);
	return s$1("logout", e), { logout: t };
}
function V(e) {
	let { connectWallet: t } = (0, import_react.useContext)(v$3);
	return s$1("connectWallet", e), { connectWallet: t };
}
var X = create((() => ({
	isModalOpen: !1,
	resolvers: null
})));
var Y = create((() => ({}))), te = async () => {
	let e, t, r = new Promise(((r, o) => {
		e = r, t = o;
	}));
	return Y.setState({}), X.setState({
		isModalOpen: !0,
		resolvers: {
			resolve: e,
			reject: t
		}
	}), await r;
}, oe = ({ address: e, client: t, appId: r }) => {
	let o = `${t}:${e}`;
	r && B$3.put(ne(r), o), X.setState({ wallet: o });
}, ne = (e) => `privy:${e}:active-wallet-connection`, ae = () => {
	let e = le$1(), { wallets: r } = p$1(), { connectors: o } = l$5(), a = (0, import_react.useMemo)((() => o.filter(F$2).flatMap(((e) => e.wallets))), [o]), l = X(((e) => e.wallet));
	(0, import_react.useEffect)((() => {
		if (!e.id) return;
		let t = B$3.get(ne(e.id));
		X.setState({ wallet: t });
	}), [e.id]);
	let s = (0, import_react.useMemo)((() => {
		if (!l) return;
		let [, e] = l.split(":");
		return r.find(((t) => t.address === e)) || a.find(((t) => t.address === e));
	}), [
		l,
		r,
		a
	]), c = (0, import_react.useMemo)((() => s ? "ethereum" === s.type ? s.chainId : "solana" : void 0), [s]);
	return {
		connect: async (t) => {
			t?.reset && (B$3.del(ne(e.id)), X.setState({ wallet: void 0 }));
			let { wallet: o } = await te();
			if (!o) return {};
			let [, i] = o.split(":"), n = r.find(((e) => e.address === i));
			if (n) return {
				wallet: n,
				network: n.chainId
			};
			let l = a.find(((e) => e.address === i));
			return l ? {
				wallet: l,
				network: "solana"
			} : {};
		},
		setActiveWallet: (0, import_react.useCallback)(((t) => {
			oe({
				address: t.address,
				client: t.walletClientType,
				appId: e.id
			});
		}), [e.id]),
		wallet: s,
		network: c
	};
};
//#endregion
export { L$2 as $, r$4 as $t, r$2 as A, b$2 as At, u$2 as B, x$2 as Bt, w as C, s$6 as Cn, R$3 as Ct, ft as D, X$2 as Dt, St as E, W$3 as Et, d$1 as F, m$2 as Ft, s$2 as G, E$4 as Gt, a$2 as H, z$3 as Ht, f$1 as I, p$2 as It, D$2 as J, d$3 as Jt, $$2 as K, a$3 as Kt, l$1 as L, q$3 as Lt, t$2 as M, g$1 as Mt, u$1 as N, j$3 as Nt, gt as O, Y$2 as Ot, c$3 as P, k$3 as Pt, J$2 as Q, o$2 as Qt, m$1 as R, v$2 as Rt, oe as S, s$5 as Sn, O$3 as St, Et as T, T$3 as Tt, e$3 as U, l$2 as Ut, y$1 as V, y$2 as Vt, i$2 as W, n$3 as Wt, F$2 as X, l$3 as Xt, E$2 as Y, i$3 as Yt, I$2 as Z, n$4 as Zt, W as _, y$3 as _n, F$3 as _t, H as a, _$4 as an, T$2 as at, j as b, l$5 as bn, M$3 as bt, K as c, d$4 as cn, q$2 as ct, P as d, k$4 as dn, require_lib as dt, s$3 as en, M$2 as et, Q as f, o$3 as fn, A$3 as ft, V as g, v$3 as gn, E$3 as gt, U as h, s$4 as hn, D$3 as ht, C as i, create as in, S$2 as it, s$1 as j, f$2 as jt, a$1 as k, Z$2 as kt, M as l, f$3 as ln, x$1 as lt, S as m, r$6 as mn, C$2 as mt, A as n, u$4 as nn, O$2 as nt, I as o, b$3 as on, U$2 as ot, R as p, p$3 as pn, B$3 as pt, A$2 as q, c$5 as qt, B as r, ofetch as rn, P$2 as rt, J as s, c$6 as sn, W$2 as st, $ as t, t$4 as tn, N$2 as tt, O as u, h$2 as un, z$2 as ut, _ as v, a$4 as vn, G$2 as vt, z as w, S$3 as wt, k as x, n$6 as xn, N$3 as xt, ae as y, i$5 as yn, I$3 as yt, p$1 as z, w$2 as zt };

//# sourceMappingURL=useActiveWallet-CvmN8neg-C96VpISj.js.map