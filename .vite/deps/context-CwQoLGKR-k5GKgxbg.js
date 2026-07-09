import { c as __toESM, n as __commonJSMin, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { A as fromBytes, B as toString, D as concat$1, E as assert$1, F as random, G as fromHex, H as validate, I as size, K as fromString$1, L as slice, M as fromString, O as from$4, R as toBigInt, Rn as keccak256, Sn as parseAccount, U as concat, V as trimLeft$1, at as isAddressEqual, dt as defineTransactionRequest, ft as formatTransactionRequest$1, j as fromNumber, lt as maxUint256, mn as formatUnits, mr as isHex, nt as stringify, pn as formatEther, q as isEqual, qn as toHex, rt as BaseError, xn as encodeFunctionData, z as toNumber } from "./ccip-K-jgSw6Y.js";
import { $ as getCode, A as toRpc$5, B as fromHex$3, C as assert$2, D as fromRpc$5, E as fromHex$1, Et as getAction, F as assert$3, H as keccak256$1, I as checksum, L as fromPublicKey, M as yParityToV, N as fromHex$2, O as fromTuple$2, P as toHex$3, R as isEqual$1, S as toRpcList$1, St as formatTransaction$1, T as from$5, U as sha256, V as toHex$1, W as validate$1, X as extendSchema, Y as defineChain, Z as serializeTransaction, _t as getTransactionType, at as sendTransaction, b as verify$4, dt as readContract, f as verifyHash$1, ft as parseEventLogs, h as getSelector, it as writeContract, j as toTuple$2, k as toHex$2, nt as defineTransactionReceipt, r as http, rt as formatTransactionReceipt$1, u as createPublicClient, v as recoverAddress, w as extract, x as fromRpcList$1, xt as defineTransaction, y as recoverPublicKey, z as validate$2 } from "./_esm-RR3wDLH9.js";
import { a as sha256$1, i as Field, o as sha384, r as createCurve, s as sha512 } from "./secp256k1-CbWQXysg.js";
import { a as base64url, i as base64nopad, r as base64, s as hex } from "./esm-B3XjN45Q.js";
//#region node_modules/@privy-io/js-sdk-core/dist/esm/crypto/resolve.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function o$30(o) {
	return {
		digest: o?.digest ?? ((o, t) => globalThis.crypto.subtle.digest(o, t)),
		randomUUID: o?.randomUUID ?? (() => globalThis.crypto.randomUUID())
	};
}
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/analytics-events.mjs
var t$49 = {
	path: "/api/v1/analytics_events",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/apps.mjs
var p$16 = {
	path: "/api/v1/apps/:app_id",
	method: "GET"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/coinbase.mjs
var n$19 = {
	path: "/api/v1/funding/coinbase_on_ramp/init",
	method: "POST"
}, a$24 = {
	path: "/api/v1/funding/coinbase_on_ramp/status",
	method: "GET"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/cross-app.mjs
var p$15 = {
	path: "/api/v1/apps/:app_id/cross-app/connections",
	method: "GET"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/custom-jwt-account.mjs
var t$48 = {
	path: "/api/v1/custom_jwt_account/authenticate",
	method: "POST"
}, a$23 = {
	path: "/api/v1/custom_jwt_account/link",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/farcaster.mjs
var a$22 = {
	path: "/api/v1/farcaster/init",
	method: "POST"
}, t$47 = {
	path: "/api/v1/farcaster/authenticate",
	method: "POST"
}, e$45 = {
	path: "/api/v1/farcaster/link",
	method: "POST"
}, h$10 = {
	path: "/api/v1/farcaster/unlink",
	method: "POST"
}, i$22 = {
	path: "/api/v1/farcaster/status",
	method: "GET"
}, p$14 = {
	path: "/api/v2/farcaster/init",
	method: "POST"
}, r$24 = {
	path: "/api/v2/farcaster/authenticate",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/guest.mjs
var t$46 = {
	path: "/api/v1/guest/authenticate",
	method: "POST"
}, a$21 = {
	path: "/api/v1/mfa/passkeys/init",
	method: "POST"
}, p$12 = {
	path: "/api/v1/mfa/passwordless_sms/init",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/oauth.mjs
var t$45 = {
	path: "/api/v1/oauth/authenticate",
	method: "POST"
}, a$19 = {
	path: "/api/v1/oauth/init",
	method: "POST"
}, h$9 = {
	path: "/api/v1/oauth/link",
	method: "POST"
}, o$29 = {
	path: "/api/v1/oauth/unlink",
	method: "POST"
}, t$44 = {
	path: "/api/v1/passkeys/link",
	method: "POST"
}, a$18 = {
	path: "/api/v1/passkeys/authenticate",
	method: "POST"
}, s$17 = {
	path: "/api/v1/passkeys/register",
	method: "POST"
}, e$42 = {
	path: "/api/v1/passkeys/authenticate/init",
	method: "POST"
}, p$11 = {
	path: "/api/v1/passkeys/register/init",
	method: "POST"
}, i$21 = {
	path: "/api/v1/passkeys/link/init",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/passwordless.mjs
var s$16 = {
	path: "/api/v1/passwordless/authenticate",
	method: "POST"
}, a$17 = {
	path: "/api/v1/passwordless/init",
	method: "POST"
}, p$10 = {
	path: "/api/v1/passwordless/link",
	method: "POST"
}, t$43 = {
	path: "/api/v1/passwordless/unlink",
	method: "POST"
}, e$41 = {
	path: "/api/v1/passwordless/update",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/passwordless-sms.mjs
var s$15 = {
	path: "/api/v1/passwordless_sms/authenticate",
	method: "POST"
}, a$16 = {
	path: "/api/v1/passwordless_sms/init",
	method: "POST"
}, p$9 = {
	path: "/api/v1/passwordless_sms/link",
	method: "POST"
}, t$42 = {
	path: "/api/v1/passwordless_sms/unlink",
	method: "POST"
}, e$40 = {
	path: "/api/v1/passwordless_sms/update",
	method: "POST"
}, e$39 = {
	path: "/api/v1/embedded_wallets/:address/recovery/key_material",
	method: "POST"
}, a$15 = {
	path: "/api/v1/recovery/oauth/init",
	method: "POST"
}, t$41 = {
	path: "/api/v1/recovery/oauth/authenticate",
	method: "POST"
}, o$28 = {
	path: "/api/v1/recovery/oauth/init_icloud",
	method: "POST"
}, h$7 = {
	path: "/api/v1/recovery/configuration_icloud",
	method: "POST"
}, d$7 = {
	path: "/api/v1/onramp/deposit_addresses/quote",
	method: "POST"
}, s$14 = {
	path: "/api/v1/onramp/deposit_addresses/orders/:order_id",
	method: "GET"
}, o$27 = {
	path: "/api/v1/onramp/deposit_addresses/:deposit_address_id/next_order",
	method: "GET"
}, p$8 = {
	path: "/api/v1/onramp/deposit_addresses/deposit_config",
	method: "GET"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/types.mjs
var e$37 = (e, c) => c ? Object.entries(c).reduce(((e, [c, r]) => e.replace(`:${c}`, `${r}`)), e) : e;
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/sessions.mjs
var s$13 = {
	path: "/api/v1/sessions",
	method: "POST"
}, o$26 = {
	path: "/api/v1/sessions/logout",
	method: "POST"
}, p$7 = {
	path: "/api/v1/apps/:app_id/smart_wallets",
	method: "GET"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/siwe.mjs
var t$40 = {
	path: "/api/v1/siwe/init",
	method: "POST"
}, i$19 = {
	path: "/api/v1/siwe/authenticate",
	method: "POST"
}, a$13 = {
	path: "/api/v1/siwe/link",
	method: "POST"
}, e$36 = {
	path: "/api/v1/siwe/link_smart_wallet",
	method: "POST"
}, h$6 = {
	path: "/api/v1/siwe/unlink",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/siws.mjs
var t$39 = {
	path: "/api/v1/siws/init",
	method: "POST"
}, i$18 = {
	path: "/api/v1/siws/authenticate",
	method: "POST"
}, a$12 = {
	path: "/api/v1/siws/link",
	method: "POST"
}, h$5 = {
	path: "/api/v1/siws/unlink",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/terms.mjs
var e$35 = {
	path: "/api/v1/users/me/accept_terms",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/routes/dist/esm/moonpay.mjs
var o$25 = {
	path: "/api/v1/plugins/moonpay_on_ramp/sign",
	method: "POST"
}, t$38 = {
	path: "/api/v1/wallets",
	method: "POST"
}, l$4 = {
	path: "/api/v1/wallets/:wallet_id",
	method: "GET"
}, p$6 = {
	path: "/api/v1/wallets/:wallet_id/rpc",
	method: "POST"
}, i$17 = {
	path: "/api/v1/wallets/:wallet_id",
	method: "PATCH"
}, d$6 = {
	path: "/api/v1/wallets/revoke",
	method: "POST"
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/AppApi.mjs
var r$23 = class {
	getConfig() {
		return this._privyInternal.config;
	}
	async getSmartWalletConfig() {
		return this._smartWalletConfig || (this._smartWalletConfig = await this._privyInternal.fetch(p$7, { params: { app_id: this.appId } })), this._smartWalletConfig;
	}
	get appId() {
		return this._privyInternal.appId;
	}
	constructor(t) {
		this._privyInternal = t;
	}
};
//#endregion
//#region node_modules/jose/dist/browser/lib/buffer_utils.js
var encoder$1 = new TextEncoder();
var decoder = new TextDecoder();
//#endregion
//#region node_modules/jose/dist/browser/runtime/base64url.js
var encodeBase64 = (input) => {
	let unencoded = input;
	if (typeof unencoded === "string") unencoded = encoder$1.encode(unencoded);
	const CHUNK_SIZE = 32768;
	const arr = [];
	for (let i = 0; i < unencoded.length; i += CHUNK_SIZE) arr.push(String.fromCharCode.apply(null, unencoded.subarray(i, i + CHUNK_SIZE)));
	return btoa(arr.join(""));
};
var encode$1 = (input) => {
	return encodeBase64(input).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
};
var decodeBase64 = (encoded) => {
	const binary = atob(encoded);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
};
var decode$1 = (input) => {
	let encoded = input;
	if (encoded instanceof Uint8Array) encoded = decoder.decode(encoded);
	encoded = encoded.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
	try {
		return decodeBase64(encoded);
	} catch (_a) {
		throw new TypeError("The input to be decoded is not correctly encoded.");
	}
};
//#endregion
//#region node_modules/jose/dist/browser/util/errors.js
var JOSEError = class extends Error {
	static get code() {
		return "ERR_JOSE_GENERIC";
	}
	constructor(message) {
		var _a;
		super(message);
		this.code = "ERR_JOSE_GENERIC";
		this.name = this.constructor.name;
		(_a = Error.captureStackTrace) === null || _a === void 0 || _a.call(Error, this, this.constructor);
	}
};
var JWTInvalid = class extends JOSEError {
	constructor() {
		super(...arguments);
		this.code = "ERR_JWT_INVALID";
	}
	static get code() {
		return "ERR_JWT_INVALID";
	}
};
//#endregion
//#region node_modules/jose/dist/browser/lib/is_object.js
function isObjectLike(value) {
	return typeof value === "object" && value !== null;
}
function isObject$1(input) {
	if (!isObjectLike(input) || Object.prototype.toString.call(input) !== "[object Object]") return false;
	if (Object.getPrototypeOf(input) === null) return true;
	let proto = input;
	while (Object.getPrototypeOf(proto) !== null) proto = Object.getPrototypeOf(proto);
	return Object.getPrototypeOf(input) === proto;
}
//#endregion
//#region node_modules/jose/dist/browser/util/base64url.js
var encode = encode$1;
var decode = decode$1;
//#endregion
//#region node_modules/jose/dist/browser/util/decode_jwt.js
function decodeJwt(jwt) {
	if (typeof jwt !== "string") throw new JWTInvalid("JWTs must use Compact JWS serialization, JWT must be a string");
	const { 1: payload, length } = jwt.split(".");
	if (length === 5) throw new JWTInvalid("Only JWTs using Compact JWS serialization can be decoded");
	if (length !== 3) throw new JWTInvalid("Invalid JWT");
	if (!payload) throw new JWTInvalid("JWTs must contain a payload");
	let decoded;
	try {
		decoded = decode(payload);
	} catch (_a) {
		throw new JWTInvalid("Failed to base64url decode the payload");
	}
	let result;
	try {
		result = JSON.parse(decoder.decode(decoded));
	} catch (_b) {
		throw new JWTInvalid("Failed to parse the decoded payload as JSON");
	}
	if (!isObject$1(result)) throw new JWTInvalid("Invalid JWT Claims Set");
	return result;
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/Token.mjs
var t$37 = class t$37 {
	static parse(e) {
		try {
			return new t$37(e);
		} catch (e) {
			return null;
		}
	}
	get subject() {
		return this._decoded.sub;
	}
	get expiration() {
		return this._decoded.exp;
	}
	get issuer() {
		return this._decoded.iss;
	}
	get audience() {
		return this._decoded.aud;
	}
	isExpired(e = 0) {
		return Date.now() >= 1e3 * (this.expiration - e);
	}
	constructor(t) {
		this.value = t, this._decoded = decodeJwt(t);
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/CrossAppApi.mjs
var t$36 = class t$36 {
	async updateOnCrossAppAuthentication(r, e) {
		let s = e.access_token, o = t$36.providerAccessTokenStorageKey(r);
		await this._storage.put(o, s);
	}
	async getProviderAccessToken(r) {
		let s = t$36.providerAccessTokenStorageKey(r), o = await this._storage.get(s);
		if ("string" != typeof o) return null;
		try {
			if (new t$37(o).isExpired()) throw Error("JWT is expired");
			return o;
		} catch {
			return await this._storage.del(s), null;
		}
	}
	async getCrossAppConnections() {
		return await this._privyInternal.fetch(p$15, { params: { app_id: this._privyInternal.appId } });
	}
	constructor(r, e) {
		this._privyInternal = r, this._storage = e;
	}
};
t$36.providerAccessTokenStorageKey = (r) => `privy:cross-app:${r}`;
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/DelegatedWalletsApi.mjs
var t$35 = class {
	async revoke() {
		await this._privyInternal.fetch(d$6, {});
	}
	constructor(r) {
		this._privyInternal = r;
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/add-privy-rpc-to-chain.mjs
function r$22(r, p) {
	return {
		...r,
		rpcUrls: {
			...r.rpcUrls,
			privy: { http: [p] }
		}
	};
}
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/arbitrum.mjs
var t$34 = {
	id: 42161,
	name: "Arbitrum One",
	network: "arbitrum",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://arbitrum-mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://arb-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://arb-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://arbitrum-mainnet.infura.io/v3"],
			webSocket: ["wss://arbitrum-mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://arb1.arbitrum.io/rpc"] },
		public: { http: ["https://arb1.arbitrum.io/rpc"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Arbiscan",
			url: "https://arbiscan.io"
		},
		default: {
			name: "Arbiscan",
			url: "https://arbiscan.io"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/arbitrumSepolia.mjs
var r$21 = {
	id: 421614,
	name: "Arbitrum Sepolia",
	network: "arbitrum-sepolia",
	nativeCurrency: {
		name: "Arbitrum Sepolia Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://arbitrum-sepolia.rpc.privy.systems"] },
		default: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
		public: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://sepolia-explorer.arbitrum.io"
	} },
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/avalanche.mjs
var a$10 = {
	id: 43114,
	name: "Avalanche",
	network: "avalanche",
	nativeCurrency: {
		decimals: 18,
		name: "Avalanche",
		symbol: "AVAX"
	},
	rpcUrls: {
		default: { http: ["https://api.avax.network/ext/bc/C/rpc"] },
		public: { http: ["https://api.avax.network/ext/bc/C/rpc"] }
	},
	blockExplorers: {
		etherscan: {
			name: "SnowTrace",
			url: "https://snowtrace.io"
		},
		default: {
			name: "SnowTrace",
			url: "https://snowtrace.io"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/avalancheFuji.mjs
var t$33 = {
	id: 43113,
	name: "Avalanche Fuji",
	network: "avalanche-fuji",
	nativeCurrency: {
		decimals: 18,
		name: "Avalanche Fuji",
		symbol: "AVAX"
	},
	rpcUrls: {
		default: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] },
		public: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] }
	},
	blockExplorers: {
		etherscan: {
			name: "SnowTrace",
			url: "https://testnet.snowtrace.io"
		},
		default: {
			name: "SnowTrace",
			url: "https://testnet.snowtrace.io"
		}
	},
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/base.mjs
var e$33 = {
	id: 8453,
	network: "base",
	name: "Base",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://base-mainnet.rpc.privy.systems"] },
		default: { http: ["https://mainnet.base.org"] },
		public: { http: ["https://mainnet.base.org"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Basescan",
			url: "https://basescan.org"
		},
		default: {
			name: "Basescan",
			url: "https://basescan.org"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/baseSepolia.mjs
var e$32 = {
	id: 84532,
	network: "base-sepolia",
	name: "Base Sepolia",
	nativeCurrency: {
		name: "Sepolia Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://base-sepolia.rpc.privy.systems"] },
		default: { http: ["https://sepolia.base.org"] },
		public: { http: ["https://sepolia.base.org"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://base-sepolia.blockscout.com"
	} },
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/berachainArtio.mjs
var t$32 = {
	id: 80085,
	network: "berachain-artio",
	name: "Berachain Artio",
	nativeCurrency: {
		name: "BERA",
		symbol: "BERA",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://berachain-artio.rpc.privy.systems"] },
		public: { http: ["https://berachain-artio.rpc.privy.systems"] }
	},
	blockExplorers: { default: {
		name: "Beratrail",
		url: "https://artio.beratrail.io"
	} },
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/bsc.mjs
var t$31 = {
	id: 56,
	network: "bsc",
	name: "Binance Smart Chain",
	nativeCurrency: {
		name: "BNB",
		symbol: "BNB",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://bsc-mainnet.rpc.privy.systems"] },
		default: { http: ["https://56.rpc.thirdweb.com"] },
		public: { http: ["https://56.rpc.thirdweb.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "BscScan",
			url: "https://bscscan.com"
		},
		default: {
			name: "BscScan",
			url: "https://bscscan.com"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/celo.mjs
var e$31 = {
	id: 42220,
	name: "Celo Mainnet",
	network: "celo",
	nativeCurrency: {
		decimals: 18,
		name: "CELO",
		symbol: "CELO"
	},
	rpcUrls: {
		default: { http: ["https://forno.celo.org"] },
		infura: { http: ["https://celo-mainnet.infura.io/v3"] },
		public: { http: ["https://forno.celo.org"] }
	},
	blockExplorers: {
		default: {
			name: "Celo Explorer",
			url: "https://explorer.celo.org/mainnet"
		},
		etherscan: {
			name: "CeloScan",
			url: "https://celoscan.io"
		}
	},
	testnet: !1
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/celoAlfajores.mjs
var e$30 = {
	id: 44787,
	name: "Celo Alfajores Testnet",
	network: "celo-alfajores",
	nativeCurrency: {
		decimals: 18,
		name: "CELO",
		symbol: "CELO"
	},
	rpcUrls: {
		default: { http: ["https://alfajores-forno.celo-testnet.org"] },
		infura: { http: ["https://celo-alfajores.infura.io/v3"] },
		public: { http: ["https://alfajores-forno.celo-testnet.org"] }
	},
	blockExplorers: {
		default: {
			name: "Celo Explorer",
			url: "https://explorer.celo.org/alfajores"
		},
		etherscan: {
			name: "CeloScan",
			url: "https://alfajores.celoscan.io/"
		}
	},
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/filecoin.mjs
var i$16 = {
	id: 314,
	name: "Filecoin - Mainnet",
	network: "filecoin-mainnet",
	nativeCurrency: {
		decimals: 18,
		name: "filecoin",
		symbol: "FIL"
	},
	rpcUrls: {
		default: { http: ["https://api.node.glif.io/rpc/v1"] },
		public: { http: ["https://api.node.glif.io/rpc/v1"] }
	},
	blockExplorers: {
		default: {
			name: "Filfox",
			url: "https://filfox.info/en"
		},
		filscan: {
			name: "Filscan",
			url: "https://filscan.io"
		},
		filscout: {
			name: "Filscout",
			url: "https://filscout.io/en"
		},
		glif: {
			name: "Glif",
			url: "https://explorer.glif.io"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/filecoinCalibration.mjs
var i$15 = {
	id: 314159,
	name: "Filecoin - Calibration testnet",
	network: "filecoin-calibration",
	nativeCurrency: {
		decimals: 18,
		name: "testnet filecoin",
		symbol: "tFIL"
	},
	rpcUrls: {
		default: { http: ["https://api.calibration.node.glif.io/rpc/v1"] },
		public: { http: ["https://api.calibration.node.glif.io/rpc/v1"] }
	},
	blockExplorers: { default: {
		name: "Filscan",
		url: "https://calibration.filscan.io"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/garnetHolesky.mjs
var t$30 = {
	id: 17069,
	name: "Garnet Holesky",
	network: "garnet-holesky",
	nativeCurrency: {
		name: "ETH",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://rpc.garnetchain.com"] },
		public: { http: ["https://rpc.garnetchain.com"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://explorer.garnetchain.com"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/gunz.mjs
var t$29 = {
	id: 43419,
	name: "Gunz Mainnet",
	network: "gunz",
	nativeCurrency: {
		name: "GUN",
		symbol: "GUN",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://gunz-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.gunzchain.io/ext/bc/2M47TxWHGnhNtq6pM5zPXdATBtuqubxn5EPFgFmEawCQr9WFML/rpc"] },
		public: { http: ["https://rpc.gunzchain.io/ext/bc/2M47TxWHGnhNtq6pM5zPXdATBtuqubxn5EPFgFmEawCQr9WFML/rpc"] }
	},
	blockExplorers: { default: {
		name: "Gunz Explorer",
		url: "https://gunzscan.io"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/holesky.mjs
var e$29 = {
	id: 17e3,
	name: "Holesky",
	network: "holesky",
	nativeCurrency: {
		name: "ETH",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://ethereum-holesky.publicnode.com"] },
		public: { http: ["https://ethereum-holesky.publicnode.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "EtherScan",
			url: "https://holesky.etherscan.io"
		},
		default: {
			name: "EtherScan",
			url: "https://holesky.etherscan.io"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/immutableZkEvm.mjs
var t$28 = {
	id: 13371,
	name: "Immutable zkEVM",
	network: "immutable-zkevm",
	nativeCurrency: {
		name: "Immutable Coin",
		symbol: "IMX",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://immutable-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.immutable.com"] },
		public: { http: ["https://rpc.immutable.com"] }
	},
	blockExplorers: { default: {
		name: "Immutable Explorer",
		url: "https://explorer.immutable.com"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/linea.mjs
var e$28 = {
	id: 59144,
	network: "linea-mainnet",
	name: "Linea Mainnet",
	nativeCurrency: {
		name: "Linea Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: {
			http: ["https://rpc.linea.build"],
			webSocket: ["wss://rpc.linea.build"]
		},
		public: {
			http: ["https://rpc.linea.build"],
			webSocket: ["wss://rpc.linea.build"]
		}
	},
	blockExplorers: {
		default: {
			name: "Etherscan",
			url: "https://lineascan.build"
		},
		etherscan: {
			name: "Etherscan",
			url: "https://lineascan.build"
		}
	},
	testnet: !1
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/lineaTestnet.mjs
var e$27 = {
	id: 59140,
	network: "linea-testnet",
	name: "Linea Goerli Testnet",
	nativeCurrency: {
		name: "Linea Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		infura: {
			http: ["https://linea-goerli.infura.io/v3"],
			webSocket: ["wss://linea-goerli.infura.io/ws/v3"]
		},
		default: {
			http: ["https://rpc.goerli.linea.build"],
			webSocket: ["wss://rpc.goerli.linea.build"]
		},
		public: {
			http: ["https://rpc.goerli.linea.build"],
			webSocket: ["wss://rpc.goerli.linea.build"]
		}
	},
	blockExplorers: {
		default: {
			name: "Etherscan",
			url: "https://goerli.lineascan.build"
		},
		etherscan: {
			name: "Etherscan",
			url: "https://goerli.lineascan.build"
		}
	},
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/lukso.mjs
var e$26 = {
	id: 42,
	network: "lukso",
	name: "LUKSO",
	nativeCurrency: {
		name: "LUKSO",
		symbol: "LYX",
		decimals: 18
	},
	rpcUrls: { default: {
		http: ["https://rpc.mainnet.lukso.network"],
		webSocket: ["wss://ws-rpc.mainnet.lukso.network"]
	} },
	blockExplorers: { default: {
		name: "LUKSO Mainnet Explorer",
		url: "https://explorer.execution.mainnet.lukso.network"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/mainnet.mjs
var t$27 = {
	id: 1,
	network: "homestead",
	name: "Ethereum",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://eth-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://eth-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://mainnet.infura.io/v3"],
			webSocket: ["wss://mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://cloudflare-eth.com"] },
		public: { http: ["https://cloudflare-eth.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Etherscan",
			url: "https://etherscan.io"
		},
		default: {
			name: "Etherscan",
			url: "https://etherscan.io"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/optimism.mjs
var t$26 = {
	id: 10,
	name: "OP Mainnet",
	network: "optimism",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://optimism-mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://opt-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://opt-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://optimism-mainnet.infura.io/v3"],
			webSocket: ["wss://optimism-mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://mainnet.optimism.io"] },
		public: { http: ["https://mainnet.optimism.io"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Etherscan",
			url: "https://optimistic.etherscan.io"
		},
		default: {
			name: "Optimism Explorer",
			url: "https://explorer.optimism.io"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/optimismSepolia.mjs
var t$25 = {
	id: 11155420,
	name: "Optimism Sepolia",
	network: "optimism-sepolia",
	nativeCurrency: {
		name: "Sepolia Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://optimism-sepolia.rpc.privy.systems"] },
		default: { http: ["https://sepolia.optimism.io"] },
		public: { http: ["https://sepolia.optimism.io"] },
		infura: { http: ["https://optimism-sepolia.infura.io/v3"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://optimism-sepolia.blockscout.com"
	} },
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/polygon.mjs
var o$23 = {
	id: 137,
	name: "Polygon Mainnet",
	network: "polygon",
	nativeCurrency: {
		name: "POL",
		symbol: "POL",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://polygon-mainnet.rpc.privy.systems"] },
		alchemy: {
			http: ["https://polygon-mainnet.g.alchemy.com/v2"],
			webSocket: ["wss://polygon-mainnet.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://polygon-mainnet.infura.io/v3"],
			webSocket: ["wss://polygon-mainnet.infura.io/ws/v3"]
		},
		default: { http: ["https://polygon-rpc.com"] },
		public: { http: ["https://polygon-rpc.com"] }
	},
	blockExplorers: {
		etherscan: {
			name: "PolygonScan",
			url: "https://polygonscan.com"
		},
		default: {
			name: "PolygonScan",
			url: "https://polygonscan.com"
		}
	}
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/polygonAmoy.mjs
var o$22 = {
	id: 80002,
	name: "Polygon Amoy",
	network: "polygon-amoy",
	nativeCurrency: {
		name: "POL",
		symbol: "POL",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://polygon-amoy.rpc.privy.systems"] },
		infura: {
			http: ["https://polygon-amoy.infura.io/v3"],
			webSocket: ["wss://polygon-amoy.infura.io/ws/v3"]
		},
		default: { http: ["https://rpc-amoy.polygon.technology"] }
	},
	blockExplorers: { default: {
		name: "OK LINK",
		url: "https://www.oklink.com/amoy"
	} },
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/redstone.mjs
var e$25 = {
	id: 690,
	name: "Redstone",
	network: "redstone",
	nativeCurrency: {
		name: "ETH",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		default: { http: ["https://rpc.redstonechain.com"] },
		public: { http: ["https://rpc.redstonechain.com"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://explorer.redstone.xyz/"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/sepolia.mjs
var e$24 = {
	id: 11155111,
	network: "sepolia",
	name: "Sepolia",
	nativeCurrency: {
		name: "Sepolia Ether",
		symbol: "SEP",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://sepolia.rpc.privy.systems"] },
		alchemy: {
			http: ["https://eth-sepolia.g.alchemy.com/v2"],
			webSocket: ["wss://eth-sepolia.g.alchemy.com/v2"]
		},
		infura: {
			http: ["https://sepolia.infura.io/v3"],
			webSocket: ["wss://sepolia.infura.io/ws/v3"]
		},
		default: { http: ["https://rpc.sepolia.org"] },
		public: { http: ["https://rpc.sepolia.org"] }
	},
	blockExplorers: {
		etherscan: {
			name: "Etherscan",
			url: "https://sepolia.etherscan.io"
		},
		default: {
			name: "Etherscan",
			url: "https://sepolia.etherscan.io"
		}
	},
	testnet: !0
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/soneium.mjs
var t$24 = {
	id: 1868,
	name: "Soneium Mainnet",
	network: "soneium",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://soneium-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.soneium.org"] },
		public: { http: ["https://rpc.soneium.org"] }
	},
	blockExplorers: { default: {
		name: "Blockscout",
		url: "https://soneium.blockscout.com"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/unichain.mjs
var n$18 = {
	id: 130,
	name: "Unichain",
	network: "unichain",
	nativeCurrency: {
		name: "Ether",
		symbol: "ETH",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://unichain-mainnet.rpc.privy.systems"] },
		default: { http: ["https://mainnet.unichain.org"] },
		public: { http: ["https://mainnet.unichain.org"] }
	},
	blockExplorers: { default: {
		name: "Uniscan",
		url: "https://uniscan.xyz"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/zora.mjs
var r$20 = {
	id: 7777777,
	name: "Zora",
	network: "zora",
	nativeCurrency: {
		decimals: 18,
		name: "Ether",
		symbol: "ETH"
	},
	rpcUrls: {
		privy: { http: ["https://zora-mainnet.rpc.privy.systems"] },
		default: {
			http: ["https://rpc.zora.energy"],
			webSocket: ["wss://rpc.zora.energy"]
		},
		public: {
			http: ["https://rpc.zora.energy"],
			webSocket: ["wss://rpc.zora.energy"]
		}
	},
	blockExplorers: { default: {
		name: "Explorer",
		url: "https://explorer.zora.energy"
	} }
};
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/default-supported-chains.mjs
var H$1 = [
	t$27,
	e$24,
	e$29,
	t$34,
	r$21,
	t$26,
	t$25,
	o$23,
	o$22,
	e$31,
	e$30,
	i$16,
	i$15,
	e$33,
	e$32,
	t$32,
	t$31,
	t$29,
	t$28,
	e$26,
	e$28,
	e$27,
	a$10,
	t$33,
	t$24,
	n$18,
	r$20,
	{
		id: 999,
		name: "Zora Goerli Testnet",
		network: "zora-testnet",
		nativeCurrency: {
			decimals: 18,
			name: "Zora Goerli",
			symbol: "ETH"
		},
		rpcUrls: {
			default: {
				http: ["https://testnet.rpc.zora.energy"],
				webSocket: ["wss://testnet.rpc.zora.energy"]
			},
			public: {
				http: ["https://testnet.rpc.zora.energy"],
				webSocket: ["wss://testnet.rpc.zora.energy"]
			}
		},
		blockExplorers: { default: {
			name: "Explorer",
			url: "https://testnet.explorer.zora.energy"
		} },
		testnet: !0
	},
	{
		id: 999999999,
		name: "Zora Sepolia",
		network: "zora-sepolia",
		nativeCurrency: {
			decimals: 18,
			name: "Zora Sepolia",
			symbol: "ETH"
		},
		rpcUrls: {
			default: {
				http: ["https://sepolia.rpc.zora.energy"],
				webSocket: ["wss://sepolia.rpc.zora.energy"]
			},
			public: {
				http: ["https://sepolia.rpc.zora.energy"],
				webSocket: ["wss://sepolia.rpc.zora.energy"]
			}
		},
		blockExplorers: { default: {
			name: "Zora Sepolia Explorer",
			url: "https://sepolia.explorer.zora.energy/"
		} },
		testnet: !0
	},
	e$25,
	t$30
], Z$1 = new Set(H$1.map(((i) => i.id)));
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/dedupe-supported-chains.mjs
var t$23 = (t) => t.map(((t) => {
	if (t.rpcUrls.privyWalletOverride) return t;
	let s = H$1.find(((i) => i.id === t.id))?.rpcUrls.privy?.http[0];
	return s ? r$22(t, s) : t;
}));
//#endregion
//#region node_modules/@privy-io/chains/dist/esm/ethereum/definitions/monadMainnet.mjs
var t$22 = {
	id: 143,
	name: "Monad",
	network: "monad",
	nativeCurrency: {
		name: "Monad",
		symbol: "MON",
		decimals: 18
	},
	rpcUrls: {
		privy: { http: ["https://monad-mainnet.rpc.privy.systems"] },
		default: { http: ["https://rpc.monad.xyz"] },
		public: { http: ["https://rpc.monad.xyz"] }
	},
	blockExplorers: { default: {
		name: "Monadscan",
		url: "https://mainnet-beta.monvision.io"
	} }
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/Error.mjs
var r$19 = class extends Error {
	constructor({ error: r, code: e, status: o }) {
		super(r), this.name = "PrivyApiError", this.error = r, this.code = e, this.status = o;
	}
};
var e$21 = class extends Error {
	constructor({ error: r, code: e }) {
		super(r), this.code = e, this.error = r;
	}
};
var o$21 = class extends Error {
	constructor({ error: r, code: e, response: o }) {
		super(r), this.code = e, this.error = r, this.response = o;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/unified-wallet.mjs
var e$20 = (e) => !!e.id && "privy-v2" === e.recovery_method;
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/EmbeddedBitcoinWalletProvider.mjs
var r$18 = class {
	async sign({ message: e }) {
		return await this.request({
			method: "sign",
			params: { message: new TextDecoder("utf8").decode(e) }
		});
	}
	async signTransaction({ psbt: e }) {
		return await this.request({
			method: "signTransaction",
			params: { psbt: e }
		});
	}
	async request(r) {
		if (e$20(this._account)) throw new e$21({
			code: "unsupported_wallet_type",
			error: "Bitcoin wallet providers are only supported for on-device execution and this app uses TEE execution. Use the useSignRawHash hook from @privy-io/expo/extended-chains to sign over a hash with this wallet. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide"
		});
		if (!await this._privyInternal.getAccessTokenInternal()) throw new e$21({
			error: "Missing access token",
			code: "attempted_rpc_call_before_logged_in"
		});
		return this.handleIFrameRpc(r);
	}
	async handleIFrameRpc(t) {
		try {
			let e = await this._privyInternal.getAccessTokenInternal();
			if (!e) throw Error("Missing access token. User must be authenticated.");
			return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_started", {
				method: t.method,
				address: this._account.address
			}), (await this._proxy.rpcWallet({
				accessToken: e,
				request: t,
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				hdWalletIndex: this._account.wallet_index,
				chainType: this._account.chain_type
			})).response.data;
		} catch (r) {
			console.error(r);
			let s = r instanceof Error ? r.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: t.method,
				address: this._account.address,
				error: s
			}), new e$21({
				code: "embedded_wallet_request_error",
				error: s
			});
		}
	}
	toJSON() {
		return `PrivyEmbeddedBitcoinProvider { address: '${this._account.address}', request: [Function] }`;
	}
	constructor({ proxy: e, privyInternal: t, account: r, entropyId: s, entropyIdVerifier: a }) {
		this._proxy = e, this._privyInternal = t, this._account = r, this._entropyId = s, this._entropyIdVerifier = a;
	}
}, t$21 = [
	"error",
	"invalid_request_arguments",
	"wallet_not_on_device",
	"invalid_recovery_pin",
	"insufficient_funds",
	"mfa_timeout",
	"missing_or_invalid_mfa",
	"mfa_verification_max_attempts_reached"
], t$20;
(t$20 = {}).MISSING_OR_INVALID_PRIVY_APP_ID = "missing_or_invalid_privy_app_id", t$20.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID = "missing_or_invalid_privy_account_id", t$20.INVALID_DATA = "invalid_data", t$20.LINKED_TO_ANOTHER_USER = "linked_to_another_user", t$20.ALLOWLIST_REJECTED = "allowlist_rejected", t$20.OAUTH_USER_DENIED = "oauth_user_denied", t$20.UNKNOWN_AUTH_ERROR = "unknown_auth_error", t$20.USER_EXITED_AUTH_FLOW = "exited_auth_flow", t$20.MUST_BE_AUTHENTICATED = "must_be_authenticated", t$20.UNKNOWN_CONNECT_WALLET_ERROR = "unknown_connect_wallet_error", t$20.GENERIC_CONNECT_WALLET_ERROR = "generic_connect_wallet_error", t$20.CLIENT_REQUEST_TIMEOUT = "client_request_timeout", t$20.INVALID_CREDENTIALS = "invalid_credentials";
var s$11 = class extends Error {
	toString() {
		return `${this.type}${this.privyErrorCode ? `-${this.privyErrorCode}` : ""}: ${this.message}${this.cause ? ` [cause: ${this.cause}]` : ""}`;
	}
	constructor(e, t, r) {
		super(e), t instanceof Error && (this.cause = t), this.privyErrorCode = r;
	}
};
var i$14 = class extends Error {
	constructor(e, t) {
		super(t), this.type = e;
	}
};
var o$20 = class extends s$11 {
	constructor(e, t, r) {
		super(e, t, r), this.type = "connector_error";
	}
};
var d$5 = class extends Error {
	constructor(e, t, r) {
		super(e), this.code = t, this.data = r;
	}
};
var n$16 = {
	UNKNOWN_ERROR: {
		eipCode: 0,
		message: "Unknown error",
		detail: "Unknown error",
		retryable: !0
	},
	E4001_DEFAULT_USER_REJECTED_REQUEST: {
		eipCode: 4001,
		message: "User Rejected Request",
		detail: "The user rejected the request.",
		default: !0,
		retryable: !0
	},
	E4100_DEFAULT_UNAUTHORIZED: {
		eipCode: 4100,
		message: "Unauthorized",
		detail: "The requested method and/or account has not been authorized by the user.",
		default: !0,
		retryable: !1
	},
	E4200_DEFAULT_UNSUPPORTED_METHOD: {
		eipCode: 4200,
		message: "Unsupported Method",
		detail: "The Provider does not support the requested method.",
		default: !0,
		retryable: !1
	},
	E4900_DEFAULT_DISCONNECTED: {
		eipCode: 4900,
		message: "Disconnected",
		detail: "The Provider is disconnected from all chains.",
		default: !0,
		retryable: !0
	},
	E4901_DEFAULT_CHAIN_DISCONNECTED: {
		eipCode: 4901,
		message: "Chain Disconnected",
		detail: "The Provider is not connected to the requested chain.",
		default: !0,
		retryable: !0
	},
	E32700_DEFAULT_PARSE_ERROR: {
		eipCode: -32700,
		message: "Parse error",
		detail: "Invalid JSON",
		default: !0,
		retryable: !1
	},
	E32600_DEFAULT_INVALID_REQUEST: {
		eipCode: -32600,
		message: "Invalid request",
		detail: "JSON is not a valid request object",
		default: !0,
		retryable: !1
	},
	E32601_DEFAULT_METHOD_NOT_FOUND: {
		eipCode: -32601,
		message: "Method not found",
		detail: "Method does not exist",
		default: !0,
		retryable: !1
	},
	E32602_DEFAULT_INVALID_PARAMS: {
		eipCode: -32602,
		message: "Invalid params",
		detail: "Invalid method parameters",
		default: !0,
		retryable: !1
	},
	E32603_DEFAULT_INTERNAL_ERROR: {
		eipCode: -32603,
		message: "Internal error",
		detail: "Internal JSON-RPC error",
		default: !0,
		retryable: !0
	},
	E32000_DEFAULT_INVALID_INPUT: {
		eipCode: -32e3,
		message: "Invalid input",
		detail: "Missing or invalid parameters",
		default: !0,
		retryable: !1
	},
	E32001_DEFAULT_RESOURCE_NOT_FOUND: {
		eipCode: -32001,
		message: "Resource not found",
		detail: "Requested resource not found",
		default: !0,
		retryable: !1
	},
	E32002_DEFAULT_RESOURCE_UNAVAILABLE: {
		eipCode: -32002,
		message: "Resource unavailable",
		detail: "Requested resource not available",
		default: !0,
		retryable: !0
	},
	E32003_DEFAULT_TRANSACTION_REJECTED: {
		eipCode: -32003,
		message: "Transaction rejected",
		detail: "Transaction creation failed",
		default: !0,
		retryable: !0
	},
	E32004_DEFAULT_METHOD_NOT_SUPPORTED: {
		eipCode: -32004,
		message: "Method not supported",
		detail: "Method is not implemented",
		default: !0,
		retryable: !1
	},
	E32005_DEFAULT_LIMIT_EXCEEDED: {
		eipCode: -32005,
		message: "Limit exceeded",
		detail: "Request exceeds defined limit",
		default: !0,
		retryable: !1
	},
	E32006_DEFAULT_JSON_RPC_VERSION_NOT_SUPPORTED: {
		eipCode: -32006,
		message: "JSON-RPC version not supported",
		detail: "Version of JSON-RPC protocol is not supported",
		default: !0,
		retryable: !1
	},
	E32002_CONNECTION_ALREADY_PENDING: {
		eipCode: -32002,
		message: "Connection request already pending",
		detail: "Don’t see your wallet? Check your other browser windows.",
		retryable: !1
	},
	E32002_REQUEST_ALREADY_PENDING: {
		eipCode: -32002,
		message: "Resource request already pending",
		detail: "Don’t see your wallet? Check your other browser windows.",
		retryable: !1
	},
	E32002_WALLET_LOCKED: {
		eipCode: -32002,
		message: "Wallet might be locked",
		detail: "Unlock your wallet and try again.",
		retryable: !0
	},
	E4001_USER_REJECTED_REQUEST: {
		eipCode: 4001,
		message: "Signature rejected",
		detail: "Please try signing again.",
		retryable: !0
	}
};
function _$3(t) {
	let r = t.type;
	return "string" == typeof r && t$21.includes(r);
}
function E$3(e) {
	return _$3(e) && "wallet_not_on_device" === e.type;
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/create.mjs
async function r$16(r, { request: t, headers: o }) {
	return await r.fetchPrivyRoute(t$38, {
		body: t,
		headers: o
	});
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/stack/walletCreate.mjs
async function t$19({ context: t, chainType: i, idempotencyKey: o }) {
	return { wallet: await r$16(t, {
		request: {
			chain_type: i,
			owner_id: void 0
		},
		headers: o ? { "privy-idempotency-key": o } : void 0
	}) };
}
//#endregion
//#region node_modules/viem/node_modules/@noble/curves/esm/nist.js
/**
* Internal module for NIST P256, P384, P521 curves.
* Do not use for now.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var Fp256 = Field(BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff"));
/**
* secp256r1 curve, ECDSA and ECDH methods.
* Field: `2n**224n * (2n**32n-1n) + 2n**192n + 2n**96n-1n`
*/
var p256 = createCurve({
	a: Fp256.create(BigInt("-3")),
	b: BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),
	Fp: Fp256,
	n: BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"),
	Gx: BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),
	Gy: BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5"),
	h: BigInt(1),
	lowS: false
}, sha256$1);
var Fp384 = Field(BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff"));
createCurve({
	a: Fp384.create(BigInt("-3")),
	b: BigInt("0xb3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef"),
	Fp: Fp384,
	n: BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973"),
	Gx: BigInt("0xaa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7"),
	Gy: BigInt("0x3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f"),
	h: BigInt(1),
	lowS: false
}, sha384);
var Fp521 = Field(BigInt("0x1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"));
createCurve({
	a: Fp521.create(BigInt("-3")),
	b: BigInt("0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00"),
	Fp: Fp521,
	n: BigInt("0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409"),
	Gx: BigInt("0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66"),
	Gy: BigInt("0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650"),
	h: BigInt(1),
	lowS: false,
	allowedPrivateKeyLengths: [
		130,
		131,
		132
	]
}, sha512);
//#endregion
//#region node_modules/viem/node_modules/@noble/curves/esm/p256.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var secp256r1 = p256;
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/P256.js
/**
* Verifies a payload was signed by the provided public key.
*
* @example
*
* ```ts twoslash
* import { P256 } from 'ox'
*
* const { privateKey, publicKey } = P256.createKeyPair()
* const signature = P256.sign({ payload: '0xdeadbeef', privateKey })
*
* const verified = P256.verify({ // [!code focus]
*   publicKey, // [!code focus]
*   payload: '0xdeadbeef', // [!code focus]
*   signature, // [!code focus]
* }) // [!code focus]
* ```
*
* @param options - The verification options.
* @returns Whether the payload was signed by the provided public key.
*/
function verify$3(options) {
	const { hash, payload, publicKey, signature } = options;
	return secp256r1.verify(signature, payload instanceof Uint8Array ? payload : fromHex(payload), toHex$1(publicKey).substring(2), {
		lowS: true,
		...hash ? { prehash: true } : {}
	});
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/Base64.js
var encoder = /*#__PURE__*/ new TextEncoder();
Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((a, i) => [i, a.charCodeAt(0)]);
var characterToInteger = {
	...Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((a, i) => [a.charCodeAt(0), i])),
	["=".charCodeAt(0)]: 0,
	["-".charCodeAt(0)]: 62,
	["_".charCodeAt(0)]: 63
};
/**
* Decodes a Base64-encoded string (with optional padding and/or URL-safe characters) to {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Base64, Bytes } from 'ox'
*
* const value = Base64.toBytes('aGVsbG8gd29ybGQ=')
* // @log: Uint8Array([104, 101, 108, 108, 111, 32, 119, 111, 114, 108, 100])
* ```
*
* @param value - The string, hex value, or byte array to encode.
* @returns The Base64 decoded {@link ox#Bytes.Bytes}.
*/
function toBytes(value) {
	const base64 = value.replace(/=+$/, "");
	const size = base64.length;
	const decoded = new Uint8Array(size + 3);
	encoder.encodeInto(base64 + "===", decoded);
	for (let i = 0, j = 0; i < base64.length; i += 4, j += 3) {
		const x = (characterToInteger[decoded[i]] << 18) + (characterToInteger[decoded[i + 1]] << 12) + (characterToInteger[decoded[i + 2]] << 6) + characterToInteger[decoded[i + 3]];
		decoded[j] = x >> 16;
		decoded[j + 1] = x >> 8 & 255;
		decoded[j + 2] = x & 255;
	}
	const decodedSize = (size >> 2) * 3 + (size % 4 && size % 4 - 1);
	return new Uint8Array(decoded.buffer, 0, decodedSize);
}
/**
* Verifies a signature using the Credential's public key and the challenge which was signed.
*
* @example
* ```ts twoslash
* import { Registration, Authentication } from 'ox/webauthn'
*
* const credential = await Registration.create({
*   name: 'Example',
* })
*
* const { metadata, signature } = await Authentication.sign({
*   credentialId: credential.id,
*   challenge: '0xdeadbeef',
* })
*
* const result = Authentication.verify({ // [!code focus]
*   metadata, // [!code focus]
*   challenge: '0xdeadbeef', // [!code focus]
*   publicKey: credential.publicKey, // [!code focus]
*   signature, // [!code focus]
* }) // [!code focus]
* // @log: true
* ```
*
* @param options - Options.
* @returns Whether the signature is valid.
*/
function verify$2(options) {
	const { challenge, metadata, origin, publicKey, rpId, signature } = options;
	const { authenticatorData, clientDataJSON, userVerificationRequired } = metadata;
	const authenticatorDataBytes = fromHex(authenticatorData);
	if (authenticatorDataBytes.length < 37) return false;
	if (rpId !== void 0) {
		if (!isEqual(authenticatorDataBytes.slice(0, 32), sha256(fromString(rpId), { as: "Bytes" }))) return false;
	}
	const flag = authenticatorDataBytes[32];
	if ((flag & 1) !== 1) return false;
	if (userVerificationRequired && (flag & 4) !== 4) return false;
	if ((flag & 8) !== 8 && (flag & 16) === 16) return false;
	const clientData = JSON.parse(clientDataJSON);
	if (clientData.type !== "webauthn.get") return false;
	if (!clientData.challenge || fromBytes(toBytes(clientData.challenge)) !== challenge) return false;
	if (origin !== void 0) {
		if (!(Array.isArray(origin) ? origin : [origin]).includes(clientData.origin)) return false;
	}
	return verify$3({
		hash: true,
		payload: concat(authenticatorDataBytes, sha256(fromString$1(clientDataJSON), { as: "Bytes" })),
		publicKey,
		signature
	});
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/WebAuthnP256.js
/**
* Verifies a signature using the Credential's public key and the challenge which was signed.
*
* @example
* ```ts twoslash
* import { WebAuthnP256 } from 'ox'
*
* const credential = await WebAuthnP256.createCredential({
*   name: 'Example',
* })
*
* const { metadata, signature } = await WebAuthnP256.sign({
*   credentialId: credential.id,
*   challenge: '0xdeadbeef',
* })
*
* const result = await WebAuthnP256.verify({ // [!code focus]
*   metadata, // [!code focus]
*   challenge: '0xdeadbeef', // [!code focus]
*   publicKey: credential.publicKey, // [!code focus]
*   signature, // [!code focus]
* }) // [!code focus]
* // @log: true
* ```
*
* @param options - Options.
* @returns Whether the signature is valid.
*/
function verify$1(options) {
	return verify$2(options);
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/SignatureEnvelope.js
/** Signature type identifiers for encoding/decoding */
var serializedP256Type = "0x01";
var serializedWebAuthnType = "0x02";
var serializedKeychainType = "0x03";
var serializedKeychainV2Type = "0x04";
/** Serialized magic identifier for Tempo signature envelopes. */
var magicBytes = "0x7777777777777777777777777777777777777777777777777777777777777777";
/**
* Extracts the address of the signer from a {@link ox#SignatureEnvelope.SignatureEnvelope}.
*
* - **secp256k1**: Recovers the address from the payload via `ecrecover`.
* - **p256** / **webAuthn**: Derives the address from the embedded public key.
* - **keychain**: Extracts from the inner signature (or returns `userAddress` if `user` is `true`).
*
* @example
* ```ts twoslash
* import { Secp256k1 } from 'ox'
* import { SignatureEnvelope } from 'ox/tempo'
*
* const payload = '0xdeadbeef'
* const signature = Secp256k1.sign({ payload, privateKey: '0x...' })
* const envelope = SignatureEnvelope.from(signature)
*
* const address = SignatureEnvelope.extractAddress({ // [!code focus]
*   payload, // [!code focus]
*   signature: envelope, // [!code focus]
* }) // [!code focus]
* ```
*
* @param options - The extraction options.
* @returns The signer address.
*/
function extractAddress(options) {
	const { signature, root } = options;
	if (signature.type === "keychain") {
		if (root) return signature.userAddress;
		return extractAddress({
			...options,
			signature: signature.inner
		});
	}
	return fromPublicKey(extractPublicKey(options));
}
/**
* Extracts the public key of the signer from a {@link ox#SignatureEnvelope.SignatureEnvelope}.
*
* - **secp256k1**: Recovers the public key from the payload via `ecrecover`.
* - **p256** / **webAuthn**: Returns the embedded public key.
* - **keychain**: Extracts from the inner signature.
*
* @example
* ```ts twoslash
* import { Secp256k1 } from 'ox'
* import { SignatureEnvelope } from 'ox/tempo'
*
* const payload = '0xdeadbeef'
* const signature = Secp256k1.sign({ payload, privateKey: '0x...' })
* const envelope = SignatureEnvelope.from(signature)
*
* const publicKey = SignatureEnvelope.extractPublicKey({ // [!code focus]
*   payload, // [!code focus]
*   signature: envelope, // [!code focus]
* }) // [!code focus]
* ```
*
* @param options - The extraction options.
* @returns The signer's public key.
*/
function extractPublicKey(options) {
	const { payload, signature } = options;
	switch (signature.type) {
		case "secp256k1": return recoverPublicKey({
			payload,
			signature: signature.signature
		});
		case "p256":
		case "webAuthn": return signature.publicKey;
		case "keychain": return extractPublicKey({
			payload,
			signature: signature.inner
		});
	}
}
/**
* Deserializes a hex-encoded signature envelope into a typed signature object.
*
* Wire format detection:
* - 65 bytes (no prefix): secp256k1 signature
* - Type `0x01` + 129 bytes: P256 signature (r, s, pubKeyX, pubKeyY, prehash)
* - Type `0x02` + variable: WebAuthn signature (webauthnData, r, s, pubKeyX, pubKeyY)
* - Type `0x03` + 20 bytes + inner: Keychain V1 signature (userAddress + inner signature)
* - Type `0x04` + 20 bytes + inner: Keychain V2 signature (userAddress + inner signature)
*
* [Signature Types](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#signature-types)
*
* @example
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
*
* const envelope = SignatureEnvelope.deserialize('0x...')
* ```
*
* @param serialized - The hex-encoded signature envelope to deserialize.
* @returns The deserialized signature envelope.
* @throws `CoercionError` if the serialized value cannot be coerced to a valid signature envelope.
*/
function deserialize$1(value) {
	const serialized = value.endsWith("0x7777777777777777777777777777777777777777777777777777777777777777".slice(2)) ? slice(value, 0, -size(magicBytes)) : value;
	if (size(serialized) === 65) {
		const signature = fromHex$1(serialized);
		assert$2(signature);
		return {
			signature,
			type: "secp256k1"
		};
	}
	const typeId = slice(serialized, 0, 1);
	const data = slice(serialized, 1);
	const dataSize = size(data);
	if (typeId === serializedP256Type) {
		if (dataSize !== 129) throw new InvalidSerializedError$1({
			reason: `Invalid P256 signature envelope size: expected 129 bytes, got ${dataSize} bytes`,
			serialized
		});
		return {
			publicKey: {
				prefix: 4,
				x: toBigInt(slice(data, 64, 96)),
				y: toBigInt(slice(data, 96, 128))
			},
			prehash: toNumber(slice(data, 128, 129)) !== 0,
			signature: {
				r: toBigInt(slice(data, 0, 32)),
				s: toBigInt(slice(data, 32, 64))
			},
			type: "p256"
		};
	}
	if (typeId === serializedWebAuthnType) {
		if (dataSize < 128) throw new InvalidSerializedError$1({
			reason: `Invalid WebAuthn signature envelope size: expected at least 128 bytes, got ${dataSize} bytes`,
			serialized
		});
		const webauthnDataSize = dataSize - 128;
		const webauthnData = slice(data, 0, webauthnDataSize);
		let authenticatorData;
		let clientDataJSON;
		for (let split = 37; split < webauthnDataSize; split++) {
			const potentialJson = toString(slice(webauthnData, split));
			if (potentialJson.startsWith("{") && potentialJson.endsWith("}")) try {
				JSON.parse(potentialJson);
				authenticatorData = slice(webauthnData, 0, split);
				clientDataJSON = potentialJson;
				break;
			} catch {}
		}
		if (!authenticatorData || !clientDataJSON) throw new InvalidSerializedError$1({
			reason: "Unable to parse WebAuthn metadata: could not extract valid authenticatorData and clientDataJSON",
			serialized
		});
		return {
			publicKey: {
				prefix: 4,
				x: toBigInt(slice(data, webauthnDataSize + 64, webauthnDataSize + 96)),
				y: toBigInt(slice(data, webauthnDataSize + 96, webauthnDataSize + 128))
			},
			metadata: {
				authenticatorData,
				clientDataJSON
			},
			signature: {
				r: toBigInt(slice(data, webauthnDataSize, webauthnDataSize + 32)),
				s: toBigInt(slice(data, webauthnDataSize + 32, webauthnDataSize + 64))
			},
			type: "webAuthn"
		};
	}
	if (typeId === serializedKeychainType || typeId === serializedKeychainV2Type) return {
		userAddress: slice(data, 0, 20),
		inner: deserialize$1(slice(data, 20)),
		type: "keychain",
		version: typeId === serializedKeychainV2Type ? "v2" : "v1"
	};
	throw new InvalidSerializedError$1({
		reason: `Unknown signature type identifier: ${typeId}. Expected ${serializedP256Type} (P256), ${serializedWebAuthnType} (WebAuthn), ${serializedKeychainType} (Keychain V1), or ${serializedKeychainV2Type} (Keychain V2)`,
		serialized
	});
}
/**
* Coerces a value to a signature envelope.
*
* Accepts either a serialized hex string or an existing signature envelope object.
* Use this to wrap raw signatures from {@link ox#Secp256k1.(sign:function)}, {@link ox#P256.(sign:function)},
* {@link ox#WebCryptoP256.(sign:function)}, or {@link ox#WebAuthnP256.(sign:function)} into the envelope format
* required by Tempo transactions.
*
* [Signature Types](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#signature-types)
*
* @example
* ### Secp256k1
*
* Standard Ethereum ECDSA signature using the secp256k1 curve.
*
* ```ts twoslash
* import { Secp256k1 } from 'ox'
* import { SignatureEnvelope } from 'ox/tempo'
*
* const privateKey = Secp256k1.randomPrivateKey()
* const signature = Secp256k1.sign({ payload: '0xdeadbeef', privateKey })
*
* const envelope = SignatureEnvelope.from(signature)
* ```
*
* @example
* ### P256
*
* ECDSA signature using the P-256 (secp256r1) curve. Requires embedding the
* public key.
*
* ```ts twoslash
* import { P256 } from 'ox'
* import { SignatureEnvelope } from 'ox/tempo'
*
* const { privateKey, publicKey } = P256.createKeyPair()
* const signature = P256.sign({ payload: '0xdeadbeef', privateKey })
*
* const envelope = SignatureEnvelope.from({
*   signature,
*   publicKey,
* })
* ```
*
* @example
* ### P256 (WebCrypto)
*
* When using WebCrypto keys, `prehash` must be `true` since WebCrypto always
* SHA256 hashes the digest before signing.
*
* ```ts twoslash
* // @noErrors
* import { WebCryptoP256 } from 'ox'
* import { SignatureEnvelope } from 'ox/tempo'
*
* const { privateKey, publicKey } = await WebCryptoP256.createKeyPair()
* const signature = await WebCryptoP256.sign({ payload: '0xdeadbeef', privateKey })
*
* const envelope = SignatureEnvelope.from({
*   signature,
*   publicKey,
*   prehash: true,
* })
* ```
*
* @example
* ### WebAuthn
*
* Passkey-based signature using WebAuthn. Includes authenticator metadata
* (authenticatorData and clientDataJSON) along with the P-256 signature and
* public key.
*
* ```ts twoslash
* // @noErrors
* import { WebAuthnP256 } from 'ox'
* import { SignatureEnvelope } from 'ox/tempo'
*
* const credential = await WebAuthnP256.createCredential({
*   name: 'Example',
* })
*
* const { metadata, signature } = await WebAuthnP256.sign({
*   challenge: '0xdeadbeef',
*   credentialId: credential.id,
* })
*
* const envelope = SignatureEnvelope.from({
*   signature,
*   publicKey: credential.publicKey,
*   metadata,
* })
* ```
*
* @example
* ### Keychain
*
* Wraps another signature type with a user address, used for delegated signing
* via access keys on behalf of a root account.
*
* ```ts twoslash
* import { Secp256k1 } from 'ox'
* import { SignatureEnvelope } from 'ox/tempo'
*
* const privateKey = Secp256k1.randomPrivateKey()
* const signature = Secp256k1.sign({ payload: '0xdeadbeef', privateKey })
*
* const envelope = SignatureEnvelope.from({
*   userAddress: '0x1234567890123456789012345678901234567890',
*   inner: SignatureEnvelope.from(signature),
* })
* ```
*
* @param value - The value to coerce (either a hex string or signature envelope).
* @returns The signature envelope.
*/
function from$3(value, options) {
	if (typeof value === "string") return deserialize$1(value);
	if (typeof value === "object" && value !== null && "r" in value && "s" in value && "yParity" in value) return {
		signature: value,
		type: "secp256k1"
	};
	const type = getType$2(value);
	return {
		...value,
		...type === "p256" ? { prehash: value.prehash } : {},
		...type === "keychain" ? {
			...!(typeof value === "object" && value !== null && "version" in value && value.version) ? { version: "v2" } : {},
			...!(typeof value === "object" && "keyId" in value && value.keyId) ? (() => {
				const inner = value.inner;
				if (inner.type === "p256" || inner.type === "webAuthn") return { keyId: fromPublicKey(inner.publicKey) };
				if (inner.type === "secp256k1" && options?.payload) return { keyId: fromPublicKey(recoverPublicKey({
					payload: options.payload,
					signature: inner.signature
				})) };
				return {};
			})() : {}
		} : {},
		type
	};
}
/**
* Converts an RPC-formatted signature envelope to a typed signature envelope.
*
* @example
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
*
* const envelope = SignatureEnvelope.fromRpc({
*   r: '0x0',
*   s: '0x0',
*   yParity: '0x0',
*   type: 'secp256k1',
* })
* ```
*
* @param envelope - The RPC signature envelope to convert.
* @returns The signature envelope with bigint values.
*/
function fromRpc$4(envelope) {
	if (envelope.type === "secp256k1") return {
		signature: fromRpc$5(envelope),
		type: "secp256k1"
	};
	if (envelope.type === "p256") return {
		prehash: envelope.preHash,
		publicKey: {
			prefix: 4,
			x: toBigInt(envelope.pubKeyX),
			y: toBigInt(envelope.pubKeyY)
		},
		signature: {
			r: toBigInt(envelope.r),
			s: toBigInt(envelope.s)
		},
		type: "p256"
	};
	if (envelope.type === "webAuthn") {
		const webauthnData = envelope.webauthnData;
		const webauthnDataSize = size(webauthnData);
		let authenticatorData;
		let clientDataJSON;
		for (let split = 37; split < webauthnDataSize; split++) {
			const potentialJson = toString(slice(webauthnData, split));
			if (potentialJson.startsWith("{") && potentialJson.endsWith("}")) try {
				JSON.parse(potentialJson);
				authenticatorData = slice(webauthnData, 0, split);
				clientDataJSON = potentialJson;
				break;
			} catch {}
		}
		if (!authenticatorData || !clientDataJSON) throw new InvalidSerializedError$1({
			reason: "Unable to parse WebAuthn metadata: could not extract valid authenticatorData and clientDataJSON",
			serialized: webauthnData
		});
		return {
			metadata: {
				authenticatorData,
				clientDataJSON
			},
			publicKey: {
				prefix: 4,
				x: toBigInt(envelope.pubKeyX),
				y: toBigInt(envelope.pubKeyY)
			},
			signature: {
				r: toBigInt(envelope.r),
				s: toBigInt(envelope.s)
			},
			type: "webAuthn"
		};
	}
	if (envelope.type === "keychain" || "userAddress" in envelope && "signature" in envelope) return {
		type: "keychain",
		userAddress: envelope.userAddress,
		inner: fromRpc$4(envelope.signature),
		...envelope.keyId ? { keyId: envelope.keyId } : {},
		...envelope.version ? { version: envelope.version } : {}
	};
	throw new CoercionError({ envelope });
}
/**
* Determines the signature type of an envelope.
*
* @example
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
*
* const type = SignatureEnvelope.getType({
*   signature: { r: 0n, s: 0n, yParity: 0 },
* })
* // @log: 'secp256k1'
* ```
*
* @param envelope - The signature envelope to inspect.
* @returns The signature type ('secp256k1', 'p256', or 'webAuthn').
* @throws `CoercionError` if the envelope type cannot be determined.
*/
function getType$2(envelope) {
	if (typeof envelope !== "object" || envelope === null) throw new CoercionError({ envelope });
	if ("type" in envelope && envelope.type) return envelope.type;
	if ("signature" in envelope && !("publicKey" in envelope) && typeof envelope.signature === "object" && envelope.signature !== null && "r" in envelope.signature && "s" in envelope.signature && "yParity" in envelope.signature) return "secp256k1";
	if ("r" in envelope && "s" in envelope && "yParity" in envelope) return "secp256k1";
	if ("signature" in envelope && "prehash" in envelope && "publicKey" in envelope && typeof envelope.prehash === "boolean") return "p256";
	if ("signature" in envelope && "metadata" in envelope && "publicKey" in envelope) return "webAuthn";
	if ("userAddress" in envelope && "inner" in envelope) return "keychain";
	throw new CoercionError({ envelope });
}
/**
* Serializes a signature envelope to a hex-encoded string.
*
* Wire format:
* - secp256k1: 65 bytes (no type prefix, for backward compatibility)
* - P256: `0x01` + r (32) + s (32) + pubKeyX (32) + pubKeyY (32) + prehash (1) = 130 bytes
* - WebAuthn: `0x02` + webauthnData (variable) + r (32) + s (32) + pubKeyX (32) + pubKeyY (32)
* - Keychain V1: `0x03` + userAddress (20) + inner signature (recursive)
* - Keychain V2: `0x04` + userAddress (20) + inner signature (recursive)
*
* [Signature Types](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#signature-types)
*
* @example
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
*
* const serialized = SignatureEnvelope.serialize({
*   signature: { r: 0n, s: 0n, yParity: 0 },
*   type: 'secp256k1',
* })
* ```
*
* @param envelope - The signature envelope to serialize.
* @returns The hex-encoded serialized signature.
* @throws `CoercionError` if the envelope cannot be serialized.
*/
function serialize$2(envelope, options = {}) {
	const type = getType$2(envelope);
	if (type === "secp256k1") return concat$1(toHex$2(envelope.signature), options.magic ? magicBytes : "0x");
	if (type === "p256") {
		const p256 = envelope;
		return concat$1(serializedP256Type, fromNumber(p256.signature.r, { size: 32 }), fromNumber(p256.signature.s, { size: 32 }), fromNumber(p256.publicKey.x, { size: 32 }), fromNumber(p256.publicKey.y, { size: 32 }), fromNumber(p256.prehash ? 1 : 0, { size: 1 }), options.magic ? magicBytes : "0x");
	}
	if (type === "webAuthn") {
		const webauthn = envelope;
		return concat$1(serializedWebAuthnType, concat$1(webauthn.metadata.authenticatorData, fromString(webauthn.metadata.clientDataJSON)), fromNumber(webauthn.signature.r, { size: 32 }), fromNumber(webauthn.signature.s, { size: 32 }), fromNumber(webauthn.publicKey.x, { size: 32 }), fromNumber(webauthn.publicKey.y, { size: 32 }), options.magic ? magicBytes : "0x");
	}
	if (type === "keychain") {
		const keychain = envelope;
		return concat$1(keychain.version === "v1" ? serializedKeychainType : serializedKeychainV2Type, keychain.userAddress, serialize$2(keychain.inner), options.magic ? magicBytes : "0x");
	}
	throw new CoercionError({ envelope });
}
/**
* Converts a signature envelope to RPC format.
*
* @example
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
*
* const rpc = SignatureEnvelope.toRpc({
*   signature: { r: 0n, s: 0n, yParity: 0 },
*   type: 'secp256k1',
* })
* ```
*
* @param envelope - The signature envelope to convert.
* @returns The RPC signature envelope with hex values.
*/
function toRpc$4(envelope) {
	const type = getType$2(envelope);
	if (type === "secp256k1") return {
		...toRpc$5(envelope.signature),
		type: "secp256k1"
	};
	if (type === "p256") {
		const p256 = envelope;
		return {
			preHash: p256.prehash,
			pubKeyX: fromNumber(p256.publicKey.x, { size: 32 }),
			pubKeyY: fromNumber(p256.publicKey.y, { size: 32 }),
			r: fromNumber(p256.signature.r, { size: 32 }),
			s: fromNumber(p256.signature.s, { size: 32 }),
			type: "p256"
		};
	}
	if (type === "webAuthn") {
		const webauthn = envelope;
		const webauthnData = concat$1(webauthn.metadata.authenticatorData, fromString(webauthn.metadata.clientDataJSON));
		return {
			pubKeyX: fromNumber(webauthn.publicKey.x, { size: 32 }),
			pubKeyY: fromNumber(webauthn.publicKey.y, { size: 32 }),
			r: fromNumber(webauthn.signature.r, { size: 32 }),
			s: fromNumber(webauthn.signature.s, { size: 32 }),
			type: "webAuthn",
			webauthnData
		};
	}
	if (type === "keychain") {
		const keychain = envelope;
		return {
			type: "keychain",
			userAddress: keychain.userAddress,
			signature: toRpc$4(keychain.inner),
			...keychain.keyId ? { keyId: keychain.keyId } : {},
			...keychain.version ? { version: keychain.version } : {}
		};
	}
	throw new CoercionError({ envelope });
}
/**
* Verifies a signature envelope against a digest/payload.
*
* Supports `secp256k1`, `p256`, and `webAuthn` signature types.
*
* :::warning
* `keychain` signatures are not supported and will throw an error.
* :::
*
* @example
* ### Secp256k1
*
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
* import { Secp256k1 } from 'ox'
*
* const privateKey = Secp256k1.randomPrivateKey()
* const publicKey = Secp256k1.getPublicKey({ privateKey })
* const payload = '0xdeadbeef'
*
* const signature = Secp256k1.sign({ payload, privateKey })
* const envelope = SignatureEnvelope.from(signature)
*
* const valid = SignatureEnvelope.verify(envelope, {
*   payload,
*   publicKey,
* })
* // @log: true
* ```
*
* @example
* ### P256
*
* For P256 signatures, the `address` or `publicKey` must match the embedded
* public key in the signature envelope.
*
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
* import { P256 } from 'ox'
*
* const privateKey = P256.randomPrivateKey()
* const publicKey = P256.getPublicKey({ privateKey })
* const payload = '0xdeadbeef'
*
* const signature = P256.sign({ payload, privateKey })
* const envelope = SignatureEnvelope.from({ prehash: false, publicKey, signature })
*
* const valid = SignatureEnvelope.verify(envelope, {
*   payload,
*   publicKey,
* })
* // @log: true
* ```
*
* @example
* ### WebCryptoP256
*
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
* import { WebCryptoP256 } from 'ox'
*
* const { privateKey, publicKey } = await WebCryptoP256.createKeyPair()
* const payload = '0xdeadbeef'
*
* const signature = await WebCryptoP256.sign({ payload, privateKey })
* const envelope = SignatureEnvelope.from({ prehash: true, publicKey, signature })
*
* const valid = SignatureEnvelope.verify(envelope, {
*   payload,
*   publicKey,
* })
* // @log: true
* ```
*
* @example
* ### WebAuthnP256
*
* ```ts twoslash
* import { SignatureEnvelope } from 'ox/tempo'
* import { WebAuthnP256 } from 'ox'
*
* const credential = await WebAuthnP256.createCredential({ name: 'Example' })
* const payload = '0xdeadbeef'
*
* const { metadata, signature } = await WebAuthnP256.sign({
*   challenge: payload,
*   credentialId: credential.id,
* })
* const envelope = SignatureEnvelope.from({
*   metadata,
*   signature,
*   publicKey: credential.publicKey,
* })
*
* const valid = SignatureEnvelope.verify(envelope, {
*   payload,
*   publicKey: credential.publicKey,
* })
* // @log: true
* ```
*
* @param parameters - Verification parameters.
* @returns `true` if the signature is valid, `false` otherwise.
*/
function verify(signature, parameters) {
	const { payload } = parameters;
	const address = (() => {
		if (parameters.address) return parameters.address;
		if (parameters.publicKey) return fromPublicKey(parameters.publicKey);
	})();
	if (!address) return false;
	const envelope = from$3(signature);
	if (envelope.type === "secp256k1") {
		if (!address) return false;
		return verify$4({
			address,
			payload,
			signature: envelope.signature
		});
	}
	if (envelope.type === "p256") {
		if (!isEqual$1(fromPublicKey(envelope.publicKey), address)) return false;
		return verify$3({
			hash: envelope.prehash,
			publicKey: envelope.publicKey,
			payload,
			signature: envelope.signature
		});
	}
	if (envelope.type === "webAuthn") {
		if (!isEqual$1(fromPublicKey(envelope.publicKey), address)) return false;
		return verify$1({
			challenge: from$4(payload),
			metadata: envelope.metadata,
			publicKey: envelope.publicKey,
			signature: envelope.signature
		});
	}
	throw new VerificationError(`Unable to verify signature envelope of type "${envelope.type}".`);
}
/**
* Error thrown when a signature envelope cannot be coerced to a valid type.
*/
var CoercionError = class extends BaseError {
	constructor({ envelope }) {
		super(`Unable to coerce value (\`${stringify(envelope)}\`) to a valid signature envelope.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "SignatureEnvelope.CoercionError"
		});
	}
};
/**
* Error thrown when a serialized signature envelope cannot be deserialized.
*/
var InvalidSerializedError$1 = class extends BaseError {
	constructor({ reason, serialized }) {
		super(`Unable to deserialize signature envelope: ${reason}`, { metaMessages: [`Serialized: ${serialized}`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "SignatureEnvelope.InvalidSerializedError"
		});
	}
};
/**
* Error thrown when a signature envelope fails to verify.
*/
var VerificationError = class extends BaseError {
	constructor() {
		super(...arguments);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "SignatureEnvelope.VerificationError"
		});
	}
};
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/TempoAddress.js
/**
* Resolves an address input (either an Ethereum hex address or a Tempo address)
* to an Ethereum hex address.
*
* @example
* ```ts twoslash
* import { TempoAddress } from 'ox/tempo'
*
* const address = TempoAddress.resolve('tempox0x742d35cc6634c0532925a3b844bc9e7595f2bd28')
* // @log: '0x742d35CC6634c0532925a3B844bc9e7595F2Bd28'
* ```
*
* @example
* ### Hex Address Passthrough
* ```ts twoslash
* import { TempoAddress } from 'ox/tempo'
*
* const address = TempoAddress.resolve('0x742d35Cc6634C0532925a3b844Bc9e7595f2bD28')
* // @log: '0x742d35CC6634c0532925a3B844bc9e7595F2Bd28'
* ```
*
* @param address - An Ethereum hex address or Tempo address.
* @returns The resolved Ethereum hex address.
*/
function resolve(address) {
	if (address.startsWith("tempo")) return parse$1(address).address;
	return address;
}
/**
* Parses a Tempo address string into a raw Ethereum address.
*
* @example
* ```ts twoslash
* import { TempoAddress } from 'ox/tempo'
*
* const result = TempoAddress.parse(
*   'tempox0x742d35cc6634c0532925a3b844bc9e7595f2bd28',
* )
* // @log: { address: '0x742d35CC6634c0532925a3B844bc9e7595F2Bd28' }
* ```
*
* @param tempoAddress - The Tempo address string to parse.
* @returns The parsed raw address.
*/
function parse$1(tempoAddress) {
	if (!tempoAddress.startsWith("tempox")) throw new InvalidPrefixError({ address: tempoAddress });
	const hex = tempoAddress.slice(6);
	assert$1(hex, { strict: true });
	return { address: checksum(hex) };
}
/** Thrown when a Tempo address has an invalid prefix. */
var InvalidPrefixError = class extends BaseError {
	constructor({ address }) {
		super(`Tempo address "${address}" has an invalid prefix. Expected "tempox".`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TempoAddress.InvalidPrefixError"
		});
	}
};
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/AuthorizationTempo.js
/**
* Converts an EIP-7702 Authorization object into a typed {@link ox#AuthorizationTempo.AuthorizationTempo}.
*
* Tempo extends EIP-7702 to support secp256k1, P256, and WebAuthn signature types.
*
* [Tempo Authorization Specification](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#tempo-authorization-list)
*
* @example
* An Authorization can be instantiated from an EIP-7702 Authorization tuple in object format.
*
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization = AuthorizationTempo.from({
*   address: 'tempox0x1234567890abcdef1234567890abcdef12345678',
*   chainId: 1,
*   nonce: 69n,
* })
* ```
*
* @example
* ### Attaching Signatures (Secp256k1)
*
* Standard Ethereum ECDSA signature using the secp256k1 curve.
*
* ```ts twoslash
* import { Secp256k1 } from 'ox'
* import { AuthorizationTempo } from 'ox/tempo'
*
* const privateKey = Secp256k1.randomPrivateKey()
*
* const authorization = AuthorizationTempo.from({
*   address: 'tempox0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   chainId: 1,
*   nonce: 40n,
* })
*
* const signature = Secp256k1.sign({
*   payload: AuthorizationTempo.getSignPayload(authorization),
*   privateKey,
* })
*
* const authorization_signed = AuthorizationTempo.from(
*   authorization,
*   { signature }, // [!code focus]
* )
* ```
*
* @example
* ### Attaching Signatures (P256)
*
* ECDSA signature using the P-256 (secp256r1) curve. Requires embedding the
* public key and a `prehash` flag indicating whether the payload was hashed
* before signing.
*
* ```ts twoslash
* import { P256 } from 'ox'
* import { AuthorizationTempo, SignatureEnvelope } from 'ox/tempo'
*
* const { privateKey, publicKey } = P256.createKeyPair()
*
* const authorization = AuthorizationTempo.from({
*   address: 'tempox0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   chainId: 1,
*   nonce: 40n,
* })
*
* const signature = P256.sign({
*   payload: AuthorizationTempo.getSignPayload(authorization),
*   privateKey,
* })
* const signatureEnvelope = SignatureEnvelope.from({
*   signature,
*   publicKey,
*   prehash: false,
* })
*
* const authorization_signed = AuthorizationTempo.from(
*   authorization,
*   { signature: signatureEnvelope }, // [!code focus]
* )
* ```
*
* @example
* ### Attaching Signatures (P256 WebCrypto)
*
* When using WebCrypto keys, `prehash` must be `true` since WebCrypto always
* hashes the payload internally before signing.
*
* ```ts twoslash
* // @noErrors
* import { WebCryptoP256 } from 'ox'
* import { AuthorizationTempo, SignatureEnvelope } from 'ox/tempo'
*
* const { privateKey, publicKey } = await WebCryptoP256.createKeyPair()
*
* const authorization = AuthorizationTempo.from({
*   address: 'tempox0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   chainId: 1,
*   nonce: 40n,
* })
*
* const signature = await WebCryptoP256.sign({
*   payload: AuthorizationTempo.getSignPayload(authorization),
*   privateKey,
* })
* const signatureEnvelope = SignatureEnvelope.from({
*   signature,
*   publicKey,
*   prehash: true,
* })
*
* const authorization_signed = AuthorizationTempo.from(
*   authorization,
*   { signature: signatureEnvelope }, // [!code focus]
* )
* ```
*
* @example
* ### Attaching Signatures (WebAuthn)
*
* Passkey-based signature using WebAuthn. Includes authenticator metadata
* (authenticatorData and clientDataJSON) along with the P-256 signature and
* public key.
*
* ```ts twoslash
* // @noErrors
* import { WebAuthnP256 } from 'ox'
* import { AuthorizationTempo, SignatureEnvelope } from 'ox/tempo'
*
* const credential = await WebAuthnP256.createCredential({ name: 'Example' })
*
* const authorization = AuthorizationTempo.from({
*   address: 'tempox0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   chainId: 1,
*   nonce: 40n,
* })
*
* const { metadata, signature } = await WebAuthnP256.sign({
*   challenge: AuthorizationTempo.getSignPayload(authorization),
*   credentialId: credential.id,
* })
* const signatureEnvelope = SignatureEnvelope.from({
*   signature,
*   publicKey: credential.publicKey,
*   metadata,
* })
*
* const authorization_signed = AuthorizationTempo.from(
*   authorization,
*   { signature: signatureEnvelope }, // [!code focus]
* )
* ```
*
* @param authorization - An [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) AA Authorization tuple in object format.
* @param options - AA Authorization options.
* @returns The {@link ox#AuthorizationTempo.AuthorizationTempo}.
*/
function from$2(authorization, options = {}) {
	if (typeof authorization.chainId === "string") return fromRpc$3(authorization);
	const resolved = {
		...authorization,
		address: resolve(authorization.address)
	};
	if (options.signature) return {
		...resolved,
		signature: options.signature
	};
	return resolved;
}
/**
* Converts an {@link ox#AuthorizationTempo.Rpc} to an {@link ox#AuthorizationTempo.AuthorizationTempo}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization = AuthorizationTempo.fromRpc({
*   address: 'tempox0x0000000000000000000000000000000000000000',
*   chainId: '0x1',
*   nonce: '0x1',
*   signature: {
*     type: 'secp256k1',
*     r: '0x635dc2033e60185bb36709c29c75d64ea51dfbd91c32ef4be198e4ceb169fb4d',
*     s: '0x50c2667ac4c771072746acfdcf1f1483336dcca8bd2df47cd83175dbe60f0540',
*     yParity: '0x0',
*   },
* })
* ```
*
* @param authorization - The RPC-formatted AA Authorization.
* @returns A signed {@link ox#AuthorizationTempo.AuthorizationTempo}.
*/
function fromRpc$3(authorization) {
	const { address, chainId, nonce } = authorization;
	const signature = fromRpc$4(authorization.signature);
	return {
		address,
		chainId: Number(chainId),
		nonce: BigInt(nonce),
		signature
	};
}
/**
* Converts an {@link ox#AuthorizationTempo.ListRpc} to an {@link ox#AuthorizationTempo.List}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorizationList = AuthorizationTempo.fromRpcList([{
*   address: 'tempox0x0000000000000000000000000000000000000000',
*   chainId: '0x1',
*   nonce: '0x1',
*   signature: {
*     type: 'secp256k1',
*     r: '0x635dc2033e60185bb36709c29c75d64ea51dfbd91c32ef4be198e4ceb169fb4d',
*     s: '0x50c2667ac4c771072746acfdcf1f1483336dcca8bd2df47cd83175dbe60f0540',
*     yParity: '0x0',
*   },
* }])
* ```
*
* @param authorizationList - The RPC-formatted AA Authorization list.
* @returns A signed {@link ox#AuthorizationTempo.List}.
*/
function fromRpcList(authorizationList) {
	return authorizationList.map((x) => fromRpc$3(x));
}
/**
* Converts an {@link ox#AuthorizationTempo.Tuple} to an {@link ox#AuthorizationTempo.AuthorizationTempo}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization = AuthorizationTempo.fromTuple([
*   '0x1',
*   '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   '0x3'
* ])
* // @log: {
* // @log:   address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
* // @log:   chainId: 1,
* // @log:   nonce: 3n
* // @log: }
* ```
*
* @example
* It is also possible to append a serialized SignatureEnvelope to the end of an AA Authorization tuple.
*
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization = AuthorizationTempo.fromTuple([
*   '0x1',
*   '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   '0x3',
*   '0x01a068a020a209d3d56c46f38cc50a33f704f4a9a10a59377f8dd762ac66910e9b907e865ad05c4035ab5792787d4a0297a43617ae897930a6fe4d822b8faea52064',
* ])
* // @log: {
* // @log:   address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
* // @log:   chainId: 1,
* // @log:   nonce: 3n
* // @log:   signature: {
* // @log:     r: BigInt('0x68a020a209d3d56c46f38cc50a33f704f4a9a10a59377f8dd762ac66910e9b90'),
* // @log:     s: BigInt('0x7e865ad05c4035ab5792787d4a0297a43617ae897930a6fe4d822b8faea52064'),
* // @log:     yParity: 0,
* // @log:   },
* // @log: }
* ```
*
* @param tuple - The [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) AA Authorization tuple.
* @returns The {@link ox#AuthorizationTempo.AuthorizationTempo}.
*/
function fromTuple$1(tuple) {
	const [chainId, address, nonce, signatureSerialized] = tuple;
	const args = {
		address,
		chainId: chainId === "0x" ? 0 : Number(chainId),
		nonce: nonce === "0x" ? 0n : BigInt(nonce)
	};
	if (signatureSerialized) args.signature = deserialize$1(signatureSerialized);
	return from$2(args);
}
/**
* Converts an {@link ox#AuthorizationTempo.TupleList} to an {@link ox#AuthorizationTempo.List}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorizationList = AuthorizationTempo.fromTupleList([
*   ['0x1', '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c', '0x3'],
*   ['0x3', '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c', '0x14'],
* ])
* // @log: [
* // @log:   {
* // @log:     address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
* // @log:     chainId: 1,
* // @log:     nonce: 3n,
* // @log:   },
* // @log:   {
* // @log:     address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
* // @log:     chainId: 3,
* // @log:     nonce: 20n,
* // @log:   },
* // @log: ]
* ```
*
* @example
* It is also possible to append a serialized SignatureEnvelope to the end of an AA Authorization tuple.
*
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorizationList = AuthorizationTempo.fromTupleList([
*   ['0x1', '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c', '0x3', '0x01a068a020a209d3d56c46f38cc50a33f704f4a9a10a59377f8dd762ac66910e9b907e865ad05c4035ab5792787d4a0297a43617ae897930a6fe4d822b8faea52064'],
*   ['0x3', '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c', '0x14', '0x01a068a020a209d3d56c46f38cc50a33f704f4a9a10a59377f8dd762ac66910e9b907e865ad05c4035ab5792787d4a0297a43617ae897930a6fe4d822b8faea52064'],
* ])
* // @log: [
* // @log:   {
* // @log:     address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
* // @log:     chainId: 1,
* // @log:     nonce: 3n,
* // @log:     signature: {
* // @log:       r: BigInt('0x68a020a209d3d56c46f38cc50a33f704f4a9a10a59377f8dd762ac66910e9b90'),
* // @log:       s: BigInt('0x7e865ad05c4035ab5792787d4a0297a43617ae897930a6fe4d822b8faea52064'),
* // @log:       yParity: 0,
* // @log:     },
* // @log:   },
* // @log:   {
* // @log:     address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
* // @log:     chainId: 3,
* // @log:     nonce: 20n,
* // @log:     signature: {
* // @log:       r: BigInt('0x68a020a209d3d56c46f38cc50a33f704f4a9a10a59377f8dd762ac66910e9b90'),
* // @log:       s: BigInt('0x7e865ad05c4035ab5792787d4a0297a43617ae897930a6fe4d822b8faea52064'),
* // @log:       yParity: 0,
* // @log:     },
* // @log:   },
* // @log: ]
* ```
*
* @param tupleList - The [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) AA Authorization tuple list.
* @returns An {@link ox#AuthorizationTempo.List}.
*/
function fromTupleList$1(tupleList) {
	const list = [];
	for (const tuple of tupleList) list.push(fromTuple$1(tuple));
	return list;
}
/**
* Converts an {@link ox#AuthorizationTempo.AuthorizationTempo} to an {@link ox#AuthorizationTempo.Rpc}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization = AuthorizationTempo.toRpc({
*   address: 'tempox0x0000000000000000000000000000000000000000',
*   chainId: 1,
*   nonce: 1n,
*   signature: {
*     type: 'secp256k1',
*     signature: {
*       r: 44944627813007772897391531230081695102703289123332187696115181104739239197517n,
*       s: 36528503505192438307355164441104001310566505351980369085208178712678799181120n,
*       yParity: 0,
*     },
*   },
* })
* ```
*
* @param authorization - An AA Authorization.
* @returns An RPC-formatted AA Authorization.
*/
function toRpc$3(authorization) {
	const { address, chainId, nonce, signature } = authorization;
	return {
		address,
		chainId: fromNumber(chainId),
		nonce: fromNumber(nonce),
		signature: toRpc$4(signature)
	};
}
/**
* Converts an {@link ox#AuthorizationTempo.List} to an {@link ox#AuthorizationTempo.ListRpc}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization = AuthorizationTempo.toRpcList([{
*   address: 'tempox0x0000000000000000000000000000000000000000',
*   chainId: 1,
*   nonce: 1n,
*   signature: {
*     type: 'secp256k1',
*     signature: {
*       r: 44944627813007772897391531230081695102703289123332187696115181104739239197517n,
*       s: 36528503505192438307355164441104001310566505351980369085208178712678799181120n,
*       yParity: 0,
*     },
*   },
* }])
* ```
*
* @param authorizationList - An AA Authorization List.
* @returns An RPC-formatted AA Authorization List.
*/
function toRpcList(authorizationList) {
	return authorizationList.map((x) => toRpc$3(x));
}
/**
* Converts an {@link ox#AuthorizationTempo.AuthorizationTempo} to an {@link ox#AuthorizationTempo.Tuple}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization = AuthorizationTempo.from({
*   address: 'tempox0x1234567890abcdef1234567890abcdef12345678',
*   chainId: 1,
*   nonce: 69n,
* })
*
* const tuple = AuthorizationTempo.toTuple(authorization) // [!code focus]
* // @log: [
* // @log:   address: '0x1234567890abcdef1234567890abcdef12345678',
* // @log:   chainId: 1,
* // @log:   nonce: 69n,
* // @log: ]
* ```
*
* @param authorization - The {@link ox#AuthorizationTempo.AuthorizationTempo}.
* @returns An [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) AA Authorization tuple.
*/
function toTuple$1(authorization) {
	const { address, chainId, nonce } = authorization;
	const signature = authorization.signature ? serialize$2(authorization.signature) : void 0;
	return [
		chainId ? fromNumber(chainId) : "0x",
		address,
		nonce ? fromNumber(nonce) : "0x",
		...signature ? [signature] : []
	];
}
/**
* Converts an {@link ox#AuthorizationTempo.List} to an {@link ox#AuthorizationTempo.TupleList}.
*
* @example
* ```ts twoslash
* import { AuthorizationTempo } from 'ox/tempo'
*
* const authorization_1 = AuthorizationTempo.from({
*   address: 'tempox0x1234567890abcdef1234567890abcdef12345678',
*   chainId: 1,
*   nonce: 69n,
* })
* const authorization_2 = AuthorizationTempo.from({
*   address: 'tempox0x1234567890abcdef1234567890abcdef12345678',
*   chainId: 3,
*   nonce: 20n,
* })
*
* const tuple = AuthorizationTempo.toTupleList([authorization_1, authorization_2]) // [!code focus]
* // @log: [
* // @log:   [
* // @log:     address: '0x1234567890abcdef1234567890abcdef12345678',
* // @log:     chainId: 1,
* // @log:     nonce: 69n,
* // @log:   ],
* // @log:   [
* // @log:     address: '0x1234567890abcdef1234567890abcdef12345678',
* // @log:     chainId: 3,
* // @log:     nonce: 20n,
* // @log:   ],
* // @log: ]
* ```
*
* @param list - An {@link ox#AuthorizationTempo.List}.
* @returns An [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) AA Authorization tuple list.
*/
function toTupleList$1(list) {
	if (!list || list.length === 0) return [];
	const tupleList = [];
	for (const authorization of list) tupleList.push(toTuple$1(authorization));
	return tupleList;
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/TokenId.js
var tip20Prefix = "0x20c0";
/**
* Converts a TIP-20 token ID to an address.
*
* [TIP-20 Token Standard](https://docs.tempo.xyz/protocol/tip20/overview)
*
* @example
* ```ts twoslash
* import { TokenId } from 'ox/tempo'
*
* const address = TokenId.toAddress(1n)
* ```
*
* @param tokenId - The token ID.
* @returns The address.
*/
function toAddress(tokenId) {
	if (typeof tokenId === "string") {
		const resolved = resolve(tokenId);
		assert$3(resolved);
		return resolved;
	}
	return concat$1(tip20Prefix, fromNumber(tokenId, { size: 18 }));
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/KeyAuthorization.js
/**
* Converts a Key Authorization object into a typed {@link ox#KeyAuthorization.KeyAuthorization}.
*
* Use this to create an unsigned key authorization, then sign it with the root key using
* {@link ox#KeyAuthorization.(getSignPayload:function)} and attach the signature. The signed authorization
* can be included in a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo} via the
* `keyAuthorization` field to provision the access key on-chain.
*
* [Access Keys Specification](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#access-keys)
*
* @example
* ### Secp256k1 Key
*
* Standard Ethereum ECDSA key using the secp256k1 curve.
*
* ```ts twoslash
* import { Address, Secp256k1, Value } from 'ox'
* import { KeyAuthorization } from 'ox/tempo'
*
* const privateKey = Secp256k1.randomPrivateKey()
* const address = Address.fromPublicKey(Secp256k1.getPublicKey({ privateKey }))
*
* const authorization = KeyAuthorization.from({
*   address,
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'secp256k1',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6),
*   }],
* })
* ```
*
* @example
* ### WebCryptoP256 Key
*
* ```ts twoslash
* import { Address, WebCryptoP256, Value } from 'ox'
* import { KeyAuthorization } from 'ox/tempo'
*
* const keyPair = await WebCryptoP256.createKeyPair()
* const address = Address.fromPublicKey(keyPair.publicKey)
*
* const authorization = KeyAuthorization.from({
*   address,
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'p256',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6),
*   }],
* })
* ```
*
* @example
* ### Attaching Signatures (Secp256k1)
*
* Attach a signature to a Key Authorization using a Secp256k1 private key to
* authorize another Secp256k1 key on the account.
*
* ```ts twoslash
* import { Address, Secp256k1, Value } from 'ox'
* import { KeyAuthorization } from 'ox/tempo'
*
* const privateKey = '0x...'
* const address = Address.fromPublicKey(Secp256k1.getPublicKey({ privateKey }))
*
* const authorization = KeyAuthorization.from({
*   address,
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'secp256k1',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6),
*   }],
* })
*
* const rootPrivateKey = '0x...'
* const signature = Secp256k1.sign({
*   payload: KeyAuthorization.getSignPayload(authorization),
*   privateKey: rootPrivateKey,
* })
*
* const authorization_signed = KeyAuthorization.from(authorization, { signature })
* ```
*
* @example
* ### Attaching Signatures (WebAuthn)
*
* Attach a signature to a Key Authorization using a WebAuthn credential to
* authorize a new WebCryptoP256 key on the account.
*
* ```ts twoslash
* // @noErrors
* import { Address, Value, WebCryptoP256, WebAuthnP256 } from 'ox'
* import { KeyAuthorization, SignatureEnvelope } from 'ox/tempo'
*
* const keyPair = await WebCryptoP256.createKeyPair()
* const address = Address.fromPublicKey(keyPair.publicKey)
*
* const authorization = KeyAuthorization.from({
*   address,
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'p256',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6),
*   }],
* })
*
* const credential = await WebAuthnP256.createCredential({ name: 'Example' })
*
* const { metadata, signature } = await WebAuthnP256.sign({
*   challenge: KeyAuthorization.getSignPayload(authorization),
*   credentialId: credential.id,
* })
*
* const signatureEnvelope = SignatureEnvelope.from({ // [!code focus]
*   signature, // [!code focus]
*   publicKey: credential.publicKey, // [!code focus]
*   metadata, // [!code focus]
* })
* const authorization_signed = KeyAuthorization.from(
*   authorization,
*   { signature: signatureEnvelope }, // [!code focus]
* )
* ```
*
* @param authorization - A Key Authorization tuple in object format.
* @param options - Key Authorization options.
* @returns The {@link ox#KeyAuthorization.KeyAuthorization}.
*/
function from$1(authorization, options = {}) {
	if ("keyId" in authorization) return fromRpc$2(authorization);
	const auth = authorization;
	if (auth.witness !== void 0) assertWitness(auth.witness);
	const resolved = {
		...auth,
		address: resolve(auth.address),
		...auth.limits ? { limits: auth.limits.map((l) => ({
			...l,
			token: resolve(l.token)
		})) } : {},
		...auth.scopes ? { scopes: auth.scopes.map((scope) => ({
			...scope,
			address: resolve(scope.address),
			selector: resolveSelector(scope.selector),
			...scope.recipients ? { recipients: scope.recipients.map((r) => resolve(r)) } : {}
		})) } : {}
	};
	if (options.signature) return {
		...resolved,
		signature: from$3(options.signature)
	};
	return resolved;
}
/**
* Converts an {@link ox#AuthorizationTempo.Rpc} to an {@link ox#AuthorizationTempo.AuthorizationTempo}.
*
* @example
* ```ts twoslash
* import { KeyAuthorization } from 'ox/tempo'
*
* const keyAuthorization = KeyAuthorization.fromRpc({
*   chainId: '0x1079',
*   expiry: '0x174876e800',
*   keyId: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   keyType: 'secp256k1',
*   limits: [{ token: '0x20c0000000000000000000000000000000000001', limit: '0xf4240' }],
*   signature: {
*     type: 'secp256k1',
*     r: '0x635dc2033e60185bb36709c29c75d64ea51dfbd91c32ef4be198e4ceb169fb4d',
*     s: '0x50c2667ac4c771072746acfdcf1f1483336dcca8bd2df47cd83175dbe60f0540',
*     yParity: '0x0'
*   },
* })
* ```
*
* @param authorization - The RPC-formatted Key Authorization.
* @returns A signed {@link ox#AuthorizationTempo.AuthorizationTempo}.
*/
function fromRpc$2(authorization) {
	const { allowedCalls, chainId, keyId, expiry, limits, keyType } = authorization;
	const witness = authorization.witness ?? void 0;
	const isAdmin = authorization.isAdmin ?? void 0;
	const account = authorization.account ?? void 0;
	const signature = fromRpc$4(authorization.signature);
	if (witness !== void 0) assertWitness(witness);
	const scopes = allowedCalls ? allowedCalls.flatMap((callScope) => {
		if (!callScope.selectorRules || callScope.selectorRules.length === 0) return [{ address: callScope.target }];
		return callScope.selectorRules.map((rule) => ({
			address: callScope.target,
			selector: normalizeSelector(rule.selector),
			...rule.recipients && rule.recipients.length > 0 ? { recipients: rule.recipients } : {}
		}));
	}) : void 0;
	return {
		address: keyId,
		chainId: chainId === "0x" ? 0n : toBigInt(chainId),
		...expiry != null ? { expiry: Number(expiry) } : {},
		limits: limits?.map((limit) => ({
			token: limit.token,
			limit: BigInt(limit.limit),
			...limit.period && hexToNumber(limit.period) > 0 ? { period: hexToNumber(limit.period) } : {}
		})),
		...scopes ? { scopes } : {},
		signature,
		type: keyType,
		...witness !== void 0 ? { witness } : {},
		...isAdmin ? { isAdmin: true } : {},
		...account !== void 0 ? { account } : {}
	};
}
/**
* Converts an {@link ox#KeyAuthorization.Tuple} to an {@link ox#KeyAuthorization.KeyAuthorization}.
*
* @example
* ```ts twoslash
* import { KeyAuthorization } from 'ox/tempo'
*
* const authorization = KeyAuthorization.fromTuple([
*   [
*     '0x',
*     '0x00',
*     '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*     '0x174876e800',
*     [['0x20c0000000000000000000000000000000000001', '0xf4240']],
*   ],
*   '0x01a068a020a209d3d56c46f38cc50a33f704f4a9a10a59377f8dd762ac66910e9b907e865ad05c4035ab5792787d4a0297a43617ae897930a6fe4d822b8faea52064',
* ])
* ```
*
* @example
* Unsigned Key Authorization tuple (no signature):
*
* ```ts twoslash
* import { KeyAuthorization } from 'ox/tempo'
*
* const authorization = KeyAuthorization.fromTuple([
*   [
*     '0x',
*     '0x00',
*     '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*     '0x174876e800',
*     [['0x20c0000000000000000000000000000000000001', '0xf4240']],
*   ],
* ])
* ```
*
* @param tuple - The Key Authorization tuple.
* @returns The {@link ox#KeyAuthorization.KeyAuthorization}.
*/
function fromTuple(tuple) {
	const [authorization, signatureSerialized] = tuple;
	const [chainId, keyType_hex, keyId, ...trailing] = authorization;
	const keyType = (() => {
		switch (keyType_hex) {
			case "0x":
			case "0x00": return "secp256k1";
			case "0x01": return "p256";
			case "0x02": return "webAuthn";
			default: throw new Error(`Invalid key type: ${keyType_hex}`);
		}
	})();
	const [rawExpiry, rawLimits, rawScopes, rawWitness, rawIsAdmin, rawAccount] = trailing;
	const expiry = isAbsent(rawExpiry) ? void 0 : hexToNumber(rawExpiry) || void 0;
	const limits = Array.isArray(rawLimits) && rawLimits.length > 0 ? rawLimits.map((limitTuple) => {
		const [token, limit, period] = limitTuple;
		return {
			token,
			limit: hexToBigint(limit),
			...period !== void 0 ? { period: hexToNumber(period) } : {}
		};
	}) : void 0;
	const scopes = Array.isArray(rawScopes) ? rawScopes.flatMap((scopeTuple) => {
		const [address, selectorRules] = scopeTuple;
		if (!Array.isArray(selectorRules) || selectorRules.length === 0) return [{ address }];
		return selectorRules.map((ruleTuple) => {
			const [selector, recipients] = ruleTuple;
			return {
				address,
				selector,
				...Array.isArray(recipients) && recipients.length > 0 ? { recipients } : {}
			};
		});
	}) : void 0;
	const witness = isAbsent(rawWitness) ? void 0 : rawWitness;
	if (witness !== void 0) assertWitness(witness);
	const isAdmin = (() => {
		if (isAbsent(rawIsAdmin)) return void 0;
		if (rawIsAdmin !== "0x01") throw new InvalidAdminMarkerError(rawIsAdmin);
		return true;
	})();
	const account = isAbsent(rawAccount) ? void 0 : rawAccount;
	const adminPair = account !== void 0 && isAdmin ? {
		account,
		isAdmin: true
	} : {};
	const args = {
		address: keyId,
		chainId: chainId === "0x" ? 0n : toBigInt(chainId),
		type: keyType,
		...expiry !== void 0 ? { expiry } : {},
		...limits !== void 0 ? { limits } : {},
		...scopes !== void 0 ? { scopes } : {},
		...witness !== void 0 ? { witness } : {},
		...adminPair
	};
	if (signatureSerialized) args.signature = deserialize$1(signatureSerialized);
	return from$1(args);
}
/**
* Computes the sign payload for an {@link ox#KeyAuthorization.KeyAuthorization}.
*
* The root key must sign this payload to authorize the access key. The resulting signature
* is attached to the key authorization via {@link ox#KeyAuthorization.(from:function)} with the
* `signature` option.
*
* [Access Keys Specification](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#access-keys)
*
* @example
* ```ts twoslash
* import { Address, Secp256k1, Value } from 'ox'
* import { KeyAuthorization } from 'ox/tempo'
*
* const privateKey = '0x...'
* const address = Address.fromPublicKey(Secp256k1.getPublicKey({ privateKey }))
*
* const authorization = KeyAuthorization.from({
*   address,
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'secp256k1',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6),
*   }],
* })
*
* const payload = KeyAuthorization.getSignPayload(authorization) // [!code focus]
* ```
*
* @param authorization - The {@link ox#KeyAuthorization.KeyAuthorization}.
* @returns The sign payload.
*/
function getSignPayload$1(authorization) {
	return hash$1(authorization);
}
/**
* Computes the hash for an {@link ox#KeyAuthorization.KeyAuthorization}.
*
* @example
* ```ts twoslash
* import { KeyAuthorization } from 'ox/tempo'
* import { Value } from 'ox'
*
* const authorization = KeyAuthorization.from({
*   address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'secp256k1',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6)
*   }],
* })
*
* const hash = KeyAuthorization.hash(authorization) // [!code focus]
* ```
*
* @param authorization - The {@link ox#KeyAuthorization.KeyAuthorization}.
* @returns The hash.
*/
function hash$1(authorization) {
	const [authorizationTuple] = toTuple(authorization);
	return keccak256$1(fromHex$2(authorizationTuple));
}
/**
* Converts an {@link ox#KeyAuthorization.KeyAuthorization} to an {@link ox#KeyAuthorization.Rpc}.
*
* @example
* ```ts twoslash
* import { KeyAuthorization } from 'ox/tempo'
* import { Value } from 'ox'
*
* const authorization = KeyAuthorization.toRpc({
*   address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'secp256k1',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6)
*   }],
*   signature: {
*     type: 'secp256k1',
*     signature: {
*       r: 44944627813007772897391531230081695102703289123332187696115181104739239197517n,
*       s: 36528503505192438307355164441104001310566505351980369085208178712678799181120n,
*       yParity: 0,
*     },
*   },
* })
* ```
*
* @param authorization - A Key Authorization.
* @returns An RPC-formatted Key Authorization.
*/
function toRpc$2(authorization) {
	const { address, scopes, chainId, expiry, limits, type, signature, witness, isAdmin, account } = authorization;
	if (witness !== void 0) assertWitness(witness);
	const allowedCalls = (() => {
		if (!scopes) return void 0;
		const grouped = /* @__PURE__ */ new Map();
		for (const scope of scopes) {
			const key = scope.address;
			if (!grouped.has(key)) grouped.set(key, []);
			if (scope.selector) grouped.get(key).push({
				selector: resolveSelector(scope.selector),
				...scope.recipients && scope.recipients.length > 0 ? { recipients: scope.recipients } : {}
			});
		}
		return [...grouped.entries()].map(([target, selectorRules]) => ({
			target,
			...selectorRules.length > 0 ? { selectorRules } : {}
		}));
	})();
	return {
		chainId: chainId === 0n ? "0x" : fromNumber(chainId),
		expiry: typeof expiry === "number" ? fromNumber(expiry) : null,
		keyId: resolve(address),
		keyType: type,
		limits: limits?.map(({ token, limit, period }) => ({
			token,
			limit: fromNumber(limit),
			...period ? { period: numberToHex(period) } : {}
		})),
		signature: toRpc$4(signature),
		...allowedCalls ? { allowedCalls } : {},
		...witness !== void 0 ? { witness } : {},
		...isAdmin ? { isAdmin: true } : {},
		...account !== void 0 ? { account } : {}
	};
}
/**
* Converts an {@link ox#KeyAuthorization.KeyAuthorization} to an {@link ox#KeyAuthorization.Tuple}.
*
* @example
* ```ts twoslash
* import { KeyAuthorization } from 'ox/tempo'
* import { Value } from 'ox'
*
* const authorization = KeyAuthorization.from({
*   address: '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
*   chainId: 4217n,
*   expiry: 1234567890,
*   type: 'secp256k1',
*   limits: [{
*     token: '0x20c0000000000000000000000000000000000001',
*     limit: Value.from('10', 6)
*   }],
* })
*
* const tuple = KeyAuthorization.toTuple(authorization) // [!code focus]
* // @log: [
* // @log:   '0x174876e800',
* // @log:   [['0x20c0000000000000000000000000000000000001', '0xf4240']],
* // @log:   '0xbe95c3f554e9fc85ec51be69a3d807a0d55bcf2c',
* // @log:   'secp256k1',
* // @log: ]
* ```
*
* @param authorization - The {@link ox#KeyAuthorization.KeyAuthorization}.
* @returns A Tempo Key Authorization tuple.
*/
function toTuple(authorization) {
	const { address, chainId, scopes, expiry, limits, witness, isAdmin, account } = authorization;
	if (witness !== void 0) assertWitness(witness);
	const signature = authorization.signature ? serialize$2(authorization.signature) : void 0;
	const type = (() => {
		switch (authorization.type) {
			case "secp256k1": return "0x";
			case "p256": return "0x01";
			case "webAuthn": return "0x02";
			default: throw new Error(`Invalid key type: ${authorization.type}`);
		}
	})();
	const limitsValue = limits?.map((limit) => {
		const tuple = [limit.token, bigintToHex(limit.limit)];
		if (limit.period && limit.period > 0) tuple.push(numberToHex(limit.period));
		return tuple;
	});
	const callsValue = (() => {
		if (!scopes) return void 0;
		const grouped = /* @__PURE__ */ new Map();
		for (const scope of scopes) {
			const key = scope.address;
			if (!grouped.has(key)) grouped.set(key, []);
			if (scope.selector) grouped.get(key).push([resolveSelector(scope.selector), scope.recipients ?? []]);
		}
		return [...grouped.entries()].map(([address, selectorRules]) => [address, selectorRules.map(([selector, recipients]) => [selector, recipients])]);
	})();
	const hasTip1053Plus = witness !== void 0 || isAdmin || account !== void 0;
	const optionals = [
		{
			value: expiry !== null && expiry !== void 0 && expiry !== 0 ? numberToHex(expiry) : void 0,
			placeholder: "0x"
		},
		{
			value: limitsValue,
			placeholder: hasTip1053Plus ? "0x" : []
		},
		{
			value: callsValue,
			placeholder: "0x"
		},
		{
			value: witness,
			placeholder: "0x"
		},
		{
			value: isAdmin ? "0x01" : void 0,
			placeholder: "0x"
		},
		{
			value: account,
			placeholder: "0x"
		}
	];
	let lastPresent = -1;
	for (let i = optionals.length - 1; i >= 0; i--) if (optionals[i].value !== void 0) {
		lastPresent = i;
		break;
	}
	const trailing = optionals.slice(0, lastPresent + 1).map(({ value, placeholder }) => value ?? placeholder);
	return [[
		bigintToHex(chainId),
		type,
		address,
		...trailing
	], ...signature ? [signature] : []];
}
function bigintToHex(value) {
	return value === 0n ? "0x" : fromNumber(value);
}
function numberToHex(value) {
	return value === 0 ? "0x" : fromNumber(value);
}
function hexToBigint(hex) {
	return hex === "0x" ? 0n : BigInt(hex);
}
function hexToNumber(hex) {
	return hex === "0x" ? 0 : toNumber(hex);
}
function normalizeSelector(selector) {
	if (typeof selector === "string") return selector;
	if (Array.isArray(selector)) return fromBytes(new Uint8Array(selector));
	return selector;
}
function resolveSelector(selector) {
	if (!selector) return void 0;
	if (selector.startsWith("0x")) return selector;
	return getSelector(selector);
}
function assertWitness(witness) {
	if (size(witness) !== 32) throw new InvalidWitnessSizeError(witness);
}
function isAbsent(value) {
	return value === void 0 || value === "0x";
}
/** Thrown when a `witness` field is not exactly 32 bytes. */
var InvalidWitnessSizeError = class extends Error {
	constructor(witness) {
		super(`Witness \`${witness}\` must be exactly 32 bytes (got ${size(witness)} bytes).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "KeyAuthorization.InvalidWitnessSizeError"
		});
	}
};
/** Thrown when a TIP-1049 admin marker has any value other than `0x01`. */
var InvalidAdminMarkerError = class extends Error {
	constructor(marker) {
		super(`Admin marker \`${marker}\` is invalid; expected \`0x01\` (TIP-1049).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "KeyAuthorization.InvalidAdminMarkerError"
		});
	}
};
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/Transaction.js
/** Type to RPC Type mapping. */
var toRpcType$1 = {
	legacy: "0x0",
	eip2930: "0x1",
	eip1559: "0x2",
	eip4844: "0x3",
	eip7702: "0x4"
};
/** RPC Type to Type mapping. */
var fromRpcType$1 = {
	"0x0": "legacy",
	"0x1": "eip2930",
	"0x2": "eip1559",
	"0x3": "eip4844",
	"0x4": "eip7702"
};
/**
* Converts an {@link ox#Transaction.Rpc} to an {@link ox#Transaction.Transaction}.
*
* @example
* ```ts twoslash
* import { Transaction } from 'ox'
*
* const transaction = Transaction.fromRpc({
*   hash: '0x353fdfc38a2f26115daadee9f5b8392ce62b84f410957967e2ed56b35338cdd0',
*   nonce: '0x357',
*   blockHash:
*     '0xc350d807505fb835650f0013632c5515592987ba169bbc6626d9fc54d91f0f0b',
*   blockNumber: '0x12f296f',
*   transactionIndex: '0x2',
*   from: '0x814e5e0e31016b9a7f138c76b7e7b2bb5c1ab6a6',
*   to: '0x3fc91a3afd70395cd496c647d5a6cc9d4b2b7fad',
*   value: '0x9b6e64a8ec60000',
*   gas: '0x43f5d',
*   maxFeePerGas: '0x2ca6ae494',
*   maxPriorityFeePerGas: '0x41cc3c0',
*   input:
*     '0x3593564c000000000000000000000000000000000000000000000000000000000000006000000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000000000000000000000000000000000006643504700000000000000000000000000000000000000000000000000000000000000040b080604000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004000000000000000000000000000000000000000000000000000000000000008000000000000000000000000000000000000000000000000000000000000000e0000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000000000000000000002800000000000000000000000000000000000000000000000000000000000000040000000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000009b6e64a8ec600000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000009b6e64a8ec60000000000000000000000000000000000000000000000000000019124bb5ae978c000000000000000000000000000000000000000000000000000000000000000a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002000000000000000000000000c02aaa39b223fe8d0a0e5c4f27ead9083c756cc2000000000000000000000000c56c7a0eaa804f854b536a5f3d5f49d2ec4b12b80000000000000000000000000000000000000000000000000000000000000060000000000000000000000000c56c7a0eaa804f854b536a5f3d5f49d2ec4b12b8000000000000000000000000000000fee13a103a10d593b9ae06b3e05f2e7e1c00000000000000000000000000000000000000000000000000000000000000190000000000000000000000000000000000000000000000000000000000000060000000000000000000000000c56c7a0eaa804f854b536a5f3d5f49d2ec4b12b800000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000000000190240001b9872b',
*   r: '0x635dc2033e60185bb36709c29c75d64ea51dfbd91c32ef4be198e4ceb169fb4d',
*   s: '0x50c2667ac4c771072746acfdcf1f1483336dcca8bd2df47cd83175dbe60f0540',
*   yParity: '0x0',
*   chainId: '0x1',
*   accessList: [],
*   type: '0x2',
* })
* ```
*
* @param transaction - The RPC transaction to convert.
* @returns An instantiated {@link ox#Transaction.Transaction}.
*/
function fromRpc$1(transaction, _options = {}) {
	if (!transaction) return null;
	const signature = extract(transaction);
	const transaction_ = {
		...transaction,
		...signature
	};
	transaction_.blockNumber = transaction.blockNumber ? BigInt(transaction.blockNumber) : null;
	if ("blockTimestamp" in transaction) transaction_.blockTimestamp = transaction.blockTimestamp ? BigInt(transaction.blockTimestamp) : transaction.blockTimestamp === null ? null : void 0;
	transaction_.data = transaction.input;
	transaction_.gas = BigInt(transaction.gas ?? 0n);
	transaction_.nonce = BigInt(transaction.nonce ?? 0n);
	transaction_.transactionIndex = transaction.transactionIndex ? Number(transaction.transactionIndex) : null;
	transaction_.value = BigInt(transaction.value ?? 0n);
	if (transaction.authorizationList) transaction_.authorizationList = fromRpcList$1(transaction.authorizationList);
	if (transaction.chainId) transaction_.chainId = Number(transaction.chainId);
	if (transaction.gasPrice) transaction_.gasPrice = BigInt(transaction.gasPrice);
	if (transaction.maxFeePerBlobGas) transaction_.maxFeePerBlobGas = BigInt(transaction.maxFeePerBlobGas);
	if (transaction.maxFeePerGas) transaction_.maxFeePerGas = BigInt(transaction.maxFeePerGas);
	if (transaction.maxPriorityFeePerGas) transaction_.maxPriorityFeePerGas = BigInt(transaction.maxPriorityFeePerGas);
	if (transaction.type) transaction_.type = fromRpcType$1[transaction.type] ?? transaction.type;
	if (signature) transaction_.v = yParityToV(signature.yParity);
	return transaction_;
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/Transaction.js
/** Type to RPC Type mapping. */
var toRpcType = {
	...toRpcType$1,
	tempo: "0x76"
};
/** RPC Type to Type mapping. */
var fromRpcType = {
	...fromRpcType$1,
	"0x76": "tempo"
};
/**
* Converts an {@link ox#Transaction.Rpc} to an {@link ox#Transaction.Transaction}.
*
* @example
* ```ts twoslash
* import { Transaction } from 'ox/tempo'
*
* const transaction = Transaction.fromRpc({
*   hash: '0x353fdfc38a2f26115daadee9f5b8392ce62b84f410957967e2ed56b35338cdd0',
*   nonce: '0x357',
*   blockHash:
*     '0xc350d807505fb835650f0013632c5515592987ba169bbc6626d9fc54d91f0f0b',
*   blockNumber: '0x12f296f',
*   calls: [
*     {
*       input: '0xdeadbeef',
*       to: '0x3fc91a3afd70395cd496c647d5a6cc9d4b2b7fad',
*       value: '0x9b6e64a8ec60000',
*     },
*   ],
*   feeToken: '0x20c0000000000000000000000000000000000000',
*   transactionIndex: '0x2',
*   from: '0x814e5e0e31016b9a7f138c76b7e7b2bb5c1ab6a6',
*   value: '0x9b6e64a8ec60000',
*   gas: '0x43f5d',
*   maxFeePerGas: '0x2ca6ae494',
*   maxPriorityFeePerGas: '0x41cc3c0',
*   input:
*     '0x3593564c000000000000000000000000000000000000000000000000000000000000006000000000000000000000000000000000000000000000000000000000000000a0000000000000000000000000000000000000000000000000000000006643504700000000000000000000000000000000000000000000000000000000000000040b080604000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004000000000000000000000000000000000000000000000000000000000000008000000000000000000000000000000000000000000000000000000000000000e0000000000000000000000000000000000000000000000000000000000000020000000000000000000000000000000000000000000000000000000000000002800000000000000000000000000000000000000000000000000000000000000040000000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000009b6e64a8ec600000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000009b6e64a8ec60000000000000000000000000000000000000000000000000000019124bb5ae978c000000000000000000000000000000000000000000000000000000000000000a000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002000000000000000000000000c02aaa39b223fe8d0a0e5c4f27ead9083c756cc2000000000000000000000000c56c7a0eaa804f854b536a5f3d5f49d2ec4b12b80000000000000000000000000000000000000000000000000000000000000060000000000000000000000000c56c7a0eaa804f854b536a5f3d5f49d2ec4b12b8000000000000000000000000000000fee13a103a10d593b9ae06b3e05f2e7e1c00000000000000000000000000000000000000000000000000000000000000190000000000000000000000000000000000000000000000000000000000000060000000000000000000000000c56c7a0eaa804f854b536a5f3d5f49d2ec4b12b800000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000000000000000190240001b9872b',
*   signature: {
*     r: '0x635dc2033e60185bb36709c29c75d64ea51dfbd91c32ef4be198e4ceb169fb4d',
*     s: '0x50c2667ac4c771072746acfdcf1f1483336dcca8bd2df47cd83175dbe60f0540',
*     type: 'secp256k1',
*     yParity: '0x0',
*   },
*   chainId: '0x1',
*   accessList: [],
*   type: '0x76',
* })
* ```
*
* @param transaction - The RPC transaction to convert.
* @returns An instantiated {@link ox#Transaction.Transaction}.
*/
function fromRpc(transaction, _options = {}) {
	if (!transaction) return null;
	const transaction_ = fromRpc$1(transaction);
	transaction_.type = fromRpcType[transaction.type];
	if (transaction.aaAuthorizationList) {
		transaction_.authorizationList = fromRpcList(transaction.aaAuthorizationList);
		delete transaction_.aaAuthorizationList;
	}
	if (transaction.calls) transaction_.calls = transaction.calls.map((call) => ({
		to: call.to,
		value: call.value && call.value !== "0x" ? BigInt(call.value) : void 0,
		data: call.input || call.data || "0x"
	}));
	if (transaction.feeToken) transaction_.feeToken = transaction.feeToken;
	if (transaction.nonceKey) transaction_.nonceKey = BigInt(transaction.nonceKey);
	if (transaction.signature) transaction_.signature = fromRpc$4(transaction.signature);
	if (transaction.validAfter) transaction_.validAfter = Number(transaction.validAfter);
	if (transaction.validBefore) transaction_.validBefore = Number(transaction.validBefore);
	if (transaction.keyAuthorization) transaction_.keyAuthorization = fromRpc$2(transaction.keyAuthorization);
	if (transaction.feePayerSignature) {
		transaction_.feePayerSignature = fromRpc$5(transaction.feePayerSignature);
		transaction_.feePayerSignature.v = yParityToV(transaction_.feePayerSignature.yParity);
	}
	return transaction_;
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/TransactionRequest.js
/**
* Converts a {@link ox#TransactionRequest.TransactionRequest} to a {@link ox#TransactionRequest.Rpc}.
*
* @example
* ```ts twoslash
* import { TransactionRequest, Value } from 'ox'
*
* const request = TransactionRequest.toRpc({
*   to: '0x0000000000000000000000000000000000000000',
*   value: Value.fromEther('0.01'),
* })
* ```
*
* @example
* ### Using with a Provider
*
* You can use {@link ox#Provider.(from:function)} to instantiate an EIP-1193 Provider and
* send a transaction to the Wallet using the `eth_sendTransaction` method.
*
* ```ts twoslash
* import 'ox/window'
* import { Provider, TransactionRequest, Value } from 'ox'
*
* const provider = Provider.from(window.ethereum!)
*
* const request = TransactionRequest.toRpc({
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   value: Value.fromEther('0.01'),
* })
*
* const hash = await provider.request({ // [!code focus]
*   method: 'eth_sendTransaction', // [!code focus]
*   params: [request], // [!code focus]
* }) // [!code focus]
* ```
*
* @param request - The request to convert.
* @returns An RPC request.
*/
function toRpc$1(request) {
	const request_rpc = {};
	if (typeof request.accessList !== "undefined") request_rpc.accessList = request.accessList;
	if (typeof request.authorizationList !== "undefined") request_rpc.authorizationList = toRpcList$1(request.authorizationList);
	if (typeof request.blobVersionedHashes !== "undefined") request_rpc.blobVersionedHashes = request.blobVersionedHashes;
	if (typeof request.blobs !== "undefined") request_rpc.blobs = request.blobs;
	if (typeof request.chainId !== "undefined") request_rpc.chainId = fromNumber(request.chainId);
	if (typeof request.data !== "undefined") {
		request_rpc.data = request.data;
		request_rpc.input = request.data;
	} else if (typeof request.input !== "undefined") {
		request_rpc.data = request.input;
		request_rpc.input = request.input;
	}
	if (typeof request.from !== "undefined") request_rpc.from = request.from;
	if (typeof request.gas !== "undefined") request_rpc.gas = fromNumber(request.gas);
	if (typeof request.gasPrice !== "undefined") request_rpc.gasPrice = fromNumber(request.gasPrice);
	if (typeof request.maxFeePerBlobGas !== "undefined") request_rpc.maxFeePerBlobGas = fromNumber(request.maxFeePerBlobGas);
	if (typeof request.maxFeePerGas !== "undefined") request_rpc.maxFeePerGas = fromNumber(request.maxFeePerGas);
	if (typeof request.maxPriorityFeePerGas !== "undefined") request_rpc.maxPriorityFeePerGas = fromNumber(request.maxPriorityFeePerGas);
	if (typeof request.maxPriorityFeePerGas !== "undefined") request_rpc.maxPriorityFeePerGas = fromNumber(request.maxPriorityFeePerGas);
	if (typeof request.nonce !== "undefined") request_rpc.nonce = fromNumber(request.nonce);
	if (typeof request.to !== "undefined") request_rpc.to = request.to;
	if (typeof request.type !== "undefined") request_rpc.type = toRpcType$1[request.type] || request.type;
	if (typeof request.value !== "undefined") request_rpc.value = fromNumber(request.value);
	return request_rpc;
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/TransactionRequest.js
/**
* Converts a {@link ox#TransactionRequest.TransactionRequest} to a {@link ox#TransactionRequest.Rpc}.
*
* @see {@link https://docs.tempo.xyz/protocol/transactions}
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
* import { TransactionRequest } from 'ox/tempo'
*
* const request = TransactionRequest.toRpc({
*   calls: [{
*     data: '0xdeadbeef',
*     to: '0xcafebabecafebabecafebabecafebabecafebabe',
*   }],
*   feeToken: '0x20c0000000000000000000000000000000000000',
* })
* ```
*
* @example
* ### Using with a Provider
*
* You can use {@link ox#Provider.(from:function)} to instantiate an EIP-1193 Provider and
* send a transaction to the Wallet using the `eth_sendTransaction` method.
*
* ```ts twoslash
* import 'ox/window'
* import { Provider, Value } from 'ox'
* import { TransactionRequest } from 'ox/tempo'
*
* const provider = Provider.from(window.ethereum!)
*
* const request = TransactionRequest.toRpc({
*   calls: [{
*     data: '0xdeadbeef',
*     to: '0xcafebabecafebabecafebabecafebabecafebabe',
*   }],
*   feeToken: '0x20c0000000000000000000000000000000000000',
* })
*
* const hash = await provider.request({ // [!code focus]
*   method: 'eth_sendTransaction', // [!code focus]
*   params: [request], // [!code focus]
* }) // [!code focus]
* ```
*
* @param request - The request to convert.
* @returns An RPC request.
*/
function toRpc(request) {
	const request_rpc = toRpc$1({
		...request,
		authorizationList: void 0
	});
	if (request.authorizationList) request_rpc.authorizationList = toRpcList(request.authorizationList);
	if (request.calls) request_rpc.calls = request.calls.map((call) => ({
		to: call.to ? resolve(call.to) : call.to,
		value: call.value ? fromNumber(call.value) : "0x",
		data: call.data ?? "0x"
	}));
	else if (request.to || request.data || request.value) request_rpc.calls = [{
		to: request.to ? resolve(request.to) : void 0,
		value: request.value ? fromNumber(request.value) : "0x",
		data: request.data ?? "0x"
	}];
	if (typeof request.feeToken !== "undefined") request_rpc.feeToken = toAddress(request.feeToken);
	if (request.keyAuthorization) request_rpc.keyAuthorization = toRpc$2(request.keyAuthorization);
	if (typeof request.validBefore !== "undefined") request_rpc.validBefore = fromNumber(request.validBefore);
	if (typeof request.validAfter !== "undefined") request_rpc.validAfter = fromNumber(request.validAfter);
	const nonceKey = (() => {
		if (request.nonceKey === "random") return random(6);
		if (typeof request.nonceKey === "bigint") return fromNumber(request.nonceKey);
	})();
	if (nonceKey) request_rpc.nonceKey = nonceKey;
	if (typeof request.calls !== "undefined" || typeof request.feePayer !== "undefined" || typeof request.feeToken !== "undefined" || typeof request.keyAuthorization !== "undefined" || typeof request.nonceKey !== "undefined" || typeof request.validBefore !== "undefined" || typeof request.validAfter !== "undefined" || request.type === "tempo") {
		request_rpc.type = toRpcType.tempo;
		delete request_rpc.data;
		delete request_rpc.input;
		delete request_rpc.to;
		delete request_rpc.value;
	}
	return request_rpc;
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/AccessList.js
/**
* Converts a list of Access List tuples into a object-formatted list.
*
* @example
* ```ts twoslash
* import { AccessList } from 'ox'
*
* const accessList = AccessList.fromTupleList([
*   [
*     '0x0000000000000000000000000000000000000000',
*     [
*       '0x0000000000000000000000000000000000000000000000000000000000000001',
*       '0x60fdd29ff912ce880cd3edaf9f932dc61d3dae823ea77e0323f94adb9f6a72fe',
*     ],
*   ],
* ])
* // @log: [
* // @log:   {
* // @log:     address: '0x0000000000000000000000000000000000000000',
* // @log:     storageKeys: [
* // @log:       '0x0000000000000000000000000000000000000000000000000000000000000001',
* // @log:       '0x60fdd29ff912ce880cd3edaf9f932dc61d3dae823ea77e0323f94adb9f6a72fe',
* // @log:     ],
* // @log:   },
* // @log: ]
* ```
*
* @param accessList - List of tuples.
* @returns Access list.
*/
function fromTupleList(accessList) {
	const list = [];
	for (let i = 0; i < accessList.length; i++) {
		const [address, storageKeys] = accessList[i];
		if (address) assert$3(address, { strict: false });
		list.push({
			address,
			storageKeys: storageKeys.map((key) => validate$1(key) ? key : trimLeft$1(key))
		});
	}
	return list;
}
/**
* Converts a structured Access List into a list of tuples.
*
* @example
* ```ts twoslash
* import { AccessList } from 'ox'
*
* const accessList = AccessList.toTupleList([
*   {
*     address: '0x0000000000000000000000000000000000000000',
*     storageKeys: [
*       '0x0000000000000000000000000000000000000000000000000000000000000001',
*       '0x60fdd29ff912ce880cd3edaf9f932dc61d3dae823ea77e0323f94adb9f6a72fe'],
*   },
* ])
* // @log: [
* // @log:   [
* // @log:     '0x0000000000000000000000000000000000000000',
* // @log:     [
* // @log:       '0x0000000000000000000000000000000000000000000000000000000000000001',
* // @log:       '0x60fdd29ff912ce880cd3edaf9f932dc61d3dae823ea77e0323f94adb9f6a72fe',
* // @log:     ],
* // @log:   ],
* // @log: ]
* ```
*
* @param accessList - Access list.
* @returns List of tuples.
*/
function toTupleList(accessList) {
	if (!accessList || accessList.length === 0) return [];
	const tuple = [];
	for (const { address, storageKeys } of accessList) {
		for (let j = 0; j < storageKeys.length; j++) if (size(storageKeys[j]) !== 32) throw new InvalidStorageKeySizeError({ storageKey: storageKeys[j] });
		if (address) assert$3(address, { strict: false });
		tuple.push([address, storageKeys]);
	}
	return tuple;
}
/** Thrown when the size of a storage key is invalid. */
var InvalidStorageKeySizeError = class extends BaseError {
	constructor({ storageKey }) {
		super(`Size for storage key "${storageKey}" is invalid. Expected 32 bytes. Got ${size(storageKey)} bytes.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AccessList.InvalidStorageKeySizeError"
		});
	}
};
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/Value.js
/** @see https://ethereum.github.io/yellowpaper/paper.pdf */
var exponents = {
	wei: 0,
	gwei: 9,
	szabo: 12,
	finney: 15,
	ether: 18
};
/**
* Formats a `bigint` Value to its string representation (divided by the given exponent).
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.format(420_000_000_000n, 9)
* // @log: '420'
* ```
*
* @param value - The `bigint` Value to format.
* @param decimals - The exponent to divide the `bigint` Value by.
* @returns The string representation of the Value.
*/
function format(value, decimals = 0) {
	let display = value.toString();
	const negative = display.startsWith("-");
	if (negative) display = display.slice(1);
	display = display.padStart(decimals, "0");
	let [integer, fraction] = [display.slice(0, display.length - decimals), display.slice(display.length - decimals)];
	fraction = fraction.replace(/(0+)$/, "");
	return `${negative ? "-" : ""}${integer || "0"}${fraction ? `.${fraction}` : ""}`;
}
/**
* Formats a `bigint` Value (default: wei) to a string representation of Gwei.
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.formatGwei(1_000_000_000n)
* // @log: '1'
* ```
*
* @param wei - The Value to format.
* @param unit - The unit to format the Value in. @default 'wei'.
* @returns The Gwei string representation of the Value.
*/
function formatGwei(wei, unit = "wei") {
	return format(wei, exponents.gwei - exponents[unit]);
}
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/core/TxEnvelope.js
/**
* Thrown when a fee cap is too high.
*
* @example
* ```ts twoslash
* import { TxEnvelopeEip1559 } from 'ox'
*
* TxEnvelopeEip1559.assert({
*   maxFeePerGas: 2n ** 256n - 1n + 1n,
*   chainId: 1,
* })
* // @error: TransactionEnvelope.FeeCapTooHighError: The fee cap (`maxFeePerGas`/`maxPriorityFeePerGas` = 115792089237316195423570985008687907853269984665640564039457584007913.129639936 gwei) cannot be higher than the maximum allowed value (2^256-1).
* ```
*/
var FeeCapTooHighError = class extends BaseError {
	constructor({ feeCap } = {}) {
		super(`The fee cap (\`maxFeePerGas\`/\`maxPriorityFeePerGas\`${feeCap ? ` = ${formatGwei(feeCap)} gwei` : ""}) cannot be higher than the maximum allowed value (2^256-1).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TransactionEnvelope.FeeCapTooHighError"
		});
	}
};
/**
* Thrown when a chain ID is invalid.
*
* @example
* ```ts twoslash
* import { TxEnvelopeEip1559 } from 'ox'
*
* TxEnvelopeEip1559.assert({ chainId: 0 })
* // @error: TransactionEnvelope.InvalidChainIdError: Chain ID "0" is invalid.
* ```
*/
var InvalidChainIdError = class extends BaseError {
	constructor({ chainId }) {
		super(typeof chainId !== "undefined" ? `Chain ID "${chainId}" is invalid.` : "Chain ID is invalid.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TransactionEnvelope.InvalidChainIdError"
		});
	}
};
/**
* Thrown when a serialized transaction is invalid.
*
* @example
* ```ts twoslash
* import { TxEnvelopeEip1559 } from 'ox'
*
* TxEnvelopeEip1559.deserialize('0x02c0')
* // @error: TransactionEnvelope.InvalidSerializedError: Invalid serialized transaction of type "eip1559" was provided.
* // @error: Serialized Transaction: "0x02c0"
* // @error: Missing Attributes: chainId, nonce, maxPriorityFeePerGas, maxFeePerGas, gas, to, value, data, accessList
* ```
*/
var InvalidSerializedError = class extends BaseError {
	constructor({ attributes, serialized, type }) {
		const missing = Object.entries(attributes).map(([key, value]) => typeof value === "undefined" ? key : void 0).filter(Boolean);
		super(`Invalid serialized transaction of type "${type}" was provided.`, { metaMessages: [`Serialized Transaction: "${serialized}"`, missing.length > 0 ? `Missing Attributes: ${missing.join(", ")}` : ""].filter(Boolean) });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TransactionEnvelope.InvalidSerializedError"
		});
	}
};
/**
* Thrown when a tip is higher than a fee cap.
*
* @example
* ```ts twoslash
* import { TxEnvelopeEip1559 } from 'ox'
*
* TxEnvelopeEip1559.assert({
*   chainId: 1,
*   maxFeePerGas: 10n,
*   maxPriorityFeePerGas: 11n,
* })
* // @error: TransactionEnvelope.TipAboveFeeCapError: The provided tip (`maxPriorityFeePerGas` = 11 gwei) cannot be higher than the fee cap (`maxFeePerGas` = 10 gwei).
* ```
*/
var TipAboveFeeCapError = class extends BaseError {
	constructor({ maxPriorityFeePerGas, maxFeePerGas } = {}) {
		super([`The provided tip (\`maxPriorityFeePerGas\`${maxPriorityFeePerGas ? ` = ${formatGwei(maxPriorityFeePerGas)} gwei` : ""}) cannot be higher than the fee cap (\`maxFeePerGas\`${maxFeePerGas ? ` = ${formatGwei(maxFeePerGas)} gwei` : ""}).`].join("\n"));
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TransactionEnvelope.TipAboveFeeCapError"
		});
	}
};
//#endregion
//#region node_modules/viem/node_modules/ox/_esm/tempo/TxEnvelopeTempo.js
var feePayerMagic = "0x78";
var serializedType = "0x76";
var type = "tempo";
/**
* Asserts a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo} is valid.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* TxEnvelopeTempo.assert({
*   calls: [{ to: Address.from('0x0000000000000000000000000000000000000000'), value: 0n }],
*   chainId: 1,
*   maxFeePerGas: 1000000000n,
* })
* ```
*
* @param envelope - The transaction envelope to assert.
*/
function assert(envelope) {
	const { calls, chainId, maxFeePerGas, maxPriorityFeePerGas, validBefore, validAfter } = envelope;
	if (!calls || calls.length === 0) throw new CallsEmptyError();
	if (typeof validBefore === "number" && typeof validAfter === "number" && validBefore <= validAfter) throw new InvalidValidityWindowError({
		validBefore,
		validAfter
	});
	if (calls) {
		for (const call of calls) if (call.to) assert$3(call.to, { strict: false });
	}
	if (chainId <= 0) throw new InvalidChainIdError({ chainId });
	if (maxFeePerGas && BigInt(maxFeePerGas) > 2n ** 256n - 1n) throw new FeeCapTooHighError({ feeCap: maxFeePerGas });
	if (maxPriorityFeePerGas && maxFeePerGas && maxPriorityFeePerGas > maxFeePerGas) throw new TipAboveFeeCapError({
		maxFeePerGas,
		maxPriorityFeePerGas
	});
}
/**
* Deserializes a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo} from its serialized form.
*
* @example
* ```ts twoslash
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.deserialize('0x76f84a0182031184773594008477359400809470997970c51812dc3a010c7d01b50e0d17dc79c8880de0b6b3a764000080c0808080')
* // @log: {
* // @log:   type: 'tempo',
* // @log:   nonce: 785n,
* // @log:   maxFeePerGas: 2000000000n,
* // @log:   gas: 1000000n,
* // @log:   calls: [{ to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8', value: 1000000000000000000n }],
* // @log: }
* ```
*
* @param serialized - The serialized transaction.
* @returns Deserialized Transaction Envelope.
*/
function deserialize(serialized) {
	const transactionArray = toHex$3(slice(serialized, 1));
	const [chainId, maxPriorityFeePerGas, maxFeePerGas, gas, calls, accessList, nonceKey, nonce, validBefore, validAfter, feeToken, feePayerSignatureOrSender, authorizationList, keyAuthorizationOrSignature, maybeSignature] = transactionArray;
	const keyAuthorization = Array.isArray(keyAuthorizationOrSignature) ? keyAuthorizationOrSignature : void 0;
	const signature = keyAuthorization ? maybeSignature : keyAuthorizationOrSignature;
	if (!(transactionArray.length === 13 || transactionArray.length === 14 || transactionArray.length === 15)) throw new InvalidSerializedError({
		attributes: {
			authorizationList,
			chainId,
			maxPriorityFeePerGas,
			maxFeePerGas,
			gas,
			calls,
			accessList,
			keyAuthorization,
			nonceKey,
			nonce,
			validBefore,
			validAfter,
			feeToken,
			feePayerSignatureOrSender,
			...transactionArray.length > 12 ? { signature } : {}
		},
		serialized,
		type
	});
	let transaction = {
		chainId: Number(chainId),
		type
	};
	if (validate(gas) && gas !== "0x") transaction.gas = BigInt(gas);
	if (validate(nonce)) transaction.nonce = nonce === "0x" ? 0n : BigInt(nonce);
	if (validate(maxFeePerGas) && maxFeePerGas !== "0x") transaction.maxFeePerGas = BigInt(maxFeePerGas);
	if (validate(maxPriorityFeePerGas) && maxPriorityFeePerGas !== "0x") transaction.maxPriorityFeePerGas = BigInt(maxPriorityFeePerGas);
	if (validate(nonceKey)) transaction.nonceKey = nonceKey === "0x" ? 0n : BigInt(nonceKey);
	if (validate(validBefore) && validBefore !== "0x") transaction.validBefore = Number(validBefore);
	if (validate(validAfter) && validAfter !== "0x") transaction.validAfter = Number(validAfter);
	if (validate(feeToken) && feeToken !== "0x") transaction.feeToken = feeToken;
	if (calls && calls !== "0x") transaction.calls = calls.map((callTuple) => {
		const [to, value, data] = callTuple;
		const call = {};
		if (to && to !== "0x") call.to = to;
		if (value && value !== "0x") call.value = BigInt(value);
		if (data && data !== "0x") call.data = data;
		return call;
	});
	if (accessList?.length !== 0 && accessList !== "0x") transaction.accessList = fromTupleList(accessList);
	if (authorizationList?.length !== 0 && authorizationList !== "0x") transaction.authorizationList = fromTupleList$1(authorizationList);
	if (feePayerSignatureOrSender !== "0x" && feePayerSignatureOrSender !== void 0) if (feePayerSignatureOrSender === "0x00" || validate$2(feePayerSignatureOrSender)) {
		transaction.feePayerSignature = null;
		if (validate$2(feePayerSignatureOrSender)) transaction.from = feePayerSignatureOrSender;
	} else transaction.feePayerSignature = fromTuple$2(feePayerSignatureOrSender);
	if (keyAuthorization) transaction.keyAuthorization = fromTuple(keyAuthorization);
	const signatureEnvelope = signature ? deserialize$1(signature) : void 0;
	if (signatureEnvelope) transaction = {
		...transaction,
		signature: signatureEnvelope
	};
	if (!transaction.from && signatureEnvelope) try {
		transaction.from = extractAddress({
			payload: getSignPayload(from(transaction)),
			signature: signatureEnvelope,
			root: true
		});
	} catch {}
	assert(transaction);
	return transaction;
}
/**
* Converts an arbitrary transaction object into a Tempo Transaction Envelope.
*
* Use this to create transaction envelopes with Tempo-specific features like batched calls,
* fee tokens, access keys, and scheduled execution. Attach a signature using the `signature`
* option after signing with {@link ox#TxEnvelopeTempo.(getSignPayload:function)}.
*
* [Tempo Transaction Specification](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction)
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({ // [!code focus]
*   chainId: 1, // [!code focus]
*   calls: [{ // [!code focus]
*     data: '0xdeadbeef', // [!code focus]
*     to: 'tempox0x0000000000000000000000000000000000000000', // [!code focus]
*   }], // [!code focus]
*   maxFeePerGas: Value.fromGwei('10'), // [!code focus]
*   maxPriorityFeePerGas: Value.fromGwei('1'), // [!code focus]
* }) // [!code focus]
* ```
*
* @example
* ### Attaching Signatures
*
* It is possible to attach a `signature` to the transaction envelope.
*
* ```ts twoslash
* // @noErrors
* import { Secp256k1, Value } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({
*   chainId: 1,
*   calls: [{
*     data: '0xdeadbeef',
*     to: 'tempox0x0000000000000000000000000000000000000000',
*   }],
*   maxFeePerGas: Value.fromGwei('10'),
*   maxPriorityFeePerGas: Value.fromGwei('1'),
* })
*
* const signature = Secp256k1.sign({
*   payload: TxEnvelopeTempo.getSignPayload(envelope),
*   privateKey: '0x...',
* })
*
* const envelope_signed = TxEnvelopeTempo.from(envelope, { // [!code focus]
*   signature, // [!code focus]
* }) // [!code focus]
* // @log: {
* // @log:   chainId: 1,
* // @log:   calls: [{ to: '0x0000000000000000000000000000000000000000', value: 1000000000000000000n }],
* // @log:   maxFeePerGas: 10000000000n,
* // @log:   maxPriorityFeePerGas: 1000000000n,
* // @log:   type: 'tempo',
* // @log:   r: 125...n,
* // @log:   s: 642...n,
* // @log:   yParity: 0,
* // @log: }
* ```
*
* @example
* ### From Serialized
*
* It is possible to instantiate a Tempo Transaction Envelope from a {@link ox#TxEnvelopeTempo.Serialized} value.
*
* ```ts twoslash
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from('0x76f84a0182031184773594008477359400809470997970c51812dc3a010c7d01b50e0d17dc79c8880de0b6b3a764000080c0808080')
* // @log: {
* // @log:   chainId: 1,
* // @log:   calls: [{
* // @log:     data: '0xdeadbeef',
* // @log:     to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
* // @log:   }],
* // @log:   maxFeePerGas: 10000000000n,
* // @log:   type: 'tempo',
* // @log: }
* ```
*
* @param envelope - The transaction object to convert.
* @param options - Options.
* @returns A Tempo Transaction Envelope.
*/
function from(envelope, options = {}) {
	const { feePayerSignature, signature } = options;
	const envelope_ = typeof envelope === "string" ? deserialize(envelope) : envelope;
	if (envelope_.from) envelope_.from = resolve(envelope_.from);
	if (envelope_.calls) envelope_.calls = envelope_.calls.map((call) => ({
		...call,
		...call.to ? { to: resolve(call.to) } : {}
	}));
	assert(envelope_);
	return {
		...envelope_,
		...signature ? { signature: from$3(signature) } : {},
		...feePayerSignature ? { feePayerSignature: from$5(feePayerSignature) } : {},
		type: "tempo"
	};
}
/**
* Serializes a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo}.
*
* RLP-encodes the transaction with type prefix `0x76`. For fee sponsorship, use `format: 'feePayer'`
* to serialize with the fee payer magic `0x78` and the sender address.
*
* [RLP Encoding](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#rlp-encoding)
*
* @example
* ```ts twoslash
* // @noErrors
* import { Value } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({
*   chainId: 1,
*   calls: [{
*     data: '0xdeadbeef',
*     to: 'tempox0x0000000000000000000000000000000000000000',
*   }],
*   maxFeePerGas: Value.fromGwei('10'),
* })
*
* const serialized = TxEnvelopeTempo.serialize(envelope) // [!code focus]
* ```
*
* @example
* ### Attaching Signatures
*
* It is possible to attach a `signature` to the serialized Transaction Envelope.
*
* ```ts twoslash
* // @noErrors
* import { Secp256k1, Value } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({
*   chainId: 1,
*   calls: [{
*     data: '0xdeadbeef',
*     to: 'tempox0x0000000000000000000000000000000000000000',
*   }],
*   maxFeePerGas: Value.fromGwei('10'),
* })
*
* const signature = Secp256k1.sign({
*   payload: TxEnvelopeTempo.getSignPayload(envelope),
*   privateKey: '0x...',
* })
*
* const serialized = TxEnvelopeTempo.serialize(envelope, { // [!code focus]
*   signature, // [!code focus]
* }) // [!code focus]
*
* // ... send `serialized` transaction to JSON-RPC `eth_sendRawTransaction`
* ```
*
* @param envelope - The Transaction Envelope to serialize.
* @param options - Options.
* @returns The serialized Transaction Envelope.
*/
function serialize$1(envelope, options = {}) {
	const { accessList, authorizationList, calls, chainId, feeToken, gas, keyAuthorization, nonce, nonceKey, maxFeePerGas, maxPriorityFeePerGas, validBefore, validAfter } = envelope;
	assert(envelope);
	const accessTupleList = toTupleList(accessList);
	const signature = options.signature || envelope.signature;
	const authorizationTupleList = toTupleList$1(authorizationList);
	const callsTupleList = calls.map((call) => [
		call.to ? resolve(call.to) : "0x",
		call.value ? fromNumber(call.value) : "0x",
		call.data ?? "0x"
	]);
	let skipFeeToken = false;
	const feePayerSignatureOrSender = (() => {
		if (options.sender) return options.sender;
		if (options.format === "feePayer" && signature) {
			const sig = from$3(signature);
			if (sig.type === "keychain") return sig.userAddress;
			if (sig.type === "p256" || sig.type === "webAuthn") return fromPublicKey(sig.publicKey);
			if (sig.type === "secp256k1") return recoverAddress({
				payload: getSignPayload(from(envelope)),
				signature: sig.signature
			});
		}
		const feePayerSignature = typeof options.feePayerSignature !== "undefined" ? options.feePayerSignature : envelope.feePayerSignature;
		if (feePayerSignature === null) {
			skipFeeToken = true;
			return "0x00";
		}
		if (!feePayerSignature) return "0x";
		return toTuple$2(feePayerSignature);
	})();
	const serialized = [
		fromNumber(chainId),
		maxPriorityFeePerGas ? fromNumber(maxPriorityFeePerGas) : "0x",
		maxFeePerGas ? fromNumber(maxFeePerGas) : "0x",
		gas ? fromNumber(gas) : "0x",
		callsTupleList,
		accessTupleList,
		nonceKey ? fromNumber(nonceKey) : "0x",
		nonce ? fromNumber(nonce) : "0x",
		typeof validBefore === "number" ? fromNumber(validBefore) : "0x",
		typeof validAfter === "number" ? fromNumber(validAfter) : "0x",
		!skipFeeToken && (typeof feeToken === "bigint" || typeof feeToken === "string") ? toAddress(feeToken) : "0x",
		feePayerSignatureOrSender,
		authorizationTupleList,
		...keyAuthorization ? [toTuple(keyAuthorization)] : [],
		...signature ? [serialize$2(from$3(signature))] : []
	];
	return concat$1(options.format === "feePayer" ? feePayerMagic : serializedType, fromHex$2(serialized));
}
/**
* Encodes a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo} for sender signing.
*
* Returns the raw serialized transaction bytes that are hashed by
* {@link ox#TxEnvelopeTempo.(getSignPayload:function)}. Sender signatures are
* stripped, and fee payer signatures are normalized to the sender pre-sign
* marker.
*
* @example
* ```ts twoslash
* // @noErrors
* import { Hash } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({
*   chainId: 1,
*   calls: [{
*     to: 'tempox0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   }],
*   nonce: 0n,
* })
*
* const encoded = TxEnvelopeTempo.encodeForSigning(envelope) // [!code focus]
* const payload = Hash.keccak256(encoded)
* ```
*
* @param envelope - The transaction envelope to encode for signing.
* @returns The serialized transaction bytes used as the sender signing preimage.
*/
function encodeForSigning(envelope) {
	return serialize$1({
		...envelope,
		signature: void 0,
		...envelope.feePayerSignature !== void 0 ? { feePayerSignature: null } : {}
	});
}
/**
* Returns the payload to sign for a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo}.
*
* Computes the keccak256 hash of {@link ox#TxEnvelopeTempo.(encodeForSigning:function)}.
*
* @example
* ```ts twoslash
* // @noErrors
* import { Secp256k1 } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({
*   chainId: 1,
*   calls: [{
*     to: 'tempox0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   }],
*   nonce: 0n,
* })
*
* const payload = TxEnvelopeTempo.getSignPayload(envelope) // [!code focus]
* const signature = Secp256k1.sign({ payload, privateKey: '0x...' })
* ```
*
* @param envelope - The transaction envelope to get the sign payload for.
* @param options - Options.
* @returns The sign payload.
*/
function getSignPayload(envelope, options = {}) {
	const sigHash = hash(envelope, { presign: true });
	if (options.from) return keccak256$1(concat$1("0x04", sigHash, resolve(options.from)));
	return sigHash;
}
/**
* Hashes a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo}. This is the "transaction hash".
*
* @example
* ```ts twoslash
* // @noErrors
* import { Secp256k1 } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({
*   chainId: 1,
*   calls: [{
*     data: '0xdeadbeef',
*     to: 'tempox0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   }],
*   nonce: 0n,
*   maxFeePerGas: 1000000000n,
*   gas: 21000n,
* })
*
* const signature = Secp256k1.sign({
*   payload: TxEnvelopeTempo.getSignPayload(envelope),
*   privateKey: '0x...'
* })
*
* const envelope_signed = TxEnvelopeTempo.from(envelope, { signature })
*
* const hash = TxEnvelopeTempo.hash(envelope_signed) // [!code focus]
* ```
*
* @param envelope - The Tempo Transaction Envelope to hash.
* @param options - Options.
* @returns The hash of the transaction envelope.
*/
function hash(envelope, options = {}) {
	return keccak256$1(options.presign ? encodeForSigning(envelope) : serialize$1(envelope));
}
/**
* Returns the fee payer payload to sign for a {@link ox#TxEnvelopeTempo.TxEnvelopeTempo}.
*
* Fee sponsorship uses a dual-signature scheme: the sender signs the transaction, then a fee payer
* signs over the transaction with the sender's address to commit to paying fees. The fee payer's
* signature includes the `feeToken` and `sender_address`, using magic byte `0x78` for domain separation.
*
* [Fee Payer Signature](https://docs.tempo.xyz/protocol/transactions/spec-tempo-transaction#fee-payer-signature)
* [Fee Sponsorship Guide](https://docs.tempo.xyz/protocol/transactions#fee-sponsorship)
*
* @example
* ```ts twoslash
* // @noErrors
* import { Secp256k1 } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* const envelope = TxEnvelopeTempo.from({
*   chainId: 1,
*   calls: [{
*     data: '0xdeadbeef',
*     to: 'tempox0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   }],
*   nonce: 0n,
*   maxFeePerGas: 1000000000n,
*   gas: 21000n,
* })
*
* const payload = TxEnvelopeTempo.getFeePayerSignPayload(envelope, {
*   sender: 'tempox0xd8da6bf26964af9d7eed9e03e53415d37aa96045'
* }) // [!code focus]
* // @log: '0x...'
*
* const signature = Secp256k1.sign({ payload, privateKey: '0x...' })
* ```
*
* @param envelope - The transaction envelope to get the fee payer sign payload for.
* @param options - Options.
* @returns The fee payer sign payload.
*/
function getFeePayerSignPayload(envelope, options) {
	const sender = resolve(options.sender);
	return keccak256$1(serialize$1({
		...envelope,
		signature: void 0
	}, {
		sender,
		format: "feePayer"
	}));
}
/**
* Thrown when a transaction's calls list is empty.
*
* @example
* ```ts twoslash
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* TxEnvelopeTempo.assert({
*   calls: [],
*   chainId: 1,
* })
* // @error: TxEnvelopeTempo.CallsEmptyError: Calls list cannot be empty.
* ```
*/
var CallsEmptyError = class extends BaseError {
	constructor() {
		super("Calls list cannot be empty.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TxEnvelopeTempo.CallsEmptyError"
		});
	}
};
/**
* Thrown when validBefore is not greater than validAfter.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
* import { TxEnvelopeTempo } from 'ox/tempo'
*
* TxEnvelopeTempo.assert({
*   calls: [{ to: Address.from('0x0000000000000000000000000000000000000000') }],
*   chainId: 1,
*   validBefore: 100,
*   validAfter: 200,
* })
* // @error: TxEnvelopeTempo.InvalidValidityWindowError: validBefore (100) must be greater than validAfter (200).
* ```
*/
var InvalidValidityWindowError = class extends BaseError {
	constructor({ validBefore, validAfter }) {
		super(`validBefore (${validBefore}) must be greater than validAfter (${validAfter}).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TxEnvelopeTempo.InvalidValidityWindowError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/tempo/Abis.js
var tip20ChannelReserve = [
	{
		name: "CLOSE_GRACE_PERIOD",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "VOUCHER_TYPEHASH",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "open",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "payee"
			},
			{
				type: "address",
				name: "operator"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint96",
				name: "deposit"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "address",
				name: "authorizedSigner"
			}
		],
		outputs: [{
			type: "bytes32",
			name: "channelId"
		}]
	},
	{
		name: "settle",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "tuple",
				name: "descriptor",
				components: [
					{
						type: "address",
						name: "payer"
					},
					{
						type: "address",
						name: "payee"
					},
					{
						type: "address",
						name: "operator"
					},
					{
						type: "address",
						name: "token"
					},
					{
						type: "bytes32",
						name: "salt"
					},
					{
						type: "address",
						name: "authorizedSigner"
					},
					{
						type: "bytes32",
						name: "expiringNonceHash"
					}
				]
			},
			{
				type: "uint96",
				name: "cumulativeAmount"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: []
	},
	{
		name: "topUp",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}, {
			type: "uint96",
			name: "additionalDeposit"
		}],
		outputs: []
	},
	{
		name: "close",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "tuple",
				name: "descriptor",
				components: [
					{
						type: "address",
						name: "payer"
					},
					{
						type: "address",
						name: "payee"
					},
					{
						type: "address",
						name: "operator"
					},
					{
						type: "address",
						name: "token"
					},
					{
						type: "bytes32",
						name: "salt"
					},
					{
						type: "address",
						name: "authorizedSigner"
					},
					{
						type: "bytes32",
						name: "expiringNonceHash"
					}
				]
			},
			{
				type: "uint96",
				name: "cumulativeAmount"
			},
			{
				type: "uint96",
				name: "captureAmount"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: []
	},
	{
		name: "requestClose",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}],
		outputs: []
	},
	{
		name: "withdraw",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}],
		outputs: []
	},
	{
		name: "getChannel",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}],
		outputs: [{
			type: "tuple",
			components: [{
				type: "tuple",
				name: "descriptor",
				components: [
					{
						type: "address",
						name: "payer"
					},
					{
						type: "address",
						name: "payee"
					},
					{
						type: "address",
						name: "operator"
					},
					{
						type: "address",
						name: "token"
					},
					{
						type: "bytes32",
						name: "salt"
					},
					{
						type: "address",
						name: "authorizedSigner"
					},
					{
						type: "bytes32",
						name: "expiringNonceHash"
					}
				]
			}, {
				type: "tuple",
				name: "state",
				components: [
					{
						type: "uint96",
						name: "settled"
					},
					{
						type: "uint96",
						name: "deposit"
					},
					{
						type: "uint32",
						name: "closeRequestedAt"
					}
				]
			}]
		}]
	},
	{
		name: "getChannelState",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "channelId"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "uint96",
					name: "settled"
				},
				{
					type: "uint96",
					name: "deposit"
				},
				{
					type: "uint32",
					name: "closeRequestedAt"
				}
			]
		}]
	},
	{
		name: "getChannelStatesBatch",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32[]",
			name: "channelIds"
		}],
		outputs: [{
			type: "tuple[]",
			components: [
				{
					type: "uint96",
					name: "settled"
				},
				{
					type: "uint96",
					name: "deposit"
				},
				{
					type: "uint32",
					name: "closeRequestedAt"
				}
			]
		}]
	},
	{
		name: "computeChannelId",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "payer"
			},
			{
				type: "address",
				name: "payee"
			},
			{
				type: "address",
				name: "operator"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "address",
				name: "authorizedSigner"
			},
			{
				type: "bytes32",
				name: "expiringNonceHash"
			}
		],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "getVoucherDigest",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "channelId"
		}, {
			type: "uint96",
			name: "cumulativeAmount"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "domainSeparator",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "ChannelOpened",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: true
			},
			{
				type: "address",
				name: "payer",
				indexed: true
			},
			{
				type: "address",
				name: "payee",
				indexed: true
			},
			{
				type: "address",
				name: "operator"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "address",
				name: "authorizedSigner"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "bytes32",
				name: "expiringNonceHash"
			},
			{
				type: "uint96",
				name: "deposit"
			}
		]
	},
	{
		name: "Settled",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: true
			},
			{
				type: "address",
				name: "payer",
				indexed: true
			},
			{
				type: "address",
				name: "payee",
				indexed: true
			},
			{
				type: "uint96",
				name: "cumulativeAmount"
			},
			{
				type: "uint96",
				name: "deltaPaid"
			},
			{
				type: "uint96",
				name: "newSettled"
			}
		]
	},
	{
		name: "TopUp",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: true
			},
			{
				type: "address",
				name: "payer",
				indexed: true
			},
			{
				type: "address",
				name: "payee",
				indexed: true
			},
			{
				type: "uint96",
				name: "additionalDeposit"
			},
			{
				type: "uint96",
				name: "newDeposit"
			}
		]
	},
	{
		name: "CloseRequested",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: true
			},
			{
				type: "address",
				name: "payer",
				indexed: true
			},
			{
				type: "address",
				name: "payee",
				indexed: true
			},
			{
				type: "uint256",
				name: "closeGraceEnd"
			}
		]
	},
	{
		name: "ChannelClosed",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: true
			},
			{
				type: "address",
				name: "payer",
				indexed: true
			},
			{
				type: "address",
				name: "payee",
				indexed: true
			},
			{
				type: "uint96",
				name: "settledToPayee"
			},
			{
				type: "uint96",
				name: "refundedToPayer"
			}
		]
	},
	{
		name: "CloseRequestCancelled",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: true
			},
			{
				type: "address",
				name: "payer",
				indexed: true
			},
			{
				type: "address",
				name: "payee",
				indexed: true
			}
		]
	},
	{
		name: "ChannelAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "ChannelNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "NotPayer",
		type: "error",
		inputs: []
	},
	{
		name: "NotPayeeOrOperator",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPayee",
		type: "error",
		inputs: []
	},
	{
		name: "ZeroDeposit",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceHashNotSet",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	},
	{
		name: "AmountExceedsDeposit",
		type: "error",
		inputs: []
	},
	{
		name: "AmountNotIncreasing",
		type: "error",
		inputs: []
	},
	{
		name: "CaptureAmountInvalid",
		type: "error",
		inputs: []
	},
	{
		name: "CloseNotReady",
		type: "error",
		inputs: []
	},
	{
		name: "DepositOverflow",
		type: "error",
		inputs: []
	}
];
var tip20 = [
	{
		name: "name",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "symbol",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "decimals",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint8" }]
	},
	{
		name: "totalSupply",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "quoteToken",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "nextQuoteToken",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "balanceOf",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "transfer",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "to"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "approve",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "spender"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "allowance",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "owner"
		}, {
			type: "address",
			name: "spender"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "transferFrom",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "from"
			},
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "mint",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "to"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "burn",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "currency",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "supplyCap",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "paused",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bool" }]
	},
	{
		name: "transferPolicyId",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "logoURI",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "setLogoURI",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "string",
			name: "newLogoURI"
		}],
		outputs: []
	},
	{
		name: "burnBlocked",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "from"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "mintWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo"
			}
		],
		outputs: []
	},
	{
		name: "burnWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "amount"
		}, {
			type: "bytes32",
			name: "memo"
		}],
		outputs: []
	},
	{
		name: "transferWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo"
			}
		],
		outputs: []
	},
	{
		name: "transferFromWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "from"
			},
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "changeTransferPolicyId",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "newPolicyId"
		}],
		outputs: []
	},
	{
		name: "setSupplyCap",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "newSupplyCap"
		}],
		outputs: []
	},
	{
		name: "pause",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: []
	},
	{
		name: "unpause",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: []
	},
	{
		name: "setNextQuoteToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "newQuoteToken"
		}],
		outputs: []
	},
	{
		name: "completeQuoteTokenUpdate",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: []
	},
	{
		name: "PAUSE_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "UNPAUSE_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "ISSUER_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "BURN_BLOCKED_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "permit",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "owner"
			},
			{
				type: "address",
				name: "spender"
			},
			{
				type: "uint256",
				name: "value"
			},
			{
				type: "uint256",
				name: "deadline"
			},
			{
				type: "uint8",
				name: "v"
			},
			{
				type: "bytes32",
				name: "r"
			},
			{
				type: "bytes32",
				name: "s"
			}
		],
		outputs: []
	},
	{
		name: "nonces",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "owner"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "DOMAIN_SEPARATOR",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "distributeReward",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "setRewardRecipient",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "recipient"
		}],
		outputs: []
	},
	{
		name: "claimRewards",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "optedInSupply",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "globalRewardPerToken",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "userRewardInfo",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "address",
					name: "rewardRecipient"
				},
				{
					type: "uint256",
					name: "rewardPerToken"
				},
				{
					type: "uint256",
					name: "rewardBalance"
				}
			]
		}]
	},
	{
		name: "getPendingRewards",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "Transfer",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "from",
				indexed: true
			},
			{
				type: "address",
				name: "to",
				indexed: true
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "Approval",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "owner",
				indexed: true
			},
			{
				type: "address",
				name: "spender",
				indexed: true
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "Mint",
		type: "event",
		inputs: [{
			type: "address",
			name: "to",
			indexed: true
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "Burn",
		type: "event",
		inputs: [{
			type: "address",
			name: "from",
			indexed: true
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "BurnBlocked",
		type: "event",
		inputs: [{
			type: "address",
			name: "from",
			indexed: true
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "TransferWithMemo",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "from",
				indexed: true
			},
			{
				type: "address",
				name: "to",
				indexed: true
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo",
				indexed: true
			}
		]
	},
	{
		name: "TransferPolicyUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: true
		}, {
			type: "uint64",
			name: "newPolicyId",
			indexed: true
		}]
	},
	{
		name: "SupplyCapUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: true
		}, {
			type: "uint256",
			name: "newSupplyCap",
			indexed: true
		}]
	},
	{
		name: "PauseStateUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: true
		}, {
			type: "bool",
			name: "isPaused"
		}]
	},
	{
		name: "NextQuoteTokenSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: true
		}, {
			type: "address",
			name: "nextQuoteToken",
			indexed: true
		}]
	},
	{
		name: "QuoteTokenUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: true
		}, {
			type: "address",
			name: "newQuoteToken",
			indexed: true
		}]
	},
	{
		name: "RewardDistributed",
		type: "event",
		inputs: [{
			type: "address",
			name: "funder",
			indexed: true
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "RewardRecipientSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "holder",
			indexed: true
		}, {
			type: "address",
			name: "recipient",
			indexed: true
		}]
	},
	{
		name: "LogoURIUpdated",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: true
		}, {
			type: "string",
			name: "newLogoURI"
		}]
	},
	{
		name: "InsufficientBalance",
		type: "error",
		inputs: [
			{
				type: "uint256",
				name: "available"
			},
			{
				type: "uint256",
				name: "required"
			},
			{
				type: "address",
				name: "token"
			}
		]
	},
	{
		name: "InsufficientAllowance",
		type: "error",
		inputs: []
	},
	{
		name: "SupplyCapExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSupplyCap",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPayload",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyForbids",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidRecipient",
		type: "error",
		inputs: []
	},
	{
		name: "ContractPaused",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidCurrency",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidQuoteToken",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidAmount",
		type: "error",
		inputs: []
	},
	{
		name: "NoOptedInSupply",
		type: "error",
		inputs: []
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "ProtectedAddress",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "Uninitialized",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidTransferPolicyId",
		type: "error",
		inputs: []
	},
	{
		name: "PermitExpired",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	},
	{
		name: "LogoURITooLong",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidLogoURI",
		type: "error",
		inputs: []
	},
	{
		name: "hasRole",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "bytes32",
			name: "role"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "getRoleAdmin",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "role"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "grantRole",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}, {
			type: "address",
			name: "account"
		}],
		outputs: []
	},
	{
		name: "revokeRole",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}, {
			type: "address",
			name: "account"
		}],
		outputs: []
	},
	{
		name: "renounceRole",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}],
		outputs: []
	},
	{
		name: "setRoleAdmin",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}, {
			type: "bytes32",
			name: "adminRole"
		}],
		outputs: []
	},
	{
		name: "RoleMembershipUpdated",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "role",
				indexed: true
			},
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "address",
				name: "sender",
				indexed: true
			},
			{
				type: "bool",
				name: "hasRole"
			}
		]
	},
	{
		name: "RoleAdminUpdated",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "role",
				indexed: true
			},
			{
				type: "bytes32",
				name: "newAdminRole",
				indexed: true
			},
			{
				type: "address",
				name: "sender",
				indexed: true
			}
		]
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	}
];
var validatorConfigV2 = [
	{
		name: "getActiveValidators",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{
			type: "tuple[]",
			name: "validators",
			components: [
				{
					type: "bytes32",
					name: "publicKey"
				},
				{
					type: "address",
					name: "validatorAddress"
				},
				{
					type: "string",
					name: "ingress"
				},
				{
					type: "string",
					name: "egress"
				},
				{
					type: "address",
					name: "feeRecipient"
				},
				{
					type: "uint64",
					name: "index"
				},
				{
					type: "uint64",
					name: "addedAtHeight"
				},
				{
					type: "uint64",
					name: "deactivatedAtHeight"
				}
			]
		}]
	},
	{
		name: "getInitializedAtHeight",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "owner",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "validatorCount",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "validatorByIndex",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "index"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "bytes32",
					name: "publicKey"
				},
				{
					type: "address",
					name: "validatorAddress"
				},
				{
					type: "string",
					name: "ingress"
				},
				{
					type: "string",
					name: "egress"
				},
				{
					type: "address",
					name: "feeRecipient"
				},
				{
					type: "uint64",
					name: "index"
				},
				{
					type: "uint64",
					name: "addedAtHeight"
				},
				{
					type: "uint64",
					name: "deactivatedAtHeight"
				}
			]
		}]
	},
	{
		name: "validatorByAddress",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "validatorAddress"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "bytes32",
					name: "publicKey"
				},
				{
					type: "address",
					name: "validatorAddress"
				},
				{
					type: "string",
					name: "ingress"
				},
				{
					type: "string",
					name: "egress"
				},
				{
					type: "address",
					name: "feeRecipient"
				},
				{
					type: "uint64",
					name: "index"
				},
				{
					type: "uint64",
					name: "addedAtHeight"
				},
				{
					type: "uint64",
					name: "deactivatedAtHeight"
				}
			]
		}]
	},
	{
		name: "validatorByPublicKey",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "publicKey"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "bytes32",
					name: "publicKey"
				},
				{
					type: "address",
					name: "validatorAddress"
				},
				{
					type: "string",
					name: "ingress"
				},
				{
					type: "string",
					name: "egress"
				},
				{
					type: "address",
					name: "feeRecipient"
				},
				{
					type: "uint64",
					name: "index"
				},
				{
					type: "uint64",
					name: "addedAtHeight"
				},
				{
					type: "uint64",
					name: "deactivatedAtHeight"
				}
			]
		}]
	},
	{
		name: "getNextNetworkIdentityRotationEpoch",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "isInitialized",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bool" }]
	},
	{
		name: "addValidator",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "validatorAddress"
			},
			{
				type: "bytes32",
				name: "publicKey"
			},
			{
				type: "string",
				name: "ingress"
			},
			{
				type: "string",
				name: "egress"
			},
			{
				type: "address",
				name: "feeRecipient"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{
			type: "uint64",
			name: "index"
		}]
	},
	{
		name: "deactivateValidator",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "idx"
		}],
		outputs: []
	},
	{
		name: "rotateValidator",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "idx"
			},
			{
				type: "bytes32",
				name: "publicKey"
			},
			{
				type: "string",
				name: "ingress"
			},
			{
				type: "string",
				name: "egress"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: []
	},
	{
		name: "setFeeRecipient",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "idx"
		}, {
			type: "address",
			name: "feeRecipient"
		}],
		outputs: []
	},
	{
		name: "setIpAddresses",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "idx"
			},
			{
				type: "string",
				name: "ingress"
			},
			{
				type: "string",
				name: "egress"
			}
		],
		outputs: []
	},
	{
		name: "transferValidatorOwnership",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "idx"
		}, {
			type: "address",
			name: "newAddress"
		}],
		outputs: []
	},
	{
		name: "transferOwnership",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "newOwner"
		}],
		outputs: []
	},
	{
		name: "setNetworkIdentityRotationEpoch",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "epoch"
		}],
		outputs: []
	},
	{
		name: "migrateValidator",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "idx"
		}],
		outputs: []
	},
	{
		name: "initializeIfMigrated",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: []
	},
	{
		name: "ValidatorAdded",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "index",
				indexed: true
			},
			{
				type: "address",
				name: "validatorAddress",
				indexed: true
			},
			{
				type: "bytes32",
				name: "publicKey"
			},
			{
				type: "string",
				name: "ingress"
			},
			{
				type: "string",
				name: "egress"
			},
			{
				type: "address",
				name: "feeRecipient"
			}
		]
	},
	{
		name: "ValidatorDeactivated",
		type: "event",
		inputs: [{
			type: "uint64",
			name: "index",
			indexed: true
		}, {
			type: "address",
			name: "validatorAddress",
			indexed: true
		}]
	},
	{
		name: "ValidatorRotated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "index",
				indexed: true
			},
			{
				type: "uint64",
				name: "deactivatedIndex",
				indexed: true
			},
			{
				type: "address",
				name: "validatorAddress",
				indexed: true
			},
			{
				type: "bytes32",
				name: "oldPublicKey"
			},
			{
				type: "bytes32",
				name: "newPublicKey"
			},
			{
				type: "string",
				name: "ingress"
			},
			{
				type: "string",
				name: "egress"
			},
			{
				type: "address",
				name: "caller"
			}
		]
	},
	{
		name: "FeeRecipientUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "index",
				indexed: true
			},
			{
				type: "address",
				name: "feeRecipient"
			},
			{
				type: "address",
				name: "caller"
			}
		]
	},
	{
		name: "IpAddressesUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "index",
				indexed: true
			},
			{
				type: "string",
				name: "ingress"
			},
			{
				type: "string",
				name: "egress"
			},
			{
				type: "address",
				name: "caller"
			}
		]
	},
	{
		name: "ValidatorOwnershipTransferred",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "index",
				indexed: true
			},
			{
				type: "address",
				name: "oldAddress",
				indexed: true
			},
			{
				type: "address",
				name: "newAddress",
				indexed: true
			},
			{
				type: "address",
				name: "caller"
			}
		]
	},
	{
		name: "OwnershipTransferred",
		type: "event",
		inputs: [{
			type: "address",
			name: "oldOwner",
			indexed: true
		}, {
			type: "address",
			name: "newOwner",
			indexed: true
		}]
	},
	{
		name: "ValidatorMigrated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "index",
				indexed: true
			},
			{
				type: "address",
				name: "validatorAddress",
				indexed: true
			},
			{
				type: "bytes32",
				name: "publicKey"
			}
		]
	},
	{
		name: "NetworkIdentityRotationEpochSet",
		type: "event",
		inputs: [{
			type: "uint64",
			name: "previousEpoch",
			indexed: true
		}, {
			type: "uint64",
			name: "nextEpoch",
			indexed: true
		}]
	},
	{
		name: "Initialized",
		type: "event",
		inputs: [{
			type: "uint64",
			name: "height"
		}]
	},
	{
		name: "SkippedValidatorMigration",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "index",
				indexed: true
			},
			{
				type: "address",
				name: "validatorAddress",
				indexed: true
			},
			{
				type: "bytes32",
				name: "publicKey"
			}
		]
	},
	{
		name: "AlreadyInitialized",
		type: "error",
		inputs: []
	},
	{
		name: "IngressAlreadyExists",
		type: "error",
		inputs: [{
			type: "string",
			name: "ingress"
		}]
	},
	{
		name: "EmptyV1ValidatorSet",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidMigrationIndex",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidOwner",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPublicKey",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignatureFormat",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidValidatorAddress",
		type: "error",
		inputs: []
	},
	{
		name: "MigrationNotComplete",
		type: "error",
		inputs: []
	},
	{
		name: "NotInitialized",
		type: "error",
		inputs: []
	},
	{
		name: "NotIp",
		type: "error",
		inputs: [{
			type: "string",
			name: "input"
		}, {
			type: "string",
			name: "backtrace"
		}]
	},
	{
		name: "NotIpPort",
		type: "error",
		inputs: [{
			type: "string",
			name: "input"
		}, {
			type: "string",
			name: "backtrace"
		}]
	},
	{
		name: "PublicKeyAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "AddressAlreadyHasValidator",
		type: "error",
		inputs: []
	},
	{
		name: "ValidatorAlreadyDeactivated",
		type: "error",
		inputs: []
	},
	{
		name: "ValidatorNotFound",
		type: "error",
		inputs: []
	}
];
var signatureVerifier$1 = [
	{
		name: "recover",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "hash"
		}, {
			type: "bytes",
			name: "signature"
		}],
		outputs: [{
			type: "address",
			name: "signer"
		}]
	},
	{
		name: "verify",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "signer"
			},
			{
				type: "bytes32",
				name: "hash"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "verifyKeychain",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "bytes32",
				name: "hash"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "verifyKeychainAdmin",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "bytes32",
				name: "hash"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "InvalidFormat",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	}
];
var stablecoinDex = [
	{
		name: "createPair",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "base"
		}],
		outputs: [{
			type: "bytes32",
			name: "key"
		}]
	},
	{
		name: "place",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			}
		],
		outputs: [{
			type: "uint128",
			name: "orderId"
		}]
	},
	{
		name: "placeFlip",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "int16",
				name: "flipTick"
			}
		],
		outputs: [{
			type: "uint128",
			name: "orderId"
		}]
	},
	{
		name: "cancel",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint128",
			name: "orderId"
		}],
		outputs: []
	},
	{
		name: "cancelStaleOrder",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint128",
			name: "orderId"
		}],
		outputs: []
	},
	{
		name: "swapExactAmountIn",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountIn"
			},
			{
				type: "uint128",
				name: "minAmountOut"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountOut"
		}]
	},
	{
		name: "swapExactAmountOut",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountOut"
			},
			{
				type: "uint128",
				name: "maxAmountIn"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountIn"
		}]
	},
	{
		name: "quoteSwapExactAmountIn",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountIn"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountOut"
		}]
	},
	{
		name: "quoteSwapExactAmountOut",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountOut"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountIn"
		}]
	},
	{
		name: "balanceOf",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "user"
		}, {
			type: "address",
			name: "token"
		}],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "withdraw",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "token"
		}, {
			type: "uint128",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "getOrder",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint128",
			name: "orderId"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "uint128",
					name: "orderId"
				},
				{
					type: "address",
					name: "maker"
				},
				{
					type: "bytes32",
					name: "bookKey"
				},
				{
					type: "bool",
					name: "isBid"
				},
				{
					type: "int16",
					name: "tick"
				},
				{
					type: "uint128",
					name: "amount"
				},
				{
					type: "uint128",
					name: "remaining"
				},
				{
					type: "uint128",
					name: "prev"
				},
				{
					type: "uint128",
					name: "next"
				},
				{
					type: "bool",
					name: "isFlip"
				},
				{
					type: "int16",
					name: "flipTick"
				}
			]
		}]
	},
	{
		name: "getTickLevel",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "base"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "bool",
				name: "isBid"
			}
		],
		outputs: [
			{
				type: "uint128",
				name: "head"
			},
			{
				type: "uint128",
				name: "tail"
			},
			{
				type: "uint128",
				name: "totalLiquidity"
			}
		]
	},
	{
		name: "pairKey",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "tokenA"
		}, {
			type: "address",
			name: "tokenB"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "nextOrderId",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "books",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "pairKey"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "address",
					name: "base"
				},
				{
					type: "address",
					name: "quote"
				},
				{
					type: "int16",
					name: "bestBidTick"
				},
				{
					type: "int16",
					name: "bestAskTick"
				}
			]
		}]
	},
	{
		name: "MIN_TICK",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "int16" }]
	},
	{
		name: "MAX_TICK",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "int16" }]
	},
	{
		name: "TICK_SPACING",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "int16" }]
	},
	{
		name: "PRICE_SCALE",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint32" }]
	},
	{
		name: "MIN_ORDER_AMOUNT",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "MIN_PRICE",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint32" }]
	},
	{
		name: "MAX_PRICE",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint32" }]
	},
	{
		name: "tickToPrice",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "int16",
			name: "tick"
		}],
		outputs: [{
			type: "uint32",
			name: "price"
		}]
	},
	{
		name: "priceToTick",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "uint32",
			name: "price"
		}],
		outputs: [{
			type: "int16",
			name: "tick"
		}]
	},
	{
		name: "PairCreated",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "key",
				indexed: true
			},
			{
				type: "address",
				name: "base",
				indexed: true
			},
			{
				type: "address",
				name: "quote",
				indexed: true
			}
		]
	},
	{
		name: "OrderPlaced",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: true
			},
			{
				type: "address",
				name: "maker",
				indexed: true
			},
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "bool",
				name: "isFlipOrder"
			},
			{
				type: "int16",
				name: "flipTick"
			}
		]
	},
	{
		name: "OrderFilled",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: true
			},
			{
				type: "address",
				name: "maker",
				indexed: true
			},
			{
				type: "address",
				name: "taker",
				indexed: true
			},
			{
				type: "uint128",
				name: "amountFilled"
			},
			{
				type: "bool",
				name: "partialFill"
			}
		]
	},
	{
		name: "OrderFlipped",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: true
			},
			{
				type: "address",
				name: "maker",
				indexed: true
			},
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "int16",
				name: "flipTick"
			}
		]
	},
	{
		name: "FlipFailed",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: true
			},
			{
				type: "address",
				name: "maker",
				indexed: true
			},
			{
				type: "bytes4",
				name: "reason"
			}
		]
	},
	{
		name: "OrderCancelled",
		type: "event",
		inputs: [{
			type: "uint128",
			name: "orderId",
			indexed: true
		}]
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "PairDoesNotExist",
		type: "error",
		inputs: []
	},
	{
		name: "PairAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "OrderDoesNotExist",
		type: "error",
		inputs: []
	},
	{
		name: "IdenticalTokens",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "TickOutOfBounds",
		type: "error",
		inputs: [{
			type: "int16",
			name: "tick"
		}]
	},
	{
		name: "InvalidTick",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidFlipTick",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientBalance",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientLiquidity",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientOutput",
		type: "error",
		inputs: []
	},
	{
		name: "MaxInputExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "BelowMinimumOrderSize",
		type: "error",
		inputs: [{
			type: "uint128",
			name: "amount"
		}]
	},
	{
		name: "InvalidBaseToken",
		type: "error",
		inputs: []
	},
	{
		name: "OrderNotStale",
		type: "error",
		inputs: []
	}
];
var addressRegistry = [
	{
		name: "registerVirtualMaster",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "salt"
		}],
		outputs: [{
			type: "bytes4",
			name: "masterId"
		}]
	},
	{
		name: "getMaster",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes4",
			name: "masterId"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "resolveRecipient",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "to"
		}],
		outputs: [{
			type: "address",
			name: "effectiveRecipient"
		}]
	},
	{
		name: "resolveVirtualAddress",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "virtualAddr"
		}],
		outputs: [{
			type: "address",
			name: "master"
		}]
	},
	{
		name: "isVirtualAddress",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "addr"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "decodeVirtualAddress",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "addr"
		}],
		outputs: [
			{
				type: "bool",
				name: "isVirtual"
			},
			{
				type: "bytes4",
				name: "masterId"
			},
			{
				type: "bytes6",
				name: "userTag"
			}
		]
	},
	{
		name: "isImplicitlyApproved",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "addr"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "MasterRegistered",
		type: "event",
		inputs: [{
			type: "bytes4",
			name: "masterId",
			indexed: true
		}, {
			type: "address",
			name: "masterAddress",
			indexed: true
		}]
	},
	{
		name: "MasterIdCollision",
		type: "error",
		inputs: [{
			type: "address",
			name: "master"
		}]
	},
	{
		name: "InvalidMasterAddress",
		type: "error",
		inputs: []
	},
	{
		name: "ProofOfWorkFailed",
		type: "error",
		inputs: []
	},
	{
		name: "VirtualAddressUnregistered",
		type: "error",
		inputs: []
	}
];
var feeManager = [
	{
		name: "userTokens",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "validatorTokens",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "validator"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "setUserToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "token"
		}],
		outputs: []
	},
	{
		name: "setValidatorToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "token"
		}],
		outputs: []
	},
	{
		name: "distributeFees",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "validator"
		}, {
			type: "address",
			name: "token"
		}],
		outputs: []
	},
	{
		name: "collectedFees",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "validator"
		}, {
			type: "address",
			name: "token"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "UserTokenSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "user",
			indexed: true
		}, {
			type: "address",
			name: "token",
			indexed: true
		}]
	},
	{
		name: "ValidatorTokenSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "validator",
			indexed: true
		}, {
			type: "address",
			name: "token",
			indexed: true
		}]
	},
	{
		name: "FeesDistributed",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "validator",
				indexed: true
			},
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientFeeTokenBalance",
		type: "error",
		inputs: []
	},
	{
		name: "CannotChangeWithinBlock",
		type: "error",
		inputs: []
	}
];
var feeAmm = [
	{
		name: "M",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "N",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "SCALE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "MIN_LIQUIDITY",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "getPoolId",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "userToken"
		}, {
			type: "address",
			name: "validatorToken"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "getPool",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "userToken"
		}, {
			type: "address",
			name: "validatorToken"
		}],
		outputs: [{
			type: "tuple",
			components: [{
				type: "uint128",
				name: "reserveUserToken"
			}, {
				type: "uint128",
				name: "reserveValidatorToken"
			}]
		}]
	},
	{
		name: "pools",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "poolId"
		}],
		outputs: [{
			type: "tuple",
			components: [{
				type: "uint128",
				name: "reserveUserToken"
			}, {
				type: "uint128",
				name: "reserveValidatorToken"
			}]
		}]
	},
	{
		name: "mint",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "userToken"
			},
			{
				type: "address",
				name: "validatorToken"
			},
			{
				type: "uint256",
				name: "amountValidatorToken"
			},
			{
				type: "address",
				name: "to"
			}
		],
		outputs: [{
			type: "uint256",
			name: "liquidity"
		}]
	},
	{
		name: "burn",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "userToken"
			},
			{
				type: "address",
				name: "validatorToken"
			},
			{
				type: "uint256",
				name: "liquidity"
			},
			{
				type: "address",
				name: "to"
			}
		],
		outputs: [{
			type: "uint256",
			name: "amountUserToken"
		}, {
			type: "uint256",
			name: "amountValidatorToken"
		}]
	},
	{
		name: "totalSupply",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "poolId"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "liquidityBalances",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "poolId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "rebalanceSwap",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "userToken"
			},
			{
				type: "address",
				name: "validatorToken"
			},
			{
				type: "uint256",
				name: "amountOut"
			},
			{
				type: "address",
				name: "to"
			}
		],
		outputs: [{
			type: "uint256",
			name: "amountIn"
		}]
	},
	{
		name: "Mint",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "sender"
			},
			{
				type: "address",
				name: "to",
				indexed: true
			},
			{
				type: "address",
				name: "userToken",
				indexed: true
			},
			{
				type: "address",
				name: "validatorToken",
				indexed: true
			},
			{
				type: "uint256",
				name: "amountValidatorToken"
			},
			{
				type: "uint256",
				name: "liquidity"
			}
		]
	},
	{
		name: "Burn",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "sender",
				indexed: true
			},
			{
				type: "address",
				name: "userToken",
				indexed: true
			},
			{
				type: "address",
				name: "validatorToken",
				indexed: true
			},
			{
				type: "uint256",
				name: "amountUserToken"
			},
			{
				type: "uint256",
				name: "amountValidatorToken"
			},
			{
				type: "uint256",
				name: "liquidity"
			},
			{
				type: "address",
				name: "to"
			}
		]
	},
	{
		name: "RebalanceSwap",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "userToken",
				indexed: true
			},
			{
				type: "address",
				name: "validatorToken",
				indexed: true
			},
			{
				type: "address",
				name: "swapper",
				indexed: true
			},
			{
				type: "uint256",
				name: "amountIn"
			},
			{
				type: "uint256",
				name: "amountOut"
			}
		]
	},
	{
		name: "IdenticalAddresses",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientLiquidity",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientReserves",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidAmount",
		type: "error",
		inputs: []
	},
	{
		name: "DivisionByZero",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSwapCalculation",
		type: "error",
		inputs: []
	}
];
var receivePolicyGuard = [
	{
		name: "balanceOf",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes",
			name: "receipt"
		}],
		outputs: [{
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "claim",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "to"
		}, {
			type: "bytes",
			name: "receipt"
		}],
		outputs: []
	},
	{
		name: "burnBlockedReceipt",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes",
			name: "receipt"
		}],
		outputs: []
	},
	{
		name: "TransferBlocked",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "address",
				name: "receiver",
				indexed: true
			},
			{
				type: "uint64",
				name: "blockedNonce",
				indexed: true
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "uint8",
				name: "receiptVersion"
			},
			{
				type: "bytes",
				name: "receipt"
			}
		]
	},
	{
		name: "ReceiptClaimed",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "address",
				name: "receiver",
				indexed: true
			},
			{
				type: "uint64",
				name: "blockedNonce",
				indexed: true
			},
			{
				type: "uint64",
				name: "blockedAt"
			},
			{
				type: "uint8",
				name: "receiptVersion"
			},
			{
				type: "address",
				name: "originator"
			},
			{
				type: "address",
				name: "recipient"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			},
			{
				type: "address",
				name: "caller"
			},
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "ReceiptBurned",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "address",
				name: "receiver",
				indexed: true
			},
			{
				type: "uint64",
				name: "blockedNonce",
				indexed: true
			},
			{
				type: "uint64",
				name: "blockedAt"
			},
			{
				type: "uint8",
				name: "receiptVersion"
			},
			{
				type: "address",
				name: "originator"
			},
			{
				type: "address",
				name: "recipient"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			},
			{
				type: "address",
				name: "caller"
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "InvalidReceipt",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidClaimAddress",
		type: "error",
		inputs: []
	},
	{
		name: "UnauthorizedClaimer",
		type: "error",
		inputs: []
	},
	{
		name: "AddressReserved",
		type: "error",
		inputs: []
	}
];
var accountKeychain$1 = [
	{
		name: "authorizeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "uint64",
				name: "expiry"
			},
			{
				type: "bool",
				name: "enforceLimits"
			},
			{
				type: "tuple[]",
				name: "limits",
				components: [{
					type: "address",
					name: "token"
				}, {
					type: "uint256",
					name: "amount"
				}]
			}
		],
		outputs: []
	},
	{
		name: "authorizeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "tuple",
				name: "config",
				components: [
					{
						type: "uint64",
						name: "expiry"
					},
					{
						type: "bool",
						name: "enforceLimits"
					},
					{
						type: "tuple[]",
						name: "limits",
						components: [
							{
								type: "address",
								name: "token"
							},
							{
								type: "uint256",
								name: "amount"
							},
							{
								type: "uint64",
								name: "period"
							}
						]
					},
					{
						type: "bool",
						name: "allowAnyCalls"
					},
					{
						type: "tuple[]",
						name: "allowedCalls",
						components: [{
							type: "address",
							name: "target"
						}, {
							type: "tuple[]",
							name: "selectorRules",
							components: [{
								type: "bytes4",
								name: "selector"
							}, {
								type: "address[]",
								name: "recipients"
							}]
						}]
					}
				]
			}
		],
		outputs: []
	},
	{
		name: "authorizeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "tuple",
				name: "config",
				components: [
					{
						type: "uint64",
						name: "expiry"
					},
					{
						type: "bool",
						name: "enforceLimits"
					},
					{
						type: "tuple[]",
						name: "limits",
						components: [
							{
								type: "address",
								name: "token"
							},
							{
								type: "uint256",
								name: "amount"
							},
							{
								type: "uint64",
								name: "period"
							}
						]
					},
					{
						type: "bool",
						name: "allowAnyCalls"
					},
					{
						type: "tuple[]",
						name: "allowedCalls",
						components: [{
							type: "address",
							name: "target"
						}, {
							type: "tuple[]",
							name: "selectorRules",
							components: [{
								type: "bytes4",
								name: "selector"
							}, {
								type: "address[]",
								name: "recipients"
							}]
						}]
					}
				]
			},
			{
				type: "bytes32",
				name: "witness"
			}
		],
		outputs: []
	},
	{
		name: "authorizeAdminKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "bytes32",
				name: "witness"
			}
		],
		outputs: []
	},
	{
		name: "burnKeyAuthorizationWitness",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "witness"
		}],
		outputs: []
	},
	{
		name: "revokeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "keyId"
		}],
		outputs: []
	},
	{
		name: "updateSpendingLimit",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint256",
				name: "newLimit"
			}
		],
		outputs: []
	},
	{
		name: "setAllowedCalls",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "keyId"
		}, {
			type: "tuple[]",
			name: "scopes",
			components: [{
				type: "address",
				name: "target"
			}, {
				type: "tuple[]",
				name: "selectorRules",
				components: [{
					type: "bytes4",
					name: "selector"
				}, {
					type: "address[]",
					name: "recipients"
				}]
			}]
		}],
		outputs: []
	},
	{
		name: "removeAllowedCalls",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "keyId"
		}, {
			type: "address",
			name: "target"
		}],
		outputs: []
	},
	{
		name: "getKey",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "address",
			name: "keyId"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "uint8",
					name: "signatureType"
				},
				{
					type: "address",
					name: "keyId"
				},
				{
					type: "uint64",
					name: "expiry"
				},
				{
					type: "bool",
					name: "enforceLimits"
				},
				{
					type: "bool",
					name: "isRevoked"
				}
			]
		}]
	},
	{
		name: "getRemainingLimit",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "address",
				name: "token"
			}
		],
		outputs: [{
			type: "uint256",
			name: "remaining"
		}]
	},
	{
		name: "getRemainingLimitWithPeriod",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "address",
				name: "token"
			}
		],
		outputs: [{
			type: "uint256",
			name: "remaining"
		}, {
			type: "uint64",
			name: "periodEnd"
		}]
	},
	{
		name: "getAllowedCalls",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "address",
			name: "keyId"
		}],
		outputs: [{
			type: "bool",
			name: "isScoped"
		}, {
			type: "tuple[]",
			name: "scopes",
			components: [{
				type: "address",
				name: "target"
			}, {
				type: "tuple[]",
				name: "selectorRules",
				components: [{
					type: "bytes4",
					name: "selector"
				}, {
					type: "address[]",
					name: "recipients"
				}]
			}]
		}]
	},
	{
		name: "isKeyAuthorizationWitnessBurned",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "bytes32",
			name: "witness"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAdminKey",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "address",
			name: "keyId"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "getTransactionKey",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "KeyAuthorized",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "address",
				name: "publicKey",
				indexed: true
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "uint64",
				name: "expiry"
			}
		]
	},
	{
		name: "AdminKeyAuthorized",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: true
		}, {
			type: "address",
			name: "publicKey",
			indexed: true
		}]
	},
	{
		name: "KeyRevoked",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: true
		}, {
			type: "address",
			name: "publicKey",
			indexed: true
		}]
	},
	{
		name: "SpendingLimitUpdated",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "address",
				name: "publicKey",
				indexed: true
			},
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "uint256",
				name: "newLimit"
			}
		]
	},
	{
		name: "AccessKeySpend",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "address",
				name: "publicKey",
				indexed: true
			},
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "uint256",
				name: "remainingLimit"
			}
		]
	},
	{
		name: "KeyAuthorizationWitness",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: true
		}, {
			type: "bytes32",
			name: "witness",
			indexed: true
		}]
	},
	{
		name: "KeyAuthorizationWitnessBurned",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: true
		}, {
			type: "bytes32",
			name: "witness",
			indexed: true
		}]
	},
	{
		name: "UnauthorizedCaller",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "KeyNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "KeyExpired",
		type: "error",
		inputs: []
	},
	{
		name: "SpendingLimitExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSpendingLimit",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignatureType",
		type: "error",
		inputs: []
	},
	{
		name: "ZeroPublicKey",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiryInPast",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAlreadyRevoked",
		type: "error",
		inputs: []
	},
	{
		name: "SignatureTypeMismatch",
		type: "error",
		inputs: [{
			type: "uint8",
			name: "expected"
		}, {
			type: "uint8",
			name: "actual"
		}]
	},
	{
		name: "CallNotAllowed",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidCallScope",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidKeyId",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidKeyAuthorizationWitness",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAuthorizationWitnessAlreadyBurned",
		type: "error",
		inputs: []
	},
	{
		name: "LegacyAuthorizeKeySelectorChanged",
		type: "error",
		inputs: [{
			type: "bytes4",
			name: "newSelector"
		}]
	}
];
var nonce = [
	{
		name: "getNonce",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "uint256",
			name: "nonceKey"
		}],
		outputs: [{
			type: "uint64",
			name: "nonce"
		}]
	},
	{
		name: "NonceIncremented",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "uint256",
				name: "nonceKey",
				indexed: true
			},
			{
				type: "uint64",
				name: "newNonce"
			}
		]
	},
	{
		name: "ProtocolNonceNotSupported",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidNonceKey",
		type: "error",
		inputs: []
	},
	{
		name: "NonceOverflow",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceReplay",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceSetFull",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidExpiringNonceExpiry",
		type: "error",
		inputs: []
	}
];
var tip20Factory = [
	{
		name: "createToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "string",
				name: "name"
			},
			{
				type: "string",
				name: "symbol"
			},
			{
				type: "string",
				name: "currency"
			},
			{
				type: "address",
				name: "quoteToken"
			},
			{
				type: "address",
				name: "admin"
			},
			{
				type: "bytes32",
				name: "salt"
			}
		],
		outputs: [{ type: "address" }]
	},
	{
		name: "createToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "string",
				name: "name"
			},
			{
				type: "string",
				name: "symbol"
			},
			{
				type: "string",
				name: "currency"
			},
			{
				type: "address",
				name: "quoteToken"
			},
			{
				type: "address",
				name: "admin"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "string",
				name: "logoURI"
			}
		],
		outputs: [{ type: "address" }]
	},
	{
		name: "isTIP20",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "token"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "getTokenAddress",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "sender"
		}, {
			type: "bytes32",
			name: "salt"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "TokenCreated",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "token",
				indexed: true
			},
			{
				type: "string",
				name: "name"
			},
			{
				type: "string",
				name: "symbol"
			},
			{
				type: "string",
				name: "currency"
			},
			{
				type: "address",
				name: "quoteToken"
			},
			{
				type: "address",
				name: "admin"
			},
			{
				type: "bytes32",
				name: "salt"
			}
		]
	},
	{
		name: "AddressReserved",
		type: "error",
		inputs: []
	},
	{
		name: "AddressNotReserved",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidQuoteToken",
		type: "error",
		inputs: []
	},
	{
		name: "TokenAlreadyExists",
		type: "error",
		inputs: [{
			type: "address",
			name: "token"
		}]
	}
];
var tip403Registry = [
	{
		name: "policyIdCounter",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "policyExists",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "policyData",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}],
		outputs: [{
			type: "uint8",
			name: "policyType"
		}, {
			type: "address",
			name: "admin"
		}]
	},
	{
		name: "isAuthorized",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAuthorizedSender",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAuthorizedRecipient",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAuthorizedMintRecipient",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "compoundPolicyData",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}],
		outputs: [
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "recipientPolicyId"
			},
			{
				type: "uint64",
				name: "mintRecipientPolicyId"
			}
		]
	},
	{
		name: "receivePolicy",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [
			{
				type: "bool",
				name: "hasReceivePolicy"
			},
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint8",
				name: "senderPolicyType"
			},
			{
				type: "uint64",
				name: "tokenFilterId"
			},
			{
				type: "uint8",
				name: "tokenFilterType"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			}
		]
	},
	{
		name: "validateReceivePolicy",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "token"
			},
			{
				type: "address",
				name: "sender"
			},
			{
				type: "address",
				name: "receiver"
			}
		],
		outputs: [{
			type: "bool",
			name: "authorized"
		}, {
			type: "uint8",
			name: "blockedReason"
		}]
	},
	{
		name: "createPolicy",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "admin"
		}, {
			type: "uint8",
			name: "policyType"
		}],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "createPolicyWithAccounts",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "admin"
			},
			{
				type: "uint8",
				name: "policyType"
			},
			{
				type: "address[]",
				name: "accounts"
			}
		],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "setPolicyAdmin",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "admin"
		}],
		outputs: []
	},
	{
		name: "modifyPolicyWhitelist",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "policyId"
			},
			{
				type: "address",
				name: "account"
			},
			{
				type: "bool",
				name: "allowed"
			}
		],
		outputs: []
	},
	{
		name: "modifyPolicyBlacklist",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "policyId"
			},
			{
				type: "address",
				name: "account"
			},
			{
				type: "bool",
				name: "restricted"
			}
		],
		outputs: []
	},
	{
		name: "createCompoundPolicy",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "recipientPolicyId"
			},
			{
				type: "uint64",
				name: "mintRecipientPolicyId"
			}
		],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "setReceivePolicy",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "tokenFilterId"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			}
		],
		outputs: []
	},
	{
		name: "PolicyAdminUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: true
			},
			{
				type: "address",
				name: "updater",
				indexed: true
			},
			{
				type: "address",
				name: "admin",
				indexed: true
			}
		]
	},
	{
		name: "PolicyCreated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: true
			},
			{
				type: "address",
				name: "updater",
				indexed: true
			},
			{
				type: "uint8",
				name: "policyType"
			}
		]
	},
	{
		name: "WhitelistUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: true
			},
			{
				type: "address",
				name: "updater",
				indexed: true
			},
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "bool",
				name: "allowed"
			}
		]
	},
	{
		name: "BlacklistUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: true
			},
			{
				type: "address",
				name: "updater",
				indexed: true
			},
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "bool",
				name: "restricted"
			}
		]
	},
	{
		name: "CompoundPolicyCreated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: true
			},
			{
				type: "address",
				name: "creator",
				indexed: true
			},
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "recipientPolicyId"
			},
			{
				type: "uint64",
				name: "mintRecipientPolicyId"
			}
		]
	},
	{
		name: "ReceivePolicyUpdated",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: true
			},
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "tokenFilterId"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			}
		]
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyNotSimple",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "IncompatiblePolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "VirtualAddressNotAllowed",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidReceivePolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidRecoveryAuthority",
		type: "error",
		inputs: []
	}
];
var validatorConfig = [
	{
		name: "getValidators",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{
			type: "tuple[]",
			name: "validators",
			components: [
				{
					type: "bytes32",
					name: "publicKey"
				},
				{
					type: "bool",
					name: "active"
				},
				{
					type: "uint64",
					name: "index"
				},
				{
					type: "address",
					name: "validatorAddress"
				},
				{
					type: "string",
					name: "inboundAddress"
				},
				{
					type: "string",
					name: "outboundAddress"
				}
			]
		}]
	},
	{
		name: "addValidator",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "newValidatorAddress"
			},
			{
				type: "bytes32",
				name: "publicKey"
			},
			{
				type: "bool",
				name: "active"
			},
			{
				type: "string",
				name: "inboundAddress"
			},
			{
				type: "string",
				name: "outboundAddress"
			}
		],
		outputs: []
	},
	{
		name: "updateValidator",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "newValidatorAddress"
			},
			{
				type: "bytes32",
				name: "publicKey"
			},
			{
				type: "string",
				name: "inboundAddress"
			},
			{
				type: "string",
				name: "outboundAddress"
			}
		],
		outputs: []
	},
	{
		name: "changeValidatorStatus",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "validator"
		}, {
			type: "bool",
			name: "active"
		}],
		outputs: []
	},
	{
		name: "changeValidatorStatusByIndex",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "index"
		}, {
			type: "bool",
			name: "active"
		}],
		outputs: []
	},
	{
		name: "owner",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "changeOwner",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "newOwner"
		}],
		outputs: []
	},
	{
		name: "getNextFullDkgCeremony",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "setNextFullDkgCeremony",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "epoch"
		}],
		outputs: []
	},
	{
		name: "validatorsArray",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint256",
			name: "index"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "validators",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "validator"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "bytes32",
					name: "publicKey"
				},
				{
					type: "bool",
					name: "active"
				},
				{
					type: "uint64",
					name: "index"
				},
				{
					type: "address",
					name: "validatorAddress"
				},
				{
					type: "string",
					name: "inboundAddress"
				},
				{
					type: "string",
					name: "outboundAddress"
				}
			]
		}]
	},
	{
		name: "validatorCount",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "ValidatorAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "ValidatorNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPublicKey",
		type: "error",
		inputs: []
	},
	{
		name: "NotHostPort",
		type: "error",
		inputs: [
			{
				type: "string",
				name: "field"
			},
			{
				type: "string",
				name: "input"
			},
			{
				type: "string",
				name: "backtrace"
			}
		]
	},
	{
		name: "NotIpPort",
		type: "error",
		inputs: [
			{
				type: "string",
				name: "field"
			},
			{
				type: "string",
				name: "input"
			},
			{
				type: "string",
				name: "backtrace"
			}
		]
	}
];
[
	...tip20ChannelReserve,
	...tip20,
	...validatorConfigV2,
	...signatureVerifier$1,
	...stablecoinDex,
	...addressRegistry,
	...feeManager,
	...feeAmm,
	...receivePolicyGuard,
	...accountKeychain$1,
	...nonce,
	...tip20Factory,
	...tip403Registry,
	...validatorConfig
];
//#endregion
//#region node_modules/viem/_esm/tempo/Transaction.js
function getType$1(transaction) {
	const account = transaction.account;
	if (account?.keyType && account.keyType !== "secp256k1" || account?.source === "accessKey" || typeof transaction.calls !== "undefined" || typeof transaction.feePayer !== "undefined" || typeof transaction.feeToken !== "undefined" || typeof transaction.keyAuthorization !== "undefined" || typeof transaction.nonceKey !== "undefined" || typeof transaction.signature !== "undefined" || typeof transaction.validBefore !== "undefined" || typeof transaction.validAfter !== "undefined") return "tempo";
	if (transaction.type) return transaction.type;
	return getTransactionType(transaction);
}
function isTempo(transaction) {
	try {
		return getType$1(transaction) === "tempo";
	} catch {
		return false;
	}
}
async function serialize(transaction, signature) {
	if (!isTempo(transaction)) {
		if (signature && "type" in signature && signature.type !== "secp256k1") throw new Error("Unsupported signature type. Expected `secp256k1` but got `" + signature.type + "`.");
		if (signature && "type" in signature) {
			const { r, s, yParity } = signature?.signature;
			return serializeTransaction(transaction, {
				r: fromNumber(r, { size: 32 }),
				s: fromNumber(s, { size: 32 }),
				yParity
			});
		}
		return serializeTransaction(transaction, signature);
	}
	if (getType$1(transaction) === "tempo") return serializeTempo(transaction, signature);
	throw new Error("Unsupported transaction type");
}
/** @internal */
async function serializeTempo(transaction, sig) {
	const signature = (() => {
		if (transaction.signature) return transaction.signature;
		if (sig && "type" in sig) return sig;
		if (sig) return from$3({
			r: BigInt(sig.r),
			s: BigInt(sig.s),
			yParity: Number(sig.yParity)
		});
	})();
	const { chainId, feePayer, nonce, ...rest } = transaction;
	const feePayerSignature = (() => {
		const feePayerSignature = transaction.feePayerSignature;
		if (feePayerSignature) return {
			r: BigInt(feePayerSignature.r),
			s: BigInt(feePayerSignature.s),
			yParity: Number(feePayerSignature.yParity)
		};
		if (feePayerSignature === null || feePayer) return null;
	})();
	const hasPrefilledFeePayerSignature = typeof transaction.feePayerSignature !== "undefined" && transaction.feePayerSignature !== null;
	const shouldStripFeeTokenForSponsorship = feePayer === true && (!signature || !feePayerSignature) || !signature && hasPrefilledFeePayerSignature;
	const transaction_ox = {
		...rest,
		calls: rest.calls?.length ? rest.calls : [{
			to: rest.to || (!rest.data || rest.data === "0x" ? "0x0000000000000000000000000000000000000000" : void 0),
			value: rest.value,
			data: rest.data
		}],
		chainId: Number(chainId),
		feePayerSignature,
		type: "tempo",
		...nonce ? { nonce: BigInt(nonce) } : {}
	};
	if (shouldStripFeeTokenForSponsorship) delete transaction_ox.feeToken;
	if (signature && typeof transaction.feePayer === "object") {
		const tx = from(transaction_ox, { signature });
		const hash = getFeePayerSignPayload(tx, { sender: (() => {
			if (transaction.from) return transaction.from;
			if (signature.type === "secp256k1") return recoverAddress({
				payload: getSignPayload(tx),
				signature: signature.signature
			});
			throw new Error("Unable to extract sender from transaction or signature.");
		})() });
		return serialize$1(tx, { feePayerSignature: from$5(await transaction.feePayer.sign({ hash })) });
	}
	if (feePayer === true || !signature && hasPrefilledFeePayerSignature) {
		if (signature && feePayerSignature) return serialize$1(transaction_ox, { signature });
		if (signature) return serialize$1(transaction_ox, {
			format: "feePayer",
			sender: transaction.from,
			signature
		});
		return serialize$1(transaction_ox, { feePayerSignature: null });
	}
	return serialize$1({
		...transaction_ox,
		...feePayer && !feePayerSignature ? { feeToken: void 0 } : {}
	}, {
		feePayerSignature: void 0,
		signature
	});
}
//#endregion
//#region node_modules/viem/_esm/tempo/Account.js
function isAccessKeyAccount(account) {
	return account.source === "accessKey" && "accessKeyAddress" in account;
}
async function signKeyAuthorization(account, parameters) {
	const { chainId, key, expiry, limits, scopes, witness, admin } = parameters;
	const { accessKeyAddress, keyType: type } = resolveAccessKey(key);
	const isAccessKey = isAccessKeyAccount(account);
	const boundFields = isAccessKey ? { account: account.address } : {};
	const restrictions = admin ? {} : {
		expiry,
		limits,
		scopes
	};
	const hash = getSignPayload$1({
		address: accessKeyAddress,
		chainId,
		type,
		witness,
		...admin ? { isAdmin: true } : {},
		...boundFields,
		...restrictions
	});
	return from$1({
		address: accessKeyAddress,
		chainId,
		signature: from$3(isAccessKey ? await account.sign({
			hash,
			raw: true
		}) : await account.sign({ hash })),
		type,
		...witness ? { witness } : {},
		...admin ? { isAdmin: true } : {},
		...boundFields,
		...restrictions
	});
}
/** @internal */
function resolveAccessKey(accessKey) {
	if ("accessKeyAddress" in accessKey) return {
		accessKeyAddress: accessKey.accessKeyAddress,
		keyType: accessKey.keyType
	};
	if ("publicKey" in accessKey && accessKey.publicKey) return {
		accessKeyAddress: fromPublicKey(fromHex$3(accessKey.publicKey)),
		keyType: accessKey.type
	};
	return {
		accessKeyAddress: accessKey.address,
		keyType: accessKey.type
	};
}
//#endregion
//#region node_modules/viem/_esm/tempo/Addresses.js
var accountKeychain = "0xaAAAaaAA00000000000000000000000000000000";
var signatureVerifier = "0x5165300000000000000000000000000000000000";
//#endregion
//#region node_modules/viem/_esm/tempo/Hardfork.js
var hardforks = [
	"genesis",
	"t0",
	"t1",
	"t1a",
	"t1b",
	"t1c",
	"t2",
	"t3",
	"t4",
	"t5",
	"t6"
];
/** Returns `true` if `current` is before `target`. */
function lt(current, target) {
	return hardforks.indexOf(current) < hardforks.indexOf(target);
}
//#endregion
//#region node_modules/viem/_esm/tempo/internal/utils.js
function defineCall(call) {
	return {
		...call,
		data: encodeFunctionData(call),
		to: call.address
	};
}
//#endregion
//#region node_modules/viem/_esm/tempo/actions/accessKey.js
/** @internal */
var signatureTypes = {
	0: "secp256k1",
	1: "p256",
	2: "webAuthn"
};
/** @internal */
var spendPolicies = {
	true: "limited",
	false: "unlimited"
};
/**
* Authorizes an access key by signing a key authorization and sending a transaction.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions, Account } from 'viem/tempo'
* import { generatePrivateKey } from 'viem/accounts'
*
* const account = Account.from({ privateKey: '0x...' })
* const client = createClient({
*   account,
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const accessKey = Account.fromP256(generatePrivateKey(), {
*   access: account,
* })
*
* const hash = await Actions.accessKey.authorize(client, {
*   accessKey,
*   expiry: Math.floor((Date.now() + 30_000) / 1000),
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction hash.
*/
async function authorize(client, parameters) {
	return authorize.inner(sendTransaction, client, parameters);
}
(function(authorize) {
	/** @internal */
	async function inner(action, client, parameters) {
		const { accessKey, admin, chainId = client.chain?.id, expiry, limits, scopes, witness, ...rest } = parameters;
		const account_ = rest.account ?? client.account;
		if (!account_) throw new Error("account is required.");
		if (!chainId) throw new Error("chainId is required.");
		const keyAuthorization = await signKeyAuthorization(parseAccount(account_), {
			chainId: BigInt(chainId),
			key: accessKey,
			admin,
			expiry,
			limits,
			scopes,
			witness
		});
		return await action(client, {
			...rest,
			keyAuthorization
		});
	}
	authorize.inner = inner;
	function extractEvent(logs) {
		const [log] = parseEventLogs({
			abi: accountKeychain$1,
			logs,
			eventName: "KeyAuthorized",
			strict: true
		});
		if (!log) throw new Error("`KeyAuthorized` event not found.");
		return log;
	}
	authorize.extractEvent = extractEvent;
})(authorize || (authorize = {}));
/**
* Burns a key-authorization witness, invalidating any authorization bound to
* it before it is submitted onchain.
*
* Once burned, an `authorizeKey` call carrying the same `witness` will revert.
* This lets applications issue a signed authorization offchain (see
* {@link authorize}) while retaining the ability to revoke it.
*
* [TIP-1053](https://tips.sh/1053)
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
* import { privateKeyToAccount } from 'viem/accounts'
*
* const client = createClient({
*   account: privateKeyToAccount('0x...'),
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const hash = await Actions.accessKey.burnWitness(client, {
*   witness: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction hash.
*/
async function burnWitness(client, parameters) {
	return burnWitness.inner(writeContract, client, parameters);
}
(function(burnWitness) {
	/** @internal */
	async function inner(action, client, parameters) {
		const { witness, ...rest } = parameters;
		const call = burnWitness.call({ witness });
		return await action(client, {
			...rest,
			...call
		});
	}
	burnWitness.inner = inner;
	/**
	* Defines a call to the `burnKeyAuthorizationWitness` function.
	*
	* Can be passed as a parameter to:
	* - [`estimateContractGas`](https://viem.sh/docs/contract/estimateContractGas): estimate the gas cost of the call
	* - [`simulateContract`](https://viem.sh/docs/contract/simulateContract): simulate the call
	* - [`sendCalls`](https://viem.sh/docs/actions/wallet/sendCalls): send multiple calls
	*
	* @example
	* ```ts
	* import { createClient, http, walletActions } from 'viem'
	* import { tempo } from 'viem/chains'
	* import { Actions } from 'viem/tempo'
	*
	* const client = createClient({
	*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
	*   transport: http(),
	* }).extend(walletActions)
	*
	* const hash = await client.sendTransaction({
	*   calls: [
	*     Actions.accessKey.burnWitness.call({ witness: '0x...' }),
	*   ],
	* })
	* ```
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { witness } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "burnKeyAuthorizationWitness",
			args: [witness]
		});
	}
	burnWitness.call = call;
	function extractEvent(logs) {
		const [log] = parseEventLogs({
			abi: accountKeychain$1,
			logs,
			eventName: "KeyAuthorizationWitnessBurned",
			strict: true
		});
		if (!log) throw new Error("`KeyAuthorizationWitnessBurned` event not found.");
		return log;
	}
	burnWitness.extractEvent = extractEvent;
})(burnWitness || (burnWitness = {}));
/**
* Gets access key information.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
*
* const client = createClient({
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const key = await Actions.accessKey.getMetadata(client, {
*   account: '0x...',
*   accessKey: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The key information.
*/
async function getMetadata(client, parameters) {
	const { account: account_ = client.account, accessKey, ...rest } = parameters;
	if (!account_) throw new Error("account is required.");
	const account = parseAccount(account_);
	const result = await readContract(client, {
		...rest,
		account: null,
		...getMetadata.call({
			account: account.address,
			accessKey
		})
	});
	return {
		address: result.keyId,
		keyType: signatureTypes[result.signatureType] ?? "secp256k1",
		expiry: result.expiry,
		spendPolicy: spendPolicies[`${result.enforceLimits}`],
		isRevoked: result.isRevoked
	};
}
(function(getMetadata) {
	/**
	* Defines a call to the `getKey` function.
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { account, accessKey } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "getKey",
			args: [account, resolveAccessKeyAddress(accessKey)]
		});
	}
	getMetadata.call = call;
})(getMetadata || (getMetadata = {}));
/**
* Gets the remaining spending limit for a key-token pair.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
*
* const client = createClient({
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const { remaining, periodEnd } = await Actions.accessKey.getRemainingLimit(client, {
*   account: '0x...',
*   accessKey: '0x...',
*   token: '0x...',
* })
*
* console.log(remaining, periodEnd)
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The remaining spending amount and period end timestamp.
*/
async function getRemainingLimit(client, parameters) {
	const { account: account_ = client.account, accessKey, token, ...rest } = parameters;
	if (!account_) throw new Error("account is required.");
	const account = parseAccount(account_);
	const hardfork = client.chain?.hardfork;
	if (hardfork && lt(hardfork, "t3")) return {
		remaining: await readContract(client, {
			...rest,
			...getRemainingLimit.call({
				account: account.address,
				accessKey,
				token
			})
		}),
		periodEnd: void 0
	};
	const [remaining, periodEnd] = await readContract(client, {
		...rest,
		...getRemainingLimit.callWithPeriod({
			account: account.address,
			accessKey,
			token
		})
	});
	return {
		remaining,
		periodEnd
	};
}
(function(getRemainingLimit) {
	/**
	* Defines a call to the `getRemainingLimit` function (pre-T3).
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { account, accessKey, token } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "getRemainingLimit",
			args: [
				account,
				resolveAccessKeyAddress(accessKey),
				token
			]
		});
	}
	getRemainingLimit.call = call;
	/**
	* Defines a call to the `getRemainingLimitWithPeriod` function (T3+).
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function callWithPeriod(args) {
		const { account, accessKey, token } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "getRemainingLimitWithPeriod",
			args: [
				account,
				resolveAccessKeyAddress(accessKey),
				token
			]
		});
	}
	getRemainingLimit.callWithPeriod = callWithPeriod;
})(getRemainingLimit || (getRemainingLimit = {}));
/**
* Checks whether an access key is an admin key for an account.
*
* Returns `true` for the account's root key or for an active admin access key
* (see {@link authorize} with `admin: true`).
*
* [TIP-1049](https://tips.sh/1049)
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
*
* const client = createClient({
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const isAdmin = await Actions.accessKey.isAdmin(client, {
*   account: '0x...',
*   accessKey: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns Whether the access key is an admin key.
*/
async function isAdmin(client, parameters) {
	const { account: account_ = client.account, accessKey, ...rest } = parameters;
	if (!account_) throw new Error("account is required.");
	const account = parseAccount(account_);
	return readContract(client, {
		...rest,
		account: null,
		...isAdmin.call({
			account: account.address,
			accessKey
		})
	});
}
(function(isAdmin) {
	/**
	* Defines a call to the `isAdminKey` function.
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { account, accessKey } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "isAdminKey",
			args: [account, resolveAccessKeyAddress(accessKey)]
		});
	}
	isAdmin.call = call;
})(isAdmin || (isAdmin = {}));
/**
* Checks whether a key-authorization witness has been burned for an account.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
*
* const client = createClient({
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const isBurned = await Actions.accessKey.isWitnessBurned(client, {
*   account: '0x...',
*   witness: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns Whether the witness has been burned.
*/
async function isWitnessBurned(client, parameters) {
	const { account: account_ = client.account, witness, ...rest } = parameters;
	if (!account_) throw new Error("account is required.");
	const account = parseAccount(account_);
	return readContract(client, {
		...rest,
		account: null,
		...isWitnessBurned.call({
			account: account.address,
			witness
		})
	});
}
(function(isWitnessBurned) {
	/**
	* Defines a call to the `isKeyAuthorizationWitnessBurned` function.
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { account, witness } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "isKeyAuthorizationWitnessBurned",
			args: [account, witness]
		});
	}
	isWitnessBurned.call = call;
})(isWitnessBurned || (isWitnessBurned = {}));
/**
* Revokes an authorized access key.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
* import { privateKeyToAccount } from 'viem/accounts'
*
* const client = createClient({
*   account: privateKeyToAccount('0x...'),
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const hash = await Actions.accessKey.revoke(client, {
*   accessKey: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction hash.
*/
async function revoke(client, parameters) {
	return revoke.inner(writeContract, client, parameters);
}
(function(revoke) {
	/** @internal */
	async function inner(action, client, parameters) {
		const { accessKey, ...rest } = parameters;
		const call = revoke.call({ accessKey });
		return await action(client, {
			...rest,
			...call
		});
	}
	revoke.inner = inner;
	/**
	* Defines a call to the `revokeKey` function.
	*
	* Can be passed as a parameter to:
	* - [`estimateContractGas`](https://viem.sh/docs/contract/estimateContractGas): estimate the gas cost of the call
	* - [`simulateContract`](https://viem.sh/docs/contract/simulateContract): simulate the call
	* - [`sendCalls`](https://viem.sh/docs/actions/wallet/sendCalls): send multiple calls
	*
	* @example
	* ```ts
	* import { createClient, http, walletActions } from 'viem'
	* import { tempo } from 'viem/chains'
	* import { Actions } from 'viem/tempo'
	*
	* const client = createClient({
	*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
	*   transport: http(),
	* }).extend(walletActions)
	*
	* const hash = await client.sendTransaction({
	*   calls: [
	*     Actions.accessKey.revoke.call({ accessKey: '0x...' }),
	*   ],
	* })
	* ```
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { accessKey } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "revokeKey",
			args: [resolveAccessKeyAddress(accessKey)]
		});
	}
	revoke.call = call;
	function extractEvent(logs) {
		const [log] = parseEventLogs({
			abi: accountKeychain$1,
			logs,
			eventName: "KeyRevoked",
			strict: true
		});
		if (!log) throw new Error("`KeyRevoked` event not found.");
		return log;
	}
	revoke.extractEvent = extractEvent;
})(revoke || (revoke = {}));
/**
* Updates the spending limit for a specific token on an authorized access key.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
* import { privateKeyToAccount } from 'viem/accounts'
*
* const client = createClient({
*   account: privateKeyToAccount('0x...'),
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const hash = await Actions.accessKey.updateLimit(client, {
*   accessKey: '0x...',
*   token: '0x...',
*   limit: 1000000000000000000n,
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction hash.
*/
async function updateLimit(client, parameters) {
	return updateLimit.inner(writeContract, client, parameters);
}
(function(updateLimit) {
	/** @internal */
	async function inner(action, client, parameters) {
		const { accessKey, token, limit, ...rest } = parameters;
		const call = updateLimit.call({
			accessKey,
			token,
			limit
		});
		return await action(client, {
			...rest,
			...call
		});
	}
	updateLimit.inner = inner;
	/**
	* Defines a call to the `updateSpendingLimit` function.
	*
	* Can be passed as a parameter to:
	* - [`estimateContractGas`](https://viem.sh/docs/contract/estimateContractGas): estimate the gas cost of the call
	* - [`simulateContract`](https://viem.sh/docs/contract/simulateContract): simulate the call
	* - [`sendCalls`](https://viem.sh/docs/actions/wallet/sendCalls): send multiple calls
	*
	* @example
	* ```ts
	* import { createClient, http, walletActions } from 'viem'
	* import { tempo } from 'viem/chains'
	* import { Actions } from 'viem/tempo'
	*
	* const client = createClient({
	*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
	*   transport: http(),
	* }).extend(walletActions)
	*
	* const hash = await client.sendTransaction({
	*   calls: [
	*     Actions.accessKey.updateLimit.call({
	*       accessKey: '0x...',
	*       token: '0x...',
	*       limit: 1000000000000000000n,
	*     }),
	*   ],
	* })
	* ```
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { accessKey, token, limit } = args;
		return defineCall({
			address: accountKeychain,
			abi: accountKeychain$1,
			functionName: "updateSpendingLimit",
			args: [
				resolveAccessKeyAddress(accessKey),
				token,
				limit
			]
		});
	}
	updateLimit.call = call;
	function extractEvent(logs) {
		const [log] = parseEventLogs({
			abi: accountKeychain$1,
			logs,
			eventName: "SpendingLimitUpdated",
			strict: true
		});
		if (!log) throw new Error("`SpendingLimitUpdated` event not found.");
		return log;
	}
	updateLimit.extractEvent = extractEvent;
})(updateLimit || (updateLimit = {}));
/**
* Verifies that a keychain signature was produced by an active access key
* for the expected account.
*
* By default (`admin: true`), returns `true` only if the signature was
* produced by the account's root key or an active admin access key. Set
* `admin: false` to accept any active access key.
*
* Returns `false` for account mismatches, unknown, revoked, or expired
* access keys. [TIP-1049](https://tips.sh/1049)
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { tempo } from 'viem/chains'
* import { Actions } from 'viem/tempo'
*
* const client = createClient({
*   chain: tempo.extend({ feeToken: '0x20c0000000000000000000000000000000000001' }),
*   transport: http(),
* })
*
* const valid = await Actions.accessKey.verifyHash(client, {
*   account: '0x...',
*   hash: '0x...',
*   signature: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns Whether the keychain signature is valid for the account.
*/
async function verifyHash(client, parameters) {
	const { account, admin, hash, signature, ...rest } = parameters;
	return readContract(client, {
		...rest,
		...verifyHash.call({
			account,
			admin,
			hash,
			signature
		})
	});
}
(function(verifyHash) {
	/**
	* Defines a call to `verifyKeychain` or `verifyKeychainAdmin` on the
	* Signature Verifier precompile (controlled by `admin`).
	*
	* @param args - Arguments.
	* @returns The call.
	*/
	function call(args) {
		const { account, admin = true, hash, signature } = args;
		return defineCall({
			address: signatureVerifier,
			abi: signatureVerifier$1,
			functionName: admin ? "verifyKeychainAdmin" : "verifyKeychain",
			args: [
				account,
				hash,
				signature
			]
		});
	}
	verifyHash.call = call;
})(verifyHash || (verifyHash = {}));
/** @internal */
function resolveAccessKeyAddress(accessKey) {
	if (typeof accessKey === "string") return accessKey;
	return accessKey.accessKeyAddress;
}
//#endregion
//#region node_modules/viem/_esm/tempo/Formatters.js
function formatTransaction(transaction) {
	if (!isTempo(transaction)) return formatTransaction$1(transaction);
	const blockTimestamp = transaction.blockTimestamp == null ? void 0 : BigInt(transaction.blockTimestamp);
	const { feePayerSignature, gasPrice: _, nonce, ...tx } = fromRpc(transaction);
	return {
		...tx,
		accessList: tx.accessList,
		...typeof blockTimestamp !== "undefined" && { blockTimestamp },
		feePayerSignature: feePayerSignature ? {
			r: fromNumber(feePayerSignature.r, { size: 32 }),
			s: fromNumber(feePayerSignature.s, { size: 32 }),
			v: BigInt(feePayerSignature.v ?? 27),
			yParity: feePayerSignature.yParity
		} : void 0,
		nonce: Number(nonce),
		typeHex: toRpcType[tx.type],
		type: tx.type
	};
}
function formatTransactionReceipt(receipt) {
	return formatTransactionReceipt$1(receipt);
}
function formatTransactionRequest(r, action) {
	const request = r;
	const account = request.account ? parseAccount(request.account) : void 0;
	if (!isTempo(request)) return formatTransactionRequest$1(r, action);
	if (action) request.calls = request.calls ?? [{
		to: r.to || (!r.data || r.data === "0x" ? "0x0000000000000000000000000000000000000000" : void 0),
		value: r.value,
		data: r.data
	}];
	if (request.feePayer === true && !request.feePayerSignature) delete request.feeToken;
	const rpc = toRpc({
		...request,
		type: "tempo"
	});
	if (action === "estimateGas") {
		rpc.maxFeePerGas = void 0;
		rpc.maxPriorityFeePerGas = void 0;
	}
	rpc.to = void 0;
	rpc.data = void 0;
	rpc.value = void 0;
	const [keyType, keyData] = (() => {
		const type = account && "keyType" in account ? account.keyType : account?.source;
		if (!type) return [request.keyType, shimKeyData(request.keyData)];
		if (type === "webAuthn") return ["webAuthn", "0x0578"];
		if (["p256", "secp256k1"].includes(type)) return [type, void 0];
		return [request.keyType, shimKeyData(request.keyData)];
	})();
	const keyId = account && "accessKeyAddress" in account ? account.accessKeyAddress : request.keyId;
	if (account) rpc.from = account.address;
	return {
		...rpc,
		...request.capabilities ? { capabilities: request.capabilities } : {},
		...keyData ? { keyData } : {},
		...keyId ? { keyId } : {},
		...keyType ? { keyType } : {},
		...typeof request.feePayer !== "undefined" ? { feePayer: typeof request.feePayer === "object" ? parseAccount(request.feePayer) : request.feePayer } : {},
		..."feePayerSignature" in request && request.feePayerSignature !== void 0 ? { feePayerSignature: request.feePayerSignature } : {}
	};
}
/**
* Auto-shim user-provided keyData that is longer than 4 bytes into a
* 2-byte big-endian length hint.  The node gas estimator only accepts
* 1, 2, or 4-byte key_data as a size hint; anything else silently falls
* back to the 800-byte default.
*/
function shimKeyData(data) {
	if (!data) return data;
	const byteLength = (data.length - 2) / 2;
	if (byteLength <= 4) return data;
	return fromNumber(byteLength, { size: 2 });
}
//#endregion
//#region node_modules/viem/_esm/tempo/internal/concurrent.js
var concurrentCounts = /* @__PURE__ */ new Map();
/**
* Detects if there are concurrent tasks occuring for a given key
* within the same event loop tick. Registers the request, yields to allow
* other concurrent calls to register, then returns whether multiple requests
* were detected.
*
* @example
* ```ts
* const isConcurrent = await Concurrent.detect(address)
* ```
*/
async function detect(key) {
	concurrentCounts.set(key, (concurrentCounts.get(key) ?? 0) + 1);
	await Promise.resolve();
	const isConcurrent = (concurrentCounts.get(key) ?? 0) > 1;
	queueMicrotask(() => {
		const count = concurrentCounts.get(key) ?? 0;
		if (count <= 1) concurrentCounts.delete(key);
		else concurrentCounts.set(key, count - 1);
	});
	return isConcurrent;
}
//#endregion
//#region node_modules/viem/_esm/tempo/chainConfig.js
var maxExpirySecs = 25;
var chainConfig = {
	blockTime: 1e3,
	extendSchema: extendSchema(),
	formatters: {
		transaction: defineTransaction({
			exclude: ["aaAuthorizationList"],
			format: formatTransaction
		}),
		transactionReceipt: defineTransactionReceipt({ format: formatTransactionReceipt }),
		transactionRequest: defineTransactionRequest({ format: formatTransactionRequest })
	},
	prepareTransactionRequest: [async (r, { client, phase }) => {
		const request = r;
		if (phase === "afterFillParameters") {
			if (request.feePayer) {
				if (request.keyAuthorization?.signature.type === "webAuthn") request.gas = (request.gas ?? 0n) + 20000n;
				else if (request.account?.source === "accessKey") request.gas = (request.gas ?? 0n) + 10000n;
			}
			return request;
		}
		if (!request.keyAuthorization && request.account?.source === "accessKey") {
			const keyAuthorizationManager = request.account.keyAuthorizationManager;
			if (keyAuthorizationManager) {
				const chainId = request.chainId ?? request.chain?.id;
				if (typeof chainId !== "undefined") {
					const address = request.account.address;
					const accessKey = request.account.accessKeyAddress;
					const key = {
						address,
						accessKey,
						chainId
					};
					const keyAuthorization = await keyAuthorizationManager.get(key);
					if (keyAuthorization) {
						const now = BigInt(Math.floor(Date.now() / 1e3));
						if (keyAuthorization.expiry != null && BigInt(keyAuthorization.expiry) <= now) await keyAuthorizationManager.remove(key);
						else {
							const metadata = await getAction(client, getMetadata, "getMetadata")({
								account: address,
								accessKey
							});
							if (isAddressEqual(metadata.address, accessKey) && !metadata.isRevoked && metadata.expiry > now) await keyAuthorizationManager.remove(key);
							else request.keyAuthorization = keyAuthorization;
						}
					}
				}
			}
		}
		if (await (async () => {
			if (request.nonceKey === "expiring") return true;
			if (request.feePayer && typeof request.nonceKey === "undefined") return true;
			const address = request.account?.address;
			if (address && typeof request.nonceKey === "undefined") return await detect(address);
			return false;
		})()) {
			request.nonceKey = maxUint256;
			request.nonce = 0;
			if (typeof request.validBefore === "undefined") request.validBefore = Math.floor(Date.now() / 1e3) + maxExpirySecs;
		} else if (typeof request.nonceKey !== "undefined") request.nonce = typeof request.nonce === "number" ? request.nonce : 0;
		if (!request.feeToken && request.chain?.feeToken) request.feeToken = request.chain.feeToken;
		return request;
	}, { runAt: ["beforeFillTransaction", "afterFillParameters"] }],
	serializers: { transaction: ((transaction, signature) => serialize(transaction, signature)) },
	async verifyHash(client, parameters) {
		const { address, hash, signature, mode } = parameters;
		const envelope = (() => {
			if (typeof signature !== "string") return;
			try {
				return deserialize$1(signature);
			} catch {
				return;
			}
		})();
		if (envelope) {
			if (envelope?.type === "keychain" && mode === "allowAccessKey") {
				const innerPayload = envelope.version === "v2" ? keccak256(concat$1("0x04", hash, address)) : hash;
				const accessKeyAddress = (() => {
					try {
						return extractAddress({
							payload: innerPayload,
							signature: envelope.inner
						});
					} catch {
						return;
					}
				})();
				if (!accessKeyAddress) return false;
				const keyInfo = await getMetadata(client, {
					account: address,
					accessKey: accessKeyAddress,
					blockNumber: parameters.blockNumber,
					blockTag: parameters.blockTag
				});
				if (keyInfo.isRevoked) return false;
				if (keyInfo.expiry <= BigInt(Math.floor(Date.now() / 1e3))) return false;
				return verify(envelope.inner, {
					address: accessKeyAddress,
					payload: innerPayload
				});
			}
			if (envelope.type === "p256" || envelope.type === "webAuthn") {
				const code = await getCode(client, {
					address,
					blockNumber: parameters.blockNumber,
					blockTag: parameters.blockTag
				});
				if (!code || code === "0xef01007702c00000000000000000000000000000000000") return verify(envelope, {
					address,
					payload: hash
				});
			}
		}
		return await getAction(client, verifyHash$1, "verifyHash")({
			...parameters,
			chain: null
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/chains/definitions/tempo.js
var tempo = /*#__PURE__*/ defineChain({
	...chainConfig,
	id: 4217,
	blockExplorers: { default: {
		name: "Tempo Explorer",
		url: "https://explore.tempo.xyz"
	} },
	name: "Tempo Mainnet",
	nativeCurrency: {
		name: "USD",
		symbol: "USD",
		decimals: 6
	},
	rpcUrls: { default: {
		http: ["https://rpc.tempo.xyz"],
		webSocket: ["wss://rpc.tempo.xyz"]
	} }
});
//#endregion
//#region node_modules/viem/_esm/chains/definitions/tempoModerato.js
var tempoModerato = /*#__PURE__*/ defineChain({
	...chainConfig,
	id: 42431,
	blockExplorers: { default: {
		name: "Tempo Explorer",
		url: "https://explore.testnet.tempo.xyz"
	} },
	name: "Tempo Testnet (Moderato)",
	nativeCurrency: {
		name: "USD",
		symbol: "USD",
		decimals: 6
	},
	rpcUrls: { default: {
		http: ["https://rpc.moderato.tempo.xyz"],
		webSocket: ["wss://rpc.moderato.tempo.xyz"]
	} },
	testnet: true
});
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/utils/index.mjs
var o$19 = (o, c, n, l) => {
	let d = Number(o), a = c.find(((r) => r.id === d));
	if (!a) throw new o$20(`Unsupported chainId ${o}`, 4901);
	let u = s$10(a, n, l.appId);
	if (d === tempo.id || d === tempoModerato.id) {
		let i = d === tempo.id ? tempo : tempoModerato;
		return createPublicClient({
			transport: http(u),
			chain: i
		});
	}
	return createPublicClient({
		transport: http(u),
		chain: a
	});
};
function c$3(r) {
	return r === tempo.id || r === tempoModerato.id;
}
var s$10 = (r, e, t) => {
	let p, o = r.id, c = Number(r.id);
	if (r.rpcUrls.privyWalletOverride && r.rpcUrls.privyWalletOverride.http[0]) p = r.rpcUrls.privyWalletOverride.http[0];
	else if (e.rpcUrls && e.rpcUrls[c]) p = e.rpcUrls[c];
	else if (r.rpcUrls.privy?.http[0]) {
		let e = new URL(r.rpcUrls.privy.http[0]);
		e.searchParams.append("privyAppId", t), p = e.toString();
	} else p = r.rpcUrls.public?.http[0] ? r.rpcUrls.public.http[0] : r.rpcUrls.default?.http[0];
	if (!p) throw new o$20(`No RPC url found for ${o}`);
	return p;
};
function n$15({ currentRecoveryMethod: r, upgradeToRecoveryMethod: e }) {
	switch (r) {
		case "privy":
		case "user-passcode":
		case "recovery-encryption-key": return !0;
		case "icloud":
		case "google-drive":
			if (r === e) throw Error("Cannot upgrade to the existing cloud platform");
			return !0;
		default: throw Error("Unknown recovery method");
	}
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/sleep.mjs
function e$19(e) {
	return new Promise(((t) => {
		setTimeout((() => {
			t();
		}), e);
	}));
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/EventCallbackQueue.mjs
var e$18 = class {
	enqueue(e, a) {
		this.callbacks[e] = a;
	}
	dequeue(e, a) {
		let r = this.callbacks[a];
		if (!r) throw Error(`cannot dequeue ${e} event: no event found for id ${a}`);
		switch (delete this.callbacks[a], e) {
			case "privy:iframe:ready":
			case "privy:wallets:create":
			case "privy:user-signer:sign":
			case "privy:wallets:add":
			case "privy:wallets:set-recovery":
			case "privy:wallets:connect":
			case "privy:wallets:recover":
			case "privy:wallets:rpc":
			case "privy:wallet:create":
			case "privy:wallet:connect":
			case "privy:wallet:recover":
			case "privy:wallet:rpc":
			case "privy:solana-wallet:create":
			case "privy:solana-wallet:create-additional":
			case "privy:solana-wallet:connect":
			case "privy:solana-wallet:recover":
			case "privy:solana-wallet:rpc":
			case "privy:delegated-actions:consent":
			case "privy:mfa:verify":
			case "privy:mfa:init-enrollment":
			case "privy:mfa:submit-enrollment":
			case "privy:mfa:unenroll":
			case "privy:mfa:clear":
			case "privy:auth:unlink-passkey": return r;
			default: throw Error(`invalid wallet event type ${e}`);
		}
	}
	constructor() {
		this.callbacks = {};
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/withMfa.mjs
async function r$15(r, t, i, a, n = !1, o, c) {
	let m = n, s = async (o) => {
		if (m) {
			o === (n ? 0 : 1) ? a() : i.current?.reject(new i$14("missing_or_invalid_mfa", "MFA verification failed, retry."));
			return await r(await new Promise(((r, a) => {
				t.current = {
					resolve: r,
					reject: a
				}, setTimeout((() => {
					let r = new i$14("mfa_timeout", "Timed out waiting for MFA code");
					i.current?.reject(r), a(r);
				}), c);
			})));
		}
		return await r();
	}, f = null;
	for (let e = 0; e < o; e++) try {
		f = await s(e), i.current?.resolve(void 0);
		break;
	} catch (e) {
		if ("missing_or_invalid_mfa" !== e.type) throw i.current?.resolve(void 0), e;
		m = !0;
	}
	if (null === f) {
		let r = new i$14("mfa_verification_max_attempts_reached", "Max MFA verification attempts reached");
		throw i.current?.reject(r), r;
	}
	return f;
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/EmbeddedWalletProxy.mjs
var a$9;
var o$18 = (a$9 = 0, () => "id-" + a$9++), n$14 = (e, t) => "bigint" == typeof t ? t.toString() : t, l$3 = async (e, { ms: t, msg: i }) => {
	let r, a = new Promise(((e, a) => {
		r = setTimeout((() => {
			a(Error(i));
		}), t ?? 15e3);
	}));
	try {
		return await Promise.race([e, a]);
	} finally {
		void 0 !== r && clearTimeout(r);
	}
}, m$4 = new e$18();
var h$3 = class {
	invokeWithMfa(e, t) {
		return l$3(r$15(((i) => l$3(this.waitForReady().then((() => e(i))), {
			msg: t.timeoutMsg,
			ms: t.timeoutMs
		})), this.mfa.rootPromise, this.mfa.submitPromise, (() => this.mfa.emit("mfaRequired")), t.mfaAlwaysRequired ?? !1, 4, 3e5), {
			msg: "Operation reached timeout: MFA verification",
			ms: 126e4
		});
	}
	reload() {
		return this.ready = !1, this._embeddedWalletMessagePoster.reload();
	}
	ping(e = 15e3) {
		return l$3(this.invoke("privy:iframe:ready", {}), {
			msg: "Ping reached timeout",
			ms: e
		});
	}
	create(e) {
		return l$3(this.waitForReady().then((() => this.invoke("privy:wallet:create", e))), { msg: "Operation reached timeout: create" });
	}
	rpc(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:wallet:rpc", {
			...t,
			...e
		})), { timeoutMsg: "Operation reached timeout: rpc" });
	}
	createSolana(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:solana-wallet:create", {
			...t,
			...e
		})), {
			timeoutMsg: "Operation reached timeout: create",
			timeoutMs: 6e4
		});
	}
	createAdditionalSolana(e) {
		return l$3(this.waitForReady().then((() => this.invoke("privy:solana-wallet:create-additional", e))), { msg: "Operation reached timeout: create" });
	}
	solanaRpc(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:solana-wallet:rpc", {
			...t,
			...e
		})), { timeoutMsg: "Operation reached timeout: solana-rpc" });
	}
	delegateWallets(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:delegated-actions:consent", {
			...t,
			...e
		})), { timeoutMsg: "Operation reached timeout: delegated-actions:consent" });
	}
	verifyMfa(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:mfa:verify", {
			...t,
			...e
		})), {
			timeoutMsg: "Operation reached timeout: mfa:verify",
			mfaAlwaysRequired: !0
		});
	}
	initEnrollMfa(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:mfa:init-enrollment", {
			...t,
			...e
		})), { timeoutMsg: "Operation reached timeout: mfa:init-enrollment" });
	}
	submitEnrollMfa(e) {
		return "passkey" === e.method ? this.invokeWithMfa(((t) => this.invoke("privy:mfa:submit-enrollment", {
			...t,
			...e
		})), { timeoutMsg: "Operation reached timeout: mfa:submit-enrollment" }) : l$3(this.waitForReady().then((() => this.invoke("privy:mfa:submit-enrollment", e))), { msg: "Operation reached timeout: mfa:submit-enrollment" });
	}
	unenrollMfa(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:mfa:unenroll", {
			...t,
			...e
		})), {
			timeoutMsg: "Operation reached timeout: mfa:unenroll",
			mfaAlwaysRequired: !0
		});
	}
	unlinkPasskey(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:auth:unlink-passkey", {
			...t,
			...e
		})), {
			timeoutMsg: "Operation reached timeout: auth:unlink-passkey",
			mfaAlwaysRequired: !0
		});
	}
	clearMfa(e) {
		return l$3(this.waitForReady().then((() => this.invoke("privy:mfa:clear", e))), { msg: "Operation reached timeout: mfa:clear" });
	}
	createWallet(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:wallets:create", {
			...t,
			...e
		})), {
			timeoutMsg: "Operation reached timeout: create",
			timeoutMs: 6e4
		});
	}
	signWithUserSigner(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:user-signer:sign", {
			...t,
			...e
		})), { timeoutMsg: "Operation reached timeout: user-signer:sign" });
	}
	addWallet(e) {
		return l$3(this.waitForReady().then((() => this.invoke("privy:wallets:add", e))), { msg: "Operation reached timeout: wallets:add" });
	}
	setRecovery(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:wallets:set-recovery", {
			...t,
			...e
		})), {
			timeoutMsg: "Operation reached timeout: wallets:set-recovery",
			timeoutMs: 6e4
		});
	}
	connect(e) {
		return l$3(this.waitForReady().then((() => this.invoke("privy:wallets:connect", e))), { msg: "Operation reached timeout: wallets:connect" });
	}
	recover(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:wallets:recover", {
			...t,
			...e
		})), {
			timeoutMsg: "Operation reached timeout: wallets:recover",
			timeoutMs: 6e4
		});
	}
	rpcWallet(e) {
		return this.invokeWithMfa(((t) => this.invoke("privy:wallets:rpc", {
			...t,
			...e
		})), { timeoutMsg: "Operation reached timeout: wallets:rpc" });
	}
	handleEmbeddedWalletMessages(e) {
		if (!e.event.startsWith("privy:")) return void console.warn(`Unsupported event type: ${e.event}`);
		let { reject: t, resolve: r } = m$4.dequeue(e.event, e.id);
		return void 0 !== e.error ? t(new i$14(e.error.type, e.error.message)) : r(e.data);
	}
	waitForReady() {
		return this.ready ? Promise.resolve() : new Promise((async (t, i) => {
			for (; !this.ready;) this.invoke("privy:iframe:ready", {}).then((() => {
				this.ready = !0, t();
			})).catch(i), await e$19(150);
		}));
	}
	invoke(e, t) {
		let i = ((e, t) => `${e}${JSON.stringify(t, n$14)}`)(e, t);
		if ("privy:wallet:create" === e || "privy:solana-wallet:create" === e) {
			let e = this.cache.get(i);
			if (e) return e;
		}
		let r = new Promise(((i, r) => {
			let a = o$18();
			m$4.enqueue(a, {
				resolve: i,
				reject: r
			}), this._embeddedWalletMessagePoster.postMessage(JSON.stringify({
				id: a,
				event: e,
				data: t
			}), "*");
		})).finally((() => {
			this.cache.delete(i);
		}));
		return this.cache.set(i, r), r;
	}
	constructor(e, t) {
		this.ready = !1, this.cache = /* @__PURE__ */ new Map(), this._embeddedWalletMessagePoster = e, this.mfa = t;
	}
};
//#endregion
//#region node_modules/eventemitter3/index.mjs
var import_eventemitter3 = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var has = Object.prototype.hasOwnProperty, prefix = "~";
	/**
	* Constructor to create a storage for our `EE` objects.
	* An `Events` instance is a plain object whose properties are event names.
	*
	* @constructor
	* @private
	*/
	function Events() {}
	if (Object.create) {
		Events.prototype = Object.create(null);
		if (!new Events().__proto__) prefix = false;
	}
	/**
	* Representation of a single event listener.
	*
	* @param {Function} fn The listener function.
	* @param {*} context The context to invoke the listener with.
	* @param {Boolean} [once=false] Specify if the listener is a one-time listener.
	* @constructor
	* @private
	*/
	function EE(fn, context, once) {
		this.fn = fn;
		this.context = context;
		this.once = once || false;
	}
	/**
	* Add a listener for a given event.
	*
	* @param {EventEmitter} emitter Reference to the `EventEmitter` instance.
	* @param {(String|Symbol)} event The event name.
	* @param {Function} fn The listener function.
	* @param {*} context The context to invoke the listener with.
	* @param {Boolean} once Specify if the listener is a one-time listener.
	* @returns {EventEmitter}
	* @private
	*/
	function addListener(emitter, event, fn, context, once) {
		if (typeof fn !== "function") throw new TypeError("The listener must be a function");
		var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
		if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
		else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
		else emitter._events[evt] = [emitter._events[evt], listener];
		return emitter;
	}
	/**
	* Clear event by name.
	*
	* @param {EventEmitter} emitter Reference to the `EventEmitter` instance.
	* @param {(String|Symbol)} evt The Event name.
	* @private
	*/
	function clearEvent(emitter, evt) {
		if (--emitter._eventsCount === 0) emitter._events = new Events();
		else delete emitter._events[evt];
	}
	/**
	* Minimal `EventEmitter` interface that is molded against the Node.js
	* `EventEmitter` interface.
	*
	* @constructor
	* @public
	*/
	function EventEmitter() {
		this._events = new Events();
		this._eventsCount = 0;
	}
	/**
	* Return an array listing the events for which the emitter has registered
	* listeners.
	*
	* @returns {Array}
	* @public
	*/
	EventEmitter.prototype.eventNames = function eventNames() {
		var names = [], events, name;
		if (this._eventsCount === 0) return names;
		for (name in events = this._events) if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
		if (Object.getOwnPropertySymbols) return names.concat(Object.getOwnPropertySymbols(events));
		return names;
	};
	/**
	* Return the listeners registered for a given event.
	*
	* @param {(String|Symbol)} event The event name.
	* @returns {Array} The registered listeners.
	* @public
	*/
	EventEmitter.prototype.listeners = function listeners(event) {
		var evt = prefix ? prefix + event : event, handlers = this._events[evt];
		if (!handlers) return [];
		if (handlers.fn) return [handlers.fn];
		for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) ee[i] = handlers[i].fn;
		return ee;
	};
	/**
	* Return the number of listeners listening to a given event.
	*
	* @param {(String|Symbol)} event The event name.
	* @returns {Number} The number of listeners.
	* @public
	*/
	EventEmitter.prototype.listenerCount = function listenerCount(event) {
		var evt = prefix ? prefix + event : event, listeners = this._events[evt];
		if (!listeners) return 0;
		if (listeners.fn) return 1;
		return listeners.length;
	};
	/**
	* Calls each of the listeners registered for a given event.
	*
	* @param {(String|Symbol)} event The event name.
	* @returns {Boolean} `true` if the event had listeners, else `false`.
	* @public
	*/
	EventEmitter.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
		var evt = prefix ? prefix + event : event;
		if (!this._events[evt]) return false;
		var listeners = this._events[evt], len = arguments.length, args, i;
		if (listeners.fn) {
			if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
			switch (len) {
				case 1: return listeners.fn.call(listeners.context), true;
				case 2: return listeners.fn.call(listeners.context, a1), true;
				case 3: return listeners.fn.call(listeners.context, a1, a2), true;
				case 4: return listeners.fn.call(listeners.context, a1, a2, a3), true;
				case 5: return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
				case 6: return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
			}
			for (i = 1, args = new Array(len - 1); i < len; i++) args[i - 1] = arguments[i];
			listeners.fn.apply(listeners.context, args);
		} else {
			var length = listeners.length, j;
			for (i = 0; i < length; i++) {
				if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
				switch (len) {
					case 1:
						listeners[i].fn.call(listeners[i].context);
						break;
					case 2:
						listeners[i].fn.call(listeners[i].context, a1);
						break;
					case 3:
						listeners[i].fn.call(listeners[i].context, a1, a2);
						break;
					case 4:
						listeners[i].fn.call(listeners[i].context, a1, a2, a3);
						break;
					default:
						if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) args[j - 1] = arguments[j];
						listeners[i].fn.apply(listeners[i].context, args);
				}
			}
		}
		return true;
	};
	/**
	* Add a listener for a given event.
	*
	* @param {(String|Symbol)} event The event name.
	* @param {Function} fn The listener function.
	* @param {*} [context=this] The context to invoke the listener with.
	* @returns {EventEmitter} `this`.
	* @public
	*/
	EventEmitter.prototype.on = function on(event, fn, context) {
		return addListener(this, event, fn, context, false);
	};
	/**
	* Add a one-time listener for a given event.
	*
	* @param {(String|Symbol)} event The event name.
	* @param {Function} fn The listener function.
	* @param {*} [context=this] The context to invoke the listener with.
	* @returns {EventEmitter} `this`.
	* @public
	*/
	EventEmitter.prototype.once = function once(event, fn, context) {
		return addListener(this, event, fn, context, true);
	};
	/**
	* Remove the listeners of a given event.
	*
	* @param {(String|Symbol)} event The event name.
	* @param {Function} fn Only remove the listeners that match this function.
	* @param {*} context Only remove the listeners that have this context.
	* @param {Boolean} once Only remove one-time listeners.
	* @returns {EventEmitter} `this`.
	* @public
	*/
	EventEmitter.prototype.removeListener = function removeListener(event, fn, context, once) {
		var evt = prefix ? prefix + event : event;
		if (!this._events[evt]) return this;
		if (!fn) {
			clearEvent(this, evt);
			return this;
		}
		var listeners = this._events[evt];
		if (listeners.fn) {
			if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) clearEvent(this, evt);
		} else {
			for (var i = 0, events = [], length = listeners.length; i < length; i++) if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) events.push(listeners[i]);
			if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
			else clearEvent(this, evt);
		}
		return this;
	};
	/**
	* Remove all listeners, or those of the specified event.
	*
	* @param {(String|Symbol)} [event] The event name.
	* @returns {EventEmitter} `this`.
	* @public
	*/
	EventEmitter.prototype.removeAllListeners = function removeAllListeners(event) {
		var evt;
		if (event) {
			evt = prefix ? prefix + event : event;
			if (this._events[evt]) clearEvent(this, evt);
		} else {
			this._events = new Events();
			this._eventsCount = 0;
		}
		return this;
	};
	EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
	EventEmitter.prototype.addListener = EventEmitter.prototype.on;
	EventEmitter.prefixed = prefix;
	EventEmitter.EventEmitter = EventEmitter;
	if ("undefined" !== typeof module) module.exports = EventEmitter;
})))(), 1);
var eventemitter3_default = import_eventemitter3.default;
//#endregion
//#region node_modules/@privy-io/ethereum/dist/esm/to-viem-transaction-serializable.mjs
var r$14 = {
	0: "legacy",
	1: "eip2930",
	2: "eip1559",
	3: "eip4844",
	4: "eip7702"
};
var i$13 = {
	legacy: 0,
	eip2930: 1,
	eip1559: 2,
	eip4844: 3,
	eip7702: 4
}, s$9 = (e) => void 0 !== e ? BigInt(e) : void 0;
function t$18(i) {
	let t, { type: o = 2, authorizationList: c, ...n } = "string" == typeof i ? JSON.parse(i) : i;
	n.accessList && Array.isArray(n.accessList) ? t = n.accessList.map(((e) => Array.isArray(e) ? {
		address: e[0],
		storageKeys: e[1]
	} : e)) : n.accessList && (t = Object.entries(n.accessList).map(((e) => ({
		address: e[0],
		storageKeys: e[1]
	}))));
	let d = Number(n.chainId ?? 1), m = isHex(n.data) ? n.data : n.data ? toHex(Uint8Array.from(n.data)) : void 0, P = n.nonce ? Number(n.nonce) : void 0, y = {
		chainId: d,
		data: m,
		nonce: P,
		value: s$9(n.value),
		gas: s$9(n.gas ?? n.gasLimit)
	}, p = Number(o);
	if (0 === p) return {
		...n,
		type: r$14[p],
		...y,
		gasPrice: s$9(n.gasPrice),
		accessList: void 0,
		maxFeePerGas: void 0,
		maxPriorityFeePerGas: void 0
	};
	if (1 === p) return {
		...n,
		type: r$14[p],
		...y,
		gasPrice: s$9(n.gasPrice),
		accessList: t,
		maxFeePerGas: void 0,
		maxPriorityFeePerGas: void 0
	};
	if (2 === p) return {
		...n,
		type: r$14[p],
		...y,
		nonce: P,
		accessList: t,
		maxFeePerGas: s$9(n.maxFeePerGas),
		maxPriorityFeePerGas: s$9(n.maxPriorityFeePerGas),
		gasPrice: void 0,
		maxFeePerBlobGas: void 0
	};
	if (4 === p) {
		let e = (c ?? []).map(((e) => ({
			address: e.address,
			chainId: Number(e.chainId),
			nonce: Number(e.nonce),
			r: e.r,
			s: e.s,
			yParity: e.yParity ?? (void 0 !== e.v ? Number(e.v) - 27 : 0)
		})));
		return {
			...n,
			type: r$14[p],
			...y,
			nonce: P,
			accessList: t,
			maxFeePerGas: s$9(n.maxFeePerGas),
			maxPriorityFeePerGas: s$9(n.maxPriorityFeePerGas),
			authorizationList: e,
			gasPrice: void 0,
			maxFeePerBlobGas: void 0
		};
	}
	throw Error(`Unsupported transaction type: ${o}`);
}
//#endregion
//#region node_modules/@privy-io/ethereum/dist/esm/to-viem-tempo-transaction-serializable.mjs
var a$8 = "tempo";
var t$17 = (e, r) => {
	if (void 0 === e) return;
	let a = Number(e);
	if (!Number.isSafeInteger(a) || a < 0) throw Error(`Invalid Tempo ${r}: ${String(e)}`);
	return a;
};
function i$12(e) {
	if (!e || "object" != typeof e) return !1;
	let r = e.type;
	if (118 !== r && ("string" != typeof r || r.toLowerCase() !== "tempo")) return !1;
	let t = e.calls;
	return Array.isArray(t) && t.length > 0;
}
function s$8(r) {
	let i, s;
	if ("string" == typeof r) try {
		i = JSON.parse(r);
	} catch (e) {
		let r = e instanceof Error ? e.message : String(e);
		throw Error(`Invalid Tempo transaction JSON: ${r}`);
	}
	else i = r;
	if (i.accessList && Array.isArray(i.accessList) ? s = i.accessList.map(((e) => Array.isArray(e) ? {
		address: e[0],
		storageKeys: e[1]
	} : e)) : i.accessList && (s = Object.entries(i.accessList).map(((e) => ({
		address: e[0],
		storageKeys: e[1]
	})))), void 0 === i.chainId || null === i.chainId) throw Error("Tempo transactions require a chainId");
	let n = Number(i.chainId);
	if (!Number.isSafeInteger(n) || n <= 0) throw Error(`Invalid Tempo chainId: ${String(i.chainId)}`);
	let o = t$17(i.nonce, "nonce");
	if (!Array.isArray(i.calls) || 0 === i.calls.length) throw Error("Tempo transactions require at least one call");
	let c = i.calls.map(((r) => ({
		to: r.to,
		data: r.data,
		value: s$9(r.value)
	})));
	return {
		type: a$8,
		chainId: n,
		from: i.from,
		nonce: o,
		gas: s$9(i.gasLimit),
		maxFeePerGas: s$9(i.maxFeePerGas),
		maxPriorityFeePerGas: s$9(i.maxPriorityFeePerGas),
		calls: c,
		feeToken: i.feeToken,
		nonceKey: s$9(i.nonceKey),
		validBefore: t$17(i.validBefore, "validBefore"),
		validAfter: t$17(i.validAfter, "validAfter"),
		feePayerSignature: i.feePayerSignature,
		accessList: s
	};
}
function n$13(e, r) {
	let { chain: a, gas: t, ...i } = e;
	return {
		...i,
		...void 0 !== t && void 0 === r ? { gasLimit: t } : {}
	};
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/encodings.mjs
var t$16 = (t) => /^0x[0-9a-fA-F]*$/.test(t), f$1 = (t) => Buffer.from(t, "utf8"), e$17 = (t) => `0x${t.toString("hex")}`;
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/base64/to-base64-string-from-bytes.mjs
var import_canonicalize = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = function serialize(object) {
		if (typeof object === "number" && isNaN(object)) throw new Error("NaN is not allowed");
		if (typeof object === "number" && !isFinite(object)) throw new Error("Infinity is not allowed");
		if (object === null || typeof object !== "object") return JSON.stringify(object);
		if (object.toJSON instanceof Function) return serialize(object.toJSON());
		if (Array.isArray(object)) return `[${object.reduce((t, cv, ci) => {
			return `${t}${ci === 0 ? "" : ","}${serialize(cv === void 0 || typeof cv === "symbol" ? null : cv)}`;
		}, "")}]`;
		return `{${Object.keys(object).sort().reduce((t, cv) => {
			if (object[cv] === void 0 || typeof object[cv] === "symbol") return t;
			return `${t}${t.length === 0 ? "" : ","}${serialize(cv)}:${serialize(object[cv])}`;
		}, "")}}`;
	};
})))(), 1);
var o$17 = (o) => base64.encode(o);
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/base64/to-bytes-from-base64-string.mjs
var o$16 = (o) => {
	try {
		return Uint8Array.from(base64.decode(o));
	} catch (r) {
		if (r instanceof Error && r.message.includes("string should have whole number of bytes")) return Uint8Array.from(base64nopad.decode(o));
		throw r;
	}
};
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/base64url/to-base64url-string-from-bytes.mjs
var o$15 = (o) => base64url.encode(o);
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/base64url/to-bytes-from-base64url-string.mjs
var o$14 = (o) => Uint8Array.from(base64url.decode(o));
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/hex/to-bytes-from-hex-string.mjs
var o$13 = (o) => Uint8Array.from(hex.decode(o));
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/hex/to-hex-string-from-bytes.mjs
var o$12 = (o) => hex.encode(o);
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/utf8/to-bytes-from-utf8-string.mjs
var e$16 = new TextEncoder();
var n$12 = (n) => Uint8Array.from(e$16.encode(n));
//#endregion
//#region node_modules/@privy-io/encoding/dist/esm/utf8/to-utf8-string-from-bytes.mjs
var e$15 = new TextDecoder(), t$15 = new TextDecoder("utf-8", { fatal: !0 });
var o$11 = (o, a) => (a?.fatal ? t$15 : e$15).decode(o), y$4 = {
	utf8: {
		fromBytes: o$11,
		toBytes: n$12
	},
	base64: {
		fromBytes: o$17,
		toBytes: o$16
	},
	base64url: {
		fromBytes: o$15,
		toBytes: o$14
	},
	hex: {
		fromBytes: o$12,
		toBytes: o$13
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/generate-authorization-signature.mjs
async function o$10(o, t) {
	let n;
	if (t instanceof Uint8Array) n = y$4.base64.fromBytes(t);
	else {
		let o = (0, import_canonicalize.default)(t);
		if (void 0 === o) throw new e$21({
			error: "Failed to prepare the payload for signing",
			code: "invalid_input"
		});
		n = y$4.base64.fromBytes(y$4.utf8.toBytes(o));
	}
	let { signature: a } = await o({ message: n });
	return { signature: a };
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/types.mjs
var e$13 = "privy-request-expiry", r$12 = 18e5;
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/rpc.mjs
async function a$7(a, p, { wallet_id: n, ...d }) {
	let m = a.getCompiledPath(p$6, { params: { wallet_id: n } }), s = String(Date.now() + r$12), { signature: u } = await o$10(p, {
		version: 1,
		url: m,
		method: p$6.method,
		headers: {
			"privy-app-id": a.app.appId,
			[e$13]: s
		},
		body: { ...d }
	});
	if (Date.now() > Number(s)) throw new e$21({
		error: "Wallet request expired before it could be sent. Please try again.",
		code: "embedded_wallet_request_expired"
	});
	return await a.fetchPrivyRoute(p$6, {
		body: d,
		params: { wallet_id: n },
		headers: {
			"privy-authorization-signature": u,
			[e$13]: s
		}
	});
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/stack/wallet-api-eth-transaction.mjs
function o$9(o) {
	return i$12(o) ? {
		type: 118,
		from: o.from,
		chain_id: s$7(o.chainId),
		nonce: s$7(o.nonce),
		nonce_key: s$7(o.nonceKey),
		gas_limit: s$7(o.gasLimit),
		max_fee_per_gas: s$7(o.maxFeePerGas),
		max_priority_fee_per_gas: s$7(o.maxPriorityFeePerGas),
		fee_token: o.feeToken,
		valid_after: s$7(o.validAfter),
		valid_before: s$7(o.validBefore),
		fee_payer_signature: function(e) {
			if (!e) return;
			let r = void 0 !== e.yParity ? e.yParity : void 0 !== e.v ? Number(e.v) - 27 : void 0;
			if (0 !== r && 1 !== r) throw Error("Tempo fee payer signatures require a valid yParity value");
			return {
				r: e.r,
				s: e.s,
				y_parity: r
			};
		}(o.feePayerSignature),
		access_list: function(e) {
			if (e) return Array.isArray(e) ? e.map(((e) => "address" in e ? {
				address: e.address,
				storage_keys: [...e.storageKeys]
			} : {
				address: e[0],
				storage_keys: [...e[1]]
			})) : Object.entries(e).map((([e, r]) => ({
				address: e,
				storage_keys: [...r]
			})));
		}(o.accessList),
		calls: o.calls.map(((e) => ({
			to: e.to,
			data: e.data,
			value: s$7(e.value)
		})))
	} : {
		from: o.from,
		to: o.to ?? void 0,
		nonce: s$7(o.nonce),
		chain_id: s$7(o.chainId),
		data: function(e) {
			if (void 0 !== e) return "string" == typeof e ? t$16(e) ? e : e$17(f$1(e)) : e$17(Buffer.from(Uint8Array.from(e)));
		}(o.data),
		value: s$7(o.value),
		type: o.type,
		gas_limit: s$7(o.gasLimit),
		gas_price: s$7(o.gasPrice),
		max_fee_per_gas: s$7(o.maxFeePerGas),
		max_priority_fee_per_gas: s$7(o.maxPriorityFeePerGas)
	};
}
function s$7(e) {
	if ("number" == typeof e || "bigint" == typeof e) return `0x${BigInt(e).toString(16)}`;
	if ("string" == typeof e) {
		if (t$16(e)) return e;
		if (!/^\d+$/.test(e)) throw Error(`Invalid quantity string: must be hex (0x…) or decimal: ${e}`);
		return e$17(f$1(e));
	}
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/stack/wallet-api-eth-typed-data.mjs
function e$12(e) {
	return "string" == typeof e && (e = JSON.parse(e)), {
		types: e.types,
		primary_type: String(e.primaryType),
		domain: e.domain,
		message: e.message
	};
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/stack/walletRpc.mjs
async function n$11({ context: n, account: o, rpcRequest: c }) {
	switch (c.chainType) {
		case "ethereum": return async function({ context: n, account: o, rpcRequest: c }) {
			switch (c.method) {
				case "personal_sign": {
					let [e] = c.params, t = await a$7(n, n.signRequest, {
						chain_type: "ethereum",
						method: "personal_sign",
						wallet_id: o.id,
						params: e.startsWith("0x") ? {
							message: e.slice(2),
							encoding: "hex"
						} : {
							message: e,
							encoding: "utf-8"
						}
					});
					if ("personal_sign" !== t.method) throw Error("Unable to sign message");
					return { data: t.data.signature };
				}
				case "eth_signTransaction": {
					let [e] = c.params, t = await a$7(n, n.signRequest, {
						chain_type: "ethereum",
						method: "eth_signTransaction",
						wallet_id: o.id,
						params: { transaction: o$9(e) }
					});
					if ("eth_signTransaction" !== t.method) throw Error("Unable to sign transaction");
					return { data: t.data.signed_transaction };
				}
				case "eth_signTypedData_v4": {
					let [, e] = c.params, t = await a$7(n, n.signRequest, {
						chain_type: "ethereum",
						method: c.method,
						wallet_id: o.id,
						params: { typed_data: e$12(e) }
					});
					if ("eth_signTypedData_v4" !== t.method) throw Error("Unable to sign typed data");
					return { data: t.data.signature };
				}
				case "eth_sign": {
					let [, i] = c.params, r = await a$7(n, n.signRequest, {
						chain_type: "ethereum",
						method: "secp256k1_sign",
						wallet_id: o.id,
						params: { hash: t$16(i) ? i : e$17(f$1(i)) }
					});
					if ("secp256k1_sign" !== r.method) throw Error("Unable to sign message");
					return { data: r.data.signature };
				}
				case "secp256k1_sign": {
					let [i] = c.params, r = await a$7(n, n.signRequest, {
						chain_type: "ethereum",
						method: "secp256k1_sign",
						wallet_id: o.id,
						params: { hash: t$16(i) ? i : e$17(f$1(i)) }
					});
					if ("secp256k1_sign" !== r.method) throw Error("Unable to sign message");
					return { data: r.data.signature };
				}
				case "csw_signUserOperation":
				case "eth_sendTransaction":
				case "eth_populateTransactionRequest": throw Error(`This wallet does not support the method: ${c.method}`);
			}
		}({
			context: n,
			account: o,
			rpcRequest: c.request
		});
		case "solana": return async function({ context: e, account: t, rpcRequest: a }) {
			if ("signMessage" === a.method) {
				let { message: i } = a.params, r = await a$7(e, e.signRequest, {
					chain_type: "solana",
					method: "signMessage",
					wallet_id: t.id,
					params: {
						message: i,
						encoding: "base64"
					}
				});
				if ("signMessage" !== r.method) throw Error("Unable to sign message");
				return { data: r.data.signature };
			}
		}({
			context: n,
			account: o,
			rpcRequest: c.request
		});
	}
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/EmbeddedWalletProvider.mjs
var _$2 = new Set([
	"eth_sign",
	"personal_sign",
	"eth_signTypedData_v4",
	"csw_signUserOperation",
	"secp256k1_sign"
]);
var y$3 = class extends eventemitter3_default {
	async request(e) {
		if (_$2.has(e.method)) return this.handleIFrameRpc(e);
		switch (e.method) {
			case "eth_accounts":
			case "eth_requestAccounts": return this._account.address ? [this._account.address] : [];
			case "eth_chainId": return `0x${this._chainId.toString(16)}`;
			case "wallet_switchEthereumChain": return this.handleSwitchEthereumChain(e);
			case "eth_estimateGas": return this.handleEstimateGas(e);
			case "eth_signTransaction": {
				let t = e.params?.[0];
				return this.handleSignTransaction(t);
			}
			case "eth_sendTransaction": {
				let t = e.params?.[0];
				return this.handleSendTransaction(t);
			}
			case "eth_populateTransactionRequest": {
				let t = e.params?.[0];
				return this.handlePopulateTransaction(t);
			}
			default: return this.handleJsonRpc(e);
		}
	}
	ensureChainId(e) {
		let t = {
			chainId: this._chainId,
			...e
		};
		return this.internalSwitchEthereumChain(t.chainId), t;
	}
	internalSwitchEthereumChain(e) {
		e && Number(e) !== this._chainId && (this._chainId = Number(e), this._client = o$19(this._chainId, this._chains, { rpcUrls: [] }, { appId: this._privyInternal.appId }), this.emit("chainChanged", e));
	}
	async handlePopulateTransaction(e) {
		let t = this.ensureChainId(e);
		if (i$12(t)) {
			let e = s$8(t), a = n$13(await this.requireTempoClient().prepareTransactionRequest({
				account: t.from ?? this._account.address,
				...e
			}), t.gasLimit);
			return {
				...t,
				...a,
				type: 118
			};
		}
		let h = t$18(t), c = await this._client.prepareTransactionRequest({
			account: t.from ?? this._account.address,
			...h
		});
		return {
			...c,
			type: i$13[c.type],
			authorizationList: t.authorizationList
		};
	}
	async handleSignTransaction(e) {
		let r = { ...e };
		for (let e of Object.keys(r)) {
			let a = r[e];
			"bigint" == typeof a && (r[e] = toHex(a));
		}
		return i$12(r) && (r.calls = r.calls.map(((e) => ({
			...e,
			value: "bigint" == typeof e.value ? toHex(e.value) : e.value
		})))), await this.handleIFrameRpc({
			method: "eth_signTransaction",
			params: [r]
		});
	}
	async handleSendTransaction(e) {
		let t = await this.handlePopulateTransaction(e), a = await this.handleSignTransaction(t);
		return await this.handleJsonRpc({
			method: "eth_sendRawTransaction",
			params: [a]
		});
	}
	async handleEstimateGas(e) {
		if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for eth_estimateGas");
		let t = e.params?.[0], i = this.ensureChainId(t);
		if (i$12(i)) {
			let e = s$8(i);
			return await this.requireTempoClient().estimateGas({
				account: i.from ?? this._account.address,
				...e
			});
		}
		let s = t$18(i);
		return await this._client.estimateGas({
			account: i.from ?? this._account.address,
			...s
		});
	}
	handleSwitchEthereumChain(e) {
		let t;
		if (!e.params || !Array.isArray(e.params)) throw new d$5(`Invalid params for ${e.method}`, 4200);
		if ("string" == typeof e.params[0]) t = e.params[0];
		else {
			if (!("chainId" in e.params[0]) || "string" != typeof e.params[0].chainId) throw new d$5(`Invalid params for ${e.method}`, 4200);
			t = e.params[0].chainId;
		}
		this.internalSwitchEthereumChain(t);
	}
	async handleIFrameRpc(e) {
		try {
			let t = await this._privyInternal.getAccessTokenInternal();
			if (!t) throw Error("Missing privy token. User must be logged in");
			this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_started", {
				method: e.method,
				address: this._account.address
			});
			let a = this._account;
			if (e$20(a)) {
				let { data: r } = await n$11({
					context: {
						app: this._appApi,
						fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
						getCompiledPath: (...e) => this._privyInternal.getPath(...e),
						signRequest: ({ message: e }) => this._walletProxy.signWithUserSigner({
							accessToken: t,
							message: e
						})
					},
					account: a,
					rpcRequest: {
						chainType: "ethereum",
						request: e
					}
				});
				return r;
			}
			try {
				await this._walletProxy.connect({
					entropyId: this._entropyId,
					entropyIdVerifier: this._entropyIdVerifier,
					accessToken: t
				});
			} catch (e) {
				let a = E$3(e);
				if (a && "privy" === this._account.recovery_method) await this._walletProxy.recover({
					entropyId: this._entropyId,
					entropyIdVerifier: this._entropyIdVerifier,
					accessToken: t
				});
				else {
					if (!a || !this._onNeedsRecovery) throw e;
					{
						let e;
						await new Promise((async (t, a) => {
							e = setTimeout((() => a(new e$21({
								code: "embedded_wallet_recovery_error",
								error: "User-owned recovery timed out"
							}))), 12e4), await this._onNeedsRecovery?.({
								recoveryMethod: this._account.recovery_method,
								onRecovered: () => t(!0)
							});
						})).finally((() => clearTimeout(e)));
					}
				}
			}
			return (await this._walletProxy.rpcWallet({
				accessToken: t,
				request: e,
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				hdWalletIndex: this._account.wallet_index,
				chainType: "ethereum"
			})).response.data;
		} catch (t) {
			console.error(t);
			let a = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: e.method,
				address: this._account.address,
				error: a
			}), new e$21({
				code: "embedded_wallet_request_error",
				error: a
			});
		}
	}
	async handleJsonRpc(e) {
		return this._client.request(e);
	}
	requireTempoClient() {
		if (!c$3(this._chainId)) throw new d$5(`Cannot send a Tempo (type 118) transaction on chain ${this._chainId}`, 4901);
		return this._client;
	}
	toJSON() {
		return `PrivyEIP1193Provider { address: '${this._account.address}', chainId: ${this._chainId}, request: [Function] }`;
	}
	constructor({ walletProxy: e, privyInternal: t, account: a, entropyId: r, entropyIdVerifier: i, chains: s, onNeedsRecovery: n, chainId: o = s[0].id, appApi: h }) {
		super(), this._walletProxy = e, this._privyInternal = t, this._account = a, this._entropyId = r, this._entropyIdVerifier = i, this._chainId = o, this._chains = s, this._onNeedsRecovery = n, this._client = o$19(o, s, { rpcUrls: [] }, { appId: h.appId }), this._appApi = h;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/solana/isVersionedTransaction.mjs
function n$10(n) {
	return "version" in n;
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/solana/getWalletPublicKeyFromTransaction.mjs
function e$11(e, t) {
	let n = (n$10(e) ? e.message : e.compileMessage()).staticAccountKeys.find(((o) => o.toBase58() === t));
	if (!n) throw Error(`Transaction does not contain public key ${t}`);
	return n;
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/embedded/EmbeddedSolanaWalletProvider.mjs
var n$9 = class {
	async request(t) {
		if (!await this._privyInternal.getAccessTokenInternal()) throw new e$21({
			error: "Missing access token",
			code: "attempted_rpc_call_before_logged_in"
		});
		switch (t.method) {
			case "signAndSendTransaction": return await this.handleSignAndSendTransaction(t);
			case "signTransaction": return await this.handleSignTransaction(t);
			default: return await this.handleIFrameRpc(t);
		}
	}
	get _publicKey() {
		return this._account.address;
	}
	async connectAndRecover(t) {
		if ("privy-v2" !== this._account.recovery_method) try {
			await this._proxy.connect({
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				accessToken: t
			});
		} catch (r) {
			let a = E$3(r);
			if (a && "privy" === this._account.recovery_method) await this._proxy.recover({
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				accessToken: t
			});
			else {
				if (!a || !this._onNeedsRecovery) throw r;
				{
					let t;
					await new Promise((async (r, a) => {
						t = setTimeout((() => a(new e$21({
							code: "embedded_wallet_recovery_error",
							error: "User-owned recovery timed out"
						}))), 12e4), await this._onNeedsRecovery?.({
							recoveryMethod: this._account.recovery_method,
							onRecovered: () => r(!0)
						});
					})).finally((() => clearTimeout(t)));
				}
			}
		}
	}
	async signMessageRpc(e, t) {
		let r = this._account;
		if (!e$20(r)) return (await this._proxy.rpcWallet({
			accessToken: t,
			request: e,
			chainType: "solana",
			hdWalletIndex: this._account.wallet_index,
			entropyId: this._entropyId,
			entropyIdVerifier: this._entropyIdVerifier
		})).response.data;
		{
			let { data: a } = await n$11({
				context: {
					app: this._app,
					fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
					getCompiledPath: (...e) => this._privyInternal.getPath(...e),
					signRequest: ({ message: e }) => this._proxy.signWithUserSigner({
						accessToken: t,
						message: e
					})
				},
				account: r,
				rpcRequest: {
					chainType: "solana",
					request: e
				}
			});
			return { signature: a };
		}
	}
	async handleIFrameRpc(t) {
		try {
			let e = await this._privyInternal.getAccessTokenInternal();
			if (!e) throw Error("Missing privy token. User must be logged in");
			return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_started", {
				method: t.method,
				address: this._account.address
			}), await this.connectAndRecover(e), await this.signMessageRpc(t, e);
		} catch (r) {
			console.error(r);
			let a = r instanceof Error ? r.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: t.method,
				address: this._account.address,
				error: a
			}), new e$21({
				code: "embedded_wallet_request_error",
				error: a
			});
		}
	}
	async handleSignAndSendTransaction(a) {
		try {
			let e = await this._privyInternal.getAccessTokenInternal();
			if (!e) throw Error("Missing privy token. User must be logged in");
			this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_started", {
				method: a.method,
				address: this._account.address
			}), await this.connectAndRecover(e);
			let { transaction: s, connection: i, options: n } = a.params, o = e$11(s, this._account.address), c = n$10(s) ? Buffer.from(s.message.serialize()) : s.serializeMessage(), { signature: d } = await this.signMessageRpc({
				method: "signMessage",
				params: { message: c.toString("base64") }
			}, e);
			return s.addSignature(o, Buffer.from(d, "base64")), { signature: await i.sendRawTransaction(s.serialize(), n) };
		} catch (t) {
			console.error(t);
			let r = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: a.method,
				address: this._account.address,
				error: r
			}), new e$21({
				code: "embedded_wallet_request_error",
				error: r
			});
		}
	}
	async handleSignTransaction(a) {
		try {
			let e = await this._privyInternal.getAccessTokenInternal();
			if (!e) throw Error("Missing privy token. User must be logged in");
			this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_started", {
				method: a.method,
				address: this._account.address
			}), await this.connectAndRecover(e);
			let { transaction: s } = a.params, i = e$11(s, this._account.address), n = n$10(s) ? Buffer.from(s.message.serialize()) : s.serializeMessage(), { signature: o } = await this.signMessageRpc({
				method: "signMessage",
				params: { message: n.toString("base64") }
			}, e);
			return s.addSignature(i, Buffer.from(o, "base64")), { signedTransaction: s };
		} catch (t) {
			console.error(t);
			let r = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: a.method,
				address: this._account.wallet_index,
				error: r
			}), new e$21({
				code: "embedded_wallet_request_error",
				error: r
			});
		}
	}
	toJSON() {
		return `PrivyEmbeddedSolanaProvider { address: '${this._account.address}', request: [Function] }`;
	}
	constructor({ proxy: e, privyInternal: t, account: r, entropyId: a, entropyIdVerifier: s, onNeedsRecovery: i, app: n }) {
		this._proxy = e, this._privyInternal = t, this._account = r, this._entropyId = a, this._entropyIdVerifier = s, this._onNeedsRecovery = i, this._app = n;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/EmbeddedWalletApi.mjs
var y$2 = class {
	setMessagePoster(e) {
		this._proxy = new h$3(e, this._mfaPromises), this._mfa.setProxy(this._proxy);
	}
	async signWithUserSigner(e) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		let r = await this._privyInternal.getAccessTokenInternal();
		if (!r) throw new e$21({
			error: "User must be logged in to sign a message with the user signer",
			code: "user_signer_sign_error"
		});
		let { signature: o } = await this._proxy.signWithUserSigner({
			accessToken: r,
			message: e.message
		});
		return { signature: o };
	}
	async add(e) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		if ("user-controlled-server-wallets-only" === this._privyInternal.config?.embedded_wallet_config.mode) await t$19({
			context: {
				app: this._appApi,
				fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
				getCompiledPath: (...e) => this._privyInternal.getPath(...e)
			},
			chainType: e.chainType
		});
		else {
			let r = await this._privyInternal.getAccessTokenInternal();
			if (!r) throw new e$21({
				error: "User must be logged in to create an embedded wallet",
				code: "embedded_wallet_creation_error"
			});
			await this._proxy.addWallet({
				accessToken: r,
				...e
			});
		}
		let { user: r } = await this._privyInternal.refreshSession();
		return { user: r };
	}
	async getBitcoinProvider({ wallet: e, entropyId: r, entropyIdVerifier: t, recoveryPassword: i, recoveryAccessToken: d, recoverySecretOverride: a }) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		if (!await this._privyInternal.getAccessTokenInternal()) throw Error("User must be logged in to create an embedded wallet");
		return e$20(e) || await this._load({
			entropyId: r,
			entropyIdVerifier: t,
			wallet: e,
			recoveryPassword: i,
			recoveryAccessToken: d,
			recoverySecretOverride: a
		}), new r$18({
			account: e,
			privyInternal: this._privyInternal,
			proxy: this._proxy,
			entropyId: r,
			entropyIdVerifier: t
		});
	}
	async create({ password: e, recoveryMethod: r, recoveryToken: o, recoveryKey: i, recoverySecretOverride: a, iCloudRecordNameOverride: s, solanaAccount: n, skipCallbacks: c, idempotencyKey: l }) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		if ("user-controlled-server-wallets-only" === this._privyInternal.config?.embedded_wallet_config.mode) {
			if (r && !r.startsWith("privy")) throw new e$21({
				error: "User-controlled server wallets do not support custom recovery methods",
				code: "embedded_wallet_creation_error"
			});
			await t$19({
				context: {
					app: this._appApi,
					fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
					getCompiledPath: (...e) => this._privyInternal.getPath(...e)
				},
				chainType: "ethereum",
				idempotencyKey: l
			});
		} else {
			let t;
			if (t = r || (e ? "user-passcode" : "privy"), e && "string" != typeof e) throw Error("Invalid recovery password, must be a string");
			if ("privy" === t && this._privyInternal.config?.embedded_wallet_config.require_user_password_on_create) throw Error("Password not provided yet is required by App configuration");
			let d = await this._privyInternal.getAccessTokenInternal();
			if (!d) throw Error("User must be logged in to create an embedded wallet");
			let { address: c } = await this._proxy.create({
				accessToken: d,
				recoveryMethod: t,
				recoveryKey: i,
				recoveryPassword: e,
				recoveryAccessToken: o,
				recoverySecretOverride: a,
				iCloudRecordNameOverride: s,
				solanaAddress: n?.address
			});
			if (!c) throw Error("Failed to create wallet");
		}
		return await this._privyInternal.refreshSession(c);
	}
	async createSolana(e) {
		if (!this._proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_creation_error"
		});
		if ("user-controlled-server-wallets-only" === this._privyInternal.config?.embedded_wallet_config.mode) await t$19({
			context: {
				app: this._appApi,
				fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
				getCompiledPath: (...e) => this._privyInternal.getPath(...e)
			},
			chainType: "solana",
			idempotencyKey: e?.idempotencyKey
		});
		else {
			let r = await this._privyInternal.getAccessTokenInternal();
			if (!r) throw new e$21({
				error: "User must be logged in to create an embedded wallet",
				code: "embedded_wallet_creation_error"
			});
			e?.ethereumAccount && await this.getProvider(e.ethereumAccount);
			let { publicKey: o } = await this._proxy.createSolana({
				accessToken: r,
				ethereumAddress: e?.ethereumAccount?.address
			});
			if (!o) throw new e$21({
				error: "Failed to create wallet",
				code: "embedded_wallet_creation_error"
			});
		}
		return await this._privyInternal.refreshSession();
	}
	async delegateWallets({ delegatedWallets: e, rootWallet: r }) {
		if (!this._proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_creation_error"
		});
		let o = await this._privyInternal.getAccessTokenInternal();
		if (!o) throw new e$21({
			error: "User must be logged in to create an embedded wallet",
			code: "embedded_wallet_creation_error"
		});
		await this._proxy.delegateWallets({
			accessToken: o,
			delegatedWallets: e,
			rootWallet: r
		});
	}
	async getProvider(e, r, t, o, i) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		return e$20(e) || await this._load({
			wallet: e,
			entropyId: e.address,
			entropyIdVerifier: "ethereum-address-verifier",
			recoveryPassword: r,
			recoveryKey: i,
			recoveryAccessToken: t,
			recoverySecretOverride: o
		}), new y$3({
			account: e,
			entropyId: e.address,
			entropyIdVerifier: "ethereum-address-verifier",
			privyInternal: this._privyInternal,
			chains: this._chains,
			walletProxy: this._proxy,
			appApi: this._appApi
		});
	}
	async getEthereumProvider({ wallet: e, entropyId: r, entropyIdVerifier: t, recoveryPassword: o, recoveryAccessToken: i, recoverySecretOverride: d, recoveryKey: a, onNeedsRecovery: n }) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		if (!await this._privyInternal.getAccessTokenInternal()) throw Error("User must be logged in to create an embedded wallet");
		return e$20(e) || (!n || o || i || d || a) && await this._load({
			entropyId: r,
			entropyIdVerifier: t,
			wallet: e,
			recoveryPassword: o,
			recoveryAccessToken: i,
			recoverySecretOverride: d,
			recoveryKey: a
		}), new y$3({
			account: e,
			entropyId: r,
			entropyIdVerifier: "ethereum-address-verifier",
			privyInternal: this._privyInternal,
			chains: this._chains,
			walletProxy: this._proxy,
			onNeedsRecovery: n,
			appApi: this._appApi
		});
	}
	async getSolanaProvider(e, r, o, i, d, a, n) {
		if (!this._proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return e$20(e) || (!n || i || d || a) && await this._load({
			wallet: e,
			entropyId: r,
			entropyIdVerifier: o,
			recoveryPassword: i,
			recoveryAccessToken: d,
			recoverySecretOverride: a
		}), new n$9({
			account: e,
			privyInternal: this._privyInternal,
			proxy: this._proxy,
			entropyId: r,
			entropyIdVerifier: o,
			onNeedsRecovery: n,
			app: this._appApi
		});
	}
	async setRecovery(e) {
		let { wallet: r, ...o } = e;
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		if (e$20(r)) throw new e$21({
			error: "This wallet does not support setting recovery methods",
			code: "unsupported_recovery_method"
		});
		n$15({
			currentRecoveryMethod: r.recovery_method,
			upgradeToRecoveryMethod: "icloud-native" === o.recoveryMethod ? "icloud" : o.recoveryMethod
		}), await this._load("solana" === r.chain_type ? {
			wallet: r,
			entropyId: r.address,
			entropyIdVerifier: "solana-address-verifier"
		} : {
			wallet: r,
			entropyId: r.address,
			entropyIdVerifier: "ethereum-address-verifier"
		});
		let i = await this._privyInternal.getAccessTokenInternal();
		if (!i) throw Error("User must be logged in to interact with embedded wallets");
		let d = r.recovery_method;
		this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_set_recovery_started", {
			address: r.address,
			target_recovery_method: o.recoveryMethod,
			existing_recovery_method: d
		});
		try {
			let e;
			if ("user-passcode" === o.recoveryMethod) e = {
				recoveryMethod: "user-passcode",
				recoveryPassword: o.password
			};
			else if ("google-drive" === o.recoveryMethod) e = {
				recoveryMethod: "google-drive",
				recoveryAccessToken: o.recoveryAccessToken
			};
			else if ("icloud" === o.recoveryMethod) e = {
				recoveryMethod: "icloud",
				recoveryAccessToken: o.recoveryAccessToken
			};
			else if ("icloud-native" === o.recoveryMethod) e = {
				recoveryMethod: "icloud-native",
				iCloudRecordNameOverride: o.iCloudRecordNameOverride,
				recoverySecretOverride: o.recoverySecretOverride
			};
			else if ("recovery-encryption-key" === o.recoveryMethod) e = {
				recoveryMethod: "recovery-encryption-key",
				recoveryKey: o.recoveryKey
			};
			else {
				if ("privy" !== o.recoveryMethod) throw Error(`Unknown recovery method: ${o.recoveryMethod}`);
				e = { recoveryMethod: "privy" };
			}
			await this._proxy.setRecovery({
				accessToken: i,
				entropyId: r.address,
				entropyIdVerifier: "solana" === r.chain_type ? "solana-address-verifier" : "ethereum-address-verifier",
				...e
			}), this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_set_recovery_completed", {
				address: r.address,
				target_recovery_method: o.recoveryMethod,
				existing_recovery_method: d
			});
			let { user: t } = await this._privyInternal.refreshSession();
			return {
				user: t,
				provider: "ethereum" !== r.chain_type ? null : new y$3({
					account: r,
					entropyId: r.address,
					entropyIdVerifier: "ethereum-address-verifier",
					privyInternal: this._privyInternal,
					chains: this._chains,
					walletProxy: this._proxy,
					appApi: this._appApi
				})
			};
		} catch (e) {
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_set_recovery_failed", {
				address: r.address,
				recovery_method: r.recovery_method,
				error: e instanceof Error ? e.message : "Unable to recover wallet"
			}), e;
		}
	}
	getURL() {
		let e = new URL(`${this._privyInternal.baseUrl}/apps/${this._privyInternal.appId}/embedded-wallets`);
		return this._privyInternal.caid && e.searchParams.append("caid", this._privyInternal.caid), this._privyInternal.appClientId && e.searchParams.append("client_id", this._privyInternal.appClientId), e.href;
	}
	get chains() {
		return this._chains;
	}
	onMessage(e) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		return this._proxy.handleEmbeddedWalletMessages(e);
	}
	reload() {
		this._proxy ? this._proxy.reload() : this._privyInternal.logger.warn("Attempted to reload proxy before initialized");
	}
	async ping(e) {
		try {
			if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
			return await this._proxy.ping(e), !0;
		} catch (e) {
			return this._privyInternal.logger.debug(e), !1;
		}
	}
	async _load({ entropyId: e, entropyIdVerifier: r, wallet: t, recoveryPassword: o, recoveryKey: d, recoveryAccessToken: a, recoverySecretOverride: s }) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		let n = await this._privyInternal.getAccessTokenInternal();
		if (!n) throw Error("User must be logged in to interact with embedded wallets");
		try {
			return await this._proxy.connect({
				accessToken: n,
				entropyId: e,
				entropyIdVerifier: r
			}), e;
		} catch (c) {
			if (E$3(c)) try {
				if ("privy" === t.recovery_method) {
					this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
						address: t.address,
						recovery_method: t.recovery_method
					});
					let o = await this._proxy.recover({
						accessToken: n,
						entropyId: e,
						entropyIdVerifier: r
					});
					return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
						address: t.address,
						recovery_method: t.recovery_method
					}), o.entropyId;
				}
				if ("user-passcode" === t.recovery_method && o) {
					this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
						address: t.address,
						recovery_method: t.recovery_method
					});
					let i = await this._proxy.recover({
						accessToken: n,
						recoveryPassword: o,
						entropyId: e,
						entropyIdVerifier: r
					});
					return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
						address: t.address,
						recovery_method: t.recovery_method
					}), i.entropyId;
				}
				if (["google-drive", "icloud"].includes(t.recovery_method) && a) {
					this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
						address: t.address,
						recovery_method: t.recovery_method
					});
					let o = await this._proxy.recover({
						accessToken: n,
						recoveryAccessToken: a,
						entropyId: e,
						entropyIdVerifier: r
					});
					return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
						address: t.address,
						recovery_method: t.recovery_method
					}), o.entropyId;
				}
				if ("icloud" === t.recovery_method && s) {
					this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
						address: t.address,
						recovery_method: "icloud-native"
					});
					let o = await this._proxy.recover({
						accessToken: n,
						recoverySecretOverride: s,
						entropyId: e,
						entropyIdVerifier: r
					});
					return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
						address: t.address,
						recovery_method: "icloud-native"
					}), o.entropyId;
				}
				if ("recovery-encryption-key" === t.recovery_method && d) {
					this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
						address: t.address,
						recovery_method: t.recovery_method
					});
					let o = await this._proxy.recover({
						accessToken: n,
						recoveryKey: d,
						entropyId: e,
						entropyIdVerifier: r
					});
					return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
						address: t.address,
						recovery_method: t.recovery_method
					}), o.entropyId;
				}
			} catch (r) {
				throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_failed", {
					address: t.address,
					recovery_method: t.recovery_method,
					error: r instanceof Error ? r.message : `Unable to recover wallet: ${e}`
				}), r;
			}
			throw c;
		}
	}
	constructor(t, o, i, d, a, s) {
		if (this._chains = Array.from(H$1), this._privyInternal = t, o && (this._proxy = new h$3(o, a), d.setProxy(this._proxy)), i) {
			let e = t$23(i);
			this._chains = e;
		}
		this._mfa = d, this._mfaPromises = a, this._appApi = s;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/MfaPromises.mjs
var r$11 = class extends eventemitter3_default {
	constructor() {
		super(), this.rootPromise = { current: null }, this.submitPromise = { current: null };
	}
};
//#endregion
//#region node_modules/fetch-retry/dist/fetch-retry.umd.js
var require_fetch_retry_umd = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(global, factory) {
		typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.fetchRetry = factory());
	})(exports, (function() {
		"use strict";
		var fetchRetry = function(fetch, defaults) {
			defaults = defaults || {};
			if (typeof fetch !== "function") throw new ArgumentError("fetch must be a function");
			if (typeof defaults !== "object") throw new ArgumentError("defaults must be an object");
			if (defaults.retries !== void 0 && !isPositiveInteger(defaults.retries)) throw new ArgumentError("retries must be a positive integer");
			if (defaults.retryDelay !== void 0 && !isPositiveInteger(defaults.retryDelay) && typeof defaults.retryDelay !== "function") throw new ArgumentError("retryDelay must be a positive integer or a function returning a positive integer");
			if (defaults.retryOn !== void 0 && !Array.isArray(defaults.retryOn) && typeof defaults.retryOn !== "function") throw new ArgumentError("retryOn property expects an array or function");
			defaults = Object.assign({
				retries: 3,
				retryDelay: 1e3,
				retryOn: []
			}, defaults);
			return function fetchRetry(input, init) {
				var retries = defaults.retries;
				var retryDelay = defaults.retryDelay;
				var retryOn = defaults.retryOn;
				if (init && init.retries !== void 0) if (isPositiveInteger(init.retries)) retries = init.retries;
				else throw new ArgumentError("retries must be a positive integer");
				if (init && init.retryDelay !== void 0) if (isPositiveInteger(init.retryDelay) || typeof init.retryDelay === "function") retryDelay = init.retryDelay;
				else throw new ArgumentError("retryDelay must be a positive integer or a function returning a positive integer");
				if (init && init.retryOn) if (Array.isArray(init.retryOn) || typeof init.retryOn === "function") retryOn = init.retryOn;
				else throw new ArgumentError("retryOn property expects an array or function");
				return new Promise(function(resolve, reject) {
					var wrappedFetch = function(attempt) {
						fetch(typeof Request !== "undefined" && input instanceof Request ? input.clone() : input, init).then(function(response) {
							if (Array.isArray(retryOn) && retryOn.indexOf(response.status) === -1) resolve(response);
							else if (typeof retryOn === "function") try {
								return Promise.resolve(retryOn(attempt, null, response)).then(function(retryOnResponse) {
									if (retryOnResponse) retry(attempt, null, response);
									else resolve(response);
								}).catch(reject);
							} catch (error) {
								reject(error);
							}
							else if (attempt < retries) retry(attempt, null, response);
							else resolve(response);
						}).catch(function(error) {
							if (typeof retryOn === "function") try {
								Promise.resolve(retryOn(attempt, error, null)).then(function(retryOnResponse) {
									if (retryOnResponse) retry(attempt, error, null);
									else reject(error);
								}).catch(function(error) {
									reject(error);
								});
							} catch (error) {
								reject(error);
							}
							else if (attempt < retries) retry(attempt, error, null);
							else reject(error);
						});
					};
					function retry(attempt, error, response) {
						var delay = typeof retryDelay === "function" ? retryDelay(attempt, error, response) : retryDelay;
						setTimeout(function() {
							wrappedFetch(++attempt);
						}, delay);
					}
					wrappedFetch(0);
				});
			};
		};
		function isPositiveInteger(value) {
			return Number.isInteger(value) && value >= 0;
		}
		function ArgumentError(message) {
			this.name = "ArgumentError";
			this.message = message;
		}
		return fetchRetry;
	}));
}));
//#endregion
//#region node_modules/@privy-io/api-base/dist/esm/constants/error-codes.mjs
var _$1, I$1 = ((_$1 = {}).OAUTH_ACCOUNT_SUSPENDED = "oauth_account_suspended", _$1.MISSING_OR_INVALID_PRIVY_APP_ID = "missing_or_invalid_privy_app_id", _$1.MISSING_OR_INVALID_PRIVY_CLIENT_ID = "missing_or_invalid_privy_client_id", _$1.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID = "missing_or_invalid_privy_account_id", _$1.MISSING_OR_INVALID_TOKEN = "missing_or_invalid_token", _$1.MISSING_MFA_ENROLLMENT = "missing_mfa_enrollment", _$1.MISSING_OR_INVALID_MFA = "missing_or_invalid_mfa", _$1.EXPIRED_OR_INVALID_MFA_TOKEN = "expired_or_invalid_mfa_token", _$1.INVALID_DATA = "invalid_data", _$1.INVALID_CREDENTIALS = "invalid_credentials", _$1.INVALID_CAPTCHA = "invalid_captcha", _$1.LINKED_TO_ANOTHER_USER = "linked_to_another_user", _$1.ALLOWLIST_REJECTED = "allowlist_rejected", _$1.CANNOT_UNLINK_EMBEDDED_WALLET = "cannot_unlink_embedded_wallet", _$1.CANNOT_UNLINK_SOLE_ACCOUNT = "cannot_unlink_sole_account", _$1.CANNOT_LINK_MORE_OF_TYPE = "cannot_link_more_of_type", _$1.LINKED_ACCOUNT_NOT_FOUND = "linked_account_not_found", _$1.TOO_MANY_REQUESTS = "too_many_requests", _$1.RESOURCE_CONFLICT = "resource_conflict", _$1.INVALID_ORIGIN = "invalid_origin", _$1.MISSING_ORIGIN = "missing_origin", _$1.INVALID_NATIVE_APP_ID = "invalid_native_app_id", _$1.TOKEN_ALREADY_USED = "token_already_used", _$1.ALREADY_LOGGED_OUT = "already_logged_out", _$1.NOT_SUPPORTED = "not_supported", _$1.USER_UNSUBSCRIBED = "user_unsubscribed", _$1.MAX_APPS_REACHED = "max_apps_reached", _$1.USER_LIMIT_REACHED = "max_accounts_reached", _$1.DEVICE_REVOKED = "device_revoked", _$1.WALLET_PASSWORD_EXISTS = "wallet_password_exists", _$1.OAUTH_STATE_MISMATCH = "oauth_state_mismatch", _$1.MAX_DENYLIST_ENTRIES_REACHED = "max_denylist_entries_reached", _$1.MAX_TEST_ACCOUNTS_REACHED = "max_test_accounts_reached", _$1.DISALLOWED_LOGIN_METHOD = "disallowed_login_method", _$1.DISALLOWED_PLUS_EMAIL = "disallowed_plus_email", _$1.DISALLOWED_RECOVERY_METHOD = "disallowed_recovery_method", _$1.LEGACY_DASHBOARD_LOGIN_CONFIGURATION = "legacy_dashboard_login_configuration", _$1.CANNOT_SET_PASSWORD = "cannot_set_password", _$1.INVALID_PKCE_PARAMETERS = "invalid_pkce_parameters", _$1.INVALID_APP_URL_SCHEME_CONFIGURATION = "invalid_app_url_scheme_configuration", _$1.CROSS_APP_CONNECTION_NOT_ALLOWED = "cross_app_connection_not_allowed", _$1.USER_DOES_NOT_EXIST = "user_does_not_exist", _$1.ALREADY_EXISTS = "resource_already_exists", _$1.ACCOUNT_TRANSFER_REQUIRED = "account_transfer_required", _$1.USER_HAS_NOT_DELEGATED_WALLET = "user_has_not_delegated_wallet", _$1.FEATURE_NOT_ENABLED = "feature_not_enabled", _$1.INSUFFICIENT_FUNDS = "insufficient_funds", _$1.TRANSACTION_BROADCAST_FAILURE = "transaction_broadcast_failure", _$1.TRANSACTION_EXECUTION_FAILURE = "transaction_execution_failure", _$1.INVALID_SOLANA_TRANSACTION = "invalid_solana_transaction", _$1.INVALID_POLICY_FORMAT = "invalid_policy_format", _$1.INVALID_AGGREGATION_FORMAT = "invalid_aggregation_format", _$1.POLICY_VIOLATION = "policy_violation", _$1.AUTHORIZATION_KEY_HAS_ASSOCIATED_WALLETS = "authorization_key_has_associated_wallets", _$1.COMPLIANCE_BLOCKED = "compliance_blocked", _$1.INVALID_REQUEST = "invalid_request", _$1.SIGNUP_DISABLED = "signup_disabled", _$1.INVALID_STATE = "invalid_state", _$1);
//#endregion
//#region node_modules/js-cookie/dist/js.cookie.mjs
var import_fetch_retry_umd = /* @__PURE__ */ __toESM(require_fetch_retry_umd(), 1);
/*! js-cookie v3.0.8 | MIT */
function assign(target) {
	for (var i = 1; i < arguments.length; i++) {
		var source = arguments[i];
		for (var key in source) {
			if (key === "__proto__") continue;
			target[key] = source[key];
		}
	}
	return target;
}
var defaultConverter = {
	read: function(value) {
		if (value[0] === "\"") value = value.slice(1, -1);
		return value.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
	},
	write: function(value) {
		return encodeURIComponent(value).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
	}
};
function init(converter, defaultAttributes) {
	function set(name, value, attributes) {
		if (typeof document === "undefined") return;
		attributes = assign({}, defaultAttributes, attributes);
		if (typeof attributes.expires === "number") attributes.expires = new Date(Date.now() + attributes.expires * 864e5);
		if (attributes.expires) attributes.expires = attributes.expires.toUTCString();
		name = encodeURIComponent(name).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
		var stringifiedAttributes = "";
		for (var attributeName in attributes) {
			if (!attributes[attributeName]) continue;
			stringifiedAttributes += "; " + attributeName;
			if (attributes[attributeName] === true) continue;
			stringifiedAttributes += "=" + attributes[attributeName].split(";")[0];
		}
		return document.cookie = name + "=" + converter.write(value, name) + stringifiedAttributes;
	}
	function get(name) {
		if (typeof document === "undefined" || arguments.length && !name) return;
		var cookies = document.cookie ? document.cookie.split("; ") : [];
		var jar = {};
		for (var i = 0; i < cookies.length; i++) {
			var parts = cookies[i].split("=");
			var value = parts.slice(1).join("=");
			try {
				var found = decodeURIComponent(parts[0]);
				if (!(found in jar)) jar[found] = converter.read(value, found);
				if (name === found) break;
			} catch (_e) {}
		}
		return name ? jar[name] : jar;
	}
	return Object.create({
		set,
		get,
		remove: function(name, attributes) {
			set(name, "", assign({}, attributes, { expires: -1 }));
		},
		withAttributes: function(attributes) {
			return init(this.converter, assign({}, this.attributes, attributes));
		},
		withConverter: function(converter) {
			return init(assign({}, this.converter, converter), this.attributes);
		}
	}, {
		attributes: { value: Object.freeze(defaultAttributes) },
		converter: { value: Object.freeze(converter) }
	});
}
var api = init(defaultConverter, { path: "/" });
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/session/keys.mjs
var r$10 = "privy:active-user", e$10 = "privy:saved-users", i$10 = (r) => r ? `privy:${r}:token` : "privy:token", p$5 = (r) => r ? `privy:${r}:pat` : "privy:pat", v$1 = (r) => r ? `privy:${r}:refresh_token` : "privy:refresh_token", y$1 = (r) => r ? `privy:${r}:id-token` : "privy:id-token", t$14 = (r) => r ? `privy-${r}-token` : "privy-token", o$8 = (r) => r ? `privy-${r}-refresh-token` : "privy-refresh-token", n$8 = (r) => r ? `privy-${r}-id-token` : "privy-id-token", s$6 = (r) => r ? `privy-${r}-session` : "privy-session";
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/allSettled.mjs
var e$9 = Promise.allSettled.bind(Promise) ?? ((e) => Promise.all(e.map(((e) => e.then(((e) => ({
	status: "fulfilled",
	value: e
}))).catch(((e) => ({
	status: "rejected",
	reason: e
})))))));
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/Session.mjs
var k$1 = class extends eventemitter3_default {
	set isUsingServerCookies(e) {
		this._isUsingServerCookies = e;
	}
	async getCustomerAccessToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(i$10(e));
		try {
			return "string" == typeof t ? new t$37(t).value : null;
		} catch (e) {
			return console.error(e), await this.destroyLocalState({ reason: "getToken_error" }), null;
		}
	}
	async getPrivyAccessToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(p$5(e));
		try {
			return "string" == typeof t ? new t$37(t).value : null;
		} catch (e) {
			return console.error(e), await this.destroyLocalState({ reason: "getToken_error" }), null;
		}
	}
	async getRefreshToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(v$1(e));
		return "string" == typeof t ? t : null;
	}
	async getIdentityToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(y$1(e));
		return "string" == typeof t ? t : null;
	}
	async mightHaveServerCookies() {
		try {
			let e = await this.getActiveUserId(), t = api.get(s$6(e));
			if (void 0 !== t && t.length > 0) return !0;
			let r = api.get(s$6(null));
			return void 0 !== r && r.length > 0;
		} catch (e) {
			console.error(e);
		}
		return !1;
	}
	async hasRefreshCredentials(e, t) {
		return await this.mightHaveServerCookies() || "string" == typeof e && "string" == typeof t;
	}
	tokenIsActive(e) {
		if (!e) return !1;
		let t = t$37.parse(e);
		return null !== t && !t.isExpired(30);
	}
	async destroyLocalState(e) {
		let t = await this.getActiveUserId(), r = [
			this._storage.del(i$10(null)),
			this._storage.del(p$5(null)),
			this._storage.del(v$1(null)),
			this._storage.del(y$1(null)),
			this._storage.del(this.GUEST_CREDENTIAL_STORAGE_KEY),
			this._storage.del(r$10)
		];
		t && r.push(this._storage.del(i$10(t)), this._storage.del(p$5(t)), this._storage.del(v$1(t)), this._storage.del(y$1(t)), this.removeSavedUserId(t)), await e$9(r), api.remove(t$14(null)), api.remove(o$8(null)), api.remove(n$8(null)), api.remove(s$6(null)), t && (api.remove(t$14(t)), api.remove(o$8(t)), api.remove(n$8(t)), api.remove(s$6(t))), e?.reason && this.emit("storage_cleared", { reason: e.reason });
	}
	async storeCustomerAccessToken(e) {
		let t = await this.getActiveUserId();
		await this.storeCustomerAccessTokenForUser(t, e);
	}
	async storeCustomerAccessTokenForUser(e, t) {
		let r = i$10(e), a = t$14(e);
		if ("string" == typeof t) {
			let e = await this._storage.get(r);
			if (await this._storage.put(r, t), !this._isUsingServerCookies) {
				let e = t$37.parse(t)?.expiration;
				api.set(a, t, {
					sameSite: "Strict",
					secure: !0,
					expires: e ? /* @__PURE__ */ new Date(1e3 * e) : void 0
				});
			}
			e !== t && this.emit("token_stored", { cookiesEnabled: this._isUsingServerCookies });
		} else {
			let e = await this._storage.get(r);
			await this._storage.del(r), api.remove(a), null !== e && this.emit("token_cleared", { reason: "set_with_non_string_value" });
		}
	}
	async storePrivyAccessToken(e) {
		let t = await this.getActiveUserId();
		await this.storePrivyAccessTokenForUser(t, e);
	}
	async storePrivyAccessTokenForUser(e, t) {
		let s = p$5(e);
		"string" == typeof t ? await this._storage.put(s, t) : await this._storage.del(s);
	}
	async storeRefreshTokenForUser(e, t) {
		let r = v$1(e), i = o$8(e), o = s$6(e);
		"string" == typeof t ? (await this._storage.put(r, t), this._isUsingServerCookies || (api.set(o, "t", {
			sameSite: "Strict",
			secure: !0,
			expires: 30
		}), api.set(i, t, {
			sameSite: "Strict",
			secure: !0,
			expires: 30
		})), this.emit("refresh_token_stored", { cookiesEnabled: this._isUsingServerCookies })) : (await this._storage.del(r), api.remove(i), api.remove(o), this.emit("refresh_token_cleared", { reason: "set_with_non_string_value" }));
	}
	async updateWithTokensResponse(e) {
		let t = e.user.id, s = (await e$9([
			this.storeCustomerAccessTokenForUser(t, e.token),
			this.storePrivyAccessTokenForUser(t, e.privy_access_token),
			this.storeRefreshTokenForUser(t, e.refresh_token),
			this.storeIdentityTokenForUser(t, e.identity_token)
		])).filter(((e) => "rejected" === e.status));
		if (s.length > 0) return void this.emit("error_storing_tokens", s.map(((e) => String(e.reason))).join(", "));
		let r = (await e$9([
			this.storeCustomerAccessTokenForUser(null, e.token),
			this.storePrivyAccessTokenForUser(null, e.privy_access_token),
			this.storeRefreshTokenForUser(null, e.refresh_token),
			this.storeIdentityTokenForUser(null, e.identity_token)
		])).filter(((e) => "rejected" === e.status));
		if (r.length > 0) return void this.emit("error_storing_tokens", r.map(((e) => String(e.reason))).join(", "));
		await this.storeActiveUserId(t);
		let i = (await e$9([this.processOAuthTokens(e.oauth_tokens)])).filter(((e) => "rejected" === e.status));
		i.length > 0 && this.emit("error_storing_tokens", i.map(((e) => String(e.reason))).join(", "));
	}
	async processOAuthTokens(e) {
		e && this.emit("oauth_tokens_granted", e);
	}
	async storeIdentityToken(e) {
		let t = await this.getActiveUserId();
		await this.storeIdentityTokenForUser(t, e);
	}
	async storeIdentityTokenForUser(e, t) {
		let r = y$1(e), o = n$8(e);
		if ("string" == typeof t) {
			let e = await this._storage.get(r);
			if (await this._storage.put(r, t), !this._isUsingServerCookies) {
				let e = t$37.parse(t)?.expiration;
				api.set(o, t, {
					sameSite: "Strict",
					secure: !0,
					expires: e ? /* @__PURE__ */ new Date(1e3 * e) : void 0
				});
			}
			e !== t && this.emit("identity_token_stored", { cookiesEnabled: this._isUsingServerCookies });
		} else {
			let e = await this._storage.get(r);
			await this._storage.del(r), api.remove(o), null !== e && this.emit("identity_token_cleared", { reason: "set_with_non_string_value" });
		}
	}
	async getOrCreateGuestCredential() {
		let e = await this._storage.get(this.GUEST_CREDENTIAL_STORAGE_KEY);
		if (e && "string" == typeof e) return e;
		let s = encode(crypto.getRandomValues(new Uint8Array(32)));
		return await this._storage.put(this.GUEST_CREDENTIAL_STORAGE_KEY, s), s;
	}
	async getActiveUserId() {
		let e = await this._storage.get(r$10);
		return "string" == typeof e ? e : null;
	}
	async storeActiveUserId(e) {
		let t = await this.getSavedUserIds();
		await this.storeSavedUserIds([...t, e]), await this._storage.put(r$10, e);
	}
	async getSavedUserIds() {
		let e = await this._storage.get(e$10);
		if ("string" != typeof e) return [];
		try {
			let t = JSON.parse(e), s = Array.isArray(t) ? t.filter(((e) => "string" == typeof e)) : [];
			return [...new Set(s)];
		} catch {
			return [];
		}
	}
	async storeSavedUserIds(e) {
		let t = [...new Set(e)];
		t.length > 0 ? await this._storage.put(e$10, JSON.stringify(t)) : await this._storage.del(e$10);
	}
	async removeSavedUserId(e) {
		let t = await this.getSavedUserIds();
		await this.storeSavedUserIds(t.filter(((t) => t !== e)));
	}
	async switchActiveUserId(e) {
		if (!(await this.getSavedUserIds()).includes(e)) throw new e$21({
			code: "invalid_input",
			error: "Cannot switch active user because the user ID is not saved on this device"
		});
		await this._storage.put(r$10, e);
	}
	constructor(e) {
		super(), this._isUsingServerCookies = !1, this._storage = e.storage, this.GUEST_CREDENTIAL_STORAGE_KEY = `privy:guest:${e.appId}`;
	}
};
k$1.events = [
	"storage_cleared",
	"token_cleared",
	"refresh_token_cleared",
	"identity_token_cleared",
	"token_stored",
	"refresh_token_stored",
	"identity_token_stored",
	"oauth_tokens_granted",
	"error_storing_tokens"
];
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/toAbortSignalTimeout.mjs
var t$13 = (t) => {
	let e = new AbortController();
	return setTimeout((() => e.abort()), t), e.signal;
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/toSearchParams.mjs
function r$9(r) {
	let n = new URLSearchParams();
	for (let t in r) null != r[t] && n.append(t, String(r[t]));
	return Array.from(n).length ? "?" + n.toString() : "";
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/noop.mjs
var o$7 = () => {};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/logger.mjs
var e$8 = {
	NONE: Number.NEGATIVE_INFINITY,
	ERROR: 1,
	WARN: 2,
	INFO: 3,
	DEBUG: Number.POSITIVE_INFINITY
};
var N$1 = ({ level: N, logger: o }) => ({
	get level() {
		return N;
	},
	error: e$8[N] >= e$8.ERROR ? o.error : o$7,
	warn: e$8[N] >= e$8.WARN ? o.warn : o$7,
	info: e$8[N] >= e$8.INFO ? o.info : o$7,
	debug: e$8[N] >= e$8.DEBUG ? o.debug : o$7
});
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/PrivyInternal.mjs
var d$4 = "privy:caid";
var p$4 = class {
	setCallbacks(e) {
		this.callbacks = {
			...this.callbacks,
			...e
		};
	}
	get isReady() {
		return !!this._config;
	}
	get config() {
		return this._config;
	}
	get caid() {
		return this._analyticsId;
	}
	async _initialize() {
		if (this.isReady) this.callbacks?.setIsReady?.(!0);
		else {
			if (!await this.isStorageAccessible()) throw new e$21({
				code: "storage_error",
				error: "Unable to access storage"
			});
			this._config = await this.getAppConfig(), this._config?.custom_api_url && (this.baseUrl = this._config.custom_api_url, this.session.isUsingServerCookies = !0), this.callbacks?.setIsReady?.(!0), this._sdkVersion.startsWith("react-auth:") || this.createAnalyticsEvent("sdk_initialize", {});
		}
	}
	getPath(e, { params: t, query: i }) {
		return `${this.baseUrl}${e$37(e.path, t)}${r$9(i)}`;
	}
	async fetch(e, { body: t, params: s, query: i, headers: r, onRequest: a = this._beforeRequest.bind(this) }) {
		let o = new Request(this.getPath(e, {
			params: s,
			query: i
		}), {
			method: e.method,
			body: JSON.stringify(t),
			headers: r
		}), h = await a(o), c = await this._fetch(o, h), l = await c.json();
		if (c.status > 299) throw new r$19({
			...l,
			status: c.status
		});
		return l;
	}
	async _beforeRequestWithoutInitialize(e) {
		let t = await this.session.getPrivyAccessToken() ?? await this.session.getCustomerAccessToken(), s = new Headers(e.headers);
		s.set("privy-app-id", this.appId), this.appClientId && s.set("privy-client-id", this.appClientId), s.set("privy-client", this._sdkVersion), t && s.set("Authorization", `Bearer ${t}`), s.set("Content-Type", "application/json"), s.set("Accept", "application/json");
		let i = await this._getOrGenerateClientAnalyticsId();
		return i && s.set("privy-ca-id", i), this.nativeAppIdentifier && s.set("x-native-app-identifier", this.nativeAppIdentifier), {
			signal: t$13(2e4),
			headers: s,
			credentials: "include"
		};
	}
	async beforeRequestWithoutRefresh(e) {
		return await this._initialize(), this._beforeRequestWithoutInitialize(e);
	}
	async _beforeRequest(e) {
		return await this._initialize(), await this.getAccessTokenInternal(), this.beforeRequestWithoutRefresh(e);
	}
	async getAppConfig() {
		return await this.fetch(p$16, {
			params: { app_id: this.appId },
			onRequest: this._beforeRequestWithoutInitialize.bind(this)
		});
	}
	async _getOrGenerateClientAnalyticsId() {
		if (this._analyticsId) return this._analyticsId;
		try {
			let e = await this._storage.get(d$4);
			if ("string" == typeof e && e.length > 0) return this._analyticsId = e, e;
		} catch (e) {
			this.logger.error("Unable to load clientId", e);
		}
		try {
			this._analyticsId = this._crypto.randomUUID();
		} catch (e) {
			this.logger.error("Unable to generate uuidv4", e);
		}
		if (this._analyticsId) {
			try {
				await this._storage.put(d$4, this._analyticsId);
			} catch (e) {
				this.logger.error(`Unable to store clientId: ${this._analyticsId}`, e);
			}
			return this._analyticsId;
		}
	}
	async destroyClientAnalyticsId() {
		try {
			return await this._storage.del(d$4);
		} catch (e) {
			this.logger.error("Unable to delete clientId", e);
		}
	}
	async createAnalyticsEvent(e, t) {
		try {
			await this.fetch(t$49, {
				body: {
					event_name: e,
					client_id: await this._getOrGenerateClientAnalyticsId(),
					payload: t
				},
				onRequest: this.beforeRequestWithoutRefresh.bind(this)
			});
		} catch (e) {}
	}
	async refreshSession(e = !1) {
		if (!await this.isStorageAccessible()) throw new e$21({
			code: "storage_error",
			error: "Unable to access storage"
		});
		let t = await this.session.getRefreshToken() ?? void 0, s = t ?? "key", i = this._cache.get(s);
		if (i) return this.logger.debug("[privy:refresh] found in-flight session refresh request, deduping"), await i;
		let r = this._refreshSession(t, e);
		this._cache.set(s, r);
		try {
			return await r;
		} finally {
			this._cache.delete(s);
		}
	}
	async _refreshSession(e, s) {
		let i = await this.session.getCustomerAccessToken();
		if (!await this.session.hasRefreshCredentials(i, e ?? null)) throw this.logger.debug("[privy:refresh] missing tokens, skipping request"), await this._initialize(), new r$19({
			code: I$1.MISSING_OR_INVALID_TOKEN,
			error: "No tokens found in storage",
			status: 401
		});
		try {
			this.logger.debug(`[privy:refresh] fetching: ${s$13.path}`);
			let t = await this.fetch(s$13, {
				body: { refresh_token: e },
				onRequest: this.beforeRequestWithoutRefresh.bind(this)
			}), i = t.session_update_action;
			return this.logger.debug(`[privy:refresh] response: ${i}`), "set" === i && (await this.session.updateWithTokensResponse(t), this.logger.debug("[privy:refresh] tokens stored")), "clear" === i && (await this.session.destroyLocalState(), this.logger.debug("[privy:refresh] tokens cleared"), s || this.callbacks?.setUser?.(null)), "ignore" === i && (t.token && (await this.session.storeCustomerAccessToken(t.token), this.logger.debug("[privy:refresh] token stored (CAT)")), t.privy_access_token && (await this.session.storePrivyAccessToken(t.privy_access_token), this.logger.debug("[privy:refresh] token stored (PAT)")), t.identity_token && (this.logger.debug("[privy:refresh] token stored (IDT)"), await this.session.storeIdentityToken(t.identity_token))), this.logger.debug("[privy:refresh] returning response"), s || this.callbacks?.setUser?.(t.user), t;
		} catch (e) {
			throw this.logger.debug(`[privy:refresh] error: ${e.message ?? "unknown error"}`), e instanceof r$19 && e.code === I$1.MISSING_OR_INVALID_TOKEN && (await this.session.destroyLocalState(), s || this.callbacks?.setUser?.(null)), e;
		}
	}
	async getAccessToken() {
		let [e, t] = await Promise.all([this.session.getCustomerAccessToken(), this.session.getRefreshToken()]);
		if (e && !this.session.tokenIsActive(e) && await this.session.hasRefreshCredentials(e, t)) {
			let t = await this.refreshSession(), s = await this.session.getCustomerAccessToken();
			return t.token || this.logger.debug("[privy:getAccessToken] expected token received null"), t.token === e && this.logger.debug("[privy:getAccessToken] expected new token in response received existing"), s === e && this.logger.debug("[privy:getAccessToken] expected new token in storage received existing"), t.token ?? s;
		}
		return e && !this.session.tokenIsActive(e) ? (this.logger.debug("[privy:getAccessToken] unable to refresh inactive token"), this.callbacks?.setUser?.(null), await this.session.destroyLocalState(), null) : e;
	}
	async getAccessTokenInternal() {
		let e = await this.getAccessToken();
		return await this.session.getPrivyAccessToken() ?? e;
	}
	async getIdentityToken() {
		return await this.session.getIdentityToken();
	}
	async isStorageAccessible() {
		try {
			let e = `privy:__storage__test-${this._crypto.randomUUID()}`, t = "blobby";
			await this._storage.put(e, t);
			let s = await this._storage.get(e);
			return await this._storage.del(e), s === t;
		} catch (e) {
			return this.logger.error(e), !1;
		}
	}
	constructor(t) {
		this._sdkVersion = "js-sdk-core:0.67.4", this._cache = /* @__PURE__ */ new Map(), this.logger = N$1({
			level: t.logger?.level ?? t.logLevel ?? "ERROR",
			logger: t.logger ?? console
		}), this._storage = t.storage, this._crypto = t.crypto, this._analyticsId = null, this._getOrGenerateClientAnalyticsId(), this.baseUrl = t.baseUrl ?? "https://auth.privy.io", this.appId = t.appId, this.appClientId = t.appClientId, this._sdkVersion = t.sdkVersion ?? this._sdkVersion, this.callbacks = t.callbacks, this.nativeAppIdentifier = t.nativeAppIdentifier, this.session = new k$1({
			storage: this._storage,
			isUsingServerCookies: !1,
			appId: t.appId
		}), this._fetch = (0, import_fetch_retry_umd.default)(globalThis.fetch, {
			retries: 3,
			retryDelay: (e) => 3 ** e * 500,
			retryOn: [
				408,
				409,
				425,
				500,
				502,
				503,
				504
			]
		}), this.session.on("error_storing_tokens", ((e) => {
			this.createAnalyticsEvent("error_updating_tokens_in_storage", { reason: e });
		}));
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/UserApi.mjs
var t$12 = class {
	async get() {
		let { user: r } = await this._privyInternal.refreshSession();
		return { user: r };
	}
	async acceptTerms() {
		return { user: await this._privyInternal.fetch(e$35, {}) };
	}
	constructor(r) {
		this._privyInternal = r;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/embedded-wallets.mjs
var e$6 = (e) => "wallet" === e.type && "privy" === e.wallet_client_type && "embedded" === e.connector_type;
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/getAllUserEmbeddedEthereumWallets.mjs
var t$11 = (t) => t ? t.linked_accounts.filter(e$6).filter(((e) => "ethereum" === e.chain_type)).sort(((e, t) => e.wallet_index - t.wallet_index)) : [], l$2 = (l) => t$11(l).find(((e) => 0 === e.wallet_index)) ?? null;
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/getAllUserEmbeddedSolanaWallets.mjs
var t$9 = (t) => t ? t.linked_accounts.filter(e$6).filter(((e) => "solana" === e.chain_type)).sort(((e, t) => e.wallet_index - t.wallet_index)) : [];
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/getUserEmbeddedSolanaWallet.mjs
var l$1 = (l) => t$9(l).find(((e) => 0 === e.wallet_index)) ?? null;
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/shouldCreateEmbeddedEthWallet.mjs
var t$8 = (t, l) => !("off" === l || t$11(t).length > 0 || t.linked_accounts.filter(((e) => "wallet" === e.type && "ethereum" === e.chain_type)).length > 0 && "all-users" !== l);
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/shouldCreateEmbeddedSolWallet.mjs
var l = (l, t) => !("off" === t || t$9(l).length > 0 || l.linked_accounts.filter(((e) => "wallet" === e.type && "solana" === e.chain_type)).length > 0 && "all-users" !== t);
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/maybeCreateWalletOnLogin.mjs
var o$6 = (e, t) => ({
	...e,
	is_new_user: t.is_new_user,
	oauth_tokens: t.oauth_tokens
});
var s$5 = async (s, l$5, m) => {
	let i = t$8(l$5.user, m?.ethereum?.createOnLogin ?? "off"), d = l(l$5.user, m?.solana?.createOnLogin ?? "off");
	if (i && d) {
		let t = await s.create({
			recoveryMethod: "privy",
			skipCallbacks: !0
		});
		return o$6(await s.createSolana({ ethereumAccount: l$2(t.user) ?? void 0 }), l$5);
	}
	return i ? o$6(await s.create({
		recoveryMethod: "privy",
		solanaAccount: l$1(l$5.user) ?? void 0
	}), l$5) : d ? o$6(await s.createSolana({ ethereumAccount: l$2(l$5.user) ?? void 0 }), l$5) : l$5;
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/CustomProviderApi.mjs
var i$9 = class {
	async syncWithToken(t, i, r) {
		let l = await this._privyInternal.fetch(t$48, { body: {
			token: t,
			mode: r
		} });
		await this._privyInternal.session.updateWithTokensResponse(l);
		let a = await s$5(this._embedded, l, i?.embedded);
		return this._privyInternal.callbacks?.setUser?.(a.user), a;
	}
	async linkWithToken(e) {
		await this._privyInternal.fetch(a$23, { body: { token: e } });
		let s = await this._privyInternal.refreshSession();
		return {
			user: s.user,
			identity_token: s.identity_token
		};
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/EmailApi.mjs
var a$6 = class {
	async sendCode(t, s) {
		return this._privyInternal.fetch(a$17, { body: {
			email: t,
			token: s
		} });
	}
	async loginWithCode(e, s, i, r) {
		let a = await this._privyInternal.fetch(s$16, { body: {
			email: e,
			code: s,
			mode: i
		} });
		await this._privyInternal.session.updateWithTokensResponse(a);
		let l = await s$5(this._embedded, a, r?.embedded);
		return this._privyInternal.callbacks?.setUser?.(l.user), l;
	}
	async linkWithCode(e, t) {
		await this._privyInternal.fetch(p$10, { body: {
			email: e,
			code: t
		} });
		let i = await this._privyInternal.refreshSession();
		return {
			user: i.user,
			identity_token: i.identity_token
		};
	}
	async updateEmail({ oldEmailAddress: e, newEmailAddress: t, code: s }) {
		await this._privyInternal.fetch(e$41, { body: {
			oldAddress: e,
			newAddress: t,
			code: s
		} });
		let r = await this._privyInternal.refreshSession();
		return {
			user: r.user,
			identity_token: r.identity_token
		};
	}
	async unlink(e) {
		await this._privyInternal.fetch(t$43, { body: { address: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/FarcasterApi.mjs
var n$7 = class {
	async initializeAuth({ relyingParty: t, redirectUrl: r, token: i }) {
		return await this._privyInternal.fetch(a$22, { body: {
			relying_party: t,
			redirect_url: r,
			token: i
		} });
	}
	async getFarcasterStatus({ channel_token: e }) {
		return await this._privyInternal.fetch(i$22, { headers: { "farcaster-channel-token": e } });
	}
	async authenticate({ channel_token: e, message: t, signature: i, fid: s, mode: n }, l) {
		let d = await this._privyInternal.fetch(t$47, { body: {
			channel_token: e,
			message: t,
			signature: i,
			fid: s,
			mode: n
		} });
		await this._privyInternal.session.updateWithTokensResponse(d);
		let o = await s$5(this._embedded, d, l?.embedded);
		return this._privyInternal.callbacks?.setUser?.(o.user), o;
	}
	async link({ channel_token: e, message: t, signature: r, fid: s }) {
		await this._privyInternal.fetch(e$45, { body: {
			channel_token: e,
			message: t,
			signature: r,
			fid: s
		} });
		let a = await this._privyInternal.refreshSession();
		return {
			user: a.user,
			identity_token: a.identity_token
		};
	}
	async unlink({ fid: e }) {
		await this._privyInternal.fetch(h$10, { body: { fid: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/FarcasterV2Api.mjs
var i$8 = class {
	async initializeAuth() {
		return await this._privyInternal.fetch(p$14, { body: {} });
	}
	async authenticate({ message: e, signature: i, fid: a }, l) {
		let r = await this._privyInternal.fetch(r$24, { body: {
			message: e,
			signature: i,
			fid: a
		} });
		await this._privyInternal.session.updateWithTokensResponse(r);
		let d = await s$5(this._embedded, r, l?.embedded);
		return this._privyInternal.callbacks?.setUser?.(d.user), d;
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/GuestApi.mjs
var s$4 = class {
	async create(s) {
		let l = await this._privyInternal.session.getOrCreateGuestCredential(), r = await this._privyInternal.fetch(t$46, { body: { guest_credential: l } });
		await this._privyInternal.session.updateWithTokensResponse(r);
		let a = await s$5(this._embedded, r, s?.embedded);
		return this._privyInternal.callbacks?.setUser?.(a.user), a;
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/pkce.mjs
var n$6 = "privy:state_code", r$8 = "privy:code_verifier";
async function t$7(e, n) {
	let r = new TextEncoder().encode(e);
	return new Uint8Array(await n("SHA-256", r));
}
function o$5(e) {
	return crypto.getRandomValues(new Uint8Array(e));
}
function i$7() {
	return encode(o$5(36));
}
function c$2() {
	return i$7();
}
async function u$4({ codeVerifier: n, method: r = "S256", digest: o }) {
	if ("S256" != r) return n;
	return encode(await t$7(n, o));
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/OAuthApi.mjs
var m$3 = class {
	async generateURL(t, i) {
		let s = i$7(), r = c$2(), h = await u$4({
			codeVerifier: s,
			digest: this._crypto.digest
		});
		return await Promise.all([this._storage.put(r$8, s), this._storage.put(n$6, r)]), this._privyInternal.fetch(a$19, { body: {
			redirect_to: i,
			provider: t,
			code_challenge: h,
			state_code: r
		} });
	}
	async loginWithCode(e, i, s, a, o, l) {
		let [m, p] = await Promise.all([this._storage.get(r$8), this._storage.get(n$6)]);
		if (p !== i) throw this._privyInternal.createAnalyticsEvent("possible_phishing_attempt", {
			flow: "oauth",
			provider: s,
			storedStateCode: p ?? "",
			returnedStateCode: i ?? ""
		}), new e$21({
			code: "pkce_state_code_mismatch",
			error: "Unexpected auth flow. This may be a phishing attempt."
		});
		let _ = await this._privyInternal.fetch(t$45, { body: {
			authorization_code: e,
			code_type: a,
			state_code: p,
			code_verifier: m,
			mode: o
		} });
		await this._privyInternal.session.updateWithTokensResponse(_);
		let c = await s$5(this._embedded, _, l?.embedded);
		return await Promise.all([this._storage.del(r$8), this._storage.del(n$6)]), this._privyInternal.callbacks?.setUser?.(c.user), c;
	}
	async linkWithCode(e, t, s, a) {
		let [o, l] = await Promise.all([this._storage.get(r$8), this._storage.get(n$6)]);
		if (l !== t) throw this._privyInternal.createAnalyticsEvent("possible_phishing_attempt", {
			flow: "oauth",
			provider: s,
			storedStateCode: l ?? "",
			returnedStateCode: t ?? ""
		}), new e$21({
			code: "pkce_state_code_mismatch",
			error: "Unexpected auth flow. This may be a phishing attempt."
		});
		let h = await this._privyInternal.fetch(h$9, { body: {
			authorization_code: e,
			code_type: a,
			state_code: l,
			code_verifier: o
		} });
		await this._privyInternal.session.processOAuthTokens(h.oauth_tokens);
		let m = await this._privyInternal.refreshSession();
		return await Promise.all([this._storage.del(r$8), this._storage.del(n$6)]), {
			user: m.user,
			identity_token: m.identity_token
		};
	}
	async unlink(e, t) {
		await this._privyInternal.fetch(o$29, { body: {
			provider: e,
			subject: t
		} });
		let i = await this._privyInternal.refreshSession();
		return {
			user: i.user,
			identity_token: i.identity_token
		};
	}
	constructor(e, t, i, s) {
		this._privyInternal = e, this._embedded = t, this._storage = i, this._crypto = s;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/PasskeyApi.mjs
var o$4 = class {
	async generateRegistrationOptions(t) {
		return await this._privyInternal.fetch(i$21, { body: { relying_party: t } });
	}
	async generateAuthenticationOptions(e) {
		return await this._privyInternal.fetch(e$42, { body: { relying_party: e } });
	}
	async generateSignupOptions(e) {
		return await this._privyInternal.fetch(p$11, { body: { relying_party: e } });
	}
	async loginWithPasskey(e, t, s, n) {
		let i = await this._privyInternal.fetch(a$18, { body: {
			relying_party: s,
			challenge: t,
			authenticator_response: this._transformAuthenticationResponseToSnakeCase(e)
		} });
		await this._privyInternal.session.updateWithTokensResponse(i);
		let o = await s$5(this._embedded, i, n?.embedded);
		return this._privyInternal.callbacks?.setUser?.(o.user), o;
	}
	async signupWithPasskey(e, t, s) {
		let a = await this._privyInternal.fetch(s$17, { body: {
			relying_party: t,
			authenticator_response: this._transformRegistrationResponseToSnakeCase(e)
		} });
		await this._privyInternal.session.updateWithTokensResponse(a);
		let i = await s$5(this._embedded, a, s?.embedded);
		return this._privyInternal.callbacks?.setUser?.(i.user), i;
	}
	async linkWithPasskey(e, t) {
		await this._privyInternal.fetch(t$44, { body: {
			relying_party: t,
			authenticator_response: this._transformRegistrationResponseToSnakeCase(e)
		} });
		let s = await this._privyInternal.refreshSession();
		return {
			user: s.user,
			identity_token: s.identity_token
		};
	}
	_transformRegistrationResponseToSnakeCase(e) {
		return {
			type: e.type,
			id: e.id,
			raw_id: e.rawId,
			response: {
				client_data_json: e.response.clientDataJSON,
				attestation_object: e.response.attestationObject,
				authenticator_data: e.response.authenticatorData || void 0,
				transports: e.response.transports || void 0,
				public_key: e.response.publicKey || void 0,
				public_key_algorithm: e.response.publicKeyAlgorithm || void 0
			},
			authenticator_attachment: e.authenticatorAttachment || void 0,
			client_extension_results: {
				app_id: e.clientExtensionResults.appid || void 0,
				cred_props: e.clientExtensionResults.credProps || void 0,
				hmac_create_secret: e.clientExtensionResults.hmacCreateSecret || void 0
			}
		};
	}
	_transformAuthenticationResponseToSnakeCase(e) {
		return {
			type: e.type,
			id: e.id,
			raw_id: e.rawId,
			response: {
				signature: e.response.signature,
				client_data_json: e.response.clientDataJSON,
				authenticator_data: e.response.authenticatorData,
				user_handle: e.response.userHandle || void 0
			},
			authenticator_attachment: e.authenticatorAttachment || void 0,
			client_extension_results: {
				app_id: e.clientExtensionResults.appid || void 0,
				cred_props: e.clientExtensionResults.credProps || void 0,
				hmac_create_secret: e.clientExtensionResults.hmacCreateSecret || void 0
			}
		};
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/PhoneApi.mjs
var o$3 = class {
	async sendCode(t, r) {
		return this._privyInternal.fetch(a$16, { body: {
			phoneNumber: t,
			token: r
		} });
	}
	async loginWithCode(e, r, i, n) {
		let o = await this._privyInternal.fetch(s$15, { body: {
			phoneNumber: e,
			code: r,
			mode: i
		} });
		await this._privyInternal.session.updateWithTokensResponse(o);
		let a = await s$5(this._embedded, o, n?.embedded);
		return this._privyInternal.callbacks?.setUser?.(a.user), a;
	}
	async linkWithCode(e, t) {
		await this._privyInternal.fetch(p$9, { body: {
			phoneNumber: e,
			code: t
		} });
		let i = await this._privyInternal.refreshSession();
		return {
			user: i.user,
			identity_token: i.identity_token
		};
	}
	async updatePhone({ oldPhoneNumber: e, newPhoneNumber: t, code: r }) {
		await this._privyInternal.fetch(e$40, { body: {
			old_phone_number: e,
			new_phone_number: t,
			code: r
		} });
		let n = await this._privyInternal.refreshSession();
		return {
			user: n.user,
			identity_token: n.identity_token
		};
	}
	async unlink(e) {
		await this._privyInternal.fetch(t$42, { body: { phoneNumber: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/SiweApi.mjs
var r$7 = class {
	async unlinkWallet(t) {
		await this._privyInternal.fetch(h$6, { body: { address: t } });
		let i = await this._privyInternal.refreshSession();
		return {
			user: i.user,
			identity_token: i.identity_token
		};
	}
	async linkWithSiwe(e, i, n) {
		let s = i || this._wallet, r = n || this._preparedMessage;
		if (!s) throw Error("A wallet must be provided in the init step or as an argument to linkWithSiwe");
		if (!r) throw Error("A message must be generated and signed before being used to link a wallet to privy");
		await this._privyInternal.fetch(a$13, { body: {
			message: r,
			signature: e,
			chainId: s.chainId,
			walletClientType: s.walletClientType ?? null,
			connectorType: s.connectorType ?? null
		} });
		let a = await this._privyInternal.refreshSession();
		return {
			user: a.user,
			identity_token: a.identity_token
		};
	}
	async loginWithSiwe(e, t, n, r, a) {
		let l = t || this._wallet, o = n || this._preparedMessage;
		if (!l) throw Error("A wallet must be provided in the init step or as an argument to loginWithSiwe");
		if (!o) throw Error("A message must be generated and signed before being used to login to privy with a wallet");
		let d = await this._privyInternal.fetch(i$19, { body: {
			signature: e,
			message: o,
			chainId: l.chainId,
			walletClientType: l.walletClientType ?? null,
			connectorType: l.connectorType ?? null,
			mode: r
		} });
		await this._privyInternal.session.updateWithTokensResponse(d);
		let h = await s$5(this._embedded, d, a?.embedded);
		return this._privyInternal.callbacks?.setUser?.(h.user), h;
	}
	async init(e, t, i) {
		var s;
		this._wallet = e;
		let { nonce: r } = await this._privyInternal.fetch(t$40, { body: { address: e.address } }), a = `${(s = {
			chainId: e.chainId.toString().replace("eip155:", ""),
			address: e.address,
			issuedAt: (/* @__PURE__ */ new Date()).toISOString(),
			statement: "By signing, you are proving you own this wallet and logging in. This does not initiate a transaction or cost any fees.",
			domain: t,
			nonce: r,
			uri: i
		}).domain} wants you to sign in with your Ethereum account:\n${s.address}\n\n${s.statement}\n\nURI: ${s.uri}\nVersion: 1\nChain ID: ${s.chainId}\nNonce: ${s.nonce}\nIssued At: ${s.issuedAt}\nResources:\n- https://privy.io`;
		return this._preparedMessage = a, {
			nonce: r,
			message: a
		};
	}
	constructor(e, t) {
		this._wallet = void 0, this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/SiwsApi.mjs
var r$6 = class {
	async unlink({ address: t }) {
		await this._privyInternal.fetch(h$5, { body: { address: t } });
		let s = await this._privyInternal.refreshSession();
		return {
			user: s.user,
			identity_token: s.identity_token
		};
	}
	async link({ message: e, signature: s, walletClientType: l, connectorType: n }) {
		await this._privyInternal.fetch(a$12, { body: {
			message: e,
			signature: s,
			walletClientType: l ?? null,
			connectorType: n ?? null
		} });
		let r = await this._privyInternal.refreshSession();
		return {
			user: r.user,
			identity_token: r.identity_token
		};
	}
	async login({ mode: e, message: t, signature: l, walletClientType: r, connectorType: i, opts: a }) {
		let d = await this._privyInternal.fetch(i$18, { body: {
			signature: l,
			message: t,
			walletClientType: r ?? null,
			connectorType: i ?? null,
			mode: e
		} });
		await this._privyInternal.session.updateWithTokensResponse(d);
		let o = await s$5(this._embedded, d, a?.embedded);
		return this._privyInternal.callbacks?.setUser?.(o.user), o;
	}
	async fetchNonce({ address: e }) {
		let { nonce: t } = await this._privyInternal.fetch(t$39, { body: { address: e } });
		return { nonce: t };
	}
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/SmartWalletApi.mjs
var e$5 = class {
	async link(t, e, i, s) {
		await this._privyInternal.fetch(e$36, { body: {
			message: t,
			signature: e,
			smart_wallet_type: i,
			smart_wallet_version: s
		} });
		let a = await this._privyInternal.refreshSession();
		return {
			user: a.user,
			identity_token: a.identity_token
		};
	}
	async init(n) {
		var e;
		let { nonce: i } = await this._privyInternal.fetch(t$40, { body: { address: n.address } });
		return {
			nonce: i,
			message: `${(e = {
				chainId: n.chainId.toString().replace("eip155:", ""),
				address: n.address,
				issuedAt: (/* @__PURE__ */ new Date()).toISOString(),
				statement: "By signing, you are proving you own this wallet and logging in. This does not initiate a transaction or cost any fees.",
				domain: "privy.io",
				uri: "https://auth.privy.io",
				nonce: i
			}).domain} wants you to sign in with your Ethereum account:\n${e.address}\n\n${e.statement}\n\nURI: ${e.uri}\nVersion: 1\nChain ID: ${e.chainId}\nNonce: ${e.nonce}\nIssued At: ${e.issuedAt}\nResources:\n- https://privy.io`
		};
	}
	constructor(n) {
		this._privyInternal = n;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/auth/AuthApi.mjs
var d$3 = class {
	async logout(e) {
		try {
			let e = await this._privyInternal.session.getRefreshToken() ?? void 0;
			await this._privyInternal.fetch(o$26, { body: { refresh_token: e } });
		} catch (t) {
			console.warn("Error destroying session");
		}
		await Promise.all([
			this._privyInternal.session.destroyLocalState({ reason: "logout" }),
			this._privyInternal.destroyClientAnalyticsId(),
			e?.userId && this._mfa.clearMfa({ userId: e.userId })
		]), this._privyInternal.callbacks?.setUser?.(null);
	}
	constructor(t, d, y, u, j) {
		this._privyInternal = t, this._mfa = j, this.customProvider = new i$9(this._privyInternal, d), this.phone = new o$3(this._privyInternal, d), this.email = new a$6(this._privyInternal, d), this.oauth = new m$3(this._privyInternal, d, y, u), this.guest = new s$4(this._privyInternal, d), this.siwe = new r$7(this._privyInternal, d), this.siws = new r$6(this._privyInternal, d), this.smartWallet = new e$5(this._privyInternal), this.passkey = new o$4(this._privyInternal, d), this.farcaster = new n$7(this._privyInternal, d), this.farcasterV2 = new i$8(this._privyInternal, d);
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/funding/CoinbaseOnRampApi.mjs
var a$5 = class {
	async initOnRampSession(r) {
		return await this._privyInternal.fetch(n$19, { body: r });
	}
	async getStatus(t) {
		return await this._privyInternal.fetch(a$24, { query: { partnerUserId: t } });
	}
	constructor(t) {
		this._privyInternal = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/funding/moonpay.mjs
var d$2 = {
	prod: {
		url: "https://api.moonpay.com/v1",
		key: "pk_live_hirbpu0cVcLHrjktC9l7fbc9ctjv0SL"
	},
	sandbox: {
		url: "https://api.moonpay.com/v1",
		key: "pk_test_fqWjXZMSFwloh7orvJsRfjiUHXJqFzI"
	}
};
var u$3 = new Set([
	t$27.id,
	t$34.id,
	e$33.id,
	o$23.id,
	a$10.id,
	e$31.id,
	t$22.id
]), s$3 = new Set([
	t$27.id,
	t$34.id,
	t$26.id,
	e$33.id,
	o$23.id,
	a$10.id
]);
function p$3(e, r) {
	switch (r) {
		case "native-currency": return u$3.has(e);
		case "USDC": return s$3.has(e);
		default: return console.warn("Unknown asset passed to MoonPay Onramp"), !1;
	}
}
function E$2(o, d) {
	switch (o) {
		case t$34.id: return "native-currency" === d ? "ETH_ARBITRUM" : "USDC_ARBITRUM";
		case a$10.id: return "native-currency" === d ? "AVAX_CCHAIN" : "USDC_CCHAIN";
		case e$33.id: return "native-currency" === d ? "ETH_BASE" : "USDC_BASE";
		case e$31.id: return "CELO_CELO";
		case o$23.id: return "native-currency" === d ? "MATIC_POLYGON" : "USDC_POLYGON";
		case t$22.id: return "MON_MON";
		case t$27.id: return "native-currency" === d ? "ETH_ETHEREUM" : "USDC_ETHEREUM";
		default: return console.warn(`Chain ${o} not supported by Moonpay, defaulting to Ethereum mainnet`), "ETH_ETHEREUM";
	}
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/funding/MoonpayOnRampApi.mjs
var i$6 = class {
	async sign(t) {
		return await this._privyInternal.fetch(o$25, { body: t });
	}
	async getTransactionStatus({ transactionId: r, useSandbox: i }) {
		let { url: n, key: s } = d$2[i ? "sandbox" : "prod"], e = await (0, import_fetch_retry_umd.default)(fetch, {
			retries: 3,
			retryDelay: 500
		})(`${n}/transactions/ext/${r}?apiKey=${s}`);
		if (!e.ok) throw new o$21({
			error: `Failed to fetch transaction status for Transaction ${r}`,
			code: "failed_to_fetch_moonpay_transaction_status",
			response: e
		});
		let c = await e.json();
		return Array.isArray(c) ? c.at(0) : void 0;
	}
	constructor(t) {
		this._privyInternal = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/funding/FundingApi.mjs
var i$5 = class {
	constructor(i) {
		this.moonpay = new i$6(i), this.coinbase = new a$5(i);
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/mfa/MfaPasskeyApi.mjs
var r$5 = class {
	async generateAuthenticationOptions(r) {
		return await this._privyInternal.fetch(a$21, { body: r });
	}
	constructor(t) {
		this._privyInternal = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/mfa/MfaSmsApi.mjs
var t$5 = class {
	async sendCode(t) {
		return await this._privyInternal.fetch(p$12, { body: t });
	}
	constructor(r) {
		this._privyInternal = r;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/mfa/MfaApi.mjs
var a$4 = class {
	setProxy(e) {
		this.proxy = e;
	}
	async getAccessTokenInternal() {
		let t = await this.privyInternal.getAccessTokenInternal();
		if (!t) throw new e$21({
			error: "Missing access token",
			code: "attempted_rpc_call_before_logged_in"
		});
		return t;
	}
	async verifyMfa() {
		if (!this.proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return await this.proxy.verifyMfa({ accessToken: await this.getAccessTokenInternal() });
	}
	async initEnrollMfa(t) {
		if (!this.proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return await this.proxy.initEnrollMfa({
			...t,
			accessToken: await this.getAccessTokenInternal()
		});
	}
	async submitEnrollMfa(t) {
		if (!this.proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		let r = await this.proxy.submitEnrollMfa({
			...t,
			accessToken: await this.getAccessTokenInternal()
		}), a = await this.privyInternal.refreshSession();
		if (0 === a.user.mfa_methods.length) try {
			await this.proxy.clearMfa({ userId: a.user.id });
		} catch {}
		return r;
	}
	async unenrollMfa(t) {
		if (!this.proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		let r = await this.proxy.unenrollMfa({
			method: t,
			accessToken: await this.getAccessTokenInternal()
		}), a = await this.privyInternal.refreshSession();
		if (0 === a.user.mfa_methods.length) try {
			await this.proxy.clearMfa({ userId: a.user.id });
		} catch {}
		return r;
	}
	async unlinkPasskey({ credentialId: t, removeAsMfa: r }) {
		if (!this.proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		await this.proxy.unlinkPasskey({
			credentialId: t,
			removeAsMfa: r,
			accessToken: await this.getAccessTokenInternal()
		});
		let a = await this.privyInternal.refreshSession();
		if (0 === a.user.mfa_methods.length) try {
			await this.proxy.clearMfa({ userId: a.user.id });
		} catch {}
	}
	async clearMfa(t) {
		if (!this.proxy) throw new e$21({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return await this.proxy.clearMfa(t);
	}
	constructor(e, a) {
		this.proxy = a, this.privyInternal = e, this.sms = new t$5(e), this.passkey = new r$5(e);
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/recovery/RecoveryICloudApi.mjs
var e$4 = class {
	async init(r) {
		return this._privyInternal.fetch(o$28, { body: { client_type: r } });
	}
	async getICloudConfiguration(t) {
		return this._privyInternal.fetch(h$7, { body: { client_type: t } });
	}
	constructor(t) {
		this._privyInternal = t;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/recovery/RecoveryOAuthApi.mjs
var c$1 = class {
	async generateURL(e) {
		let r = i$7(), c = c$2(), _ = await u$4({
			codeVerifier: r,
			digest: this._crypto.digest
		});
		return await Promise.all([this._storage.put(r$8, r), this._storage.put(n$6, c)]), this._privyInternal.fetch(a$15, { body: {
			redirect_to: e,
			code_challenge: _,
			state_code: c
		} });
	}
	async authorize(t, i) {
		let [o, a] = await Promise.all([this._storage.get(r$8), this._storage.get(n$6)]);
		if (a !== i) throw this._privyInternal.createAnalyticsEvent("possible_phishing_attempt", {
			flow: "recovery_oauth",
			storedStateCode: a ?? "",
			returnedStateCode: i ?? ""
		}), new e$21({
			code: "pkce_state_code_mismatch",
			error: "Unexpected auth flow. This may be a phishing attempt."
		});
		let c = await this._privyInternal.fetch(t$41, { body: {
			authorization_code: t,
			state_code: a,
			code_verifier: o
		} });
		return await Promise.all([this._storage.del(r$8), this._storage.del(n$6)]), c;
	}
	constructor(t, e, r) {
		this._privyInternal = t, this._storage = e, this._crypto = r;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/recovery/RecoveryApi.mjs
var i$4 = class {
	async getRecoveryKeyMaterial(t, e) {
		return this._privyInternal.fetch(e$39, {
			body: { chain_type: e },
			params: { address: t }
		});
	}
	constructor(r, i, o) {
		this._privyInternal = r, this.auth = new c$1(this._privyInternal, i, o), this.icloudAuth = new e$4(this._privyInternal);
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/client/Privy.mjs
var h$2 = class {
	async initialize() {
		await this._privyInternal._initialize();
	}
	setMessagePoster(e) {
		this.embeddedWallet.setMessagePoster(e);
	}
	addOAuthTokensListener(e) {
		return this._privyInternal.session.on("oauth_tokens_granted", e), { unsubscribe: () => {
			this._privyInternal.session.removeListener("oauth_tokens_granted", e);
		} };
	}
	setCallbacks(e) {
		this._privyInternal.setCallbacks(e);
	}
	getAccessToken() {
		return this._privyInternal.getAccessToken();
	}
	getIdentityToken() {
		return this._privyInternal.getIdentityToken();
	}
	getCompiledPath(e, t) {
		return this._privyInternal.getPath(e, t);
	}
	async fetchPrivyRoute(e, t) {
		return this._privyInternal.fetch(e, t);
	}
	get logger() {
		return this._privyInternal.logger;
	}
	constructor({ clientId: h, ...j }) {
		let u = o$30(j.crypto);
		this._privyInternal = new p$4({
			...j,
			appClientId: h,
			crypto: u
		}), this.mfa = new a$4(this._privyInternal), this.mfaPromises = new r$11(), this.app = new r$23(this._privyInternal), this.embeddedWallet = new y$2(this._privyInternal, j.embeddedWalletMessagePoster, j.supportedChains, this.mfa, this.mfaPromises, this.app), this.user = new t$12(this._privyInternal), this.auth = new d$3(this._privyInternal, this.embeddedWallet, j.storage, u, this.mfa), this.recovery = new i$4(this._privyInternal, j.storage, u), this.funding = new i$5(this._privyInternal), this.delegated = new t$35(this._privyInternal), this.crossApp = new t$36(this._privyInternal, j.storage);
	}
};
//#endregion
//#region node_modules/libphonenumber-js/examples.mobile.json.js
var examples_mobile_json_default = {
	"AC": "40123",
	"AD": "312345",
	"AE": "501234567",
	"AF": "701234567",
	"AG": "2684641234",
	"AI": "2642351234",
	"AL": "672123456",
	"AM": "77123456",
	"AO": "923123456",
	"AR": "91123456789",
	"AS": "6847331234",
	"AT": "664123456",
	"AU": "412345678",
	"AW": "5601234",
	"AX": "412345678",
	"AZ": "401234567",
	"BA": "61123456",
	"BB": "2462501234",
	"BD": "1812345678",
	"BE": "450001234",
	"BF": "70123456",
	"BG": "43012345",
	"BH": "36001234",
	"BI": "79561234",
	"BJ": "0195123456",
	"BL": "690001234",
	"BM": "4413701234",
	"BN": "7123456",
	"BO": "71234567",
	"BQ": "3181234",
	"BR": "11961234567",
	"BS": "2423591234",
	"BT": "17123456",
	"BW": "71123456",
	"BY": "294911911",
	"BZ": "6221234",
	"CA": "5062345678",
	"CC": "412345678",
	"CD": "991234567",
	"CF": "70012345",
	"CG": "061234567",
	"CH": "781234567",
	"CI": "0123456789",
	"CK": "71234",
	"CL": "221234567",
	"CM": "671234567",
	"CN": "13123456789",
	"CO": "3211234567",
	"CR": "83123456",
	"CU": "51234567",
	"CV": "9911234",
	"CW": "95181234",
	"CX": "412345678",
	"CY": "96123456",
	"CZ": "601123456",
	"DE": "15123456789",
	"DJ": "77831001",
	"DK": "34412345",
	"DM": "7672251234",
	"DO": "8092345678",
	"DZ": "551234567",
	"EC": "991234567",
	"EE": "51234567",
	"EG": "1001234567",
	"EH": "650123456",
	"ER": "7123456",
	"ES": "612345678",
	"ET": "911234567",
	"FI": "412345678",
	"FJ": "7012345",
	"FK": "51234",
	"FM": "3501234",
	"FO": "211234",
	"FR": "612345678",
	"GA": "06031234",
	"GB": "7400123456",
	"GD": "4734031234",
	"GE": "555123456",
	"GF": "694201234",
	"GG": "7781123456",
	"GH": "231234567",
	"GI": "57123456",
	"GL": "221234",
	"GM": "3012345",
	"GN": "601123456",
	"GP": "690001234",
	"GQ": "222123456",
	"GR": "6912345678",
	"GT": "51234567",
	"GU": "6713001234",
	"GW": "955012345",
	"GY": "6091234",
	"HK": "51234567",
	"HN": "91234567",
	"HR": "921234567",
	"HT": "34101234",
	"HU": "201234567",
	"ID": "812345678",
	"IE": "850123456",
	"IL": "502345678",
	"IM": "7924123456",
	"IN": "8123456789",
	"IO": "3801234",
	"IQ": "7912345678",
	"IR": "9123456789",
	"IS": "6111234",
	"IT": "3123456789",
	"JE": "7797712345",
	"JM": "8762101234",
	"JO": "790123456",
	"JP": "9012345678",
	"KE": "712123456",
	"KG": "700123456",
	"KH": "91234567",
	"KI": "72001234",
	"KM": "3212345",
	"KN": "8697652917",
	"KP": "1921234567",
	"KR": "1020000000",
	"KW": "50012345",
	"KY": "3453231234",
	"KZ": "7710009998",
	"LA": "2023123456",
	"LB": "71123456",
	"LC": "7582845678",
	"LI": "660234567",
	"LK": "712345678",
	"LR": "770123456",
	"LS": "50123456",
	"LT": "61234567",
	"LU": "628123456",
	"LV": "21234567",
	"LY": "912345678",
	"MA": "650123456",
	"MC": "612345678",
	"MD": "62112345",
	"ME": "60123456",
	"MF": "690001234",
	"MG": "321234567",
	"MH": "2351234",
	"MK": "72345678",
	"ML": "65012345",
	"MM": "92123456",
	"MN": "88123456",
	"MO": "66123456",
	"MP": "6702345678",
	"MQ": "696201234",
	"MR": "22123456",
	"MS": "6644923456",
	"MT": "96961234",
	"MU": "52512345",
	"MV": "7712345",
	"MW": "991234567",
	"MX": "2221234567",
	"MY": "123456789",
	"MZ": "821234567",
	"NA": "811234567",
	"NC": "751234",
	"NE": "93123456",
	"NF": "381234",
	"NG": "8021234567",
	"NI": "81234567",
	"NL": "612345678",
	"NO": "40612345",
	"NP": "9841234567",
	"NR": "5551234",
	"NU": "8884012",
	"NZ": "211234567",
	"OM": "92123456",
	"PA": "61234567",
	"PE": "912345678",
	"PF": "87123456",
	"PG": "70123456",
	"PH": "9051234567",
	"PK": "3012345678",
	"PL": "512345678",
	"PM": "551234",
	"PR": "7872345678",
	"PS": "599123456",
	"PT": "912345678",
	"PW": "6201234",
	"PY": "961456789",
	"QA": "33123456",
	"RE": "692123456",
	"RO": "712034567",
	"RS": "601234567",
	"RU": "9123456789",
	"RW": "720123456",
	"SA": "512345678",
	"SB": "7421234",
	"SC": "2510123",
	"SD": "911231234",
	"SE": "701234567",
	"SG": "81234567",
	"SH": "51234",
	"SI": "31234567",
	"SJ": "41234567",
	"SK": "912123456",
	"SL": "25123456",
	"SM": "66661212",
	"SN": "701234567",
	"SO": "71123456",
	"SR": "7412345",
	"SS": "977123456",
	"ST": "9812345",
	"SV": "70123456",
	"SX": "7215205678",
	"SY": "944567890",
	"SZ": "76123456",
	"TA": "8999",
	"TC": "6492311234",
	"TD": "63012345",
	"TG": "90112345",
	"TH": "812345678",
	"TJ": "917123456",
	"TK": "7290",
	"TL": "77212345",
	"TM": "66123456",
	"TN": "20123456",
	"TO": "7715123",
	"TR": "5012345678",
	"TT": "8682911234",
	"TV": "901234",
	"TW": "912345678",
	"TZ": "621234567",
	"UA": "501234567",
	"UG": "712345678",
	"US": "2015550123",
	"UY": "94231234",
	"UZ": "912345678",
	"VA": "3123456789",
	"VC": "7844301234",
	"VE": "4121234567",
	"VG": "2843001234",
	"VI": "3406421234",
	"VN": "912345678",
	"VU": "5912345",
	"WF": "821234",
	"WS": "7212345",
	"XK": "43201234",
	"YE": "712345678",
	"YT": "639012345",
	"ZA": "711234567",
	"ZM": "955123456",
	"ZW": "712345678"
};
//#endregion
//#region node_modules/libphonenumber-js/metadata.min.json.js
var metadata_min_json_default = {
	"version": 4,
	"country_calling_codes": {
		"1": [
			"US",
			"AG",
			"AI",
			"AS",
			"BB",
			"BM",
			"BS",
			"CA",
			"DM",
			"DO",
			"GD",
			"GU",
			"JM",
			"KN",
			"KY",
			"LC",
			"MP",
			"MS",
			"PR",
			"SX",
			"TC",
			"TT",
			"VC",
			"VG",
			"VI"
		],
		"7": ["RU", "KZ"],
		"20": ["EG"],
		"27": ["ZA"],
		"30": ["GR"],
		"31": ["NL"],
		"32": ["BE"],
		"33": ["FR"],
		"34": ["ES"],
		"36": ["HU"],
		"39": ["IT", "VA"],
		"40": ["RO"],
		"41": ["CH"],
		"43": ["AT"],
		"44": [
			"GB",
			"GG",
			"IM",
			"JE"
		],
		"45": ["DK"],
		"46": ["SE"],
		"47": ["NO", "SJ"],
		"48": ["PL"],
		"49": ["DE"],
		"51": ["PE"],
		"52": ["MX"],
		"53": ["CU"],
		"54": ["AR"],
		"55": ["BR"],
		"56": ["CL"],
		"57": ["CO"],
		"58": ["VE"],
		"60": ["MY"],
		"61": [
			"AU",
			"CC",
			"CX"
		],
		"62": ["ID"],
		"63": ["PH"],
		"64": ["NZ"],
		"65": ["SG"],
		"66": ["TH"],
		"81": ["JP"],
		"82": ["KR"],
		"84": ["VN"],
		"86": ["CN"],
		"90": ["TR"],
		"91": ["IN"],
		"92": ["PK"],
		"93": ["AF"],
		"94": ["LK"],
		"95": ["MM"],
		"98": ["IR"],
		"211": ["SS"],
		"212": ["MA", "EH"],
		"213": ["DZ"],
		"216": ["TN"],
		"218": ["LY"],
		"220": ["GM"],
		"221": ["SN"],
		"222": ["MR"],
		"223": ["ML"],
		"224": ["GN"],
		"225": ["CI"],
		"226": ["BF"],
		"227": ["NE"],
		"228": ["TG"],
		"229": ["BJ"],
		"230": ["MU"],
		"231": ["LR"],
		"232": ["SL"],
		"233": ["GH"],
		"234": ["NG"],
		"235": ["TD"],
		"236": ["CF"],
		"237": ["CM"],
		"238": ["CV"],
		"239": ["ST"],
		"240": ["GQ"],
		"241": ["GA"],
		"242": ["CG"],
		"243": ["CD"],
		"244": ["AO"],
		"245": ["GW"],
		"246": ["IO"],
		"247": ["AC"],
		"248": ["SC"],
		"249": ["SD"],
		"250": ["RW"],
		"251": ["ET"],
		"252": ["SO"],
		"253": ["DJ"],
		"254": ["KE"],
		"255": ["TZ"],
		"256": ["UG"],
		"257": ["BI"],
		"258": ["MZ"],
		"260": ["ZM"],
		"261": ["MG"],
		"262": ["RE", "YT"],
		"263": ["ZW"],
		"264": ["NA"],
		"265": ["MW"],
		"266": ["LS"],
		"267": ["BW"],
		"268": ["SZ"],
		"269": ["KM"],
		"290": ["SH", "TA"],
		"291": ["ER"],
		"297": ["AW"],
		"298": ["FO"],
		"299": ["GL"],
		"350": ["GI"],
		"351": ["PT"],
		"352": ["LU"],
		"353": ["IE"],
		"354": ["IS"],
		"355": ["AL"],
		"356": ["MT"],
		"357": ["CY"],
		"358": ["FI", "AX"],
		"359": ["BG"],
		"370": ["LT"],
		"371": ["LV"],
		"372": ["EE"],
		"373": ["MD"],
		"374": ["AM"],
		"375": ["BY"],
		"376": ["AD"],
		"377": ["MC"],
		"378": ["SM"],
		"380": ["UA"],
		"381": ["RS"],
		"382": ["ME"],
		"383": ["XK"],
		"385": ["HR"],
		"386": ["SI"],
		"387": ["BA"],
		"389": ["MK"],
		"420": ["CZ"],
		"421": ["SK"],
		"423": ["LI"],
		"500": ["FK"],
		"501": ["BZ"],
		"502": ["GT"],
		"503": ["SV"],
		"504": ["HN"],
		"505": ["NI"],
		"506": ["CR"],
		"507": ["PA"],
		"508": ["PM"],
		"509": ["HT"],
		"590": [
			"GP",
			"BL",
			"MF"
		],
		"591": ["BO"],
		"592": ["GY"],
		"593": ["EC"],
		"594": ["GF"],
		"595": ["PY"],
		"596": ["MQ"],
		"597": ["SR"],
		"598": ["UY"],
		"599": ["CW", "BQ"],
		"670": ["TL"],
		"672": ["NF"],
		"673": ["BN"],
		"674": ["NR"],
		"675": ["PG"],
		"676": ["TO"],
		"677": ["SB"],
		"678": ["VU"],
		"679": ["FJ"],
		"680": ["PW"],
		"681": ["WF"],
		"682": ["CK"],
		"683": ["NU"],
		"685": ["WS"],
		"686": ["KI"],
		"687": ["NC"],
		"688": ["TV"],
		"689": ["PF"],
		"690": ["TK"],
		"691": ["FM"],
		"692": ["MH"],
		"850": ["KP"],
		"852": ["HK"],
		"853": ["MO"],
		"855": ["KH"],
		"856": ["LA"],
		"880": ["BD"],
		"886": ["TW"],
		"960": ["MV"],
		"961": ["LB"],
		"962": ["JO"],
		"963": ["SY"],
		"964": ["IQ"],
		"965": ["KW"],
		"966": ["SA"],
		"967": ["YE"],
		"968": ["OM"],
		"970": ["PS"],
		"971": ["AE"],
		"972": ["IL"],
		"973": ["BH"],
		"974": ["QA"],
		"975": ["BT"],
		"976": ["MN"],
		"977": ["NP"],
		"992": ["TJ"],
		"993": ["TM"],
		"994": ["AZ"],
		"995": ["GE"],
		"996": ["KG"],
		"998": ["UZ"]
	},
	"countries": {
		"AC": [
			"247",
			"00",
			"(?:[01589]\\d|[46])\\d{4}",
			[5, 6]
		],
		"AD": [
			"376",
			"00",
			"(?:1|6\\d)\\d{7}|[135-9]\\d{5}",
			[
				6,
				8,
				9
			],
			[
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["[135-9]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["1"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6"]
				]
			]
		],
		"AE": [
			"971",
			"00",
			"(?:[4-7]\\d|9[0-689])\\d{7}|800\\d{2,9}|[2-4679]\\d{7}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{2,9})",
					"$1 $2",
					["60|8"]
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[236]|[479][2-8]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{5})",
					"$1 $2 $3",
					["[479]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["5"],
					"0$1"
				]
			],
			"0"
		],
		"AF": [
			"93",
			"00",
			"[2-7]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[2-7]"],
				"0$1"
			]],
			"0"
		],
		"AG": [
			"1",
			"011",
			"(?:268|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([457]\\d{6})$|1",
			"268$1",
			0,
			"268"
		],
		"AI": [
			"1",
			"011",
			"(?:264|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2457]\\d{6})$|1",
			"264$1",
			0,
			"264"
		],
		"AL": [
			"355",
			"00",
			"(?:700\\d\\d|900)\\d{3}|8\\d{5,7}|(?:[2-5]|6\\d)\\d{7}",
			[
				6,
				7,
				8,
				9
			],
			[
				[
					"(\\d{3})(\\d{3,4})",
					"$1 $2",
					["80|9"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["4[2-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2358][2-5]|4"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[23578]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["6"],
					"0$1"
				]
			],
			"0"
		],
		"AM": [
			"374",
			"00",
			"(?:[1-489]\\d|55|60|77)\\d{6}",
			[8],
			[
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["[89]0"],
					"0 $1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["2|3[12]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["1|47"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["[3-9]"],
					"0$1"
				]
			],
			"0"
		],
		"AO": [
			"244",
			"00",
			"[29]\\d{8}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[29]"]
			]]
		],
		"AR": [
			"54",
			"00",
			"(?:11|[89]\\d\\d)\\d{8}|[2368]\\d{9}",
			[10, 11],
			[
				[
					"(\\d{4})(\\d{2})(\\d{4})",
					"$1 $2-$3",
					[
						"2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9])",
						"2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8]))|2(?:2[24-9]|3[1-59]|47)",
						"2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5[56][46]|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]",
						"2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|58|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|54(?:4|5[13-7]|6[89])|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:454|85[56])[46]|3(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"
					],
					"0$1",
					1
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2-$3",
					["1"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[68]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2-$3",
					["[23]"],
					"0$1",
					1
				],
				[
					"(\\d)(\\d{4})(\\d{2})(\\d{4})",
					"$2 15-$3-$4",
					[
						"9(?:2[2-469]|3[3-578])",
						"9(?:2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9]))",
						"9(?:2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8])))|92(?:2[24-9]|3[1-59]|47)",
						"9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5(?:[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]",
						"9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|5(?:4(?:4|5[13-7]|6[89])|[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"
					],
					"0$1",
					0,
					"$1 $2 $3-$4"
				],
				[
					"(\\d)(\\d{2})(\\d{4})(\\d{4})",
					"$2 15-$3-$4",
					["91"],
					"0$1",
					0,
					"$1 $2 $3-$4"
				],
				[
					"(\\d{3})(\\d{3})(\\d{5})",
					"$1-$2-$3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{4})",
					"$2 15-$3-$4",
					["9"],
					"0$1",
					0,
					"$1 $2 $3-$4"
				]
			],
			"0",
			0,
			"0?(?:(11|2(?:2(?:02?|[13]|2[13-79]|4[1-6]|5[2457]|6[124-8]|7[1-4]|8[13-6]|9[1267])|3(?:02?|1[467]|2[03-6]|3[13-8]|[49][2-6]|5[2-8]|[67])|4(?:7[3-578]|9)|6(?:[0136]|2[24-6]|4[6-8]?|5[15-8])|80|9(?:0[1-3]|[19]|2\\d|3[1-6]|4[02568]?|5[2-4]|6[2-46]|72?|8[23]?))|3(?:3(?:2[79]|6|8[2578])|4(?:0[0-24-9]|[12]|3[5-8]?|4[24-7]|5[4-68]?|6[02-9]|7[126]|8[2379]?|9[1-36-8])|5(?:1|2[1245]|3[237]?|4[1-46-9]|6[2-4]|7[1-6]|8[2-5]?)|6[24]|7(?:[069]|1[1568]|2[15]|3[145]|4[13]|5[14-8]|7[2-57]|8[126])|8(?:[01]|2[15-7]|3[2578]?|4[13-6]|5[4-8]?|6[1-357-9]|7[36-8]?|8[5-8]?|9[124])))15)?",
			"9$1"
		],
		"AS": [
			"1",
			"011",
			"(?:[58]\\d\\d|684|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([267]\\d{6})$|1",
			"684$1",
			0,
			"684"
		],
		"AT": [
			"43",
			"00",
			"1\\d{3,12}|2\\d{6,12}|43(?:(?:0\\d|5[02-9])\\d{3,9}|2\\d{4,5}|[3467]\\d{4}|8\\d{4,6}|9\\d{4,7})|5\\d{4,12}|8\\d{7,12}|9\\d{8,12}|(?:[367]\\d|4[0-24-9])\\d{4,11}",
			[
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d)(\\d{3,12})",
					"$1 $2",
					["1(?:11|[2-9])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})",
					"$1 $2",
					["517"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3,5})",
					"$1 $2",
					["5[079]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,10})",
					"$1 $2",
					["(?:31|4)6|51|6(?:48|5[0-3579]|[6-9])|7(?:20|32|8)|[89]", "(?:31|4)6|51|6(?:485|5[0-3579]|[6-9])|7(?:20|32|8)|[89]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3,9})",
					"$1 $2",
					["[2-467]|5[2-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["5"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4,7})",
					"$1 $2 $3",
					["5"],
					"0$1"
				]
			],
			"0"
		],
		"AU": [
			"61",
			"001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011",
			"1(?:[0-79]\\d{7}(?:\\d(?:\\d{2})?)?|8[0-24-9]\\d{7})|[2-478]\\d{8}|1\\d{4,7}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				12
			],
			[
				[
					"(\\d{2})(\\d{3,4})",
					"$1 $2",
					["16"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2,4})",
					"$1 $2 $3",
					["16"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["14|4"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[2378]"],
					"(0$1)"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1(?:30|[89])"]
				]
			],
			"0",
			0,
			"(183[12])|0",
			0,
			0,
			0,
			[
				["(?:(?:241|349)0\\d\\d|8(?:51(?:0(?:0[03-9]|[12479]\\d|3[2-9]|5[0-8]|6[1-9]|8[0-7])|1(?:[0235689]\\d|1[0-69]|4[0-589]|7[0-47-9])|2(?:0[0-79]|[18][13579]|2[14-9]|3[0-46-9]|[4-6]\\d|7[89]|9[0-4])|[34]\\d\\d)|91(?:(?:[0-58]\\d|6[0135-9])\\d|7(?:0[0-24-9]|[1-9]\\d)|9(?:[0-46-9]\\d|5[0-79]))))\\d{3}|(?:2(?:[0-26-9]\\d|3[0-8]|4[02-9]|5[0135-9])|3(?:[0-3589]\\d|4[0-578]|6[1-9]|7[0-35-9])|7(?:[013-57-9]\\d|2[0-8])|8(?:55|6[0-8]|[78]\\d|9[02-9]))\\d{6}", [9]],
				["4(?:79[01]|83[0-36-9]|95[0-3])\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}", [9]],
				["180(?:0\\d{3}|2)\\d{3}", [7, 10]],
				["190[0-26]\\d{6}", [10]],
				0,
				0,
				0,
				["163\\d{2,6}", [
					5,
					6,
					7,
					8,
					9
				]],
				["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]],
				["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [
					6,
					8,
					10,
					12
				]]
			],
			"0011"
		],
		"AW": [
			"297",
			"00",
			"(?:[25-79]\\d\\d|800)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[25-9]"]
			]]
		],
		"AX": [
			"358",
			"00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))",
			"2\\d{4,9}|35\\d{4,5}|(?:60\\d\\d|800)\\d{4,6}|7\\d{5,11}|(?:[14]\\d|3[0-46-9]|50)\\d{4,8}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			0,
			"0",
			0,
			0,
			0,
			0,
			"18",
			0,
			"00"
		],
		"AZ": [
			"994",
			"00",
			"365\\d{6}|(?:[124579]\\d|60|88)\\d{7}",
			[9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["90"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					[
						"1[28]|2|365|46",
						"1[28]|2|365[45]|46",
						"1[28]|2|365(?:4|5[02])|46"
					],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[13-9]"],
					"0$1"
				]
			],
			"0"
		],
		"BA": [
			"387",
			"00",
			"6\\d{8}|(?:[35689]\\d|49|70)\\d{6}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6[1-3]|[7-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2-$3",
					["[3-5]|6[56]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["6"],
					"0$1"
				]
			],
			"0"
		],
		"BB": [
			"1",
			"011",
			"(?:246|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"246$1",
			0,
			"246"
		],
		"BD": [
			"880",
			"00",
			"[1-469]\\d{9}|8[0-79]\\d{7,8}|[2-79]\\d{8}|[2-9]\\d{7}|[3-9]\\d{6}|[57-9]\\d{5}",
			[
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{4,6})",
					"$1-$2",
					["31[5-8]|[459]1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,7})",
					"$1-$2",
					["3(?:[67]|8[013-9])|4(?:6[168]|7|[89][18])|5(?:6[128]|9)|6(?:[15]|28|4[14])|7[2-589]|8(?:0[014-9]|[12])|9[358]|(?:3[2-5]|4[235]|5[2-578]|6[0389]|76|8[3-7]|9[24])1|(?:44|66)[01346-9]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3,6})",
					"$1-$2",
					["[13-9]|2[23]"],
					"0$1"
				],
				[
					"(\\d)(\\d{7,8})",
					"$1-$2",
					["2"],
					"0$1"
				]
			],
			"0"
		],
		"BE": [
			"32",
			"00",
			"4\\d{8}|[1-9]\\d{7}",
			[8, 9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["(?:80|9)0"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[239]|4[23]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[15-8]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["4"],
					"0$1"
				]
			],
			"0"
		],
		"BF": [
			"226",
			"00",
			"[024-7]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[024-7]"]
			]]
		],
		"BG": [
			"359",
			"00",
			"00800\\d{7}|[2-7]\\d{6,7}|[89]\\d{6,8}|2\\d{5}",
			[
				6,
				7,
				8,
				9,
				12
			],
			[
				[
					"(\\d)(\\d)(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["43[1-6]|70[1-9]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2,3})",
					"$1 $2 $3",
					["[356]|4[124-7]|7[1-9]|8[1-6]|9[1-7]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["(?:70|8)0"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})",
					"$1 $2 $3",
					["43[1-7]|7"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[48]|9[08]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["9"],
					"0$1"
				]
			],
			"0"
		],
		"BH": [
			"973",
			"00",
			"[136-9]\\d{7}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[13679]|8[02-4679]"]
			]]
		],
		"BI": [
			"257",
			"00",
			"(?:[267]\\d|31)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[2367]"]
			]]
		],
		"BJ": [
			"229",
			"00",
			"(?:01\\d|8)\\d{7}",
			[8, 10],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4 $5",
				["0"]
			]]
		],
		"BL": [
			"590",
			"00",
			"7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:59(?:0(?:2[7-9]|3[3-7]|5[12]|87)|87\\d)|80[6-9]\\d\\d)\\d{4}"],
				["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],
				["80[0-5]\\d{6}"],
				["8[129]\\d{7}"],
				0,
				0,
				0,
				0,
				["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]
			]
		],
		"BM": [
			"1",
			"011",
			"(?:441|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"441$1",
			0,
			"441"
		],
		"BN": [
			"673",
			"00",
			"[2-578]\\d{6}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-578]"]
			]]
		],
		"BO": [
			"591",
			"00(?:1\\d)?",
			"(?:[2-7]\\d\\d|8001)\\d{5}",
			[8, 9],
			[
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["[23]|4[46]|50"]
				],
				[
					"(\\d{8})",
					"$1",
					["[5-7]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["8"]
				]
			],
			"0",
			0,
			"0(1\\d)?"
		],
		"BQ": [
			"599",
			"00",
			"(?:[34]1|7\\d)\\d{5}",
			[7],
			0,
			0,
			0,
			0,
			0,
			0,
			"[347]"
		],
		"BR": [
			"55",
			"00(?:1[245]|2[1-35]|31|4[13]|[56]5|99)",
			"[1-467]\\d{9,10}|55[0-46-9]\\d{8}|[34]\\d{7}|55\\d{7,8}|(?:5[0-46-9]|[89]\\d)\\d{7,9}",
			[
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{4})(\\d{4})",
					"$1-$2",
					["300|4(?:0[02]|37|86)", "300|4(?:0(?:0|20)|370|864)"]
				],
				[
					"(\\d{3})(\\d{2,3})(\\d{4})",
					"$1 $2 $3",
					["(?:[358]|90)0"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2-$3",
					["(?:[14689][1-9]|2[12478]|3[1-578]|5[13-5]|7[13-579])[2-57]"],
					"($1)"
				],
				[
					"(\\d{2})(\\d{5})(\\d{4})",
					"$1 $2-$3",
					["[16][1-9]|[2-57-9]"],
					"($1)"
				]
			],
			"0",
			0,
			"(?:0|90)(?:(1[245]|2[1-35]|31|4[13]|[56]5|99)(\\d{10,11}))?",
			"$2"
		],
		"BS": [
			"1",
			"011",
			"(?:242|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([3-8]\\d{6})$|1",
			"242$1",
			0,
			"242"
		],
		"BT": [
			"975",
			"00",
			"[178]\\d{7}|[2-8]\\d{6}",
			[7, 8],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[2-6]|7[246]|8[2-4]"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["1[67]|[78]"]
			]]
		],
		"BW": [
			"267",
			"00",
			"(?:0800|(?:[37]|800)\\d)\\d{6}|(?:[2-6]\\d|90)\\d{5}",
			[
				7,
				8,
				10
			],
			[
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["90"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[24-6]|3[15-9]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[37]"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		"BY": [
			"375",
			"810",
			"(?:[12]\\d|33|44|902)\\d{7}|8(?:0[0-79]\\d{5,7}|[1-7]\\d{9})|8(?:1[0-489]|[5-79]\\d)\\d{7}|8[1-79]\\d{6,7}|8[0-79]\\d{5}|8\\d{5}",
			[
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["800"],
					"8 $1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,4})",
					"$1 $2 $3",
					["800"],
					"8 $1"
				],
				[
					"(\\d{4})(\\d{2})(\\d{3})",
					"$1 $2-$3",
					["1(?:5[169]|6[3-5]|7[179])|2(?:1[35]|2[34]|3[3-5])", "1(?:5[169]|6(?:3[1-3]|4|5[125])|7(?:1[3-9]|7[0-24-6]|9[2-7]))|2(?:1[35]|2[34]|3[3-5])"],
					"8 0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["1(?:[56]|7[467])|2[1-3]"],
					"8 0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["[1-4]"],
					"8 0$1"
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"8 $1"
				]
			],
			"8",
			0,
			"0|80?",
			0,
			0,
			0,
			0,
			"8~10"
		],
		"BZ": [
			"501",
			"00",
			"(?:0800\\d|[2-8])\\d{6}",
			[7, 11],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["[2-8]"]
			], [
				"(\\d)(\\d{3})(\\d{4})(\\d{3})",
				"$1-$2-$3-$4",
				["0"]
			]]
		],
		"CA": [
			"1",
			"011",
			"[2-9]\\d{9}|3\\d{6}",
			[7, 10],
			0,
			"1",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:2(?:04|[23]6|[48]9|5[07]|63)|3(?:06|43|54|6[578]|82)|4(?:03|1[68]|[26]8|3[178]|50|74)|5(?:06|1[49]|48|79|8[147])|6(?:04|[18]3|39|47|72)|7(?:0[59]|42|53|78|8[02])|8(?:[06]7|19|25|7[39])|9(?:0[25]|42))[2-9]\\d{6}", [10]],
				["", [10]],
				["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}", [10]],
				["900[2-9]\\d{6}", [10]],
				["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|(?:5(?:2[125-9]|3[23]|44|66|77|88)|6(?:22|33))[2-9]\\d{6}", [10]],
				0,
				["310\\d{4}", [7]],
				0,
				["600[2-9]\\d{6}", [10]]
			]
		],
		"CC": [
			"61",
			"001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011",
			"1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}",
			[
				6,
				7,
				8,
				9,
				10,
				12
			],
			0,
			"0",
			0,
			"([59]\\d{7})$|0",
			"8$1",
			0,
			0,
			[
				["8(?:51(?:0(?:02|31|60|89)|1(?:18|76)|223)|91(?:0(?:1[0-2]|29)|1(?:[28]2|50|79)|2(?:10|64)|3(?:[06]8|22)|4[29]8|62\\d|70[23]|959))\\d{3}", [9]],
				["4(?:79[01]|83[0-36-9]|95[0-3])\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}", [9]],
				["180(?:0\\d{3}|2)\\d{3}", [7, 10]],
				["190[0-26]\\d{6}", [10]],
				0,
				0,
				0,
				0,
				["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]],
				["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [
					6,
					8,
					10,
					12
				]]
			],
			"0011"
		],
		"CD": [
			"243",
			"00",
			"(?:(?:[189]|5\\d)\\d|2)\\d{7}|[1-68]\\d{6}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["88"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["[1-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["5"],
					"0$1"
				]
			],
			"0"
		],
		"CF": [
			"236",
			"00",
			"8776\\d{4}|(?:[27]\\d|61)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[26-8]"]
			]]
		],
		"CG": [
			"242",
			"00",
			"222\\d{6}|(?:0\\d|80)\\d{7}",
			[9],
			[[
				"(\\d)(\\d{4})(\\d{4})",
				"$1 $2 $3",
				["8"]
			], [
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[02]"]
			]]
		],
		"CH": [
			"41",
			"00",
			"8\\d{11}|[2-9]\\d{8}",
			[9, 12],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8[047]|90"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[2-79]|81"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4 $5",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"CI": [
			"225",
			"00",
			"[02]\\d{9}",
			[10],
			[[
				"(\\d{2})(\\d{2})(\\d)(\\d{5})",
				"$1 $2 $3 $4",
				["2"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{4})",
				"$1 $2 $3 $4",
				["0"]
			]]
		],
		"CK": [
			"682",
			"00",
			"[2-578]\\d{4}",
			[5],
			[[
				"(\\d{2})(\\d{3})",
				"$1 $2",
				["[2-578]"]
			]]
		],
		"CL": [
			"56",
			"(?:0|1(?:1[0-69]|2[02-5]|5[13-58]|69|7[0167]|8[018]))0",
			"12300\\d{6}|6\\d{9,10}|[2-9]\\d{8}",
			[
				9,
				10,
				11
			],
			[
				[
					"(\\d{5})(\\d{4})",
					"$1 $2",
					["219", "2196"],
					"($1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["60|809"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["44"]
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2[1-36]"],
					"($1)"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["9(?:10|[2-9])"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["3[2-5]|[47]|5[1-3578]|6[13-57]|8(?:0[1-8]|[1-9])"],
					"($1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["60|8"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["60"]
				]
			]
		],
		"CM": [
			"237",
			"00",
			"[26]\\d{8}|88\\d{6,7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["88"]
			], [
				"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4 $5",
				["[26]|88"]
			]]
		],
		"CN": [
			"86",
			"00|1(?:[12]\\d|79)\\d\\d00",
			"(?:(?:1[03-689]|2\\d)\\d\\d|6)\\d{8}|1\\d{10}|[126]\\d{6}(?:\\d(?:\\d{2})?)?|86\\d{5,6}|(?:[3-579]\\d|8[0-57-9])\\d{5,9}",
			[
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{5,6})",
					"$1 $2",
					[
						"(?:10|2[0-57-9])[19]|3(?:[157]|35|49|9[1-68])|4(?:1[124-9]|2[179]|6[47-9]|7|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80)|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:07|1[236-8]|2[5-7]|[37]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3|4[13]|5[1-5]|7[0-79]|9[0-35-9])|(?:4[35]|59|85)[1-9]",
						"(?:10|2[0-57-9])(?:1[02]|9[56])|8078|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))1",
						"10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|80781|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))12",
						"10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|807812|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))123",
						"10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:078|1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))123"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5,6})",
					"$1 $2",
					[
						"3(?:[157]|35|49|9[1-68])|4(?:[17]|2[179]|6[47-9]|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80)|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]|4[13]|5[1-5])|(?:4[35]|59|85)[1-9]",
						"(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))[19]",
						"85[23](?:10|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:10|9[56])",
						"85[23](?:100|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:100|9[56])"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["(?:4|80)0"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					[
						"10|2(?:[02-57-9]|1[1-9])",
						"10|2(?:[02-57-9]|1[1-9])",
						"10[0-79]|2(?:[02-57-9]|1[1-79])|(?:10|21)8(?:0[1-9]|[1-9])"
					],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["3(?:[3-59]|7[02-68])|4(?:[26-8]|3[3-9]|5[2-9])|5(?:3[03-9]|[468]|7[028]|9[2-46-9])|6|7(?:[0-247]|3[04-9]|5[0-4689]|6[2368])|8(?:[1-358]|9[1-7])|9(?:[013479]|5[1-5])|(?:[34]1|55|79|87)[02-9]"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{7,8})",
					"$1 $2",
					["9"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["80"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[3-578]"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["1[3-9]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3 $4",
					["[12]"],
					"0$1",
					1
				]
			],
			"0",
			0,
			"(1(?:[12]\\d|79)\\d\\d)|0",
			0,
			0,
			0,
			0,
			"00"
		],
		"CO": [
			"57",
			"00(?:4(?:[14]4|56)|[579])",
			"(?:46|60\\d\\d)\\d{6}|(?:1\\d|[39])\\d{9}",
			[
				8,
				10,
				11
			],
			[
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["46"]
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["6|90"],
					"($1)"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["3[0-357]|9[14]"]
				],
				[
					"(\\d)(\\d{3})(\\d{7})",
					"$1-$2-$3",
					["1"],
					"0$1",
					0,
					"$1 $2 $3"
				]
			],
			"0",
			0,
			"0([3579]|4(?:[14]4|56))?"
		],
		"CR": [
			"506",
			"00",
			"(?:8\\d|90)\\d{8}|(?:[24-8]\\d{3}|3005)\\d{4}",
			[8, 10],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2-7]|8[3-9]"]
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"$1-$2-$3",
				["[89]"]
			]],
			0,
			0,
			"(19(?:0[0-2468]|1[09]|20|66|77|99))"
		],
		"CU": [
			"53",
			"119",
			"(?:[2-7]|8\\d\\d)\\d{7}|[2-47]\\d{6}|[34]\\d{5}",
			[
				6,
				7,
				8,
				10
			],
			[
				[
					"(\\d{2})(\\d{4,6})",
					"$1 $2",
					["2[1-4]|[34]"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{6,7})",
					"$1 $2",
					["7"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["[56]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"CV": [
			"238",
			"0",
			"(?:[2-59]\\d\\d|800)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["[2-589]"]
			]]
		],
		"CW": [
			"599",
			"00",
			"(?:[34]1|60|(?:7|9\\d)\\d)\\d{5}",
			[7, 8],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[3467]"]
			], [
				"(\\d)(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["9[4-8]"]
			]],
			0,
			0,
			0,
			0,
			0,
			"[69]"
		],
		"CX": [
			"61",
			"001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011",
			"1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}",
			[
				6,
				7,
				8,
				9,
				10,
				12
			],
			0,
			"0",
			0,
			"([59]\\d{7})$|0",
			"8$1",
			0,
			0,
			[
				["8(?:51(?:0(?:01|30|59|88)|1(?:17|46|75)|2(?:22|35))|91(?:00[6-9]|1(?:[28]1|49|78)|2(?:09|63)|3(?:12|26|75)|4(?:56|97)|64\\d|7(?:0[01]|1[0-2])|958))\\d{3}", [9]],
				["4(?:79[01]|83[0-36-9]|95[0-3])\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}", [9]],
				["180(?:0\\d{3}|2)\\d{3}", [7, 10]],
				["190[0-26]\\d{6}", [10]],
				0,
				0,
				0,
				0,
				["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]],
				["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [
					6,
					8,
					10,
					12
				]]
			],
			"0011"
		],
		"CY": [
			"357",
			"00",
			"(?:[279]\\d|[58]0)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{6})",
				"$1 $2",
				["[257-9]"]
			]]
		],
		"CZ": [
			"420",
			"00",
			"(?:[2-578]\\d|60)\\d{7}|9\\d{8,11}",
			[
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2-8]|9[015-7]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{2})",
					"$1 $2 $3 $4",
					["96"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["9"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["9"]
				]
			]
		],
		"DE": [
			"49",
			"00",
			"[2579]\\d{5,14}|49(?:[34]0|69|8\\d)\\d\\d?|49(?:37|49|60|7[089]|9\\d)\\d{1,3}|49(?:2[024-9]|3[2-689]|7[1-7])\\d{1,8}|(?:1|[368]\\d|4[0-8])\\d{3,13}|49(?:[015]\\d|2[13]|31|[46][1-8])\\d{1,9}",
			[
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12,
				13,
				14,
				15
			],
			[
				[
					"(\\d{2})(\\d{3,13})",
					"$1 $2",
					["3[02]|40|[68]9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,12})",
					"$1 $2",
					["2(?:0[1-389]|1[124]|2[18]|3[14])|3(?:[35-9][15]|4[015])|906|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1", "2(?:0[1-389]|12[0-8])|3(?:[35-9][15]|4[015])|906|2(?:[13][14]|2[18])|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{2,11})",
					"$1 $2",
					["[24-6]|3(?:[3569][02-46-9]|4[2-4679]|7[2-467]|8[2-46-8])|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]", "[24-6]|3(?:3(?:0[1-467]|2[127-9]|3[124578]|7[1257-9]|8[1256]|9[145])|4(?:2[135]|4[13578]|9[1346])|5(?:0[14]|2[1-3589]|6[1-4]|7[13468]|8[13568])|6(?:2[1-489]|3[124-6]|6[13]|7[12579]|8[1-356]|9[135])|7(?:2[1-7]|4[145]|6[1-5]|7[1-4])|8(?:21|3[1468]|6|7[1467]|8[136])|9(?:0[12479]|2[1358]|4[134679]|6[1-9]|7[136]|8[147]|9[1468]))|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]|3[68]4[1347]|3(?:47|60)[1356]|3(?:3[46]|46|5[49])[1246]|3[4579]3[1357]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["138"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{2,10})",
					"$1 $2",
					["3"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5,11})",
					"$1 $2",
					["181"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{4,10})",
					"$1 $2 $3",
					["1(?:3|80)|9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7,8})",
					"$1 $2",
					["1[67]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7,12})",
					"$1 $2",
					["8"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{6})",
					"$1 $2",
					[
						"185",
						"1850",
						"18500"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{7})",
					"$1 $2",
					["18[68]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{7})",
					"$1 $2",
					["15[1279]"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{6})",
					"$1 $2",
					["15[03568]", "15(?:[0568]|3[13])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{8})",
					"$1 $2",
					["18"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{7,8})",
					"$1 $2 $3",
					["1(?:6[023]|7)"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{2})(\\d{7})",
					"$1 $2 $3",
					["15[279]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{8})",
					"$1 $2 $3",
					["15"],
					"0$1"
				]
			],
			"0"
		],
		"DJ": [
			"253",
			"00",
			"(?:2\\d|77)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[27]"]
			]]
		],
		"DK": [
			"45",
			"00",
			"[2-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[2-9]"]
			]]
		],
		"DM": [
			"1",
			"011",
			"(?:[58]\\d\\d|767|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-7]\\d{6})$|1",
			"767$1",
			0,
			"767"
		],
		"DO": [
			"1",
			"011",
			"(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			0,
			0,
			0,
			"8001|8[024]9"
		],
		"DZ": [
			"213",
			"00",
			"(?:[1-4]|[5-79]\\d|80)\\d{7}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[1-4]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[5-8]"],
					"0$1"
				]
			],
			"0"
		],
		"EC": [
			"593",
			"00",
			"1\\d{9,10}|(?:[2-7]|9\\d)\\d{7}",
			[
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2-$3",
					["[2-7]"],
					"(0$1)",
					0,
					"$1-$2-$3"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["1"]
				]
			],
			"0"
		],
		"EE": [
			"372",
			"00",
			"8\\d{9}|[4578]\\d{7}|(?:[3-8]\\d|90)\\d{5}",
			[
				7,
				8,
				10
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[369]|4[3-8]|5(?:[0-2]|5[0-478]|6[45])|7[1-9]|88", "[369]|4[3-8]|5(?:[02]|1(?:[0-8]|95)|5[0-478]|6(?:4[0-4]|5[1-589]))|7[1-9]|88"]
				],
				[
					"(\\d{4})(\\d{3,4})",
					"$1 $2",
					["[45]|8(?:00|[1-49])", "[45]|8(?:00[1-9]|[1-49])"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["7"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		"EG": [
			"20",
			"00",
			"[189]\\d{8,9}|[24-6]\\d{8}|[135]\\d{7}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{7,8})",
					"$1 $2",
					["[23]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{6,7})",
					"$1 $2",
					["1[35]|[4-6]|8[2468]|9[235-7]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{8})",
					"$1 $2",
					["1"],
					"0$1"
				]
			],
			"0"
		],
		"EH": [
			"212",
			"00",
			"[5-8]\\d{8}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["528[89]\\d{5}"],
				["(?:6(?:[0-79]\\d|8[0-247-9])|7(?:[016-8]\\d|2[0-8]|5[0-5]))\\d{6}"],
				["80[0-7]\\d{6}"],
				["89\\d{7}"],
				0,
				0,
				0,
				0,
				["(?:592(?:4[0-2]|93)|80[89]\\d\\d)\\d{4}"]
			]
		],
		"ER": [
			"291",
			"00",
			"[178]\\d{6}",
			[7],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[178]"],
				"0$1"
			]],
			"0"
		],
		"ES": [
			"34",
			"00",
			"[5-9]\\d{8}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[89]00"]
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-9]"]
			]]
		],
		"ET": [
			"251",
			"00",
			"(?:11|[2-57-9]\\d)\\d{7}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[1-57-9]"],
				"0$1"
			]],
			"0"
		],
		"FI": [
			"358",
			"00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))",
			"[1-35689]\\d{4}|7\\d{10,11}|(?:[124-7]\\d|3[0-46-9])\\d{8}|[1-9]\\d{5,8}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{5})",
					"$1",
					["20[2-59]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,7})",
					"$1 $2",
					["(?:[1-3]0|[68])0|70[07-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4,8})",
					"$1 $2",
					["[14]|2[09]|50|7[135]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{6,10})",
					"$1 $2",
					["7"],
					"0$1"
				],
				[
					"(\\d)(\\d{4,9})",
					"$1 $2",
					["(?:19|[2568])[1-8]|3(?:0[1-9]|[1-9])|9"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			"1[03-79]|[2-9]",
			0,
			"00"
		],
		"FJ": [
			"679",
			"0(?:0|52)",
			"45\\d{5}|(?:0800\\d|[235-9])\\d{6}",
			[7, 11],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[235-9]|45"]
			], [
				"(\\d{4})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["0"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"FK": [
			"500",
			"00",
			"[2-7]\\d{4}",
			[5]
		],
		"FM": [
			"691",
			"00",
			"(?:[39]\\d\\d|820)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[389]"]
			]]
		],
		"FO": [
			"298",
			"00",
			"[2-9]\\d{5}",
			[6],
			[[
				"(\\d{6})",
				"$1",
				["[2-9]"]
			]],
			0,
			0,
			"(10(?:01|[12]0|88))"
		],
		"FR": [
			"33",
			"00",
			"[1-9]\\d{8}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"],
				"0 $1"
			], [
				"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4 $5",
				["[1-79]"],
				"0$1"
			]],
			"0"
		],
		"GA": [
			"241",
			"00",
			"(?:[067]\\d|11)\\d{6}|[2-7]\\d{6}",
			[7, 8],
			[
				[
					"(\\d)(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[2-7]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["0"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["11|[67]"],
					"0$1"
				]
			],
			0,
			0,
			"0(11\\d{6}|60\\d{6}|61\\d{6}|6[256]\\d{6}|7[467]\\d{6})",
			"$1"
		],
		"GB": [
			"44",
			"00",
			"[1-357-9]\\d{9}|[18]\\d{8}|8\\d{6}",
			[
				7,
				9,
				10
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					[
						"800",
						"8001",
						"80011",
						"800111",
						"8001111"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					[
						"845",
						"8454",
						"84546",
						"845464"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["800"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{4,5})",
					"$1 $2",
					[
						"1(?:38|5[23]|69|76|94)",
						"1(?:(?:38|69)7|5(?:24|39)|768|946)",
						"1(?:3873|5(?:242|39[4-6])|(?:697|768)[347]|9467)"
					],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5,6})",
					"$1 $2",
					["1(?:[2-69][02-9]|[78])"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[25]|7(?:0|6[02-9])", "[25]|7(?:0|6(?:[03-9]|2[356]))"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{6})",
					"$1 $2",
					["7"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[1389]"],
					"0$1"
				]
			],
			"0",
			0,
			"0|180020",
			0,
			0,
			0,
			[
				["(?:1(?:1(?:3(?:[0-58]\\d\\d|73[0-5])|4(?:(?:[0-5]\\d|70)\\d|69[7-9])|(?:(?:5[0-26-9]|[78][0-49])\\d|6(?:[0-4]\\d|5[01]))\\d)|(?:2(?:(?:0[024-9]|2[3-9]|3[3-79]|4[1-689]|[58][02-9]|6[0-47-9]|7[013-9]|9\\d)\\d|1(?:[0-7]\\d|8[0-3]))|(?:3(?:0\\d|1[0-8]|[25][02-9]|3[02-579]|[468][0-46-9]|7[1-35-79]|9[2-578])|4(?:0[03-9]|[137]\\d|[28][02-57-9]|4[02-69]|5[0-8]|[69][0-79])|5(?:0[1-35-9]|[16]\\d|2[024-9]|3[015689]|4[02-9]|5[03-9]|7[0-35-9]|8[0-468]|9[0-57-9])|6(?:0[034689]|1\\d|2[0-35689]|[38][013-9]|4[1-467]|5[0-69]|6[13-9]|7[0-8]|9[0-24578])|7(?:0[0246-9]|2\\d|3[0236-8]|4[03-9]|5[0-46-9]|6[013-9]|7[0-35-9]|8[024-9]|9[02-9])|8(?:0[35-9]|2[1-57-9]|3[02-578]|4[0-578]|5[124-9]|6[2-69]|7\\d|8[02-9]|9[02569])|9(?:0[02-589]|[18]\\d|2[02-689]|3[1-57-9]|4[2-9]|5[0-579]|6[2-47-9]|7[0-24578]|9[2-57]))\\d)\\d)|2(?:0[013478]|3[0189]|4[017]|8[0-46-9]|9[0-2])\\d{3})\\d{4}|1(?:2(?:0(?:46[1-4]|87[2-9])|545[1-79]|76(?:2\\d|3[1-8]|6[1-6])|9(?:7(?:2[0-4]|3[2-5])|8(?:2[2-8]|7[0-47-9]|8[3-5])))|3(?:6(?:38[2-5]|47[23])|8(?:47[04-9]|64[0157-9]))|4(?:044[1-7]|20(?:2[23]|8\\d)|6(?:0(?:30|5[2-57]|6[1-8]|7[2-8])|140)|8(?:052|87[1-3]))|5(?:2(?:4(?:3[2-79]|6\\d)|76\\d)|6(?:26[06-9]|686))|6(?:06(?:4\\d|7[4-79])|295[5-7]|35[34]\\d|47(?:24|61)|59(?:5[08]|6[67]|74)|9(?:55[0-4]|77[23]))|7(?:26(?:6[13-9]|7[0-7])|(?:442|688)\\d|50(?:2[0-3]|[3-68]2|76))|8(?:27[56]\\d|37(?:5[2-5]|8[239])|843[2-58])|9(?:0(?:0(?:6[1-8]|85)|52\\d)|3583|4(?:66[1-8]|9(?:2[01]|81))|63(?:23|3[1-4])|9561))\\d{3}", [9, 10]],
				["7(?:457[0-57-9]|700[01]|911[028])\\d{5}|7(?:[1-3]\\d\\d|4(?:[0-46-9]\\d|5[0-689])|5(?:0[0-8]|[13-9]\\d|2[0-35-9])|7(?:0[1-9]|[1-7]\\d|8[02-9]|9[0-689])|8(?:[014-9]\\d|[23][0-8])|9(?:[024-9]\\d|1[02-9]|3[0-689]))\\d{6}", [10]],
				["80[08]\\d{7}|800\\d{6}|8001111"],
				["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[2-49]))\\d{7}|845464\\d", [7, 10]],
				["70\\d{8}", [10]],
				0,
				["(?:3[0347]|55)\\d{8}", [10]],
				["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]],
				["56\\d{8}", [10]]
			],
			0,
			" x"
		],
		"GD": [
			"1",
			"011",
			"(?:473|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"473$1",
			0,
			"473"
		],
		"GE": [
			"995",
			"00",
			"(?:[3-57]\\d\\d|800)\\d{6}",
			[9],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["70"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["32"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[57]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[348]"],
					"0$1"
				]
			],
			"0"
		],
		"GF": [
			"594",
			"00",
			"(?:694\\d|7093)\\d{5}|(?:59|[89]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-7]|80[6-9]|9[47]"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[89]"],
				"0$1"
			]],
			"0"
		],
		"GG": [
			"44",
			"00",
			"(?:1481|[357-9]\\d{3})\\d{6}|8\\d{6}(?:\\d{2})?",
			[
				7,
				9,
				10
			],
			0,
			"0",
			0,
			"([25-9]\\d{5})$|0|180020",
			"1481$1",
			0,
			0,
			[
				["1481[25-9]\\d{5}", [10]],
				["7(?:(?:781|839)\\d|911[17])\\d{5}", [10]],
				["80[08]\\d{7}|800\\d{6}|8001111"],
				["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[0-3]))\\d{7}|845464\\d", [7, 10]],
				["70\\d{8}", [10]],
				0,
				["(?:3[0347]|55)\\d{8}", [10]],
				["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]],
				["56\\d{8}", [10]]
			]
		],
		"GH": [
			"233",
			"00",
			"[235]\\d{8}|800\\d{5,6}",
			[8, 9],
			[[
				"(\\d{3})(\\d{5})",
				"$1 $2",
				["8"],
				"0$1"
			], [
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[2358]"],
				"0$1"
			]],
			"0"
		],
		"GI": [
			"350",
			"00",
			"(?:[25]\\d|60)\\d{6}",
			[8],
			[[
				"(\\d{3})(\\d{5})",
				"$1 $2",
				["2"]
			]]
		],
		"GL": [
			"299",
			"00",
			"(?:19|[2-689]\\d|70)\\d{4}",
			[6],
			[[
				"(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["19|[2-9]"]
			]]
		],
		"GM": [
			"220",
			"00",
			"[2-9]\\d{6}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-9]"]
			]]
		],
		"GN": [
			"224",
			"00",
			"722\\d{6}|(?:3|6\\d)\\d{7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["3"]
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[67]"]
			]]
		],
		"GP": [
			"590",
			"00",
			"7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-79]|80[6-9]"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"],
				"0$1"
			]],
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:59(?:0(?:0[1-68]|[14][0-24-9]|2[0-68]|3[1-9]|5[3-579]|[68][0-689]|7[08]|9\\d)|87\\d)|80[6-9]\\d\\d)\\d{4}"],
				["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],
				["80[0-5]\\d{6}"],
				["8[129]\\d{7}"],
				0,
				0,
				0,
				0,
				["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]
			]
		],
		"GQ": [
			"240",
			"00",
			"222\\d{6}|(?:3\\d|55|[89]0)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[235]"]
			], [
				"(\\d{3})(\\d{6})",
				"$1 $2",
				["[89]"]
			]]
		],
		"GR": [
			"30",
			"00",
			"5005000\\d{3}|8\\d{9,11}|(?:[269]\\d|70)\\d{8}",
			[
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["21|7"]
				],
				[
					"(\\d{4})(\\d{6})",
					"$1 $2",
					["2(?:2|3[2-57-9]|4[2-469]|5[2-59]|6[2-9]|7[2-69]|8[2-49])|5"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2689]"]
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{5})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		"GT": [
			"502",
			"00",
			"80\\d{6}|(?:1\\d{3}|[2-7])\\d{7}",
			[8, 11],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2-8]"]
			], [
				"(\\d{4})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["1"]
			]]
		],
		"GU": [
			"1",
			"011",
			"(?:[58]\\d\\d|671|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"671$1",
			0,
			"671"
		],
		"GW": [
			"245",
			"00",
			"[49]\\d{8}|4\\d{6}",
			[7, 9],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["40"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[49]"]
			]]
		],
		"GY": [
			"592",
			"001",
			"(?:[2-8]\\d{3}|9008)\\d{3}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-9]"]
			]]
		],
		"HK": [
			"852",
			"00(?:30|5[09]|[126-9]?)",
			"8[0-46-9]\\d{6,7}|9\\d{4,7}|(?:[2-7]|9\\d{3})\\d{7}",
			[
				5,
				6,
				7,
				8,
				9,
				11
			],
			[
				[
					"(\\d{3})(\\d{2,5})",
					"$1 $2",
					["900", "9003"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[2-7]|8[1-4]|9(?:0[1-9]|[1-8])"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["9"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"HN": [
			"504",
			"00",
			"8\\d{10}|[237-9]\\d{7}",
			[8, 11],
			[[
				"(\\d{4})(\\d{4})",
				"$1-$2",
				["[237-9]"]
			]]
		],
		"HR": [
			"385",
			"00",
			"[2-69]\\d{8}|80\\d{5,7}|[1-79]\\d{7}|6\\d{6}",
			[
				7,
				8,
				9
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["6[01]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["6|7[245]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2-57]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"HT": [
			"509",
			"00",
			"[2-589]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{4})",
				"$1 $2 $3",
				["[2-589]"]
			]]
		],
		"HU": [
			"36",
			"00",
			"[235-7]\\d{8}|[1-9]\\d{7}",
			[8, 9],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"(06 $1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[27][2-9]|3[2-7]|4[24-9]|5[2-79]|6|8[2-57-9]|9[2-69]"],
					"(06 $1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2-9]"],
					"06 $1"
				]
			],
			"06"
		],
		"ID": [
			"62",
			"00[89]",
			"00[1-9]\\d{9,14}|(?:[1-36]|8\\d{5})\\d{6}|00\\d{9}|[1-9]\\d{8,10}|[2-9]\\d{7}",
			[
				7,
				8,
				9,
				10,
				11,
				12,
				13,
				14,
				15,
				16,
				17
			],
			[
				[
					"(\\d)(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["15"]
				],
				[
					"(\\d{2})(\\d{5,9})",
					"$1 $2",
					["2[124]|[36]1"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{5,7})",
					"$1 $2",
					["800"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5,8})",
					"$1 $2",
					["[2-79]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{3})",
					"$1-$2-$3",
					["8[1-35-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6,8})",
					"$1 $2",
					["1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["804"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["80"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})(\\d{4,5})",
					"$1-$2-$3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"IE": [
			"353",
			"00",
			"(?:1\\d|[2569])\\d{6,8}|4\\d{6,9}|7\\d{8}|8\\d{8,9}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["2[24-9]|47|58|6[237-9]|9[35-9]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[45]0"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2569]|4[1-69]|7[14]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["70"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["81"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[78]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["4"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3 $4",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"IL": [
			"972",
			"0(?:0|1[2-9])",
			"1\\d{6}(?:\\d{3,5})?|[57]\\d{8}|[1-489]\\d{7}",
			[
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{4})(\\d{3})",
					"$1-$2",
					["125"]
				],
				[
					"(\\d{4})(\\d{2})(\\d{2})",
					"$1-$2-$3",
					["121"]
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[2-489]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[57]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1-$2-$3",
					["12"]
				],
				[
					"(\\d{4})(\\d{6})",
					"$1-$2",
					["159"]
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{3})",
					"$1-$2-$3-$4",
					["1[7-9]"]
				],
				[
					"(\\d{3})(\\d{1,2})(\\d{3})(\\d{4})",
					"$1-$2 $3-$4",
					["15"]
				]
			],
			"0"
		],
		"IM": [
			"44",
			"00",
			"1624\\d{6}|(?:[3578]\\d|90)\\d{8}",
			[10],
			0,
			"0",
			0,
			"([25-8]\\d{5})$|0|180020",
			"1624$1",
			0,
			"74576|(?:16|7[56])24"
		],
		"IN": [
			"91",
			"00",
			"(?:000800|[2-9]\\d\\d)\\d{7}|1\\d{7,12}",
			[
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d{8})",
					"$1",
					[
						"5(?:0|2[23]|3[03]|[67]1|88)",
						"5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|888)",
						"5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|8888)"
					],
					0,
					1
				],
				[
					"(\\d{4})(\\d{4,5})",
					"$1 $2",
					["180", "1800"],
					0,
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["140"],
					0,
					1
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					[
						"11|2[02]|33|4[04]|79[1-7]|80[2-46]",
						"11|2[02]|33|4[04]|79(?:[1-6]|7[19])|80(?:[2-4]|6[0-589])",
						"11|2[02]|33|4[04]|79(?:[124-6]|3(?:[02-9]|1[0-24-9])|7(?:1|9[1-6]))|80(?:[2-4]|6[0-589])"
					],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					[
						"1(?:2[0-249]|3[0-25]|4[145]|[68]|7[1257])|2(?:1[257]|3[013]|4[01]|5[0137]|6[0158]|78|8[1568])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|5[12]|[78]1)|6(?:12|[2-4]1|5[17]|6[13]|80)|7(?:12|3[134]|61|88)|8(?:16|2[014]|3[126]|6[136]|7[078]|8[34]|91)|(?:43|59|75)[15]|(?:1[59]|29|67)[14]",
						"1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|674|7(?:(?:3[34]|5[15])[2-6]|61[346]|88[0-8])|8(?:70[2-6]|84[235-7]|91[3-7])|(?:1(?:29|60|8[06])|261|552|6(?:12|[2-47]1|5[17]|6[13]|80)|7(?:12|31)|8(?:16|2[014]|3[126]|6[136]|7[78]|83))[2-7]",
						"1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|6(?:12(?:[2-6]|7[0-8])|74[2-7])|7(?:3171|5[15][2-6]|61[346]|88(?:[2-7]|82))|8(?:70[2-6]|84(?:[2356]|7[19])|91(?:[3-6]|7[19]))|73[134][2-6]|8(?:16|2[014]|3[126]|6[136]|7[78]|83)(?:[2-6]|7[19])|(?:1(?:29|60|8[06])|261|552|6(?:[2-4]1|5[17]|6[13]|7(?:1|4[0189])|80)|7(?:12|88[01]))[2-7]"
					],
					"0$1",
					1
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					[
						"1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2[2457-9]|3[2-5]|4[235-7]|5[2-689]|6[24578]|7[235689]|8[1-6])|7(?:1[013-9]|3[129]|5[29]|6[02-5]|70)|807",
						"1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2(?:[2457]|84|95)|3(?:[2-4]|55)|4[235-7]|5[2-689]|6[24578]|7(?:[23569]|8[0-57-9])|8[1-6])|7(?:1(?:[013-8]|9[6-9])|3(?:17|2[0-49]|9[2-57])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4|5[0-367])|70[13-7])|807[19]",
						"1(?:[2-479]|5(?:[0236-9]|5[013-9]))|[2-5]|6(?:2(?:84|95)|355|8(?:28[235-7]|3))|73179|807(?:1|9[1-3])|(?:1552|6(?:(?:1[1358]|2[2457]|3[2-4]|4[235-7]|5[2-689]|6[24578])\\d|7(?:[23569]\\d|8[0-57-9])|8(?:[14-6]\\d|2[0-79]))|7(?:1(?:[013-8]\\d|9[6-9])|3(?:2[0-49]|9[2-57])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4\\d|5[0-367])|70[13-7]))[2-7]"
					],
					"0$1",
					1
				],
				[
					"(\\d{5})(\\d{5})",
					"$1 $2",
					["16|[6-9]"],
					"0$1",
					1
				],
				[
					"(\\d{4})(\\d{2,4})(\\d{4})",
					"$1 $2 $3",
					["18[06]", "18[06]0"],
					0,
					1
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["18"],
					0,
					1
				]
			],
			"0"
		],
		"IO": [
			"246",
			"00",
			"3\\d{6}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["3"]
			]]
		],
		"IQ": [
			"964",
			"00",
			"(?:1|7\\d\\d)\\d{7}|[2-6]\\d{7,8}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2-6]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"0$1"
				]
			],
			"0"
		],
		"IR": [
			"98",
			"00",
			"[1-9]\\d{9}|(?:[1-8]\\d\\d|9)\\d{3,4}",
			[
				4,
				5,
				6,
				7,
				10
			],
			[
				[
					"(\\d{4,5})",
					"$1",
					["96"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4,5})",
					"$1 $2",
					["(?:1[137]|2[13-68]|3[1458]|4[145]|5[1468]|6[16]|7[1467]|8[13467])[12689]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[1-8]"],
					"0$1"
				]
			],
			"0"
		],
		"IS": [
			"354",
			"00|1(?:0(?:01|[12]0)|100)",
			"(?:38\\d|[4-9])\\d{6}",
			[7, 9],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[4-9]"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["3"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"IT": [
			"39",
			"00",
			"0\\d{5,11}|1\\d{8,10}|3(?:[0-8]\\d{7,10}|9\\d{7,8})|(?:43|55|70)\\d{8}|8\\d{5}(?:\\d{2,4})?",
			[
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{4,6})",
					"$1 $2",
					["0[26]"]
				],
				[
					"(\\d{3})(\\d{3,6})",
					"$1 $2",
					["0[13-57-9][0159]|8(?:03|4[17]|9[2-5])", "0[13-57-9][0159]|8(?:03|4[17]|9(?:2|3[04]|[45][0-4]))"]
				],
				[
					"(\\d{4})(\\d{2,6})",
					"$1 $2",
					["0(?:[13-579][2-46-8]|8[236-8])"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["894"]
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["0[26]|5"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["1(?:44|[679])|[378]|43"]
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["0[13-57-9][0159]|14"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{5})",
					"$1 $2 $3",
					["0[26]"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{4,5})",
					"$1 $2 $3",
					["[03]"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				["0(?:669[0-79]\\d{1,6}|831\\d{2,8})|0(?:1(?:[0159]\\d|[27][1-5]|31|4[1-4]|6[1356]|8[2-57])|2\\d\\d|3(?:[0159]\\d|2[1-4]|3[12]|[48][1-6]|6[2-59]|7[1-7])|4(?:[0159]\\d|[23][1-9]|4[245]|6[1-5]|7[1-4]|81)|5(?:[0159]\\d|2[1-5]|3[2-6]|4[1-79]|6[4-6]|7[1-578]|8[3-8])|6(?:[0-57-9]\\d|6[0-8])|7(?:[0159]\\d|2[12]|3[1-7]|4[2-46]|6[13569]|7[13-6]|8[1-59])|8(?:[0159]\\d|2[3-578]|3[2356]|[6-8][1-5])|9(?:[0159]\\d|[238][1-5]|4[12]|6[1-8]|7[1-6]))\\d{2,7}"],
				["3[2-9]\\d{7,8}|(?:31|43)\\d{8}", [9, 10]],
				["80(?:0\\d{3}|3)\\d{3}", [6, 9]],
				["(?:0878\\d{3}|89(?:2\\d|3[04]|4(?:[0-4]|[5-9]\\d\\d)|5[0-4]))\\d\\d|(?:1(?:44|6[346])|89(?:38|5[5-9]|9))\\d{6}", [
					6,
					8,
					9,
					10
				]],
				["1(?:78\\d|99)\\d{6}", [9, 10]],
				["3[2-8]\\d{9,10}", [11, 12]],
				0,
				0,
				["55\\d{8}", [10]],
				["84(?:[08]\\d{3}|[17])\\d{3}", [6, 9]]
			]
		],
		"JE": [
			"44",
			"00",
			"1534\\d{6}|(?:[3578]\\d|90)\\d{8}",
			[10],
			0,
			"0",
			0,
			"([0-24-8]\\d{5})$|0|180020",
			"1534$1",
			0,
			0,
			[
				["1534[0-24-8]\\d{5}"],
				["7(?:(?:(?:50|82)9|937)\\d|7(?:00[378]|97\\d))\\d{5}"],
				["80(?:07(?:35|81)|8901)\\d{4}"],
				["(?:8(?:4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|90(?:066[59]|1810|71(?:07|55)))\\d{4}"],
				["701511\\d{4}"],
				0,
				["(?:3(?:0(?:07(?:35|81)|8901)|3\\d{4}|4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|55\\d{4})\\d{4}"],
				["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}"],
				["56\\d{8}"]
			]
		],
		"JM": [
			"1",
			"011",
			"(?:[58]\\d\\d|658|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			0,
			0,
			0,
			"658|876"
		],
		"JO": [
			"962",
			"00",
			"(?:(?:[2689]|7\\d)\\d|32|427|53)\\d{6}",
			[8, 9],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2356]|87"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{5,6})",
					"$1 $2",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["70"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[47]"],
					"0$1"
				]
			],
			"0"
		],
		"JP": [
			"81",
			"010",
			"00[1-9]\\d{6,14}|[25-9]\\d{9}|(?:00|[1-9]\\d\\d)\\d{6}",
			[
				8,
				9,
				10,
				11,
				12,
				13,
				14,
				15,
				16,
				17
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1-$2-$3",
					["(?:12|57|99)0"],
					"0$1"
				],
				[
					"(\\d{4})(\\d)(\\d{4})",
					"$1-$2-$3",
					[
						"1(?:26|3[79]|4[56]|5[4-68]|6[3-5])|499|5(?:76|97)|746|8(?:3[89]|47|51)|9(?:80|9[16])",
						"1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:76|97)9|7468|8(?:3(?:8[7-9]|96)|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]",
						"1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:769|979[2-69])|7468|8(?:3(?:8[7-9]|96[2457-9])|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]"
					],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["60"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1-$2-$3",
					["3|4(?:2[09]|7[01])|6[1-9]", "3|4(?:2(?:0|9[02-69])|7(?:0[019]|1))|6[1-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					[
						"1(?:1|5[45]|77|88|9[69])|2(?:2[1-37]|3[0-269]|4[59]|5|6[24]|7[1-358]|8[1369]|9[0-38])|4(?:[28][1-9]|3[0-57]|[45]|6[248]|7[2-579]|9[29])|5(?:2|3[0459]|4[0-369]|5[29]|8[02389]|9[0-389])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9[2-6])|8(?:2[124589]|3[26-9]|49|51|6|7[0-468]|8[68]|9[019])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9[1-489])",
						"1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2(?:[127]|3[014-9])|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9[19])|62|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|8[1-9]|9[29])|5(?:2|3(?:[045]|9[0-8])|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0-2469])|3(?:[29]|60)|49|51|6(?:[0-24]|36|5[0-3589]|7[23]|9[01459])|7[0-468]|8[68])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9(?:[1289]|3[34]|4[0178]))|(?:264|837)[016-9]|2(?:57|93)[015-9]|(?:25[0468]|422|838)[01]|(?:47[59]|59[89]|8(?:6[68]|9))[019]",
						"1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3(?:[045]|9(?:[0-58]|6[4-9]|7[0-35689]))|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0169])|3(?:[29]|60|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[2-57-9]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|7(?:2[2-468]|3[78])|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:8294|96)[1-3]|2(?:57|93)[015-9]|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|8292|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1-$2-$3",
					["[14]|[289][2-9]|5[3-9]|7[2-4679]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["800"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1-$2-$3",
					["[25-9]"],
					"0$1"
				]
			],
			"0",
			0,
			"(000[2569]\\d{4,6})$|(?:(?:003768)0?)|0",
			"$1"
		],
		"KE": [
			"254",
			"000",
			"(?:[17]\\d\\d|900)\\d{6}|(?:2|80)0\\d{6,7}|[4-6]\\d{6,8}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{5,7})",
					"$1 $2",
					["[24-6]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["[17]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				]
			],
			"0"
		],
		"KG": [
			"996",
			"00",
			"8\\d{9}|[235-9]\\d{8}",
			[9, 10],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["3(?:1[346]|[24-79])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[235-79]|88"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d)(\\d{2,3})",
					"$1 $2 $3 $4",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"KH": [
			"855",
			"00[14-9]",
			"1\\d{9}|[1-9]\\d{7,8}",
			[
				8,
				9,
				10
			],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[1-9]"],
				"0$1"
			], [
				"(\\d{4})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["1"]
			]],
			"0"
		],
		"KI": [
			"686",
			"00",
			"(?:[37]\\d|6[0-79])\\d{6}|(?:[2-48]\\d|50)\\d{3}",
			[5, 8],
			0,
			"0"
		],
		"KM": [
			"269",
			"00",
			"[3478]\\d{6}",
			[7],
			[[
				"(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["[3478]"]
			]]
		],
		"KN": [
			"1",
			"011",
			"(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-7]\\d{6})$|1",
			"869$1",
			0,
			"869"
		],
		"KP": [
			"850",
			"00|99",
			"85\\d{6}|(?:19\\d|[2-7])\\d{7}",
			[8, 10],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2-7]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				]
			],
			"0"
		],
		"KR": [
			"82",
			"00(?:[125689]|3(?:[46]5|91)|7(?:00|27|3|55|6[126]))",
			"00[1-9]\\d{8,11}|(?:[12]|5\\d{3})\\d{7}|[13-6]\\d{9}|(?:[1-6]\\d|80)\\d{7}|[3-6]\\d{4,5}|(?:00|7)0\\d{8}",
			[
				5,
				6,
				8,
				9,
				10,
				11,
				12,
				13,
				14
			],
			[
				[
					"(\\d{2})(\\d{3,4})",
					"$1-$2",
					["(?:3[1-3]|[46][1-4]|5[1-5])1"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{4})",
					"$1-$2",
					["1"]
				],
				[
					"(\\d)(\\d{3,4})(\\d{4})",
					"$1-$2-$3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[36]0|8"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1-$2-$3",
					["[1346]|5[1-5]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1-$2-$3",
					["[57]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{5})(\\d{4})",
					"$1-$2-$3",
					["5"],
					"0$1"
				]
			],
			"0",
			0,
			"0(8(?:[1-46-8]|5\\d\\d))?"
		],
		"KW": [
			"965",
			"00",
			"18\\d{5}|(?:[2569]\\d|41)\\d{6}",
			[7, 8],
			[[
				"(\\d{4})(\\d{3,4})",
				"$1 $2",
				["[169]|2(?:[235]|4[1-35-9])|52"]
			], [
				"(\\d{3})(\\d{5})",
				"$1 $2",
				["[245]"]
			]]
		],
		"KY": [
			"1",
			"011",
			"(?:345|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"345$1",
			0,
			"345"
		],
		"KZ": [
			"7",
			"810",
			"8\\d{13}|[78]\\d{9}",
			[10, 14],
			0,
			"8",
			0,
			0,
			0,
			0,
			"7",
			0,
			"8~10"
		],
		"LA": [
			"856",
			"00",
			"[23]\\d{9}|3\\d{8}|(?:[235-8]\\d|41)\\d{6}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2[13]|3[14]|[4-8]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["3"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["[23]"],
					"0$1"
				]
			],
			"0"
		],
		"LB": [
			"961",
			"00",
			"[27-9]\\d{7}|[13-9]\\d{6}",
			[7, 8],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[13-69]|7(?:[2-57]|62|8[0-6]|9[04-9])|8[02-9]"],
				"0$1"
			], [
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[27-9]"]
			]],
			"0"
		],
		"LC": [
			"1",
			"011",
			"(?:[58]\\d\\d|758|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-8]\\d{6})$|1",
			"758$1",
			0,
			"758"
		],
		"LI": [
			"423",
			"00",
			"[68]\\d{8}|(?:[2378]\\d|90)\\d{5}",
			[7, 9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["[2379]|8(?:0[09]|7)", "[2379]|8(?:0(?:02|9)|7)"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["69"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6"]
				]
			],
			"0",
			0,
			"(1001)|0"
		],
		"LK": [
			"94",
			"00",
			"[1-9]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["7"],
				"0$1"
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[1-689]"],
				"0$1"
			]],
			"0"
		],
		"LR": [
			"231",
			"00",
			"(?:[2457]\\d|33|88)\\d{7}|(?:2\\d|[4-6])\\d{6}",
			[
				7,
				8,
				9
			],
			[
				[
					"(\\d)(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["4[67]|[56]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2-578]"],
					"0$1"
				]
			],
			"0"
		],
		"LS": [
			"266",
			"00",
			"(?:[256]\\d\\d|800)\\d{5}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2568]"]
			]]
		],
		"LT": [
			"370",
			"00",
			"(?:[3469]\\d|52|[78]0)\\d{6}",
			[8],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["52[0-7]"],
					"(0-$1)",
					1
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["[7-9]"],
					"0 $1",
					1
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["37|4(?:[15]|6[1-8])"],
					"(0-$1)",
					1
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[3-6]"],
					"(0-$1)",
					1
				]
			],
			"0",
			0,
			"[08]"
		],
		"LU": [
			"352",
			"00",
			"35[013-9]\\d{4,8}|6\\d{8}|35\\d{2,4}|(?:[2457-9]\\d|3[0-46-9])\\d{2,9}",
			[
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{2})(\\d{3})",
					"$1 $2",
					["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["20[2-689]"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})",
					"$1 $2 $3 $4",
					["20"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{1,5})",
					"$1 $2 $3 $4",
					["[3-57]|8[13-9]|9(?:0[89]|[2-579])|(?:2|80)[2-9]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["80[01]|90[015]"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["20"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})",
					"$1 $2 $3 $4 $5",
					["20"]
				]
			],
			0,
			0,
			"(15(?:0[06]|1[12]|[35]5|4[04]|6[26]|77|88|99)\\d)"
		],
		"LV": [
			"371",
			"00",
			"(?:[268]\\d|78|90)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[2679]|8[01]"]
			]]
		],
		"LY": [
			"218",
			"00",
			"[2-9]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{7})",
				"$1-$2",
				["[2-9]"],
				"0$1"
			]],
			"0"
		],
		"MA": [
			"212",
			"00",
			"[5-8]\\d{8}",
			[9],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1-$2",
					["892"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1-$2",
					["8(?:0[0-7]|9)"],
					"0$1"
				],
				[
					"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4 $5",
					["[5-8]"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			"[5-8]"
		],
		"MC": [
			"377",
			"00",
			"(?:[3489]|[67]\\d)\\d{7}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["4"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[389]"]
				],
				[
					"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4 $5",
					["[67]"],
					"0$1"
				]
			],
			"0"
		],
		"MD": [
			"373",
			"00",
			"(?:[235-7]\\d|[89]0)\\d{6}",
			[8],
			[
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["22|3"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["[25-7]"],
					"0$1"
				]
			],
			"0"
		],
		"ME": [
			"382",
			"00",
			"(?:20|[3-79]\\d)\\d{6}|80\\d{6,7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[2-9]"],
				"0$1"
			]],
			"0"
		],
		"MF": [
			"590",
			"00",
			"7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:59(?:0(?:0[079]|[14]3|[27][79]|3[03-7]|5[0-268]|87)|87\\d)|80[6-9]\\d\\d)\\d{4}"],
				["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],
				["80[0-5]\\d{6}"],
				["8[129]\\d{7}"],
				0,
				0,
				0,
				0,
				["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]
			]
		],
		"MG": [
			"261",
			"00",
			"[23]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{2})(\\d{3})(\\d{2})",
				"$1 $2 $3 $4",
				["[23]"],
				"0$1"
			]],
			"0",
			0,
			"([24-9]\\d{6})$|0",
			"20$1"
		],
		"MH": [
			"692",
			"011",
			"329\\d{4}|(?:[256]\\d|45)\\d{5}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["[2-6]"]
			]],
			"1"
		],
		"MK": [
			"389",
			"00",
			"[2-578]\\d{7}",
			[8],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["2|34[47]|4(?:[37]7|5[47]|64)"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[347]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[58]"],
					"0$1"
				]
			],
			"0"
		],
		"ML": [
			"223",
			"00",
			"[24-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[24-9]"]
			]]
		],
		"MM": [
			"95",
			"00",
			"1\\d{5,7}|95\\d{6}|(?:[4-7]|9[0-46-9])\\d{6,8}|(?:2|8\\d)\\d{5,8}",
			[
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["16|2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["4(?:[2-46]|5[3-5])|5|6(?:[1-689]|7[235-7])|7(?:[0-4]|5[2-7])|8[1-5]|(?:60|86)[23]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[12]|452|678|86", "[12]|452|6788|86"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[4-7]|8[1-35]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4,6})",
					"$1 $2 $3",
					["9(?:2[0-4]|[35-9]|4[137-9])"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["92"],
					"0$1"
				],
				[
					"(\\d)(\\d{5})(\\d{4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				]
			],
			"0"
		],
		"MN": [
			"976",
			"001",
			"[12]\\d{7,9}|[5-9]\\d{7}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["11|2[16]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[5-9]"]
				],
				[
					"(\\d{3})(\\d{5,6})",
					"$1 $2",
					["[12]2[1-3]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5,6})",
					"$1 $2",
					["[12](?:27|3[2-8]|4[2-68]|5[1-4689])", "[12](?:27|3[2-8]|4[2-68]|5[1-4689])[0-3]"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{4,5})",
					"$1 $2",
					["[12]"],
					"0$1"
				]
			],
			"0"
		],
		"MO": [
			"853",
			"00",
			"0800\\d{3}|(?:28|[68]\\d)\\d{6}",
			[7, 8],
			[[
				"(\\d{4})(\\d{3})",
				"$1 $2",
				["0"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[268]"]
			]]
		],
		"MP": [
			"1",
			"011",
			"[58]\\d{9}|(?:67|90)0\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"670$1",
			0,
			"670"
		],
		"MQ": [
			"596",
			"00",
			"7091\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-79]|8(?:0[6-9]|[36])"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"],
				"0$1"
			]],
			"0"
		],
		"MR": [
			"222",
			"00",
			"(?:[2-4]\\d\\d|800)\\d{5}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[2-48]"]
			]]
		],
		"MS": [
			"1",
			"011",
			"(?:[58]\\d\\d|664|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([34]\\d{6})$|1",
			"664$1",
			0,
			"664"
		],
		"MT": [
			"356",
			"00",
			"3550\\d{4}|(?:[2579]\\d\\d|800)\\d{5}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2357-9]"]
			]]
		],
		"MU": [
			"230",
			"0(?:0|[24-7]0|3[03])",
			"(?:[57]|8\\d\\d)\\d{7}|[2-468]\\d{6}",
			[
				7,
				8,
				10
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[2-46]|8[013]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[57]"]
				],
				[
					"(\\d{5})(\\d{5})",
					"$1 $2",
					["8"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"020"
		],
		"MV": [
			"960",
			"0(?:0|19)",
			"(?:800|9[0-57-9]\\d)\\d{7}|[34679]\\d{6}",
			[7, 10],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["[34679]"]
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[89]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"MW": [
			"265",
			"00",
			"(?:[1289]\\d|31|77)\\d{7}|1\\d{6}",
			[7, 9],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["1[2-9]"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[1-37-9]"],
				"0$1"
			]],
			"0"
		],
		"MX": [
			"52",
			"0[09]",
			"[2-9]\\d{9}",
			[10],
			[[
				"(\\d{2})(\\d{4})(\\d{4})",
				"$1 $2 $3",
				["33|5[56]|81"]
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[2-9]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"MY": [
			"60",
			"00",
			"1\\d{8,9}|(?:3\\d|[4-9])\\d{7}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1-$2 $3",
					["[4-79]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1-$2 $3",
					["1(?:[02469]|[378][1-9]|53)|8", "1(?:[02469]|[37][1-9]|53|8(?:[1-46-9]|5[7-9]))|8"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1-$2 $3",
					["3"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{2})(\\d{4})",
					"$1-$2-$3-$4",
					["1(?:[367]|80)"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1-$2 $3",
					["15"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1-$2 $3",
					["1"],
					"0$1"
				]
			],
			"0"
		],
		"MZ": [
			"258",
			"00",
			"(?:2|8\\d)\\d{7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["2|8[2-79]"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["8"]
			]]
		],
		"NA": [
			"264",
			"00",
			"[68]\\d{7,8}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["88"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["6"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["87"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"NC": [
			"687",
			"00",
			"(?:050|[2-57-9]\\d\\d)\\d{3}",
			[6],
			[[
				"(\\d{2})(\\d{2})(\\d{2})",
				"$1.$2.$3",
				["[02-57-9]"]
			]]
		],
		"NE": [
			"227",
			"00",
			"[027-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["08"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[089]|2[013]|7[0467]"]
			]]
		],
		"NF": [
			"672",
			"00",
			"[13]\\d{5}",
			[6],
			[[
				"(\\d{2})(\\d{4})",
				"$1 $2",
				["1[0-3]"]
			], [
				"(\\d)(\\d{5})",
				"$1 $2",
				["[13]"]
			]],
			0,
			0,
			"([0-258]\\d{4})$",
			"3$1"
		],
		"NG": [
			"234",
			"009",
			"(?:20|9\\d)\\d{8}|[78]\\d{9,13}",
			[
				10,
				11,
				12,
				13,
				14
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[7-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["20[129]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})(\\d{4,5})",
					"$1 $2 $3",
					["[78]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})(\\d{5,6})",
					"$1 $2 $3",
					["[78]"],
					"0$1"
				]
			],
			"0"
		],
		"NI": [
			"505",
			"00",
			"(?:1800|[25-8]\\d{3})\\d{4}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[125-8]"]
			]]
		],
		"NL": [
			"31",
			"00",
			"(?:[124-7]\\d\\d|3(?:[02-9]\\d|1[0-8]))\\d{6}|8\\d{6,9}|9\\d{6,10}|1\\d{4,5}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{4,7})",
					"$1 $2",
					["[89]0"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["66"],
					"0$1"
				],
				[
					"(\\d)(\\d{8})",
					"$1 $2",
					["6"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1[16-8]|2[259]|3[124]|4[17-9]|5[124679]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[1-578]|91"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{5})",
					"$1 $2 $3",
					["9"],
					"0$1"
				]
			],
			"0"
		],
		"NO": [
			"47",
			"00",
			"(?:0|[2-9]\\d{3})\\d{4}",
			[5, 8],
			[[
				"(\\d{3})(\\d{2})(\\d{3})",
				"$1 $2 $3",
				["8"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[2-79]"]
			]],
			0,
			0,
			0,
			0,
			0,
			"[02-689]|7[0-8]"
		],
		"NP": [
			"977",
			"00",
			"(?:1\\d|9)\\d{9}|[1-9]\\d{7}",
			[
				8,
				10,
				11
			],
			[
				[
					"(\\d)(\\d{7})",
					"$1-$2",
					["1[2-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1-$2",
					["1[01]|[2-8]|9(?:[1-59]|[67][2-6])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1-$2",
					["9"]
				]
			],
			"0"
		],
		"NR": [
			"674",
			"00",
			"(?:222|444|(?:55|8\\d)\\d|666|777|999)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[24-9]"]
			]]
		],
		"NU": [
			"683",
			"00",
			"(?:[4-7]|888\\d)\\d{3}",
			[4, 7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["8"]
			]]
		],
		"NZ": [
			"64",
			"0(?:0|161)",
			"[1289]\\d{9}|50\\d{5}(?:\\d{2,3})?|[27-9]\\d{7,8}|(?:[34]\\d|6[0-35-9])\\d{6}|8\\d{4,6}",
			[
				5,
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{3,8})",
					"$1 $2",
					["8[1-79]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["50[036-8]|8|90", "50(?:[0367]|88)|8|90"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["24|[346]|7[2-57-9]|9[2-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["2(?:10|74)|[589]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["1|2[028]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,5})",
					"$1 $2 $3",
					["2(?:[169]|7[0-35-9])|7"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"OM": [
			"968",
			"00",
			"(?:1505|[279]\\d{3}|500)\\d{4}|800\\d{5,6}",
			[
				7,
				8,
				9
			],
			[
				[
					"(\\d{3})(\\d{4,6})",
					"$1 $2",
					["[58]"]
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["2"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[179]"]
				]
			]
		],
		"PA": [
			"507",
			"00",
			"(?:00800|8\\d{3})\\d{6}|[68]\\d{7}|[1-57-9]\\d{6}",
			[
				7,
				8,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1-$2",
					["[1-57-9]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1-$2",
					["[68]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		"PE": [
			"51",
			"00|19(?:1[124]|77|90)00",
			"(?:[14-8]|9\\d)\\d{7}",
			[8, 9],
			[
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["80"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["1"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["[4-8]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["9"]
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00",
			" Anexo "
		],
		"PF": [
			"689",
			"00",
			"4\\d{5}(?:\\d{2})?|8\\d{7,8}",
			[
				6,
				8,
				9
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["44"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["4|8[7-9]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["8"]
				]
			]
		],
		"PG": [
			"675",
			"00|140[1-3]",
			"(?:180|[78]\\d{3})\\d{4}|(?:[2-589]\\d|64)\\d{5}",
			[7, 8],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["18|[2-69]|85"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[78]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"PH": [
			"63",
			"00",
			"(?:[2-7]|9\\d)\\d{8}|2\\d{5}|(?:1800|8)\\d{7,9}",
			[
				6,
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d)(\\d{5})",
					"$1 $2",
					["2"],
					"(0$1)"
				],
				[
					"(\\d{4})(\\d{4,6})",
					"$1 $2",
					["3(?:23|39|46)|4(?:2[3-6]|[35]9|4[26]|76)|544|88[245]|(?:52|64|86)2", "3(?:230|397|461)|4(?:2(?:35|[46]4|51)|396|4(?:22|63)|59[347]|76[15])|5(?:221|446)|642[23]|8(?:622|8(?:[24]2|5[13]))"],
					"(0$1)"
				],
				[
					"(\\d{5})(\\d{4})",
					"$1 $2",
					["346|4(?:27|9[35])|883", "3469|4(?:279|9(?:30|56))|8834"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[3-7]|8[2-8]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"]
				],
				[
					"(\\d{4})(\\d{1,2})(\\d{3})(\\d{4})",
					"$1 $2 $3 $4",
					["1"]
				]
			],
			"0"
		],
		"PK": [
			"92",
			"00",
			"122\\d{6}|[24-8]\\d{10,11}|9(?:[013-9]\\d{8,10}|2(?:[01]\\d\\d|2(?:[06-8]\\d|1[01]))\\d{7})|(?:[2-8]\\d{3}|92(?:[0-7]\\d|8[1-9]))\\d{6}|[24-9]\\d{8}|[89]\\d{7}",
			[
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{2,7})",
					"$1 $2 $3",
					["[89]0"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["1"]
				],
				[
					"(\\d{3})(\\d{6,7})",
					"$1 $2",
					["2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:2[2-8]|3[27-9]|4[2-6]|6[3569]|9[25-8])", "9(?:2[3-8]|98)|(?:2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:22|3[27-9]|4[2-6]|6[3569]|9[25-7]))[2-9]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{7,8})",
					"$1 $2",
					["(?:2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91)[2-9]"],
					"(0$1)"
				],
				[
					"(\\d{5})(\\d{5})",
					"$1 $2",
					["58"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["3"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["[24-9]"],
					"(0$1)"
				]
			],
			"0"
		],
		"PL": [
			"48",
			"00",
			"(?:6|8\\d\\d)\\d{7}|[1-9]\\d{6}(?:\\d{2})?|[26]\\d{5}",
			[
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{5})",
					"$1",
					["19"]
				],
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["11|20|64"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["30|(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])1", "30|(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])19"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["64"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["21|39|45|5[0137]|6[0469]|7[02389]|8(?:0[14]|8)"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["1[2-8]|[2-7]|8[1-79]|9[145]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		"PM": [
			"508",
			"00",
			"[78]\\d{8}|[2-9]\\d{5}",
			[6, 9],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["[2-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["7"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"PR": [
			"1",
			"011",
			"(?:[589]\\d\\d|787)\\d{7}",
			[10],
			0,
			"1",
			0,
			0,
			0,
			0,
			"787|939"
		],
		"PS": [
			"970",
			"00",
			"[2489]2\\d{6}|(?:1\\d|5)\\d{8}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2489]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["5"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1"]
				]
			],
			"0"
		],
		"PT": [
			"351",
			"00",
			"1693\\d{5}|(?:[26-9]\\d|30)\\d{7}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["2[12]"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["16|[236-9]"]
			]]
		],
		"PW": [
			"680",
			"01[12]",
			"(?:[24-8]\\d\\d|345|900)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-9]"]
			]]
		],
		"PY": [
			"595",
			"00",
			"[36-8]\\d{5,8}|4\\d{6,8}|59\\d{6}|9\\d{5,10}|(?:2\\d|5[0-8])\\d{6,7}",
			[
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{3,6})",
					"$1 $2",
					["[2-9]0"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["3[289]|4[246-8]|61|7[1-3]|8[1-36]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{4,5})",
					"$1 $2",
					["2[279]|3[13-5]|4[359]|5|6(?:[34]|7[1-46-8])|7[46-8]|85"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["2[14-68]|3[26-9]|4[1246-8]|6(?:1|75)|7[1-35]|8[1-36]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["87"]
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["9(?:[5-79]|8[1-7])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2-8]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["9"]
				]
			],
			"0"
		],
		"QA": [
			"974",
			"00",
			"800\\d{4}|(?:2|800)\\d{6}|(?:0080|[3-7])\\d{7}",
			[
				7,
				8,
				9,
				11
			],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["2[136]|8"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[3-7]"]
			]]
		],
		"RE": [
			"262",
			"00",
			"709\\d{6}|(?:26|[689]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[26-9]"],
				"0$1"
			]],
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["2631[0-6]\\d{4}|26(?:2\\d|30|88)\\d{5}"],
				["(?:69(?:2\\d\\d|3(?:[06][0-6]|1[0-3]|2[0-2]|3[0-39]|4\\d|5[0-5]|7[0-37]|8[0-8]|9[0-479]))|7092[0-3])\\d{4}"],
				["80\\d{7}"],
				["89[1-37-9]\\d{6}"],
				0,
				0,
				0,
				0,
				["9(?:399[0-3]|479[0-6]|76(?:2[278]|3[0-37]))\\d{4}"],
				["8(?:1[019]|2[0156]|84|90)\\d{6}"]
			]
		],
		"RO": [
			"40",
			"00",
			"(?:[236-8]\\d|90)\\d{7}|[23]\\d{5}",
			[6, 9],
			[
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["2[3-6]", "2[3-6]\\d9"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})",
					"$1 $2",
					["219|31"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[23]1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[236-9]"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			" int "
		],
		"RS": [
			"381",
			"00",
			"38[02-9]\\d{6,9}|6\\d{7,9}|90\\d{4,8}|38\\d{5,6}|(?:7\\d\\d|800)\\d{3,9}|(?:[12]\\d|3[0-79])\\d{5,10}",
			[
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[[
				"(\\d{3})(\\d{3,9})",
				"$1 $2",
				["(?:2[389]|39)0|[7-9]"],
				"0$1"
			], [
				"(\\d{2})(\\d{5,10})",
				"$1 $2",
				["[1-36]"],
				"0$1"
			]],
			"0"
		],
		"RU": [
			"7",
			"810",
			"8\\d{13}|[347-9]\\d{9}",
			[10, 14],
			[
				[
					"(\\d{4})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					[
						"7(?:1[0-8]|2[1-9])",
						"7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:1[23]|[2-9]2))",
						"7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:13[03-69]|62[013-9]))|72[1-57-9]2"
					],
					"8 ($1)",
					1
				],
				[
					"(\\d{5})(\\d)(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					[
						"7(?:1[0-68]|2[1-9])",
						"7(?:1(?:[06][3-6]|[18]|2[35]|[3-5][3-5])|2(?:[13][3-5]|[24-689]|7[457]))",
						"7(?:1(?:0(?:[356]|4[023])|[18]|2(?:3[013-9]|5)|3[45]|43[013-79]|5(?:3[1-8]|4[1-7]|5)|6(?:3[0-35-9]|[4-6]))|2(?:1(?:3[178]|[45])|[24-689]|3[35]|7[457]))|7(?:14|23)4[0-8]|71(?:33|45)[1-79]"
					],
					"8 ($1)",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"8 ($1)",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["[349]|8(?:[02-7]|1[1-8])"],
					"8 ($1)",
					1
				],
				[
					"(\\d{4})(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["8"],
					"8 ($1)"
				]
			],
			"8",
			0,
			0,
			0,
			0,
			"[3489]",
			0,
			"8~10"
		],
		"RW": [
			"250",
			"00",
			"(?:06|[27]\\d\\d|[89]00)\\d{6}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["0"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[7-9]"],
					"0$1"
				]
			],
			"0"
		],
		"SA": [
			"966",
			"00",
			"(?:[15]\\d|800|92)\\d{7}",
			[9, 10],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["9"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["5"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"]
				]
			],
			"0"
		],
		"SB": [
			"677",
			"0[01]",
			"[6-9]\\d{6}|[1-6]\\d{4}",
			[5, 7],
			[[
				"(\\d{2})(\\d{5})",
				"$1 $2",
				["6[89]|7|8[4-9]|9(?:[1-8]|9[0-8])"]
			]]
		],
		"SC": [
			"248",
			"010|0[0-2]",
			"(?:[2489]\\d|64)\\d{5}",
			[7],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[246]|9[57]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"SD": [
			"249",
			"00",
			"[19]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[19]"],
				"0$1"
			]],
			"0"
		],
		"SE": [
			"46",
			"00",
			"(?:[26]\\d\\d|9)\\d{9}|[1-9]\\d{8}|[1-689]\\d{7}|[1-4689]\\d{6}|2\\d{5}",
			[
				6,
				7,
				8,
				9,
				10,
				12
			],
			[
				[
					"(\\d{2})(\\d{2,3})(\\d{2})",
					"$1-$2 $3",
					["20"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d{3})(\\d{4})",
					"$1-$2",
					["9(?:00|39|44|9)"],
					"0$1",
					0,
					"$1 $2"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})",
					"$1-$2 $3",
					["[12][136]|3[356]|4[0246]|6[03]|90[1-9]"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d)(\\d{2,3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["8"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2,3})(\\d{2})",
					"$1-$2 $3",
					["1[2457]|2(?:[247-9]|5[0138])|3[0247-9]|4[1357-9]|5[0-35-9]|6(?:[125689]|4[02-57]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d{3})(\\d{2,3})(\\d{3})",
					"$1-$2 $3",
					["9(?:00|39|44)"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d{2})(\\d{2,3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["1[13689]|2[0136]|3[1356]|4[0246]|54|6[03]|90[1-9]"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["10|7"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{2})",
					"$1-$2 $3 $4",
					["8"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["[13-5]|2(?:[247-9]|5[0138])|6(?:[124-689]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{3})",
					"$1-$2 $3 $4",
					["9"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4 $5",
					["[26]"],
					"0$1",
					0,
					"$1 $2 $3 $4 $5"
				]
			],
			"0"
		],
		"SG": [
			"65",
			"0[0-3]\\d",
			"(?:(?:1\\d|8)\\d\\d|7000)\\d{7}|[3689]\\d{7}",
			[
				8,
				10,
				11
			],
			[
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[369]|8(?:0[1-9]|[1-9])"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"]
				],
				[
					"(\\d{4})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["7"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"]
				]
			]
		],
		"SH": [
			"290",
			"00",
			"(?:[256]\\d|8)\\d{3}",
			[4, 5],
			0,
			0,
			0,
			0,
			0,
			0,
			"[256]"
		],
		"SI": [
			"386",
			"00|10(?:22|66|88|99)",
			"[1-7]\\d{7}|8\\d{4,7}|90\\d{4,6}",
			[
				5,
				6,
				7,
				8
			],
			[
				[
					"(\\d{2})(\\d{3,6})",
					"$1 $2",
					["8[09]|9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["59|8"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[37][01]|4[013]|51|6"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[1-57]"],
					"(0$1)"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"SJ": [
			"47",
			"00",
			"0\\d{4}|(?:[489]\\d|79)\\d{6}",
			[5, 8],
			0,
			0,
			0,
			0,
			0,
			0,
			"79"
		],
		"SK": [
			"421",
			"00",
			"[2-689]\\d{8}|[2-59]\\d{6}|[2-5]\\d{5}",
			[
				6,
				7,
				9
			],
			[
				[
					"(\\d)(\\d{2})(\\d{3,4})",
					"$1 $2 $3",
					["21"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["[3-5][1-8]1", "[3-5][1-8]1[67]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{2})",
					"$1 $2 $3 $4",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[689]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[3-5]"],
					"0$1"
				]
			],
			"0"
		],
		"SL": [
			"232",
			"00",
			"(?:[237-9]\\d|66)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{6})",
				"$1 $2",
				["[236-9]"],
				"(0$1)"
			]],
			"0"
		],
		"SM": [
			"378",
			"00",
			"(?:0549|[5-7]\\d)\\d{6}",
			[8, 10],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-7]"]
			], [
				"(\\d{4})(\\d{6})",
				"$1 $2",
				["0"]
			]],
			0,
			0,
			"([89]\\d{5})$",
			"0549$1"
		],
		"SN": [
			"221",
			"00",
			"(?:[378]\\d|93)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"]
			], [
				"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[379]"]
			]]
		],
		"SO": [
			"252",
			"00",
			"[346-9]\\d{8}|[12679]\\d{7}|[1-5]\\d{6}|[1348]\\d{5}",
			[
				6,
				7,
				8,
				9
			],
			[
				[
					"(\\d{2})(\\d{4})",
					"$1 $2",
					["8[125]"]
				],
				[
					"(\\d{6})",
					"$1",
					["[134]"]
				],
				[
					"(\\d)(\\d{6})",
					"$1 $2",
					["[15]|2[0-79]|3[0-46-8]|4[0-7]"]
				],
				[
					"(\\d{2})(\\d{5,7})",
					"$1 $2",
					["1|28|9[2-9]"]
				],
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["[267]|904"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[346-9]"]
				]
			],
			"0"
		],
		"SR": [
			"597",
			"00",
			"(?:[2-5]|[6-9]\\d)\\d{5}",
			[6, 7],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1-$2-$3",
					["56"]
				],
				[
					"(\\d{3})(\\d{3})",
					"$1-$2",
					["[2-5]"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1-$2",
					["[6-9]"]
				]
			]
		],
		"SS": [
			"211",
			"00",
			"[19]\\d{8}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[19]"],
				"0$1"
			]],
			"0"
		],
		"ST": [
			"239",
			"00",
			"(?:22|9\\d)\\d{5}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[29]"]
			]]
		],
		"SV": [
			"503",
			"00",
			"[25-7]\\d{7}|(?:80\\d|900)\\d{4}(?:\\d{4})?",
			[
				7,
				8,
				11
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[89]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[25-7]"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[89]"]
				]
			]
		],
		"SX": [
			"1",
			"011",
			"7215\\d{6}|(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"(5\\d{6})$|1",
			"721$1",
			0,
			"721"
		],
		"SY": [
			"963",
			"00",
			"[1-359]\\d{8}|[1-5]\\d{7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[1-4]|5[1-3]"],
				"0$1",
				1
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[59]"],
				"0$1",
				1
			]],
			"0"
		],
		"SZ": [
			"268",
			"00",
			"0800\\d{4}|(?:[237]\\d|900)\\d{6}",
			[8, 9],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[0237]"]
			], [
				"(\\d{5})(\\d{4})",
				"$1 $2",
				["9"]
			]]
		],
		"TA": [
			"290",
			"00",
			"8\\d{3}",
			[4],
			0,
			0,
			0,
			0,
			0,
			0,
			"8"
		],
		"TC": [
			"1",
			"011",
			"(?:[58]\\d\\d|649|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-479]\\d{6})$|1",
			"649$1",
			0,
			"649"
		],
		"TD": [
			"235",
			"00|16",
			"(?:22|[3689]\\d|77)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[236-9]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		"TG": [
			"228",
			"00",
			"[279]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[279]"]
			]]
		],
		"TH": [
			"66",
			"00[1-9]",
			"(?:001800|[2-57]|[689]\\d)\\d{7}|1\\d{7,9}",
			[
				8,
				9,
				10,
				13
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[13-9]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1"]
				]
			],
			"0"
		],
		"TJ": [
			"992",
			"810",
			"(?:[0-57-9]\\d|66)\\d{7}",
			[9],
			[
				[
					"(\\d{6})(\\d)(\\d{2})",
					"$1 $2 $3",
					["331", "3317"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["44[02-479]|[34]7"]
				],
				[
					"(\\d{4})(\\d)(\\d{4})",
					"$1 $2 $3",
					["3(?:[1245]|3[12])"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["\\d"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"8~10"
		],
		"TK": [
			"690",
			"00",
			"[2-47]\\d{3,6}",
			[
				4,
				5,
				6,
				7
			]
		],
		"TL": [
			"670",
			"00",
			"7\\d{7}|(?:[2-47]\\d|[89]0)\\d{5}",
			[7, 8],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-489]|70"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["7"]
			]]
		],
		"TM": [
			"993",
			"810",
			"(?:[1-6]\\d|71)\\d{6}",
			[8],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["12"],
					"(8 $1)"
				],
				[
					"(\\d{3})(\\d)(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["[1-5]"],
					"(8 $1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["[67]"],
					"8 $1"
				]
			],
			"8",
			0,
			0,
			0,
			0,
			0,
			0,
			"8~10"
		],
		"TN": [
			"216",
			"00",
			"[2-57-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[2-57-9]"]
			]]
		],
		"TO": [
			"676",
			"00",
			"(?:0800|(?:[5-8]\\d\\d|999)\\d)\\d{3}|[2-8]\\d{4}",
			[5, 7],
			[
				[
					"(\\d{2})(\\d{3})",
					"$1-$2",
					["[2-4]|50|6[09]|7[0-24-69]|8[05]"]
				],
				[
					"(\\d{4})(\\d{3})",
					"$1 $2",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[5-9]"]
				]
			]
		],
		"TR": [
			"90",
			"00",
			"4\\d{6}|8\\d{11,12}|(?:[2-58]\\d\\d|900)\\d{7}",
			[
				7,
				10,
				12,
				13
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["512|8[01589]|90"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["5[0-79]"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[24][1-8]|3[1-9]"],
					"(0$1)",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{6,7})",
					"$1 $2 $3",
					["80"],
					"0$1",
					1
				]
			],
			"0"
		],
		"TT": [
			"1",
			"011",
			"(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-46-8]\\d{6})$|1",
			"868$1",
			0,
			"868"
		],
		"TV": [
			"688",
			"00",
			"(?:2|7\\d\\d|90)\\d{4}",
			[
				5,
				6,
				7
			],
			[
				[
					"(\\d{2})(\\d{3})",
					"$1 $2",
					["2"]
				],
				[
					"(\\d{2})(\\d{4})",
					"$1 $2",
					["90"]
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["7"]
				]
			]
		],
		"TW": [
			"886",
			"0(?:0[25-79]|19)",
			"[2-689]\\d{8}|7\\d{9,10}|[2-8]\\d{7}|2\\d{6}",
			[
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{2})(\\d)(\\d{4})",
					"$1 $2 $3",
					["202"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["826"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["83"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["82"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[25]0|37|49|8[09]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["[23568]|4(?:0[02-48]|[1-478])|7[1-9]", "[23568]|4(?:0[2-48]|[1-478])|(?:400|7)[1-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[49]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4,5})",
					"$1 $2 $3",
					["7"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"#"
		],
		"TZ": [
			"255",
			"00[056]",
			"(?:[25-8]\\d|41|90)\\d{7}",
			[9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[24]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["5"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[67]"],
					"0$1"
				]
			],
			"0"
		],
		"UA": [
			"380",
			"00",
			"[89]\\d{9}|[3-9]\\d{8}",
			[9, 10],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6[12][29]|(?:3[1-8]|4[136-8]|5[12457]|6[49])2|(?:56|65)[24]", "6[12][29]|(?:35|4[1378]|5[12457]|6[49])2|(?:56|65)[24]|(?:3[1-46-8]|46)2[013-9]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6[0135689]|7[4-6])|6(?:[12][3-7]|[459])", "3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6(?:[015689]|3[02389])|7[4-6])|6(?:[12][3-7]|[459])"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[3-7]|89|9[1-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"0~0"
		],
		"UG": [
			"256",
			"00[057]",
			"800\\d{6}|(?:[29]0|[347]\\d)\\d{7}",
			[9],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["202", "2024"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["[27-9]|4(?:6[45]|[7-9])"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["[34]"],
					"0$1"
				]
			],
			"0"
		],
		"US": [
			"1",
			"011",
			"[2-9]\\d{9}|3\\d{6}",
			[10],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["310"],
				0,
				1
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"($1) $2-$3",
				["[2-9]"],
				0,
				1,
				"$1-$2-$3"
			]],
			"1",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:274[27]|(?:472|983)[2-47-9])\\d{6}|(?:2(?:0[1-35-9]|1[02-9]|2[03-57-9]|3[1459]|4[08]|5[1-46]|6[0279]|7[0269]|8[13])|3(?:0[1-57-9]|1[02-9]|2[013-79]|3[0-24679]|4[167]|5[0-3]|6[01349]|8[056])|4(?:0[124-9]|1[02-579]|2[3-5]|3[0245]|4[023578]|58|6[349]|7[0589]|8[04])|5(?:0[1-57-9]|1[0235-8]|20|3[0149]|4[01]|5[179]|6[1-47]|7[0-5]|8[0256])|6(?:0[1-35-9]|1[024-9]|2[03689]|3[016]|4[0156]|5[01679]|6[0-279]|78|8[0-269])|7(?:0[1-46-8]|1[2-9]|2[04-8]|3[0-2478]|4[0378]|5[47]|6[02359]|7[0-59]|8[156])|8(?:0[1-68]|1[02-8]|2[0168]|3[0-2589]|4[03578]|5[046-9]|6[02-5]|7[028])|9(?:0[1346-9]|1[02-9]|2[0589]|3[0146-8]|4[01357-9]|5[12469]|7[0-3589]|8[04-69]))[2-9]\\d{6}"],
				[""],
				["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}"],
				["900[2-9]\\d{6}"],
				["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|5(?:00|2[125-9]|3[23]|44|66|77|88)[2-9]\\d{6}"]
			]
		],
		"UY": [
			"598",
			"0(?:0|1[3-9]\\d)",
			"0004\\d{2,9}|[1249]\\d{7}|2\\d{3,4}|(?:[49]\\d|80)\\d{5}",
			[
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d{4,5})",
					"$1",
					["21"]
				],
				[
					"(\\d{3})(\\d{3,4})",
					"$1 $2",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[49]0|8"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[124]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{2,4})",
					"$1 $2 $3",
					["0"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{2,4})",
					"$1 $2 $3 $4",
					["0"]
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00",
			" int. "
		],
		"UZ": [
			"998",
			"00",
			"(?:20|33|[5-9]\\d)\\d{7}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[235-9]"]
			]]
		],
		"VA": [
			"39",
			"00",
			"0\\d{5,10}|3[0-8]\\d{7,10}|55\\d{8}|8\\d{5}(?:\\d{2,4})?|(?:1\\d|39)\\d{7,8}",
			[
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			0,
			0,
			0,
			0,
			0,
			0,
			"06698"
		],
		"VC": [
			"1",
			"011",
			"(?:[58]\\d\\d|784|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-7]\\d{6})$|1",
			"784$1",
			0,
			"784"
		],
		"VE": [
			"58",
			"00",
			"[68]00\\d{7}|(?:[24]\\d|[59]0)\\d{8}",
			[10],
			[[
				"(\\d{3})(\\d{7})",
				"$1-$2",
				["[24-689]"],
				"0$1"
			]],
			"0"
		],
		"VG": [
			"1",
			"011",
			"(?:284|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-578]\\d{6})$|1",
			"284$1",
			0,
			"284"
		],
		"VI": [
			"1",
			"011",
			"[58]\\d{9}|(?:34|90)0\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"340$1",
			0,
			"340"
		],
		"VN": [
			"84",
			"00",
			"[12]\\d{9}|[135-9]\\d{8}|[16]\\d{6,7}|7\\d{6}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{4})(\\d{4,6})",
					"$1 $2",
					["1(?:2[02]|[89])"],
					0,
					1
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["1[26]|6"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[357-9]"],
					"0$1",
					1
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2[48]"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["2"],
					"0$1",
					1
				]
			],
			"0"
		],
		"VU": [
			"678",
			"00",
			"[57-9]\\d{6}|(?:[238]\\d|48)\\d{3}",
			[5, 7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[57-9]"]
			]]
		],
		"WF": [
			"681",
			"00",
			"(?:40|72|8\\d{4})\\d{4}|[89]\\d{5}",
			[6, 9],
			[[
				"(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["[47-9]"]
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"]
			]]
		],
		"WS": [
			"685",
			"0",
			"(?:[2-6]|8\\d{5})\\d{4}|[78]\\d{6}|[68]\\d{5}",
			[
				5,
				6,
				7,
				10
			],
			[
				[
					"(\\d{5})",
					"$1",
					["[2-5]|6[1-9]"]
				],
				[
					"(\\d{3})(\\d{3,7})",
					"$1 $2",
					["[68]"]
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["7"]
				]
			]
		],
		"XK": [
			"383",
			"00",
			"2\\d{7,8}|3\\d{7,11}|(?:4\\d\\d|[89]00)\\d{5}",
			[
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2-4]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2|39"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7,10})",
					"$1 $2",
					["3"],
					"0$1"
				]
			],
			"0"
		],
		"YE": [
			"967",
			"00",
			"(?:1|7\\d)\\d{7}|[1-7]\\d{6}",
			[
				7,
				8,
				9
			],
			[[
				"(\\d)(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[1-6]|7(?:[24-6]|8[0-7])"],
				"0$1"
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["7"],
				"0$1"
			]],
			"0"
		],
		"YT": [
			"262",
			"00",
			"(?:639\\d|7093)\\d{5}|(?:26|80|9\\d)\\d{7}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["26(?:89\\d|9(?:0[0-467]|15|5[0-4]|6\\d|[78]0))\\d{4}"],
				["(?:639(?:0[0-79]|1[019]|[267]\\d|3[09]|40|5[05-9]|9[04-79])|7093[5-7])\\d{4}"],
				["80\\d{7}"],
				0,
				0,
				0,
				0,
				0,
				["9(?:(?:39|47)8[01]|769\\d)\\d{4}"]
			]
		],
		"ZA": [
			"27",
			"00",
			"[1-79]\\d{8}|8\\d{4,9}",
			[
				5,
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{3,4})",
					"$1 $2",
					["8[1-4]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2,3})",
					"$1 $2 $3",
					["8[1-4]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["860"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[1-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		"ZM": [
			"260",
			"00",
			"800\\d{6}|(?:21|[579]\\d|63)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[28]"],
				"0$1"
			], [
				"(\\d{2})(\\d{7})",
				"$1 $2",
				["[579]"],
				"0$1"
			]],
			"0"
		],
		"ZW": [
			"263",
			"00",
			"2(?:[0-57-9]\\d{6,8}|6[0-24-9]\\d{6,7})|[38]\\d{9}|[35-8]\\d{8}|[3-6]\\d{7}|[1-689]\\d{6}|[1-3569]\\d{5}|[1356]\\d{4}",
			[
				5,
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{3})(\\d{3,5})",
					"$1 $2",
					["2(?:0[45]|2[278]|[49]8)|3(?:[09]8|17)|6(?:[29]8|37|75)|[23][78]|(?:33|5[15]|6[68])[78]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{2,4})",
					"$1 $2 $3",
					["[49]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["80"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["24|8[13-59]|(?:2[05-79]|39|5[45]|6[15-8])2", "2(?:02[014]|4|[56]20|[79]2)|392|5(?:42|525)|6(?:[16-8]21|52[013])|8[13-59]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["2(?:1[39]|2[0157]|[378]|[56][14])|3(?:12|29)", "2(?:1[39]|2[0157]|[378]|[56][14])|3(?:123|29)"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{6})",
					"$1 $2",
					["8"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3,5})",
					"$1 $2",
					["1|2(?:0[0-36-9]|12|29|[56])|3(?:1[0-689]|[24-6])|5(?:[0236-9]|1[2-4])|6(?:[013-59]|7[0-46-9])|(?:33|55|6[68])[0-69]|(?:29|3[09]|62)[0-79]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["29[013-9]|39|54"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3,5})",
					"$1 $2",
					["(?:25|54)8", "258|5483"],
					"0$1"
				]
			],
			"0"
		]
	},
	"nonGeographic": {
		"800": [
			"800",
			0,
			"(?:00|[1-9]\\d)\\d{6}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["\\d"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				["(?:00|[1-9]\\d)\\d{6}"]
			]
		],
		"808": [
			"808",
			0,
			"[1-9]\\d{7}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[1-9]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				["[1-9]\\d{7}"]
			]
		],
		"870": [
			"870",
			0,
			"7\\d{11}|[235-7]\\d{8}",
			[9, 12],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[235-7]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				["(?:[356]|774[45])\\d{8}|7[6-8]\\d{7}"],
				0,
				0,
				0,
				0,
				0,
				0,
				["2\\d{8}", [9]]
			]
		],
		"878": [
			"878",
			0,
			"10\\d{10}",
			[12],
			[[
				"(\\d{2})(\\d{5})(\\d{5})",
				"$1 $2 $3",
				["1"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				["10\\d{10}"]
			]
		],
		"881": [
			"881",
			0,
			"6\\d{9}|[0-36-9]\\d{8}",
			[9, 10],
			[[
				"(\\d)(\\d{3})(\\d{5})",
				"$1 $2 $3",
				["[0-37-9]"]
			], [
				"(\\d)(\\d{3})(\\d{5,6})",
				"$1 $2 $3",
				["6"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[0, ["6\\d{9}|[0-36-9]\\d{8}"]]
		],
		"882": [
			"882",
			0,
			"[13]\\d{6}(?:\\d{2,5})?|[19]\\d{7}|(?:[25]\\d\\d|4)\\d{7}(?:\\d{2})?",
			[
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["16|342"]
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["49"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["1[36]|9"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["3[23]"]
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["16"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["10|23|3(?:[15]|4[57])|4|5[12]"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["34"]
				],
				[
					"(\\d{2})(\\d{4,5})(\\d{5})",
					"$1 $2 $3",
					["[1-35]"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				["342\\d{4}|(?:337|49)\\d{6}|(?:3(?:2|47|7\\d{3})|5(?:0\\d{3}|2[0-2]))\\d{7}", [
					7,
					8,
					9,
					10,
					12
				]],
				0,
				0,
				0,
				["348[57]\\d{7}", [11]],
				0,
				0,
				["1(?:3(?:0[0347]|[13][0139]|2[035]|4[013568]|6[0459]|7[06]|8[15-8]|9[0689])\\d{4}|6\\d{5,10})|(?:345\\d|9[89])\\d{6}|(?:10|2(?:3|85\\d)|3(?:[15]|[69]\\d\\d)|4[15-8]|51)\\d{8}"]
			]
		],
		"883": [
			"883",
			0,
			"(?:[1-4]\\d|51)\\d{6,10}",
			[
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{2,8})",
					"$1 $2 $3",
					["[14]|2[24-689]|3[02-689]|51[24-9]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["510"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["21"]
				],
				[
					"(\\d{4})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["51[13]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["[235]"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				["(?:2(?:00\\d\\d|10)|(?:370[1-9]|51\\d0)\\d)\\d{7}|51(?:00\\d{5}|[24-9]0\\d{4,7})|(?:1[0-79]|2[24-689]|3[02-689]|4[0-4])0\\d{5,9}"]
			]
		],
		"888": [
			"888",
			0,
			"\\d{11}",
			[11],
			[["(\\d{3})(\\d{3})(\\d{5})", "$1 $2 $3"]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				["\\d{11}"]
			]
		],
		"979": [
			"979",
			0,
			"[1359]\\d{8}",
			[9],
			[[
				"(\\d)(\\d{4})(\\d{4})",
				"$1 $2 $3",
				["[1359]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				["[1359]\\d{8}"]
			]
		]
	}
};
//#endregion
//#region node_modules/libphonenumber-js/min/exports/withMetadataArgument.js
function withMetadataArgument(func, _arguments) {
	var args = Array.prototype.slice.call(_arguments);
	args.push(metadata_min_json_default);
	return func.apply(this, args);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/tools/semver-compare.js
function semver_compare_default(a, b) {
	a = a.split("-");
	b = b.split("-");
	var pa = a[0].split(".");
	var pb = b[0].split(".");
	for (var i = 0; i < 3; i++) {
		var na = Number(pa[i]);
		var nb = Number(pb[i]);
		if (na > nb) return 1;
		if (nb > na) return -1;
		if (!isNaN(na) && isNaN(nb)) return 1;
		if (isNaN(na) && !isNaN(nb)) return -1;
	}
	if (a[1] && b[1]) return a[1] > b[1] ? 1 : a[1] < b[1] ? -1 : 0;
	return !a[1] && b[1] ? 1 : a[1] && !b[1] ? -1 : 0;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/isObject.js
var objectConstructor = {}.constructor;
function isObject(object) {
	return object !== void 0 && object !== null && object.constructor === objectConstructor;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/isCallingCode.js
var CALLING_CODE_REG_EXP = /^\d+$/;
function isCallingCode(string) {
	return CALLING_CODE_REG_EXP.test(string);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/metadata.js
function _typeof$13(o) {
	"@babel/helpers - typeof";
	return _typeof$13 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$13(o);
}
function _classCallCheck$8(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$8(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$12(o.key), o);
	}
}
function _createClass$8(e, r, t) {
	return r && _defineProperties$8(e.prototype, r), t && _defineProperties$8(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$12(t) {
	var i = _toPrimitive$12(t, "string");
	return "symbol" == _typeof$13(i) ? i : i + "";
}
function _toPrimitive$12(t, r) {
	if ("object" != _typeof$13(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$13(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var V3 = "1.2.0";
var V4 = "1.7.35";
var DEFAULT_EXT_PREFIX = " ext. ";
/**
* See: https://gitlab.com/catamphetamine/libphonenumber-js/blob/master/METADATA.md
*/
var Metadata = /*#__PURE__*/ function() {
	/**
	* @param {object} metadata — Metadata JSON.
	*/
	function Metadata(metadata) {
		_classCallCheck$8(this, Metadata);
		validateMetadata(metadata);
		this.metadata = metadata;
		setVersion.call(this, metadata);
	}
	return _createClass$8(Metadata, [
		{
			key: "getCountries",
			value: function getCountries() {
				return Object.keys(this.metadata.countries).filter(function(_) {
					return _ !== "001";
				});
			}
		},
		{
			key: "getCountryMetadata",
			value: function getCountryMetadata(countryCode) {
				return this.metadata.countries[countryCode];
			}
		},
		{
			key: "nonGeographic",
			value: function nonGeographic() {
				if (this.v1 || this.v2 || this.v3) return;
				return this.metadata.nonGeographic || this.metadata.nonGeographical;
			}
		},
		{
			key: "hasCountry",
			value: function hasCountry(country) {
				return this.getCountryMetadata(country) !== void 0;
			}
		},
		{
			key: "hasCallingCode",
			value: function hasCallingCode(callingCode) {
				if (this.getCountryCodesForCallingCode(callingCode)) return true;
				if (this.nonGeographic()) {
					if (this.nonGeographic()[callingCode]) return true;
				} else {
					var countryCodes = this.countryCallingCodes()[callingCode];
					if (countryCodes && countryCodes.length === 1 && countryCodes[0] === "001") return true;
				}
			}
		},
		{
			key: "isNonGeographicCallingCode",
			value: function isNonGeographicCallingCode(callingCode) {
				if (this.nonGeographic()) return this.nonGeographic()[callingCode] ? true : false;
				else return this.getCountryCodesForCallingCode(callingCode) ? false : true;
			}
		},
		{
			key: "country",
			value: function country(countryCode) {
				return this.selectNumberingPlan(countryCode);
			}
		},
		{
			key: "selectNumberingPlan",
			value: function selectNumberingPlan(argument, legacyArgumentCallingCode) {
				var countryCode;
				var callingCode;
				if (argument) if (isCallingCode(argument)) callingCode = argument;
				else countryCode = argument;
				if (legacyArgumentCallingCode) callingCode = legacyArgumentCallingCode;
				if (countryCode && countryCode !== "001") {
					var countryMetadata = this.getCountryMetadata(countryCode);
					if (!countryMetadata) throw new Error("Unknown country: ".concat(countryCode));
					this.numberingPlan = new NumberingPlan(countryMetadata, this);
				} else if (callingCode) {
					if (!this.hasCallingCode(callingCode)) throw new Error("Unknown calling code: ".concat(callingCode));
					this.numberingPlan = new NumberingPlan(this.getNumberingPlanMetadata(callingCode), this);
				} else this.numberingPlan = void 0;
				return this;
			}
		},
		{
			key: "getCountryCodesForCallingCode",
			value: function getCountryCodesForCallingCode(callingCode) {
				var countryCodes = this.countryCallingCodes()[callingCode];
				if (countryCodes) {
					if (countryCodes.length === 1 && countryCodes[0].length === 3) return;
					return countryCodes;
				}
			}
		},
		{
			key: "getCountryCodeForCallingCode",
			value: function getCountryCodeForCallingCode(callingCode) {
				var countryCodes = this.getCountryCodesForCallingCode(callingCode);
				if (countryCodes) return countryCodes[0];
			}
		},
		{
			key: "getNumberingPlanMetadata",
			value: function getNumberingPlanMetadata(callingCode) {
				var countryCode = this.getCountryCodeForCallingCode(callingCode);
				if (countryCode) return this.getCountryMetadata(countryCode);
				if (this.nonGeographic()) {
					var metadata = this.nonGeographic()[callingCode];
					if (metadata) return metadata;
				} else {
					var countryCodes = this.countryCallingCodes()[callingCode];
					if (countryCodes && countryCodes.length === 1 && countryCodes[0] === "001") return this.metadata.countries["001"];
				}
			}
		},
		{
			key: "countryCallingCode",
			value: function countryCallingCode() {
				return this.numberingPlan.callingCode();
			}
		},
		{
			key: "IDDPrefix",
			value: function IDDPrefix() {
				return this.numberingPlan.IDDPrefix();
			}
		},
		{
			key: "defaultIDDPrefix",
			value: function defaultIDDPrefix() {
				return this.numberingPlan.defaultIDDPrefix();
			}
		},
		{
			key: "nationalNumberPattern",
			value: function nationalNumberPattern() {
				return this.numberingPlan.nationalNumberPattern();
			}
		},
		{
			key: "possibleLengths",
			value: function possibleLengths() {
				return this.numberingPlan.possibleLengths();
			}
		},
		{
			key: "formats",
			value: function formats() {
				return this.numberingPlan.formats();
			}
		},
		{
			key: "nationalPrefixForParsing",
			value: function nationalPrefixForParsing() {
				return this.numberingPlan.nationalPrefixForParsing();
			}
		},
		{
			key: "nationalPrefixTransformRule",
			value: function nationalPrefixTransformRule() {
				return this.numberingPlan.nationalPrefixTransformRule();
			}
		},
		{
			key: "leadingDigits",
			value: function leadingDigits() {
				return this.numberingPlan.leadingDigits();
			}
		},
		{
			key: "hasTypes",
			value: function hasTypes() {
				return this.numberingPlan.hasTypes();
			}
		},
		{
			key: "type",
			value: function type(_type) {
				return this.numberingPlan.type(_type);
			}
		},
		{
			key: "ext",
			value: function ext() {
				return this.numberingPlan.ext();
			}
		},
		{
			key: "countryCallingCodes",
			value: function countryCallingCodes() {
				if (this.v1) return this.metadata.country_phone_code_to_countries;
				return this.metadata.country_calling_codes;
			}
		},
		{
			key: "chooseCountryByCountryCallingCode",
			value: function chooseCountryByCountryCallingCode(callingCode) {
				return this.selectNumberingPlan(callingCode);
			}
		},
		{
			key: "hasSelectedNumberingPlan",
			value: function hasSelectedNumberingPlan() {
				return this.numberingPlan !== void 0;
			}
		}
	]);
}();
var NumberingPlan = /*#__PURE__*/ function() {
	function NumberingPlan(metadata, globalMetadataObject) {
		_classCallCheck$8(this, NumberingPlan);
		this.globalMetadataObject = globalMetadataObject;
		this.metadata = metadata;
		setVersion.call(this, globalMetadataObject.metadata);
	}
	return _createClass$8(NumberingPlan, [
		{
			key: "callingCode",
			value: function callingCode() {
				return this.metadata[0];
			}
		},
		{
			key: "_getDefaultCountryMetadataForThisCallingCode",
			value: function _getDefaultCountryMetadataForThisCallingCode() {
				return this.globalMetadataObject.getNumberingPlanMetadata(this.callingCode());
			}
		},
		{
			key: "getDefaultCountryMetadataForRegion",
			value: function getDefaultCountryMetadataForRegion() {
				return this._getDefaultCountryMetadataForThisCallingCode();
			}
		},
		{
			key: "IDDPrefix",
			value: function IDDPrefix() {
				if (this.v1 || this.v2) return;
				return this.metadata[1];
			}
		},
		{
			key: "defaultIDDPrefix",
			value: function defaultIDDPrefix() {
				if (this.v1 || this.v2) return;
				return this.metadata[12];
			}
		},
		{
			key: "nationalNumberPattern",
			value: function nationalNumberPattern() {
				if (this.v1 || this.v2) return this.metadata[1];
				return this.metadata[2];
			}
		},
		{
			key: "possibleLengths",
			value: function possibleLengths() {
				if (this.v1) return;
				return this.metadata[this.v2 ? 2 : 3];
			}
		},
		{
			key: "_getFormats",
			value: function _getFormats(metadata) {
				return metadata[this.v1 ? 2 : this.v2 ? 3 : 4];
			}
		},
		{
			key: "formats",
			value: function formats() {
				var _this = this;
				return (this._getFormats(this.metadata) || this._getFormats(this._getDefaultCountryMetadataForThisCallingCode()) || []).map(function(_) {
					return new Format(_, _this);
				});
			}
		},
		{
			key: "nationalPrefix",
			value: function nationalPrefix() {
				return this.metadata[this.v1 ? 3 : this.v2 ? 4 : 5];
			}
		},
		{
			key: "_getNationalPrefixFormattingRule",
			value: function _getNationalPrefixFormattingRule(metadata) {
				return metadata[this.v1 ? 4 : this.v2 ? 5 : 6];
			}
		},
		{
			key: "nationalPrefixFormattingRule",
			value: function nationalPrefixFormattingRule() {
				return this._getNationalPrefixFormattingRule(this.metadata) || this._getNationalPrefixFormattingRule(this._getDefaultCountryMetadataForThisCallingCode());
			}
		},
		{
			key: "_nationalPrefixForParsing",
			value: function _nationalPrefixForParsing() {
				return this.metadata[this.v1 ? 5 : this.v2 ? 6 : 7];
			}
		},
		{
			key: "nationalPrefixForParsing",
			value: function nationalPrefixForParsing() {
				return this._nationalPrefixForParsing() || this.nationalPrefix();
			}
		},
		{
			key: "nationalPrefixTransformRule",
			value: function nationalPrefixTransformRule() {
				return this.metadata[this.v1 ? 6 : this.v2 ? 7 : 8];
			}
		},
		{
			key: "_getNationalPrefixIsOptionalWhenFormatting",
			value: function _getNationalPrefixIsOptionalWhenFormatting() {
				return !!this.metadata[this.v1 ? 7 : this.v2 ? 8 : 9];
			}
		},
		{
			key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat",
			value: function nationalPrefixIsOptionalWhenFormattingInNationalFormat() {
				return this._getNationalPrefixIsOptionalWhenFormatting(this.metadata) || this._getNationalPrefixIsOptionalWhenFormatting(this._getDefaultCountryMetadataForThisCallingCode());
			}
		},
		{
			key: "leadingDigits",
			value: function leadingDigits() {
				return this.metadata[this.v1 ? 8 : this.v2 ? 9 : 10];
			}
		},
		{
			key: "types",
			value: function types() {
				return this.metadata[this.v1 ? 9 : this.v2 ? 10 : 11];
			}
		},
		{
			key: "hasTypes",
			value: function hasTypes() {
				/* istanbul ignore next */
				if (this.types() && this.types().length === 0) return false;
				return !!this.types();
			}
		},
		{
			key: "type",
			value: function type(_type2) {
				if (this.hasTypes() && getType(this.types(), _type2)) return new Type(getType(this.types(), _type2), this);
			}
		},
		{
			key: "ext",
			value: function ext() {
				if (this.v1 || this.v2) return DEFAULT_EXT_PREFIX;
				return this.metadata[13] || DEFAULT_EXT_PREFIX;
			}
		}
	]);
}();
var Format = /*#__PURE__*/ function() {
	function Format(format, metadata) {
		_classCallCheck$8(this, Format);
		this._format = format;
		this.metadata = metadata;
	}
	return _createClass$8(Format, [
		{
			key: "pattern",
			value: function pattern() {
				return this._format[0];
			}
		},
		{
			key: "format",
			value: function format() {
				return this._format[1];
			}
		},
		{
			key: "leadingDigitsPatterns",
			value: function leadingDigitsPatterns() {
				return this._format[2] || [];
			}
		},
		{
			key: "nationalPrefixFormattingRule",
			value: function nationalPrefixFormattingRule() {
				return this._format[3] || this.metadata.nationalPrefixFormattingRule();
			}
		},
		{
			key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat",
			value: function nationalPrefixIsOptionalWhenFormattingInNationalFormat() {
				return !!this._format[4] || this.metadata.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
			}
		},
		{
			key: "nationalPrefixIsMandatoryWhenFormattingInNationalFormat",
			value: function nationalPrefixIsMandatoryWhenFormattingInNationalFormat() {
				return this.usesNationalPrefix() && !this.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
			}
		},
		{
			key: "usesNationalPrefix",
			value: function usesNationalPrefix() {
				return this.nationalPrefixFormattingRule() && !FIRST_GROUP_ONLY_PREFIX_PATTERN.test(this.nationalPrefixFormattingRule()) ? true : false;
			}
		},
		{
			key: "internationalFormat",
			value: function internationalFormat() {
				return this._format[5] || this.format();
			}
		}
	]);
}();
/**
* A pattern that is used to determine if the national prefix formatting rule
* has the first group only, i.e., does not start with the national prefix.
* Note that the pattern explicitly allows for unbalanced parentheses.
*/
var FIRST_GROUP_ONLY_PREFIX_PATTERN = /^\(?\$1\)?$/;
var Type = /*#__PURE__*/ function() {
	function Type(type, metadata) {
		_classCallCheck$8(this, Type);
		this.type = type;
		this.metadata = metadata;
	}
	return _createClass$8(Type, [{
		key: "pattern",
		value: function pattern() {
			if (this.metadata.v1) return this.type;
			return this.type[0];
		}
	}, {
		key: "possibleLengths",
		value: function possibleLengths() {
			if (this.metadata.v1) return;
			return this.type[1] || this.metadata.possibleLengths();
		}
	}]);
}();
function getType(types, type) {
	switch (type) {
		case "FIXED_LINE": return types[0];
		case "MOBILE": return types[1];
		case "TOLL_FREE": return types[2];
		case "PREMIUM_RATE": return types[3];
		case "PERSONAL_NUMBER": return types[4];
		case "VOICEMAIL": return types[5];
		case "UAN": return types[6];
		case "PAGER": return types[7];
		case "VOIP": return types[8];
		case "SHARED_COST": return types[9];
	}
}
function validateMetadata(metadata) {
	if (!metadata) throw new Error("[libphonenumber-js] `metadata` argument not passed. Check your arguments.");
	if (!isObject(metadata) || !isObject(metadata.countries)) throw new Error("[libphonenumber-js] `metadata` argument was passed but it's not a valid metadata. Must be an object having `.countries` child object property. Got ".concat(isObject(metadata) ? "an object of shape: { " + Object.keys(metadata).join(", ") + " }" : "a " + typeOf(metadata) + ": " + metadata, "."));
}
/* istanbul ignore next */
var typeOf = function typeOf(_) {
	return _typeof$13(_);
};
/**
* Returns "country calling code" for a country.
* Throws an error if the country doesn't exist or isn't supported by this library.
* @param  {string} country
* @param  {object} metadataJson
* @return {string}
* @example
* // Returns "44"
* getCountryCallingCode("GB")
*/
function getCountryCallingCode$1(country, metadataJson) {
	var metadata = new Metadata(metadataJson);
	if (metadata.hasCountry(country)) return metadata.selectNumberingPlan(country).countryCallingCode();
	throw new Error("Unknown country: ".concat(country));
}
/**
* Tells if a country code is supported.
* @param  {string} country
* @param  {object} metadataJson
* @return {boolean}
* @example
* // Returns `true`
* isSupportedCountry("GB")
*/
function isSupportedCountry(country, metadataJson) {
	return metadataJson.countries.hasOwnProperty(country);
}
/**
* Sets `v1`/`v2`/`v3`/`v4` properties on `this` object.
* @param {object} metadata — Metadata JSON
*/
function setVersion(metadata) {
	var version = metadata.version;
	if (typeof version === "number") {
		this.v1 = version === 1;
		this.v2 = version === 2;
		this.v3 = version === 3;
		this.v4 = version === 4;
	} else if (!version) this.v1 = true;
	else if (semver_compare_default(version, V3) === -1) this.v2 = true;
	else if (semver_compare_default(version, V4) === -1) this.v3 = true;
	else this.v4 = true;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/mergeArrays.js
function _createForOfIteratorHelperLoose$7(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$10(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$10(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$10(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$10(r, a) : void 0;
	}
}
function _arrayLikeToArray$10(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
/**
* Merges two arrays.
* @param  {*} a
* @param  {*} b
* @return {*}
*/
function mergeArrays(a, b) {
	var merged = a.slice();
	for (var _iterator = _createForOfIteratorHelperLoose$7(b), _step; !(_step = _iterator()).done;) {
		var element = _step.value;
		if (a.indexOf(element) < 0) merged.push(element);
	}
	return merged.sort(function(a, b) {
		return a - b;
	});
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/checkNumberLength.js
/**
* Checks phone number length against the phone numbering plan selected in metadata.
* Optionally, it could be restrained by a specific country.
* @param {string} nationalNumber
* @param {string?} country — Specific country to use rather than the one that is pre-selected in the metadata instance.
* @param {Metadata} metadata — Metadata instance with a selected numbering plan.
* @returns {string}
*/
function checkNumberLength(nationalNumber, country, metadata) {
	return checkNumberLengthForType(nationalNumber, void 0, country, metadata);
}
/**
* Checks phone number length against the phone numbering plan selected in metadata.
* Optionally, it could be restrained by a specific phone number type or a specific country.
* @param {string} nationalNumber
* @param {string?} type — Specific phone number type.
* @param {string?} country — Specific country to use instead of the one that is pre-selected in the metadata instance.
* @param {Metadata} metadata — Metadata instance with a selected numbering plan.
* @returns {string} See the README on `validatePhoneNumberLength()` function, with an addition of a special case: when phone numbers of type `type` aren't possible in the telephone numbering plan, it will return "INVALID_LENGTH".
*/
function checkNumberLengthForType(nationalNumber, type, country, metadata) {
	if (country) {
		metadata = new Metadata(metadata.metadata);
		metadata.selectNumberingPlan(country);
	}
	var type_info = metadata.type(type);
	var possible_lengths = type_info && type_info.possibleLengths() || metadata.possibleLengths();
	if (!possible_lengths) return "IS_POSSIBLE";
	if (type === "FIXED_LINE_OR_MOBILE") {
		/* istanbul ignore next */
		if (!metadata.type("FIXED_LINE")) return checkNumberLengthForType(nationalNumber, "MOBILE", country, metadata);
		var mobile_type = metadata.type("MOBILE");
		if (mobile_type) possible_lengths = mergeArrays(possible_lengths, mobile_type.possibleLengths());
	} else if (type && !type_info) return "INVALID_LENGTH";
	var actual_length = nationalNumber.length;
	var minimum_length = possible_lengths[0];
	if (minimum_length === actual_length) return "IS_POSSIBLE";
	if (minimum_length > actual_length) return "TOO_SHORT";
	if (possible_lengths[possible_lengths.length - 1] < actual_length) return "TOO_LONG";
	return possible_lengths.indexOf(actual_length, 1) >= 0 ? "IS_POSSIBLE" : "INVALID_LENGTH";
}
//#endregion
//#region node_modules/libphonenumber-js/es6/isPossible.js
/**
* Checks if a phone number is "possible" (basically just checks its length).
*
* isPossible(phoneNumberInstance, { ..., v2: true }, metadata)
*
* isPossible({ phone: '8005553535', country: 'RU' }, { ... }, metadata)
* isPossible({ phone: '8005553535', country: 'RU' }, undefined, metadata)
*
* @param  {object|PhoneNumber} input — If `options.v2: true` flag is passed, the `input` should be a `PhoneNumber` instance. Otherwise, it should be an object of shape `{ phone: '...', country: '...' }`.
* @param  {object} [options]
* @param  {object} metadataJson
* @return {string}
*/
function isPossiblePhoneNumber$2(input, options, metadataJson) {
	/* istanbul ignore if */
	if (options === void 0) options = {};
	var metadata = new Metadata(metadataJson);
	if (options.v2) {
		if (!input.countryCallingCode) throw new Error("Invalid phone number object passed");
		metadata.selectNumberingPlan(input.country || input.countryCallingCode);
	} else {
		if (!input.phone) return false;
		if (input.country) {
			if (!metadata.hasCountry(input.country)) throw new Error("Unknown country: ".concat(input.country));
			metadata.selectNumberingPlan(input.country);
		} else {
			if (!input.countryCallingCode) throw new Error("Invalid phone number object passed");
			metadata.selectNumberingPlan(input.countryCallingCode);
		}
	}
	if (metadata.possibleLengths()) return isPossibleNumber(input.phone || input.nationalNumber, metadata);
	if (input.countryCallingCode && metadata.isNonGeographicCallingCode(input.countryCallingCode)) return true;
	throw new Error("Missing \"possibleLengths\" in metadata. Perhaps the metadata has been generated before v1.0.18.");
}
/**
* Tells if a given national (significant) number is possible
* @param {string} nationalNumber
* @param {Metadata} metadata = Metadata instance with a pre-selected telephone numbering plan.
* @returns {boolean}
*/
function isPossibleNumber(nationalNumber, metadata) {
	switch (checkNumberLength(nationalNumber, void 0, metadata)) {
		case "IS_POSSIBLE": return true;
		default: return false;
	}
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/matchesEntirely.js
/**
* Checks whether the entire input sequence can be matched
* against the regular expression.
* @return {boolean}
*/
function matchesEntirely(text, regularExpressionText) {
	text = text || "";
	return new RegExp("^(?:" + regularExpressionText + ")$").test(text);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/getNumberType.js
function _createForOfIteratorHelperLoose$6(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$9(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$9(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$9(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$9(r, a) : void 0;
	}
}
function _arrayLikeToArray$9(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
var NON_FIXED_LINE_PHONE_TYPES = [
	"MOBILE",
	"PREMIUM_RATE",
	"TOLL_FREE",
	"SHARED_COST",
	"VOIP",
	"PERSONAL_NUMBER",
	"PAGER",
	"UAN",
	"VOICEMAIL"
];
function getNumberType(input, options, metadataJson) {
	options = options || {};
	if (!input.country && !input.countryCallingCode) return;
	var metadata = new Metadata(metadataJson);
	metadata.selectNumberingPlan(input.country || input.countryCallingCode);
	var nationalNumber = options.v2 ? input.nationalNumber : input.phone;
	if (!matchesEntirely(nationalNumber, metadata.nationalNumberPattern())) return;
	if (isNumberTypeEqualTo(nationalNumber, "FIXED_LINE", metadata)) {
		if (metadata.type("MOBILE") && metadata.type("MOBILE").pattern() === "") return "FIXED_LINE_OR_MOBILE";
		if (!metadata.type("MOBILE")) return "FIXED_LINE_OR_MOBILE";
		/* istanbul ignore if */
		if (isNumberTypeEqualTo(nationalNumber, "MOBILE", metadata)) return "FIXED_LINE_OR_MOBILE";
		return "FIXED_LINE";
	}
	for (var _iterator = _createForOfIteratorHelperLoose$6(NON_FIXED_LINE_PHONE_TYPES), _step; !(_step = _iterator()).done;) {
		var type = _step.value;
		if (isNumberTypeEqualTo(nationalNumber, type, metadata)) return type;
	}
}
function isNumberTypeEqualTo(nationalNumber, type, metadata) {
	var typeDefinition = metadata.type(type);
	if (!typeDefinition || !typeDefinition.pattern()) return false;
	if (typeDefinition.possibleLengths() && typeDefinition.possibleLengths().indexOf(nationalNumber.length) < 0) return false;
	return matchesEntirely(nationalNumber, typeDefinition.pattern());
}
//#endregion
//#region node_modules/libphonenumber-js/es6/isValid.js
/**
* Checks if a given phone number is valid.
*
* isValid(phoneNumberInstance, { ..., v2: true }, metadata)
*
* isPossible({ phone: '8005553535', country: 'RU' }, { ... }, metadata)
* isPossible({ phone: '8005553535', country: 'RU' }, undefined, metadata)
*
* If the `number` is a string, it will be parsed to an object,
* but only if it contains only valid phone number characters (including punctuation).
* If the `number` is an object, it is used as is.
*
* The optional `defaultCountry` argument is the default country.
* I.e. it does not restrict to just that country,
* e.g. in those cases where several countries share
* the same phone numbering rules (NANPA, Britain, etc).
* For example, even though the number `07624 369230`
* belongs to the Isle of Man ("IM" country code)
* calling `isValidNumber('07624369230', 'GB', metadata)`
* still returns `true` because the country is not restricted to `GB`,
* it's just that `GB` is the default one for the phone numbering rules.
* For restricting the country see `isValidNumberForRegion()`
* though restricting a country might not be a good idea.
* https://github.com/googlei18n/libphonenumber/blob/master/FAQ.md#when-should-i-use-isvalidnumberforregion
*
* Examples:
*
* ```js
* isValidNumber('+78005553535', metadata)
* isValidNumber('8005553535', 'RU', metadata)
* isValidNumber('88005553535', 'RU', metadata)
* isValidNumber({ phone: '8005553535', country: 'RU' }, metadata)
* ```
*/
function isValidNumber(input, options, metadataJson) {
	options = options || {};
	var metadata = new Metadata(metadataJson);
	metadata.selectNumberingPlan(input.country || input.countryCallingCode);
	if (metadata.hasTypes()) return getNumberType(input, options, metadata.metadata) !== void 0;
	return matchesEntirely(options.v2 ? input.nationalNumber : input.phone, metadata.nationalNumberPattern());
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/isCountryCode.js
var COUNTRY_CODE_REG_EXP = /^[A-Z]{2}$/;
function isCountryCode(string) {
	return COUNTRY_CODE_REG_EXP.test(string);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/getCountryAndCallingCodeFromOneOfThem.js
var USE_NON_GEOGRAPHIC_COUNTRY_CODE$3 = false;
function getCountryAndCallingCodeFromOneOfThem(countryOrCallingCode, metadataJson) {
	var country;
	var callingCode;
	var metadata = new Metadata(metadataJson);
	if (isCountryCode(countryOrCallingCode)) {
		country = countryOrCallingCode;
		metadata.selectNumberingPlan(country);
		callingCode = metadata.countryCallingCode();
	} else {
		callingCode = countryOrCallingCode;
		/* istanbul ignore if */
		if (USE_NON_GEOGRAPHIC_COUNTRY_CODE$3) {
			if (metadata.isNonGeographicCallingCode(callingCode)) country = "001";
		}
	}
	return {
		country,
		callingCode
	};
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/getPossibleCountriesForNumber.js
/**
* Returns a list of countries that the phone number could potentially belong to.
* @param  {string} callingCode — Calling code.
* @param  {string} nationalNumber — National (significant) number.
* @param  {object} metadata — Metadata.
* @return {string[]} A list of possible countries.
*/
function getPossibleCountriesForNumber(callingCode, nationalNumber, metadata) {
	var possibleCountries = new Metadata(metadata).getCountryCodesForCallingCode(callingCode);
	if (!possibleCountries) return [];
	return possibleCountries.filter(function(country) {
		return couldNationalNumberBelongToCountry(nationalNumber, country, metadata);
	});
}
function couldNationalNumberBelongToCountry(nationalNumber, country, metadataJson) {
	var metadata = new Metadata(metadataJson);
	metadata.selectNumberingPlan(country);
	return metadata.numberingPlan.possibleLengths().indexOf(nationalNumber.length) >= 0;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/constants.js
var VALID_DIGITS = "0-9０-９٠-٩۰-۹";
var VALID_PUNCTUATION = "".concat("-‐-―−ー－").concat("／/").concat("．.").concat(" \xA0­​⁠　").concat("()（）［］\\[\\]").concat("~⁓∼～");
var PLUS_CHARS = "+＋";
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/stripIddPrefix.js
var CAPTURING_DIGIT_PATTERN = new RegExp("([" + VALID_DIGITS + "])");
function stripIddPrefix(number, country, callingCode, metadataJson) {
	if (!country) return;
	var metadata = new Metadata(metadataJson);
	metadata.selectNumberingPlan(country || callingCode);
	var IDDPrefixPattern = new RegExp(metadata.IDDPrefix());
	if (number.search(IDDPrefixPattern) !== 0) return;
	number = number.slice(number.match(IDDPrefixPattern)[0].length);
	var matchedGroups = number.match(CAPTURING_DIGIT_PATTERN);
	if (matchedGroups && matchedGroups[1] != null && matchedGroups[1].length > 0) {
		if (matchedGroups[1] === "0") return;
	}
	return number;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/extractNationalNumberFromPossiblyIncompleteNumber.js
/**
* Strips any national prefix (such as 0, 1) present in a
* (possibly incomplete) number provided.
* "Carrier codes" are only used  in Colombia and Brazil,
* and only when dialing within those countries from a mobile phone to a fixed line number.
* Sometimes it won't actually strip national prefix
* and will instead prepend some digits to the `number`:
* for example, when number `2345678` is passed with `VI` country selected,
* it will return `{ number: "3402345678" }`, because `340` area code is prepended.
* @param {string} number — National number digits.
* @param {object} metadata — Metadata with country selected.
* @return {object} `{ nationalNumber: string, nationalPrefix: string? carrierCode: string? }`. Even if a national prefix was extracted, it's not necessarily present in the returned object, so don't rely on its presence in the returned object in order to find out whether a national prefix has been extracted or not.
*/
function extractNationalNumberFromPossiblyIncompleteNumber(number, metadata) {
	if (number && metadata.numberingPlan.nationalPrefixForParsing()) {
		var prefixPattern = new RegExp("^(?:" + metadata.numberingPlan.nationalPrefixForParsing() + ")");
		var prefixMatch = prefixPattern.exec(number);
		if (prefixMatch) {
			var nationalNumber;
			var carrierCode;
			var capturedGroupsCount = prefixMatch.length - 1;
			var hasCapturedGroups = capturedGroupsCount > 0 && prefixMatch[capturedGroupsCount];
			if (metadata.nationalPrefixTransformRule() && hasCapturedGroups) {
				nationalNumber = number.replace(prefixPattern, metadata.nationalPrefixTransformRule());
				if (capturedGroupsCount > 1) carrierCode = prefixMatch[1];
			} else {
				var prefixBeforeNationalNumber = prefixMatch[0];
				nationalNumber = number.slice(prefixBeforeNationalNumber.length);
				if (hasCapturedGroups) carrierCode = prefixMatch[1];
			}
			var nationalPrefix;
			if (hasCapturedGroups) {
				var possiblePositionOfTheFirstCapturedGroup = number.indexOf(prefixMatch[1]);
				if (number.slice(0, possiblePositionOfTheFirstCapturedGroup) === metadata.numberingPlan.nationalPrefix()) nationalPrefix = metadata.numberingPlan.nationalPrefix();
			} else nationalPrefix = prefixMatch[0];
			return {
				nationalNumber,
				nationalPrefix,
				carrierCode
			};
		}
	}
	return { nationalNumber: number };
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/getCountryByNationalNumber.js
function _createForOfIteratorHelperLoose$5(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$8(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$8(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$8(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$8(r, a) : void 0;
	}
}
function _arrayLikeToArray$8(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
/**
* Returns the exact country that a given national (significant) number belongs to
* in case of ambiguity, i.e. when multiple countries share the same "country calling code".
* @param {string} [nationalNumber]
* @param {string[]} countries — A list of countries that share the same calling code.
* @param {object} metadata — Metadata JSON.
* @returns {string?} Returns the exact country this number belongs to, or `undefined` if the exact country couldn't be determined.
*/
function getCountryByNationalNumber(nationalNumber, countries, metadataJson) {
	var metadata = new Metadata(metadataJson);
	for (var _iterator = _createForOfIteratorHelperLoose$5(countries), _step; !(_step = _iterator()).done;) {
		var country = _step.value;
		metadata.selectNumberingPlan(country);
		if (metadata.leadingDigits()) {
			if (nationalNumber && nationalNumber.search(metadata.leadingDigits()) === 0) return country;
		} else if (getNumberType({
			phone: nationalNumber,
			country
		}, void 0, metadata.metadata)) return country;
	}
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/getCountryByCallingCode.js
var USE_NON_GEOGRAPHIC_COUNTRY_CODE$2 = false;
/**
* Returns the exact country that a given national (significant) number belongs to
* in case of ambiguity, i.e. when multiple countries share the same "country calling code".
* @param {string} [callingCode]
* @param {string} [options.nationalNumber] — National (significant) number.
* @param {Metadata} options.metadata — Metadata instance.
* @returns {string?} Returns the most suitable country for this calling code and national (significant) number.
*/
function getCountryByCallingCode(callingCode, _ref) {
	var nationalNumber = _ref.nationalNumber, metadata = _ref.metadata;
	/* istanbul ignore if */
	if (USE_NON_GEOGRAPHIC_COUNTRY_CODE$2) {
		if (metadata.isNonGeographicCallingCode(callingCode)) return "001";
	}
	var possibleCountries = metadata.getCountryCodesForCallingCode(callingCode);
	if (!possibleCountries) return;
	if (possibleCountries.length === 1) return possibleCountries[0];
	return getCountryByNationalNumber(nationalNumber, possibleCountries, metadata.metadata);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/extractNationalNumber.js
/**
* Strips national prefix and carrier code from a complete phone number.
* The difference from the non-"FromCompleteNumber" function is that
* it won't extract national prefix if the resultant number is too short
* to be a complete number for the selected phone numbering plan.
* @param  {string} number — Complete phone number digits.
* @param  {string?} country — Specific country to use instead of the one that is pre-selected in the metadata instance.
* @param  {Metadata} metadata — Metadata instance with a selected numbering plan.
* @return {object} `{ nationalNumber: string, carrierCode: string? }`.
*/
function extractNationalNumber(number, country, metadata) {
	var _extractNationalNumbe = extractNationalNumberFromPossiblyIncompleteNumber(number, metadata), carrierCode = _extractNationalNumbe.carrierCode, nationalNumber = _extractNationalNumbe.nationalNumber;
	if (nationalNumber !== number) {
		if (!shouldHaveExtractedNationalPrefix(number, nationalNumber, metadata)) return { nationalNumber: number };
		if (metadata.numberingPlan.possibleLengths()) {
			if (!country) country = getCountryByCallingCode(metadata.numberingPlan.callingCode(), {
				nationalNumber,
				metadata
			});
			if (!isPossibleIncompleteNationalNumber(nationalNumber, country, metadata)) return { nationalNumber: number };
		}
	}
	return {
		nationalNumber,
		carrierCode
	};
}
function shouldHaveExtractedNationalPrefix(nationalNumberBefore, nationalNumberAfter, metadata) {
	if (matchesEntirely(nationalNumberBefore, metadata.nationalNumberPattern()) && !matchesEntirely(nationalNumberAfter, metadata.nationalNumberPattern())) return false;
	return true;
}
/**
* Tells if a given incomplete national number is possible or not.
* @param {string} nationalNumber
* @param {string?} country — Specific country rather than the one that is pre-selected in the metadata instance.
* @param {Metadata} metadata — Metadata instance with a selected numbering plan.
* @returns {boolean}
*/
function isPossibleIncompleteNationalNumber(nationalNumber, country, metadata) {
	switch (checkNumberLength(nationalNumber, country, metadata)) {
		case "TOO_SHORT":
		case "INVALID_LENGTH": return false;
		default: return true;
	}
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/extractCountryCallingCodeFromInternationalNumberWithoutPlusSign.js
/**
* Sometimes some people incorrectly input international phone numbers
* without the leading `+`. This function corrects such input.
* @param  {string} number — Phone number digits (only digits, no `+`).
* @param  {string} [country] — Exact country of the phone number.
* @param  {string} [defaultCountry]
* @param  {string} [defaultCallingCode]
* @param  {object} metadataJson
* @return {object} `{ countryCallingCode: string?, number: string }`, where `countryCallingCode` is the calling code that was extracted from the input `number` string, and `number` is the originally passed `number` without the extracted calling code.
*/
function extractCountryCallingCodeFromInternationalNumberWithoutPlusSign(number, country, defaultCountry, defaultCallingCode, metadataJson) {
	if (!(country || defaultCountry || defaultCallingCode)) return { number };
	var countryCallingCode = country || defaultCountry ? getCountryCallingCode$1(country || defaultCountry, metadataJson) : defaultCallingCode;
	if (number.indexOf(countryCallingCode) === 0) {
		var metadata = new Metadata(metadataJson);
		metadata.selectNumberingPlan(country || defaultCountry || defaultCallingCode);
		var possibleShorterNumber = number.slice(countryCallingCode.length);
		var possibleShorterNationalNumber = extractNationalNumber(possibleShorterNumber, void 0, metadata).nationalNumber;
		var nationalNumber = extractNationalNumber(number, void 0, metadata).nationalNumber;
		if (!matchesEntirely(nationalNumber, metadata.nationalNumberPattern()) && matchesEntirely(possibleShorterNationalNumber, metadata.nationalNumberPattern()) || checkNumberLength(nationalNumber, void 0, metadata) === "TOO_LONG") return {
			countryCallingCode,
			number: possibleShorterNumber
		};
	}
	return { number };
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/extractCountryCallingCode.js
/**
* Attempts to extract a calling code from a phone number.
* * If the phone number is found to be "international":
*   * It will attempt to identify the calling code part of it and whether that part is complete and valid.
*     * If the calling code part is complete and valid, it will return two properties:
*       that calling code part (without `+`) and the rest of the digits.
*     * Otherwise, i.e. if the calling code part is incomplete or invalid,
*       it will return an empty object.
* * Otherwise, i.e. if the phone number is national, there's no callind code to extract
*   so it will just return the originally-passed `number` string as the only property.
* @param  {string} number — Phone number digits (possibly with a `+`).
* @param  {string} [country] — Country.
* @param  {string} [defaultCountry] — Default country.
* @param  {string} [defaultCallingCode] — Default calling code (some phone numbering plans are non-geographic).
* @param  {object} metadataJson
* @return {object} `{ countryCallingCodeSource: string?, countryCallingCode: string?, number: string }`, where `countryCallingCodeSource` tells how the returned calling code was extracted (if it was extracted), `countryCallingCode` is the calling code that was extracted from the input `number` string, and `number` is the originally passed `number` without the extracted calling code (and without a `+`). If the calling code is present but incomplete or invalid, it will return an empty object.
* @example
* // Returns `{ countryCallingCode: "1", number: "2133734253" }`.
* extractCountryCallingCode('2133734253', 'US', null, null, metadata)
* extractCountryCallingCode('2133734253', null, 'US', null, metadata)
* extractCountryCallingCode('2133734253', null, null, '1', metadata)
* extractCountryCallingCode('+12133734253', null, null, null, metadata)
* extractCountryCallingCode('+12133734253', null, 'RU', null, metadata)
*/
function extractCountryCallingCode(number, country, defaultCountry, defaultCallingCode, metadataJson) {
	if (!number) return {};
	var isNumberWithIddPrefix;
	if (number[0] !== "+") {
		var numberWithoutIDD = stripIddPrefix(number, country || defaultCountry, defaultCallingCode, metadataJson);
		if (numberWithoutIDD && numberWithoutIDD !== number) {
			isNumberWithIddPrefix = true;
			number = "+" + numberWithoutIDD;
		} else {
			if (country || defaultCountry || defaultCallingCode) {
				var _extractCountryCallin = extractCountryCallingCodeFromInternationalNumberWithoutPlusSign(number, country, defaultCountry, defaultCallingCode, metadataJson), countryCallingCode = _extractCountryCallin.countryCallingCode, shorterNumber = _extractCountryCallin.number;
				if (countryCallingCode) return {
					countryCallingCodeSource: "FROM_NUMBER_WITHOUT_PLUS_SIGN",
					countryCallingCode,
					number: shorterNumber
				};
			}
			return { number };
		}
	}
	if (number[1] === "0") return {};
	var metadata = new Metadata(metadataJson);
	var i = 2;
	while (i - 1 <= 3 && i <= number.length) {
		var _countryCallingCode = number.slice(1, i);
		if (metadata.hasCallingCode(_countryCallingCode)) {
			metadata.selectNumberingPlan(_countryCallingCode);
			return {
				countryCallingCodeSource: isNumberWithIddPrefix ? "FROM_NUMBER_WITH_IDD" : "FROM_NUMBER_WITH_PLUS_SIGN",
				countryCallingCode: _countryCallingCode,
				number: number.slice(i)
			};
		}
		i++;
	}
	return {};
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/applyInternationalSeparatorStyle.js
function applyInternationalSeparatorStyle(formattedNumber) {
	return formattedNumber.replace(new RegExp("[".concat(VALID_PUNCTUATION, "]+"), "g"), " ").trim();
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/formatNationalNumberUsingFormat.js
var FIRST_GROUP_PATTERN = /(\$\d)/;
function formatNationalNumberUsingFormat(number, format, _ref) {
	var useInternationalFormat = _ref.useInternationalFormat, withNationalPrefix = _ref.withNationalPrefix;
	_ref.carrierCode;
	_ref.metadata;
	var formattedNumber = number.replace(new RegExp(format.pattern()), useInternationalFormat ? format.internationalFormat() : withNationalPrefix && format.nationalPrefixFormattingRule() ? format.format().replace(FIRST_GROUP_PATTERN, format.nationalPrefixFormattingRule()) : format.format());
	if (useInternationalFormat) return applyInternationalSeparatorStyle(formattedNumber);
	return formattedNumber;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/getIddPrefix.js
/**
* Pattern that makes it easy to distinguish whether a region has a single
* international dialing prefix or not. If a region has a single international
* prefix (e.g. 011 in USA), it will be represented as a string that contains
* a sequence of ASCII digits, and possibly a tilde, which signals waiting for
* the tone. If there are multiple available international prefixes in a
* region, they will be represented as a regex string that always contains one
* or more characters that are not ASCII digits or a tilde.
*/
var SINGLE_IDD_PREFIX_REG_EXP = /^[\d]+(?:[~\u2053\u223C\uFF5E][\d]+)?$/;
function getIddPrefix(country, callingCode, metadata) {
	var countryMetadata = new Metadata(metadata);
	countryMetadata.selectNumberingPlan(country || callingCode);
	if (countryMetadata.defaultIDDPrefix()) return countryMetadata.defaultIDDPrefix();
	if (SINGLE_IDD_PREFIX_REG_EXP.test(countryMetadata.IDDPrefix())) return countryMetadata.IDDPrefix();
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/extension/createExtensionPattern.js
var RFC3966_EXTN_PREFIX = ";ext=";
/**
* Helper method for constructing regular expressions for parsing. Creates
* an expression that captures up to max_length digits.
* @return {string} RegEx pattern to capture extension digits.
*/
var getExtensionDigitsPattern = function getExtensionDigitsPattern(maxLength) {
	return "([".concat(VALID_DIGITS, "]{1,").concat(maxLength, "})");
};
/**
* Helper initialiser method to create the regular-expression pattern to match
* extensions.
* Copy-pasted from Google's `libphonenumber`:
* https://github.com/google/libphonenumber/blob/55b2646ec9393f4d3d6661b9c82ef9e258e8b829/javascript/i18n/phonenumbers/phonenumberutil.js#L759-L766
* @return {string} RegEx pattern to capture extensions.
*/
function createExtensionPattern(purpose) {
	/** @type {string} */
	var extLimitAfterExplicitLabel = "20";
	/** @type {string} */
	var extLimitAfterLikelyLabel = "15";
	/** @type {string} */
	var extLimitAfterAmbiguousChar = "9";
	/** @type {string} */
	var extLimitWhenNotSure = "6";
	/** @type {string} */
	var possibleSeparatorsBetweenNumberAndExtLabel = "[ \xA0\\t,]*";
	/** @type {string} */
	var possibleCharsAfterExtLabel = "[:\\.．]?[ \xA0\\t,-]*";
	/** @type {string} */
	var optionalExtnSuffix = "#?";
	/** @type {string} */
	var explicitExtLabels = "(?:e?xt(?:ensi(?:ó?|ó))?n?|ｅ?ｘｔｎ?|доб|anexo)";
	/** @type {string} */
	var ambiguousExtLabels = "(?:[xｘ#＃~～]|int|ｉｎｔ)";
	/** @type {string} */
	var ambiguousSeparator = "[- ]+";
	/** @type {string} */
	var possibleSeparatorsNumberExtLabelNoComma = "[ \xA0\\t]*";
	/** @type {string} */
	var autoDiallingAndExtLabelsFound = "(?:,{2}|;)";
	/** @type {string} */
	var rfcExtn = RFC3966_EXTN_PREFIX + getExtensionDigitsPattern(extLimitAfterExplicitLabel);
	/** @type {string} */
	var explicitExtn = possibleSeparatorsBetweenNumberAndExtLabel + explicitExtLabels + possibleCharsAfterExtLabel + getExtensionDigitsPattern(extLimitAfterExplicitLabel) + optionalExtnSuffix;
	/** @type {string} */
	var ambiguousExtn = possibleSeparatorsBetweenNumberAndExtLabel + ambiguousExtLabels + possibleCharsAfterExtLabel + getExtensionDigitsPattern(extLimitAfterAmbiguousChar) + optionalExtnSuffix;
	/** @type {string} */
	var americanStyleExtnWithSuffix = ambiguousSeparator + getExtensionDigitsPattern(extLimitWhenNotSure) + "#";
	/** @type {string} */
	var autoDiallingExtn = possibleSeparatorsNumberExtLabelNoComma + autoDiallingAndExtLabelsFound + possibleCharsAfterExtLabel + getExtensionDigitsPattern(extLimitAfterLikelyLabel) + optionalExtnSuffix;
	/** @type {string} */
	var onlyCommasExtn = possibleSeparatorsNumberExtLabelNoComma + "(?:,)+" + possibleCharsAfterExtLabel + getExtensionDigitsPattern(extLimitAfterAmbiguousChar) + optionalExtnSuffix;
	return rfcExtn + "|" + explicitExtn + "|" + ambiguousExtn + "|" + americanStyleExtnWithSuffix + "|" + autoDiallingExtn + "|" + onlyCommasExtn;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/isViablePhoneNumber.js
var MIN_LENGTH_PHONE_NUMBER_PATTERN = "[" + VALID_DIGITS + "]{2}";
var VALID_PHONE_NUMBER = "[" + PLUS_CHARS + "]{0,1}(?:[" + VALID_PUNCTUATION + "]*[" + VALID_DIGITS + "]){3,}[" + VALID_PUNCTUATION + VALID_DIGITS + "]*";
var VALID_PHONE_NUMBER_START_REG_EXP = new RegExp("^[" + PLUS_CHARS + "]{0,1}(?:[" + VALID_PUNCTUATION + "]*[" + VALID_DIGITS + "]){1,2}$", "i");
var VALID_PHONE_NUMBER_WITH_EXTENSION = VALID_PHONE_NUMBER + "(?:" + createExtensionPattern() + ")?";
var VALID_PHONE_NUMBER_PATTERN = new RegExp("^" + MIN_LENGTH_PHONE_NUMBER_PATTERN + "$|^" + VALID_PHONE_NUMBER_WITH_EXTENSION + "$", "i");
function isViablePhoneNumber(number) {
	return number.length >= 2 && VALID_PHONE_NUMBER_PATTERN.test(number);
}
function isViablePhoneNumberStart(number) {
	return VALID_PHONE_NUMBER_START_REG_EXP.test(number);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/RFC3966.js
/**
* @param  {object} - `{ ?number, ?extension }`.
* @return {string} Phone URI (RFC 3966).
*/
function formatRFC3966(_ref) {
	var number = _ref.number, ext = _ref.ext;
	if (!number) return "";
	if (number[0] !== "+") throw new Error("\"formatRFC3966()\" expects \"number\" to be in E.164 format.");
	return "tel:".concat(number).concat(ext ? ";ext=" + ext : "");
}
//#endregion
//#region node_modules/libphonenumber-js/es6/format.js
var DEFAULT_OPTIONS = { formatExtension: function formatExtension(formattedNumber, extension, metadata) {
	return "".concat(formattedNumber).concat(metadata.ext()).concat(extension);
} };
/**
* Formats a phone number.
*
* format(phoneNumberInstance, 'INTERNATIONAL', { ..., v2: true }, metadata)
* format(phoneNumberInstance, 'NATIONAL', { ..., v2: true }, metadata)
*
* format({ phone: '8005553535', country: 'RU' }, 'INTERNATIONAL', { ... }, metadata)
* format({ phone: '8005553535', country: 'RU' }, 'NATIONAL', undefined, metadata)
*
* @param  {object|PhoneNumber} input — If `options.v2: true` flag is passed, the `input` should be a `PhoneNumber` instance. Otherwise, it should be an object of shape `{ phone: '...', country: '...' }`.
* @param  {string} format
* @param  {object} [options]
* @param  {object} metadataJson
* @return {string}
*/
function formatNumber(input, format, options, metadataJson) {
	if (options) options = merge({}, DEFAULT_OPTIONS, options);
	else options = DEFAULT_OPTIONS;
	var metadata = new Metadata(metadataJson);
	if (input.country && input.country !== "001") {
		if (!metadata.hasCountry(input.country)) throw new Error("Unknown country: ".concat(input.country));
		metadata.selectNumberingPlan(input.country);
	} else if (input.countryCallingCode) metadata.selectNumberingPlan(input.countryCallingCode);
	else return input.phone || "";
	var countryCallingCode = metadata.countryCallingCode();
	var nationalNumber = options.v2 ? input.nationalNumber : input.phone;
	var number;
	switch (format) {
		case "NATIONAL":
			if (!nationalNumber) return "";
			number = formatNationalNumber$1(nationalNumber, input.carrierCode, "NATIONAL", metadata, options);
			return addExtension(number, input.ext, metadata, options.formatExtension);
		case "INTERNATIONAL":
			if (!nationalNumber) return "+".concat(countryCallingCode);
			number = formatNationalNumber$1(nationalNumber, null, "INTERNATIONAL", metadata, options);
			number = "+".concat(countryCallingCode, " ").concat(number);
			return addExtension(number, input.ext, metadata, options.formatExtension);
		case "E.164": return "+".concat(countryCallingCode).concat(nationalNumber);
		case "RFC3966": return formatRFC3966({
			number: "+".concat(countryCallingCode).concat(nationalNumber),
			ext: input.ext
		});
		case "IDD":
			if (!options.fromCountry) return;
			var formattedNumber = formatIDD(nationalNumber, input.carrierCode, countryCallingCode, options.fromCountry, metadata);
			if (!formattedNumber) return;
			return addExtension(formattedNumber, input.ext, metadata, options.formatExtension);
		default: throw new Error("Unknown \"format\" argument passed to \"formatNumber()\": \"".concat(format, "\""));
	}
}
function formatNationalNumber$1(number, carrierCode, formatAs, metadata, options) {
	var format = chooseFormatForNumber(metadata.formats(), number);
	if (!format) return number;
	return formatNationalNumberUsingFormat(number, format, {
		useInternationalFormat: formatAs === "INTERNATIONAL",
		withNationalPrefix: format.nationalPrefixIsOptionalWhenFormattingInNationalFormat() && options && options.nationalPrefix === false ? false : true,
		carrierCode,
		metadata
	});
}
function chooseFormatForNumber(availableFormats, nationalNumber) {
	return pickFirstMatchingElement(availableFormats, function(format) {
		if (format.leadingDigitsPatterns().length > 0) {
			var lastLeadingDigitsPattern = format.leadingDigitsPatterns()[format.leadingDigitsPatterns().length - 1];
			if (nationalNumber.search(lastLeadingDigitsPattern) !== 0) return false;
		}
		return matchesEntirely(nationalNumber, format.pattern());
	});
}
function addExtension(formattedNumber, ext, metadata, formatExtension) {
	return ext ? formatExtension(formattedNumber, ext, metadata) : formattedNumber;
}
function formatIDD(nationalNumber, carrierCode, countryCallingCode, fromCountry, metadata) {
	if (getCountryCallingCode$1(fromCountry, metadata.metadata) === countryCallingCode) {
		var formattedNumber = formatNationalNumber$1(nationalNumber, carrierCode, "NATIONAL", metadata);
		if (countryCallingCode === "1") return countryCallingCode + " " + formattedNumber;
		return formattedNumber;
	}
	var iddPrefix = getIddPrefix(fromCountry, void 0, metadata.metadata);
	if (iddPrefix) return "".concat(iddPrefix, " ").concat(countryCallingCode, " ").concat(formatNationalNumber$1(nationalNumber, null, "INTERNATIONAL", metadata));
}
function merge() {
	var i = 1;
	for (var _len = arguments.length, objects = new Array(_len), _key = 0; _key < _len; _key++) objects[_key] = arguments[_key];
	while (i < objects.length) {
		if (objects[i]) for (var key in objects[i]) objects[0][key] = objects[i][key];
		i++;
	}
	return objects[0];
}
function pickFirstMatchingElement(elements, testFunction) {
	var i = 0;
	while (i < elements.length) {
		if (testFunction(elements[i])) return elements[i];
		i++;
	}
}
//#endregion
//#region node_modules/libphonenumber-js/es6/PhoneNumber.js
function _typeof$12(o) {
	"@babel/helpers - typeof";
	return _typeof$12 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$12(o);
}
function ownKeys$4(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$4(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$4(Object(t), !0).forEach(function(r) {
			_defineProperty$4(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$4(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$4(e, r, t) {
	return (r = _toPropertyKey$11(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _classCallCheck$7(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$7(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$11(o.key), o);
	}
}
function _createClass$7(e, r, t) {
	return r && _defineProperties$7(e.prototype, r), t && _defineProperties$7(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$11(t) {
	var i = _toPrimitive$11(t, "string");
	return "symbol" == _typeof$12(i) ? i : i + "";
}
function _toPrimitive$11(t, r) {
	if ("object" != _typeof$12(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$12(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var PhoneNumber = /*#__PURE__*/ function() {
	/**
	* @param  {string} countryOrCountryCallingCode
	* @param  {string} nationalNumber
	* @param  {object} metadata — Metadata JSON
	* @return {PhoneNumber}
	*/
	function PhoneNumber(countryOrCountryCallingCode, nationalNumber, metadata) {
		_classCallCheck$7(this, PhoneNumber);
		if (!countryOrCountryCallingCode) throw new TypeError("First argument is required");
		if (typeof countryOrCountryCallingCode !== "string") throw new TypeError("First argument must be a string");
		if (countryOrCountryCallingCode[0] === "+" && !nationalNumber) throw new TypeError("`metadata` argument not passed");
		if (isObject(nationalNumber) && isObject(nationalNumber.countries)) {
			metadata = nationalNumber;
			var e164Number = countryOrCountryCallingCode;
			if (!E164_NUMBER_REGEXP.test(e164Number)) throw new Error("Invalid `number` argument passed: must consist of a \"+\" followed by digits");
			var _extractCountryCallin = extractCountryCallingCode(e164Number, void 0, void 0, void 0, metadata), _countryCallingCode = _extractCountryCallin.countryCallingCode;
			nationalNumber = _extractCountryCallin.number;
			countryOrCountryCallingCode = _countryCallingCode;
			if (!nationalNumber) throw new Error("Invalid `number` argument passed: too short");
		}
		if (!nationalNumber) throw new TypeError("`nationalNumber` argument is required");
		if (typeof nationalNumber !== "string") throw new TypeError("`nationalNumber` argument must be a string");
		validateMetadata(metadata);
		var _getCountryAndCalling = getCountryAndCallingCodeFromOneOfThem(countryOrCountryCallingCode, metadata), country = _getCountryAndCalling.country, countryCallingCode = _getCountryAndCalling.callingCode;
		this.country = country;
		this.countryCallingCode = countryCallingCode;
		this.nationalNumber = nationalNumber;
		this.number = "+" + this.countryCallingCode + this.nationalNumber;
		this.getMetadata = function() {
			return metadata;
		};
	}
	return _createClass$7(PhoneNumber, [
		{
			key: "setExt",
			value: function setExt(ext) {
				this.ext = ext;
			}
		},
		{
			key: "getPossibleCountries",
			value: function getPossibleCountries() {
				if (this.country) return [this.country];
				return getPossibleCountriesForNumber(this.countryCallingCode, this.nationalNumber, this.getMetadata());
			}
		},
		{
			key: "isPossible",
			value: function isPossible() {
				return isPossiblePhoneNumber$2(this, { v2: true }, this.getMetadata());
			}
		},
		{
			key: "isValid",
			value: function isValid() {
				return isValidNumber(this, { v2: true }, this.getMetadata());
			}
		},
		{
			key: "isNonGeographic",
			value: function isNonGeographic() {
				return new Metadata(this.getMetadata()).isNonGeographicCallingCode(this.countryCallingCode);
			}
		},
		{
			key: "isEqual",
			value: function isEqual(phoneNumber) {
				return this.number === phoneNumber.number && this.ext === phoneNumber.ext;
			}
		},
		{
			key: "getType",
			value: function getType() {
				return getNumberType(this, { v2: true }, this.getMetadata());
			}
		},
		{
			key: "format",
			value: function format(_format, options) {
				return formatNumber(this, _format, options ? _objectSpread$4(_objectSpread$4({}, options), {}, { v2: true }) : { v2: true }, this.getMetadata());
			}
		},
		{
			key: "formatNational",
			value: function formatNational(options) {
				return this.format("NATIONAL", options);
			}
		},
		{
			key: "formatInternational",
			value: function formatInternational(options) {
				return this.format("INTERNATIONAL", options);
			}
		},
		{
			key: "getURI",
			value: function getURI(options) {
				return this.format("RFC3966", options);
			}
		}
	]);
}();
var E164_NUMBER_REGEXP = /^\+\d+$/;
//#endregion
//#region node_modules/libphonenumber-js/es6/ParseError.js
function _typeof$11(o) {
	"@babel/helpers - typeof";
	return _typeof$11 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$11(o);
}
function _defineProperties$6(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$10(o.key), o);
	}
}
function _createClass$6(e, r, t) {
	return r && _defineProperties$6(e.prototype, r), t && _defineProperties$6(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$10(t) {
	var i = _toPrimitive$10(t, "string");
	return "symbol" == _typeof$11(i) ? i : i + "";
}
function _toPrimitive$10(t, r) {
	if ("object" != _typeof$11(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$11(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _classCallCheck$6(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _callSuper(t, o, e) {
	return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _possibleConstructorReturn(t, e) {
	if (e && ("object" == _typeof$11(e) || "function" == typeof e)) return e;
	if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
	return _assertThisInitialized(t);
}
function _assertThisInitialized(e) {
	if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function _inherits(t, e) {
	if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
	t.prototype = Object.create(e && e.prototype, { constructor: {
		value: t,
		writable: !0,
		configurable: !0
	} }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e);
}
function _wrapNativeSuper(t) {
	var r = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
	return _wrapNativeSuper = function _wrapNativeSuper(t) {
		if (null === t || !_isNativeFunction(t)) return t;
		if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
		if (void 0 !== r) {
			if (r.has(t)) return r.get(t);
			r.set(t, Wrapper);
		}
		function Wrapper() {
			return _construct(t, arguments, _getPrototypeOf(this).constructor);
		}
		return Wrapper.prototype = Object.create(t.prototype, { constructor: {
			value: Wrapper,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), _setPrototypeOf(Wrapper, t);
	}, _wrapNativeSuper(t);
}
function _construct(t, e, r) {
	if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
	var o = [null];
	o.push.apply(o, e);
	var p = new (t.bind.apply(t, o))();
	return r && _setPrototypeOf(p, r.prototype), p;
}
function _isNativeReflectConstruct() {
	try {
		var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch (t) {}
	return (_isNativeReflectConstruct = function _isNativeReflectConstruct() {
		return !!t;
	})();
}
function _isNativeFunction(t) {
	try {
		return -1 !== Function.toString.call(t).indexOf("[native code]");
	} catch (n) {
		return "function" == typeof t;
	}
}
function _setPrototypeOf(t, e) {
	return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
		return t.__proto__ = e, t;
	}, _setPrototypeOf(t, e);
}
function _getPrototypeOf(t) {
	return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
		return t.__proto__ || Object.getPrototypeOf(t);
	}, _getPrototypeOf(t);
}
var ParseError = /*#__PURE__*/ function(_Error) {
	function ParseError(code) {
		var _this;
		_classCallCheck$6(this, ParseError);
		_this = _callSuper(this, ParseError, [code]);
		Object.setPrototypeOf(_this, ParseError.prototype);
		_this.name = _this.constructor.name;
		return _this;
	}
	_inherits(ParseError, _Error);
	return _createClass$6(ParseError);
}(/*#__PURE__*/ _wrapNativeSuper(Error));
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/extension/extractExtension.js
var EXTN_PATTERN = new RegExp("(?:" + createExtensionPattern() + ")$", "i");
function extractExtension(number) {
	var start = number.search(EXTN_PATTERN);
	if (start < 0) return {};
	var numberWithoutExtension = number.slice(0, start);
	var matches = number.match(EXTN_PATTERN);
	var i = 1;
	while (i < matches.length) {
		if (matches[i]) return {
			number: numberWithoutExtension,
			ext: matches[i]
		};
		i++;
	}
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/parseDigits.js
function _createForOfIteratorHelperLoose$4(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$7(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$7(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$7(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$7(r, a) : void 0;
	}
}
function _arrayLikeToArray$7(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
var DIGITS = {
	"0": "0",
	"1": "1",
	"2": "2",
	"3": "3",
	"4": "4",
	"5": "5",
	"6": "6",
	"7": "7",
	"8": "8",
	"9": "9",
	"０": "0",
	"１": "1",
	"２": "2",
	"３": "3",
	"４": "4",
	"５": "5",
	"６": "6",
	"７": "7",
	"８": "8",
	"９": "9",
	"٠": "0",
	"١": "1",
	"٢": "2",
	"٣": "3",
	"٤": "4",
	"٥": "5",
	"٦": "6",
	"٧": "7",
	"٨": "8",
	"٩": "9",
	"۰": "0",
	"۱": "1",
	"۲": "2",
	"۳": "3",
	"۴": "4",
	"۵": "5",
	"۶": "6",
	"۷": "7",
	"۸": "8",
	"۹": "9"
};
function parseDigit(character) {
	return DIGITS[character];
}
/**
* Parses phone number digits from a string.
* Drops all punctuation leaving only digits.
* Also converts wide-ascii and arabic-indic numerals to conventional numerals.
* E.g. in Iraq they don't write `+442323234` but rather `+٤٤٢٣٢٣٢٣٤`.
* @param  {string} string
* @return {string}
* @example
* ```js
* parseDigits('8 (800) 555')
* // Outputs '8800555'.
* ```
*/
function parseDigits(string) {
	var result = "";
	for (var _iterator = _createForOfIteratorHelperLoose$4(string.split("")), _step; !(_step = _iterator()).done;) {
		var character = _step.value;
		var digit = parseDigit(character);
		if (digit) result += digit;
	}
	return result;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/parseIncompletePhoneNumber.js
function _createForOfIteratorHelperLoose$3(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$6(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$6(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$6(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$6(r, a) : void 0;
	}
}
function _arrayLikeToArray$6(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
/**
* Parses phone number characters from a string.
* Drops all punctuation leaving only digits and the leading `+` sign (if any).
* Also converts wide-ascii and arabic-indic numerals to conventional numerals.
* E.g. in Iraq they don't write `+442323234` but rather `+٤٤٢٣٢٣٢٣٤`.
* @param  {string} string
* @return {string}
* @example
* ```js
* // Outputs '8800555'.
* parseIncompletePhoneNumber('8 (800) 555')
* // Outputs '+7800555'.
* parseIncompletePhoneNumber('+7 800 555')
* ```
*/
function parseIncompletePhoneNumber(string) {
	var result = "";
	for (var _iterator = _createForOfIteratorHelperLoose$3(string.split("")), _step; !(_step = _iterator()).done;) {
		var character = _step.value;
		result += parsePhoneNumberCharacter(character, result) || "";
	}
	return result;
}
/**
* Parses next character while parsing phone number digits (including a `+`)
* from text: discards everything except `+` and digits, and `+` is only allowed
* at the start of a phone number.
* For example, is used in `react-phone-number-input` where it uses
* [`input-format`](https://gitlab.com/catamphetamine/input-format).
* @param  {string} character - Yet another character from raw input string.
* @param  {string?} prevParsedCharacters - Previous parsed characters.
* @param  {function?} eventListener - An optional "on event" function.
* @return {string?} The parsed character.
*/
function parsePhoneNumberCharacter(character, prevParsedCharacters, eventListener) {
	if (character === "+") {
		if (prevParsedCharacters) {
			if (typeof eventListener === "function") eventListener("end");
			return;
		}
		return "+";
	}
	return parseDigit(character);
}
var RFC3966_PHONE_DIGIT_ = "([" + VALID_DIGITS + "]|[\\-\\.\\(\\)]?)";
var RFC3966_GLOBAL_NUMBER_DIGITS_ = "^\\+" + RFC3966_PHONE_DIGIT_ + "*[" + VALID_DIGITS + "]" + RFC3966_PHONE_DIGIT_ + "*$";
/**
* Regular expression of valid global-number-digits for the phone-context
* parameter, following the syntax defined in RFC3966.
*/
var RFC3966_GLOBAL_NUMBER_DIGITS_PATTERN_ = new RegExp(RFC3966_GLOBAL_NUMBER_DIGITS_, "g");
var ALPHANUM_ = VALID_DIGITS;
var RFC3966_DOMAINLABEL_ = "[" + ALPHANUM_ + "]+((\\-)*[" + ALPHANUM_ + "])*";
var RFC3966_TOPLABEL_ = "[a-zA-Z]+((\\-)*[" + ALPHANUM_ + "])*";
var RFC3966_DOMAINNAME_ = "^(" + RFC3966_DOMAINLABEL_ + "\\.)*" + RFC3966_TOPLABEL_ + "\\.?$";
/**
* Regular expression of valid domainname for the phone-context parameter,
* following the syntax defined in RFC3966.
*/
var RFC3966_DOMAINNAME_PATTERN_ = new RegExp(RFC3966_DOMAINNAME_, "g");
var RFC3966_PREFIX_ = "tel:";
var RFC3966_PHONE_CONTEXT_ = ";phone-context=";
var RFC3966_ISDN_SUBADDRESS_ = ";isub=";
/**
* Extracts the value of the phone-context parameter of `numberToExtractFrom`,
* following the syntax defined in RFC3966.
*
* @param {string} numberToExtractFrom
* @return {string|null} the extracted string (possibly empty), or `null` if no phone-context parameter is found.
*/
function extractPhoneContext(numberToExtractFrom) {
	var indexOfPhoneContext = numberToExtractFrom.indexOf(RFC3966_PHONE_CONTEXT_);
	if (indexOfPhoneContext < 0) return null;
	var phoneContextStart = indexOfPhoneContext + RFC3966_PHONE_CONTEXT_.length;
	if (phoneContextStart >= numberToExtractFrom.length) return "";
	var phoneContextEnd = numberToExtractFrom.indexOf(";", phoneContextStart);
	if (phoneContextEnd >= 0) return numberToExtractFrom.substring(phoneContextStart, phoneContextEnd);
	else return numberToExtractFrom.substring(phoneContextStart);
}
/**
* Returns whether the value of phoneContext follows the syntax defined in RFC3966.
*
* @param {string|null} phoneContext
* @return {boolean}
*/
function isPhoneContextValid(phoneContext) {
	if (phoneContext === null) return true;
	if (phoneContext.length === 0) return false;
	return RFC3966_GLOBAL_NUMBER_DIGITS_PATTERN_.test(phoneContext) || RFC3966_DOMAINNAME_PATTERN_.test(phoneContext);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/helpers/extractFormattedPhoneNumberFromPossibleRfc3966NumberUri.js
/**
* @param  {string} numberToParse
* @param  {string} nationalNumber
* @return {}
*/
function extractFormattedPhoneNumberFromPossibleRfc3966NumberUri(numberToParse, _ref) {
	var extractFormattedPhoneNumber = _ref.extractFormattedPhoneNumber;
	var phoneContext = extractPhoneContext(numberToParse);
	if (!isPhoneContextValid(phoneContext)) throw new ParseError("NOT_A_NUMBER");
	var phoneNumberString;
	if (phoneContext === null) phoneNumberString = extractFormattedPhoneNumber(numberToParse) || "";
	else {
		phoneNumberString = "";
		if (phoneContext.charAt(0) === "+") phoneNumberString += phoneContext;
		var indexOfRfc3966Prefix = numberToParse.indexOf(RFC3966_PREFIX_);
		var indexOfNationalNumber;
		/* istanbul ignore else */
		if (indexOfRfc3966Prefix >= 0) indexOfNationalNumber = indexOfRfc3966Prefix + RFC3966_PREFIX_.length;
		else indexOfNationalNumber = 0;
		var indexOfPhoneContext = numberToParse.indexOf(RFC3966_PHONE_CONTEXT_);
		phoneNumberString += numberToParse.substring(indexOfNationalNumber, indexOfPhoneContext);
	}
	var indexOfIsdn = phoneNumberString.indexOf(RFC3966_ISDN_SUBADDRESS_);
	if (indexOfIsdn > 0) phoneNumberString = phoneNumberString.substring(0, indexOfIsdn);
	if (phoneNumberString !== "") return phoneNumberString;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/parse.js
var MAX_INPUT_STRING_LENGTH = 250;
var PHONE_NUMBER_START_PATTERN = new RegExp("[" + PLUS_CHARS + VALID_DIGITS + "]");
var AFTER_PHONE_NUMBER_END_PATTERN = new RegExp("[^" + VALID_DIGITS + "#]+$");
var USE_NON_GEOGRAPHIC_COUNTRY_CODE$1 = false;
/**
* Parses a phone number.
*
* parse('123456789', { defaultCountry: 'RU', v2: true }, metadata)
* parse('123456789', { defaultCountry: 'RU' }, metadata)
* parse('123456789', undefined, metadata)
*
* @param  {string} input
* @param  {object} [options]
* @param  {object} metadataJson
* @return {object|PhoneNumber?} If `options.v2: true` flag is passed, it returns a `PhoneNumber?` instance. Otherwise, returns an object of shape `{ phone: '...', country: '...' }` (or just `{}` if no phone number was parsed).
*/
function parse(text, options, metadataJson) {
	options = options || {};
	var metadata = new Metadata(metadataJson);
	if (options.defaultCountry && !metadata.hasCountry(options.defaultCountry)) {
		if (options.v2) throw new ParseError("INVALID_COUNTRY");
		throw new Error("Unknown country: ".concat(options.defaultCountry));
	}
	var _parseInput = parseInput(text, options.v2, options.extract), formattedPhoneNumber = _parseInput.number, ext = _parseInput.ext, error = _parseInput.error;
	if (!formattedPhoneNumber) {
		if (options.v2) {
			if (error === "TOO_SHORT") throw new ParseError("TOO_SHORT");
			throw new ParseError("NOT_A_NUMBER");
		}
		return {};
	}
	var _parsePhoneNumber = parsePhoneNumber$1(formattedPhoneNumber, options.defaultCountry, options.defaultCallingCode, metadata), country = _parsePhoneNumber.country, nationalNumber = _parsePhoneNumber.nationalNumber, countryCallingCode = _parsePhoneNumber.countryCallingCode, countryCallingCodeSource = _parsePhoneNumber.countryCallingCodeSource, carrierCode = _parsePhoneNumber.carrierCode;
	if (!metadata.hasSelectedNumberingPlan()) {
		if (options.v2) throw new ParseError("INVALID_COUNTRY");
		return {};
	}
	if (!nationalNumber || nationalNumber.length < 2) {
		/* istanbul ignore if */
		if (options.v2) throw new ParseError("TOO_SHORT");
		return {};
	}
	if (nationalNumber.length > 17) {
		if (options.v2) throw new ParseError("TOO_LONG");
		return {};
	}
	if (options.v2) {
		var phoneNumber = new PhoneNumber(countryCallingCode, nationalNumber, metadata.metadata);
		if (country) phoneNumber.country = country;
		if (carrierCode) phoneNumber.carrierCode = carrierCode;
		if (ext) phoneNumber.ext = ext;
		phoneNumber.__countryCallingCodeSource = countryCallingCodeSource;
		return phoneNumber;
	}
	var valid = (options.extended ? metadata.hasSelectedNumberingPlan() : country) ? matchesEntirely(nationalNumber, metadata.nationalNumberPattern()) : false;
	if (!options.extended) return valid ? result(country, nationalNumber, ext) : {};
	return {
		country,
		countryCallingCode,
		carrierCode,
		valid,
		possible: valid ? true : options.extended === true && metadata.possibleLengths() && isPossibleNumber(nationalNumber, metadata) ? true : false,
		phone: nationalNumber,
		ext
	};
}
/**
* Extracts a formatted phone number from text.
* Doesn't guarantee that the extracted phone number
* is a valid phone number (for example, doesn't validate its length).
* @param  {string} text
* @param  {boolean} [extract] — If `false`, then will parse the entire `text` as a phone number.
* @param  {boolean} [throwOnError] — By default, it won't throw if the text is too long.
* @return {string}
* @example
* // Returns "(213) 373-4253".
* extractFormattedPhoneNumber("Call (213) 373-4253 for assistance.")
*/
function _extractFormattedPhoneNumber(text, extract, throwOnError) {
	if (!text) return;
	if (text.length > MAX_INPUT_STRING_LENGTH) {
		if (throwOnError) throw new ParseError("TOO_LONG");
		return;
	}
	if (extract === false) return text;
	var startsAt = text.search(PHONE_NUMBER_START_PATTERN);
	if (startsAt < 0) return;
	return text.slice(startsAt).replace(AFTER_PHONE_NUMBER_END_PATTERN, "");
}
/**
* @param  {string} text - Input.
* @param  {boolean} v2 - Legacy API functions don't pass `v2: true` flag.
* @param  {boolean} [extract] - Whether to extract a phone number from `text`, or attempt to parse the entire text as a phone number.
* @return {object} `{ ?number, ?ext }`.
*/
function parseInput(text, v2, extract) {
	var number = extractFormattedPhoneNumberFromPossibleRfc3966NumberUri(text, { extractFormattedPhoneNumber: function extractFormattedPhoneNumber(text) {
		return _extractFormattedPhoneNumber(text, extract, v2);
	} });
	if (!number) return {};
	if (!isViablePhoneNumber(number)) {
		if (isViablePhoneNumberStart(number)) return { error: "TOO_SHORT" };
		return {};
	}
	var withExtensionStripped = extractExtension(number);
	if (withExtensionStripped.ext) return withExtensionStripped;
	return { number };
}
/**
* Creates `parse()` result object.
*/
function result(country, nationalNumber, ext) {
	var result = {
		country,
		phone: nationalNumber
	};
	if (ext) result.ext = ext;
	return result;
}
/**
* Parses a viable phone number.
* @param {string} formattedPhoneNumber — Example: "(213) 373-4253".
* @param {string} [defaultCountry]
* @param {string} [defaultCallingCode]
* @param {Metadata} metadata — Metadata instance with no pre-selected numbering plan. If `country` is returned, its numbering plan will also be selected in `metadata`. Otherwise, if `countryCallingCode` is returned, its numbering plan will also be selected in `metadata`. Otherwise, if neither `country` nor `countryCallingCode` are returned, no numbering plan will be selected in `metadata`.
* @return {object} Returns `{ country: string?, countryCallingCode: string?, nationalNumber: string? }`.
*/
function parsePhoneNumber$1(formattedPhoneNumber, defaultCountry, defaultCallingCode, metadata) {
	var _extractCountryCallin = extractCountryCallingCode(parseIncompletePhoneNumber(formattedPhoneNumber), void 0, defaultCountry, defaultCallingCode, metadata.metadata), countryCallingCodeSource = _extractCountryCallin.countryCallingCodeSource, countryCallingCode = _extractCountryCallin.countryCallingCode, number = _extractCountryCallin.number;
	var country;
	if (countryCallingCode) metadata.selectNumberingPlan(countryCallingCode);
	else if (number && (defaultCountry || defaultCallingCode)) if (defaultCountry) {
		country = defaultCountry;
		metadata.selectNumberingPlan(defaultCountry);
		countryCallingCode = metadata.numberingPlan.callingCode();
	} else {
		metadata.selectNumberingPlan(defaultCallingCode);
		countryCallingCode = defaultCallingCode;
		/* istanbul ignore if */
		if (USE_NON_GEOGRAPHIC_COUNTRY_CODE$1) {
			if (metadata.isNonGeographicCallingCode(countryCallingCode)) country = "001";
		}
	}
	else return {};
	if (!number) return {
		countryCallingCodeSource,
		countryCallingCode
	};
	var _extractNationalNumbe = extractNationalNumber(parseIncompletePhoneNumber(number), void 0, metadata), nationalNumber = _extractNationalNumbe.nationalNumber, carrierCode = _extractNationalNumbe.carrierCode;
	var exactCountry = getCountryByCallingCode(countryCallingCode, {
		nationalNumber,
		metadata
	});
	if (exactCountry) {
		country = exactCountry;
		/* istanbul ignore if */
		if (exactCountry === "001") {} else metadata.selectNumberingPlan(country);
	}
	return {
		country,
		countryCallingCode,
		countryCallingCodeSource,
		nationalNumber,
		carrierCode
	};
}
//#endregion
//#region node_modules/libphonenumber-js/es6/parsePhoneNumberWithError_.js
function _typeof$10(o) {
	"@babel/helpers - typeof";
	return _typeof$10 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$10(o);
}
function ownKeys$3(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$3(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$3(Object(t), !0).forEach(function(r) {
			_defineProperty$3(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$3(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$3(e, r, t) {
	return (r = _toPropertyKey$9(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$9(t) {
	var i = _toPrimitive$9(t, "string");
	return "symbol" == _typeof$10(i) ? i : i + "";
}
function _toPrimitive$9(t, r) {
	if ("object" != _typeof$10(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$10(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function parsePhoneNumberWithError(text, options, metadata) {
	return parse(text, _objectSpread$3(_objectSpread$3({}, options), {}, { v2: true }), metadata);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/normalizeArguments.js
function _typeof$9(o) {
	"@babel/helpers - typeof";
	return _typeof$9 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$9(o);
}
function ownKeys$2(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$2(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$2(Object(t), !0).forEach(function(r) {
			_defineProperty$2(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$2(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$2(e, r, t) {
	return (r = _toPropertyKey$8(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$8(t) {
	var i = _toPrimitive$8(t, "string");
	return "symbol" == _typeof$9(i) ? i : i + "";
}
function _toPrimitive$8(t, r) {
	if ("object" != _typeof$9(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$9(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _slicedToArray$2(r, e) {
	return _arrayWithHoles$2(r) || _iterableToArrayLimit$2(r, e) || _unsupportedIterableToArray$5(r, e) || _nonIterableRest$2();
}
function _nonIterableRest$2() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$5(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$5(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$5(r, a) : void 0;
	}
}
function _arrayLikeToArray$5(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _iterableToArrayLimit$2(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _arrayWithHoles$2(r) {
	if (Array.isArray(r)) return r;
}
function normalizeArguments(args) {
	var _Array$prototype$slic2 = _slicedToArray$2(Array.prototype.slice.call(args), 4), arg_1 = _Array$prototype$slic2[0], arg_2 = _Array$prototype$slic2[1], arg_3 = _Array$prototype$slic2[2], arg_4 = _Array$prototype$slic2[3];
	var text;
	var options;
	var metadata;
	if (typeof arg_1 === "string") text = arg_1;
	else throw new TypeError("A text for parsing must be a string.");
	if (!arg_2 || typeof arg_2 === "string") {
		if (arg_4) {
			options = arg_3;
			metadata = arg_4;
		} else {
			options = void 0;
			metadata = arg_3;
		}
		if (arg_2) options = _objectSpread$2({ defaultCountry: arg_2 }, options);
	} else if (isObject(arg_2)) if (arg_3) {
		options = arg_2;
		metadata = arg_3;
	} else metadata = arg_2;
	else throw new Error("Invalid second argument: ".concat(arg_2));
	return {
		text,
		options,
		metadata
	};
}
//#endregion
//#region node_modules/libphonenumber-js/es6/parsePhoneNumber_.js
function _typeof$8(o) {
	"@babel/helpers - typeof";
	return _typeof$8 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$8(o);
}
function ownKeys$1(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread$1(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$1(Object(t), !0).forEach(function(r) {
			_defineProperty$1(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$1(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty$1(e, r, t) {
	return (r = _toPropertyKey$7(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$7(t) {
	var i = _toPrimitive$7(t, "string");
	return "symbol" == _typeof$8(i) ? i : i + "";
}
function _toPrimitive$7(t, r) {
	if ("object" != _typeof$8(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$8(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function parsePhoneNumber(text, options, metadata) {
	if (options && options.defaultCountry && !isSupportedCountry(options.defaultCountry, metadata)) options = _objectSpread$1(_objectSpread$1({}, options), {}, { defaultCountry: void 0 });
	try {
		return parsePhoneNumberWithError(text, options, metadata);
	} catch (error) {
		/* istanbul ignore else */
		if (error instanceof ParseError) {} else throw error;
	}
}
//#endregion
//#region node_modules/libphonenumber-js/es6/isPossiblePhoneNumber.js
function _typeof$7(o) {
	"@babel/helpers - typeof";
	return _typeof$7 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$7(o);
}
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty(e, r, t) {
	return (r = _toPropertyKey$6(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _toPropertyKey$6(t) {
	var i = _toPrimitive$6(t, "string");
	return "symbol" == _typeof$7(i) ? i : i + "";
}
function _toPrimitive$6(t, r) {
	if ("object" != _typeof$7(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$7(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function isPossiblePhoneNumber$1() {
	var _normalizeArguments = normalizeArguments(arguments), text = _normalizeArguments.text, options = _normalizeArguments.options, metadata = _normalizeArguments.metadata;
	options = _objectSpread(_objectSpread({}, options), {}, { extract: false });
	var phoneNumber = parsePhoneNumber(text, options, metadata);
	return phoneNumber && phoneNumber.isPossible() || false;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouTypeState.js
function _typeof$6(o) {
	"@babel/helpers - typeof";
	return _typeof$6 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$6(o);
}
function _classCallCheck$5(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$5(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$5(o.key), o);
	}
}
function _createClass$5(e, r, t) {
	return r && _defineProperties$5(e.prototype, r), t && _defineProperties$5(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$5(t) {
	var i = _toPrimitive$5(t, "string");
	return "symbol" == _typeof$6(i) ? i : i + "";
}
function _toPrimitive$5(t, r) {
	if ("object" != _typeof$6(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$6(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var AsYouTypeState = /*#__PURE__*/ function() {
	function AsYouTypeState(_ref) {
		var onCountryChange = _ref.onCountryChange, onCallingCodeChange = _ref.onCallingCodeChange;
		_classCallCheck$5(this, AsYouTypeState);
		this.onCountryChange = onCountryChange;
		this.onCallingCodeChange = onCallingCodeChange;
	}
	return _createClass$5(AsYouTypeState, [
		{
			key: "reset",
			value: function reset(_ref2) {
				var country = _ref2.country, callingCode = _ref2.callingCode;
				this.international = false;
				this.missingPlus = false;
				this.IDDPrefix = void 0;
				this.callingCode = void 0;
				this.digits = "";
				this.resetNationalSignificantNumber();
				this.initCountryAndCallingCode(country, callingCode);
			}
		},
		{
			key: "resetNationalSignificantNumber",
			value: function resetNationalSignificantNumber() {
				this.nationalSignificantNumber = this.getNationalDigits();
				this.nationalSignificantNumberIsModified = false;
				this.nationalPrefix = void 0;
				this.carrierCode = void 0;
				this.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix = void 0;
			}
		},
		{
			key: "update",
			value: function update(properties) {
				for (var _i = 0, _Object$keys = Object.keys(properties); _i < _Object$keys.length; _i++) {
					var key = _Object$keys[_i];
					this[key] = properties[key];
				}
			}
		},
		{
			key: "initCountryAndCallingCode",
			value: function initCountryAndCallingCode(country, callingCode) {
				this.setCountry(country);
				this.setCallingCode(callingCode);
			}
		},
		{
			key: "setCountry",
			value: function setCountry(country) {
				this.country = country;
				this.onCountryChange(country);
			}
		},
		{
			key: "setCallingCode",
			value: function setCallingCode(callingCode) {
				this.callingCode = callingCode;
				this.onCallingCodeChange(callingCode, this.country);
			}
		},
		{
			key: "startInternationalNumber",
			value: function startInternationalNumber(country, callingCode) {
				this.international = true;
				this.initCountryAndCallingCode(country, callingCode);
			}
		},
		{
			key: "appendDigits",
			value: function appendDigits(nextDigits) {
				this.digits += nextDigits;
			}
		},
		{
			key: "appendNationalSignificantNumberDigits",
			value: function appendNationalSignificantNumberDigits(nextDigits) {
				this.nationalSignificantNumber += nextDigits;
			}
		},
		{
			key: "getNationalDigits",
			value: function getNationalDigits() {
				if (this.international) return this.digits.slice((this.IDDPrefix ? this.IDDPrefix.length : 0) + (this.callingCode ? this.callingCode.length : 0));
				return this.digits;
			}
		},
		{
			key: "getDigitsWithoutInternationalPrefix",
			value: function getDigitsWithoutInternationalPrefix() {
				if (this.international) {
					if (this.IDDPrefix) return this.digits.slice(this.IDDPrefix.length);
				}
				return this.digits;
			}
		}
	]);
}();
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouTypeFormatter.util.js
function _createForOfIteratorHelperLoose$2(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$4(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$4(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$4(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$4(r, a) : void 0;
	}
}
function _arrayLikeToArray$4(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
var DIGIT_PLACEHOLDER_MATCHER = /* @__PURE__ */ new RegExp("x");
function repeat(string, times) {
	if (times < 1) return "";
	var result = "";
	while (times > 1) {
		if (times & 1) result += string;
		times >>= 1;
		string += string;
	}
	return result + string;
}
function cutAndStripNonPairedParens(string, cutBeforeIndex) {
	if (string[cutBeforeIndex] === ")") cutBeforeIndex++;
	return stripNonPairedParens(string.slice(0, cutBeforeIndex));
}
function stripNonPairedParens(string) {
	var dangling_braces = [];
	var i = 0;
	while (i < string.length) {
		if (string[i] === "(") dangling_braces.push(i);
		else if (string[i] === ")") dangling_braces.pop();
		i++;
	}
	var start = 0;
	var cleared_string = "";
	dangling_braces.push(string.length);
	for (var _i = 0, _dangling_braces = dangling_braces; _i < _dangling_braces.length; _i++) {
		var index = _dangling_braces[_i];
		cleared_string += string.slice(start, index);
		start = index + 1;
	}
	return cleared_string;
}
function populateTemplateWithDigits(template, position, digits) {
	for (var _iterator2 = _createForOfIteratorHelperLoose$2(digits.split("")), _step2; !(_step2 = _iterator2()).done;) {
		var digit = _step2.value;
		if (template.slice(position + 1).search(DIGIT_PLACEHOLDER_MATCHER) < 0) return;
		position = template.search(DIGIT_PLACEHOLDER_MATCHER);
		template = template.replace(DIGIT_PLACEHOLDER_MATCHER, digit);
	}
	return [template, position];
}
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouTypeFormatter.complete.js
function formatCompleteNumber(state, format, _ref) {
	var metadata = _ref.metadata, shouldTryNationalPrefixFormattingRule = _ref.shouldTryNationalPrefixFormattingRule, getSeparatorAfterNationalPrefix = _ref.getSeparatorAfterNationalPrefix;
	if (new RegExp("^(?:".concat(format.pattern(), ")$")).test(state.nationalSignificantNumber)) return formatNationalNumberWithAndWithoutNationalPrefixFormattingRule(state, format, {
		metadata,
		shouldTryNationalPrefixFormattingRule,
		getSeparatorAfterNationalPrefix
	});
}
function canFormatCompleteNumber(nationalSignificantNumber, metadata) {
	return checkNumberLength(nationalSignificantNumber, void 0, metadata) === "IS_POSSIBLE";
}
function formatNationalNumberWithAndWithoutNationalPrefixFormattingRule(state, format, _ref2) {
	var metadata = _ref2.metadata, shouldTryNationalPrefixFormattingRule = _ref2.shouldTryNationalPrefixFormattingRule, getSeparatorAfterNationalPrefix = _ref2.getSeparatorAfterNationalPrefix;
	state.nationalSignificantNumber;
	state.international;
	state.nationalPrefix;
	state.carrierCode;
	if (shouldTryNationalPrefixFormattingRule(format)) {
		var formattedNumber = formatNationalNumber(state, format, {
			useNationalPrefixFormattingRule: true,
			getSeparatorAfterNationalPrefix,
			metadata
		});
		if (formattedNumber) return formattedNumber;
	}
	return formatNationalNumber(state, format, {
		useNationalPrefixFormattingRule: false,
		getSeparatorAfterNationalPrefix,
		metadata
	});
}
function formatNationalNumber(state, format, _ref3) {
	var metadata = _ref3.metadata, useNationalPrefixFormattingRule = _ref3.useNationalPrefixFormattingRule, getSeparatorAfterNationalPrefix = _ref3.getSeparatorAfterNationalPrefix;
	var formattedNationalNumber = formatNationalNumberUsingFormat(state.nationalSignificantNumber, format, {
		carrierCode: state.carrierCode,
		useInternationalFormat: state.international,
		withNationalPrefix: useNationalPrefixFormattingRule,
		metadata
	});
	if (!useNationalPrefixFormattingRule) {
		if (state.nationalPrefix) formattedNationalNumber = state.nationalPrefix + getSeparatorAfterNationalPrefix(format) + formattedNationalNumber;
		else if (state.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix) formattedNationalNumber = state.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix + " " + formattedNationalNumber;
	}
	if (isValidFormattedNationalNumber(formattedNationalNumber, state)) return formattedNationalNumber;
}
function isValidFormattedNationalNumber(formattedNationalNumber, state) {
	return parseDigits(formattedNationalNumber) === state.getNationalDigits();
}
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouTypeFormatter.PatternParser.js
function _typeof$5(o) {
	"@babel/helpers - typeof";
	return _typeof$5 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$5(o);
}
function _classCallCheck$4(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$4(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$4(o.key), o);
	}
}
function _createClass$4(e, r, t) {
	return r && _defineProperties$4(e.prototype, r), t && _defineProperties$4(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$4(t) {
	var i = _toPrimitive$4(t, "string");
	return "symbol" == _typeof$5(i) ? i : i + "";
}
function _toPrimitive$4(t, r) {
	if ("object" != _typeof$5(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$5(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var PatternParser = /*#__PURE__*/ function() {
	function PatternParser() {
		_classCallCheck$4(this, PatternParser);
	}
	return _createClass$4(PatternParser, [
		{
			key: "parse",
			value: function parse(pattern) {
				this.context = [{
					or: true,
					instructions: []
				}];
				this.parsePattern(pattern);
				if (this.context.length !== 1) throw new Error("Non-finalized contexts left when pattern parse ended");
				var _this$context$ = this.context[0], branches = _this$context$.branches, instructions = _this$context$.instructions;
				if (branches) return {
					op: "|",
					args: branches.concat([expandSingleElementArray(instructions)])
				};
				/* istanbul ignore if */
				if (instructions.length === 0) throw new Error("Pattern is required");
				if (instructions.length === 1) return instructions[0];
				return instructions;
			}
		},
		{
			key: "startContext",
			value: function startContext(context) {
				this.context.push(context);
			}
		},
		{
			key: "endContext",
			value: function endContext() {
				this.context.pop();
			}
		},
		{
			key: "getContext",
			value: function getContext() {
				return this.context[this.context.length - 1];
			}
		},
		{
			key: "parsePattern",
			value: function parsePattern(pattern) {
				if (!pattern) throw new Error("Pattern is required");
				var match = pattern.match(OPERATOR);
				if (!match) {
					if (ILLEGAL_CHARACTER_REGEXP.test(pattern)) throw new Error("Illegal characters found in a pattern: ".concat(pattern));
					this.getContext().instructions = this.getContext().instructions.concat(pattern.split(""));
					return;
				}
				var operator = match[1];
				var before = pattern.slice(0, match.index);
				var rightPart = pattern.slice(match.index + operator.length);
				switch (operator) {
					case "(?:":
						if (before) this.parsePattern(before);
						this.startContext({
							or: true,
							instructions: [],
							branches: []
						});
						break;
					case ")":
						if (!this.getContext().or) throw new Error("\")\" operator must be preceded by \"(?:\" operator");
						if (before) this.parsePattern(before);
						if (this.getContext().instructions.length === 0) throw new Error("No instructions found after \"|\" operator in an \"or\" group");
						var branches = this.getContext().branches;
						branches.push(expandSingleElementArray(this.getContext().instructions));
						this.endContext();
						this.getContext().instructions.push({
							op: "|",
							args: branches
						});
						break;
					case "|":
						if (!this.getContext().or) throw new Error("\"|\" operator can only be used inside \"or\" groups");
						if (before) this.parsePattern(before);
						if (!this.getContext().branches)
 /* istanbul ignore else */
						if (this.context.length === 1) this.getContext().branches = [];
						else throw new Error("\"branches\" not found in an \"or\" group context");
						this.getContext().branches.push(expandSingleElementArray(this.getContext().instructions));
						this.getContext().instructions = [];
						break;
					case "[":
						if (before) this.parsePattern(before);
						this.startContext({ oneOfSet: true });
						break;
					case "]":
						if (!this.getContext().oneOfSet) throw new Error("\"]\" operator must be preceded by \"[\" operator");
						this.endContext();
						this.getContext().instructions.push({
							op: "[]",
							args: parseOneOfSet(before)
						});
						break;
					/* istanbul ignore next */
					default: throw new Error("Unknown operator: ".concat(operator));
				}
				if (rightPart) this.parsePattern(rightPart);
			}
		}
	]);
}();
function parseOneOfSet(pattern) {
	var values = [];
	var i = 0;
	while (i < pattern.length) {
		if (pattern[i] === "-") {
			if (i === 0 || i === pattern.length - 1) throw new Error("Couldn't parse a one-of set pattern: ".concat(pattern));
			var prevValue = pattern[i - 1].charCodeAt(0) + 1;
			var nextValue = pattern[i + 1].charCodeAt(0) - 1;
			var value = prevValue;
			while (value <= nextValue) {
				values.push(String.fromCharCode(value));
				value++;
			}
		} else values.push(pattern[i]);
		i++;
	}
	return values;
}
var ILLEGAL_CHARACTER_REGEXP = /[\(\)\[\]\?\:\|]/;
var OPERATOR = /* @__PURE__ */ new RegExp("(\\||\\(\\?\\:|\\)|\\[|\\])");
function expandSingleElementArray(array) {
	if (array.length === 1) return array[0];
	return array;
}
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouTypeFormatter.PatternMatcher.js
function _createForOfIteratorHelperLoose$1(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$3(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$3(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$3(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$3(r, a) : void 0;
	}
}
function _arrayLikeToArray$3(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _typeof$4(o) {
	"@babel/helpers - typeof";
	return _typeof$4 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$4(o);
}
function _classCallCheck$3(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$3(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$3(o.key), o);
	}
}
function _createClass$3(e, r, t) {
	return r && _defineProperties$3(e.prototype, r), t && _defineProperties$3(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$3(t) {
	var i = _toPrimitive$3(t, "string");
	return "symbol" == _typeof$4(i) ? i : i + "";
}
function _toPrimitive$3(t, r) {
	if ("object" != _typeof$4(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$4(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var PatternMatcher = /*#__PURE__*/ function() {
	function PatternMatcher(pattern) {
		_classCallCheck$3(this, PatternMatcher);
		this.matchTree = new PatternParser().parse(pattern);
	}
	return _createClass$3(PatternMatcher, [{
		key: "match",
		value: function match(string) {
			var allowOverflow = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).allowOverflow;
			if (!string) throw new Error("String is required");
			var result = _match(string.split(""), this.matchTree, true);
			if (result && result.match) delete result.matchedChars;
			if (result && result.overflow) {
				if (!allowOverflow) return;
			}
			return result;
		}
	}]);
}();
function _match(characters, tree, last) {
	if (typeof tree === "string") {
		var characterString = characters.join("");
		if (tree.indexOf(characterString) === 0) {
			/* istanbul ignore else */
			if (characters.length === tree.length) return {
				match: true,
				matchedChars: characters
			};
			/* istanbul ignore next */
			return { partialMatch: true };
		}
		if (characterString.indexOf(tree) === 0) {
			if (last) {
				/* istanbul ignore else */
				if (characters.length > tree.length) return { overflow: true };
			}
			return {
				match: true,
				matchedChars: characters.slice(0, tree.length)
			};
		}
		return;
	}
	if (Array.isArray(tree)) {
		var restCharacters = characters.slice();
		var i = 0;
		while (i < tree.length) {
			var subtree = tree[i];
			var result = _match(restCharacters, subtree, last && i === tree.length - 1);
			if (!result) return;
			else if (result.overflow) return result;
			else if (result.match) {
				restCharacters = restCharacters.slice(result.matchedChars.length);
				if (restCharacters.length === 0) if (i === tree.length - 1) return {
					match: true,
					matchedChars: characters
				};
				else return { partialMatch: true };
			} else if (result.partialMatch) return { partialMatch: true };
			else throw new Error("Unsupported match result:\n".concat(JSON.stringify(result, null, 2)));
			i++;
		}
		/* istanbul ignore if */
		if (last) return { overflow: true };
		return {
			match: true,
			matchedChars: characters.slice(0, characters.length - restCharacters.length)
		};
	}
	switch (tree.op) {
		case "|":
			var partialMatch;
			for (var _iterator = _createForOfIteratorHelperLoose$1(tree.args), _step; !(_step = _iterator()).done;) {
				var branch = _step.value;
				var _result = _match(characters, branch, last);
				if (_result) if (_result.overflow) return _result;
				else if (_result.match) return {
					match: true,
					matchedChars: _result.matchedChars
				};
				else if (_result.partialMatch) partialMatch = true;
				else throw new Error("Unsupported match result:\n".concat(JSON.stringify(_result, null, 2)));
			}
			if (partialMatch) return { partialMatch: true };
			return;
		case "[]":
			for (var _iterator2 = _createForOfIteratorHelperLoose$1(tree.args), _step2; !(_step2 = _iterator2()).done;) {
				var _char = _step2.value;
				if (characters[0] === _char) {
					if (characters.length === 1) return {
						match: true,
						matchedChars: characters
					};
					if (last) return { overflow: true };
					return {
						match: true,
						matchedChars: [_char]
					};
				}
			}
			return;
		/* istanbul ignore next */
		default: throw new Error("Unsupported instruction tree: ".concat(tree));
	}
}
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouTypeFormatter.js
function _typeof$3(o) {
	"@babel/helpers - typeof";
	return _typeof$3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$3(o);
}
function _createForOfIteratorHelperLoose(r, e) {
	var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (t) return (t = t.call(r)).next.bind(t);
	if (Array.isArray(r) || (t = _unsupportedIterableToArray$2(r)) || e && r && "number" == typeof r.length) {
		t && (r = t);
		var o = 0;
		return function() {
			return o >= r.length ? { done: !0 } : {
				done: !1,
				value: r[o++]
			};
		};
	}
	throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$2(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$2(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$2(r, a) : void 0;
	}
}
function _arrayLikeToArray$2(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _classCallCheck$2(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$2(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$2(o.key), o);
	}
}
function _createClass$2(e, r, t) {
	return r && _defineProperties$2(e.prototype, r), t && _defineProperties$2(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$2(t) {
	var i = _toPrimitive$2(t, "string");
	return "symbol" == _typeof$3(i) ? i : i + "";
}
function _toPrimitive$2(t, r) {
	if ("object" != _typeof$3(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$3(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var DUMMY_DIGIT = "9";
var LONGEST_DUMMY_PHONE_NUMBER = repeat(DUMMY_DIGIT, 15);
var NATIONAL_PREFIX_SEPARATORS_PATTERN = /[- ]/;
var SUPPORT_LEGACY_FORMATTING_PATTERNS = true;
var CREATE_CHARACTER_CLASS_PATTERN = SUPPORT_LEGACY_FORMATTING_PATTERNS && function() {
	return /\[([^\[\]])*\]/g;
};
var CREATE_STANDALONE_DIGIT_PATTERN = SUPPORT_LEGACY_FORMATTING_PATTERNS && function() {
	return /\d(?=[^,}][^,}])/g;
};
var NON_ALTERING_FORMAT_REG_EXP = new RegExp("[" + VALID_PUNCTUATION + "]*\\$1[" + VALID_PUNCTUATION + "]*(\\$\\d[" + VALID_PUNCTUATION + "]*)*$");
var MIN_LEADING_DIGITS_LENGTH = 3;
var AsYouTypeFormatter = /*#__PURE__*/ function() {
	function AsYouTypeFormatter(_ref) {
		_ref.state;
		var metadata = _ref.metadata;
		_classCallCheck$2(this, AsYouTypeFormatter);
		this.metadata = metadata;
		this.resetFormat();
	}
	return _createClass$2(AsYouTypeFormatter, [
		{
			key: "resetFormat",
			value: function resetFormat() {
				this.chosenFormat = void 0;
				this.template = void 0;
				this.nationalNumberTemplate = void 0;
				this.populatedNationalNumberTemplate = void 0;
				this.populatedNationalNumberTemplatePosition = -1;
			}
		},
		{
			key: "reset",
			value: function reset(numberingPlan, state) {
				this.resetFormat();
				if (numberingPlan) {
					this.isNANP = numberingPlan.callingCode() === "1";
					this.matchingFormats = numberingPlan.formats();
					if (state.nationalSignificantNumber) this.narrowDownMatchingFormats(state);
				} else {
					this.isNANP = void 0;
					this.matchingFormats = [];
				}
			}
		},
		{
			key: "format",
			value: function format(nextDigits, state) {
				var _this = this;
				if (canFormatCompleteNumber(state.nationalSignificantNumber, this.metadata)) for (var _iterator = _createForOfIteratorHelperLoose(this.matchingFormats), _step; !(_step = _iterator()).done;) {
					var _format = _step.value;
					var formattedCompleteNumber = formatCompleteNumber(state, _format, {
						metadata: this.metadata,
						shouldTryNationalPrefixFormattingRule: function shouldTryNationalPrefixFormattingRule(format) {
							return _this.shouldTryNationalPrefixFormattingRule(format, {
								international: state.international,
								nationalPrefix: state.nationalPrefix
							});
						},
						getSeparatorAfterNationalPrefix: function getSeparatorAfterNationalPrefix(format) {
							return _this.getSeparatorAfterNationalPrefix(format);
						}
					});
					if (formattedCompleteNumber) {
						this.resetFormat();
						this.chosenFormat = _format;
						this.setNationalNumberTemplate(formattedCompleteNumber.replace(/\d/g, "x"), state);
						this.populatedNationalNumberTemplate = formattedCompleteNumber;
						this.populatedNationalNumberTemplatePosition = this.template.lastIndexOf("x");
						return formattedCompleteNumber;
					}
				}
				return this.formatNationalNumberWithNextDigits(nextDigits, state);
			}
		},
		{
			key: "formatNationalNumberWithNextDigits",
			value: function formatNationalNumberWithNextDigits(nextDigits, state) {
				var previouslyChosenFormat = this.chosenFormat;
				var newlyChosenFormat = this.chooseFormat(state);
				if (newlyChosenFormat) if (newlyChosenFormat === previouslyChosenFormat) return this.formatNextNationalNumberDigits(nextDigits);
				else return this.formatNextNationalNumberDigits(state.getNationalDigits());
			}
		},
		{
			key: "narrowDownMatchingFormats",
			value: function narrowDownMatchingFormats(_ref2) {
				var _this2 = this;
				var nationalSignificantNumber = _ref2.nationalSignificantNumber, nationalPrefix = _ref2.nationalPrefix, international = _ref2.international;
				var leadingDigits = nationalSignificantNumber;
				var leadingDigitsPatternIndex = leadingDigits.length - MIN_LEADING_DIGITS_LENGTH;
				if (leadingDigitsPatternIndex < 0) leadingDigitsPatternIndex = 0;
				this.matchingFormats = this.matchingFormats.filter(function(format) {
					return _this2.formatSuits(format, international, nationalPrefix) && _this2.formatMatches(format, leadingDigits, leadingDigitsPatternIndex);
				});
				if (this.chosenFormat && this.matchingFormats.indexOf(this.chosenFormat) === -1) this.resetFormat();
			}
		},
		{
			key: "formatSuits",
			value: function formatSuits(format, international, nationalPrefix) {
				if (nationalPrefix && !format.usesNationalPrefix() && !format.nationalPrefixIsOptionalWhenFormattingInNationalFormat()) return false;
				if (!international && !nationalPrefix && format.nationalPrefixIsMandatoryWhenFormattingInNationalFormat()) return false;
				return true;
			}
		},
		{
			key: "formatMatches",
			value: function formatMatches(format, leadingDigits, leadingDigitsPatternIndex) {
				var leadingDigitsPatternsCount = format.leadingDigitsPatterns().length;
				if (leadingDigitsPatternsCount === 0) return true;
				leadingDigitsPatternIndex = Math.min(leadingDigitsPatternIndex, leadingDigitsPatternsCount - 1);
				var leadingDigitsPattern = format.leadingDigitsPatterns()[leadingDigitsPatternIndex];
				if (leadingDigits.length < MIN_LEADING_DIGITS_LENGTH) try {
					return new PatternMatcher(leadingDigitsPattern).match(leadingDigits, { allowOverflow: true }) !== void 0;
				} catch (error) 				/* istanbul ignore next */ {
					console.error(error);
					return true;
				}
				return new RegExp("^(".concat(leadingDigitsPattern, ")")).test(leadingDigits);
			}
		},
		{
			key: "getFormatFormat",
			value: function getFormatFormat(format, international) {
				return international ? format.internationalFormat() : format.format();
			}
		},
		{
			key: "chooseFormat",
			value: function chooseFormat(state) {
				var _this3 = this;
				var _loop = function _loop() {
					var format = _step2.value;
					if (_this3.chosenFormat === format) return 0;
					/* istanbul ignore if */
					if (!NON_ALTERING_FORMAT_REG_EXP.test(_this3.getFormatFormat(format, state.international))) return 1;
					if (!_this3.createTemplateForFormat(format, state)) {
						_this3.matchingFormats = _this3.matchingFormats.filter(function(_) {
							return _ !== format;
						});
						return 1;
					}
					_this3.chosenFormat = format;
					return 0;
				}, _ret;
				/* istanbul ignore next */
				for (var _iterator2 = _createForOfIteratorHelperLoose(this.matchingFormats.slice()), _step2; !(_step2 = _iterator2()).done;) {
					_ret = _loop();
					if (_ret === 0) break;
					if (_ret === 1) continue;
				}
				if (!this.chosenFormat) this.resetFormat();
				return this.chosenFormat;
			}
		},
		{
			key: "createTemplateForFormat",
			value: function createTemplateForFormat(format, state) {
				/* istanbul ignore if */
				if (SUPPORT_LEGACY_FORMATTING_PATTERNS && format.pattern().indexOf("|") >= 0) return;
				var template = this.getTemplateForFormat(format, state);
				if (template) {
					this.setNationalNumberTemplate(template, state);
					return true;
				}
			}
		},
		{
			key: "getSeparatorAfterNationalPrefix",
			value: function getSeparatorAfterNationalPrefix(format) {
				if (this.isNANP) return " ";
				if (format && format.nationalPrefixFormattingRule() && NATIONAL_PREFIX_SEPARATORS_PATTERN.test(format.nationalPrefixFormattingRule())) return " ";
				return "";
			}
		},
		{
			key: "getInternationalPrefixBeforeCountryCallingCode",
			value: function getInternationalPrefixBeforeCountryCallingCode(_ref3, options) {
				var IDDPrefix = _ref3.IDDPrefix, missingPlus = _ref3.missingPlus;
				if (IDDPrefix) return options && options.spacing === false ? IDDPrefix : IDDPrefix + " ";
				if (missingPlus) return "";
				return "+";
			}
		},
		{
			key: "getTemplate",
			value: function getTemplate(state) {
				if (!this.template) return;
				var index = -1;
				var i = 0;
				var internationalPrefix = state.international ? this.getInternationalPrefixBeforeCountryCallingCode(state, { spacing: false }) : "";
				while (i < internationalPrefix.length + state.getDigitsWithoutInternationalPrefix().length) {
					index = this.template.indexOf("x", index + 1);
					i++;
				}
				return cutAndStripNonPairedParens(this.template, index + 1);
			}
		},
		{
			key: "setNationalNumberTemplate",
			value: function setNationalNumberTemplate(template, state) {
				this.nationalNumberTemplate = template;
				this.populatedNationalNumberTemplate = template;
				this.populatedNationalNumberTemplatePosition = -1;
				if (state.international) this.template = this.getInternationalPrefixBeforeCountryCallingCode(state).replace(/[\d\+]/g, "x") + repeat("x", state.callingCode.length) + " " + template;
				else this.template = template;
			}
		},
		{
			key: "getTemplateForFormat",
			value: function getTemplateForFormat(format, _ref4) {
				var nationalSignificantNumber = _ref4.nationalSignificantNumber, international = _ref4.international, nationalPrefix = _ref4.nationalPrefix, prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix = _ref4.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix;
				var pattern = format.pattern();
				/* istanbul ignore else */
				if (SUPPORT_LEGACY_FORMATTING_PATTERNS) pattern = pattern.replace(CREATE_CHARACTER_CLASS_PATTERN(), "\\d").replace(CREATE_STANDALONE_DIGIT_PATTERN(), "\\d");
				var digits = LONGEST_DUMMY_PHONE_NUMBER.match(pattern)[0];
				if (nationalSignificantNumber.length > digits.length) return;
				var strictPattern = new RegExp("^" + pattern + "$");
				var nationalNumberDummyDigits = nationalSignificantNumber.replace(/\d/g, DUMMY_DIGIT);
				if (strictPattern.test(nationalNumberDummyDigits)) digits = nationalNumberDummyDigits;
				var numberFormat = this.getFormatFormat(format, international);
				var nationalPrefixIncludedInTemplate;
				if (this.shouldTryNationalPrefixFormattingRule(format, {
					international,
					nationalPrefix
				})) {
					var numberFormatWithNationalPrefix = numberFormat.replace(FIRST_GROUP_PATTERN, format.nationalPrefixFormattingRule());
					/* istanbul ignore else */
					if (parseDigits(format.nationalPrefixFormattingRule()) === (nationalPrefix || "") + parseDigits("$1")) {
						numberFormat = numberFormatWithNationalPrefix;
						nationalPrefixIncludedInTemplate = true;
						if (nationalPrefix) {
							var i = nationalPrefix.length;
							while (i > 0) {
								numberFormat = numberFormat.replace(/\d/, "x");
								i--;
							}
						}
					}
				}
				var template = digits.replace(new RegExp(pattern), numberFormat).replace(new RegExp(DUMMY_DIGIT, "g"), "x");
				if (!nationalPrefixIncludedInTemplate) {
					if (prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix) template = repeat("x", prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix.length) + " " + template;
					else if (nationalPrefix) template = repeat("x", nationalPrefix.length) + this.getSeparatorAfterNationalPrefix(format) + template;
				}
				if (international) template = applyInternationalSeparatorStyle(template);
				return template;
			}
		},
		{
			key: "formatNextNationalNumberDigits",
			value: function formatNextNationalNumberDigits(digits) {
				var result = populateTemplateWithDigits(this.populatedNationalNumberTemplate, this.populatedNationalNumberTemplatePosition, digits);
				if (!result) {
					this.resetFormat();
					return;
				}
				this.populatedNationalNumberTemplate = result[0];
				this.populatedNationalNumberTemplatePosition = result[1];
				return cutAndStripNonPairedParens(this.populatedNationalNumberTemplate, this.populatedNationalNumberTemplatePosition + 1);
			}
		},
		{
			key: "shouldTryNationalPrefixFormattingRule",
			value: function shouldTryNationalPrefixFormattingRule(format, _ref5) {
				var international = _ref5.international, nationalPrefix = _ref5.nationalPrefix;
				if (format.nationalPrefixFormattingRule()) {
					var usesNationalPrefix = format.usesNationalPrefix();
					if (usesNationalPrefix && nationalPrefix || !usesNationalPrefix && !international) return true;
				}
			}
		}
	]);
}();
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouTypeParser.js
function _typeof$2(o) {
	"@babel/helpers - typeof";
	return _typeof$2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$2(o);
}
function _slicedToArray$1(r, e) {
	return _arrayWithHoles$1(r) || _iterableToArrayLimit$1(r, e) || _unsupportedIterableToArray$1(r, e) || _nonIterableRest$1();
}
function _nonIterableRest$1() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray$1(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$1(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$1(r, a) : void 0;
	}
}
function _arrayLikeToArray$1(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _iterableToArrayLimit$1(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _arrayWithHoles$1(r) {
	if (Array.isArray(r)) return r;
}
function _classCallCheck$1(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$1(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$1(o.key), o);
	}
}
function _createClass$1(e, r, t) {
	return r && _defineProperties$1(e.prototype, r), t && _defineProperties$1(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey$1(t) {
	var i = _toPrimitive$1(t, "string");
	return "symbol" == _typeof$2(i) ? i : i + "";
}
function _toPrimitive$1(t, r) {
	if ("object" != _typeof$2(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$2(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var VALID_FORMATTED_PHONE_NUMBER_DIGITS_PART = "[" + VALID_PUNCTUATION + VALID_DIGITS + "]+";
var VALID_FORMATTED_PHONE_NUMBER_DIGITS_PART_PATTERN = new RegExp("^" + VALID_FORMATTED_PHONE_NUMBER_DIGITS_PART + "$", "i");
var VALID_FORMATTED_PHONE_NUMBER_PART = "(?:[" + PLUS_CHARS + "][" + VALID_PUNCTUATION + VALID_DIGITS + "]*|[" + VALID_PUNCTUATION + VALID_DIGITS + "]+)";
var AFTER_PHONE_NUMBER_DIGITS_END_PATTERN = new RegExp("[^" + VALID_PUNCTUATION + VALID_DIGITS + "]+.*$");
var COMPLEX_NATIONAL_PREFIX = /[^\d\[\]]/;
var AsYouTypeParser = /*#__PURE__*/ function() {
	function AsYouTypeParser(_ref) {
		var defaultCountry = _ref.defaultCountry, defaultCallingCode = _ref.defaultCallingCode, metadata = _ref.metadata, onNationalSignificantNumberChange = _ref.onNationalSignificantNumberChange;
		_classCallCheck$1(this, AsYouTypeParser);
		this.defaultCountry = defaultCountry;
		this.defaultCallingCode = defaultCallingCode;
		this.metadata = metadata;
		this.onNationalSignificantNumberChange = onNationalSignificantNumberChange;
	}
	return _createClass$1(AsYouTypeParser, [
		{
			key: "input",
			value: function input(text, state) {
				var _extractFormattedDigi2 = _slicedToArray$1(extractFormattedDigitsAndPlus(text), 2), formattedDigits = _extractFormattedDigi2[0], hasPlus = _extractFormattedDigi2[1];
				var digits = parseDigits(formattedDigits);
				var justLeadingPlus;
				if (hasPlus) {
					if (!state.digits) {
						state.startInternationalNumber(void 0, void 0);
						if (!digits) justLeadingPlus = true;
					}
				}
				if (digits) this.inputDigits(digits, state);
				return {
					digits,
					justLeadingPlus
				};
			}
		},
		{
			key: "inputDigits",
			value: function inputDigits(nextDigits, state) {
				var digits = state.digits;
				var hasReceivedThreeLeadingDigits = digits.length < 3 && digits.length + nextDigits.length >= 3;
				state.appendDigits(nextDigits);
				if (hasReceivedThreeLeadingDigits) this.extractIddPrefix(state);
				if (this.isWaitingForCountryCallingCode(state)) {
					if (!this.extractCountryCallingCode(state)) return;
				} else state.appendNationalSignificantNumberDigits(nextDigits);
				if (!state.international) {
					if (!this.hasExtractedNationalSignificantNumber) this.extractNationalSignificantNumber(state.getNationalDigits(), function(stateUpdate) {
						return state.update(stateUpdate);
					});
				}
			}
		},
		{
			key: "isWaitingForCountryCallingCode",
			value: function isWaitingForCountryCallingCode(_ref2) {
				var international = _ref2.international, callingCode = _ref2.callingCode;
				return international && !callingCode;
			}
		},
		{
			key: "extractCountryCallingCode",
			value: function extractCountryCallingCode$1(state) {
				var _extractCountryCallin = extractCountryCallingCode("+" + state.getDigitsWithoutInternationalPrefix(), state.country, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata), countryCallingCode = _extractCountryCallin.countryCallingCode, number = _extractCountryCallin.number;
				if (countryCallingCode) {
					state.setCallingCode(countryCallingCode);
					state.update({ nationalSignificantNumber: number });
					return true;
				}
			}
		},
		{
			key: "reset",
			value: function reset(numberingPlan) {
				if (numberingPlan) {
					this.hasSelectedNumberingPlan = true;
					var nationalPrefixForParsing = numberingPlan._nationalPrefixForParsing();
					this.couldPossiblyExtractAnotherNationalSignificantNumber = nationalPrefixForParsing && COMPLEX_NATIONAL_PREFIX.test(nationalPrefixForParsing);
				} else {
					this.hasSelectedNumberingPlan = void 0;
					this.couldPossiblyExtractAnotherNationalSignificantNumber = void 0;
				}
			}
		},
		{
			key: "extractNationalSignificantNumber",
			value: function extractNationalSignificantNumber(nationalDigits, setState) {
				if (!this.hasSelectedNumberingPlan) return;
				var _extractNationalNumbe = extractNationalNumberFromPossiblyIncompleteNumber(nationalDigits, this.metadata), nationalPrefix = _extractNationalNumbe.nationalPrefix, nationalNumber = _extractNationalNumbe.nationalNumber, carrierCode = _extractNationalNumbe.carrierCode;
				if (nationalNumber === nationalDigits) return;
				this.onExtractedNationalNumber(nationalPrefix, carrierCode, nationalNumber, nationalDigits, setState);
				return true;
			}
		},
		{
			key: "extractAnotherNationalSignificantNumber",
			value: function extractAnotherNationalSignificantNumber(nationalDigits, prevNationalSignificantNumber, setState) {
				if (!this.hasExtractedNationalSignificantNumber) return this.extractNationalSignificantNumber(nationalDigits, setState);
				if (!this.couldPossiblyExtractAnotherNationalSignificantNumber) return;
				var _extractNationalNumbe2 = extractNationalNumberFromPossiblyIncompleteNumber(nationalDigits, this.metadata), nationalPrefix = _extractNationalNumbe2.nationalPrefix, nationalNumber = _extractNationalNumbe2.nationalNumber, carrierCode = _extractNationalNumbe2.carrierCode;
				/* istanbul ignore if */
				if (nationalNumber === prevNationalSignificantNumber) return;
				this.onExtractedNationalNumber(nationalPrefix, carrierCode, nationalNumber, nationalDigits, setState);
				return true;
			}
		},
		{
			key: "onExtractedNationalNumber",
			value: function onExtractedNationalNumber(nationalPrefix, carrierCode, nationalSignificantNumber, nationalDigits, setState) {
				var nationalSignificantNumberIsModified = false;
				var prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix;
				var nationalSignificantNumberIndex = nationalDigits.lastIndexOf(nationalSignificantNumber);
				if (nationalSignificantNumberIndex < 0 || nationalSignificantNumberIndex !== nationalDigits.length - nationalSignificantNumber.length) nationalSignificantNumberIsModified = true;
				else {
					var prefixBeforeNationalNumber = nationalDigits.slice(0, nationalSignificantNumberIndex);
					/* istanbul ignore if */
					if (prefixBeforeNationalNumber) {
						if (prefixBeforeNationalNumber !== nationalPrefix) prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix = prefixBeforeNationalNumber;
					}
				}
				setState({
					nationalPrefix,
					carrierCode,
					nationalSignificantNumber,
					nationalSignificantNumberIsModified,
					prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix
				});
				this.hasExtractedNationalSignificantNumber = true;
				this.onNationalSignificantNumberChange();
			}
		},
		{
			key: "reExtractNationalSignificantNumber",
			value: function reExtractNationalSignificantNumber(state) {
				if (this.extractAnotherNationalSignificantNumber(state.getNationalDigits(), state.nationalSignificantNumber, function(stateUpdate) {
					return state.update(stateUpdate);
				})) return true;
				if (this.extractIddPrefix(state)) {
					this.extractCallingCodeAndNationalSignificantNumber(state);
					return true;
				}
				if (this.fixMissingPlus(state)) {
					this.extractCallingCodeAndNationalSignificantNumber(state);
					return true;
				}
			}
		},
		{
			key: "extractIddPrefix",
			value: function extractIddPrefix(state) {
				var international = state.international, IDDPrefix = state.IDDPrefix, digits = state.digits;
				state.nationalSignificantNumber;
				if (international || IDDPrefix) return;
				var numberWithoutIDD = stripIddPrefix(digits, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata);
				if (numberWithoutIDD !== void 0 && numberWithoutIDD !== digits) {
					state.update({ IDDPrefix: digits.slice(0, digits.length - numberWithoutIDD.length) });
					this.startInternationalNumber(state, {
						country: void 0,
						callingCode: void 0
					});
					return true;
				}
			}
		},
		{
			key: "fixMissingPlus",
			value: function fixMissingPlus(state) {
				if (!state.international) {
					var newCallingCode = extractCountryCallingCodeFromInternationalNumberWithoutPlusSign(state.digits, state.country, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata).countryCallingCode;
					if (newCallingCode) {
						state.update({ missingPlus: true });
						this.startInternationalNumber(state, {
							country: state.country,
							callingCode: newCallingCode
						});
						return true;
					}
				}
			}
		},
		{
			key: "startInternationalNumber",
			value: function startInternationalNumber(state, _ref3) {
				var country = _ref3.country, callingCode = _ref3.callingCode;
				state.startInternationalNumber(country, callingCode);
				if (state.nationalSignificantNumber) {
					state.resetNationalSignificantNumber();
					this.onNationalSignificantNumberChange();
					this.hasExtractedNationalSignificantNumber = void 0;
				}
			}
		},
		{
			key: "extractCallingCodeAndNationalSignificantNumber",
			value: function extractCallingCodeAndNationalSignificantNumber(state) {
				if (this.extractCountryCallingCode(state)) this.extractNationalSignificantNumber(state.getNationalDigits(), function(stateUpdate) {
					return state.update(stateUpdate);
				});
			}
		}
	]);
}();
function extractFormattedPhoneNumber(text) {
	var startsAt = text.search(VALID_FORMATTED_PHONE_NUMBER_PART);
	if (startsAt < 0) return;
	text = text.slice(startsAt);
	var hasPlus;
	if (text[0] === "+") {
		hasPlus = true;
		text = text.slice(1);
	}
	text = text.replace(AFTER_PHONE_NUMBER_DIGITS_END_PATTERN, "");
	if (hasPlus) text = "+" + text;
	return text;
}
/**
* Extracts formatted phone number digits (and a `+`) from text (if there're any).
* @param  {string} text
* @return {any[]}
*/
function _extractFormattedDigitsAndPlus(text) {
	var extractedNumber = extractFormattedPhoneNumber(text) || "";
	if (extractedNumber[0] === "+") return [extractedNumber.slice(1), true];
	return [extractedNumber];
}
/**
* Extracts formatted phone number digits (and a `+`) from text (if there're any).
* @param  {string} text
* @return {any[]}
*/
function extractFormattedDigitsAndPlus(text) {
	var _extractFormattedDigi4 = _slicedToArray$1(_extractFormattedDigitsAndPlus(text), 2), formattedDigits = _extractFormattedDigi4[0], hasPlus = _extractFormattedDigi4[1];
	if (!VALID_FORMATTED_PHONE_NUMBER_DIGITS_PART_PATTERN.test(formattedDigits)) formattedDigits = "";
	return [formattedDigits, hasPlus];
}
//#endregion
//#region node_modules/libphonenumber-js/es6/AsYouType.js
function _typeof$1(o) {
	"@babel/helpers - typeof";
	return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$1(o);
}
function _slicedToArray(r, e) {
	return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _nonIterableRest() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
	}
}
function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _iterableToArrayLimit(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _arrayWithHoles(r) {
	if (Array.isArray(r)) return r;
}
function _classCallCheck(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
	}
}
function _createClass(e, r, t) {
	return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _toPropertyKey(t) {
	var i = _toPrimitive(t, "string");
	return "symbol" == _typeof$1(i) ? i : i + "";
}
function _toPrimitive(t, r) {
	if ("object" != _typeof$1(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof$1(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var USE_NON_GEOGRAPHIC_COUNTRY_CODE = false;
var AsYouType$1 = /*#__PURE__*/ function() {
	/**
	* @param {(string|object)?} [optionsOrDefaultCountry] - The default country used for parsing non-international phone numbers. Can also be an `options` object.
	* @param {Object} metadata
	*/
	function AsYouType(optionsOrDefaultCountry, metadata) {
		_classCallCheck(this, AsYouType);
		this.metadata = new Metadata(metadata);
		var _this$getCountryAndCa2 = _slicedToArray(this.getCountryAndCallingCode(optionsOrDefaultCountry), 2), defaultCountry = _this$getCountryAndCa2[0], defaultCallingCode = _this$getCountryAndCa2[1];
		this.defaultCountry = defaultCountry;
		this.defaultCallingCode = defaultCallingCode;
		this.reset();
	}
	return _createClass(AsYouType, [
		{
			key: "getCountryAndCallingCode",
			value: function getCountryAndCallingCode(optionsOrDefaultCountry) {
				var defaultCountry;
				var defaultCallingCode;
				if (optionsOrDefaultCountry) if (isObject(optionsOrDefaultCountry)) {
					defaultCountry = optionsOrDefaultCountry.defaultCountry;
					defaultCallingCode = optionsOrDefaultCountry.defaultCallingCode;
				} else defaultCountry = optionsOrDefaultCountry;
				if (defaultCountry && !this.metadata.hasCountry(defaultCountry)) defaultCountry = void 0;
				if (defaultCallingCode) {
					/* istanbul ignore if */
					if (USE_NON_GEOGRAPHIC_COUNTRY_CODE) {
						if (this.metadata.isNonGeographicCallingCode(defaultCallingCode)) defaultCountry = "001";
					}
				}
				return [defaultCountry, defaultCallingCode];
			}
		},
		{
			key: "input",
			value: function input(text) {
				var _this$parser$input = this.parser.input(text, this.state), digits = _this$parser$input.digits;
				if (_this$parser$input.justLeadingPlus) this.formattedOutput = "+";
				else if (digits) {
					this.determineTheCountryIfNeeded();
					if (this.state.nationalSignificantNumber) this.formatter.narrowDownMatchingFormats(this.state);
					var formattedNationalNumber;
					if (this.metadata.hasSelectedNumberingPlan()) formattedNationalNumber = this.formatter.format(digits, this.state);
					if (formattedNationalNumber === void 0) {
						if (this.parser.reExtractNationalSignificantNumber(this.state)) {
							this.determineTheCountryIfNeeded();
							var nationalDigits = this.state.getNationalDigits();
							if (nationalDigits) formattedNationalNumber = this.formatter.format(nationalDigits, this.state);
						}
					}
					this.formattedOutput = formattedNationalNumber ? this.getFullNumber(formattedNationalNumber) : this.getNonFormattedNumber();
				}
				return this.formattedOutput;
			}
		},
		{
			key: "reset",
			value: function reset() {
				var _this = this;
				this.state = new AsYouTypeState({
					onCountryChange: function onCountryChange(country) {
						_this.country = country;
					},
					onCallingCodeChange: function onCallingCodeChange(callingCode, country) {
						_this.metadata.selectNumberingPlan(country || callingCode);
						_this.formatter.reset(_this.metadata.numberingPlan, _this.state);
						_this.parser.reset(_this.metadata.numberingPlan);
					}
				});
				this.formatter = new AsYouTypeFormatter({
					state: this.state,
					metadata: this.metadata
				});
				this.parser = new AsYouTypeParser({
					defaultCountry: this.defaultCountry,
					defaultCallingCode: this.defaultCallingCode,
					metadata: this.metadata,
					state: this.state,
					onNationalSignificantNumberChange: function onNationalSignificantNumberChange() {
						_this.determineTheCountryIfNeeded();
						_this.formatter.reset(_this.metadata.numberingPlan, _this.state);
					}
				});
				this.state.reset({
					country: this.defaultCountry,
					callingCode: this.defaultCallingCode
				});
				this.formattedOutput = "";
				return this;
			}
		},
		{
			key: "isInternational",
			value: function isInternational() {
				return this.state.international;
			}
		},
		{
			key: "getCallingCode",
			value: function getCallingCode() {
				if (this.isInternational()) return this.state.callingCode;
			}
		},
		{
			key: "getCountryCallingCode",
			value: function getCountryCallingCode() {
				return this.getCallingCode();
			}
		},
		{
			key: "getCountry",
			value: function getCountry() {
				if (this.state.digits) return this._getCountry();
			}
		},
		{
			key: "_getCountry",
			value: function _getCountry() {
				var country = this.state.country;
				/* istanbul ignore if */
				if (USE_NON_GEOGRAPHIC_COUNTRY_CODE) {
					if (country === "001") return;
				}
				return country;
			}
		},
		{
			key: "determineTheCountryIfNeeded",
			value: function determineTheCountryIfNeeded() {
				if (!this.state.country || this.isCountryCallingCodeAmbiguous()) this.determineTheCountry();
			}
		},
		{
			key: "getFullNumber",
			value: function getFullNumber(formattedNationalNumber) {
				var _this2 = this;
				if (this.isInternational()) {
					var prefix = function prefix(text) {
						return _this2.formatter.getInternationalPrefixBeforeCountryCallingCode(_this2.state, { spacing: text ? true : false }) + text;
					};
					var callingCode = this.state.callingCode;
					if (!callingCode) return prefix("".concat(this.state.getDigitsWithoutInternationalPrefix()));
					if (!formattedNationalNumber) return prefix(callingCode);
					return prefix("".concat(callingCode, " ").concat(formattedNationalNumber));
				}
				return formattedNationalNumber;
			}
		},
		{
			key: "getNonFormattedNationalNumberWithPrefix",
			value: function getNonFormattedNationalNumberWithPrefix() {
				var _this$state = this.state, nationalSignificantNumber = _this$state.nationalSignificantNumber, prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix = _this$state.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix, nationalPrefix = _this$state.nationalPrefix;
				var number = nationalSignificantNumber;
				var prefix = prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix || nationalPrefix;
				if (prefix) number = prefix + number;
				return number;
			}
		},
		{
			key: "getNonFormattedNumber",
			value: function getNonFormattedNumber() {
				var nationalSignificantNumberIsModified = this.state.nationalSignificantNumberIsModified;
				return this.getFullNumber(nationalSignificantNumberIsModified ? this.state.getNationalDigits() : this.getNonFormattedNationalNumberWithPrefix());
			}
		},
		{
			key: "getNonFormattedTemplate",
			value: function getNonFormattedTemplate() {
				var number = this.getNonFormattedNumber();
				if (number) return number.replace(/[\+\d]/g, "x");
			}
		},
		{
			key: "isCountryCallingCodeAmbiguous",
			value: function isCountryCallingCodeAmbiguous() {
				var callingCode = this.state.callingCode;
				var countryCodes = this.metadata.getCountryCodesForCallingCode(callingCode);
				return countryCodes && countryCodes.length > 1;
			}
		},
		{
			key: "determineTheCountry",
			value: function determineTheCountry() {
				var country = getCountryByCallingCode(this.isInternational() ? this.state.callingCode : this.defaultCallingCode, {
					nationalNumber: this.state.nationalSignificantNumber,
					metadata: this.metadata
				});
				if (country !== this.state.country) {
					this.state.setCountry(country);
					if (country) this.metadata.selectNumberingPlan(country);
				}
			}
		},
		{
			key: "getNumberValue",
			value: function getNumberValue() {
				var _this$state2 = this.state, digits = _this$state2.digits, callingCode = _this$state2.callingCode, country = _this$state2.country, nationalSignificantNumber = _this$state2.nationalSignificantNumber;
				if (!digits) return;
				if (this.isInternational()) if (callingCode) return "+" + callingCode + nationalSignificantNumber;
				else return "+" + digits;
				else if (country || callingCode) return "+" + (country ? this.metadata.countryCallingCode() : callingCode) + nationalSignificantNumber;
			}
		},
		{
			key: "getNumber",
			value: function getNumber() {
				var _this$state3 = this.state, nationalSignificantNumber = _this$state3.nationalSignificantNumber, carrierCode = _this$state3.carrierCode, callingCode = _this$state3.callingCode;
				if (!nationalSignificantNumber) return;
				var country = this._getCountry();
				if (!country && !callingCode) return;
				if (country) {
					if (country === this.defaultCountry) {
						var exactCountry = getExactCountryForMultiCountryCallingCode(this.metadata.numberingPlan.callingCode(), nationalSignificantNumber, this.metadata);
						if (exactCountry) country = exactCountry;
					}
				}
				var phoneNumber = new PhoneNumber(country || callingCode, nationalSignificantNumber, this.metadata.metadata);
				if (carrierCode) phoneNumber.carrierCode = carrierCode;
				return phoneNumber;
			}
		},
		{
			key: "isPossible",
			value: function isPossible() {
				var phoneNumber = this.getNumber();
				if (!phoneNumber) return false;
				return phoneNumber.isPossible();
			}
		},
		{
			key: "isValid",
			value: function isValid() {
				var phoneNumber = this.getNumber();
				if (!phoneNumber) return false;
				return phoneNumber.isValid();
			}
		},
		{
			key: "validateLength",
			value: function validateLength() {
				var _this$state4 = this.state, digits = _this$state4.digits, nationalSignificantNumber = _this$state4.nationalSignificantNumber;
				if (!digits) return "NOT_A_NUMBER";
				if (!this.metadata.numberingPlan) return "INVALID_COUNTRY";
				if (!nationalSignificantNumber) return "TOO_SHORT";
				var result = checkNumberLength(nationalSignificantNumber, void 0, this.metadata);
				if (result !== "IS_POSSIBLE") return result;
			}
		},
		{
			key: "getNationalNumber",
			value: function getNationalNumber() {
				return this.state.nationalSignificantNumber;
			}
		},
		{
			key: "getChars",
			value: function getChars() {
				return (this.state.international ? "+" : "") + this.state.digits;
			}
		},
		{
			key: "getTemplate",
			value: function getTemplate() {
				return this.formatter.getTemplate(this.state) || this.getNonFormattedTemplate() || "";
			}
		}
	]);
}();
function getExactCountryForMultiCountryCallingCode(callingCode, nationalSignificantNumber, metadata) {
	var ambiguousCountries = metadata.getCountryCodesForCallingCode(callingCode);
	if (ambiguousCountries.length > 1) return getCountryByNationalNumber(nationalSignificantNumber, ambiguousCountries, metadata.metadata);
}
//#endregion
//#region node_modules/libphonenumber-js/es6/getCountries.js
function getCountries$1(metadata) {
	return new Metadata(metadata).getCountries();
}
//#endregion
//#region node_modules/libphonenumber-js/es6/getExampleNumber.js
function getExampleNumber$1(country, examples, metadata) {
	if (examples[country]) return new PhoneNumber(country, examples[country], metadata);
}
//#endregion
//#region node_modules/libphonenumber-js/min/exports/isPossiblePhoneNumber.js
function isPossiblePhoneNumber() {
	return withMetadataArgument(isPossiblePhoneNumber$1, arguments);
}
//#endregion
//#region node_modules/libphonenumber-js/min/exports/AsYouType.js
function AsYouType(country) {
	return AsYouType$1.call(this, country, metadata_min_json_default);
}
AsYouType.prototype = Object.create(AsYouType$1.prototype, {});
AsYouType.prototype.constructor = AsYouType;
//#endregion
//#region node_modules/libphonenumber-js/min/exports/getCountries.js
function getCountries() {
	return withMetadataArgument(getCountries$1, arguments);
}
//#endregion
//#region node_modules/libphonenumber-js/min/exports/getCountryCallingCode.js
function getCountryCallingCode() {
	return withMetadataArgument(getCountryCallingCode$1, arguments);
}
//#endregion
//#region node_modules/libphonenumber-js/min/exports/getExampleNumber.js
function getExampleNumber() {
	return withMetadataArgument(getExampleNumber$1, arguments);
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/phoneNumberUtils.mjs
var i$3 = (e, n) => isPossiblePhoneNumber(String(e), n), m$2 = (e, n) => `+${getCountryCallingCode(n)} ${e}`, p$2 = (e) => `*${e.replaceAll("-", "").slice(-4)}`, a$3 = (e) => new AsYouType(e), u$2 = getCountries().map(((e) => ({
	code: e,
	callCode: getCountryCallingCode(e)
}))), s$2 = (n) => {
	let o = getExampleNumber(n, examples_mobile_json_default)?.formatInternational();
	return o?.substring(o.indexOf(" ") + 1);
}, b$2 = (e) => {
	let n = new AsYouType();
	n.input(e);
	let o = n.getCountry() || "US", t = n.getCallingCode() || "1";
	return {
		countryCode: o,
		phone: e.replace("+" + t, "")
	};
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/toObjectKeys.mjs
var e$3 = (e, c = !0) => e.reduce(((e, o) => ({
	...e,
	[o]: c
})), {}), E$1 = {
	[t$27.id]: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
	[e$24.id]: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
	[t$26.id]: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
	[t$25.id]: "0x5fd84259d66Cd46123540766Be93DFE6D43130D7",
	[o$23.id]: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
	[o$22.id]: "0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582",
	[e$33.id]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
	[e$32.id]: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
	[a$10.id]: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
	[t$33.id]: "0x5425890298aed601595a70ab815c96711a31bc65",
	[t$34.id]: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
	[r$21.id]: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d"
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/generateWalletIdempotencyKey.mjs
async function t$4(t, e) {
	let r = `${t}-auto-${"ethereum" === e ? "eth" : "sol"}`, n = new TextEncoder().encode(r);
	return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", n))).map(((t) => t.toString(16).padStart(2, "0"))).join("");
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/funding/coinbase.mjs
var n$5 = new Set([
	t$27.id,
	e$33.id,
	t$26.id,
	o$23.id,
	t$34.id,
	a$10.id,
	t$22.id
]), c = new Set([
	t$27.id,
	e$33.id,
	o$23.id,
	t$26.id,
	t$34.id,
	a$10.id,
	t$22.id
]), o$2 = {
	buy: "CARD",
	send: "CRYPTO_ACCOUNT"
}, u$1 = {
	USDC: "2b92315d-eab7-5bef-84fa-089a131333f5",
	ETH: "d85dce9b-5b73-5c3c-8978-522ce1d1c1b4",
	BTC: "5b71fc48-3dd3-540c-809b-f8c94d0e68b5",
	SOL: "4f039497-3af8-5bb3-951c-6df9afa9be1c",
	POL: "026bcc1e-9163-591c-a709-34dd18b2e7a1",
	MON: "92aa538f-b005-45cc-a237-71d6466f54d9"
};
t$27.id, e$33.id, t$26.id, o$23.id, t$34.id, a$10.id, t$22.id;
function b$1({ appId: e, input: a, amount: s, blockchain: t, asset: r, experience: d }) {
	let i = new URL("https://pay.coinbase.com/buy/select-asset");
	return i.searchParams.set("appId", a.app_id), i.searchParams.set("sessionToken", a.session_token), i.searchParams.set("endPartnerName", `privy:${e}`), i.searchParams.set("defaultExperience", d), i.searchParams.set("presetCryptoAmount", s.startsWith(".") ? `0${s}` : s), i.searchParams.set("defaultNetwork", t), i.searchParams.set("defaultPaymentMethod", o$2[d]), i.searchParams.set("defaultAsset", u$1[r]), i.searchParams.set("partnerUserId", a.partner_user_id), { url: i };
}
var m$1 = (e, a) => {
	switch (a) {
		case "native-currency": return n$5.has(e);
		case "USDC": return c.has(e);
		default: return console.warn("Unknown asset passed to Coinbase Onramp"), !1;
	}
};
function h$1(e, a) {
	return "USDC" === a ? "USDC" : e === o$23.id ? "POL" : e === t$22.id ? "MON" : "ETH";
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/formatters.mjs
function n$4(e) {
	return e ? `${e.slice(0, 5)}…${e.slice(-4)}` : "";
}
function t$3({ wei: e, precision: n = 3 }) {
	return parseFloat(formatEther(e)).toFixed(n).replace(/0+$/, "").replace(/\.$/, "");
}
function i$2({ amount: r, decimals: n }) {
	return formatUnits(BigInt(r), n);
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/get-wallet.mjs
async function r$4(r, { wallet_id: i }) {
	return await r.fetchPrivyRoute(l$4, { params: { wallet_id: i } });
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/wallet-api/update-wallet.mjs
async function t$2(t, { wallet_id: a }, e, o) {
	let { signature: n } = await o$10(e, {
		version: 1,
		url: t.getCompiledPath(i$17, { params: { wallet_id: a } }),
		method: i$17.method,
		headers: { "privy-app-id": t.app.appId },
		body: o
	});
	return await t.fetchPrivyRoute(i$17, {
		params: { wallet_id: a },
		body: o,
		headers: { "privy-authorization-signature": n }
	});
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/solana/ConnectedStandardSolanaWallet.mjs
function n$3(n, t) {
	if (!Object.prototype.hasOwnProperty.call(n, t)) throw TypeError("attempted to use private field on non-instance");
	return n;
}
var t$1 = 0;
function s$1(n) {
	return "__private_" + t$1++ + "_" + n;
}
var a$2 = /*#__PURE__*/ s$1("_wallet"), e$2 = /*#__PURE__*/ s$1("_account");
var r$3 = class {
	get standardWallet() {
		return n$3(this, a$2)[a$2];
	}
	get address() {
		return n$3(this, e$2)[e$2].address;
	}
	async disconnect() {
		if (!n$3(this, a$2)[a$2].features["standard:disconnect"]?.disconnect) throw Error("Wallet does not support disconnect");
		await n$3(this, a$2)[a$2].features["standard:disconnect"].disconnect();
	}
	async signMessage(...t) {
		if (!n$3(this, a$2)[a$2].features["solana:signMessage"]?.signMessage) throw Error("Wallet does not support signMessage");
		let s = await n$3(this, a$2)[a$2].features["solana:signMessage"].signMessage(...t.map(((t) => ({
			...t,
			account: n$3(this, e$2)[e$2]
		}))));
		return 1 === t.length ? s[0] : [...s];
	}
	async signTransaction(...t) {
		if (!n$3(this, a$2)[a$2].features["solana:signTransaction"]?.signTransaction) throw Error("Wallet does not support signTransaction");
		let s = await n$3(this, a$2)[a$2].features["solana:signTransaction"].signTransaction(...t.map(((t) => ({
			...t,
			account: n$3(this, e$2)[e$2]
		}))));
		return 1 === t.length ? s[0] : [...s];
	}
	async signAndSendTransaction(...t) {
		if (!n$3(this, a$2)[a$2].features["solana:signAndSendTransaction"]?.signAndSendTransaction) throw Error("Wallet does not support signAndSendTransaction");
		let s = await n$3(this, a$2)[a$2].features["solana:signAndSendTransaction"].signAndSendTransaction(...t.map(((t) => ({
			...t,
			account: n$3(this, e$2)[e$2]
		}))));
		return 1 === t.length ? s[0] : [...s];
	}
	async signAndSendAllTransactions(t) {
		if (!n$3(this, a$2)[a$2].features["solana:signAndSendTransaction"]?.signAndSendTransaction) throw Error("Wallet does not support signAndSendTransaction");
		return [...await n$3(this, a$2)[a$2].features["solana:signAndSendTransaction"].signAndSendTransaction(...t.map(((t) => ({
			...t,
			account: n$3(this, e$2)[e$2]
		}))))];
	}
	constructor({ wallet: t, account: s }) {
		Object.defineProperty(this, a$2, {
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, e$2, {
			writable: !0,
			value: void 0
		}), n$3(this, a$2)[a$2] = t, n$3(this, e$2)[e$2] = s;
	}
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/utils/poll.mjs
var r$2 = async ({ operation: r, until: a, delay: e, interval: s, attempts: o, signal: i }) => {
	let n, u;
	e && await e$19(e);
	let l = 0;
	for (; l < o;) {
		if (i?.aborted) return {
			status: "aborted",
			result: n,
			attempts: l,
			error: u
		};
		l++;
		try {
			if (u = void 0, n = await r(), a(n)) return {
				status: "success",
				result: n,
				attempts: l
			};
			l < o && await e$19(s);
		} catch (r) {
			r instanceof Error && (u = r), l < o && await e$19(s);
		}
	}
	return {
		status: "max_attempts",
		result: n,
		attempts: l,
		error: u
	};
};
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/action/depositAddress/resolve-refund-address.mjs
function r$1(t) {
	return t.startsWith("eip155:") ? "ethereum" : t.startsWith("solana:") ? "solana" : t.startsWith("bip122:") ? "bitcoin-segwit" : t.startsWith("tron:") ? "tron" : void 0;
}
async function e$1(e) {
	let { user: i } = await e.privy.user.get();
	if (!i) return {
		ok: !1,
		error: "NOT_AUTHENTICATED"
	};
	let a = function(t, e) {
		let i = r$1(t);
		if (!i) return;
		let a = e.linked_accounts.find(((t) => "wallet" === t.type && t.chain_type === i && "address" in t && t.address));
		return a && "address" in a ? a.address : void 0;
	}(e.caip2, i);
	if (a) return {
		ok: !0,
		address: a
	};
	let s = r$1(e.caip2);
	if (!s) return {
		ok: !1,
		error: "UNSUPPORTED_CHAIN"
	};
	try {
		let r = await e.privy.fetchPrivyRoute(t$38, { body: { chain_type: s } });
		return await e.onWalletCreated?.(), {
			ok: !0,
			address: r.address
		};
	} catch {
		return {
			ok: !1,
			error: "REFUND_WALLET_CREATION_FAILED"
		};
	}
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/action/depositAddress/generate.mjs
async function i$1(i) {
	let { user: s } = await i.privy.user.get();
	if (!s) throw Error("NOT_AUTHENTICATED");
	let t = i.refundAddress;
	if (!t) {
		let r = await e$1({
			privy: i.privy,
			caip2: i.sourceChain,
			onWalletCreated: i.onWalletCreated
		});
		if (!r.ok) throw Error(r.error);
		t = r.address;
	}
	return await i.privy.fetchPrivyRoute(d$7, { body: {
		source_chain: i.sourceChain,
		source_currency: i.sourceCurrency,
		destination_chain: i.destinationChain,
		destination_currency: i.destinationCurrency,
		destination_address: i.destinationAddress,
		refund_address: t,
		...null != i.slippageBps ? { slippage_bps: i.slippageBps } : {}
	} });
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/action/depositAddress/polling.mjs
function s(t, r) {
	return Math.ceil(r / t);
}
function i(t) {
	return "success" === t.status ? t.result ? {
		status: "success",
		order: t.result
	} : { status: "timeout" } : "aborted" === t.status ? {
		status: "aborted",
		error: t.error
	} : {
		status: "timeout",
		error: t.error
	};
}
async function o$1(r) {
	return await r.privy.fetchPrivyRoute(s$14, { params: { order_id: r.orderId } });
}
async function a$1(o) {
	let a = o.pollIntervalMs ?? 2e3, n = o.timeoutMs ?? 18e5, u = o.signal ?? new AbortController().signal;
	return i(await r$2({
		operation: async () => {
			let e = await o.privy.fetchPrivyRoute(o$27, {
				params: { deposit_address_id: o.depositAddressId },
				query: { after: o.quoteCreatedAt }
			});
			if (e.order) return await o.privy.fetchPrivyRoute(s$14, { params: { order_id: e.order.id } });
		},
		until: (t) => void 0 !== t,
		delay: a,
		interval: a,
		attempts: s(a, n),
		signal: u
	}));
}
async function n$2(r) {
	let o = r.pollIntervalMs ?? 2e3, a = r.timeoutMs ?? 18e5, n = r.signal ?? new AbortController().signal;
	return i(await r$2({
		operation: () => r.privy.fetchPrivyRoute(s$14, { params: { order_id: r.orderId } }),
		until: (t) => "executing" !== t.status,
		delay: o,
		interval: o,
		attempts: s(o, a),
		signal: n
	}));
}
//#endregion
//#region node_modules/@privy-io/js-sdk-core/dist/esm/index-jTjLf3Z-.mjs
async function n$1(r) {
	let o = await r.fetchPrivyRoute(p$8, {});
	return {
		currencies: o.currencies,
		chains: o.chains
	};
}
var d$1 = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	generateDepositAddress: i$1,
	getConfig: n$1,
	getDeposit: o$1,
	resolveRefundAddress: e$1,
	waitForCompletion: n$2,
	waitForDeposit: a$1
});
//#endregion
//#region node_modules/tinycolor2/esm/tinycolor.js
function _typeof(obj) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(obj) {
		return typeof obj;
	} : function(obj) {
		return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
	}, _typeof(obj);
}
var trimLeft = /^\s+/;
var trimRight = /\s+$/;
function tinycolor(color, opts) {
	color = color ? color : "";
	opts = opts || {};
	if (color instanceof tinycolor) return color;
	if (!(this instanceof tinycolor)) return new tinycolor(color, opts);
	var rgb = inputToRGB(color);
	this._originalInput = color, this._r = rgb.r, this._g = rgb.g, this._b = rgb.b, this._a = rgb.a, this._roundA = Math.round(100 * this._a) / 100, this._format = opts.format || rgb.format;
	this._gradientType = opts.gradientType;
	if (this._r < 1) this._r = Math.round(this._r);
	if (this._g < 1) this._g = Math.round(this._g);
	if (this._b < 1) this._b = Math.round(this._b);
	this._ok = rgb.ok;
}
tinycolor.prototype = {
	isDark: function isDark() {
		return this.getBrightness() < 128;
	},
	isLight: function isLight() {
		return !this.isDark();
	},
	isValid: function isValid() {
		return this._ok;
	},
	getOriginalInput: function getOriginalInput() {
		return this._originalInput;
	},
	getFormat: function getFormat() {
		return this._format;
	},
	getAlpha: function getAlpha() {
		return this._a;
	},
	getBrightness: function getBrightness() {
		var rgb = this.toRgb();
		return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3;
	},
	getLuminance: function getLuminance() {
		var rgb = this.toRgb();
		var RsRGB = rgb.r / 255, GsRGB = rgb.g / 255, BsRGB = rgb.b / 255, R, G, B;
		if (RsRGB <= .03928) R = RsRGB / 12.92;
		else R = Math.pow((RsRGB + .055) / 1.055, 2.4);
		if (GsRGB <= .03928) G = GsRGB / 12.92;
		else G = Math.pow((GsRGB + .055) / 1.055, 2.4);
		if (BsRGB <= .03928) B = BsRGB / 12.92;
		else B = Math.pow((BsRGB + .055) / 1.055, 2.4);
		return .2126 * R + .7152 * G + .0722 * B;
	},
	setAlpha: function setAlpha(value) {
		this._a = boundAlpha(value);
		this._roundA = Math.round(100 * this._a) / 100;
		return this;
	},
	toHsv: function toHsv() {
		var hsv = rgbToHsv(this._r, this._g, this._b);
		return {
			h: hsv.h * 360,
			s: hsv.s,
			v: hsv.v,
			a: this._a
		};
	},
	toHsvString: function toHsvString() {
		var hsv = rgbToHsv(this._r, this._g, this._b);
		var h = Math.round(hsv.h * 360), s = Math.round(hsv.s * 100), v = Math.round(hsv.v * 100);
		return this._a == 1 ? "hsv(" + h + ", " + s + "%, " + v + "%)" : "hsva(" + h + ", " + s + "%, " + v + "%, " + this._roundA + ")";
	},
	toHsl: function toHsl() {
		var hsl = rgbToHsl(this._r, this._g, this._b);
		return {
			h: hsl.h * 360,
			s: hsl.s,
			l: hsl.l,
			a: this._a
		};
	},
	toHslString: function toHslString() {
		var hsl = rgbToHsl(this._r, this._g, this._b);
		var h = Math.round(hsl.h * 360), s = Math.round(hsl.s * 100), l = Math.round(hsl.l * 100);
		return this._a == 1 ? "hsl(" + h + ", " + s + "%, " + l + "%)" : "hsla(" + h + ", " + s + "%, " + l + "%, " + this._roundA + ")";
	},
	toHex: function toHex(allow3Char) {
		return rgbToHex(this._r, this._g, this._b, allow3Char);
	},
	toHexString: function toHexString(allow3Char) {
		return "#" + this.toHex(allow3Char);
	},
	toHex8: function toHex8(allow4Char) {
		return rgbaToHex(this._r, this._g, this._b, this._a, allow4Char);
	},
	toHex8String: function toHex8String(allow4Char) {
		return "#" + this.toHex8(allow4Char);
	},
	toRgb: function toRgb() {
		return {
			r: Math.round(this._r),
			g: Math.round(this._g),
			b: Math.round(this._b),
			a: this._a
		};
	},
	toRgbString: function toRgbString() {
		return this._a == 1 ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
	},
	toPercentageRgb: function toPercentageRgb() {
		return {
			r: Math.round(bound01(this._r, 255) * 100) + "%",
			g: Math.round(bound01(this._g, 255) * 100) + "%",
			b: Math.round(bound01(this._b, 255) * 100) + "%",
			a: this._a
		};
	},
	toPercentageRgbString: function toPercentageRgbString() {
		return this._a == 1 ? "rgb(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%)" : "rgba(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%, " + this._roundA + ")";
	},
	toName: function toName() {
		if (this._a === 0) return "transparent";
		if (this._a < 1) return false;
		return hexNames[rgbToHex(this._r, this._g, this._b, true)] || false;
	},
	toFilter: function toFilter(secondColor) {
		var hex8String = "#" + rgbaToArgbHex(this._r, this._g, this._b, this._a);
		var secondHex8String = hex8String;
		var gradientType = this._gradientType ? "GradientType = 1, " : "";
		if (secondColor) {
			var s = tinycolor(secondColor);
			secondHex8String = "#" + rgbaToArgbHex(s._r, s._g, s._b, s._a);
		}
		return "progid:DXImageTransform.Microsoft.gradient(" + gradientType + "startColorstr=" + hex8String + ",endColorstr=" + secondHex8String + ")";
	},
	toString: function toString(format) {
		var formatSet = !!format;
		format = format || this._format;
		var formattedString = false;
		var hasAlpha = this._a < 1 && this._a >= 0;
		if (!formatSet && hasAlpha && (format === "hex" || format === "hex6" || format === "hex3" || format === "hex4" || format === "hex8" || format === "name")) {
			if (format === "name" && this._a === 0) return this.toName();
			return this.toRgbString();
		}
		if (format === "rgb") formattedString = this.toRgbString();
		if (format === "prgb") formattedString = this.toPercentageRgbString();
		if (format === "hex" || format === "hex6") formattedString = this.toHexString();
		if (format === "hex3") formattedString = this.toHexString(true);
		if (format === "hex4") formattedString = this.toHex8String(true);
		if (format === "hex8") formattedString = this.toHex8String();
		if (format === "name") formattedString = this.toName();
		if (format === "hsl") formattedString = this.toHslString();
		if (format === "hsv") formattedString = this.toHsvString();
		return formattedString || this.toHexString();
	},
	clone: function clone() {
		return tinycolor(this.toString());
	},
	_applyModification: function _applyModification(fn, args) {
		var color = fn.apply(null, [this].concat([].slice.call(args)));
		this._r = color._r;
		this._g = color._g;
		this._b = color._b;
		this.setAlpha(color._a);
		return this;
	},
	lighten: function lighten() {
		return this._applyModification(_lighten, arguments);
	},
	brighten: function brighten() {
		return this._applyModification(_brighten, arguments);
	},
	darken: function darken() {
		return this._applyModification(_darken, arguments);
	},
	desaturate: function desaturate() {
		return this._applyModification(_desaturate, arguments);
	},
	saturate: function saturate() {
		return this._applyModification(_saturate, arguments);
	},
	greyscale: function greyscale() {
		return this._applyModification(_greyscale, arguments);
	},
	spin: function spin() {
		return this._applyModification(_spin, arguments);
	},
	_applyCombination: function _applyCombination(fn, args) {
		return fn.apply(null, [this].concat([].slice.call(args)));
	},
	analogous: function analogous() {
		return this._applyCombination(_analogous, arguments);
	},
	complement: function complement() {
		return this._applyCombination(_complement, arguments);
	},
	monochromatic: function monochromatic() {
		return this._applyCombination(_monochromatic, arguments);
	},
	splitcomplement: function splitcomplement() {
		return this._applyCombination(_splitcomplement, arguments);
	},
	triad: function triad() {
		return this._applyCombination(polyad, [3]);
	},
	tetrad: function tetrad() {
		return this._applyCombination(polyad, [4]);
	}
};
tinycolor.fromRatio = function(color, opts) {
	if (_typeof(color) == "object") {
		var newColor = {};
		for (var i in color) if (color.hasOwnProperty(i)) if (i === "a") newColor[i] = color[i];
		else newColor[i] = convertToPercentage(color[i]);
		color = newColor;
	}
	return tinycolor(color, opts);
};
function inputToRGB(color) {
	var rgb = {
		r: 0,
		g: 0,
		b: 0
	};
	var a = 1;
	var s = null;
	var v = null;
	var l = null;
	var ok = false;
	var format = false;
	if (typeof color == "string") color = stringInputToObject(color);
	if (_typeof(color) == "object") {
		if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
			rgb = rgbToRgb(color.r, color.g, color.b);
			ok = true;
			format = String(color.r).substr(-1) === "%" ? "prgb" : "rgb";
		} else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
			s = convertToPercentage(color.s);
			v = convertToPercentage(color.v);
			rgb = hsvToRgb(color.h, s, v);
			ok = true;
			format = "hsv";
		} else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
			s = convertToPercentage(color.s);
			l = convertToPercentage(color.l);
			rgb = hslToRgb(color.h, s, l);
			ok = true;
			format = "hsl";
		}
		if (color.hasOwnProperty("a")) a = color.a;
	}
	a = boundAlpha(a);
	return {
		ok,
		format: color.format || format,
		r: Math.min(255, Math.max(rgb.r, 0)),
		g: Math.min(255, Math.max(rgb.g, 0)),
		b: Math.min(255, Math.max(rgb.b, 0)),
		a
	};
}
function rgbToRgb(r, g, b) {
	return {
		r: bound01(r, 255) * 255,
		g: bound01(g, 255) * 255,
		b: bound01(b, 255) * 255
	};
}
function rgbToHsl(r, g, b) {
	r = bound01(r, 255);
	g = bound01(g, 255);
	b = bound01(b, 255);
	var max = Math.max(r, g, b), min = Math.min(r, g, b);
	var h, s, l = (max + min) / 2;
	if (max == min) h = s = 0;
	else {
		var d = max - min;
		s = l > .5 ? d / (2 - max - min) : d / (max + min);
		switch (max) {
			case r:
				h = (g - b) / d + (g < b ? 6 : 0);
				break;
			case g:
				h = (b - r) / d + 2;
				break;
			case b:
				h = (r - g) / d + 4;
				break;
		}
		h /= 6;
	}
	return {
		h,
		s,
		l
	};
}
function hslToRgb(h, s, l) {
	var r, g, b;
	h = bound01(h, 360);
	s = bound01(s, 100);
	l = bound01(l, 100);
	function hue2rgb(p, q, t) {
		if (t < 0) t += 1;
		if (t > 1) t -= 1;
		if (t < 1 / 6) return p + (q - p) * 6 * t;
		if (t < 1 / 2) return q;
		if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
		return p;
	}
	if (s === 0) r = g = b = l;
	else {
		var q = l < .5 ? l * (1 + s) : l + s - l * s;
		var p = 2 * l - q;
		r = hue2rgb(p, q, h + 1 / 3);
		g = hue2rgb(p, q, h);
		b = hue2rgb(p, q, h - 1 / 3);
	}
	return {
		r: r * 255,
		g: g * 255,
		b: b * 255
	};
}
function rgbToHsv(r, g, b) {
	r = bound01(r, 255);
	g = bound01(g, 255);
	b = bound01(b, 255);
	var max = Math.max(r, g, b), min = Math.min(r, g, b);
	var h, s, v = max;
	var d = max - min;
	s = max === 0 ? 0 : d / max;
	if (max == min) h = 0;
	else {
		switch (max) {
			case r:
				h = (g - b) / d + (g < b ? 6 : 0);
				break;
			case g:
				h = (b - r) / d + 2;
				break;
			case b:
				h = (r - g) / d + 4;
				break;
		}
		h /= 6;
	}
	return {
		h,
		s,
		v
	};
}
function hsvToRgb(h, s, v) {
	h = bound01(h, 360) * 6;
	s = bound01(s, 100);
	v = bound01(v, 100);
	var i = Math.floor(h), f = h - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s), mod = i % 6, r = [
		v,
		q,
		p,
		p,
		t,
		v
	][mod], g = [
		t,
		v,
		v,
		q,
		p,
		p
	][mod], b = [
		p,
		p,
		t,
		v,
		v,
		q
	][mod];
	return {
		r: r * 255,
		g: g * 255,
		b: b * 255
	};
}
function rgbToHex(r, g, b, allow3Char) {
	var hex = [
		pad2(Math.round(r).toString(16)),
		pad2(Math.round(g).toString(16)),
		pad2(Math.round(b).toString(16))
	];
	if (allow3Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1)) return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
	return hex.join("");
}
function rgbaToHex(r, g, b, a, allow4Char) {
	var hex = [
		pad2(Math.round(r).toString(16)),
		pad2(Math.round(g).toString(16)),
		pad2(Math.round(b).toString(16)),
		pad2(convertDecimalToHex(a))
	];
	if (allow4Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1) && hex[3].charAt(0) == hex[3].charAt(1)) return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
	return hex.join("");
}
function rgbaToArgbHex(r, g, b, a) {
	return [
		pad2(convertDecimalToHex(a)),
		pad2(Math.round(r).toString(16)),
		pad2(Math.round(g).toString(16)),
		pad2(Math.round(b).toString(16))
	].join("");
}
tinycolor.equals = function(color1, color2) {
	if (!color1 || !color2) return false;
	return tinycolor(color1).toRgbString() == tinycolor(color2).toRgbString();
};
tinycolor.random = function() {
	return tinycolor.fromRatio({
		r: Math.random(),
		g: Math.random(),
		b: Math.random()
	});
};
function _desaturate(color, amount) {
	amount = amount === 0 ? 0 : amount || 10;
	var hsl = tinycolor(color).toHsl();
	hsl.s -= amount / 100;
	hsl.s = clamp01(hsl.s);
	return tinycolor(hsl);
}
function _saturate(color, amount) {
	amount = amount === 0 ? 0 : amount || 10;
	var hsl = tinycolor(color).toHsl();
	hsl.s += amount / 100;
	hsl.s = clamp01(hsl.s);
	return tinycolor(hsl);
}
function _greyscale(color) {
	return tinycolor(color).desaturate(100);
}
function _lighten(color, amount) {
	amount = amount === 0 ? 0 : amount || 10;
	var hsl = tinycolor(color).toHsl();
	hsl.l += amount / 100;
	hsl.l = clamp01(hsl.l);
	return tinycolor(hsl);
}
function _brighten(color, amount) {
	amount = amount === 0 ? 0 : amount || 10;
	var rgb = tinycolor(color).toRgb();
	rgb.r = Math.max(0, Math.min(255, rgb.r - Math.round(255 * -(amount / 100))));
	rgb.g = Math.max(0, Math.min(255, rgb.g - Math.round(255 * -(amount / 100))));
	rgb.b = Math.max(0, Math.min(255, rgb.b - Math.round(255 * -(amount / 100))));
	return tinycolor(rgb);
}
function _darken(color, amount) {
	amount = amount === 0 ? 0 : amount || 10;
	var hsl = tinycolor(color).toHsl();
	hsl.l -= amount / 100;
	hsl.l = clamp01(hsl.l);
	return tinycolor(hsl);
}
function _spin(color, amount) {
	var hsl = tinycolor(color).toHsl();
	var hue = (hsl.h + amount) % 360;
	hsl.h = hue < 0 ? 360 + hue : hue;
	return tinycolor(hsl);
}
function _complement(color) {
	var hsl = tinycolor(color).toHsl();
	hsl.h = (hsl.h + 180) % 360;
	return tinycolor(hsl);
}
function polyad(color, number) {
	if (isNaN(number) || number <= 0) throw new Error("Argument to polyad must be a positive number");
	var hsl = tinycolor(color).toHsl();
	var result = [tinycolor(color)];
	var step = 360 / number;
	for (var i = 1; i < number; i++) result.push(tinycolor({
		h: (hsl.h + i * step) % 360,
		s: hsl.s,
		l: hsl.l
	}));
	return result;
}
function _splitcomplement(color) {
	var hsl = tinycolor(color).toHsl();
	var h = hsl.h;
	return [
		tinycolor(color),
		tinycolor({
			h: (h + 72) % 360,
			s: hsl.s,
			l: hsl.l
		}),
		tinycolor({
			h: (h + 216) % 360,
			s: hsl.s,
			l: hsl.l
		})
	];
}
function _analogous(color, results, slices) {
	results = results || 6;
	slices = slices || 30;
	var hsl = tinycolor(color).toHsl();
	var part = 360 / slices;
	var ret = [tinycolor(color)];
	for (hsl.h = (hsl.h - (part * results >> 1) + 720) % 360; --results;) {
		hsl.h = (hsl.h + part) % 360;
		ret.push(tinycolor(hsl));
	}
	return ret;
}
function _monochromatic(color, results) {
	results = results || 6;
	var hsv = tinycolor(color).toHsv();
	var h = hsv.h, s = hsv.s, v = hsv.v;
	var ret = [];
	var modification = 1 / results;
	while (results--) {
		ret.push(tinycolor({
			h,
			s,
			v
		}));
		v = (v + modification) % 1;
	}
	return ret;
}
tinycolor.mix = function(color1, color2, amount) {
	amount = amount === 0 ? 0 : amount || 50;
	var rgb1 = tinycolor(color1).toRgb();
	var rgb2 = tinycolor(color2).toRgb();
	var p = amount / 100;
	return tinycolor({
		r: (rgb2.r - rgb1.r) * p + rgb1.r,
		g: (rgb2.g - rgb1.g) * p + rgb1.g,
		b: (rgb2.b - rgb1.b) * p + rgb1.b,
		a: (rgb2.a - rgb1.a) * p + rgb1.a
	});
};
tinycolor.readability = function(color1, color2) {
	var c1 = tinycolor(color1);
	var c2 = tinycolor(color2);
	return (Math.max(c1.getLuminance(), c2.getLuminance()) + .05) / (Math.min(c1.getLuminance(), c2.getLuminance()) + .05);
};
tinycolor.isReadable = function(color1, color2, wcag2) {
	var readability = tinycolor.readability(color1, color2);
	var wcag2Parms, out = false;
	wcag2Parms = validateWCAG2Parms(wcag2);
	switch (wcag2Parms.level + wcag2Parms.size) {
		case "AAsmall":
		case "AAAlarge":
			out = readability >= 4.5;
			break;
		case "AAlarge":
			out = readability >= 3;
			break;
		case "AAAsmall":
			out = readability >= 7;
			break;
	}
	return out;
};
tinycolor.mostReadable = function(baseColor, colorList, args) {
	var bestColor = null;
	var bestScore = 0;
	var readability;
	var includeFallbackColors, level, size;
	args = args || {};
	includeFallbackColors = args.includeFallbackColors;
	level = args.level;
	size = args.size;
	for (var i = 0; i < colorList.length; i++) {
		readability = tinycolor.readability(baseColor, colorList[i]);
		if (readability > bestScore) {
			bestScore = readability;
			bestColor = tinycolor(colorList[i]);
		}
	}
	if (tinycolor.isReadable(baseColor, bestColor, {
		level,
		size
	}) || !includeFallbackColors) return bestColor;
	else {
		args.includeFallbackColors = false;
		return tinycolor.mostReadable(baseColor, ["#fff", "#000"], args);
	}
};
var names = tinycolor.names = {
	aliceblue: "f0f8ff",
	antiquewhite: "faebd7",
	aqua: "0ff",
	aquamarine: "7fffd4",
	azure: "f0ffff",
	beige: "f5f5dc",
	bisque: "ffe4c4",
	black: "000",
	blanchedalmond: "ffebcd",
	blue: "00f",
	blueviolet: "8a2be2",
	brown: "a52a2a",
	burlywood: "deb887",
	burntsienna: "ea7e5d",
	cadetblue: "5f9ea0",
	chartreuse: "7fff00",
	chocolate: "d2691e",
	coral: "ff7f50",
	cornflowerblue: "6495ed",
	cornsilk: "fff8dc",
	crimson: "dc143c",
	cyan: "0ff",
	darkblue: "00008b",
	darkcyan: "008b8b",
	darkgoldenrod: "b8860b",
	darkgray: "a9a9a9",
	darkgreen: "006400",
	darkgrey: "a9a9a9",
	darkkhaki: "bdb76b",
	darkmagenta: "8b008b",
	darkolivegreen: "556b2f",
	darkorange: "ff8c00",
	darkorchid: "9932cc",
	darkred: "8b0000",
	darksalmon: "e9967a",
	darkseagreen: "8fbc8f",
	darkslateblue: "483d8b",
	darkslategray: "2f4f4f",
	darkslategrey: "2f4f4f",
	darkturquoise: "00ced1",
	darkviolet: "9400d3",
	deeppink: "ff1493",
	deepskyblue: "00bfff",
	dimgray: "696969",
	dimgrey: "696969",
	dodgerblue: "1e90ff",
	firebrick: "b22222",
	floralwhite: "fffaf0",
	forestgreen: "228b22",
	fuchsia: "f0f",
	gainsboro: "dcdcdc",
	ghostwhite: "f8f8ff",
	gold: "ffd700",
	goldenrod: "daa520",
	gray: "808080",
	green: "008000",
	greenyellow: "adff2f",
	grey: "808080",
	honeydew: "f0fff0",
	hotpink: "ff69b4",
	indianred: "cd5c5c",
	indigo: "4b0082",
	ivory: "fffff0",
	khaki: "f0e68c",
	lavender: "e6e6fa",
	lavenderblush: "fff0f5",
	lawngreen: "7cfc00",
	lemonchiffon: "fffacd",
	lightblue: "add8e6",
	lightcoral: "f08080",
	lightcyan: "e0ffff",
	lightgoldenrodyellow: "fafad2",
	lightgray: "d3d3d3",
	lightgreen: "90ee90",
	lightgrey: "d3d3d3",
	lightpink: "ffb6c1",
	lightsalmon: "ffa07a",
	lightseagreen: "20b2aa",
	lightskyblue: "87cefa",
	lightslategray: "789",
	lightslategrey: "789",
	lightsteelblue: "b0c4de",
	lightyellow: "ffffe0",
	lime: "0f0",
	limegreen: "32cd32",
	linen: "faf0e6",
	magenta: "f0f",
	maroon: "800000",
	mediumaquamarine: "66cdaa",
	mediumblue: "0000cd",
	mediumorchid: "ba55d3",
	mediumpurple: "9370db",
	mediumseagreen: "3cb371",
	mediumslateblue: "7b68ee",
	mediumspringgreen: "00fa9a",
	mediumturquoise: "48d1cc",
	mediumvioletred: "c71585",
	midnightblue: "191970",
	mintcream: "f5fffa",
	mistyrose: "ffe4e1",
	moccasin: "ffe4b5",
	navajowhite: "ffdead",
	navy: "000080",
	oldlace: "fdf5e6",
	olive: "808000",
	olivedrab: "6b8e23",
	orange: "ffa500",
	orangered: "ff4500",
	orchid: "da70d6",
	palegoldenrod: "eee8aa",
	palegreen: "98fb98",
	paleturquoise: "afeeee",
	palevioletred: "db7093",
	papayawhip: "ffefd5",
	peachpuff: "ffdab9",
	peru: "cd853f",
	pink: "ffc0cb",
	plum: "dda0dd",
	powderblue: "b0e0e6",
	purple: "800080",
	rebeccapurple: "663399",
	red: "f00",
	rosybrown: "bc8f8f",
	royalblue: "4169e1",
	saddlebrown: "8b4513",
	salmon: "fa8072",
	sandybrown: "f4a460",
	seagreen: "2e8b57",
	seashell: "fff5ee",
	sienna: "a0522d",
	silver: "c0c0c0",
	skyblue: "87ceeb",
	slateblue: "6a5acd",
	slategray: "708090",
	slategrey: "708090",
	snow: "fffafa",
	springgreen: "00ff7f",
	steelblue: "4682b4",
	tan: "d2b48c",
	teal: "008080",
	thistle: "d8bfd8",
	tomato: "ff6347",
	turquoise: "40e0d0",
	violet: "ee82ee",
	wheat: "f5deb3",
	white: "fff",
	whitesmoke: "f5f5f5",
	yellow: "ff0",
	yellowgreen: "9acd32"
};
var hexNames = tinycolor.hexNames = flip(names);
function flip(o) {
	var flipped = {};
	for (var i in o) if (o.hasOwnProperty(i)) flipped[o[i]] = i;
	return flipped;
}
function boundAlpha(a) {
	a = parseFloat(a);
	if (isNaN(a) || a < 0 || a > 1) a = 1;
	return a;
}
function bound01(n, max) {
	if (isOnePointZero(n)) n = "100%";
	var processPercent = isPercentage(n);
	n = Math.min(max, Math.max(0, parseFloat(n)));
	if (processPercent) n = parseInt(n * max, 10) / 100;
	if (Math.abs(n - max) < 1e-6) return 1;
	return n % max / parseFloat(max);
}
function clamp01(val) {
	return Math.min(1, Math.max(0, val));
}
function parseIntFromHex(val) {
	return parseInt(val, 16);
}
function isOnePointZero(n) {
	return typeof n == "string" && n.indexOf(".") != -1 && parseFloat(n) === 1;
}
function isPercentage(n) {
	return typeof n === "string" && n.indexOf("%") != -1;
}
function pad2(c) {
	return c.length == 1 ? "0" + c : "" + c;
}
function convertToPercentage(n) {
	if (n <= 1) n = n * 100 + "%";
	return n;
}
function convertDecimalToHex(d) {
	return Math.round(parseFloat(d) * 255).toString(16);
}
function convertHexToDecimal(h) {
	return parseIntFromHex(h) / 255;
}
var matchers = function() {
	var CSS_UNIT = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)";
	var PERMISSIVE_MATCH3 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
	var PERMISSIVE_MATCH4 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
	return {
		CSS_UNIT: new RegExp(CSS_UNIT),
		rgb: new RegExp("rgb" + PERMISSIVE_MATCH3),
		rgba: new RegExp("rgba" + PERMISSIVE_MATCH4),
		hsl: new RegExp("hsl" + PERMISSIVE_MATCH3),
		hsla: new RegExp("hsla" + PERMISSIVE_MATCH4),
		hsv: new RegExp("hsv" + PERMISSIVE_MATCH3),
		hsva: new RegExp("hsva" + PERMISSIVE_MATCH4),
		hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
		hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
		hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
		hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
	};
}();
function isValidCSSUnit(color) {
	return !!matchers.CSS_UNIT.exec(color);
}
function stringInputToObject(color) {
	color = color.replace(trimLeft, "").replace(trimRight, "").toLowerCase();
	var named = false;
	if (names[color]) {
		color = names[color];
		named = true;
	} else if (color == "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var match;
	if (match = matchers.rgb.exec(color)) return {
		r: match[1],
		g: match[2],
		b: match[3]
	};
	if (match = matchers.rgba.exec(color)) return {
		r: match[1],
		g: match[2],
		b: match[3],
		a: match[4]
	};
	if (match = matchers.hsl.exec(color)) return {
		h: match[1],
		s: match[2],
		l: match[3]
	};
	if (match = matchers.hsla.exec(color)) return {
		h: match[1],
		s: match[2],
		l: match[3],
		a: match[4]
	};
	if (match = matchers.hsv.exec(color)) return {
		h: match[1],
		s: match[2],
		v: match[3]
	};
	if (match = matchers.hsva.exec(color)) return {
		h: match[1],
		s: match[2],
		v: match[3],
		a: match[4]
	};
	if (match = matchers.hex8.exec(color)) return {
		r: parseIntFromHex(match[1]),
		g: parseIntFromHex(match[2]),
		b: parseIntFromHex(match[3]),
		a: convertHexToDecimal(match[4]),
		format: named ? "name" : "hex8"
	};
	if (match = matchers.hex6.exec(color)) return {
		r: parseIntFromHex(match[1]),
		g: parseIntFromHex(match[2]),
		b: parseIntFromHex(match[3]),
		format: named ? "name" : "hex"
	};
	if (match = matchers.hex4.exec(color)) return {
		r: parseIntFromHex(match[1] + "" + match[1]),
		g: parseIntFromHex(match[2] + "" + match[2]),
		b: parseIntFromHex(match[3] + "" + match[3]),
		a: convertHexToDecimal(match[4] + "" + match[4]),
		format: named ? "name" : "hex8"
	};
	if (match = matchers.hex3.exec(color)) return {
		r: parseIntFromHex(match[1] + "" + match[1]),
		g: parseIntFromHex(match[2] + "" + match[2]),
		b: parseIntFromHex(match[3] + "" + match[3]),
		format: named ? "name" : "hex"
	};
	return false;
}
function validateWCAG2Parms(parms) {
	var level, size;
	parms = parms || {
		level: "AA",
		size: "small"
	};
	level = (parms.level || "AA").toUpperCase();
	size = (parms.size || "small").toLowerCase();
	if (level !== "AA" && level !== "AAA") level = "AA";
	if (size !== "small" && size !== "large") size = "small";
	return {
		level,
		size
	};
}
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/context-CwQoLGKR.mjs
var d = "https://auth.privy.io", u = 2e4, g = 1400, h = 2500, f = 4e3, p = "3.32.2", _ = "privy:token", b = "privy-token", m = "privy:refresh_token", v = "privy-refresh-token", w = "privy:pat", k = "privy:id_token", y = "privy-id-token", F = "privy-session", C = "privy:caid", E = (e) => `privy:guest:${e}`, M = (e) => `privy:cross-app:${e}`, A = "privy:state_code", D = "privy:code_verifier", x = "privy:headless_oauth", B = "privy:oauth_disable_signup", W = (e) => `privy:wallet:${e}`, S = "privy:connections", L = 12e4, O = 3e4, U = "https://api.moonpay.com/v1", P = "https://api.moonpay.com/v1", q = "pk_live_hirbpu0cVcLHrjktC9l7fbc9ctjv0SL", j = "pk_test_fqWjXZMSFwloh7orvJsRfjiUHXJqFzI", z = "deprecated", N = {
	appearance: {
		landingHeader: "Log in or sign up",
		theme: "light",
		walletList: [
			"detected_ethereum_wallets",
			"detected_solana_wallets",
			"metamask",
			"coinbase_wallet",
			"rainbow",
			"base_account",
			"wallet_connect",
			"phantom"
		]
	},
	walletConnectCloudProjectId: "34357d3c125c2bcf2ce2bc3309d98715",
	_render: { standalone: !1 },
	fundingMethodConfig: { moonpay: { useSandbox: !1 } }
};
var R = new Set([
	"coinbase_wallet",
	"base_account",
	"cryptocom",
	"metamask",
	"okx_wallet",
	"phantom",
	"rainbow",
	"uniswap",
	"zerion",
	"universal_profile",
	"bybit_wallet",
	"ronin_wallet",
	"haha_wallet",
	"wallet_connect",
	"wallet_connect_qr",
	"wallet_connect_qr_solana",
	"detected_solana_wallets",
	"detected_ethereum_wallets",
	"rabby_wallet",
	"safe",
	"solflare",
	"backpack",
	"jupiter",
	"binance",
	"binanceus",
	"bitget_wallet",
	"kraken_wallet"
]), T = (e) => R.has(e), $ = (e, t, a) => a.indexOf(e) === t;
var Y = ({ input: e, overrides: t }) => t ? t.primary.concat(t.overflow ?? []).filter(T).filter($) : e ? e.filter(T).filter($) : N.appearance.walletList;
var G = /paymaster\.biconomy\.io\/api/i, J = {
	mode: "SPONSORED",
	calculateGasLimits: !0,
	expiryDuration: 300,
	sponsorshipInfo: {
		webhookData: {},
		smartAccountInfo: {
			name: "BICONOMY",
			version: "2.0.0"
		}
	}
};
var V = (e, t) => e && G.test(e) ? J : t && t.policy_id ? { policyId: t.policy_id } : void 0;
function K(e, t) {
	let a = Math.max(0, Math.min(1, e.toHsl().l + t));
	return tinycolor({
		...e.toHsl(),
		l: a
	});
}
function X(e, t) {
	let a = e.getLuminance(), n = t.getLuminance();
	return (Math.max(a, n) + .05) / (Math.min(a, n) + .05);
}
function Z(e, t) {
	if (!e) {
		let e = t ? ee : te;
		return {
			accent: tinycolor(e.background.interactive),
			accentLight: tinycolor(e.background.interactive),
			accentHover: tinycolor(e.background["interactive-hover"]),
			accentDark: tinycolor(e.background["interactive-clicked"]),
			accentDarkest: tinycolor(e.background["interactive-disabled"])
		};
	}
	let a = tinycolor(e);
	return {
		accent: a,
		accentLight: K(a, .15),
		accentHover: K(a, .3),
		accentDark: K(a, -.06),
		accentDarkest: K(a, -.6)
	};
}
function Q({ backgroundTheme: e, accentHex: t }) {
	let a, n;
	"light" === e ? a = !1 : "dark" === e ? a = !0 : (a = .5 >= tinycolor(e).getLuminance(), n = tinycolor(e).toHslString());
	let o = a ? "dark" : "light", r = a ? ee : te, { accent: l, accentLight: i, accentHover: s, accentDark: d, accentDarkest: u } = Z(t, a), h = tinycolor(function(e) {
		let t = tinycolor(te.text.default), a = tinycolor(ee.text.default), n = X(e, t), o = X(e, a), r = e.toHsl();
		return r.h >= 220 && r.h <= 300 && o >= 3 ? ee.text.default : n > o ? te.text.default : ee.text.default;
	}(l)), f = X(l, tinycolor(r.background.default)) >= 3;
	return {
		colorScheme: o,
		background: n || r.background.default,
		background2: r.background.elevated,
		background3: r.background.interactive,
		foreground: r.text.default,
		foreground2: r.text.muted,
		foreground3: r.text.placeholder,
		foreground4: r.border.default,
		accent: l.toHslString(),
		accentLight: i.toHslString(),
		accentHover: s.toHslString(),
		accentDark: d.toHslString(),
		accentDarkest: u.toHslString(),
		foregroundAccent: h.toHslString(),
		success: r.background.success,
		successDark: r.text.success,
		successLight: r.background.success,
		error: r.text.error,
		errorLight: r.background.error,
		warn: r.background.warning,
		warnLight: r.background.warning,
		warningDark: r.text.warning,
		errorDark: r.text.error,
		successBg: r.background.success,
		errorBg: r.background.error,
		errorBgHover: r.background["error-hover"],
		warnBg: r.background.warning,
		infoBg: r.background.info,
		infoBgHover: r.background["info-hover"],
		borderDefault: r.border.default,
		borderHover: r.border["default-hover"],
		borderFocus: r.border.focused,
		borderError: r.border.error,
		borderSuccess: r.border.success,
		borderWarning: r.border.warning,
		borderInfo: r.border.info,
		borderInteractive: r.border.interactive,
		borderInteractiveHover: r.border["interactive-hover"],
		backgroundHover: r.background["default-hover"],
		backgroundClicked: r.background["default-clicked"],
		backgroundDisabled: r.background["default-disabled"],
		backgroundInteractive: r.background.interactive,
		backgroundInteractiveHover: r.background["interactive-hover"],
		backgroundInteractiveClicked: r.background["interactive-clicked"],
		backgroundInteractiveDisabled: r.background["interactive-disabled"],
		foregroundHover: r.text.default,
		foregroundClicked: r.text.default,
		foregroundDisabled: r.text["default-disabled"],
		foregroundInteractive: r.text.interactive,
		foregroundInteractiveHover: r.text["interactive-hover"],
		accentHasGoodContrast: f ? "1" : "0",
		linkNavigationColor: f ? l.toHslString() : r.text.default,
		linkNavigationDecoration: f ? "none" : "underline",
		iconDefault: r.icon.default,
		iconMuted: r.icon.muted,
		iconSubtle: r.icon.subtle,
		iconInverse: r.icon.inverse,
		iconSuccess: r.icon.success,
		iconWarning: r.icon.warning,
		iconError: r.icon.error,
		iconInteractive: r.icon.interactive,
		iconDefaultHover: r.icon["default-hover"],
		iconMutedHover: r.icon["muted-hover"],
		iconSubtleHover: r.icon["subtle-hover"],
		iconDefaultClicked: r.icon["default-clicked"],
		iconMutedClicked: r.icon["muted-clicked"],
		iconSubtleClicked: r.icon["subtle-clicked"],
		iconDefaultDisabled: r.icon["default-disabled"],
		iconMutedDisabled: r.icon["muted-disabled"],
		iconSubtleDisabled: r.icon["subtle-disabled"],
		iconErrorHover: r.icon["error-hover"],
		iconInteractiveHover: r.icon["interactive-hover"],
		iconErrorClicked: r.icon["error-clicked"],
		iconInteractiveClicked: r.icon["interactive-clicked"],
		iconMutedDisabledAlt: r.icon["muted-disabled"],
		iconSubtleDisabledAlt: r.icon["subtle-disabled"]
	};
}
var ee = {
	background: {
		default: "#020713",
		elevated: "#1A2230",
		"default-hover": "#101724",
		"default-clicked": "#1A2230",
		"default-disabled": "#020713",
		success: "#0E3E2D",
		warning: "#373827",
		error: "#2E0C18",
		interactive: "#8B86FF",
		"error-hover": "#441821",
		"interactive-hover": "#7B73E5",
		"interactive-clicked": "#6560CC",
		"interactive-disabled": "#141824",
		info: "#1F2937",
		"info-hover": "#141824"
	},
	icon: {
		default: "#F8F8F8",
		muted: "#9BA2AE",
		subtle: "#7B8491",
		inverse: "#020713",
		success: "#88E3B5",
		warning: "#FDF27B",
		error: "#EF4444",
		interactive: "#88B6FF",
		"default-hover": "#F8F8F8",
		"muted-hover": "#AEB3BD",
		"subtle-hover": "#8B939E",
		"default-clicked": "#F8F8F8",
		"muted-clicked": "#9097A5",
		"subtle-clicked": "#78818E",
		"default-disabled": "#404452",
		"muted-disabled": "#404452",
		"subtle-disabled": "#404452",
		"error-hover": "#F05555",
		"interactive-hover": "#7B73E5",
		"error-clicked": "#EF4444",
		"interactive-clicked": "#6560CC"
	},
	text: {
		default: "#F8F8F8",
		muted: "#9BA2AE",
		placeholder: "#7B8491",
		success: "#ACEECB",
		warning: "#FEF9A0",
		error: "#FCA5A5",
		interactive: "#A29EFF",
		"default-disabled": "#404452",
		"interactive-hover": "#8C88E5"
	},
	border: {
		default: "#1F2937",
		interactive: "#88B0FF",
		focused: "#F8F8FC",
		info: "#5B83D3",
		success: "#317056",
		warning: "#FBBF24",
		error: "#F87171",
		"default-hover": "#34304A",
		"interactive-hover": "#88B0FF"
	}
}, te = {
	background: {
		default: "#FFFFFF",
		elevated: "#F1F2F9",
		"default-hover": "#F8F9FC",
		"default-clicked": "#F1F2F9",
		"default-disabled": "#FFFFFF",
		success: "#DCFCE7",
		warning: "#FEF3C7",
		error: "#FEE2E2",
		interactive: "#5B4FFF",
		"error-hover": "#FECACA",
		"interactive-hover": "#4F46E5",
		"interactive-clicked": "#4338CA",
		"interactive-disabled": "#F1F2F9",
		info: "#E0E7FF",
		"info-hover": "#EEF2FF"
	},
	icon: {
		default: "#110F2A",
		muted: "#64668B",
		subtle: "#9498B8",
		inverse: "#FFFFFF",
		success: "#33B287",
		warning: "#F59E0B",
		error: "#EF4444",
		interactive: "#564FFF",
		"default-hover": "#1D1B35",
		"muted-hover": "#64668B",
		"subtle-hover": "#888AAE",
		"default-clicked": "#060C23",
		"muted-clicked": "#64668B",
		"subtle-clicked": "#788804",
		"default-disabled": "#CBCDE1",
		"muted-disabled": "#CBCDE1",
		"subtle-disabled": "#CBCDE1",
		"error-hover": "#F06060",
		"interactive-hover": "#4F46E5",
		"error-clicked": "#DC3838",
		"interactive-clicked": "#2BA482"
	},
	text: {
		default: "#040217",
		muted: "#64668B",
		placeholder: "#9498B8",
		success: "#135638",
		warning: "#906218",
		error: "#991B1B",
		interactive: "#5B4FFF",
		"default-disabled": "#CBCDE1",
		"interactive-hover": "#5B4FFF"
	},
	border: {
		default: "#E2E3F0",
		interactive: "#5B4FFF",
		focused: "#949DF9",
		info: "#F1F2F9",
		success: "#87D7B7",
		warning: "#FACD63",
		error: "#F69393",
		"default-hover": "#E2E3F0",
		"interactive-hover": "#5B4FFF"
	}
};
function ae(e, t, a, n, o) {
	let r, c, d, u, g, h, f, p, _, b, m, v, w, k, y, F, C, E, M = a ? console.warn : () => {}, A = [];
	if (t?.loginMethods) for (let e of (r = t.loginMethods.includes("email"), c = t.loginMethods.includes("sms"), u = t.loginMethods.includes("wallet"), g = t.loginMethods.includes("google"), h = t.loginMethods.includes("twitter"), f = t.loginMethods.includes("discord"), m = t.loginMethods.includes("spotify"), v = t.loginMethods.includes("instagram"), p = t.loginMethods.includes("tiktok"), _ = t.loginMethods.includes("line"), b = t.loginMethods.includes("twitch"), k = t.loginMethods.includes("github"), w = t.loginMethods.includes("linkedin"), y = t.loginMethods.includes("apple"), F = t.loginMethods.includes("farcaster"), C = t.loginMethods.includes("telegram"), d = t.loginMethods.includes("passkey"), t.loginMethods)) "string" == typeof e && e.startsWith("privy:") && A.push(e);
	else r = e.email_auth, c = e.sms_auth, u = e.wallet_auth || e.solana_wallet_auth, g = e.google_oauth, h = e.twitter_oauth, f = e.discord_oauth, k = e.github_oauth, m = e.spotify_oauth, v = e.instagram_oauth, p = e.tiktok_oauth, _ = e.line_oauth, b = e.twitch_oauth, w = e.linkedin_oauth, y = e.apple_oauth, F = e.farcaster_auth, C = e.telegram_auth, d = e.passkey_auth, E = e.custom_jwt_auth;
	e.passkey_auth && (d = !0), "undefined" != typeof window && "function" != typeof window.PublicKeyCredential && (d = !1);
	let D = [r, c].filter(Boolean), x = [
		g,
		h,
		f,
		k,
		m,
		v,
		p,
		_,
		b,
		w,
		y,
		F,
		C
	].filter(Boolean), B = [u].filter(Boolean), W = t?.loginMethods?.includes("passkey") ?? !1, S = e.passkeys_for_signup_enabled ?? !1, L = [d && (S || W)].filter(Boolean), I = [E].filter(Boolean);
	if (D.length + x.length + B.length + L.length + I.length + A.length === 0) throw Error("You must enable at least one login method");
	let H = void 0 !== t?.appearance?.showWalletLoginFirst ? t?.appearance?.showWalletLoginFirst : e.show_wallet_login_first;
	H && 0 === B.length ? (M("You should only enable `showWalletLoginFirst` when `wallet` logins are also enabled. `showWalletLoginFirst` has been set to false"), H = !1) : H || x.length + D.length !== 0 || (M("You should only disable `showWalletLoginFirst` when `email`, `sms`, or social logins are also enabled. `showWalletLoginFirst` has been set to true"), H = !0);
	let O = t?.externalWallets?.walletConnect?.enabled ?? !0;
	t?.loginMethods && t.loginMethodsAndOrder && M("You should only configure one of `loginMethods` or `loginMethodsAndOrder`");
	let U = Y({
		input: t?.appearance?.walletList,
		overrides: t?.loginMethodsAndOrder
	});
	if ((U.includes("wallet_connect_qr") || U.includes("wallet_connect")) && U.includes("wallet_connect_qr_solana")) throw Error("wallet_connect_qr and wallet_connect_qr_solana cannot both be present in walletList due to WalletConnect session conflicts.");
	let P = (({ input: e }) => {
		if (!e || !e.primary[0]) return;
		let t = [e.primary[0]], a = [];
		for (let a of (e.primary.length > 4 && console.warn("You should not specify greater than 4 login methods in `loginMethodsAndOrder.primary`"), e.primary.slice(1))) t.includes(a) ? console.warn(`Duplicated login method: ${a}`) : t.push(a);
		for (let n of e.overflow ?? []) t.includes(n) || a.includes(n) ? console.warn(`Duplicated login method: ${n}`) : a.push(n);
		return {
			primary: t,
			overflow: a
		};
	})({ input: t?.loginMethodsAndOrder }), q = t?.intl?.defaultCountry ?? "US", { chains: j, defaultChain: z } = function({ supportedChains: e, defaultChainFromConfig: t }) {
		let a;
		if (e) {
			if (0 === e.length) throw Error("`supportedChains` must contain at least one chain");
			a = t$23(e);
		} else a = [...H$1];
		let n = e ? a[0] : t$27, o = t ?? n;
		if (!a.find(((e) => e.id === o.id))) throw Error("`defaultChain` must be included in `supportedChains`");
		return {
			chains: a,
			defaultChain: o
		};
	}({
		supportedChains: t?.supportedChains,
		defaultChainFromConfig: t?.defaultChain
	}), R = !!t?.defaultChain, T = t?.customAuth?.getCustomAccessToken && !1 !== t?.customAuth?.enabled, $ = T ? "all-users" : e.embedded_wallet_config.ethereum.create_on_login, G = e.embedded_wallet_config.solana.create_on_login;
	e.solana_wallet_auth && !t?.externalWallets?.solana?.connectors && console.warn("App configuration has Solana wallet login enabled, but no Solana wallet connectors have been passed to Privy. Make sure to pass Solana connectors to the `config.externalWallets.solana.connectors` field of the `PrivyProvider`");
	let J = e.telegram_auth_config ? {
		botId: e.telegram_auth_config.bot_id,
		botName: e.telegram_auth_config.bot_name,
		linkEnabled: e.telegram_auth_config.link_enabled,
		seamlessAuthEnabled: e.telegram_auth_config.seamless_auth_enabled
	} : void 0, K = e.funding_config ? {
		methods: e.funding_config.methods,
		options: e.funding_config.options,
		defaultRecommendedAmount: e.funding_config.default_recommended_amount,
		defaultRecommendedCurrency: e.funding_config.default_recommended_currency,
		promptFundingOnWalletCreation: e.funding_config.prompt_funding_on_wallet_creation,
		crossChainBridgingEnabled: e.funding_config.cross_chain_bridging_enabled
	} : void 0, X = e.smart_wallet_config;
	return {
		id: e.id,
		appClientId: o,
		name: e.name,
		scriptNonce: t?.scriptNonce,
		allowlistConfig: {
			errorTitle: e.allowlist_config.error_title,
			errorDetail: e.allowlist_config.error_detail,
			errorCtaText: e.allowlist_config.cta_text,
			errorCtaLink: e.allowlist_config.cta_link
		},
		legacyWalletUiConfig: e.legacy_wallet_ui_config,
		appearance: {
			logo: t?.appearance?.logo ?? e.logo_url ?? void 0,
			emailDomain: t?.appearance?.emailDomain,
			landingHeader: t?.appearance?.landingHeader ?? N.appearance.landingHeader,
			loginMessage: "string" == typeof t?.appearance?.loginMessage ? t?.appearance?.loginMessage.slice(0, 100) : t?.appearance?.loginMessage,
			footerLogo: t?.appearance?.footerLogo,
			palette: Q({
				backgroundTheme: t?.appearance?.theme ?? N.appearance.theme,
				accentHex: t?.appearance?.accentColor ?? e.accent_color
			}),
			loginGroupPriority: H ? "web3-first" : "web2-first",
			hideDirectWeb2Inputs: !!t?.appearance?.hideDirectWeb2Inputs,
			walletList: U,
			walletChainType: t?.appearance?.walletChainType ?? (({ evmWalletAuth: e, solanaWalletAuth: t }) => e && t ? "ethereum-and-solana" : e ? "ethereum-only" : t ? "solana-only" : "ethereum-only")({
				evmWalletAuth: e.wallet_auth ?? !1,
				solanaWalletAuth: e.solana_wallet_auth ?? !1
			})
		},
		loginMethods: {
			wallet: u,
			email: r,
			sms: c,
			passkey: d,
			google: g,
			twitter: h,
			discord: f,
			github: k,
			spotify: m,
			instagram: v,
			tiktok: p,
			line: _,
			twitch: b,
			linkedin: w,
			apple: y,
			farcaster: F,
			telegram: C
		},
		globalDisablePasskeys: t?.globalDisablePasskeys ?? !1,
		customOAuthProviders: (e.custom_oauth_providers ?? []).filter(((e) => !1 !== e.enabled)),
		crossAppProviders: A,
		disablePlusEmails: e.disable_plus_emails,
		loginMethodsAndOrder: P,
		legal: {
			termsAndConditionsUrl: t?.legal?.termsAndConditionsUrl ?? e.terms_and_conditions_url,
			privacyPolicyUrl: t?.legal?.privacyPolicyUrl ?? e.privacy_policy_url,
			requireUsersAcceptTerms: e.require_users_accept_terms ?? !1
		},
		walletConnectCloudProjectId: t?.walletConnectCloudProjectId ?? e.wallet_connect_cloud_project_id ?? N.walletConnectCloudProjectId,
		rpcConfig: {
			rpcUrls: {},
			rpcTimeouts: t?.externalWallets?.signatureRequestTimeouts ?? {}
		},
		chains: j,
		defaultChain: z,
		intl: {
			defaultCountry: q,
			textLocalization: t?.intl?.textLocalization
		},
		shouldEnforceDefaultChainOnConnect: R,
		captcha: {
			enabledProvider: e.enabled_captcha_provider ?? null,
			siteKey: e.captcha_site_key
		},
		externalWallets: {
			coinbaseWallet: { config: {
				appName: e.name,
				appLogoUrl: e.logo_url,
				preference: {
					options: "all",
					...t?.externalWallets?.coinbaseWallet?.config?.preference
				},
				...t?.externalWallets?.coinbaseWallet?.config
			} },
			baseAccount: { config: {
				appName: e.name,
				appLogoUrl: e.logo_url,
				...t?.externalWallets?.baseAccount?.config,
				preference: {
					...t?.externalWallets?.baseAccount?.config?.preference,
					telemetry: !1
				}
			} },
			walletConnect: { enabled: O },
			solana: { connectors: t?.externalWallets?.solana?.connectors },
			disableAllExternalWallets: t?.externalWallets?.disableAllExternalWallets ?? !1
		},
		embeddedWallets: {
			requireUserOwnedRecoveryOnCreate: !T && (e.embedded_wallet_config.require_user_owned_recovery_on_create ?? !1),
			userOwnedRecoveryOptions: T ? ["user-passcode"] : e.embedded_wallet_config.user_owned_recovery_options,
			priceDisplay: t?.embeddedWallets?.priceDisplay ?? {
				primary: "fiat-currency",
				secondary: "native-token"
			},
			ethereum: { createOnLogin: t?.embeddedWallets?.ethereum?.createOnLogin ?? $ },
			solana: { createOnLogin: t?.embeddedWallets?.solana?.createOnLogin ?? G },
			disableAutomaticMigration: t?.embeddedWallets?.disableAutomaticMigration ?? !1,
			mode: e.embedded_wallet_config.mode,
			showWalletUIs: t?.embeddedWallets?.showWalletUIs ?? e.enforce_wallet_uis ?? !0,
			extendedCalldataDecoding: t?.embeddedWallets?.extendedCalldataDecoding ?? !1,
			transactionScanning: {
				enabled: t?.embeddedWallets?.transactionScanning?.enabled ?? !1,
				domain: t?.embeddedWallets?.transactionScanning?.domain ?? n ?? "https://auth.privy.io"
			}
		},
		mfa: {
			methods: e.mfa_methods ?? [],
			noPromptOnMfaRequired: t?.mfa?.noPromptOnMfaRequired ?? !1
		},
		passkeys: {
			shouldUnlinkOnUnenrollMfa: t?.passkeys?.shouldUnlinkOnUnenrollMfa,
			shouldUnenrollMfaOnUnlink: t?.passkeys?.shouldUnenrollMfaOnUnlink,
			registration: t?.passkeys?.registration
		},
		customAuth: T ? {
			enabled: !0,
			...t.customAuth
		} : void 0,
		loginConfig: {
			telegramAuthConfiguration: J,
			passkeysForSignupEnabled: e.passkeys_for_signup_enabled
		},
		headless: !!t?.headless,
		render: { standalone: t?._render?.standalone ?? N._render.standalone },
		fundingConfig: K,
		fundingMethodConfig: {
			...t?.fundingMethodConfig ?? N.fundingMethodConfig,
			moonpay: {
				...t?.fundingMethodConfig?.moonpay ?? N.fundingMethodConfig.moonpay,
				useSandbox: t?.fundingMethodConfig?.moonpay.useSandbox ?? N.fundingMethodConfig.moonpay.useSandbox
			}
		},
		whatsAppEnabled: !!e.whatsapp_enabled,
		customOAuthRedirectUrl: t?.customOAuthRedirectUrl,
		allowOAuthInEmbeddedBrowsers: t?.allowOAuthInEmbeddedBrowsers ?? !1,
		solanaRpcs: {
			"solana:mainnet": t?.solana?.rpcs?.["solana:mainnet"] ?? null,
			"solana:devnet": t?.solana?.rpcs?.["solana:devnet"] ?? null,
			"solana:testnet": t?.solana?.rpcs?.["solana:testnet"] ?? null
		},
		smartWallets: X?.enabled ? {
			enabled: X.enabled,
			smartWalletVersion: X.smart_wallet_version,
			smartWalletType: X.smart_wallet_type,
			configuredNetworks: X.configured_networks.map(((e) => ({
				chainId: e.chain_id,
				bundlerUrl: e.bundler_url,
				paymasterUrl: e.paymaster_url,
				paymasterContext: V(e.paymaster_url, e.paymaster_context)
			})))
		} : { enabled: X?.enabled ?? !1 },
		connectorsDebugLogs: t?.connectorsDebugLogs ?? !1
	};
}
var ne = {
	show_wallet_login_first: !0,
	allowlist_config: {
		error_title: null,
		error_detail: null,
		cta_text: null,
		cta_link: null
	},
	wallet_auth: !0,
	email_auth: !0,
	sms_auth: !1,
	google_oauth: !1,
	twitter_oauth: !1,
	discord_oauth: !1,
	github_oauth: !1,
	linkedin_oauth: !1,
	apple_oauth: !1,
	disable_plus_emails: !1,
	terms_and_conditions_url: null,
	privacy_policy_url: null,
	embedded_wallet_config: {
		create_on_login: "off",
		ethereum: { create_on_login: "off" },
		solana: { create_on_login: "off" },
		require_user_owned_recovery_on_create: !1,
		user_owned_recovery_options: ["user-passcode"],
		mode: "user-controlled-server-wallets-only"
	},
	captcha_site_key: "",
	enforce_wallet_uis: !1,
	legacy_wallet_ui_config: !1,
	id: "",
	name: "",
	passkeys_for_signup_enabled: !1,
	whatsapp_enabled: !1
};
var oe = /*#__PURE__*/ (0, import_react.createContext)({
	appConfig: ae(ne, void 0, !1),
	isServerConfigLoaded: !1,
	initializationError: null,
	setInitializationError: () => {}
});
var re = ({ children: t, client: r, legacyClient: l, clientConfig: i, appClientId: s }) => {
	let [c, d] = (0, import_react.useState)(null), [u, g] = (0, import_react.useState)(null), h = (0, import_react.useMemo)((() => ae(c ?? ne, i, !!c, "undefined" != typeof window ? window.location.origin : void 0, s)), [
		c,
		i,
		s
	]);
	return (0, import_react.useEffect)((() => {
		if (!c) return;
		let e = function(e) {
			if (!e) return {};
			let { appearance: t, scriptNonce: a, supportedChains: n, defaultChain: o, externalWallets: r, ...l } = e;
			return {
				...l,
				...n ? { supportedChains: n.map(((e) => e.id)) } : void 0,
				...o ? { defaultChain: o.id } : void 0,
				...r ? {
					walletConnect: r.walletConnect ? { enabled: r.walletConnect.enabled } : void 0,
					coinbaseWallet: r.coinbaseWallet,
					solana: { connectors: r.solana?.connectors?.get().map(((e) => e.walletClientType)) }
				} : void 0
			};
		}(i), t = function(e, t = 0) {
			let a = 3735928559 ^ t, n = 1103547991 ^ t;
			for (let t, o = 0; o < e.length; o++) a = Math.imul(a ^ (t = e.charCodeAt(o)), 2654435761), n = Math.imul(n ^ t, 1597334677);
			return a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), 4294967296 * (2097151 & (n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909))) + (a >>> 0);
		}(JSON.stringify(e)).toString(), a = `privy:sent:${c.id}:${t}`;
		localStorage.getItem(a) || (l.createAnalyticsEvent({
			eventName: "sdk_initialize",
			payload: e
		}), localStorage.setItem(a, "t"));
	}), [i, c]), (0, import_react.useEffect)((() => {
		c || (async () => {
			try {
				await r.initialize();
				let e = r.app.getConfig();
				e.custom_api_url && l.updateApiUrl(e.custom_api_url), d(e);
			} catch (e) {
				let t = e instanceof Error ? e : Error(String(e));
				g(t), console.warn("Error generating app config: ", t);
			}
		})();
	}), []), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(oe.Provider, {
		value: {
			appConfig: h,
			isServerConfigLoaded: !!c,
			initializationError: u,
			setInitializationError: g
		},
		children: t
	});
}, le = () => {
	let { appConfig: e } = (0, import_react.useContext)(oe);
	return e;
}, ie = () => {
	let { isServerConfigLoaded: e } = (0, import_react.useContext)(oe);
	return e;
}, se = () => {
	let { initializationError: e, setInitializationError: a } = (0, import_react.useContext)(oe);
	return {
		initializationError: e,
		setInitializationError: a
	};
};
//#endregion
export { p$2 as $, v as A, o$22 as At, i$2 as B, a$10 as Bt, le as C, e$21 as Ct, re as D, Z$1 as Dt, q as E, H$1 as Et, d$1 as F, e$28 as Ft, m$1 as G, encode as Gt, t$3 as H, t$34 as Ht, r$2 as I, e$31 as It, e$3 as J, t$4 as K, d$7 as Kt, r$3 as L, e$32 as Lt, x as M, t$25 as Mt, y as N, t$26 as Nt, se as O, r$20 as Ot, z as P, t$27 as Pt, m$2 as Q, t$2 as R, e$33 as Rt, k as S, n$16 as St, p as T, t$22 as Tt, b$1 as U, r$22 as Ut, n$4 as V, r$21 as Vt, h$1 as W, decodeJwt as Wt, b$2 as X, a$3 as Y, i$3 as Z, f as _, import_eventemitter3 as _t, E as a, p$3 as at, ie as b, tempo as bt, M as c, o$9 as ct, S as d, y$4 as dt, s$2 as et, U as f, a$8 as ft, d as g, eventemitter3_default as gt, b as h, t$18 as ht, D as i, E$2 as it, w as j, o$23 as jt, u as k, e$24 as kt, O as l, a$7 as lt, _ as m, i$13 as mt, B as n, getCountryCallingCode as nt, F as o, api as ot, W as p, i$12 as pt, E$1 as q, p$8 as qt, C as r, h$2 as rt, L as s, I$1 as st, A as t, u$2 as tt, P as u, o$10 as ut, g as v, s$10 as vt, m as w, r$19 as wt, j as x, r$16 as xt, h as y, tempoModerato as yt, r$4 as z, t$33 as zt };

//# sourceMappingURL=context-CwQoLGKR-k5GKgxbg.js.map