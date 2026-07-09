import { c as __toESM, n as __commonJSMin } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { A as v$5, Ct as e, Dt as Z$2, Gt as encode, M as x$3, N as y$3, S as k$2, T as p$4, Wt as decodeJwt, _t as import_eventemitter3, a as E$3, c as M$5, g as d$3, gt as eventemitter3_default, h as b$4, ht as t, i as D$2, j as w$3, k as u$1, m as _$3, mt as i$2, n as B$3, o as F$2, ot as api, r as C$5, t as A$4, w as m$3 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Bn as hexToBytes$2, Gn as numberToHex, In as InvalidAddressError$1, Mn as isAddress, Rn as keccak256$1, mr as isHex, qn as toHex$1 } from "./ccip-K-jgSw6Y.js";
import { Ct as hashAuthorization, K as hashTypedData, Tt as publicKeyToAddress, Z as serializeTransaction, n as parseSignature, p as serializeSignature, q as hashMessage } from "./_esm-RR3wDLH9.js";
import { t as secp256k1$2 } from "./secp256k1-CbWQXysg.js";
import { o as createBase58check, t as base32 } from "./esm-B3XjN45Q.js";
import { $ as L$3, $t as r, Et as W$5, Gt as E$4, Ht as z$7, J as D$4, K as $$4, Kt as a$2, Lt as q$2, Nt as j$4, Pt as k$3, Qt as o, Tt as T$5, X as F$3, Yt as i$3, Z as I$3, Zt as n$2, at as T$4, ct as q$3, dt as require_lib, en as s$1, ht as D$3, in as create, kt as Z$3, lt as x$4, nt as O$4, on as b$5, ot as U$5, pt as B$4, q as A$5, rn as ofetch, tt as N$4 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { a as _$4, i as B$5, n as h$2, r as y$4, s as clsx } from "./hooks.module-C-_0gC2F.js";
import { A as require_cjs$2, C as Po$2, D as safeJsonParse, E as sn$1, M as require_cjs, N as detect, O as safeJsonStringify, P as require_events, S as concat$1, T as Qo$2, _ as require_quick_format_unescaped, a as isJsonRpcRequest, b as toString, c as formatJsonRpcError, d as getBigIntRpcId, f as payloadId, g as IEvents, h as r$1, i as isJsonRpcError, j as require_cjs$1, k as esm_default, l as formatJsonRpcRequest, m as i$4, n as f$5, o as isJsonRpcResponse, p as h$3, r as o$1, s as isJsonRpcResult, t as f$6, u as formatJsonRpcResult, v as require_blakejs, w as Qe$2, x as fromString$1, y as C$6 } from "./index.es-BtQ1e6cD.js";
import { n as encode$1, t as decode } from "./decode-apEFvXah.js";
import { $ as s$2, A as b$6, B as j$5, D as _$5, E as Z$4, F as f$8, G as na$1, H as l$3, J as p$5, K as o$2, N as e$1, O as a$3, P as ea$2, Q as ra$1, R as i$5, T as X$4, W as n$3, X as q$4, Y as pa$1, Z as r$2, _t as m$4, a as D$5, bt as w$4, c as G$5, ct as x$5, d as J$5, dt as L$4, et as sa$1, f as K$4, ft as c$3, gt as l$2, ht as k$4, i as C$7, it as ua$1, j as c$4, k as aa$1, l as H$2, lt as y$5, mt as g$2, n as A$6, nt as ta$2, o as E$5, ot as va$1, pt as f$7, q as oa$1, r as B$6, rt as u$3, s as F$4, t as $$5, tt as t$1, u as I$4, ut as z$8, vt as u$2, w as W$6, xt as y$6, yt as v$6, z as ia$1 } from "./paths-BH8W4zMc-D-DKkH7g.js";
import { n as n$4 } from "./PrivyPluginContext-DA-yS5vO-BvnWOsE_.js";
//#region node_modules/@coinbase/wallet-sdk/dist/core/storage/ScopedLocalStorage.js
var ScopedLocalStorage = class ScopedLocalStorage {
	constructor(scope, module) {
		this.scope = scope;
		this.module = module;
	}
	storeObject(key, item) {
		this.setItem(key, JSON.stringify(item));
	}
	loadObject(key) {
		const item = this.getItem(key);
		return item ? JSON.parse(item) : void 0;
	}
	setItem(key, value) {
		localStorage.setItem(this.scopedKey(key), value);
	}
	getItem(key) {
		return localStorage.getItem(this.scopedKey(key));
	}
	removeItem(key) {
		localStorage.removeItem(this.scopedKey(key));
	}
	clear() {
		const prefix = this.scopedKey("");
		const keysToRemove = [];
		for (let i = 0; i < localStorage.length; i++) {
			const key = localStorage.key(i);
			if (typeof key === "string" && key.startsWith(prefix)) keysToRemove.push(key);
		}
		keysToRemove.forEach((key) => localStorage.removeItem(key));
	}
	scopedKey(key) {
		return `-${this.scope}${this.module ? `:${this.module}` : ""}:${key}`;
	}
	static clearAll() {
		new ScopedLocalStorage("CBWSDK").clear();
		new ScopedLocalStorage("walletlink").clear();
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/error/constants.js
var standardErrorCodes = {
	rpc: {
		invalidInput: -32e3,
		resourceNotFound: -32001,
		resourceUnavailable: -32002,
		transactionRejected: -32003,
		methodNotSupported: -32004,
		limitExceeded: -32005,
		parse: -32700,
		invalidRequest: -32600,
		methodNotFound: -32601,
		invalidParams: -32602,
		internal: -32603
	},
	provider: {
		userRejectedRequest: 4001,
		unauthorized: 4100,
		unsupportedMethod: 4200,
		disconnected: 4900,
		chainDisconnected: 4901,
		unsupportedChain: 4902
	}
};
var errorValues = {
	"-32700": {
		standard: "JSON RPC 2.0",
		message: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
	},
	"-32600": {
		standard: "JSON RPC 2.0",
		message: "The JSON sent is not a valid Request object."
	},
	"-32601": {
		standard: "JSON RPC 2.0",
		message: "The method does not exist / is not available."
	},
	"-32602": {
		standard: "JSON RPC 2.0",
		message: "Invalid method parameter(s)."
	},
	"-32603": {
		standard: "JSON RPC 2.0",
		message: "Internal JSON-RPC error."
	},
	"-32000": {
		standard: "EIP-1474",
		message: "Invalid input."
	},
	"-32001": {
		standard: "EIP-1474",
		message: "Resource not found."
	},
	"-32002": {
		standard: "EIP-1474",
		message: "Resource unavailable."
	},
	"-32003": {
		standard: "EIP-1474",
		message: "Transaction rejected."
	},
	"-32004": {
		standard: "EIP-1474",
		message: "Method not supported."
	},
	"-32005": {
		standard: "EIP-1474",
		message: "Request limit exceeded."
	},
	"4001": {
		standard: "EIP-1193",
		message: "User rejected the request."
	},
	"4100": {
		standard: "EIP-1193",
		message: "The requested account and/or method has not been authorized by the user."
	},
	"4200": {
		standard: "EIP-1193",
		message: "The requested method is not supported by this Ethereum provider."
	},
	"4900": {
		standard: "EIP-1193",
		message: "The provider is disconnected from all chains."
	},
	"4901": {
		standard: "EIP-1193",
		message: "The provider is disconnected from the specified chain."
	},
	"4902": {
		standard: "EIP-3085",
		message: "Unrecognized chain ID."
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/error/utils.js
var FALLBACK_MESSAGE = "Unspecified error message.";
var JSON_RPC_SERVER_ERROR_MESSAGE = "Unspecified server error.";
/**
* Gets the message for a given code, or a fallback message if the code has
* no corresponding message.
*/
function getMessageFromCode(code, fallbackMessage = FALLBACK_MESSAGE) {
	if (code && Number.isInteger(code)) {
		const codeString = code.toString();
		if (hasKey(errorValues, codeString)) return errorValues[codeString].message;
		if (isJsonRpcServerError(code)) return JSON_RPC_SERVER_ERROR_MESSAGE;
	}
	return fallbackMessage;
}
/**
* Returns whether the given code is valid.
* A code is only valid if it has a message.
*/
function isValidCode(code) {
	if (!Number.isInteger(code)) return false;
	if (errorValues[code.toString()]) return true;
	if (isJsonRpcServerError(code)) return true;
	return false;
}
function serialize(error, { shouldIncludeStack = false } = {}) {
	const serialized = {};
	if (error && typeof error === "object" && !Array.isArray(error) && hasKey(error, "code") && isValidCode(error.code)) {
		const _error = error;
		serialized.code = _error.code;
		if (_error.message && typeof _error.message === "string") {
			serialized.message = _error.message;
			if (hasKey(_error, "data")) serialized.data = _error.data;
		} else {
			serialized.message = getMessageFromCode(serialized.code);
			serialized.data = { originalError: assignOriginalError(error) };
		}
	} else {
		serialized.code = standardErrorCodes.rpc.internal;
		serialized.message = hasStringProperty(error, "message") ? error.message : FALLBACK_MESSAGE;
		serialized.data = { originalError: assignOriginalError(error) };
	}
	if (shouldIncludeStack) serialized.stack = hasStringProperty(error, "stack") ? error.stack : void 0;
	return serialized;
}
function isJsonRpcServerError(code) {
	return code >= -32099 && code <= -32e3;
}
function assignOriginalError(error) {
	if (error && typeof error === "object" && !Array.isArray(error)) return Object.assign({}, error);
	return error;
}
function hasKey(obj, key) {
	return Object.prototype.hasOwnProperty.call(obj, key);
}
function hasStringProperty(obj, prop) {
	return typeof obj === "object" && obj !== null && prop in obj && typeof obj[prop] === "string";
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/error/errors.js
var standardErrors = {
	rpc: {
		parse: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.parse, arg),
		invalidRequest: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.invalidRequest, arg),
		invalidParams: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.invalidParams, arg),
		methodNotFound: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.methodNotFound, arg),
		internal: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.internal, arg),
		server: (opts) => {
			if (!opts || typeof opts !== "object" || Array.isArray(opts)) throw new Error("Ethereum RPC Server errors must provide single object argument.");
			const { code } = opts;
			if (!Number.isInteger(code) || code > -32005 || code < -32099) throw new Error("\"code\" must be an integer such that: -32099 <= code <= -32005");
			return getEthJsonRpcError(code, opts);
		},
		invalidInput: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.invalidInput, arg),
		resourceNotFound: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.resourceNotFound, arg),
		resourceUnavailable: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.resourceUnavailable, arg),
		transactionRejected: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.transactionRejected, arg),
		methodNotSupported: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.methodNotSupported, arg),
		limitExceeded: (arg) => getEthJsonRpcError(standardErrorCodes.rpc.limitExceeded, arg)
	},
	provider: {
		userRejectedRequest: (arg) => {
			return getEthProviderError(standardErrorCodes.provider.userRejectedRequest, arg);
		},
		unauthorized: (arg) => {
			return getEthProviderError(standardErrorCodes.provider.unauthorized, arg);
		},
		unsupportedMethod: (arg) => {
			return getEthProviderError(standardErrorCodes.provider.unsupportedMethod, arg);
		},
		disconnected: (arg) => {
			return getEthProviderError(standardErrorCodes.provider.disconnected, arg);
		},
		chainDisconnected: (arg) => {
			return getEthProviderError(standardErrorCodes.provider.chainDisconnected, arg);
		},
		unsupportedChain: (arg) => {
			return getEthProviderError(standardErrorCodes.provider.unsupportedChain, arg);
		},
		custom: (opts) => {
			if (!opts || typeof opts !== "object" || Array.isArray(opts)) throw new Error("Ethereum Provider custom errors must provide single object argument.");
			const { code, message, data } = opts;
			if (!message || typeof message !== "string") throw new Error("\"message\" must be a nonempty string");
			return new EthereumProviderError(code, message, data);
		}
	}
};
function getEthJsonRpcError(code, arg) {
	const [message, data] = parseOpts(arg);
	return new EthereumRpcError(code, message || getMessageFromCode(code), data);
}
function getEthProviderError(code, arg) {
	const [message, data] = parseOpts(arg);
	return new EthereumProviderError(code, message || getMessageFromCode(code), data);
}
function parseOpts(arg) {
	if (arg) {
		if (typeof arg === "string") return [arg];
		else if (typeof arg === "object" && !Array.isArray(arg)) {
			const { message, data } = arg;
			if (message && typeof message !== "string") throw new Error("Must specify string message.");
			return [message || void 0, data];
		}
	}
	return [];
}
var EthereumRpcError = class extends Error {
	constructor(code, message, data) {
		if (!Number.isInteger(code)) throw new Error("\"code\" must be an integer.");
		if (!message || typeof message !== "string") throw new Error("\"message\" must be a nonempty string.");
		super(message);
		this.code = code;
		if (data !== void 0) this.data = data;
	}
};
var EthereumProviderError = class extends EthereumRpcError {
	/**
	* Create an Ethereum Provider JSON-RPC error.
	* `code` must be an integer in the 1000 <= 4999 range.
	*/
	constructor(code, message, data) {
		if (!isValidEthProviderCode(code)) throw new Error("\"code\" must be an integer such that: 1000 <= code <= 4999");
		super(code, message, data);
	}
};
function isValidEthProviderCode(code) {
	return Number.isInteger(code) && code >= 1e3 && code <= 4999;
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/type/index.js
function OpaqueType() {
	return (value) => value;
}
var HexString = OpaqueType();
var AddressString = OpaqueType();
var BigIntString = OpaqueType();
function IntNumber(num) {
	return Math.floor(num);
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/type/util.js
var INT_STRING_REGEX = /^[0-9]*$/;
var HEXADECIMAL_STRING_REGEX = /^[a-f0-9]*$/;
/**
* @param length number of bytes
*/
function randomBytesHex(length) {
	return uint8ArrayToHex(crypto.getRandomValues(new Uint8Array(length)));
}
function uint8ArrayToHex(value) {
	return [...value].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function hexStringToUint8Array(hexString) {
	return new Uint8Array(hexString.match(/.{1,2}/g).map((byte) => Number.parseInt(byte, 16)));
}
function hexStringFromBuffer(buf, includePrefix = false) {
	const hex = buf.toString("hex");
	return HexString(includePrefix ? `0x${hex}` : hex);
}
function encodeToHexString(str) {
	return hexStringFromBuffer(ensureBuffer(str), true);
}
function bigIntStringFromBigInt(bi) {
	return BigIntString(bi.toString(10));
}
function hexStringFromNumber(num) {
	return HexString(`0x${BigInt(num).toString(16)}`);
}
function has0xPrefix(str) {
	return str.startsWith("0x") || str.startsWith("0X");
}
function strip0x(hex) {
	if (has0xPrefix(hex)) return hex.slice(2);
	return hex;
}
function prepend0x(hex) {
	if (has0xPrefix(hex)) return `0x${hex.slice(2)}`;
	return `0x${hex}`;
}
function isHexString(hex) {
	if (typeof hex !== "string") return false;
	const s = strip0x(hex).toLowerCase();
	return HEXADECIMAL_STRING_REGEX.test(s);
}
function ensureHexString(hex, includePrefix = false) {
	if (typeof hex === "string") {
		const s = strip0x(hex).toLowerCase();
		if (HEXADECIMAL_STRING_REGEX.test(s)) return HexString(includePrefix ? `0x${s}` : s);
	}
	throw standardErrors.rpc.invalidParams(`"${String(hex)}" is not a hexadecimal string`);
}
function ensureEvenLengthHexString(hex, includePrefix = false) {
	let h = ensureHexString(hex, false);
	if (h.length % 2 === 1) h = HexString(`0${h}`);
	return includePrefix ? HexString(`0x${h}`) : h;
}
function ensureAddressString(str) {
	if (typeof str === "string") {
		const s = strip0x(str).toLowerCase();
		if (isHexString(s) && s.length === 40) return AddressString(prepend0x(s));
	}
	throw standardErrors.rpc.invalidParams(`Invalid Ethereum address: ${String(str)}`);
}
function ensureBuffer(str) {
	if (Buffer.isBuffer(str)) return str;
	if (typeof str === "string") {
		if (isHexString(str)) {
			const s = ensureEvenLengthHexString(str, false);
			return Buffer.from(s, "hex");
		}
		return Buffer.from(str, "utf8");
	}
	throw standardErrors.rpc.invalidParams(`Not binary data: ${String(str)}`);
}
function ensureIntNumber(num) {
	if (typeof num === "number" && Number.isInteger(num)) return IntNumber(num);
	if (typeof num === "string") {
		if (INT_STRING_REGEX.test(num)) return IntNumber(Number(num));
		if (isHexString(num)) return IntNumber(Number(BigInt(ensureEvenLengthHexString(num, true))));
	}
	throw standardErrors.rpc.invalidParams(`Not an integer: ${String(num)}`);
}
function ensureBigInt(val) {
	if (val !== null && (typeof val === "bigint" || isBigNumber(val))) return BigInt(val.toString(10));
	if (typeof val === "number") return BigInt(ensureIntNumber(val));
	if (typeof val === "string") {
		if (INT_STRING_REGEX.test(val)) return BigInt(val);
		if (isHexString(val)) return BigInt(ensureEvenLengthHexString(val, true));
	}
	throw standardErrors.rpc.invalidParams(`Not an integer: ${String(val)}`);
}
function ensureParsedJSONObject(val) {
	if (typeof val === "string") return JSON.parse(val);
	if (typeof val === "object") return val;
	throw standardErrors.rpc.invalidParams(`Not a JSON string or an object: ${String(val)}`);
}
function isBigNumber(val) {
	if (val == null || typeof val.constructor !== "function") return false;
	const { constructor } = val;
	return typeof constructor.config === "function" && typeof constructor.EUCLID === "number";
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/util/cipher.js
async function generateKeyPair() {
	return crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, true, ["deriveKey"]);
}
async function deriveSharedSecret(ownPrivateKey, peerPublicKey) {
	return crypto.subtle.deriveKey({
		name: "ECDH",
		public: peerPublicKey
	}, ownPrivateKey, {
		name: "AES-GCM",
		length: 256
	}, false, ["encrypt", "decrypt"]);
}
async function encrypt(sharedSecret, plainText) {
	const iv = crypto.getRandomValues(new Uint8Array(12));
	return {
		iv,
		cipherText: await crypto.subtle.encrypt({
			name: "AES-GCM",
			iv
		}, sharedSecret, new TextEncoder().encode(plainText))
	};
}
async function decrypt(sharedSecret, { iv, cipherText }) {
	const plainText = await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv
	}, sharedSecret, cipherText);
	return new TextDecoder().decode(plainText);
}
function getFormat(keyType) {
	switch (keyType) {
		case "public": return "spki";
		case "private": return "pkcs8";
	}
}
async function exportKeyToHexString(type, key) {
	const format = getFormat(type);
	const exported = await crypto.subtle.exportKey(format, key);
	return uint8ArrayToHex(new Uint8Array(exported));
}
async function importKeyFromHexString(type, hexString) {
	const format = getFormat(type);
	const arrayBuffer = hexStringToUint8Array(hexString).buffer;
	return await crypto.subtle.importKey(format, new Uint8Array(arrayBuffer), {
		name: "ECDH",
		namedCurve: "P-256"
	}, true, type === "private" ? ["deriveKey"] : []);
}
async function encryptContent(content, sharedSecret) {
	return encrypt(sharedSecret, JSON.stringify(content, (_, value) => {
		if (!(value instanceof Error)) return value;
		const error = value;
		return Object.assign(Object.assign({}, error.code ? { code: error.code } : {}), { message: error.message });
	}));
}
async function decryptContent(encryptedData, sharedSecret) {
	return JSON.parse(await decrypt(sharedSecret, encryptedData));
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/scw/SCWKeyManager.js
var OWN_PRIVATE_KEY = {
	storageKey: "ownPrivateKey",
	keyType: "private"
};
var OWN_PUBLIC_KEY = {
	storageKey: "ownPublicKey",
	keyType: "public"
};
var PEER_PUBLIC_KEY = {
	storageKey: "peerPublicKey",
	keyType: "public"
};
var SCWKeyManager = class {
	constructor() {
		this.storage = new ScopedLocalStorage("CBWSDK", "SCWKeyManager");
		this.ownPrivateKey = null;
		this.ownPublicKey = null;
		this.peerPublicKey = null;
		this.sharedSecret = null;
	}
	async getOwnPublicKey() {
		await this.loadKeysIfNeeded();
		return this.ownPublicKey;
	}
	async getSharedSecret() {
		await this.loadKeysIfNeeded();
		return this.sharedSecret;
	}
	async setPeerPublicKey(key) {
		this.sharedSecret = null;
		this.peerPublicKey = key;
		await this.storeKey(PEER_PUBLIC_KEY, key);
		await this.loadKeysIfNeeded();
	}
	async clear() {
		this.ownPrivateKey = null;
		this.ownPublicKey = null;
		this.peerPublicKey = null;
		this.sharedSecret = null;
		this.storage.removeItem(OWN_PUBLIC_KEY.storageKey);
		this.storage.removeItem(OWN_PRIVATE_KEY.storageKey);
		this.storage.removeItem(PEER_PUBLIC_KEY.storageKey);
	}
	async generateKeyPair() {
		const newKeyPair = await generateKeyPair();
		this.ownPrivateKey = newKeyPair.privateKey;
		this.ownPublicKey = newKeyPair.publicKey;
		await this.storeKey(OWN_PRIVATE_KEY, newKeyPair.privateKey);
		await this.storeKey(OWN_PUBLIC_KEY, newKeyPair.publicKey);
	}
	async loadKeysIfNeeded() {
		if (this.ownPrivateKey === null) this.ownPrivateKey = await this.loadKey(OWN_PRIVATE_KEY);
		if (this.ownPublicKey === null) this.ownPublicKey = await this.loadKey(OWN_PUBLIC_KEY);
		if (this.ownPrivateKey === null || this.ownPublicKey === null) await this.generateKeyPair();
		if (this.peerPublicKey === null) this.peerPublicKey = await this.loadKey(PEER_PUBLIC_KEY);
		if (this.sharedSecret === null) {
			if (this.ownPrivateKey === null || this.peerPublicKey === null) return;
			this.sharedSecret = await deriveSharedSecret(this.ownPrivateKey, this.peerPublicKey);
		}
	}
	async loadKey(item) {
		const key = this.storage.getItem(item.storageKey);
		if (!key) return null;
		return importKeyFromHexString(item.keyType, key);
	}
	async storeKey(item, key) {
		const hexString = await exportKeyToHexString(item.keyType, key);
		this.storage.setItem(item.storageKey, hexString);
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sdk-info.js
var VERSION = "4.3.2";
var NAME = "@coinbase/wallet-sdk";
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/util/provider.js
async function fetchRPCRequest(request, rpcUrl) {
	const requestBody = Object.assign(Object.assign({}, request), {
		jsonrpc: "2.0",
		id: crypto.randomUUID()
	});
	const { result, error } = await (await window.fetch(rpcUrl, {
		method: "POST",
		body: JSON.stringify(requestBody),
		mode: "cors",
		headers: {
			"Content-Type": "application/json",
			"X-Cbw-Sdk-Version": VERSION,
			"X-Cbw-Sdk-Platform": NAME
		}
	})).json();
	if (error) throw error;
	return result;
}
function getCoinbaseInjectedLegacyProvider() {
	return globalThis.coinbaseWalletExtension;
}
function getInjectedEthereum() {
	var _a, _b;
	try {
		const window = globalThis;
		return (_a = window.ethereum) !== null && _a !== void 0 ? _a : (_b = window.top) === null || _b === void 0 ? void 0 : _b.ethereum;
	} catch (_c) {
		return;
	}
}
function getCoinbaseInjectedProvider({ metadata, preference }) {
	var _a, _b;
	const { appName, appLogoUrl, appChainIds } = metadata;
	if (preference.options !== "smartWalletOnly") {
		const extension = getCoinbaseInjectedLegacyProvider();
		if (extension) {
			(_a = extension.setAppInfo) === null || _a === void 0 || _a.call(extension, appName, appLogoUrl, appChainIds, preference);
			return extension;
		}
	}
	const ethereum = getInjectedEthereum();
	if (ethereum === null || ethereum === void 0 ? void 0 : ethereum.isCoinbaseBrowser) {
		(_b = ethereum.setAppInfo) === null || _b === void 0 || _b.call(ethereum, appName, appLogoUrl, appChainIds, preference);
		return ethereum;
	}
}
/**
* Validates the arguments for an invalid request and returns an error if any validation fails.
* Valid request args are defined here: https://eips.ethereum.org/EIPS/eip-1193#request
* @param args The request arguments to validate.
* @returns An error object if the arguments are invalid, otherwise undefined.
*/
function checkErrorForInvalidRequestArgs(args) {
	if (!args || typeof args !== "object" || Array.isArray(args)) throw standardErrors.rpc.invalidParams({
		message: "Expected a single, non-array, object argument.",
		data: args
	});
	const { method, params } = args;
	if (typeof method !== "string" || method.length === 0) throw standardErrors.rpc.invalidParams({
		message: "'args.method' must be a non-empty string.",
		data: args
	});
	if (params !== void 0 && !Array.isArray(params) && (typeof params !== "object" || params === null)) throw standardErrors.rpc.invalidParams({
		message: "'args.params' must be an object or array if provided.",
		data: args
	});
	switch (method) {
		case "eth_sign":
		case "eth_signTypedData_v2":
		case "eth_subscribe":
		case "eth_unsubscribe": throw standardErrors.provider.unsupportedMethod();
	}
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/scw/SCWSigner.js
var ACCOUNTS_KEY = "accounts";
var ACTIVE_CHAIN_STORAGE_KEY = "activeChain";
var AVAILABLE_CHAINS_STORAGE_KEY = "availableChains";
var WALLET_CAPABILITIES_STORAGE_KEY = "walletCapabilities";
var SCWSigner = class {
	constructor(params) {
		var _a, _b, _c;
		this.metadata = params.metadata;
		this.communicator = params.communicator;
		this.callback = params.callback;
		this.keyManager = new SCWKeyManager();
		this.storage = new ScopedLocalStorage("CBWSDK", "SCWStateManager");
		this.accounts = (_a = this.storage.loadObject(ACCOUNTS_KEY)) !== null && _a !== void 0 ? _a : [];
		this.chain = this.storage.loadObject(ACTIVE_CHAIN_STORAGE_KEY) || { id: (_c = (_b = params.metadata.appChainIds) === null || _b === void 0 ? void 0 : _b[0]) !== null && _c !== void 0 ? _c : 1 };
		this.handshake = this.handshake.bind(this);
		this.request = this.request.bind(this);
		this.createRequestMessage = this.createRequestMessage.bind(this);
		this.decryptResponseMessage = this.decryptResponseMessage.bind(this);
	}
	async handshake(args) {
		var _a, _b, _c, _d;
		await ((_b = (_a = this.communicator).waitForPopupLoaded) === null || _b === void 0 ? void 0 : _b.call(_a));
		const handshakeMessage = await this.createRequestMessage({ handshake: {
			method: args.method,
			params: Object.assign({}, this.metadata, (_c = args.params) !== null && _c !== void 0 ? _c : {})
		} });
		const response = await this.communicator.postRequestAndWaitForResponse(handshakeMessage);
		if ("failure" in response.content) throw response.content.failure;
		const peerPublicKey = await importKeyFromHexString("public", response.sender);
		await this.keyManager.setPeerPublicKey(peerPublicKey);
		const result = (await this.decryptResponseMessage(response)).result;
		if ("error" in result) throw result.error;
		switch (args.method) {
			case "eth_requestAccounts": {
				const accounts = result.value;
				this.accounts = accounts;
				this.storage.storeObject(ACCOUNTS_KEY, accounts);
				(_d = this.callback) === null || _d === void 0 || _d.call(this, "accountsChanged", accounts);
				break;
			}
		}
	}
	async request(request) {
		var _a;
		if (this.accounts.length === 0) switch (request.method) {
			case "wallet_sendCalls": return this.sendRequestToPopup(request);
			default: throw standardErrors.provider.unauthorized();
		}
		switch (request.method) {
			case "eth_requestAccounts":
				(_a = this.callback) === null || _a === void 0 || _a.call(this, "connect", { chainId: hexStringFromNumber(this.chain.id) });
				return this.accounts;
			case "eth_accounts": return this.accounts;
			case "eth_coinbase": return this.accounts[0];
			case "net_version": return this.chain.id;
			case "eth_chainId": return hexStringFromNumber(this.chain.id);
			case "wallet_getCapabilities": return this.storage.loadObject(WALLET_CAPABILITIES_STORAGE_KEY);
			case "wallet_switchEthereumChain": return this.handleSwitchChainRequest(request);
			case "eth_ecRecover":
			case "personal_sign":
			case "wallet_sign":
			case "personal_ecRecover":
			case "eth_signTransaction":
			case "eth_sendTransaction":
			case "eth_signTypedData_v1":
			case "eth_signTypedData_v3":
			case "eth_signTypedData_v4":
			case "eth_signTypedData":
			case "wallet_addEthereumChain":
			case "wallet_watchAsset":
			case "wallet_sendCalls":
			case "wallet_showCallsStatus":
			case "wallet_grantPermissions": return this.sendRequestToPopup(request);
			default:
				if (!this.chain.rpcUrl) throw standardErrors.rpc.internal("No RPC URL set for chain");
				return fetchRPCRequest(request, this.chain.rpcUrl);
		}
	}
	async sendRequestToPopup(request) {
		var _a, _b;
		await ((_b = (_a = this.communicator).waitForPopupLoaded) === null || _b === void 0 ? void 0 : _b.call(_a));
		const response = await this.sendEncryptedRequest(request);
		const result = (await this.decryptResponseMessage(response)).result;
		if ("error" in result) throw result.error;
		return result.value;
	}
	async cleanup() {
		var _a, _b;
		this.storage.clear();
		await this.keyManager.clear();
		this.accounts = [];
		this.chain = { id: (_b = (_a = this.metadata.appChainIds) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : 1 };
	}
	/**
	* @returns `null` if the request was successful.
	* https://eips.ethereum.org/EIPS/eip-3326#wallet_switchethereumchain
	*/
	async handleSwitchChainRequest(request) {
		var _a;
		const params = request.params;
		if (!params || !((_a = params[0]) === null || _a === void 0 ? void 0 : _a.chainId)) throw standardErrors.rpc.invalidParams();
		const chainId = ensureIntNumber(params[0].chainId);
		if (this.updateChain(chainId)) return null;
		const popupResult = await this.sendRequestToPopup(request);
		if (popupResult === null) this.updateChain(chainId);
		return popupResult;
	}
	async sendEncryptedRequest(request) {
		const sharedSecret = await this.keyManager.getSharedSecret();
		if (!sharedSecret) throw standardErrors.provider.unauthorized("No valid session found, try requestAccounts before other methods");
		const encrypted = await encryptContent({
			action: request,
			chainId: this.chain.id
		}, sharedSecret);
		const message = await this.createRequestMessage({ encrypted });
		return this.communicator.postRequestAndWaitForResponse(message);
	}
	async createRequestMessage(content) {
		const publicKey = await exportKeyToHexString("public", await this.keyManager.getOwnPublicKey());
		return {
			id: crypto.randomUUID(),
			sender: publicKey,
			content,
			timestamp: /* @__PURE__ */ new Date()
		};
	}
	async decryptResponseMessage(message) {
		var _a, _b;
		const content = message.content;
		if ("failure" in content) throw content.failure;
		const sharedSecret = await this.keyManager.getSharedSecret();
		if (!sharedSecret) throw standardErrors.provider.unauthorized("Invalid session");
		const response = await decryptContent(content.encrypted, sharedSecret);
		const availableChains = (_a = response.data) === null || _a === void 0 ? void 0 : _a.chains;
		if (availableChains) {
			const chains = Object.entries(availableChains).map(([id, rpcUrl]) => ({
				id: Number(id),
				rpcUrl
			}));
			this.storage.storeObject(AVAILABLE_CHAINS_STORAGE_KEY, chains);
			this.updateChain(this.chain.id, chains);
		}
		const walletCapabilities = (_b = response.data) === null || _b === void 0 ? void 0 : _b.capabilities;
		if (walletCapabilities) this.storage.storeObject(WALLET_CAPABILITIES_STORAGE_KEY, walletCapabilities);
		return response;
	}
	updateChain(chainId, newAvailableChains) {
		var _a;
		const chains = newAvailableChains !== null && newAvailableChains !== void 0 ? newAvailableChains : this.storage.loadObject(AVAILABLE_CHAINS_STORAGE_KEY);
		const chain = chains === null || chains === void 0 ? void 0 : chains.find((chain) => chain.id === chainId);
		if (!chain) return false;
		if (chain !== this.chain) {
			this.chain = chain;
			this.storage.storeObject(ACTIVE_CHAIN_STORAGE_KEY, chain);
			(_a = this.callback) === null || _a === void 0 || _a.call(this, "chainChanged", hexStringFromNumber(chain.id));
		}
		return true;
	}
};
//#endregion
//#region node_modules/@noble/hashes/_assert.js
var require__assert = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.output = exports.exists = exports.hash = exports.bytes = exports.bool = exports.number = exports.isBytes = void 0;
	function number(n) {
		if (!Number.isSafeInteger(n) || n < 0) throw new Error(`positive integer expected, not ${n}`);
	}
	exports.number = number;
	function bool(b) {
		if (typeof b !== "boolean") throw new Error(`boolean expected, not ${b}`);
	}
	exports.bool = bool;
	function isBytes(a) {
		return a instanceof Uint8Array || a != null && typeof a === "object" && a.constructor.name === "Uint8Array";
	}
	exports.isBytes = isBytes;
	function bytes(b, ...lengths) {
		if (!isBytes(b)) throw new Error("Uint8Array expected");
		if (lengths.length > 0 && !lengths.includes(b.length)) throw new Error(`Uint8Array expected of length ${lengths}, not of length=${b.length}`);
	}
	exports.bytes = bytes;
	function hash(h) {
		if (typeof h !== "function" || typeof h.create !== "function") throw new Error("Hash should be wrapped by utils.wrapConstructor");
		number(h.outputLen);
		number(h.blockLen);
	}
	exports.hash = hash;
	function exists(instance, checkFinished = true) {
		if (instance.destroyed) throw new Error("Hash instance has been destroyed");
		if (checkFinished && instance.finished) throw new Error("Hash#digest() has already been called");
	}
	exports.exists = exists;
	function output(out, instance) {
		bytes(out);
		const min = instance.outputLen;
		if (out.length < min) throw new Error(`digestInto() expects output buffer of length at least ${min}`);
	}
	exports.output = output;
	exports.default = {
		number,
		bool,
		bytes,
		hash,
		exists,
		output
	};
}));
//#endregion
//#region node_modules/@noble/hashes/_u64.js
var require__u64 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.add5L = exports.add5H = exports.add4H = exports.add4L = exports.add3H = exports.add3L = exports.add = exports.rotlBL = exports.rotlBH = exports.rotlSL = exports.rotlSH = exports.rotr32L = exports.rotr32H = exports.rotrBL = exports.rotrBH = exports.rotrSL = exports.rotrSH = exports.shrSL = exports.shrSH = exports.toBig = exports.split = exports.fromBig = void 0;
	var U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
	var _32n = /* @__PURE__ */ BigInt(32);
	function fromBig(n, le = false) {
		if (le) return {
			h: Number(n & U32_MASK64),
			l: Number(n >> _32n & U32_MASK64)
		};
		return {
			h: Number(n >> _32n & U32_MASK64) | 0,
			l: Number(n & U32_MASK64) | 0
		};
	}
	exports.fromBig = fromBig;
	function split(lst, le = false) {
		let Ah = new Uint32Array(lst.length);
		let Al = new Uint32Array(lst.length);
		for (let i = 0; i < lst.length; i++) {
			const { h, l } = fromBig(lst[i], le);
			[Ah[i], Al[i]] = [h, l];
		}
		return [Ah, Al];
	}
	exports.split = split;
	var toBig = (h, l) => BigInt(h >>> 0) << _32n | BigInt(l >>> 0);
	exports.toBig = toBig;
	var shrSH = (h, _l, s) => h >>> s;
	exports.shrSH = shrSH;
	var shrSL = (h, l, s) => h << 32 - s | l >>> s;
	exports.shrSL = shrSL;
	var rotrSH = (h, l, s) => h >>> s | l << 32 - s;
	exports.rotrSH = rotrSH;
	var rotrSL = (h, l, s) => h << 32 - s | l >>> s;
	exports.rotrSL = rotrSL;
	var rotrBH = (h, l, s) => h << 64 - s | l >>> s - 32;
	exports.rotrBH = rotrBH;
	var rotrBL = (h, l, s) => h >>> s - 32 | l << 64 - s;
	exports.rotrBL = rotrBL;
	var rotr32H = (_h, l) => l;
	exports.rotr32H = rotr32H;
	var rotr32L = (h, _l) => h;
	exports.rotr32L = rotr32L;
	var rotlSH = (h, l, s) => h << s | l >>> 32 - s;
	exports.rotlSH = rotlSH;
	var rotlSL = (h, l, s) => l << s | h >>> 32 - s;
	exports.rotlSL = rotlSL;
	var rotlBH = (h, l, s) => l << s - 32 | h >>> 64 - s;
	exports.rotlBH = rotlBH;
	var rotlBL = (h, l, s) => h << s - 32 | l >>> 64 - s;
	exports.rotlBL = rotlBL;
	function add(Ah, Al, Bh, Bl) {
		const l = (Al >>> 0) + (Bl >>> 0);
		return {
			h: Ah + Bh + (l / 2 ** 32 | 0) | 0,
			l: l | 0
		};
	}
	exports.add = add;
	var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
	exports.add3L = add3L;
	var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
	exports.add3H = add3H;
	var add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
	exports.add4L = add4L;
	var add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
	exports.add4H = add4H;
	var add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
	exports.add5L = add5L;
	var add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;
	exports.add5H = add5H;
	exports.default = {
		fromBig,
		split,
		toBig,
		shrSH,
		shrSL,
		rotrSH,
		rotrSL,
		rotrBH,
		rotrBL,
		rotr32H,
		rotr32L,
		rotlSH,
		rotlSL,
		rotlBH,
		rotlBL,
		add,
		add3L,
		add3H,
		add4L,
		add4H,
		add5H,
		add5L
	};
}));
//#endregion
//#region node_modules/@noble/hashes/crypto.js
var require_crypto = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.crypto = void 0;
	exports.crypto = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
}));
//#endregion
//#region node_modules/@noble/hashes/utils.js
var require_utils = /* @__PURE__ */ __commonJSMin(((exports) => {
	/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.randomBytes = exports.wrapXOFConstructorWithOpts = exports.wrapConstructorWithOpts = exports.wrapConstructor = exports.checkOpts = exports.Hash = exports.concatBytes = exports.toBytes = exports.utf8ToBytes = exports.asyncLoop = exports.nextTick = exports.hexToBytes = exports.bytesToHex = exports.byteSwap32 = exports.byteSwapIfBE = exports.byteSwap = exports.isLE = exports.rotl = exports.rotr = exports.createView = exports.u32 = exports.u8 = exports.isBytes = void 0;
	var crypto_1 = require_crypto();
	var _assert_js_1 = require__assert();
	function isBytes(a) {
		return a instanceof Uint8Array || a != null && typeof a === "object" && a.constructor.name === "Uint8Array";
	}
	exports.isBytes = isBytes;
	var u8 = (arr) => new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
	exports.u8 = u8;
	var u32 = (arr) => new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
	exports.u32 = u32;
	var createView = (arr) => new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
	exports.createView = createView;
	var rotr = (word, shift) => word << 32 - shift | word >>> shift;
	exports.rotr = rotr;
	var rotl = (word, shift) => word << shift | word >>> 32 - shift >>> 0;
	exports.rotl = rotl;
	exports.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
	var byteSwap = (word) => word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
	exports.byteSwap = byteSwap;
	exports.byteSwapIfBE = exports.isLE ? (n) => n : (n) => (0, exports.byteSwap)(n);
	function byteSwap32(arr) {
		for (let i = 0; i < arr.length; i++) arr[i] = (0, exports.byteSwap)(arr[i]);
	}
	exports.byteSwap32 = byteSwap32;
	var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
	/**
	* @example bytesToHex(Uint8Array.from([0xca, 0xfe, 0x01, 0x23])) // 'cafe0123'
	*/
	function bytesToHex(bytes) {
		(0, _assert_js_1.bytes)(bytes);
		let hex = "";
		for (let i = 0; i < bytes.length; i++) hex += hexes[bytes[i]];
		return hex;
	}
	exports.bytesToHex = bytesToHex;
	var asciis = {
		_0: 48,
		_9: 57,
		_A: 65,
		_F: 70,
		_a: 97,
		_f: 102
	};
	function asciiToBase16(char) {
		if (char >= asciis._0 && char <= asciis._9) return char - asciis._0;
		if (char >= asciis._A && char <= asciis._F) return char - (asciis._A - 10);
		if (char >= asciis._a && char <= asciis._f) return char - (asciis._a - 10);
	}
	/**
	* @example hexToBytes('cafe0123') // Uint8Array.from([0xca, 0xfe, 0x01, 0x23])
	*/
	function hexToBytes(hex) {
		if (typeof hex !== "string") throw new Error("hex string expected, got " + typeof hex);
		const hl = hex.length;
		const al = hl / 2;
		if (hl % 2) throw new Error("padded hex string expected, got unpadded hex of length " + hl);
		const array = new Uint8Array(al);
		for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
			const n1 = asciiToBase16(hex.charCodeAt(hi));
			const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
			if (n1 === void 0 || n2 === void 0) {
				const char = hex[hi] + hex[hi + 1];
				throw new Error("hex string expected, got non-hex character \"" + char + "\" at index " + hi);
			}
			array[ai] = n1 * 16 + n2;
		}
		return array;
	}
	exports.hexToBytes = hexToBytes;
	var nextTick = async () => {};
	exports.nextTick = nextTick;
	async function asyncLoop(iters, tick, cb) {
		let ts = Date.now();
		for (let i = 0; i < iters; i++) {
			cb(i);
			const diff = Date.now() - ts;
			if (diff >= 0 && diff < tick) continue;
			await (0, exports.nextTick)();
			ts += diff;
		}
	}
	exports.asyncLoop = asyncLoop;
	/**
	* @example utf8ToBytes('abc') // new Uint8Array([97, 98, 99])
	*/
	function utf8ToBytes(str) {
		if (typeof str !== "string") throw new Error(`utf8ToBytes expected string, got ${typeof str}`);
		return new Uint8Array(new TextEncoder().encode(str));
	}
	exports.utf8ToBytes = utf8ToBytes;
	/**
	* Normalizes (non-hex) string or Uint8Array to Uint8Array.
	* Warning: when Uint8Array is passed, it would NOT get copied.
	* Keep in mind for future mutable operations.
	*/
	function toBytes(data) {
		if (typeof data === "string") data = utf8ToBytes(data);
		(0, _assert_js_1.bytes)(data);
		return data;
	}
	exports.toBytes = toBytes;
	/**
	* Copies several Uint8Arrays into one.
	*/
	function concatBytes(...arrays) {
		let sum = 0;
		for (let i = 0; i < arrays.length; i++) {
			const a = arrays[i];
			(0, _assert_js_1.bytes)(a);
			sum += a.length;
		}
		const res = new Uint8Array(sum);
		for (let i = 0, pad = 0; i < arrays.length; i++) {
			const a = arrays[i];
			res.set(a, pad);
			pad += a.length;
		}
		return res;
	}
	exports.concatBytes = concatBytes;
	var Hash = class {
		clone() {
			return this._cloneInto();
		}
	};
	exports.Hash = Hash;
	var toStr = {}.toString;
	function checkOpts(defaults, opts) {
		if (opts !== void 0 && toStr.call(opts) !== "[object Object]") throw new Error("Options should be object or undefined");
		return Object.assign(defaults, opts);
	}
	exports.checkOpts = checkOpts;
	function wrapConstructor(hashCons) {
		const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
		const tmp = hashCons();
		hashC.outputLen = tmp.outputLen;
		hashC.blockLen = tmp.blockLen;
		hashC.create = () => hashCons();
		return hashC;
	}
	exports.wrapConstructor = wrapConstructor;
	function wrapConstructorWithOpts(hashCons) {
		const hashC = (msg, opts) => hashCons(opts).update(toBytes(msg)).digest();
		const tmp = hashCons({});
		hashC.outputLen = tmp.outputLen;
		hashC.blockLen = tmp.blockLen;
		hashC.create = (opts) => hashCons(opts);
		return hashC;
	}
	exports.wrapConstructorWithOpts = wrapConstructorWithOpts;
	function wrapXOFConstructorWithOpts(hashCons) {
		const hashC = (msg, opts) => hashCons(opts).update(toBytes(msg)).digest();
		const tmp = hashCons({});
		hashC.outputLen = tmp.outputLen;
		hashC.blockLen = tmp.blockLen;
		hashC.create = (opts) => hashCons(opts);
		return hashC;
	}
	exports.wrapXOFConstructorWithOpts = wrapXOFConstructorWithOpts;
	/**
	* Secure PRNG. Uses `crypto.getRandomValues`, which defers to OS.
	*/
	function randomBytes(bytesLength = 32) {
		if (crypto_1.crypto && typeof crypto_1.crypto.getRandomValues === "function") return crypto_1.crypto.getRandomValues(new Uint8Array(bytesLength));
		throw new Error("crypto.getRandomValues must be defined");
	}
	exports.randomBytes = randomBytes;
}));
//#endregion
//#region node_modules/@noble/hashes/sha3.js
var require_sha3 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.shake256 = exports.shake128 = exports.keccak_512 = exports.keccak_384 = exports.keccak_256 = exports.keccak_224 = exports.sha3_512 = exports.sha3_384 = exports.sha3_256 = exports.sha3_224 = exports.Keccak = exports.keccakP = void 0;
	var _assert_js_1 = require__assert();
	var _u64_js_1 = require__u64();
	var utils_js_1 = require_utils();
	var SHA3_PI = [];
	var SHA3_ROTL = [];
	var _SHA3_IOTA = [];
	var _0n = /* @__PURE__ */ BigInt(0);
	var _1n = /* @__PURE__ */ BigInt(1);
	var _2n = /* @__PURE__ */ BigInt(2);
	var _7n = /* @__PURE__ */ BigInt(7);
	var _256n = /* @__PURE__ */ BigInt(256);
	var _0x71n = /* @__PURE__ */ BigInt(113);
	for (let round = 0, R = _1n, x = 1, y = 0; round < 24; round++) {
		[x, y] = [y, (2 * x + 3 * y) % 5];
		SHA3_PI.push(2 * (5 * y + x));
		SHA3_ROTL.push((round + 1) * (round + 2) / 2 % 64);
		let t = _0n;
		for (let j = 0; j < 7; j++) {
			R = (R << _1n ^ (R >> _7n) * _0x71n) % _256n;
			if (R & _2n) t ^= _1n << (_1n << /* @__PURE__ */ BigInt(j)) - _1n;
		}
		_SHA3_IOTA.push(t);
	}
	var [SHA3_IOTA_H, SHA3_IOTA_L] = /* @__PURE__ */ (0, _u64_js_1.split)(_SHA3_IOTA, true);
	var rotlH = (h, l, s) => s > 32 ? (0, _u64_js_1.rotlBH)(h, l, s) : (0, _u64_js_1.rotlSH)(h, l, s);
	var rotlL = (h, l, s) => s > 32 ? (0, _u64_js_1.rotlBL)(h, l, s) : (0, _u64_js_1.rotlSL)(h, l, s);
	function keccakP(s, rounds = 24) {
		const B = new Uint32Array(10);
		for (let round = 24 - rounds; round < 24; round++) {
			for (let x = 0; x < 10; x++) B[x] = s[x] ^ s[x + 10] ^ s[x + 20] ^ s[x + 30] ^ s[x + 40];
			for (let x = 0; x < 10; x += 2) {
				const idx1 = (x + 8) % 10;
				const idx0 = (x + 2) % 10;
				const B0 = B[idx0];
				const B1 = B[idx0 + 1];
				const Th = rotlH(B0, B1, 1) ^ B[idx1];
				const Tl = rotlL(B0, B1, 1) ^ B[idx1 + 1];
				for (let y = 0; y < 50; y += 10) {
					s[x + y] ^= Th;
					s[x + y + 1] ^= Tl;
				}
			}
			let curH = s[2];
			let curL = s[3];
			for (let t = 0; t < 24; t++) {
				const shift = SHA3_ROTL[t];
				const Th = rotlH(curH, curL, shift);
				const Tl = rotlL(curH, curL, shift);
				const PI = SHA3_PI[t];
				curH = s[PI];
				curL = s[PI + 1];
				s[PI] = Th;
				s[PI + 1] = Tl;
			}
			for (let y = 0; y < 50; y += 10) {
				for (let x = 0; x < 10; x++) B[x] = s[y + x];
				for (let x = 0; x < 10; x++) s[y + x] ^= ~B[(x + 2) % 10] & B[(x + 4) % 10];
			}
			s[0] ^= SHA3_IOTA_H[round];
			s[1] ^= SHA3_IOTA_L[round];
		}
		B.fill(0);
	}
	exports.keccakP = keccakP;
	var Keccak = class Keccak extends utils_js_1.Hash {
		constructor(blockLen, suffix, outputLen, enableXOF = false, rounds = 24) {
			super();
			this.blockLen = blockLen;
			this.suffix = suffix;
			this.outputLen = outputLen;
			this.enableXOF = enableXOF;
			this.rounds = rounds;
			this.pos = 0;
			this.posOut = 0;
			this.finished = false;
			this.destroyed = false;
			(0, _assert_js_1.number)(outputLen);
			if (0 >= this.blockLen || this.blockLen >= 200) throw new Error("Sha3 supports only keccak-f1600 function");
			this.state = new Uint8Array(200);
			this.state32 = (0, utils_js_1.u32)(this.state);
		}
		keccak() {
			if (!utils_js_1.isLE) (0, utils_js_1.byteSwap32)(this.state32);
			keccakP(this.state32, this.rounds);
			if (!utils_js_1.isLE) (0, utils_js_1.byteSwap32)(this.state32);
			this.posOut = 0;
			this.pos = 0;
		}
		update(data) {
			(0, _assert_js_1.exists)(this);
			const { blockLen, state } = this;
			data = (0, utils_js_1.toBytes)(data);
			const len = data.length;
			for (let pos = 0; pos < len;) {
				const take = Math.min(blockLen - this.pos, len - pos);
				for (let i = 0; i < take; i++) state[this.pos++] ^= data[pos++];
				if (this.pos === blockLen) this.keccak();
			}
			return this;
		}
		finish() {
			if (this.finished) return;
			this.finished = true;
			const { state, suffix, pos, blockLen } = this;
			state[pos] ^= suffix;
			if ((suffix & 128) !== 0 && pos === blockLen - 1) this.keccak();
			state[blockLen - 1] ^= 128;
			this.keccak();
		}
		writeInto(out) {
			(0, _assert_js_1.exists)(this, false);
			(0, _assert_js_1.bytes)(out);
			this.finish();
			const bufferOut = this.state;
			const { blockLen } = this;
			for (let pos = 0, len = out.length; pos < len;) {
				if (this.posOut >= blockLen) this.keccak();
				const take = Math.min(blockLen - this.posOut, len - pos);
				out.set(bufferOut.subarray(this.posOut, this.posOut + take), pos);
				this.posOut += take;
				pos += take;
			}
			return out;
		}
		xofInto(out) {
			if (!this.enableXOF) throw new Error("XOF is not possible for this instance");
			return this.writeInto(out);
		}
		xof(bytes) {
			(0, _assert_js_1.number)(bytes);
			return this.xofInto(new Uint8Array(bytes));
		}
		digestInto(out) {
			(0, _assert_js_1.output)(out, this);
			if (this.finished) throw new Error("digest() was already called");
			this.writeInto(out);
			this.destroy();
			return out;
		}
		digest() {
			return this.digestInto(new Uint8Array(this.outputLen));
		}
		destroy() {
			this.destroyed = true;
			this.state.fill(0);
		}
		_cloneInto(to) {
			const { blockLen, suffix, outputLen, rounds, enableXOF } = this;
			to || (to = new Keccak(blockLen, suffix, outputLen, enableXOF, rounds));
			to.state32.set(this.state32);
			to.pos = this.pos;
			to.posOut = this.posOut;
			to.finished = this.finished;
			to.rounds = rounds;
			to.suffix = suffix;
			to.outputLen = outputLen;
			to.enableXOF = enableXOF;
			to.destroyed = this.destroyed;
			return to;
		}
	};
	exports.Keccak = Keccak;
	var gen = (suffix, blockLen, outputLen) => (0, utils_js_1.wrapConstructor)(() => new Keccak(blockLen, suffix, outputLen));
	exports.sha3_224 = gen(6, 144, 224 / 8);
	/**
	* SHA3-256 hash function
	* @param message - that would be hashed
	*/
	exports.sha3_256 = gen(6, 136, 256 / 8);
	exports.sha3_384 = gen(6, 104, 384 / 8);
	exports.sha3_512 = gen(6, 72, 512 / 8);
	exports.keccak_224 = gen(1, 144, 224 / 8);
	/**
	* keccak-256 hash function. Different from SHA3-256.
	* @param message - that would be hashed
	*/
	exports.keccak_256 = gen(1, 136, 256 / 8);
	exports.keccak_384 = gen(1, 104, 384 / 8);
	exports.keccak_512 = gen(1, 72, 512 / 8);
	var genShake = (suffix, blockLen, outputLen) => (0, utils_js_1.wrapXOFConstructorWithOpts)((opts = {}) => new Keccak(blockLen, suffix, opts.dkLen === void 0 ? outputLen : opts.dkLen, true));
	exports.shake128 = genShake(31, 168, 128 / 8);
	exports.shake256 = genShake(31, 136, 256 / 8);
}));
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/vendor-js/eth-eip712-util/util.cjs
var require_util = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { keccak_256 } = require_sha3();
	/**
	* Returns a buffer filled with 0s
	* @method zeros
	* @param {Number} bytes  the number of bytes the buffer should be
	* @return {Buffer}
	*/
	function zeros(bytes) {
		return Buffer.allocUnsafe(bytes).fill(0);
	}
	function bitLengthFromBigInt(num) {
		return num.toString(2).length;
	}
	function bufferBEFromBigInt(num, length) {
		let hex = num.toString(16);
		if (hex.length % 2 !== 0) hex = "0" + hex;
		const byteArray = hex.match(/.{1,2}/g).map((byte) => parseInt(byte, 16));
		while (byteArray.length < length) byteArray.unshift(0);
		return Buffer.from(byteArray);
	}
	function twosFromBigInt(value, width) {
		const isNegative = value < 0n;
		let result;
		if (isNegative) {
			const mask = (1n << BigInt(width)) - 1n;
			result = (~value & mask) + 1n;
		} else result = value;
		result &= (1n << BigInt(width)) - 1n;
		return result;
	}
	/**
	* Left Pads an `Array` or `Buffer` with leading zeros till it has `length` bytes.
	* Or it truncates the beginning if it exceeds.
	* @method setLength
	* @param {Buffer|Array} msg the value to pad
	* @param {Number} length the number of bytes the output should be
	* @param {Boolean} [right=false] whether to start padding form the left or right
	* @return {Buffer|Array}
	*/
	function setLength(msg, length, right) {
		const buf = zeros(length);
		msg = toBuffer(msg);
		if (right) {
			if (msg.length < length) {
				msg.copy(buf);
				return buf;
			}
			return msg.slice(0, length);
		} else {
			if (msg.length < length) {
				msg.copy(buf, length - msg.length);
				return buf;
			}
			return msg.slice(-length);
		}
	}
	/**
	* Right Pads an `Array` or `Buffer` with leading zeros till it has `length` bytes.
	* Or it truncates the beginning if it exceeds.
	* @param {Buffer|Array} msg the value to pad
	* @param {Number} length the number of bytes the output should be
	* @return {Buffer|Array}
	*/
	function setLengthRight(msg, length) {
		return setLength(msg, length, true);
	}
	/**
	* Attempts to turn a value into a `Buffer`. As input it supports `Buffer`, `String`, `Number`, null/undefined, `BIgInt` and other objects with a `toArray()` method.
	* @param {*} v the value
	*/
	function toBuffer(v) {
		if (!Buffer.isBuffer(v)) if (Array.isArray(v)) v = Buffer.from(v);
		else if (typeof v === "string") if (isHexString(v)) v = Buffer.from(padToEven(stripHexPrefix(v)), "hex");
		else v = Buffer.from(v);
		else if (typeof v === "number") v = intToBuffer(v);
		else if (v === null || v === void 0) v = Buffer.allocUnsafe(0);
		else if (typeof v === "bigint") v = bufferBEFromBigInt(v);
		else if (v.toArray) v = Buffer.from(v.toArray());
		else throw new Error("invalid type");
		return v;
	}
	/**
	* Converts a `Buffer` into a hex `String`
	* @param {Buffer} buf
	* @return {String}
	*/
	function bufferToHex(buf) {
		buf = toBuffer(buf);
		return "0x" + buf.toString("hex");
	}
	/**
	* Creates Keccak hash of the input
	* @param {Buffer|Array|String|Number} a the input data
	* @param {Number} [bits=256] the Keccak width
	* @return {Buffer}
	*/
	function keccak(a, bits) {
		a = toBuffer(a);
		if (!bits) bits = 256;
		if (bits !== 256) throw new Error("unsupported");
		return Buffer.from(keccak_256(new Uint8Array(a)));
	}
	function padToEven(str) {
		return str.length % 2 ? "0" + str : str;
	}
	function isHexString(str) {
		return typeof str === "string" && str.match(/^0x[0-9A-Fa-f]*$/);
	}
	function stripHexPrefix(str) {
		if (typeof str === "string" && str.startsWith("0x")) return str.slice(2);
		return str;
	}
	module.exports = {
		zeros,
		setLength,
		setLengthRight,
		isHexString,
		stripHexPrefix,
		toBuffer,
		bufferToHex,
		keccak,
		bitLengthFromBigInt,
		bufferBEFromBigInt,
		twosFromBigInt
	};
}));
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/vendor-js/eth-eip712-util/abi.cjs
var require_abi = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var util = require_util();
	function elementaryName(name) {
		if (name.startsWith("int[")) return "int256" + name.slice(3);
		else if (name === "int") return "int256";
		else if (name.startsWith("uint[")) return "uint256" + name.slice(4);
		else if (name === "uint") return "uint256";
		else if (name.startsWith("fixed[")) return "fixed128x128" + name.slice(5);
		else if (name === "fixed") return "fixed128x128";
		else if (name.startsWith("ufixed[")) return "ufixed128x128" + name.slice(6);
		else if (name === "ufixed") return "ufixed128x128";
		return name;
	}
	function parseTypeN(type) {
		return Number.parseInt(/^\D+(\d+)$/.exec(type)[1], 10);
	}
	function parseTypeNxM(type) {
		var tmp = /^\D+(\d+)x(\d+)$/.exec(type);
		return [Number.parseInt(tmp[1], 10), Number.parseInt(tmp[2], 10)];
	}
	function parseTypeArray(type) {
		var tmp = type.match(/(.*)\[(.*?)\]$/);
		if (tmp) return tmp[2] === "" ? "dynamic" : Number.parseInt(tmp[2], 10);
		return null;
	}
	function parseNumber(arg) {
		var type = typeof arg;
		if (type === "string" || type === "number") return BigInt(arg);
		else if (type === "bigint") return arg;
		else throw new Error("Argument is not a number");
	}
	function encodeSingle(type, arg) {
		var size, num, ret, i;
		if (type === "address") return encodeSingle("uint160", parseNumber(arg));
		else if (type === "bool") return encodeSingle("uint8", arg ? 1 : 0);
		else if (type === "string") return encodeSingle("bytes", new Buffer(arg, "utf8"));
		else if (isArray(type)) {
			if (typeof arg.length === "undefined") throw new Error("Not an array?");
			size = parseTypeArray(type);
			if (size !== "dynamic" && size !== 0 && arg.length > size) throw new Error("Elements exceed array size: " + size);
			ret = [];
			type = type.slice(0, type.lastIndexOf("["));
			if (typeof arg === "string") arg = JSON.parse(arg);
			for (i in arg) ret.push(encodeSingle(type, arg[i]));
			if (size === "dynamic") {
				var length = encodeSingle("uint256", arg.length);
				ret.unshift(length);
			}
			return Buffer.concat(ret);
		} else if (type === "bytes") {
			arg = new Buffer(arg);
			ret = Buffer.concat([encodeSingle("uint256", arg.length), arg]);
			if (arg.length % 32 !== 0) ret = Buffer.concat([ret, util.zeros(32 - arg.length % 32)]);
			return ret;
		} else if (type.startsWith("bytes")) {
			size = parseTypeN(type);
			if (size < 1 || size > 32) throw new Error("Invalid bytes<N> width: " + size);
			return util.setLengthRight(arg, 32);
		} else if (type.startsWith("uint")) {
			size = parseTypeN(type);
			if (size % 8 || size < 8 || size > 256) throw new Error("Invalid uint<N> width: " + size);
			num = parseNumber(arg);
			const bitLength = util.bitLengthFromBigInt(num);
			if (bitLength > size) throw new Error("Supplied uint exceeds width: " + size + " vs " + bitLength);
			if (num < 0) throw new Error("Supplied uint is negative");
			return util.bufferBEFromBigInt(num, 32);
		} else if (type.startsWith("int")) {
			size = parseTypeN(type);
			if (size % 8 || size < 8 || size > 256) throw new Error("Invalid int<N> width: " + size);
			num = parseNumber(arg);
			const bitLength = util.bitLengthFromBigInt(num);
			if (bitLength > size) throw new Error("Supplied int exceeds width: " + size + " vs " + bitLength);
			const twos = util.twosFromBigInt(num, 256);
			return util.bufferBEFromBigInt(twos, 32);
		} else if (type.startsWith("ufixed")) {
			size = parseTypeNxM(type);
			num = parseNumber(arg);
			if (num < 0) throw new Error("Supplied ufixed is negative");
			return encodeSingle("uint256", num * BigInt(2) ** BigInt(size[1]));
		} else if (type.startsWith("fixed")) {
			size = parseTypeNxM(type);
			return encodeSingle("int256", parseNumber(arg) * BigInt(2) ** BigInt(size[1]));
		}
		throw new Error("Unsupported or invalid type: " + type);
	}
	function isDynamic(type) {
		return type === "string" || type === "bytes" || parseTypeArray(type) === "dynamic";
	}
	function isArray(type) {
		return type.lastIndexOf("]") === type.length - 1;
	}
	function rawEncode(types, values) {
		var output = [];
		var data = [];
		var headLength = 32 * types.length;
		for (var i in types) {
			var type = elementaryName(types[i]);
			var value = values[i];
			var cur = encodeSingle(type, value);
			if (isDynamic(type)) {
				output.push(encodeSingle("uint256", headLength));
				data.push(cur);
				headLength += cur.length;
			} else output.push(cur);
		}
		return Buffer.concat(output.concat(data));
	}
	function solidityPack(types, values) {
		if (types.length !== values.length) throw new Error("Number of types are not matching the values");
		var size, num;
		var ret = [];
		for (var i = 0; i < types.length; i++) {
			var type = elementaryName(types[i]);
			var value = values[i];
			if (type === "bytes") ret.push(value);
			else if (type === "string") ret.push(new Buffer(value, "utf8"));
			else if (type === "bool") ret.push(new Buffer(value ? "01" : "00", "hex"));
			else if (type === "address") ret.push(util.setLength(value, 20));
			else if (type.startsWith("bytes")) {
				size = parseTypeN(type);
				if (size < 1 || size > 32) throw new Error("Invalid bytes<N> width: " + size);
				ret.push(util.setLengthRight(value, size));
			} else if (type.startsWith("uint")) {
				size = parseTypeN(type);
				if (size % 8 || size < 8 || size > 256) throw new Error("Invalid uint<N> width: " + size);
				num = parseNumber(value);
				const bitLength = util.bitLengthFromBigInt(num);
				if (bitLength > size) throw new Error("Supplied uint exceeds width: " + size + " vs " + bitLength);
				ret.push(util.bufferBEFromBigInt(num, size / 8));
			} else if (type.startsWith("int")) {
				size = parseTypeN(type);
				if (size % 8 || size < 8 || size > 256) throw new Error("Invalid int<N> width: " + size);
				num = parseNumber(value);
				const bitLength = util.bitLengthFromBigInt(num);
				if (bitLength > size) throw new Error("Supplied int exceeds width: " + size + " vs " + bitLength);
				const twos = util.twosFromBigInt(num, size);
				ret.push(util.bufferBEFromBigInt(twos, size / 8));
			} else throw new Error("Unsupported or invalid type: " + type);
		}
		return Buffer.concat(ret);
	}
	function soliditySHA3(types, values) {
		return util.keccak(solidityPack(types, values));
	}
	module.exports = {
		rawEncode,
		solidityPack,
		soliditySHA3
	};
}));
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/constants.js
var import_eth_eip712_util = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var util = require_util();
	var abi = require_abi();
	var TYPED_MESSAGE_SCHEMA = {
		type: "object",
		properties: {
			types: {
				type: "object",
				additionalProperties: {
					type: "array",
					items: {
						type: "object",
						properties: {
							name: { type: "string" },
							type: { type: "string" }
						},
						required: ["name", "type"]
					}
				}
			},
			primaryType: { type: "string" },
			domain: { type: "object" },
			message: { type: "object" }
		},
		required: [
			"types",
			"primaryType",
			"domain",
			"message"
		]
	};
	/**
	* A collection of utility functions used for signing typed data
	*/
	var TypedDataUtils = {
		/**
		* Encodes an object by encoding and concatenating each of its members
		*
		* @param {string} primaryType - Root type
		* @param {Object} data - Object to encode
		* @param {Object} types - Type definitions
		* @returns {string} - Encoded representation of an object
		*/
		encodeData(primaryType, data, types, useV4 = true) {
			const encodedTypes = ["bytes32"];
			const encodedValues = [this.hashType(primaryType, types)];
			if (useV4) {
				const encodeField = (name, type, value) => {
					if (types[type] !== void 0) return ["bytes32", value == null ? "0x0000000000000000000000000000000000000000000000000000000000000000" : util.keccak(this.encodeData(type, value, types, useV4))];
					if (value === void 0) throw new Error(`missing value for field ${name} of type ${type}`);
					if (type === "bytes") return ["bytes32", util.keccak(value)];
					if (type === "string") {
						if (typeof value === "string") value = Buffer.from(value, "utf8");
						return ["bytes32", util.keccak(value)];
					}
					if (type.lastIndexOf("]") === type.length - 1) {
						const parsedType = type.slice(0, type.lastIndexOf("["));
						const typeValuePairs = value.map((item) => encodeField(name, parsedType, item));
						return ["bytes32", util.keccak(abi.rawEncode(typeValuePairs.map(([type]) => type), typeValuePairs.map(([, value]) => value)))];
					}
					return [type, value];
				};
				for (const field of types[primaryType]) {
					const [type, value] = encodeField(field.name, field.type, data[field.name]);
					encodedTypes.push(type);
					encodedValues.push(value);
				}
			} else for (const field of types[primaryType]) {
				let value = data[field.name];
				if (value !== void 0) if (field.type === "bytes") {
					encodedTypes.push("bytes32");
					value = util.keccak(value);
					encodedValues.push(value);
				} else if (field.type === "string") {
					encodedTypes.push("bytes32");
					if (typeof value === "string") value = Buffer.from(value, "utf8");
					value = util.keccak(value);
					encodedValues.push(value);
				} else if (types[field.type] !== void 0) {
					encodedTypes.push("bytes32");
					value = util.keccak(this.encodeData(field.type, value, types, useV4));
					encodedValues.push(value);
				} else if (field.type.lastIndexOf("]") === field.type.length - 1) throw new Error("Arrays currently unimplemented in encodeData");
				else {
					encodedTypes.push(field.type);
					encodedValues.push(value);
				}
			}
			return abi.rawEncode(encodedTypes, encodedValues);
		},
		/**
		* Encodes the type of an object by encoding a comma delimited list of its members
		*
		* @param {string} primaryType - Root type to encode
		* @param {Object} types - Type definitions
		* @returns {string} - Encoded representation of the type of an object
		*/
		encodeType(primaryType, types) {
			let result = "";
			let deps = this.findTypeDependencies(primaryType, types).filter((dep) => dep !== primaryType);
			deps = [primaryType].concat(deps.sort());
			for (const type of deps) {
				if (!types[type]) throw new Error("No type definition specified: " + type);
				result += type + "(" + types[type].map(({ name, type }) => type + " " + name).join(",") + ")";
			}
			return result;
		},
		/**
		* Finds all types within a type definition object
		*
		* @param {string} primaryType - Root type
		* @param {Object} types - Type definitions
		* @param {Array} results - current set of accumulated types
		* @returns {Array} - Set of all types found in the type definition
		*/
		findTypeDependencies(primaryType, types, results = []) {
			primaryType = primaryType.match(/^\w*/)[0];
			if (results.includes(primaryType) || types[primaryType] === void 0) return results;
			results.push(primaryType);
			for (const field of types[primaryType]) for (const dep of this.findTypeDependencies(field.type, types, results)) !results.includes(dep) && results.push(dep);
			return results;
		},
		/**
		* Hashes an object
		*
		* @param {string} primaryType - Root type
		* @param {Object} data - Object to hash
		* @param {Object} types - Type definitions
		* @returns {Buffer} - Hash of an object
		*/
		hashStruct(primaryType, data, types, useV4 = true) {
			return util.keccak(this.encodeData(primaryType, data, types, useV4));
		},
		/**
		* Hashes the type of an object
		*
		* @param {string} primaryType - Root type to hash
		* @param {Object} types - Type definitions
		* @returns {string} - Hash of an object
		*/
		hashType(primaryType, types) {
			return util.keccak(this.encodeType(primaryType, types));
		},
		/**
		* Removes properties from a message object that are not defined per EIP-712
		*
		* @param {Object} data - typed message object
		* @returns {Object} - typed message object with only allowed fields
		*/
		sanitizeData(data) {
			const sanitizedData = {};
			for (const key in TYPED_MESSAGE_SCHEMA.properties) data[key] && (sanitizedData[key] = data[key]);
			if (sanitizedData.types) sanitizedData.types = Object.assign({ EIP712Domain: [] }, sanitizedData.types);
			return sanitizedData;
		},
		/**
		* Returns the hash of a typed message as per EIP-712 for signing
		*
		* @param {Object} typedData - Types message data to sign
		* @returns {string} - sha3 hash for signing
		*/
		hash(typedData, useV4 = true) {
			const sanitizedData = this.sanitizeData(typedData);
			const parts = [Buffer.from("1901", "hex")];
			parts.push(this.hashStruct("EIP712Domain", sanitizedData.domain, sanitizedData.types, useV4));
			if (sanitizedData.primaryType !== "EIP712Domain") parts.push(this.hashStruct(sanitizedData.primaryType, sanitizedData.message, sanitizedData.types, useV4));
			return util.keccak(Buffer.concat(parts));
		}
	};
	module.exports = {
		TYPED_MESSAGE_SCHEMA,
		TypedDataUtils,
		hashForSignTypedDataLegacy: function(msgParams) {
			return typedSignatureHashLegacy(msgParams.data);
		},
		hashForSignTypedData_v3: function(msgParams) {
			return TypedDataUtils.hash(msgParams.data, false);
		},
		hashForSignTypedData_v4: function(msgParams) {
			return TypedDataUtils.hash(msgParams.data);
		}
	};
	/**
	* @param typedData - Array of data along with types, as per EIP712.
	* @returns Buffer
	*/
	function typedSignatureHashLegacy(typedData) {
		const error = /* @__PURE__ */ new Error("Expect argument to be non-empty array");
		if (typeof typedData !== "object" || !typedData.length) throw error;
		const data = typedData.map(function(e) {
			return e.type === "bytes" ? util.toBuffer(e.value) : e.value;
		});
		const types = typedData.map(function(e) {
			return e.type;
		});
		const schema = typedData.map(function(e) {
			if (!e.name) throw error;
			return e.type + " " + e.name;
		});
		return abi.soliditySHA3(["bytes32", "bytes32"], [abi.soliditySHA3(new Array(typedData.length).fill("string"), schema), abi.soliditySHA3(types, data)]);
	}
})))(), 1);
var WALLET_USER_NAME_KEY = "walletUsername";
var LOCAL_STORAGE_ADDRESSES_KEY = "Addresses";
var APP_VERSION_KEY = "AppVersion";
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/type/Web3Response.js
function isErrorResponse(response) {
	return response.errorMessage !== void 0;
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/connection/WalletLinkCipher.js
var WalletLinkCipher = class {
	constructor(secret) {
		this.secret = secret;
	}
	/**
	*
	* @param plainText string to be encrypted
	* returns hex string representation of bytes in the order: initialization vector (iv),
	* auth tag, encrypted plaintext. IV is 12 bytes. Auth tag is 16 bytes. Remaining bytes are the
	* encrypted plainText.
	*/
	async encrypt(plainText) {
		const secret = this.secret;
		if (secret.length !== 64) throw Error(`secret must be 256 bits`);
		const ivBytes = crypto.getRandomValues(new Uint8Array(12));
		const secretKey = await crypto.subtle.importKey("raw", hexStringToUint8Array(secret), { name: "aes-gcm" }, false, ["encrypt", "decrypt"]);
		const enc = new TextEncoder();
		const encryptedResult = await window.crypto.subtle.encrypt({
			name: "AES-GCM",
			iv: ivBytes
		}, secretKey, enc.encode(plainText));
		const tagLength = 16;
		const authTag = encryptedResult.slice(encryptedResult.byteLength - tagLength);
		const encryptedPlaintext = encryptedResult.slice(0, encryptedResult.byteLength - tagLength);
		const authTagBytes = new Uint8Array(authTag);
		const encryptedPlaintextBytes = new Uint8Array(encryptedPlaintext);
		return uint8ArrayToHex(new Uint8Array([
			...ivBytes,
			...authTagBytes,
			...encryptedPlaintextBytes
		]));
	}
	/**
	*
	* @param cipherText hex string representation of bytes in the order: initialization vector (iv),
	* auth tag, encrypted plaintext. IV is 12 bytes. Auth tag is 16 bytes.
	*/
	async decrypt(cipherText) {
		const secret = this.secret;
		if (secret.length !== 64) throw Error(`secret must be 256 bits`);
		return new Promise((resolve, reject) => {
			(async function() {
				const secretKey = await crypto.subtle.importKey("raw", hexStringToUint8Array(secret), { name: "aes-gcm" }, false, ["encrypt", "decrypt"]);
				const encrypted = hexStringToUint8Array(cipherText);
				const ivBytes = encrypted.slice(0, 12);
				const authTagBytes = encrypted.slice(12, 28);
				const encryptedPlaintextBytes = encrypted.slice(28);
				const concattedBytes = new Uint8Array([...encryptedPlaintextBytes, ...authTagBytes]);
				const algo = {
					name: "AES-GCM",
					iv: new Uint8Array(ivBytes)
				};
				try {
					const decrypted = await window.crypto.subtle.decrypt(algo, secretKey, concattedBytes);
					resolve(new TextDecoder().decode(decrypted));
				} catch (err) {
					reject(err);
				}
			})();
		});
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/connection/WalletLinkHTTP.js
var WalletLinkHTTP = class {
	constructor(linkAPIUrl, sessionId, sessionKey) {
		this.linkAPIUrl = linkAPIUrl;
		this.sessionId = sessionId;
		const credentials = `${sessionId}:${sessionKey}`;
		this.auth = `Basic ${btoa(credentials)}`;
	}
	async markUnseenEventsAsSeen(events) {
		return Promise.all(events.map((e) => fetch(`${this.linkAPIUrl}/events/${e.eventId}/seen`, {
			method: "POST",
			headers: { Authorization: this.auth }
		}))).catch((error) => console.error("Unabled to mark event as failed:", error));
	}
	async fetchUnseenEvents() {
		var _a;
		const response = await fetch(`${this.linkAPIUrl}/events?unseen=true`, { headers: { Authorization: this.auth } });
		if (response.ok) {
			const { events, error } = await response.json();
			if (error) throw new Error(`Check unseen events failed: ${error}`);
			const responseEvents = (_a = events === null || events === void 0 ? void 0 : events.filter((e) => e.event === "Web3Response").map((e) => ({
				type: "Event",
				sessionId: this.sessionId,
				eventId: e.id,
				event: e.event,
				data: e.data
			}))) !== null && _a !== void 0 ? _a : [];
			this.markUnseenEventsAsSeen(responseEvents);
			return responseEvents;
		}
		throw new Error(`Check unseen events failed: ${response.status}`);
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/connection/WalletLinkWebSocket.js
var ConnectionState;
(function(ConnectionState) {
	ConnectionState[ConnectionState["DISCONNECTED"] = 0] = "DISCONNECTED";
	ConnectionState[ConnectionState["CONNECTING"] = 1] = "CONNECTING";
	ConnectionState[ConnectionState["CONNECTED"] = 2] = "CONNECTED";
})(ConnectionState || (ConnectionState = {}));
var WalletLinkWebSocket = class {
	setConnectionStateListener(listener) {
		this.connectionStateListener = listener;
	}
	setIncomingDataListener(listener) {
		this.incomingDataListener = listener;
	}
	/**
	* Constructor
	* @param url WebSocket server URL
	* @param [WebSocketClass] Custom WebSocket implementation
	*/
	constructor(url, WebSocketClass = WebSocket) {
		this.WebSocketClass = WebSocketClass;
		this.webSocket = null;
		this.pendingData = [];
		this.url = url.replace(/^http/, "ws");
	}
	/**
	* Make a websocket connection
	* @returns a Promise that resolves when connected
	*/
	async connect() {
		if (this.webSocket) throw new Error("webSocket object is not null");
		return new Promise((resolve, reject) => {
			var _a;
			let webSocket;
			try {
				this.webSocket = webSocket = new this.WebSocketClass(this.url);
			} catch (err) {
				reject(err);
				return;
			}
			(_a = this.connectionStateListener) === null || _a === void 0 || _a.call(this, ConnectionState.CONNECTING);
			webSocket.onclose = (evt) => {
				var _a;
				this.clearWebSocket();
				reject(/* @__PURE__ */ new Error(`websocket error ${evt.code}: ${evt.reason}`));
				(_a = this.connectionStateListener) === null || _a === void 0 || _a.call(this, ConnectionState.DISCONNECTED);
			};
			webSocket.onopen = (_) => {
				var _a;
				resolve();
				(_a = this.connectionStateListener) === null || _a === void 0 || _a.call(this, ConnectionState.CONNECTED);
				if (this.pendingData.length > 0) {
					[...this.pendingData].forEach((data) => this.sendData(data));
					this.pendingData = [];
				}
			};
			webSocket.onmessage = (evt) => {
				var _a, _b;
				if (evt.data === "h") (_a = this.incomingDataListener) === null || _a === void 0 || _a.call(this, { type: "Heartbeat" });
				else try {
					const message = JSON.parse(evt.data);
					(_b = this.incomingDataListener) === null || _b === void 0 || _b.call(this, message);
				} catch (_c) {}
			};
		});
	}
	/**
	* Disconnect from server
	*/
	disconnect() {
		var _a;
		const { webSocket } = this;
		if (!webSocket) return;
		this.clearWebSocket();
		(_a = this.connectionStateListener) === null || _a === void 0 || _a.call(this, ConnectionState.DISCONNECTED);
		this.connectionStateListener = void 0;
		this.incomingDataListener = void 0;
		try {
			webSocket.close();
		} catch (_b) {}
	}
	/**
	* Send data to server
	* @param data text to send
	*/
	sendData(data) {
		const { webSocket } = this;
		if (!webSocket) {
			this.pendingData.push(data);
			this.connect();
			return;
		}
		webSocket.send(data);
	}
	clearWebSocket() {
		const { webSocket } = this;
		if (!webSocket) return;
		this.webSocket = null;
		webSocket.onclose = null;
		webSocket.onerror = null;
		webSocket.onmessage = null;
		webSocket.onopen = null;
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/connection/WalletLinkConnection.js
var HEARTBEAT_INTERVAL = 1e4;
var REQUEST_TIMEOUT = 6e4;
/**
* Coinbase Wallet Connection
*/
var WalletLinkConnection = class {
	/**
	* Constructor
	* @param session Session
	* @param linkAPIUrl Coinbase Wallet link server URL
	* @param listener WalletLinkConnectionUpdateListener
	* @param [WebSocketClass] Custom WebSocket implementation
	*/
	constructor({ session, linkAPIUrl, listener }) {
		this.destroyed = false;
		this.lastHeartbeatResponse = 0;
		this.nextReqId = IntNumber(1);
		/**
		* true if connected and authenticated, else false
		* runs listener when connected status changes
		*/
		this._connected = false;
		/**
		* true if linked (a guest has joined before)
		* runs listener when linked status changes
		*/
		this._linked = false;
		this.shouldFetchUnseenEventsOnConnect = false;
		this.requestResolutions = /* @__PURE__ */ new Map();
		this.handleSessionMetadataUpdated = (metadata) => {
			if (!metadata) return;
			new Map([
				["__destroyed", this.handleDestroyed],
				["EthereumAddress", this.handleAccountUpdated],
				["WalletUsername", this.handleWalletUsernameUpdated],
				["AppVersion", this.handleAppVersionUpdated],
				["ChainId", (v) => metadata.JsonRpcUrl && this.handleChainUpdated(v, metadata.JsonRpcUrl)]
			]).forEach((handler, key) => {
				const value = metadata[key];
				if (value === void 0) return;
				handler(value);
			});
		};
		this.handleDestroyed = (__destroyed) => {
			var _a;
			if (__destroyed !== "1") return;
			(_a = this.listener) === null || _a === void 0 || _a.resetAndReload();
		};
		this.handleAccountUpdated = async (encryptedEthereumAddress) => {
			var _a;
			const address = await this.cipher.decrypt(encryptedEthereumAddress);
			(_a = this.listener) === null || _a === void 0 || _a.accountUpdated(address);
		};
		this.handleMetadataUpdated = async (key, encryptedMetadataValue) => {
			var _a;
			const decryptedValue = await this.cipher.decrypt(encryptedMetadataValue);
			(_a = this.listener) === null || _a === void 0 || _a.metadataUpdated(key, decryptedValue);
		};
		this.handleWalletUsernameUpdated = async (walletUsername) => {
			this.handleMetadataUpdated(WALLET_USER_NAME_KEY, walletUsername);
		};
		this.handleAppVersionUpdated = async (appVersion) => {
			this.handleMetadataUpdated(APP_VERSION_KEY, appVersion);
		};
		this.handleChainUpdated = async (encryptedChainId, encryptedJsonRpcUrl) => {
			var _a;
			const chainId = await this.cipher.decrypt(encryptedChainId);
			const jsonRpcUrl = await this.cipher.decrypt(encryptedJsonRpcUrl);
			(_a = this.listener) === null || _a === void 0 || _a.chainUpdated(chainId, jsonRpcUrl);
		};
		this.session = session;
		this.cipher = new WalletLinkCipher(session.secret);
		this.listener = listener;
		const ws = new WalletLinkWebSocket(`${linkAPIUrl}/rpc`, WebSocket);
		ws.setConnectionStateListener(async (state) => {
			let connected = false;
			switch (state) {
				case ConnectionState.DISCONNECTED:
					if (!this.destroyed) {
						const connect = async () => {
							await new Promise((resolve) => setTimeout(resolve, 5e3));
							if (!this.destroyed) ws.connect().catch(() => {
								connect();
							});
						};
						connect();
					}
					break;
				case ConnectionState.CONNECTED:
					connected = await this.handleConnected();
					this.updateLastHeartbeat();
					setInterval(() => {
						this.heartbeat();
					}, HEARTBEAT_INTERVAL);
					if (this.shouldFetchUnseenEventsOnConnect) this.fetchUnseenEventsAPI();
					break;
				case ConnectionState.CONNECTING: break;
			}
			if (this.connected !== connected) this.connected = connected;
		});
		ws.setIncomingDataListener((m) => {
			var _a;
			switch (m.type) {
				case "Heartbeat":
					this.updateLastHeartbeat();
					return;
				case "IsLinkedOK":
				case "Linked": {
					const linked = m.type === "IsLinkedOK" ? m.linked : void 0;
					this.linked = linked || m.onlineGuests > 0;
					break;
				}
				case "GetSessionConfigOK":
				case "SessionConfigUpdated":
					this.handleSessionMetadataUpdated(m.metadata);
					break;
				case "Event":
					this.handleIncomingEvent(m);
					break;
			}
			if (m.id !== void 0) (_a = this.requestResolutions.get(m.id)) === null || _a === void 0 || _a(m);
		});
		this.ws = ws;
		this.http = new WalletLinkHTTP(linkAPIUrl, session.id, session.key);
	}
	/**
	* Make a connection to the server
	*/
	connect() {
		if (this.destroyed) throw new Error("instance is destroyed");
		this.ws.connect();
	}
	/**
	* Terminate connection, and mark as destroyed. To reconnect, create a new
	* instance of WalletSDKConnection
	*/
	async destroy() {
		if (this.destroyed) return;
		await this.makeRequest({
			type: "SetSessionConfig",
			id: IntNumber(this.nextReqId++),
			sessionId: this.session.id,
			metadata: { __destroyed: "1" }
		}, { timeout: 1e3 });
		this.destroyed = true;
		this.ws.disconnect();
		this.listener = void 0;
	}
	get connected() {
		return this._connected;
	}
	set connected(connected) {
		this._connected = connected;
	}
	get linked() {
		return this._linked;
	}
	set linked(linked) {
		var _a, _b;
		this._linked = linked;
		if (linked) (_a = this.onceLinked) === null || _a === void 0 || _a.call(this);
		(_b = this.listener) === null || _b === void 0 || _b.linkedUpdated(linked);
	}
	setOnceLinked(callback) {
		return new Promise((resolve) => {
			if (this.linked) callback().then(resolve);
			else this.onceLinked = () => {
				callback().then(resolve);
				this.onceLinked = void 0;
			};
		});
	}
	async handleIncomingEvent(m) {
		var _a;
		if (m.type !== "Event" || m.event !== "Web3Response") return;
		const decryptedData = await this.cipher.decrypt(m.data);
		const message = JSON.parse(decryptedData);
		if (message.type !== "WEB3_RESPONSE") return;
		const { id, response } = message;
		(_a = this.listener) === null || _a === void 0 || _a.handleWeb3ResponseMessage(id, response);
	}
	async checkUnseenEvents() {
		if (!this.connected) {
			this.shouldFetchUnseenEventsOnConnect = true;
			return;
		}
		await new Promise((resolve) => setTimeout(resolve, 250));
		try {
			await this.fetchUnseenEventsAPI();
		} catch (e) {
			console.error("Unable to check for unseen events", e);
		}
	}
	async fetchUnseenEventsAPI() {
		this.shouldFetchUnseenEventsOnConnect = false;
		(await this.http.fetchUnseenEvents()).forEach((e) => this.handleIncomingEvent(e));
	}
	/**
	* Publish an event and emit event ID when successful
	* @param event event name
	* @param unencryptedData unencrypted event data
	* @param callWebhook whether the webhook should be invoked
	* @returns a Promise that emits event ID when successful
	*/
	async publishEvent(event, unencryptedData, callWebhook = false) {
		const data = await this.cipher.encrypt(JSON.stringify(Object.assign(Object.assign({}, unencryptedData), {
			origin: location.origin,
			location: location.href,
			relaySource: "coinbaseWalletExtension" in window && window.coinbaseWalletExtension ? "injected_sdk" : "sdk"
		})));
		const message = {
			type: "PublishEvent",
			id: IntNumber(this.nextReqId++),
			sessionId: this.session.id,
			event,
			data,
			callWebhook
		};
		return this.setOnceLinked(async () => {
			const res = await this.makeRequest(message);
			if (res.type === "Fail") throw new Error(res.error || "failed to publish event");
			return res.eventId;
		});
	}
	sendData(message) {
		this.ws.sendData(JSON.stringify(message));
	}
	updateLastHeartbeat() {
		this.lastHeartbeatResponse = Date.now();
	}
	heartbeat() {
		if (Date.now() - this.lastHeartbeatResponse > HEARTBEAT_INTERVAL * 2) {
			this.ws.disconnect();
			return;
		}
		try {
			this.ws.sendData("h");
		} catch (_a) {}
	}
	async makeRequest(message, options = { timeout: REQUEST_TIMEOUT }) {
		const reqId = message.id;
		this.sendData(message);
		let timeoutId;
		return Promise.race([new Promise((_, reject) => {
			timeoutId = window.setTimeout(() => {
				reject(/* @__PURE__ */ new Error(`request ${reqId} timed out`));
			}, options.timeout);
		}), new Promise((resolve) => {
			this.requestResolutions.set(reqId, (m) => {
				clearTimeout(timeoutId);
				resolve(m);
				this.requestResolutions.delete(reqId);
			});
		})]);
	}
	async handleConnected() {
		if ((await this.makeRequest({
			type: "HostSession",
			id: IntNumber(this.nextReqId++),
			sessionId: this.session.id,
			sessionKey: this.session.key
		})).type === "Fail") return false;
		this.sendData({
			type: "IsLinked",
			id: IntNumber(this.nextReqId++),
			sessionId: this.session.id
		});
		this.sendData({
			type: "GetSessionConfig",
			id: IntNumber(this.nextReqId++),
			sessionId: this.session.id
		});
		return true;
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/RelayEventManager.js
var RelayEventManager = class {
	constructor() {
		this._nextRequestId = 0;
		this.callbacks = /* @__PURE__ */ new Map();
	}
	makeRequestId() {
		this._nextRequestId = (this._nextRequestId + 1) % 2147483647;
		const id = this._nextRequestId;
		const idStr = prepend0x(id.toString(16));
		if (this.callbacks.get(idStr)) this.callbacks.delete(idStr);
		return id;
	}
};
//#endregion
//#region node_modules/@noble/hashes/esm/_assert.js
function isBytes$3(a) {
	return a instanceof Uint8Array || a != null && typeof a === "object" && a.constructor.name === "Uint8Array";
}
function bytes(b, ...lengths) {
	if (!isBytes$3(b)) throw new Error("Uint8Array expected");
	if (lengths.length > 0 && !lengths.includes(b.length)) throw new Error(`Uint8Array expected of length ${lengths}, not of length=${b.length}`);
}
function exists(instance, checkFinished = true) {
	if (instance.destroyed) throw new Error("Hash instance has been destroyed");
	if (checkFinished && instance.finished) throw new Error("Hash#digest() has already been called");
}
function output(out, instance) {
	bytes(out);
	const min = instance.outputLen;
	if (out.length < min) throw new Error(`digestInto() expects output buffer of length at least ${min}`);
}
typeof globalThis === "object" && "crypto" in globalThis && globalThis.crypto;
//#endregion
//#region node_modules/@noble/hashes/esm/utils.js
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var createView$2 = (arr) => new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
var rotr$2 = (word, shift) => word << 32 - shift | word >>> shift;
new Uint8Array(new Uint32Array([287454020]).buffer)[0];
var hexes$3 = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
/**
* @example bytesToHex(Uint8Array.from([0xca, 0xfe, 0x01, 0x23])) // 'cafe0123'
*/
function bytesToHex$2(bytes$1) {
	bytes(bytes$1);
	let hex = "";
	for (let i = 0; i < bytes$1.length; i++) hex += hexes$3[bytes$1[i]];
	return hex;
}
/**
* @example utf8ToBytes('abc') // new Uint8Array([97, 98, 99])
*/
function utf8ToBytes$2(str) {
	if (typeof str !== "string") throw new Error(`utf8ToBytes expected string, got ${typeof str}`);
	return new Uint8Array(new TextEncoder().encode(str));
}
/**
* Normalizes (non-hex) string or Uint8Array to Uint8Array.
* Warning: when Uint8Array is passed, it would NOT get copied.
* Keep in mind for future mutable operations.
*/
function toBytes$2(data) {
	if (typeof data === "string") data = utf8ToBytes$2(data);
	bytes(data);
	return data;
}
var Hash$2 = class {
	clone() {
		return this._cloneInto();
	}
};
({}).toString;
function wrapConstructor(hashCons) {
	const hashC = (msg) => hashCons().update(toBytes$2(msg)).digest();
	const tmp = hashCons();
	hashC.outputLen = tmp.outputLen;
	hashC.blockLen = tmp.blockLen;
	hashC.create = () => hashCons();
	return hashC;
}
//#endregion
//#region node_modules/@noble/hashes/esm/_md.js
function setBigUint64$2(view, byteOffset, value, isLE) {
	if (typeof view.setBigUint64 === "function") return view.setBigUint64(byteOffset, value, isLE);
	const _32n = BigInt(32);
	const _u32_max = BigInt(4294967295);
	const wh = Number(value >> _32n & _u32_max);
	const wl = Number(value & _u32_max);
	const h = isLE ? 4 : 0;
	const l = isLE ? 0 : 4;
	view.setUint32(byteOffset + h, wh, isLE);
	view.setUint32(byteOffset + l, wl, isLE);
}
var Chi$2 = (a, b, c) => a & b ^ ~a & c;
var Maj$2 = (a, b, c) => a & b ^ a & c ^ b & c;
/**
* Merkle-Damgard hash construction base class.
* Could be used to create MD5, RIPEMD, SHA1, SHA2.
*/
var HashMD$2 = class extends Hash$2 {
	constructor(blockLen, outputLen, padOffset, isLE) {
		super();
		this.blockLen = blockLen;
		this.outputLen = outputLen;
		this.padOffset = padOffset;
		this.isLE = isLE;
		this.finished = false;
		this.length = 0;
		this.pos = 0;
		this.destroyed = false;
		this.buffer = new Uint8Array(blockLen);
		this.view = createView$2(this.buffer);
	}
	update(data) {
		exists(this);
		const { view, buffer, blockLen } = this;
		data = toBytes$2(data);
		const len = data.length;
		for (let pos = 0; pos < len;) {
			const take = Math.min(blockLen - this.pos, len - pos);
			if (take === blockLen) {
				const dataView = createView$2(data);
				for (; blockLen <= len - pos; pos += blockLen) this.process(dataView, pos);
				continue;
			}
			buffer.set(data.subarray(pos, pos + take), this.pos);
			this.pos += take;
			pos += take;
			if (this.pos === blockLen) {
				this.process(view, 0);
				this.pos = 0;
			}
		}
		this.length += data.length;
		this.roundClean();
		return this;
	}
	digestInto(out) {
		exists(this);
		output(out, this);
		this.finished = true;
		const { buffer, view, blockLen, isLE } = this;
		let { pos } = this;
		buffer[pos++] = 128;
		this.buffer.subarray(pos).fill(0);
		if (this.padOffset > blockLen - pos) {
			this.process(view, 0);
			pos = 0;
		}
		for (let i = pos; i < blockLen; i++) buffer[i] = 0;
		setBigUint64$2(view, blockLen - 8, BigInt(this.length * 8), isLE);
		this.process(view, 0);
		const oview = createView$2(out);
		const len = this.outputLen;
		if (len % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
		const outLen = len / 4;
		const state = this.get();
		if (outLen > state.length) throw new Error("_sha2: outputLen bigger than state");
		for (let i = 0; i < outLen; i++) oview.setUint32(4 * i, state[i], isLE);
	}
	digest() {
		const { buffer, outputLen } = this;
		this.digestInto(buffer);
		const res = buffer.slice(0, outputLen);
		this.destroy();
		return res;
	}
	_cloneInto(to) {
		to || (to = new this.constructor());
		to.set(...this.get());
		const { blockLen, buffer, length, finished, destroyed, pos } = this;
		to.length = length;
		to.pos = pos;
		to.finished = finished;
		to.destroyed = destroyed;
		if (length % blockLen) to.buffer.set(buffer);
		return to;
	}
};
//#endregion
//#region node_modules/@noble/hashes/esm/sha256.js
var SHA256_K$2 = /* @__PURE__ */ new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
var SHA256_IV$2 = /* @__PURE__ */ new Uint32Array([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]);
var SHA256_W$2 = /* @__PURE__ */ new Uint32Array(64);
var SHA256$2 = class extends HashMD$2 {
	constructor() {
		super(64, 32, 8, false);
		this.A = SHA256_IV$2[0] | 0;
		this.B = SHA256_IV$2[1] | 0;
		this.C = SHA256_IV$2[2] | 0;
		this.D = SHA256_IV$2[3] | 0;
		this.E = SHA256_IV$2[4] | 0;
		this.F = SHA256_IV$2[5] | 0;
		this.G = SHA256_IV$2[6] | 0;
		this.H = SHA256_IV$2[7] | 0;
	}
	get() {
		const { A, B, C, D, E, F, G, H } = this;
		return [
			A,
			B,
			C,
			D,
			E,
			F,
			G,
			H
		];
	}
	set(A, B, C, D, E, F, G, H) {
		this.A = A | 0;
		this.B = B | 0;
		this.C = C | 0;
		this.D = D | 0;
		this.E = E | 0;
		this.F = F | 0;
		this.G = G | 0;
		this.H = H | 0;
	}
	process(view, offset) {
		for (let i = 0; i < 16; i++, offset += 4) SHA256_W$2[i] = view.getUint32(offset, false);
		for (let i = 16; i < 64; i++) {
			const W15 = SHA256_W$2[i - 15];
			const W2 = SHA256_W$2[i - 2];
			const s0 = rotr$2(W15, 7) ^ rotr$2(W15, 18) ^ W15 >>> 3;
			SHA256_W$2[i] = (rotr$2(W2, 17) ^ rotr$2(W2, 19) ^ W2 >>> 10) + SHA256_W$2[i - 7] + s0 + SHA256_W$2[i - 16] | 0;
		}
		let { A, B, C, D, E, F, G, H } = this;
		for (let i = 0; i < 64; i++) {
			const sigma1 = rotr$2(E, 6) ^ rotr$2(E, 11) ^ rotr$2(E, 25);
			const T1 = H + sigma1 + Chi$2(E, F, G) + SHA256_K$2[i] + SHA256_W$2[i] | 0;
			const T2 = (rotr$2(A, 2) ^ rotr$2(A, 13) ^ rotr$2(A, 22)) + Maj$2(A, B, C) | 0;
			H = G;
			G = F;
			F = E;
			E = D + T1 | 0;
			D = C;
			C = B;
			B = A;
			A = T1 + T2 | 0;
		}
		A = A + this.A | 0;
		B = B + this.B | 0;
		C = C + this.C | 0;
		D = D + this.D | 0;
		E = E + this.E | 0;
		F = F + this.F | 0;
		G = G + this.G | 0;
		H = H + this.H | 0;
		this.set(A, B, C, D, E, F, G, H);
	}
	roundClean() {
		SHA256_W$2.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0);
		this.buffer.fill(0);
	}
};
/**
* SHA2-256 hash function
* @param message - data that would be hashed
*/
var sha256$2 = /* @__PURE__ */ wrapConstructor(() => new SHA256$2());
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/type/WalletLinkSession.js
var STORAGE_KEY_SESSION_ID = "session:id";
var STORAGE_KEY_SESSION_SECRET = "session:secret";
var STORAGE_KEY_SESSION_LINKED = "session:linked";
var WalletLinkSession = class WalletLinkSession {
	constructor(storage, id, secret, linked = false) {
		this.storage = storage;
		this.id = id;
		this.secret = secret;
		this.key = bytesToHex$2(sha256$2(`${id}, ${secret} WalletLink`));
		this._linked = !!linked;
	}
	static create(storage) {
		return new WalletLinkSession(storage, randomBytesHex(16), randomBytesHex(32)).save();
	}
	static load(storage) {
		const id = storage.getItem(STORAGE_KEY_SESSION_ID);
		const linked = storage.getItem(STORAGE_KEY_SESSION_LINKED);
		const secret = storage.getItem(STORAGE_KEY_SESSION_SECRET);
		if (id && secret) return new WalletLinkSession(storage, id, secret, linked === "1");
		return null;
	}
	get linked() {
		return this._linked;
	}
	set linked(val) {
		this._linked = val;
		this.persistLinked();
	}
	save() {
		this.storage.setItem(STORAGE_KEY_SESSION_ID, this.id);
		this.storage.setItem(STORAGE_KEY_SESSION_SECRET, this.secret);
		this.persistLinked();
		return this;
	}
	persistLinked() {
		this.storage.setItem(STORAGE_KEY_SESSION_LINKED, this._linked ? "1" : "0");
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/util.js
function isInIFrame() {
	try {
		return window.frameElement !== null;
	} catch (e) {
		return false;
	}
}
function getLocation() {
	try {
		if (isInIFrame() && window.top) return window.top.location;
		return window.location;
	} catch (e) {
		return window.location;
	}
}
function isMobileWeb() {
	var _a;
	return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test((_a = window === null || window === void 0 ? void 0 : window.navigator) === null || _a === void 0 ? void 0 : _a.userAgent);
}
function isDarkMode() {
	var _a, _b;
	return (_b = (_a = window === null || window === void 0 ? void 0 : window.matchMedia) === null || _a === void 0 ? void 0 : _a.call(window, "(prefers-color-scheme: dark)").matches) !== null && _b !== void 0 ? _b : false;
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/cssReset/cssReset-css.js
var cssReset_css_default = (() => `@namespace svg "http://www.w3.org/2000/svg";.-cbwsdk-css-reset,.-cbwsdk-css-reset *{animation:none;animation-delay:0;animation-direction:normal;animation-duration:0;animation-fill-mode:none;animation-iteration-count:1;animation-name:none;animation-play-state:running;animation-timing-function:ease;backface-visibility:visible;background:0;background-attachment:scroll;background-clip:border-box;background-color:rgba(0,0,0,0);background-image:none;background-origin:padding-box;background-position:0 0;background-position-x:0;background-position-y:0;background-repeat:repeat;background-size:auto auto;border:0;border-style:none;border-width:medium;border-color:inherit;border-bottom:0;border-bottom-color:inherit;border-bottom-left-radius:0;border-bottom-right-radius:0;border-bottom-style:none;border-bottom-width:medium;border-collapse:separate;border-image:none;border-left:0;border-left-color:inherit;border-left-style:none;border-left-width:medium;border-radius:0;border-right:0;border-right-color:inherit;border-right-style:none;border-right-width:medium;border-spacing:0;border-top:0;border-top-color:inherit;border-top-left-radius:0;border-top-right-radius:0;border-top-style:none;border-top-width:medium;box-shadow:none;box-sizing:border-box;caption-side:top;clear:none;clip:auto;color:inherit;columns:auto;column-count:auto;column-fill:balance;column-gap:normal;column-rule:medium none currentColor;column-rule-color:currentColor;column-rule-style:none;column-rule-width:none;column-span:1;column-width:auto;counter-increment:none;counter-reset:none;direction:ltr;empty-cells:show;float:none;font:normal;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,sans-serif;font-size:medium;font-style:normal;font-variant:normal;font-weight:normal;height:auto;hyphens:none;letter-spacing:normal;line-height:normal;list-style:none;list-style-image:none;list-style-position:outside;list-style-type:disc;margin:0;margin-bottom:0;margin-left:0;margin-right:0;margin-top:0;opacity:1;orphans:0;outline:0;outline-color:invert;outline-style:none;outline-width:medium;overflow:visible;overflow-x:visible;overflow-y:visible;padding:0;padding-bottom:0;padding-left:0;padding-right:0;padding-top:0;page-break-after:auto;page-break-before:auto;page-break-inside:auto;perspective:none;perspective-origin:50% 50%;pointer-events:auto;position:static;quotes:"\\201C" "\\201D" "\\2018" "\\2019";tab-size:8;table-layout:auto;text-align:inherit;text-align-last:auto;text-decoration:none;text-decoration-color:inherit;text-decoration-line:none;text-decoration-style:solid;text-indent:0;text-shadow:none;text-transform:none;transform:none;transform-style:flat;transition:none;transition-delay:0s;transition-duration:0s;transition-property:none;transition-timing-function:ease;unicode-bidi:normal;vertical-align:baseline;visibility:visible;white-space:normal;widows:0;word-spacing:normal;z-index:auto}.-cbwsdk-css-reset strong{font-weight:bold}.-cbwsdk-css-reset *{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,sans-serif;line-height:1}.-cbwsdk-css-reset [class*=container]{margin:0;padding:0}.-cbwsdk-css-reset style{display:none}`)();
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/cssReset/cssReset.js
function injectCssReset() {
	const styleEl = document.createElement("style");
	styleEl.type = "text/css";
	styleEl.appendChild(document.createTextNode(cssReset_css_default));
	document.documentElement.appendChild(styleEl);
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/Snackbar/Snackbar-css.js
var Snackbar_css_default = (() => `.-cbwsdk-css-reset .-gear-container{margin-left:16px !important;margin-right:9px !important;display:flex;align-items:center;justify-content:center;width:24px;height:24px;transition:opacity .25s}.-cbwsdk-css-reset .-gear-container *{user-select:none}.-cbwsdk-css-reset .-gear-container svg{opacity:0;position:absolute}.-cbwsdk-css-reset .-gear-icon{height:12px;width:12px;z-index:10000}.-cbwsdk-css-reset .-cbwsdk-snackbar{align-items:flex-end;display:flex;flex-direction:column;position:fixed;right:0;top:0;z-index:2147483647}.-cbwsdk-css-reset .-cbwsdk-snackbar *{user-select:none}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance{display:flex;flex-direction:column;margin:8px 16px 0 16px;overflow:visible;text-align:left;transform:translateX(0);transition:opacity .25s,transform .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header:hover .-gear-container svg{opacity:1}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header{display:flex;align-items:center;background:#fff;overflow:hidden;border:1px solid #e7ebee;box-sizing:border-box;border-radius:8px;cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header-cblogo{margin:8px 8px 8px 8px}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header *{cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header-message{color:#000;font-size:13px;line-height:1.5;user-select:none}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu{background:#fff;transition:opacity .25s ease-in-out,transform .25s linear,visibility 0s;visibility:hidden;border:1px solid #e7ebee;box-sizing:border-box;border-radius:8px;opacity:0;flex-direction:column;padding-left:8px;padding-right:8px}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:last-child{margin-bottom:8px !important}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:hover{background:#f5f7f8;border-radius:6px;transition:background .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:hover span{color:#050f19;transition:color .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:hover svg path{fill:#000;transition:fill .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item{visibility:inherit;height:35px;margin-top:8px;margin-bottom:0;display:flex;flex-direction:row;align-items:center;padding:8px;cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item *{visibility:inherit;cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover{background:rgba(223,95,103,.2);transition:background .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover *{cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover svg path{fill:#df5f67;transition:fill .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover span{color:#df5f67;transition:color .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-info{color:#aaa;font-size:13px;margin:0 8px 0 32px;position:absolute}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-hidden{opacity:0;text-align:left;transform:translateX(25%);transition:opacity .5s linear}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-expanded .-cbwsdk-snackbar-instance-menu{opacity:1;display:flex;transform:translateY(8px);visibility:visible}`)();
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/Snackbar/Snackbar.js
var cblogo = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEuNDkyIDEwLjQxOWE4LjkzIDguOTMgMCAwMTguOTMtOC45M2gxMS4xNjNhOC45MyA4LjkzIDAgMDE4LjkzIDguOTN2MTEuMTYzYTguOTMgOC45MyAwIDAxLTguOTMgOC45M0gxMC40MjJhOC45MyA4LjkzIDAgMDEtOC45My04LjkzVjEwLjQxOXoiIGZpbGw9IiMxNjUyRjAiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTEwLjQxOSAwSDIxLjU4QzI3LjMzNSAwIDMyIDQuNjY1IDMyIDEwLjQxOVYyMS41OEMzMiAyNy4zMzUgMjcuMzM1IDMyIDIxLjU4MSAzMkgxMC40MkM0LjY2NSAzMiAwIDI3LjMzNSAwIDIxLjU4MVYxMC40MkMwIDQuNjY1IDQuNjY1IDAgMTAuNDE5IDB6bTAgMS40ODhhOC45MyA4LjkzIDAgMDAtOC45MyA4LjkzdjExLjE2M2E4LjkzIDguOTMgMCAwMDguOTMgOC45M0gyMS41OGE4LjkzIDguOTMgMCAwMDguOTMtOC45M1YxMC40MmE4LjkzIDguOTMgMCAwMC04LjkzLTguOTNIMTAuNDJ6IiBmaWxsPSIjZmZmIi8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNS45OTggMjYuMDQ5Yy01LjU0OSAwLTEwLjA0Ny00LjQ5OC0xMC4wNDctMTAuMDQ3IDAtNS41NDggNC40OTgtMTAuMDQ2IDEwLjA0Ny0xMC4wNDYgNS41NDggMCAxMC4wNDYgNC40OTggMTAuMDQ2IDEwLjA0NiAwIDUuNTQ5LTQuNDk4IDEwLjA0Ny0xMC4wNDYgMTAuMDQ3eiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xMi43NjIgMTQuMjU0YzAtLjgyMi42NjctMS40ODkgMS40ODktMS40ODloMy40OTdjLjgyMiAwIDEuNDg4LjY2NiAxLjQ4OCAxLjQ4OXYzLjQ5N2MwIC44MjItLjY2NiAxLjQ4OC0xLjQ4OCAxLjQ4OGgtMy40OTdhMS40ODggMS40ODggMCAwMS0xLjQ4OS0xLjQ4OHYtMy40OTh6IiBmaWxsPSIjMTY1MkYwIi8+PC9zdmc+`;
var gearIcon = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEyIDYuNzV2LTEuNWwtMS43Mi0uNTdjLS4wOC0uMjctLjE5LS41Mi0uMzItLjc3bC44MS0xLjYyLTEuMDYtMS4wNi0xLjYyLjgxYy0uMjQtLjEzLS41LS4yNC0uNzctLjMyTDYuNzUgMGgtMS41bC0uNTcgMS43MmMtLjI3LjA4LS41My4xOS0uNzcuMzJsLTEuNjItLjgxLTEuMDYgMS4wNi44MSAxLjYyYy0uMTMuMjQtLjI0LjUtLjMyLjc3TDAgNS4yNXYxLjVsMS43Mi41N2MuMDguMjcuMTkuNTMuMzIuNzdsLS44MSAxLjYyIDEuMDYgMS4wNiAxLjYyLS44MWMuMjQuMTMuNS4yMy43Ny4zMkw1LjI1IDEyaDEuNWwuNTctMS43MmMuMjctLjA4LjUyLS4xOS43Ny0uMzJsMS42Mi44MSAxLjA2LTEuMDYtLjgxLTEuNjJjLjEzLS4yNC4yMy0uNS4zMi0uNzdMMTIgNi43NXpNNiA4LjVhMi41IDIuNSAwIDAxMC01IDIuNSAyLjUgMCAwMTAgNXoiIGZpbGw9IiMwNTBGMTkiLz48L3N2Zz4=`;
var Snackbar = class {
	constructor() {
		this.items = /* @__PURE__ */ new Map();
		this.nextItemKey = 0;
		this.root = null;
		this.darkMode = isDarkMode();
	}
	attach(el) {
		this.root = document.createElement("div");
		this.root.className = "-cbwsdk-snackbar-root";
		el.appendChild(this.root);
		this.render();
	}
	presentItem(itemProps) {
		const key = this.nextItemKey++;
		this.items.set(key, itemProps);
		this.render();
		return () => {
			this.items.delete(key);
			this.render();
		};
	}
	clear() {
		this.items.clear();
		this.render();
	}
	render() {
		if (!this.root) return;
		B$5(_$4("div", null, _$4(SnackbarContainer, { darkMode: this.darkMode }, Array.from(this.items.entries()).map(([key, itemProps]) => _$4(SnackbarInstance, Object.assign({}, itemProps, { key }))))), this.root);
	}
};
var SnackbarContainer = (props) => _$4("div", { class: clsx("-cbwsdk-snackbar-container") }, _$4("style", null, Snackbar_css_default), _$4("div", { class: "-cbwsdk-snackbar" }, props.children));
var SnackbarInstance = ({ autoExpand, message, menuItems }) => {
	const [hidden, setHidden] = h$2(true);
	const [expanded, setExpanded] = h$2(autoExpand !== null && autoExpand !== void 0 ? autoExpand : false);
	y$4(() => {
		const timers = [window.setTimeout(() => {
			setHidden(false);
		}, 1), window.setTimeout(() => {
			setExpanded(true);
		}, 1e4)];
		return () => {
			timers.forEach(window.clearTimeout);
		};
	});
	const toggleExpanded = () => {
		setExpanded(!expanded);
	};
	return _$4("div", { class: clsx("-cbwsdk-snackbar-instance", hidden && "-cbwsdk-snackbar-instance-hidden", expanded && "-cbwsdk-snackbar-instance-expanded") }, _$4("div", {
		class: "-cbwsdk-snackbar-instance-header",
		onClick: toggleExpanded
	}, _$4("img", {
		src: cblogo,
		class: "-cbwsdk-snackbar-instance-header-cblogo"
	}), " ", _$4("div", { class: "-cbwsdk-snackbar-instance-header-message" }, message), _$4("div", { class: "-gear-container" }, !expanded && _$4("svg", {
		width: "24",
		height: "24",
		viewBox: "0 0 24 24",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg"
	}, _$4("circle", {
		cx: "12",
		cy: "12",
		r: "12",
		fill: "#F5F7F8"
	})), _$4("img", {
		src: gearIcon,
		class: "-gear-icon",
		title: "Expand"
	}))), menuItems && menuItems.length > 0 && _$4("div", { class: "-cbwsdk-snackbar-instance-menu" }, menuItems.map((action, i) => _$4("div", {
		class: clsx("-cbwsdk-snackbar-instance-menu-item", action.isRed && "-cbwsdk-snackbar-instance-menu-item-is-red"),
		onClick: action.onClick,
		key: i
	}, _$4("svg", {
		width: action.svgWidth,
		height: action.svgHeight,
		viewBox: "0 0 10 11",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg"
	}, _$4("path", {
		"fill-rule": action.defaultFillRule,
		"clip-rule": action.defaultClipRule,
		d: action.path,
		fill: "#AAAAAA"
	})), _$4("span", { class: clsx("-cbwsdk-snackbar-instance-menu-item-info", action.isRed && "-cbwsdk-snackbar-instance-menu-item-info-is-red") }, action.info)))));
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/WalletLinkRelayUI.js
var RETRY_SVG_PATH = "M5.00008 0.96875C6.73133 0.96875 8.23758 1.94375 9.00008 3.375L10.0001 2.375V5.5H9.53133H7.96883H6.87508L7.80633 4.56875C7.41258 3.3875 6.31258 2.53125 5.00008 2.53125C3.76258 2.53125 2.70633 3.2875 2.25633 4.36875L0.812576 3.76875C1.50008 2.125 3.11258 0.96875 5.00008 0.96875ZM2.19375 6.43125C2.5875 7.6125 3.6875 8.46875 5 8.46875C6.2375 8.46875 7.29375 7.7125 7.74375 6.63125L9.1875 7.23125C8.5 8.875 6.8875 10.0312 5 10.0312C3.26875 10.0312 1.7625 9.05625 1 7.625L0 8.625V5.5H0.46875H2.03125H3.125L2.19375 6.43125Z";
var WalletLinkRelayUI = class {
	constructor() {
		this.attached = false;
		this.snackbar = new Snackbar();
	}
	attach() {
		if (this.attached) throw new Error("Coinbase Wallet SDK UI is already attached");
		const el = document.documentElement;
		const container = document.createElement("div");
		container.className = "-cbwsdk-css-reset";
		el.appendChild(container);
		this.snackbar.attach(container);
		this.attached = true;
		injectCssReset();
	}
	showConnecting(options) {
		let snackbarProps;
		if (options.isUnlinkedErrorState) snackbarProps = {
			autoExpand: true,
			message: "Connection lost",
			menuItems: [{
				isRed: false,
				info: "Reset connection",
				svgWidth: "10",
				svgHeight: "11",
				path: "M5.00008 0.96875C6.73133 0.96875 8.23758 1.94375 9.00008 3.375L10.0001 2.375V5.5H9.53133H7.96883H6.87508L7.80633 4.56875C7.41258 3.3875 6.31258 2.53125 5.00008 2.53125C3.76258 2.53125 2.70633 3.2875 2.25633 4.36875L0.812576 3.76875C1.50008 2.125 3.11258 0.96875 5.00008 0.96875ZM2.19375 6.43125C2.5875 7.6125 3.6875 8.46875 5 8.46875C6.2375 8.46875 7.29375 7.7125 7.74375 6.63125L9.1875 7.23125C8.5 8.875 6.8875 10.0312 5 10.0312C3.26875 10.0312 1.7625 9.05625 1 7.625L0 8.625V5.5H0.46875H2.03125H3.125L2.19375 6.43125Z",
				defaultFillRule: "evenodd",
				defaultClipRule: "evenodd",
				onClick: options.onResetConnection
			}]
		};
		else snackbarProps = {
			message: "Confirm on phone",
			menuItems: [{
				isRed: true,
				info: "Cancel transaction",
				svgWidth: "11",
				svgHeight: "11",
				path: "M10.3711 1.52346L9.21775 0.370117L5.37109 4.21022L1.52444 0.370117L0.371094 1.52346L4.2112 5.37012L0.371094 9.21677L1.52444 10.3701L5.37109 6.53001L9.21775 10.3701L10.3711 9.21677L6.53099 5.37012L10.3711 1.52346Z",
				defaultFillRule: "inherit",
				defaultClipRule: "inherit",
				onClick: options.onCancel
			}, {
				isRed: false,
				info: "Reset connection",
				svgWidth: "10",
				svgHeight: "11",
				path: RETRY_SVG_PATH,
				defaultFillRule: "evenodd",
				defaultClipRule: "evenodd",
				onClick: options.onResetConnection
			}]
		};
		return this.snackbar.presentItem(snackbarProps);
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/RedirectDialog/RedirectDialog-css.js
var RedirectDialog_css_default = (() => `.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-backdrop{position:fixed;top:0;left:0;right:0;bottom:0;transition:opacity .25s;background-color:rgba(10,11,13,.5)}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-backdrop-hidden{opacity:0}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box{display:block;position:fixed;top:50%;left:50%;transform:translate(-50%, -50%);padding:20px;border-radius:8px;background-color:#fff;color:#0a0b0d}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box p{display:block;font-weight:400;font-size:14px;line-height:20px;padding-bottom:12px;color:#5b636e}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box button{appearance:none;border:none;background:none;color:#0052ff;padding:0;text-decoration:none;display:block;font-weight:600;font-size:16px;line-height:24px}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.dark{background-color:#0a0b0d;color:#fff}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.dark button{color:#0052ff}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.light{background-color:#fff;color:#0a0b0d}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.light button{color:#0052ff}`)();
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/RedirectDialog/RedirectDialog.js
var RedirectDialog = class {
	constructor() {
		this.root = null;
		this.darkMode = isDarkMode();
	}
	attach() {
		const el = document.documentElement;
		this.root = document.createElement("div");
		this.root.className = "-cbwsdk-css-reset";
		el.appendChild(this.root);
		injectCssReset();
	}
	present(props) {
		this.render(props);
	}
	clear() {
		this.render(null);
	}
	render(props) {
		if (!this.root) return;
		B$5(null, this.root);
		if (!props) return;
		B$5(_$4(RedirectDialogContent, Object.assign({}, props, {
			onDismiss: () => {
				this.clear();
			},
			darkMode: this.darkMode
		})), this.root);
	}
};
var RedirectDialogContent = ({ title, buttonText, darkMode, onButtonClick, onDismiss }) => {
	const theme = darkMode ? "dark" : "light";
	return _$4(SnackbarContainer, { darkMode }, _$4("div", { class: "-cbwsdk-redirect-dialog" }, _$4("style", null, RedirectDialog_css_default), _$4("div", {
		class: "-cbwsdk-redirect-dialog-backdrop",
		onClick: onDismiss
	}), _$4("div", { class: clsx("-cbwsdk-redirect-dialog-box", theme) }, _$4("p", null, title), _$4("button", { onClick: onButtonClick }, buttonText))));
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/constants.js
var CB_KEYS_URL = "https://keys.coinbase.com/connect";
var CB_WALLET_RPC_URL = "https://rpc.wallet.coinbase.com";
var WALLETLINK_URL = "https://www.walletlink.org";
var CBW_MOBILE_DEEPLINK_URL = "https://go.cb-w.com/walletlink";
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/WLMobileRelayUI.js
var WLMobileRelayUI = class {
	constructor() {
		this.attached = false;
		this.redirectDialog = new RedirectDialog();
	}
	attach() {
		if (this.attached) throw new Error("Coinbase Wallet SDK UI is already attached");
		this.redirectDialog.attach();
		this.attached = true;
	}
	redirectToCoinbaseWallet(walletLinkUrl) {
		const url = new URL(CBW_MOBILE_DEEPLINK_URL);
		url.searchParams.append("redirect_url", getLocation().href);
		if (walletLinkUrl) url.searchParams.append("wl_url", walletLinkUrl);
		const anchorTag = document.createElement("a");
		anchorTag.target = "cbw-opener";
		anchorTag.href = url.href;
		anchorTag.rel = "noreferrer noopener";
		anchorTag.click();
	}
	openCoinbaseWalletDeeplink(walletLinkUrl) {
		this.redirectDialog.present({
			title: "Redirecting to Coinbase Wallet...",
			buttonText: "Open",
			onButtonClick: () => {
				this.redirectToCoinbaseWallet(walletLinkUrl);
			}
		});
		setTimeout(() => {
			this.redirectToCoinbaseWallet(walletLinkUrl);
		}, 99);
	}
	showConnecting(_options) {
		return () => {
			this.redirectDialog.clear();
		};
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/WalletLinkRelay.js
var WalletLinkRelay = class WalletLinkRelay {
	constructor(options) {
		this.chainCallbackParams = {
			chainId: "",
			jsonRpcUrl: ""
		};
		this.isMobileWeb = isMobileWeb();
		this.linkedUpdated = (linked) => {
			this.isLinked = linked;
			const cachedAddresses = this.storage.getItem(LOCAL_STORAGE_ADDRESSES_KEY);
			if (linked) this._session.linked = linked;
			this.isUnlinkedErrorState = false;
			if (cachedAddresses) {
				const addresses = cachedAddresses.split(" ");
				const wasConnectedViaStandalone = this.storage.getItem("IsStandaloneSigning") === "true";
				if (addresses[0] !== "" && !linked && this._session.linked && !wasConnectedViaStandalone) this.isUnlinkedErrorState = true;
			}
		};
		this.metadataUpdated = (key, value) => {
			this.storage.setItem(key, value);
		};
		this.chainUpdated = (chainId, jsonRpcUrl) => {
			if (this.chainCallbackParams.chainId === chainId && this.chainCallbackParams.jsonRpcUrl === jsonRpcUrl) return;
			this.chainCallbackParams = {
				chainId,
				jsonRpcUrl
			};
			if (this.chainCallback) this.chainCallback(jsonRpcUrl, Number.parseInt(chainId, 10));
		};
		this.accountUpdated = (selectedAddress) => {
			if (this.accountsCallback) this.accountsCallback([selectedAddress]);
			if (WalletLinkRelay.accountRequestCallbackIds.size > 0) {
				Array.from(WalletLinkRelay.accountRequestCallbackIds.values()).forEach((id) => {
					this.invokeCallback(id, {
						method: "requestEthereumAccounts",
						result: [selectedAddress]
					});
				});
				WalletLinkRelay.accountRequestCallbackIds.clear();
			}
		};
		this.resetAndReload = this.resetAndReload.bind(this);
		this.linkAPIUrl = options.linkAPIUrl;
		this.storage = options.storage;
		this.metadata = options.metadata;
		this.accountsCallback = options.accountsCallback;
		this.chainCallback = options.chainCallback;
		const { session, ui, connection } = this.subscribe();
		this._session = session;
		this.connection = connection;
		this.relayEventManager = new RelayEventManager();
		this.ui = ui;
		this.ui.attach();
	}
	subscribe() {
		const session = WalletLinkSession.load(this.storage) || WalletLinkSession.create(this.storage);
		const { linkAPIUrl } = this;
		const connection = new WalletLinkConnection({
			session,
			linkAPIUrl,
			listener: this
		});
		const ui = this.isMobileWeb ? new WLMobileRelayUI() : new WalletLinkRelayUI();
		connection.connect();
		return {
			session,
			ui,
			connection
		};
	}
	resetAndReload() {
		this.connection.destroy().then(() => {
			/**
			* Only clear storage if the session id we have in memory matches the one on disk
			* Otherwise, in the case where we have 2 tabs, another tab might have cleared
			* storage already.  In that case if we clear storage again, the user will be in
			* a state where the first tab allows the user to connect but the session that
			* was used isn't persisted.  This leaves the user in a state where they aren't
			* connected to the mobile app.
			*/
			const storedSession = WalletLinkSession.load(this.storage);
			if ((storedSession === null || storedSession === void 0 ? void 0 : storedSession.id) === this._session.id) ScopedLocalStorage.clearAll();
			document.location.reload();
		}).catch((_) => {});
	}
	signEthereumTransaction(params) {
		return this.sendRequest({
			method: "signEthereumTransaction",
			params: {
				fromAddress: params.fromAddress,
				toAddress: params.toAddress,
				weiValue: bigIntStringFromBigInt(params.weiValue),
				data: hexStringFromBuffer(params.data, true),
				nonce: params.nonce,
				gasPriceInWei: params.gasPriceInWei ? bigIntStringFromBigInt(params.gasPriceInWei) : null,
				maxFeePerGas: params.gasPriceInWei ? bigIntStringFromBigInt(params.gasPriceInWei) : null,
				maxPriorityFeePerGas: params.gasPriceInWei ? bigIntStringFromBigInt(params.gasPriceInWei) : null,
				gasLimit: params.gasLimit ? bigIntStringFromBigInt(params.gasLimit) : null,
				chainId: params.chainId,
				shouldSubmit: false
			}
		});
	}
	signAndSubmitEthereumTransaction(params) {
		return this.sendRequest({
			method: "signEthereumTransaction",
			params: {
				fromAddress: params.fromAddress,
				toAddress: params.toAddress,
				weiValue: bigIntStringFromBigInt(params.weiValue),
				data: hexStringFromBuffer(params.data, true),
				nonce: params.nonce,
				gasPriceInWei: params.gasPriceInWei ? bigIntStringFromBigInt(params.gasPriceInWei) : null,
				maxFeePerGas: params.maxFeePerGas ? bigIntStringFromBigInt(params.maxFeePerGas) : null,
				maxPriorityFeePerGas: params.maxPriorityFeePerGas ? bigIntStringFromBigInt(params.maxPriorityFeePerGas) : null,
				gasLimit: params.gasLimit ? bigIntStringFromBigInt(params.gasLimit) : null,
				chainId: params.chainId,
				shouldSubmit: true
			}
		});
	}
	submitEthereumTransaction(signedTransaction, chainId) {
		return this.sendRequest({
			method: "submitEthereumTransaction",
			params: {
				signedTransaction: hexStringFromBuffer(signedTransaction, true),
				chainId
			}
		});
	}
	getWalletLinkSession() {
		return this._session;
	}
	sendRequest(request) {
		let hideSnackbarItem = null;
		const id = randomBytesHex(8);
		const cancel = (error) => {
			this.publishWeb3RequestCanceledEvent(id);
			this.handleErrorResponse(id, request.method, error);
			hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
		};
		return new Promise((resolve, reject) => {
			hideSnackbarItem = this.ui.showConnecting({
				isUnlinkedErrorState: this.isUnlinkedErrorState,
				onCancel: cancel,
				onResetConnection: this.resetAndReload
			});
			this.relayEventManager.callbacks.set(id, (response) => {
				hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
				if (isErrorResponse(response)) return reject(new Error(response.errorMessage));
				resolve(response);
			});
			this.publishWeb3RequestEvent(id, request);
		});
	}
	publishWeb3RequestEvent(id, request) {
		const message = {
			type: "WEB3_REQUEST",
			id,
			request
		};
		this.publishEvent("Web3Request", message, true).then((_) => {}).catch((err) => {
			this.handleWeb3ResponseMessage(message.id, {
				method: request.method,
				errorMessage: err.message
			});
		});
		if (this.isMobileWeb) this.openCoinbaseWalletDeeplink(request.method);
	}
	openCoinbaseWalletDeeplink(method) {
		if (!(this.ui instanceof WLMobileRelayUI)) return;
		switch (method) {
			case "requestEthereumAccounts":
			case "switchEthereumChain": return;
			default:
				window.addEventListener("blur", () => {
					window.addEventListener("focus", () => {
						this.connection.checkUnseenEvents();
					}, { once: true });
				}, { once: true });
				this.ui.openCoinbaseWalletDeeplink();
				break;
		}
	}
	publishWeb3RequestCanceledEvent(id) {
		const message = {
			type: "WEB3_REQUEST_CANCELED",
			id
		};
		this.publishEvent("Web3RequestCanceled", message, false).then();
	}
	publishEvent(event, message, callWebhook) {
		return this.connection.publishEvent(event, message, callWebhook);
	}
	handleWeb3ResponseMessage(id, response) {
		if (response.method === "requestEthereumAccounts") {
			WalletLinkRelay.accountRequestCallbackIds.forEach((id) => this.invokeCallback(id, response));
			WalletLinkRelay.accountRequestCallbackIds.clear();
			return;
		}
		this.invokeCallback(id, response);
	}
	handleErrorResponse(id, method, error) {
		var _a;
		const errorMessage = (_a = error === null || error === void 0 ? void 0 : error.message) !== null && _a !== void 0 ? _a : "Unspecified error message.";
		this.handleWeb3ResponseMessage(id, {
			method,
			errorMessage
		});
	}
	invokeCallback(id, response) {
		const callback = this.relayEventManager.callbacks.get(id);
		if (callback) {
			callback(response);
			this.relayEventManager.callbacks.delete(id);
		}
	}
	requestEthereumAccounts() {
		const { appName, appLogoUrl } = this.metadata;
		const request = {
			method: "requestEthereumAccounts",
			params: {
				appName,
				appLogoUrl
			}
		};
		const id = randomBytesHex(8);
		return new Promise((resolve, reject) => {
			this.relayEventManager.callbacks.set(id, (response) => {
				if (isErrorResponse(response)) return reject(new Error(response.errorMessage));
				resolve(response);
			});
			WalletLinkRelay.accountRequestCallbackIds.add(id);
			this.publishWeb3RequestEvent(id, request);
		});
	}
	watchAsset(type, address, symbol, decimals, image, chainId) {
		const request = {
			method: "watchAsset",
			params: {
				type,
				options: {
					address,
					symbol,
					decimals,
					image
				},
				chainId
			}
		};
		let hideSnackbarItem = null;
		const id = randomBytesHex(8);
		const cancel = (error) => {
			this.publishWeb3RequestCanceledEvent(id);
			this.handleErrorResponse(id, request.method, error);
			hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
		};
		hideSnackbarItem = this.ui.showConnecting({
			isUnlinkedErrorState: this.isUnlinkedErrorState,
			onCancel: cancel,
			onResetConnection: this.resetAndReload
		});
		return new Promise((resolve, reject) => {
			this.relayEventManager.callbacks.set(id, (response) => {
				hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
				if (isErrorResponse(response)) return reject(new Error(response.errorMessage));
				resolve(response);
			});
			this.publishWeb3RequestEvent(id, request);
		});
	}
	addEthereumChain(chainId, rpcUrls, iconUrls, blockExplorerUrls, chainName, nativeCurrency) {
		const request = {
			method: "addEthereumChain",
			params: {
				chainId,
				rpcUrls,
				blockExplorerUrls,
				chainName,
				iconUrls,
				nativeCurrency
			}
		};
		let hideSnackbarItem = null;
		const id = randomBytesHex(8);
		const cancel = (error) => {
			this.publishWeb3RequestCanceledEvent(id);
			this.handleErrorResponse(id, request.method, error);
			hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
		};
		hideSnackbarItem = this.ui.showConnecting({
			isUnlinkedErrorState: this.isUnlinkedErrorState,
			onCancel: cancel,
			onResetConnection: this.resetAndReload
		});
		return new Promise((resolve, reject) => {
			this.relayEventManager.callbacks.set(id, (response) => {
				hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
				if (isErrorResponse(response)) return reject(new Error(response.errorMessage));
				resolve(response);
			});
			this.publishWeb3RequestEvent(id, request);
		});
	}
	switchEthereumChain(chainId, address) {
		const request = {
			method: "switchEthereumChain",
			params: Object.assign({ chainId }, { address })
		};
		let hideSnackbarItem = null;
		const id = randomBytesHex(8);
		const cancel = (error) => {
			this.publishWeb3RequestCanceledEvent(id);
			this.handleErrorResponse(id, request.method, error);
			hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
		};
		hideSnackbarItem = this.ui.showConnecting({
			isUnlinkedErrorState: this.isUnlinkedErrorState,
			onCancel: cancel,
			onResetConnection: this.resetAndReload
		});
		return new Promise((resolve, reject) => {
			this.relayEventManager.callbacks.set(id, (response) => {
				hideSnackbarItem === null || hideSnackbarItem === void 0 || hideSnackbarItem();
				if (isErrorResponse(response) && response.errorCode) return reject(standardErrors.provider.custom({
					code: response.errorCode,
					message: `Unrecognized chain ID. Try adding the chain using addEthereumChain first.`
				}));
				else if (isErrorResponse(response)) return reject(new Error(response.errorMessage));
				resolve(response);
			});
			this.publishWeb3RequestEvent(id, request);
		});
	}
};
WalletLinkRelay.accountRequestCallbackIds = /* @__PURE__ */ new Set();
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/WalletLinkSigner.js
var DEFAULT_CHAIN_ID_KEY = "DefaultChainId";
var DEFAULT_JSON_RPC_URL = "DefaultJsonRpcUrl";
var WalletLinkSigner = class {
	constructor(options) {
		this._relay = null;
		this._addresses = [];
		this.metadata = options.metadata;
		this._storage = new ScopedLocalStorage("walletlink", WALLETLINK_URL);
		this.callback = options.callback || null;
		const cachedAddresses = this._storage.getItem(LOCAL_STORAGE_ADDRESSES_KEY);
		if (cachedAddresses) {
			const addresses = cachedAddresses.split(" ");
			if (addresses[0] !== "") this._addresses = addresses.map((address) => ensureAddressString(address));
		}
		this.initializeRelay();
	}
	getSession() {
		const { id, secret } = this.initializeRelay().getWalletLinkSession();
		return {
			id,
			secret
		};
	}
	async handshake() {
		await this._eth_requestAccounts();
	}
	get selectedAddress() {
		return this._addresses[0] || void 0;
	}
	get jsonRpcUrl() {
		var _a;
		return (_a = this._storage.getItem(DEFAULT_JSON_RPC_URL)) !== null && _a !== void 0 ? _a : void 0;
	}
	set jsonRpcUrl(value) {
		this._storage.setItem(DEFAULT_JSON_RPC_URL, value);
	}
	updateProviderInfo(jsonRpcUrl, chainId) {
		var _a;
		this.jsonRpcUrl = jsonRpcUrl;
		const originalChainId = this.getChainId();
		this._storage.setItem(DEFAULT_CHAIN_ID_KEY, chainId.toString(10));
		if (ensureIntNumber(chainId) !== originalChainId) (_a = this.callback) === null || _a === void 0 || _a.call(this, "chainChanged", hexStringFromNumber(chainId));
	}
	async watchAsset(params) {
		const request = Array.isArray(params) ? params[0] : params;
		if (!request.type) throw standardErrors.rpc.invalidParams("Type is required");
		if ((request === null || request === void 0 ? void 0 : request.type) !== "ERC20") throw standardErrors.rpc.invalidParams(`Asset of type '${request.type}' is not supported`);
		if (!(request === null || request === void 0 ? void 0 : request.options)) throw standardErrors.rpc.invalidParams("Options are required");
		if (!(request === null || request === void 0 ? void 0 : request.options.address)) throw standardErrors.rpc.invalidParams("Address is required");
		const chainId = this.getChainId();
		const { address, symbol, image, decimals } = request.options;
		const result = await this.initializeRelay().watchAsset(request.type, address, symbol, decimals, image, chainId === null || chainId === void 0 ? void 0 : chainId.toString());
		if (isErrorResponse(result)) return false;
		return !!result.result;
	}
	async addEthereumChain(params) {
		var _a, _b;
		const request = params[0];
		if (((_a = request.rpcUrls) === null || _a === void 0 ? void 0 : _a.length) === 0) throw standardErrors.rpc.invalidParams("please pass in at least 1 rpcUrl");
		if (!request.chainName || request.chainName.trim() === "") throw standardErrors.rpc.invalidParams("chainName is a required field");
		if (!request.nativeCurrency) throw standardErrors.rpc.invalidParams("nativeCurrency is a required field");
		const chainIdNumber = Number.parseInt(request.chainId, 16);
		if (chainIdNumber === this.getChainId()) return false;
		const relay = this.initializeRelay();
		const { rpcUrls = [], blockExplorerUrls = [], chainName, iconUrls = [], nativeCurrency } = request;
		const res = await relay.addEthereumChain(chainIdNumber.toString(), rpcUrls, iconUrls, blockExplorerUrls, chainName, nativeCurrency);
		if (isErrorResponse(res)) return false;
		if (((_b = res.result) === null || _b === void 0 ? void 0 : _b.isApproved) === true) {
			this.updateProviderInfo(rpcUrls[0], chainIdNumber);
			return null;
		}
		throw standardErrors.rpc.internal("unable to add ethereum chain");
	}
	async switchEthereumChain(params) {
		const request = params[0];
		const chainId = Number.parseInt(request.chainId, 16);
		const res = await this.initializeRelay().switchEthereumChain(chainId.toString(10), this.selectedAddress || void 0);
		if (isErrorResponse(res)) throw res;
		const switchResponse = res.result;
		if (switchResponse.isApproved && switchResponse.rpcUrl.length > 0) this.updateProviderInfo(switchResponse.rpcUrl, chainId);
		return null;
	}
	async cleanup() {
		this.callback = null;
		if (this._relay) this._relay.resetAndReload();
		this._storage.clear();
	}
	_setAddresses(addresses, _) {
		var _a;
		if (!Array.isArray(addresses)) throw new Error("addresses is not an array");
		const newAddresses = addresses.map((address) => ensureAddressString(address));
		if (JSON.stringify(newAddresses) === JSON.stringify(this._addresses)) return;
		this._addresses = newAddresses;
		(_a = this.callback) === null || _a === void 0 || _a.call(this, "accountsChanged", newAddresses);
		this._storage.setItem(LOCAL_STORAGE_ADDRESSES_KEY, newAddresses.join(" "));
	}
	async request(request) {
		const params = request.params || [];
		switch (request.method) {
			case "eth_accounts": return [...this._addresses];
			case "eth_coinbase": return this.selectedAddress || null;
			case "net_version": return this.getChainId().toString(10);
			case "eth_chainId": return hexStringFromNumber(this.getChainId());
			case "eth_requestAccounts": return this._eth_requestAccounts();
			case "eth_ecRecover":
			case "personal_ecRecover": return this.ecRecover(request);
			case "personal_sign": return this.personalSign(request);
			case "eth_signTransaction": return this._eth_signTransaction(params);
			case "eth_sendRawTransaction": return this._eth_sendRawTransaction(params);
			case "eth_sendTransaction": return this._eth_sendTransaction(params);
			case "eth_signTypedData_v1":
			case "eth_signTypedData_v3":
			case "eth_signTypedData_v4":
			case "eth_signTypedData": return this.signTypedData(request);
			case "wallet_addEthereumChain": return this.addEthereumChain(params);
			case "wallet_switchEthereumChain": return this.switchEthereumChain(params);
			case "wallet_watchAsset": return this.watchAsset(params);
			default:
				if (!this.jsonRpcUrl) throw standardErrors.rpc.internal("No RPC URL set for chain");
				return fetchRPCRequest(request, this.jsonRpcUrl);
		}
	}
	_ensureKnownAddress(addressString) {
		const addressStr = ensureAddressString(addressString);
		if (!this._addresses.map((address) => ensureAddressString(address)).includes(addressStr)) throw new Error("Unknown Ethereum address");
	}
	_prepareTransactionParams(tx) {
		const fromAddress = tx.from ? ensureAddressString(tx.from) : this.selectedAddress;
		if (!fromAddress) throw new Error("Ethereum address is unavailable");
		this._ensureKnownAddress(fromAddress);
		return {
			fromAddress,
			toAddress: tx.to ? ensureAddressString(tx.to) : null,
			weiValue: tx.value != null ? ensureBigInt(tx.value) : BigInt(0),
			data: tx.data ? ensureBuffer(tx.data) : Buffer.alloc(0),
			nonce: tx.nonce != null ? ensureIntNumber(tx.nonce) : null,
			gasPriceInWei: tx.gasPrice != null ? ensureBigInt(tx.gasPrice) : null,
			maxFeePerGas: tx.maxFeePerGas != null ? ensureBigInt(tx.maxFeePerGas) : null,
			maxPriorityFeePerGas: tx.maxPriorityFeePerGas != null ? ensureBigInt(tx.maxPriorityFeePerGas) : null,
			gasLimit: tx.gas != null ? ensureBigInt(tx.gas) : null,
			chainId: tx.chainId ? ensureIntNumber(tx.chainId) : this.getChainId()
		};
	}
	async ecRecover(request) {
		const { method, params } = request;
		if (!Array.isArray(params)) throw standardErrors.rpc.invalidParams();
		const res = await this.initializeRelay().sendRequest({
			method: "ethereumAddressFromSignedMessage",
			params: {
				message: encodeToHexString(params[0]),
				signature: encodeToHexString(params[1]),
				addPrefix: method === "personal_ecRecover"
			}
		});
		if (isErrorResponse(res)) throw res;
		return res.result;
	}
	getChainId() {
		var _a;
		return Number.parseInt((_a = this._storage.getItem(DEFAULT_CHAIN_ID_KEY)) !== null && _a !== void 0 ? _a : "1", 10);
	}
	async _eth_requestAccounts() {
		var _a, _b;
		if (this._addresses.length > 0) {
			(_a = this.callback) === null || _a === void 0 || _a.call(this, "connect", { chainId: hexStringFromNumber(this.getChainId()) });
			return this._addresses;
		}
		const res = await this.initializeRelay().requestEthereumAccounts();
		if (isErrorResponse(res)) throw res;
		if (!res.result) throw new Error("accounts received is empty");
		this._setAddresses(res.result);
		(_b = this.callback) === null || _b === void 0 || _b.call(this, "connect", { chainId: hexStringFromNumber(this.getChainId()) });
		return this._addresses;
	}
	async personalSign({ params }) {
		if (!Array.isArray(params)) throw standardErrors.rpc.invalidParams();
		const address = params[1];
		const rawData = params[0];
		this._ensureKnownAddress(address);
		const res = await this.initializeRelay().sendRequest({
			method: "signEthereumMessage",
			params: {
				address: ensureAddressString(address),
				message: encodeToHexString(rawData),
				addPrefix: true,
				typedDataJson: null
			}
		});
		if (isErrorResponse(res)) throw res;
		return res.result;
	}
	async _eth_signTransaction(params) {
		const tx = this._prepareTransactionParams(params[0] || {});
		const res = await this.initializeRelay().signEthereumTransaction(tx);
		if (isErrorResponse(res)) throw res;
		return res.result;
	}
	async _eth_sendRawTransaction(params) {
		const signedTransaction = ensureBuffer(params[0]);
		const res = await this.initializeRelay().submitEthereumTransaction(signedTransaction, this.getChainId());
		if (isErrorResponse(res)) throw res;
		return res.result;
	}
	async _eth_sendTransaction(params) {
		const tx = this._prepareTransactionParams(params[0] || {});
		const res = await this.initializeRelay().signAndSubmitEthereumTransaction(tx);
		if (isErrorResponse(res)) throw res;
		return res.result;
	}
	async signTypedData(request) {
		const { method, params } = request;
		if (!Array.isArray(params)) throw standardErrors.rpc.invalidParams();
		const encode = (input) => {
			return hexStringFromBuffer({
				eth_signTypedData_v1: import_eth_eip712_util.default.hashForSignTypedDataLegacy,
				eth_signTypedData_v3: import_eth_eip712_util.default.hashForSignTypedData_v3,
				eth_signTypedData_v4: import_eth_eip712_util.default.hashForSignTypedData_v4,
				eth_signTypedData: import_eth_eip712_util.default.hashForSignTypedData_v4
			}[method]({ data: ensureParsedJSONObject(input) }), true);
		};
		const address = params[method === "eth_signTypedData_v1" ? 1 : 0];
		const rawData = params[method === "eth_signTypedData_v1" ? 0 : 1];
		this._ensureKnownAddress(address);
		const res = await this.initializeRelay().sendRequest({
			method: "signEthereumMessage",
			params: {
				address: ensureAddressString(address),
				message: encode(rawData),
				typedDataJson: JSON.stringify(rawData, null, 2),
				addPrefix: false
			}
		});
		if (isErrorResponse(res)) throw res;
		return res.result;
	}
	initializeRelay() {
		if (!this._relay) this._relay = new WalletLinkRelay({
			linkAPIUrl: WALLETLINK_URL,
			storage: this._storage,
			metadata: this.metadata,
			accountsCallback: this._setAddresses.bind(this),
			chainCallback: this.updateProviderInfo.bind(this)
		});
		return this._relay;
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/sign/util.js
var SIGNER_TYPE_KEY = "SignerType";
var storage = new ScopedLocalStorage("CBWSDK", "SignerConfigurator");
function loadSignerType() {
	return storage.getItem(SIGNER_TYPE_KEY);
}
function storeSignerType(signerType) {
	storage.setItem(SIGNER_TYPE_KEY, signerType);
}
async function fetchSignerType(params) {
	const { communicator, metadata, handshakeRequest, callback } = params;
	listenForWalletLinkSessionRequest(communicator, metadata, callback).catch(() => {});
	const request = {
		id: crypto.randomUUID(),
		event: "selectSignerType",
		data: Object.assign(Object.assign({}, params.preference), { handshakeRequest })
	};
	const { data } = await communicator.postRequestAndWaitForResponse(request);
	return data;
}
function createSigner(params) {
	const { signerType, metadata, communicator, callback } = params;
	switch (signerType) {
		case "scw": return new SCWSigner({
			metadata,
			callback,
			communicator
		});
		case "walletlink": return new WalletLinkSigner({
			metadata,
			callback
		});
	}
}
async function listenForWalletLinkSessionRequest(communicator, metadata, callback) {
	await communicator.onMessage(({ event }) => event === "WalletLinkSessionRequest");
	const walletlink = new WalletLinkSigner({
		metadata,
		callback
	});
	communicator.postMessage({
		event: "WalletLinkUpdate",
		data: { session: walletlink.getSession() }
	});
	await walletlink.handshake();
	communicator.postMessage({
		event: "WalletLinkUpdate",
		data: { connected: true }
	});
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/util/checkCrossOriginOpenerPolicy.js
var COOP_ERROR_MESSAGE = `Coinbase Wallet SDK requires the Cross-Origin-Opener-Policy header to not be set to 'same-origin'. This is to ensure that the SDK can communicate with the Coinbase Smart Wallet app.

Please see https://www.smartwallet.dev/guides/tips/popup-tips#cross-origin-opener-policy for more information.`;
/**
* Creates a checker for the Cross-Origin-Opener-Policy (COOP).
*
* @returns An object with methods to get and check the Cross-Origin-Opener-Policy.
*
* @method getCrossOriginOpenerPolicy
* Retrieves current Cross-Origin-Opener-Policy.
* @throws Will throw an error if the policy has not been checked yet.
*
* @method checkCrossOriginOpenerPolicy
* Checks the Cross-Origin-Opener-Policy of the current environment.
* If in a non-browser environment, sets the policy to 'non-browser-env'.
* If in a browser environment, fetches the policy from the current origin.
* Logs an error if the policy is 'same-origin'.
*/
var createCoopChecker = () => {
	let crossOriginOpenerPolicy;
	return {
		getCrossOriginOpenerPolicy: () => {
			if (crossOriginOpenerPolicy === void 0) return "undefined";
			return crossOriginOpenerPolicy;
		},
		checkCrossOriginOpenerPolicy: async () => {
			if (typeof window === "undefined") {
				crossOriginOpenerPolicy = "non-browser-env";
				return;
			}
			try {
				const url = `${window.location.origin}${window.location.pathname}`;
				const response = await fetch(url, { method: "HEAD" });
				if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
				const result = response.headers.get("Cross-Origin-Opener-Policy");
				crossOriginOpenerPolicy = result !== null && result !== void 0 ? result : "null";
				if (crossOriginOpenerPolicy === "same-origin") console.error(COOP_ERROR_MESSAGE);
			} catch (error) {
				console.error("Error checking Cross-Origin-Opener-Policy:", error.message);
				crossOriginOpenerPolicy = "error";
			}
		}
	};
};
var { checkCrossOriginOpenerPolicy, getCrossOriginOpenerPolicy } = createCoopChecker();
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/util/web.js
var POPUP_WIDTH = 420;
var POPUP_HEIGHT = 540;
var RETRY_BUTTON = {
	isRed: false,
	info: "Retry",
	svgWidth: "10",
	svgHeight: "11",
	path: RETRY_SVG_PATH,
	defaultFillRule: "evenodd",
	defaultClipRule: "evenodd"
};
var POPUP_BLOCKED_MESSAGE = "Popup was blocked. Try again.";
var snackbar = null;
function openPopup(url) {
	const left = (window.innerWidth - POPUP_WIDTH) / 2 + window.screenX;
	const top = (window.innerHeight - POPUP_HEIGHT) / 2 + window.screenY;
	appendAppInfoQueryParams(url);
	function tryOpenPopup() {
		const popupId = `wallet_${crypto.randomUUID()}`;
		const popup = window.open(url, popupId, `width=${POPUP_WIDTH}, height=${POPUP_HEIGHT}, left=${left}, top=${top}`);
		popup === null || popup === void 0 || popup.focus();
		if (!popup) return null;
		return popup;
	}
	let popup = tryOpenPopup();
	if (!popup) {
		const sb = initSnackbar();
		return new Promise((resolve, reject) => {
			sb.presentItem({
				autoExpand: true,
				message: POPUP_BLOCKED_MESSAGE,
				menuItems: [Object.assign(Object.assign({}, RETRY_BUTTON), { onClick: () => {
					popup = tryOpenPopup();
					if (popup) resolve(popup);
					else reject(standardErrors.rpc.internal("Popup window was blocked"));
					sb.clear();
				} })]
			});
		});
	}
	return Promise.resolve(popup);
}
function closePopup(popup) {
	if (popup && !popup.closed) popup.close();
}
function appendAppInfoQueryParams(url) {
	const params = {
		sdkName: NAME,
		sdkVersion: VERSION,
		origin: window.location.origin,
		coop: getCrossOriginOpenerPolicy()
	};
	for (const [key, value] of Object.entries(params)) url.searchParams.append(key, value.toString());
}
function initSnackbar() {
	if (!snackbar) {
		const root = document.createElement("div");
		root.className = "-cbwsdk-css-reset";
		document.body.appendChild(root);
		snackbar = new Snackbar();
		snackbar.attach(root);
	}
	return snackbar;
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/communicator/Communicator.js
/**
* Communicates with a popup window for Coinbase keys.coinbase.com (or another url)
* to send and receive messages.
*
* This class is responsible for opening a popup window, posting messages to it,
* and listening for responses.
*
* It also handles cleanup of event listeners and the popup window itself when necessary.
*/
var Communicator = class {
	constructor({ url = CB_KEYS_URL, metadata, preference }) {
		this.popup = null;
		this.listeners = /* @__PURE__ */ new Map();
		/**
		* Posts a message to the popup window
		*/
		this.postMessage = async (message) => {
			(await this.waitForPopupLoaded()).postMessage(message, this.url.origin);
		};
		/**
		* Posts a request to the popup window and waits for a response
		*/
		this.postRequestAndWaitForResponse = async (request) => {
			const responsePromise = this.onMessage(({ requestId }) => requestId === request.id);
			this.postMessage(request);
			return await responsePromise;
		};
		/**
		* Listens for messages from the popup window that match a given predicate.
		*/
		this.onMessage = async (predicate) => {
			return new Promise((resolve, reject) => {
				const listener = (event) => {
					if (event.origin !== this.url.origin) return;
					const message = event.data;
					if (predicate(message)) {
						resolve(message);
						window.removeEventListener("message", listener);
						this.listeners.delete(listener);
					}
				};
				window.addEventListener("message", listener);
				this.listeners.set(listener, { reject });
			});
		};
		/**
		* Closes the popup, rejects all requests and clears the listeners
		*/
		this.disconnect = () => {
			closePopup(this.popup);
			this.popup = null;
			this.listeners.forEach(({ reject }, listener) => {
				reject(standardErrors.provider.userRejectedRequest("Request rejected"));
				window.removeEventListener("message", listener);
			});
			this.listeners.clear();
		};
		/**
		* Waits for the popup window to fully load and then sends a version message.
		*/
		this.waitForPopupLoaded = async () => {
			if (this.popup && !this.popup.closed) {
				this.popup.focus();
				return this.popup;
			}
			this.popup = await openPopup(this.url);
			this.onMessage(({ event }) => event === "PopupUnload").then(this.disconnect).catch(() => {});
			return this.onMessage(({ event }) => event === "PopupLoaded").then((message) => {
				this.postMessage({
					requestId: message.id,
					data: {
						version: VERSION,
						metadata: this.metadata,
						preference: this.preference,
						location: window.location.toString()
					}
				});
			}).then(() => {
				if (!this.popup) throw standardErrors.rpc.internal();
				return this.popup;
			});
		};
		this.url = new URL(url);
		this.metadata = metadata;
		this.preference = preference;
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/error/serialize.js
/**
* Serializes an error to a format that is compatible with the Ethereum JSON RPC error format.
* See https://docs.cloud.coinbase.com/wallet-sdk/docs/errors
* for more information.
*/
function serializeError(error) {
	const serialized = serialize(getErrorObject(error), { shouldIncludeStack: true });
	const docUrl = new URL("https://docs.cloud.coinbase.com/wallet-sdk/docs/errors");
	docUrl.searchParams.set("version", VERSION);
	docUrl.searchParams.set("code", serialized.code.toString());
	docUrl.searchParams.set("message", serialized.message);
	return Object.assign(Object.assign({}, serialized), { docUrl: docUrl.href });
}
/**
* Converts an error to a serializable object.
*/
function getErrorObject(error) {
	var _a;
	if (typeof error === "string") return {
		message: error,
		code: standardErrorCodes.rpc.internal
	};
	else if (isErrorResponse(error)) {
		const message = error.errorMessage;
		const code = (_a = error.errorCode) !== null && _a !== void 0 ? _a : message.match(/(denied|rejected)/i) ? standardErrorCodes.provider.userRejectedRequest : void 0;
		return Object.assign(Object.assign({}, error), {
			message,
			code,
			data: { method: error.method }
		});
	}
	return error;
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/core/provider/interface.js
var ProviderEventEmitter = class extends import_eventemitter3.default {};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/CoinbaseWalletProvider.js
var __rest = function(s, e) {
	var t = {};
	for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
	if (s != null && typeof Object.getOwnPropertySymbols === "function") {
		for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
	}
	return t;
};
var CoinbaseWalletProvider = class extends ProviderEventEmitter {
	constructor(_a) {
		var { metadata } = _a, _b = _a.preference, { keysUrl } = _b, preference = __rest(_b, ["keysUrl"]);
		super();
		this.signer = null;
		this.isCoinbaseWallet = true;
		this.metadata = metadata;
		this.preference = preference;
		this.communicator = new Communicator({
			url: keysUrl,
			metadata,
			preference
		});
		const signerType = loadSignerType();
		if (signerType) this.signer = this.initSigner(signerType);
	}
	async request(args) {
		try {
			checkErrorForInvalidRequestArgs(args);
			if (!this.signer) switch (args.method) {
				case "eth_requestAccounts": {
					const signerType = await this.requestSignerSelection(args);
					const signer = this.initSigner(signerType);
					await signer.handshake(args);
					this.signer = signer;
					storeSignerType(signerType);
					break;
				}
				case "wallet_sendCalls": {
					const ephemeralSigner = this.initSigner("scw");
					await ephemeralSigner.handshake({ method: "handshake" });
					const result = await ephemeralSigner.request(args);
					await ephemeralSigner.cleanup();
					return result;
				}
				case "wallet_getCallsStatus": return fetchRPCRequest(args, CB_WALLET_RPC_URL);
				case "net_version": return 1;
				case "eth_chainId": return hexStringFromNumber(1);
				default: throw standardErrors.provider.unauthorized("Must call 'eth_requestAccounts' before other methods");
			}
			return await this.signer.request(args);
		} catch (error) {
			const { code } = error;
			if (code === standardErrorCodes.provider.unauthorized) this.disconnect();
			return Promise.reject(serializeError(error));
		}
	}
	/** @deprecated Use `.request({ method: 'eth_requestAccounts' })` instead. */
	async enable() {
		console.warn(`.enable() has been deprecated. Please use .request({ method: "eth_requestAccounts" }) instead.`);
		return await this.request({ method: "eth_requestAccounts" });
	}
	async disconnect() {
		var _a;
		await ((_a = this.signer) === null || _a === void 0 ? void 0 : _a.cleanup());
		this.signer = null;
		ScopedLocalStorage.clearAll();
		this.emit("disconnect", standardErrors.provider.disconnected("User initiated disconnection"));
	}
	requestSignerSelection(handshakeRequest) {
		return fetchSignerType({
			communicator: this.communicator,
			preference: this.preference,
			metadata: this.metadata,
			handshakeRequest,
			callback: this.emit.bind(this)
		});
	}
	initSigner(signerType) {
		return createSigner({
			signerType,
			metadata: this.metadata,
			communicator: this.communicator,
			callback: this.emit.bind(this)
		});
	}
};
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/util/validatePreferences.js
/**
* Validates user supplied preferences. Throws if keys are not valid.
* @param preference
*/
function validatePreferences(preference) {
	if (!preference) return;
	if (![
		"all",
		"smartWalletOnly",
		"eoaOnly"
	].includes(preference.options)) throw new Error(`Invalid options: ${preference.options}`);
	if (preference.attribution) {
		if (preference.attribution.auto !== void 0 && preference.attribution.dataSuffix !== void 0) throw new Error(`Attribution cannot contain both auto and dataSuffix properties`);
	}
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/createCoinbaseWalletProvider.js
function createCoinbaseWalletProvider(options) {
	var _a;
	const params = {
		metadata: options.metadata,
		preference: options.preference
	};
	return (_a = getCoinbaseInjectedProvider(params)) !== null && _a !== void 0 ? _a : new CoinbaseWalletProvider(params);
}
//#endregion
//#region node_modules/@coinbase/wallet-sdk/dist/createCoinbaseWalletSDK.js
var DEFAULT_PREFERENCE = { options: "all" };
/**
* Create a Coinbase Wallet SDK instance.
* @param params - Options to create a Coinbase Wallet SDK instance.
* @returns A Coinbase Wallet SDK object.
*/
function createCoinbaseWalletSDK(params) {
	var _a;
	new ScopedLocalStorage("CBWSDK").setItem("VERSION", VERSION);
	checkCrossOriginOpenerPolicy();
	const options = {
		metadata: {
			appName: params.appName || "Dapp",
			appLogoUrl: params.appLogoUrl || "",
			appChainIds: params.appChainIds || []
		},
		preference: Object.assign(DEFAULT_PREFERENCE, (_a = params.preference) !== null && _a !== void 0 ? _a : {})
	};
	/**
	* Validate user supplied preferences. Throws if key/values are not valid.
	*/
	validatePreferences(options.preference);
	let provider = null;
	return { getProvider: () => {
		if (!provider) provider = createCoinbaseWalletProvider(options);
		return provider;
	} };
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/version.js
/** @internal */
var version = "0.1.1";
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/internal/errors.js
/** @internal */
function getVersion() {
	return version;
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Errors.js
/**
* Base error class inherited by all errors thrown by ox.
*
* @example
* ```ts
* import { Errors } from 'ox'
* throw new Errors.BaseError('An error occurred')
* ```
*/
var BaseError = class BaseError extends Error {
	constructor(shortMessage, options = {}) {
		const details = (() => {
			if (options.cause instanceof BaseError) {
				if (options.cause.details) return options.cause.details;
				if (options.cause.shortMessage) return options.cause.shortMessage;
			}
			if (options.cause && "details" in options.cause && typeof options.cause.details === "string") return options.cause.details;
			if (options.cause?.message) return options.cause.message;
			return options.details;
		})();
		const docsPath = (() => {
			if (options.cause instanceof BaseError) return options.cause.docsPath || options.docsPath;
			return options.docsPath;
		})();
		const docs = `https://oxlib.sh${docsPath ?? ""}`;
		const message = [
			shortMessage || "An error occurred.",
			...options.metaMessages ? ["", ...options.metaMessages] : [],
			...details || docsPath ? [
				"",
				details ? `Details: ${details}` : void 0,
				docsPath ? `See: ${docs}` : void 0
			] : []
		].filter((x) => typeof x === "string").join("\n");
		super(message, options.cause ? { cause: options.cause } : void 0);
		Object.defineProperty(this, "details", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "docs", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "docsPath", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "shortMessage", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "cause", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "BaseError"
		});
		Object.defineProperty(this, "version", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: `ox@${getVersion()}`
		});
		this.cause = options.cause;
		this.details = details;
		this.docs = docs;
		this.docsPath = docsPath;
		this.shortMessage = shortMessage;
	}
	walk(fn) {
		return walk(this, fn);
	}
};
/** @internal */
function walk(err, fn) {
	if (fn?.(err)) return err;
	if (err && typeof err === "object" && "cause" in err && err.cause) return walk(err.cause, fn);
	return fn ? null : err;
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/crypto.js
var crypto$2 = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/utils.js
/**
* Utilities for hex, bytes, CSPRNG.
* @module
*/
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
/** Checks if something is Uint8Array. Be careful: nodejs Buffer will return true. */
function isBytes$2(a) {
	return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
/** Asserts something is positive integer. */
function anumber$1(n) {
	if (!Number.isSafeInteger(n) || n < 0) throw new Error("positive integer expected, got " + n);
}
/** Asserts something is Uint8Array. */
function abytes$2(b, ...lengths) {
	if (!isBytes$2(b)) throw new Error("Uint8Array expected");
	if (lengths.length > 0 && !lengths.includes(b.length)) throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
}
/** Asserts something is hash */
function ahash$1(h) {
	if (typeof h !== "function" || typeof h.create !== "function") throw new Error("Hash should be wrapped by utils.createHasher");
	anumber$1(h.outputLen);
	anumber$1(h.blockLen);
}
/** Asserts a hash instance has not been destroyed / finished */
function aexists$1(instance, checkFinished = true) {
	if (instance.destroyed) throw new Error("Hash instance has been destroyed");
	if (checkFinished && instance.finished) throw new Error("Hash#digest() has already been called");
}
/** Asserts output is properly-sized byte array */
function aoutput$1(out, instance) {
	abytes$2(out);
	const min = instance.outputLen;
	if (out.length < min) throw new Error("digestInto() expects output buffer of length at least " + min);
}
/** Cast u8 / u16 / u32 to u32. */
function u32(arr) {
	return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
/** Zeroize a byte array. Warning: JS provides no guarantees. */
function clean$1(...arrays) {
	for (let i = 0; i < arrays.length; i++) arrays[i].fill(0);
}
/** Create DataView of an array for easy byte-level manipulation. */
function createView$1(arr) {
	return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
/** The rotate right (circular right shift) operation for uint32 */
function rotr$1(word, shift) {
	return word << 32 - shift | word >>> shift;
}
/** Is current platform little-endian? Most are. Big-Endian platform: IBM */
var isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
/** The byte swap operation for uint32 */
function byteSwap(word) {
	return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
}
/** In place byte swap for Uint32Array */
function byteSwap32(arr) {
	for (let i = 0; i < arr.length; i++) arr[i] = byteSwap(arr[i]);
	return arr;
}
var swap32IfBE = isLE ? (u) => u : byteSwap32;
/**
* Converts string to bytes using UTF8 encoding.
* @example utf8ToBytes('abc') // Uint8Array.from([97, 98, 99])
*/
function utf8ToBytes$1(str) {
	if (typeof str !== "string") throw new Error("string expected");
	return new Uint8Array(new TextEncoder().encode(str));
}
/**
* Normalizes (non-hex) string or Uint8Array to Uint8Array.
* Warning: when Uint8Array is passed, it would NOT get copied.
* Keep in mind for future mutable operations.
*/
function toBytes$1(data) {
	if (typeof data === "string") data = utf8ToBytes$1(data);
	abytes$2(data);
	return data;
}
/** Copies several Uint8Arrays into one. */
function concatBytes$2(...arrays) {
	let sum = 0;
	for (let i = 0; i < arrays.length; i++) {
		const a = arrays[i];
		abytes$2(a);
		sum += a.length;
	}
	const res = new Uint8Array(sum);
	for (let i = 0, pad = 0; i < arrays.length; i++) {
		const a = arrays[i];
		res.set(a, pad);
		pad += a.length;
	}
	return res;
}
/** For runtime check if class implements interface */
var Hash$1 = class {};
/** Wraps hash function, creating an interface on top of it */
function createHasher$1(hashCons) {
	const hashC = (msg) => hashCons().update(toBytes$1(msg)).digest();
	const tmp = hashCons();
	hashC.outputLen = tmp.outputLen;
	hashC.blockLen = tmp.blockLen;
	hashC.create = () => hashCons();
	return hashC;
}
/** Cryptographically secure PRNG. Uses internal OS-level `crypto.getRandomValues`. */
function randomBytes$1(bytesLength = 32) {
	if (crypto$2 && typeof crypto$2.getRandomValues === "function") return crypto$2.getRandomValues(new Uint8Array(bytesLength));
	if (crypto$2 && typeof crypto$2.randomBytes === "function") return Uint8Array.from(crypto$2.randomBytes(bytesLength));
	throw new Error("crypto.getRandomValues must be defined");
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/_md.js
/**
* Internal Merkle-Damgard hash utils.
* @module
*/
/** Polyfill for Safari 14. https://caniuse.com/mdn-javascript_builtins_dataview_setbiguint64 */
function setBigUint64$1(view, byteOffset, value, isLE) {
	if (typeof view.setBigUint64 === "function") return view.setBigUint64(byteOffset, value, isLE);
	const _32n = BigInt(32);
	const _u32_max = BigInt(4294967295);
	const wh = Number(value >> _32n & _u32_max);
	const wl = Number(value & _u32_max);
	const h = isLE ? 4 : 0;
	const l = isLE ? 0 : 4;
	view.setUint32(byteOffset + h, wh, isLE);
	view.setUint32(byteOffset + l, wl, isLE);
}
/** Choice: a ? b : c */
function Chi$1(a, b, c) {
	return a & b ^ ~a & c;
}
/** Majority function, true if any two inputs is true. */
function Maj$1(a, b, c) {
	return a & b ^ a & c ^ b & c;
}
/**
* Merkle-Damgard hash construction base class.
* Could be used to create MD5, RIPEMD, SHA1, SHA2.
*/
var HashMD$1 = class extends Hash$1 {
	constructor(blockLen, outputLen, padOffset, isLE) {
		super();
		this.finished = false;
		this.length = 0;
		this.pos = 0;
		this.destroyed = false;
		this.blockLen = blockLen;
		this.outputLen = outputLen;
		this.padOffset = padOffset;
		this.isLE = isLE;
		this.buffer = new Uint8Array(blockLen);
		this.view = createView$1(this.buffer);
	}
	update(data) {
		aexists$1(this);
		data = toBytes$1(data);
		abytes$2(data);
		const { view, buffer, blockLen } = this;
		const len = data.length;
		for (let pos = 0; pos < len;) {
			const take = Math.min(blockLen - this.pos, len - pos);
			if (take === blockLen) {
				const dataView = createView$1(data);
				for (; blockLen <= len - pos; pos += blockLen) this.process(dataView, pos);
				continue;
			}
			buffer.set(data.subarray(pos, pos + take), this.pos);
			this.pos += take;
			pos += take;
			if (this.pos === blockLen) {
				this.process(view, 0);
				this.pos = 0;
			}
		}
		this.length += data.length;
		this.roundClean();
		return this;
	}
	digestInto(out) {
		aexists$1(this);
		aoutput$1(out, this);
		this.finished = true;
		const { buffer, view, blockLen, isLE } = this;
		let { pos } = this;
		buffer[pos++] = 128;
		clean$1(this.buffer.subarray(pos));
		if (this.padOffset > blockLen - pos) {
			this.process(view, 0);
			pos = 0;
		}
		for (let i = pos; i < blockLen; i++) buffer[i] = 0;
		setBigUint64$1(view, blockLen - 8, BigInt(this.length * 8), isLE);
		this.process(view, 0);
		const oview = createView$1(out);
		const len = this.outputLen;
		if (len % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
		const outLen = len / 4;
		const state = this.get();
		if (outLen > state.length) throw new Error("_sha2: outputLen bigger than state");
		for (let i = 0; i < outLen; i++) oview.setUint32(4 * i, state[i], isLE);
	}
	digest() {
		const { buffer, outputLen } = this;
		this.digestInto(buffer);
		const res = buffer.slice(0, outputLen);
		this.destroy();
		return res;
	}
	_cloneInto(to) {
		to || (to = new this.constructor());
		to.set(...this.get());
		const { blockLen, buffer, length, finished, destroyed, pos } = this;
		to.destroyed = destroyed;
		to.finished = finished;
		to.length = length;
		to.pos = pos;
		if (length % blockLen) to.buffer.set(buffer);
		return to;
	}
	clone() {
		return this._cloneInto();
	}
};
/**
* Initial SHA-2 state: fractional parts of square roots of first 16 primes 2..53.
* Check out `test/misc/sha2-gen-iv.js` for recomputation guide.
*/
/** Initial SHA256 state. Bits 0..32 of frac part of sqrt of primes 2..19 */
var SHA256_IV$1 = /* @__PURE__ */ Uint32Array.from([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]);
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/_u64.js
/**
* Internal helpers for u64. BigUint64Array is too slow as per 2025, so we implement it using Uint32Array.
* @todo re-check https://issues.chromium.org/issues/42212588
* @module
*/
var U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
var _32n = /* @__PURE__ */ BigInt(32);
function fromBig(n, le = false) {
	if (le) return {
		h: Number(n & U32_MASK64),
		l: Number(n >> _32n & U32_MASK64)
	};
	return {
		h: Number(n >> _32n & U32_MASK64) | 0,
		l: Number(n & U32_MASK64) | 0
	};
}
function split(lst, le = false) {
	const len = lst.length;
	let Ah = new Uint32Array(len);
	let Al = new Uint32Array(len);
	for (let i = 0; i < len; i++) {
		const { h, l } = fromBig(lst[i], le);
		[Ah[i], Al[i]] = [h, l];
	}
	return [Ah, Al];
}
var rotlSH = (h, l, s) => h << s | l >>> 32 - s;
var rotlSL = (h, l, s) => l << s | h >>> 32 - s;
var rotlBH = (h, l, s) => l << s - 32 | h >>> 64 - s;
var rotlBL = (h, l, s) => h << s - 32 | l >>> 64 - s;
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/sha3.js
/**
* SHA3 (keccak) hash function, based on a new "Sponge function" design.
* Different from older hashes, the internal state is bigger than output size.
*
* Check out [FIPS-202](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.202.pdf),
* [Website](https://keccak.team/keccak.html),
* [the differences between SHA-3 and Keccak](https://crypto.stackexchange.com/questions/15727/what-are-the-key-differences-between-the-draft-sha-3-standard-and-the-keccak-sub).
*
* Check out `sha3-addons` module for cSHAKE, k12, and others.
* @module
*/
var _0n$9 = BigInt(0);
var _1n$9 = BigInt(1);
var _2n$6 = BigInt(2);
var _7n$1 = BigInt(7);
var _256n = BigInt(256);
var _0x71n = BigInt(113);
var SHA3_PI = [];
var SHA3_ROTL = [];
var _SHA3_IOTA = [];
for (let round = 0, R = _1n$9, x = 1, y = 0; round < 24; round++) {
	[x, y] = [y, (2 * x + 3 * y) % 5];
	SHA3_PI.push(2 * (5 * y + x));
	SHA3_ROTL.push((round + 1) * (round + 2) / 2 % 64);
	let t = _0n$9;
	for (let j = 0; j < 7; j++) {
		R = (R << _1n$9 ^ (R >> _7n$1) * _0x71n) % _256n;
		if (R & _2n$6) t ^= _1n$9 << (_1n$9 << /* @__PURE__ */ BigInt(j)) - _1n$9;
	}
	_SHA3_IOTA.push(t);
}
var IOTAS = split(_SHA3_IOTA, true);
var SHA3_IOTA_H = IOTAS[0];
var SHA3_IOTA_L = IOTAS[1];
var rotlH = (h, l, s) => s > 32 ? rotlBH(h, l, s) : rotlSH(h, l, s);
var rotlL = (h, l, s) => s > 32 ? rotlBL(h, l, s) : rotlSL(h, l, s);
/** `keccakf1600` internal function, additionally allows to adjust round count. */
function keccakP(s, rounds = 24) {
	const B = new Uint32Array(10);
	for (let round = 24 - rounds; round < 24; round++) {
		for (let x = 0; x < 10; x++) B[x] = s[x] ^ s[x + 10] ^ s[x + 20] ^ s[x + 30] ^ s[x + 40];
		for (let x = 0; x < 10; x += 2) {
			const idx1 = (x + 8) % 10;
			const idx0 = (x + 2) % 10;
			const B0 = B[idx0];
			const B1 = B[idx0 + 1];
			const Th = rotlH(B0, B1, 1) ^ B[idx1];
			const Tl = rotlL(B0, B1, 1) ^ B[idx1 + 1];
			for (let y = 0; y < 50; y += 10) {
				s[x + y] ^= Th;
				s[x + y + 1] ^= Tl;
			}
		}
		let curH = s[2];
		let curL = s[3];
		for (let t = 0; t < 24; t++) {
			const shift = SHA3_ROTL[t];
			const Th = rotlH(curH, curL, shift);
			const Tl = rotlL(curH, curL, shift);
			const PI = SHA3_PI[t];
			curH = s[PI];
			curL = s[PI + 1];
			s[PI] = Th;
			s[PI + 1] = Tl;
		}
		for (let y = 0; y < 50; y += 10) {
			for (let x = 0; x < 10; x++) B[x] = s[y + x];
			for (let x = 0; x < 10; x++) s[y + x] ^= ~B[(x + 2) % 10] & B[(x + 4) % 10];
		}
		s[0] ^= SHA3_IOTA_H[round];
		s[1] ^= SHA3_IOTA_L[round];
	}
	clean$1(B);
}
/** Keccak sponge function. */
var Keccak = class Keccak extends Hash$1 {
	constructor(blockLen, suffix, outputLen, enableXOF = false, rounds = 24) {
		super();
		this.pos = 0;
		this.posOut = 0;
		this.finished = false;
		this.destroyed = false;
		this.enableXOF = false;
		this.blockLen = blockLen;
		this.suffix = suffix;
		this.outputLen = outputLen;
		this.enableXOF = enableXOF;
		this.rounds = rounds;
		anumber$1(outputLen);
		if (!(0 < blockLen && blockLen < 200)) throw new Error("only keccak-f1600 function is supported");
		this.state = new Uint8Array(200);
		this.state32 = u32(this.state);
	}
	clone() {
		return this._cloneInto();
	}
	keccak() {
		swap32IfBE(this.state32);
		keccakP(this.state32, this.rounds);
		swap32IfBE(this.state32);
		this.posOut = 0;
		this.pos = 0;
	}
	update(data) {
		aexists$1(this);
		data = toBytes$1(data);
		abytes$2(data);
		const { blockLen, state } = this;
		const len = data.length;
		for (let pos = 0; pos < len;) {
			const take = Math.min(blockLen - this.pos, len - pos);
			for (let i = 0; i < take; i++) state[this.pos++] ^= data[pos++];
			if (this.pos === blockLen) this.keccak();
		}
		return this;
	}
	finish() {
		if (this.finished) return;
		this.finished = true;
		const { state, suffix, pos, blockLen } = this;
		state[pos] ^= suffix;
		if ((suffix & 128) !== 0 && pos === blockLen - 1) this.keccak();
		state[blockLen - 1] ^= 128;
		this.keccak();
	}
	writeInto(out) {
		aexists$1(this, false);
		abytes$2(out);
		this.finish();
		const bufferOut = this.state;
		const { blockLen } = this;
		for (let pos = 0, len = out.length; pos < len;) {
			if (this.posOut >= blockLen) this.keccak();
			const take = Math.min(blockLen - this.posOut, len - pos);
			out.set(bufferOut.subarray(this.posOut, this.posOut + take), pos);
			this.posOut += take;
			pos += take;
		}
		return out;
	}
	xofInto(out) {
		if (!this.enableXOF) throw new Error("XOF is not possible for this instance");
		return this.writeInto(out);
	}
	xof(bytes) {
		anumber$1(bytes);
		return this.xofInto(new Uint8Array(bytes));
	}
	digestInto(out) {
		aoutput$1(out, this);
		if (this.finished) throw new Error("digest() was already called");
		this.writeInto(out);
		this.destroy();
		return out;
	}
	digest() {
		return this.digestInto(new Uint8Array(this.outputLen));
	}
	destroy() {
		this.destroyed = true;
		clean$1(this.state);
	}
	_cloneInto(to) {
		const { blockLen, suffix, outputLen, rounds, enableXOF } = this;
		to || (to = new Keccak(blockLen, suffix, outputLen, enableXOF, rounds));
		to.state32.set(this.state32);
		to.pos = this.pos;
		to.posOut = this.posOut;
		to.finished = this.finished;
		to.rounds = rounds;
		to.suffix = suffix;
		to.outputLen = outputLen;
		to.enableXOF = enableXOF;
		to.destroyed = this.destroyed;
		return to;
	}
};
var gen = (suffix, blockLen, outputLen) => createHasher$1(() => new Keccak(blockLen, suffix, outputLen));
/** keccak-256 hash function. Different from SHA3-256. */
var keccak_256 = /* @__PURE__ */ (() => gen(1, 136, 256 / 8))();
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/sha2.js
/**
* SHA2 hash function. A.k.a. sha256, sha384, sha512, sha512_224, sha512_256.
* SHA256 is the fastest hash implementable in JS, even faster than Blake3.
* Check out [RFC 4634](https://datatracker.ietf.org/doc/html/rfc4634) and
* [FIPS 180-4](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf).
* @module
*/
/**
* Round constants:
* First 32 bits of fractional parts of the cube roots of the first 64 primes 2..311)
*/
var SHA256_K$1 = /* @__PURE__ */ Uint32Array.from([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
/** Reusable temporary buffer. "W" comes straight from spec. */
var SHA256_W$1 = /* @__PURE__ */ new Uint32Array(64);
var SHA256$1 = class extends HashMD$1 {
	constructor(outputLen = 32) {
		super(64, outputLen, 8, false);
		this.A = SHA256_IV$1[0] | 0;
		this.B = SHA256_IV$1[1] | 0;
		this.C = SHA256_IV$1[2] | 0;
		this.D = SHA256_IV$1[3] | 0;
		this.E = SHA256_IV$1[4] | 0;
		this.F = SHA256_IV$1[5] | 0;
		this.G = SHA256_IV$1[6] | 0;
		this.H = SHA256_IV$1[7] | 0;
	}
	get() {
		const { A, B, C, D, E, F, G, H } = this;
		return [
			A,
			B,
			C,
			D,
			E,
			F,
			G,
			H
		];
	}
	set(A, B, C, D, E, F, G, H) {
		this.A = A | 0;
		this.B = B | 0;
		this.C = C | 0;
		this.D = D | 0;
		this.E = E | 0;
		this.F = F | 0;
		this.G = G | 0;
		this.H = H | 0;
	}
	process(view, offset) {
		for (let i = 0; i < 16; i++, offset += 4) SHA256_W$1[i] = view.getUint32(offset, false);
		for (let i = 16; i < 64; i++) {
			const W15 = SHA256_W$1[i - 15];
			const W2 = SHA256_W$1[i - 2];
			const s0 = rotr$1(W15, 7) ^ rotr$1(W15, 18) ^ W15 >>> 3;
			SHA256_W$1[i] = (rotr$1(W2, 17) ^ rotr$1(W2, 19) ^ W2 >>> 10) + SHA256_W$1[i - 7] + s0 + SHA256_W$1[i - 16] | 0;
		}
		let { A, B, C, D, E, F, G, H } = this;
		for (let i = 0; i < 64; i++) {
			const sigma1 = rotr$1(E, 6) ^ rotr$1(E, 11) ^ rotr$1(E, 25);
			const T1 = H + sigma1 + Chi$1(E, F, G) + SHA256_K$1[i] + SHA256_W$1[i] | 0;
			const T2 = (rotr$1(A, 2) ^ rotr$1(A, 13) ^ rotr$1(A, 22)) + Maj$1(A, B, C) | 0;
			H = G;
			G = F;
			F = E;
			E = D + T1 | 0;
			D = C;
			C = B;
			B = A;
			A = T1 + T2 | 0;
		}
		A = A + this.A | 0;
		B = B + this.B | 0;
		C = C + this.C | 0;
		D = D + this.D | 0;
		E = E + this.E | 0;
		F = F + this.F | 0;
		G = G + this.G | 0;
		H = H + this.H | 0;
		this.set(A, B, C, D, E, F, G, H);
	}
	roundClean() {
		clean$1(SHA256_W$1);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0);
		clean$1(this.buffer);
	}
};
/**
* SHA2-256 hash function from RFC 4634.
*
* It is the fastest JS hash, even faster than Blake3.
* To break sha256 using birthday attack, attackers need to try 2^128 hashes.
* BTC network is doing 2^70 hashes/sec (2^95 hashes/year) as per 2025.
*/
var sha256$1 = /* @__PURE__ */ createHasher$1(() => new SHA256$1());
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/abstract/utils.js
/**
* Hex, bytes and number utilities.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n$8 = /* @__PURE__ */ BigInt(0);
var _1n$8 = /* @__PURE__ */ BigInt(1);
function isBytes$1(a) {
	return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function abytes$1(item) {
	if (!isBytes$1(item)) throw new Error("Uint8Array expected");
}
function abool(title, value) {
	if (typeof value !== "boolean") throw new Error(title + " boolean expected, got " + value);
}
function numberToHexUnpadded$1(num) {
	const hex = num.toString(16);
	return hex.length & 1 ? "0" + hex : hex;
}
function hexToNumber$1(hex) {
	if (typeof hex !== "string") throw new Error("hex string expected, got " + typeof hex);
	return hex === "" ? _0n$8 : BigInt("0x" + hex);
}
var hasHexBuiltin$1 = typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function";
var hexes$2 = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
/**
* Convert byte array to hex string. Uses built-in function, when available.
* @example bytesToHex(Uint8Array.from([0xca, 0xfe, 0x01, 0x23])) // 'cafe0123'
*/
function bytesToHex$1(bytes) {
	abytes$1(bytes);
	if (hasHexBuiltin$1) return bytes.toHex();
	let hex = "";
	for (let i = 0; i < bytes.length; i++) hex += hexes$2[bytes[i]];
	return hex;
}
var asciis$1 = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function asciiToBase16$1(ch) {
	if (ch >= asciis$1._0 && ch <= asciis$1._9) return ch - asciis$1._0;
	if (ch >= asciis$1.A && ch <= asciis$1.F) return ch - (asciis$1.A - 10);
	if (ch >= asciis$1.a && ch <= asciis$1.f) return ch - (asciis$1.a - 10);
}
/**
* Convert hex string to byte array. Uses built-in function, when available.
* @example hexToBytes('cafe0123') // Uint8Array.from([0xca, 0xfe, 0x01, 0x23])
*/
function hexToBytes$1(hex) {
	if (typeof hex !== "string") throw new Error("hex string expected, got " + typeof hex);
	if (hasHexBuiltin$1) return Uint8Array.fromHex(hex);
	const hl = hex.length;
	const al = hl / 2;
	if (hl % 2) throw new Error("hex string expected, got unpadded hex of length " + hl);
	const array = new Uint8Array(al);
	for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
		const n1 = asciiToBase16$1(hex.charCodeAt(hi));
		const n2 = asciiToBase16$1(hex.charCodeAt(hi + 1));
		if (n1 === void 0 || n2 === void 0) {
			const char = hex[hi] + hex[hi + 1];
			throw new Error("hex string expected, got non-hex character \"" + char + "\" at index " + hi);
		}
		array[ai] = n1 * 16 + n2;
	}
	return array;
}
function bytesToNumberBE$1(bytes) {
	return hexToNumber$1(bytesToHex$1(bytes));
}
function bytesToNumberLE$1(bytes) {
	abytes$1(bytes);
	return hexToNumber$1(bytesToHex$1(Uint8Array.from(bytes).reverse()));
}
function numberToBytesBE$1(n, len) {
	return hexToBytes$1(n.toString(16).padStart(len * 2, "0"));
}
function numberToBytesLE$1(n, len) {
	return numberToBytesBE$1(n, len).reverse();
}
/**
* Takes hex string or Uint8Array, converts to Uint8Array.
* Validates output length.
* Will throw error for other types.
* @param title descriptive title for an error e.g. 'private key'
* @param hex hex string or Uint8Array
* @param expectedLength optional, will compare to result array's length
* @returns
*/
function ensureBytes$1(title, hex, expectedLength) {
	let res;
	if (typeof hex === "string") try {
		res = hexToBytes$1(hex);
	} catch (e) {
		throw new Error(title + " must be hex string or Uint8Array, cause: " + e);
	}
	else if (isBytes$1(hex)) res = Uint8Array.from(hex);
	else throw new Error(title + " must be hex string or Uint8Array");
	const len = res.length;
	if (typeof expectedLength === "number" && len !== expectedLength) throw new Error(title + " of length " + expectedLength + " expected, got " + len);
	return res;
}
/**
* Copies several Uint8Arrays into one.
*/
function concatBytes$1(...arrays) {
	let sum = 0;
	for (let i = 0; i < arrays.length; i++) {
		const a = arrays[i];
		abytes$1(a);
		sum += a.length;
	}
	const res = new Uint8Array(sum);
	for (let i = 0, pad = 0; i < arrays.length; i++) {
		const a = arrays[i];
		res.set(a, pad);
		pad += a.length;
	}
	return res;
}
var isPosBig$1 = (n) => typeof n === "bigint" && _0n$8 <= n;
function inRange$1(n, min, max) {
	return isPosBig$1(n) && isPosBig$1(min) && isPosBig$1(max) && min <= n && n < max;
}
/**
* Asserts min <= n < max. NOTE: It's < max and not <= max.
* @example
* aInRange('x', x, 1n, 256n); // would assume x is in (1n..255n)
*/
function aInRange$1(title, n, min, max) {
	if (!inRange$1(n, min, max)) throw new Error("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
/**
* Calculates amount of bits in a bigint.
* Same as `n.toString(2).length`
* TODO: merge with nLength in modular
*/
function bitLen$1(n) {
	let len;
	for (len = 0; n > _0n$8; n >>= _1n$8, len += 1);
	return len;
}
/**
* Calculate mask for N bits. Not using ** operator with bigints because of old engines.
* Same as BigInt(`0b${Array(i).fill('1').join('')}`)
*/
var bitMask$1 = (n) => (_1n$8 << BigInt(n)) - _1n$8;
var u8n = (len) => new Uint8Array(len);
var u8fr = (arr) => Uint8Array.from(arr);
/**
* Minimal HMAC-DRBG from NIST 800-90 for RFC6979 sigs.
* @returns function that will call DRBG until 2nd arg returns something meaningful
* @example
*   const drbg = createHmacDRBG<Key>(32, 32, hmac);
*   drbg(seed, bytesToKey); // bytesToKey must return Key or undefined
*/
function createHmacDrbg$1(hashLen, qByteLen, hmacFn) {
	if (typeof hashLen !== "number" || hashLen < 2) throw new Error("hashLen must be a number");
	if (typeof qByteLen !== "number" || qByteLen < 2) throw new Error("qByteLen must be a number");
	if (typeof hmacFn !== "function") throw new Error("hmacFn must be a function");
	let v = u8n(hashLen);
	let k = u8n(hashLen);
	let i = 0;
	const reset = () => {
		v.fill(1);
		k.fill(0);
		i = 0;
	};
	const h = (...b) => hmacFn(k, v, ...b);
	const reseed = (seed = u8n(0)) => {
		k = h(u8fr([0]), seed);
		v = h();
		if (seed.length === 0) return;
		k = h(u8fr([1]), seed);
		v = h();
	};
	const gen = () => {
		if (i++ >= 1e3) throw new Error("drbg: tried 1000 values");
		let len = 0;
		const out = [];
		while (len < qByteLen) {
			v = h();
			const sl = v.slice();
			out.push(sl);
			len += v.length;
		}
		return concatBytes$1(...out);
	};
	const genUntil = (seed, pred) => {
		reset();
		reseed(seed);
		let res = void 0;
		while (!(res = pred(gen()))) reseed();
		reset();
		return res;
	};
	return genUntil;
}
var validatorFns = {
	bigint: (val) => typeof val === "bigint",
	function: (val) => typeof val === "function",
	boolean: (val) => typeof val === "boolean",
	string: (val) => typeof val === "string",
	stringOrUint8Array: (val) => typeof val === "string" || isBytes$1(val),
	isSafeInteger: (val) => Number.isSafeInteger(val),
	array: (val) => Array.isArray(val),
	field: (val, object) => object.Fp.isValid(val),
	hash: (val) => typeof val === "function" && Number.isSafeInteger(val.outputLen)
};
function validateObject(object, validators, optValidators = {}) {
	const checkField = (fieldName, type, isOptional) => {
		const checkVal = validatorFns[type];
		if (typeof checkVal !== "function") throw new Error("invalid validator function");
		const val = object[fieldName];
		if (isOptional && val === void 0) return;
		if (!checkVal(val, object)) throw new Error("param " + String(fieldName) + " is invalid. Expected " + type + ", got " + val);
	};
	for (const [fieldName, type] of Object.entries(validators)) checkField(fieldName, type, false);
	for (const [fieldName, type] of Object.entries(optValidators)) checkField(fieldName, type, true);
	return object;
}
/**
* Memoizes (caches) computation result.
* Uses WeakMap: the value is going auto-cleaned by GC after last reference is removed.
*/
function memoized$1(fn) {
	const map = /* @__PURE__ */ new WeakMap();
	return (arg, ...args) => {
		const val = map.get(arg);
		if (val !== void 0) return val;
		const computed = fn(arg, ...args);
		map.set(arg, computed);
		return computed;
	};
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/internal/bytes.js
/** @internal */
function assertSize$1(bytes, size_) {
	if (size(bytes) > size_) throw new SizeOverflowError({
		givenSize: size(bytes),
		maxSize: size_
	});
}
/** @internal */
var charCodeMap = {
	zero: 48,
	nine: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
/** @internal */
function charCodeToBase16(char) {
	if (char >= charCodeMap.zero && char <= charCodeMap.nine) return char - charCodeMap.zero;
	if (char >= charCodeMap.A && char <= charCodeMap.F) return char - (charCodeMap.A - 10);
	if (char >= charCodeMap.a && char <= charCodeMap.f) return char - (charCodeMap.a - 10);
}
/** @internal */
function pad$1(bytes, options = {}) {
	const { dir, size = 32 } = options;
	if (size === 0) return bytes;
	if (bytes.length > size) throw new SizeExceedsPaddingSizeError({
		size: bytes.length,
		targetSize: size,
		type: "Bytes"
	});
	const paddedBytes = new Uint8Array(size);
	for (let i = 0; i < size; i++) {
		const padEnd = dir === "right";
		paddedBytes[padEnd ? i : size - i - 1] = bytes[padEnd ? i : bytes.length - i - 1];
	}
	return paddedBytes;
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/internal/hex.js
/** @internal */
function assertSize(hex, size_) {
	if (size$1(hex) > size_) throw new SizeOverflowError$1({
		givenSize: size$1(hex),
		maxSize: size_
	});
}
/** @internal */
function assertStartOffset(value, start) {
	if (typeof start === "number" && start > 0 && start > size$1(value) - 1) throw new SliceOffsetOutOfBoundsError$1({
		offset: start,
		position: "start",
		size: size$1(value)
	});
}
/** @internal */
function assertEndOffset(value, start, end) {
	if (typeof start === "number" && typeof end === "number" && size$1(value) !== end - start) throw new SliceOffsetOutOfBoundsError$1({
		offset: end,
		position: "end",
		size: size$1(value)
	});
}
/** @internal */
function pad(hex_, options = {}) {
	const { dir, size = 32 } = options;
	if (size === 0) return hex_;
	const hex = hex_.replace("0x", "");
	if (hex.length > size * 2) throw new SizeExceedsPaddingSizeError$1({
		size: Math.ceil(hex.length / 2),
		targetSize: size,
		type: "Hex"
	});
	return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size * 2, "0")}`;
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Json.js
var bigIntSuffix = "#__bigint";
/**
* Stringifies a value to its JSON representation, with support for `bigint`.
*
* @example
* ```ts twoslash
* import { Json } from 'ox'
*
* const json = Json.stringify({
*   foo: 'bar',
*   baz: 69420694206942069420694206942069420694206942069420n,
* })
* // @log: '{"foo":"bar","baz":"69420694206942069420694206942069420694206942069420#__bigint"}'
* ```
*
* @param value - The value to stringify.
* @param replacer - A function that transforms the results. It is passed the key and value of the property, and must return the value to be used in the JSON string. If this function returns `undefined`, the property is not included in the resulting JSON string.
* @param space - A string or number that determines the indentation of the JSON string. If it is a number, it indicates the number of spaces to use as indentation; if it is a string (e.g. `'\t'`), it uses the string as the indentation character.
* @returns The JSON string.
*/
function stringify(value, replacer, space) {
	return JSON.stringify(value, (key, value) => {
		if (typeof replacer === "function") return replacer(key, value);
		if (typeof value === "bigint") return value.toString() + bigIntSuffix;
		return value;
	}, space);
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Hex.js
var hexes$1 = /*#__PURE__*/ Array.from({ length: 256 }, (_v, i) => i.toString(16).padStart(2, "0"));
/**
* Asserts if the given value is {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.assert('abc')
* // @error: InvalidHexValueTypeError:
* // @error: Value `"abc"` of type `string` is an invalid hex type.
* // @error: Hex types must be represented as `"0x\${string}"`.
* ```
*
* @param value - The value to assert.
* @param options - Options.
*/
function assert$3(value, options = {}) {
	const { strict = false } = options;
	if (!value) throw new InvalidHexTypeError(value);
	if (typeof value !== "string") throw new InvalidHexTypeError(value);
	if (strict) {
		if (!/^0x[0-9a-fA-F]*$/.test(value)) throw new InvalidHexValueError(value);
	}
	if (!value.startsWith("0x")) throw new InvalidHexValueError(value);
}
/**
* Concatenates two or more {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.concat('0x123', '0x456')
* // @log: '0x123456'
* ```
*
* @param values - The {@link ox#Hex.Hex} values to concatenate.
* @returns The concatenated {@link ox#Hex.Hex} value.
*/
function concat(...values) {
	return `0x${values.reduce((acc, x) => acc + x.replace("0x", ""), "")}`;
}
/**
* Instantiates a {@link ox#Hex.Hex} value from a hex string or {@link ox#Bytes.Bytes} value.
*
* :::tip
*
* To instantiate from a **Boolean**, **String**, or **Number**, use one of the following:
*
* - `Hex.fromBoolean`
*
* - `Hex.fromString`
*
* - `Hex.fromNumber`
*
* :::
*
* @example
* ```ts twoslash
* import { Bytes, Hex } from 'ox'
*
* Hex.from('0x48656c6c6f20576f726c6421')
* // @log: '0x48656c6c6f20576f726c6421'
*
* Hex.from(Bytes.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]))
* // @log: '0x48656c6c6f20576f726c6421'
* ```
*
* @param value - The {@link ox#Bytes.Bytes} value to encode.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function from$3(value) {
	if (value instanceof Uint8Array) return fromBytes$1(value);
	if (Array.isArray(value)) return fromBytes$1(new Uint8Array(value));
	return value;
}
/**
* Encodes a {@link ox#Bytes.Bytes} value into a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { Bytes, Hex } from 'ox'
*
* Hex.fromBytes(Bytes.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]))
* // @log: '0x48656c6c6f20576f726c6421'
* ```
*
* @param value - The {@link ox#Bytes.Bytes} value to encode.
* @param options - Options.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function fromBytes$1(value, options = {}) {
	let string = "";
	for (let i = 0; i < value.length; i++) string += hexes$1[value[i]];
	const hex = `0x${string}`;
	if (typeof options.size === "number") {
		assertSize(hex, options.size);
		return padRight$1(hex, options.size);
	}
	return hex;
}
/**
* Encodes a number or bigint into a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.fromNumber(420)
* // @log: '0x1a4'
*
* Hex.fromNumber(420, { size: 32 })
* // @log: '0x00000000000000000000000000000000000000000000000000000000000001a4'
* ```
*
* @param value - The number or bigint value to encode.
* @param options - Options.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function fromNumber(value, options = {}) {
	const { signed, size } = options;
	const value_ = BigInt(value);
	let maxValue;
	if (size) if (signed) maxValue = (1n << BigInt(size) * 8n - 1n) - 1n;
	else maxValue = 2n ** (BigInt(size) * 8n) - 1n;
	else if (typeof value === "number") maxValue = BigInt(Number.MAX_SAFE_INTEGER);
	const minValue = typeof maxValue === "bigint" && signed ? -maxValue - 1n : 0;
	if (maxValue && value_ > maxValue || value_ < minValue) {
		const suffix = typeof value === "bigint" ? "n" : "";
		throw new IntegerOutOfRangeError({
			max: maxValue ? `${maxValue}${suffix}` : void 0,
			min: `${minValue}${suffix}`,
			signed,
			size,
			value: `${value}${suffix}`
		});
	}
	const hex = `0x${(signed && value_ < 0 ? (1n << BigInt(size * 8)) + BigInt(value_) : value_).toString(16)}`;
	if (size) return padLeft(hex, size);
	return hex;
}
/**
* Pads a {@link ox#Hex.Hex} value to the left with zero bytes until it reaches the given `size` (default: 32 bytes).
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.padLeft('0x1234', 4)
* // @log: '0x00001234'
* ```
*
* @param value - The {@link ox#Hex.Hex} value to pad.
* @param size - The size (in bytes) of the output hex value.
* @returns The padded {@link ox#Hex.Hex} value.
*/
function padLeft(value, size) {
	return pad(value, {
		dir: "left",
		size
	});
}
/**
* Pads a {@link ox#Hex.Hex} value to the right with zero bytes until it reaches the given `size` (default: 32 bytes).
*
* @example
* ```ts
* import { Hex } from 'ox'
*
* Hex.padRight('0x1234', 4)
* // @log: '0x12340000'
* ```
*
* @param value - The {@link ox#Hex.Hex} value to pad.
* @param size - The size (in bytes) of the output hex value.
* @returns The padded {@link ox#Hex.Hex} value.
*/
function padRight$1(value, size) {
	return pad(value, {
		dir: "right",
		size
	});
}
/**
* Returns a section of a {@link ox#Bytes.Bytes} value given a start/end bytes offset.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.slice('0x0123456789', 1, 4)
* // @log: '0x234567'
* ```
*
* @param value - The {@link ox#Hex.Hex} value to slice.
* @param start - The start offset (in bytes).
* @param end - The end offset (in bytes).
* @param options - Options.
* @returns The sliced {@link ox#Hex.Hex} value.
*/
function slice(value, start, end, options = {}) {
	const { strict } = options;
	assertStartOffset(value, start);
	const value_ = `0x${value.replace("0x", "").slice((start ?? 0) * 2, (end ?? value.length) * 2)}`;
	if (strict) assertEndOffset(value_, start, end);
	return value_;
}
/**
* Retrieves the size of a {@link ox#Hex.Hex} value (in bytes).
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.size('0xdeadbeef')
* // @log: 4
* ```
*
* @param value - The {@link ox#Hex.Hex} value to get the size of.
* @returns The size of the {@link ox#Hex.Hex} value (in bytes).
*/
function size$1(value) {
	return Math.ceil((value.length - 2) / 2);
}
/**
* Checks if the given value is {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { Bytes, Hex } from 'ox'
*
* Hex.validate('0xdeadbeef')
* // @log: true
*
* Hex.validate(Bytes.from([1, 2, 3]))
* // @log: false
* ```
*
* @param value - The value to check.
* @param options - Options.
* @returns `true` if the value is a {@link ox#Hex.Hex}, `false` otherwise.
*/
function validate$1(value, options = {}) {
	const { strict = false } = options;
	try {
		assert$3(value, { strict });
		return true;
	} catch {
		return false;
	}
}
/**
* Thrown when the provided integer is out of range, and cannot be represented as a hex value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.fromNumber(420182738912731283712937129)
* // @error: Hex.IntegerOutOfRangeError: Number \`4.2018273891273126e+26\` is not in safe unsigned integer range (`0` to `9007199254740991`)
* ```
*/
var IntegerOutOfRangeError = class extends BaseError {
	constructor({ max, min, signed, size, value }) {
		super(`Number \`${value}\` is not in safe${size ? ` ${size * 8}-bit` : ""}${signed ? " signed" : " unsigned"} integer range ${max ? `(\`${min}\` to \`${max}\`)` : `(above \`${min}\`)`}`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.IntegerOutOfRangeError"
		});
	}
};
/**
* Thrown when the provided value is not a valid hex type.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.assert(1)
* // @error: Hex.InvalidHexTypeError: Value `1` of type `number` is an invalid hex type.
* ```
*/
var InvalidHexTypeError = class extends BaseError {
	constructor(value) {
		super(`Value \`${typeof value === "object" ? stringify(value) : value}\` of type \`${typeof value}\` is an invalid hex type.`, { metaMessages: ["Hex types must be represented as `\"0x${string}\"`."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.InvalidHexTypeError"
		});
	}
};
/**
* Thrown when the provided hex value is invalid.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.assert('0x0123456789abcdefg')
* // @error: Hex.InvalidHexValueError: Value `0x0123456789abcdefg` is an invalid hex value.
* // @error: Hex values must start with `"0x"` and contain only hexadecimal characters (0-9, a-f, A-F).
* ```
*/
var InvalidHexValueError = class extends BaseError {
	constructor(value) {
		super(`Value \`${value}\` is an invalid hex value.`, { metaMessages: ["Hex values must start with `\"0x\"` and contain only hexadecimal characters (0-9, a-f, A-F)."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.InvalidHexValueError"
		});
	}
};
/**
* Thrown when the size of the value exceeds the expected max size.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.fromString('Hello World!', { size: 8 })
* // @error: Hex.SizeOverflowError: Size cannot exceed `8` bytes. Given size: `12` bytes.
* ```
*/
var SizeOverflowError$1 = class extends BaseError {
	constructor({ givenSize, maxSize }) {
		super(`Size cannot exceed \`${maxSize}\` bytes. Given size: \`${givenSize}\` bytes.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.SizeOverflowError"
		});
	}
};
/**
* Thrown when the slice offset exceeds the bounds of the value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.slice('0x0123456789', 6)
* // @error: Hex.SliceOffsetOutOfBoundsError: Slice starting at offset `6` is out-of-bounds (size: `5`).
* ```
*/
var SliceOffsetOutOfBoundsError$1 = class extends BaseError {
	constructor({ offset, position, size }) {
		super(`Slice ${position === "start" ? "starting" : "ending"} at offset \`${offset}\` is out-of-bounds (size: \`${size}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.SliceOffsetOutOfBoundsError"
		});
	}
};
/**
* Thrown when the size of the value exceeds the pad size.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.padLeft('0x1a4e12a45a21323123aaa87a897a897a898a6567a578a867a98778a667a85a875a87a6a787a65a675a6a9', 32)
* // @error: Hex.SizeExceedsPaddingSizeError: Hex size (`43`) exceeds padding size (`32`).
* ```
*/
var SizeExceedsPaddingSizeError$1 = class extends BaseError {
	constructor({ size, targetSize, type }) {
		super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (\`${size}\`) exceeds padding size (\`${targetSize}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.SizeExceedsPaddingSizeError"
		});
	}
};
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Bytes.js
var encoder = /*#__PURE__*/ new TextEncoder();
/**
* Asserts if the given value is {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.assert('abc')
* // @error: Bytes.InvalidBytesTypeError:
* // @error: Value `"abc"` of type `string` is an invalid Bytes value.
* // @error: Bytes values must be of type `Uint8Array`.
* ```
*
* @param value - Value to assert.
*/
function assert$2(value) {
	if (value instanceof Uint8Array) return;
	if (!value) throw new InvalidBytesTypeError(value);
	if (typeof value !== "object") throw new InvalidBytesTypeError(value);
	if (!("BYTES_PER_ELEMENT" in value)) throw new InvalidBytesTypeError(value);
	if (value.BYTES_PER_ELEMENT !== 1 || value.constructor.name !== "Uint8Array") throw new InvalidBytesTypeError(value);
}
/**
* Instantiates a {@link ox#Bytes.Bytes} value from a `Uint8Array`, a hex string, or an array of unsigned 8-bit integers.
*
* :::tip
*
* To instantiate from a **Boolean**, **String**, or **Number**, use one of the following:
*
* - `Bytes.fromBoolean`
*
* - `Bytes.fromString`
*
* - `Bytes.fromNumber`
*
* :::
*
* @example
* ```ts twoslash
* // @noErrors
* import { Bytes } from 'ox'
*
* const data = Bytes.from([255, 124, 5, 4])
* // @log: Uint8Array([255, 124, 5, 4])
*
* const data = Bytes.from('0xdeadbeef')
* // @log: Uint8Array([222, 173, 190, 239])
* ```
*
* @param value - Value to convert.
* @returns A {@link ox#Bytes.Bytes} instance.
*/
function from$2(value) {
	if (value instanceof Uint8Array) return value;
	if (typeof value === "string") return fromHex$2(value);
	return fromArray(value);
}
/**
* Converts an array of unsigned 8-bit integers into {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromArray([255, 124, 5, 4])
* // @log: Uint8Array([255, 124, 5, 4])
* ```
*
* @param value - Value to convert.
* @returns A {@link ox#Bytes.Bytes} instance.
*/
function fromArray(value) {
	return value instanceof Uint8Array ? value : new Uint8Array(value);
}
/**
* Encodes a {@link ox#Hex.Hex} value into {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromHex('0x48656c6c6f20776f726c6421')
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33])
* ```
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromHex('0x48656c6c6f20776f726c6421', { size: 32 })
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
* ```
*
* @param value - {@link ox#Hex.Hex} value to encode.
* @param options - Encoding options.
* @returns Encoded {@link ox#Bytes.Bytes}.
*/
function fromHex$2(value, options = {}) {
	const { size } = options;
	let hex = value;
	if (size) {
		assertSize(value, size);
		hex = padRight$1(value, size);
	}
	let hexString = hex.slice(2);
	if (hexString.length % 2) hexString = `0${hexString}`;
	const length = hexString.length / 2;
	const bytes = new Uint8Array(length);
	for (let index = 0, j = 0; index < length; index++) {
		const nibbleLeft = charCodeToBase16(hexString.charCodeAt(j++));
		const nibbleRight = charCodeToBase16(hexString.charCodeAt(j++));
		if (nibbleLeft === void 0 || nibbleRight === void 0) throw new BaseError(`Invalid byte sequence ("${hexString[j - 2]}${hexString[j - 1]}" in "${hexString}").`);
		bytes[index] = nibbleLeft * 16 + nibbleRight;
	}
	return bytes;
}
/**
* Encodes a string into {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromString('Hello world!')
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 119, 111, 114, 108, 100, 33])
* ```
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromString('Hello world!', { size: 32 })
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
* ```
*
* @param value - String to encode.
* @param options - Encoding options.
* @returns Encoded {@link ox#Bytes.Bytes}.
*/
function fromString(value, options = {}) {
	const { size } = options;
	const bytes = encoder.encode(value);
	if (typeof size === "number") {
		assertSize$1(bytes, size);
		return padRight(bytes, size);
	}
	return bytes;
}
/**
* Pads a {@link ox#Bytes.Bytes} value to the right with zero bytes until it reaches the given `size` (default: 32 bytes).
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.padRight(Bytes.from([1]), 4)
* // @log: Uint8Array([1, 0, 0, 0])
* ```
*
* @param value - {@link ox#Bytes.Bytes} value to pad.
* @param size - Size to pad the {@link ox#Bytes.Bytes} value to.
* @returns Padded {@link ox#Bytes.Bytes} value.
*/
function padRight(value, size) {
	return pad$1(value, {
		dir: "right",
		size
	});
}
/**
* Retrieves the size of a {@link ox#Bytes.Bytes} value.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.size(Bytes.from([1, 2, 3, 4]))
* // @log: 4
* ```
*
* @param value - {@link ox#Bytes.Bytes} value.
* @returns Size of the {@link ox#Bytes.Bytes} value.
*/
function size(value) {
	return value.length;
}
/**
* Checks if the given value is {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.validate('0x')
* // @log: false
*
* Bytes.validate(Bytes.from([1, 2, 3]))
* // @log: true
* ```
*
* @param value - Value to check.
* @returns `true` if the value is {@link ox#Bytes.Bytes}, otherwise `false`.
*/
function validate(value) {
	try {
		assert$2(value);
		return true;
	} catch {
		return false;
	}
}
/**
* Thrown when a value cannot be converted to bytes.
*
* @example
* ```ts twoslash
* // @noErrors
* import { Bytes } from 'ox'
*
* Bytes.from('foo')
* // @error: Bytes.InvalidBytesTypeError: Value `foo` of type `string` is an invalid Bytes value.
* ```
*/
var InvalidBytesTypeError = class extends BaseError {
	constructor(value) {
		super(`Value \`${typeof value === "object" ? stringify(value) : value}\` of type \`${typeof value}\` is an invalid Bytes value.`, { metaMessages: ["Bytes values must be of type `Bytes`."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.InvalidBytesTypeError"
		});
	}
};
/**
* Thrown when a size exceeds the maximum allowed size.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.fromString('Hello World!', { size: 8 })
* // @error: Bytes.SizeOverflowError: Size cannot exceed `8` bytes. Given size: `12` bytes.
* ```
*/
var SizeOverflowError = class extends BaseError {
	constructor({ givenSize, maxSize }) {
		super(`Size cannot exceed \`${maxSize}\` bytes. Given size: \`${givenSize}\` bytes.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.SizeOverflowError"
		});
	}
};
/**
* Thrown when a the padding size exceeds the maximum allowed size.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.padLeft(Bytes.fromString('Hello World!'), 8)
* // @error: [Bytes.SizeExceedsPaddingSizeError: Bytes size (`12`) exceeds padding size (`8`).
* ```
*/
var SizeExceedsPaddingSizeError = class extends BaseError {
	constructor({ size, targetSize, type }) {
		super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (\`${size}\`) exceeds padding size (\`${targetSize}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.SizeExceedsPaddingSizeError"
		});
	}
};
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Hash.js
/**
* Calculates the [Keccak256](https://en.wikipedia.org/wiki/SHA-3) hash of a {@link ox#Bytes.Bytes} or {@link ox#Hex.Hex} value.
*
* This function is a re-export of `keccak_256` from [`@noble/hashes`](https://github.com/paulmillr/noble-hashes), an audited & minimal JS hashing library.
*
* @example
* ```ts twoslash
* import { Hash } from 'ox'
*
* Hash.keccak256('0xdeadbeef')
* // @log: '0xd4fd4e189132273036449fc9e11198c739161b4c0116a9a2dccdfa1c492006f1'
* ```
*
* @example
* ### Calculate Hash of a String
*
* ```ts twoslash
* import { Hash, Hex } from 'ox'
*
* Hash.keccak256(Hex.fromString('hello world'))
* // @log: '0x3ea2f1d0abf3fc66cf29eebb70cbd4e7fe762ef8a09bcc06c8edf641230afec0'
* ```
*
* @example
* ### Configure Return Type
*
* ```ts twoslash
* import { Hash } from 'ox'
*
* Hash.keccak256('0xdeadbeef', { as: 'Bytes' })
* // @log: Uint8Array [...]
* ```
*
* @param value - {@link ox#Bytes.Bytes} or {@link ox#Hex.Hex} value.
* @param options - Options.
* @returns Keccak256 hash.
*/
function keccak256(value, options = {}) {
	const { as = typeof value === "string" ? "Hex" : "Bytes" } = options;
	const bytes = keccak_256(from$2(value));
	if (as === "Bytes") return bytes;
	return fromBytes$1(bytes);
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/internal/lru.js
/**
* @internal
*
* Map with a LRU (Least recently used) policy.
* @see https://en.wikipedia.org/wiki/Cache_replacement_policies#LRU
*/
var LruMap = class extends Map {
	constructor(size) {
		super();
		Object.defineProperty(this, "maxSize", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.maxSize = size;
	}
	get(key) {
		const value = super.get(key);
		if (super.has(key) && value !== void 0) {
			this.delete(key);
			super.set(key, value);
		}
		return value;
	}
	set(key, value) {
		super.set(key, value);
		if (this.maxSize && this.size > this.maxSize) {
			const firstKey = this.keys().next().value;
			if (firstKey) this.delete(firstKey);
		}
		return this;
	}
};
var checksum$1 = { checksum: /*#__PURE__*/ new LruMap(8192) }.checksum;
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/PublicKey.js
/**
* Asserts that a {@link ox#PublicKey.PublicKey} is valid.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* PublicKey.assert({
*   prefix: 4,
*   y: 49782753348462494199823712700004552394425719014458918871452329774910450607807n,
* })
* // @error: PublicKey.InvalidError: Value \`{"y":"1"}\` is not a valid public key.
* // @error: Public key must contain:
* // @error: - an `x` and `prefix` value (compressed)
* // @error: - an `x`, `y`, and `prefix` value (uncompressed)
* ```
*
* @param publicKey - The public key object to assert.
*/
function assert$1(publicKey, options = {}) {
	const { compressed } = options;
	const { prefix, x, y } = publicKey;
	if (compressed === false || typeof x === "bigint" && typeof y === "bigint") {
		if (prefix !== 4) throw new InvalidPrefixError({
			prefix,
			cause: new InvalidUncompressedPrefixError()
		});
		return;
	}
	if (compressed === true || typeof x === "bigint" && typeof y === "undefined") {
		if (prefix !== 3 && prefix !== 2) throw new InvalidPrefixError({
			prefix,
			cause: new InvalidCompressedPrefixError()
		});
		return;
	}
	throw new InvalidError({ publicKey });
}
/**
* Instantiates a typed {@link ox#PublicKey.PublicKey} object from a {@link ox#PublicKey.PublicKey}, {@link ox#Bytes.Bytes}, or {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.from({
*   prefix: 4,
*   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
*   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* })
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @example
* ### From Serialized
*
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.from('0x048318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5')
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @param value - The public key value to instantiate.
* @returns The instantiated {@link ox#PublicKey.PublicKey}.
*/
function from$1(value) {
	const publicKey = (() => {
		if (validate$1(value)) return fromHex$1(value);
		if (validate(value)) return fromBytes(value);
		const { prefix, x, y } = value;
		if (typeof x === "bigint" && typeof y === "bigint") return {
			prefix: prefix ?? 4,
			x,
			y
		};
		return {
			prefix,
			x
		};
	})();
	assert$1(publicKey);
	return publicKey;
}
/**
* Deserializes a {@link ox#PublicKey.PublicKey} from a {@link ox#Bytes.Bytes} value.
*
* @example
* ```ts twoslash
* // @noErrors
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.fromBytes(new Uint8Array([128, 3, 131, ...]))
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @param publicKey - The serialized public key.
* @returns The deserialized public key.
*/
function fromBytes(publicKey) {
	return fromHex$1(fromBytes$1(publicKey));
}
/**
* Deserializes a {@link ox#PublicKey.PublicKey} from a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.fromHex('0x8318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5')
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @example
* ### Deserializing a Compressed Public Key
*
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.fromHex('0x038318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed75')
* // @log: {
* // @log:   prefix: 3,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log: }
* ```
*
* @param publicKey - The serialized public key.
* @returns The deserialized public key.
*/
function fromHex$1(publicKey) {
	if (publicKey.length !== 132 && publicKey.length !== 130 && publicKey.length !== 68) throw new InvalidSerializedSizeError$1({ publicKey });
	if (publicKey.length === 130) return {
		prefix: 4,
		x: BigInt(slice(publicKey, 0, 32)),
		y: BigInt(slice(publicKey, 32, 64))
	};
	if (publicKey.length === 132) return {
		prefix: Number(slice(publicKey, 0, 1)),
		x: BigInt(slice(publicKey, 1, 33)),
		y: BigInt(slice(publicKey, 33, 65))
	};
	return {
		prefix: Number(slice(publicKey, 0, 1)),
		x: BigInt(slice(publicKey, 1, 33))
	};
}
/**
* Serializes a {@link ox#PublicKey.PublicKey} to {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.from({
*   prefix: 4,
*   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
*   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* })
*
* const hex = PublicKey.toHex(publicKey) // [!code focus]
* // @log: '0x048318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5'
* ```
*
* @param publicKey - The public key to serialize.
* @returns The serialized public key.
*/
function toHex(publicKey, options = {}) {
	assert$1(publicKey);
	const { prefix, x, y } = publicKey;
	const { includePrefix = true } = options;
	return concat(includePrefix ? fromNumber(prefix, { size: 1 }) : "0x", fromNumber(x, { size: 32 }), typeof y === "bigint" ? fromNumber(y, { size: 32 }) : "0x");
}
/**
* Thrown when a public key is invalid.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* PublicKey.assert({ y: 1n })
* // @error: PublicKey.InvalidError: Value `{"y":1n}` is not a valid public key.
* // @error: Public key must contain:
* // @error: - an `x` and `prefix` value (compressed)
* // @error: - an `x`, `y`, and `prefix` value (uncompressed)
* ```
*/
var InvalidError = class extends BaseError {
	constructor({ publicKey }) {
		super(`Value \`${stringify(publicKey)}\` is not a valid public key.`, { metaMessages: [
			"Public key must contain:",
			"- an `x` and `prefix` value (compressed)",
			"- an `x`, `y`, and `prefix` value (uncompressed)"
		] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidError"
		});
	}
};
/** Thrown when a public key has an invalid prefix. */
var InvalidPrefixError = class extends BaseError {
	constructor({ prefix, cause }) {
		super(`Prefix "${prefix}" is invalid.`, { cause });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidPrefixError"
		});
	}
};
/** Thrown when the public key has an invalid prefix for a compressed public key. */
var InvalidCompressedPrefixError = class extends BaseError {
	constructor() {
		super("Prefix must be 2 or 3 for compressed public keys.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidCompressedPrefixError"
		});
	}
};
/** Thrown when the public key has an invalid prefix for an uncompressed public key. */
var InvalidUncompressedPrefixError = class extends BaseError {
	constructor() {
		super("Prefix must be 4 for uncompressed public keys.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidUncompressedPrefixError"
		});
	}
};
/** Thrown when the public key has an invalid serialized size. */
var InvalidSerializedSizeError$1 = class extends BaseError {
	constructor({ publicKey }) {
		super(`Value \`${publicKey}\` is an invalid public key size.`, { metaMessages: ["Expected: 33 bytes (compressed + prefix), 64 bytes (uncompressed) or 65 bytes (uncompressed + prefix).", `Received ${size$1(from$3(publicKey))} bytes.`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidSerializedSizeError"
		});
	}
};
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Address.js
var addressRegex = /^0x[a-fA-F0-9]{40}$/;
/**
* Asserts that the given value is a valid {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.assert('0xA0Cf798816D4b9b9866b5330EEa46a18382f251e')
* ```
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.assert('0xdeadbeef')
* // @error: InvalidAddressError: Address "0xdeadbeef" is invalid.
* ```
*
* @param value - Value to assert if it is a valid address.
* @param options - Assertion options.
*/
function assert(value, options = {}) {
	const { strict = true } = options;
	if (!addressRegex.test(value)) throw new InvalidAddressError({
		address: value,
		cause: new InvalidInputError()
	});
	if (strict) {
		if (value.toLowerCase() === value) return;
		if (checksum(value) !== value) throw new InvalidAddressError({
			address: value,
			cause: new InvalidChecksumError()
		});
	}
}
/**
* Computes the checksum address for the given {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.checksum('0xa0cf798816d4b9b9866b5330eea46a18382f251e')
* // @log: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e'
* ```
*
* @param address - The address to compute the checksum for.
* @returns The checksummed address.
*/
function checksum(address) {
	if (checksum$1.has(address)) return checksum$1.get(address);
	assert(address, { strict: false });
	const hexAddress = address.substring(2).toLowerCase();
	const hash = keccak256(fromString(hexAddress), { as: "Bytes" });
	const characters = hexAddress.split("");
	for (let i = 0; i < 40; i += 2) {
		if (hash[i >> 1] >> 4 >= 8 && characters[i]) characters[i] = characters[i].toUpperCase();
		if ((hash[i >> 1] & 15) >= 8 && characters[i + 1]) characters[i + 1] = characters[i + 1].toUpperCase();
	}
	const result = `0x${characters.join("")}`;
	checksum$1.set(address, result);
	return result;
}
/**
* Converts a stringified address to a typed (checksummed) {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('0xa0cf798816d4b9b9866b5330eea46a18382f251e')
* // @log: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e'
* ```
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('0xa0cf798816d4b9b9866b5330eea46a18382f251e', {
*   checksum: false
* })
* // @log: '0xa0cf798816d4b9b9866b5330eea46a18382f251e'
* ```
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('hello')
* // @error: InvalidAddressError: Address "0xa" is invalid.
* ```
*
* @param address - An address string to convert to a typed Address.
* @param options - Conversion options.
* @returns The typed Address.
*/
function from(address, options = {}) {
	const { checksum: checksumVal = false } = options;
	assert(address);
	if (checksumVal) return checksum(address);
	return address;
}
/**
* Converts an ECDSA public key to an {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address, PublicKey } from 'ox'
*
* const publicKey = PublicKey.from(
*   '0x048318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5',
* )
* const address = Address.fromPublicKey(publicKey)
* // @log: '0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266'
* ```
*
* @param publicKey - The ECDSA public key to convert to an {@link ox#Address.Address}.
* @param options - Conversion options.
* @returns The {@link ox#Address.Address} corresponding to the public key.
*/
function fromPublicKey(publicKey, options = {}) {
	return from(`0x${keccak256(`0x${toHex(publicKey).slice(4)}`).substring(26)}`, options);
}
/**
* Thrown when an address is invalid.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('0x123')
* // @error: Address.InvalidAddressError: Address `0x123` is invalid.
* ```
*/
var InvalidAddressError = class extends BaseError {
	constructor({ address, cause }) {
		super(`Address "${address}" is invalid.`, { cause });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Address.InvalidAddressError"
		});
	}
};
/** Thrown when an address is not a 20 byte (40 hexadecimal character) value. */
var InvalidInputError = class extends BaseError {
	constructor() {
		super("Address is not a 20 byte (40 hexadecimal character) value.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Address.InvalidInputError"
		});
	}
};
/** Thrown when an address does not match its checksum counterpart. */
var InvalidChecksumError = class extends BaseError {
	constructor() {
		super("Address does not match its checksum counterpart.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Address.InvalidChecksumError"
		});
	}
};
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/hmac.js
/**
* HMAC: RFC2104 message authentication code.
* @module
*/
var HMAC$1 = class extends Hash$1 {
	constructor(hash, _key) {
		super();
		this.finished = false;
		this.destroyed = false;
		ahash$1(hash);
		const key = toBytes$1(_key);
		this.iHash = hash.create();
		if (typeof this.iHash.update !== "function") throw new Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen;
		this.outputLen = this.iHash.outputLen;
		const blockLen = this.blockLen;
		const pad = new Uint8Array(blockLen);
		pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
		for (let i = 0; i < pad.length; i++) pad[i] ^= 54;
		this.iHash.update(pad);
		this.oHash = hash.create();
		for (let i = 0; i < pad.length; i++) pad[i] ^= 106;
		this.oHash.update(pad);
		clean$1(pad);
	}
	update(buf) {
		aexists$1(this);
		this.iHash.update(buf);
		return this;
	}
	digestInto(out) {
		aexists$1(this);
		abytes$2(out, this.outputLen);
		this.finished = true;
		this.iHash.digestInto(out);
		this.oHash.update(out);
		this.oHash.digestInto(out);
		this.destroy();
	}
	digest() {
		const out = new Uint8Array(this.oHash.outputLen);
		this.digestInto(out);
		return out;
	}
	_cloneInto(to) {
		to || (to = Object.create(Object.getPrototypeOf(this), {}));
		const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
		to = to;
		to.finished = finished;
		to.destroyed = destroyed;
		to.blockLen = blockLen;
		to.outputLen = outputLen;
		to.oHash = oHash._cloneInto(to.oHash);
		to.iHash = iHash._cloneInto(to.iHash);
		return to;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = true;
		this.oHash.destroy();
		this.iHash.destroy();
	}
};
/**
* HMAC: RFC2104 message authentication code.
* @param hash - function that would be used e.g. sha256
* @param key - message key
* @param message - message data
* @example
* import { hmac } from '@noble/hashes/hmac';
* import { sha256 } from '@noble/hashes/sha2';
* const mac1 = hmac(sha256, 'key', 'message');
*/
var hmac$1 = (hash, key, message) => new HMAC$1(hash, key).update(message).digest();
hmac$1.create = (hash, key) => new HMAC$1(hash, key);
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/abstract/modular.js
/**
* Utils for modular division and finite fields.
* A finite field over 11 is integer number operations `mod 11`.
* There is no division: it is replaced by modular multiplicative inverse.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n$7 = BigInt(0), _1n$7 = BigInt(1), _2n$5 = /* @__PURE__ */ BigInt(2), _3n$3 = /* @__PURE__ */ BigInt(3);
var _4n$3 = /* @__PURE__ */ BigInt(4), _5n$1 = /* @__PURE__ */ BigInt(5), _8n$1 = /* @__PURE__ */ BigInt(8);
function mod$1(a, b) {
	const result = a % b;
	return result >= _0n$7 ? result : b + result;
}
/** Does `x^(2^power)` mod p. `pow2(30, 4)` == `30^(2^4)` */
function pow2$1(x, power, modulo) {
	let res = x;
	while (power-- > _0n$7) {
		res *= res;
		res %= modulo;
	}
	return res;
}
/**
* Inverses number over modulo.
* Implemented using [Euclidean GCD](https://brilliant.org/wiki/extended-euclidean-algorithm/).
*/
function invert$1(number, modulo) {
	if (number === _0n$7) throw new Error("invert: expected non-zero number");
	if (modulo <= _0n$7) throw new Error("invert: expected positive modulus, got " + modulo);
	let a = mod$1(number, modulo);
	let b = modulo;
	let x = _0n$7, y = _1n$7, u = _1n$7, v = _0n$7;
	while (a !== _0n$7) {
		const q = b / a;
		const r = b % a;
		const m = x - u * q;
		const n = y - v * q;
		b = a, a = r, x = u, y = v, u = m, v = n;
	}
	if (b !== _1n$7) throw new Error("invert: does not exist");
	return mod$1(x, modulo);
}
function sqrt3mod4$1(Fp, n) {
	const p1div4 = (Fp.ORDER + _1n$7) / _4n$3;
	const root = Fp.pow(n, p1div4);
	if (!Fp.eql(Fp.sqr(root), n)) throw new Error("Cannot find square root");
	return root;
}
function sqrt5mod8$1(Fp, n) {
	const p5div8 = (Fp.ORDER - _5n$1) / _8n$1;
	const n2 = Fp.mul(n, _2n$5);
	const v = Fp.pow(n2, p5div8);
	const nv = Fp.mul(n, v);
	const i = Fp.mul(Fp.mul(nv, _2n$5), v);
	const root = Fp.mul(nv, Fp.sub(i, Fp.ONE));
	if (!Fp.eql(Fp.sqr(root), n)) throw new Error("Cannot find square root");
	return root;
}
/**
* Tonelli-Shanks square root search algorithm.
* 1. https://eprint.iacr.org/2012/685.pdf (page 12)
* 2. Square Roots from 1; 24, 51, 10 to Dan Shanks
* @param P field order
* @returns function that takes field Fp (created from P) and number n
*/
function tonelliShanks$1(P) {
	if (P < BigInt(3)) throw new Error("sqrt is not defined for small field");
	let Q = P - _1n$7;
	let S = 0;
	while (Q % _2n$5 === _0n$7) {
		Q /= _2n$5;
		S++;
	}
	let Z = _2n$5;
	const _Fp = Field$1(P);
	while (FpLegendre$1(_Fp, Z) === 1) if (Z++ > 1e3) throw new Error("Cannot find square root: probably non-prime P");
	if (S === 1) return sqrt3mod4$1;
	let cc = _Fp.pow(Z, Q);
	const Q1div2 = (Q + _1n$7) / _2n$5;
	return function tonelliSlow(Fp, n) {
		if (Fp.is0(n)) return n;
		if (FpLegendre$1(Fp, n) !== 1) throw new Error("Cannot find square root");
		let M = S;
		let c = Fp.mul(Fp.ONE, cc);
		let t = Fp.pow(n, Q);
		let R = Fp.pow(n, Q1div2);
		while (!Fp.eql(t, Fp.ONE)) {
			if (Fp.is0(t)) return Fp.ZERO;
			let i = 1;
			let t_tmp = Fp.sqr(t);
			while (!Fp.eql(t_tmp, Fp.ONE)) {
				i++;
				t_tmp = Fp.sqr(t_tmp);
				if (i === M) throw new Error("Cannot find square root");
			}
			const exponent = _1n$7 << BigInt(M - i - 1);
			const b = Fp.pow(c, exponent);
			M = i;
			c = Fp.sqr(b);
			t = Fp.mul(t, c);
			R = Fp.mul(R, b);
		}
		return R;
	};
}
/**
* Square root for a finite field. Will try optimized versions first:
*
* 1. P ≡ 3 (mod 4)
* 2. P ≡ 5 (mod 8)
* 3. Tonelli-Shanks algorithm
*
* Different algorithms can give different roots, it is up to user to decide which one they want.
* For example there is FpSqrtOdd/FpSqrtEven to choice root based on oddness (used for hash-to-curve).
*/
function FpSqrt$1(P) {
	if (P % _4n$3 === _3n$3) return sqrt3mod4$1;
	if (P % _8n$1 === _5n$1) return sqrt5mod8$1;
	return tonelliShanks$1(P);
}
var FIELD_FIELDS$1 = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function validateField$1(field) {
	return validateObject(field, FIELD_FIELDS$1.reduce((map, val) => {
		map[val] = "function";
		return map;
	}, {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	}));
}
/**
* Same as `pow` but for Fp: non-constant-time.
* Unsafe in some contexts: uses ladder, so can expose bigint bits.
*/
function FpPow$1(Fp, num, power) {
	if (power < _0n$7) throw new Error("invalid exponent, negatives unsupported");
	if (power === _0n$7) return Fp.ONE;
	if (power === _1n$7) return num;
	let p = Fp.ONE;
	let d = num;
	while (power > _0n$7) {
		if (power & _1n$7) p = Fp.mul(p, d);
		d = Fp.sqr(d);
		power >>= _1n$7;
	}
	return p;
}
/**
* Efficiently invert an array of Field elements.
* Exception-free. Will return `undefined` for 0 elements.
* @param passZero map 0 to 0 (instead of undefined)
*/
function FpInvertBatch$1(Fp, nums, passZero = false) {
	const inverted = new Array(nums.length).fill(passZero ? Fp.ZERO : void 0);
	const multipliedAcc = nums.reduce((acc, num, i) => {
		if (Fp.is0(num)) return acc;
		inverted[i] = acc;
		return Fp.mul(acc, num);
	}, Fp.ONE);
	const invertedAcc = Fp.inv(multipliedAcc);
	nums.reduceRight((acc, num, i) => {
		if (Fp.is0(num)) return acc;
		inverted[i] = Fp.mul(acc, inverted[i]);
		return Fp.mul(acc, num);
	}, invertedAcc);
	return inverted;
}
/**
* Legendre symbol.
* Legendre constant is used to calculate Legendre symbol (a | p)
* which denotes the value of a^((p-1)/2) (mod p).
*
* * (a | p) ≡ 1    if a is a square (mod p), quadratic residue
* * (a | p) ≡ -1   if a is not a square (mod p), quadratic non residue
* * (a | p) ≡ 0    if a ≡ 0 (mod p)
*/
function FpLegendre$1(Fp, n) {
	const p1mod2 = (Fp.ORDER - _1n$7) / _2n$5;
	const powered = Fp.pow(n, p1mod2);
	const yes = Fp.eql(powered, Fp.ONE);
	const zero = Fp.eql(powered, Fp.ZERO);
	const no = Fp.eql(powered, Fp.neg(Fp.ONE));
	if (!yes && !zero && !no) throw new Error("invalid Legendre symbol result");
	return yes ? 1 : zero ? 0 : -1;
}
function nLength$1(n, nBitLength) {
	if (nBitLength !== void 0) anumber$1(nBitLength);
	const _nBitLength = nBitLength !== void 0 ? nBitLength : n.toString(2).length;
	return {
		nBitLength: _nBitLength,
		nByteLength: Math.ceil(_nBitLength / 8)
	};
}
/**
* Initializes a finite field over prime.
* Major performance optimizations:
* * a) denormalized operations like mulN instead of mul
* * b) same object shape: never add or remove keys
* * c) Object.freeze
* Fragile: always run a benchmark on a change.
* Security note: operations don't check 'isValid' for all elements for performance reasons,
* it is caller responsibility to check this.
* This is low-level code, please make sure you know what you're doing.
* @param ORDER prime positive bigint
* @param bitLen how many bits the field consumes
* @param isLE (def: false) if encoding / decoding should be in little-endian
* @param redef optional faster redefinitions of sqrt and other methods
*/
function Field$1(ORDER, bitLen, isLE = false, redef = {}) {
	if (ORDER <= _0n$7) throw new Error("invalid field: expected ORDER > 0, got " + ORDER);
	const { nBitLength: BITS, nByteLength: BYTES } = nLength$1(ORDER, bitLen);
	if (BYTES > 2048) throw new Error("invalid field: expected ORDER of <= 2048 bytes");
	let sqrtP;
	const f = Object.freeze({
		ORDER,
		isLE,
		BITS,
		BYTES,
		MASK: bitMask$1(BITS),
		ZERO: _0n$7,
		ONE: _1n$7,
		create: (num) => mod$1(num, ORDER),
		isValid: (num) => {
			if (typeof num !== "bigint") throw new Error("invalid field element: expected bigint, got " + typeof num);
			return _0n$7 <= num && num < ORDER;
		},
		is0: (num) => num === _0n$7,
		isOdd: (num) => (num & _1n$7) === _1n$7,
		neg: (num) => mod$1(-num, ORDER),
		eql: (lhs, rhs) => lhs === rhs,
		sqr: (num) => mod$1(num * num, ORDER),
		add: (lhs, rhs) => mod$1(lhs + rhs, ORDER),
		sub: (lhs, rhs) => mod$1(lhs - rhs, ORDER),
		mul: (lhs, rhs) => mod$1(lhs * rhs, ORDER),
		pow: (num, power) => FpPow$1(f, num, power),
		div: (lhs, rhs) => mod$1(lhs * invert$1(rhs, ORDER), ORDER),
		sqrN: (num) => num * num,
		addN: (lhs, rhs) => lhs + rhs,
		subN: (lhs, rhs) => lhs - rhs,
		mulN: (lhs, rhs) => lhs * rhs,
		inv: (num) => invert$1(num, ORDER),
		sqrt: redef.sqrt || ((n) => {
			if (!sqrtP) sqrtP = FpSqrt$1(ORDER);
			return sqrtP(f, n);
		}),
		toBytes: (num) => isLE ? numberToBytesLE$1(num, BYTES) : numberToBytesBE$1(num, BYTES),
		fromBytes: (bytes) => {
			if (bytes.length !== BYTES) throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
			return isLE ? bytesToNumberLE$1(bytes) : bytesToNumberBE$1(bytes);
		},
		invertBatch: (lst) => FpInvertBatch$1(f, lst),
		cmov: (a, b, c) => c ? b : a
	});
	return Object.freeze(f);
}
/**
* Returns total number of bytes consumed by the field element.
* For example, 32 bytes for usual 256-bit weierstrass curve.
* @param fieldOrder number of field elements, usually CURVE.n
* @returns byte length of field
*/
function getFieldBytesLength$1(fieldOrder) {
	if (typeof fieldOrder !== "bigint") throw new Error("field order must be bigint");
	const bitLength = fieldOrder.toString(2).length;
	return Math.ceil(bitLength / 8);
}
/**
* Returns minimal amount of bytes that can be safely reduced
* by field order.
* Should be 2^-128 for 128-bit curve such as P256.
* @param fieldOrder number of field elements, usually CURVE.n
* @returns byte length of target hash
*/
function getMinHashLength$1(fieldOrder) {
	const length = getFieldBytesLength$1(fieldOrder);
	return length + Math.ceil(length / 2);
}
/**
* "Constant-time" private key generation utility.
* Can take (n + n/2) or more bytes of uniform input e.g. from CSPRNG or KDF
* and convert them into private scalar, with the modulo bias being negligible.
* Needs at least 48 bytes of input for 32-byte private key.
* https://research.kudelskisecurity.com/2020/07/28/the-definitive-guide-to-modulo-bias-and-how-to-avoid-it/
* FIPS 186-5, A.2 https://csrc.nist.gov/publications/detail/fips/186/5/final
* RFC 9380, https://www.rfc-editor.org/rfc/rfc9380#section-5
* @param hash hash output from SHA3 or a similar function
* @param groupOrder size of subgroup - (e.g. secp256k1.CURVE.n)
* @param isLE interpret hash bytes as LE num
* @returns valid private scalar
*/
function mapHashToField$1(key, fieldOrder, isLE = false) {
	const len = key.length;
	const fieldLen = getFieldBytesLength$1(fieldOrder);
	const minLen = getMinHashLength$1(fieldOrder);
	if (len < 16 || len < minLen || len > 1024) throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
	const reduced = mod$1(isLE ? bytesToNumberLE$1(key) : bytesToNumberBE$1(key), fieldOrder - _1n$7) + _1n$7;
	return isLE ? numberToBytesLE$1(reduced, fieldLen) : numberToBytesBE$1(reduced, fieldLen);
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/abstract/curve.js
/**
* Methods for elliptic curve multiplication by scalars.
* Contains wNAF, pippenger
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n$6 = BigInt(0);
var _1n$6 = BigInt(1);
function constTimeNegate(condition, item) {
	const neg = item.negate();
	return condition ? neg : item;
}
function validateW$1(W, bits) {
	if (!Number.isSafeInteger(W) || W <= 0 || W > bits) throw new Error("invalid window size, expected [1.." + bits + "], got W=" + W);
}
function calcWOpts$1(W, scalarBits) {
	validateW$1(W, scalarBits);
	const windows = Math.ceil(scalarBits / W) + 1;
	const windowSize = 2 ** (W - 1);
	const maxNumber = 2 ** W;
	return {
		windows,
		windowSize,
		mask: bitMask$1(W),
		maxNumber,
		shiftBy: BigInt(W)
	};
}
function calcOffsets$1(n, window, wOpts) {
	const { windowSize, mask, maxNumber, shiftBy } = wOpts;
	let wbits = Number(n & mask);
	let nextN = n >> shiftBy;
	if (wbits > windowSize) {
		wbits -= maxNumber;
		nextN += _1n$6;
	}
	const offsetStart = window * windowSize;
	const offset = offsetStart + Math.abs(wbits) - 1;
	const isZero = wbits === 0;
	const isNeg = wbits < 0;
	const isNegF = window % 2 !== 0;
	return {
		nextN,
		offset,
		isZero,
		isNeg,
		isNegF,
		offsetF: offsetStart
	};
}
function validateMSMPoints$1(points, c) {
	if (!Array.isArray(points)) throw new Error("array expected");
	points.forEach((p, i) => {
		if (!(p instanceof c)) throw new Error("invalid point at index " + i);
	});
}
function validateMSMScalars$1(scalars, field) {
	if (!Array.isArray(scalars)) throw new Error("array of scalars expected");
	scalars.forEach((s, i) => {
		if (!field.isValid(s)) throw new Error("invalid scalar at index " + i);
	});
}
var pointPrecomputes$1 = /* @__PURE__ */ new WeakMap();
var pointWindowSizes$1 = /* @__PURE__ */ new WeakMap();
function getW$1(P) {
	return pointWindowSizes$1.get(P) || 1;
}
/**
* Elliptic curve multiplication of Point by scalar. Fragile.
* Scalars should always be less than curve order: this should be checked inside of a curve itself.
* Creates precomputation tables for fast multiplication:
* - private scalar is split by fixed size windows of W bits
* - every window point is collected from window's table & added to accumulator
* - since windows are different, same point inside tables won't be accessed more than once per calc
* - each multiplication is 'Math.ceil(CURVE_ORDER / 𝑊) + 1' point additions (fixed for any scalar)
* - +1 window is neccessary for wNAF
* - wNAF reduces table size: 2x less memory + 2x faster generation, but 10% slower multiplication
*
* @todo Research returning 2d JS array of windows, instead of a single window.
* This would allow windows to be in different memory locations
*/
function wNAF$1(c, bits) {
	return {
		constTimeNegate,
		hasPrecomputes(elm) {
			return getW$1(elm) !== 1;
		},
		unsafeLadder(elm, n, p = c.ZERO) {
			let d = elm;
			while (n > _0n$6) {
				if (n & _1n$6) p = p.add(d);
				d = d.double();
				n >>= _1n$6;
			}
			return p;
		},
		/**
		* Creates a wNAF precomputation window. Used for caching.
		* Default window size is set by `utils.precompute()` and is equal to 8.
		* Number of precomputed points depends on the curve size:
		* 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
		* - 𝑊 is the window size
		* - 𝑛 is the bitlength of the curve order.
		* For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
		* @param elm Point instance
		* @param W window size
		* @returns precomputed point tables flattened to a single array
		*/
		precomputeWindow(elm, W) {
			const { windows, windowSize } = calcWOpts$1(W, bits);
			const points = [];
			let p = elm;
			let base = p;
			for (let window = 0; window < windows; window++) {
				base = p;
				points.push(base);
				for (let i = 1; i < windowSize; i++) {
					base = base.add(p);
					points.push(base);
				}
				p = base.double();
			}
			return points;
		},
		/**
		* Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
		* @param W window size
		* @param precomputes precomputed tables
		* @param n scalar (we don't check here, but should be less than curve order)
		* @returns real and fake (for const-time) points
		*/
		wNAF(W, precomputes, n) {
			let p = c.ZERO;
			let f = c.BASE;
			const wo = calcWOpts$1(W, bits);
			for (let window = 0; window < wo.windows; window++) {
				const { nextN, offset, isZero, isNeg, isNegF, offsetF } = calcOffsets$1(n, window, wo);
				n = nextN;
				if (isZero) f = f.add(constTimeNegate(isNegF, precomputes[offsetF]));
				else p = p.add(constTimeNegate(isNeg, precomputes[offset]));
			}
			return {
				p,
				f
			};
		},
		/**
		* Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
		* @param W window size
		* @param precomputes precomputed tables
		* @param n scalar (we don't check here, but should be less than curve order)
		* @param acc accumulator point to add result of multiplication
		* @returns point
		*/
		wNAFUnsafe(W, precomputes, n, acc = c.ZERO) {
			const wo = calcWOpts$1(W, bits);
			for (let window = 0; window < wo.windows; window++) {
				if (n === _0n$6) break;
				const { nextN, offset, isZero, isNeg } = calcOffsets$1(n, window, wo);
				n = nextN;
				if (isZero) continue;
				else {
					const item = precomputes[offset];
					acc = acc.add(isNeg ? item.negate() : item);
				}
			}
			return acc;
		},
		getPrecomputes(W, P, transform) {
			let comp = pointPrecomputes$1.get(P);
			if (!comp) {
				comp = this.precomputeWindow(P, W);
				if (W !== 1) pointPrecomputes$1.set(P, transform(comp));
			}
			return comp;
		},
		wNAFCached(P, n, transform) {
			const W = getW$1(P);
			return this.wNAF(W, this.getPrecomputes(W, P, transform), n);
		},
		wNAFCachedUnsafe(P, n, transform, prev) {
			const W = getW$1(P);
			if (W === 1) return this.unsafeLadder(P, n, prev);
			return this.wNAFUnsafe(W, this.getPrecomputes(W, P, transform), n, prev);
		},
		setWindowSize(P, W) {
			validateW$1(W, bits);
			pointWindowSizes$1.set(P, W);
			pointPrecomputes$1.delete(P);
		}
	};
}
/**
* Pippenger algorithm for multi-scalar multiplication (MSM, Pa + Qb + Rc + ...).
* 30x faster vs naive addition on L=4096, 10x faster than precomputes.
* For N=254bit, L=1, it does: 1024 ADD + 254 DBL. For L=5: 1536 ADD + 254 DBL.
* Algorithmically constant-time (for same L), even when 1 point + scalar, or when scalar = 0.
* @param c Curve Point constructor
* @param fieldN field over CURVE.N - important that it's not over CURVE.P
* @param points array of L curve points
* @param scalars array of L scalars (aka private keys / bigints)
*/
function pippenger$1(c, fieldN, points, scalars) {
	validateMSMPoints$1(points, c);
	validateMSMScalars$1(scalars, fieldN);
	const plength = points.length;
	const slength = scalars.length;
	if (plength !== slength) throw new Error("arrays of points and scalars must have equal length");
	const zero = c.ZERO;
	const wbits = bitLen$1(BigInt(plength));
	let windowSize = 1;
	if (wbits > 12) windowSize = wbits - 3;
	else if (wbits > 4) windowSize = wbits - 2;
	else if (wbits > 0) windowSize = 2;
	const MASK = bitMask$1(windowSize);
	const buckets = new Array(Number(MASK) + 1).fill(zero);
	const lastBits = Math.floor((fieldN.BITS - 1) / windowSize) * windowSize;
	let sum = zero;
	for (let i = lastBits; i >= 0; i -= windowSize) {
		buckets.fill(zero);
		for (let j = 0; j < slength; j++) {
			const scalar = scalars[j];
			const wbits = Number(scalar >> BigInt(i) & MASK);
			buckets[wbits] = buckets[wbits].add(points[j]);
		}
		let resI = zero;
		for (let j = buckets.length - 1, sumI = zero; j > 0; j--) {
			sumI = sumI.add(buckets[j]);
			resI = resI.add(sumI);
		}
		sum = sum.add(resI);
		if (i !== 0) for (let j = 0; j < windowSize; j++) sum = sum.double();
	}
	return sum;
}
function validateBasic(curve) {
	validateField$1(curve.Fp);
	validateObject(curve, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	});
	return Object.freeze({
		...nLength$1(curve.n, curve.nBitLength),
		...curve,
		p: curve.Fp.ORDER
	});
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/abstract/weierstrass.js
/**
* Short Weierstrass curve methods. The formula is: y² = x³ + ax + b.
*
* ### Parameters
*
* To initialize a weierstrass curve, one needs to pass following params:
*
* * a: formula param
* * b: formula param
* * Fp: finite field of prime characteristic P; may be complex (Fp2). Arithmetics is done in field
* * n: order of prime subgroup a.k.a total amount of valid curve points
* * Gx: Base point (x, y) aka generator point. Gx = x coordinate
* * Gy: ...y coordinate
* * h: cofactor, usually 1. h*n = curve group order (n is only subgroup order)
* * lowS: whether to enable (default) or disable "low-s" non-malleable signatures
*
* ### Design rationale for types
*
* * Interaction between classes from different curves should fail:
*   `k256.Point.BASE.add(p256.Point.BASE)`
* * For this purpose we want to use `instanceof` operator, which is fast and works during runtime
* * Different calls of `curve()` would return different classes -
*   `curve(params) !== curve(params)`: if somebody decided to monkey-patch their curve,
*   it won't affect others
*
* TypeScript can't infer types for classes created inside a function. Classes is one instance
* of nominative types in TypeScript and interfaces only check for shape, so it's hard to create
* unique type for every function call.
*
* We can use generic types via some param, like curve opts, but that would:
*     1. Enable interaction between `curve(params)` and `curve(params)` (curves of same params)
*     which is hard to debug.
*     2. Params can be generic and we can't enforce them to be constant value:
*     if somebody creates curve from non-constant params,
*     it would be allowed to interact with other curves with non-constant params
*
* @todo https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-7.html#unique-symbol
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function validateSigVerOpts(opts) {
	if (opts.lowS !== void 0) abool("lowS", opts.lowS);
	if (opts.prehash !== void 0) abool("prehash", opts.prehash);
}
function validatePointOpts(curve) {
	const opts = validateBasic(curve);
	validateObject(opts, {
		a: "field",
		b: "field"
	}, {
		allowInfinityPoint: "boolean",
		allowedPrivateKeyLengths: "array",
		clearCofactor: "function",
		fromBytes: "function",
		isTorsionFree: "function",
		toBytes: "function",
		wrapPrivateKey: "boolean"
	});
	const { endo, Fp, a } = opts;
	if (endo) {
		if (!Fp.eql(a, Fp.ZERO)) throw new Error("invalid endo: CURVE.a must be 0");
		if (typeof endo !== "object" || typeof endo.beta !== "bigint" || typeof endo.splitScalar !== "function") throw new Error("invalid endo: expected \"beta\": bigint and \"splitScalar\": function");
	}
	return Object.freeze({ ...opts });
}
var DERErr$1 = class extends Error {
	constructor(m = "") {
		super(m);
	}
};
/**
* ASN.1 DER encoding utilities. ASN is very complex & fragile. Format:
*
*     [0x30 (SEQUENCE), bytelength, 0x02 (INTEGER), intLength, R, 0x02 (INTEGER), intLength, S]
*
* Docs: https://letsencrypt.org/docs/a-warm-welcome-to-asn1-and-der/, https://luca.ntop.org/Teaching/Appunti/asn1.html
*/
var DER$1 = {
	Err: DERErr$1,
	_tlv: {
		encode: (tag, data) => {
			const { Err: E } = DER$1;
			if (tag < 0 || tag > 256) throw new E("tlv.encode: wrong tag");
			if (data.length & 1) throw new E("tlv.encode: unpadded data");
			const dataLen = data.length / 2;
			const len = numberToHexUnpadded$1(dataLen);
			if (len.length / 2 & 128) throw new E("tlv.encode: long form length too big");
			const lenLen = dataLen > 127 ? numberToHexUnpadded$1(len.length / 2 | 128) : "";
			return numberToHexUnpadded$1(tag) + lenLen + len + data;
		},
		decode(tag, data) {
			const { Err: E } = DER$1;
			let pos = 0;
			if (tag < 0 || tag > 256) throw new E("tlv.encode: wrong tag");
			if (data.length < 2 || data[pos++] !== tag) throw new E("tlv.decode: wrong tlv");
			const first = data[pos++];
			const isLong = !!(first & 128);
			let length = 0;
			if (!isLong) length = first;
			else {
				const lenLen = first & 127;
				if (!lenLen) throw new E("tlv.decode(long): indefinite length not supported");
				if (lenLen > 4) throw new E("tlv.decode(long): byte length is too big");
				const lengthBytes = data.subarray(pos, pos + lenLen);
				if (lengthBytes.length !== lenLen) throw new E("tlv.decode: length bytes not complete");
				if (lengthBytes[0] === 0) throw new E("tlv.decode(long): zero leftmost byte");
				for (const b of lengthBytes) length = length << 8 | b;
				pos += lenLen;
				if (length < 128) throw new E("tlv.decode(long): not minimal encoding");
			}
			const v = data.subarray(pos, pos + length);
			if (v.length !== length) throw new E("tlv.decode: wrong value length");
			return {
				v,
				l: data.subarray(pos + length)
			};
		}
	},
	_int: {
		encode(num) {
			const { Err: E } = DER$1;
			if (num < _0n$5) throw new E("integer: negative integers are not allowed");
			let hex = numberToHexUnpadded$1(num);
			if (Number.parseInt(hex[0], 16) & 8) hex = "00" + hex;
			if (hex.length & 1) throw new E("unexpected DER parsing assertion: unpadded hex");
			return hex;
		},
		decode(data) {
			const { Err: E } = DER$1;
			if (data[0] & 128) throw new E("invalid signature integer: negative");
			if (data[0] === 0 && !(data[1] & 128)) throw new E("invalid signature integer: unnecessary leading zero");
			return bytesToNumberBE$1(data);
		}
	},
	toSig(hex) {
		const { Err: E, _int: int, _tlv: tlv } = DER$1;
		const data = ensureBytes$1("signature", hex);
		const { v: seqBytes, l: seqLeftBytes } = tlv.decode(48, data);
		if (seqLeftBytes.length) throw new E("invalid signature: left bytes after parsing");
		const { v: rBytes, l: rLeftBytes } = tlv.decode(2, seqBytes);
		const { v: sBytes, l: sLeftBytes } = tlv.decode(2, rLeftBytes);
		if (sLeftBytes.length) throw new E("invalid signature: left bytes after parsing");
		return {
			r: int.decode(rBytes),
			s: int.decode(sBytes)
		};
	},
	hexFromSig(sig) {
		const { _tlv: tlv, _int: int } = DER$1;
		const seq = tlv.encode(2, int.encode(sig.r)) + tlv.encode(2, int.encode(sig.s));
		return tlv.encode(48, seq);
	}
};
function numToSizedHex(num, size) {
	return bytesToHex$1(numberToBytesBE$1(num, size));
}
var _0n$5 = BigInt(0), _1n$5 = BigInt(1), _3n$2 = BigInt(3), _4n$2 = BigInt(4);
function weierstrassPoints(opts) {
	const CURVE = validatePointOpts(opts);
	const { Fp } = CURVE;
	const Fn = Field$1(CURVE.n, CURVE.nBitLength);
	const toBytes = CURVE.toBytes || ((_c, point, _isCompressed) => {
		const a = point.toAffine();
		return concatBytes$1(Uint8Array.from([4]), Fp.toBytes(a.x), Fp.toBytes(a.y));
	});
	const fromBytes = CURVE.fromBytes || ((bytes) => {
		const tail = bytes.subarray(1);
		return {
			x: Fp.fromBytes(tail.subarray(0, Fp.BYTES)),
			y: Fp.fromBytes(tail.subarray(Fp.BYTES, 2 * Fp.BYTES))
		};
	});
	/**
	* y² = x³ + ax + b: Short weierstrass curve formula. Takes x, returns y².
	* @returns y²
	*/
	function weierstrassEquation(x) {
		const { a, b } = CURVE;
		const x2 = Fp.sqr(x);
		const x3 = Fp.mul(x2, x);
		return Fp.add(Fp.add(x3, Fp.mul(x, a)), b);
	}
	function isValidXY(x, y) {
		const left = Fp.sqr(y);
		const right = weierstrassEquation(x);
		return Fp.eql(left, right);
	}
	if (!isValidXY(CURVE.Gx, CURVE.Gy)) throw new Error("bad curve params: generator point");
	const _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n$2), _4n$2);
	const _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
	if (Fp.is0(Fp.add(_4a3, _27b2))) throw new Error("bad curve params: a or b");
	function isWithinCurveOrder(num) {
		return inRange$1(num, _1n$5, CURVE.n);
	}
	function normPrivateKeyToScalar(key) {
		const { allowedPrivateKeyLengths: lengths, nByteLength, wrapPrivateKey, n: N } = CURVE;
		if (lengths && typeof key !== "bigint") {
			if (isBytes$1(key)) key = bytesToHex$1(key);
			if (typeof key !== "string" || !lengths.includes(key.length)) throw new Error("invalid private key");
			key = key.padStart(nByteLength * 2, "0");
		}
		let num;
		try {
			num = typeof key === "bigint" ? key : bytesToNumberBE$1(ensureBytes$1("private key", key, nByteLength));
		} catch (error) {
			throw new Error("invalid private key, expected hex or " + nByteLength + " bytes, got " + typeof key);
		}
		if (wrapPrivateKey) num = mod$1(num, N);
		aInRange$1("private key", num, _1n$5, N);
		return num;
	}
	function aprjpoint(other) {
		if (!(other instanceof Point)) throw new Error("ProjectivePoint expected");
	}
	const toAffineMemo = memoized$1((p, iz) => {
		const { px: x, py: y, pz: z } = p;
		if (Fp.eql(z, Fp.ONE)) return {
			x,
			y
		};
		const is0 = p.is0();
		if (iz == null) iz = is0 ? Fp.ONE : Fp.inv(z);
		const ax = Fp.mul(x, iz);
		const ay = Fp.mul(y, iz);
		const zz = Fp.mul(z, iz);
		if (is0) return {
			x: Fp.ZERO,
			y: Fp.ZERO
		};
		if (!Fp.eql(zz, Fp.ONE)) throw new Error("invZ was invalid");
		return {
			x: ax,
			y: ay
		};
	});
	const assertValidMemo = memoized$1((p) => {
		if (p.is0()) {
			if (CURVE.allowInfinityPoint && !Fp.is0(p.py)) return;
			throw new Error("bad point: ZERO");
		}
		const { x, y } = p.toAffine();
		if (!Fp.isValid(x) || !Fp.isValid(y)) throw new Error("bad point: x or y not FE");
		if (!isValidXY(x, y)) throw new Error("bad point: equation left != right");
		if (!p.isTorsionFree()) throw new Error("bad point: not in prime-order subgroup");
		return true;
	});
	/**
	* Projective Point works in 3d / projective (homogeneous) coordinates: (X, Y, Z) ∋ (x=X/Z, y=Y/Z)
	* Default Point works in 2d / affine coordinates: (x, y)
	* We're doing calculations in projective, because its operations don't require costly inversion.
	*/
	class Point {
		constructor(px, py, pz) {
			if (px == null || !Fp.isValid(px)) throw new Error("x required");
			if (py == null || !Fp.isValid(py) || Fp.is0(py)) throw new Error("y required");
			if (pz == null || !Fp.isValid(pz)) throw new Error("z required");
			this.px = px;
			this.py = py;
			this.pz = pz;
			Object.freeze(this);
		}
		static fromAffine(p) {
			const { x, y } = p || {};
			if (!p || !Fp.isValid(x) || !Fp.isValid(y)) throw new Error("invalid affine point");
			if (p instanceof Point) throw new Error("projective point not allowed");
			const is0 = (i) => Fp.eql(i, Fp.ZERO);
			if (is0(x) && is0(y)) return Point.ZERO;
			return new Point(x, y, Fp.ONE);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		/**
		* Takes a bunch of Projective Points but executes only one
		* inversion on all of them. Inversion is very slow operation,
		* so this improves performance massively.
		* Optimization: converts a list of projective points to a list of identical points with Z=1.
		*/
		static normalizeZ(points) {
			const toInv = FpInvertBatch$1(Fp, points.map((p) => p.pz));
			return points.map((p, i) => p.toAffine(toInv[i])).map(Point.fromAffine);
		}
		/**
		* Converts hash string or Uint8Array to Point.
		* @param hex short/long ECDSA hex
		*/
		static fromHex(hex) {
			const P = Point.fromAffine(fromBytes(ensureBytes$1("pointHex", hex)));
			P.assertValidity();
			return P;
		}
		static fromPrivateKey(privateKey) {
			return Point.BASE.multiply(normPrivateKeyToScalar(privateKey));
		}
		static msm(points, scalars) {
			return pippenger$1(Point, Fn, points, scalars);
		}
		_setWindowSize(windowSize) {
			wnaf.setWindowSize(this, windowSize);
		}
		assertValidity() {
			assertValidMemo(this);
		}
		hasEvenY() {
			const { y } = this.toAffine();
			if (Fp.isOdd) return !Fp.isOdd(y);
			throw new Error("Field doesn't support isOdd");
		}
		/**
		* Compare one point to another.
		*/
		equals(other) {
			aprjpoint(other);
			const { px: X1, py: Y1, pz: Z1 } = this;
			const { px: X2, py: Y2, pz: Z2 } = other;
			const U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1));
			const U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
			return U1 && U2;
		}
		/**
		* Flips point to one corresponding to (x, -y) in Affine coordinates.
		*/
		negate() {
			return new Point(this.px, Fp.neg(this.py), this.pz);
		}
		double() {
			const { a, b } = CURVE;
			const b3 = Fp.mul(b, _3n$2);
			const { px: X1, py: Y1, pz: Z1 } = this;
			let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
			let t0 = Fp.mul(X1, X1);
			let t1 = Fp.mul(Y1, Y1);
			let t2 = Fp.mul(Z1, Z1);
			let t3 = Fp.mul(X1, Y1);
			t3 = Fp.add(t3, t3);
			Z3 = Fp.mul(X1, Z1);
			Z3 = Fp.add(Z3, Z3);
			X3 = Fp.mul(a, Z3);
			Y3 = Fp.mul(b3, t2);
			Y3 = Fp.add(X3, Y3);
			X3 = Fp.sub(t1, Y3);
			Y3 = Fp.add(t1, Y3);
			Y3 = Fp.mul(X3, Y3);
			X3 = Fp.mul(t3, X3);
			Z3 = Fp.mul(b3, Z3);
			t2 = Fp.mul(a, t2);
			t3 = Fp.sub(t0, t2);
			t3 = Fp.mul(a, t3);
			t3 = Fp.add(t3, Z3);
			Z3 = Fp.add(t0, t0);
			t0 = Fp.add(Z3, t0);
			t0 = Fp.add(t0, t2);
			t0 = Fp.mul(t0, t3);
			Y3 = Fp.add(Y3, t0);
			t2 = Fp.mul(Y1, Z1);
			t2 = Fp.add(t2, t2);
			t0 = Fp.mul(t2, t3);
			X3 = Fp.sub(X3, t0);
			Z3 = Fp.mul(t2, t1);
			Z3 = Fp.add(Z3, Z3);
			Z3 = Fp.add(Z3, Z3);
			return new Point(X3, Y3, Z3);
		}
		add(other) {
			aprjpoint(other);
			const { px: X1, py: Y1, pz: Z1 } = this;
			const { px: X2, py: Y2, pz: Z2 } = other;
			let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
			const a = CURVE.a;
			const b3 = Fp.mul(CURVE.b, _3n$2);
			let t0 = Fp.mul(X1, X2);
			let t1 = Fp.mul(Y1, Y2);
			let t2 = Fp.mul(Z1, Z2);
			let t3 = Fp.add(X1, Y1);
			let t4 = Fp.add(X2, Y2);
			t3 = Fp.mul(t3, t4);
			t4 = Fp.add(t0, t1);
			t3 = Fp.sub(t3, t4);
			t4 = Fp.add(X1, Z1);
			let t5 = Fp.add(X2, Z2);
			t4 = Fp.mul(t4, t5);
			t5 = Fp.add(t0, t2);
			t4 = Fp.sub(t4, t5);
			t5 = Fp.add(Y1, Z1);
			X3 = Fp.add(Y2, Z2);
			t5 = Fp.mul(t5, X3);
			X3 = Fp.add(t1, t2);
			t5 = Fp.sub(t5, X3);
			Z3 = Fp.mul(a, t4);
			X3 = Fp.mul(b3, t2);
			Z3 = Fp.add(X3, Z3);
			X3 = Fp.sub(t1, Z3);
			Z3 = Fp.add(t1, Z3);
			Y3 = Fp.mul(X3, Z3);
			t1 = Fp.add(t0, t0);
			t1 = Fp.add(t1, t0);
			t2 = Fp.mul(a, t2);
			t4 = Fp.mul(b3, t4);
			t1 = Fp.add(t1, t2);
			t2 = Fp.sub(t0, t2);
			t2 = Fp.mul(a, t2);
			t4 = Fp.add(t4, t2);
			t0 = Fp.mul(t1, t4);
			Y3 = Fp.add(Y3, t0);
			t0 = Fp.mul(t5, t4);
			X3 = Fp.mul(t3, X3);
			X3 = Fp.sub(X3, t0);
			t0 = Fp.mul(t3, t1);
			Z3 = Fp.mul(t5, Z3);
			Z3 = Fp.add(Z3, t0);
			return new Point(X3, Y3, Z3);
		}
		subtract(other) {
			return this.add(other.negate());
		}
		is0() {
			return this.equals(Point.ZERO);
		}
		wNAF(n) {
			return wnaf.wNAFCached(this, n, Point.normalizeZ);
		}
		/**
		* Non-constant-time multiplication. Uses double-and-add algorithm.
		* It's faster, but should only be used when you don't care about
		* an exposed private key e.g. sig verification, which works over *public* keys.
		*/
		multiplyUnsafe(sc) {
			const { endo, n: N } = CURVE;
			aInRange$1("scalar", sc, _0n$5, N);
			const I = Point.ZERO;
			if (sc === _0n$5) return I;
			if (this.is0() || sc === _1n$5) return this;
			if (!endo || wnaf.hasPrecomputes(this)) return wnaf.wNAFCachedUnsafe(this, sc, Point.normalizeZ);
			/** See docs for {@link EndomorphismOpts} */
			let { k1neg, k1, k2neg, k2 } = endo.splitScalar(sc);
			let k1p = I;
			let k2p = I;
			let d = this;
			while (k1 > _0n$5 || k2 > _0n$5) {
				if (k1 & _1n$5) k1p = k1p.add(d);
				if (k2 & _1n$5) k2p = k2p.add(d);
				d = d.double();
				k1 >>= _1n$5;
				k2 >>= _1n$5;
			}
			if (k1neg) k1p = k1p.negate();
			if (k2neg) k2p = k2p.negate();
			k2p = new Point(Fp.mul(k2p.px, endo.beta), k2p.py, k2p.pz);
			return k1p.add(k2p);
		}
		/**
		* Constant time multiplication.
		* Uses wNAF method. Windowed method may be 10% faster,
		* but takes 2x longer to generate and consumes 2x memory.
		* Uses precomputes when available.
		* Uses endomorphism for Koblitz curves.
		* @param scalar by which the point would be multiplied
		* @returns New point
		*/
		multiply(scalar) {
			const { endo, n: N } = CURVE;
			aInRange$1("scalar", scalar, _1n$5, N);
			let point, fake;
			/** See docs for {@link EndomorphismOpts} */
			if (endo) {
				const { k1neg, k1, k2neg, k2 } = endo.splitScalar(scalar);
				let { p: k1p, f: f1p } = this.wNAF(k1);
				let { p: k2p, f: f2p } = this.wNAF(k2);
				k1p = wnaf.constTimeNegate(k1neg, k1p);
				k2p = wnaf.constTimeNegate(k2neg, k2p);
				k2p = new Point(Fp.mul(k2p.px, endo.beta), k2p.py, k2p.pz);
				point = k1p.add(k2p);
				fake = f1p.add(f2p);
			} else {
				const { p, f } = this.wNAF(scalar);
				point = p;
				fake = f;
			}
			return Point.normalizeZ([point, fake])[0];
		}
		/**
		* Efficiently calculate `aP + bQ`. Unsafe, can expose private key, if used incorrectly.
		* Not using Strauss-Shamir trick: precomputation tables are faster.
		* The trick could be useful if both P and Q are not G (not in our case).
		* @returns non-zero affine point
		*/
		multiplyAndAddUnsafe(Q, a, b) {
			const G = Point.BASE;
			const mul = (P, a) => a === _0n$5 || a === _1n$5 || !P.equals(G) ? P.multiplyUnsafe(a) : P.multiply(a);
			const sum = mul(this, a).add(mul(Q, b));
			return sum.is0() ? void 0 : sum;
		}
		toAffine(iz) {
			return toAffineMemo(this, iz);
		}
		isTorsionFree() {
			const { h: cofactor, isTorsionFree } = CURVE;
			if (cofactor === _1n$5) return true;
			if (isTorsionFree) return isTorsionFree(Point, this);
			throw new Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			const { h: cofactor, clearCofactor } = CURVE;
			if (cofactor === _1n$5) return this;
			if (clearCofactor) return clearCofactor(Point, this);
			return this.multiplyUnsafe(CURVE.h);
		}
		toRawBytes(isCompressed = true) {
			abool("isCompressed", isCompressed);
			this.assertValidity();
			return toBytes(Point, this, isCompressed);
		}
		toHex(isCompressed = true) {
			abool("isCompressed", isCompressed);
			return bytesToHex$1(this.toRawBytes(isCompressed));
		}
	}
	Point.BASE = new Point(CURVE.Gx, CURVE.Gy, Fp.ONE);
	Point.ZERO = new Point(Fp.ZERO, Fp.ONE, Fp.ZERO);
	const { endo, nBitLength } = CURVE;
	const wnaf = wNAF$1(Point, endo ? Math.ceil(nBitLength / 2) : nBitLength);
	return {
		CURVE,
		ProjectivePoint: Point,
		normPrivateKeyToScalar,
		weierstrassEquation,
		isWithinCurveOrder
	};
}
function validateOpts(curve) {
	const opts = validateBasic(curve);
	validateObject(opts, {
		hash: "hash",
		hmac: "function",
		randomBytes: "function"
	}, {
		bits2int: "function",
		bits2int_modN: "function",
		lowS: "boolean"
	});
	return Object.freeze({
		lowS: true,
		...opts
	});
}
/**
* Creates short weierstrass curve and ECDSA signature methods for it.
* @example
* import { Field } from '@noble/curves/abstract/modular';
* // Before that, define BigInt-s: a, b, p, n, Gx, Gy
* const curve = weierstrass({ a, b, Fp: Field(p), n, Gx, Gy, h: 1n })
*/
function weierstrass$1(curveDef) {
	const CURVE = validateOpts(curveDef);
	const { Fp, n: CURVE_ORDER, nByteLength, nBitLength } = CURVE;
	const compressedLen = Fp.BYTES + 1;
	const uncompressedLen = 2 * Fp.BYTES + 1;
	function modN(a) {
		return mod$1(a, CURVE_ORDER);
	}
	function invN(a) {
		return invert$1(a, CURVE_ORDER);
	}
	const { ProjectivePoint: Point, normPrivateKeyToScalar, weierstrassEquation, isWithinCurveOrder } = weierstrassPoints({
		...CURVE,
		toBytes(_c, point, isCompressed) {
			const a = point.toAffine();
			const x = Fp.toBytes(a.x);
			const cat = concatBytes$1;
			abool("isCompressed", isCompressed);
			if (isCompressed) return cat(Uint8Array.from([point.hasEvenY() ? 2 : 3]), x);
			else return cat(Uint8Array.from([4]), x, Fp.toBytes(a.y));
		},
		fromBytes(bytes) {
			const len = bytes.length;
			const head = bytes[0];
			const tail = bytes.subarray(1);
			if (len === compressedLen && (head === 2 || head === 3)) {
				const x = bytesToNumberBE$1(tail);
				if (!inRange$1(x, _1n$5, Fp.ORDER)) throw new Error("Point is not on curve");
				const y2 = weierstrassEquation(x);
				let y;
				try {
					y = Fp.sqrt(y2);
				} catch (sqrtError) {
					const suffix = sqrtError instanceof Error ? ": " + sqrtError.message : "";
					throw new Error("Point is not on curve" + suffix);
				}
				const isYOdd = (y & _1n$5) === _1n$5;
				if ((head & 1) === 1 !== isYOdd) y = Fp.neg(y);
				return {
					x,
					y
				};
			} else if (len === uncompressedLen && head === 4) return {
				x: Fp.fromBytes(tail.subarray(0, Fp.BYTES)),
				y: Fp.fromBytes(tail.subarray(Fp.BYTES, 2 * Fp.BYTES))
			};
			else {
				const cl = compressedLen;
				const ul = uncompressedLen;
				throw new Error("invalid Point, expected length of " + cl + ", or uncompressed " + ul + ", got " + len);
			}
		}
	});
	function isBiggerThanHalfOrder(number) {
		return number > CURVE_ORDER >> _1n$5;
	}
	function normalizeS(s) {
		return isBiggerThanHalfOrder(s) ? modN(-s) : s;
	}
	const slcNum = (b, from, to) => bytesToNumberBE$1(b.slice(from, to));
	/**
	* ECDSA signature with its (r, s) properties. Supports DER & compact representations.
	*/
	class Signature {
		constructor(r, s, recovery) {
			aInRange$1("r", r, _1n$5, CURVE_ORDER);
			aInRange$1("s", s, _1n$5, CURVE_ORDER);
			this.r = r;
			this.s = s;
			if (recovery != null) this.recovery = recovery;
			Object.freeze(this);
		}
		static fromCompact(hex) {
			const l = nByteLength;
			hex = ensureBytes$1("compactSignature", hex, l * 2);
			return new Signature(slcNum(hex, 0, l), slcNum(hex, l, 2 * l));
		}
		static fromDER(hex) {
			const { r, s } = DER$1.toSig(ensureBytes$1("DER", hex));
			return new Signature(r, s);
		}
		/**
		* @todo remove
		* @deprecated
		*/
		assertValidity() {}
		addRecoveryBit(recovery) {
			return new Signature(this.r, this.s, recovery);
		}
		recoverPublicKey(msgHash) {
			const { r, s, recovery: rec } = this;
			const h = bits2int_modN(ensureBytes$1("msgHash", msgHash));
			if (rec == null || ![
				0,
				1,
				2,
				3
			].includes(rec)) throw new Error("recovery id invalid");
			const radj = rec === 2 || rec === 3 ? r + CURVE.n : r;
			if (radj >= Fp.ORDER) throw new Error("recovery id 2 or 3 invalid");
			const prefix = (rec & 1) === 0 ? "02" : "03";
			const R = Point.fromHex(prefix + numToSizedHex(radj, Fp.BYTES));
			const ir = invN(radj);
			const u1 = modN(-h * ir);
			const u2 = modN(s * ir);
			const Q = Point.BASE.multiplyAndAddUnsafe(R, u1, u2);
			if (!Q) throw new Error("point at infinify");
			Q.assertValidity();
			return Q;
		}
		hasHighS() {
			return isBiggerThanHalfOrder(this.s);
		}
		normalizeS() {
			return this.hasHighS() ? new Signature(this.r, modN(-this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return hexToBytes$1(this.toDERHex());
		}
		toDERHex() {
			return DER$1.hexFromSig(this);
		}
		toCompactRawBytes() {
			return hexToBytes$1(this.toCompactHex());
		}
		toCompactHex() {
			const l = nByteLength;
			return numToSizedHex(this.r, l) + numToSizedHex(this.s, l);
		}
	}
	const utils = {
		isValidPrivateKey(privateKey) {
			try {
				normPrivateKeyToScalar(privateKey);
				return true;
			} catch (error) {
				return false;
			}
		},
		normPrivateKeyToScalar,
		/**
		* Produces cryptographically secure private key from random of size
		* (groupLen + ceil(groupLen / 2)) with modulo bias being negligible.
		*/
		randomPrivateKey: () => {
			const length = getMinHashLength$1(CURVE.n);
			return mapHashToField$1(CURVE.randomBytes(length), CURVE.n);
		},
		/**
		* Creates precompute table for an arbitrary EC point. Makes point "cached".
		* Allows to massively speed-up `point.multiply(scalar)`.
		* @returns cached point
		* @example
		* const fast = utils.precompute(8, ProjectivePoint.fromHex(someonesPubKey));
		* fast.multiply(privKey); // much faster ECDH now
		*/
		precompute(windowSize = 8, point = Point.BASE) {
			point._setWindowSize(windowSize);
			point.multiply(BigInt(3));
			return point;
		}
	};
	/**
	* Computes public key for a private key. Checks for validity of the private key.
	* @param privateKey private key
	* @param isCompressed whether to return compact (default), or full key
	* @returns Public key, full when isCompressed=false; short when isCompressed=true
	*/
	function getPublicKey(privateKey, isCompressed = true) {
		return Point.fromPrivateKey(privateKey).toRawBytes(isCompressed);
	}
	/**
	* Quick and dirty check for item being public key. Does not validate hex, or being on-curve.
	*/
	function isProbPub(item) {
		if (typeof item === "bigint") return false;
		if (item instanceof Point) return true;
		const len = ensureBytes$1("key", item).length;
		const fpl = Fp.BYTES;
		const compLen = fpl + 1;
		const uncompLen = 2 * fpl + 1;
		if (CURVE.allowedPrivateKeyLengths || nByteLength === compLen) return;
		else return len === compLen || len === uncompLen;
	}
	/**
	* ECDH (Elliptic Curve Diffie Hellman).
	* Computes shared public key from private key and public key.
	* Checks: 1) private key validity 2) shared key is on-curve.
	* Does NOT hash the result.
	* @param privateA private key
	* @param publicB different public key
	* @param isCompressed whether to return compact (default), or full key
	* @returns shared public key
	*/
	function getSharedSecret(privateA, publicB, isCompressed = true) {
		if (isProbPub(privateA) === true) throw new Error("first arg must be private key");
		if (isProbPub(publicB) === false) throw new Error("second arg must be public key");
		return Point.fromHex(publicB).multiply(normPrivateKeyToScalar(privateA)).toRawBytes(isCompressed);
	}
	const bits2int = CURVE.bits2int || function(bytes) {
		if (bytes.length > 8192) throw new Error("input is too large");
		const num = bytesToNumberBE$1(bytes);
		const delta = bytes.length * 8 - nBitLength;
		return delta > 0 ? num >> BigInt(delta) : num;
	};
	const bits2int_modN = CURVE.bits2int_modN || function(bytes) {
		return modN(bits2int(bytes));
	};
	const ORDER_MASK = bitMask$1(nBitLength);
	/**
	* Converts to bytes. Checks if num in `[0..ORDER_MASK-1]` e.g.: `[0..2^256-1]`.
	*/
	function int2octets(num) {
		aInRange$1("num < 2^" + nBitLength, num, _0n$5, ORDER_MASK);
		return numberToBytesBE$1(num, nByteLength);
	}
	function prepSig(msgHash, privateKey, opts = defaultSigOpts) {
		if (["recovered", "canonical"].some((k) => k in opts)) throw new Error("sign() legacy options not supported");
		const { hash, randomBytes } = CURVE;
		let { lowS, prehash, extraEntropy: ent } = opts;
		if (lowS == null) lowS = true;
		msgHash = ensureBytes$1("msgHash", msgHash);
		validateSigVerOpts(opts);
		if (prehash) msgHash = ensureBytes$1("prehashed msgHash", hash(msgHash));
		const h1int = bits2int_modN(msgHash);
		const d = normPrivateKeyToScalar(privateKey);
		const seedArgs = [int2octets(d), int2octets(h1int)];
		if (ent != null && ent !== false) {
			const e = ent === true ? randomBytes(Fp.BYTES) : ent;
			seedArgs.push(ensureBytes$1("extraEntropy", e));
		}
		const seed = concatBytes$1(...seedArgs);
		const m = h1int;
		function k2sig(kBytes) {
			const k = bits2int(kBytes);
			if (!isWithinCurveOrder(k)) return;
			const ik = invN(k);
			const q = Point.BASE.multiply(k).toAffine();
			const r = modN(q.x);
			if (r === _0n$5) return;
			const s = modN(ik * modN(m + r * d));
			if (s === _0n$5) return;
			let recovery = (q.x === r ? 0 : 2) | Number(q.y & _1n$5);
			let normS = s;
			if (lowS && isBiggerThanHalfOrder(s)) {
				normS = normalizeS(s);
				recovery ^= 1;
			}
			return new Signature(r, normS, recovery);
		}
		return {
			seed,
			k2sig
		};
	}
	const defaultSigOpts = {
		lowS: CURVE.lowS,
		prehash: false
	};
	const defaultVerOpts = {
		lowS: CURVE.lowS,
		prehash: false
	};
	/**
	* Signs message hash with a private key.
	* ```
	* sign(m, d, k) where
	*   (x, y) = G × k
	*   r = x mod n
	*   s = (m + dr)/k mod n
	* ```
	* @param msgHash NOT message. msg needs to be hashed to `msgHash`, or use `prehash`.
	* @param privKey private key
	* @param opts lowS for non-malleable sigs. extraEntropy for mixing randomness into k. prehash will hash first arg.
	* @returns signature with recovery param
	*/
	function sign(msgHash, privKey, opts = defaultSigOpts) {
		const { seed, k2sig } = prepSig(msgHash, privKey, opts);
		const C = CURVE;
		return createHmacDrbg$1(C.hash.outputLen, C.nByteLength, C.hmac)(seed, k2sig);
	}
	Point.BASE._setWindowSize(8);
	/**
	* Verifies a signature against message hash and public key.
	* Rejects lowS signatures by default: to override,
	* specify option `{lowS: false}`. Implements section 4.1.4 from https://www.secg.org/sec1-v2.pdf:
	*
	* ```
	* verify(r, s, h, P) where
	*   U1 = hs^-1 mod n
	*   U2 = rs^-1 mod n
	*   R = U1⋅G - U2⋅P
	*   mod(R.x, n) == r
	* ```
	*/
	function verify(signature, msgHash, publicKey, opts = defaultVerOpts) {
		const sg = signature;
		msgHash = ensureBytes$1("msgHash", msgHash);
		publicKey = ensureBytes$1("publicKey", publicKey);
		const { lowS, prehash, format } = opts;
		validateSigVerOpts(opts);
		if ("strict" in opts) throw new Error("options.strict was renamed to lowS");
		if (format !== void 0 && format !== "compact" && format !== "der") throw new Error("format must be compact or der");
		const isHex = typeof sg === "string" || isBytes$1(sg);
		const isObj = !isHex && !format && typeof sg === "object" && sg !== null && typeof sg.r === "bigint" && typeof sg.s === "bigint";
		if (!isHex && !isObj) throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		let _sig = void 0;
		let P;
		try {
			if (isObj) _sig = new Signature(sg.r, sg.s);
			if (isHex) {
				try {
					if (format !== "compact") _sig = Signature.fromDER(sg);
				} catch (derError) {
					if (!(derError instanceof DER$1.Err)) throw derError;
				}
				if (!_sig && format !== "der") _sig = Signature.fromCompact(sg);
			}
			P = Point.fromHex(publicKey);
		} catch (error) {
			return false;
		}
		if (!_sig) return false;
		if (lowS && _sig.hasHighS()) return false;
		if (prehash) msgHash = CURVE.hash(msgHash);
		const { r, s } = _sig;
		const h = bits2int_modN(msgHash);
		const is = invN(s);
		const u1 = modN(h * is);
		const u2 = modN(r * is);
		const R = Point.BASE.multiplyAndAddUnsafe(P, u1, u2)?.toAffine();
		if (!R) return false;
		return modN(R.x) === r;
	}
	return {
		CURVE,
		getPublicKey,
		getSharedSecret,
		sign,
		verify,
		ProjectivePoint: Point,
		Signature,
		utils
	};
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/_shortw_utils.js
/**
* Utilities for short weierstrass curves, combined with noble-hashes.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
/** connects noble-curves to noble-hashes */
function getHash(hash) {
	return {
		hash,
		hmac: (key, ...msgs) => hmac$1(hash, key, concatBytes$2(...msgs)),
		randomBytes: randomBytes$1
	};
}
function createCurve$1(curveDef, defHash) {
	const create = (hash) => weierstrass$1({
		...curveDef,
		...getHash(hash)
	});
	return {
		...create(defHash),
		create
	};
}
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/secp256k1.js
/**
* NIST secp256k1. See [pdf](https://www.secg.org/sec2-v2.pdf).
*
* Seems to be rigid (not backdoored)
* [as per discussion](https://bitcointalk.org/index.php?topic=289795.msg3183975#msg3183975).
*
* secp256k1 belongs to Koblitz curves: it has efficiently computable endomorphism.
* Endomorphism uses 2x less RAM, speeds up precomputation by 2x and ECDH / key recovery by 20%.
* For precomputed wNAF it trades off 1/2 init time & 1/3 ram for 20% perf hit.
* [See explanation](https://gist.github.com/paulmillr/eb670806793e84df628a7c434a873066).
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var secp256k1P = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
var secp256k1N = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141");
var _0n$4 = BigInt(0);
var _1n$4 = BigInt(1);
var _2n$3 = BigInt(2);
var divNearest$1 = (a, b) => (a + b / _2n$3) / b;
/**
* √n = n^((p+1)/4) for fields p = 3 mod 4. We unwrap the loop and multiply bit-by-bit.
* (P+1n/4n).toString(2) would produce bits [223x 1, 0, 22x 1, 4x 0, 11, 00]
*/
function sqrtMod$1(y) {
	const P = secp256k1P;
	const _3n = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
	const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
	const b2 = y * y * y % P;
	const b3 = b2 * b2 * y % P;
	const b11 = pow2$1(pow2$1(pow2$1(b3, _3n, P) * b3 % P, _3n, P) * b3 % P, _2n$3, P) * b2 % P;
	const b22 = pow2$1(b11, _11n, P) * b11 % P;
	const b44 = pow2$1(b22, _22n, P) * b22 % P;
	const b88 = pow2$1(b44, _44n, P) * b44 % P;
	const root = pow2$1(pow2$1(pow2$1(pow2$1(pow2$1(pow2$1(b88, _88n, P) * b88 % P, _44n, P) * b44 % P, _3n, P) * b3 % P, _23n, P) * b22 % P, _6n, P) * b2 % P, _2n$3, P);
	if (!Fpk1$1.eql(Fpk1$1.sqr(root), y)) throw new Error("Cannot find square root");
	return root;
}
var Fpk1$1 = Field$1(secp256k1P, void 0, void 0, { sqrt: sqrtMod$1 });
/**
* secp256k1 curve, ECDSA and ECDH methods.
*
* Field: `2n**256n - 2n**32n - 2n**9n - 2n**8n - 2n**7n - 2n**6n - 2n**4n - 1n`
*
* @example
* ```js
* import { secp256k1 } from '@noble/curves/secp256k1';
* const priv = secp256k1.utils.randomPrivateKey();
* const pub = secp256k1.getPublicKey(priv);
* const msg = new Uint8Array(32).fill(1); // message hash (not message) in ecdsa
* const sig = secp256k1.sign(msg, priv); // `{prehash: true}` option is available
* const isValid = secp256k1.verify(sig, msg, pub) === true;
* ```
*/
var secp256k1$1 = createCurve$1({
	a: _0n$4,
	b: BigInt(7),
	Fp: Fpk1$1,
	n: secp256k1N,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	h: BigInt(1),
	lowS: true,
	endo: {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		splitScalar: (k) => {
			const n = secp256k1N;
			const a1 = BigInt("0x3086d221a7d46bcde86c90e49284eb15");
			const b1 = -_1n$4 * BigInt("0xe4437ed6010e88286f547fa90abfe4c3");
			const a2 = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8");
			const b2 = a1;
			const POW_2_128 = BigInt("0x100000000000000000000000000000000");
			const c1 = divNearest$1(b2 * k, n);
			const c2 = divNearest$1(-b1 * k, n);
			let k1 = mod$1(k - c1 * a1 - c2 * a2, n);
			let k2 = mod$1(-c1 * b1 - c2 * b2, n);
			const k1neg = k1 > POW_2_128;
			const k2neg = k2 > POW_2_128;
			if (k1neg) k1 = n - k1;
			if (k2neg) k2 = n - k2;
			if (k1 > POW_2_128 || k2 > POW_2_128) throw new Error("splitScalar: Endomorphism failed, k=" + k);
			return {
				k1neg,
				k1,
				k2neg,
				k2
			};
		}
	}
}, sha256$1);
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Signature.js
/**
* Deserializes a {@link ox#Hex.Hex} signature into a structured {@link ox#Signature.Signature}.
*
* @example
* ```ts twoslash
* import { Signature } from 'ox'
*
* Signature.fromHex('0x6e100a352ec6ad1b70802290e18aeed190704973570f3b8ed42cb9808e2ea6bf4a90a229a244495b41890987806fcbd2d5d23fc0dbe5f5256c2613c039d76db81c')
* // @log: { r: 5231...n, s: 3522...n, yParity: 0 }
* ```
*
* @param serialized - The serialized signature.
* @returns The deserialized {@link ox#Signature.Signature}.
*/
function fromHex(signature) {
	if (signature.length !== 130 && signature.length !== 132) throw new InvalidSerializedSizeError({ signature });
	const r = BigInt(slice(signature, 0, 32));
	const s = BigInt(slice(signature, 32, 64));
	const yParity = (() => {
		const yParity = Number(`0x${signature.slice(130)}`);
		if (Number.isNaN(yParity)) return void 0;
		try {
			return vToYParity(yParity);
		} catch {
			throw new InvalidYParityError({ value: yParity });
		}
	})();
	if (typeof yParity === "undefined") return {
		r,
		s
	};
	return {
		r,
		s,
		yParity
	};
}
/**
* Converts a ECDSA `v` value to a `yParity` value.
*
* @example
* ```ts twoslash
* import { Signature } from 'ox'
*
* const yParity = Signature.vToYParity(28)
* // @log: 1
* ```
*
* @param v - The ECDSA `v` value to convert.
* @returns The `yParity` value.
*/
function vToYParity(v) {
	if (v === 0 || v === 27) return 0;
	if (v === 1 || v === 28) return 1;
	if (v >= 35) return v % 2 === 0 ? 1 : 0;
	throw new InvalidVError({ value: v });
}
/** Thrown when the serialized signature is of an invalid size. */
var InvalidSerializedSizeError = class extends BaseError {
	constructor({ signature }) {
		super(`Value \`${signature}\` is an invalid signature size.`, { metaMessages: ["Expected: 64 bytes or 65 bytes.", `Received ${size$1(from$3(signature))} bytes.`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Signature.InvalidSerializedSizeError"
		});
	}
};
/** Thrown when the signature has an invalid `yParity` value. */
var InvalidYParityError = class extends BaseError {
	constructor({ value }) {
		super(`Value \`${value}\` is an invalid y-parity value. Y-parity must be 0 or 1.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Signature.InvalidYParityError"
		});
	}
};
/** Thrown when the signature has an invalid `v` value. */
var InvalidVError = class extends BaseError {
	constructor({ value }) {
		super(`Value \`${value}\` is an invalid v value. v must be 27, 28 or >=35.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Signature.InvalidVError"
		});
	}
};
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/hashes/esm/crypto.js
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var import_events = /* @__PURE__ */ __toESM(require_events());
var import_cjs = require_cjs();
var import_cjs$1 = require_cjs$1();
var import_cjs$2 = require_cjs$2();
var crypto$1 = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/hashes/esm/utils.js
/**
* Utilities for hex, bytes, CSPRNG.
* @module
*/
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
/** Checks if something is Uint8Array. Be careful: nodejs Buffer will return true. */
function isBytes(a) {
	return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
/** Asserts something is positive integer. */
function anumber(n) {
	if (!Number.isSafeInteger(n) || n < 0) throw new Error("positive integer expected, got " + n);
}
/** Asserts something is Uint8Array. */
function abytes(b, ...lengths) {
	if (!isBytes(b)) throw new Error("Uint8Array expected");
	if (lengths.length > 0 && !lengths.includes(b.length)) throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
}
/** Asserts something is hash */
function ahash(h) {
	if (typeof h !== "function" || typeof h.create !== "function") throw new Error("Hash should be wrapped by utils.createHasher");
	anumber(h.outputLen);
	anumber(h.blockLen);
}
/** Asserts a hash instance has not been destroyed / finished */
function aexists(instance, checkFinished = true) {
	if (instance.destroyed) throw new Error("Hash instance has been destroyed");
	if (checkFinished && instance.finished) throw new Error("Hash#digest() has already been called");
}
/** Asserts output is properly-sized byte array */
function aoutput(out, instance) {
	abytes(out);
	const min = instance.outputLen;
	if (out.length < min) throw new Error("digestInto() expects output buffer of length at least " + min);
}
/** Zeroize a byte array. Warning: JS provides no guarantees. */
function clean(...arrays) {
	for (let i = 0; i < arrays.length; i++) arrays[i].fill(0);
}
/** Create DataView of an array for easy byte-level manipulation. */
function createView(arr) {
	return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
/** The rotate right (circular right shift) operation for uint32 */
function rotr(word, shift) {
	return word << 32 - shift | word >>> shift;
}
var hasHexBuiltin = /* @__PURE__ */ (() => typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function")();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
/**
* Convert byte array to hex string. Uses built-in function, when available.
* @example bytesToHex(Uint8Array.from([0xca, 0xfe, 0x01, 0x23])) // 'cafe0123'
*/
function bytesToHex(bytes) {
	abytes(bytes);
	if (hasHexBuiltin) return bytes.toHex();
	let hex = "";
	for (let i = 0; i < bytes.length; i++) hex += hexes[bytes[i]];
	return hex;
}
var asciis = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function asciiToBase16(ch) {
	if (ch >= asciis._0 && ch <= asciis._9) return ch - asciis._0;
	if (ch >= asciis.A && ch <= asciis.F) return ch - (asciis.A - 10);
	if (ch >= asciis.a && ch <= asciis.f) return ch - (asciis.a - 10);
}
/**
* Convert hex string to byte array. Uses built-in function, when available.
* @example hexToBytes('cafe0123') // Uint8Array.from([0xca, 0xfe, 0x01, 0x23])
*/
function hexToBytes(hex) {
	if (typeof hex !== "string") throw new Error("hex string expected, got " + typeof hex);
	if (hasHexBuiltin) return Uint8Array.fromHex(hex);
	const hl = hex.length;
	const al = hl / 2;
	if (hl % 2) throw new Error("hex string expected, got unpadded hex of length " + hl);
	const array = new Uint8Array(al);
	for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
		const n1 = asciiToBase16(hex.charCodeAt(hi));
		const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
		if (n1 === void 0 || n2 === void 0) {
			const char = hex[hi] + hex[hi + 1];
			throw new Error("hex string expected, got non-hex character \"" + char + "\" at index " + hi);
		}
		array[ai] = n1 * 16 + n2;
	}
	return array;
}
/**
* Converts string to bytes using UTF8 encoding.
* @example utf8ToBytes('abc') // Uint8Array.from([97, 98, 99])
*/
function utf8ToBytes(str) {
	if (typeof str !== "string") throw new Error("string expected");
	return new Uint8Array(new TextEncoder().encode(str));
}
/**
* Normalizes (non-hex) string or Uint8Array to Uint8Array.
* Warning: when Uint8Array is passed, it would NOT get copied.
* Keep in mind for future mutable operations.
*/
function toBytes(data) {
	if (typeof data === "string") data = utf8ToBytes(data);
	abytes(data);
	return data;
}
/** Copies several Uint8Arrays into one. */
function concatBytes(...arrays) {
	let sum = 0;
	for (let i = 0; i < arrays.length; i++) {
		const a = arrays[i];
		abytes(a);
		sum += a.length;
	}
	const res = new Uint8Array(sum);
	for (let i = 0, pad = 0; i < arrays.length; i++) {
		const a = arrays[i];
		res.set(a, pad);
		pad += a.length;
	}
	return res;
}
/** For runtime check if class implements interface */
var Hash = class {};
/** Wraps hash function, creating an interface on top of it */
function createHasher(hashCons) {
	const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
	const tmp = hashCons();
	hashC.outputLen = tmp.outputLen;
	hashC.blockLen = tmp.blockLen;
	hashC.create = () => hashCons();
	return hashC;
}
/** Cryptographically secure PRNG. Uses internal OS-level `crypto.getRandomValues`. */
function randomBytes(bytesLength = 32) {
	if (crypto$1 && typeof crypto$1.getRandomValues === "function") return crypto$1.getRandomValues(new Uint8Array(bytesLength));
	if (crypto$1 && typeof crypto$1.randomBytes === "function") return Uint8Array.from(crypto$1.randomBytes(bytesLength));
	throw new Error("crypto.getRandomValues must be defined");
}
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/curves/esm/utils.js
/**
* Hex, bytes and number utilities.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n$3 = /* @__PURE__ */ BigInt(0);
var _1n$3 = /* @__PURE__ */ BigInt(1);
function _abool2(value, title = "") {
	if (typeof value !== "boolean") {
		const prefix = title && `"${title}"`;
		throw new Error(prefix + "expected boolean, got type=" + typeof value);
	}
	return value;
}
/** Asserts something is Uint8Array. */
function _abytes2(value, length, title = "") {
	const bytes = isBytes(value);
	const len = value?.length;
	const needsLen = length !== void 0;
	if (!bytes || needsLen && len !== length) {
		const prefix = title && `"${title}" `;
		const ofLen = needsLen ? ` of length ${length}` : "";
		const got = bytes ? `length=${len}` : `type=${typeof value}`;
		throw new Error(prefix + "expected Uint8Array" + ofLen + ", got " + got);
	}
	return value;
}
function numberToHexUnpadded(num) {
	const hex = num.toString(16);
	return hex.length & 1 ? "0" + hex : hex;
}
function hexToNumber(hex) {
	if (typeof hex !== "string") throw new Error("hex string expected, got " + typeof hex);
	return hex === "" ? _0n$3 : BigInt("0x" + hex);
}
function bytesToNumberBE(bytes) {
	return hexToNumber(bytesToHex(bytes));
}
function bytesToNumberLE(bytes) {
	abytes(bytes);
	return hexToNumber(bytesToHex(Uint8Array.from(bytes).reverse()));
}
function numberToBytesBE(n, len) {
	return hexToBytes(n.toString(16).padStart(len * 2, "0"));
}
function numberToBytesLE(n, len) {
	return numberToBytesBE(n, len).reverse();
}
/**
* Takes hex string or Uint8Array, converts to Uint8Array.
* Validates output length.
* Will throw error for other types.
* @param title descriptive title for an error e.g. 'secret key'
* @param hex hex string or Uint8Array
* @param expectedLength optional, will compare to result array's length
* @returns
*/
function ensureBytes(title, hex, expectedLength) {
	let res;
	if (typeof hex === "string") try {
		res = hexToBytes(hex);
	} catch (e) {
		throw new Error(title + " must be hex string or Uint8Array, cause: " + e);
	}
	else if (isBytes(hex)) res = Uint8Array.from(hex);
	else throw new Error(title + " must be hex string or Uint8Array");
	const len = res.length;
	if (typeof expectedLength === "number" && len !== expectedLength) throw new Error(title + " of length " + expectedLength + " expected, got " + len);
	return res;
}
/**
* @example utf8ToBytes('abc') // new Uint8Array([97, 98, 99])
*/
/**
* Converts bytes to string using UTF8 encoding.
* @example bytesToUtf8(Uint8Array.from([97, 98, 99])) // 'abc'
*/
var isPosBig = (n) => typeof n === "bigint" && _0n$3 <= n;
function inRange(n, min, max) {
	return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
}
/**
* Asserts min <= n < max. NOTE: It's < max and not <= max.
* @example
* aInRange('x', x, 1n, 256n); // would assume x is in (1n..255n)
*/
function aInRange(title, n, min, max) {
	if (!inRange(n, min, max)) throw new Error("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
/**
* Calculates amount of bits in a bigint.
* Same as `n.toString(2).length`
* TODO: merge with nLength in modular
*/
function bitLen(n) {
	let len;
	for (len = 0; n > _0n$3; n >>= _1n$3, len += 1);
	return len;
}
/**
* Calculate mask for N bits. Not using ** operator with bigints because of old engines.
* Same as BigInt(`0b${Array(i).fill('1').join('')}`)
*/
var bitMask = (n) => (_1n$3 << BigInt(n)) - _1n$3;
/**
* Minimal HMAC-DRBG from NIST 800-90 for RFC6979 sigs.
* @returns function that will call DRBG until 2nd arg returns something meaningful
* @example
*   const drbg = createHmacDRBG<Key>(32, 32, hmac);
*   drbg(seed, bytesToKey); // bytesToKey must return Key or undefined
*/
function createHmacDrbg(hashLen, qByteLen, hmacFn) {
	if (typeof hashLen !== "number" || hashLen < 2) throw new Error("hashLen must be a number");
	if (typeof qByteLen !== "number" || qByteLen < 2) throw new Error("qByteLen must be a number");
	if (typeof hmacFn !== "function") throw new Error("hmacFn must be a function");
	const u8n = (len) => new Uint8Array(len);
	const u8of = (byte) => Uint8Array.of(byte);
	let v = u8n(hashLen);
	let k = u8n(hashLen);
	let i = 0;
	const reset = () => {
		v.fill(1);
		k.fill(0);
		i = 0;
	};
	const h = (...b) => hmacFn(k, v, ...b);
	const reseed = (seed = u8n(0)) => {
		k = h(u8of(0), seed);
		v = h();
		if (seed.length === 0) return;
		k = h(u8of(1), seed);
		v = h();
	};
	const gen = () => {
		if (i++ >= 1e3) throw new Error("drbg: tried 1000 values");
		let len = 0;
		const out = [];
		while (len < qByteLen) {
			v = h();
			const sl = v.slice();
			out.push(sl);
			len += v.length;
		}
		return concatBytes(...out);
	};
	const genUntil = (seed, pred) => {
		reset();
		reseed(seed);
		let res = void 0;
		while (!(res = pred(gen()))) reseed();
		reset();
		return res;
	};
	return genUntil;
}
function _validateObject(object, fields, optFields = {}) {
	if (!object || typeof object !== "object") throw new Error("expected valid options object");
	function checkField(fieldName, expectedType, isOpt) {
		const val = object[fieldName];
		if (isOpt && val === void 0) return;
		const current = typeof val;
		if (current !== expectedType || val === null) throw new Error(`param "${fieldName}" is invalid: expected ${expectedType}, got ${current}`);
	}
	Object.entries(fields).forEach(([k, v]) => checkField(k, v, false));
	Object.entries(optFields).forEach(([k, v]) => checkField(k, v, true));
}
/**
* Memoizes (caches) computation result.
* Uses WeakMap: the value is going auto-cleaned by GC after last reference is removed.
*/
function memoized(fn) {
	const map = /* @__PURE__ */ new WeakMap();
	return (arg, ...args) => {
		const val = map.get(arg);
		if (val !== void 0) return val;
		const computed = fn(arg, ...args);
		map.set(arg, computed);
		return computed;
	};
}
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/curves/esm/abstract/modular.js
/**
* Utils for modular division and fields.
* Field over 11 is a finite (Galois) field is integer number operations `mod 11`.
* There is no division: it is replaced by modular multiplicative inverse.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n$2 = BigInt(0), _1n$2 = BigInt(1), _2n$2 = /* @__PURE__ */ BigInt(2), _3n$1 = /* @__PURE__ */ BigInt(3);
var _4n$1 = /* @__PURE__ */ BigInt(4), _5n = /* @__PURE__ */ BigInt(5), _7n = /* @__PURE__ */ BigInt(7);
var _8n = /* @__PURE__ */ BigInt(8), _9n = /* @__PURE__ */ BigInt(9), _16n = /* @__PURE__ */ BigInt(16);
function mod(a, b) {
	const result = a % b;
	return result >= _0n$2 ? result : b + result;
}
/** Does `x^(2^power)` mod p. `pow2(30, 4)` == `30^(2^4)` */
function pow2(x, power, modulo) {
	let res = x;
	while (power-- > _0n$2) {
		res *= res;
		res %= modulo;
	}
	return res;
}
/**
* Inverses number over modulo.
* Implemented using [Euclidean GCD](https://brilliant.org/wiki/extended-euclidean-algorithm/).
*/
function invert(number, modulo) {
	if (number === _0n$2) throw new Error("invert: expected non-zero number");
	if (modulo <= _0n$2) throw new Error("invert: expected positive modulus, got " + modulo);
	let a = mod(number, modulo);
	let b = modulo;
	let x = _0n$2, y = _1n$2, u = _1n$2, v = _0n$2;
	while (a !== _0n$2) {
		const q = b / a;
		const r = b % a;
		const m = x - u * q;
		const n = y - v * q;
		b = a, a = r, x = u, y = v, u = m, v = n;
	}
	if (b !== _1n$2) throw new Error("invert: does not exist");
	return mod(x, modulo);
}
function assertIsSquare(Fp, root, n) {
	if (!Fp.eql(Fp.sqr(root), n)) throw new Error("Cannot find square root");
}
function sqrt3mod4(Fp, n) {
	const p1div4 = (Fp.ORDER + _1n$2) / _4n$1;
	const root = Fp.pow(n, p1div4);
	assertIsSquare(Fp, root, n);
	return root;
}
function sqrt5mod8(Fp, n) {
	const p5div8 = (Fp.ORDER - _5n) / _8n;
	const n2 = Fp.mul(n, _2n$2);
	const v = Fp.pow(n2, p5div8);
	const nv = Fp.mul(n, v);
	const i = Fp.mul(Fp.mul(nv, _2n$2), v);
	const root = Fp.mul(nv, Fp.sub(i, Fp.ONE));
	assertIsSquare(Fp, root, n);
	return root;
}
function sqrt9mod16(P) {
	const Fp_ = Field(P);
	const tn = tonelliShanks(P);
	const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
	const c2 = tn(Fp_, c1);
	const c3 = tn(Fp_, Fp_.neg(c1));
	const c4 = (P + _7n) / _16n;
	return (Fp, n) => {
		let tv1 = Fp.pow(n, c4);
		let tv2 = Fp.mul(tv1, c1);
		const tv3 = Fp.mul(tv1, c2);
		const tv4 = Fp.mul(tv1, c3);
		const e1 = Fp.eql(Fp.sqr(tv2), n);
		const e2 = Fp.eql(Fp.sqr(tv3), n);
		tv1 = Fp.cmov(tv1, tv2, e1);
		tv2 = Fp.cmov(tv4, tv3, e2);
		const e3 = Fp.eql(Fp.sqr(tv2), n);
		const root = Fp.cmov(tv1, tv2, e3);
		assertIsSquare(Fp, root, n);
		return root;
	};
}
/**
* Tonelli-Shanks square root search algorithm.
* 1. https://eprint.iacr.org/2012/685.pdf (page 12)
* 2. Square Roots from 1; 24, 51, 10 to Dan Shanks
* @param P field order
* @returns function that takes field Fp (created from P) and number n
*/
function tonelliShanks(P) {
	if (P < _3n$1) throw new Error("sqrt is not defined for small field");
	let Q = P - _1n$2;
	let S = 0;
	while (Q % _2n$2 === _0n$2) {
		Q /= _2n$2;
		S++;
	}
	let Z = _2n$2;
	const _Fp = Field(P);
	while (FpLegendre(_Fp, Z) === 1) if (Z++ > 1e3) throw new Error("Cannot find square root: probably non-prime P");
	if (S === 1) return sqrt3mod4;
	let cc = _Fp.pow(Z, Q);
	const Q1div2 = (Q + _1n$2) / _2n$2;
	return function tonelliSlow(Fp, n) {
		if (Fp.is0(n)) return n;
		if (FpLegendre(Fp, n) !== 1) throw new Error("Cannot find square root");
		let M = S;
		let c = Fp.mul(Fp.ONE, cc);
		let t = Fp.pow(n, Q);
		let R = Fp.pow(n, Q1div2);
		while (!Fp.eql(t, Fp.ONE)) {
			if (Fp.is0(t)) return Fp.ZERO;
			let i = 1;
			let t_tmp = Fp.sqr(t);
			while (!Fp.eql(t_tmp, Fp.ONE)) {
				i++;
				t_tmp = Fp.sqr(t_tmp);
				if (i === M) throw new Error("Cannot find square root");
			}
			const exponent = _1n$2 << BigInt(M - i - 1);
			const b = Fp.pow(c, exponent);
			M = i;
			c = Fp.sqr(b);
			t = Fp.mul(t, c);
			R = Fp.mul(R, b);
		}
		return R;
	};
}
/**
* Square root for a finite field. Will try optimized versions first:
*
* 1. P ≡ 3 (mod 4)
* 2. P ≡ 5 (mod 8)
* 3. P ≡ 9 (mod 16)
* 4. Tonelli-Shanks algorithm
*
* Different algorithms can give different roots, it is up to user to decide which one they want.
* For example there is FpSqrtOdd/FpSqrtEven to choice root based on oddness (used for hash-to-curve).
*/
function FpSqrt(P) {
	if (P % _4n$1 === _3n$1) return sqrt3mod4;
	if (P % _8n === _5n) return sqrt5mod8;
	if (P % _16n === _9n) return sqrt9mod16(P);
	return tonelliShanks(P);
}
var FIELD_FIELDS = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function validateField(field) {
	_validateObject(field, FIELD_FIELDS.reduce((map, val) => {
		map[val] = "function";
		return map;
	}, {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "number",
		BITS: "number"
	}));
	return field;
}
/**
* Same as `pow` but for Fp: non-constant-time.
* Unsafe in some contexts: uses ladder, so can expose bigint bits.
*/
function FpPow(Fp, num, power) {
	if (power < _0n$2) throw new Error("invalid exponent, negatives unsupported");
	if (power === _0n$2) return Fp.ONE;
	if (power === _1n$2) return num;
	let p = Fp.ONE;
	let d = num;
	while (power > _0n$2) {
		if (power & _1n$2) p = Fp.mul(p, d);
		d = Fp.sqr(d);
		power >>= _1n$2;
	}
	return p;
}
/**
* Efficiently invert an array of Field elements.
* Exception-free. Will return `undefined` for 0 elements.
* @param passZero map 0 to 0 (instead of undefined)
*/
function FpInvertBatch(Fp, nums, passZero = false) {
	const inverted = new Array(nums.length).fill(passZero ? Fp.ZERO : void 0);
	const multipliedAcc = nums.reduce((acc, num, i) => {
		if (Fp.is0(num)) return acc;
		inverted[i] = acc;
		return Fp.mul(acc, num);
	}, Fp.ONE);
	const invertedAcc = Fp.inv(multipliedAcc);
	nums.reduceRight((acc, num, i) => {
		if (Fp.is0(num)) return acc;
		inverted[i] = Fp.mul(acc, inverted[i]);
		return Fp.mul(acc, num);
	}, invertedAcc);
	return inverted;
}
/**
* Legendre symbol.
* Legendre constant is used to calculate Legendre symbol (a | p)
* which denotes the value of a^((p-1)/2) (mod p).
*
* * (a | p) ≡ 1    if a is a square (mod p), quadratic residue
* * (a | p) ≡ -1   if a is not a square (mod p), quadratic non residue
* * (a | p) ≡ 0    if a ≡ 0 (mod p)
*/
function FpLegendre(Fp, n) {
	const p1mod2 = (Fp.ORDER - _1n$2) / _2n$2;
	const powered = Fp.pow(n, p1mod2);
	const yes = Fp.eql(powered, Fp.ONE);
	const zero = Fp.eql(powered, Fp.ZERO);
	const no = Fp.eql(powered, Fp.neg(Fp.ONE));
	if (!yes && !zero && !no) throw new Error("invalid Legendre symbol result");
	return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
	if (nBitLength !== void 0) anumber(nBitLength);
	const _nBitLength = nBitLength !== void 0 ? nBitLength : n.toString(2).length;
	return {
		nBitLength: _nBitLength,
		nByteLength: Math.ceil(_nBitLength / 8)
	};
}
/**
* Creates a finite field. Major performance optimizations:
* * 1. Denormalized operations like mulN instead of mul.
* * 2. Identical object shape: never add or remove keys.
* * 3. `Object.freeze`.
* Fragile: always run a benchmark on a change.
* Security note: operations don't check 'isValid' for all elements for performance reasons,
* it is caller responsibility to check this.
* This is low-level code, please make sure you know what you're doing.
*
* Note about field properties:
* * CHARACTERISTIC p = prime number, number of elements in main subgroup.
* * ORDER q = similar to cofactor in curves, may be composite `q = p^m`.
*
* @param ORDER field order, probably prime, or could be composite
* @param bitLen how many bits the field consumes
* @param isLE (default: false) if encoding / decoding should be in little-endian
* @param redef optional faster redefinitions of sqrt and other methods
*/
function Field(ORDER, bitLenOrOpts, isLE = false, opts = {}) {
	if (ORDER <= _0n$2) throw new Error("invalid field: expected ORDER > 0, got " + ORDER);
	let _nbitLength = void 0;
	let _sqrt = void 0;
	let modFromBytes = false;
	let allowedLengths = void 0;
	if (typeof bitLenOrOpts === "object" && bitLenOrOpts != null) {
		if (opts.sqrt || isLE) throw new Error("cannot specify opts in two arguments");
		const _opts = bitLenOrOpts;
		if (_opts.BITS) _nbitLength = _opts.BITS;
		if (_opts.sqrt) _sqrt = _opts.sqrt;
		if (typeof _opts.isLE === "boolean") isLE = _opts.isLE;
		if (typeof _opts.modFromBytes === "boolean") modFromBytes = _opts.modFromBytes;
		allowedLengths = _opts.allowedLengths;
	} else {
		if (typeof bitLenOrOpts === "number") _nbitLength = bitLenOrOpts;
		if (opts.sqrt) _sqrt = opts.sqrt;
	}
	const { nBitLength: BITS, nByteLength: BYTES } = nLength(ORDER, _nbitLength);
	if (BYTES > 2048) throw new Error("invalid field: expected ORDER of <= 2048 bytes");
	let sqrtP;
	const f = Object.freeze({
		ORDER,
		isLE,
		BITS,
		BYTES,
		MASK: bitMask(BITS),
		ZERO: _0n$2,
		ONE: _1n$2,
		allowedLengths,
		create: (num) => mod(num, ORDER),
		isValid: (num) => {
			if (typeof num !== "bigint") throw new Error("invalid field element: expected bigint, got " + typeof num);
			return _0n$2 <= num && num < ORDER;
		},
		is0: (num) => num === _0n$2,
		isValidNot0: (num) => !f.is0(num) && f.isValid(num),
		isOdd: (num) => (num & _1n$2) === _1n$2,
		neg: (num) => mod(-num, ORDER),
		eql: (lhs, rhs) => lhs === rhs,
		sqr: (num) => mod(num * num, ORDER),
		add: (lhs, rhs) => mod(lhs + rhs, ORDER),
		sub: (lhs, rhs) => mod(lhs - rhs, ORDER),
		mul: (lhs, rhs) => mod(lhs * rhs, ORDER),
		pow: (num, power) => FpPow(f, num, power),
		div: (lhs, rhs) => mod(lhs * invert(rhs, ORDER), ORDER),
		sqrN: (num) => num * num,
		addN: (lhs, rhs) => lhs + rhs,
		subN: (lhs, rhs) => lhs - rhs,
		mulN: (lhs, rhs) => lhs * rhs,
		inv: (num) => invert(num, ORDER),
		sqrt: _sqrt || ((n) => {
			if (!sqrtP) sqrtP = FpSqrt(ORDER);
			return sqrtP(f, n);
		}),
		toBytes: (num) => isLE ? numberToBytesLE(num, BYTES) : numberToBytesBE(num, BYTES),
		fromBytes: (bytes, skipValidation = true) => {
			if (allowedLengths) {
				if (!allowedLengths.includes(bytes.length) || bytes.length > BYTES) throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes.length);
				const padded = new Uint8Array(BYTES);
				padded.set(bytes, isLE ? 0 : padded.length - bytes.length);
				bytes = padded;
			}
			if (bytes.length !== BYTES) throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
			let scalar = isLE ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
			if (modFromBytes) scalar = mod(scalar, ORDER);
			if (!skipValidation) {
				if (!f.isValid(scalar)) throw new Error("invalid field element: outside of range 0..ORDER");
			}
			return scalar;
		},
		invertBatch: (lst) => FpInvertBatch(f, lst),
		cmov: (a, b, c) => c ? b : a
	});
	return Object.freeze(f);
}
/**
* Returns total number of bytes consumed by the field element.
* For example, 32 bytes for usual 256-bit weierstrass curve.
* @param fieldOrder number of field elements, usually CURVE.n
* @returns byte length of field
*/
function getFieldBytesLength(fieldOrder) {
	if (typeof fieldOrder !== "bigint") throw new Error("field order must be bigint");
	const bitLength = fieldOrder.toString(2).length;
	return Math.ceil(bitLength / 8);
}
/**
* Returns minimal amount of bytes that can be safely reduced
* by field order.
* Should be 2^-128 for 128-bit curve such as P256.
* @param fieldOrder number of field elements, usually CURVE.n
* @returns byte length of target hash
*/
function getMinHashLength(fieldOrder) {
	const length = getFieldBytesLength(fieldOrder);
	return length + Math.ceil(length / 2);
}
/**
* "Constant-time" private key generation utility.
* Can take (n + n/2) or more bytes of uniform input e.g. from CSPRNG or KDF
* and convert them into private scalar, with the modulo bias being negligible.
* Needs at least 48 bytes of input for 32-byte private key.
* https://research.kudelskisecurity.com/2020/07/28/the-definitive-guide-to-modulo-bias-and-how-to-avoid-it/
* FIPS 186-5, A.2 https://csrc.nist.gov/publications/detail/fips/186/5/final
* RFC 9380, https://www.rfc-editor.org/rfc/rfc9380#section-5
* @param hash hash output from SHA3 or a similar function
* @param groupOrder size of subgroup - (e.g. secp256k1.CURVE.n)
* @param isLE interpret hash bytes as LE num
* @returns valid private scalar
*/
function mapHashToField(key, fieldOrder, isLE = false) {
	const len = key.length;
	const fieldLen = getFieldBytesLength(fieldOrder);
	const minLen = getMinHashLength(fieldOrder);
	if (len < 16 || len < minLen || len > 1024) throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
	const reduced = mod(isLE ? bytesToNumberLE(key) : bytesToNumberBE(key), fieldOrder - _1n$2) + _1n$2;
	return isLE ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
}
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/hashes/esm/_md.js
/**
* Internal Merkle-Damgard hash utils.
* @module
*/
/** Polyfill for Safari 14. https://caniuse.com/mdn-javascript_builtins_dataview_setbiguint64 */
function setBigUint64(view, byteOffset, value, isLE) {
	if (typeof view.setBigUint64 === "function") return view.setBigUint64(byteOffset, value, isLE);
	const _32n = BigInt(32);
	const _u32_max = BigInt(4294967295);
	const wh = Number(value >> _32n & _u32_max);
	const wl = Number(value & _u32_max);
	const h = isLE ? 4 : 0;
	const l = isLE ? 0 : 4;
	view.setUint32(byteOffset + h, wh, isLE);
	view.setUint32(byteOffset + l, wl, isLE);
}
/** Choice: a ? b : c */
function Chi(a, b, c) {
	return a & b ^ ~a & c;
}
/** Majority function, true if any two inputs is true. */
function Maj(a, b, c) {
	return a & b ^ a & c ^ b & c;
}
/**
* Merkle-Damgard hash construction base class.
* Could be used to create MD5, RIPEMD, SHA1, SHA2.
*/
var HashMD = class extends Hash {
	constructor(blockLen, outputLen, padOffset, isLE) {
		super();
		this.finished = false;
		this.length = 0;
		this.pos = 0;
		this.destroyed = false;
		this.blockLen = blockLen;
		this.outputLen = outputLen;
		this.padOffset = padOffset;
		this.isLE = isLE;
		this.buffer = new Uint8Array(blockLen);
		this.view = createView(this.buffer);
	}
	update(data) {
		aexists(this);
		data = toBytes(data);
		abytes(data);
		const { view, buffer, blockLen } = this;
		const len = data.length;
		for (let pos = 0; pos < len;) {
			const take = Math.min(blockLen - this.pos, len - pos);
			if (take === blockLen) {
				const dataView = createView(data);
				for (; blockLen <= len - pos; pos += blockLen) this.process(dataView, pos);
				continue;
			}
			buffer.set(data.subarray(pos, pos + take), this.pos);
			this.pos += take;
			pos += take;
			if (this.pos === blockLen) {
				this.process(view, 0);
				this.pos = 0;
			}
		}
		this.length += data.length;
		this.roundClean();
		return this;
	}
	digestInto(out) {
		aexists(this);
		aoutput(out, this);
		this.finished = true;
		const { buffer, view, blockLen, isLE } = this;
		let { pos } = this;
		buffer[pos++] = 128;
		clean(this.buffer.subarray(pos));
		if (this.padOffset > blockLen - pos) {
			this.process(view, 0);
			pos = 0;
		}
		for (let i = pos; i < blockLen; i++) buffer[i] = 0;
		setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
		this.process(view, 0);
		const oview = createView(out);
		const len = this.outputLen;
		if (len % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
		const outLen = len / 4;
		const state = this.get();
		if (outLen > state.length) throw new Error("_sha2: outputLen bigger than state");
		for (let i = 0; i < outLen; i++) oview.setUint32(4 * i, state[i], isLE);
	}
	digest() {
		const { buffer, outputLen } = this;
		this.digestInto(buffer);
		const res = buffer.slice(0, outputLen);
		this.destroy();
		return res;
	}
	_cloneInto(to) {
		to || (to = new this.constructor());
		to.set(...this.get());
		const { blockLen, buffer, length, finished, destroyed, pos } = this;
		to.destroyed = destroyed;
		to.finished = finished;
		to.length = length;
		to.pos = pos;
		if (length % blockLen) to.buffer.set(buffer);
		return to;
	}
	clone() {
		return this._cloneInto();
	}
};
/**
* Initial SHA-2 state: fractional parts of square roots of first 16 primes 2..53.
* Check out `test/misc/sha2-gen-iv.js` for recomputation guide.
*/
/** Initial SHA256 state. Bits 0..32 of frac part of sqrt of primes 2..19 */
var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]);
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/hashes/esm/sha2.js
/**
* SHA2 hash function. A.k.a. sha256, sha384, sha512, sha512_224, sha512_256.
* SHA256 is the fastest hash implementable in JS, even faster than Blake3.
* Check out [RFC 4634](https://datatracker.ietf.org/doc/html/rfc4634) and
* [FIPS 180-4](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf).
* @module
*/
/**
* Round constants:
* First 32 bits of fractional parts of the cube roots of the first 64 primes 2..311)
*/
var SHA256_K = /* @__PURE__ */ Uint32Array.from([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
/** Reusable temporary buffer. "W" comes straight from spec. */
var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
var SHA256 = class extends HashMD {
	constructor(outputLen = 32) {
		super(64, outputLen, 8, false);
		this.A = SHA256_IV[0] | 0;
		this.B = SHA256_IV[1] | 0;
		this.C = SHA256_IV[2] | 0;
		this.D = SHA256_IV[3] | 0;
		this.E = SHA256_IV[4] | 0;
		this.F = SHA256_IV[5] | 0;
		this.G = SHA256_IV[6] | 0;
		this.H = SHA256_IV[7] | 0;
	}
	get() {
		const { A, B, C, D, E, F, G, H } = this;
		return [
			A,
			B,
			C,
			D,
			E,
			F,
			G,
			H
		];
	}
	set(A, B, C, D, E, F, G, H) {
		this.A = A | 0;
		this.B = B | 0;
		this.C = C | 0;
		this.D = D | 0;
		this.E = E | 0;
		this.F = F | 0;
		this.G = G | 0;
		this.H = H | 0;
	}
	process(view, offset) {
		for (let i = 0; i < 16; i++, offset += 4) SHA256_W[i] = view.getUint32(offset, false);
		for (let i = 16; i < 64; i++) {
			const W15 = SHA256_W[i - 15];
			const W2 = SHA256_W[i - 2];
			const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
			SHA256_W[i] = (rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10) + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
		}
		let { A, B, C, D, E, F, G, H } = this;
		for (let i = 0; i < 64; i++) {
			const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
			const T1 = H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
			const T2 = (rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22)) + Maj(A, B, C) | 0;
			H = G;
			G = F;
			F = E;
			E = D + T1 | 0;
			D = C;
			C = B;
			B = A;
			A = T1 + T2 | 0;
		}
		A = A + this.A | 0;
		B = B + this.B | 0;
		C = C + this.C | 0;
		D = D + this.D | 0;
		E = E + this.E | 0;
		F = F + this.F | 0;
		G = G + this.G | 0;
		H = H + this.H | 0;
		this.set(A, B, C, D, E, F, G, H);
	}
	roundClean() {
		clean(SHA256_W);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0);
		clean(this.buffer);
	}
};
/**
* SHA2-256 hash function from RFC 4634.
*
* It is the fastest JS hash, even faster than Blake3.
* To break sha256 using birthday attack, attackers need to try 2^128 hashes.
* BTC network is doing 2^70 hashes/sec (2^95 hashes/year) as per 2025.
*/
var sha256 = /* @__PURE__ */ createHasher(() => new SHA256());
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/hashes/esm/hmac.js
/**
* HMAC: RFC2104 message authentication code.
* @module
*/
var HMAC = class extends Hash {
	constructor(hash, _key) {
		super();
		this.finished = false;
		this.destroyed = false;
		ahash(hash);
		const key = toBytes(_key);
		this.iHash = hash.create();
		if (typeof this.iHash.update !== "function") throw new Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen;
		this.outputLen = this.iHash.outputLen;
		const blockLen = this.blockLen;
		const pad = new Uint8Array(blockLen);
		pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
		for (let i = 0; i < pad.length; i++) pad[i] ^= 54;
		this.iHash.update(pad);
		this.oHash = hash.create();
		for (let i = 0; i < pad.length; i++) pad[i] ^= 106;
		this.oHash.update(pad);
		clean(pad);
	}
	update(buf) {
		aexists(this);
		this.iHash.update(buf);
		return this;
	}
	digestInto(out) {
		aexists(this);
		abytes(out, this.outputLen);
		this.finished = true;
		this.iHash.digestInto(out);
		this.oHash.update(out);
		this.oHash.digestInto(out);
		this.destroy();
	}
	digest() {
		const out = new Uint8Array(this.oHash.outputLen);
		this.digestInto(out);
		return out;
	}
	_cloneInto(to) {
		to || (to = Object.create(Object.getPrototypeOf(this), {}));
		const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
		to = to;
		to.finished = finished;
		to.destroyed = destroyed;
		to.blockLen = blockLen;
		to.outputLen = outputLen;
		to.oHash = oHash._cloneInto(to.oHash);
		to.iHash = iHash._cloneInto(to.iHash);
		return to;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = true;
		this.oHash.destroy();
		this.iHash.destroy();
	}
};
/**
* HMAC: RFC2104 message authentication code.
* @param hash - function that would be used e.g. sha256
* @param key - message key
* @param message - message data
* @example
* import { hmac } from '@noble/hashes/hmac';
* import { sha256 } from '@noble/hashes/sha2';
* const mac1 = hmac(sha256, 'key', 'message');
*/
var hmac = (hash, key, message) => new HMAC(hash, key).update(message).digest();
hmac.create = (hash, key) => new HMAC(hash, key);
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/curves/esm/abstract/curve.js
/**
* Methods for elliptic curve multiplication by scalars.
* Contains wNAF, pippenger.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n$1 = BigInt(0);
var _1n$1 = BigInt(1);
function negateCt(condition, item) {
	const neg = item.negate();
	return condition ? neg : item;
}
/**
* Takes a bunch of Projective Points but executes only one
* inversion on all of them. Inversion is very slow operation,
* so this improves performance massively.
* Optimization: converts a list of projective points to a list of identical points with Z=1.
*/
function normalizeZ(c, points) {
	const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
	return points.map((p, i) => c.fromAffine(p.toAffine(invertedZs[i])));
}
function validateW(W, bits) {
	if (!Number.isSafeInteger(W) || W <= 0 || W > bits) throw new Error("invalid window size, expected [1.." + bits + "], got W=" + W);
}
function calcWOpts(W, scalarBits) {
	validateW(W, scalarBits);
	const windows = Math.ceil(scalarBits / W) + 1;
	const windowSize = 2 ** (W - 1);
	const maxNumber = 2 ** W;
	return {
		windows,
		windowSize,
		mask: bitMask(W),
		maxNumber,
		shiftBy: BigInt(W)
	};
}
function calcOffsets(n, window, wOpts) {
	const { windowSize, mask, maxNumber, shiftBy } = wOpts;
	let wbits = Number(n & mask);
	let nextN = n >> shiftBy;
	if (wbits > windowSize) {
		wbits -= maxNumber;
		nextN += _1n$1;
	}
	const offsetStart = window * windowSize;
	const offset = offsetStart + Math.abs(wbits) - 1;
	const isZero = wbits === 0;
	const isNeg = wbits < 0;
	const isNegF = window % 2 !== 0;
	return {
		nextN,
		offset,
		isZero,
		isNeg,
		isNegF,
		offsetF: offsetStart
	};
}
function validateMSMPoints(points, c) {
	if (!Array.isArray(points)) throw new Error("array expected");
	points.forEach((p, i) => {
		if (!(p instanceof c)) throw new Error("invalid point at index " + i);
	});
}
function validateMSMScalars(scalars, field) {
	if (!Array.isArray(scalars)) throw new Error("array of scalars expected");
	scalars.forEach((s, i) => {
		if (!field.isValid(s)) throw new Error("invalid scalar at index " + i);
	});
}
var pointPrecomputes = /* @__PURE__ */ new WeakMap();
var pointWindowSizes = /* @__PURE__ */ new WeakMap();
function getW(P) {
	return pointWindowSizes.get(P) || 1;
}
function assert0(n) {
	if (n !== _0n$1) throw new Error("invalid wNAF");
}
/**
* Elliptic curve multiplication of Point by scalar. Fragile.
* Table generation takes **30MB of ram and 10ms on high-end CPU**,
* but may take much longer on slow devices. Actual generation will happen on
* first call of `multiply()`. By default, `BASE` point is precomputed.
*
* Scalars should always be less than curve order: this should be checked inside of a curve itself.
* Creates precomputation tables for fast multiplication:
* - private scalar is split by fixed size windows of W bits
* - every window point is collected from window's table & added to accumulator
* - since windows are different, same point inside tables won't be accessed more than once per calc
* - each multiplication is 'Math.ceil(CURVE_ORDER / 𝑊) + 1' point additions (fixed for any scalar)
* - +1 window is neccessary for wNAF
* - wNAF reduces table size: 2x less memory + 2x faster generation, but 10% slower multiplication
*
* @todo Research returning 2d JS array of windows, instead of a single window.
* This would allow windows to be in different memory locations
*/
var wNAF = class {
	constructor(Point, bits) {
		this.BASE = Point.BASE;
		this.ZERO = Point.ZERO;
		this.Fn = Point.Fn;
		this.bits = bits;
	}
	_unsafeLadder(elm, n, p = this.ZERO) {
		let d = elm;
		while (n > _0n$1) {
			if (n & _1n$1) p = p.add(d);
			d = d.double();
			n >>= _1n$1;
		}
		return p;
	}
	/**
	* Creates a wNAF precomputation window. Used for caching.
	* Default window size is set by `utils.precompute()` and is equal to 8.
	* Number of precomputed points depends on the curve size:
	* 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
	* - 𝑊 is the window size
	* - 𝑛 is the bitlength of the curve order.
	* For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
	* @param point Point instance
	* @param W window size
	* @returns precomputed point tables flattened to a single array
	*/
	precomputeWindow(point, W) {
		const { windows, windowSize } = calcWOpts(W, this.bits);
		const points = [];
		let p = point;
		let base = p;
		for (let window = 0; window < windows; window++) {
			base = p;
			points.push(base);
			for (let i = 1; i < windowSize; i++) {
				base = base.add(p);
				points.push(base);
			}
			p = base.double();
		}
		return points;
	}
	/**
	* Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
	* More compact implementation:
	* https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
	* @returns real and fake (for const-time) points
	*/
	wNAF(W, precomputes, n) {
		if (!this.Fn.isValid(n)) throw new Error("invalid scalar");
		let p = this.ZERO;
		let f = this.BASE;
		const wo = calcWOpts(W, this.bits);
		for (let window = 0; window < wo.windows; window++) {
			const { nextN, offset, isZero, isNeg, isNegF, offsetF } = calcOffsets(n, window, wo);
			n = nextN;
			if (isZero) f = f.add(negateCt(isNegF, precomputes[offsetF]));
			else p = p.add(negateCt(isNeg, precomputes[offset]));
		}
		assert0(n);
		return {
			p,
			f
		};
	}
	/**
	* Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
	* @param acc accumulator point to add result of multiplication
	* @returns point
	*/
	wNAFUnsafe(W, precomputes, n, acc = this.ZERO) {
		const wo = calcWOpts(W, this.bits);
		for (let window = 0; window < wo.windows; window++) {
			if (n === _0n$1) break;
			const { nextN, offset, isZero, isNeg } = calcOffsets(n, window, wo);
			n = nextN;
			if (isZero) continue;
			else {
				const item = precomputes[offset];
				acc = acc.add(isNeg ? item.negate() : item);
			}
		}
		assert0(n);
		return acc;
	}
	getPrecomputes(W, point, transform) {
		let comp = pointPrecomputes.get(point);
		if (!comp) {
			comp = this.precomputeWindow(point, W);
			if (W !== 1) {
				if (typeof transform === "function") comp = transform(comp);
				pointPrecomputes.set(point, comp);
			}
		}
		return comp;
	}
	cached(point, scalar, transform) {
		const W = getW(point);
		return this.wNAF(W, this.getPrecomputes(W, point, transform), scalar);
	}
	unsafe(point, scalar, transform, prev) {
		const W = getW(point);
		if (W === 1) return this._unsafeLadder(point, scalar, prev);
		return this.wNAFUnsafe(W, this.getPrecomputes(W, point, transform), scalar, prev);
	}
	createCache(P, W) {
		validateW(W, this.bits);
		pointWindowSizes.set(P, W);
		pointPrecomputes.delete(P);
	}
	hasCache(elm) {
		return getW(elm) !== 1;
	}
};
/**
* Endomorphism-specific multiplication for Koblitz curves.
* Cost: 128 dbl, 0-256 adds.
*/
function mulEndoUnsafe(Point, point, k1, k2) {
	let acc = point;
	let p1 = Point.ZERO;
	let p2 = Point.ZERO;
	while (k1 > _0n$1 || k2 > _0n$1) {
		if (k1 & _1n$1) p1 = p1.add(acc);
		if (k2 & _1n$1) p2 = p2.add(acc);
		acc = acc.double();
		k1 >>= _1n$1;
		k2 >>= _1n$1;
	}
	return {
		p1,
		p2
	};
}
/**
* Pippenger algorithm for multi-scalar multiplication (MSM, Pa + Qb + Rc + ...).
* 30x faster vs naive addition on L=4096, 10x faster than precomputes.
* For N=254bit, L=1, it does: 1024 ADD + 254 DBL. For L=5: 1536 ADD + 254 DBL.
* Algorithmically constant-time (for same L), even when 1 point + scalar, or when scalar = 0.
* @param c Curve Point constructor
* @param fieldN field over CURVE.N - important that it's not over CURVE.P
* @param points array of L curve points
* @param scalars array of L scalars (aka secret keys / bigints)
*/
function pippenger(c, fieldN, points, scalars) {
	validateMSMPoints(points, c);
	validateMSMScalars(scalars, fieldN);
	const plength = points.length;
	const slength = scalars.length;
	if (plength !== slength) throw new Error("arrays of points and scalars must have equal length");
	const zero = c.ZERO;
	const wbits = bitLen(BigInt(plength));
	let windowSize = 1;
	if (wbits > 12) windowSize = wbits - 3;
	else if (wbits > 4) windowSize = wbits - 2;
	else if (wbits > 0) windowSize = 2;
	const MASK = bitMask(windowSize);
	const buckets = new Array(Number(MASK) + 1).fill(zero);
	const lastBits = Math.floor((fieldN.BITS - 1) / windowSize) * windowSize;
	let sum = zero;
	for (let i = lastBits; i >= 0; i -= windowSize) {
		buckets.fill(zero);
		for (let j = 0; j < slength; j++) {
			const scalar = scalars[j];
			const wbits = Number(scalar >> BigInt(i) & MASK);
			buckets[wbits] = buckets[wbits].add(points[j]);
		}
		let resI = zero;
		for (let j = buckets.length - 1, sumI = zero; j > 0; j--) {
			sumI = sumI.add(buckets[j]);
			resI = resI.add(sumI);
		}
		sum = sum.add(resI);
		if (i !== 0) for (let j = 0; j < windowSize; j++) sum = sum.double();
	}
	return sum;
}
function createField(order, field, isLE) {
	if (field) {
		if (field.ORDER !== order) throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
		validateField(field);
		return field;
	} else return Field(order, { isLE });
}
/** Validates CURVE opts and creates fields */
function _createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
	if (FpFnLE === void 0) FpFnLE = type === "edwards";
	if (!CURVE || typeof CURVE !== "object") throw new Error(`expected valid ${type} CURVE object`);
	for (const p of [
		"p",
		"n",
		"h"
	]) {
		const val = CURVE[p];
		if (!(typeof val === "bigint" && val > _0n$1)) throw new Error(`CURVE.${p} must be positive bigint`);
	}
	const Fp = createField(CURVE.p, curveOpts.Fp, FpFnLE);
	const Fn = createField(CURVE.n, curveOpts.Fn, FpFnLE);
	const params = [
		"Gx",
		"Gy",
		"a",
		type === "weierstrass" ? "b" : "d"
	];
	for (const p of params) if (!Fp.isValid(CURVE[p])) throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
	CURVE = Object.freeze(Object.assign({}, CURVE));
	return {
		CURVE,
		Fp,
		Fn
	};
}
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/curves/esm/abstract/weierstrass.js
/**
* Short Weierstrass curve methods. The formula is: y² = x³ + ax + b.
*
* ### Design rationale for types
*
* * Interaction between classes from different curves should fail:
*   `k256.Point.BASE.add(p256.Point.BASE)`
* * For this purpose we want to use `instanceof` operator, which is fast and works during runtime
* * Different calls of `curve()` would return different classes -
*   `curve(params) !== curve(params)`: if somebody decided to monkey-patch their curve,
*   it won't affect others
*
* TypeScript can't infer types for classes created inside a function. Classes is one instance
* of nominative types in TypeScript and interfaces only check for shape, so it's hard to create
* unique type for every function call.
*
* We can use generic types via some param, like curve opts, but that would:
*     1. Enable interaction between `curve(params)` and `curve(params)` (curves of same params)
*     which is hard to debug.
*     2. Params can be generic and we can't enforce them to be constant value:
*     if somebody creates curve from non-constant params,
*     it would be allowed to interact with other curves with non-constant params
*
* @todo https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-7.html#unique-symbol
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var divNearest = (num, den) => (num + (num >= 0 ? den : -den) / _2n$1) / den;
/**
* Splits scalar for GLV endomorphism.
*/
function _splitEndoScalar(k, basis, n) {
	const [[a1, b1], [a2, b2]] = basis;
	const c1 = divNearest(b2 * k, n);
	const c2 = divNearest(-b1 * k, n);
	let k1 = k - c1 * a1 - c2 * a2;
	let k2 = -c1 * b1 - c2 * b2;
	const k1neg = k1 < _0n;
	const k2neg = k2 < _0n;
	if (k1neg) k1 = -k1;
	if (k2neg) k2 = -k2;
	const MAX_NUM = bitMask(Math.ceil(bitLen(n) / 2)) + _1n;
	if (k1 < _0n || k1 >= MAX_NUM || k2 < _0n || k2 >= MAX_NUM) throw new Error("splitScalar (endomorphism): failed, k=" + k);
	return {
		k1neg,
		k1,
		k2neg,
		k2
	};
}
function validateSigFormat(format) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(format)) throw new Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return format;
}
function validateSigOpts(opts, def) {
	const optsn = {};
	for (let optName of Object.keys(def)) optsn[optName] = opts[optName] === void 0 ? def[optName] : opts[optName];
	_abool2(optsn.lowS, "lowS");
	_abool2(optsn.prehash, "prehash");
	if (optsn.format !== void 0) validateSigFormat(optsn.format);
	return optsn;
}
var DERErr = class extends Error {
	constructor(m = "") {
		super(m);
	}
};
/**
* ASN.1 DER encoding utilities. ASN is very complex & fragile. Format:
*
*     [0x30 (SEQUENCE), bytelength, 0x02 (INTEGER), intLength, R, 0x02 (INTEGER), intLength, S]
*
* Docs: https://letsencrypt.org/docs/a-warm-welcome-to-asn1-and-der/, https://luca.ntop.org/Teaching/Appunti/asn1.html
*/
var DER = {
	Err: DERErr,
	_tlv: {
		encode: (tag, data) => {
			const { Err: E } = DER;
			if (tag < 0 || tag > 256) throw new E("tlv.encode: wrong tag");
			if (data.length & 1) throw new E("tlv.encode: unpadded data");
			const dataLen = data.length / 2;
			const len = numberToHexUnpadded(dataLen);
			if (len.length / 2 & 128) throw new E("tlv.encode: long form length too big");
			const lenLen = dataLen > 127 ? numberToHexUnpadded(len.length / 2 | 128) : "";
			return numberToHexUnpadded(tag) + lenLen + len + data;
		},
		decode(tag, data) {
			const { Err: E } = DER;
			let pos = 0;
			if (tag < 0 || tag > 256) throw new E("tlv.encode: wrong tag");
			if (data.length < 2 || data[pos++] !== tag) throw new E("tlv.decode: wrong tlv");
			const first = data[pos++];
			const isLong = !!(first & 128);
			let length = 0;
			if (!isLong) length = first;
			else {
				const lenLen = first & 127;
				if (!lenLen) throw new E("tlv.decode(long): indefinite length not supported");
				if (lenLen > 4) throw new E("tlv.decode(long): byte length is too big");
				const lengthBytes = data.subarray(pos, pos + lenLen);
				if (lengthBytes.length !== lenLen) throw new E("tlv.decode: length bytes not complete");
				if (lengthBytes[0] === 0) throw new E("tlv.decode(long): zero leftmost byte");
				for (const b of lengthBytes) length = length << 8 | b;
				pos += lenLen;
				if (length < 128) throw new E("tlv.decode(long): not minimal encoding");
			}
			const v = data.subarray(pos, pos + length);
			if (v.length !== length) throw new E("tlv.decode: wrong value length");
			return {
				v,
				l: data.subarray(pos + length)
			};
		}
	},
	_int: {
		encode(num) {
			const { Err: E } = DER;
			if (num < _0n) throw new E("integer: negative integers are not allowed");
			let hex = numberToHexUnpadded(num);
			if (Number.parseInt(hex[0], 16) & 8) hex = "00" + hex;
			if (hex.length & 1) throw new E("unexpected DER parsing assertion: unpadded hex");
			return hex;
		},
		decode(data) {
			const { Err: E } = DER;
			if (data[0] & 128) throw new E("invalid signature integer: negative");
			if (data[0] === 0 && !(data[1] & 128)) throw new E("invalid signature integer: unnecessary leading zero");
			return bytesToNumberBE(data);
		}
	},
	toSig(hex) {
		const { Err: E, _int: int, _tlv: tlv } = DER;
		const data = ensureBytes("signature", hex);
		const { v: seqBytes, l: seqLeftBytes } = tlv.decode(48, data);
		if (seqLeftBytes.length) throw new E("invalid signature: left bytes after parsing");
		const { v: rBytes, l: rLeftBytes } = tlv.decode(2, seqBytes);
		const { v: sBytes, l: sLeftBytes } = tlv.decode(2, rLeftBytes);
		if (sLeftBytes.length) throw new E("invalid signature: left bytes after parsing");
		return {
			r: int.decode(rBytes),
			s: int.decode(sBytes)
		};
	},
	hexFromSig(sig) {
		const { _tlv: tlv, _int: int } = DER;
		const seq = tlv.encode(2, int.encode(sig.r)) + tlv.encode(2, int.encode(sig.s));
		return tlv.encode(48, seq);
	}
};
var _0n = BigInt(0), _1n = BigInt(1), _2n$1 = BigInt(2), _3n = BigInt(3), _4n = BigInt(4);
function _normFnElement(Fn, key) {
	const { BYTES: expected } = Fn;
	let num;
	if (typeof key === "bigint") num = key;
	else {
		let bytes = ensureBytes("private key", key);
		try {
			num = Fn.fromBytes(bytes);
		} catch (error) {
			throw new Error(`invalid private key: expected ui8a of size ${expected}, got ${typeof key}`);
		}
	}
	if (!Fn.isValidNot0(num)) throw new Error("invalid private key: out of range [1..N-1]");
	return num;
}
/**
* Creates weierstrass Point constructor, based on specified curve options.
*
* @example
```js
const opts = {
p: BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'),
n: BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
h: BigInt(1),
a: BigInt('0xffffffff00000001000000000000000000000000fffffffffffffffffffffffc'),
b: BigInt('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b'),
Gx: BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'),
Gy: BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5'),
};
const p256_Point = weierstrass(opts);
```
*/
function weierstrassN(params, extraOpts = {}) {
	const validated = _createCurveFields("weierstrass", params, extraOpts);
	const { Fp, Fn } = validated;
	let CURVE = validated.CURVE;
	const { h: cofactor, n: CURVE_ORDER } = CURVE;
	_validateObject(extraOpts, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		wrapPrivateKey: "boolean"
	});
	const { endo } = extraOpts;
	if (endo) {
		if (!Fp.is0(CURVE.a) || typeof endo.beta !== "bigint" || !Array.isArray(endo.basises)) throw new Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	}
	const lengths = getWLengths(Fp, Fn);
	function assertCompressionIsSupported() {
		if (!Fp.isOdd) throw new Error("compression is not supported: Field does not have .isOdd()");
	}
	function pointToBytes(_c, point, isCompressed) {
		const { x, y } = point.toAffine();
		const bx = Fp.toBytes(x);
		_abool2(isCompressed, "isCompressed");
		if (isCompressed) {
			assertCompressionIsSupported();
			return concatBytes(pprefix(!Fp.isOdd(y)), bx);
		} else return concatBytes(Uint8Array.of(4), bx, Fp.toBytes(y));
	}
	function pointFromBytes(bytes) {
		_abytes2(bytes, void 0, "Point");
		const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths;
		const length = bytes.length;
		const head = bytes[0];
		const tail = bytes.subarray(1);
		if (length === comp && (head === 2 || head === 3)) {
			const x = Fp.fromBytes(tail);
			if (!Fp.isValid(x)) throw new Error("bad point: is not on curve, wrong x");
			const y2 = weierstrassEquation(x);
			let y;
			try {
				y = Fp.sqrt(y2);
			} catch (sqrtError) {
				const err = sqrtError instanceof Error ? ": " + sqrtError.message : "";
				throw new Error("bad point: is not on curve, sqrt error" + err);
			}
			assertCompressionIsSupported();
			const isYOdd = Fp.isOdd(y);
			if ((head & 1) === 1 !== isYOdd) y = Fp.neg(y);
			return {
				x,
				y
			};
		} else if (length === uncomp && head === 4) {
			const L = Fp.BYTES;
			const x = Fp.fromBytes(tail.subarray(0, L));
			const y = Fp.fromBytes(tail.subarray(L, L * 2));
			if (!isValidXY(x, y)) throw new Error("bad point: is not on curve");
			return {
				x,
				y
			};
		} else throw new Error(`bad point: got length ${length}, expected compressed=${comp} or uncompressed=${uncomp}`);
	}
	const encodePoint = extraOpts.toBytes || pointToBytes;
	const decodePoint = extraOpts.fromBytes || pointFromBytes;
	function weierstrassEquation(x) {
		const x2 = Fp.sqr(x);
		const x3 = Fp.mul(x2, x);
		return Fp.add(Fp.add(x3, Fp.mul(x, CURVE.a)), CURVE.b);
	}
	/** Checks whether equation holds for given x, y: y² == x³ + ax + b */
	function isValidXY(x, y) {
		const left = Fp.sqr(y);
		const right = weierstrassEquation(x);
		return Fp.eql(left, right);
	}
	if (!isValidXY(CURVE.Gx, CURVE.Gy)) throw new Error("bad curve params: generator point");
	const _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n), _4n);
	const _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
	if (Fp.is0(Fp.add(_4a3, _27b2))) throw new Error("bad curve params: a or b");
	/** Asserts coordinate is valid: 0 <= n < Fp.ORDER. */
	function acoord(title, n, banZero = false) {
		if (!Fp.isValid(n) || banZero && Fp.is0(n)) throw new Error(`bad point coordinate ${title}`);
		return n;
	}
	function aprjpoint(other) {
		if (!(other instanceof Point)) throw new Error("ProjectivePoint expected");
	}
	function splitEndoScalarN(k) {
		if (!endo || !endo.basises) throw new Error("no endo");
		return _splitEndoScalar(k, endo.basises, Fn.ORDER);
	}
	const toAffineMemo = memoized((p, iz) => {
		const { X, Y, Z } = p;
		if (Fp.eql(Z, Fp.ONE)) return {
			x: X,
			y: Y
		};
		const is0 = p.is0();
		if (iz == null) iz = is0 ? Fp.ONE : Fp.inv(Z);
		const x = Fp.mul(X, iz);
		const y = Fp.mul(Y, iz);
		const zz = Fp.mul(Z, iz);
		if (is0) return {
			x: Fp.ZERO,
			y: Fp.ZERO
		};
		if (!Fp.eql(zz, Fp.ONE)) throw new Error("invZ was invalid");
		return {
			x,
			y
		};
	});
	const assertValidMemo = memoized((p) => {
		if (p.is0()) {
			if (extraOpts.allowInfinityPoint && !Fp.is0(p.Y)) return;
			throw new Error("bad point: ZERO");
		}
		const { x, y } = p.toAffine();
		if (!Fp.isValid(x) || !Fp.isValid(y)) throw new Error("bad point: x or y not field elements");
		if (!isValidXY(x, y)) throw new Error("bad point: equation left != right");
		if (!p.isTorsionFree()) throw new Error("bad point: not in prime-order subgroup");
		return true;
	});
	function finishEndo(endoBeta, k1p, k2p, k1neg, k2neg) {
		k2p = new Point(Fp.mul(k2p.X, endoBeta), k2p.Y, k2p.Z);
		k1p = negateCt(k1neg, k1p);
		k2p = negateCt(k2neg, k2p);
		return k1p.add(k2p);
	}
	/**
	* Projective Point works in 3d / projective (homogeneous) coordinates:(X, Y, Z) ∋ (x=X/Z, y=Y/Z).
	* Default Point works in 2d / affine coordinates: (x, y).
	* We're doing calculations in projective, because its operations don't require costly inversion.
	*/
	class Point {
		/** Does NOT validate if the point is valid. Use `.assertValidity()`. */
		constructor(X, Y, Z) {
			this.X = acoord("x", X);
			this.Y = acoord("y", Y, true);
			this.Z = acoord("z", Z);
			Object.freeze(this);
		}
		static CURVE() {
			return CURVE;
		}
		/** Does NOT validate if the point is valid. Use `.assertValidity()`. */
		static fromAffine(p) {
			const { x, y } = p || {};
			if (!p || !Fp.isValid(x) || !Fp.isValid(y)) throw new Error("invalid affine point");
			if (p instanceof Point) throw new Error("projective point not allowed");
			if (Fp.is0(x) && Fp.is0(y)) return Point.ZERO;
			return new Point(x, y, Fp.ONE);
		}
		static fromBytes(bytes) {
			const P = Point.fromAffine(decodePoint(_abytes2(bytes, void 0, "point")));
			P.assertValidity();
			return P;
		}
		static fromHex(hex) {
			return Point.fromBytes(ensureBytes("pointHex", hex));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		/**
		*
		* @param windowSize
		* @param isLazy true will defer table computation until the first multiplication
		* @returns
		*/
		precompute(windowSize = 8, isLazy = true) {
			wnaf.createCache(this, windowSize);
			if (!isLazy) this.multiply(_3n);
			return this;
		}
		/** A point on curve is valid if it conforms to equation. */
		assertValidity() {
			assertValidMemo(this);
		}
		hasEvenY() {
			const { y } = this.toAffine();
			if (!Fp.isOdd) throw new Error("Field doesn't support isOdd");
			return !Fp.isOdd(y);
		}
		/** Compare one point to another. */
		equals(other) {
			aprjpoint(other);
			const { X: X1, Y: Y1, Z: Z1 } = this;
			const { X: X2, Y: Y2, Z: Z2 } = other;
			const U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1));
			const U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
			return U1 && U2;
		}
		/** Flips point to one corresponding to (x, -y) in Affine coordinates. */
		negate() {
			return new Point(this.X, Fp.neg(this.Y), this.Z);
		}
		double() {
			const { a, b } = CURVE;
			const b3 = Fp.mul(b, _3n);
			const { X: X1, Y: Y1, Z: Z1 } = this;
			let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
			let t0 = Fp.mul(X1, X1);
			let t1 = Fp.mul(Y1, Y1);
			let t2 = Fp.mul(Z1, Z1);
			let t3 = Fp.mul(X1, Y1);
			t3 = Fp.add(t3, t3);
			Z3 = Fp.mul(X1, Z1);
			Z3 = Fp.add(Z3, Z3);
			X3 = Fp.mul(a, Z3);
			Y3 = Fp.mul(b3, t2);
			Y3 = Fp.add(X3, Y3);
			X3 = Fp.sub(t1, Y3);
			Y3 = Fp.add(t1, Y3);
			Y3 = Fp.mul(X3, Y3);
			X3 = Fp.mul(t3, X3);
			Z3 = Fp.mul(b3, Z3);
			t2 = Fp.mul(a, t2);
			t3 = Fp.sub(t0, t2);
			t3 = Fp.mul(a, t3);
			t3 = Fp.add(t3, Z3);
			Z3 = Fp.add(t0, t0);
			t0 = Fp.add(Z3, t0);
			t0 = Fp.add(t0, t2);
			t0 = Fp.mul(t0, t3);
			Y3 = Fp.add(Y3, t0);
			t2 = Fp.mul(Y1, Z1);
			t2 = Fp.add(t2, t2);
			t0 = Fp.mul(t2, t3);
			X3 = Fp.sub(X3, t0);
			Z3 = Fp.mul(t2, t1);
			Z3 = Fp.add(Z3, Z3);
			Z3 = Fp.add(Z3, Z3);
			return new Point(X3, Y3, Z3);
		}
		add(other) {
			aprjpoint(other);
			const { X: X1, Y: Y1, Z: Z1 } = this;
			const { X: X2, Y: Y2, Z: Z2 } = other;
			let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
			const a = CURVE.a;
			const b3 = Fp.mul(CURVE.b, _3n);
			let t0 = Fp.mul(X1, X2);
			let t1 = Fp.mul(Y1, Y2);
			let t2 = Fp.mul(Z1, Z2);
			let t3 = Fp.add(X1, Y1);
			let t4 = Fp.add(X2, Y2);
			t3 = Fp.mul(t3, t4);
			t4 = Fp.add(t0, t1);
			t3 = Fp.sub(t3, t4);
			t4 = Fp.add(X1, Z1);
			let t5 = Fp.add(X2, Z2);
			t4 = Fp.mul(t4, t5);
			t5 = Fp.add(t0, t2);
			t4 = Fp.sub(t4, t5);
			t5 = Fp.add(Y1, Z1);
			X3 = Fp.add(Y2, Z2);
			t5 = Fp.mul(t5, X3);
			X3 = Fp.add(t1, t2);
			t5 = Fp.sub(t5, X3);
			Z3 = Fp.mul(a, t4);
			X3 = Fp.mul(b3, t2);
			Z3 = Fp.add(X3, Z3);
			X3 = Fp.sub(t1, Z3);
			Z3 = Fp.add(t1, Z3);
			Y3 = Fp.mul(X3, Z3);
			t1 = Fp.add(t0, t0);
			t1 = Fp.add(t1, t0);
			t2 = Fp.mul(a, t2);
			t4 = Fp.mul(b3, t4);
			t1 = Fp.add(t1, t2);
			t2 = Fp.sub(t0, t2);
			t2 = Fp.mul(a, t2);
			t4 = Fp.add(t4, t2);
			t0 = Fp.mul(t1, t4);
			Y3 = Fp.add(Y3, t0);
			t0 = Fp.mul(t5, t4);
			X3 = Fp.mul(t3, X3);
			X3 = Fp.sub(X3, t0);
			t0 = Fp.mul(t3, t1);
			Z3 = Fp.mul(t5, Z3);
			Z3 = Fp.add(Z3, t0);
			return new Point(X3, Y3, Z3);
		}
		subtract(other) {
			return this.add(other.negate());
		}
		is0() {
			return this.equals(Point.ZERO);
		}
		/**
		* Constant time multiplication.
		* Uses wNAF method. Windowed method may be 10% faster,
		* but takes 2x longer to generate and consumes 2x memory.
		* Uses precomputes when available.
		* Uses endomorphism for Koblitz curves.
		* @param scalar by which the point would be multiplied
		* @returns New point
		*/
		multiply(scalar) {
			const { endo } = extraOpts;
			if (!Fn.isValidNot0(scalar)) throw new Error("invalid scalar: out of range");
			let point, fake;
			const mul = (n) => wnaf.cached(this, n, (p) => normalizeZ(Point, p));
			/** See docs for {@link EndomorphismOpts} */
			if (endo) {
				const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(scalar);
				const { p: k1p, f: k1f } = mul(k1);
				const { p: k2p, f: k2f } = mul(k2);
				fake = k1f.add(k2f);
				point = finishEndo(endo.beta, k1p, k2p, k1neg, k2neg);
			} else {
				const { p, f } = mul(scalar);
				point = p;
				fake = f;
			}
			return normalizeZ(Point, [point, fake])[0];
		}
		/**
		* Non-constant-time multiplication. Uses double-and-add algorithm.
		* It's faster, but should only be used when you don't care about
		* an exposed secret key e.g. sig verification, which works over *public* keys.
		*/
		multiplyUnsafe(sc) {
			const { endo } = extraOpts;
			const p = this;
			if (!Fn.isValid(sc)) throw new Error("invalid scalar: out of range");
			if (sc === _0n || p.is0()) return Point.ZERO;
			if (sc === _1n) return p;
			if (wnaf.hasCache(this)) return this.multiply(sc);
			if (endo) {
				const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(sc);
				const { p1, p2 } = mulEndoUnsafe(Point, p, k1, k2);
				return finishEndo(endo.beta, p1, p2, k1neg, k2neg);
			} else return wnaf.unsafe(p, sc);
		}
		multiplyAndAddUnsafe(Q, a, b) {
			const sum = this.multiplyUnsafe(a).add(Q.multiplyUnsafe(b));
			return sum.is0() ? void 0 : sum;
		}
		/**
		* Converts Projective point to affine (x, y) coordinates.
		* @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
		*/
		toAffine(invertedZ) {
			return toAffineMemo(this, invertedZ);
		}
		/**
		* Checks whether Point is free of torsion elements (is in prime subgroup).
		* Always torsion-free for cofactor=1 curves.
		*/
		isTorsionFree() {
			const { isTorsionFree } = extraOpts;
			if (cofactor === _1n) return true;
			if (isTorsionFree) return isTorsionFree(Point, this);
			return wnaf.unsafe(this, CURVE_ORDER).is0();
		}
		clearCofactor() {
			const { clearCofactor } = extraOpts;
			if (cofactor === _1n) return this;
			if (clearCofactor) return clearCofactor(Point, this);
			return this.multiplyUnsafe(cofactor);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(cofactor).is0();
		}
		toBytes(isCompressed = true) {
			_abool2(isCompressed, "isCompressed");
			this.assertValidity();
			return encodePoint(Point, this, isCompressed);
		}
		toHex(isCompressed = true) {
			return bytesToHex(this.toBytes(isCompressed));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
		get px() {
			return this.X;
		}
		get py() {
			return this.X;
		}
		get pz() {
			return this.Z;
		}
		toRawBytes(isCompressed = true) {
			return this.toBytes(isCompressed);
		}
		_setWindowSize(windowSize) {
			this.precompute(windowSize);
		}
		static normalizeZ(points) {
			return normalizeZ(Point, points);
		}
		static msm(points, scalars) {
			return pippenger(Point, Fn, points, scalars);
		}
		static fromPrivateKey(privateKey) {
			return Point.BASE.multiply(_normFnElement(Fn, privateKey));
		}
	}
	Point.BASE = new Point(CURVE.Gx, CURVE.Gy, Fp.ONE);
	Point.ZERO = new Point(Fp.ZERO, Fp.ONE, Fp.ZERO);
	Point.Fp = Fp;
	Point.Fn = Fn;
	const bits = Fn.BITS;
	const wnaf = new wNAF(Point, extraOpts.endo ? Math.ceil(bits / 2) : bits);
	Point.BASE.precompute(8);
	return Point;
}
function pprefix(hasEvenY) {
	return Uint8Array.of(hasEvenY ? 2 : 3);
}
function getWLengths(Fp, Fn) {
	return {
		secretKey: Fn.BYTES,
		publicKey: 1 + Fp.BYTES,
		publicKeyUncompressed: 1 + 2 * Fp.BYTES,
		publicKeyHasPrefix: true,
		signature: 2 * Fn.BYTES
	};
}
/**
* Sometimes users only need getPublicKey, getSharedSecret, and secret key handling.
* This helper ensures no signature functionality is present. Less code, smaller bundle size.
*/
function ecdh(Point, ecdhOpts = {}) {
	const { Fn } = Point;
	const randomBytes_ = ecdhOpts.randomBytes || randomBytes;
	const lengths = Object.assign(getWLengths(Point.Fp, Fn), { seed: getMinHashLength(Fn.ORDER) });
	function isValidSecretKey(secretKey) {
		try {
			return !!_normFnElement(Fn, secretKey);
		} catch (error) {
			return false;
		}
	}
	function isValidPublicKey(publicKey, isCompressed) {
		const { publicKey: comp, publicKeyUncompressed } = lengths;
		try {
			const l = publicKey.length;
			if (isCompressed === true && l !== comp) return false;
			if (isCompressed === false && l !== publicKeyUncompressed) return false;
			return !!Point.fromBytes(publicKey);
		} catch (error) {
			return false;
		}
	}
	/**
	* Produces cryptographically secure secret key from random of size
	* (groupLen + ceil(groupLen / 2)) with modulo bias being negligible.
	*/
	function randomSecretKey(seed = randomBytes_(lengths.seed)) {
		return mapHashToField(_abytes2(seed, lengths.seed, "seed"), Fn.ORDER);
	}
	/**
	* Computes public key for a secret key. Checks for validity of the secret key.
	* @param isCompressed whether to return compact (default), or full key
	* @returns Public key, full when isCompressed=false; short when isCompressed=true
	*/
	function getPublicKey(secretKey, isCompressed = true) {
		return Point.BASE.multiply(_normFnElement(Fn, secretKey)).toBytes(isCompressed);
	}
	function keygen(seed) {
		const secretKey = randomSecretKey(seed);
		return {
			secretKey,
			publicKey: getPublicKey(secretKey)
		};
	}
	/**
	* Quick and dirty check for item being public key. Does not validate hex, or being on-curve.
	*/
	function isProbPub(item) {
		if (typeof item === "bigint") return false;
		if (item instanceof Point) return true;
		const { secretKey, publicKey, publicKeyUncompressed } = lengths;
		if (Fn.allowedLengths || secretKey === publicKey) return void 0;
		const l = ensureBytes("key", item).length;
		return l === publicKey || l === publicKeyUncompressed;
	}
	/**
	* ECDH (Elliptic Curve Diffie Hellman).
	* Computes shared public key from secret key A and public key B.
	* Checks: 1) secret key validity 2) shared key is on-curve.
	* Does NOT hash the result.
	* @param isCompressed whether to return compact (default), or full key
	* @returns shared public key
	*/
	function getSharedSecret(secretKeyA, publicKeyB, isCompressed = true) {
		if (isProbPub(secretKeyA) === true) throw new Error("first arg must be private key");
		if (isProbPub(publicKeyB) === false) throw new Error("second arg must be public key");
		const s = _normFnElement(Fn, secretKeyA);
		return Point.fromHex(publicKeyB).multiply(s).toBytes(isCompressed);
	}
	return Object.freeze({
		getPublicKey,
		getSharedSecret,
		keygen,
		Point,
		utils: {
			isValidSecretKey,
			isValidPublicKey,
			randomSecretKey,
			isValidPrivateKey: isValidSecretKey,
			randomPrivateKey: randomSecretKey,
			normPrivateKeyToScalar: (key) => _normFnElement(Fn, key),
			precompute(windowSize = 8, point = Point.BASE) {
				return point.precompute(windowSize, false);
			}
		},
		lengths
	});
}
/**
* Creates ECDSA signing interface for given elliptic curve `Point` and `hash` function.
* We need `hash` for 2 features:
* 1. Message prehash-ing. NOT used if `sign` / `verify` are called with `prehash: false`
* 2. k generation in `sign`, using HMAC-drbg(hash)
*
* ECDSAOpts are only rarely needed.
*
* @example
* ```js
* const p256_Point = weierstrass(...);
* const p256_sha256 = ecdsa(p256_Point, sha256);
* const p256_sha224 = ecdsa(p256_Point, sha224);
* const p256_sha224_r = ecdsa(p256_Point, sha224, { randomBytes: (length) => { ... } });
* ```
*/
function ecdsa(Point, hash, ecdsaOpts = {}) {
	ahash(hash);
	_validateObject(ecdsaOpts, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	});
	const randomBytes$2 = ecdsaOpts.randomBytes || randomBytes;
	const hmac$2 = ecdsaOpts.hmac || ((key, ...msgs) => hmac(hash, key, concatBytes(...msgs)));
	const { Fp, Fn } = Point;
	const { ORDER: CURVE_ORDER, BITS: fnBits } = Fn;
	const { keygen, getPublicKey, getSharedSecret, utils, lengths } = ecdh(Point, ecdsaOpts);
	const defaultSigOpts = {
		prehash: false,
		lowS: typeof ecdsaOpts.lowS === "boolean" ? ecdsaOpts.lowS : false,
		format: void 0,
		extraEntropy: false
	};
	const defaultSigOpts_format = "compact";
	function isBiggerThanHalfOrder(number) {
		return number > CURVE_ORDER >> _1n;
	}
	function validateRS(title, num) {
		if (!Fn.isValidNot0(num)) throw new Error(`invalid signature ${title}: out of range 1..Point.Fn.ORDER`);
		return num;
	}
	function validateSigLength(bytes, format) {
		validateSigFormat(format);
		const size = lengths.signature;
		return _abytes2(bytes, format === "compact" ? size : format === "recovered" ? size + 1 : void 0, `${format} signature`);
	}
	/**
	* ECDSA signature with its (r, s) properties. Supports compact, recovered & DER representations.
	*/
	class Signature {
		constructor(r, s, recovery) {
			this.r = validateRS("r", r);
			this.s = validateRS("s", s);
			if (recovery != null) this.recovery = recovery;
			Object.freeze(this);
		}
		static fromBytes(bytes, format = defaultSigOpts_format) {
			validateSigLength(bytes, format);
			let recid;
			if (format === "der") {
				const { r, s } = DER.toSig(_abytes2(bytes));
				return new Signature(r, s);
			}
			if (format === "recovered") {
				recid = bytes[0];
				format = "compact";
				bytes = bytes.subarray(1);
			}
			const L = Fn.BYTES;
			const r = bytes.subarray(0, L);
			const s = bytes.subarray(L, L * 2);
			return new Signature(Fn.fromBytes(r), Fn.fromBytes(s), recid);
		}
		static fromHex(hex, format) {
			return this.fromBytes(hexToBytes(hex), format);
		}
		addRecoveryBit(recovery) {
			return new Signature(this.r, this.s, recovery);
		}
		recoverPublicKey(messageHash) {
			const FIELD_ORDER = Fp.ORDER;
			const { r, s, recovery: rec } = this;
			if (rec == null || ![
				0,
				1,
				2,
				3
			].includes(rec)) throw new Error("recovery id invalid");
			if (CURVE_ORDER * _2n$1 < FIELD_ORDER && rec > 1) throw new Error("recovery id is ambiguous for h>1 curve");
			const radj = rec === 2 || rec === 3 ? r + CURVE_ORDER : r;
			if (!Fp.isValid(radj)) throw new Error("recovery id 2 or 3 invalid");
			const x = Fp.toBytes(radj);
			const R = Point.fromBytes(concatBytes(pprefix((rec & 1) === 0), x));
			const ir = Fn.inv(radj);
			const h = bits2int_modN(ensureBytes("msgHash", messageHash));
			const u1 = Fn.create(-h * ir);
			const u2 = Fn.create(s * ir);
			const Q = Point.BASE.multiplyUnsafe(u1).add(R.multiplyUnsafe(u2));
			if (Q.is0()) throw new Error("point at infinify");
			Q.assertValidity();
			return Q;
		}
		hasHighS() {
			return isBiggerThanHalfOrder(this.s);
		}
		toBytes(format = defaultSigOpts_format) {
			validateSigFormat(format);
			if (format === "der") return hexToBytes(DER.hexFromSig(this));
			const r = Fn.toBytes(this.r);
			const s = Fn.toBytes(this.s);
			if (format === "recovered") {
				if (this.recovery == null) throw new Error("recovery bit must be present");
				return concatBytes(Uint8Array.of(this.recovery), r, s);
			}
			return concatBytes(r, s);
		}
		toHex(format) {
			return bytesToHex(this.toBytes(format));
		}
		assertValidity() {}
		static fromCompact(hex) {
			return Signature.fromBytes(ensureBytes("sig", hex), "compact");
		}
		static fromDER(hex) {
			return Signature.fromBytes(ensureBytes("sig", hex), "der");
		}
		normalizeS() {
			return this.hasHighS() ? new Signature(this.r, Fn.neg(this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return this.toBytes("der");
		}
		toDERHex() {
			return bytesToHex(this.toBytes("der"));
		}
		toCompactRawBytes() {
			return this.toBytes("compact");
		}
		toCompactHex() {
			return bytesToHex(this.toBytes("compact"));
		}
	}
	const bits2int = ecdsaOpts.bits2int || function bits2int_def(bytes) {
		if (bytes.length > 8192) throw new Error("input is too large");
		const num = bytesToNumberBE(bytes);
		const delta = bytes.length * 8 - fnBits;
		return delta > 0 ? num >> BigInt(delta) : num;
	};
	const bits2int_modN = ecdsaOpts.bits2int_modN || function bits2int_modN_def(bytes) {
		return Fn.create(bits2int(bytes));
	};
	const ORDER_MASK = bitMask(fnBits);
	/** Converts to bytes. Checks if num in `[0..ORDER_MASK-1]` e.g.: `[0..2^256-1]`. */
	function int2octets(num) {
		aInRange("num < 2^" + fnBits, num, _0n, ORDER_MASK);
		return Fn.toBytes(num);
	}
	function validateMsgAndHash(message, prehash) {
		_abytes2(message, void 0, "message");
		return prehash ? _abytes2(hash(message), void 0, "prehashed message") : message;
	}
	/**
	* Steps A, D of RFC6979 3.2.
	* Creates RFC6979 seed; converts msg/privKey to numbers.
	* Used only in sign, not in verify.
	*
	* Warning: we cannot assume here that message has same amount of bytes as curve order,
	* this will be invalid at least for P521. Also it can be bigger for P224 + SHA256.
	*/
	function prepSig(message, privateKey, opts) {
		if (["recovered", "canonical"].some((k) => k in opts)) throw new Error("sign() legacy options not supported");
		const { lowS, prehash, extraEntropy } = validateSigOpts(opts, defaultSigOpts);
		message = validateMsgAndHash(message, prehash);
		const h1int = bits2int_modN(message);
		const d = _normFnElement(Fn, privateKey);
		const seedArgs = [int2octets(d), int2octets(h1int)];
		if (extraEntropy != null && extraEntropy !== false) {
			const e = extraEntropy === true ? randomBytes$2(lengths.secretKey) : extraEntropy;
			seedArgs.push(ensureBytes("extraEntropy", e));
		}
		const seed = concatBytes(...seedArgs);
		const m = h1int;
		function k2sig(kBytes) {
			const k = bits2int(kBytes);
			if (!Fn.isValidNot0(k)) return;
			const ik = Fn.inv(k);
			const q = Point.BASE.multiply(k).toAffine();
			const r = Fn.create(q.x);
			if (r === _0n) return;
			const s = Fn.create(ik * Fn.create(m + r * d));
			if (s === _0n) return;
			let recovery = (q.x === r ? 0 : 2) | Number(q.y & _1n);
			let normS = s;
			if (lowS && isBiggerThanHalfOrder(s)) {
				normS = Fn.neg(s);
				recovery ^= 1;
			}
			return new Signature(r, normS, recovery);
		}
		return {
			seed,
			k2sig
		};
	}
	/**
	* Signs message hash with a secret key.
	*
	* ```
	* sign(m, d) where
	*   k = rfc6979_hmac_drbg(m, d)
	*   (x, y) = G × k
	*   r = x mod n
	*   s = (m + dr) / k mod n
	* ```
	*/
	function sign(message, secretKey, opts = {}) {
		message = ensureBytes("message", message);
		const { seed, k2sig } = prepSig(message, secretKey, opts);
		return createHmacDrbg(hash.outputLen, Fn.BYTES, hmac$2)(seed, k2sig);
	}
	function tryParsingSig(sg) {
		let sig = void 0;
		const isHex = typeof sg === "string" || isBytes(sg);
		const isObj = !isHex && sg !== null && typeof sg === "object" && typeof sg.r === "bigint" && typeof sg.s === "bigint";
		if (!isHex && !isObj) throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		if (isObj) sig = new Signature(sg.r, sg.s);
		else if (isHex) {
			try {
				sig = Signature.fromBytes(ensureBytes("sig", sg), "der");
			} catch (derError) {
				if (!(derError instanceof DER.Err)) throw derError;
			}
			if (!sig) try {
				sig = Signature.fromBytes(ensureBytes("sig", sg), "compact");
			} catch (error) {
				return false;
			}
		}
		if (!sig) return false;
		return sig;
	}
	/**
	* Verifies a signature against message and public key.
	* Rejects lowS signatures by default: see {@link ECDSAVerifyOpts}.
	* Implements section 4.1.4 from https://www.secg.org/sec1-v2.pdf:
	*
	* ```
	* verify(r, s, h, P) where
	*   u1 = hs^-1 mod n
	*   u2 = rs^-1 mod n
	*   R = u1⋅G + u2⋅P
	*   mod(R.x, n) == r
	* ```
	*/
	function verify(signature, message, publicKey, opts = {}) {
		const { lowS, prehash, format } = validateSigOpts(opts, defaultSigOpts);
		publicKey = ensureBytes("publicKey", publicKey);
		message = validateMsgAndHash(ensureBytes("message", message), prehash);
		if ("strict" in opts) throw new Error("options.strict was renamed to lowS");
		const sig = format === void 0 ? tryParsingSig(signature) : Signature.fromBytes(ensureBytes("sig", signature), format);
		if (sig === false) return false;
		try {
			const P = Point.fromBytes(publicKey);
			if (lowS && sig.hasHighS()) return false;
			const { r, s } = sig;
			const h = bits2int_modN(message);
			const is = Fn.inv(s);
			const u1 = Fn.create(h * is);
			const u2 = Fn.create(r * is);
			const R = Point.BASE.multiplyUnsafe(u1).add(P.multiplyUnsafe(u2));
			if (R.is0()) return false;
			return Fn.create(R.x) === r;
		} catch (e) {
			return false;
		}
	}
	function recoverPublicKey(signature, message, opts = {}) {
		const { prehash } = validateSigOpts(opts, defaultSigOpts);
		message = validateMsgAndHash(message, prehash);
		return Signature.fromBytes(signature, "recovered").recoverPublicKey(message).toBytes();
	}
	return Object.freeze({
		keygen,
		getPublicKey,
		getSharedSecret,
		utils,
		lengths,
		Point,
		sign,
		verify,
		recoverPublicKey,
		Signature,
		hash
	});
}
function _weierstrass_legacy_opts_to_new(c) {
	const CURVE = {
		a: c.a,
		b: c.b,
		p: c.Fp.ORDER,
		n: c.n,
		h: c.h,
		Gx: c.Gx,
		Gy: c.Gy
	};
	const Fp = c.Fp;
	let allowedLengths = c.allowedPrivateKeyLengths ? Array.from(new Set(c.allowedPrivateKeyLengths.map((l) => Math.ceil(l / 2)))) : void 0;
	return {
		CURVE,
		curveOpts: {
			Fp,
			Fn: Field(CURVE.n, {
				BITS: c.nBitLength,
				allowedLengths,
				modFromBytes: c.wrapPrivateKey
			}),
			allowInfinityPoint: c.allowInfinityPoint,
			endo: c.endo,
			isTorsionFree: c.isTorsionFree,
			clearCofactor: c.clearCofactor,
			fromBytes: c.fromBytes,
			toBytes: c.toBytes
		}
	};
}
function _ecdsa_legacy_opts_to_new(c) {
	const { CURVE, curveOpts } = _weierstrass_legacy_opts_to_new(c);
	const ecdsaOpts = {
		hmac: c.hmac,
		randomBytes: c.randomBytes,
		lowS: c.lowS,
		bits2int: c.bits2int,
		bits2int_modN: c.bits2int_modN
	};
	return {
		CURVE,
		curveOpts,
		hash: c.hash,
		ecdsaOpts
	};
}
function _ecdsa_new_output_to_legacy(c, _ecdsa) {
	const Point = _ecdsa.Point;
	return Object.assign({}, _ecdsa, {
		ProjectivePoint: Point,
		CURVE: Object.assign({}, c, nLength(Point.Fn.ORDER, Point.Fn.BITS))
	});
}
function weierstrass(c) {
	const { CURVE, curveOpts, hash, ecdsaOpts } = _ecdsa_legacy_opts_to_new(c);
	return _ecdsa_new_output_to_legacy(c, ecdsa(weierstrassN(CURVE, curveOpts), hash, ecdsaOpts));
}
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/curves/esm/_shortw_utils.js
/**
* Utilities for short weierstrass curves, combined with noble-hashes.
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
/** @deprecated use new `weierstrass()` and `ecdsa()` methods */
function createCurve(curveDef, defHash) {
	const create = (hash) => weierstrass({
		...curveDef,
		hash
	});
	return {
		...create(defHash),
		create
	};
}
//#endregion
//#region node_modules/@scure/bip32/node_modules/@noble/curves/esm/secp256k1.js
/**
* SECG secp256k1. See [pdf](https://www.secg.org/sec2-v2.pdf).
*
* Belongs to Koblitz curves: it has efficiently-computable GLV endomorphism ψ,
* check out {@link EndomorphismOpts}. Seems to be rigid (not backdoored).
* @module
*/
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var secp256k1_CURVE = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
};
var secp256k1_ENDO = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
};
var _2n = /* @__PURE__ */ BigInt(2);
/**
* √n = n^((p+1)/4) for fields p = 3 mod 4. We unwrap the loop and multiply bit-by-bit.
* (P+1n/4n).toString(2) would produce bits [223x 1, 0, 22x 1, 4x 0, 11, 00]
*/
function sqrtMod(y) {
	const P = secp256k1_CURVE.p;
	const _3n = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
	const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
	const b2 = y * y * y % P;
	const b3 = b2 * b2 * y % P;
	const b11 = pow2(pow2(pow2(b3, _3n, P) * b3 % P, _3n, P) * b3 % P, _2n, P) * b2 % P;
	const b22 = pow2(b11, _11n, P) * b11 % P;
	const b44 = pow2(b22, _22n, P) * b22 % P;
	const b88 = pow2(b44, _44n, P) * b44 % P;
	const root = pow2(pow2(pow2(pow2(pow2(pow2(b88, _88n, P) * b88 % P, _44n, P) * b44 % P, _3n, P) * b3 % P, _23n, P) * b22 % P, _6n, P) * b2 % P, _2n, P);
	if (!Fpk1.eql(Fpk1.sqr(root), y)) throw new Error("Cannot find square root");
	return root;
}
var Fpk1 = Field(secp256k1_CURVE.p, { sqrt: sqrtMod });
/*! scure-bip32 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
createCurve({
	...secp256k1_CURVE,
	Fp: Fpk1,
	lowS: true,
	endo: secp256k1_ENDO
}, sha256).ProjectivePoint;
createBase58check(sha256);
utf8ToBytes("Bitcoin seed");
//#endregion
//#region node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Secp256k1.js
/**
* Recovers the signing address from the signed payload and signature.
*
* @example
* ```ts twoslash
* import { Secp256k1 } from 'ox'
*
* const signature = Secp256k1.sign({ payload: '0xdeadbeef', privateKey: '0x...' })
*
* const address = Secp256k1.recoverAddress({ // [!code focus]
*   payload: '0xdeadbeef', // [!code focus]
*   signature, // [!code focus]
* }) // [!code focus]
* ```
*
* @param options - The recovery options.
* @returns The recovered address.
*/
function recoverAddress(options) {
	return fromPublicKey(recoverPublicKey(options));
}
/**
* Recovers the signing public key from the signed payload and signature.
*
* @example
* ```ts twoslash
* import { Secp256k1 } from 'ox'
*
* const signature = Secp256k1.sign({ payload: '0xdeadbeef', privateKey: '0x...' })
*
* const publicKey = Secp256k1.recoverPublicKey({ // [!code focus]
*   payload: '0xdeadbeef', // [!code focus]
*   signature, // [!code focus]
* }) // [!code focus]
* ```
*
* @param options - The recovery options.
* @returns The recovered public key.
*/
function recoverPublicKey(options) {
	const { payload, signature } = options;
	const { r, s, yParity } = signature;
	return from$1(new secp256k1$1.Signature(BigInt(r), BigInt(s)).addRecoveryBit(yParity).recoverPublicKey(from$3(payload).substring(2)));
}
//#endregion
//#region node_modules/pino/browser.js
var require_browser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var format = require_quick_format_unescaped();
	module.exports = pino;
	var _console = pfGlobalThisOrFallback().console || {};
	var stdSerializers = {
		mapHttpRequest: mock,
		mapHttpResponse: mock,
		wrapRequestSerializer: passthrough,
		wrapResponseSerializer: passthrough,
		wrapErrorSerializer: passthrough,
		req: mock,
		res: mock,
		err: asErrValue,
		errWithCause: asErrValue
	};
	function levelToValue(level, logger) {
		return level === "silent" ? Infinity : logger.levels.values[level];
	}
	var baseLogFunctionSymbol = Symbol("pino.logFuncs");
	var hierarchySymbol = Symbol("pino.hierarchy");
	var logFallbackMap = {
		error: "log",
		fatal: "error",
		warn: "error",
		info: "log",
		debug: "log",
		trace: "log"
	};
	function appendChildLogger(parentLogger, childLogger) {
		childLogger[hierarchySymbol] = {
			logger: childLogger,
			parent: parentLogger[hierarchySymbol]
		};
	}
	function setupBaseLogFunctions(logger, levels, proto) {
		const logFunctions = {};
		levels.forEach((level) => {
			logFunctions[level] = proto[level] ? proto[level] : _console[level] || _console[logFallbackMap[level] || "log"] || noop;
		});
		logger[baseLogFunctionSymbol] = logFunctions;
	}
	function shouldSerialize(serialize, serializers) {
		if (Array.isArray(serialize)) return serialize.filter(function(k) {
			return k !== "!stdSerializers.err";
		});
		else if (serialize === true) return Object.keys(serializers);
		return false;
	}
	function pino(opts) {
		opts = opts || {};
		opts.browser = opts.browser || {};
		const transmit = opts.browser.transmit;
		if (transmit && typeof transmit.send !== "function") throw Error("pino: transmit option must have a send function");
		const proto = opts.browser.write || _console;
		if (opts.browser.write) opts.browser.asObject = true;
		const serializers = opts.serializers || {};
		const serialize = shouldSerialize(opts.browser.serialize, serializers);
		let stdErrSerialize = opts.browser.serialize;
		if (Array.isArray(opts.browser.serialize) && opts.browser.serialize.indexOf("!stdSerializers.err") > -1) stdErrSerialize = false;
		const customLevels = Object.keys(opts.customLevels || {});
		const levels = [
			"error",
			"fatal",
			"warn",
			"info",
			"debug",
			"trace"
		].concat(customLevels);
		if (typeof proto === "function") levels.forEach(function(level) {
			proto[level] = proto;
		});
		if (opts.enabled === false || opts.browser.disabled) opts.level = "silent";
		const level = opts.level || "info";
		const logger = Object.create(proto);
		if (!logger.log) logger.log = noop;
		setupBaseLogFunctions(logger, levels, proto);
		appendChildLogger({}, logger);
		Object.defineProperty(logger, "levelVal", { get: getLevelVal });
		Object.defineProperty(logger, "level", {
			get: getLevel,
			set: setLevel
		});
		const setOpts = {
			transmit,
			serialize,
			asObject: opts.browser.asObject,
			asObjectBindingsOnly: opts.browser.asObjectBindingsOnly,
			formatters: opts.browser.formatters,
			levels,
			timestamp: getTimeFunction(opts),
			messageKey: opts.messageKey || "msg",
			onChild: opts.onChild || noop
		};
		logger.levels = getLevels(opts);
		logger.level = level;
		logger.isLevelEnabled = function(level) {
			if (!this.levels.values[level]) return false;
			return this.levels.values[level] >= this.levels.values[this.level];
		};
		logger.setMaxListeners = logger.getMaxListeners = logger.emit = logger.addListener = logger.on = logger.prependListener = logger.once = logger.prependOnceListener = logger.removeListener = logger.removeAllListeners = logger.listeners = logger.listenerCount = logger.eventNames = logger.write = logger.flush = noop;
		logger.serializers = serializers;
		logger._serialize = serialize;
		logger._stdErrSerialize = stdErrSerialize;
		logger.child = function(...args) {
			return child.call(this, setOpts, ...args);
		};
		if (transmit) logger._logEvent = createLogEventShape();
		function getLevelVal() {
			return levelToValue(this.level, this);
		}
		function getLevel() {
			return this._level;
		}
		function setLevel(level) {
			if (level !== "silent" && !this.levels.values[level]) throw Error("unknown level " + level);
			this._level = level;
			set(this, setOpts, logger, "error");
			set(this, setOpts, logger, "fatal");
			set(this, setOpts, logger, "warn");
			set(this, setOpts, logger, "info");
			set(this, setOpts, logger, "debug");
			set(this, setOpts, logger, "trace");
			customLevels.forEach((level) => {
				set(this, setOpts, logger, level);
			});
		}
		function child(setOpts, bindings, childOptions) {
			if (!bindings) throw new Error("missing bindings for child Pino");
			childOptions = childOptions || {};
			if (serialize && bindings.serializers) childOptions.serializers = bindings.serializers;
			const childOptionsSerializers = childOptions.serializers;
			if (serialize && childOptionsSerializers) {
				var childSerializers = Object.assign({}, serializers, childOptionsSerializers);
				var childSerialize = opts.browser.serialize === true ? Object.keys(childSerializers) : serialize;
				delete bindings.serializers;
				applySerializers([bindings], childSerialize, childSerializers, this._stdErrSerialize);
			}
			function Child(parent) {
				this._childLevel = (parent._childLevel | 0) + 1;
				this.bindings = bindings;
				if (childSerializers) {
					this.serializers = childSerializers;
					this._serialize = childSerialize;
				}
				if (transmit) this._logEvent = createLogEventShape([].concat(parent._logEvent.bindings, bindings));
			}
			Child.prototype = this;
			const newLogger = new Child(this);
			appendChildLogger(this, newLogger);
			newLogger.child = function(...args) {
				return child.call(this, setOpts, ...args);
			};
			newLogger.level = childOptions.level || this.level;
			setOpts.onChild(newLogger);
			return newLogger;
		}
		return logger;
	}
	function getLevels(opts) {
		const customLevels = opts.customLevels || {};
		return {
			values: Object.assign({}, pino.levels.values, customLevels),
			labels: Object.assign({}, pino.levels.labels, invertObject(customLevels))
		};
	}
	function invertObject(obj) {
		const inverted = {};
		Object.keys(obj).forEach(function(key) {
			inverted[obj[key]] = key;
		});
		return inverted;
	}
	pino.levels = {
		values: {
			fatal: 60,
			error: 50,
			warn: 40,
			info: 30,
			debug: 20,
			trace: 10
		},
		labels: {
			10: "trace",
			20: "debug",
			30: "info",
			40: "warn",
			50: "error",
			60: "fatal"
		}
	};
	pino.stdSerializers = stdSerializers;
	pino.stdTimeFunctions = Object.assign({}, {
		nullTime,
		epochTime,
		unixTime,
		isoTime
	});
	function getBindingChain(logger) {
		const bindings = [];
		if (logger.bindings) bindings.push(logger.bindings);
		let hierarchy = logger[hierarchySymbol];
		while (hierarchy.parent) {
			hierarchy = hierarchy.parent;
			if (hierarchy.logger.bindings) bindings.push(hierarchy.logger.bindings);
		}
		return bindings.reverse();
	}
	function set(self, opts, rootLogger, level) {
		Object.defineProperty(self, level, {
			value: levelToValue(self.level, rootLogger) > levelToValue(level, rootLogger) ? noop : rootLogger[baseLogFunctionSymbol][level],
			writable: true,
			enumerable: true,
			configurable: true
		});
		if (self[level] === noop) {
			if (!opts.transmit) return;
			const transmitValue = levelToValue(opts.transmit.level || self.level, rootLogger);
			if (levelToValue(level, rootLogger) < transmitValue) return;
		}
		self[level] = createWrap(self, opts, rootLogger, level);
		const bindings = getBindingChain(self);
		if (bindings.length === 0) return;
		self[level] = prependBindingsInArguments(bindings, self[level]);
	}
	function prependBindingsInArguments(bindings, logFunc) {
		return function() {
			return logFunc.apply(this, [...bindings, ...arguments]);
		};
	}
	function createWrap(self, opts, rootLogger, level) {
		return (function(write) {
			return function LOG() {
				const ts = opts.timestamp();
				const args = new Array(arguments.length);
				const proto = Object.getPrototypeOf && Object.getPrototypeOf(this) === _console ? _console : this;
				for (var i = 0; i < args.length; i++) args[i] = arguments[i];
				var argsIsSerialized = false;
				if (opts.serialize) {
					applySerializers(args, this._serialize, this.serializers, this._stdErrSerialize);
					argsIsSerialized = true;
				}
				if (opts.asObject || opts.formatters) write.call(proto, ...asObject(this, level, args, ts, opts));
				else write.apply(proto, args);
				if (opts.transmit) {
					const transmitLevel = opts.transmit.level || self._level;
					const transmitValue = levelToValue(transmitLevel, rootLogger);
					const methodValue = levelToValue(level, rootLogger);
					if (methodValue < transmitValue) return;
					transmit(this, {
						ts,
						methodLevel: level,
						methodValue,
						transmitLevel,
						transmitValue: rootLogger.levels.values[opts.transmit.level || self._level],
						send: opts.transmit.send,
						val: levelToValue(self._level, rootLogger)
					}, args, argsIsSerialized);
				}
			};
		})(self[baseLogFunctionSymbol][level]);
	}
	function asObject(logger, level, args, ts, opts) {
		const { level: levelFormatter, log: logObjectFormatter = (obj) => obj } = opts.formatters || {};
		const argsCloned = args.slice();
		let msg = argsCloned[0];
		const logObject = {};
		let lvl = (logger._childLevel | 0) + 1;
		if (lvl < 1) lvl = 1;
		if (ts) logObject.time = ts;
		if (levelFormatter) {
			const formattedLevel = levelFormatter(level, logger.levels.values[level]);
			Object.assign(logObject, formattedLevel);
		} else logObject.level = logger.levels.values[level];
		if (opts.asObjectBindingsOnly) {
			if (msg !== null && typeof msg === "object") while (lvl-- && typeof argsCloned[0] === "object") Object.assign(logObject, argsCloned.shift());
			return [logObjectFormatter(logObject), ...argsCloned];
		} else {
			if (msg !== null && typeof msg === "object") {
				while (lvl-- && typeof argsCloned[0] === "object") Object.assign(logObject, argsCloned.shift());
				msg = argsCloned.length ? format(argsCloned.shift(), argsCloned) : void 0;
			} else if (typeof msg === "string") msg = format(argsCloned.shift(), argsCloned);
			if (msg !== void 0) logObject[opts.messageKey] = msg;
			return [logObjectFormatter(logObject)];
		}
	}
	function applySerializers(args, serialize, serializers, stdErrSerialize) {
		for (const i in args) if (stdErrSerialize && args[i] instanceof Error) args[i] = pino.stdSerializers.err(args[i]);
		else if (typeof args[i] === "object" && !Array.isArray(args[i]) && serialize) {
			for (const k in args[i]) if (serialize.indexOf(k) > -1 && k in serializers) args[i][k] = serializers[k](args[i][k]);
		}
	}
	function transmit(logger, opts, args, argsIsSerialized = false) {
		const send = opts.send;
		const ts = opts.ts;
		const methodLevel = opts.methodLevel;
		const methodValue = opts.methodValue;
		const val = opts.val;
		const bindings = logger._logEvent.bindings;
		if (!argsIsSerialized) applySerializers(args, logger._serialize || Object.keys(logger.serializers), logger.serializers, logger._stdErrSerialize === void 0 ? true : logger._stdErrSerialize);
		logger._logEvent.ts = ts;
		logger._logEvent.messages = args.filter(function(arg) {
			return bindings.indexOf(arg) === -1;
		});
		logger._logEvent.level.label = methodLevel;
		logger._logEvent.level.value = methodValue;
		send(methodLevel, logger._logEvent, val);
		logger._logEvent = createLogEventShape(bindings);
	}
	function createLogEventShape(bindings) {
		return {
			ts: 0,
			messages: [],
			bindings: bindings || [],
			level: {
				label: "",
				value: 0
			}
		};
	}
	function asErrValue(err) {
		const obj = {
			type: err.constructor.name,
			msg: err.message,
			stack: err.stack
		};
		for (const key in err) if (obj[key] === void 0) obj[key] = err[key];
		return obj;
	}
	function getTimeFunction(opts) {
		if (typeof opts.timestamp === "function") return opts.timestamp;
		if (opts.timestamp === false) return nullTime;
		return epochTime;
	}
	function mock() {
		return {};
	}
	function passthrough(a) {
		return a;
	}
	function noop() {}
	function nullTime() {
		return false;
	}
	function epochTime() {
		return Date.now();
	}
	function unixTime() {
		return Math.round(Date.now() / 1e3);
	}
	function isoTime() {
		return new Date(Date.now()).toISOString();
	}
	/* istanbul ignore next */
	function pfGlobalThisOrFallback() {
		function defd(o) {
			return typeof o !== "undefined" && o;
		}
		try {
			if (typeof globalThis !== "undefined") return globalThis;
			Object.defineProperty(Object.prototype, "globalThis", {
				get: function() {
					delete Object.prototype.globalThis;
					return this.globalThis = this;
				},
				configurable: true
			});
			return globalThis;
		} catch (e) {
			return defd(self) || defd(window) || defd(this) || {};
		}
	}
	module.exports.default = pino;
	module.exports.pino = pino;
}));
//#endregion
//#region node_modules/@walletconnect/logger/dist/index.es.js
var import_blakejs = require_blakejs();
var import_browser = /* @__PURE__ */ __toESM(require_browser());
var b$3 = { level: "info" }, l$1 = "custom_context", i$1 = 1e3 * 1024;
var C$4 = Object.defineProperty, B$2 = (r, e, t) => e in r ? C$4(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, s = (r, e, t) => B$2(r, typeof e != "symbol" ? e + "" : e, t);
var S$4 = class {
	constructor(e) {
		s(this, "nodeValue"), s(this, "sizeInBytes"), s(this, "next"), this.nodeValue = e, this.sizeInBytes = new TextEncoder().encode(this.nodeValue).length, this.next = null;
	}
	get value() {
		return this.nodeValue;
	}
	get size() {
		return this.sizeInBytes;
	}
};
var v$4 = class {
	constructor(e) {
		s(this, "lengthInNodes"), s(this, "sizeInBytes"), s(this, "head"), s(this, "tail"), s(this, "maxSizeInBytes"), this.head = null, this.tail = null, this.lengthInNodes = 0, this.maxSizeInBytes = e, this.sizeInBytes = 0;
	}
	append(e) {
		const t = new S$4(e);
		if (t.size > this.maxSizeInBytes) throw new Error(`[LinkedList] Value too big to insert into list: ${e} with size ${t.size}`);
		for (; this.size + t.size > this.maxSizeInBytes;) this.shift();
		this.head ? (this.tail && (this.tail.next = t), this.tail = t) : (this.head = t, this.tail = t), this.lengthInNodes++, this.sizeInBytes += t.size;
	}
	shift() {
		if (!this.head) return;
		const e = this.head;
		this.head = this.head.next, this.head || (this.tail = null), this.lengthInNodes--, this.sizeInBytes -= e.size;
	}
	toArray() {
		const e = [];
		let t = this.head;
		for (; t !== null;) e.push(t.value), t = t.next;
		return e;
	}
	get length() {
		return this.lengthInNodes;
	}
	get size() {
		return this.sizeInBytes;
	}
	toOrderedArray() {
		return Array.from(this);
	}
	[Symbol.iterator]() {
		let e = this.head;
		return { next: () => {
			if (!e) return {
				done: !0,
				value: null
			};
			const t = e.value;
			return e = e.next, {
				done: !1,
				value: t
			};
		} };
	}
};
var _$2 = Object.defineProperty, x$2 = (r, e, t) => e in r ? _$2(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, a$1 = (r, e, t) => x$2(r, typeof e != "symbol" ? e + "" : e, t);
var L$2 = class {
	constructor(e, t = i$1) {
		a$1(this, "logs"), a$1(this, "level"), a$1(this, "levelValue"), a$1(this, "MAX_LOG_SIZE_IN_BYTES"), this.level = e ?? "error", this.levelValue = import_browser.levels.values[this.level], this.MAX_LOG_SIZE_IN_BYTES = t, this.logs = new v$4(this.MAX_LOG_SIZE_IN_BYTES);
	}
	forwardToConsole(e, t) {
		t === import_browser.levels.values.error ? console.error(e) : t === import_browser.levels.values.warn ? console.warn(e) : t === import_browser.levels.values.debug ? console.debug(e) : t === import_browser.levels.values.trace ? console.trace(e) : console.log(e);
	}
	appendToLogs(e) {
		this.logs.append(safeJsonStringify({
			timestamp: (/* @__PURE__ */ new Date()).toISOString(),
			log: e
		}));
		const t = typeof e == "string" ? JSON.parse(e).level : e.level;
		t >= this.levelValue && this.forwardToConsole(e, t);
	}
	getLogs() {
		return this.logs;
	}
	clearLogs() {
		this.logs = new v$4(this.MAX_LOG_SIZE_IN_BYTES);
	}
	getLogArray() {
		return Array.from(this.logs);
	}
	logsToBlob(e) {
		const t = this.getLogArray();
		return t.push(safeJsonStringify({ extraMetadata: e })), new Blob(t, { type: "application/json" });
	}
};
var z$5 = Object.defineProperty, T$3 = (r, e, t) => e in r ? z$5(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, k$1 = (r, e, t) => T$3(r, typeof e != "symbol" ? e + "" : e, t);
var E$2 = class {
	constructor(e, t = i$1) {
		k$1(this, "baseChunkLogger"), this.baseChunkLogger = new L$2(e, t);
	}
	write(e) {
		this.baseChunkLogger.appendToLogs(e);
	}
	getLogs() {
		return this.baseChunkLogger.getLogs();
	}
	clearLogs() {
		this.baseChunkLogger.clearLogs();
	}
	getLogArray() {
		return this.baseChunkLogger.getLogArray();
	}
	logsToBlob(e) {
		return this.baseChunkLogger.logsToBlob(e);
	}
	downloadLogsBlobInBrowser(e) {
		const t = URL.createObjectURL(this.logsToBlob(e)), o = document.createElement("a");
		o.href = t, o.download = `walletconnect-logs-${(/* @__PURE__ */ new Date()).toISOString()}.txt`, document.body.appendChild(o), o.click(), document.body.removeChild(o), URL.revokeObjectURL(t);
	}
};
var A$3 = Object.defineProperty, $$3 = (r, e, t) => e in r ? A$3(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, N$3 = (r, e, t) => $$3(r, typeof e != "symbol" ? e + "" : e, t);
var j$3 = class {
	constructor(e, t = i$1) {
		N$3(this, "baseChunkLogger"), this.baseChunkLogger = new L$2(e, t);
	}
	write(e) {
		this.baseChunkLogger.appendToLogs(e);
	}
	getLogs() {
		return this.baseChunkLogger.getLogs();
	}
	clearLogs() {
		this.baseChunkLogger.clearLogs();
	}
	getLogArray() {
		return this.baseChunkLogger.getLogArray();
	}
	logsToBlob(e) {
		return this.baseChunkLogger.logsToBlob(e);
	}
};
var P$4 = Object.defineProperty, V$3 = Object.defineProperties, G$4 = Object.getOwnPropertyDescriptors, p$3 = Object.getOwnPropertySymbols, M$4 = Object.prototype.hasOwnProperty, U$4 = Object.prototype.propertyIsEnumerable, f$4 = (r, e, t) => e in r ? P$4(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, g$1 = (r, e) => {
	for (var t in e || (e = {})) M$4.call(e, t) && f$4(r, t, e[t]);
	if (p$3) for (var t of p$3(e)) U$4.call(e, t) && f$4(r, t, e[t]);
	return r;
}, h$1 = (r, e) => V$3(r, G$4(e));
function D$1(r) {
	return h$1(g$1({}, r), { level: r?.level || b$3.level });
}
function y$2(r, e, t = l$1) {
	return r[t] = e, r;
}
function w$2(r, e = l$1) {
	return r[e] || "";
}
function m$2(r, e, t = l$1) {
	const o = w$2(r, t);
	return o.trim() ? `${o}/${e}` : e;
}
function X$3(r, e, t = l$1) {
	const o = m$2(r, e, t);
	return y$2(r.child({ context: o }), o, t);
}
function I$2(r) {
	var e, t;
	const o = new E$2((e = r.opts) == null ? void 0 : e.level, r.maxSizeInBytes);
	return {
		logger: (0, import_browser.default)(h$1(g$1({}, r.opts), {
			level: "trace",
			browser: h$1(g$1({}, (t = r.opts) == null ? void 0 : t.browser), { write: (u) => o.write(u) })
		})),
		chunkLoggerController: o
	};
}
function O$3(r) {
	var e;
	const t = new j$3((e = r.opts) == null ? void 0 : e.level, r.maxSizeInBytes);
	return {
		logger: (0, import_browser.default)(h$1(g$1({}, r.opts), { level: "trace" }), t),
		chunkLoggerController: t
	};
}
function Y$2(r) {
	return typeof r.loggerOverride < "u" && typeof r.loggerOverride != "string" ? {
		logger: r.loggerOverride,
		chunkLoggerController: null
	} : typeof window < "u" ? I$2(r) : O$3(r);
}
//#endregion
//#region node_modules/@walletconnect/utils/dist/index.js
var Ae$2 = ":";
function Je$2(t) {
	const [e, n] = t.split(Ae$2);
	return {
		namespace: e,
		reference: n
	};
}
function Js$1(t, e = []) {
	const n = [];
	return Object.keys(t).forEach((r) => {
		if (e.length && !e.includes(r)) return;
		const o = t[r];
		n.push(...o.accounts);
	}), n;
}
function Ie$1(t, e) {
	return t.includes(":") ? [t] : e.chains || [];
}
var ei$2 = Object.defineProperty, ni$2 = Object.defineProperties, ri$2 = Object.getOwnPropertyDescriptors, ar$1 = Object.getOwnPropertySymbols, oi$2 = Object.prototype.hasOwnProperty, si$2 = Object.prototype.propertyIsEnumerable, en$1 = (t, e, n) => e in t ? ei$2(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : t[e] = n, ur$1 = (t, e) => {
	for (var n in e || (e = {})) oi$2.call(e, n) && en$1(t, n, e[n]);
	if (ar$1) for (var n of ar$1(e)) si$2.call(e, n) && en$1(t, n, e[n]);
	return t;
}, ii$2 = (t, e) => ni$2(t, ri$2(e)), lr$1 = (t, e, n) => en$1(t, typeof e != "symbol" ? e + "" : e, n), et$3 = {
	reactNative: "react-native",
	node: "node",
	browser: "browser",
	unknown: "unknown"
};
function rn$1() {
	return typeof process < "u" && typeof process.versions < "u" && typeof process.versions.node < "u";
}
function At$2() {
	return !(0, import_cjs$1.getDocument)() && !!(0, import_cjs$1.getNavigator)() && navigator.product === "ReactNative";
}
function ai$2() {
	return At$2() && typeof global < "u" && typeof (global == null ? void 0 : global.Platform) < "u" && (global == null ? void 0 : global.Platform.OS) === "android";
}
function ui$2() {
	return At$2() && typeof global < "u" && typeof (global == null ? void 0 : global.Platform) < "u" && (global == null ? void 0 : global.Platform.OS) === "ios";
}
function Wt$3() {
	return !rn$1() && !!(0, import_cjs$1.getNavigator)() && !!(0, import_cjs$1.getDocument)();
}
function Vt$3() {
	return At$2() ? et$3.reactNative : rn$1() ? et$3.node : Wt$3() ? et$3.browser : et$3.unknown;
}
function li$2() {
	var t;
	try {
		return At$2() && typeof global < "u" && typeof (global == null ? void 0 : global.Application) < "u" ? (t = global.Application) == null ? void 0 : t.applicationId : void 0;
	} catch {
		return;
	}
}
function gr$1(t, e) {
	const n = new URLSearchParams(t);
	return Object.entries(e).sort(([r], [o]) => r.localeCompare(o)).forEach(([r, o]) => {
		o != null && n.set(r, String(o));
	}), n.toString();
}
function di$2(t) {
	var e, n;
	const r = br$1();
	try {
		return t != null && t.url && r.url && new URL(t.url).host !== new URL(r.url).host && (console.warn(`The configured WalletConnect 'metadata.url':${t.url} differs from the actual page url:${r.url}. This is probably unintended and can lead to issues.`), t.url = r.url), (e = t?.icons) != null && e.length && t.icons.length > 0 && (t.icons = t.icons.filter((o) => o !== "")), ii$2(ur$1(ur$1({}, r), t), {
			url: t?.url || r.url,
			name: t?.name || r.name,
			description: t?.description || r.description,
			icons: (n = t?.icons) != null && n.length && t.icons.length > 0 ? t.icons : r.icons
		});
	} catch (o) {
		return console.warn("Error populating app metadata", o), t || r;
	}
}
function br$1() {
	return (0, import_cjs$2.getWindowMetadata)() || {
		name: "",
		description: "",
		url: "",
		icons: [""]
	};
}
function yr$1() {
	if (Vt$3() === et$3.reactNative && typeof global < "u" && typeof (global == null ? void 0 : global.Platform) < "u") {
		const { OS: n, Version: r } = global.Platform;
		return [n, r].join("-");
	}
	const t = detect();
	if (t === null) return "unknown";
	const e = t.os ? t.os.replace(" ", "").toLowerCase() : "unknown";
	return t.type === "browser" ? [
		e,
		t.name,
		t.version
	].join("-") : [e, t.version].join("-");
}
function mr$1() {
	var t;
	const e = Vt$3();
	return e === et$3.browser ? [e, ((t = (0, import_cjs$1.getLocation)()) == null ? void 0 : t.host) || "unknown"].join(":") : e;
}
function wr$1(t, e, n) {
	const r = yr$1(), o = mr$1();
	return [
		[t, e].join("-"),
		["js", n].join("-"),
		r,
		o
	].join("/");
}
function pi$2({ protocol: t, version: e, relayUrl: n, sdkVersion: r, auth: o, projectId: s, useOnCloseEvent: i, bundleId: c, packageName: f }) {
	const u = n.split("?"), l = {
		auth: o,
		ua: wr$1(t, e, r),
		projectId: s,
		useOnCloseEvent: i || void 0,
		packageName: f || void 0,
		bundleId: c || void 0
	}, d = gr$1(u[1] || "", l);
	return u[0] + "?" + d;
}
function It$4(t, e) {
	return t.filter((n) => e.includes(n)).length === t.length;
}
function mi$2(t) {
	return Object.fromEntries(t.entries());
}
function wi$2(t) {
	return new Map(Object.entries(t));
}
function Bi$1(t = import_cjs.FIVE_MINUTES, e) {
	const n = (0, import_cjs.toMiliseconds)(t || import_cjs.FIVE_MINUTES);
	let r, o, s, i;
	return {
		resolve: (c) => {
			s && r && (clearTimeout(s), r(c), i = Promise.resolve(c));
		},
		reject: (c) => {
			s && o && (clearTimeout(s), o(c));
		},
		done: () => new Promise((c, f) => {
			if (i) return c(i);
			s = setTimeout(() => {
				const u = new Error(e);
				i = Promise.reject(u), f(u);
			}, n), r = c, o = f;
		})
	};
}
function Ai$2(t, e, n) {
	return new Promise(async (r, o) => {
		const s = setTimeout(() => o(new Error(n)), e);
		try {
			r(await t);
		} catch (i) {
			o(i);
		}
		clearTimeout(s);
	});
}
function on$1(t, e) {
	if (typeof e == "string" && e.startsWith(`${t}:`)) return e;
	if (t.toLowerCase() === "topic") {
		if (typeof e != "string") throw new Error("Value must be \"string\" for expirer target type: topic");
		return `topic:${e}`;
	} else if (t.toLowerCase() === "id") {
		if (typeof e != "number") throw new Error("Value must be \"number\" for expirer target type: id");
		return `id:${e}`;
	}
	throw new Error(`Unknown expirer target type: ${t}`);
}
function Ii$2(t) {
	return on$1("topic", t);
}
function Si$2(t) {
	return on$1("id", t);
}
function Oi$1(t) {
	const [e, n] = t.split(":"), r = {
		id: void 0,
		topic: void 0
	};
	if (e === "topic" && typeof n == "string") r.topic = n;
	else if (e === "id" && Number.isInteger(Number(n))) r.id = Number(n);
	else throw new Error(`Invalid target, expected id:number or topic:string, got ${e}:${n}`);
	return r;
}
function Ni$1(t, e) {
	return (0, import_cjs.fromMiliseconds)((e || Date.now()) + (0, import_cjs.toMiliseconds)(t));
}
function Ui$1(t) {
	return Date.now() >= (0, import_cjs.toMiliseconds)(t);
}
function _i$2(t, e) {
	return `${t}${e ? `:${e}` : ""}`;
}
function ut$2(t = [], e = []) {
	return [...new Set([...t, ...e])];
}
async function Ri$1({ id: t, topic: e, wcDeepLink: n }) {
	var r;
	try {
		if (!n) return;
		const s = (typeof n == "string" ? JSON.parse(n) : n)?.href;
		if (typeof s != "string") return;
		const i = Br$1(s, t, e), c = Vt$3();
		if (c === et$3.browser) {
			if (!((r = (0, import_cjs$1.getDocument)()) != null && r.hasFocus())) {
				console.warn("Document does not have focus, skipping deeplink.");
				return;
			}
			Ar$1(i);
		} else c === et$3.reactNative && typeof (global == null ? void 0 : global.Linking) < "u" && await global.Linking.openURL(i);
	} catch (o) {
		console.error(o);
	}
}
function Br$1(t, e, n) {
	const r = `requestId=${e}&sessionTopic=${n}`;
	t.endsWith("/") && (t = t.slice(0, -1));
	let o = `${t}`;
	if (t.startsWith("https://t.me")) {
		const s = t.includes("?") ? "&startapp=" : "?startapp=";
		o = `${o}${s}${Or$1(r, !0)}`;
	} else o = `${o}/wc?${r}`;
	return o;
}
function Ar$1(t) {
	let e = "_self";
	Sr$1() ? e = "_top" : (Ir$1() || t.startsWith("https://") || t.startsWith("http://")) && (e = "_blank"), window.open(t, e, "noreferrer noopener");
}
async function $i$1(t, e) {
	let n = "";
	try {
		if (Wt$3() && (n = localStorage.getItem(e), n)) return n;
		n = await t.getItem(e);
	} catch (r) {
		console.error(r);
	}
	return n;
}
function Ti$2(t, e) {
	if (!t.includes(e)) return null;
	const n = t.split(/([&,?,=])/);
	return n[n.indexOf(e) + 2];
}
function Ci$2() {
	return typeof crypto < "u" && crypto != null && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/gu, (t) => {
		const e = Math.random() * 16 | 0;
		return (t === "x" ? e : e & 3 | 8).toString(16);
	});
}
function ji$1() {
	return typeof process < "u" && process.env.IS_VITEST === "true";
}
function Ir$1() {
	return typeof window < "u" && (!!window.TelegramWebviewProxy || !!window.Telegram || !!window.TelegramWebviewProxyProto);
}
function Sr$1() {
	try {
		return window.self !== window.top;
	} catch {
		return !1;
	}
}
function Or$1(t, e = !1) {
	const n = Buffer.from(t).toString("base64");
	return e ? n.replace(/[=]/g, "") : n;
}
function cn$1(t) {
	return Buffer.from(t, "base64").toString("utf-8");
}
function Li$1(t) {
	return new Promise((e) => setTimeout(e, t));
}
var ki$2 = class {
	constructor({ limit: e }) {
		lr$1(this, "limit"), lr$1(this, "set"), this.limit = e, this.set = /* @__PURE__ */ new Set();
	}
	add(e) {
		if (!this.set.has(e)) {
			if (this.set.size >= this.limit) {
				const n = this.set.values().next().value;
				n && this.set.delete(n);
			}
			this.set.add(e);
		}
	}
	has(e) {
		return this.set.has(e);
	}
};
var Oe$2 = BigInt(2 ** 32 - 1), Nr$1 = BigInt(32);
function Ur$1(t, e = !1) {
	return e ? {
		h: Number(t & Oe$2),
		l: Number(t >> Nr$1 & Oe$2)
	} : {
		h: Number(t >> Nr$1 & Oe$2) | 0,
		l: Number(t & Oe$2) | 0
	};
}
function _r$1(t, e = !1) {
	const n = t.length;
	let r = new Uint32Array(n), o = new Uint32Array(n);
	for (let s = 0; s < n; s++) {
		const { h: i, l: c } = Ur$1(t[s], e);
		[r[s], o[s]] = [i, c];
	}
	return [r, o];
}
var Rr$1 = (t, e, n) => t >>> n, $r$1 = (t, e, n) => t << 32 - n | e >>> n, St$4 = (t, e, n) => t >>> n | e << 32 - n, Ot$4 = (t, e, n) => t << 32 - n | e >>> n, de$1 = (t, e, n) => t << 64 - n | e >>> n - 32, he$2 = (t, e, n) => t >>> n - 32 | e << 64 - n, Pi$1 = (t, e) => e, Hi$1 = (t, e) => t, Di$1 = (t, e, n) => t << n | e >>> 32 - n, Vi$1 = (t, e, n) => e << n | t >>> 32 - n, Mi$1 = (t, e, n) => e << n - 32 | t >>> 64 - n, Ki$1 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function dt$2(t, e, n, r) {
	const o = (e >>> 0) + (r >>> 0);
	return {
		h: t + n + (o / 2 ** 32 | 0) | 0,
		l: o | 0
	};
}
var fn$1 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), an$1 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, qi$1 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Fi$1 = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, Zi = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), Gi$1 = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, Xt$3 = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
function Ne(t) {
	return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function mt$2(t) {
	if (!Number.isSafeInteger(t) || t < 0) throw new Error("positive integer expected, got " + t);
}
function ht$1(t, ...e) {
	if (!Ne(t)) throw new Error("Uint8Array expected");
	if (e.length > 0 && !e.includes(t.length)) throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function Ue$2(t) {
	if (typeof t != "function" || typeof t.create != "function") throw new Error("Hash should be wrapped by utils.createHasher");
	mt$2(t.outputLen), mt$2(t.blockLen);
}
function Nt$4(t, e = !0) {
	if (t.destroyed) throw new Error("Hash instance has been destroyed");
	if (e && t.finished) throw new Error("Hash#digest() has already been called");
}
function un$1(t, e) {
	ht$1(t);
	const n = e.outputLen;
	if (t.length < n) throw new Error("digestInto() expects output buffer of length at least " + n);
}
function pe$2(t) {
	return new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4));
}
function lt$2(...t) {
	for (let e = 0; e < t.length; e++) t[e].fill(0);
}
function ln$1(t) {
	return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function bt$2(t, e) {
	return t << 32 - e | t >>> e;
}
var Tr$1 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function Cr$1(t) {
	return t << 24 & 4278190080 | t << 8 & 16711680 | t >>> 8 & 65280 | t >>> 24 & 255;
}
var wt$2 = Tr$1 ? (t) => t : (t) => Cr$1(t);
function zi$1(t) {
	for (let e = 0; e < t.length; e++) t[e] = Cr$1(t[e]);
	return t;
}
var Ut$3 = Tr$1 ? (t) => t : zi$1, jr$1 = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Yi$1 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Jt$3(t) {
	if (ht$1(t), jr$1) return t.toHex();
	let e = "";
	for (let n = 0; n < t.length; n++) e += Yi$1[t[n]];
	return e;
}
var vt$2 = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function Lr$1(t) {
	if (t >= vt$2._0 && t <= vt$2._9) return t - vt$2._0;
	if (t >= vt$2.A && t <= vt$2.F) return t - (vt$2.A - 10);
	if (t >= vt$2.a && t <= vt$2.f) return t - (vt$2.a - 10);
}
function _e$2(t) {
	if (typeof t != "string") throw new Error("hex string expected, got " + typeof t);
	if (jr$1) return Uint8Array.fromHex(t);
	const e = t.length, n = e / 2;
	if (e % 2) throw new Error("hex string expected, got unpadded hex of length " + e);
	const r = new Uint8Array(n);
	for (let o = 0, s = 0; o < n; o++, s += 2) {
		const i = Lr$1(t.charCodeAt(s)), c = Lr$1(t.charCodeAt(s + 1));
		if (i === void 0 || c === void 0) {
			const f = t[s] + t[s + 1];
			throw new Error("hex string expected, got non-hex character \"" + f + "\" at index " + s);
		}
		r[o] = i * 16 + c;
	}
	return r;
}
function kr$1(t) {
	if (typeof t != "string") throw new Error("string expected");
	return new Uint8Array(new TextEncoder().encode(t));
}
function pt$2(t) {
	return typeof t == "string" && (t = kr$1(t)), ht$1(t), t;
}
function _t$3(...t) {
	let e = 0;
	for (let r = 0; r < t.length; r++) {
		const o = t[r];
		ht$1(o), e += o.length;
	}
	const n = new Uint8Array(e);
	for (let r = 0, o = 0; r < t.length; r++) {
		const s = t[r];
		n.set(s, o), o += s.length;
	}
	return n;
}
var Re$1 = class {};
function ge$2(t) {
	const e = (r) => t().update(pt$2(r)).digest(), n = t();
	return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function Wi$1(t) {
	const e = (r, o) => t(o).update(pt$2(r)).digest(), n = t({});
	return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = (r) => t(r), e;
}
function Mt$3(t = 32) {
	if (Xt$3 && typeof Xt$3.getRandomValues == "function") return Xt$3.getRandomValues(new Uint8Array(t));
	if (Xt$3 && typeof Xt$3.randomBytes == "function") return Uint8Array.from(Xt$3.randomBytes(t));
	throw new Error("crypto.getRandomValues must be defined");
}
var Xi = BigInt(0), be$2 = BigInt(1), Ji = BigInt(2), Qi = BigInt(7), tc = BigInt(256), ec = BigInt(113), Pr$1 = [], Hr$1 = [], Dr$1 = [];
for (let t = 0, e = be$2, n = 1, r = 0; t < 24; t++) {
	[n, r] = [r, (2 * n + 3 * r) % 5], Pr$1.push(2 * (5 * r + n)), Hr$1.push((t + 1) * (t + 2) / 2 % 64);
	let o = Xi;
	for (let s = 0; s < 7; s++) e = (e << be$2 ^ (e >> Qi) * ec) % tc, e & Ji && (o ^= be$2 << (be$2 << BigInt(s)) - be$2);
	Dr$1.push(o);
}
var Vr$1 = _r$1(Dr$1, !0), nc = Vr$1[0], rc = Vr$1[1], Mr$1 = (t, e, n) => n > 32 ? Mi$1(t, e, n) : Di$1(t, e, n), Kr$1 = (t, e, n) => n > 32 ? Ki$1(t, e, n) : Vi$1(t, e, n);
function oc(t, e = 24) {
	const n = new Uint32Array(10);
	for (let r = 24 - e; r < 24; r++) {
		for (let i = 0; i < 10; i++) n[i] = t[i] ^ t[i + 10] ^ t[i + 20] ^ t[i + 30] ^ t[i + 40];
		for (let i = 0; i < 10; i += 2) {
			const c = (i + 8) % 10, f = (i + 2) % 10, u = n[f], a = n[f + 1], l = Mr$1(u, a, 1) ^ n[c], d = Kr$1(u, a, 1) ^ n[c + 1];
			for (let h = 0; h < 50; h += 10) t[i + h] ^= l, t[i + h + 1] ^= d;
		}
		let o = t[2], s = t[3];
		for (let i = 0; i < 24; i++) {
			const c = Hr$1[i], f = Mr$1(o, s, c), u = Kr$1(o, s, c), a = Pr$1[i];
			o = t[a], s = t[a + 1], t[a] = f, t[a + 1] = u;
		}
		for (let i = 0; i < 50; i += 10) {
			for (let c = 0; c < 10; c++) n[c] = t[i + c];
			for (let c = 0; c < 10; c++) t[i + c] ^= ~n[(c + 2) % 10] & n[(c + 4) % 10];
		}
		t[0] ^= nc[r], t[1] ^= rc[r];
	}
	lt$2(n);
}
var Jn$1 = class Jn$1 extends Re$1 {
	constructor(e, n, r, o = !1, s = 24) {
		if (super(), this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, this.enableXOF = !1, this.blockLen = e, this.suffix = n, this.outputLen = r, this.enableXOF = o, this.rounds = s, mt$2(r), !(0 < e && e < 200)) throw new Error("only keccak-f1600 function is supported");
		this.state = new Uint8Array(200), this.state32 = pe$2(this.state);
	}
	clone() {
		return this._cloneInto();
	}
	keccak() {
		Ut$3(this.state32), oc(this.state32, this.rounds), Ut$3(this.state32), this.posOut = 0, this.pos = 0;
	}
	update(e) {
		Nt$4(this), e = pt$2(e), ht$1(e);
		const { blockLen: n, state: r } = this, o = e.length;
		for (let s = 0; s < o;) {
			const i = Math.min(n - this.pos, o - s);
			for (let c = 0; c < i; c++) r[this.pos++] ^= e[s++];
			this.pos === n && this.keccak();
		}
		return this;
	}
	finish() {
		if (this.finished) return;
		this.finished = !0;
		const { state: e, suffix: n, pos: r, blockLen: o } = this;
		e[r] ^= n, n & 128 && r === o - 1 && this.keccak(), e[o - 1] ^= 128, this.keccak();
	}
	writeInto(e) {
		Nt$4(this, !1), ht$1(e), this.finish();
		const n = this.state, { blockLen: r } = this;
		for (let o = 0, s = e.length; o < s;) {
			this.posOut >= r && this.keccak();
			const i = Math.min(r - this.posOut, s - o);
			e.set(n.subarray(this.posOut, this.posOut + i), o), this.posOut += i, o += i;
		}
		return e;
	}
	xofInto(e) {
		if (!this.enableXOF) throw new Error("XOF is not possible for this instance");
		return this.writeInto(e);
	}
	xof(e) {
		return mt$2(e), this.xofInto(new Uint8Array(e));
	}
	digestInto(e) {
		if (un$1(e, this), this.finished) throw new Error("digest() was already called");
		return this.writeInto(e), this.destroy(), e;
	}
	digest() {
		return this.digestInto(new Uint8Array(this.outputLen));
	}
	destroy() {
		this.destroyed = !0, lt$2(this.state);
	}
	_cloneInto(e) {
		const { blockLen: n, suffix: r, outputLen: o, rounds: s, enableXOF: i } = this;
		return e || (e = new Jn$1(n, r, o, i, s)), e.state32.set(this.state32), e.pos = this.pos, e.posOut = this.posOut, e.finished = this.finished, e.rounds = s, e.suffix = r, e.outputLen = o, e.enableXOF = i, e.destroyed = this.destroyed, e;
	}
};
var sc = (t, e, n) => ge$2(() => new Jn$1(e, t, n)), ic = sc(1, 136, 256 / 8);
function cc(t, e, n, r) {
	if (typeof t.setBigUint64 == "function") return t.setBigUint64(e, n, r);
	const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), f = r ? 4 : 0, u = r ? 0 : 4;
	t.setUint32(e + f, i, r), t.setUint32(e + u, c, r);
}
function fc(t, e, n) {
	return t & e ^ ~t & n;
}
function ac(t, e, n) {
	return t & e ^ t & n ^ e & n;
}
var qr$1 = class extends Re$1 {
	constructor(e, n, r, o) {
		super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(e), this.view = ln$1(this.buffer);
	}
	update(e) {
		Nt$4(this), e = pt$2(e), ht$1(e);
		const { view: n, buffer: r, blockLen: o } = this, s = e.length;
		for (let i = 0; i < s;) {
			const c = Math.min(o - this.pos, s - i);
			if (c === o) {
				const f = ln$1(e);
				for (; o <= s - i; i += o) this.process(f, i);
				continue;
			}
			r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		Nt$4(this), un$1(e, this), this.finished = !0;
		const { buffer: n, view: r, blockLen: o, isLE: s } = this;
		let { pos: i } = this;
		n[i++] = 128, lt$2(this.buffer.subarray(i)), this.padOffset > o - i && (this.process(r, 0), i = 0);
		for (let l = i; l < o; l++) n[l] = 0;
		cc(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
		const c = ln$1(e), f = this.outputLen;
		if (f % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
		const u = f / 4, a = this.get();
		if (u > a.length) throw new Error("_sha2: outputLen bigger than state");
		for (let l = 0; l < u; l++) c.setUint32(4 * l, a[l], s);
	}
	digest() {
		const { buffer: e, outputLen: n } = this;
		this.digestInto(e);
		const r = e.slice(0, n);
		return this.destroy(), r;
	}
	_cloneInto(e) {
		e || (e = new this.constructor()), e.set(...this.get());
		const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
		return e.destroyed = i, e.finished = s, e.length = o, e.pos = c, o % n && e.buffer.set(r), e;
	}
	clone() {
		return this._cloneInto();
	}
};
var Rt$4 = Uint32Array.from([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]), X$2 = Uint32Array.from([
	3418070365,
	3238371032,
	1654270250,
	914150663,
	2438529370,
	812702999,
	355462360,
	4144912697,
	1731405415,
	4290775857,
	2394180231,
	1750603025,
	3675008525,
	1694076839,
	1203062813,
	3204075428
]), J$4 = Uint32Array.from([
	1779033703,
	4089235720,
	3144134277,
	2227873595,
	1013904242,
	4271175723,
	2773480762,
	1595750129,
	1359893119,
	2917565137,
	2600822924,
	725511199,
	528734635,
	4215389547,
	1541459225,
	327033209
]), uc = Uint32Array.from([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]), $t$3 = new Uint32Array(64);
var lc = class extends qr$1 {
	constructor(e = 32) {
		super(64, e, 8, !1), this.A = Rt$4[0] | 0, this.B = Rt$4[1] | 0, this.C = Rt$4[2] | 0, this.D = Rt$4[3] | 0, this.E = Rt$4[4] | 0, this.F = Rt$4[5] | 0, this.G = Rt$4[6] | 0, this.H = Rt$4[7] | 0;
	}
	get() {
		const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: f } = this;
		return [
			e,
			n,
			r,
			o,
			s,
			i,
			c,
			f
		];
	}
	set(e, n, r, o, s, i, c, f) {
		this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = f | 0;
	}
	process(e, n) {
		for (let l = 0; l < 16; l++, n += 4) $t$3[l] = e.getUint32(n, !1);
		for (let l = 16; l < 64; l++) {
			const d = $t$3[l - 15], h = $t$3[l - 2], y = bt$2(d, 7) ^ bt$2(d, 18) ^ d >>> 3;
			$t$3[l] = (bt$2(h, 17) ^ bt$2(h, 19) ^ h >>> 10) + $t$3[l - 7] + y + $t$3[l - 16] | 0;
		}
		let { A: r, B: o, C: s, D: i, E: c, F: f, G: u, H: a } = this;
		for (let l = 0; l < 64; l++) {
			const d = bt$2(c, 6) ^ bt$2(c, 11) ^ bt$2(c, 25), h = a + d + fc(c, f, u) + uc[l] + $t$3[l] | 0, m = (bt$2(r, 2) ^ bt$2(r, 13) ^ bt$2(r, 22)) + ac(r, o, s) | 0;
			a = u, u = f, f = c, c = i + h | 0, i = s, s = o, o = r, r = h + m | 0;
		}
		r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, f = f + this.F | 0, u = u + this.G | 0, a = a + this.H | 0, this.set(r, o, s, i, c, f, u, a);
	}
	roundClean() {
		lt$2($t$3);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), lt$2(this.buffer);
	}
};
var Fr$1 = _r$1([
	"0x428a2f98d728ae22",
	"0x7137449123ef65cd",
	"0xb5c0fbcfec4d3b2f",
	"0xe9b5dba58189dbbc",
	"0x3956c25bf348b538",
	"0x59f111f1b605d019",
	"0x923f82a4af194f9b",
	"0xab1c5ed5da6d8118",
	"0xd807aa98a3030242",
	"0x12835b0145706fbe",
	"0x243185be4ee4b28c",
	"0x550c7dc3d5ffb4e2",
	"0x72be5d74f27b896f",
	"0x80deb1fe3b1696b1",
	"0x9bdc06a725c71235",
	"0xc19bf174cf692694",
	"0xe49b69c19ef14ad2",
	"0xefbe4786384f25e3",
	"0x0fc19dc68b8cd5b5",
	"0x240ca1cc77ac9c65",
	"0x2de92c6f592b0275",
	"0x4a7484aa6ea6e483",
	"0x5cb0a9dcbd41fbd4",
	"0x76f988da831153b5",
	"0x983e5152ee66dfab",
	"0xa831c66d2db43210",
	"0xb00327c898fb213f",
	"0xbf597fc7beef0ee4",
	"0xc6e00bf33da88fc2",
	"0xd5a79147930aa725",
	"0x06ca6351e003826f",
	"0x142929670a0e6e70",
	"0x27b70a8546d22ffc",
	"0x2e1b21385c26c926",
	"0x4d2c6dfc5ac42aed",
	"0x53380d139d95b3df",
	"0x650a73548baf63de",
	"0x766a0abb3c77b2a8",
	"0x81c2c92e47edaee6",
	"0x92722c851482353b",
	"0xa2bfe8a14cf10364",
	"0xa81a664bbc423001",
	"0xc24b8b70d0f89791",
	"0xc76c51a30654be30",
	"0xd192e819d6ef5218",
	"0xd69906245565a910",
	"0xf40e35855771202a",
	"0x106aa07032bbd1b8",
	"0x19a4c116b8d2d0c8",
	"0x1e376c085141ab53",
	"0x2748774cdf8eeb99",
	"0x34b0bcb5e19b48a8",
	"0x391c0cb3c5c95a63",
	"0x4ed8aa4ae3418acb",
	"0x5b9cca4f7763e373",
	"0x682e6ff3d6b2b8a3",
	"0x748f82ee5defb2fc",
	"0x78a5636f43172f60",
	"0x84c87814a1f0ab72",
	"0x8cc702081a6439ec",
	"0x90befffa23631e28",
	"0xa4506cebde82bde9",
	"0xbef9a3f7b2c67915",
	"0xc67178f2e372532b",
	"0xca273eceea26619c",
	"0xd186b8c721c0c207",
	"0xeada7dd6cde0eb1e",
	"0xf57d4f7fee6ed178",
	"0x06f067aa72176fba",
	"0x0a637dc5a2c898a6",
	"0x113f9804bef90dae",
	"0x1b710b35131c471b",
	"0x28db77f523047d84",
	"0x32caab7b40c72493",
	"0x3c9ebe0a15c9bebc",
	"0x431d67c49c100d4c",
	"0x4cc5d4becb3e42b6",
	"0x597f299cfc657e2a",
	"0x5fcb6fab3ad6faec",
	"0x6c44198c4a475817"
].map((t) => BigInt(t))), dc = Fr$1[0], hc = Fr$1[1], Tt$2 = new Uint32Array(80), Ct$2 = new Uint32Array(80);
var dn$1 = class extends qr$1 {
	constructor(e = 64) {
		super(128, e, 16, !1), this.Ah = J$4[0] | 0, this.Al = J$4[1] | 0, this.Bh = J$4[2] | 0, this.Bl = J$4[3] | 0, this.Ch = J$4[4] | 0, this.Cl = J$4[5] | 0, this.Dh = J$4[6] | 0, this.Dl = J$4[7] | 0, this.Eh = J$4[8] | 0, this.El = J$4[9] | 0, this.Fh = J$4[10] | 0, this.Fl = J$4[11] | 0, this.Gh = J$4[12] | 0, this.Gl = J$4[13] | 0, this.Hh = J$4[14] | 0, this.Hl = J$4[15] | 0;
	}
	get() {
		const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: f, Eh: u, El: a, Fh: l, Fl: d, Gh: h, Gl: y, Hh: m, Hl: v } = this;
		return [
			e,
			n,
			r,
			o,
			s,
			i,
			c,
			f,
			u,
			a,
			l,
			d,
			h,
			y,
			m,
			v
		];
	}
	set(e, n, r, o, s, i, c, f, u, a, l, d, h, y, m, v) {
		this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = f | 0, this.Eh = u | 0, this.El = a | 0, this.Fh = l | 0, this.Fl = d | 0, this.Gh = h | 0, this.Gl = y | 0, this.Hh = m | 0, this.Hl = v | 0;
	}
	process(e, n) {
		for (let R = 0; R < 16; R++, n += 4) Tt$2[R] = e.getUint32(n), Ct$2[R] = e.getUint32(n += 4);
		for (let R = 16; R < 80; R++) {
			const Z = Tt$2[R - 15] | 0, H = Ct$2[R - 15] | 0, j = St$4(Z, H, 1) ^ St$4(Z, H, 8) ^ Rr$1(Z, H, 7), L = Ot$4(Z, H, 1) ^ Ot$4(Z, H, 8) ^ $r$1(Z, H, 7), k = Tt$2[R - 2] | 0, O = Ct$2[R - 2] | 0, T = St$4(k, O, 19) ^ de$1(k, O, 61) ^ Rr$1(k, O, 6), _ = qi$1(L, Ot$4(k, O, 19) ^ he$2(k, O, 61) ^ $r$1(k, O, 6), Ct$2[R - 7], Ct$2[R - 16]);
			Tt$2[R] = Fi$1(_, j, T, Tt$2[R - 7], Tt$2[R - 16]) | 0, Ct$2[R] = _ | 0;
		}
		let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: f, Dh: u, Dl: a, Eh: l, El: d, Fh: h, Fl: y, Gh: m, Gl: v, Hh: U, Hl: F } = this;
		for (let R = 0; R < 80; R++) {
			const Z = St$4(l, d, 14) ^ St$4(l, d, 18) ^ de$1(l, d, 41), H = Ot$4(l, d, 14) ^ Ot$4(l, d, 18) ^ he$2(l, d, 41), j = l & h ^ ~l & m, L = d & y ^ ~d & v, k = Zi(F, H, L, hc[R], Ct$2[R]), O = Gi$1(k, U, Z, j, dc[R], Tt$2[R]), T = k | 0, C = St$4(r, o, 28) ^ de$1(r, o, 34) ^ de$1(r, o, 39), _ = Ot$4(r, o, 28) ^ he$2(r, o, 34) ^ he$2(r, o, 39), p = r & s ^ r & c ^ s & c, b = o & i ^ o & f ^ i & f;
			U = m | 0, F = v | 0, m = h | 0, v = y | 0, h = l | 0, y = d | 0, {h: l, l: d} = dt$2(u | 0, a | 0, O | 0, T | 0), u = c | 0, a = f | 0, c = s | 0, f = i | 0, s = r | 0, i = o | 0;
			const g = fn$1(T, _, b);
			r = an$1(g, O, C, p), o = g | 0;
		}
		({h: r, l: o} = dt$2(this.Ah | 0, this.Al | 0, r | 0, o | 0)), {h: s, l: i} = dt$2(this.Bh | 0, this.Bl | 0, s | 0, i | 0), {h: c, l: f} = dt$2(this.Ch | 0, this.Cl | 0, c | 0, f | 0), {h: u, l: a} = dt$2(this.Dh | 0, this.Dl | 0, u | 0, a | 0), {h: l, l: d} = dt$2(this.Eh | 0, this.El | 0, l | 0, d | 0), {h, l: y} = dt$2(this.Fh | 0, this.Fl | 0, h | 0, y | 0), {h: m, l: v} = dt$2(this.Gh | 0, this.Gl | 0, m | 0, v | 0), {h: U, l: F} = dt$2(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, o, s, i, c, f, u, a, l, d, h, y, m, v, U, F);
	}
	roundClean() {
		lt$2(Tt$2, Ct$2);
	}
	destroy() {
		lt$2(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
};
var pc = class extends dn$1 {
	constructor() {
		super(48), this.Ah = X$2[0] | 0, this.Al = X$2[1] | 0, this.Bh = X$2[2] | 0, this.Bl = X$2[3] | 0, this.Ch = X$2[4] | 0, this.Cl = X$2[5] | 0, this.Dh = X$2[6] | 0, this.Dl = X$2[7] | 0, this.Eh = X$2[8] | 0, this.El = X$2[9] | 0, this.Fh = X$2[10] | 0, this.Fl = X$2[11] | 0, this.Gh = X$2[12] | 0, this.Gl = X$2[13] | 0, this.Hh = X$2[14] | 0, this.Hl = X$2[15] | 0;
	}
};
var Q$2 = Uint32Array.from([
	573645204,
	4230739756,
	2673172387,
	3360449730,
	596883563,
	1867755857,
	2520282905,
	1497426621,
	2519219938,
	2827943907,
	3193839141,
	1401305490,
	721525244,
	746961066,
	246885852,
	2177182882
]);
var gc = class extends dn$1 {
	constructor() {
		super(32), this.Ah = Q$2[0] | 0, this.Al = Q$2[1] | 0, this.Bh = Q$2[2] | 0, this.Bl = Q$2[3] | 0, this.Ch = Q$2[4] | 0, this.Cl = Q$2[5] | 0, this.Dh = Q$2[6] | 0, this.Dl = Q$2[7] | 0, this.Eh = Q$2[8] | 0, this.El = Q$2[9] | 0, this.Fh = Q$2[10] | 0, this.Fl = Q$2[11] | 0, this.Gh = Q$2[12] | 0, this.Gl = Q$2[13] | 0, this.Hh = Q$2[14] | 0, this.Hl = Q$2[15] | 0;
	}
};
var $e$2 = ge$2(() => new lc()), bc = ge$2(() => new dn$1()), yc = ge$2(() => new pc()), mc = ge$2(() => new gc()), wc = Uint8Array.from([
	0,
	1,
	2,
	3,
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
	15,
	14,
	10,
	4,
	8,
	9,
	15,
	13,
	6,
	1,
	12,
	0,
	2,
	11,
	7,
	5,
	3,
	11,
	8,
	12,
	0,
	5,
	2,
	15,
	13,
	10,
	14,
	3,
	6,
	7,
	1,
	9,
	4,
	7,
	9,
	3,
	1,
	13,
	12,
	11,
	14,
	2,
	6,
	5,
	10,
	4,
	0,
	15,
	8,
	9,
	0,
	5,
	7,
	2,
	4,
	10,
	15,
	14,
	1,
	11,
	12,
	6,
	8,
	3,
	13,
	2,
	12,
	6,
	10,
	0,
	11,
	8,
	3,
	4,
	13,
	7,
	5,
	15,
	14,
	1,
	9,
	12,
	5,
	1,
	15,
	14,
	13,
	4,
	10,
	0,
	7,
	6,
	3,
	9,
	2,
	8,
	11,
	13,
	11,
	7,
	14,
	12,
	1,
	3,
	9,
	5,
	0,
	15,
	4,
	8,
	6,
	2,
	10,
	6,
	15,
	14,
	9,
	11,
	3,
	0,
	8,
	12,
	2,
	13,
	7,
	1,
	4,
	10,
	5,
	10,
	2,
	8,
	4,
	7,
	6,
	1,
	5,
	15,
	11,
	9,
	14,
	3,
	12,
	13,
	0,
	0,
	1,
	2,
	3,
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
	15,
	14,
	10,
	4,
	8,
	9,
	15,
	13,
	6,
	1,
	12,
	0,
	2,
	11,
	7,
	5,
	3,
	11,
	8,
	12,
	0,
	5,
	2,
	15,
	13,
	10,
	14,
	3,
	6,
	7,
	1,
	9,
	4,
	7,
	9,
	3,
	1,
	13,
	12,
	11,
	14,
	2,
	6,
	5,
	10,
	4,
	0,
	15,
	8,
	9,
	0,
	5,
	7,
	2,
	4,
	10,
	15,
	14,
	1,
	11,
	12,
	6,
	8,
	3,
	13,
	2,
	12,
	6,
	10,
	0,
	11,
	8,
	3,
	4,
	13,
	7,
	5,
	15,
	14,
	1,
	9
]), z$4 = Uint32Array.from([
	4089235720,
	1779033703,
	2227873595,
	3144134277,
	4271175723,
	1013904242,
	1595750129,
	2773480762,
	2917565137,
	1359893119,
	725511199,
	2600822924,
	4215389547,
	528734635,
	327033209,
	1541459225
]), S$3 = new Uint32Array(32);
function jt$3(t, e, n, r, o, s) {
	const i = o[s], c = o[s + 1];
	let f = S$3[2 * t], u = S$3[2 * t + 1], a = S$3[2 * e], l = S$3[2 * e + 1], d = S$3[2 * n], h = S$3[2 * n + 1], y = S$3[2 * r], m = S$3[2 * r + 1], v = fn$1(f, a, i);
	u = an$1(v, u, l, c), f = v | 0, {Dh: m, Dl: y} = {
		Dh: m ^ u,
		Dl: y ^ f
	}, {Dh: m, Dl: y} = {
		Dh: Pi$1(m, y),
		Dl: Hi$1(m)
	}, {h, l: d} = dt$2(h, d, m, y), {Bh: l, Bl: a} = {
		Bh: l ^ h,
		Bl: a ^ d
	}, {Bh: l, Bl: a} = {
		Bh: St$4(l, a, 24),
		Bl: Ot$4(l, a, 24)
	}, S$3[2 * t] = f, S$3[2 * t + 1] = u, S$3[2 * e] = a, S$3[2 * e + 1] = l, S$3[2 * n] = d, S$3[2 * n + 1] = h, S$3[2 * r] = y, S$3[2 * r + 1] = m;
}
function Lt$3(t, e, n, r, o, s) {
	const i = o[s], c = o[s + 1];
	let f = S$3[2 * t], u = S$3[2 * t + 1], a = S$3[2 * e], l = S$3[2 * e + 1], d = S$3[2 * n], h = S$3[2 * n + 1], y = S$3[2 * r], m = S$3[2 * r + 1], v = fn$1(f, a, i);
	u = an$1(v, u, l, c), f = v | 0, {Dh: m, Dl: y} = {
		Dh: m ^ u,
		Dl: y ^ f
	}, {Dh: m, Dl: y} = {
		Dh: St$4(m, y, 16),
		Dl: Ot$4(m, y, 16)
	}, {h, l: d} = dt$2(h, d, m, y), {Bh: l, Bl: a} = {
		Bh: l ^ h,
		Bl: a ^ d
	}, {Bh: l, Bl: a} = {
		Bh: de$1(l, a, 63),
		Bl: he$2(l, a, 63)
	}, S$3[2 * t] = f, S$3[2 * t + 1] = u, S$3[2 * e] = a, S$3[2 * e + 1] = l, S$3[2 * n] = d, S$3[2 * n + 1] = h, S$3[2 * r] = y, S$3[2 * r + 1] = m;
}
function vc(t, e = {}, n, r, o) {
	if (mt$2(n), t < 0 || t > n) throw new Error("outputLen bigger than keyLen");
	const { key: s, salt: i, personalization: c } = e;
	if (s !== void 0 && (s.length < 1 || s.length > n)) throw new Error("key length must be undefined or 1.." + n);
	if (i !== void 0 && i.length !== r) throw new Error("salt must be undefined or " + r);
	if (c !== void 0 && c.length !== o) throw new Error("personalization must be undefined or " + o);
}
var xc = class extends Re$1 {
	constructor(e, n) {
		super(), this.finished = !1, this.destroyed = !1, this.length = 0, this.pos = 0, mt$2(e), mt$2(n), this.blockLen = e, this.outputLen = n, this.buffer = new Uint8Array(e), this.buffer32 = pe$2(this.buffer);
	}
	update(e) {
		Nt$4(this), e = pt$2(e), ht$1(e);
		const { blockLen: n, buffer: r, buffer32: o } = this, s = e.length, i = e.byteOffset, c = e.buffer;
		for (let f = 0; f < s;) {
			this.pos === n && (Ut$3(o), this.compress(o, 0, !1), Ut$3(o), this.pos = 0);
			const u = Math.min(n - this.pos, s - f), a = i + f;
			if (u === n && !(a % 4) && f + u < s) {
				const l = new Uint32Array(c, a, Math.floor((s - f) / 4));
				Ut$3(l);
				for (let d = 0; f + n < s; d += o.length, f += n) this.length += n, this.compress(l, d, !1);
				Ut$3(l);
				continue;
			}
			r.set(e.subarray(f, f + u), this.pos), this.pos += u, this.length += u, f += u;
		}
		return this;
	}
	digestInto(e) {
		Nt$4(this), un$1(e, this);
		const { pos: n, buffer32: r } = this;
		this.finished = !0, lt$2(this.buffer.subarray(n)), Ut$3(r), this.compress(r, 0, !0), Ut$3(r);
		const o = pe$2(e);
		this.get().forEach((s, i) => o[i] = wt$2(s));
	}
	digest() {
		const { buffer: e, outputLen: n } = this;
		this.digestInto(e);
		const r = e.slice(0, n);
		return this.destroy(), r;
	}
	_cloneInto(e) {
		const { buffer: n, length: r, finished: o, destroyed: s, outputLen: i, pos: c } = this;
		return e || (e = new this.constructor({ dkLen: i })), e.set(...this.get()), e.buffer.set(n), e.destroyed = s, e.finished = o, e.length = r, e.pos = c, e.outputLen = i, e;
	}
	clone() {
		return this._cloneInto();
	}
};
var Ec = class extends xc {
	constructor(e = {}) {
		const n = e.dkLen === void 0 ? 64 : e.dkLen;
		super(128, n), this.v0l = z$4[0] | 0, this.v0h = z$4[1] | 0, this.v1l = z$4[2] | 0, this.v1h = z$4[3] | 0, this.v2l = z$4[4] | 0, this.v2h = z$4[5] | 0, this.v3l = z$4[6] | 0, this.v3h = z$4[7] | 0, this.v4l = z$4[8] | 0, this.v4h = z$4[9] | 0, this.v5l = z$4[10] | 0, this.v5h = z$4[11] | 0, this.v6l = z$4[12] | 0, this.v6h = z$4[13] | 0, this.v7l = z$4[14] | 0, this.v7h = z$4[15] | 0, vc(n, e, 64, 16, 16);
		let { key: r, personalization: o, salt: s } = e, i = 0;
		if (r !== void 0 && (r = pt$2(r), i = r.length), this.v0l ^= this.outputLen | i << 8 | 16842752, s !== void 0) {
			s = pt$2(s);
			const c = pe$2(s);
			this.v4l ^= wt$2(c[0]), this.v4h ^= wt$2(c[1]), this.v5l ^= wt$2(c[2]), this.v5h ^= wt$2(c[3]);
		}
		if (o !== void 0) {
			o = pt$2(o);
			const c = pe$2(o);
			this.v6l ^= wt$2(c[0]), this.v6h ^= wt$2(c[1]), this.v7l ^= wt$2(c[2]), this.v7h ^= wt$2(c[3]);
		}
		if (r !== void 0) {
			const c = new Uint8Array(this.blockLen);
			c.set(r), this.update(c);
		}
	}
	get() {
		let { v0l: e, v0h: n, v1l: r, v1h: o, v2l: s, v2h: i, v3l: c, v3h: f, v4l: u, v4h: a, v5l: l, v5h: d, v6l: h, v6h: y, v7l: m, v7h: v } = this;
		return [
			e,
			n,
			r,
			o,
			s,
			i,
			c,
			f,
			u,
			a,
			l,
			d,
			h,
			y,
			m,
			v
		];
	}
	set(e, n, r, o, s, i, c, f, u, a, l, d, h, y, m, v) {
		this.v0l = e | 0, this.v0h = n | 0, this.v1l = r | 0, this.v1h = o | 0, this.v2l = s | 0, this.v2h = i | 0, this.v3l = c | 0, this.v3h = f | 0, this.v4l = u | 0, this.v4h = a | 0, this.v5l = l | 0, this.v5h = d | 0, this.v6l = h | 0, this.v6h = y | 0, this.v7l = m | 0, this.v7h = v | 0;
	}
	compress(e, n, r) {
		this.get().forEach((f, u) => S$3[u] = f), S$3.set(z$4, 16);
		let { h: o, l: s } = Ur$1(BigInt(this.length));
		S$3[24] = z$4[8] ^ s, S$3[25] = z$4[9] ^ o, r && (S$3[28] = ~S$3[28], S$3[29] = ~S$3[29]);
		let i = 0;
		const c = wc;
		for (let f = 0; f < 12; f++) jt$3(0, 4, 8, 12, e, n + 2 * c[i++]), Lt$3(0, 4, 8, 12, e, n + 2 * c[i++]), jt$3(1, 5, 9, 13, e, n + 2 * c[i++]), Lt$3(1, 5, 9, 13, e, n + 2 * c[i++]), jt$3(2, 6, 10, 14, e, n + 2 * c[i++]), Lt$3(2, 6, 10, 14, e, n + 2 * c[i++]), jt$3(3, 7, 11, 15, e, n + 2 * c[i++]), Lt$3(3, 7, 11, 15, e, n + 2 * c[i++]), jt$3(0, 5, 10, 15, e, n + 2 * c[i++]), Lt$3(0, 5, 10, 15, e, n + 2 * c[i++]), jt$3(1, 6, 11, 12, e, n + 2 * c[i++]), Lt$3(1, 6, 11, 12, e, n + 2 * c[i++]), jt$3(2, 7, 8, 13, e, n + 2 * c[i++]), Lt$3(2, 7, 8, 13, e, n + 2 * c[i++]), jt$3(3, 4, 9, 14, e, n + 2 * c[i++]), Lt$3(3, 4, 9, 14, e, n + 2 * c[i++]);
		this.v0l ^= S$3[0] ^ S$3[16], this.v0h ^= S$3[1] ^ S$3[17], this.v1l ^= S$3[2] ^ S$3[18], this.v1h ^= S$3[3] ^ S$3[19], this.v2l ^= S$3[4] ^ S$3[20], this.v2h ^= S$3[5] ^ S$3[21], this.v3l ^= S$3[6] ^ S$3[22], this.v3h ^= S$3[7] ^ S$3[23], this.v4l ^= S$3[8] ^ S$3[24], this.v4h ^= S$3[9] ^ S$3[25], this.v5l ^= S$3[10] ^ S$3[26], this.v5h ^= S$3[11] ^ S$3[27], this.v6l ^= S$3[12] ^ S$3[28], this.v6h ^= S$3[13] ^ S$3[29], this.v7l ^= S$3[14] ^ S$3[30], this.v7h ^= S$3[15] ^ S$3[31], lt$2(S$3);
	}
	destroy() {
		this.destroyed = !0, lt$2(this.buffer32), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
};
var Bc = Wi$1((t) => new Ec(t)), Ac = "https://rpc.walletconnect.org/v1";
function hn$1(t) {
	const e = `Ethereum Signed Message:
${t.length}`, n = new TextEncoder().encode(e + t);
	return "0x" + Buffer.from(ic(n)).toString("hex");
}
async function Zr$1(t, e, n, r, o, s) {
	switch (n.t) {
		case "eip191": return await Gr$1(t, e, n.s);
		case "eip1271": return await zr$1(t, e, n.s, r, o, s);
		default: throw new Error(`verifySignature failed: Attempted to verify CacaoSignature with unknown type: ${n.t}`);
	}
}
function Gr$1(t, e, n) {
	const r = fromHex(n);
	return recoverAddress({
		payload: hn$1(e),
		signature: r
	}).toLowerCase() === t.toLowerCase();
}
async function zr$1(t, e, n, r, o, s) {
	const i = Je$2(r);
	if (!i.namespace || !i.reference) throw new Error(`isValidEip1271Signature failed: chainId must be in CAIP-2 format, received: ${r}`);
	try {
		const c = "0x1626ba7e", f = "0000000000000000000000000000000000000000000000000000000000000040", u = n.substring(2), a = (u.length / 2).toString(16).padStart(64, "0"), d = c + (e.startsWith("0x") ? e : hn$1(e)).substring(2) + f + a + u, { result: y } = await (await fetch(`${s || Ac}/?chainId=${r}&projectId=${o}`, {
			headers: { "Content-Type": "application/json" },
			method: "POST",
			body: JSON.stringify({
				id: Ic(),
				jsonrpc: "2.0",
				method: "eth_call",
				params: [{
					to: t,
					data: d
				}, "latest"]
			})
		})).json();
		return y ? y.slice(0, 10).toLowerCase() === c.toLowerCase() : !1;
	} catch (c) {
		return console.error("isValidEip1271Signature: ", c), !1;
	}
}
function Ic() {
	return Date.now() + Math.floor(Math.random() * 1e3);
}
function Sc(t) {
	const e = atob(t), n = new Uint8Array(e.length);
	for (let i = 0; i < e.length; i++) n[i] = e.charCodeAt(i);
	const r = n[0];
	if (r === 0) throw new Error("No signatures found");
	const o = 1 + r * 64;
	if (n.length < o) throw new Error("Transaction data too short for claimed signature count");
	if (n.length < 100) throw new Error("Transaction too short");
	const s = Buffer.from(t, "base64").slice(1, 65);
	return esm_default.encode(s);
}
function Oc(t) {
	const e = new Uint8Array(Buffer.from(t, "base64")), n = Array.from("TransactionData::").map((s) => s.charCodeAt(0)), r = new Uint8Array(n.length + e.length);
	r.set(n), r.set(e, n.length);
	const o = Bc(r, { dkLen: 32 });
	return esm_default.encode(o);
}
function Nc(t) {
	const e = new Uint8Array($e$2(Yr$1(t)));
	return esm_default.encode(e);
}
function Yr$1(t) {
	if (t instanceof Uint8Array) return t;
	if (Array.isArray(t)) return new Uint8Array(t);
	if (typeof t == "object" && t != null && t.data) return new Uint8Array(Object.values(t.data));
	if (typeof t == "object" && t) return new Uint8Array(Object.values(t));
	throw new Error("getNearUint8ArrayFromBytes: Unexpected result type from bytes array");
}
function Uc(t) {
	const n = decode(Buffer.from(t, "base64")).txn;
	if (!n) throw new Error("Invalid signed transaction: missing 'txn' field");
	const r = encode$1(n), o = Buffer.from("TX"), i = mc(Buffer.concat([o, Buffer.from(r)]));
	return base32.encode(i).replace(/=+$/, "");
}
function pn$1(t) {
	const e = [];
	let n = BigInt(t);
	for (; n >= BigInt(128);) e.push(Number(n & BigInt(127) | BigInt(128))), n >>= BigInt(7);
	return e.push(Number(n)), Buffer.from(e);
}
function _c(t) {
	const e = Buffer.from(t.signed.bodyBytes, "base64"), n = Buffer.from(t.signed.authInfoBytes, "base64"), r = Buffer.from(t.signature.signature, "base64"), o = [];
	o.push(Buffer.from([10])), o.push(pn$1(e.length)), o.push(e), o.push(Buffer.from([18])), o.push(pn$1(n.length)), o.push(n), o.push(Buffer.from([26])), o.push(pn$1(r.length)), o.push(r);
	const i = $e$2(Buffer.concat(o));
	return Buffer.from(i).toString("hex").toUpperCase();
}
function Rc(t) {
	var e, n;
	const r = [];
	try {
		if (typeof t == "string") return r.push(t), r;
		if (typeof t != "object") return r;
		t != null && t.id && r.push(t.id);
		const o = (n = (e = t?.capabilities) == null ? void 0 : e.caip345) == null ? void 0 : n.transactionHashes;
		o && r.push(...o);
	} catch (o) {
		console.warn("getWalletSendCallsHashes failed: ", o);
	}
	return r;
}
var $c = Object.defineProperty, Tc = Object.defineProperties, Cc = Object.getOwnPropertyDescriptors, Wr$1 = Object.getOwnPropertySymbols, jc = Object.prototype.hasOwnProperty, Lc = Object.prototype.propertyIsEnumerable, Xr$1 = (t, e, n) => e in t ? $c(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : t[e] = n, gn$1 = (t, e) => {
	for (var n in e || (e = {})) jc.call(e, n) && Xr$1(t, n, e[n]);
	if (Wr$1) for (var n of Wr$1(e)) Lc.call(e, n) && Xr$1(t, n, e[n]);
	return t;
}, Jr$1 = (t, e) => Tc(t, Cc(e));
var kc = "did:pkh:", Te$1 = (t) => t?.split(":"), Qr$1 = (t) => {
	const e = t && Te$1(t);
	if (e) return t.includes(kc) ? e[3] : e[1];
}, to$1 = (t) => {
	const e = t && Te$1(t);
	if (e) return e[2] + ":" + e[3];
}, bn$1 = (t) => {
	const e = t && Te$1(t);
	if (e) return e.pop();
};
async function Pc(t) {
	const { cacao: e, projectId: n } = t, { s: r, p: o } = e, s = eo$1(o, o.iss);
	return await Zr$1(bn$1(o.iss), s, r, to$1(o.iss), n);
}
var eo$1 = (t, e) => {
	const n = `${t.domain} wants you to sign in with your Ethereum account:`, r = bn$1(e);
	if (!t.aud && !t.uri) throw new Error("Either `aud` or `uri` is required to construct the message");
	let o = t.statement || void 0;
	const s = `URI: ${t.aud || t.uri}`, i = `Version: ${t.version}`, c = `Chain ID: ${Qr$1(e)}`, f = `Nonce: ${t.nonce}`, u = `Issued At: ${t.iat}`, a = t.exp ? `Expiration Time: ${t.exp}` : void 0, l = t.nbf ? `Not Before: ${t.nbf}` : void 0, d = t.requestId ? `Request ID: ${t.requestId}` : void 0, h = t.resources ? `Resources:${t.resources.map((m) => `
- ${m}`).join("")}` : void 0, y = je(t.resources);
	if (y) {
		const m = kt$3(y);
		o = wn$1(o, m);
	}
	return [
		n,
		r,
		"",
		o,
		"",
		s,
		i,
		c,
		f,
		u,
		a,
		l,
		d,
		h
	].filter((m) => m != null).join(`
`);
};
function so$1(t) {
	return Buffer.from(JSON.stringify(t)).toString("base64");
}
function io$1(t) {
	return JSON.parse(Buffer.from(t, "base64").toString("utf-8"));
}
function yt$2(t) {
	if (!t) throw new Error("No recap provided, value is undefined");
	if (!t.att) throw new Error("No `att` property found");
	const e = Object.keys(t.att);
	if (!(e != null && e.length)) throw new Error("No resources found in `att` property");
	e.forEach((n) => {
		const r = t.att[n];
		if (Array.isArray(r)) throw new Error(`Resource must be an object: ${n}`);
		if (typeof r != "object") throw new Error(`Resource must be an object: ${n}`);
		if (!Object.keys(r).length) throw new Error(`Resource object is empty: ${n}`);
		Object.keys(r).forEach((o) => {
			const s = r[o];
			if (!Array.isArray(s)) throw new Error(`Ability limits ${o} must be an array of objects, found: ${s}`);
			if (!s.length) throw new Error(`Value of ${o} is empty array, must be an array with objects`);
			s.forEach((i) => {
				if (typeof i != "object") throw new Error(`Ability limits (${o}) must be an array of objects, found: ${i}`);
			});
		});
	});
}
function co$1(t, e, n, r = {}) {
	return n?.sort((o, s) => o.localeCompare(s)), { att: { [t]: yn$1(e, n, r) } };
}
function yn$1(t, e, n = {}) {
	e = e?.sort((o, s) => o.localeCompare(s));
	const r = e.map((o) => ({ [`${t}/${o}`]: [n] }));
	return Object.assign({}, ...r);
}
function Ce$1(t) {
	return yt$2(t), `urn:recap:${so$1(t).replace(/=/g, "")}`;
}
function kt$3(t) {
	const e = io$1(t.replace("urn:recap:", ""));
	return yt$2(e), e;
}
function Kc(t, e, n) {
	return Ce$1(co$1(t, e, n));
}
function mn$1(t) {
	return t && t.includes("urn:recap:");
}
function qc(t, e) {
	return Ce$1(ao$1(kt$3(t), kt$3(e)));
}
function ao$1(t, e) {
	yt$2(t), yt$2(e);
	const n = Object.keys(t.att).concat(Object.keys(e.att)).sort((o, s) => o.localeCompare(s)), r = { att: {} };
	return n.forEach((o) => {
		var s, i;
		Object.keys(((s = t.att) == null ? void 0 : s[o]) || {}).concat(Object.keys(((i = e.att) == null ? void 0 : i[o]) || {})).sort((c, f) => c.localeCompare(f)).forEach((c) => {
			var f, u;
			r.att[o] = Jr$1(gn$1({}, r.att[o]), { [c]: ((f = t.att[o]) == null ? void 0 : f[c]) || ((u = e.att[o]) == null ? void 0 : u[c]) });
		});
	}), r;
}
function wn$1(t = "", e) {
	yt$2(e);
	const n = "I further authorize the stated URI to perform the following actions on my behalf: ";
	if (t.includes(n)) return t;
	const r = [];
	let o = 0;
	Object.keys(e.att).forEach((c) => {
		const f = Object.keys(e.att[c]).map((l) => ({
			ability: l.split("/")[0],
			action: l.split("/")[1]
		}));
		f.sort((l, d) => l.action.localeCompare(d.action));
		const u = {};
		f.forEach((l) => {
			u[l.ability] || (u[l.ability] = []), u[l.ability].push(l.action);
		});
		const a = Object.keys(u).map((l) => (o++, `(${o}) '${l}': '${u[l].join("', '")}' for '${c}'.`));
		r.push(a.join(", ").replace(".,", "."));
	});
	const i = `${n}${r.join(" ")}`;
	return `${t ? t + " " : ""}${i}`;
}
function Fc(t) {
	var e;
	const n = kt$3(t);
	yt$2(n);
	const r = (e = n.att) == null ? void 0 : e.eip155;
	return r ? Object.keys(r).map((o) => o.split("/")[1]) : [];
}
function Zc(t) {
	const e = kt$3(t);
	yt$2(e);
	const n = [];
	return Object.values(e.att).forEach((r) => {
		Object.values(r).forEach((o) => {
			var s;
			(s = o?.[0]) != null && s.chains && n.push(o[0].chains);
		});
	}), [...new Set(n.flat())];
}
function je(t) {
	if (!t) return;
	const e = t?.[t.length - 1];
	return mn$1(e) ? e : void 0;
}
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */ function lo$1(t) {
	return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function vn(t) {
	if (typeof t != "boolean") throw new Error(`boolean expected, not ${t}`);
}
function xn$1(t) {
	if (!Number.isSafeInteger(t) || t < 0) throw new Error("positive integer expected, got " + t);
}
function ot$1(t, ...e) {
	if (!lo$1(t)) throw new Error("Uint8Array expected");
	if (e.length > 0 && !e.includes(t.length)) throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function ho$1(t, e = !0) {
	if (t.destroyed) throw new Error("Hash instance has been destroyed");
	if (e && t.finished) throw new Error("Hash#digest() has already been called");
}
function Gc(t, e) {
	ot$1(t);
	const n = e.outputLen;
	if (t.length < n) throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Pt$3(t) {
	return new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4));
}
function Qt$3(...t) {
	for (let e = 0; e < t.length; e++) t[e].fill(0);
}
function zc(t) {
	return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
var Yc = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function Wc(t) {
	if (typeof t != "string") throw new Error("string expected");
	return new Uint8Array(new TextEncoder().encode(t));
}
function En$1(t) {
	if (typeof t == "string") t = Wc(t);
	else if (lo$1(t)) t = Bn$1(t);
	else throw new Error("Uint8Array expected, got " + typeof t);
	return t;
}
function Xc(t, e) {
	if (e == null || typeof e != "object") throw new Error("options must be defined");
	return Object.assign(t, e);
}
function Jc(t, e) {
	if (t.length !== e.length) return !1;
	let n = 0;
	for (let r = 0; r < t.length; r++) n |= t[r] ^ e[r];
	return n === 0;
}
var Qc = (t, e) => {
	function n(r, ...o) {
		if (ot$1(r), !Yc) throw new Error("Non little-endian hardware is not yet supported");
		if (t.nonceLength !== void 0) {
			const a = o[0];
			if (!a) throw new Error("nonce / iv required");
			t.varSizeNonce ? ot$1(a) : ot$1(a, t.nonceLength);
		}
		const s = t.tagLength;
		s && o[1] !== void 0 && ot$1(o[1]);
		const i = e(r, ...o), c = (a, l) => {
			if (l !== void 0) {
				if (a !== 2) throw new Error("cipher output not supported");
				ot$1(l);
			}
		};
		let f = !1;
		return {
			encrypt(a, l) {
				if (f) throw new Error("cannot encrypt() twice with same key + nonce");
				return f = !0, ot$1(a), c(i.encrypt.length, l), i.encrypt(a, l);
			},
			decrypt(a, l) {
				if (ot$1(a), s && a.length < s) throw new Error("invalid ciphertext length: smaller than tagLength=" + s);
				return c(i.decrypt.length, l), i.decrypt(a, l);
			}
		};
	}
	return Object.assign(n, t), n;
};
function po$1(t, e, n = !0) {
	if (e === void 0) return new Uint8Array(t);
	if (e.length !== t) throw new Error("invalid output length, expected " + t + ", got: " + e.length);
	if (n && !ef(e)) throw new Error("invalid output, must be aligned");
	return e;
}
function go$1(t, e, n, r) {
	if (typeof t.setBigUint64 == "function") return t.setBigUint64(e, n, r);
	const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), f = r ? 4 : 0, u = r ? 0 : 4;
	t.setUint32(e + f, i, r), t.setUint32(e + u, c, r);
}
function tf(t, e, n) {
	vn(n);
	const r = new Uint8Array(16), o = zc(r);
	return go$1(o, 0, BigInt(e), n), go$1(o, 8, BigInt(t), n), r;
}
function ef(t) {
	return t.byteOffset % 4 === 0;
}
function Bn$1(t) {
	return Uint8Array.from(t);
}
var bo$1 = (t) => Uint8Array.from(t.split("").map((e) => e.charCodeAt(0))), nf = bo$1("expand 16-byte k"), rf = bo$1("expand 32-byte k"), of = Pt$3(nf), sf = Pt$3(rf);
function K$2(t, e) {
	return t << e | t >>> 32 - e;
}
function An$1(t) {
	return t.byteOffset % 4 === 0;
}
var Le$2 = 64, cf = 16, yo$1 = 2 ** 32 - 1, mo$1 = new Uint32Array();
function ff(t, e, n, r, o, s, i, c) {
	const f = o.length, u = new Uint8Array(Le$2), a = Pt$3(u), l = An$1(o) && An$1(s), d = l ? Pt$3(o) : mo$1, h = l ? Pt$3(s) : mo$1;
	for (let y = 0; y < f; i++) {
		if (t(e, n, r, a, i, c), i >= yo$1) throw new Error("arx: counter overflow");
		const m = Math.min(Le$2, f - y);
		if (l && m === Le$2) {
			const v = y / 4;
			if (y % 4 !== 0) throw new Error("arx: invalid block position");
			for (let U = 0, F; U < cf; U++) F = v + U, h[F] = d[F] ^ a[U];
			y += Le$2;
			continue;
		}
		for (let v = 0, U; v < m; v++) U = y + v, s[U] = o[U] ^ u[v];
		y += m;
	}
}
function af(t, e) {
	const { allowShortKeys: n, extendNonceFn: r, counterLength: o, counterRight: s, rounds: i } = Xc({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, e);
	if (typeof t != "function") throw new Error("core must be a function");
	return xn$1(o), xn$1(i), vn(s), vn(n), (c, f, u, a, l = 0) => {
		ot$1(c), ot$1(f), ot$1(u);
		const d = u.length;
		if (a === void 0 && (a = new Uint8Array(d)), ot$1(a), xn$1(l), l < 0 || l >= yo$1) throw new Error("arx: counter overflow");
		if (a.length < d) throw new Error(`arx: output (${a.length}) is shorter than data (${d})`);
		const h = [];
		let y = c.length, m, v;
		if (y === 32) h.push(m = Bn$1(c)), v = sf;
		else if (y === 16 && n) m = new Uint8Array(32), m.set(c), m.set(c, 16), v = of, h.push(m);
		else throw new Error(`arx: invalid 32-byte key, got length=${y}`);
		An$1(f) || h.push(f = Bn$1(f));
		const U = Pt$3(m);
		if (r) {
			if (f.length !== 24) throw new Error("arx: extended nonce must be 24 bytes");
			r(v, U, Pt$3(f.subarray(0, 16)), U), f = f.subarray(16);
		}
		const F = 16 - o;
		if (F !== f.length) throw new Error(`arx: nonce must be ${F} or 16 bytes`);
		if (F !== 12) {
			const Z = new Uint8Array(12);
			Z.set(f, s ? 0 : 12 - f.length), f = Z, h.push(f);
		}
		const R = Pt$3(f);
		return ff(t, v, U, R, u, a, l, i), Qt$3(...h), a;
	};
}
var W$4 = (t, e) => t[e++] & 255 | (t[e++] & 255) << 8;
var uf = class {
	constructor(e) {
		this.blockLen = 16, this.outputLen = 16, this.buffer = new Uint8Array(16), this.r = new Uint16Array(10), this.h = new Uint16Array(10), this.pad = new Uint16Array(8), this.pos = 0, this.finished = !1, e = En$1(e), ot$1(e, 32);
		const n = W$4(e, 0), r = W$4(e, 2), o = W$4(e, 4), s = W$4(e, 6), i = W$4(e, 8), c = W$4(e, 10), f = W$4(e, 12), u = W$4(e, 14);
		this.r[0] = n & 8191, this.r[1] = (n >>> 13 | r << 3) & 8191, this.r[2] = (r >>> 10 | o << 6) & 7939, this.r[3] = (o >>> 7 | s << 9) & 8191, this.r[4] = (s >>> 4 | i << 12) & 255, this.r[5] = i >>> 1 & 8190, this.r[6] = (i >>> 14 | c << 2) & 8191, this.r[7] = (c >>> 11 | f << 5) & 8065, this.r[8] = (f >>> 8 | u << 8) & 8191, this.r[9] = u >>> 5 & 127;
		for (let a = 0; a < 8; a++) this.pad[a] = W$4(e, 16 + 2 * a);
	}
	process(e, n, r = !1) {
		const o = r ? 0 : 2048, { h: s, r: i } = this, c = i[0], f = i[1], u = i[2], a = i[3], l = i[4], d = i[5], h = i[6], y = i[7], m = i[8], v = i[9], U = W$4(e, n + 0), F = W$4(e, n + 2), R = W$4(e, n + 4), Z = W$4(e, n + 6), H = W$4(e, n + 8), j = W$4(e, n + 10), L = W$4(e, n + 12), k = W$4(e, n + 14);
		let O = s[0] + (U & 8191), T = s[1] + ((U >>> 13 | F << 3) & 8191), C = s[2] + ((F >>> 10 | R << 6) & 8191), _ = s[3] + ((R >>> 7 | Z << 9) & 8191), p = s[4] + ((Z >>> 4 | H << 12) & 8191), b = s[5] + (H >>> 1 & 8191), g = s[6] + ((H >>> 14 | j << 2) & 8191), x = s[7] + ((j >>> 11 | L << 5) & 8191), E = s[8] + ((L >>> 8 | k << 8) & 8191), A = s[9] + (k >>> 5 | o), w = 0, B = w + O * c + T * (5 * v) + C * (5 * m) + _ * (5 * y) + p * (5 * h);
		w = B >>> 13, B &= 8191, B += b * (5 * d) + g * (5 * l) + x * (5 * a) + E * (5 * u) + A * (5 * f), w += B >>> 13, B &= 8191;
		let I = w + O * f + T * c + C * (5 * v) + _ * (5 * m) + p * (5 * y);
		w = I >>> 13, I &= 8191, I += b * (5 * h) + g * (5 * d) + x * (5 * l) + E * (5 * a) + A * (5 * u), w += I >>> 13, I &= 8191;
		let N = w + O * u + T * f + C * c + _ * (5 * v) + p * (5 * m);
		w = N >>> 13, N &= 8191, N += b * (5 * y) + g * (5 * h) + x * (5 * d) + E * (5 * l) + A * (5 * a), w += N >>> 13, N &= 8191;
		let D = w + O * a + T * u + C * f + _ * c + p * (5 * v);
		w = D >>> 13, D &= 8191, D += b * (5 * m) + g * (5 * y) + x * (5 * h) + E * (5 * d) + A * (5 * l), w += D >>> 13, D &= 8191;
		let P = w + O * l + T * a + C * u + _ * f + p * c;
		w = P >>> 13, P &= 8191, P += b * (5 * v) + g * (5 * m) + x * (5 * y) + E * (5 * h) + A * (5 * d), w += P >>> 13, P &= 8191;
		let $ = w + O * d + T * l + C * a + _ * u + p * f;
		w = $ >>> 13, $ &= 8191, $ += b * c + g * (5 * v) + x * (5 * m) + E * (5 * y) + A * (5 * h), w += $ >>> 13, $ &= 8191;
		let V = w + O * h + T * d + C * l + _ * a + p * u;
		w = V >>> 13, V &= 8191, V += b * f + g * c + x * (5 * v) + E * (5 * m) + A * (5 * y), w += V >>> 13, V &= 8191;
		let q = w + O * y + T * h + C * d + _ * l + p * a;
		w = q >>> 13, q &= 8191, q += b * u + g * f + x * c + E * (5 * v) + A * (5 * m), w += q >>> 13, q &= 8191;
		let G = w + O * m + T * y + C * h + _ * d + p * l;
		w = G >>> 13, G &= 8191, G += b * a + g * u + x * f + E * c + A * (5 * v), w += G >>> 13, G &= 8191;
		let M = w + O * v + T * m + C * y + _ * h + p * d;
		w = M >>> 13, M &= 8191, M += b * l + g * a + x * u + E * f + A * c, w += M >>> 13, M &= 8191, w = (w << 2) + w | 0, w = w + B | 0, B = w & 8191, w = w >>> 13, I += w, s[0] = B, s[1] = I, s[2] = N, s[3] = D, s[4] = P, s[5] = $, s[6] = V, s[7] = q, s[8] = G, s[9] = M;
	}
	finalize() {
		const { h: e, pad: n } = this, r = new Uint16Array(10);
		let o = e[1] >>> 13;
		e[1] &= 8191;
		for (let c = 2; c < 10; c++) e[c] += o, o = e[c] >>> 13, e[c] &= 8191;
		e[0] += o * 5, o = e[0] >>> 13, e[0] &= 8191, e[1] += o, o = e[1] >>> 13, e[1] &= 8191, e[2] += o, r[0] = e[0] + 5, o = r[0] >>> 13, r[0] &= 8191;
		for (let c = 1; c < 10; c++) r[c] = e[c] + o, o = r[c] >>> 13, r[c] &= 8191;
		r[9] -= 8192;
		let s = (o ^ 1) - 1;
		for (let c = 0; c < 10; c++) r[c] &= s;
		s = ~s;
		for (let c = 0; c < 10; c++) e[c] = e[c] & s | r[c];
		e[0] = (e[0] | e[1] << 13) & 65535, e[1] = (e[1] >>> 3 | e[2] << 10) & 65535, e[2] = (e[2] >>> 6 | e[3] << 7) & 65535, e[3] = (e[3] >>> 9 | e[4] << 4) & 65535, e[4] = (e[4] >>> 12 | e[5] << 1 | e[6] << 14) & 65535, e[5] = (e[6] >>> 2 | e[7] << 11) & 65535, e[6] = (e[7] >>> 5 | e[8] << 8) & 65535, e[7] = (e[8] >>> 8 | e[9] << 5) & 65535;
		let i = e[0] + n[0];
		e[0] = i & 65535;
		for (let c = 1; c < 8; c++) i = (e[c] + n[c] | 0) + (i >>> 16) | 0, e[c] = i & 65535;
		Qt$3(r);
	}
	update(e) {
		ho$1(this), e = En$1(e), ot$1(e);
		const { buffer: n, blockLen: r } = this, o = e.length;
		for (let s = 0; s < o;) {
			const i = Math.min(r - this.pos, o - s);
			if (i === r) {
				for (; r <= o - s; s += r) this.process(e, s);
				continue;
			}
			n.set(e.subarray(s, s + i), this.pos), this.pos += i, s += i, this.pos === r && (this.process(n, 0, !1), this.pos = 0);
		}
		return this;
	}
	destroy() {
		Qt$3(this.h, this.r, this.buffer, this.pad);
	}
	digestInto(e) {
		ho$1(this), Gc(e, this), this.finished = !0;
		const { buffer: n, h: r } = this;
		let { pos: o } = this;
		if (o) {
			for (n[o++] = 1; o < 16; o++) n[o] = 0;
			this.process(n, 0, !0);
		}
		this.finalize();
		let s = 0;
		for (let i = 0; i < 8; i++) e[s++] = r[i] >>> 0, e[s++] = r[i] >>> 8;
		return e;
	}
	digest() {
		const { buffer: e, outputLen: n } = this;
		this.digestInto(e);
		const r = e.slice(0, n);
		return this.destroy(), r;
	}
};
function lf(t) {
	const e = (r, o) => t(o).update(En$1(r)).digest(), n = t(new Uint8Array(32));
	return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = (r) => t(r), e;
}
var df = lf((t) => new uf(t));
function hf(t, e, n, r, o, s = 20) {
	let i = t[0], c = t[1], f = t[2], u = t[3], a = e[0], l = e[1], d = e[2], h = e[3], y = e[4], m = e[5], v = e[6], U = e[7], F = o, R = n[0], Z = n[1], H = n[2], j = i, L = c, k = f, O = u, T = a, C = l, _ = d, p = h, b = y, g = m, x = v, E = U, A = F, w = R, B = Z, I = H;
	for (let D = 0; D < s; D += 2) j = j + T | 0, A = K$2(A ^ j, 16), b = b + A | 0, T = K$2(T ^ b, 12), j = j + T | 0, A = K$2(A ^ j, 8), b = b + A | 0, T = K$2(T ^ b, 7), L = L + C | 0, w = K$2(w ^ L, 16), g = g + w | 0, C = K$2(C ^ g, 12), L = L + C | 0, w = K$2(w ^ L, 8), g = g + w | 0, C = K$2(C ^ g, 7), k = k + _ | 0, B = K$2(B ^ k, 16), x = x + B | 0, _ = K$2(_ ^ x, 12), k = k + _ | 0, B = K$2(B ^ k, 8), x = x + B | 0, _ = K$2(_ ^ x, 7), O = O + p | 0, I = K$2(I ^ O, 16), E = E + I | 0, p = K$2(p ^ E, 12), O = O + p | 0, I = K$2(I ^ O, 8), E = E + I | 0, p = K$2(p ^ E, 7), j = j + C | 0, I = K$2(I ^ j, 16), x = x + I | 0, C = K$2(C ^ x, 12), j = j + C | 0, I = K$2(I ^ j, 8), x = x + I | 0, C = K$2(C ^ x, 7), L = L + _ | 0, A = K$2(A ^ L, 16), E = E + A | 0, _ = K$2(_ ^ E, 12), L = L + _ | 0, A = K$2(A ^ L, 8), E = E + A | 0, _ = K$2(_ ^ E, 7), k = k + p | 0, w = K$2(w ^ k, 16), b = b + w | 0, p = K$2(p ^ b, 12), k = k + p | 0, w = K$2(w ^ k, 8), b = b + w | 0, p = K$2(p ^ b, 7), O = O + T | 0, B = K$2(B ^ O, 16), g = g + B | 0, T = K$2(T ^ g, 12), O = O + T | 0, B = K$2(B ^ O, 8), g = g + B | 0, T = K$2(T ^ g, 7);
	let N = 0;
	r[N++] = i + j | 0, r[N++] = c + L | 0, r[N++] = f + k | 0, r[N++] = u + O | 0, r[N++] = a + T | 0, r[N++] = l + C | 0, r[N++] = d + _ | 0, r[N++] = h + p | 0, r[N++] = y + b | 0, r[N++] = m + g | 0, r[N++] = v + x | 0, r[N++] = U + E | 0, r[N++] = F + A | 0, r[N++] = R + w | 0, r[N++] = Z + B | 0, r[N++] = H + I | 0;
}
var pf = af(hf, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), gf = new Uint8Array(16), wo$1 = (t, e) => {
	t.update(e);
	const n = e.length % 16;
	n && t.update(gf.subarray(n));
}, bf = new Uint8Array(32);
function vo$1(t, e, n, r, o) {
	const s = t(e, n, bf), i = df.create(s);
	o && wo$1(i, o), wo$1(i, r);
	const c = tf(r.length, o ? o.length : 0, !0);
	i.update(c);
	const f = i.digest();
	return Qt$3(s, c), f;
}
var yf = (t) => (e, n, r) => ({
	encrypt(s, i) {
		const c = s.length;
		i = po$1(c + 16, i, !1), i.set(s);
		const f = i.subarray(0, -16);
		t(e, n, f, f, 1);
		const u = vo$1(t, e, n, f, r);
		return i.set(u, c), Qt$3(u), i;
	},
	decrypt(s, i) {
		i = po$1(s.length - 16, i, !1);
		const c = s.subarray(0, -16), f = s.subarray(-16), u = vo$1(t, e, n, c, r);
		if (!Jc(f, u)) throw new Error("invalid tag");
		return i.set(s.subarray(0, -16)), t(e, n, i, i, 1), Qt$3(u), i;
	}
}), xo$1 = Qc({
	blockSize: 64,
	nonceLength: 12,
	tagLength: 16
}, yf(pf));
var Eo$1 = class extends Re$1 {
	constructor(e, n) {
		super(), this.finished = !1, this.destroyed = !1, Ue$2(e);
		const r = pt$2(n);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw new Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		const o = this.blockLen, s = new Uint8Array(o);
		s.set(r.length > o ? e.create().update(r).digest() : r);
		for (let i = 0; i < s.length; i++) s[i] ^= 54;
		this.iHash.update(s), this.oHash = e.create();
		for (let i = 0; i < s.length; i++) s[i] ^= 106;
		this.oHash.update(s), lt$2(s);
	}
	update(e) {
		return Nt$4(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		Nt$4(this), ht$1(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		const e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e || (e = Object.create(Object.getPrototypeOf(this), {}));
		const { oHash: n, iHash: r, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
		return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
};
var ke$2 = (t, e, n) => new Eo$1(t, e).update(n).digest();
ke$2.create = (t, e) => new Eo$1(t, e);
function mf(t, e, n) {
	return Ue$2(t), n === void 0 && (n = new Uint8Array(t.outputLen)), ke$2(t, pt$2(n), pt$2(e));
}
var In$1 = Uint8Array.from([0]), Bo$1 = Uint8Array.of();
function wf(t, e, n, r = 32) {
	Ue$2(t), mt$2(r);
	const o = t.outputLen;
	if (r > 255 * o) throw new Error("Length should be <= 255*HashLen");
	const s = Math.ceil(r / o);
	n === void 0 && (n = Bo$1);
	const i = new Uint8Array(s * o), c = ke$2.create(t, e), f = c._cloneInto(), u = new Uint8Array(c.outputLen);
	for (let a = 0; a < s; a++) In$1[0] = a + 1, f.update(a === 0 ? Bo$1 : u).update(n).update(In$1).digestInto(u), i.set(u, o * a), c._cloneInto(f);
	return c.destroy(), f.destroy(), lt$2(u, In$1), i.slice(0, r);
}
var vf = (t, e, n, r, o) => wf(t, mf(t, e, n), r, o), Pe$2 = $e$2, Sn = BigInt(0), On$1 = BigInt(1);
function He$2(t, e = "") {
	if (typeof t != "boolean") {
		const n = e && `"${e}"`;
		throw new Error(n + "expected boolean, got type=" + typeof t);
	}
	return t;
}
function Kt$3(t, e, n = "") {
	const r = Ne(t), o = t?.length, s = e !== void 0;
	if (!r || s && o !== e) {
		const i = n && `"${n}" `, c = s ? ` of length ${e}` : "", f = r ? `length=${o}` : `type=${typeof t}`;
		throw new Error(i + "expected Uint8Array" + c + ", got " + f);
	}
	return t;
}
function De$2(t) {
	const e = t.toString(16);
	return e.length & 1 ? "0" + e : e;
}
function Ao$1(t) {
	if (typeof t != "string") throw new Error("hex string expected, got " + typeof t);
	return t === "" ? Sn : BigInt("0x" + t);
}
function Ve$3(t) {
	return Ao$1(Jt$3(t));
}
function Me$3(t) {
	return ht$1(t), Ao$1(Jt$3(Uint8Array.from(t).reverse()));
}
function Nn$1(t, e) {
	return _e$2(t.toString(16).padStart(e * 2, "0"));
}
function Un$1(t, e) {
	return Nn$1(t, e).reverse();
}
function tt$3(t, e, n) {
	let r;
	if (typeof e == "string") try {
		r = _e$2(e);
	} catch (s) {
		throw new Error(t + " must be hex string or Uint8Array, cause: " + s);
	}
	else if (Ne(e)) r = Uint8Array.from(e);
	else throw new Error(t + " must be hex string or Uint8Array");
	const o = r.length;
	if (typeof n == "number" && o !== n) throw new Error(t + " of length " + n + " expected, got " + o);
	return r;
}
var _n$1 = (t) => typeof t == "bigint" && Sn <= t;
function xf(t, e, n) {
	return _n$1(t) && _n$1(e) && _n$1(n) && e <= t && t < n;
}
function Rn$1(t, e, n, r) {
	if (!xf(e, n, r)) throw new Error("expected valid " + t + ": " + n + " <= n < " + r + ", got " + e);
}
function Io$1(t) {
	let e;
	for (e = 0; t > Sn; t >>= On$1, e += 1);
	return e;
}
var ye$2 = (t) => (On$1 << BigInt(t)) - On$1;
function Ef(t, e, n) {
	if (typeof t != "number" || t < 2) throw new Error("hashLen must be a number");
	if (typeof e != "number" || e < 2) throw new Error("qByteLen must be a number");
	if (typeof n != "function") throw new Error("hmacFn must be a function");
	const r = (h) => new Uint8Array(h), o = (h) => Uint8Array.of(h);
	let s = r(t), i = r(t), c = 0;
	const f = () => {
		s.fill(1), i.fill(0), c = 0;
	}, u = (...h) => n(i, s, ...h), a = (h = r(0)) => {
		i = u(o(0), h), s = u(), h.length !== 0 && (i = u(o(1), h), s = u());
	}, l = () => {
		if (c++ >= 1e3) throw new Error("drbg: tried 1000 values");
		let h = 0;
		const y = [];
		for (; h < e;) {
			s = u();
			const m = s.slice();
			y.push(m), h += s.length;
		}
		return _t$3(...y);
	};
	return (h, y) => {
		f(), a(h);
		let m;
		for (; !(m = y(l()));) a();
		return f(), m;
	};
}
function Ke$3(t, e, n = {}) {
	if (!t || typeof t != "object") throw new Error("expected valid options object");
	function r(o, s, i) {
		const c = t[o];
		if (i && c === void 0) return;
		const f = typeof c;
		if (f !== s || c === null) throw new Error(`param "${o}" is invalid: expected ${s}, got ${f}`);
	}
	Object.entries(e).forEach(([o, s]) => r(o, s, !1)), Object.entries(n).forEach(([o, s]) => r(o, s, !0));
}
function So$1(t) {
	const e = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		const o = e.get(n);
		if (o !== void 0) return o;
		const s = t(n, ...r);
		return e.set(n, s), s;
	};
}
var st$3 = BigInt(0), nt$2 = BigInt(1), qt$3 = BigInt(2), Oo$1 = BigInt(3), No$1 = BigInt(4), Uo$1 = BigInt(5), Bf = BigInt(7), _o$1 = BigInt(8), Af = BigInt(9), Ro$1 = BigInt(16);
function ct$2(t, e) {
	const n = t % e;
	return n >= st$3 ? n : e + n;
}
function gt$2(t, e, n) {
	let r = t;
	for (; e-- > st$3;) r *= r, r %= n;
	return r;
}
function $o$1(t, e) {
	if (t === st$3) throw new Error("invert: expected non-zero number");
	if (e <= st$3) throw new Error("invert: expected positive modulus, got " + e);
	let n = ct$2(t, e), r = e, o = st$3, s = nt$2;
	for (; n !== st$3;) {
		const c = r / n, f = r % n, u = o - s * c;
		r = n, n = f, o = s, s = u;
	}
	if (r !== nt$2) throw new Error("invert: does not exist");
	return ct$2(o, e);
}
function $n$1(t, e, n) {
	if (!t.eql(t.sqr(e), n)) throw new Error("Cannot find square root");
}
function To$1(t, e) {
	const n = (t.ORDER + nt$2) / No$1, r = t.pow(e, n);
	return $n$1(t, r, e), r;
}
function If(t, e) {
	const n = (t.ORDER - Uo$1) / _o$1, r = t.mul(e, qt$3), o = t.pow(r, n), s = t.mul(e, o), i = t.mul(t.mul(s, qt$3), o), c = t.mul(s, t.sub(i, t.ONE));
	return $n$1(t, c, e), c;
}
function Sf(t) {
	const e = Ht$3(t), n = Co$1(t), r = n(e, e.neg(e.ONE)), o = n(e, r), s = n(e, e.neg(r)), i = (t + Bf) / Ro$1;
	return (c, f) => {
		let u = c.pow(f, i), a = c.mul(u, r);
		const l = c.mul(u, o), d = c.mul(u, s), h = c.eql(c.sqr(a), f), y = c.eql(c.sqr(l), f);
		u = c.cmov(u, a, h), a = c.cmov(d, l, y);
		const m = c.eql(c.sqr(a), f), v = c.cmov(u, a, m);
		return $n$1(c, v, f), v;
	};
}
function Co$1(t) {
	if (t < Oo$1) throw new Error("sqrt is not defined for small field");
	let e = t - nt$2, n = 0;
	for (; e % qt$3 === st$3;) e /= qt$3, n++;
	let r = qt$3;
	const o = Ht$3(t);
	for (; Lo$1(o, r) === 1;) if (r++ > 1e3) throw new Error("Cannot find square root: probably non-prime P");
	if (n === 1) return To$1;
	let s = o.pow(r, e);
	const i = (e + nt$2) / qt$3;
	return function(f, u) {
		if (f.is0(u)) return u;
		if (Lo$1(f, u) !== 1) throw new Error("Cannot find square root");
		let a = n, l = f.mul(f.ONE, s), d = f.pow(u, e), h = f.pow(u, i);
		for (; !f.eql(d, f.ONE);) {
			if (f.is0(d)) return f.ZERO;
			let y = 1, m = f.sqr(d);
			for (; !f.eql(m, f.ONE);) if (y++, m = f.sqr(m), y === a) throw new Error("Cannot find square root");
			const v = nt$2 << BigInt(a - y - 1), U = f.pow(l, v);
			a = y, l = f.sqr(U), d = f.mul(d, l), h = f.mul(h, U);
		}
		return h;
	};
}
function Of(t) {
	return t % No$1 === Oo$1 ? To$1 : t % _o$1 === Uo$1 ? If : t % Ro$1 === Af ? Sf(t) : Co$1(t);
}
var Nf = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function Uf(t) {
	return Ke$3(t, Nf.reduce((r, o) => (r[o] = "function", r), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "number",
		BITS: "number"
	})), t;
}
function _f(t, e, n) {
	if (n < st$3) throw new Error("invalid exponent, negatives unsupported");
	if (n === st$3) return t.ONE;
	if (n === nt$2) return e;
	let r = t.ONE, o = e;
	for (; n > st$3;) n & nt$2 && (r = t.mul(r, o)), o = t.sqr(o), n >>= nt$2;
	return r;
}
function jo$1(t, e, n = !1) {
	const r = new Array(e.length).fill(n ? t.ZERO : void 0), o = e.reduce((i, c, f) => t.is0(c) ? i : (r[f] = i, t.mul(i, c)), t.ONE), s = t.inv(o);
	return e.reduceRight((i, c, f) => t.is0(c) ? i : (r[f] = t.mul(i, r[f]), t.mul(i, c)), s), r;
}
function Lo$1(t, e) {
	const n = (t.ORDER - nt$2) / qt$3, r = t.pow(e, n), o = t.eql(r, t.ONE), s = t.eql(r, t.ZERO), i = t.eql(r, t.neg(t.ONE));
	if (!o && !s && !i) throw new Error("invalid Legendre symbol result");
	return o ? 1 : s ? 0 : -1;
}
function ko$1(t, e) {
	e !== void 0 && mt$2(e);
	const n = e !== void 0 ? e : t.toString(2).length;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function Ht$3(t, e, n = !1, r = {}) {
	if (t <= st$3) throw new Error("invalid field: expected ORDER > 0, got " + t);
	let o, s, i = !1, c;
	if (typeof e == "object" && e != null) {
		if (r.sqrt || n) throw new Error("cannot specify opts in two arguments");
		const d = e;
		d.BITS && (o = d.BITS), d.sqrt && (s = d.sqrt), typeof d.isLE == "boolean" && (n = d.isLE), typeof d.modFromBytes == "boolean" && (i = d.modFromBytes), c = d.allowedLengths;
	} else typeof e == "number" && (o = e), r.sqrt && (s = r.sqrt);
	const { nBitLength: f, nByteLength: u } = ko$1(t, o);
	if (u > 2048) throw new Error("invalid field: expected ORDER of <= 2048 bytes");
	let a;
	const l = Object.freeze({
		ORDER: t,
		isLE: n,
		BITS: f,
		BYTES: u,
		MASK: ye$2(f),
		ZERO: st$3,
		ONE: nt$2,
		allowedLengths: c,
		create: (d) => ct$2(d, t),
		isValid: (d) => {
			if (typeof d != "bigint") throw new Error("invalid field element: expected bigint, got " + typeof d);
			return st$3 <= d && d < t;
		},
		is0: (d) => d === st$3,
		isValidNot0: (d) => !l.is0(d) && l.isValid(d),
		isOdd: (d) => (d & nt$2) === nt$2,
		neg: (d) => ct$2(-d, t),
		eql: (d, h) => d === h,
		sqr: (d) => ct$2(d * d, t),
		add: (d, h) => ct$2(d + h, t),
		sub: (d, h) => ct$2(d - h, t),
		mul: (d, h) => ct$2(d * h, t),
		pow: (d, h) => _f(l, d, h),
		div: (d, h) => ct$2(d * $o$1(h, t), t),
		sqrN: (d) => d * d,
		addN: (d, h) => d + h,
		subN: (d, h) => d - h,
		mulN: (d, h) => d * h,
		inv: (d) => $o$1(d, t),
		sqrt: s || ((d) => (a || (a = Of(t)), a(l, d))),
		toBytes: (d) => n ? Un$1(d, u) : Nn$1(d, u),
		fromBytes: (d, h = !0) => {
			if (c) {
				if (!c.includes(d.length) || d.length > u) throw new Error("Field.fromBytes: expected " + c + " bytes, got " + d.length);
				const m = new Uint8Array(u);
				m.set(d, n ? 0 : m.length - d.length), d = m;
			}
			if (d.length !== u) throw new Error("Field.fromBytes: expected " + u + " bytes, got " + d.length);
			let y = n ? Me$3(d) : Ve$3(d);
			if (i && (y = ct$2(y, t)), !h && !l.isValid(y)) throw new Error("invalid field element: outside of range 0..ORDER");
			return y;
		},
		invertBatch: (d) => jo$1(l, d),
		cmov: (d, h, y) => y ? h : d
	});
	return Object.freeze(l);
}
function Po$1(t) {
	if (typeof t != "bigint") throw new Error("field order must be bigint");
	const e = t.toString(2).length;
	return Math.ceil(e / 8);
}
function Ho$1(t) {
	const e = Po$1(t);
	return e + Math.ceil(e / 2);
}
function Rf(t, e, n = !1) {
	const r = t.length, o = Po$1(e), s = Ho$1(e);
	if (r < 16 || r < s || r > 1024) throw new Error("expected " + s + "-1024 bytes of input, got " + r);
	const c = ct$2(n ? Me$3(t) : Ve$3(t), e - nt$2) + nt$2;
	return n ? Un$1(c, o) : Nn$1(c, o);
}
var te$1 = BigInt(0), Ft$3 = BigInt(1);
function qe$1(t, e) {
	const n = e.negate();
	return t ? n : e;
}
function Tn$1(t, e) {
	const n = jo$1(t.Fp, e.map((r) => r.Z));
	return e.map((r, o) => t.fromAffine(r.toAffine(n[o])));
}
function Do$1(t, e) {
	if (!Number.isSafeInteger(t) || t <= 0 || t > e) throw new Error("invalid window size, expected [1.." + e + "], got W=" + t);
}
function Cn$1(t, e) {
	Do$1(t, e);
	const n = Math.ceil(e / t) + 1, r = 2 ** (t - 1), o = 2 ** t;
	return {
		windows: n,
		windowSize: r,
		mask: ye$2(t),
		maxNumber: o,
		shiftBy: BigInt(t)
	};
}
function Vo$1(t, e, n) {
	const { windowSize: r, mask: o, maxNumber: s, shiftBy: i } = n;
	let c = Number(t & o), f = t >> i;
	c > r && (c -= s, f += Ft$3);
	const u = e * r, a = u + Math.abs(c) - 1, l = c === 0, d = c < 0, h = e % 2 !== 0;
	return {
		nextN: f,
		offset: a,
		isZero: l,
		isNeg: d,
		isNegF: h,
		offsetF: u
	};
}
function $f(t, e) {
	if (!Array.isArray(t)) throw new Error("array expected");
	t.forEach((n, r) => {
		if (!(n instanceof e)) throw new Error("invalid point at index " + r);
	});
}
function Tf(t, e) {
	if (!Array.isArray(t)) throw new Error("array of scalars expected");
	t.forEach((n, r) => {
		if (!e.isValid(n)) throw new Error("invalid scalar at index " + r);
	});
}
var jn$1 = /* @__PURE__ */ new WeakMap(), Mo$1 = /* @__PURE__ */ new WeakMap();
function Ln$1(t) {
	return Mo$1.get(t) || 1;
}
function Ko$1(t) {
	if (t !== te$1) throw new Error("invalid wNAF");
}
var Cf = class {
	constructor(e, n) {
		this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = n;
	}
	_unsafeLadder(e, n, r = this.ZERO) {
		let o = e;
		for (; n > te$1;) n & Ft$3 && (r = r.add(o)), o = o.double(), n >>= Ft$3;
		return r;
	}
	precomputeWindow(e, n) {
		const { windows: r, windowSize: o } = Cn$1(n, this.bits), s = [];
		let i = e, c = i;
		for (let f = 0; f < r; f++) {
			c = i, s.push(c);
			for (let u = 1; u < o; u++) c = c.add(i), s.push(c);
			i = c.double();
		}
		return s;
	}
	wNAF(e, n, r) {
		if (!this.Fn.isValid(r)) throw new Error("invalid scalar");
		let o = this.ZERO, s = this.BASE;
		const i = Cn$1(e, this.bits);
		for (let c = 0; c < i.windows; c++) {
			const { nextN: f, offset: u, isZero: a, isNeg: l, isNegF: d, offsetF: h } = Vo$1(r, c, i);
			r = f, a ? s = s.add(qe$1(d, n[h])) : o = o.add(qe$1(l, n[u]));
		}
		return Ko$1(r), {
			p: o,
			f: s
		};
	}
	wNAFUnsafe(e, n, r, o = this.ZERO) {
		const s = Cn$1(e, this.bits);
		for (let i = 0; i < s.windows && r !== te$1; i++) {
			const { nextN: c, offset: f, isZero: u, isNeg: a } = Vo$1(r, i, s);
			if (r = c, !u) {
				const l = n[f];
				o = o.add(a ? l.negate() : l);
			}
		}
		return Ko$1(r), o;
	}
	getPrecomputes(e, n, r) {
		let o = jn$1.get(n);
		return o || (o = this.precomputeWindow(n, e), e !== 1 && (typeof r == "function" && (o = r(o)), jn$1.set(n, o))), o;
	}
	cached(e, n, r) {
		const o = Ln$1(e);
		return this.wNAF(o, this.getPrecomputes(o, e, r), n);
	}
	unsafe(e, n, r, o) {
		const s = Ln$1(e);
		return s === 1 ? this._unsafeLadder(e, n, o) : this.wNAFUnsafe(s, this.getPrecomputes(s, e, r), n, o);
	}
	createCache(e, n) {
		Do$1(n, this.bits), Mo$1.set(e, n), jn$1.delete(e);
	}
	hasCache(e) {
		return Ln$1(e) !== 1;
	}
};
function jf(t, e, n, r) {
	let o = e, s = t.ZERO, i = t.ZERO;
	for (; n > te$1 || r > te$1;) n & Ft$3 && (s = s.add(o)), r & Ft$3 && (i = i.add(o)), o = o.double(), n >>= Ft$3, r >>= Ft$3;
	return {
		p1: s,
		p2: i
	};
}
function Lf(t, e, n, r) {
	$f(n, t), Tf(r, e);
	const o = n.length, s = r.length;
	if (o !== s) throw new Error("arrays of points and scalars must have equal length");
	const i = t.ZERO, c = Io$1(BigInt(o));
	let f = 1;
	c > 12 ? f = c - 3 : c > 4 ? f = c - 2 : c > 0 && (f = 2);
	const u = ye$2(f), a = new Array(Number(u) + 1).fill(i), l = Math.floor((e.BITS - 1) / f) * f;
	let d = i;
	for (let h = l; h >= 0; h -= f) {
		a.fill(i);
		for (let m = 0; m < s; m++) {
			const v = r[m], U = Number(v >> BigInt(h) & u);
			a[U] = a[U].add(n[m]);
		}
		let y = i;
		for (let m = a.length - 1, v = i; m > 0; m--) v = v.add(a[m]), y = y.add(v);
		if (d = d.add(y), h !== 0) for (let m = 0; m < f; m++) d = d.double();
	}
	return d;
}
function qo$1(t, e, n) {
	if (e) {
		if (e.ORDER !== t) throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
		return Uf(e), e;
	} else return Ht$3(t, { isLE: n });
}
function kf(t, e, n = {}, r) {
	if (r === void 0 && (r = t === "edwards"), !e || typeof e != "object") throw new Error(`expected valid ${t} CURVE object`);
	for (const f of [
		"p",
		"n",
		"h"
	]) {
		const u = e[f];
		if (!(typeof u == "bigint" && u > te$1)) throw new Error(`CURVE.${f} must be positive bigint`);
	}
	const o = qo$1(e.p, n.Fp, r), s = qo$1(e.n, n.Fn, r), c = [
		"Gx",
		"Gy",
		"a",
		t === "weierstrass" ? "b" : "d"
	];
	for (const f of c) if (!o.isValid(e[f])) throw new Error(`CURVE.${f} must be valid field element of CURVE.Fp`);
	return e = Object.freeze(Object.assign({}, e)), {
		CURVE: e,
		Fp: o,
		Fn: s
	};
}
kr$1("HashToScalar-");
var me$3 = BigInt(0), ee$2 = BigInt(1), Fe$2 = BigInt(2);
function Pf(t) {
	return Ke$3(t, {
		adjustScalarBytes: "function",
		powPminus2: "function"
	}), Object.freeze({ ...t });
}
function Hf(t) {
	const { P: n, type: r, adjustScalarBytes: o, powPminus2: s, randomBytes: i } = Pf(t), c = r === "x25519";
	if (!c && r !== "x448") throw new Error("invalid type");
	const f = i || Mt$3, u = c ? 255 : 448, a = c ? 32 : 56, l = BigInt(c ? 9 : 5), d = BigInt(c ? 121665 : 39081), h = c ? Fe$2 ** BigInt(254) : Fe$2 ** BigInt(447), m = h + (c ? BigInt(8) * Fe$2 ** BigInt(251) - ee$2 : BigInt(4) * Fe$2 ** BigInt(445) - ee$2) + ee$2, v = (p) => ct$2(p, n), U = F(l);
	function F(p) {
		return Un$1(v(p), a);
	}
	function R(p) {
		const b = tt$3("u coordinate", p, a);
		return c && (b[31] &= 127), v(Me$3(b));
	}
	function Z(p) {
		return Me$3(o(tt$3("scalar", p, a)));
	}
	function H(p, b) {
		const g = k(R(b), Z(p));
		if (g === me$3) throw new Error("invalid private or public key received");
		return F(g);
	}
	function j(p) {
		return H(p, U);
	}
	function L(p, b, g) {
		const x = v(p * (b - g));
		return b = v(b - x), g = v(g + x), {
			x_2: b,
			x_3: g
		};
	}
	function k(p, b) {
		Rn$1("u", p, me$3, n), Rn$1("scalar", b, h, m);
		const g = b, x = p;
		let E = ee$2, A = me$3, w = p, B = ee$2, I = me$3;
		for (let D = BigInt(u - 1); D >= me$3; D--) {
			const P = g >> D & ee$2;
			I ^= P, {x_2: E, x_3: w} = L(I, E, w), {x_2: A, x_3: B} = L(I, A, B), I = P;
			const $ = E + A, V = v($ * $), q = E - A, G = v(q * q), M = V - G, Y = w + B, ce = v((w - B) * $), fe = v(Y * q), Qn = ce + fe, tr = ce - fe;
			w = v(Qn * Qn), B = v(x * v(tr * tr)), E = v(V * G), A = v(M * (V + v(d * M)));
		}
		({x_2: E, x_3: w} = L(I, E, w)), {x_2: A, x_3: B} = L(I, A, B);
		const N = s(A);
		return v(E * N);
	}
	const O = {
		secretKey: a,
		publicKey: a,
		seed: a
	}, T = (p = f(a)) => (ht$1(p, O.seed), p);
	function C(p) {
		const b = T(p);
		return {
			secretKey: b,
			publicKey: j(b)
		};
	}
	return {
		keygen: C,
		getSharedSecret: (p, b) => H(p, b),
		getPublicKey: (p) => j(p),
		scalarMult: H,
		scalarMultBase: j,
		utils: {
			randomSecretKey: T,
			randomPrivateKey: T
		},
		GuBytes: U.slice(),
		lengths: O
	};
}
var Df = BigInt(1), Fo$1 = BigInt(2), Vf = BigInt(3), Mf = BigInt(5), Kf = BigInt(8), Zo$1 = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"), qf = {
	p: Zo$1,
	n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
	h: Kf,
	a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
	d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
	Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
	Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
};
function Ff(t) {
	const e = BigInt(10), n = BigInt(20), r = BigInt(40), o = BigInt(80), s = Zo$1, c = t * t % s * t % s, u = gt$2(gt$2(c, Fo$1, s) * c % s, Df, s) * t % s, a = gt$2(u, Mf, s) * u % s, l = gt$2(a, e, s) * a % s, d = gt$2(l, n, s) * l % s, h = gt$2(d, r, s) * d % s;
	return {
		pow_p_5_8: gt$2(gt$2(gt$2(gt$2(h, o, s) * h % s, o, s) * h % s, e, s) * a % s, Fo$1, s) * t % s,
		b2: c
	};
}
function Zf(t) {
	return t[0] &= 248, t[31] &= 127, t[31] |= 64, t;
}
var Gf = Ht$3(qf.p, { isLE: !0 }), kn$1 = (() => {
	const t = Gf.ORDER;
	return Hf({
		P: t,
		type: "x25519",
		powPminus2: (e) => {
			const { pow_p_5_8: n, b2: r } = Ff(e);
			return ct$2(gt$2(n, Vf, t) * r, t);
		},
		adjustScalarBytes: Zf
	});
})(), Go$1 = (t, e) => (t + (t >= 0 ? e : -e) / zo$1) / e;
function zf(t, e, n) {
	const [[r, o], [s, i]] = e, c = Go$1(i * t, n), f = Go$1(-o * t, n);
	let u = t - c * r - f * s, a = -c * o - f * i;
	const l = u < Et$4, d = a < Et$4;
	l && (u = -u), d && (a = -a);
	const h = ye$2(Math.ceil(Io$1(n) / 2)) + ne$1;
	if (u < Et$4 || u >= h || a < Et$4 || a >= h) throw new Error("splitScalar (endomorphism): failed, k=" + t);
	return {
		k1neg: l,
		k1: u,
		k2neg: d,
		k2: a
	};
}
function Pn$1(t) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(t)) throw new Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return t;
}
function Hn$1(t, e) {
	const n = {};
	for (let r of Object.keys(e)) n[r] = t[r] === void 0 ? e[r] : t[r];
	return He$2(n.lowS, "lowS"), He$2(n.prehash, "prehash"), n.format !== void 0 && Pn$1(n.format), n;
}
var Yf = class extends Error {
	constructor(e = "") {
		super(e);
	}
};
var xt$3 = {
	Err: Yf,
	_tlv: {
		encode: (t, e) => {
			const { Err: n } = xt$3;
			if (t < 0 || t > 256) throw new n("tlv.encode: wrong tag");
			if (e.length & 1) throw new n("tlv.encode: unpadded data");
			const r = e.length / 2, o = De$2(r);
			if (o.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			const s = r > 127 ? De$2(o.length / 2 | 128) : "";
			return De$2(t) + s + o + e;
		},
		decode(t, e) {
			const { Err: n } = xt$3;
			let r = 0;
			if (t < 0 || t > 256) throw new n("tlv.encode: wrong tag");
			if (e.length < 2 || e[r++] !== t) throw new n("tlv.decode: wrong tlv");
			const o = e[r++], s = !!(o & 128);
			let i = 0;
			if (!s) i = o;
			else {
				const f = o & 127;
				if (!f) throw new n("tlv.decode(long): indefinite length not supported");
				if (f > 4) throw new n("tlv.decode(long): byte length is too big");
				const u = e.subarray(r, r + f);
				if (u.length !== f) throw new n("tlv.decode: length bytes not complete");
				if (u[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
				for (const a of u) i = i << 8 | a;
				if (r += f, i < 128) throw new n("tlv.decode(long): not minimal encoding");
			}
			const c = e.subarray(r, r + i);
			if (c.length !== i) throw new n("tlv.decode: wrong value length");
			return {
				v: c,
				l: e.subarray(r + i)
			};
		}
	},
	_int: {
		encode(t) {
			const { Err: e } = xt$3;
			if (t < Et$4) throw new e("integer: negative integers are not allowed");
			let n = De$2(t);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new e("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(t) {
			const { Err: e } = xt$3;
			if (t[0] & 128) throw new e("invalid signature integer: negative");
			if (t[0] === 0 && !(t[1] & 128)) throw new e("invalid signature integer: unnecessary leading zero");
			return Ve$3(t);
		}
	},
	toSig(t) {
		const { Err: e, _int: n, _tlv: r } = xt$3, o = tt$3("signature", t), { v: s, l: i } = r.decode(48, o);
		if (i.length) throw new e("invalid signature: left bytes after parsing");
		const { v: c, l: f } = r.decode(2, s), { v: u, l: a } = r.decode(2, f);
		if (a.length) throw new e("invalid signature: left bytes after parsing");
		return {
			r: n.decode(c),
			s: n.decode(u)
		};
	},
	hexFromSig(t) {
		const { _tlv: e, _int: n } = xt$3, s = e.encode(2, n.encode(t.r)) + e.encode(2, n.encode(t.s));
		return e.encode(48, s);
	}
}, Et$4 = BigInt(0), ne$1 = BigInt(1), zo$1 = BigInt(2), Ze$2 = BigInt(3), Wf = BigInt(4);
function re$2(t, e) {
	const { BYTES: n } = t;
	let r;
	if (typeof e == "bigint") r = e;
	else {
		let o = tt$3("private key", e);
		try {
			r = t.fromBytes(o);
		} catch {
			throw new Error(`invalid private key: expected ui8a of size ${n}, got ${typeof e}`);
		}
	}
	if (!t.isValidNot0(r)) throw new Error("invalid private key: out of range [1..N-1]");
	return r;
}
function Xf(t, e = {}) {
	const n = kf("weierstrass", t, e), { Fp: r, Fn: o } = n;
	let s = n.CURVE;
	const { h: i, n: c } = s;
	Ke$3(e, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		wrapPrivateKey: "boolean"
	});
	const { endo: f } = e;
	if (f && (!r.is0(s.a) || typeof f.beta != "bigint" || !Array.isArray(f.basises))) throw new Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	const u = Wo$1(r, o);
	function a() {
		if (!r.isOdd) throw new Error("compression is not supported: Field does not have .isOdd()");
	}
	function l(_, p, b) {
		const { x: g, y: x } = p.toAffine(), E = r.toBytes(g);
		if (He$2(b, "isCompressed"), b) {
			a();
			return _t$3(Yo$1(!r.isOdd(x)), E);
		} else return _t$3(Uint8Array.of(4), E, r.toBytes(x));
	}
	function d(_) {
		Kt$3(_, void 0, "Point");
		const { publicKey: p, publicKeyUncompressed: b } = u, g = _.length, x = _[0], E = _.subarray(1);
		if (g === p && (x === 2 || x === 3)) {
			const A = r.fromBytes(E);
			if (!r.isValid(A)) throw new Error("bad point: is not on curve, wrong x");
			const w = m(A);
			let B;
			try {
				B = r.sqrt(w);
			} catch (D) {
				const P = D instanceof Error ? ": " + D.message : "";
				throw new Error("bad point: is not on curve, sqrt error" + P);
			}
			a();
			const I = r.isOdd(B);
			return (x & 1) === 1 !== I && (B = r.neg(B)), {
				x: A,
				y: B
			};
		} else if (g === b && x === 4) {
			const A = r.BYTES, w = r.fromBytes(E.subarray(0, A)), B = r.fromBytes(E.subarray(A, A * 2));
			if (!v(w, B)) throw new Error("bad point: is not on curve");
			return {
				x: w,
				y: B
			};
		} else throw new Error(`bad point: got length ${g}, expected compressed=${p} or uncompressed=${b}`);
	}
	const h = e.toBytes || l, y = e.fromBytes || d;
	function m(_) {
		const p = r.sqr(_), b = r.mul(p, _);
		return r.add(r.add(b, r.mul(_, s.a)), s.b);
	}
	function v(_, p) {
		const b = r.sqr(p), g = m(_);
		return r.eql(b, g);
	}
	if (!v(s.Gx, s.Gy)) throw new Error("bad curve params: generator point");
	const U = r.mul(r.pow(s.a, Ze$2), Wf), F = r.mul(r.sqr(s.b), BigInt(27));
	if (r.is0(r.add(U, F))) throw new Error("bad curve params: a or b");
	function R(_, p, b = !1) {
		if (!r.isValid(p) || b && r.is0(p)) throw new Error(`bad point coordinate ${_}`);
		return p;
	}
	function Z(_) {
		if (!(_ instanceof O)) throw new Error("ProjectivePoint expected");
	}
	function H(_) {
		if (!f || !f.basises) throw new Error("no endo");
		return zf(_, f.basises, o.ORDER);
	}
	const j = So$1((_, p) => {
		const { X: b, Y: g, Z: x } = _;
		if (r.eql(x, r.ONE)) return {
			x: b,
			y: g
		};
		const E = _.is0();
		p ??= E ? r.ONE : r.inv(x);
		const A = r.mul(b, p), w = r.mul(g, p), B = r.mul(x, p);
		if (E) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (!r.eql(B, r.ONE)) throw new Error("invZ was invalid");
		return {
			x: A,
			y: w
		};
	}), L = So$1((_) => {
		if (_.is0()) {
			if (e.allowInfinityPoint && !r.is0(_.Y)) return;
			throw new Error("bad point: ZERO");
		}
		const { x: p, y: b } = _.toAffine();
		if (!r.isValid(p) || !r.isValid(b)) throw new Error("bad point: x or y not field elements");
		if (!v(p, b)) throw new Error("bad point: equation left != right");
		if (!_.isTorsionFree()) throw new Error("bad point: not in prime-order subgroup");
		return !0;
	});
	function k(_, p, b, g, x) {
		return b = new O(r.mul(b.X, _), b.Y, b.Z), p = qe$1(g, p), b = qe$1(x, b), p.add(b);
	}
	class O {
		constructor(p, b, g) {
			this.X = R("x", p), this.Y = R("y", b, !0), this.Z = R("z", g), Object.freeze(this);
		}
		static CURVE() {
			return s;
		}
		static fromAffine(p) {
			const { x: b, y: g } = p || {};
			if (!p || !r.isValid(b) || !r.isValid(g)) throw new Error("invalid affine point");
			if (p instanceof O) throw new Error("projective point not allowed");
			return r.is0(b) && r.is0(g) ? O.ZERO : new O(b, g, r.ONE);
		}
		static fromBytes(p) {
			const b = O.fromAffine(y(Kt$3(p, void 0, "point")));
			return b.assertValidity(), b;
		}
		static fromHex(p) {
			return O.fromBytes(tt$3("pointHex", p));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(p = 8, b = !0) {
			return C.createCache(this, p), b || this.multiply(Ze$2), this;
		}
		assertValidity() {
			L(this);
		}
		hasEvenY() {
			const { y: p } = this.toAffine();
			if (!r.isOdd) throw new Error("Field doesn't support isOdd");
			return !r.isOdd(p);
		}
		equals(p) {
			Z(p);
			const { X: b, Y: g, Z: x } = this, { X: E, Y: A, Z: w } = p, B = r.eql(r.mul(b, w), r.mul(E, x)), I = r.eql(r.mul(g, w), r.mul(A, x));
			return B && I;
		}
		negate() {
			return new O(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			const { a: p, b } = s, g = r.mul(b, Ze$2), { X: x, Y: E, Z: A } = this;
			let w = r.ZERO, B = r.ZERO, I = r.ZERO, N = r.mul(x, x), D = r.mul(E, E), P = r.mul(A, A), $ = r.mul(x, E);
			return $ = r.add($, $), I = r.mul(x, A), I = r.add(I, I), w = r.mul(p, I), B = r.mul(g, P), B = r.add(w, B), w = r.sub(D, B), B = r.add(D, B), B = r.mul(w, B), w = r.mul($, w), I = r.mul(g, I), P = r.mul(p, P), $ = r.sub(N, P), $ = r.mul(p, $), $ = r.add($, I), I = r.add(N, N), N = r.add(I, N), N = r.add(N, P), N = r.mul(N, $), B = r.add(B, N), P = r.mul(E, A), P = r.add(P, P), N = r.mul(P, $), w = r.sub(w, N), I = r.mul(P, D), I = r.add(I, I), I = r.add(I, I), new O(w, B, I);
		}
		add(p) {
			Z(p);
			const { X: b, Y: g, Z: x } = this, { X: E, Y: A, Z: w } = p;
			let B = r.ZERO, I = r.ZERO, N = r.ZERO;
			const D = s.a, P = r.mul(s.b, Ze$2);
			let $ = r.mul(b, E), V = r.mul(g, A), q = r.mul(x, w), G = r.add(b, g), M = r.add(E, A);
			G = r.mul(G, M), M = r.add($, V), G = r.sub(G, M), M = r.add(b, x);
			let Y = r.add(E, w);
			return M = r.mul(M, Y), Y = r.add($, q), M = r.sub(M, Y), Y = r.add(g, x), B = r.add(A, w), Y = r.mul(Y, B), B = r.add(V, q), Y = r.sub(Y, B), N = r.mul(D, M), B = r.mul(P, q), N = r.add(B, N), B = r.sub(V, N), N = r.add(V, N), I = r.mul(B, N), V = r.add($, $), V = r.add(V, $), q = r.mul(D, q), M = r.mul(P, M), V = r.add(V, q), q = r.sub($, q), q = r.mul(D, q), M = r.add(M, q), $ = r.mul(V, M), I = r.add(I, $), $ = r.mul(Y, M), B = r.mul(G, B), B = r.sub(B, $), $ = r.mul(G, V), N = r.mul(Y, N), N = r.add(N, $), new O(B, I, N);
		}
		subtract(p) {
			return this.add(p.negate());
		}
		is0() {
			return this.equals(O.ZERO);
		}
		multiply(p) {
			const { endo: b } = e;
			if (!o.isValidNot0(p)) throw new Error("invalid scalar: out of range");
			let g, x;
			const E = (A) => C.cached(this, A, (w) => Tn$1(O, w));
			if (b) {
				const { k1neg: A, k1: w, k2neg: B, k2: I } = H(p), { p: N, f: D } = E(w), { p: P, f: $ } = E(I);
				x = D.add($), g = k(b.beta, N, P, A, B);
			} else {
				const { p: A, f: w } = E(p);
				g = A, x = w;
			}
			return Tn$1(O, [g, x])[0];
		}
		multiplyUnsafe(p) {
			const { endo: b } = e, g = this;
			if (!o.isValid(p)) throw new Error("invalid scalar: out of range");
			if (p === Et$4 || g.is0()) return O.ZERO;
			if (p === ne$1) return g;
			if (C.hasCache(this)) return this.multiply(p);
			if (b) {
				const { k1neg: x, k1: E, k2neg: A, k2: w } = H(p), { p1: B, p2: I } = jf(O, g, E, w);
				return k(b.beta, B, I, x, A);
			} else return C.unsafe(g, p);
		}
		multiplyAndAddUnsafe(p, b, g) {
			const x = this.multiplyUnsafe(b).add(p.multiplyUnsafe(g));
			return x.is0() ? void 0 : x;
		}
		toAffine(p) {
			return j(this, p);
		}
		isTorsionFree() {
			const { isTorsionFree: p } = e;
			return i === ne$1 ? !0 : p ? p(O, this) : C.unsafe(this, c).is0();
		}
		clearCofactor() {
			const { clearCofactor: p } = e;
			return i === ne$1 ? this : p ? p(O, this) : this.multiplyUnsafe(i);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(i).is0();
		}
		toBytes(p = !0) {
			return He$2(p, "isCompressed"), this.assertValidity(), h(O, this, p);
		}
		toHex(p = !0) {
			return Jt$3(this.toBytes(p));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
		get px() {
			return this.X;
		}
		get py() {
			return this.X;
		}
		get pz() {
			return this.Z;
		}
		toRawBytes(p = !0) {
			return this.toBytes(p);
		}
		_setWindowSize(p) {
			this.precompute(p);
		}
		static normalizeZ(p) {
			return Tn$1(O, p);
		}
		static msm(p, b) {
			return Lf(O, o, p, b);
		}
		static fromPrivateKey(p) {
			return O.BASE.multiply(re$2(o, p));
		}
	}
	O.BASE = new O(s.Gx, s.Gy, r.ONE), O.ZERO = new O(r.ZERO, r.ONE, r.ZERO), O.Fp = r, O.Fn = o;
	const T = o.BITS, C = new Cf(O, e.endo ? Math.ceil(T / 2) : T);
	return O.BASE.precompute(8), O;
}
function Yo$1(t) {
	return Uint8Array.of(t ? 2 : 3);
}
function Wo$1(t, e) {
	return {
		secretKey: e.BYTES,
		publicKey: 1 + t.BYTES,
		publicKeyUncompressed: 1 + 2 * t.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * e.BYTES
	};
}
function Jf(t, e = {}) {
	const { Fn: n } = t, r = e.randomBytes || Mt$3, o = Object.assign(Wo$1(t.Fp, n), { seed: Ho$1(n.ORDER) });
	function s(h) {
		try {
			return !!re$2(n, h);
		} catch {
			return !1;
		}
	}
	function i(h, y) {
		const { publicKey: m, publicKeyUncompressed: v } = o;
		try {
			const U = h.length;
			return y === !0 && U !== m || y === !1 && U !== v ? !1 : !!t.fromBytes(h);
		} catch {
			return !1;
		}
	}
	function c(h = r(o.seed)) {
		return Rf(Kt$3(h, o.seed, "seed"), n.ORDER);
	}
	function f(h, y = !0) {
		return t.BASE.multiply(re$2(n, h)).toBytes(y);
	}
	function u(h) {
		const y = c(h);
		return {
			secretKey: y,
			publicKey: f(y)
		};
	}
	function a(h) {
		if (typeof h == "bigint") return !1;
		if (h instanceof t) return !0;
		const { secretKey: y, publicKey: m, publicKeyUncompressed: v } = o;
		if (n.allowedLengths || y === m) return;
		const U = tt$3("key", h).length;
		return U === m || U === v;
	}
	function l(h, y, m = !0) {
		if (a(h) === !0) throw new Error("first arg must be private key");
		if (a(y) === !1) throw new Error("second arg must be public key");
		const v = re$2(n, h);
		return t.fromHex(y).multiply(v).toBytes(m);
	}
	return Object.freeze({
		getPublicKey: f,
		getSharedSecret: l,
		keygen: u,
		Point: t,
		utils: {
			isValidSecretKey: s,
			isValidPublicKey: i,
			randomSecretKey: c,
			isValidPrivateKey: s,
			randomPrivateKey: c,
			normPrivateKeyToScalar: (h) => re$2(n, h),
			precompute(h = 8, y = t.BASE) {
				return y.precompute(h, !1);
			}
		},
		lengths: o
	});
}
function Qf(t, e, n = {}) {
	Ue$2(e), Ke$3(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	});
	const r = n.randomBytes || Mt$3, o = n.hmac || ((b, ...g) => ke$2(e, b, _t$3(...g))), { Fp: s, Fn: i } = t, { ORDER: c, BITS: f } = i, { keygen: u, getPublicKey: a, getSharedSecret: l, utils: d, lengths: h } = Jf(t, n), y = {
		prehash: !1,
		lowS: typeof n.lowS == "boolean" ? n.lowS : !1,
		format: void 0,
		extraEntropy: !1
	}, m = "compact";
	function v(b) {
		return b > c >> ne$1;
	}
	function U(b, g) {
		if (!i.isValidNot0(g)) throw new Error(`invalid signature ${b}: out of range 1..Point.Fn.ORDER`);
		return g;
	}
	function F(b, g) {
		Pn$1(g);
		const x = h.signature;
		return Kt$3(b, g === "compact" ? x : g === "recovered" ? x + 1 : void 0, `${g} signature`);
	}
	class R {
		constructor(g, x, E) {
			this.r = U("r", g), this.s = U("s", x), E != null && (this.recovery = E), Object.freeze(this);
		}
		static fromBytes(g, x = m) {
			F(g, x);
			let E;
			if (x === "der") {
				const { r: I, s: N } = xt$3.toSig(Kt$3(g));
				return new R(I, N);
			}
			x === "recovered" && (E = g[0], x = "compact", g = g.subarray(1));
			const A = i.BYTES, w = g.subarray(0, A), B = g.subarray(A, A * 2);
			return new R(i.fromBytes(w), i.fromBytes(B), E);
		}
		static fromHex(g, x) {
			return this.fromBytes(_e$2(g), x);
		}
		addRecoveryBit(g) {
			return new R(this.r, this.s, g);
		}
		recoverPublicKey(g) {
			const x = s.ORDER, { r: E, s: A, recovery: w } = this;
			if (w == null || ![
				0,
				1,
				2,
				3
			].includes(w)) throw new Error("recovery id invalid");
			if (c * zo$1 < x && w > 1) throw new Error("recovery id is ambiguous for h>1 curve");
			const I = w === 2 || w === 3 ? E + c : E;
			if (!s.isValid(I)) throw new Error("recovery id 2 or 3 invalid");
			const N = s.toBytes(I), D = t.fromBytes(_t$3(Yo$1((w & 1) === 0), N)), P = i.inv(I), $ = H(tt$3("msgHash", g)), V = i.create(-$ * P), q = i.create(A * P), G = t.BASE.multiplyUnsafe(V).add(D.multiplyUnsafe(q));
			if (G.is0()) throw new Error("point at infinify");
			return G.assertValidity(), G;
		}
		hasHighS() {
			return v(this.s);
		}
		toBytes(g = m) {
			if (Pn$1(g), g === "der") return _e$2(xt$3.hexFromSig(this));
			const x = i.toBytes(this.r), E = i.toBytes(this.s);
			if (g === "recovered") {
				if (this.recovery == null) throw new Error("recovery bit must be present");
				return _t$3(Uint8Array.of(this.recovery), x, E);
			}
			return _t$3(x, E);
		}
		toHex(g) {
			return Jt$3(this.toBytes(g));
		}
		assertValidity() {}
		static fromCompact(g) {
			return R.fromBytes(tt$3("sig", g), "compact");
		}
		static fromDER(g) {
			return R.fromBytes(tt$3("sig", g), "der");
		}
		normalizeS() {
			return this.hasHighS() ? new R(this.r, i.neg(this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return this.toBytes("der");
		}
		toDERHex() {
			return Jt$3(this.toBytes("der"));
		}
		toCompactRawBytes() {
			return this.toBytes("compact");
		}
		toCompactHex() {
			return Jt$3(this.toBytes("compact"));
		}
	}
	const Z = n.bits2int || function(g) {
		if (g.length > 8192) throw new Error("input is too large");
		const x = Ve$3(g), E = g.length * 8 - f;
		return E > 0 ? x >> BigInt(E) : x;
	}, H = n.bits2int_modN || function(g) {
		return i.create(Z(g));
	}, j = ye$2(f);
	function L(b) {
		return Rn$1("num < 2^" + f, b, Et$4, j), i.toBytes(b);
	}
	function k(b, g) {
		return Kt$3(b, void 0, "message"), g ? Kt$3(e(b), void 0, "prehashed message") : b;
	}
	function O(b, g, x) {
		if (["recovered", "canonical"].some((V) => V in x)) throw new Error("sign() legacy options not supported");
		const { lowS: E, prehash: A, extraEntropy: w } = Hn$1(x, y);
		b = k(b, A);
		const B = H(b), I = re$2(i, g), N = [L(I), L(B)];
		if (w != null && w !== !1) {
			const V = w === !0 ? r(h.secretKey) : w;
			N.push(tt$3("extraEntropy", V));
		}
		const D = _t$3(...N), P = B;
		function $(V) {
			const q = Z(V);
			if (!i.isValidNot0(q)) return;
			const G = i.inv(q), M = t.BASE.multiply(q).toAffine(), Y = i.create(M.x);
			if (Y === Et$4) return;
			const Yt = i.create(G * i.create(P + Y * I));
			if (Yt === Et$4) return;
			let ce = (M.x === Y ? 0 : 2) | Number(M.y & ne$1), fe = Yt;
			return E && v(Yt) && (fe = i.neg(Yt), ce ^= 1), new R(Y, fe, ce);
		}
		return {
			seed: D,
			k2sig: $
		};
	}
	function T(b, g, x = {}) {
		b = tt$3("message", b);
		const { seed: E, k2sig: A } = O(b, g, x);
		return Ef(e.outputLen, i.BYTES, o)(E, A);
	}
	function C(b) {
		let g;
		const x = typeof b == "string" || Ne(b), E = !x && b !== null && typeof b == "object" && typeof b.r == "bigint" && typeof b.s == "bigint";
		if (!x && !E) throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		if (E) g = new R(b.r, b.s);
		else if (x) {
			try {
				g = R.fromBytes(tt$3("sig", b), "der");
			} catch (A) {
				if (!(A instanceof xt$3.Err)) throw A;
			}
			if (!g) try {
				g = R.fromBytes(tt$3("sig", b), "compact");
			} catch {
				return !1;
			}
		}
		return g || !1;
	}
	function _(b, g, x, E = {}) {
		const { lowS: A, prehash: w, format: B } = Hn$1(E, y);
		if (x = tt$3("publicKey", x), g = k(tt$3("message", g), w), "strict" in E) throw new Error("options.strict was renamed to lowS");
		const I = B === void 0 ? C(b) : R.fromBytes(tt$3("sig", b), B);
		if (I === !1) return !1;
		try {
			const N = t.fromBytes(x);
			if (A && I.hasHighS()) return !1;
			const { r: D, s: P } = I, $ = H(g), V = i.inv(P), q = i.create($ * V), G = i.create(D * V), M = t.BASE.multiplyUnsafe(q).add(N.multiplyUnsafe(G));
			return M.is0() ? !1 : i.create(M.x) === D;
		} catch {
			return !1;
		}
	}
	function p(b, g, x = {}) {
		const { prehash: E } = Hn$1(x, y);
		return g = k(g, E), R.fromBytes(b, "recovered").recoverPublicKey(g).toBytes();
	}
	return Object.freeze({
		keygen: u,
		getPublicKey: a,
		getSharedSecret: l,
		utils: d,
		lengths: h,
		Point: t,
		sign: T,
		verify: _,
		recoverPublicKey: p,
		Signature: R,
		hash: e
	});
}
function ta$1(t) {
	const e = {
		a: t.a,
		b: t.b,
		p: t.Fp.ORDER,
		n: t.n,
		h: t.h,
		Gx: t.Gx,
		Gy: t.Gy
	}, n = t.Fp;
	let r = t.allowedPrivateKeyLengths ? Array.from(new Set(t.allowedPrivateKeyLengths.map((i) => Math.ceil(i / 2)))) : void 0;
	return {
		CURVE: e,
		curveOpts: {
			Fp: n,
			Fn: Ht$3(e.n, {
				BITS: t.nBitLength,
				allowedLengths: r,
				modFromBytes: t.wrapPrivateKey
			}),
			allowInfinityPoint: t.allowInfinityPoint,
			endo: t.endo,
			isTorsionFree: t.isTorsionFree,
			clearCofactor: t.clearCofactor,
			fromBytes: t.fromBytes,
			toBytes: t.toBytes
		}
	};
}
function ea$1(t) {
	const { CURVE: e, curveOpts: n } = ta$1(t), r = {
		hmac: t.hmac,
		randomBytes: t.randomBytes,
		lowS: t.lowS,
		bits2int: t.bits2int,
		bits2int_modN: t.bits2int_modN
	};
	return {
		CURVE: e,
		curveOpts: n,
		hash: t.hash,
		ecdsaOpts: r
	};
}
function na(t, e) {
	const n = e.Point;
	return Object.assign({}, e, {
		ProjectivePoint: n,
		CURVE: Object.assign({}, t, ko$1(n.Fn.ORDER, n.Fn.BITS))
	});
}
function ra(t) {
	const { CURVE: e, curveOpts: n, hash: r, ecdsaOpts: o } = ea$1(t);
	return na(t, Qf(Xf(e, n), r, o));
}
function Dn$1(t, e) {
	const n = (r) => ra({
		...t,
		hash: r
	});
	return {
		...n(e),
		create: n
	};
}
var Xo$1 = {
	p: BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff"),
	n: BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"),
	h: BigInt(1),
	a: BigInt("0xffffffff00000001000000000000000000000000fffffffffffffffffffffffc"),
	b: BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),
	Gx: BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),
	Gy: BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5")
}, Jo$1 = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff"),
	n: BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973"),
	h: BigInt(1),
	a: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000fffffffc"),
	b: BigInt("0xb3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef"),
	Gx: BigInt("0xaa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7"),
	Gy: BigInt("0x3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f")
}, Qo$1 = {
	p: BigInt("0x1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
	n: BigInt("0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409"),
	h: BigInt(1),
	a: BigInt("0x1fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc"),
	b: BigInt("0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00"),
	Gx: BigInt("0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66"),
	Gy: BigInt("0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650")
}, oa = Ht$3(Xo$1.p), sa = Ht$3(Jo$1.p), ia = Ht$3(Qo$1.p), ca = Dn$1({
	...Xo$1,
	Fp: oa,
	lowS: !1
}, $e$2);
Dn$1({
	...Jo$1,
	Fp: sa,
	lowS: !1
}, yc), Dn$1({
	...Qo$1,
	Fp: ia,
	lowS: !1,
	allowedPrivateKeyLengths: [
		130,
		131,
		132
	]
}, bc);
var fa = ca, Vn$1 = "base10", rt$1 = "base16", oe$2 = "base64pad", Ge$2 = "base64url", se$1 = "utf8", aa = 0, ts$1 = 1, ve$2 = 12, Kn$1 = 32;
function ua() {
	const t = kn$1.utils.randomPrivateKey(), e = kn$1.getPublicKey(t);
	return {
		privateKey: toString(t, rt$1),
		publicKey: toString(e, rt$1)
	};
}
function la() {
	return toString(Mt$3(Kn$1), rt$1);
}
function da(t, e) {
	return toString(vf(Pe$2, kn$1.getSharedSecret(fromString$1(t, rt$1), fromString$1(e, rt$1)), void 0, void 0, Kn$1), rt$1);
}
function ha(t) {
	return toString(Pe$2(fromString$1(t, rt$1)), rt$1);
}
function pa(t) {
	return toString(Pe$2(fromString$1(t, se$1)), rt$1);
}
function qn$1(t) {
	return fromString$1(`${t}`, Vn$1);
}
function Zt$3(t) {
	return Number(toString(t, Vn$1));
}
function es$1(t) {
	return t.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function ns$1(t) {
	const e = t.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - e.length % 4) % 4;
	return e + "=".repeat(n);
}
function ga(t) {
	const e = qn$1(typeof t.type < "u" ? t.type : 0);
	if (Zt$3(e) === 1 && typeof t.senderPublicKey > "u") throw new Error("Missing sender public key for type 1 envelope");
	const n = typeof t.senderPublicKey < "u" ? fromString$1(t.senderPublicKey, rt$1) : void 0, r = typeof t.iv < "u" ? fromString$1(t.iv, rt$1) : Mt$3(ve$2), i = Fn$1({
		type: e,
		sealed: xo$1(fromString$1(t.symKey, rt$1), r).encrypt(fromString$1(t.message, se$1)),
		iv: r,
		senderPublicKey: n
	});
	return t.encoding === "base64url" ? es$1(i) : i;
}
function ba(t) {
	const e = fromString$1(t.symKey, rt$1), { sealed: n, iv: r } = ze$1({
		encoded: t.encoded,
		encoding: t.encoding
	}), o = xo$1(e, r).decrypt(n);
	if (o === null) throw new Error("Failed to decrypt");
	return toString(o, se$1);
}
function ya(t, e) {
	const n = qn$1(2), r = Mt$3(ve$2), s = Fn$1({
		type: n,
		sealed: fromString$1(t, se$1),
		iv: r
	});
	return e === "base64url" ? es$1(s) : s;
}
function ma(t, e) {
	const { sealed: n } = ze$1({
		encoded: t,
		encoding: e
	});
	return toString(n, se$1);
}
function Fn$1(t) {
	if (Zt$3(t.type) === 2) return toString(concat$1([t.type, t.sealed]), oe$2);
	if (Zt$3(t.type) === 1) {
		if (typeof t.senderPublicKey > "u") throw new Error("Missing sender public key for type 1 envelope");
		return toString(concat$1([
			t.type,
			t.senderPublicKey,
			t.iv,
			t.sealed
		]), oe$2);
	}
	return toString(concat$1([
		t.type,
		t.iv,
		t.sealed
	]), oe$2);
}
function ze$1(t) {
	const n = fromString$1((t.encoding || "base64pad") === "base64url" ? ns$1(t.encoded) : t.encoded, oe$2), r = n.slice(aa, ts$1), o = ts$1;
	if (Zt$3(r) === 1) {
		const f = 33, u = 45, a = n.slice(o, f), l = n.slice(f, u);
		return {
			type: r,
			sealed: n.slice(u),
			iv: l,
			senderPublicKey: a
		};
	}
	if (Zt$3(r) === 2) return {
		type: r,
		sealed: n.slice(o),
		iv: Mt$3(ve$2)
	};
	const s = 13, i = n.slice(o, s);
	return {
		type: r,
		sealed: n.slice(s),
		iv: i
	};
}
function wa(t, e) {
	const n = ze$1({
		encoded: t,
		encoding: e?.encoding
	});
	return rs({
		type: Zt$3(n.type),
		senderPublicKey: typeof n.senderPublicKey < "u" ? toString(n.senderPublicKey, rt$1) : void 0,
		receiverPublicKey: e?.receiverPublicKey
	});
}
function rs(t) {
	const e = t?.type || 0;
	if (e === 1) {
		if (typeof t?.senderPublicKey > "u") throw new Error("missing sender public key");
		if (typeof t?.receiverPublicKey > "u") throw new Error("missing receiver public key");
	}
	return {
		type: e,
		senderPublicKey: t?.senderPublicKey,
		receiverPublicKey: t?.receiverPublicKey
	};
}
function va(t) {
	return t.type === 1 && typeof t.senderPublicKey == "string" && typeof t.receiverPublicKey == "string";
}
function xa(t) {
	return t.type === 2;
}
function os(t) {
	const e = Buffer.from(t.x, "base64"), n = Buffer.from(t.y, "base64");
	return concat$1([
		new Uint8Array([4]),
		e,
		n
	]);
}
function Ea(t, e) {
	const [n, r, o] = t.split("."), s = Buffer.from(ns$1(o), "base64");
	if (s.length !== 64) throw new Error("Invalid signature length");
	const i = s.slice(0, 32), c = s.slice(32, 64), u = Pe$2(`${n}.${r}`), a = os(e);
	if (!fa.verify(concat$1([i, c]), u, a)) throw new Error("Invalid signature");
	return sn$1(t).payload;
}
function Ba(t) {
	return t?.relay || { protocol: "irn" };
}
function Aa(t) {
	const e = C$6[t];
	if (typeof e > "u") throw new Error(`Relay Protocol not supported: ${t}`);
	return e;
}
var Ia = Object.defineProperty, Sa = Object.defineProperties, Oa = Object.getOwnPropertyDescriptors, is$1 = Object.getOwnPropertySymbols, Na = Object.prototype.hasOwnProperty, Ua = Object.prototype.propertyIsEnumerable, cs = (t, e, n) => e in t ? Ia(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : t[e] = n, Zn$1 = (t, e) => {
	for (var n in e || (e = {})) Na.call(e, n) && cs(t, n, e[n]);
	if (is$1) for (var n of is$1(e)) Ua.call(e, n) && cs(t, n, e[n]);
	return t;
}, _a = (t, e) => Sa(t, Oa(e));
function fs(t, e = "-") {
	const n = {}, r = "relay" + e;
	return Object.keys(t).forEach((o) => {
		if (o.startsWith(r)) {
			const s = o.replace(r, "");
			n[s] = t[o];
		}
	}), n;
}
function Ra(t) {
	if (!t.includes("wc:")) {
		const u = cn$1(t);
		u != null && u.includes("wc:") && (t = u);
	}
	t = t.includes("wc://") ? t.replace("wc://", "") : t, t = t.includes("wc:") ? t.replace("wc:", "") : t;
	const e = t.indexOf(":"), n = t.indexOf("?") !== -1 ? t.indexOf("?") : void 0, r = t.substring(0, e), o = t.substring(e + 1, n).split("@"), s = typeof n < "u" ? t.substring(n) : "", i = new URLSearchParams(s), c = Object.fromEntries(i.entries()), f = typeof c.methods == "string" ? c.methods.split(",") : void 0;
	return {
		protocol: r,
		topic: as(o[0]),
		version: parseInt(o[1], 10),
		symKey: c.symKey,
		relay: fs(c),
		methods: f,
		expiryTimestamp: c.expiryTimestamp ? parseInt(c.expiryTimestamp, 10) : void 0
	};
}
function as(t) {
	return t.startsWith("//") ? t.substring(2) : t;
}
function us$1(t, e = "-") {
	const n = "relay", r = {};
	return Object.keys(t).forEach((o) => {
		const s = o, i = n + e + s;
		t[s] && (r[i] = t[s]);
	}), r;
}
function $a(t) {
	const e = new URLSearchParams(), n = Zn$1(Zn$1(_a(Zn$1({}, us$1(t.relay)), { symKey: t.symKey }), t.expiryTimestamp && { expiryTimestamp: t.expiryTimestamp.toString() }), t.methods && { methods: t.methods.join(",") });
	return Object.entries(n).sort(([r], [o]) => r.localeCompare(o)).forEach(([r, o]) => {
		o !== void 0 && e.append(r, String(o));
	}), `${t.protocol}:${t.topic}@${t.version}?${e}`;
}
function Ta(t, e, n) {
	return `${t}?wc_ev=${n}&topic=${e}`;
}
var Ca = Object.defineProperty, ja = Object.defineProperties, La = Object.getOwnPropertyDescriptors, ls = Object.getOwnPropertySymbols, ka = Object.prototype.hasOwnProperty, Pa = Object.prototype.propertyIsEnumerable, ds = (t, e, n) => e in t ? Ca(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : t[e] = n, Ha = (t, e) => {
	for (var n in e || (e = {})) ka.call(e, n) && ds(t, n, e[n]);
	if (ls) for (var n of ls(e)) Pa.call(e, n) && ds(t, n, e[n]);
	return t;
}, Da = (t, e) => ja(t, La(e));
function Gt$3(t) {
	const e = [];
	return t.forEach((n) => {
		const [r, o] = n.split(":");
		e.push(`${r}:${o}`);
	}), e;
}
function hs(t) {
	const e = [];
	return Object.values(t).forEach((n) => {
		e.push(...Gt$3(n.accounts));
	}), e;
}
function ps(t, e) {
	const n = [];
	return Object.values(t).forEach((r) => {
		Gt$3(r.accounts).includes(e) && n.push(...r.methods);
	}), n;
}
function gs(t, e) {
	const n = [];
	return Object.values(t).forEach((r) => {
		Gt$3(r.accounts).includes(e) && n.push(...r.events);
	}), n;
}
function Gn$1(t) {
	return t.includes(":");
}
function bs$1(t) {
	return Gn$1(t) ? t.split(":")[0] : t;
}
function xe$2(t) {
	var e, n, r;
	const o = {};
	if (!Ye$2(t)) return o;
	for (const [s, i] of Object.entries(t)) {
		const c = Gn$1(s) ? [s] : i.chains, f = i.methods || [], u = i.events || [], a = bs$1(s);
		o[a] = Da(Ha({}, o[a]), {
			chains: ut$2(c, (e = o[a]) == null ? void 0 : e.chains),
			methods: ut$2(f, (n = o[a]) == null ? void 0 : n.methods),
			events: ut$2(u, (r = o[a]) == null ? void 0 : r.events)
		});
	}
	return o;
}
function ys(t) {
	const e = {};
	return t?.forEach((n) => {
		var r;
		const [o, s] = n.split(":");
		e[o] || (e[o] = {
			accounts: [],
			chains: [],
			events: [],
			methods: []
		}), e[o].accounts.push(n), (r = e[o].chains) == null || r.push(`${o}:${s}`);
	}), e;
}
function Ka(t, e) {
	e = e.map((r) => r.replace("did:pkh:", ""));
	const n = ys(e);
	for (const [r, o] of Object.entries(n)) o.methods ? o.methods = ut$2(o.methods, t) : o.methods = t, o.events = ["chainChanged", "accountsChanged"];
	return n;
}
function qa(t, e) {
	var n, r, o, s, i, c;
	const f = xe$2(t), u = xe$2(e), a = {}, l = Object.keys(f).concat(Object.keys(u));
	for (const d of l) a[d] = {
		chains: ut$2((n = f[d]) == null ? void 0 : n.chains, (r = u[d]) == null ? void 0 : r.chains),
		methods: ut$2((o = f[d]) == null ? void 0 : o.methods, (s = u[d]) == null ? void 0 : s.methods),
		events: ut$2((i = f[d]) == null ? void 0 : i.events, (c = u[d]) == null ? void 0 : c.events)
	};
	return a;
}
var ms$1 = {
	INVALID_METHOD: {
		message: "Invalid method.",
		code: 1001
	},
	INVALID_EVENT: {
		message: "Invalid event.",
		code: 1002
	},
	INVALID_UPDATE_REQUEST: {
		message: "Invalid update request.",
		code: 1003
	},
	INVALID_EXTEND_REQUEST: {
		message: "Invalid extend request.",
		code: 1004
	},
	INVALID_SESSION_SETTLE_REQUEST: {
		message: "Invalid session settle request.",
		code: 1005
	},
	UNAUTHORIZED_METHOD: {
		message: "Unauthorized method.",
		code: 3001
	},
	UNAUTHORIZED_EVENT: {
		message: "Unauthorized event.",
		code: 3002
	},
	UNAUTHORIZED_UPDATE_REQUEST: {
		message: "Unauthorized update request.",
		code: 3003
	},
	UNAUTHORIZED_EXTEND_REQUEST: {
		message: "Unauthorized extend request.",
		code: 3004
	},
	USER_REJECTED: {
		message: "User rejected.",
		code: 5e3
	},
	USER_REJECTED_CHAINS: {
		message: "User rejected chains.",
		code: 5001
	},
	USER_REJECTED_METHODS: {
		message: "User rejected methods.",
		code: 5002
	},
	USER_REJECTED_EVENTS: {
		message: "User rejected events.",
		code: 5003
	},
	UNSUPPORTED_CHAINS: {
		message: "Unsupported chains.",
		code: 5100
	},
	UNSUPPORTED_METHODS: {
		message: "Unsupported methods.",
		code: 5101
	},
	UNSUPPORTED_EVENTS: {
		message: "Unsupported events.",
		code: 5102
	},
	UNSUPPORTED_ACCOUNTS: {
		message: "Unsupported accounts.",
		code: 5103
	},
	UNSUPPORTED_NAMESPACE_KEY: {
		message: "Unsupported namespace key.",
		code: 5104
	},
	USER_DISCONNECTED: {
		message: "User disconnected.",
		code: 6e3
	},
	SESSION_SETTLEMENT_FAILED: {
		message: "Session settlement failed.",
		code: 7e3
	},
	WC_METHOD_UNSUPPORTED: {
		message: "Unsupported wc_ method.",
		code: 10001
	}
}, ws$1 = {
	NOT_INITIALIZED: {
		message: "Not initialized.",
		code: 1
	},
	NO_MATCHING_KEY: {
		message: "No matching key.",
		code: 2
	},
	RESTORE_WILL_OVERRIDE: {
		message: "Restore will override.",
		code: 3
	},
	RESUBSCRIBED: {
		message: "Resubscribed.",
		code: 4
	},
	MISSING_OR_INVALID: {
		message: "Missing or invalid.",
		code: 5
	},
	EXPIRED: {
		message: "Expired.",
		code: 6
	},
	UNKNOWN_TYPE: {
		message: "Unknown type.",
		code: 7
	},
	MISMATCHED_TOPIC: {
		message: "Mismatched topic.",
		code: 8
	},
	NON_CONFORMING_NAMESPACES: {
		message: "Non conforming namespaces.",
		code: 9
	}
};
function Bt$3(t, e) {
	const { message: n, code: r } = ws$1[t];
	return {
		message: e ? `${n} ${e}` : n,
		code: r
	};
}
function zt$3(t, e) {
	const { message: n, code: r } = ms$1[t];
	return {
		message: e ? `${n} ${e}` : n,
		code: r
	};
}
function Ee$1(t, e) {
	return Array.isArray(t) ? typeof e < "u" && t.length ? t.every(e) : !0 : !1;
}
function Ye$2(t) {
	return Object.getPrototypeOf(t) === Object.prototype && Object.keys(t).length;
}
function Dt$2(t) {
	return typeof t > "u";
}
function ft$2(t, e) {
	return e && Dt$2(t) ? !0 : typeof t == "string" && !!t.trim().length;
}
function We$2(t, e) {
	return e && Dt$2(t) ? !0 : typeof t == "number" && !isNaN(t);
}
function Fa(t, e) {
	const { requiredNamespaces: n } = e, r = Object.keys(t.namespaces), o = Object.keys(n);
	let s = !0;
	return It$4(o, r) ? (r.forEach((i) => {
		const { accounts: c, methods: f, events: u } = t.namespaces[i], a = Gt$3(c), l = n[i];
		(!It$4(Ie$1(i, l), a) || !It$4(l.methods, f) || !It$4(l.events, u)) && (s = !1);
	}), s) : !1;
}
function Be$2(t) {
	return ft$2(t, !1) && t.includes(":") ? t.split(":").length === 2 : !1;
}
function vs$1(t) {
	if (ft$2(t, !1) && t.includes(":")) {
		const e = t.split(":");
		if (e.length === 3) {
			const n = e[0] + ":" + e[1];
			return !!e[2] && Be$2(n);
		}
	}
	return !1;
}
function Za(t) {
	function e(n) {
		try {
			return typeof new URL(n) < "u";
		} catch {
			return !1;
		}
	}
	try {
		if (ft$2(t, !1)) {
			if (e(t)) return !0;
			return e(cn$1(t));
		}
	} catch {}
	return !1;
}
function Ga(t) {
	var e;
	return (e = t?.proposer) == null ? void 0 : e.publicKey;
}
function za(t) {
	return t?.topic;
}
function Ya(t, e) {
	let n = null;
	return ft$2(t?.publicKey, !1) || (n = Bt$3("MISSING_OR_INVALID", `${e} controller public key should be a string`)), n;
}
function zn$1(t) {
	let e = !0;
	return Ee$1(t) ? t.length && (e = t.every((n) => ft$2(n, !1))) : e = !1, e;
}
function xs$1(t, e, n) {
	let r = null;
	return Ee$1(e) && e.length ? e.forEach((o) => {
		r || Be$2(o) || (r = zt$3("UNSUPPORTED_CHAINS", `${n}, chain ${o} should be a string and conform to "namespace:chainId" format`));
	}) : Be$2(t) || (r = zt$3("UNSUPPORTED_CHAINS", `${n}, chains must be defined as "namespace:chainId" e.g. "eip155:1": {...} in the namespace key OR as an array of CAIP-2 chainIds e.g. eip155: { chains: ["eip155:1", "eip155:5"] }`)), r;
}
function Es(t, e, n) {
	let r = null;
	return Object.entries(t).forEach(([o, s]) => {
		if (r) return;
		const i = xs$1(o, Ie$1(o, s), `${e} ${n}`);
		i && (r = i);
	}), r;
}
function Bs(t, e) {
	let n = null;
	return Ee$1(t) ? t.forEach((r) => {
		n || vs$1(r) || (n = zt$3("UNSUPPORTED_ACCOUNTS", `${e}, account ${r} should be a string and conform to "namespace:chainId:address" format`));
	}) : n = zt$3("UNSUPPORTED_ACCOUNTS", `${e}, accounts should be an array of strings conforming to "namespace:chainId:address" format`), n;
}
function As$1(t, e) {
	let n = null;
	return Object.values(t).forEach((r) => {
		if (n) return;
		const o = Bs(r?.accounts, `${e} namespace`);
		o && (n = o);
	}), n;
}
function Is$1(t, e) {
	let n = null;
	return zn$1(t?.methods) ? zn$1(t?.events) || (n = zt$3("UNSUPPORTED_EVENTS", `${e}, events should be an array of strings or empty array for no events`)) : n = zt$3("UNSUPPORTED_METHODS", `${e}, methods should be an array of strings or empty array for no methods`), n;
}
function Yn$1(t, e) {
	let n = null;
	return Object.values(t).forEach((r) => {
		if (n) return;
		const o = Is$1(r, `${e}, namespace`);
		o && (n = o);
	}), n;
}
function Wa(t, e, n) {
	let r = null;
	if (t && Ye$2(t)) {
		const o = Yn$1(t, e);
		o && (r = o);
		const s = Es(t, e, n);
		s && (r = s);
	} else r = Bt$3("MISSING_OR_INVALID", `${e}, ${n} should be an object with data`);
	return r;
}
function Ss$1(t, e) {
	let n = null;
	if (t && Ye$2(t)) {
		const r = Yn$1(t, e);
		r && (n = r);
		const o = As$1(t, e);
		o && (n = o);
	} else n = Bt$3("MISSING_OR_INVALID", `${e}, namespaces should be an object with data`);
	return n;
}
function Os$1(t) {
	return ft$2(t.protocol, !0);
}
function Xa(t, e) {
	let n = !1;
	return e && !t ? n = !0 : t && Ee$1(t) && t.length && t.forEach((r) => {
		n = Os$1(r);
	}), n;
}
function Ja(t) {
	return typeof t == "number";
}
function Qa(t) {
	return typeof t < "u" && true;
}
function tu(t) {
	return !(!t || typeof t != "object" || !t.code || !We$2(t.code, !1) || !t.message || !ft$2(t.message, !1));
}
function eu(t) {
	return !(Dt$2(t) || !ft$2(t.method, !1));
}
function nu(t) {
	return !(Dt$2(t) || Dt$2(t.result) && Dt$2(t.error) || !We$2(t.id, !1) || !ft$2(t.jsonrpc, !1));
}
function ru(t) {
	return !(Dt$2(t) || !ft$2(t.name, !1));
}
function ou(t, e) {
	return !(!Be$2(e) || !hs(t).includes(e));
}
function su(t, e, n) {
	return ft$2(n, !1) ? ps(t, e).includes(n) : !1;
}
function iu(t, e, n) {
	return ft$2(n, !1) ? gs(t, e).includes(n) : !1;
}
function Ns$1(t, e, n) {
	let r = null;
	const o = cu(t), s = fu(e), i = Object.keys(o), c = Object.keys(s), f = Us$1(Object.keys(t)), u = Us$1(Object.keys(e)), a = f.filter((l) => !u.includes(l));
	return a.length && (r = Bt$3("NON_CONFORMING_NAMESPACES", `${n} namespaces keys don't satisfy requiredNamespaces.
      Required: ${a.toString()}
      Received: ${Object.keys(e).toString()}`)), It$4(i, c) || (r = Bt$3("NON_CONFORMING_NAMESPACES", `${n} namespaces chains don't satisfy required namespaces.
      Required: ${i.toString()}
      Approved: ${c.toString()}`)), Object.keys(e).forEach((l) => {
		if (!l.includes(":") || r) return;
		const d = Gt$3(e[l].accounts);
		d.includes(l) || (r = Bt$3("NON_CONFORMING_NAMESPACES", `${n} namespaces accounts don't satisfy namespace accounts for ${l}
        Required: ${l}
        Approved: ${d.toString()}`));
	}), i.forEach((l) => {
		r || (It$4(o[l].methods, s[l].methods) ? It$4(o[l].events, s[l].events) || (r = Bt$3("NON_CONFORMING_NAMESPACES", `${n} namespaces events don't satisfy namespace events for ${l}`)) : r = Bt$3("NON_CONFORMING_NAMESPACES", `${n} namespaces methods don't satisfy namespace methods for ${l}`));
	}), r;
}
function cu(t) {
	const e = {};
	return Object.keys(t).forEach((n) => {
		var r;
		n.includes(":") ? e[n] = t[n] : (r = t[n].chains) == null || r.forEach((o) => {
			e[o] = {
				methods: t[n].methods,
				events: t[n].events
			};
		});
	}), e;
}
function Us$1(t) {
	return [...new Set(t.map((e) => e.includes(":") ? e.split(":")[0] : e))];
}
function fu(t) {
	const e = {};
	return Object.keys(t).forEach((n) => {
		if (n.includes(":")) e[n] = t[n];
		else Gt$3(t[n].accounts)?.forEach((o) => {
			e[o] = {
				accounts: t[n].accounts.filter((s) => s.includes(`${o}:`)),
				methods: t[n].methods,
				events: t[n].events
			};
		});
	}), e;
}
function au(t, e) {
	return We$2(t, !1) && t <= e.max && t >= e.min;
}
function uu() {
	const t = Vt$3();
	return new Promise((e) => {
		switch (t) {
			case et$3.browser:
				e(_s());
				break;
			case et$3.reactNative:
				e(Rs$1());
				break;
			case et$3.node:
				e($s$1());
				break;
			default: e(!0);
		}
	});
}
function _s() {
	return Wt$3() && navigator?.onLine;
}
async function Rs$1() {
	if (At$2() && typeof global < "u" && global != null && global.NetInfo) return (await (global == null ? void 0 : global.NetInfo.fetch()))?.isConnected;
	return !0;
}
function $s$1() {
	return !0;
}
function lu(t) {
	switch (Vt$3()) {
		case et$3.browser:
			Ts$1(t);
			break;
		case et$3.reactNative:
			Cs$1(t);
			break;
		case et$3.node: break;
	}
}
function Ts$1(t) {
	!At$2() && Wt$3() && (window.addEventListener("online", () => t(!0)), window.addEventListener("offline", () => t(!1)));
}
function Cs$1(t) {
	At$2() && typeof global < "u" && global != null && global.NetInfo && global?.NetInfo.addEventListener((e) => t(e?.isConnected));
}
function du() {
	var t;
	return Wt$3() && (0, import_cjs$1.getDocument)() ? ((t = (0, import_cjs$1.getDocument)()) == null ? void 0 : t.visibilityState) === "visible" : !0;
}
var Wn$1 = {};
var hu = class {
	static get(e) {
		return Wn$1[e];
	}
	static set(e, n) {
		Wn$1[e] = n;
	}
	static delete(e) {
		delete Wn$1[e];
	}
};
function js$1(t) {
	const e = esm_default.decode(t);
	if (e.length < 33) throw new Error("Too short to contain a public key");
	return e.slice(1, 33);
}
function Ls$1({ publicKey: t, signature: e, payload: n }) {
	var r;
	const o = Xn$1(n.method), s = 128 | parseInt(((r = n.version) == null ? void 0 : r.toString()) || "4"), i = gu(n.address), c = n.era === "00" ? new Uint8Array([0]) : Xn$1(n.era);
	if (c.length !== 1 && c.length !== 2) throw new Error("Invalid era length");
	const f = parseInt(n.nonce, 16), u = new Uint8Array([f & 255, f >> 8 & 255]), l = yu(BigInt(`0x${pu(n.tip)}`)), d = new Uint8Array([
		0,
		...t,
		i,
		...e,
		...c,
		...u,
		...l,
		...o
	]), h = bu(d.length + 1);
	return new Uint8Array([
		...h,
		s,
		...d
	]);
}
function ks$1(t) {
	const n = (0, import_blakejs.blake2b)(Xn$1(t), void 0, 32);
	return "0x" + Buffer.from(n).toString("hex");
}
function Xn$1(t) {
	return new Uint8Array(t.replace(/^0x/, "").match(/.{1,2}/g).map((e) => parseInt(e, 16)));
}
function pu(t) {
	return t.startsWith("0x") ? t.slice(2) : t;
}
function gu(t) {
	const e = esm_default.decode(t)[0];
	return e === 42 ? 0 : e === 60 ? 2 : 1;
}
function bu(t) {
	if (t < 64) return new Uint8Array([t << 2]);
	if (t < 16384) {
		const e = t << 2 | 1;
		return new Uint8Array([e & 255, e >> 8 & 255]);
	} else if (t < 1 << 30) {
		const e = t << 2 | 2;
		return new Uint8Array([
			e & 255,
			e >> 8 & 255,
			e >> 16 & 255,
			e >> 24 & 255
		]);
	} else throw new Error("Compact encoding > 2^30 not supported");
}
function yu(t) {
	if (t < BigInt(1) << BigInt(6)) return new Uint8Array([Number(t << BigInt(2))]);
	if (t < BigInt(1) << BigInt(14)) {
		const e = t << BigInt(2) | BigInt(1);
		return new Uint8Array([Number(e & BigInt(255)), Number(e >> BigInt(8) & BigInt(255))]);
	} else if (t < BigInt(1) << BigInt(30)) {
		const e = t << BigInt(2) | BigInt(2);
		return new Uint8Array([
			Number(e & BigInt(255)),
			Number(e >> BigInt(8) & BigInt(255)),
			Number(e >> BigInt(16) & BigInt(255)),
			Number(e >> BigInt(24) & BigInt(255))
		]);
	} else throw new Error("BigInt compact encoding not supported > 2^30");
}
function mu(t) {
	const e = Uint8Array.from(Buffer.from(t.signature, "hex")), r = Ls$1({
		publicKey: js$1(t.transaction.address),
		signature: e,
		payload: t.transaction
	});
	return ks$1(Buffer.from(r).toString("hex"));
}
function wu({ logger: t, name: e }) {
	const n = typeof t == "string" ? Y$2({ opts: {
		level: t,
		name: e
	} }).logger : t;
	return n.level = typeof t == "string" ? t : t.level, n;
}
//#endregion
//#region node_modules/@walletconnect/types/dist/index.js
var a = Object.defineProperty, u = (e, s, r) => s in e ? a(e, s, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: r
}) : e[s] = r, c$1 = (e, s, r) => u(e, typeof s != "symbol" ? s + "" : s, r);
var h = class extends IEvents {
	constructor(s) {
		super(), this.opts = s, c$1(this, "protocol", "wc"), c$1(this, "version", 2);
	}
};
var p$2 = Object.defineProperty, b$2 = (e, s, r) => s in e ? p$2(e, s, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: r
}) : e[s] = r, v$3 = (e, s, r) => b$2(e, typeof s != "symbol" ? s + "" : s, r);
var I$1 = class extends IEvents {
	constructor(s, r) {
		super(), this.core = s, this.logger = r, v$3(this, "records", /* @__PURE__ */ new Map());
	}
};
var y$1 = class {
	constructor(s, r) {
		this.logger = s, this.core = r;
	}
};
var m$1 = class extends IEvents {
	constructor(s, r) {
		super(), this.relayer = s, this.logger = r;
	}
};
var d$2 = class extends IEvents {
	constructor(s) {
		super();
	}
};
var f$3 = class {
	constructor(s, r, t, q) {
		this.core = s, this.logger = r, this.name = t;
	}
};
var P$3 = class extends IEvents {
	constructor(s, r) {
		super(), this.relayer = s, this.logger = r;
	}
};
var S$2 = class extends IEvents {
	constructor(s, r) {
		super(), this.core = s, this.logger = r;
	}
};
var M$3 = class {
	constructor(s, r, t) {
		this.core = s, this.logger = r, this.store = t;
	}
};
var O$2 = class {
	constructor(s, r) {
		this.projectId = s, this.logger = r;
	}
};
var R$3 = class {
	constructor(s, r, t) {
		this.core = s, this.logger = r, this.telemetryEnabled = t;
	}
};
var T$2 = Object.defineProperty, k = (e, s, r) => s in e ? T$2(e, s, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: r
}) : e[s] = r, i = (e, s, r) => k(e, typeof s != "symbol" ? s + "" : s, r);
var J$3 = class {
	constructor(s) {
		this.opts = s, i(this, "protocol", "wc"), i(this, "version", 2);
	}
};
var V$2 = class {
	constructor(s) {
		this.client = s;
	}
}, ge$1 = "core", W$3 = `wc@2:${ge$1}:`, Et$3 = {
	name: ge$1,
	logger: "error"
}, It$3 = { database: ":memory:" }, Tt$1 = "crypto", Me$2 = "client_ed25519_seed", Ct$1 = import_cjs.ONE_DAY, Pt$2 = "keychain", Ot$3 = "messages", At$1 = import_cjs.SIX_HOURS, xt$2 = "publisher", $t$2 = "error", zt$2 = "relayer", C$3 = {
	message: "relayer_message",
	message_ack: "relayer_message_ack",
	connect: "relayer_connect",
	disconnect: "relayer_disconnect",
	error: "relayer_error",
	connection_stalled: "relayer_connection_stalled",
	transport_closed: "relayer_transport_closed",
	publish: "relayer_publish"
}, M$2 = {
	payload: "payload",
	connect: "connect",
	disconnect: "disconnect",
	error: "error"
}, Pe$1 = "2.22.4", ee$1 = {
	link_mode: "link_mode",
	relay: "relay"
}, ye$1 = {
	inbound: "inbound",
	outbound: "outbound"
}, Ut$2 = "WALLETCONNECT_CLIENT_ID", j$2 = {
	created: "subscription_created",
	deleted: "subscription_deleted",
	expired: "subscription_expired",
	disabled: "subscription_disabled",
	sync: "subscription_sync",
	resubscribed: "subscription_resubscribed"
};
import_cjs.THIRTY_DAYS;
//#endregion
//#region node_modules/@walletconnect/core/dist/index.js
var Ft$2 = "subscription";
import_cjs.FIVE_SECONDS * 1e3;
var Kt$2 = "pairing";
import_cjs.THIRTY_DAYS;
var oe$1 = {
	wc_pairingDelete: {
		req: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1e3
		},
		res: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1001
		}
	},
	wc_pairingPing: {
		req: {
			ttl: import_cjs.THIRTY_SECONDS,
			prompt: !1,
			tag: 1002
		},
		res: {
			ttl: import_cjs.THIRTY_SECONDS,
			prompt: !1,
			tag: 1003
		}
	},
	unregistered_method: {
		req: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 0
		},
		res: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 0
		}
	}
}, ae$1 = {
	create: "pairing_create",
	expire: "pairing_expire",
	delete: "pairing_delete",
	ping: "pairing_ping"
}, V$1 = {
	created: "history_created",
	updated: "history_updated",
	deleted: "history_deleted",
	sync: "history_sync"
}, Vt$2 = "history", Gt$2 = "expirer", q$1 = {
	created: "expirer_created",
	deleted: "expirer_deleted",
	expired: "expirer_expired",
	sync: "expirer_sync"
};
import_cjs.ONE_DAY;
var Ht$2 = "verify-api", ir = "https://verify.walletconnect.com", Yt$2 = "https://verify.walletconnect.org", Jt$2 = `${Yt$2}/v3`, Xt$2 = [ir, Yt$2], Zt$2 = "echo", Qt$2 = "https://echo.walletconnect.com", Y$1 = {
	pairing_started: "pairing_started",
	pairing_uri_validation_success: "pairing_uri_validation_success",
	pairing_uri_not_expired: "pairing_uri_not_expired",
	store_new_pairing: "store_new_pairing",
	subscribing_pairing_topic: "subscribing_pairing_topic",
	subscribe_pairing_topic_success: "subscribe_pairing_topic_success",
	existing_pairing: "existing_pairing",
	pairing_not_expired: "pairing_not_expired",
	emit_inactive_pairing: "emit_inactive_pairing",
	emit_session_proposal: "emit_session_proposal",
	subscribing_to_pairing_topic: "subscribing_to_pairing_topic"
}, X$1 = {
	no_wss_connection: "no_wss_connection",
	no_internet_connection: "no_internet_connection",
	malformed_pairing_uri: "malformed_pairing_uri",
	active_pairing_already_exists: "active_pairing_already_exists",
	subscribe_pairing_topic_failure: "subscribe_pairing_topic_failure",
	pairing_expired: "pairing_expired",
	proposal_expired: "proposal_expired",
	proposal_listener_not_found: "proposal_listener_not_found"
}, rr = {
	session_approve_started: "session_approve_started",
	proposal_not_expired: "proposal_not_expired",
	session_namespaces_validation_success: "session_namespaces_validation_success",
	create_session_topic: "create_session_topic",
	subscribing_session_topic: "subscribing_session_topic",
	subscribe_session_topic_success: "subscribe_session_topic_success",
	publishing_session_approve: "publishing_session_approve",
	session_approve_publish_success: "session_approve_publish_success",
	store_session: "store_session",
	publishing_session_settle: "publishing_session_settle",
	session_settle_publish_success: "session_settle_publish_success",
	session_request_response_started: "session_request_response_started",
	session_request_response_validation_success: "session_request_response_validation_success",
	session_request_response_publish_started: "session_request_response_publish_started"
}, nr = {
	no_internet_connection: "no_internet_connection",
	no_wss_connection: "no_wss_connection",
	proposal_expired: "proposal_expired",
	subscribe_session_topic_failure: "subscribe_session_topic_failure",
	session_approve_publish_failure: "session_approve_publish_failure",
	session_settle_publish_failure: "session_settle_publish_failure",
	session_approve_namespace_validation_failure: "session_approve_namespace_validation_failure",
	proposal_not_found: "proposal_not_found",
	session_request_response_validation_failure: "session_request_response_validation_failure",
	session_request_response_publish_failure: "session_request_response_publish_failure"
}, or = {
	authenticated_session_approve_started: "authenticated_session_approve_started",
	authenticated_session_not_expired: "authenticated_session_not_expired",
	chains_caip2_compliant: "chains_caip2_compliant",
	chains_evm_compliant: "chains_evm_compliant",
	create_authenticated_session_topic: "create_authenticated_session_topic",
	cacaos_verified: "cacaos_verified",
	store_authenticated_session: "store_authenticated_session",
	subscribing_authenticated_session_topic: "subscribing_authenticated_session_topic",
	subscribe_authenticated_session_topic_success: "subscribe_authenticated_session_topic_success",
	publishing_authenticated_session_approve: "publishing_authenticated_session_approve",
	authenticated_session_approve_publish_success: "authenticated_session_approve_publish_success"
}, ar = {
	no_internet_connection: "no_internet_connection",
	no_wss_connection: "no_wss_connection",
	missing_session_authenticate_request: "missing_session_authenticate_request",
	session_authenticate_request_expired: "session_authenticate_request_expired",
	chains_caip2_compliant_failure: "chains_caip2_compliant_failure",
	chains_evm_compliant_failure: "chains_evm_compliant_failure",
	invalid_cacao: "invalid_cacao",
	subscribe_authenticated_session_topic_failure: "subscribe_authenticated_session_topic_failure",
	authenticated_session_approve_publish_failure: "authenticated_session_approve_publish_failure",
	authenticated_session_pending_request_not_found: "authenticated_session_pending_request_not_found"
}, ei$1 = .1, ti$1 = "event-client", si$1 = "https://pulse.walletconnect.org/batch";
function cr(r, e) {
	if (r.length >= 255) throw new TypeError("Alphabet too long");
	for (var t = new Uint8Array(256), i = 0; i < t.length; i++) t[i] = 255;
	for (var s = 0; s < r.length; s++) {
		var n = r.charAt(s), o = n.charCodeAt(0);
		if (t[o] !== 255) throw new TypeError(n + " is ambiguous");
		t[o] = s;
	}
	var a = r.length, c = r.charAt(0), h = Math.log(a) / Math.log(256), l = Math.log(256) / Math.log(a);
	function g(u) {
		if (u instanceof Uint8Array || (ArrayBuffer.isView(u) ? u = new Uint8Array(u.buffer, u.byteOffset, u.byteLength) : Array.isArray(u) && (u = Uint8Array.from(u))), !(u instanceof Uint8Array)) throw new TypeError("Expected Uint8Array");
		if (u.length === 0) return "";
		for (var m = 0, D = 0, w = 0, E = u.length; w !== E && u[w] === 0;) w++, m++;
		for (var L = (E - w) * l + 1 >>> 0, I = new Uint8Array(L); w !== E;) {
			for (var k = u[w], T = 0, S = L - 1; (k !== 0 || T < D) && S !== -1; S--, T++) k += 256 * I[S] >>> 0, I[S] = k % a >>> 0, k = k / a >>> 0;
			if (k !== 0) throw new Error("Non-zero carry");
			D = T, w++;
		}
		for (var O = L - D; O !== L && I[O] === 0;) O++;
		for (var te = c.repeat(m); O < L; ++O) te += r.charAt(I[O]);
		return te;
	}
	function y(u) {
		if (typeof u != "string") throw new TypeError("Expected String");
		if (u.length === 0) return new Uint8Array();
		var m = 0;
		if (u[m] !== " ") {
			for (var D = 0, w = 0; u[m] === c;) D++, m++;
			for (var E = (u.length - m) * h + 1 >>> 0, L = new Uint8Array(E); u[m];) {
				var I = t[u.charCodeAt(m)];
				if (I === 255) return;
				for (var k = 0, T = E - 1; (I !== 0 || k < w) && T !== -1; T--, k++) I += a * L[T] >>> 0, L[T] = I % 256 >>> 0, I = I / 256 >>> 0;
				if (I !== 0) throw new Error("Non-zero carry");
				w = k, m++;
			}
			if (u[m] !== " ") {
				for (var S = E - w; S !== E && L[S] === 0;) S++;
				for (var O = new Uint8Array(D + (E - S)), te = D; S !== E;) O[te++] = L[S++];
				return O;
			}
		}
	}
	function _(u) {
		var m = y(u);
		if (m) return m;
		throw new Error(`Non-${e} character`);
	}
	return {
		encode: g,
		decodeUnsafe: y,
		decode: _
	};
}
var lr = cr;
var ri$1 = (r) => {
	if (r instanceof Uint8Array && r.constructor.name === "Uint8Array") return r;
	if (r instanceof ArrayBuffer) return new Uint8Array(r);
	if (ArrayBuffer.isView(r)) return new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
	throw new Error("Unknown type, must be binary type");
}, ur = (r) => new TextEncoder().encode(r), dr = (r) => new TextDecoder().decode(r);
var pr = class {
	constructor(e, t, i) {
		this.name = e, this.prefix = t, this.baseEncode = i;
	}
	encode(e) {
		if (e instanceof Uint8Array) return `${this.prefix}${this.baseEncode(e)}`;
		throw Error("Unknown type, must be binary type");
	}
};
var gr = class {
	constructor(e, t, i) {
		if (this.name = e, this.prefix = t, t.codePointAt(0) === void 0) throw new Error("Invalid prefix character");
		this.prefixCodePoint = t.codePointAt(0), this.baseDecode = i;
	}
	decode(e) {
		if (typeof e == "string") {
			if (e.codePointAt(0) !== this.prefixCodePoint) throw Error(`Unable to decode multibase string ${JSON.stringify(e)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);
			return this.baseDecode(e.slice(this.prefix.length));
		} else throw Error("Can only multibase decode strings");
	}
	or(e) {
		return ni$1(this, e);
	}
};
var yr = class {
	constructor(e) {
		this.decoders = e;
	}
	or(e) {
		return ni$1(this, e);
	}
	decode(e) {
		const t = e[0], i = this.decoders[t];
		if (i) return i.decode(e);
		throw RangeError(`Unable to decode multibase string ${JSON.stringify(e)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
	}
};
var ni$1 = (r, e) => new yr({
	...r.decoders || { [r.prefix]: r },
	...e.decoders || { [e.prefix]: e }
});
var br = class {
	constructor(e, t, i, s) {
		this.name = e, this.prefix = t, this.baseEncode = i, this.baseDecode = s, this.encoder = new pr(e, t, i), this.decoder = new gr(e, t, s);
	}
	encode(e) {
		return this.encoder.encode(e);
	}
	decode(e) {
		return this.decoder.decode(e);
	}
};
var Se$1 = ({ name: r, prefix: e, encode: t, decode: i }) => new br(r, e, t, i), me$2 = ({ prefix: r, name: e, alphabet: t }) => {
	const { encode: i, decode: s } = lr(t, e);
	return Se$1({
		prefix: r,
		name: e,
		encode: i,
		decode: (n) => ri$1(s(n))
	});
}, mr = (r, e, t, i) => {
	const s = {};
	for (let l = 0; l < e.length; ++l) s[e[l]] = l;
	let n = r.length;
	for (; r[n - 1] === "=";) --n;
	const o = new Uint8Array(n * t / 8 | 0);
	let a = 0, c = 0, h = 0;
	for (let l = 0; l < n; ++l) {
		const g = s[r[l]];
		if (g === void 0) throw new SyntaxError(`Non-${i} character`);
		c = c << t | g, a += t, a >= 8 && (a -= 8, o[h++] = 255 & c >> a);
	}
	if (a >= t || 255 & c << 8 - a) throw new SyntaxError("Unexpected end of data");
	return o;
}, fr = (r, e, t) => {
	const i = e[e.length - 1] === "=", s = (1 << t) - 1;
	let n = "", o = 0, a = 0;
	for (let c = 0; c < r.length; ++c) for (a = a << 8 | r[c], o += 8; o > t;) o -= t, n += e[s & a >> o];
	if (o && (n += e[s & a << t - o]), i) for (; n.length * t & 7;) n += "=";
	return n;
}, x$1 = ({ name: r, prefix: e, bitsPerChar: t, alphabet: i }) => Se$1({
	prefix: e,
	name: r,
	encode(s) {
		return fr(s, i, t);
	},
	decode(s) {
		return mr(s, i, t, r);
	}
}), Dr = Se$1({
	prefix: "\0",
	name: "identity",
	encode: (r) => dr(r),
	decode: (r) => ur(r)
});
var vr = Object.freeze({
	__proto__: null,
	identity: Dr
});
var _r = x$1({
	prefix: "0",
	name: "base2",
	alphabet: "01",
	bitsPerChar: 1
});
var wr = Object.freeze({
	__proto__: null,
	base2: _r
});
var Er = x$1({
	prefix: "7",
	name: "base8",
	alphabet: "01234567",
	bitsPerChar: 3
});
var Ir = Object.freeze({
	__proto__: null,
	base8: Er
});
var Tr = me$2({
	prefix: "9",
	name: "base10",
	alphabet: "0123456789"
});
var Cr = Object.freeze({
	__proto__: null,
	base10: Tr
});
var Pr = x$1({
	prefix: "f",
	name: "base16",
	alphabet: "0123456789abcdef",
	bitsPerChar: 4
}), Sr = x$1({
	prefix: "F",
	name: "base16upper",
	alphabet: "0123456789ABCDEF",
	bitsPerChar: 4
});
var Or = Object.freeze({
	__proto__: null,
	base16: Pr,
	base16upper: Sr
});
var Rr = x$1({
	prefix: "b",
	name: "base32",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567",
	bitsPerChar: 5
}), Ar = x$1({
	prefix: "B",
	name: "base32upper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
	bitsPerChar: 5
}), xr = x$1({
	prefix: "c",
	name: "base32pad",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
	bitsPerChar: 5
}), Nr = x$1({
	prefix: "C",
	name: "base32padupper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
	bitsPerChar: 5
}), $r = x$1({
	prefix: "v",
	name: "base32hex",
	alphabet: "0123456789abcdefghijklmnopqrstuv",
	bitsPerChar: 5
}), zr = x$1({
	prefix: "V",
	name: "base32hexupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
	bitsPerChar: 5
}), Lr = x$1({
	prefix: "t",
	name: "base32hexpad",
	alphabet: "0123456789abcdefghijklmnopqrstuv=",
	bitsPerChar: 5
}), kr = x$1({
	prefix: "T",
	name: "base32hexpadupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
	bitsPerChar: 5
}), jr = x$1({
	prefix: "h",
	name: "base32z",
	alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
	bitsPerChar: 5
});
var Ur = Object.freeze({
	__proto__: null,
	base32: Rr,
	base32upper: Ar,
	base32pad: xr,
	base32padupper: Nr,
	base32hex: $r,
	base32hexupper: zr,
	base32hexpad: Lr,
	base32hexpadupper: kr,
	base32z: jr
});
var Fr = me$2({
	prefix: "k",
	name: "base36",
	alphabet: "0123456789abcdefghijklmnopqrstuvwxyz"
}), Mr = me$2({
	prefix: "K",
	name: "base36upper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
});
var Kr = Object.freeze({
	__proto__: null,
	base36: Fr,
	base36upper: Mr
});
var Br = me$2({
	name: "base58btc",
	prefix: "z",
	alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
}), Vr = me$2({
	name: "base58flickr",
	prefix: "Z",
	alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
});
var qr = Object.freeze({
	__proto__: null,
	base58btc: Br,
	base58flickr: Vr
});
var Gr = x$1({
	prefix: "m",
	name: "base64",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
	bitsPerChar: 6
}), Wr = x$1({
	prefix: "M",
	name: "base64pad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	bitsPerChar: 6
}), Hr = x$1({
	prefix: "u",
	name: "base64url",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
	bitsPerChar: 6
}), Yr = x$1({
	prefix: "U",
	name: "base64urlpad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
	bitsPerChar: 6
});
var Jr = Object.freeze({
	__proto__: null,
	base64: Gr,
	base64pad: Wr,
	base64url: Hr,
	base64urlpad: Yr
});
var oi$1 = Array.from("🚀🪐☄🛰🌌🌑🌒🌓🌔🌕🌖🌗🌘🌍🌏🌎🐉☀💻🖥💾💿😂❤😍🤣😊🙏💕😭😘👍😅👏😁🔥🥰💔💖💙😢🤔😆🙄💪😉☺👌🤗💜😔😎😇🌹🤦🎉💞✌✨🤷😱😌🌸🙌😋💗💚😏💛🙂💓🤩😄😀🖤😃💯🙈👇🎶😒🤭❣😜💋👀😪😑💥🙋😞😩😡🤪👊🥳😥🤤👉💃😳✋😚😝😴🌟😬🙃🍀🌷😻😓⭐✅🥺🌈😈🤘💦✔😣🏃💐☹🎊💘😠☝😕🌺🎂🌻😐🖕💝🙊😹🗣💫💀👑🎵🤞😛🔴😤🌼😫⚽🤙☕🏆🤫👈😮🙆🍻🍃🐶💁😲🌿🧡🎁⚡🌞🎈❌✊👋😰🤨😶🤝🚶💰🍓💢🤟🙁🚨💨🤬✈🎀🍺🤓😙💟🌱😖👶🥴▶➡❓💎💸⬇😨🌚🦋😷🕺⚠🙅😟😵👎🤲🤠🤧📌🔵💅🧐🐾🍒😗🤑🌊🤯🐷☎💧😯💆👆🎤🙇🍑❄🌴💣🐸💌📍🥀🤢👅💡💩👐📸👻🤐🤮🎼🥵🚩🍎🍊👼💍📣🥂"), Xr = oi$1.reduce((r, e, t) => (r[t] = e, r), []), Zr = oi$1.reduce((r, e, t) => (r[e.codePointAt(0)] = t, r), []);
function Qr(r) {
	return r.reduce((e, t) => (e += Xr[t], e), "");
}
function en(r) {
	const e = [];
	for (const t of r) {
		const i = Zr[t.codePointAt(0)];
		if (i === void 0) throw new Error(`Non-base256emoji character: ${t}`);
		e.push(i);
	}
	return new Uint8Array(e);
}
var tn = Se$1({
	prefix: "🚀",
	name: "base256emoji",
	encode: Qr,
	decode: en
});
var sn = Object.freeze({
	__proto__: null,
	base256emoji: tn
}), rn = ci$1, ai$1 = 128, on = -128, an = Math.pow(2, 31);
function ci$1(r, e, t) {
	e = e || [], t = t || 0;
	for (var i = t; r >= an;) e[t++] = r & 255 | ai$1, r /= 128;
	for (; r & on;) e[t++] = r & 255 | ai$1, r >>>= 7;
	return e[t] = r | 0, ci$1.bytes = t - i + 1, e;
}
var cn = Ve$2, hn = 128, hi$1 = 127;
function Ve$2(r, i) {
	var t = 0, i = i || 0, s = 0, n = i, o, a = r.length;
	do {
		if (n >= a) throw Ve$2.bytes = 0, /* @__PURE__ */ new RangeError("Could not decode varint");
		o = r[n++], t += s < 28 ? (o & hi$1) << s : (o & hi$1) * Math.pow(2, s), s += 7;
	} while (o >= hn);
	return Ve$2.bytes = n - i, t;
}
var ln = Math.pow(2, 7), un = Math.pow(2, 14), dn = Math.pow(2, 21), pn = Math.pow(2, 28), gn = Math.pow(2, 35), yn = Math.pow(2, 42), bn = Math.pow(2, 49), mn = Math.pow(2, 56), fn = Math.pow(2, 63), Dn = function(r) {
	return r < ln ? 1 : r < un ? 2 : r < dn ? 3 : r < pn ? 4 : r < gn ? 5 : r < yn ? 6 : r < bn ? 7 : r < mn ? 8 : r < fn ? 9 : 10;
}, li$1 = {
	encode: rn,
	decode: cn,
	encodingLength: Dn
};
var ui$1 = (r, e, t = 0) => (li$1.encode(r, e, t), e), di$1 = (r) => li$1.encodingLength(r), qe = (r, e) => {
	const t = e.byteLength, i = di$1(r), s = i + di$1(t), n = new Uint8Array(s + t);
	return ui$1(r, n, 0), ui$1(t, n, i), n.set(e, s), new _n(r, t, e, n);
};
var _n = class {
	constructor(e, t, i, s) {
		this.code = e, this.size = t, this.digest = i, this.bytes = s;
	}
};
var pi$1 = ({ name: r, code: e, encode: t }) => new wn(r, e, t);
var wn = class {
	constructor(e, t, i) {
		this.name = e, this.code = t, this.encode = i;
	}
	digest(e) {
		if (e instanceof Uint8Array) {
			const t = this.encode(e);
			return t instanceof Uint8Array ? qe(this.code, t) : t.then((i) => qe(this.code, i));
		} else throw Error("Unknown type, must be binary type");
	}
};
var gi$1 = (r) => async (e) => new Uint8Array(await crypto.subtle.digest(r, e)), En = pi$1({
	name: "sha2-256",
	code: 18,
	encode: gi$1("SHA-256")
}), In = pi$1({
	name: "sha2-512",
	code: 19,
	encode: gi$1("SHA-512")
});
var Tn = Object.freeze({
	__proto__: null,
	sha256: En,
	sha512: In
});
var yi$1 = 0, Cn = "identity", bi$1 = ri$1, Pn = (r) => qe(yi$1, bi$1(r));
var On = Object.freeze({
	__proto__: null,
	identity: {
		code: yi$1,
		name: Cn,
		encode: bi$1,
		digest: Pn
	}
});
new TextEncoder(), new TextDecoder();
var mi$1 = {
	...vr,
	...wr,
	...Ir,
	...Cr,
	...Or,
	...Ur,
	...Kr,
	...qr,
	...Jr,
	...sn
};
({
	...Tn,
	...On
});
function fi$1(r) {
	return globalThis.Buffer != null ? new Uint8Array(r.buffer, r.byteOffset, r.byteLength) : r;
}
function Rn(r = 0) {
	return globalThis.Buffer != null && globalThis.Buffer.allocUnsafe != null ? fi$1(globalThis.Buffer.allocUnsafe(r)) : new Uint8Array(r);
}
function Di(r, e, t, i) {
	return {
		name: r,
		prefix: e,
		encoder: {
			name: r,
			prefix: e,
			encode: t
		},
		decoder: { decode: i }
	};
}
var vi$1 = Di("utf8", "u", (r) => "u" + new TextDecoder("utf8").decode(r), (r) => new TextEncoder().encode(r.substring(1))), Ge$1 = Di("ascii", "a", (r) => {
	let e = "a";
	for (let t = 0; t < r.length; t++) e += String.fromCharCode(r[t]);
	return e;
}, (r) => {
	r = r.substring(1);
	const e = Rn(r.length);
	for (let t = 0; t < r.length; t++) e[t] = r.charCodeAt(t);
	return e;
}), An = {
	utf8: vi$1,
	"utf-8": vi$1,
	hex: mi$1.base16,
	latin1: Ge$1,
	ascii: Ge$1,
	binary: Ge$1,
	...mi$1
};
function xn(r, e = "utf8") {
	const t = An[e];
	if (!t) throw new Error(`Unsupported encoding "${e}"`);
	return (e === "utf8" || e === "utf-8") && globalThis.Buffer != null && globalThis.Buffer.from != null ? fi$1(globalThis.Buffer.from(r, "utf-8")) : t.decoder.decode(`${t.prefix}${r}`);
}
var Nn = Object.defineProperty, $n = (r, e, t) => e in r ? Nn(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, J$2 = (r, e, t) => $n(r, typeof e != "symbol" ? e + "" : e, t);
var _i$1 = class {
	constructor(e, t) {
		this.core = e, this.logger = t, J$2(this, "keychain", /* @__PURE__ */ new Map()), J$2(this, "name", Pt$2), J$2(this, "version", "0.3"), J$2(this, "initialized", !1), J$2(this, "storagePrefix", W$3), J$2(this, "init", async () => {
			if (!this.initialized) {
				const i = await this.getKeyChain();
				typeof i < "u" && (this.keychain = i), this.initialized = !0;
			}
		}), J$2(this, "has", (i) => (this.isInitialized(), this.keychain.has(i))), J$2(this, "set", async (i, s) => {
			this.isInitialized(), this.keychain.set(i, s), await this.persist();
		}), J$2(this, "get", (i) => {
			this.isInitialized();
			const s = this.keychain.get(i);
			if (typeof s > "u") {
				const { message: n } = Bt$3("NO_MATCHING_KEY", `${this.name}: ${i}`);
				throw new Error(n);
			}
			return s;
		}), J$2(this, "del", async (i) => {
			this.isInitialized(), this.keychain.delete(i), await this.persist();
		}), this.core = e, this.logger = X$3(t, this.name);
	}
	get context() {
		return w$2(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	async setKeyChain(e) {
		await this.core.storage.setItem(this.storageKey, mi$2(e));
	}
	async getKeyChain() {
		const e = await this.core.storage.getItem(this.storageKey);
		return typeof e < "u" ? wi$2(e) : void 0;
	}
	async persist() {
		await this.setKeyChain(this.keychain);
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
};
var zn = Object.defineProperty, Ln = (r, e, t) => e in r ? zn(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, R$2 = (r, e, t) => Ln(r, typeof e != "symbol" ? e + "" : e, t);
var wi$1 = class {
	constructor(e, t, i) {
		this.core = e, this.logger = t, R$2(this, "name", Tt$1), R$2(this, "keychain"), R$2(this, "randomSessionIdentifier", la()), R$2(this, "initialized", !1), R$2(this, "clientId"), R$2(this, "init", async () => {
			this.initialized || (await this.keychain.init(), this.initialized = !0);
		}), R$2(this, "hasKeys", (s) => (this.isInitialized(), this.keychain.has(s))), R$2(this, "getClientId", async () => {
			if (this.isInitialized(), this.clientId) return this.clientId;
			const o = Qe$2(Po$2(await this.getClientSeed()).publicKey);
			return this.clientId = o, o;
		}), R$2(this, "generateKeyPair", () => {
			this.isInitialized();
			const s = ua();
			return this.setPrivateKey(s.publicKey, s.privateKey);
		}), R$2(this, "signJWT", async (s) => {
			this.isInitialized();
			const o = Po$2(await this.getClientSeed()), a = this.randomSessionIdentifier;
			return await Qo$2(a, s, Ct$1, o);
		}), R$2(this, "generateSharedKey", (s, n, o) => {
			this.isInitialized();
			const c = da(this.getPrivateKey(s), n);
			return this.setSymKey(c, o);
		}), R$2(this, "setSymKey", async (s, n) => {
			this.isInitialized();
			const o = n || ha(s);
			return await this.keychain.set(o, s), o;
		}), R$2(this, "deleteKeyPair", async (s) => {
			this.isInitialized(), await this.keychain.del(s);
		}), R$2(this, "deleteSymKey", async (s) => {
			this.isInitialized(), await this.keychain.del(s);
		}), R$2(this, "encode", async (s, n, o) => {
			this.isInitialized();
			const a = rs(o), c = safeJsonStringify(n);
			if (xa(a)) return ya(c, o?.encoding);
			if (va(a)) {
				const y = a.senderPublicKey, _ = a.receiverPublicKey;
				s = await this.generateSharedKey(y, _);
			}
			const h = this.getSymKey(s), { type: l, senderPublicKey: g } = a;
			return ga({
				type: l,
				symKey: h,
				message: c,
				senderPublicKey: g,
				encoding: o?.encoding
			});
		}), R$2(this, "decode", async (s, n, o) => {
			this.isInitialized();
			const a = wa(n, o);
			if (xa(a)) return safeJsonParse(ma(n, o?.encoding));
			if (va(a)) {
				const c = a.receiverPublicKey, h = a.senderPublicKey;
				s = await this.generateSharedKey(c, h);
			}
			try {
				return safeJsonParse(ba({
					symKey: this.getSymKey(s),
					encoded: n,
					encoding: o?.encoding
				}));
			} catch (c) {
				this.logger.error(`Failed to decode message from topic: '${s}', clientId: '${await this.getClientId()}'`), this.logger.error(c);
			}
		}), R$2(this, "getPayloadType", (s, n = oe$2) => {
			return Zt$3(ze$1({
				encoded: s,
				encoding: n
			}).type);
		}), R$2(this, "getPayloadSenderPublicKey", (s, n = oe$2) => {
			const o = ze$1({
				encoded: s,
				encoding: n
			});
			return o.senderPublicKey ? toString(o.senderPublicKey, rt$1) : void 0;
		}), this.core = e, this.logger = X$3(t, this.name), this.keychain = i || new _i$1(this.core, this.logger);
	}
	get context() {
		return w$2(this.logger);
	}
	async setPrivateKey(e, t) {
		return await this.keychain.set(e, t), e;
	}
	getPrivateKey(e) {
		return this.keychain.get(e);
	}
	async getClientSeed() {
		let e = "";
		try {
			e = this.keychain.get(Me$2);
		} catch {
			e = la(), await this.keychain.set(Me$2, e);
		}
		return xn(e, "base16");
	}
	getSymKey(e) {
		return this.keychain.get(e);
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
};
var kn = Object.defineProperty, jn = Object.defineProperties, Un = Object.getOwnPropertyDescriptors, Ei = Object.getOwnPropertySymbols, Fn = Object.prototype.hasOwnProperty, Mn = Object.prototype.propertyIsEnumerable, We$1 = (r, e, t) => e in r ? kn(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, Kn = (r, e) => {
	for (var t in e || (e = {})) Fn.call(e, t) && We$1(r, t, e[t]);
	if (Ei) for (var t of Ei(e)) Mn.call(e, t) && We$1(r, t, e[t]);
	return r;
}, Bn = (r, e) => jn(r, Un(e)), K$1 = (r, e, t) => We$1(r, typeof e != "symbol" ? e + "" : e, t);
var Ii$1 = class extends y$1 {
	constructor(e, t) {
		super(e, t), this.logger = e, this.core = t, K$1(this, "messages", /* @__PURE__ */ new Map()), K$1(this, "messagesWithoutClientAck", /* @__PURE__ */ new Map()), K$1(this, "name", Ot$3), K$1(this, "version", "0.3"), K$1(this, "initialized", !1), K$1(this, "storagePrefix", W$3), K$1(this, "init", async () => {
			if (!this.initialized) {
				this.logger.trace("Initialized");
				try {
					const i = await this.getRelayerMessages();
					typeof i < "u" && (this.messages = i);
					const s = await this.getRelayerMessagesWithoutClientAck();
					typeof s < "u" && (this.messagesWithoutClientAck = s), this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({
						type: "method",
						method: "restore",
						size: this.messages.size
					});
				} catch (i) {
					this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(i);
				} finally {
					this.initialized = !0;
				}
			}
		}), K$1(this, "set", async (i, s, n) => {
			this.isInitialized();
			const o = pa(s);
			let a = this.messages.get(i);
			if (typeof a > "u" && (a = {}), typeof a[o] < "u") return o;
			if (a[o] = s, this.messages.set(i, a), n === ye$1.inbound) {
				const c = this.messagesWithoutClientAck.get(i) || {};
				this.messagesWithoutClientAck.set(i, Bn(Kn({}, c), { [o]: s }));
			}
			return await this.persist(), o;
		}), K$1(this, "get", (i) => {
			this.isInitialized();
			let s = this.messages.get(i);
			return typeof s > "u" && (s = {}), s;
		}), K$1(this, "getWithoutAck", (i) => {
			this.isInitialized();
			const s = {};
			for (const n of i) {
				const o = this.messagesWithoutClientAck.get(n) || {};
				s[n] = Object.values(o);
			}
			return s;
		}), K$1(this, "has", (i, s) => {
			this.isInitialized();
			return typeof this.get(i)[pa(s)] < "u";
		}), K$1(this, "ack", async (i, s) => {
			this.isInitialized();
			const n = this.messagesWithoutClientAck.get(i);
			if (typeof n > "u") return;
			const o = pa(s);
			delete n[o], Object.keys(n).length === 0 ? this.messagesWithoutClientAck.delete(i) : this.messagesWithoutClientAck.set(i, n), await this.persist();
		}), K$1(this, "del", async (i) => {
			this.isInitialized(), this.messages.delete(i), this.messagesWithoutClientAck.delete(i), await this.persist();
		}), this.logger = X$3(e, this.name), this.core = t;
	}
	get context() {
		return w$2(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get storageKeyWithoutClientAck() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name + "_withoutClientAck";
	}
	async setRelayerMessages(e) {
		await this.core.storage.setItem(this.storageKey, mi$2(e));
	}
	async setRelayerMessagesWithoutClientAck(e) {
		await this.core.storage.setItem(this.storageKeyWithoutClientAck, mi$2(e));
	}
	async getRelayerMessages() {
		const e = await this.core.storage.getItem(this.storageKey);
		return typeof e < "u" ? wi$2(e) : void 0;
	}
	async getRelayerMessagesWithoutClientAck() {
		const e = await this.core.storage.getItem(this.storageKeyWithoutClientAck);
		return typeof e < "u" ? wi$2(e) : void 0;
	}
	async persist() {
		await this.setRelayerMessages(this.messages), await this.setRelayerMessagesWithoutClientAck(this.messagesWithoutClientAck);
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
};
var Vn = Object.defineProperty, qn = Object.defineProperties, Gn = Object.getOwnPropertyDescriptors, Ti$1 = Object.getOwnPropertySymbols, Wn = Object.prototype.hasOwnProperty, Hn = Object.prototype.propertyIsEnumerable, He$1 = (r, e, t) => e in r ? Vn(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, ce$1 = (r, e) => {
	for (var t in e || (e = {})) Wn.call(e, t) && He$1(r, t, e[t]);
	if (Ti$1) for (var t of Ti$1(e)) Hn.call(e, t) && He$1(r, t, e[t]);
	return r;
}, Ci$1 = (r, e) => qn(r, Gn(e)), G$3 = (r, e, t) => He$1(r, typeof e != "symbol" ? e + "" : e, t);
var Yn = class extends m$1 {
	constructor(e, t) {
		super(e, t), this.relayer = e, this.logger = t, G$3(this, "events", new import_events.EventEmitter()), G$3(this, "name", xt$2), G$3(this, "queue", /* @__PURE__ */ new Map()), G$3(this, "publishTimeout", (0, import_cjs.toMiliseconds)(import_cjs.ONE_MINUTE)), G$3(this, "initialPublishTimeout", (0, import_cjs.toMiliseconds)(import_cjs.ONE_SECOND * 15)), G$3(this, "needsTransportRestart", !1), G$3(this, "publish", async (i, s, n) => {
			var o, a, c, h, l;
			this.logger.debug("Publishing Payload"), this.logger.trace({
				type: "method",
				method: "publish",
				params: {
					topic: i,
					message: s,
					opts: n
				}
			});
			const g = n?.ttl || At$1, y = n?.prompt || !1, _ = n?.tag || 0, u = n?.id || getBigIntRpcId().toString(), m = Aa(Ba().protocol), D = {
				id: u,
				method: n?.publishMethod || m.publish,
				params: ce$1({
					topic: i,
					message: s,
					ttl: g,
					prompt: y,
					tag: _,
					attestation: n?.attestation
				}, n?.tvf)
			}, w = `Failed to publish payload, please try again. id:${u} tag:${_}`;
			try {
				Dt$2((o = D.params) == null ? void 0 : o.prompt) && ((a = D.params) == null || delete a.prompt), Dt$2((c = D.params) == null ? void 0 : c.tag) && ((h = D.params) == null || delete h.tag);
				const E = new Promise(async (L) => {
					const I = ({ id: T }) => {
						var S;
						((S = D.id) == null ? void 0 : S.toString()) === T.toString() && (this.removeRequestFromQueue(T), this.relayer.events.removeListener(C$3.publish, I), L());
					};
					this.relayer.events.on(C$3.publish, I);
					const k = Ai$2(new Promise((T, S) => {
						this.rpcPublish(D, n).then(T).catch((O) => {
							this.logger.warn(O, O?.message), S(O);
						});
					}), this.initialPublishTimeout, `Failed initial publish, retrying.... id:${u} tag:${_}`);
					try {
						await k, this.events.removeListener(C$3.publish, I);
					} catch (T) {
						this.queue.set(u, {
							request: D,
							opts: n,
							attempt: 1
						}), this.logger.warn(T, T?.message);
					}
				});
				this.logger.trace({
					type: "method",
					method: "publish",
					params: {
						id: u,
						topic: i,
						message: s,
						opts: n
					}
				}), await Ai$2(E, this.publishTimeout, w);
			} catch (E) {
				if (this.logger.debug("Failed to Publish Payload"), this.logger.error(E), (l = n?.internal) != null && l.throwOnFailedPublish) throw E;
			} finally {
				this.queue.delete(u);
			}
		}), G$3(this, "publishCustom", async (i) => {
			var s, n, o, a, c;
			this.logger.debug("Publishing custom payload"), this.logger.trace({
				type: "method",
				method: "publishCustom",
				params: i
			});
			const { payload: h, opts: l = {} } = i, { attestation: g, tvf: y, publishMethod: _, prompt: u, tag: m, ttl: D = import_cjs.FIVE_MINUTES } = l, w = l.id || getBigIntRpcId().toString(), E = Aa(Ba().protocol), L = _ || E.publish, I = {
				id: w,
				method: L,
				params: ce$1(Ci$1(ce$1({}, h), {
					ttl: D,
					prompt: u,
					tag: m,
					attestation: g
				}), y)
			}, k = `Failed to publish custom payload, please try again. id:${w} tag:${m}`;
			try {
				Dt$2((s = I.params) == null ? void 0 : s.prompt) && ((n = I.params) == null || delete n.prompt), Dt$2((o = I.params) == null ? void 0 : o.tag) && ((a = I.params) == null || delete a.tag);
				const T = new Promise(async (S) => {
					const O = ({ id: Z }) => {
						var we;
						((we = I.id) == null ? void 0 : we.toString()) === Z.toString() && (this.removeRequestFromQueue(Z), this.relayer.events.removeListener(C$3.publish, O), S());
					};
					this.relayer.events.on(C$3.publish, O);
					const te = Ai$2(new Promise((Z, we) => {
						this.rpcPublish(I, l).then(Z).catch((Ee) => {
							this.logger.warn(Ee, Ee?.message), we(Ee);
						});
					}), this.initialPublishTimeout, `Failed initial custom payload publish, retrying.... method:${L} id:${w} tag:${m}`);
					try {
						await te, this.events.removeListener(C$3.publish, O);
					} catch (Z) {
						this.queue.set(w, {
							request: I,
							opts: l,
							attempt: 1
						}), this.logger.warn(Z, Z?.message);
					}
				});
				this.logger.trace({
					type: "method",
					method: "publish",
					params: {
						id: w,
						payload: h,
						opts: l
					}
				}), await Ai$2(T, this.publishTimeout, k);
			} catch (T) {
				if (this.logger.debug("Failed to Publish Payload"), this.logger.error(T), (c = l?.internal) != null && c.throwOnFailedPublish) throw T;
			} finally {
				this.queue.delete(w);
			}
		}), G$3(this, "on", (i, s) => {
			this.events.on(i, s);
		}), G$3(this, "once", (i, s) => {
			this.events.once(i, s);
		}), G$3(this, "off", (i, s) => {
			this.events.off(i, s);
		}), G$3(this, "removeListener", (i, s) => {
			this.events.removeListener(i, s);
		}), this.relayer = e, this.logger = X$3(t, this.name), this.registerEventListeners();
	}
	get context() {
		return w$2(this.logger);
	}
	async rpcPublish(e, t) {
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "message",
			direction: "outgoing",
			request: e
		});
		const i = await this.relayer.request(e);
		return this.relayer.events.emit(C$3.publish, ce$1(ce$1({}, e), t)), this.logger.debug("Successfully Published Payload"), i;
	}
	removeRequestFromQueue(e) {
		this.queue.delete(e);
	}
	checkQueue() {
		this.queue.forEach(async (e, t) => {
			var i;
			const s = e.attempt + 1;
			this.queue.set(t, Ci$1(ce$1({}, e), { attempt: s })), this.logger.warn({}, `Publisher: queue->publishing: ${e.request.id}, tag: ${(i = e.request.params) == null ? void 0 : i.tag}, attempt: ${s}`), await this.rpcPublish(e.request, e.opts), this.logger.warn({}, `Publisher: queue->published: ${e.request.id}`);
		});
	}
	registerEventListeners() {
		this.relayer.core.heartbeat.on(r$1.pulse, () => {
			if (this.needsTransportRestart) {
				this.needsTransportRestart = !1, this.relayer.events.emit(C$3.connection_stalled);
				return;
			}
			this.checkQueue();
		}), this.relayer.on(C$3.message_ack, (e) => {
			this.removeRequestFromQueue(e.id.toString());
		});
	}
};
var Jn = Object.defineProperty, Xn = (r, e, t) => e in r ? Jn(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, he$1 = (r, e, t) => Xn(r, typeof e != "symbol" ? e + "" : e, t);
var Zn = class {
	constructor() {
		he$1(this, "map", /* @__PURE__ */ new Map()), he$1(this, "set", (e, t) => {
			const i = this.get(e);
			this.exists(e, t) || this.map.set(e, [...i, t]);
		}), he$1(this, "get", (e) => this.map.get(e) || []), he$1(this, "exists", (e, t) => this.get(e).includes(t)), he$1(this, "delete", (e, t) => {
			if (typeof t > "u") {
				this.map.delete(e);
				return;
			}
			if (!this.map.has(e)) return;
			const i = this.get(e);
			if (!this.exists(e, t)) return;
			const s = i.filter((n) => n !== t);
			if (!s.length) {
				this.map.delete(e);
				return;
			}
			this.map.set(e, s);
		}), he$1(this, "clear", () => {
			this.map.clear();
		});
	}
	get topics() {
		return Array.from(this.map.keys());
	}
};
var Qn = Object.defineProperty, eo = Object.defineProperties, to = Object.getOwnPropertyDescriptors, Pi = Object.getOwnPropertySymbols, io = Object.prototype.hasOwnProperty, so = Object.prototype.propertyIsEnumerable, Ye$1 = (r, e, t) => e in r ? Qn(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, fe$2 = (r, e) => {
	for (var t in e || (e = {})) io.call(e, t) && Ye$1(r, t, e[t]);
	if (Pi) for (var t of Pi(e)) so.call(e, t) && Ye$1(r, t, e[t]);
	return r;
}, Je$1 = (r, e) => eo(r, to(e)), f$2 = (r, e, t) => Ye$1(r, typeof e != "symbol" ? e + "" : e, t);
var Si$1 = class extends P$3 {
	constructor(e, t) {
		super(e, t), this.relayer = e, this.logger = t, f$2(this, "subscriptions", /* @__PURE__ */ new Map()), f$2(this, "topicMap", new Zn()), f$2(this, "events", new import_events.EventEmitter()), f$2(this, "name", Ft$2), f$2(this, "version", "0.3"), f$2(this, "pending", /* @__PURE__ */ new Map()), f$2(this, "cached", []), f$2(this, "initialized", !1), f$2(this, "storagePrefix", W$3), f$2(this, "subscribeTimeout", (0, import_cjs.toMiliseconds)(import_cjs.ONE_MINUTE)), f$2(this, "initialSubscribeTimeout", (0, import_cjs.toMiliseconds)(import_cjs.ONE_SECOND * 15)), f$2(this, "clientId"), f$2(this, "batchSubscribeTopicsLimit", 500), f$2(this, "init", async () => {
			this.initialized || (this.logger.trace("Initialized"), this.registerEventListeners(), await this.restore()), this.initialized = !0;
		}), f$2(this, "subscribe", async (i, s) => {
			var n;
			this.isInitialized(), this.logger.debug("Subscribing Topic"), this.logger.trace({
				type: "method",
				method: "subscribe",
				params: {
					topic: i,
					opts: s
				}
			});
			try {
				const o = Ba(s), a = {
					topic: i,
					relay: o,
					transportType: s?.transportType
				};
				(n = s?.internal) != null && n.skipSubscribe || this.pending.set(i, a);
				const c = await this.rpcSubscribe(i, o, s);
				return typeof c == "string" && (this.onSubscribe(c, a), this.logger.debug("Successfully Subscribed Topic"), this.logger.trace({
					type: "method",
					method: "subscribe",
					params: {
						topic: i,
						opts: s
					}
				})), c;
			} catch (o) {
				throw this.logger.debug("Failed to Subscribe Topic"), this.logger.error(o), o;
			}
		}), f$2(this, "unsubscribe", async (i, s) => {
			this.isInitialized(), typeof s?.id < "u" ? await this.unsubscribeById(i, s.id, s) : await this.unsubscribeByTopic(i, s);
		}), f$2(this, "isSubscribed", (i) => new Promise((s) => {
			s(this.topicMap.topics.includes(i));
		})), f$2(this, "isKnownTopic", (i) => new Promise((s) => {
			s(this.topicMap.topics.includes(i) || this.pending.has(i) || this.cached.some((n) => n.topic === i));
		})), f$2(this, "on", (i, s) => {
			this.events.on(i, s);
		}), f$2(this, "once", (i, s) => {
			this.events.once(i, s);
		}), f$2(this, "off", (i, s) => {
			this.events.off(i, s);
		}), f$2(this, "removeListener", (i, s) => {
			this.events.removeListener(i, s);
		}), f$2(this, "start", async () => {
			await this.onConnect();
		}), f$2(this, "stop", async () => {
			await this.onDisconnect();
		}), f$2(this, "restart", async () => {
			await this.restore(), await this.onRestart();
		}), f$2(this, "checkPending", async () => {
			if (this.pending.size === 0 && (!this.initialized || !this.relayer.connected)) return;
			const i = [];
			this.pending.forEach((s) => {
				i.push(s);
			}), await this.batchSubscribe(i);
		}), f$2(this, "registerEventListeners", () => {
			this.relayer.core.heartbeat.on(r$1.pulse, async () => {
				await this.checkPending();
			}), this.events.on(j$2.created, async (i) => {
				const s = j$2.created;
				this.logger.info(`Emitting ${s}`), this.logger.debug({
					type: "event",
					event: s,
					data: i
				}), await this.persist();
			}), this.events.on(j$2.deleted, async (i) => {
				const s = j$2.deleted;
				this.logger.info(`Emitting ${s}`), this.logger.debug({
					type: "event",
					event: s,
					data: i
				}), await this.persist();
			});
		}), this.relayer = e, this.logger = X$3(t, this.name), this.clientId = "";
	}
	get context() {
		return w$2(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.relayer.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.subscriptions.size;
	}
	get ids() {
		return Array.from(this.subscriptions.keys());
	}
	get values() {
		return Array.from(this.subscriptions.values());
	}
	get topics() {
		return this.topicMap.topics;
	}
	get hasAnyTopics() {
		return this.topicMap.topics.length > 0 || this.pending.size > 0 || this.cached.length > 0 || this.subscriptions.size > 0;
	}
	hasSubscription(e, t) {
		let i = !1;
		try {
			i = this.getSubscription(e).topic === t;
		} catch {}
		return i;
	}
	reset() {
		this.cached = [], this.initialized = !0;
	}
	onDisable() {
		this.values.length > 0 && (this.cached = this.values), this.subscriptions.clear(), this.topicMap.clear();
	}
	async unsubscribeByTopic(e, t) {
		const i = this.topicMap.get(e);
		await Promise.all(i.map(async (s) => await this.unsubscribeById(e, s, t)));
	}
	async unsubscribeById(e, t, i) {
		this.logger.debug("Unsubscribing Topic"), this.logger.trace({
			type: "method",
			method: "unsubscribe",
			params: {
				topic: e,
				id: t,
				opts: i
			}
		});
		try {
			const s = Ba(i);
			await this.restartToComplete({
				topic: e,
				id: t,
				relay: s
			}), await this.rpcUnsubscribe(e, t, s);
			const n = zt$3("USER_DISCONNECTED", `${this.name}, ${e}`);
			await this.onUnsubscribe(e, t, n), this.logger.debug("Successfully Unsubscribed Topic"), this.logger.trace({
				type: "method",
				method: "unsubscribe",
				params: {
					topic: e,
					id: t,
					opts: i
				}
			});
		} catch (s) {
			throw this.logger.debug("Failed to Unsubscribe Topic"), this.logger.error(s), s;
		}
	}
	async rpcSubscribe(e, t, i) {
		var s, n;
		const o = await this.getSubscriptionId(e);
		if ((s = i?.internal) != null && s.skipSubscribe) return o;
		(!i || i?.transportType === ee$1.relay) && await this.restartToComplete({
			topic: e,
			id: e,
			relay: t
		});
		const a = {
			method: Aa(t.protocol).subscribe,
			params: { topic: e }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: a
		});
		const c = (n = i?.internal) == null ? void 0 : n.throwOnFailedPublish;
		try {
			if (i?.transportType === ee$1.link_mode) return setTimeout(() => {
				(this.relayer.connected || this.relayer.connecting) && this.relayer.request(a).catch((g) => this.logger.warn(g));
			}, (0, import_cjs.toMiliseconds)(import_cjs.ONE_SECOND)), o;
			const l = await Ai$2(new Promise(async (g) => {
				const y = (_) => {
					_.topic === e && (this.events.removeListener(j$2.created, y), g(_.id));
				};
				this.events.on(j$2.created, y);
				try {
					const _ = await Ai$2(new Promise((u, m) => {
						this.relayer.request(a).catch((D) => {
							this.logger.warn(D, D?.message), m(D);
						}).then(u);
					}), this.initialSubscribeTimeout, `Subscribing to ${e} failed, please try again`);
					this.events.removeListener(j$2.created, y), g(_);
				} catch {}
			}), this.subscribeTimeout, `Subscribing to ${e} failed, please try again`);
			if (!l && c) throw new Error(`Subscribing to ${e} failed, please try again`);
			return l ? o : null;
		} catch (h) {
			if (this.logger.debug("Outgoing Relay Subscribe Payload stalled"), this.relayer.events.emit(C$3.connection_stalled), c) throw h;
		}
		return null;
	}
	async rpcBatchSubscribe(e) {
		if (!e.length) return;
		const t = e[0].relay, i = {
			method: Aa(t.protocol).batchSubscribe,
			params: { topics: e.map((s) => s.topic) }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: i
		});
		try {
			await await Ai$2(new Promise((s) => {
				this.relayer.request(i).catch((n) => this.logger.warn(n)).then(s);
			}), this.subscribeTimeout, "rpcBatchSubscribe failed, please try again");
		} catch {
			this.relayer.events.emit(C$3.connection_stalled);
		}
	}
	async rpcBatchFetchMessages(e) {
		if (!e.length) return;
		const t = e[0].relay, i = {
			method: Aa(t.protocol).batchFetchMessages,
			params: { topics: e.map((n) => n.topic) }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: i
		});
		let s;
		try {
			s = await await Ai$2(new Promise((n, o) => {
				this.relayer.request(i).catch((a) => {
					this.logger.warn(a), o(a);
				}).then(n);
			}), this.subscribeTimeout, "rpcBatchFetchMessages failed, please try again");
		} catch {
			this.relayer.events.emit(C$3.connection_stalled);
		}
		return s;
	}
	rpcUnsubscribe(e, t, i) {
		const s = {
			method: Aa(i.protocol).unsubscribe,
			params: {
				topic: e,
				id: t
			}
		};
		return this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: s
		}), this.relayer.request(s);
	}
	onSubscribe(e, t) {
		this.setSubscription(e, Je$1(fe$2({}, t), { id: e })), this.pending.delete(t.topic);
	}
	onBatchSubscribe(e) {
		e.length && e.forEach((t) => {
			this.setSubscription(t.id, fe$2({}, t)), this.pending.delete(t.topic);
		});
	}
	async onUnsubscribe(e, t, i) {
		this.events.removeAllListeners(t), this.hasSubscription(t, e) && this.deleteSubscription(t, i), await this.relayer.messages.del(e);
	}
	async setRelayerSubscriptions(e) {
		await this.relayer.core.storage.setItem(this.storageKey, e);
	}
	async getRelayerSubscriptions() {
		return await this.relayer.core.storage.getItem(this.storageKey);
	}
	setSubscription(e, t) {
		this.logger.debug("Setting subscription"), this.logger.trace({
			type: "method",
			method: "setSubscription",
			id: e,
			subscription: t
		}), this.addSubscription(e, t);
	}
	addSubscription(e, t) {
		this.subscriptions.set(e, fe$2({}, t)), this.topicMap.set(t.topic, e), this.events.emit(j$2.created, t);
	}
	getSubscription(e) {
		this.logger.debug("Getting subscription"), this.logger.trace({
			type: "method",
			method: "getSubscription",
			id: e
		});
		const t = this.subscriptions.get(e);
		if (!t) {
			const { message: i } = Bt$3("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw new Error(i);
		}
		return t;
	}
	deleteSubscription(e, t) {
		this.logger.debug("Deleting subscription"), this.logger.trace({
			type: "method",
			method: "deleteSubscription",
			id: e,
			reason: t
		});
		const i = this.getSubscription(e);
		this.subscriptions.delete(e), this.topicMap.delete(i.topic, e), this.events.emit(j$2.deleted, Je$1(fe$2({}, i), { reason: t }));
	}
	async persist() {
		await this.setRelayerSubscriptions(this.values), this.events.emit(j$2.sync);
	}
	async onRestart() {
		if (this.cached.length) {
			const e = [...this.cached], t = Math.ceil(this.cached.length / this.batchSubscribeTopicsLimit);
			for (let i = 0; i < t; i++) {
				const s = e.splice(0, this.batchSubscribeTopicsLimit);
				await this.batchSubscribe(s);
			}
		}
		this.events.emit(j$2.resubscribed);
	}
	async restore() {
		try {
			const e = await this.getRelayerSubscriptions();
			if (typeof e > "u" || !e.length) return;
			if (this.subscriptions.size && !e.every((t) => {
				var i;
				return t.topic === ((i = this.subscriptions.get(t.id)) == null ? void 0 : i.topic);
			})) {
				const { message: t } = Bt$3("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(t), this.logger.error(`${this.name}: ${JSON.stringify(this.values)}`), new Error(t);
			}
			this.cached = e, this.logger.debug(`Successfully Restored subscriptions for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				subscriptions: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore subscriptions for ${this.name}`), this.logger.error(e);
		}
	}
	async batchSubscribe(e) {
		e.length && (await this.rpcBatchSubscribe(e), this.onBatchSubscribe(await Promise.all(e.map(async (t) => Je$1(fe$2({}, t), { id: await this.getSubscriptionId(t.topic) })))));
	}
	async batchFetchMessages(e) {
		if (!e.length) return;
		this.logger.trace(`Fetching batch messages for ${e.length} subscriptions`);
		const t = await this.rpcBatchFetchMessages(e);
		t && t.messages && (await Li$1((0, import_cjs.toMiliseconds)(import_cjs.ONE_SECOND)), await this.relayer.handleBatchMessageEvents(t.messages));
	}
	async onConnect() {
		await this.restart(), this.reset();
	}
	onDisconnect() {
		this.onDisable();
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
	async restartToComplete(e) {
		!this.relayer.connected && !this.relayer.connecting && (this.cached.push(e), await this.relayer.transportOpen());
	}
	async getClientId() {
		return this.clientId || (this.clientId = await this.relayer.core.crypto.getClientId()), this.clientId;
	}
	async getSubscriptionId(e) {
		return pa(e + await this.getClientId());
	}
};
var ro = Object.defineProperty, Oi = Object.getOwnPropertySymbols, no = Object.prototype.hasOwnProperty, oo = Object.prototype.propertyIsEnumerable, Xe$1 = (r, e, t) => e in r ? ro(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, Ri = (r, e) => {
	for (var t in e || (e = {})) no.call(e, t) && Xe$1(r, t, e[t]);
	if (Oi) for (var t of Oi(e)) oo.call(e, t) && Xe$1(r, t, e[t]);
	return r;
}, p$1 = (r, e, t) => Xe$1(r, typeof e != "symbol" ? e + "" : e, t);
var Ai$1 = class extends d$2 {
	constructor(e) {
		var t;
		super(e), p$1(this, "protocol", "wc"), p$1(this, "version", 2), p$1(this, "core"), p$1(this, "logger"), p$1(this, "events", new import_events.EventEmitter()), p$1(this, "provider"), p$1(this, "messages"), p$1(this, "subscriber"), p$1(this, "publisher"), p$1(this, "name", zt$2), p$1(this, "transportExplicitlyClosed", !1), p$1(this, "initialized", !1), p$1(this, "connectionAttemptInProgress", !1), p$1(this, "relayUrl"), p$1(this, "projectId"), p$1(this, "packageName"), p$1(this, "bundleId"), p$1(this, "hasExperiencedNetworkDisruption", !1), p$1(this, "pingTimeout"), p$1(this, "heartBeatTimeout", (0, import_cjs.toMiliseconds)(import_cjs.THIRTY_SECONDS + import_cjs.FIVE_SECONDS)), p$1(this, "reconnectTimeout"), p$1(this, "connectPromise"), p$1(this, "reconnectInProgress", !1), p$1(this, "requestsInFlight", []), p$1(this, "connectTimeout", (0, import_cjs.toMiliseconds)(import_cjs.ONE_SECOND * 15)), p$1(this, "request", async (i) => {
			var s, n;
			this.logger.debug("Publishing Request Payload");
			const o = i.id || getBigIntRpcId().toString();
			await this.toEstablishConnection();
			try {
				this.logger.trace({
					id: o,
					method: i.method,
					topic: (s = i.params) == null ? void 0 : s.topic
				}, "relayer.request - publishing...");
				const a = `${o}:${((n = i.params) == null ? void 0 : n.tag) || ""}`;
				this.requestsInFlight.push(a);
				const c = await this.provider.request(i);
				return this.requestsInFlight = this.requestsInFlight.filter((h) => h !== a), c;
			} catch (a) {
				throw this.logger.debug(`Failed to Publish Request: ${o}`), a;
			}
		}), p$1(this, "resetPingTimeout", () => {
			rn$1() && (clearTimeout(this.pingTimeout), this.pingTimeout = setTimeout(() => {
				var i, s, n, o;
				try {
					this.logger.debug({}, "pingTimeout: Connection stalled, terminating..."), (o = (n = (s = (i = this.provider) == null ? void 0 : i.connection) == null ? void 0 : s.socket) == null ? void 0 : n.terminate) == null || o.call(n);
				} catch (a) {
					this.logger.warn(a, a?.message);
				}
			}, this.heartBeatTimeout));
		}), p$1(this, "onPayloadHandler", (i) => {
			this.onProviderPayload(i), this.resetPingTimeout();
		}), p$1(this, "onConnectHandler", () => {
			this.logger.warn({}, "Relayer connected 🛜"), this.startPingTimeout(), this.events.emit(C$3.connect);
		}), p$1(this, "onDisconnectHandler", () => {
			this.logger.warn({}, "Relayer disconnected 🛑"), this.requestsInFlight = [], this.onProviderDisconnect();
		}), p$1(this, "onProviderErrorHandler", (i) => {
			this.logger.fatal(`Fatal socket error: ${i.message}`), this.events.emit(C$3.error, i), this.logger.fatal("Fatal socket error received, closing transport"), this.transportClose();
		}), p$1(this, "registerProviderListeners", () => {
			this.provider.on(M$2.payload, this.onPayloadHandler), this.provider.on(M$2.connect, this.onConnectHandler), this.provider.on(M$2.disconnect, this.onDisconnectHandler), this.provider.on(M$2.error, this.onProviderErrorHandler);
		}), this.core = e.core, this.logger = wu({
			logger: (t = e.logger) != null ? t : $t$2,
			name: this.name
		}), this.messages = new Ii$1(this.logger, e.core), this.subscriber = new Si$1(this, this.logger), this.publisher = new Yn(this, this.logger), this.projectId = e?.projectId, this.relayUrl = e?.relayUrl || "wss://relay.walletconnect.org", ai$2() ? this.packageName = li$2() : ui$2() && (this.bundleId = li$2()), this.provider = {};
	}
	async init() {
		this.logger.trace("Initialized"), this.registerEventListeners(), await Promise.all([this.messages.init(), this.subscriber.init()]), this.initialized = !0, this.transportOpen().catch((e) => this.logger.warn(e, e?.message));
	}
	get context() {
		return w$2(this.logger);
	}
	get connected() {
		var e, t, i;
		return ((i = (t = (e = this.provider) == null ? void 0 : e.connection) == null ? void 0 : t.socket) == null ? void 0 : i.readyState) === 1 || !1;
	}
	get connecting() {
		var e, t, i;
		return ((i = (t = (e = this.provider) == null ? void 0 : e.connection) == null ? void 0 : t.socket) == null ? void 0 : i.readyState) === 0 || this.connectPromise !== void 0 || !1;
	}
	async publish(e, t, i) {
		this.isInitialized(), await this.publisher.publish(e, t, i), await this.recordMessageEvent({
			topic: e,
			message: t,
			publishedAt: Date.now(),
			transportType: ee$1.relay
		}, ye$1.outbound);
	}
	async publishCustom(e) {
		this.isInitialized(), await this.publisher.publishCustom(e);
	}
	async subscribe(e, t) {
		var i, s, n;
		this.isInitialized(), (!(t != null && t.transportType) || t?.transportType === "relay") && await this.toEstablishConnection();
		const o = typeof ((i = t?.internal) == null ? void 0 : i.throwOnFailedPublish) > "u" ? !0 : (s = t?.internal) == null ? void 0 : s.throwOnFailedPublish;
		let a = ((n = this.subscriber.topicMap.get(e)) == null ? void 0 : n[0]) || "", c;
		const h = (l) => {
			l.topic === e && (this.subscriber.off(j$2.created, h), c());
		};
		return await Promise.all([new Promise((l) => {
			c = l, this.subscriber.on(j$2.created, h);
		}), new Promise(async (l, g) => {
			a = await this.subscriber.subscribe(e, Ri({ internal: { throwOnFailedPublish: o } }, t)).catch((y) => {
				o && g(y);
			}) || a, l();
		})]), a;
	}
	async unsubscribe(e, t) {
		this.isInitialized(), await this.subscriber.unsubscribe(e, t);
	}
	on(e, t) {
		this.events.on(e, t);
	}
	once(e, t) {
		this.events.once(e, t);
	}
	off(e, t) {
		this.events.off(e, t);
	}
	removeListener(e, t) {
		this.events.removeListener(e, t);
	}
	async transportDisconnect() {
		this.provider.disconnect && (this.hasExperiencedNetworkDisruption || this.connected) ? await Ai$2(this.provider.disconnect(), 2e3, "provider.disconnect()").catch(() => this.onProviderDisconnect()) : this.onProviderDisconnect();
	}
	async transportClose() {
		this.transportExplicitlyClosed = !0, await this.transportDisconnect();
	}
	async transportOpen(e) {
		if (!this.subscriber.hasAnyTopics) {
			this.logger.info("Starting WS connection skipped because the client has no topics to work with.");
			return;
		}
		if (this.connectPromise ? (this.logger.debug({}, "Waiting for existing connection attempt to resolve..."), await this.connectPromise, this.logger.debug({}, "Existing connection attempt resolved")) : (this.connectPromise = new Promise(async (t, i) => {
			await this.connect(e).then(t).catch(i).finally(() => {
				this.connectPromise = void 0;
			});
		}), await this.connectPromise), !this.connected) throw new Error(`Couldn't establish socket connection to the relay server: ${this.relayUrl}`);
	}
	async restartTransport(e) {
		this.logger.debug({}, "Restarting transport..."), !this.connectionAttemptInProgress && (this.relayUrl = e || this.relayUrl, await this.confirmOnlineStateOrThrow(), await this.transportClose(), await this.transportOpen());
	}
	async confirmOnlineStateOrThrow() {
		if (!await uu()) throw new Error("No internet connection detected. Please restart your network and try again.");
	}
	async handleBatchMessageEvents(e) {
		if (e?.length === 0) {
			this.logger.trace("Batch message events is empty. Ignoring...");
			return;
		}
		const t = e.sort((i, s) => i.publishedAt - s.publishedAt);
		this.logger.debug(`Batch of ${t.length} message events sorted`);
		for (const i of t) try {
			await this.onMessageEvent(i);
		} catch (s) {
			this.logger.warn(s, "Error while processing batch message event: " + s?.message);
		}
		this.logger.trace(`Batch of ${t.length} message events processed`);
	}
	async onLinkMessageEvent(e, t) {
		const { topic: i } = e;
		if (!t.sessionExists) {
			const n = {
				topic: i,
				expiry: Ni$1(import_cjs.FIVE_MINUTES),
				relay: { protocol: "irn" },
				active: !1
			};
			await this.core.pairing.pairings.set(i, n);
		}
		this.events.emit(C$3.message, e), await this.recordMessageEvent(e, ye$1.inbound);
	}
	async connect(e) {
		await this.confirmOnlineStateOrThrow(), e && e !== this.relayUrl && (this.relayUrl = e, await this.transportDisconnect()), this.connectionAttemptInProgress = !0, this.transportExplicitlyClosed = !1;
		let t = 1;
		for (; t < 6;) {
			try {
				if (this.transportExplicitlyClosed) break;
				this.logger.debug({}, `Connecting to ${this.relayUrl}, attempt: ${t}...`), await this.createProvider(), await new Promise(async (i, s) => {
					const n = () => {
						s(/* @__PURE__ */ new Error("Connection interrupted while trying to connect"));
					};
					this.provider.once(M$2.disconnect, n), await Ai$2(new Promise((o, a) => {
						this.provider.connect().then(o).catch(a);
					}), this.connectTimeout, `Socket stalled when trying to connect to ${this.relayUrl}`).catch((o) => {
						s(o);
					}).finally(() => {
						this.provider.off(M$2.disconnect, n), clearTimeout(this.reconnectTimeout);
					}), await new Promise(async (o, a) => {
						const c = () => {
							s(/* @__PURE__ */ new Error("Connection interrupted while trying to subscribe"));
						};
						this.provider.once(M$2.disconnect, c), await this.subscriber.start().then(o).catch(a).finally(() => {
							this.provider.off(M$2.disconnect, c);
						});
					}), this.hasExperiencedNetworkDisruption = !1, i();
				});
			} catch (i) {
				await this.subscriber.stop();
				const s = i;
				this.logger.warn({}, s.message), this.hasExperiencedNetworkDisruption = !0;
			} finally {
				this.connectionAttemptInProgress = !1;
			}
			if (this.connected) {
				this.logger.debug({}, `Connected to ${this.relayUrl} successfully on attempt: ${t}`);
				break;
			}
			await new Promise((i) => setTimeout(i, (0, import_cjs.toMiliseconds)(t * 1))), t++;
		}
	}
	startPingTimeout() {
		var e, t, i, s, n;
		if (rn$1()) try {
			(t = (e = this.provider) == null ? void 0 : e.connection) != null && t.socket && ((n = (s = (i = this.provider) == null ? void 0 : i.connection) == null ? void 0 : s.socket) == null || n.on("ping", () => {
				this.resetPingTimeout();
			})), this.resetPingTimeout();
		} catch (o) {
			this.logger.warn(o, o?.message);
		}
	}
	async createProvider() {
		this.provider.connection && this.unregisterProviderListeners();
		const e = await this.core.crypto.signJWT(this.relayUrl);
		this.provider = new o$1(new f$5(pi$2({
			sdkVersion: Pe$1,
			protocol: this.protocol,
			version: this.version,
			relayUrl: this.relayUrl,
			projectId: this.projectId,
			auth: e,
			useOnCloseEvent: !0,
			bundleId: this.bundleId,
			packageName: this.packageName
		}))), this.registerProviderListeners();
	}
	async recordMessageEvent(e, t) {
		const { topic: i, message: s } = e;
		await this.messages.set(i, s, t);
	}
	async shouldIgnoreMessageEvent(e) {
		const { topic: t, message: i } = e;
		if (!i || i.length === 0) return this.logger.warn(`Ignoring invalid/empty message: ${i}`), !0;
		if (!await this.subscriber.isKnownTopic(t)) return this.logger.warn(`Ignoring message for unknown topic ${t}`), !0;
		const s = this.messages.has(t, i);
		return s && this.logger.warn(`Ignoring duplicate message: ${i}`), s;
	}
	async onProviderPayload(e) {
		if (this.logger.debug("Incoming Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "incoming",
			payload: e
		}), isJsonRpcRequest(e)) {
			if (!e.method.endsWith("_subscription")) return;
			const t = e.params, { topic: i, message: s, publishedAt: n, attestation: o } = t.data, a = {
				topic: i,
				message: s,
				publishedAt: n,
				transportType: ee$1.relay,
				attestation: o
			};
			this.logger.debug("Emitting Relayer Payload"), this.logger.trace(Ri({
				type: "event",
				event: t.id
			}, a)), this.events.emit(t.id, a), await this.acknowledgePayload(e), await this.onMessageEvent(a);
		} else isJsonRpcResponse(e) && this.events.emit(C$3.message_ack, e);
	}
	async onMessageEvent(e) {
		await this.shouldIgnoreMessageEvent(e) || (await this.recordMessageEvent(e, ye$1.inbound), this.events.emit(C$3.message, e));
	}
	async acknowledgePayload(e) {
		const t = formatJsonRpcResult(e.id, !0);
		await this.provider.connection.send(t);
	}
	unregisterProviderListeners() {
		this.provider.off(M$2.payload, this.onPayloadHandler), this.provider.off(M$2.connect, this.onConnectHandler), this.provider.off(M$2.disconnect, this.onDisconnectHandler), this.provider.off(M$2.error, this.onProviderErrorHandler), clearTimeout(this.pingTimeout);
	}
	async registerEventListeners() {
		let e = await uu();
		lu(async (t) => {
			e !== t && (e = t, t ? await this.transportOpen().catch((i) => this.logger.error(i, i?.message)) : (this.hasExperiencedNetworkDisruption = !0, await this.transportDisconnect(), this.transportExplicitlyClosed = !1));
		}), this.core.heartbeat.on(r$1.pulse, async () => {
			if (!this.transportExplicitlyClosed && !this.connected && du()) try {
				await this.confirmOnlineStateOrThrow(), await this.transportOpen();
			} catch (t) {
				this.logger.warn(t, t?.message);
			}
		});
	}
	async onProviderDisconnect() {
		clearTimeout(this.pingTimeout), this.events.emit(C$3.disconnect), this.connectionAttemptInProgress = !1, !this.reconnectInProgress && (this.reconnectInProgress = !0, await this.subscriber.stop(), this.subscriber.hasAnyTopics && (this.transportExplicitlyClosed || (this.reconnectTimeout = setTimeout(async () => {
			await this.transportOpen().catch((e) => this.logger.error(e, e?.message)), this.reconnectTimeout = void 0, this.reconnectInProgress = !1;
		}, (0, import_cjs.toMiliseconds)(.1)))));
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
	async toEstablishConnection() {
		if (await this.confirmOnlineStateOrThrow(), !this.connected) {
			if (this.connectPromise) {
				await this.connectPromise;
				return;
			}
			await this.connect();
		}
	}
};
function ao(r, e) {
	return r === e || Number.isNaN(r) && Number.isNaN(e);
}
function xi(r) {
	return Object.getOwnPropertySymbols(r).filter((e) => Object.prototype.propertyIsEnumerable.call(r, e));
}
function Ni(r) {
	return r == null ? r === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(r);
}
var co = "[object RegExp]", ho = "[object String]", lo = "[object Number]", uo = "[object Boolean]", $i = "[object Arguments]", po = "[object Symbol]", go = "[object Date]", yo = "[object Map]", bo = "[object Set]", mo = "[object Array]", fo = "[object Function]", Do = "[object ArrayBuffer]", Ze$1 = "[object Object]", vo = "[object Error]", _o = "[object DataView]", wo = "[object Uint8Array]", Eo = "[object Uint8ClampedArray]", Io = "[object Uint16Array]", To = "[object Uint32Array]", Co = "[object BigUint64Array]", Po = "[object Int8Array]", So = "[object Int16Array]", Oo = "[object Int32Array]", Ro = "[object BigInt64Array]", Ao = "[object Float32Array]", xo = "[object Float64Array]";
function No() {}
function zi(r) {
	if (!r || typeof r != "object") return !1;
	const e = Object.getPrototypeOf(r);
	return e === null || e === Object.prototype || Object.getPrototypeOf(e) === null ? Object.prototype.toString.call(r) === "[object Object]" : !1;
}
function $o(r, e, t) {
	return De$1(r, e, void 0, void 0, void 0, void 0, t);
}
function De$1(r, e, t, i, s, n, o) {
	const a = o(r, e, t, i, s, n);
	if (a !== void 0) return a;
	if (typeof r == typeof e) switch (typeof r) {
		case "bigint":
		case "string":
		case "boolean":
		case "symbol":
		case "undefined": return r === e;
		case "number": return r === e || Object.is(r, e);
		case "function": return r === e;
		case "object": return ve$1(r, e, n, o);
	}
	return ve$1(r, e, n, o);
}
function ve$1(r, e, t, i) {
	if (Object.is(r, e)) return !0;
	let s = Ni(r), n = Ni(e);
	if (s === $i && (s = Ze$1), n === $i && (n = Ze$1), s !== n) return !1;
	switch (s) {
		case ho: return r.toString() === e.toString();
		case lo: return ao(r.valueOf(), e.valueOf());
		case uo:
		case go:
		case po: return Object.is(r.valueOf(), e.valueOf());
		case co: return r.source === e.source && r.flags === e.flags;
		case fo: return r === e;
	}
	t = t ?? /* @__PURE__ */ new Map();
	const o = t.get(r), a = t.get(e);
	if (o != null && a != null) return o === e;
	t.set(r, e), t.set(e, r);
	try {
		switch (s) {
			case yo:
				if (r.size !== e.size) return !1;
				for (const [c, h] of r.entries()) if (!e.has(c) || !De$1(h, e.get(c), c, r, e, t, i)) return !1;
				return !0;
			case bo: {
				if (r.size !== e.size) return !1;
				const c = Array.from(r.values()), h = Array.from(e.values());
				for (let l = 0; l < c.length; l++) {
					const g = c[l], y = h.findIndex((_) => De$1(g, _, void 0, r, e, t, i));
					if (y === -1) return !1;
					h.splice(y, 1);
				}
				return !0;
			}
			case mo:
			case wo:
			case Eo:
			case Io:
			case To:
			case Co:
			case Po:
			case So:
			case Oo:
			case Ro:
			case Ao:
			case xo:
				if (typeof Buffer < "u" && Buffer.isBuffer(r) !== Buffer.isBuffer(e) || r.length !== e.length) return !1;
				for (let c = 0; c < r.length; c++) if (!De$1(r[c], e[c], c, r, e, t, i)) return !1;
				return !0;
			case Do: return r.byteLength !== e.byteLength ? !1 : ve$1(new Uint8Array(r), new Uint8Array(e), t, i);
			case _o: return r.byteLength !== e.byteLength || r.byteOffset !== e.byteOffset ? !1 : ve$1(new Uint8Array(r), new Uint8Array(e), t, i);
			case vo: return r.name === e.name && r.message === e.message;
			case Ze$1: {
				if (!(ve$1(r.constructor, e.constructor, t, i) || zi(r) && zi(e))) return !1;
				const h = [...Object.keys(r), ...xi(r)], l = [...Object.keys(e), ...xi(e)];
				if (h.length !== l.length) return !1;
				for (let g = 0; g < h.length; g++) {
					const y = h[g], _ = r[y];
					if (!Object.hasOwn(e, y)) return !1;
					const u = e[y];
					if (!De$1(_, u, y, r, e, t, i)) return !1;
				}
				return !0;
			}
			default: return !1;
		}
	} finally {
		t.delete(r), t.delete(e);
	}
}
function zo(r, e) {
	return $o(r, e, No);
}
var Lo = Object.defineProperty, Li = Object.getOwnPropertySymbols, ko = Object.prototype.hasOwnProperty, jo = Object.prototype.propertyIsEnumerable, Qe$1 = (r, e, t) => e in r ? Lo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, ki$1 = (r, e) => {
	for (var t in e || (e = {})) ko.call(e, t) && Qe$1(r, t, e[t]);
	if (Li) for (var t of Li(e)) jo.call(e, t) && Qe$1(r, t, e[t]);
	return r;
}, U$3 = (r, e, t) => Qe$1(r, typeof e != "symbol" ? e + "" : e, t);
var ji = class extends f$3 {
	constructor(e, t, i, s = W$3, n = void 0) {
		super(e, t, i, s), this.core = e, this.logger = t, this.name = i, U$3(this, "map", /* @__PURE__ */ new Map()), U$3(this, "version", "0.3"), U$3(this, "cached", []), U$3(this, "initialized", !1), U$3(this, "getKey"), U$3(this, "storagePrefix", W$3), U$3(this, "recentlyDeleted", []), U$3(this, "recentlyDeletedLimit", 200), U$3(this, "init", async () => {
			this.initialized || (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((o) => {
				this.getKey && o !== null && !Dt$2(o) ? this.map.set(this.getKey(o), o) : Ga(o) ? this.map.set(o.id, o) : za(o) && this.map.set(o.topic, o);
			}), this.cached = [], this.initialized = !0);
		}), U$3(this, "set", async (o, a) => {
			this.isInitialized(), this.map.has(o) ? await this.update(o, a) : (this.logger.debug("Setting value"), this.logger.trace({
				type: "method",
				method: "set",
				key: o,
				value: a
			}), this.map.set(o, a), await this.persist());
		}), U$3(this, "get", (o) => (this.isInitialized(), this.logger.debug("Getting value"), this.logger.trace({
			type: "method",
			method: "get",
			key: o
		}), this.getData(o))), U$3(this, "getAll", (o) => (this.isInitialized(), o ? this.values.filter((a) => Object.keys(o).every((c) => zo(a[c], o[c]))) : this.values)), U$3(this, "update", async (o, a) => {
			this.isInitialized(), this.logger.debug("Updating value"), this.logger.trace({
				type: "method",
				method: "update",
				key: o,
				update: a
			});
			const c = ki$1(ki$1({}, this.getData(o)), a);
			this.map.set(o, c), await this.persist();
		}), U$3(this, "delete", async (o, a) => {
			this.isInitialized(), this.map.has(o) && (this.logger.debug("Deleting value"), this.logger.trace({
				type: "method",
				method: "delete",
				key: o,
				reason: a
			}), this.map.delete(o), this.addToRecentlyDeleted(o), await this.persist());
		}), this.logger = X$3(t, this.name), this.storagePrefix = s, this.getKey = n;
	}
	get context() {
		return w$2(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.map.size;
	}
	get keys() {
		return Array.from(this.map.keys());
	}
	get values() {
		return Array.from(this.map.values());
	}
	addToRecentlyDeleted(e) {
		this.recentlyDeleted.push(e), this.recentlyDeleted.length >= this.recentlyDeletedLimit && this.recentlyDeleted.splice(0, this.recentlyDeletedLimit / 2);
	}
	async setDataStore(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getDataStore() {
		return await this.core.storage.getItem(this.storageKey);
	}
	getData(e) {
		const t = this.map.get(e);
		if (!t) {
			if (this.recentlyDeleted.includes(e)) {
				const { message: s } = Bt$3("MISSING_OR_INVALID", `Record was recently deleted - ${this.name}: ${e}`);
				throw this.logger.error(s), new Error(s);
			}
			const { message: i } = Bt$3("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw this.logger.error(i), new Error(i);
		}
		return t;
	}
	async persist() {
		await this.setDataStore(this.values);
	}
	async restore() {
		try {
			const e = await this.getDataStore();
			if (typeof e > "u" || !e.length) return;
			if (this.map.size) {
				const { message: t } = Bt$3("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(t), new Error(t);
			}
			this.cached = e, this.logger.debug(`Successfully Restored value for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				value: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore value for ${this.name}`), this.logger.error(e);
		}
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
};
var Uo = Object.defineProperty, Fo = (r, e, t) => e in r ? Uo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, d$1 = (r, e, t) => Fo(r, typeof e != "symbol" ? e + "" : e, t);
var Ui = class {
	constructor(e, t) {
		this.core = e, this.logger = t, d$1(this, "name", Kt$2), d$1(this, "version", "0.3"), d$1(this, "events", new import_events.default()), d$1(this, "pairings"), d$1(this, "initialized", !1), d$1(this, "storagePrefix", W$3), d$1(this, "ignoredPayloadTypes", [1]), d$1(this, "registeredMethods", []), d$1(this, "init", async () => {
			this.initialized || (await this.pairings.init(), await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.initialized = !0, this.logger.trace("Initialized"));
		}), d$1(this, "register", ({ methods: i }) => {
			this.isInitialized(), this.registeredMethods = [...new Set([...this.registeredMethods, ...i])];
		}), d$1(this, "create", async (i) => {
			this.isInitialized();
			const s = la(), n = await this.core.crypto.setSymKey(s), o = Ni$1(import_cjs.FIVE_MINUTES), a = { protocol: "irn" }, c = {
				topic: n,
				expiry: o,
				relay: a,
				active: !1,
				methods: i?.methods
			}, h = $a({
				protocol: this.core.protocol,
				version: this.core.version,
				topic: n,
				symKey: s,
				relay: a,
				expiryTimestamp: o,
				methods: i?.methods
			});
			return this.events.emit(ae$1.create, c), this.core.expirer.set(n, o), await this.pairings.set(n, c), await this.core.relayer.subscribe(n, {
				transportType: i?.transportType,
				internal: i?.internal
			}), {
				topic: n,
				uri: h
			};
		}), d$1(this, "pair", async (i) => {
			this.isInitialized();
			const s = this.core.eventClient.createEvent({ properties: {
				topic: i?.uri,
				trace: [Y$1.pairing_started]
			} });
			this.isValidPair(i, s);
			const { topic: n, symKey: o, relay: a, expiryTimestamp: c, methods: h } = Ra(i.uri);
			s.props.properties.topic = n, s.addTrace(Y$1.pairing_uri_validation_success), s.addTrace(Y$1.pairing_uri_not_expired);
			let l;
			if (this.pairings.keys.includes(n)) {
				if (l = this.pairings.get(n), s.addTrace(Y$1.existing_pairing), l.active) throw s.setError(X$1.active_pairing_already_exists), /* @__PURE__ */ new Error(`Pairing already exists: ${n}. Please try again with a new connection URI.`);
				s.addTrace(Y$1.pairing_not_expired);
			}
			const g = c || Ni$1(import_cjs.FIVE_MINUTES), y = {
				topic: n,
				relay: a,
				expiry: g,
				active: !1,
				methods: h
			};
			this.core.expirer.set(n, g), await this.pairings.set(n, y), s.addTrace(Y$1.store_new_pairing), i.activatePairing && await this.activate({ topic: n }), this.events.emit(ae$1.create, y), s.addTrace(Y$1.emit_inactive_pairing), this.core.crypto.keychain.has(n) || await this.core.crypto.setSymKey(o, n), s.addTrace(Y$1.subscribing_pairing_topic);
			try {
				await this.core.relayer.confirmOnlineStateOrThrow();
			} catch {
				s.setError(X$1.no_internet_connection);
			}
			try {
				await this.core.relayer.subscribe(n, { relay: a });
			} catch (_) {
				throw s.setError(X$1.subscribe_pairing_topic_failure), _;
			}
			return s.addTrace(Y$1.subscribe_pairing_topic_success), y;
		}), d$1(this, "activate", async ({ topic: i }) => {
			this.isInitialized();
			const s = Ni$1(import_cjs.FIVE_MINUTES);
			this.core.expirer.set(i, s), await this.pairings.update(i, {
				active: !0,
				expiry: s
			});
		}), d$1(this, "ping", async (i) => {
			this.isInitialized(), await this.isValidPing(i), this.logger.warn("ping() is deprecated and will be removed in the next major release.");
			const { topic: s } = i;
			if (this.pairings.keys.includes(s)) {
				const n = await this.sendRequest(s, "wc_pairingPing", {}), { done: o, resolve: a, reject: c } = Bi$1();
				this.events.once(_i$2("pairing_ping", n), ({ error: h }) => {
					h ? c(h) : a();
				}), await o();
			}
		}), d$1(this, "updateExpiry", async ({ topic: i, expiry: s }) => {
			this.isInitialized(), await this.pairings.update(i, { expiry: s });
		}), d$1(this, "updateMetadata", async ({ topic: i, metadata: s }) => {
			this.isInitialized(), await this.pairings.update(i, { peerMetadata: s });
		}), d$1(this, "getPairings", () => (this.isInitialized(), this.pairings.values)), d$1(this, "disconnect", async (i) => {
			this.isInitialized(), await this.isValidDisconnect(i);
			const { topic: s } = i;
			this.pairings.keys.includes(s) && (await this.sendRequest(s, "wc_pairingDelete", zt$3("USER_DISCONNECTED")), await this.deletePairing(s));
		}), d$1(this, "formatUriFromPairing", (i) => {
			this.isInitialized();
			const { topic: s, relay: n, expiry: o, methods: a } = i, c = this.core.crypto.keychain.get(s);
			return $a({
				protocol: this.core.protocol,
				version: this.core.version,
				topic: s,
				symKey: c,
				relay: n,
				expiryTimestamp: o,
				methods: a
			});
		}), d$1(this, "sendRequest", async (i, s, n) => {
			const o = formatJsonRpcRequest(s, n), a = await this.core.crypto.encode(i, o), c = oe$1[s].req;
			return this.core.history.set(i, o), this.core.relayer.publish(i, a, c), o.id;
		}), d$1(this, "sendResult", async (i, s, n) => {
			const o = formatJsonRpcResult(i, n), a = await this.core.crypto.encode(s, o), h = oe$1[(await this.core.history.get(s, i)).request.method].res;
			await this.core.relayer.publish(s, a, h), await this.core.history.resolve(o);
		}), d$1(this, "sendError", async (i, s, n) => {
			const o = formatJsonRpcError(i, n), a = await this.core.crypto.encode(s, o), c = (await this.core.history.get(s, i)).request.method, h = oe$1[c] ? oe$1[c].res : oe$1.unregistered_method.res;
			await this.core.relayer.publish(s, a, h), await this.core.history.resolve(o);
		}), d$1(this, "deletePairing", async (i, s) => {
			await this.core.relayer.unsubscribe(i), await Promise.all([
				this.pairings.delete(i, zt$3("USER_DISCONNECTED")),
				this.core.crypto.deleteSymKey(i),
				s ? Promise.resolve() : this.core.expirer.del(i)
			]);
		}), d$1(this, "cleanup", async () => {
			const i = this.pairings.getAll().filter((s) => Ui$1(s.expiry));
			await Promise.all(i.map((s) => this.deletePairing(s.topic)));
		}), d$1(this, "onRelayEventRequest", async (i) => {
			const { topic: s, payload: n } = i;
			switch (n.method) {
				case "wc_pairingPing": return await this.onPairingPingRequest(s, n);
				case "wc_pairingDelete": return await this.onPairingDeleteRequest(s, n);
				default: return await this.onUnknownRpcMethodRequest(s, n);
			}
		}), d$1(this, "onRelayEventResponse", async (i) => {
			const { topic: s, payload: n } = i, o = (await this.core.history.get(s, n.id)).request.method;
			switch (o) {
				case "wc_pairingPing": return this.onPairingPingResponse(s, n);
				default: return this.onUnknownRpcMethodResponse(o);
			}
		}), d$1(this, "onPairingPingRequest", async (i, s) => {
			const { id: n } = s;
			try {
				this.isValidPing({ topic: i }), await this.sendResult(n, i, !0), this.events.emit(ae$1.ping, {
					id: n,
					topic: i
				});
			} catch (o) {
				await this.sendError(n, i, o), this.logger.error(o);
			}
		}), d$1(this, "onPairingPingResponse", (i, s) => {
			const { id: n } = s;
			setTimeout(() => {
				isJsonRpcResult(s) ? this.events.emit(_i$2("pairing_ping", n), {}) : isJsonRpcError(s) && this.events.emit(_i$2("pairing_ping", n), { error: s.error });
			}, 500);
		}), d$1(this, "onPairingDeleteRequest", async (i, s) => {
			const { id: n } = s;
			try {
				this.isValidDisconnect({ topic: i }), await this.deletePairing(i), this.events.emit(ae$1.delete, {
					id: n,
					topic: i
				});
			} catch (o) {
				await this.sendError(n, i, o), this.logger.error(o);
			}
		}), d$1(this, "onUnknownRpcMethodRequest", async (i, s) => {
			const { id: n, method: o } = s;
			try {
				if (this.registeredMethods.includes(o)) return;
				const a = zt$3("WC_METHOD_UNSUPPORTED", o);
				await this.sendError(n, i, a), this.logger.error(a);
			} catch (a) {
				await this.sendError(n, i, a), this.logger.error(a);
			}
		}), d$1(this, "onUnknownRpcMethodResponse", (i) => {
			this.registeredMethods.includes(i) || this.logger.error(zt$3("WC_METHOD_UNSUPPORTED", i));
		}), d$1(this, "isValidPair", (i, s) => {
			var n;
			if (!Qa(i)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `pair() params: ${i}`);
				throw s.setError(X$1.malformed_pairing_uri), new Error(a);
			}
			if (!Za(i.uri)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `pair() uri: ${i.uri}`);
				throw s.setError(X$1.malformed_pairing_uri), new Error(a);
			}
			const o = Ra(i?.uri);
			if (!((n = o?.relay) != null && n.protocol)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", "pair() uri#relay-protocol");
				throw s.setError(X$1.malformed_pairing_uri), new Error(a);
			}
			if (!(o != null && o.symKey)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", "pair() uri#symKey");
				throw s.setError(X$1.malformed_pairing_uri), new Error(a);
			}
			if (o != null && o.expiryTimestamp && (0, import_cjs.toMiliseconds)(o?.expiryTimestamp) < Date.now()) {
				s.setError(X$1.pairing_expired);
				const { message: a } = Bt$3("EXPIRED", "pair() URI has expired. Please try again with a new connection URI.");
				throw new Error(a);
			}
		}), d$1(this, "isValidPing", async (i) => {
			if (!Qa(i)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `ping() params: ${i}`);
				throw new Error(n);
			}
			const { topic: s } = i;
			await this.isValidPairingTopic(s);
		}), d$1(this, "isValidDisconnect", async (i) => {
			if (!Qa(i)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `disconnect() params: ${i}`);
				throw new Error(n);
			}
			const { topic: s } = i;
			await this.isValidPairingTopic(s);
		}), d$1(this, "isValidPairingTopic", async (i) => {
			if (!ft$2(i, !1)) {
				const { message: s } = Bt$3("MISSING_OR_INVALID", `pairing topic should be a string: ${i}`);
				throw new Error(s);
			}
			if (!this.pairings.keys.includes(i)) {
				const { message: s } = Bt$3("NO_MATCHING_KEY", `pairing topic doesn't exist: ${i}`);
				throw new Error(s);
			}
			if (Ui$1(this.pairings.get(i).expiry)) {
				await this.deletePairing(i);
				const { message: s } = Bt$3("EXPIRED", `pairing topic: ${i}`);
				throw new Error(s);
			}
		}), this.core = e, this.logger = X$3(t, this.name), this.pairings = new ji(this.core, this.logger, this.name, this.storagePrefix);
	}
	get context() {
		return w$2(this.logger);
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
	registerRelayerEvents() {
		this.core.relayer.on(C$3.message, async (e) => {
			const { topic: t, message: i, transportType: s } = e;
			if (this.pairings.keys.includes(t) && s !== ee$1.link_mode && !this.ignoredPayloadTypes.includes(this.core.crypto.getPayloadType(i))) try {
				const n = await this.core.crypto.decode(t, i);
				isJsonRpcRequest(n) ? (this.core.history.set(t, n), await this.onRelayEventRequest({
					topic: t,
					payload: n
				})) : isJsonRpcResponse(n) && (await this.core.history.resolve(n), await this.onRelayEventResponse({
					topic: t,
					payload: n
				}), this.core.history.delete(t, n.id)), await this.core.relayer.messages.ack(t, i);
			} catch (n) {
				this.logger.error(n);
			}
		});
	}
	registerExpirerEvents() {
		this.core.expirer.on(q$1.expired, async (e) => {
			const { topic: t } = Oi$1(e.target);
			t && this.pairings.keys.includes(t) && (await this.deletePairing(t, !0), this.events.emit(ae$1.expire, { topic: t }));
		});
	}
};
var Mo = Object.defineProperty, Ko = (r, e, t) => e in r ? Mo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, N$2 = (r, e, t) => Ko(r, typeof e != "symbol" ? e + "" : e, t);
var Fi = class extends I$1 {
	constructor(e, t) {
		super(e, t), this.core = e, this.logger = t, N$2(this, "records", /* @__PURE__ */ new Map()), N$2(this, "events", new import_events.EventEmitter()), N$2(this, "name", Vt$2), N$2(this, "version", "0.3"), N$2(this, "cached", []), N$2(this, "initialized", !1), N$2(this, "storagePrefix", W$3), N$2(this, "init", async () => {
			this.initialized || (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((i) => this.records.set(i.id, i)), this.cached = [], this.registerEventListeners(), this.initialized = !0);
		}), N$2(this, "set", (i, s, n) => {
			if (this.isInitialized(), this.logger.debug("Setting JSON-RPC request history record"), this.logger.trace({
				type: "method",
				method: "set",
				topic: i,
				request: s,
				chainId: n
			}), this.records.has(s.id)) return;
			const o = {
				id: s.id,
				topic: i,
				request: {
					method: s.method,
					params: s.params || null
				},
				chainId: n,
				expiry: Ni$1(import_cjs.THIRTY_DAYS)
			};
			this.records.set(o.id, o), this.persist(), this.events.emit(V$1.created, o);
		}), N$2(this, "resolve", async (i) => {
			if (this.isInitialized(), this.logger.debug("Updating JSON-RPC response history record"), this.logger.trace({
				type: "method",
				method: "update",
				response: i
			}), !this.records.has(i.id)) return;
			const s = await this.getRecord(i.id);
			typeof s.response > "u" && (s.response = isJsonRpcError(i) ? { error: i.error } : { result: i.result }, this.records.set(s.id, s), this.persist(), this.events.emit(V$1.updated, s));
		}), N$2(this, "get", async (i, s) => (this.isInitialized(), this.logger.debug("Getting record"), this.logger.trace({
			type: "method",
			method: "get",
			topic: i,
			id: s
		}), await this.getRecord(s))), N$2(this, "delete", (i, s) => {
			this.isInitialized(), this.logger.debug("Deleting record"), this.logger.trace({
				type: "method",
				method: "delete",
				id: s
			}), this.values.forEach((n) => {
				if (n.topic === i) {
					if (typeof s < "u" && n.id !== s) return;
					this.records.delete(n.id), this.events.emit(V$1.deleted, n);
				}
			}), this.persist();
		}), N$2(this, "exists", async (i, s) => (this.isInitialized(), this.records.has(s) ? (await this.getRecord(s)).topic === i : !1)), N$2(this, "on", (i, s) => {
			this.events.on(i, s);
		}), N$2(this, "once", (i, s) => {
			this.events.once(i, s);
		}), N$2(this, "off", (i, s) => {
			this.events.off(i, s);
		}), N$2(this, "removeListener", (i, s) => {
			this.events.removeListener(i, s);
		}), this.logger = X$3(t, this.name);
	}
	get context() {
		return w$2(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get size() {
		return this.records.size;
	}
	get keys() {
		return Array.from(this.records.keys());
	}
	get values() {
		return Array.from(this.records.values());
	}
	get pending() {
		const e = [];
		return this.values.forEach((t) => {
			if (typeof t.response < "u") return;
			const i = {
				topic: t.topic,
				request: formatJsonRpcRequest(t.request.method, t.request.params, t.id),
				chainId: t.chainId
			};
			return e.push(i);
		}), e;
	}
	async setJsonRpcRecords(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getJsonRpcRecords() {
		return await this.core.storage.getItem(this.storageKey);
	}
	getRecord(e) {
		this.isInitialized();
		const t = this.records.get(e);
		if (!t) {
			const { message: i } = Bt$3("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw new Error(i);
		}
		return t;
	}
	async persist() {
		await this.setJsonRpcRecords(this.values), this.events.emit(V$1.sync);
	}
	async restore() {
		try {
			const e = await this.getJsonRpcRecords();
			if (typeof e > "u" || !e.length) return;
			if (this.records.size) {
				const { message: t } = Bt$3("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(t), new Error(t);
			}
			this.cached = e, this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				records: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(e);
		}
	}
	registerEventListeners() {
		this.events.on(V$1.created, (e) => {
			const t = V$1.created;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.events.on(V$1.updated, (e) => {
			const t = V$1.updated;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.events.on(V$1.deleted, (e) => {
			const t = V$1.deleted;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.core.heartbeat.on(r$1.pulse, () => {
			this.cleanup();
		});
	}
	cleanup() {
		try {
			this.isInitialized();
			let e = !1;
			this.records.forEach((t) => {
				(0, import_cjs.toMiliseconds)(t.expiry || 0) - Date.now() <= 0 && (this.logger.info(`Deleting expired history log: ${t.id}`), this.records.delete(t.id), this.events.emit(V$1.deleted, t, !1), e = !0);
			}), e && this.persist();
		} catch (e) {
			this.logger.warn(e);
		}
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
};
var Bo = Object.defineProperty, Vo = (r, e, t) => e in r ? Bo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, z$3 = (r, e, t) => Vo(r, typeof e != "symbol" ? e + "" : e, t);
var Mi = class extends S$2 {
	constructor(e, t) {
		super(e, t), this.core = e, this.logger = t, z$3(this, "expirations", /* @__PURE__ */ new Map()), z$3(this, "events", new import_events.EventEmitter()), z$3(this, "name", Gt$2), z$3(this, "version", "0.3"), z$3(this, "cached", []), z$3(this, "initialized", !1), z$3(this, "storagePrefix", W$3), z$3(this, "init", async () => {
			this.initialized || (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((i) => this.expirations.set(i.target, i)), this.cached = [], this.registerEventListeners(), this.initialized = !0);
		}), z$3(this, "has", (i) => {
			try {
				const s = this.formatTarget(i);
				return typeof this.getExpiration(s) < "u";
			} catch {
				return !1;
			}
		}), z$3(this, "set", (i, s) => {
			this.isInitialized();
			const n = this.formatTarget(i), o = {
				target: n,
				expiry: s
			};
			this.expirations.set(n, o), this.checkExpiry(n, o), this.events.emit(q$1.created, {
				target: n,
				expiration: o
			});
		}), z$3(this, "get", (i) => {
			this.isInitialized();
			const s = this.formatTarget(i);
			return this.getExpiration(s);
		}), z$3(this, "del", (i) => {
			if (this.isInitialized(), this.has(i)) {
				const s = this.formatTarget(i), n = this.getExpiration(s);
				this.expirations.delete(s), this.events.emit(q$1.deleted, {
					target: s,
					expiration: n
				});
			}
		}), z$3(this, "on", (i, s) => {
			this.events.on(i, s);
		}), z$3(this, "once", (i, s) => {
			this.events.once(i, s);
		}), z$3(this, "off", (i, s) => {
			this.events.off(i, s);
		}), z$3(this, "removeListener", (i, s) => {
			this.events.removeListener(i, s);
		}), this.logger = X$3(t, this.name);
	}
	get context() {
		return w$2(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.expirations.size;
	}
	get keys() {
		return Array.from(this.expirations.keys());
	}
	get values() {
		return Array.from(this.expirations.values());
	}
	formatTarget(e) {
		if (typeof e == "string") return Ii$2(e);
		if (typeof e == "number") return Si$2(e);
		const { message: t } = Bt$3("UNKNOWN_TYPE", `Target type: ${typeof e}`);
		throw new Error(t);
	}
	async setExpirations(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getExpirations() {
		return await this.core.storage.getItem(this.storageKey);
	}
	async persist() {
		await this.setExpirations(this.values), this.events.emit(q$1.sync);
	}
	async restore() {
		try {
			const e = await this.getExpirations();
			if (typeof e > "u" || !e.length) return;
			if (this.expirations.size) {
				const { message: t } = Bt$3("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(t), new Error(t);
			}
			this.cached = e, this.logger.debug(`Successfully Restored expirations for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				expirations: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore expirations for ${this.name}`), this.logger.error(e);
		}
	}
	getExpiration(e) {
		const t = this.expirations.get(e);
		if (!t) {
			const { message: i } = Bt$3("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw this.logger.warn(i), new Error(i);
		}
		return t;
	}
	checkExpiry(e, t) {
		const { expiry: i } = t;
		(0, import_cjs.toMiliseconds)(i) - Date.now() <= 0 && this.expire(e, t);
	}
	expire(e, t) {
		this.expirations.delete(e), this.events.emit(q$1.expired, {
			target: e,
			expiration: t
		});
	}
	checkExpirations() {
		this.core.relayer.connected && this.expirations.forEach((e, t) => this.checkExpiry(t, e));
	}
	registerEventListeners() {
		this.core.heartbeat.on(r$1.pulse, () => this.checkExpirations()), this.events.on(q$1.created, (e) => {
			const t = q$1.created;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		}), this.events.on(q$1.expired, (e) => {
			const t = q$1.expired;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		}), this.events.on(q$1.deleted, (e) => {
			const t = q$1.deleted;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		});
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: e } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(e);
		}
	}
};
var qo = Object.defineProperty, Go = (r, e, t) => e in r ? qo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, P$2 = (r, e, t) => Go(r, typeof e != "symbol" ? e + "" : e, t);
var Ki = class extends M$3 {
	constructor(e, t, i) {
		super(e, t, i), this.core = e, this.logger = t, this.store = i, P$2(this, "name", Ht$2), P$2(this, "abortController"), P$2(this, "isDevEnv"), P$2(this, "verifyUrlV3", Jt$2), P$2(this, "storagePrefix", W$3), P$2(this, "version", 2), P$2(this, "publicKey"), P$2(this, "fetchPromise"), P$2(this, "init", async () => {
			var s;
			this.isDevEnv || (this.publicKey = await this.store.getItem(this.storeKey), this.publicKey && (0, import_cjs.toMiliseconds)((s = this.publicKey) == null ? void 0 : s.expiresAt) < Date.now() && (this.logger.debug("verify v2 public key expired"), await this.removePublicKey()));
		}), P$2(this, "register", async (s) => {
			if (!Wt$3() || this.isDevEnv) return;
			const n = window.location.origin, { id: o, decryptedId: a } = s, c = `${this.verifyUrlV3}/attestation?projectId=${this.core.projectId}&origin=${n}&id=${o}&decryptedId=${a}`;
			try {
				const h = (0, import_cjs$1.getDocument)(), l = this.startAbortTimer(import_cjs.ONE_SECOND * 5), g = await new Promise((y, _) => {
					const u = () => {
						window.removeEventListener("message", D), h.body.removeChild(m), _("attestation aborted");
					};
					this.abortController.signal.addEventListener("abort", u);
					const m = h.createElement("iframe");
					m.src = c, m.style.display = "none", m.addEventListener("error", u, { signal: this.abortController.signal });
					const D = (w) => {
						if (w.data && typeof w.data == "string") try {
							const E = JSON.parse(w.data);
							if (E.type === "verify_attestation") {
								if (sn$1(E.attestation).payload.id !== o) return;
								clearInterval(l), h.body.removeChild(m), this.abortController.signal.removeEventListener("abort", u), window.removeEventListener("message", D), y(E.attestation === null ? "" : E.attestation);
							}
						} catch (E) {
							this.logger.warn(E);
						}
					};
					h.body.appendChild(m), window.addEventListener("message", D, { signal: this.abortController.signal });
				});
				return this.logger.debug(g, "jwt attestation"), g;
			} catch (h) {
				this.logger.warn(h);
			}
			return "";
		}), P$2(this, "resolve", async (s) => {
			if (this.isDevEnv) return "";
			const { attestationId: n, hash: o, encryptedId: a } = s;
			if (n === "") {
				this.logger.debug("resolve: attestationId is empty, skipping");
				return;
			}
			if (n) {
				if (sn$1(n).payload.id !== a) return;
				const h = await this.isValidJwtAttestation(n);
				if (h) {
					if (!h.isVerified) {
						this.logger.warn("resolve: jwt attestation: origin url not verified");
						return;
					}
					return h;
				}
			}
			if (!o) return;
			const c = this.getVerifyUrl(s?.verifyUrl);
			return this.fetchAttestation(o, c);
		}), P$2(this, "fetchAttestation", async (s, n) => {
			this.logger.debug(`resolving attestation: ${s} from url: ${n}`);
			const o = this.startAbortTimer(import_cjs.ONE_SECOND * 5), a = await fetch(`${n}/attestation/${s}?v2Supported=true`, { signal: this.abortController.signal });
			return clearTimeout(o), a.status === 200 ? await a.json() : void 0;
		}), P$2(this, "getVerifyUrl", (s) => {
			let n = s || "https://verify.walletconnect.org";
			return Xt$2.includes(n) || (this.logger.info(`verify url: ${n}, not included in trusted list, assigning default: https://verify.walletconnect.org`), n = "https://verify.walletconnect.org"), n;
		}), P$2(this, "fetchPublicKey", async () => {
			try {
				this.logger.debug(`fetching public key from: ${this.verifyUrlV3}`);
				const s = this.startAbortTimer(import_cjs.FIVE_SECONDS), n = await fetch(`${this.verifyUrlV3}/public-key`, { signal: this.abortController.signal });
				return clearTimeout(s), await n.json();
			} catch (s) {
				this.logger.warn(s);
			}
		}), P$2(this, "persistPublicKey", async (s) => {
			this.logger.debug(s, "persisting public key to local storage"), await this.store.setItem(this.storeKey, s), this.publicKey = s;
		}), P$2(this, "removePublicKey", async () => {
			this.logger.debug("removing verify v2 public key from storage"), await this.store.removeItem(this.storeKey), this.publicKey = void 0;
		}), P$2(this, "isValidJwtAttestation", async (s) => {
			const n = await this.getPublicKey();
			try {
				if (n) return this.validateAttestation(s, n);
			} catch (a) {
				this.logger.error(a), this.logger.warn("error validating attestation");
			}
			const o = await this.fetchAndPersistPublicKey();
			try {
				if (o) return this.validateAttestation(s, o);
			} catch (a) {
				this.logger.error(a), this.logger.warn("error validating attestation");
			}
		}), P$2(this, "getPublicKey", async () => this.publicKey ? this.publicKey : await this.fetchAndPersistPublicKey()), P$2(this, "fetchAndPersistPublicKey", async () => {
			if (this.fetchPromise) return await this.fetchPromise, this.publicKey;
			this.fetchPromise = new Promise(async (n) => {
				const o = await this.fetchPublicKey();
				o && (await this.persistPublicKey(o), n(o));
			});
			const s = await this.fetchPromise;
			return this.fetchPromise = void 0, s;
		}), P$2(this, "validateAttestation", (s, n) => {
			const o = Ea(s, n.publicKey), a = {
				hasExpired: (0, import_cjs.toMiliseconds)(o.exp) < Date.now(),
				payload: o
			};
			if (a.hasExpired) throw this.logger.warn("resolve: jwt attestation expired"), /* @__PURE__ */ new Error("JWT attestation expired");
			return {
				origin: a.payload.origin,
				isScam: a.payload.isScam,
				isVerified: a.payload.isVerified
			};
		}), this.logger = X$3(t, this.name), this.abortController = new AbortController(), this.isDevEnv = ji$1(), this.init();
	}
	get storeKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//verify:public:key";
	}
	get context() {
		return w$2(this.logger);
	}
	startAbortTimer(e) {
		return this.abortController = new AbortController(), setTimeout(() => this.abortController.abort(), (0, import_cjs.toMiliseconds)(e));
	}
};
var Wo = Object.defineProperty, Ho = (r, e, t) => e in r ? Wo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, Bi = (r, e, t) => Ho(r, typeof e != "symbol" ? e + "" : e, t);
var Vi = class extends O$2 {
	constructor(e, t) {
		super(e, t), this.projectId = e, this.logger = t, Bi(this, "context", Zt$2), Bi(this, "registerDeviceToken", async (i) => {
			const { clientId: s, token: n, notificationType: o, enableEncrypted: a = !1 } = i, c = `${Qt$2}/${this.projectId}/clients`;
			await fetch(c, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					client_id: s,
					type: o,
					token: n,
					always_raw: a
				})
			});
		}), this.logger = X$3(t, this.context);
	}
};
var Yo = Object.defineProperty, qi = Object.getOwnPropertySymbols, Jo = Object.prototype.hasOwnProperty, Xo = Object.prototype.propertyIsEnumerable, et$2 = (r, e, t) => e in r ? Yo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, _e$1 = (r, e) => {
	for (var t in e || (e = {})) Jo.call(e, t) && et$2(r, t, e[t]);
	if (qi) for (var t of qi(e)) Xo.call(e, t) && et$2(r, t, e[t]);
	return r;
}, A$2 = (r, e, t) => et$2(r, typeof e != "symbol" ? e + "" : e, t);
var Gi = class extends R$3 {
	constructor(e, t, i = !0) {
		super(e, t, i), this.core = e, this.logger = t, A$2(this, "context", ti$1), A$2(this, "storagePrefix", W$3), A$2(this, "storageVersion", ei$1), A$2(this, "events", /* @__PURE__ */ new Map()), A$2(this, "shouldPersist", !1), A$2(this, "init", async () => {
			if (!ji$1()) try {
				const s = {
					eventId: Ci$2(),
					timestamp: Date.now(),
					domain: this.getAppDomain(),
					props: {
						event: "INIT",
						type: "",
						properties: {
							client_id: await this.core.crypto.getClientId(),
							user_agent: wr$1(this.core.relayer.protocol, this.core.relayer.version, Pe$1)
						}
					}
				};
				await this.sendEvent([s]);
			} catch (s) {
				this.logger.warn(s);
			}
		}), A$2(this, "createEvent", (s) => {
			const { event: n = "ERROR", type: o = "", properties: { topic: a, trace: c } } = s, h = Ci$2(), l = this.core.projectId || "", y = _e$1({
				eventId: h,
				timestamp: Date.now(),
				props: {
					event: n,
					type: o,
					properties: {
						topic: a,
						trace: c
					}
				},
				bundleId: l,
				domain: this.getAppDomain()
			}, this.setMethods(h));
			return this.telemetryEnabled && (this.events.set(h, y), this.shouldPersist = !0), y;
		}), A$2(this, "getEvent", (s) => {
			const { eventId: n, topic: o } = s;
			if (n) return this.events.get(n);
			const a = Array.from(this.events.values()).find((c) => c.props.properties.topic === o);
			if (a) return _e$1(_e$1({}, a), this.setMethods(a.eventId));
		}), A$2(this, "deleteEvent", (s) => {
			const { eventId: n } = s;
			this.events.delete(n), this.shouldPersist = !0;
		}), A$2(this, "setEventListeners", () => {
			this.core.heartbeat.on(r$1.pulse, async () => {
				this.shouldPersist && await this.persist(), this.events.forEach((s) => {
					(0, import_cjs.fromMiliseconds)(Date.now()) - (0, import_cjs.fromMiliseconds)(s.timestamp) > 86400 && (this.events.delete(s.eventId), this.shouldPersist = !0);
				});
			});
		}), A$2(this, "setMethods", (s) => ({
			addTrace: (n) => this.addTrace(s, n),
			setError: (n) => this.setError(s, n)
		})), A$2(this, "addTrace", (s, n) => {
			const o = this.events.get(s);
			o && (o.props.properties.trace.push(n), this.events.set(s, o), this.shouldPersist = !0);
		}), A$2(this, "setError", (s, n) => {
			const o = this.events.get(s);
			o && (o.props.type = n, o.timestamp = Date.now(), this.events.set(s, o), this.shouldPersist = !0);
		}), A$2(this, "persist", async () => {
			await this.core.storage.setItem(this.storageKey, Array.from(this.events.values())), this.shouldPersist = !1;
		}), A$2(this, "restore", async () => {
			try {
				const s = await this.core.storage.getItem(this.storageKey) || [];
				if (!s.length) return;
				s.forEach((n) => {
					this.events.set(n.eventId, _e$1(_e$1({}, n), this.setMethods(n.eventId)));
				});
			} catch (s) {
				this.logger.warn(s);
			}
		}), A$2(this, "submit", async () => {
			if (!this.telemetryEnabled || this.events.size === 0) return;
			const s = [];
			for (const [n, o] of this.events) o.props.type && s.push(o);
			if (s.length !== 0) try {
				if ((await this.sendEvent(s)).ok) for (const n of s) this.events.delete(n.eventId), this.shouldPersist = !0;
			} catch (n) {
				this.logger.warn(n);
			}
		}), A$2(this, "sendEvent", async (s) => {
			const n = this.getAppDomain() ? "" : "&sp=desktop";
			return await fetch(`${si$1}?projectId=${this.core.projectId}&st=events_sdk&sv=js-${Pe$1}${n}`, {
				method: "POST",
				body: JSON.stringify(s)
			});
		}), A$2(this, "getAppDomain", () => br$1().url), this.logger = X$3(t, this.context), this.telemetryEnabled = i, i ? this.restore().then(async () => {
			await this.submit(), this.setEventListeners();
		}) : this.persist();
	}
	get storageKey() {
		return this.storagePrefix + this.storageVersion + this.core.customStoragePrefix + "//" + this.context;
	}
};
var Zo = Object.defineProperty, Wi = Object.getOwnPropertySymbols, Qo = Object.prototype.hasOwnProperty, ea = Object.prototype.propertyIsEnumerable, tt$2 = (r, e, t) => e in r ? Zo(r, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : r[e] = t, Hi = (r, e) => {
	for (var t in e || (e = {})) Qo.call(e, t) && tt$2(r, t, e[t]);
	if (Wi) for (var t of Wi(e)) ea.call(e, t) && tt$2(r, t, e[t]);
	return r;
}, v$2 = (r, e, t) => tt$2(r, typeof e != "symbol" ? e + "" : e, t);
var ta = class Oe$1 extends h {
	constructor(e) {
		var t;
		super(e), v$2(this, "protocol", "wc"), v$2(this, "version", 2), v$2(this, "name", ge$1), v$2(this, "relayUrl"), v$2(this, "projectId"), v$2(this, "customStoragePrefix"), v$2(this, "events", new import_events.EventEmitter()), v$2(this, "logger"), v$2(this, "heartbeat"), v$2(this, "relayer"), v$2(this, "crypto"), v$2(this, "storage"), v$2(this, "history"), v$2(this, "expirer"), v$2(this, "pairing"), v$2(this, "verify"), v$2(this, "echoClient"), v$2(this, "linkModeSupportedApps"), v$2(this, "eventClient"), v$2(this, "initialized", !1), v$2(this, "logChunkController"), v$2(this, "on", (a, c) => this.events.on(a, c)), v$2(this, "once", (a, c) => this.events.once(a, c)), v$2(this, "off", (a, c) => this.events.off(a, c)), v$2(this, "removeListener", (a, c) => this.events.removeListener(a, c)), v$2(this, "dispatchEnvelope", ({ topic: a, message: c, sessionExists: h }) => {
			if (!a || !c) return;
			const l = {
				topic: a,
				message: c,
				publishedAt: Date.now(),
				transportType: ee$1.link_mode
			};
			this.relayer.onLinkMessageEvent(l, { sessionExists: h });
		});
		const i = this.getGlobalCore(e?.customStoragePrefix);
		if (i) try {
			return this.customStoragePrefix = i.customStoragePrefix, this.logger = i.logger, this.heartbeat = i.heartbeat, this.crypto = i.crypto, this.history = i.history, this.expirer = i.expirer, this.storage = i.storage, this.relayer = i.relayer, this.pairing = i.pairing, this.verify = i.verify, this.echoClient = i.echoClient, this.linkModeSupportedApps = i.linkModeSupportedApps, this.eventClient = i.eventClient, this.initialized = i.initialized, this.logChunkController = i.logChunkController, i;
		} catch (a) {
			console.warn("Failed to copy global core", a);
		}
		this.projectId = e?.projectId, this.relayUrl = e?.relayUrl || "wss://relay.walletconnect.org", this.customStoragePrefix = e != null && e.customStoragePrefix ? `:${e.customStoragePrefix}` : "";
		const { logger: n, chunkLoggerController: o } = Y$2({
			opts: D$1({
				level: typeof e?.logger == "string" && e.logger ? e.logger : Et$3.logger,
				name: ge$1
			}),
			maxSizeInBytes: e?.maxLogBlobSizeInBytes,
			loggerOverride: e?.logger
		});
		this.logChunkController = o, (t = this.logChunkController) != null && t.downloadLogsBlobInBrowser && (window.downloadLogsBlobInBrowser = async () => {
			var a, c;
			(a = this.logChunkController) != null && a.downloadLogsBlobInBrowser && ((c = this.logChunkController) == null || c.downloadLogsBlobInBrowser({ clientId: await this.crypto.getClientId() }));
		}), this.logger = X$3(n, this.name), this.heartbeat = new i$4(), this.crypto = new wi$1(this, this.logger, e?.keychain), this.history = new Fi(this, this.logger), this.expirer = new Mi(this, this.logger), this.storage = e != null && e.storage ? e.storage : new h$3(Hi(Hi({}, It$3), e?.storageOptions)), this.relayer = new Ai$1({
			core: this,
			logger: this.logger,
			relayUrl: this.relayUrl,
			projectId: this.projectId
		}), this.pairing = new Ui(this, this.logger), this.verify = new Ki(this, this.logger, this.storage), this.echoClient = new Vi(this.projectId || "", this.logger), this.linkModeSupportedApps = [], this.eventClient = new Gi(this, this.logger, e?.telemetryEnabled), this.setGlobalCore(this);
	}
	static async init(e) {
		const t = new Oe$1(e);
		await t.initialize();
		const i = await t.crypto.getClientId();
		return await t.storage.setItem(Ut$2, i), t;
	}
	get context() {
		return w$2(this.logger);
	}
	async start() {
		this.initialized || await this.initialize();
	}
	async getLogsBlob() {
		var e;
		return (e = this.logChunkController) == null ? void 0 : e.logsToBlob({ clientId: await this.crypto.getClientId() });
	}
	async addLinkModeSupportedApp(e) {
		this.linkModeSupportedApps.includes(e) || (this.linkModeSupportedApps.push(e), await this.storage.setItem("WALLETCONNECT_LINK_MODE_APPS", this.linkModeSupportedApps));
	}
	async initialize() {
		this.logger.trace("Initialized");
		try {
			await this.crypto.init(), await this.history.init(), await this.expirer.init(), await this.relayer.init(), await this.heartbeat.init(), await this.pairing.init(), this.linkModeSupportedApps = await this.storage.getItem("WALLETCONNECT_LINK_MODE_APPS") || [], this.initialized = !0, this.logger.info("Core Initialization Success");
		} catch (e) {
			throw this.logger.warn(e, `Core Initialization Failure at epoch ${Date.now()}`), this.logger.error(e.message), e;
		}
	}
	getGlobalCore(e = "") {
		try {
			if (this.isGlobalCoreDisabled()) return;
			const t = `_walletConnectCore_${e}`, i = `${t}_count`;
			return globalThis[i] = (globalThis[i] || 0) + 1, globalThis[i] > 1 && console.warn(`WalletConnect Core is already initialized. This is probably a mistake and can lead to unexpected behavior. Init() was called ${globalThis[i]} times.`), globalThis[t];
		} catch (t) {
			console.warn("Failed to get global WalletConnect core", t);
			return;
		}
	}
	setGlobalCore(e) {
		var t;
		try {
			if (this.isGlobalCoreDisabled()) return;
			const i = `_walletConnectCore_${((t = e.opts) == null ? void 0 : t.customStoragePrefix) || ""}`;
			globalThis[i] = e;
		} catch (i) {
			console.warn("Failed to set global WalletConnect core", i);
		}
	}
	isGlobalCoreDisabled() {
		try {
			return typeof process < "u" && process.env.DISABLE_GLOBAL_CORE === "true";
		} catch {
			return !0;
		}
	}
}, De = "client", we$1 = `wc@2:${De}:`, me$1 = {
	name: De,
	logger: "error",
	controller: !1,
	relayUrl: "wss://relay.walletconnect.org"
}, Le$1 = "WALLETCONNECT_DEEPLINK_CHOICE", dt$1 = "proposal";
import_cjs.THIRTY_DAYS;
//#endregion
//#region node_modules/@walletconnect/sign-client/dist/index.js
var Me$1 = "Proposal expired", ut$1 = "session", W$2 = import_cjs.SEVEN_DAYS, gt$1 = "engine", P$1 = {
	wc_sessionPropose: {
		req: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !0,
			tag: 1100
		},
		res: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1101
		},
		reject: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1120
		},
		autoReject: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1121
		}
	},
	wc_sessionSettle: {
		req: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1102
		},
		res: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1103
		}
	},
	wc_sessionUpdate: {
		req: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1104
		},
		res: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1105
		}
	},
	wc_sessionExtend: {
		req: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1106
		},
		res: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1107
		}
	},
	wc_sessionRequest: {
		req: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !0,
			tag: 1108
		},
		res: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1109
		}
	},
	wc_sessionEvent: {
		req: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !0,
			tag: 1110
		},
		res: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1111
		}
	},
	wc_sessionDelete: {
		req: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1112
		},
		res: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1113
		}
	},
	wc_sessionPing: {
		req: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1114
		},
		res: {
			ttl: import_cjs.ONE_DAY,
			prompt: !1,
			tag: 1115
		}
	},
	wc_sessionAuthenticate: {
		req: {
			ttl: import_cjs.ONE_HOUR,
			prompt: !0,
			tag: 1116
		},
		res: {
			ttl: import_cjs.ONE_HOUR,
			prompt: !1,
			tag: 1117
		},
		reject: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1118
		},
		autoReject: {
			ttl: import_cjs.FIVE_MINUTES,
			prompt: !1,
			tag: 1119
		}
	}
}, _e = {
	min: import_cjs.FIVE_MINUTES,
	max: import_cjs.SEVEN_DAYS
}, $$1 = {
	idle: "IDLE",
	active: "ACTIVE"
}, yt$1 = {
	eth_sendTransaction: { key: "" },
	eth_sendRawTransaction: { key: "" },
	wallet_sendCalls: { key: "" },
	solana_signTransaction: { key: "signature" },
	solana_signAllTransactions: { key: "transactions" },
	solana_signAndSendTransaction: { key: "signature" },
	sui_signAndExecuteTransaction: { key: "digest" },
	sui_signTransaction: { key: "" },
	hedera_signAndExecuteTransaction: { key: "transactionId" },
	hedera_executeTransaction: { key: "transactionId" },
	near_signTransaction: { key: "" },
	near_signTransactions: { key: "" },
	tron_signTransaction: { key: "txID" },
	xrpl_signTransaction: { key: "" },
	xrpl_signTransactionFor: { key: "" },
	algo_signTxn: { key: "" },
	sendTransfer: { key: "txid" },
	stacks_stxTransfer: { key: "txId" },
	polkadot_signTransaction: { key: "" },
	cosmos_signDirect: { key: "" }
}, wt$1 = "request", mt$1 = [
	"wc_sessionPropose",
	"wc_sessionRequest",
	"wc_authRequest",
	"wc_sessionAuthenticate"
], ft$1 = "auth", Et$2 = "authKeys", St$2 = "pairingTopics", Rt$2 = "requests", le$1 = `wc@1.5:${ft$1}:`, pe$1 = `${le$1}:PUB_KEY`;
var Ns = Object.defineProperty, Os = Object.defineProperties, bs = Object.getOwnPropertyDescriptors, vt$1 = Object.getOwnPropertySymbols, As = Object.prototype.hasOwnProperty, xs = Object.prototype.propertyIsEnumerable, $e$1 = (E, o, t) => o in E ? Ns(E, o, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : E[o] = t, R$1 = (E, o) => {
	for (var t in o || (o = {})) As.call(o, t) && $e$1(E, t, o[t]);
	if (vt$1) for (var t of vt$1(o)) xs.call(o, t) && $e$1(E, t, o[t]);
	return E;
}, O$1 = (E, o) => Os(E, bs(o)), c = (E, o, t) => $e$1(E, typeof o != "symbol" ? o + "" : o, t);
var Cs = class extends V$2 {
	constructor(o) {
		super(o), c(this, "name", gt$1), c(this, "events", new import_events.default()), c(this, "initialized", !1), c(this, "requestQueue", {
			state: $$1.idle,
			queue: []
		}), c(this, "sessionRequestQueue", {
			state: $$1.idle,
			queue: []
		}), c(this, "emittedSessionRequests", new ki$2({ limit: 500 })), c(this, "requestQueueDelay", import_cjs.ONE_SECOND), c(this, "expectedPairingMethodMap", /* @__PURE__ */ new Map()), c(this, "recentlyDeletedMap", /* @__PURE__ */ new Map()), c(this, "recentlyDeletedLimit", 200), c(this, "relayMessageCache", []), c(this, "pendingSessions", /* @__PURE__ */ new Map()), c(this, "init", async () => {
			this.initialized || (await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.registerPairingEvents(), await this.registerLinkModeListeners(), this.client.core.pairing.register({ methods: Object.keys(P$1) }), this.initialized = !0, setTimeout(async () => {
				await this.processPendingMessageEvents(), this.sessionRequestQueue.queue = this.getPendingSessionRequests(), this.processSessionRequestQueue();
			}, (0, import_cjs.toMiliseconds)(this.requestQueueDelay)));
		}), c(this, "connect", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			const e = O$1(R$1({}, t), {
				requiredNamespaces: t.requiredNamespaces || {},
				optionalNamespaces: t.optionalNamespaces || {}
			});
			await this.isValidConnect(e), e.optionalNamespaces = qa(e.requiredNamespaces, e.optionalNamespaces), e.requiredNamespaces = {};
			const { pairingTopic: s, requiredNamespaces: i, optionalNamespaces: r, sessionProperties: n, scopedProperties: a, relays: l } = e;
			let p = s, h, u = !1;
			try {
				if (p) {
					const T = this.client.core.pairing.pairings.get(p);
					this.client.logger.warn("connect() with existing pairing topic is deprecated and will be removed in the next major release."), u = T.active;
				}
			} catch (T) {
				throw this.client.logger.error(`connect() -> pairing.get(${p}) failed`), T;
			}
			if (!p || !u) {
				const { topic: T, uri: K } = await this.client.core.pairing.create({ internal: { skipSubscribe: !0 } });
				p = T, h = K;
			}
			if (!p) {
				const { message: T } = Bt$3("NO_MATCHING_KEY", `connect() pairing topic: ${p}`);
				throw new Error(T);
			}
			const d = await this.client.core.crypto.generateKeyPair(), y = P$1.wc_sessionPropose.req.ttl || import_cjs.FIVE_MINUTES, w = Ni$1(y), m = O$1(R$1(R$1({
				requiredNamespaces: i,
				optionalNamespaces: r,
				relays: l ?? [{ protocol: "irn" }],
				proposer: {
					publicKey: d,
					metadata: this.client.metadata
				},
				expiryTimestamp: w,
				pairingTopic: p
			}, n && { sessionProperties: n }), a && { scopedProperties: a }), { id: payloadId() }), S = _i$2("session_connect", m.id), { reject: _, resolve: b, done: V } = Bi$1(y, Me$1), I = ({ id: T }) => {
				T === m.id && (this.client.events.off("proposal_expire", I), this.pendingSessions.delete(m.id), this.events.emit(S, { error: {
					message: "Proposal expired",
					code: 0
				} }));
			};
			return this.client.events.on("proposal_expire", I), this.events.once(S, ({ error: T, session: K }) => {
				this.client.events.off("proposal_expire", I), T ? _(T) : K && b(K);
			}), await this.sendProposeSession({
				proposal: m,
				publishOpts: {
					internal: { throwOnFailedPublish: !0 },
					tvf: { correlationId: m.id }
				}
			}), await this.setProposal(m.id, m), {
				uri: h,
				approval: V
			};
		}), c(this, "pair", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				return await this.client.core.pairing.pair(t);
			} catch (e) {
				throw this.client.logger.error("pair() failed"), e;
			}
		}), c(this, "approve", async (t) => {
			var e, s, i;
			const r = this.client.core.eventClient.createEvent({ properties: {
				topic: (e = t?.id) == null ? void 0 : e.toString(),
				trace: [rr.session_approve_started]
			} });
			try {
				this.isInitialized(), await this.confirmOnlineStateOrThrow();
			} catch (N) {
				throw r.setError(nr.no_internet_connection), N;
			}
			try {
				await this.isValidProposalId(t?.id);
			} catch (N) {
				throw this.client.logger.error(`approve() -> proposal.get(${t?.id}) failed`), r.setError(nr.proposal_not_found), N;
			}
			try {
				await this.isValidApprove(t);
			} catch (N) {
				throw this.client.logger.error("approve() -> isValidApprove() failed"), r.setError(nr.session_approve_namespace_validation_failure), N;
			}
			const { id: n, relayProtocol: a, namespaces: l, sessionProperties: p, scopedProperties: h, sessionConfig: u } = t, d = this.client.proposal.get(n);
			this.client.core.eventClient.deleteEvent({ eventId: r.eventId });
			const { pairingTopic: y, proposer: w, requiredNamespaces: m, optionalNamespaces: S } = d;
			let _ = (s = this.client.core.eventClient) == null ? void 0 : s.getEvent({ topic: y });
			_ || (_ = (i = this.client.core.eventClient) == null ? void 0 : i.createEvent({
				type: rr.session_approve_started,
				properties: {
					topic: y,
					trace: [rr.session_approve_started, rr.session_namespaces_validation_success]
				}
			}));
			const b = await this.client.core.crypto.generateKeyPair(), V = w.publicKey, I = await this.client.core.crypto.generateSharedKey(b, V), T = R$1(R$1(R$1({
				relay: { protocol: a ?? "irn" },
				namespaces: l,
				controller: {
					publicKey: b,
					metadata: this.client.metadata
				},
				expiry: Ni$1(W$2)
			}, p && { sessionProperties: p }), h && { scopedProperties: h }), u && { sessionConfig: u }), K = ee$1.relay;
			_.addTrace(rr.subscribing_session_topic);
			try {
				await this.client.core.relayer.subscribe(I, {
					transportType: K,
					internal: { skipSubscribe: !0 }
				});
			} catch (N) {
				throw _.setError(nr.subscribe_session_topic_failure), N;
			}
			_.addTrace(rr.subscribe_session_topic_success);
			const Ee = O$1(R$1({}, T), {
				topic: I,
				requiredNamespaces: m,
				optionalNamespaces: S,
				pairingTopic: y,
				acknowledged: !1,
				self: T.controller,
				peer: {
					publicKey: w.publicKey,
					metadata: w.metadata
				},
				controller: b,
				transportType: ee$1.relay
			});
			await this.client.session.set(I, Ee), _.addTrace(rr.store_session);
			try {
				await this.sendApproveSession({
					sessionTopic: I,
					proposal: d,
					pairingProposalResponse: {
						relay: { protocol: a ?? "irn" },
						responderPublicKey: b
					},
					sessionSettleRequest: T,
					publishOpts: {
						internal: { throwOnFailedPublish: !0 },
						tvf: { correlationId: n }
					}
				}), _.addTrace(rr.session_approve_publish_success);
			} catch (N) {
				throw this.client.logger.error(N), this.client.session.delete(I, zt$3("USER_DISCONNECTED")), await this.client.core.relayer.unsubscribe(I), N;
			}
			return this.client.core.eventClient.deleteEvent({ eventId: _.eventId }), await this.client.core.pairing.updateMetadata({
				topic: y,
				metadata: w.metadata
			}), await this.deleteProposal(n), await this.client.core.pairing.activate({ topic: y }), await this.setExpiry(I, Ni$1(W$2)), {
				topic: I,
				acknowledged: () => Promise.resolve(this.client.session.get(I))
			};
		}), c(this, "reject", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidReject(t);
			} catch (r) {
				throw this.client.logger.error("reject() -> isValidReject() failed"), r;
			}
			const { id: e, reason: s } = t;
			let i;
			try {
				i = this.client.proposal.get(e).pairingTopic;
			} catch (r) {
				throw this.client.logger.error(`reject() -> proposal.get(${e}) failed`), r;
			}
			i && await this.sendError({
				id: e,
				topic: i,
				error: s,
				rpcOpts: P$1.wc_sessionPropose.reject
			}), await this.deleteProposal(e);
		}), c(this, "update", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidUpdate(t);
			} catch (h) {
				throw this.client.logger.error("update() -> isValidUpdate() failed"), h;
			}
			const { topic: e, namespaces: s } = t, { done: i, resolve: r, reject: n } = Bi$1(), a = payloadId(), l = getBigIntRpcId().toString(), p = this.client.session.get(e).namespaces;
			return this.events.once(_i$2("session_update", a), ({ error: h }) => {
				h ? n(h) : r();
			}), await this.client.session.update(e, { namespaces: s }), await this.sendRequest({
				topic: e,
				method: "wc_sessionUpdate",
				params: { namespaces: s },
				throwOnFailedPublish: !0,
				clientRpcId: a,
				relayRpcId: l
			}).catch((h) => {
				this.client.logger.error(h), this.client.session.update(e, { namespaces: p }), n(h);
			}), { acknowledged: i };
		}), c(this, "extend", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidExtend(t);
			} catch (a) {
				throw this.client.logger.error("extend() -> isValidExtend() failed"), a;
			}
			const { topic: e } = t, s = payloadId(), { done: i, resolve: r, reject: n } = Bi$1();
			return this.events.once(_i$2("session_extend", s), ({ error: a }) => {
				a ? n(a) : r();
			}), await this.setExpiry(e, Ni$1(W$2)), this.sendRequest({
				topic: e,
				method: "wc_sessionExtend",
				params: {},
				clientRpcId: s,
				throwOnFailedPublish: !0
			}).catch((a) => {
				n(a);
			}), { acknowledged: i };
		}), c(this, "request", async (t) => {
			this.isInitialized();
			try {
				await this.isValidRequest(t);
			} catch (m) {
				throw this.client.logger.error("request() -> isValidRequest() failed"), m;
			}
			const { chainId: e, request: s, topic: i, expiry: r = P$1.wc_sessionRequest.req.ttl } = t, n = this.client.session.get(i);
			n?.transportType === ee$1.relay && await this.confirmOnlineStateOrThrow();
			const a = payloadId(), l = getBigIntRpcId().toString(), { done: p, resolve: h, reject: u } = Bi$1(r, "Request expired. Please try again.");
			this.events.once(_i$2("session_request", a), ({ error: m, result: S }) => {
				m ? u(m) : h(S);
			});
			const d = "wc_sessionRequest", y = this.getAppLinkIfEnabled(n.peer.metadata, n.transportType);
			if (y) return await this.sendRequest({
				clientRpcId: a,
				relayRpcId: l,
				topic: i,
				method: d,
				params: {
					request: O$1(R$1({}, s), { expiryTimestamp: Ni$1(r) }),
					chainId: e
				},
				expiry: r,
				throwOnFailedPublish: !0,
				appLink: y
			}).catch((m) => u(m)), this.client.events.emit("session_request_sent", {
				topic: i,
				request: s,
				chainId: e,
				id: a
			}), await p();
			const w = {
				request: O$1(R$1({}, s), { expiryTimestamp: Ni$1(r) }),
				chainId: e
			};
			return await Promise.all([
				new Promise(async (m) => {
					await this.sendRequest({
						clientRpcId: a,
						relayRpcId: l,
						topic: i,
						method: d,
						params: w,
						expiry: r,
						throwOnFailedPublish: !0,
						tvf: this.getTVFParams(a, w)
					}).catch((S) => u(S)), this.client.events.emit("session_request_sent", {
						topic: i,
						request: s,
						chainId: e,
						id: a
					}), m();
				}),
				new Promise(async (m) => {
					var S;
					if (!((S = n.sessionConfig) != null && S.disableDeepLink)) await Ri$1({
						id: a,
						topic: i,
						wcDeepLink: await $i$1(this.client.core.storage, Le$1)
					});
					m();
				}),
				p()
			]).then((m) => m[2]);
		}), c(this, "respond", async (t) => {
			var e, s;
			this.isInitialized();
			const i = this.client.core.eventClient.createEvent({ properties: {
				topic: t?.topic || ((s = (e = t?.response) == null ? void 0 : e.id) == null ? void 0 : s.toString()),
				trace: [rr.session_request_response_started]
			} });
			try {
				await this.isValidRespond(t);
			} catch (h) {
				throw i.addTrace(h?.message), i.setError(nr.session_request_response_validation_failure), h;
			}
			i.addTrace(rr.session_request_response_validation_success);
			const { topic: r, response: n } = t, { id: a } = n, l = this.client.session.get(r);
			l.transportType === ee$1.relay && await this.confirmOnlineStateOrThrow();
			const p = this.getAppLinkIfEnabled(l.peer.metadata, l.transportType);
			try {
				i.addTrace(rr.session_request_response_publish_started), isJsonRpcResult(n) ? await this.sendResult({
					id: a,
					topic: r,
					result: n.result,
					throwOnFailedPublish: !0,
					appLink: p
				}) : isJsonRpcError(n) && await this.sendError({
					id: a,
					topic: r,
					error: n.error,
					appLink: p
				}), this.cleanupAfterResponse(t);
			} catch (h) {
				throw i.addTrace(h?.message), i.setError(nr.session_request_response_publish_failure), h;
			}
		}), c(this, "ping", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidPing(t);
			} catch (s) {
				throw this.client.logger.error("ping() -> isValidPing() failed"), s;
			}
			const { topic: e } = t;
			if (this.client.session.keys.includes(e)) {
				const s = payloadId(), i = getBigIntRpcId().toString(), { done: r, resolve: n, reject: a } = Bi$1();
				this.events.once(_i$2("session_ping", s), ({ error: l }) => {
					l ? a(l) : n();
				}), await Promise.all([this.sendRequest({
					topic: e,
					method: "wc_sessionPing",
					params: {},
					throwOnFailedPublish: !0,
					clientRpcId: s,
					relayRpcId: i
				}), r()]);
			} else this.client.core.pairing.pairings.keys.includes(e) && (this.client.logger.warn("ping() on pairing topic is deprecated and will be removed in the next major release."), await this.client.core.pairing.ping({ topic: e }));
		}), c(this, "emit", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidEmit(t);
			const { topic: e, event: s, chainId: i } = t, r = getBigIntRpcId().toString(), n = payloadId();
			await this.sendRequest({
				topic: e,
				method: "wc_sessionEvent",
				params: {
					event: s,
					chainId: i
				},
				throwOnFailedPublish: !0,
				relayRpcId: r,
				clientRpcId: n
			});
		}), c(this, "disconnect", async (t) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidDisconnect(t);
			const { topic: e } = t;
			if (this.client.session.keys.includes(e)) await this.sendRequest({
				topic: e,
				method: "wc_sessionDelete",
				params: zt$3("USER_DISCONNECTED"),
				throwOnFailedPublish: !0
			}), await this.deleteSession({
				topic: e,
				emitEvent: !1
			});
			else if (this.client.core.pairing.pairings.keys.includes(e)) await this.client.core.pairing.disconnect({ topic: e });
			else {
				const { message: s } = Bt$3("MISMATCHED_TOPIC", `Session or pairing topic not found: ${e}`);
				throw new Error(s);
			}
		}), c(this, "find", (t) => (this.isInitialized(), this.client.session.getAll().filter((e) => Fa(e, t)))), c(this, "getPendingSessionRequests", () => this.client.pendingRequest.getAll()), c(this, "authenticate", async (t, e) => {
			var s;
			this.isInitialized(), this.isValidAuthenticate(t);
			const i = e && this.client.core.linkModeSupportedApps.includes(e) && ((s = this.client.metadata.redirect) == null ? void 0 : s.linkMode), r = i ? ee$1.link_mode : ee$1.relay;
			r === ee$1.relay && await this.confirmOnlineStateOrThrow();
			const { chains: n, statement: a = "", uri: l, domain: p, nonce: h, type: u, exp: d, nbf: y, methods: w = [], expiry: m } = t, S = [...t.resources || []], { topic: _, uri: b } = await this.client.core.pairing.create({
				methods: ["wc_sessionAuthenticate"],
				transportType: r
			});
			this.client.logger.info({
				message: "Generated new pairing",
				pairing: {
					topic: _,
					uri: b
				}
			});
			const V = await this.client.core.crypto.generateKeyPair(), I = ha(V);
			if (await Promise.all([this.client.auth.authKeys.set(pe$1, {
				responseTopic: I,
				publicKey: V
			}), this.client.auth.pairingTopics.set(I, {
				topic: I,
				pairingTopic: _
			})]), await this.client.core.relayer.subscribe(I, { transportType: r }), this.client.logger.info(`sending request to new pairing topic: ${_}`), w.length > 0) {
				const { namespace: A } = Je$2(n[0]);
				let k = Kc(A, "request", w);
				je(S) && (k = qc(k, S.pop())), S.push(k);
			}
			const T = m && m > P$1.wc_sessionAuthenticate.req.ttl ? m : P$1.wc_sessionAuthenticate.req.ttl, K = {
				authPayload: {
					type: u ?? "caip122",
					chains: n,
					statement: a,
					aud: l,
					domain: p,
					version: "1",
					nonce: h,
					iat: (/* @__PURE__ */ new Date()).toISOString(),
					exp: d,
					nbf: y,
					resources: S
				},
				requester: {
					publicKey: V,
					metadata: this.client.metadata
				},
				expiryTimestamp: Ni$1(T)
			}, N = {
				requiredNamespaces: {},
				optionalNamespaces: { eip155: {
					chains: n,
					methods: [...new Set(["personal_sign", ...w])],
					events: ["chainChanged", "accountsChanged"]
				} },
				relays: [{ protocol: "irn" }],
				pairingTopic: _,
				proposer: {
					publicKey: V,
					metadata: this.client.metadata
				},
				expiryTimestamp: Ni$1(P$1.wc_sessionPropose.req.ttl),
				id: payloadId()
			}, { done: Tt, resolve: Ue, reject: Se } = Bi$1(T, "Request expired"), ie = payloadId(), he = _i$2("session_connect", N.id), Re = _i$2("session_request", ie), de = async ({ error: A, session: k }) => {
				this.events.off(Re, ve), A ? Se(A) : k && Ue({ session: k });
			}, ve = async (A) => {
				var k, Ge, je$1;
				if (await this.deletePendingAuthRequest(ie, {
					message: "fulfilled",
					code: 0
				}), A.error) {
					const ne = zt$3("WC_METHOD_UNSUPPORTED", "wc_sessionAuthenticate");
					return A.error.code === ne.code ? void 0 : (this.events.off(he, de), Se(A.error.message));
				}
				await this.deleteProposal(N.id), this.events.off(he, de);
				const { cacaos: Fe, responder: H } = A.result, Te = [], Qe = [];
				for (const ne of Fe) {
					await Pc({
						cacao: ne,
						projectId: this.client.core.projectId
					}) || (this.client.logger.error(ne, "Signature verification failed"), Se(zt$3("SESSION_SETTLEMENT_FAILED", "Signature verification failed")));
					const { p: qe } = ne, Pe = je(qe.resources), He = [to$1(qe.iss)], qt = bn$1(qe.iss);
					if (Pe) {
						const Ne = Fc(Pe), Pt = Zc(Pe);
						Te.push(...Ne), He.push(...Pt);
					}
					for (const Ne of He) Qe.push(`${Ne}:${qt}`);
				}
				const re = await this.client.core.crypto.generateSharedKey(V, H.publicKey);
				let ue;
				Te.length > 0 && (ue = {
					topic: re,
					acknowledged: !0,
					self: {
						publicKey: V,
						metadata: this.client.metadata
					},
					peer: H,
					controller: H.publicKey,
					expiry: Ni$1(W$2),
					requiredNamespaces: {},
					optionalNamespaces: {},
					relay: { protocol: "irn" },
					pairingTopic: _,
					namespaces: Ka([...new Set(Te)], [...new Set(Qe)]),
					transportType: r
				}, await this.client.core.relayer.subscribe(re, { transportType: r }), await this.client.session.set(re, ue), _ && await this.client.core.pairing.updateMetadata({
					topic: _,
					metadata: H.metadata
				}), ue = this.client.session.get(re)), (k = this.client.metadata.redirect) != null && k.linkMode && (Ge = H.metadata.redirect) != null && Ge.linkMode && (je$1 = H.metadata.redirect) != null && je$1.universal && e && (this.client.core.addLinkModeSupportedApp(H.metadata.redirect.universal), this.client.session.update(re, { transportType: ee$1.link_mode })), Ue({
					auths: Fe,
					session: ue
				});
			};
			this.events.once(he, de), this.events.once(Re, ve);
			let Ie;
			try {
				if (i) {
					const A = formatJsonRpcRequest("wc_sessionAuthenticate", K, ie);
					this.client.core.history.set(_, A);
					Ie = Ta(e, _, await this.client.core.crypto.encode("", A, {
						type: 2,
						encoding: Ge$2
					}));
				} else await Promise.all([this.sendRequest({
					topic: _,
					method: "wc_sessionAuthenticate",
					params: K,
					expiry: t.expiry,
					throwOnFailedPublish: !0,
					clientRpcId: ie
				}), this.sendRequest({
					topic: _,
					method: "wc_sessionPropose",
					params: N,
					expiry: P$1.wc_sessionPropose.req.ttl,
					throwOnFailedPublish: !0,
					clientRpcId: N.id
				})]);
			} catch (A) {
				throw this.events.off(he, de), this.events.off(Re, ve), A;
			}
			return await this.setProposal(N.id, N), await this.setAuthRequest(ie, {
				request: O$1(R$1({}, K), { verifyContext: {} }),
				pairingTopic: _,
				transportType: r
			}), {
				uri: Ie ?? b,
				response: Tt
			};
		}), c(this, "approveSessionAuthenticate", async (t) => {
			const { id: e, auths: s } = t, i = this.client.core.eventClient.createEvent({ properties: {
				topic: e.toString(),
				trace: [or.authenticated_session_approve_started]
			} });
			try {
				this.isInitialized();
			} catch (m) {
				throw i.setError(ar.no_internet_connection), m;
			}
			const r = this.getPendingAuthRequest(e);
			if (!r) throw i.setError(ar.authenticated_session_pending_request_not_found), /* @__PURE__ */ new Error(`Could not find pending auth request with id ${e}`);
			const n = r.transportType || ee$1.relay;
			n === ee$1.relay && await this.confirmOnlineStateOrThrow();
			const a = r.requester.publicKey, l = await this.client.core.crypto.generateKeyPair(), p = ha(a), h = {
				type: 1,
				receiverPublicKey: a,
				senderPublicKey: l
			}, u = [], d = [];
			for (const m of s) {
				if (!await Pc({
					cacao: m,
					projectId: this.client.core.projectId
				})) {
					i.setError(ar.invalid_cacao);
					const I = zt$3("SESSION_SETTLEMENT_FAILED", "Signature verification failed");
					throw await this.sendError({
						id: e,
						topic: p,
						error: I,
						encodeOpts: h
					}), new Error(I.message);
				}
				i.addTrace(or.cacaos_verified);
				const { p: S } = m, _ = je(S.resources), b = [to$1(S.iss)], V = bn$1(S.iss);
				if (_) {
					const I = Fc(_), T = Zc(_);
					u.push(...I), b.push(...T);
				}
				for (const I of b) d.push(`${I}:${V}`);
			}
			const y = await this.client.core.crypto.generateSharedKey(l, a);
			i.addTrace(or.create_authenticated_session_topic);
			let w;
			if (u?.length > 0) {
				w = {
					topic: y,
					acknowledged: !0,
					self: {
						publicKey: l,
						metadata: this.client.metadata
					},
					peer: {
						publicKey: a,
						metadata: r.requester.metadata
					},
					controller: a,
					expiry: Ni$1(W$2),
					authentication: s,
					requiredNamespaces: {},
					optionalNamespaces: {},
					relay: { protocol: "irn" },
					pairingTopic: r.pairingTopic,
					namespaces: Ka([...new Set(u)], [...new Set(d)]),
					transportType: n
				}, i.addTrace(or.subscribing_authenticated_session_topic);
				try {
					await this.client.core.relayer.subscribe(y, { transportType: n });
				} catch (m) {
					throw i.setError(ar.subscribe_authenticated_session_topic_failure), m;
				}
				i.addTrace(or.subscribe_authenticated_session_topic_success), await this.client.session.set(y, w), i.addTrace(or.store_authenticated_session), await this.client.core.pairing.updateMetadata({
					topic: r.pairingTopic,
					metadata: r.requester.metadata
				});
			}
			i.addTrace(or.publishing_authenticated_session_approve);
			try {
				await this.sendResult({
					topic: p,
					id: e,
					result: {
						cacaos: s,
						responder: {
							publicKey: l,
							metadata: this.client.metadata
						}
					},
					encodeOpts: h,
					throwOnFailedPublish: !0,
					appLink: this.getAppLinkIfEnabled(r.requester.metadata, n)
				});
			} catch (m) {
				throw i.setError(ar.authenticated_session_approve_publish_failure), m;
			}
			return await this.client.auth.requests.delete(e, {
				message: "fulfilled",
				code: 0
			}), await this.client.core.pairing.activate({ topic: r.pairingTopic }), this.client.core.eventClient.deleteEvent({ eventId: i.eventId }), { session: w };
		}), c(this, "rejectSessionAuthenticate", async (t) => {
			this.isInitialized();
			const { id: e, reason: s } = t, i = this.getPendingAuthRequest(e);
			if (!i) throw new Error(`Could not find pending auth request with id ${e}`);
			i.transportType === ee$1.relay && await this.confirmOnlineStateOrThrow();
			const r = i.requester.publicKey, n = await this.client.core.crypto.generateKeyPair(), a = ha(r), l = {
				type: 1,
				receiverPublicKey: r,
				senderPublicKey: n
			};
			await this.sendError({
				id: e,
				topic: a,
				error: s,
				encodeOpts: l,
				rpcOpts: P$1.wc_sessionAuthenticate.reject,
				appLink: this.getAppLinkIfEnabled(i.requester.metadata, i.transportType)
			}), await this.client.auth.requests.delete(e, {
				message: "rejected",
				code: 0
			}), await this.deleteProposal(e);
		}), c(this, "formatAuthMessage", (t) => {
			this.isInitialized();
			const { request: e, iss: s } = t;
			return eo$1(e, s);
		}), c(this, "processRelayMessageCache", () => {
			setTimeout(async () => {
				if (this.relayMessageCache.length !== 0) for (; this.relayMessageCache.length > 0;) try {
					const t = this.relayMessageCache.shift();
					t && await this.onRelayMessage(t);
				} catch (t) {
					this.client.logger.error(t);
				}
			}, 50);
		}), c(this, "cleanupDuplicatePairings", async (t) => {
			if (t.pairingTopic) try {
				const e = this.client.core.pairing.pairings.get(t.pairingTopic), s = this.client.core.pairing.pairings.getAll().filter((i) => {
					var r, n;
					return ((r = i.peerMetadata) == null ? void 0 : r.url) && ((n = i.peerMetadata) == null ? void 0 : n.url) === t.peer.metadata.url && i.topic && i.topic !== e.topic;
				});
				if (s.length === 0) return;
				this.client.logger.info(`Cleaning up ${s.length} duplicate pairing(s)`), await Promise.all(s.map((i) => this.client.core.pairing.disconnect({ topic: i.topic }))), this.client.logger.info("Duplicate pairings clean up finished");
			} catch (e) {
				this.client.logger.error(e);
			}
		}), c(this, "deleteSession", async (t) => {
			var e;
			const { topic: s, expirerHasDeleted: i = !1, emitEvent: r = !0, id: n = 0 } = t, { self: a } = this.client.session.get(s);
			await this.client.core.relayer.unsubscribe(s), await this.client.session.delete(s, zt$3("USER_DISCONNECTED")), this.addToRecentlyDeleted(s, "session"), this.client.core.crypto.keychain.has(a.publicKey) && await this.client.core.crypto.deleteKeyPair(a.publicKey), this.client.core.crypto.keychain.has(s) && await this.client.core.crypto.deleteSymKey(s), i || this.client.core.expirer.del(s), this.client.core.storage.removeItem(Le$1).catch((l) => this.client.logger.warn(l)), this.getPendingSessionRequests().forEach((l) => {
				l.topic === s && this.deletePendingSessionRequest(l.id, zt$3("USER_DISCONNECTED"));
			}), s === ((e = this.sessionRequestQueue.queue[0]) == null ? void 0 : e.topic) && (this.sessionRequestQueue.state = $$1.idle), r && this.client.events.emit("session_delete", {
				id: n,
				topic: s
			});
		}), c(this, "deleteProposal", async (t, e) => {
			if (e) try {
				const s = this.client.proposal.get(t);
				this.client.core.eventClient.getEvent({ topic: s.pairingTopic })?.setError(nr.proposal_expired);
			} catch {}
			await Promise.all([this.client.proposal.delete(t, zt$3("USER_DISCONNECTED")), e ? Promise.resolve() : this.client.core.expirer.del(t)]), this.addToRecentlyDeleted(t, "proposal");
		}), c(this, "deletePendingSessionRequest", async (t, e, s = !1) => {
			await Promise.all([this.client.pendingRequest.delete(t, e), s ? Promise.resolve() : this.client.core.expirer.del(t)]), this.addToRecentlyDeleted(t, "request"), this.sessionRequestQueue.queue = this.sessionRequestQueue.queue.filter((i) => i.id !== t), s && (this.sessionRequestQueue.state = $$1.idle, this.client.events.emit("session_request_expire", { id: t }));
		}), c(this, "deletePendingAuthRequest", async (t, e, s = !1) => {
			await Promise.all([this.client.auth.requests.delete(t, e), s ? Promise.resolve() : this.client.core.expirer.del(t)]);
		}), c(this, "setExpiry", async (t, e) => {
			this.client.session.keys.includes(t) && (this.client.core.expirer.set(t, e), await this.client.session.update(t, { expiry: e }));
		}), c(this, "setProposal", async (t, e) => {
			this.client.core.expirer.set(t, Ni$1(P$1.wc_sessionPropose.req.ttl)), await this.client.proposal.set(t, e);
		}), c(this, "setAuthRequest", async (t, e) => {
			const { request: s, pairingTopic: i, transportType: r = ee$1.relay } = e;
			this.client.core.expirer.set(t, s.expiryTimestamp), await this.client.auth.requests.set(t, {
				authPayload: s.authPayload,
				requester: s.requester,
				expiryTimestamp: s.expiryTimestamp,
				id: t,
				pairingTopic: i,
				verifyContext: s.verifyContext,
				transportType: r
			});
		}), c(this, "setPendingSessionRequest", async (t) => {
			const { id: e, topic: s, params: i, verifyContext: r } = t, n = i.request.expiryTimestamp || Ni$1(P$1.wc_sessionRequest.req.ttl);
			this.client.core.expirer.set(e, n), await this.client.pendingRequest.set(e, {
				id: e,
				topic: s,
				params: i,
				verifyContext: r
			});
		}), c(this, "sendRequest", async (t) => {
			const { topic: e, method: s, params: i, expiry: r, relayRpcId: n, clientRpcId: a, throwOnFailedPublish: l, appLink: p, tvf: h, publishOpts: u = {} } = t, d = formatJsonRpcRequest(s, i, a);
			let y;
			const w = !!p;
			try {
				const _ = w ? Ge$2 : oe$2;
				y = await this.client.core.crypto.encode(e, d, { encoding: _ });
			} catch (_) {
				throw await this.cleanup(), this.client.logger.error(`sendRequest() -> core.crypto.encode() for topic ${e} failed`), _;
			}
			let m;
			if (mt$1.includes(s)) {
				const _ = pa(JSON.stringify(d)), b = pa(y);
				m = await this.client.core.verify.register({
					id: b,
					decryptedId: _
				});
			}
			const S = R$1(R$1({}, P$1[s].req), u);
			if (S.attestation = m, r && (S.ttl = r), n && (S.id = n), this.client.core.history.set(e, d), w) {
				const _ = Ta(p, e, y);
				await global.Linking.openURL(_, this.client.name);
			} else S.tvf = O$1(R$1({}, h), { correlationId: d.id }), l ? (S.internal = O$1(R$1({}, S.internal), { throwOnFailedPublish: !0 }), await this.client.core.relayer.publish(e, y, S)) : this.client.core.relayer.publish(e, y, S).catch((_) => this.client.logger.error(_));
			return d.id;
		}), c(this, "sendProposeSession", async (t) => {
			const { proposal: e, publishOpts: s } = t, i = formatJsonRpcRequest("wc_sessionPropose", e, e.id);
			this.client.core.history.set(e.pairingTopic, i);
			const r = await this.client.core.crypto.encode(e.pairingTopic, i, { encoding: oe$2 }), n = pa(JSON.stringify(i)), a = pa(r), l = await this.client.core.verify.register({
				id: a,
				decryptedId: n
			});
			await this.client.core.relayer.publishCustom({
				payload: {
					pairingTopic: e.pairingTopic,
					sessionProposal: r
				},
				opts: O$1(R$1({}, s), {
					publishMethod: "wc_proposeSession",
					attestation: l
				})
			});
		}), c(this, "sendApproveSession", async (t) => {
			const { sessionTopic: e, pairingProposalResponse: s, proposal: i, sessionSettleRequest: r, publishOpts: n } = t, a = formatJsonRpcResult(i.id, s), l = await this.client.core.crypto.encode(i.pairingTopic, a, { encoding: oe$2 }), p = formatJsonRpcRequest("wc_sessionSettle", r, n?.id), h = await this.client.core.crypto.encode(e, p, { encoding: oe$2 });
			this.client.core.history.set(e, p), await this.client.core.relayer.publishCustom({
				payload: {
					sessionTopic: e,
					pairingTopic: i.pairingTopic,
					sessionProposalResponse: l,
					sessionSettlementRequest: h
				},
				opts: O$1(R$1({}, n), { publishMethod: "wc_approveSession" })
			});
		}), c(this, "sendResult", async (t) => {
			const { id: e, topic: s, result: i, throwOnFailedPublish: r, encodeOpts: n, appLink: a } = t, l = formatJsonRpcResult(e, i);
			let p;
			const h = a && typeof (global == null ? void 0 : global.Linking) < "u";
			try {
				const y = h ? Ge$2 : oe$2;
				p = await this.client.core.crypto.encode(s, l, O$1(R$1({}, n || {}), { encoding: y }));
			} catch (y) {
				throw await this.cleanup(), this.client.logger.error(`sendResult() -> core.crypto.encode() for topic ${s} failed`), y;
			}
			let u, d;
			try {
				u = await this.client.core.history.get(s, e);
				const y = u.request;
				try {
					d = this.getTVFParams(e, y.params, i);
				} catch (w) {
					this.client.logger.warn(`sendResult() -> getTVFParams() failed: ${w?.message}`);
				}
			} catch (y) {
				throw this.client.logger.error(`sendResult() -> history.get(${s}, ${e}) failed`), y;
			}
			if (h) {
				const y = Ta(a, s, p);
				await global.Linking.openURL(y, this.client.name);
			} else {
				const w = P$1[u.request.method].res;
				w.tvf = O$1(R$1({}, d), { correlationId: e }), r ? (w.internal = O$1(R$1({}, w.internal), { throwOnFailedPublish: !0 }), await this.client.core.relayer.publish(s, p, w)) : this.client.core.relayer.publish(s, p, w).catch((m) => this.client.logger.error(m));
			}
			await this.client.core.history.resolve(l);
		}), c(this, "sendError", async (t) => {
			const { id: e, topic: s, error: i, encodeOpts: r, rpcOpts: n, appLink: a } = t, l = formatJsonRpcError(e, i);
			let p;
			const h = a && typeof (global == null ? void 0 : global.Linking) < "u";
			try {
				const d = h ? Ge$2 : oe$2;
				p = await this.client.core.crypto.encode(s, l, O$1(R$1({}, r || {}), { encoding: d }));
			} catch (d) {
				throw await this.cleanup(), this.client.logger.error(`sendError() -> core.crypto.encode() for topic ${s} failed`), d;
			}
			let u;
			try {
				u = await this.client.core.history.get(s, e);
			} catch (d) {
				throw this.client.logger.error(`sendError() -> history.get(${s}, ${e}) failed`), d;
			}
			if (h) {
				const d = Ta(a, s, p);
				await global.Linking.openURL(d, this.client.name);
			} else {
				const d = u.request.method, y = n || P$1[d].res;
				this.client.core.relayer.publish(s, p, y);
			}
			await this.client.core.history.resolve(l);
		}), c(this, "cleanup", async () => {
			const t = [], e = [];
			this.client.session.getAll().forEach((s) => {
				let i = !1;
				Ui$1(s.expiry) && (i = !0), this.client.core.crypto.keychain.has(s.topic) || (i = !0), i && t.push(s.topic);
			}), this.client.proposal.getAll().forEach((s) => {
				Ui$1(s.expiryTimestamp) && e.push(s.id);
			}), await Promise.all([...t.map((s) => this.deleteSession({ topic: s })), ...e.map((s) => this.deleteProposal(s))]);
		}), c(this, "onProviderMessageEvent", async (t) => {
			!this.initialized || this.relayMessageCache.length > 0 ? this.relayMessageCache.push(t) : await this.onRelayMessage(t);
		}), c(this, "onRelayEventRequest", async (t) => {
			this.requestQueue.queue.push(t), await this.processRequestsQueue();
		}), c(this, "processRequestsQueue", async () => {
			if (this.requestQueue.state === $$1.active) {
				this.client.logger.info("Request queue already active, skipping...");
				return;
			}
			for (this.client.logger.info(`Request queue starting with ${this.requestQueue.queue.length} requests`); this.requestQueue.queue.length > 0;) {
				this.requestQueue.state = $$1.active;
				const t = this.requestQueue.queue.shift();
				if (t) try {
					await this.processRequest(t);
				} catch (e) {
					this.client.logger.warn(e);
				}
			}
			this.requestQueue.state = $$1.idle;
		}), c(this, "processRequest", async (t) => {
			const { topic: e, payload: s, attestation: i, transportType: r, encryptedId: n } = t, a = s.method;
			if (!this.shouldIgnorePairingRequest({
				topic: e,
				requestMethod: a
			})) switch (a) {
				case "wc_sessionPropose": return await this.onSessionProposeRequest({
					topic: e,
					payload: s,
					attestation: i,
					encryptedId: n
				});
				case "wc_sessionSettle": return await this.onSessionSettleRequest(e, s);
				case "wc_sessionUpdate": return await this.onSessionUpdateRequest(e, s);
				case "wc_sessionExtend": return await this.onSessionExtendRequest(e, s);
				case "wc_sessionPing": return await this.onSessionPingRequest(e, s);
				case "wc_sessionDelete": return await this.onSessionDeleteRequest(e, s);
				case "wc_sessionRequest": return await this.onSessionRequest({
					topic: e,
					payload: s,
					attestation: i,
					encryptedId: n,
					transportType: r
				});
				case "wc_sessionEvent": return await this.onSessionEventRequest(e, s);
				case "wc_sessionAuthenticate": return await this.onSessionAuthenticateRequest({
					topic: e,
					payload: s,
					attestation: i,
					encryptedId: n,
					transportType: r
				});
				default: return this.client.logger.info(`Unsupported request method ${a}`);
			}
		}), c(this, "onRelayEventResponse", async (t) => {
			const { topic: e, payload: s, transportType: i } = t, r = (await this.client.core.history.get(e, s.id)).request.method;
			switch (r) {
				case "wc_sessionPropose": return this.onSessionProposeResponse(e, s, i);
				case "wc_sessionSettle": return this.onSessionSettleResponse(e, s);
				case "wc_sessionUpdate": return this.onSessionUpdateResponse(e, s);
				case "wc_sessionExtend": return this.onSessionExtendResponse(e, s);
				case "wc_sessionPing": return this.onSessionPingResponse(e, s);
				case "wc_sessionRequest": return this.onSessionRequestResponse(e, s);
				case "wc_sessionAuthenticate": return this.onSessionAuthenticateResponse(e, s);
				default: return this.client.logger.info(`Unsupported response method ${r}`);
			}
		}), c(this, "onRelayEventUnknownPayload", (t) => {
			const { topic: e } = t, { message: s } = Bt$3("MISSING_OR_INVALID", `Decoded payload on topic ${e} is not identifiable as a JSON-RPC request or a response.`);
			throw new Error(s);
		}), c(this, "shouldIgnorePairingRequest", (t) => {
			const { topic: e, requestMethod: s } = t, i = this.expectedPairingMethodMap.get(e);
			return !i || i.includes(s) ? !1 : !!(i.includes("wc_sessionAuthenticate") && this.client.events.listenerCount("session_authenticate") > 0);
		}), c(this, "onSessionProposeRequest", async (t) => {
			const { topic: e, payload: s, attestation: i, encryptedId: r } = t, { params: n, id: a } = s;
			try {
				const l = this.client.core.eventClient.getEvent({ topic: e });
				this.client.events.listenerCount("session_proposal") === 0 && (console.warn("No listener for session_proposal event"), l?.setError(X$1.proposal_listener_not_found)), this.isValidConnect(R$1({}, s.params));
				const h = R$1({
					id: a,
					pairingTopic: e,
					expiryTimestamp: n.expiryTimestamp || Ni$1(P$1.wc_sessionPropose.req.ttl),
					attestation: i,
					encryptedId: r
				}, n);
				await this.setProposal(a, h);
				const u = await this.getVerifyContext({
					attestationId: i,
					hash: pa(JSON.stringify(s)),
					encryptedId: r,
					metadata: h.proposer.metadata
				});
				l?.addTrace(Y$1.emit_session_proposal), this.client.events.emit("session_proposal", {
					id: a,
					params: h,
					verifyContext: u
				});
			} catch (l) {
				await this.sendError({
					id: a,
					topic: e,
					error: l,
					rpcOpts: P$1.wc_sessionPropose.autoReject
				}), this.client.logger.error(l);
			}
		}), c(this, "onSessionProposeResponse", async (t, e, s) => {
			const { id: i } = e;
			if (isJsonRpcResult(e)) {
				const { result: r } = e;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					result: r
				});
				const n = this.client.proposal.get(i);
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					proposal: n
				});
				const a = n.proposer.publicKey;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					selfPublicKey: a
				});
				const l = r.responderPublicKey;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					peerPublicKey: l
				});
				const p = await this.client.core.crypto.generateSharedKey(a, l);
				this.pendingSessions.set(i, {
					sessionTopic: p,
					pairingTopic: t,
					proposalId: i,
					publicKey: a
				});
				const h = await this.client.core.relayer.subscribe(p, { transportType: s });
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					subscriptionId: h
				}), await this.client.core.pairing.activate({ topic: t });
			} else if (isJsonRpcError(e)) {
				await this.deleteProposal(i);
				const r = _i$2("session_connect", i);
				if (this.events.listenerCount(r) === 0) throw new Error(`emitting ${r} without any listeners, 954`);
				this.events.emit(r, { error: e.error });
			}
		}), c(this, "onSessionSettleRequest", async (t, e) => {
			const { id: s, params: i } = e;
			try {
				this.isValidSessionSettleRequest(i);
				const { relay: r, controller: n, expiry: a, namespaces: l, sessionProperties: p, scopedProperties: h, sessionConfig: u } = e.params, d = [...this.pendingSessions.values()].find((m) => m.sessionTopic === t);
				if (!d) return this.client.logger.error(`Pending session not found for topic ${t}`);
				const y = this.client.proposal.get(d.proposalId), w = O$1(R$1(R$1(R$1({
					topic: t,
					relay: r,
					expiry: a,
					namespaces: l,
					acknowledged: !0,
					pairingTopic: d.pairingTopic,
					requiredNamespaces: y.requiredNamespaces,
					optionalNamespaces: y.optionalNamespaces,
					controller: n.publicKey,
					self: {
						publicKey: d.publicKey,
						metadata: this.client.metadata
					},
					peer: {
						publicKey: n.publicKey,
						metadata: n.metadata
					}
				}, p && { sessionProperties: p }), h && { scopedProperties: h }), u && { sessionConfig: u }), { transportType: ee$1.relay });
				await this.client.session.set(w.topic, w), await this.setExpiry(w.topic, w.expiry), await this.client.core.pairing.updateMetadata({
					topic: d.pairingTopic,
					metadata: w.peer.metadata
				}), this.client.events.emit("session_connect", { session: w }), this.events.emit(_i$2("session_connect", d.proposalId), { session: w }), this.pendingSessions.delete(d.proposalId), this.deleteProposal(d.proposalId, !1), this.cleanupDuplicatePairings(w), await this.sendResult({
					id: e.id,
					topic: t,
					result: !0
				});
			} catch (r) {
				await this.sendError({
					id: s,
					topic: t,
					error: r
				}), this.client.logger.error(r);
			}
		}), c(this, "onSessionSettleResponse", async (t, e) => {
			const { id: s } = e;
			isJsonRpcResult(e) ? (await this.client.session.update(t, { acknowledged: !0 }), this.events.emit(_i$2("session_approve", s), {})) : isJsonRpcError(e) && (await this.client.session.delete(t, zt$3("USER_DISCONNECTED")), this.events.emit(_i$2("session_approve", s), { error: e.error }));
		}), c(this, "onSessionUpdateRequest", async (t, e) => {
			const { params: s, id: i } = e;
			try {
				const r = `${t}_session_update`, n = hu.get(r);
				if (n && this.isRequestOutOfSync(n, i)) {
					this.client.logger.warn(`Discarding out of sync request - ${i}`), this.sendError({
						id: i,
						topic: t,
						error: zt$3("INVALID_UPDATE_REQUEST")
					});
					return;
				}
				this.isValidUpdate(R$1({ topic: t }, s));
				try {
					hu.set(r, i), await this.client.session.update(t, { namespaces: s.namespaces }), await this.sendResult({
						id: i,
						topic: t,
						result: !0
					});
				} catch (a) {
					throw hu.delete(r), a;
				}
				this.client.events.emit("session_update", {
					id: i,
					topic: t,
					params: s
				});
			} catch (r) {
				await this.sendError({
					id: i,
					topic: t,
					error: r
				}), this.client.logger.error(r);
			}
		}), c(this, "isRequestOutOfSync", (t, e) => e.toString().slice(0, -3) < t.toString().slice(0, -3)), c(this, "onSessionUpdateResponse", (t, e) => {
			const { id: s } = e, i = _i$2("session_update", s);
			if (this.events.listenerCount(i) === 0) throw new Error(`emitting ${i} without any listeners`);
			isJsonRpcResult(e) ? this.events.emit(_i$2("session_update", s), {}) : isJsonRpcError(e) && this.events.emit(_i$2("session_update", s), { error: e.error });
		}), c(this, "onSessionExtendRequest", async (t, e) => {
			const { id: s } = e;
			try {
				this.isValidExtend({ topic: t }), await this.setExpiry(t, Ni$1(W$2)), await this.sendResult({
					id: s,
					topic: t,
					result: !0
				}), this.client.events.emit("session_extend", {
					id: s,
					topic: t
				});
			} catch (i) {
				await this.sendError({
					id: s,
					topic: t,
					error: i
				}), this.client.logger.error(i);
			}
		}), c(this, "onSessionExtendResponse", (t, e) => {
			const { id: s } = e, i = _i$2("session_extend", s);
			if (this.events.listenerCount(i) === 0) throw new Error(`emitting ${i} without any listeners`);
			isJsonRpcResult(e) ? this.events.emit(_i$2("session_extend", s), {}) : isJsonRpcError(e) && this.events.emit(_i$2("session_extend", s), { error: e.error });
		}), c(this, "onSessionPingRequest", async (t, e) => {
			const { id: s } = e;
			try {
				this.isValidPing({ topic: t }), await this.sendResult({
					id: s,
					topic: t,
					result: !0,
					throwOnFailedPublish: !0
				}), this.client.events.emit("session_ping", {
					id: s,
					topic: t
				});
			} catch (i) {
				await this.sendError({
					id: s,
					topic: t,
					error: i
				}), this.client.logger.error(i);
			}
		}), c(this, "onSessionPingResponse", (t, e) => {
			const { id: s } = e, i = _i$2("session_ping", s);
			setTimeout(() => {
				if (this.events.listenerCount(i) === 0) throw new Error(`emitting ${i} without any listeners 2176`);
				isJsonRpcResult(e) ? this.events.emit(_i$2("session_ping", s), {}) : isJsonRpcError(e) && this.events.emit(_i$2("session_ping", s), { error: e.error });
			}, 500);
		}), c(this, "onSessionDeleteRequest", async (t, e) => {
			const { id: s } = e;
			try {
				this.isValidDisconnect({
					topic: t,
					reason: e.params
				}), await Promise.all([
					new Promise((i) => {
						this.client.core.relayer.once(C$3.publish, async () => {
							i(await this.deleteSession({
								topic: t,
								id: s
							}));
						});
					}),
					this.sendResult({
						id: s,
						topic: t,
						result: !0
					}),
					this.cleanupPendingSentRequestsForTopic({
						topic: t,
						error: zt$3("USER_DISCONNECTED")
					})
				]).catch((i) => this.client.logger.error(i));
			} catch (i) {
				this.client.logger.error(i);
			}
		}), c(this, "onSessionRequest", async (t) => {
			var e, s, i;
			const { topic: r, payload: n, attestation: a, encryptedId: l, transportType: p } = t, { id: h, params: u } = n;
			try {
				await this.isValidRequest(R$1({ topic: r }, u));
				const d = this.client.session.get(r), w = {
					id: h,
					topic: r,
					params: u,
					verifyContext: await this.getVerifyContext({
						attestationId: a,
						hash: pa(JSON.stringify(formatJsonRpcRequest("wc_sessionRequest", u, h))),
						encryptedId: l,
						metadata: d.peer.metadata,
						transportType: p
					})
				};
				await this.setPendingSessionRequest(w), p === ee$1.link_mode && (e = d.peer.metadata.redirect) != null && e.universal && this.client.core.addLinkModeSupportedApp((s = d.peer.metadata.redirect) == null ? void 0 : s.universal), (i = this.client.signConfig) != null && i.disableRequestQueue ? this.emitSessionRequest(w) : (this.addSessionRequestToSessionRequestQueue(w), this.processSessionRequestQueue());
			} catch (d) {
				await this.sendError({
					id: h,
					topic: r,
					error: d
				}), this.client.logger.error(d);
			}
		}), c(this, "onSessionRequestResponse", (t, e) => {
			const { id: s } = e, i = _i$2("session_request", s);
			if (this.events.listenerCount(i) === 0) throw new Error(`emitting ${i} without any listeners`);
			isJsonRpcResult(e) ? this.events.emit(_i$2("session_request", s), { result: e.result }) : isJsonRpcError(e) && this.events.emit(_i$2("session_request", s), { error: e.error });
		}), c(this, "onSessionEventRequest", async (t, e) => {
			const { id: s, params: i } = e;
			try {
				const r = `${t}_session_event_${i.event.name}`, n = hu.get(r);
				if (n && this.isRequestOutOfSync(n, s)) {
					this.client.logger.info(`Discarding out of sync request - ${s}`);
					return;
				}
				this.isValidEmit(R$1({ topic: t }, i)), this.client.events.emit("session_event", {
					id: s,
					topic: t,
					params: i
				}), hu.set(r, s);
			} catch (r) {
				await this.sendError({
					id: s,
					topic: t,
					error: r
				}), this.client.logger.error(r);
			}
		}), c(this, "onSessionAuthenticateResponse", (t, e) => {
			const { id: s } = e;
			this.client.logger.trace({
				type: "method",
				method: "onSessionAuthenticateResponse",
				topic: t,
				payload: e
			}), isJsonRpcResult(e) ? this.events.emit(_i$2("session_request", s), { result: e.result }) : isJsonRpcError(e) && this.events.emit(_i$2("session_request", s), { error: e.error });
		}), c(this, "onSessionAuthenticateRequest", async (t) => {
			var e;
			const { topic: s, payload: i, attestation: r, encryptedId: n, transportType: a } = t;
			try {
				const { requester: l, authPayload: p, expiryTimestamp: h } = i.params, u = await this.getVerifyContext({
					attestationId: r,
					hash: pa(JSON.stringify(i)),
					encryptedId: n,
					metadata: l.metadata,
					transportType: a
				}), d = {
					requester: l,
					pairingTopic: s,
					id: i.id,
					authPayload: p,
					verifyContext: u,
					expiryTimestamp: h
				};
				await this.setAuthRequest(i.id, {
					request: d,
					pairingTopic: s,
					transportType: a
				}), a === ee$1.link_mode && (e = l.metadata.redirect) != null && e.universal && this.client.core.addLinkModeSupportedApp(l.metadata.redirect.universal), this.client.events.emit("session_authenticate", {
					topic: s,
					params: i.params,
					id: i.id,
					verifyContext: u
				});
			} catch (l) {
				this.client.logger.error(l);
				const p = i.params.requester.publicKey, h = await this.client.core.crypto.generateKeyPair(), u = this.getAppLinkIfEnabled(i.params.requester.metadata, a), d = {
					type: 1,
					receiverPublicKey: p,
					senderPublicKey: h
				};
				await this.sendError({
					id: i.id,
					topic: s,
					error: l,
					encodeOpts: d,
					rpcOpts: P$1.wc_sessionAuthenticate.autoReject,
					appLink: u
				});
			}
		}), c(this, "addSessionRequestToSessionRequestQueue", (t) => {
			this.sessionRequestQueue.queue.push(t);
		}), c(this, "cleanupAfterResponse", (t) => {
			this.deletePendingSessionRequest(t.response.id, {
				message: "fulfilled",
				code: 0
			}), setTimeout(() => {
				this.sessionRequestQueue.state = $$1.idle, this.processSessionRequestQueue();
			}, (0, import_cjs.toMiliseconds)(this.requestQueueDelay));
		}), c(this, "cleanupPendingSentRequestsForTopic", ({ topic: t, error: e }) => {
			const s = this.client.core.history.pending;
			s.length > 0 && s.filter((i) => i.topic === t && i.request.method === "wc_sessionRequest").forEach((i) => {
				const r = i.request.id, n = _i$2("session_request", r);
				if (this.events.listenerCount(n) === 0) throw new Error(`emitting ${n} without any listeners`);
				this.events.emit(_i$2("session_request", i.request.id), { error: e });
			});
		}), c(this, "processSessionRequestQueue", () => {
			if (this.sessionRequestQueue.state === $$1.active) {
				this.client.logger.info("session request queue is already active.");
				return;
			}
			const t = this.sessionRequestQueue.queue[0];
			if (!t) {
				this.client.logger.info("session request queue is empty.");
				return;
			}
			try {
				this.emitSessionRequest(t);
			} catch (e) {
				this.client.logger.error(e);
			}
		}), c(this, "emitSessionRequest", (t) => {
			if (this.emittedSessionRequests.has(t.id)) {
				this.client.logger.warn({ id: t.id }, `Skipping emitting \`session_request\` event for duplicate request. id: ${t.id}`);
				return;
			}
			this.sessionRequestQueue.state = $$1.active, this.emittedSessionRequests.add(t.id), this.client.events.emit("session_request", t);
		}), c(this, "onPairingCreated", (t) => {
			if (t.methods && this.expectedPairingMethodMap.set(t.topic, t.methods), t.active) return;
			const e = this.client.proposal.getAll().find((s) => s.pairingTopic === t.topic);
			e && this.onSessionProposeRequest({
				topic: t.topic,
				payload: formatJsonRpcRequest("wc_sessionPropose", O$1(R$1({}, e), {
					requiredNamespaces: e.requiredNamespaces,
					optionalNamespaces: e.optionalNamespaces,
					relays: e.relays,
					proposer: e.proposer,
					sessionProperties: e.sessionProperties,
					scopedProperties: e.scopedProperties
				}), e.id),
				attestation: e.attestation,
				encryptedId: e.encryptedId
			});
		}), c(this, "isValidConnect", async (t) => {
			if (!Qa(t)) {
				const { message: l } = Bt$3("MISSING_OR_INVALID", `connect() params: ${JSON.stringify(t)}`);
				throw new Error(l);
			}
			const { pairingTopic: e, requiredNamespaces: s, optionalNamespaces: i, sessionProperties: r, scopedProperties: n, relays: a } = t;
			if (Dt$2(e) || await this.isValidPairingTopic(e), !Xa(a, !0)) {
				const { message: l } = Bt$3("MISSING_OR_INVALID", `connect() relays: ${a}`);
				throw new Error(l);
			}
			if (s && !Dt$2(s) && Ye$2(s) !== 0) {
				const l = "requiredNamespaces are deprecated and are automatically assigned to optionalNamespaces";
				[
					"fatal",
					"error",
					"silent"
				].includes(this.client.logger.level) ? console.warn(l) : this.client.logger.warn(l), this.validateNamespaces(s, "requiredNamespaces");
			}
			if (i && !Dt$2(i) && Ye$2(i) !== 0 && this.validateNamespaces(i, "optionalNamespaces"), r && !Dt$2(r) && this.validateSessionProps(r, "sessionProperties"), n && !Dt$2(n)) {
				this.validateSessionProps(n, "scopedProperties");
				const l = Object.keys(s || {}).concat(Object.keys(i || {}));
				if (!Object.keys(n).every((p) => l.includes(p.split(":")[0]))) throw new Error(`Scoped properties must be a subset of required/optional namespaces, received: ${JSON.stringify(n)}, required/optional namespaces: ${JSON.stringify(l)}`);
			}
		}), c(this, "validateNamespaces", (t, e) => {
			const s = Wa(t, "connect()", e);
			if (s) throw new Error(s.message);
		}), c(this, "isValidApprove", async (t) => {
			if (!Qa(t)) throw new Error(Bt$3("MISSING_OR_INVALID", `approve() params: ${t}`).message);
			const { id: e, namespaces: s, relayProtocol: i, sessionProperties: r, scopedProperties: n } = t;
			this.checkRecentlyDeleted(e), await this.isValidProposalId(e);
			const a = this.client.proposal.get(e), l = Ss$1(s, "approve()");
			if (l) throw new Error(l.message);
			const p = Ns$1(a.requiredNamespaces, s, "approve()");
			if (p) throw new Error(p.message);
			if (!ft$2(i, !0)) {
				const { message: h } = Bt$3("MISSING_OR_INVALID", `approve() relayProtocol: ${i}`);
				throw new Error(h);
			}
			if (r && !Dt$2(r) && this.validateSessionProps(r, "sessionProperties"), n && !Dt$2(n)) {
				this.validateSessionProps(n, "scopedProperties");
				const h = new Set(Object.keys(s));
				if (!Object.keys(n).every((u) => h.has(u.split(":")[0]))) throw new Error(`Scoped properties must be a subset of approved namespaces, received: ${JSON.stringify(n)}, approved namespaces: ${Array.from(h).join(", ")}`);
			}
		}), c(this, "isValidReject", async (t) => {
			if (!Qa(t)) {
				const { message: i } = Bt$3("MISSING_OR_INVALID", `reject() params: ${t}`);
				throw new Error(i);
			}
			const { id: e, reason: s } = t;
			if (this.checkRecentlyDeleted(e), await this.isValidProposalId(e), !tu(s)) {
				const { message: i } = Bt$3("MISSING_OR_INVALID", `reject() reason: ${JSON.stringify(s)}`);
				throw new Error(i);
			}
		}), c(this, "isValidSessionSettleRequest", (t) => {
			if (!Qa(t)) {
				const { message: l } = Bt$3("MISSING_OR_INVALID", `onSessionSettleRequest() params: ${t}`);
				throw new Error(l);
			}
			const { relay: e, controller: s, namespaces: i, expiry: r } = t;
			if (!Os$1(e)) {
				const { message: l } = Bt$3("MISSING_OR_INVALID", "onSessionSettleRequest() relay protocol should be a string");
				throw new Error(l);
			}
			const n = Ya(s, "onSessionSettleRequest()");
			if (n) throw new Error(n.message);
			const a = Ss$1(i, "onSessionSettleRequest()");
			if (a) throw new Error(a.message);
			if (Ui$1(r)) {
				const { message: l } = Bt$3("EXPIRED", "onSessionSettleRequest()");
				throw new Error(l);
			}
		}), c(this, "isValidUpdate", async (t) => {
			if (!Qa(t)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `update() params: ${t}`);
				throw new Error(a);
			}
			const { topic: e, namespaces: s } = t;
			this.checkRecentlyDeleted(e), await this.isValidSessionTopic(e);
			const i = this.client.session.get(e), r = Ss$1(s, "update()");
			if (r) throw new Error(r.message);
			const n = Ns$1(i.requiredNamespaces, s, "update()");
			if (n) throw new Error(n.message);
		}), c(this, "isValidExtend", async (t) => {
			if (!Qa(t)) {
				const { message: s } = Bt$3("MISSING_OR_INVALID", `extend() params: ${t}`);
				throw new Error(s);
			}
			const { topic: e } = t;
			this.checkRecentlyDeleted(e), await this.isValidSessionTopic(e);
		}), c(this, "isValidRequest", async (t) => {
			if (!Qa(t)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `request() params: ${t}`);
				throw new Error(a);
			}
			const { topic: e, request: s, chainId: i, expiry: r } = t;
			this.checkRecentlyDeleted(e), await this.isValidSessionTopic(e);
			const { namespaces: n } = this.client.session.get(e);
			if (!ou(n, i)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `request() chainId: ${i}`);
				throw new Error(a);
			}
			if (!eu(s)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `request() ${JSON.stringify(s)}`);
				throw new Error(a);
			}
			if (!su(n, i, s.method)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `request() method: ${s.method}`);
				throw new Error(a);
			}
			if (r && !au(r, _e)) {
				const { message: a } = Bt$3("MISSING_OR_INVALID", `request() expiry: ${r}. Expiry must be a number (in seconds) between ${_e.min} and ${_e.max}`);
				throw new Error(a);
			}
		}), c(this, "isValidRespond", async (t) => {
			var e;
			if (!Qa(t)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `respond() params: ${t}`);
				throw new Error(n);
			}
			const { topic: s, response: i } = t;
			try {
				await this.isValidSessionTopic(s);
			} catch (n) {
				throw (e = t?.response) != null && e.id && this.cleanupAfterResponse(t), n;
			}
			if (!nu(i)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `respond() response: ${JSON.stringify(i)}`);
				throw new Error(n);
			}
			const r = this.client.pendingRequest.get(i.id);
			if (r.topic !== s) {
				const { message: n } = Bt$3("MISMATCHED_TOPIC", `Request response topic mismatch. reqId: ${i.id}, expected topic: ${r.topic}, received topic: ${s}`);
				throw new Error(n);
			}
		}), c(this, "isValidPing", async (t) => {
			if (!Qa(t)) {
				const { message: s } = Bt$3("MISSING_OR_INVALID", `ping() params: ${t}`);
				throw new Error(s);
			}
			const { topic: e } = t;
			await this.isValidSessionOrPairingTopic(e);
		}), c(this, "isValidEmit", async (t) => {
			if (!Qa(t)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `emit() params: ${t}`);
				throw new Error(n);
			}
			const { topic: e, event: s, chainId: i } = t;
			await this.isValidSessionTopic(e);
			const { namespaces: r } = this.client.session.get(e);
			if (!ou(r, i)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `emit() chainId: ${i}`);
				throw new Error(n);
			}
			if (!ru(s)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `emit() event: ${JSON.stringify(s)}`);
				throw new Error(n);
			}
			if (!iu(r, i, s.name)) {
				const { message: n } = Bt$3("MISSING_OR_INVALID", `emit() event: ${JSON.stringify(s)}`);
				throw new Error(n);
			}
		}), c(this, "isValidDisconnect", async (t) => {
			if (!Qa(t)) {
				const { message: s } = Bt$3("MISSING_OR_INVALID", `disconnect() params: ${t}`);
				throw new Error(s);
			}
			const { topic: e } = t;
			await this.isValidSessionOrPairingTopic(e);
		}), c(this, "isValidAuthenticate", (t) => {
			const { chains: e, uri: s, domain: i, nonce: r } = t;
			if (!Array.isArray(e) || e.length === 0) throw new Error("chains is required and must be a non-empty array");
			if (!ft$2(s, !1)) throw new Error("uri is required parameter");
			if (!ft$2(i, !1)) throw new Error("domain is required parameter");
			if (!ft$2(r, !1)) throw new Error("nonce is required parameter");
			if ([...new Set(e.map((a) => Je$2(a).namespace))].length > 1) throw new Error("Multi-namespace requests are not supported. Please request single namespace only.");
			const { namespace: n } = Je$2(e[0]);
			if (n !== "eip155") throw new Error("Only eip155 namespace is supported for authenticated sessions. Please use .connect() for non-eip155 chains.");
		}), c(this, "getVerifyContext", async (t) => {
			const { attestationId: e, hash: s, encryptedId: i, metadata: r, transportType: n } = t, a = { verified: {
				verifyUrl: r.verifyUrl || "https://verify.walletconnect.org",
				validation: "UNKNOWN",
				origin: r.url || ""
			} };
			try {
				if (n === ee$1.link_mode) {
					const p = this.getAppLinkIfEnabled(r, n);
					return a.verified.validation = p && new URL(p).origin === new URL(r.url).origin ? "VALID" : "INVALID", a;
				}
				const l = await this.client.core.verify.resolve({
					attestationId: e,
					hash: s,
					encryptedId: i,
					verifyUrl: r.verifyUrl
				});
				l && (a.verified.origin = l.origin, a.verified.isScam = l.isScam, a.verified.validation = l.origin === new URL(r.url).origin ? "VALID" : "INVALID");
			} catch (l) {
				this.client.logger.warn(l);
			}
			return this.client.logger.debug(`Verify context: ${JSON.stringify(a)}`), a;
		}), c(this, "validateSessionProps", (t, e) => {
			Object.values(t).forEach((s, i) => {
				if (s == null) {
					const { message: r } = Bt$3("MISSING_OR_INVALID", `${e} must contain an existing value for each key. Received: ${s} for key ${Object.keys(t)[i]}`);
					throw new Error(r);
				}
			});
		}), c(this, "getPendingAuthRequest", (t) => {
			const e = this.client.auth.requests.get(t);
			return typeof e == "object" ? e : void 0;
		}), c(this, "addToRecentlyDeleted", (t, e) => {
			if (this.recentlyDeletedMap.set(t, e), this.recentlyDeletedMap.size >= this.recentlyDeletedLimit) {
				let s = 0;
				const i = this.recentlyDeletedLimit / 2;
				for (const r of this.recentlyDeletedMap.keys()) {
					if (s++ >= i) break;
					this.recentlyDeletedMap.delete(r);
				}
			}
		}), c(this, "checkRecentlyDeleted", (t) => {
			const e = this.recentlyDeletedMap.get(t);
			if (e) {
				const { message: s } = Bt$3("MISSING_OR_INVALID", `Record was recently deleted - ${e}: ${t}`);
				throw new Error(s);
			}
		}), c(this, "isLinkModeEnabled", (t, e) => {
			var s, i, r, n, a, l, p, h, u;
			return !t || e !== ee$1.link_mode ? !1 : ((i = (s = this.client.metadata) == null ? void 0 : s.redirect) == null ? void 0 : i.linkMode) === !0 && ((n = (r = this.client.metadata) == null ? void 0 : r.redirect) == null ? void 0 : n.universal) !== void 0 && ((l = (a = this.client.metadata) == null ? void 0 : a.redirect) == null ? void 0 : l.universal) !== "" && ((p = t?.redirect) == null ? void 0 : p.universal) !== void 0 && ((h = t?.redirect) == null ? void 0 : h.universal) !== "" && ((u = t?.redirect) == null ? void 0 : u.linkMode) === !0 && this.client.core.linkModeSupportedApps.includes(t.redirect.universal) && typeof (global == null ? void 0 : global.Linking) < "u";
		}), c(this, "getAppLinkIfEnabled", (t, e) => {
			var s;
			return this.isLinkModeEnabled(t, e) ? (s = t?.redirect) == null ? void 0 : s.universal : void 0;
		}), c(this, "handleLinkModeMessage", ({ url: t }) => {
			if (!t || !t.includes("wc_ev") || !t.includes("topic")) return;
			const e = Ti$2(t, "topic") || "", s = decodeURIComponent(Ti$2(t, "wc_ev") || ""), i = this.client.session.keys.includes(e);
			i && this.client.session.update(e, { transportType: ee$1.link_mode }), this.client.core.dispatchEnvelope({
				topic: e,
				message: s,
				sessionExists: i
			});
		}), c(this, "registerLinkModeListeners", async () => {
			var t;
			if (ji$1() || At$2() && (t = this.client.metadata.redirect) != null && t.linkMode) {
				const e = global == null ? void 0 : global.Linking;
				if (typeof e < "u") {
					e.addEventListener("url", this.handleLinkModeMessage, this.client.name);
					const s = await e.getInitialURL();
					s && setTimeout(() => {
						this.handleLinkModeMessage({ url: s });
					}, 50);
				}
			}
		}), c(this, "getTVFParams", (t, e, s) => {
			var i, r, n;
			if (!((i = e.request) != null && i.method)) return {};
			const a = {
				correlationId: t,
				rpcMethods: [e.request.method],
				chainId: e.chainId
			};
			try {
				a.txHashes = this.extractTxHashesFromResult(e.request, s), a.contractAddresses = this.isValidContractData(e.request.params) ? [(n = (r = e.request.params) == null ? void 0 : r[0]) == null ? void 0 : n.to] : [];
			} catch (l) {
				this.client.logger.warn(l, "Error getting TVF params");
			}
			return a;
		}), c(this, "isValidContractData", (t) => {
			var e;
			if (!t) return !1;
			try {
				const s = t?.data || ((e = t?.[0]) == null ? void 0 : e.data);
				if (!s.startsWith("0x")) return !1;
				const i = s.slice(2);
				return /^[0-9a-fA-F]*$/.test(i) ? i.length % 2 === 0 : !1;
			} catch {}
			return !1;
		}), c(this, "extractTxHashesFromResult", (t, e) => {
			var s;
			try {
				if (!e) return [];
				const i = t.method, r = yt$1[i];
				if (i === "sui_signTransaction") return [Oc(e.transactionBytes)];
				if (i === "near_signTransaction") return [Nc(e)];
				if (i === "near_signTransactions") return e.map((a) => Nc(a));
				if (i === "xrpl_signTransactionFor" || i === "xrpl_signTransaction") return [(s = e.tx_json) == null ? void 0 : s.hash];
				if (i === "polkadot_signTransaction") return [mu({
					transaction: t.params.transactionPayload,
					signature: e.signature
				})];
				if (i === "algo_signTxn") return Ee$1(e) ? e.map((a) => Uc(a)) : [Uc(e)];
				if (i === "cosmos_signDirect") return [_c(e)];
				if (i === "wallet_sendCalls") return Rc(e);
				if (typeof e == "string") return [e];
				const n = e[r.key];
				if (Ee$1(n)) return i === "solana_signAllTransactions" ? n.map((a) => Sc(a)) : n;
				if (typeof n == "string") return [n];
			} catch (i) {
				this.client.logger.warn(i, "Error extracting tx hashes from result");
			}
			return [];
		});
	}
	async processPendingMessageEvents() {
		try {
			const o = this.client.session.keys, t = this.client.core.relayer.messages.getWithoutAck(o);
			for (const [e, s] of Object.entries(t)) for (const i of s) try {
				await this.onProviderMessageEvent({
					topic: e,
					message: i,
					publishedAt: Date.now()
				});
			} catch {
				this.client.logger.warn(`Error processing pending message event for topic: ${e}, message: ${i}`);
			}
		} catch (o) {
			this.client.logger.warn(o, "processPendingMessageEvents failed");
		}
	}
	isInitialized() {
		if (!this.initialized) {
			const { message: o } = Bt$3("NOT_INITIALIZED", this.name);
			throw new Error(o);
		}
	}
	async confirmOnlineStateOrThrow() {
		await this.client.core.relayer.confirmOnlineStateOrThrow();
	}
	registerRelayerEvents() {
		this.client.core.relayer.on(C$3.message, (o) => {
			this.onProviderMessageEvent(o);
		});
	}
	async onRelayMessage(o) {
		const { topic: t, message: e, attestation: s, transportType: i } = o, { publicKey: r } = this.client.auth.authKeys.keys.includes(pe$1) ? this.client.auth.authKeys.get(pe$1) : {
			responseTopic: void 0,
			publicKey: void 0
		};
		try {
			const n = await this.client.core.crypto.decode(t, e, {
				receiverPublicKey: r,
				encoding: i === ee$1.link_mode ? Ge$2 : oe$2
			});
			isJsonRpcRequest(n) ? (this.client.core.history.set(t, n), await this.onRelayEventRequest({
				topic: t,
				payload: n,
				attestation: s,
				transportType: i,
				encryptedId: pa(e)
			})) : isJsonRpcResponse(n) ? (await this.client.core.history.resolve(n), await this.onRelayEventResponse({
				topic: t,
				payload: n,
				transportType: i
			}), this.client.core.history.delete(t, n.id)) : await this.onRelayEventUnknownPayload({
				topic: t,
				payload: n,
				transportType: i
			}), await this.client.core.relayer.messages.ack(t, e);
		} catch (n) {
			this.client.logger.error(n);
		}
	}
	registerExpirerEvents() {
		this.client.core.expirer.on(q$1.expired, async (o) => {
			const { topic: t, id: e } = Oi$1(o.target);
			if (e && this.client.pendingRequest.keys.includes(e)) return await this.deletePendingSessionRequest(e, Bt$3("EXPIRED"), !0);
			if (e && this.client.auth.requests.keys.includes(e)) return await this.deletePendingAuthRequest(e, Bt$3("EXPIRED"), !0);
			t ? this.client.session.keys.includes(t) && (await this.deleteSession({
				topic: t,
				expirerHasDeleted: !0
			}), this.client.events.emit("session_expire", { topic: t })) : e && (await this.deleteProposal(e, !0), this.client.events.emit("proposal_expire", { id: e }));
		});
	}
	registerPairingEvents() {
		this.client.core.pairing.events.on(ae$1.create, (o) => this.onPairingCreated(o)), this.client.core.pairing.events.on(ae$1.delete, (o) => {
			this.addToRecentlyDeleted(o.topic, "pairing");
		});
	}
	isValidPairingTopic(o) {
		if (!ft$2(o, !1)) {
			const { message: t } = Bt$3("MISSING_OR_INVALID", `pairing topic should be a string: ${o}`);
			throw new Error(t);
		}
		if (!this.client.core.pairing.pairings.keys.includes(o)) {
			const { message: t } = Bt$3("NO_MATCHING_KEY", `pairing topic doesn't exist: ${o}`);
			throw new Error(t);
		}
		if (Ui$1(this.client.core.pairing.pairings.get(o).expiry)) {
			const { message: t } = Bt$3("EXPIRED", `pairing topic: ${o}`);
			throw new Error(t);
		}
	}
	async isValidSessionTopic(o) {
		if (!ft$2(o, !1)) {
			const { message: t } = Bt$3("MISSING_OR_INVALID", `session topic should be a string: ${o}`);
			throw new Error(t);
		}
		if (this.checkRecentlyDeleted(o), !this.client.session.keys.includes(o)) {
			const { message: t } = Bt$3("NO_MATCHING_KEY", `session topic doesn't exist: ${o}`);
			throw new Error(t);
		}
		if (Ui$1(this.client.session.get(o).expiry)) {
			await this.deleteSession({ topic: o });
			const { message: t } = Bt$3("EXPIRED", `session topic: ${o}`);
			throw new Error(t);
		}
		if (!this.client.core.crypto.keychain.has(o)) {
			const { message: t } = Bt$3("MISSING_OR_INVALID", `session topic does not exist in keychain: ${o}`);
			throw await this.deleteSession({ topic: o }), new Error(t);
		}
	}
	async isValidSessionOrPairingTopic(o) {
		if (this.checkRecentlyDeleted(o), this.client.session.keys.includes(o)) await this.isValidSessionTopic(o);
		else if (this.client.core.pairing.pairings.keys.includes(o)) this.isValidPairingTopic(o);
		else if (ft$2(o, !1)) {
			const { message: t } = Bt$3("NO_MATCHING_KEY", `session or pairing topic doesn't exist: ${o}`);
			throw new Error(t);
		} else {
			const { message: t } = Bt$3("MISSING_OR_INVALID", `session or pairing topic should be a string: ${o}`);
			throw new Error(t);
		}
	}
	async isValidProposalId(o) {
		if (!Ja(o)) {
			const { message: t } = Bt$3("MISSING_OR_INVALID", `proposal id should be a number: ${o}`);
			throw new Error(t);
		}
		if (!this.client.proposal.keys.includes(o)) {
			const { message: t } = Bt$3("NO_MATCHING_KEY", `proposal id doesn't exist: ${o}`);
			throw new Error(t);
		}
		if (Ui$1(this.client.proposal.get(o).expiryTimestamp)) {
			await this.deleteProposal(o);
			const { message: t } = Bt$3("EXPIRED", `proposal id: ${o}`);
			throw new Error(t);
		}
	}
};
var Vs = class extends ji {
	constructor(o, t) {
		super(o, t, dt$1, we$1), this.core = o, this.logger = t;
	}
};
var It$2 = class extends ji {
	constructor(o, t) {
		super(o, t, ut$1, we$1), this.core = o, this.logger = t;
	}
};
var ks = class extends ji {
	constructor(o, t) {
		super(o, t, wt$1, we$1, (e) => e.id), this.core = o, this.logger = t;
	}
};
var Ds = class extends ji {
	constructor(o, t) {
		super(o, t, Et$2, le$1, () => pe$1), this.core = o, this.logger = t;
	}
};
var Ls = class extends ji {
	constructor(o, t) {
		super(o, t, St$2, le$1), this.core = o, this.logger = t;
	}
};
var Ms = class extends ji {
	constructor(o, t) {
		super(o, t, Rt$2, le$1, (e) => e.id), this.core = o, this.logger = t;
	}
};
var $s = Object.defineProperty, Ks = (E, o, t) => o in E ? $s(E, o, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : E[o] = t, Ke$1 = (E, o, t) => Ks(E, typeof o != "symbol" ? o + "" : o, t);
var Us = class {
	constructor(o, t) {
		this.core = o, this.logger = t, Ke$1(this, "authKeys"), Ke$1(this, "pairingTopics"), Ke$1(this, "requests"), this.authKeys = new Ds(this.core, this.logger), this.pairingTopics = new Ls(this.core, this.logger), this.requests = new Ms(this.core, this.logger);
	}
	async init() {
		await this.authKeys.init(), await this.pairingTopics.init(), await this.requests.init();
	}
};
var Gs = Object.defineProperty, js = (E, o, t) => o in E ? Gs(E, o, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : E[o] = t, f$1 = (E, o, t) => js(E, typeof o != "symbol" ? o + "" : o, t);
var Qs = class fe$1 extends J$3 {
	constructor(o) {
		super(o), f$1(this, "protocol", "wc"), f$1(this, "version", 2), f$1(this, "name", me$1.name), f$1(this, "metadata"), f$1(this, "core"), f$1(this, "logger"), f$1(this, "events", new import_events.EventEmitter()), f$1(this, "engine"), f$1(this, "session"), f$1(this, "proposal"), f$1(this, "pendingRequest"), f$1(this, "auth"), f$1(this, "signConfig"), f$1(this, "on", (e, s) => this.events.on(e, s)), f$1(this, "once", (e, s) => this.events.once(e, s)), f$1(this, "off", (e, s) => this.events.off(e, s)), f$1(this, "removeListener", (e, s) => this.events.removeListener(e, s)), f$1(this, "removeAllListeners", (e) => this.events.removeAllListeners(e)), f$1(this, "connect", async (e) => {
			try {
				return await this.engine.connect(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "pair", async (e) => {
			try {
				return await this.engine.pair(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "approve", async (e) => {
			try {
				return await this.engine.approve(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "reject", async (e) => {
			try {
				return await this.engine.reject(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "update", async (e) => {
			try {
				return await this.engine.update(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "extend", async (e) => {
			try {
				return await this.engine.extend(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "request", async (e) => {
			try {
				return await this.engine.request(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "respond", async (e) => {
			try {
				return await this.engine.respond(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "ping", async (e) => {
			try {
				return await this.engine.ping(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "emit", async (e) => {
			try {
				return await this.engine.emit(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "disconnect", async (e) => {
			try {
				return await this.engine.disconnect(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "find", (e) => {
			try {
				return this.engine.find(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "getPendingSessionRequests", () => {
			try {
				return this.engine.getPendingSessionRequests();
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), f$1(this, "authenticate", async (e, s) => {
			try {
				return await this.engine.authenticate(e, s);
			} catch (i) {
				throw this.logger.error(i.message), i;
			}
		}), f$1(this, "formatAuthMessage", (e) => {
			try {
				return this.engine.formatAuthMessage(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "approveSessionAuthenticate", async (e) => {
			try {
				return await this.engine.approveSessionAuthenticate(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), f$1(this, "rejectSessionAuthenticate", async (e) => {
			try {
				return await this.engine.rejectSessionAuthenticate(e);
			} catch (s) {
				throw this.logger.error(s.message), s;
			}
		}), this.name = o?.name || me$1.name, this.metadata = di$2(o?.metadata), this.signConfig = o?.signConfig;
		const t = wu({
			logger: o?.logger || me$1.logger,
			name: this.name
		});
		this.logger = t, this.core = o?.core || new ta(o), this.session = new It$2(this.core, this.logger), this.proposal = new Vs(this.core, this.logger), this.pendingRequest = new ks(this.core, this.logger), this.engine = new Cs(this), this.auth = new Us(this.core, this.logger);
	}
	static async init(o) {
		const t = new fe$1(o);
		return await t.initialize(), t;
	}
	get context() {
		return w$2(this.logger);
	}
	get pairing() {
		return this.core.pairing.pairings;
	}
	async initialize() {
		this.logger.trace("Initialized");
		try {
			await this.core.start(), await this.session.init(), await this.proposal.init(), await this.pendingRequest.init(), await this.auth.init(), await this.engine.init(), this.logger.info("SignClient Initialization Success");
		} catch (o) {
			throw this.logger.info("SignClient Initialization Failure"), this.logger.error(o.message), o;
		}
	}
};
//#endregion
//#region node_modules/@walletconnect/universal-provider/dist/index.js
function _$1(t) {
	return t == null || typeof t != "object" && typeof t != "function";
}
function Z$1(t) {
	return Object.getOwnPropertySymbols(t).filter((e) => Object.prototype.propertyIsEnumerable.call(t, e));
}
function T$1(t) {
	return t == null ? t === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(t);
}
var Fe = "[object RegExp]", ee = "[object String]", te = "[object Number]", se = "[object Boolean]", ie = "[object Arguments]", He = "[object Symbol]", Ue = "[object Date]", Be = "[object Map]", Le = "[object Set]", Me = "[object Array]", ze = "[object ArrayBuffer]", Ge = "[object Object]", We = "[object DataView]", Je = "[object Uint8Array]", Ke = "[object Uint8ClampedArray]", Ve = "[object Uint16Array]", Ye = "[object Uint32Array]", Xe = "[object Int8Array]", ke = "[object Int16Array]", Qe = "[object Int32Array]", Ze = "[object Float32Array]", Te = "[object Float64Array]";
function x(t) {
	return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function et$1(t, e) {
	return y(t, void 0, t, /* @__PURE__ */ new Map(), e);
}
function y(t, e, s, i = /* @__PURE__ */ new Map(), r = void 0) {
	const a = r?.(t, e, s, i);
	if (a != null) return a;
	if (_$1(t)) return t;
	if (i.has(t)) return i.get(t);
	if (Array.isArray(t)) {
		const n = new Array(t.length);
		i.set(t, n);
		for (let c = 0; c < t.length; c++) n[c] = y(t[c], c, s, i, r);
		return Object.hasOwn(t, "index") && (n.index = t.index), Object.hasOwn(t, "input") && (n.input = t.input), n;
	}
	if (t instanceof Date) return new Date(t.getTime());
	if (t instanceof RegExp) {
		const n = new RegExp(t.source, t.flags);
		return n.lastIndex = t.lastIndex, n;
	}
	if (t instanceof Map) {
		const n = /* @__PURE__ */ new Map();
		i.set(t, n);
		for (const [c, o] of t) n.set(c, y(o, c, s, i, r));
		return n;
	}
	if (t instanceof Set) {
		const n = /* @__PURE__ */ new Set();
		i.set(t, n);
		for (const c of t) n.add(y(c, void 0, s, i, r));
		return n;
	}
	if (typeof Buffer < "u" && Buffer.isBuffer(t)) return t.subarray();
	if (x(t)) {
		const n = new (Object.getPrototypeOf(t)).constructor(t.length);
		i.set(t, n);
		for (let c = 0; c < t.length; c++) n[c] = y(t[c], c, s, i, r);
		return n;
	}
	if (t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer) return t.slice(0);
	if (t instanceof DataView) {
		const n = new DataView(t.buffer.slice(0), t.byteOffset, t.byteLength);
		return i.set(t, n), m(n, t, s, i, r), n;
	}
	if (typeof File < "u" && t instanceof File) {
		const n = new File([t], t.name, { type: t.type });
		return i.set(t, n), m(n, t, s, i, r), n;
	}
	if (t instanceof Blob) {
		const n = new Blob([t], { type: t.type });
		return i.set(t, n), m(n, t, s, i, r), n;
	}
	if (t instanceof Error) {
		const n = new t.constructor();
		return i.set(t, n), n.message = t.message, n.name = t.name, n.stack = t.stack, n.cause = t.cause, m(n, t, s, i, r), n;
	}
	if (typeof t == "object" && tt$1(t)) {
		const n = Object.create(Object.getPrototypeOf(t));
		return i.set(t, n), m(n, t, s, i, r), n;
	}
	return t;
}
function m(t, e, s = t, i, r) {
	const a = [...Object.keys(e), ...Z$1(e)];
	for (let n = 0; n < a.length; n++) {
		const c = a[n], o = Object.getOwnPropertyDescriptor(t, c);
		(o == null || o.writable) && (t[c] = y(e[c], c, s, i, r));
	}
}
function tt$1(t) {
	switch (T$1(t)) {
		case ie:
		case Me:
		case ze:
		case We:
		case se:
		case Ue:
		case Ze:
		case Te:
		case Xe:
		case ke:
		case Qe:
		case Be:
		case te:
		case Ge:
		case Fe:
		case Le:
		case ee:
		case He:
		case Je:
		case Ke:
		case Ve:
		case Ye: return !0;
		default: return !1;
	}
}
function st$1(t, e) {
	return et$1(t, (s, i, r, a) => {
		const n = e?.(s, i, r, a);
		if (n != null) return n;
		if (typeof t == "object") switch (Object.prototype.toString.call(t)) {
			case te:
			case ee:
			case se: {
				const c = new t.constructor(t?.valueOf());
				return m(c, t), c;
			}
			case ie: {
				const c = {};
				return m(c, t), c.length = t.length, c[Symbol.iterator] = t[Symbol.iterator], c;
			}
			default: return;
		}
	});
}
function ne(t) {
	return st$1(t);
}
function re(t) {
	return t !== null && typeof t == "object" && T$1(t) === "[object Arguments]";
}
function ae(t) {
	return typeof t == "object" && t !== null;
}
function it() {}
function nt$1(t) {
	return x(t);
}
function rt(t) {
	if (typeof t != "object" || t == null) return !1;
	if (Object.getPrototypeOf(t) === null) return !0;
	if (Object.prototype.toString.call(t) !== "[object Object]") {
		const s = t[Symbol.toStringTag];
		return s == null || !Object.getOwnPropertyDescriptor(t, Symbol.toStringTag)?.writable ? !1 : t.toString() === `[object ${s}]`;
	}
	let e = t;
	for (; Object.getPrototypeOf(e) !== null;) e = Object.getPrototypeOf(e);
	return Object.getPrototypeOf(t) === e;
}
function at(t) {
	if (_$1(t)) return t;
	if (Array.isArray(t) || x(t) || t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer) return t.slice(0);
	const e = Object.getPrototypeOf(t), s = e.constructor;
	if (t instanceof Date || t instanceof Map || t instanceof Set) return new s(t);
	if (t instanceof RegExp) {
		const i = new s(t);
		return i.lastIndex = t.lastIndex, i;
	}
	if (t instanceof DataView) return new s(t.buffer.slice(0));
	if (t instanceof Error) {
		const i = new s(t.message);
		return i.stack = t.stack, i.name = t.name, i.cause = t.cause, i;
	}
	if (typeof File < "u" && t instanceof File) return new s([t], t.name, {
		type: t.type,
		lastModified: t.lastModified
	});
	if (typeof t == "object") return Object.assign(Object.create(e), t);
	return t;
}
function ct(t, ...e) {
	const s = e.slice(0, -1), i = e[e.length - 1];
	let r = t;
	for (let a = 0; a < s.length; a++) {
		const n = s[a];
		r = $(r, n, i, /* @__PURE__ */ new Map());
	}
	return r;
}
function $(t, e, s, i) {
	if (_$1(t) && (t = Object(t)), e == null || typeof e != "object") return t;
	if (i.has(e)) return at(i.get(e));
	if (i.set(e, t), Array.isArray(e)) {
		e = e.slice();
		for (let a = 0; a < e.length; a++) e[a] = e[a] ?? void 0;
	}
	const r = [...Object.keys(e), ...Z$1(e)];
	for (let a = 0; a < r.length; a++) {
		const n = r[a];
		let c = e[n], o = t[n];
		if (re(c) && (c = { ...c }), re(o) && (o = { ...o }), typeof Buffer < "u" && Buffer.isBuffer(c) && (c = ne(c)), Array.isArray(c)) if (typeof o == "object" && o != null) {
			const l = [], p = Reflect.ownKeys(o);
			for (let f = 0; f < p.length; f++) {
				const u = p[f];
				l[u] = o[u];
			}
			o = l;
		} else o = [];
		const h = s(o, c, n, t, e, i);
		h != null ? t[n] = h : Array.isArray(c) || ae(o) && ae(c) ? t[n] = $(o, c, s, i) : o == null && rt(c) ? t[n] = $({}, c, s, i) : o == null && nt$1(c) ? t[n] = ne(c) : (o === void 0 || c !== void 0) && (t[n] = c);
	}
	return t;
}
function ot(t, ...e) {
	return ct(t, ...e, it);
}
var ce = "error", pt = "wss://relay.walletconnect.org", ht = "wc", oe = "universal_provider", A$1 = `${ht}@2:${oe}:`, pe = "https://rpc.walletconnect.org/v1/", he = "generic", lt = `${pe}bundler`, v$1 = "call_status", ut = 86400, F$1 = { DEFAULT_CHAIN_CHANGED: "default_chain_changed" };
var dt = Object.defineProperty, ft = Object.defineProperties, mt = Object.getOwnPropertyDescriptors, le = Object.getOwnPropertySymbols, gt = Object.prototype.hasOwnProperty, yt = Object.prototype.propertyIsEnumerable, ue = (t, e, s) => e in t ? dt(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: s
}) : t[e] = s, E$1 = (t, e) => {
	for (var s in e || (e = {})) gt.call(e, s) && ue(t, s, e[s]);
	if (le) for (var s of le(e)) yt.call(e, s) && ue(t, s, e[s]);
	return t;
}, vt = (t, e) => ft(t, mt(e));
function de(t, e, s) {
	var i;
	const r = Je$2(t);
	return ((i = e.rpcMap) == null ? void 0 : i[r.reference]) || `${pe}?chainId=${r.namespace}:${r.reference}&projectId=${s}`;
}
function wt(t) {
	return t.includes(":") ? t.split(":")[1] : t;
}
function fe(t) {
	return t.map((e) => `${e.split(":")[0]}:${e.split(":")[1]}`);
}
function bt$1(t, e) {
	const s = Object.keys(e.namespaces).filter((r) => r.includes(t));
	if (!s.length) return [];
	const i = [];
	return s.forEach((r) => {
		const a = e.namespaces[r].accounts;
		i.push(...a);
	}), i;
}
function me(t) {
	return Object.fromEntries(Object.entries(t).filter(([e, s]) => {
		var i, r;
		return ((i = s?.chains) == null ? void 0 : i.length) && ((r = s?.chains) == null ? void 0 : r.length) > 0;
	}));
}
function C$1(t = {}, e = {}) {
	return ot(me(ge(t)), me(ge(e)));
}
function ge(t) {
	var e, s, i, r, a;
	const n = {};
	if (!Ye$2(t)) return n;
	for (const [c, o] of Object.entries(t)) {
		const h = Gn$1(c) ? [c] : o.chains, l = o.methods || [], p = o.events || [], f = o.rpcMap || {}, u = bs$1(c);
		n[u] = vt(E$1(E$1({}, n[u]), o), {
			chains: ut$2(h, (e = n[u]) == null ? void 0 : e.chains),
			methods: ut$2(l, (s = n[u]) == null ? void 0 : s.methods),
			events: ut$2(p, (i = n[u]) == null ? void 0 : i.events)
		}), (Ye$2(f) || Ye$2(((r = n[u]) == null ? void 0 : r.rpcMap) || {})) && (n[u].rpcMap = E$1(E$1({}, f), (a = n[u]) == null ? void 0 : a.rpcMap));
	}
	return n;
}
function ye(t) {
	return t.includes(":") ? t.split(":")[2] : t;
}
function ve(t) {
	const e = {};
	for (const [s, i] of Object.entries(t)) {
		const r = i.methods || [], a = i.events || [], n = i.accounts || [];
		e[s] = {
			chains: Gn$1(s) ? [s] : i.chains ? i.chains : fe(i.accounts),
			methods: r,
			events: a,
			accounts: n
		};
	}
	return e;
}
function H$1(t) {
	return typeof t == "number" ? t : t.includes("0x") ? parseInt(t, 16) : (t = t.includes(":") ? t.split(":")[1] : t, isNaN(Number(t)) ? t : Number(t));
}
function Pt$1(t) {
	try {
		const e = JSON.parse(t);
		return typeof e == "object" && e !== null && !Array.isArray(e);
	} catch {
		return !1;
	}
}
var we = {}, w$1 = (t) => we[t], U$2 = (t, e) => {
	we[t] = e;
};
var Ot$1 = Object.defineProperty, be = Object.getOwnPropertySymbols, It$1 = Object.prototype.hasOwnProperty, St$1 = Object.prototype.propertyIsEnumerable, Pe = (t, e, s) => e in t ? Ot$1(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: s
}) : t[e] = s, Oe = (t, e) => {
	for (var s in e || (e = {})) It$1.call(e, s) && Pe(t, s, e[s]);
	if (be) for (var s of be(e)) St$1.call(e, s) && Pe(t, s, e[s]);
	return t;
};
var Ie = "eip155", $t$1 = [
	"atomic",
	"flow-control",
	"paymasterService",
	"sessionKeys",
	"auxiliaryFunds"
], At = (t) => t && t.startsWith("0x") ? BigInt(t).toString(10) : t, B$1 = (t) => t && t.startsWith("0x") ? t : `0x${BigInt(t).toString(16)}`, Se = (t) => Object.keys(t).filter((e) => $t$1.includes(e)).reduce((e, s) => (e[s] = Et$1(t[s]), e), {}), Et$1 = (t) => typeof t == "string" && Pt$1(t) ? JSON.parse(t) : t, Ct = (t, e, s) => {
	const { sessionProperties: i = {}, scopedProperties: r = {} } = t, a = {};
	if (!Ye$2(r) && !Ye$2(i)) return;
	const n = Se(i);
	for (const c of s) {
		const o = At(c);
		if (!o) continue;
		a[B$1(o)] = n;
		const h = r?.[`${Ie}:${o}`];
		if (h) {
			const l = h?.[`${Ie}:${o}:${e}`];
			a[B$1(o)] = Oe(Oe({}, a[B$1(o)]), Se(l || h));
		}
	}
	for (const [c, o] of Object.entries(a)) Object.keys(o).length === 0 && delete a[c];
	return Object.keys(a).length > 0 ? a : void 0;
};
var jt$1 = Object.defineProperty, Nt$1 = (t, e, s) => e in t ? jt$1(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: s
}) : t[e] = s, qt$1 = (t, e, s) => Nt$1(t, typeof e != "symbol" ? e + "" : e, s);
var L$1;
var J$1 = class J$1 {
	constructor(e) {
		qt$1(this, "storage"), this.storage = e;
	}
	async getItem(e) {
		return await this.storage.getItem(e);
	}
	async setItem(e, s) {
		return await this.storage.setItem(e, s);
	}
	async removeItem(e) {
		return await this.storage.removeItem(e);
	}
	static getStorage(e) {
		return L$1 || (L$1 = new J$1(e)), L$1;
	}
};
var Dt$1 = Object.defineProperty, Rt$1 = Object.defineProperties, _t$1 = Object.getOwnPropertyDescriptors, $e = Object.getOwnPropertySymbols, xt$1 = Object.prototype.hasOwnProperty, Ft$1 = Object.prototype.propertyIsEnumerable, Ae = (t, e, s) => e in t ? Dt$1(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: s
}) : t[e] = s, Ht$1 = (t, e) => {
	for (var s in e || (e = {})) xt$1.call(e, s) && Ae(t, s, e[s]);
	if ($e) for (var s of $e(e)) Ft$1.call(e, s) && Ae(t, s, e[s]);
	return t;
}, Ut$1 = (t, e) => Rt$1(t, _t$1(e));
async function Bt$1(t, e) {
	const s = Je$2(t.result.capabilities.caip345.caip2), i = t.result.capabilities.caip345.transactionHashes, r = await Promise.allSettled(i.map((p) => Lt$1(s.reference, p, e))), a = r.filter((p) => p.status === "fulfilled").map((p) => p.value).filter((p) => p);
	r.filter((p) => p.status === "rejected").forEach((p) => console.warn("Failed to fetch transaction receipt:", p.reason));
	const n = !a.length || a.some((p) => !p), c = a.every((p) => p?.status === "0x1"), o = a.every((p) => p?.status === "0x0"), h = a.some((p) => p?.status === "0x0");
	let l;
	return n ? l = 100 : c ? l = 200 : o ? l = 500 : h && (l = 600), {
		id: t.result.id,
		version: t.request.version,
		atomic: t.request.atomicRequired,
		chainId: t.request.chainId,
		capabilities: t.result.capabilities,
		receipts: a,
		status: l
	};
}
async function Lt$1(t, e, s) {
	return await s(parseInt(t)).request(formatJsonRpcRequest("eth_getTransactionReceipt", [e]));
}
async function Mt$1({ sendCalls: t, storage: e }) {
	const s = await e.getItem(v$1);
	await e.setItem(v$1, Ut$1(Ht$1({}, s), { [t.result.id]: {
		request: t.request,
		result: t.result,
		expiry: Ni$1(ut)
	} }));
}
async function zt$1({ resultId: t, storage: e }) {
	const s = await e.getItem(v$1);
	if (s) {
		delete s[t], await e.setItem(v$1, s);
		for (const i in s) Ui$1(s[i].expiry) && delete s[i];
		await e.setItem(v$1, s);
	}
}
async function Gt$1({ resultId: t, storage: e }) {
	const i = (await e.getItem(v$1))?.[t];
	if (i && !Ui$1(i.expiry)) return i;
	await zt$1({
		resultId: t,
		storage: e
	});
}
var Wt$1 = Object.defineProperty, Jt$1 = Object.defineProperties, Kt$1 = Object.getOwnPropertyDescriptors, Ee = Object.getOwnPropertySymbols, Vt$1 = Object.prototype.hasOwnProperty, Yt$1 = Object.prototype.propertyIsEnumerable, M$1 = (t, e, s) => e in t ? Wt$1(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: s
}) : t[e] = s, z$2 = (t, e) => {
	for (var s in e || (e = {})) Vt$1.call(e, s) && M$1(t, s, e[s]);
	if (Ee) for (var s of Ee(e)) Yt$1.call(e, s) && M$1(t, s, e[s]);
	return t;
}, G$1 = (t, e) => Jt$1(t, Kt$1(e)), g = (t, e, s) => M$1(t, typeof e != "symbol" ? e + "" : e, s);
var Xt$1 = class {
	constructor(e) {
		g(this, "name", "eip155"), g(this, "client"), g(this, "chainId"), g(this, "namespace"), g(this, "httpProviders"), g(this, "events"), g(this, "storage"), this.namespace = e.namespace, this.events = w$1("events"), this.client = w$1("client"), this.httpProviders = this.createHttpProviders(), this.chainId = parseInt(this.getDefaultChain()), this.storage = J$1.getStorage(this.client.core.storage);
	}
	async request(e) {
		switch (e.request.method) {
			case "eth_requestAccounts": return this.getAccounts();
			case "eth_accounts": return this.getAccounts();
			case "wallet_switchEthereumChain": return await this.handleSwitchChain(e);
			case "eth_chainId": return parseInt(this.getDefaultChain());
			case "wallet_getCapabilities": return await this.getCapabilities(e);
			case "wallet_getCallsStatus": return await this.getCallStatus(e);
			case "wallet_sendCalls": return await this.sendCalls(e);
		}
		return this.namespace.methods.includes(e.request.method) ? await this.client.request(e) : this.getHttpProvider().request(e.request);
	}
	updateNamespace(e) {
		this.namespace = Object.assign(this.namespace, e);
	}
	setDefaultChain(e, s) {
		this.httpProviders[e] || this.setHttpProvider(parseInt(e), s);
		const i = this.chainId;
		this.chainId = parseInt(e), this.events.emit(F$1.DEFAULT_CHAIN_CHANGED, {
			currentCaipChainId: `${this.name}:${e}`,
			previousCaipChainId: `${this.name}:${i}`
		});
	}
	requestAccounts() {
		return this.getAccounts();
	}
	getDefaultChain() {
		if (this.chainId) return this.chainId.toString();
		if (this.namespace.defaultChain) return this.namespace.defaultChain;
		const e = this.namespace.chains[0];
		if (!e) throw new Error("ChainId not found");
		return e.split(":")[1];
	}
	createHttpProvider(e, s) {
		const i = s || de(`${this.name}:${e}`, this.namespace, this.client.core.projectId);
		if (!i) throw new Error(`No RPC url provided for chainId: ${e}`);
		return new o$1(new f$6(i, w$1("disableProviderPing")));
	}
	setHttpProvider(e, s) {
		const i = this.createHttpProvider(e, s);
		i && (this.httpProviders[e] = i);
	}
	createHttpProviders() {
		const e = {};
		return this.namespace.chains.forEach((s) => {
			var i;
			const r = parseInt(wt(s));
			e[r] = this.createHttpProvider(r, (i = this.namespace.rpcMap) == null ? void 0 : i[s]);
		}), e;
	}
	getAccounts() {
		const e = this.namespace.accounts;
		return e ? [...new Set(e.filter((s) => s.split(":")[1] === this.chainId.toString()).map((s) => s.split(":")[2]))] : [];
	}
	getHttpProvider(e) {
		const s = e || this.chainId;
		return this.httpProviders[s] || (this.httpProviders = G$1(z$2({}, this.httpProviders), { [s]: this.createHttpProvider(s) }), this.httpProviders[s]);
	}
	async handleSwitchChain(e) {
		var s, i;
		let r = e.request.params ? (s = e.request.params[0]) == null ? void 0 : s.chainId : "0x0";
		r = r.startsWith("0x") ? r : `0x${r}`;
		const a = parseInt(r, 16);
		if (this.isChainApproved(a)) this.setDefaultChain(`${a}`);
		else if (this.namespace.methods.includes("wallet_switchEthereumChain")) await this.client.request({
			topic: e.topic,
			request: {
				method: e.request.method,
				params: [{ chainId: r }]
			},
			chainId: (i = this.namespace.chains) == null ? void 0 : i[0]
		}), this.setDefaultChain(`${a}`);
		else throw new Error(`Failed to switch to chain 'eip155:${a}'. The chain is not approved or the wallet does not support 'wallet_switchEthereumChain' method.`);
		return null;
	}
	isChainApproved(e) {
		return this.namespace.chains.includes(`${this.name}:${e}`);
	}
	async getCapabilities(e) {
		var s, i, r, a, n;
		const c = (i = (s = e.request) == null ? void 0 : s.params) == null ? void 0 : i[0], o = ((a = (r = e.request) == null ? void 0 : r.params) == null ? void 0 : a[1]) || [];
		if (!c) throw new Error("Missing address parameter in `wallet_getCapabilities` request");
		const h = this.client.session.get(e.topic), l = ((n = h?.sessionProperties) == null ? void 0 : n.capabilities) || {}, p = `${c}${o.join(",")}`, f = l?.[p];
		if (f) return f;
		let u;
		try {
			u = Ct(h, c, o);
		} catch (q) {
			console.warn("Failed to extract capabilities from session", q);
		}
		if (u) return u;
		const K = await this.client.request(e);
		try {
			await this.client.session.update(e.topic, { sessionProperties: G$1(z$2({}, h.sessionProperties || {}), { capabilities: G$1(z$2({}, l || {}), { [p]: K }) }) });
		} catch (q) {
			console.warn("Failed to update session with capabilities", q);
		}
		return K;
	}
	async getCallStatus(e) {
		var s, i, r;
		const a = this.client.session.get(e.topic), n = (s = a.sessionProperties) == null ? void 0 : s.bundler_name;
		if (n) {
			const h = this.getBundlerUrl(e.chainId, n);
			try {
				return await this.getUserOperationReceipt(h, e);
			} catch (l) {
				console.warn("Failed to fetch call status from bundler", l, h);
			}
		}
		const c = (i = a.sessionProperties) == null ? void 0 : i.bundler_url;
		if (c) try {
			return await this.getUserOperationReceipt(c, e);
		} catch (h) {
			console.warn("Failed to fetch call status from custom bundler", h, c);
		}
		const o = await Gt$1({
			resultId: (r = e.request.params) == null ? void 0 : r[0],
			storage: this.storage
		});
		if (o) try {
			return await Bt$1(o, this.getHttpProvider.bind(this));
		} catch (h) {
			console.warn("Failed to fetch call status from stored send calls", h, o);
		}
		if (this.namespace.methods.includes(e.request.method)) return await this.client.request(e);
		throw new Error("Fetching call status not approved by the wallet.");
	}
	async getUserOperationReceipt(e, s) {
		var i;
		const r = new URL(e), a = await fetch(r, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(formatJsonRpcRequest("eth_getUserOperationReceipt", [(i = s.request.params) == null ? void 0 : i[0]]))
		});
		if (!a.ok) throw new Error(`Failed to fetch user operation receipt - ${a.status}`);
		return await a.json();
	}
	getBundlerUrl(e, s) {
		return `${lt}?projectId=${this.client.core.projectId}&chainId=${e}&bundler=${s}`;
	}
	async sendCalls(e) {
		var s, i, r;
		const a = await this.client.request(e), n = (s = e.request.params) == null ? void 0 : s[0], c = a?.id, o = a?.capabilities || {}, h = (i = o?.caip345) == null ? void 0 : i.caip2, l = (r = o?.caip345) == null ? void 0 : r.transactionHashes;
		return !c || !h || !(l != null && l.length) || await Mt$1({
			sendCalls: {
				request: n,
				result: a
			},
			storage: this.storage
		}), a;
	}
};
var kt$1 = Object.defineProperty, Qt$1 = (t, e, s) => e in t ? kt$1(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: s
}) : t[e] = s, b$1 = (t, e, s) => Qt$1(t, typeof e != "symbol" ? e + "" : e, s);
var Zt$1 = class {
	constructor(e) {
		b$1(this, "name", he), b$1(this, "client"), b$1(this, "httpProviders"), b$1(this, "events"), b$1(this, "namespace"), b$1(this, "chainId"), this.namespace = e.namespace, this.events = w$1("events"), this.client = w$1("client"), this.chainId = this.getDefaultChain(), this.name = this.getNamespaceName(), this.httpProviders = this.createHttpProviders();
	}
	updateNamespace(e) {
		this.namespace.chains = [...new Set((this.namespace.chains || []).concat(e.chains || []))], this.namespace.accounts = [...new Set((this.namespace.accounts || []).concat(e.accounts || []))], this.namespace.methods = [...new Set((this.namespace.methods || []).concat(e.methods || []))], this.namespace.events = [...new Set((this.namespace.events || []).concat(e.events || []))], this.httpProviders = this.createHttpProviders();
	}
	requestAccounts() {
		return this.getAccounts();
	}
	request(e) {
		return this.namespace.methods.includes(e.request.method) ? this.client.request(e) : this.getHttpProvider(e.chainId).request(e.request);
	}
	setDefaultChain(e, s) {
		this.httpProviders[e] || this.setHttpProvider(e, s);
		const i = this.chainId;
		this.chainId = e, this.events.emit(F$1.DEFAULT_CHAIN_CHANGED, {
			currentCaipChainId: `${this.name}:${e}`,
			previousCaipChainId: `${this.name}:${i}`
		});
	}
	getDefaultChain() {
		if (this.chainId) return this.chainId;
		if (this.namespace.defaultChain) return this.namespace.defaultChain;
		const e = this.namespace.chains[0];
		if (!e) throw new Error("ChainId not found");
		return e.split(":")[1];
	}
	getNamespaceName() {
		const e = this.namespace.chains[0];
		if (!e) throw new Error("ChainId not found");
		return Je$2(e).namespace;
	}
	getAccounts() {
		const e = this.namespace.accounts;
		return e ? [...new Set(e.filter((s) => s.split(":")[1] === this.chainId.toString()).map((s) => s.split(":")[2]))] : [];
	}
	createHttpProviders() {
		var e, s;
		const i = {};
		return (s = (e = this.namespace) == null ? void 0 : e.accounts) == null || s.forEach((r) => {
			var a, n;
			const c = Je$2(r), o = (n = (a = this.namespace) == null ? void 0 : a.rpcMap) == null ? void 0 : n[`${c.namespace}:${c.reference}`];
			i[c.reference] = this.createHttpProvider(r, o);
		}), i;
	}
	getHttpProvider(e) {
		const s = Je$2(e).reference, i = this.httpProviders[s];
		if (typeof i > "u") throw new Error(`JSON-RPC provider for ${e} not found`);
		return i;
	}
	setHttpProvider(e, s) {
		const i = this.createHttpProvider(e, s);
		i && (this.httpProviders[e] = i);
	}
	createHttpProvider(e, s) {
		const i = s || de(e, this.namespace, this.client.core.projectId);
		if (!i) throw new Error(`No RPC url provided for chainId: ${e}`);
		return new o$1(new f$6(i, w$1("disableProviderPing")));
	}
};
var Tt = Object.defineProperty, es = Object.defineProperties, ts = Object.getOwnPropertyDescriptors, Ce = Object.getOwnPropertySymbols, ss = Object.prototype.hasOwnProperty, is = Object.prototype.propertyIsEnumerable, W$1 = (t, e, s) => e in t ? Tt(t, e, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: s
}) : t[e] = s, S$1 = (t, e) => {
	for (var s in e || (e = {})) ss.call(e, s) && W$1(t, s, e[s]);
	if (Ce) for (var s of Ce(e)) is.call(e, s) && W$1(t, s, e[s]);
	return t;
}, j$1 = (t, e) => es(t, ts(e)), d = (t, e, s) => W$1(t, typeof e != "symbol" ? e + "" : e, s);
var ns = class N$1 {
	constructor(e) {
		d(this, "client"), d(this, "namespaces"), d(this, "optionalNamespaces"), d(this, "sessionProperties"), d(this, "scopedProperties"), d(this, "events", new import_events.default()), d(this, "rpcProviders", {}), d(this, "session"), d(this, "providerOpts"), d(this, "logger"), d(this, "uri"), d(this, "disableProviderPing", !1);
		var s, i;
		this.providerOpts = e, this.logger = wu({
			logger: (s = e.logger) != null ? s : ce,
			name: (i = this.providerOpts.name) != null ? i : oe
		}), this.disableProviderPing = e?.disableProviderPing || !1;
	}
	static async init(e) {
		const s = new N$1(e);
		return await s.initialize(), s;
	}
	async request(e, s, i) {
		const [r, a] = this.validateChain(s);
		if (!this.session) throw new Error("Please call connect() before request()");
		return await this.getProvider(r).request({
			request: S$1({}, e),
			chainId: `${r}:${a}`,
			topic: this.session.topic,
			expiry: i
		});
	}
	sendAsync(e, s, i, r) {
		const a = (/* @__PURE__ */ new Date()).getTime();
		this.request(e, i, r).then((n) => s(null, formatJsonRpcResult(a, n))).catch((n) => s(n, void 0));
	}
	async enable() {
		if (!this.client) throw new Error("Sign Client not initialized");
		return this.session || await this.connect({
			namespaces: this.namespaces,
			optionalNamespaces: this.optionalNamespaces,
			sessionProperties: this.sessionProperties,
			scopedProperties: this.scopedProperties
		}), await this.requestAccounts();
	}
	async disconnect() {
		var e;
		if (!this.session) throw new Error("Please call connect() before enable()");
		await this.client.disconnect({
			topic: (e = this.session) == null ? void 0 : e.topic,
			reason: zt$3("USER_DISCONNECTED")
		}), await this.cleanup();
	}
	async connect(e) {
		if (!this.client) throw new Error("Sign Client not initialized");
		if (this.setNamespaces(e), this.cleanupPendingPairings(), !e.skipPairing) return await this.pair(e.pairingTopic);
	}
	async authenticate(e, s) {
		if (!this.client) throw new Error("Sign Client not initialized");
		this.setNamespaces(e), await this.cleanupPendingPairings();
		const { uri: i, response: r } = await this.client.authenticate(e, s);
		i && (this.uri = i, this.events.emit("display_uri", i));
		const a = await r();
		if (this.session = a.session, this.session) {
			const n = ve(this.session.namespaces);
			this.namespaces = C$1(this.namespaces, n), await this.persist("namespaces", this.namespaces), this.onConnect();
		}
		return a;
	}
	on(e, s) {
		this.events.on(e, s);
	}
	once(e, s) {
		this.events.once(e, s);
	}
	removeListener(e, s) {
		this.events.removeListener(e, s);
	}
	off(e, s) {
		this.events.off(e, s);
	}
	get isWalletConnect() {
		return !0;
	}
	async pair(e) {
		const { uri: s, approval: i } = await this.client.connect({
			pairingTopic: e,
			requiredNamespaces: this.namespaces,
			optionalNamespaces: this.optionalNamespaces,
			sessionProperties: this.sessionProperties,
			scopedProperties: this.scopedProperties
		});
		s && (this.uri = s, this.events.emit("display_uri", s));
		const r = await i();
		this.session = r;
		const a = ve(r.namespaces);
		return this.namespaces = C$1(this.namespaces, a), await this.persist("namespaces", this.namespaces), await this.persist("optionalNamespaces", this.optionalNamespaces), this.onConnect(), this.session;
	}
	setDefaultChain(e, s) {
		try {
			if (!this.session) return;
			const [i, r] = this.validateChain(e);
			this.getProvider(i).setDefaultChain(r, s);
		} catch (i) {
			if (!/Please call connect/.test(i.message)) throw i;
		}
	}
	async cleanupPendingPairings(e = {}) {
		try {
			this.logger.info("Cleaning up inactive pairings...");
			const s = this.client.pairing.getAll();
			if (!Ee$1(s)) return;
			for (const i of s) e.deletePairings ? this.client.core.expirer.set(i.topic, 0) : await this.client.core.relayer.subscriber.unsubscribe(i.topic);
			this.logger.info(`Inactive pairings cleared: ${s.length}`);
		} catch (s) {
			this.logger.warn(s, "Failed to cleanup pending pairings");
		}
	}
	abortPairingAttempt() {
		this.logger.warn("abortPairingAttempt is deprecated. This is now a no-op.");
	}
	async checkStorage() {
		this.namespaces = await this.getFromStore("namespaces") || {}, this.optionalNamespaces = await this.getFromStore("optionalNamespaces") || {}, this.session && this.createProviders();
	}
	async initialize() {
		this.logger.trace("Initialized"), await this.createClient(), await this.checkStorage(), this.registerEventListeners();
	}
	async createClient() {
		var e, s;
		if (this.client = this.providerOpts.client || await Qs.init({
			core: this.providerOpts.core,
			logger: this.providerOpts.logger || ce,
			relayUrl: this.providerOpts.relayUrl || pt,
			projectId: this.providerOpts.projectId,
			metadata: this.providerOpts.metadata,
			storageOptions: this.providerOpts.storageOptions,
			storage: this.providerOpts.storage,
			name: this.providerOpts.name,
			customStoragePrefix: this.providerOpts.customStoragePrefix,
			telemetryEnabled: this.providerOpts.telemetryEnabled
		}), this.providerOpts.session) try {
			this.session = this.client.session.get(this.providerOpts.session.topic);
		} catch (i) {
			throw this.logger.error(i, "Failed to get session"), /* @__PURE__ */ new Error(`The provided session: ${(s = (e = this.providerOpts) == null ? void 0 : e.session) == null ? void 0 : s.topic} doesn't exist in the Sign client`);
		}
		else {
			const i = this.client.session.getAll();
			this.session = i[0];
		}
		this.logger.trace("SignClient Initialized");
	}
	createProviders() {
		if (!this.client) throw new Error("Sign Client not initialized");
		if (!this.session) throw new Error("Session not initialized. Please call connect() before enable()");
		const e = [...new Set(Object.keys(this.session.namespaces).map((s) => bs$1(s)))];
		U$2("client", this.client), U$2("events", this.events), U$2("disableProviderPing", this.disableProviderPing), e.forEach((s) => {
			if (!this.session) return;
			const i = bt$1(s, this.session);
			if (i?.length === 0) return;
			const r = fe(i), n = j$1(S$1({}, C$1(this.namespaces, this.optionalNamespaces)[s]), {
				accounts: i,
				chains: r
			});
			switch (s) {
				case "eip155":
					this.rpcProviders[s] = new Xt$1({ namespace: n });
					break;
				default: this.rpcProviders[s] = new Zt$1({ namespace: n });
			}
		});
	}
	registerEventListeners() {
		if (typeof this.client > "u") throw new Error("Sign Client is not initialized");
		this.client.on("session_ping", (e) => {
			var s;
			const { topic: i } = e;
			i === ((s = this.session) == null ? void 0 : s.topic) && this.events.emit("session_ping", e);
		}), this.client.on("session_event", (e) => {
			var s;
			const { params: i, topic: r } = e;
			if (r !== ((s = this.session) == null ? void 0 : s.topic)) return;
			const { event: a } = i;
			if (a.name === "accountsChanged") {
				const n = a.data;
				n && Ee$1(n) && this.events.emit("accountsChanged", n.map(ye));
			} else if (a.name === "chainChanged") {
				const n = i.chainId, c = i.event.data, o = bs$1(n), h = H$1(n) !== H$1(c) ? `${o}:${H$1(c)}` : n;
				this.onChainChanged({ currentCaipChainId: h });
			} else this.events.emit(a.name, a.data);
			this.events.emit("session_event", e);
		}), this.client.on("session_update", ({ topic: e, params: s }) => {
			var i, r;
			if (e !== ((i = this.session) == null ? void 0 : i.topic)) return;
			const { namespaces: a } = s, n = (r = this.client) == null ? void 0 : r.session.get(e);
			this.session = j$1(S$1({}, n), { namespaces: a }), this.onSessionUpdate(), this.events.emit("session_update", {
				topic: e,
				params: s
			});
		}), this.client.on("session_delete", async (e) => {
			var s;
			e.topic === ((s = this.session) == null ? void 0 : s.topic) && (await this.cleanup(), this.events.emit("session_delete", e), this.events.emit("disconnect", j$1(S$1({}, zt$3("USER_DISCONNECTED")), { data: e.topic })));
		}), this.on(F$1.DEFAULT_CHAIN_CHANGED, (e) => {
			this.onChainChanged(j$1(S$1({}, e), { internal: !0 }));
		});
	}
	getProvider(e) {
		return this.rpcProviders[e] || this.rpcProviders[he];
	}
	onSessionUpdate() {
		Object.keys(this.rpcProviders).forEach((e) => {
			var s;
			this.getProvider(e).updateNamespace((s = this.session) == null ? void 0 : s.namespaces[e]);
		});
	}
	setNamespaces(e) {
		const { namespaces: s = {}, optionalNamespaces: i = {}, sessionProperties: r, scopedProperties: a } = e;
		this.optionalNamespaces = C$1(s, i), this.sessionProperties = r, this.scopedProperties = a;
	}
	validateChain(e) {
		const [s, i] = e?.split(":") || ["", ""];
		if (!this.namespaces || !Object.keys(this.namespaces).length) return [s, i];
		if (s && !Object.keys(this.namespaces || {}).map((n) => bs$1(n)).includes(s)) throw new Error(`Namespace '${s}' is not configured. Please call connect() first with namespace config.`);
		if (s && i) return [s, i];
		const r = bs$1(Object.keys(this.namespaces)[0]);
		return [r, this.rpcProviders[r].getDefaultChain()];
	}
	async requestAccounts() {
		const [e] = this.validateChain();
		return await this.getProvider(e).requestAccounts();
	}
	async onChainChanged({ currentCaipChainId: e, previousCaipChainId: s, internal: i = !1 }) {
		if (!this.namespaces) return;
		const [r, a] = this.validateChain(e);
		a && (this.updateNamespaceChain(r, a), i ? (this.events.emit("chainChanged", a), this.emitAccountsChangedOnChainChange({
			namespace: r,
			currentCaipChainId: e,
			previousCaipChainId: s
		})) : this.getProvider(r).setDefaultChain(a), await this.persist("namespaces", this.namespaces));
	}
	emitAccountsChangedOnChainChange({ namespace: e, currentCaipChainId: s, previousCaipChainId: i }) {
		var r, a;
		try {
			if (i === s) return;
			const n = (a = (r = this.session) == null ? void 0 : r.namespaces[e]) == null ? void 0 : a.accounts;
			if (!n) return;
			const c = n.filter((o) => o.includes(`${s}:`)).map(ye);
			if (!Ee$1(c)) return;
			this.events.emit("accountsChanged", c);
		} catch (n) {
			this.logger.warn(n, "Failed to emit accountsChanged on chain change");
		}
	}
	updateNamespaceChain(e, s) {
		if (!this.namespaces) return;
		const i = this.namespaces[e] ? e : `${e}:${s}`, r = {
			chains: [],
			methods: [],
			events: [],
			defaultChain: s
		};
		this.namespaces[i] ? this.namespaces[i] && (this.namespaces[i].defaultChain = s) : this.namespaces[i] = r;
	}
	onConnect() {
		this.createProviders(), this.events.emit("connect", { session: this.session });
	}
	async cleanup() {
		this.namespaces = void 0, this.optionalNamespaces = void 0, this.sessionProperties = void 0, await this.deleteFromStore("namespaces"), await this.deleteFromStore("optionalNamespaces"), await this.deleteFromStore("sessionProperties"), this.session = void 0, this.cleanupPendingPairings({ deletePairings: !0 }), await this.cleanupStorage();
	}
	async persist(e, s) {
		var i;
		const r = ((i = this.session) == null ? void 0 : i.topic) || "";
		await this.client.core.storage.setItem(`${A$1}/${e}${r}`, s);
	}
	async getFromStore(e) {
		var s;
		const i = ((s = this.session) == null ? void 0 : s.topic) || "";
		return await this.client.core.storage.getItem(`${A$1}/${e}${i}`);
	}
	async deleteFromStore(e) {
		var s;
		const i = ((s = this.session) == null ? void 0 : s.topic) || "";
		await this.client.core.storage.removeItem(`${A$1}/${e}${i}`);
	}
	async cleanupStorage() {
		var e;
		try {
			if (((e = this.client) == null ? void 0 : e.session.length) > 0) return;
			const s = await this.client.core.storage.getKeys();
			for (const i of s) i.startsWith(A$1) && await this.client.core.storage.removeItem(i);
		} catch (s) {
			this.logger.warn(s, "Failed to cleanup storage");
		}
	}
};
//#endregion
//#region node_modules/@walletconnect/ethereum-provider/dist/index.js
var q = `wc@2:ethereum_provider:`, U$1 = "https://rpc.walletconnect.org/v1/", f = ["eth_sendTransaction", "personal_sign"], A = [
	"eth_accounts",
	"eth_requestAccounts",
	"eth_sendRawTransaction",
	"eth_sign",
	"eth_signTransaction",
	"eth_signTypedData",
	"eth_signTypedData_v3",
	"eth_signTypedData_v4",
	"eth_sendTransaction",
	"personal_sign",
	"wallet_switchEthereumChain",
	"wallet_addEthereumChain",
	"wallet_getPermissions",
	"wallet_requestPermissions",
	"wallet_registerOnboarding",
	"wallet_watchAsset",
	"wallet_scanQRCode",
	"wallet_sendCalls",
	"wallet_getCapabilities",
	"wallet_getCallsStatus",
	"wallet_showCallsStatus"
], C = ["chainChanged", "accountsChanged"], P = [
	"chainChanged",
	"accountsChanged",
	"message",
	"disconnect",
	"connect"
], D = async () => {
	const { createAppKit: s } = await import("./core-B6NqfpWa.js");
	return s;
};
var z$1 = Object.defineProperty, L = Object.defineProperties, K = Object.getOwnPropertyDescriptors, M = Object.getOwnPropertySymbols, Q = Object.prototype.hasOwnProperty, V = Object.prototype.propertyIsEnumerable, _ = (s, t, e) => t in s ? z$1(s, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: e
}) : s[t] = e, v = (s, t) => {
	for (var e in t || (t = {})) Q.call(t, e) && _(s, e, t[e]);
	if (M) for (var e of M(t)) V.call(t, e) && _(s, e, t[e]);
	return s;
}, w = (s, t) => L(s, K(t)), p = (s, t, e) => _(s, typeof t != "symbol" ? t + "" : t, e);
function I(s) {
	return Number(s[0].split(":")[1]);
}
function b(s) {
	return `0x${s.toString(16)}`;
}
function F(s) {
	const { chains: t, optionalChains: e, methods: n, optionalMethods: i, events: a, optionalEvents: r, rpcMap: u } = s;
	if (!Ee$1(t)) throw new Error("Invalid chains");
	const c = {
		chains: t,
		methods: n || f,
		events: a || C,
		rpcMap: v({}, t.length ? { [I(t)]: u[I(t)] } : {})
	}, l = a?.filter((d) => !C.includes(d)), o = n?.filter((d) => !f.includes(d));
	if (!e && !r && !i && !(l != null && l.length) && !(o != null && o.length)) return { required: t.length ? c : void 0 };
	const m = l?.length && o?.length || !e, h = {
		chains: [...new Set(m ? c.chains.concat(e || []) : e)],
		methods: [...new Set(c.methods.concat(i != null && i.length ? i : A))],
		events: [...new Set(c.events.concat(r != null && r.length ? r : P))],
		rpcMap: u
	};
	return {
		required: t.length ? c : void 0,
		optional: e.length ? h : void 0
	};
}
var G = class E {
	constructor() {
		p(this, "events", new import_events.EventEmitter()), p(this, "namespace", "eip155"), p(this, "accounts", []), p(this, "signer"), p(this, "chainId", 1), p(this, "modal"), p(this, "rpc"), p(this, "STORAGE_KEY", q), p(this, "on", (t, e) => (this.events.on(t, e), this)), p(this, "once", (t, e) => (this.events.once(t, e), this)), p(this, "removeListener", (t, e) => (this.events.removeListener(t, e), this)), p(this, "off", (t, e) => (this.events.off(t, e), this)), p(this, "parseAccount", (t) => this.isCompatibleChainId(t) ? this.parseAccountId(t).address : t), this.signer = {}, this.rpc = {};
	}
	static async init(t) {
		const e = new E();
		return await e.initialize(t), e;
	}
	async request(t, e) {
		return await this.signer.request(t, this.formatChainId(this.chainId), e);
	}
	sendAsync(t, e, n) {
		this.signer.sendAsync(t, e, this.formatChainId(this.chainId), n);
	}
	get connected() {
		return this.signer.client ? this.signer.client.core.relayer.connected : !1;
	}
	get connecting() {
		return this.signer.client ? this.signer.client.core.relayer.connecting : !1;
	}
	async enable() {
		return this.session || await this.connect(), await this.request({ method: "eth_requestAccounts" });
	}
	async connect(t) {
		var e;
		if (!this.signer.client) throw new Error("Provider not initialized. Call init() first");
		this.loadConnectOpts(t);
		const { required: n, optional: i } = F(this.rpc);
		try {
			const a = await new Promise(async (u, c) => {
				var l, o;
				this.rpc.showQrModal && ((l = this.modal) == null || l.open(), (o = this.modal) == null || o.subscribeState((h) => {
					!h.open && !this.signer.session && (this.signer.abortPairingAttempt(), c(/* @__PURE__ */ new Error("Connection request reset. Please try again.")));
				}));
				const m = t != null && t.scopedProperties ? { [this.namespace]: t.scopedProperties } : void 0;
				await this.signer.connect(w(v({ namespaces: v({}, n && { [this.namespace]: n }) }, i && { optionalNamespaces: { [this.namespace]: i } }), {
					pairingTopic: t?.pairingTopic,
					scopedProperties: m
				})).then((h) => {
					u(h);
				}).catch((h) => {
					var d;
					(d = this.modal) == null || d.showErrorMessage("Unable to connect"), c(new Error(h.message));
				});
			});
			if (!a) return;
			const r = Js$1(a.namespaces, [this.namespace]);
			this.setChainIds(this.rpc.chains.length ? this.rpc.chains : r), this.setAccounts(r), this.events.emit("connect", { chainId: b(this.chainId) });
		} catch (a) {
			throw this.signer.logger.error(a), a;
		} finally {
			(e = this.modal) == null || e.close();
		}
	}
	async authenticate(t, e) {
		var n;
		if (!this.signer.client) throw new Error("Provider not initialized. Call init() first");
		this.loadConnectOpts({ chains: t?.chains });
		try {
			const i = await new Promise(async (r, u) => {
				var c, l;
				this.rpc.showQrModal && ((c = this.modal) == null || c.open(), (l = this.modal) == null || l.subscribeState((o) => {
					!o.open && !this.signer.session && (this.signer.abortPairingAttempt(), u(/* @__PURE__ */ new Error("Connection request reset. Please try again.")));
				})), await this.signer.authenticate(w(v({}, t), { chains: this.rpc.chains }), e).then((o) => {
					r(o);
				}).catch((o) => {
					var m;
					(m = this.modal) == null || m.showErrorMessage("Unable to connect"), u(new Error(o.message));
				});
			}), a = i.session;
			if (a) {
				const r = Js$1(a.namespaces, [this.namespace]);
				this.setChainIds(this.rpc.chains.length ? this.rpc.chains : r), this.setAccounts(r), this.events.emit("connect", { chainId: b(this.chainId) });
			}
			return i;
		} catch (i) {
			throw this.signer.logger.error(i), i;
		} finally {
			(n = this.modal) == null || n.close();
		}
	}
	async disconnect() {
		this.session && await this.signer.disconnect(), this.reset();
	}
	get isWalletConnect() {
		return !0;
	}
	get session() {
		return this.signer.session;
	}
	registerEventListeners() {
		this.signer.on("session_event", (t) => {
			const { params: e } = t, { event: n } = e;
			n.name === "accountsChanged" ? (this.accounts = this.parseAccounts(n.data), this.events.emit("accountsChanged", this.accounts)) : n.name === "chainChanged" ? this.setChainId(this.formatChainId(n.data)) : this.events.emit(n.name, n.data), this.events.emit("session_event", t);
		}), this.signer.on("accountsChanged", (t) => {
			this.accounts = this.parseAccounts(t), this.events.emit("accountsChanged", this.accounts);
		}), this.signer.on("chainChanged", (t) => {
			const e = parseInt(t);
			this.chainId = e, this.events.emit("chainChanged", b(this.chainId)), this.persist();
		}), this.signer.on("session_update", (t) => {
			this.events.emit("session_update", t);
		}), this.signer.on("session_delete", (t) => {
			this.reset(), this.events.emit("session_delete", t), this.events.emit("disconnect", w(v({}, zt$3("USER_DISCONNECTED")), {
				data: t.topic,
				name: "USER_DISCONNECTED"
			}));
		}), this.signer.on("display_uri", (t) => {
			this.events.emit("display_uri", t);
		});
	}
	switchEthereumChain(t) {
		this.request({
			method: "wallet_switchEthereumChain",
			params: [{ chainId: t.toString(16) }]
		});
	}
	isCompatibleChainId(t) {
		return typeof t == "string" ? t.startsWith(`${this.namespace}:`) : !1;
	}
	formatChainId(t) {
		return `${this.namespace}:${t}`;
	}
	parseChainId(t) {
		return Number(t.split(":")[1]);
	}
	setChainIds(t) {
		const e = t.filter((n) => this.isCompatibleChainId(n)).map((n) => this.parseChainId(n));
		e.length && (this.chainId = e[0], this.events.emit("chainChanged", b(this.chainId)), this.persist());
	}
	setChainId(t) {
		if (this.isCompatibleChainId(t)) {
			const e = this.parseChainId(t);
			this.chainId = e, this.switchEthereumChain(e);
		}
	}
	parseAccountId(t) {
		const [e, n, i] = t.split(":");
		return {
			chainId: `${e}:${n}`,
			address: i
		};
	}
	setAccounts(t) {
		this.accounts = t.filter((e) => this.parseChainId(this.parseAccountId(e).chainId) === this.chainId).map((e) => this.parseAccountId(e).address), this.events.emit("accountsChanged", this.accounts);
	}
	getRpcConfig(t) {
		var e, n;
		const i = (e = t?.chains) != null ? e : [], a = (n = t?.optionalChains) != null ? n : [], r = i.concat(a);
		if (!r.length) throw new Error("No chains specified in either `chains` or `optionalChains`");
		const u = i.length ? t?.methods || f : [], c = i.length ? t?.events || C : [], l = t?.optionalMethods || [], o = t?.optionalEvents || [], m = t?.rpcMap || this.buildRpcMap(r, t.projectId), h = t?.qrModalOptions || void 0;
		return {
			chains: i?.map((d) => this.formatChainId(d)),
			optionalChains: a.map((d) => this.formatChainId(d)),
			methods: u,
			events: c,
			optionalMethods: l,
			optionalEvents: o,
			rpcMap: m,
			showQrModal: !!(t != null && t.showQrModal),
			qrModalOptions: h,
			projectId: t.projectId,
			metadata: t.metadata
		};
	}
	buildRpcMap(t, e) {
		const n = {};
		return t.forEach((i) => {
			n[i] = this.getRpcUrl(i, e);
		}), n;
	}
	async initialize(t) {
		var e;
		if (this.rpc = this.getRpcConfig(t), this.chainId = this.rpc.chains.length ? I(this.rpc.chains) : I(this.rpc.optionalChains), this.signer = await ns.init({
			projectId: this.rpc.projectId,
			metadata: this.rpc.metadata,
			disableProviderPing: t.disableProviderPing,
			relayUrl: t.relayUrl,
			storage: t.storage,
			storageOptions: t.storageOptions,
			customStoragePrefix: t.customStoragePrefix,
			telemetryEnabled: t.telemetryEnabled,
			logger: t.logger
		}), this.registerEventListeners(), await this.loadPersistedSession(), this.rpc.showQrModal) {
			let n;
			try {
				const i = await D(), { convertWCMToAppKitOptions: a } = await Promise.resolve().then(function() {
					return nt;
				}), r = a(w(v({}, this.rpc.qrModalOptions), {
					chains: [...new Set([...this.rpc.chains, ...this.rpc.optionalChains])],
					metadata: this.rpc.metadata,
					projectId: this.rpc.projectId
				}));
				if (!r.networks.length) throw new Error("No networks found for WalletConnect·");
				n = i(w(v({}, r), {
					universalProvider: this.signer,
					manualWCControl: !0,
					enableMobileFullScreen: ((e = this.rpc.qrModalOptions) == null ? void 0 : e.enableMobileFullScreen) === !0
				}));
			} catch (i) {
				throw console.warn(i), /* @__PURE__ */ new Error("To use QR modal, please install @reown/appkit package");
			}
			if (n) try {
				this.modal = n;
			} catch (i) {
				throw this.signer.logger.error(i), /* @__PURE__ */ new Error("Could not generate WalletConnectModal Instance");
			}
		}
	}
	loadConnectOpts(t) {
		if (!t) return;
		const { chains: e, optionalChains: n, rpcMap: i } = t;
		e && Ee$1(e) && (this.rpc.chains = e.map((a) => this.formatChainId(a)), e.forEach((a) => {
			this.rpc.rpcMap[a] = i?.[a] || this.getRpcUrl(a);
		})), n && Ee$1(n) && (this.rpc.optionalChains = [], this.rpc.optionalChains = n?.map((a) => this.formatChainId(a)), n.forEach((a) => {
			this.rpc.rpcMap[a] = i?.[a] || this.getRpcUrl(a);
		}));
	}
	getRpcUrl(t, e) {
		var n;
		return ((n = this.rpc.rpcMap) == null ? void 0 : n[t]) || `${U$1}?chainId=eip155:${t}&projectId=${e || this.rpc.projectId}`;
	}
	async loadPersistedSession() {
		if (this.session) try {
			const t = await this.signer.client.core.storage.getItem(`${this.STORAGE_KEY}/chainId`), e = this.session.namespaces[`${this.namespace}:${t}`] ? this.session.namespaces[`${this.namespace}:${t}`] : this.session.namespaces[this.namespace];
			this.setChainIds(t ? [this.formatChainId(t)] : e?.accounts), this.setAccounts(e?.accounts);
		} catch (t) {
			this.signer.logger.error("Failed to load persisted session, clearing state..."), this.signer.logger.error(t), await this.disconnect().catch((e) => this.signer.logger.warn(e));
		}
	}
	reset() {
		this.chainId = 1, this.accounts = [];
	}
	persist() {
		this.session && this.signer.client.core.storage.setItem(`${this.STORAGE_KEY}/chainId`, this.chainId);
	}
	parseAccounts(t) {
		return typeof t == "string" || t instanceof String ? [this.parseAccount(t)] : t.map((e) => this.parseAccount(e));
	}
};
var Y = Object.defineProperty, H = Object.defineProperties, B = Object.getOwnPropertyDescriptors, S = Object.getOwnPropertySymbols, X = Object.prototype.hasOwnProperty, J = Object.prototype.propertyIsEnumerable, T = (s, t, e) => t in s ? Y(s, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: e
}) : s[t] = e, R = (s, t) => {
	for (var e in t || (t = {})) X.call(t, e) && T(s, e, t[e]);
	if (S) for (var e of S(t)) J.call(t, e) && T(s, e, t[e]);
	return s;
}, Z = (s, t) => H(s, B(t));
function tt(s) {
	if (s) return {
		"--w3m-font-family": s["--wcm-font-family"],
		"--w3m-accent": s["--wcm-accent-color"],
		"--w3m-color-mix": s["--wcm-background-color"],
		"--w3m-z-index": s["--wcm-z-index"] ? Number(s["--wcm-z-index"]) : void 0,
		"--w3m-qr-color": s["--wcm-accent-color"],
		"--w3m-font-size-master": s["--wcm-text-medium-regular-size"],
		"--w3m-border-radius-master": s["--wcm-container-border-radius"],
		"--w3m-color-mix-strength": 0
	};
}
var et = (s) => {
	const [t, e] = s.split(":");
	return W({
		id: e,
		caipNetworkId: s,
		chainNamespace: t,
		name: "",
		nativeCurrency: {
			name: "",
			symbol: "",
			decimals: 8
		},
		rpcUrls: { default: { http: ["https://rpc.walletconnect.org/v1"] } }
	});
};
function st(s) {
	var t, e, n, i, a, r, u;
	const c = (t = s.chains) == null ? void 0 : t.map(et).filter(Boolean);
	if (c.length === 0) throw new Error("At least one chain must be specified");
	const l = c.find((m) => {
		var h;
		return m.id === ((h = s.defaultChain) == null ? void 0 : h.id);
	}), o = {
		projectId: s.projectId,
		networks: c,
		themeMode: s.themeMode,
		themeVariables: tt(s.themeVariables),
		chainImages: s.chainImages,
		connectorImages: s.walletImages,
		defaultNetwork: l,
		metadata: Z(R({}, s.metadata), {
			name: ((e = s.metadata) == null ? void 0 : e.name) || "WalletConnect",
			description: ((n = s.metadata) == null ? void 0 : n.description) || "Connect to WalletConnect-compatible wallets",
			url: ((i = s.metadata) == null ? void 0 : i.url) || "https://walletconnect.org",
			icons: ((a = s.metadata) == null ? void 0 : a.icons) || ["https://walletconnect.org/walletconnect-logo.png"]
		}),
		showWallets: !0,
		featuredWalletIds: s.explorerRecommendedWalletIds === "NONE" ? [] : Array.isArray(s.explorerRecommendedWalletIds) ? s.explorerRecommendedWalletIds : [],
		excludeWalletIds: s.explorerExcludedWalletIds === "ALL" ? [] : Array.isArray(s.explorerExcludedWalletIds) ? s.explorerExcludedWalletIds : [],
		enableEIP6963: !1,
		enableInjected: !1,
		enableCoinbase: !0,
		enableWalletConnect: !0,
		features: {
			email: !1,
			socials: !1
		}
	};
	if ((r = s.mobileWallets) != null && r.length || (u = s.desktopWallets) != null && u.length) {
		const m = [...(s.mobileWallets || []).map((g) => ({
			id: g.id,
			name: g.name,
			links: g.links
		})), ...(s.desktopWallets || []).map((g) => ({
			id: g.id,
			name: g.name,
			links: {
				native: g.links.native,
				universal: g.links.universal
			}
		}))], h = [...o.featuredWalletIds || [], ...o.excludeWalletIds || []], d = m.filter((g) => !h.includes(g.id));
		d.length && (o.customWallets = d);
	}
	return o;
}
function W(s) {
	return R({
		formatters: void 0,
		fees: void 0,
		serializers: void 0
	}, s);
}
var nt = Object.freeze({
	__proto__: null,
	convertWCMToAppKitOptions: st,
	defineChain: W
});
//#endregion
//#region node_modules/viem/_esm/accounts/toAccount.js
/**
* @description Creates an Account from a custom signing implementation.
*
* @returns A Local Account.
*/
function toAccount(source) {
	if (typeof source === "string") {
		if (!isAddress(source, { strict: false })) throw new InvalidAddressError$1({ address: source });
		return {
			address: source,
			type: "json-rpc"
		};
	}
	if (!isAddress(source.address, { strict: false })) throw new InvalidAddressError$1({ address: source.address });
	return {
		address: source.address,
		nonceManager: source.nonceManager,
		sign: source.sign,
		signAuthorization: source.signAuthorization,
		signMessage: source.signMessage,
		signTransaction: source.signTransaction,
		signTypedData: source.signTypedData,
		source: "custom",
		type: "local"
	};
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/sign.js
var extraEntropy = false;
/**
* @description Signs a hash with a given private key.
*
* @param hash The hash to sign.
* @param privateKey The private key to sign with.
*
* @returns The signature.
*/
async function sign({ hash, privateKey, to = "object" }) {
	const { r, s, recovery } = secp256k1$2.sign(hash.slice(2), privateKey.slice(2), {
		lowS: true,
		extraEntropy: isHex(extraEntropy, { strict: false }) ? hexToBytes$2(extraEntropy) : extraEntropy
	});
	const signature = {
		r: numberToHex(r, { size: 32 }),
		s: numberToHex(s, { size: 32 }),
		v: recovery ? 28n : 27n,
		yParity: recovery
	};
	return (() => {
		if (to === "bytes" || to === "hex") return serializeSignature({
			...signature,
			to
		});
		return signature;
	})();
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signAuthorization.js
/**
* Signs an Authorization hash in [EIP-7702 format](https://eips.ethereum.org/EIPS/eip-7702): `keccak256('0x05' || rlp([chain_id, address, nonce]))`.
*/
async function signAuthorization(parameters) {
	const { chainId, nonce, privateKey, to = "object" } = parameters;
	const address = parameters.contractAddress ?? parameters.address;
	const signature = await sign({
		hash: hashAuthorization({
			address,
			chainId,
			nonce
		}),
		privateKey,
		to
	});
	if (to === "object") return {
		address,
		chainId,
		nonce,
		...signature
	};
	return signature;
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signMessage.js
/**
* @description Calculates an Ethereum-specific signature in [EIP-191 format](https://eips.ethereum.org/EIPS/eip-191):
* `keccak256("\x19Ethereum Signed Message:\n" + len(message) + message))`.
*
* @returns The signature.
*/
async function signMessage({ message, privateKey }) {
	return await sign({
		hash: hashMessage(message),
		privateKey,
		to: "hex"
	});
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signTransaction.js
async function signTransaction(parameters) {
	const { privateKey, transaction, serializer = serializeTransaction } = parameters;
	return await serializer(transaction, await sign({
		hash: keccak256$1(await serializer((() => {
			if (transaction.type === "eip4844") return {
				...transaction,
				sidecars: false
			};
			return transaction;
		})())),
		privateKey
	}));
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signTypedData.js
/**
* @description Signs typed data and calculates an Ethereum-specific signature in [https://eips.ethereum.org/EIPS/eip-712](https://eips.ethereum.org/EIPS/eip-712):
* `sign(keccak256("\x19\x01" ‖ domainSeparator ‖ hashStruct(message)))`.
*
* @returns The signature.
*/
async function signTypedData(parameters) {
	const { privateKey, ...typedData } = parameters;
	return await sign({
		hash: hashTypedData(typedData),
		privateKey,
		to: "hex"
	});
}
//#endregion
//#region node_modules/viem/_esm/accounts/privateKeyToAccount.js
/**
* @description Creates an Account from a private key.
*
* @returns A Private Key Account.
*/
function privateKeyToAccount(privateKey, options = {}) {
	const { nonceManager } = options;
	const publicKey = toHex$1(secp256k1$2.getPublicKey(privateKey.slice(2), false));
	return {
		...toAccount({
			address: publicKeyToAddress(publicKey),
			nonceManager,
			async sign({ hash }) {
				return sign({
					hash,
					privateKey,
					to: "hex"
				});
			},
			async signAuthorization(authorization) {
				return signAuthorization({
					...authorization,
					privateKey
				});
			},
			async signMessage({ message }) {
				return signMessage({
					message,
					privateKey
				});
			},
			async signTransaction(transaction, { serializer } = {}) {
				return signTransaction({
					privateKey,
					transaction,
					serializer
				});
			},
			async signTypedData(typedData) {
				return signTypedData({
					...typedData,
					privateKey
				});
			}
		}),
		publicKey,
		source: "privateKey"
	};
}
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/toViemAccount-CybvjOUy.mjs
var kt = class kt {
	static parse(e) {
		try {
			return new kt(e);
		} catch (e) {
			return null;
		}
	}
	static throwIfNotWellFormedJwt(t) {
		return decodeJwt(t), t;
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
var _t = class _t extends kt {
	static parse(e) {
		try {
			return new _t(e);
		} catch (e) {
			return null;
		}
	}
	get appId() {
		return this._decoded.aid ? this._decoded.aid : this.audience;
	}
};
var bt = ({ style: e, ...t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 1024 1024",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	style: {
		height: "28px",
		width: "28px",
		...e
	},
	...t,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("rect", {
		width: "1024",
		height: "1024",
		fill: "#0052FF",
		rx: 100,
		ry: 100
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
		fillRule: "evenodd",
		clipRule: "evenodd",
		d: "M152 512C152 710.823 313.177 872 512 872C710.823 872 872 710.823 872 512C872 313.177 710.823 152 512 152C313.177 152 152 313.177 152 512ZM420 396C406.745 396 396 406.745 396 420V604C396 617.255 406.745 628 420 628H604C617.255 628 628 617.255 628 604V420C628 406.745 617.255 396 604 396H420Z",
		fill: "white"
	})]
}), It = "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PScwIDAgMTAyNCAxMDI0JyBmaWxsPSdub25lJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHN0eWxlPSdoZWlnaHQ6MjhweDt3aWR0aDoyOHB4Jz48cmVjdCB3aWR0aD0nMTAyNCcgaGVpZ2h0PScxMDI0JyBmaWxsPScjMDA1MkZGJyByeD0nMTAwJyByeT0nMTAwJz48L3JlY3Q+PHBhdGggZmlsbC1ydWxlPSdldmVub2RkJyBjbGlwLXJ1bGU9J2V2ZW5vZGQnIGQ9J00xNTIgNTEyQzE1MiA3MTAuODIzIDMxMy4xNzcgODcyIDUxMiA4NzJDNzEwLjgyMyA4NzIgODcyIDcxMC44MjMgODcyIDUxMkM4NzIgMzEzLjE3NyA3MTAuODIzIDE1MiA1MTIgMTUyQzMxMy4xNzcgMTUyIDE1MiAzMTMuMTc3IDE1MiA1MTJaTTQyMCAzOTZDNDA2Ljc0NSAzOTYgMzk2IDQwNi43NDUgMzk2IDQyMFY2MDRDMzk2IDYxNy4yNTUgNDA2Ljc0NSA2MjggNDIwIDYyOEg2MDRDNjE3LjI1NSA2MjggNjI4IDYxNy4yNTUgNjI4IDYwNFY0MjBDNjI4IDQwNi43NDUgNjE3LjI1NSAzOTYgNjA0IDM5Nkg0MjBaJyBmaWxsPSd3aGl0ZSc+PC9wYXRoPjwvc3ZnPg==", Pt = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAALZJREFUaEPtmjEOhDAMBNc/O14GvOzys3CAKK6eAlmaVGl2Zc+kTOU685vkc9/bnD2prZK5/TZY24z9P+g4F5hNh7/GdoG37WlAA5CATwgCxHENYISwQAMQII5rACOEBRqAAHFcAxghLNAABIjjGsAIYYEGIEAc1wBGCAs0AAHiuAYwQligAQgQxzWAEcICDUCAOK4BjBAWaAACxHENYISwQAMQII6fBjr+VHkW3+u+tfyxMpJaDgYzYxb/ALZVAAAAAElFTkSuQmCC";
var St, Wt;
var xt = class extends $$4 {
	async initialize() {
		await this.importPromise, await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		return e.showPrompt && await this.promptConnection(), await this.isConnected() ? this.getConnectedWallet() : null;
	}
	disconnect() {
		this.proxyProvider.walletProvider.disconnect(), this.onDisconnect();
	}
	get walletBranding() {
		return {
			name: this.displayName,
			icon: Pt,
			id: "com.coinbase.wallet"
		};
	}
	async promptConnection() {
		k$3.debug("Prompting connection via Base Account", { wallet: this.walletClientType });
		try {
			await this.importPromise, k$3.rpcRequest("eth_requestAccounts", this.walletClientType);
			let e = await this.proxyProvider.request({ method: "eth_requestAccounts" });
			if (k$3.rpcResponse("eth_requestAccounts", this.walletClientType), !e || 0 === e.length || !e[0]) throw new n$2("Unable to retrieve accounts");
			this.connected = !0, await this.syncAccounts([e[0]]);
		} catch (e) {
			throw k$3.connectionFailed(this.walletClientType, e, { method: "base_account" }), j$4(e);
		}
	}
	constructor(e, t, i, n, s) {
		super("base_account", e, t, i), this.connectorType = "base_account", this.walletClientType = "base_account", this.displayName = "Base", this.setBaseAccountSdk = s, this.proxyProvider = new U$5(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.baseAccountConfig = {
			...n,
			appChainIds: [t.id].concat(e.map(((e) => e.id)))
		}, St ? (this.proxyProvider.setWalletProvider(St.getProvider()), this.setBaseAccountSdk(St)) : this.importPromise = import("./dist-CqBkVx9F.js").then((({ createBaseAccountSDK: e }) => {
			St = e(this.baseAccountConfig), this.proxyProvider.setWalletProvider(St.getProvider()), this.setBaseAccountSdk(St);
		})).catch(console.error);
	}
};
var Et = [
	1,
	11155111,
	137,
	10,
	8453,
	84532,
	42161,
	7777777,
	43114,
	56
];
var Nt = class extends $$4 {
	async initialize() {
		await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		return e.showPrompt && await this.promptConnection(), await this.isConnected() ? this.getConnectedWallet() : null;
	}
	disconnect() {
		this.proxyProvider.walletProvider.disconnect(), this.onDisconnect();
	}
	get walletBranding() {
		return {
			name: this.displayName,
			icon: It,
			id: "com.coinbase.wallet"
		};
	}
	async promptConnection() {
		k$3.debug("Prompting connection via Coinbase Wallet", { wallet: this.walletClientType });
		try {
			k$3.rpcRequest("eth_requestAccounts", this.walletClientType);
			let e = await this.proxyProvider.request({ method: "eth_requestAccounts" });
			if (k$3.rpcResponse("eth_requestAccounts", this.walletClientType), !e || 0 === e.length || !e[0]) throw new n$2("Unable to retrieve accounts");
			this.connected = !0, await this.syncAccounts([e[0]]);
		} catch (e) {
			throw k$3.connectionFailed(this.walletClientType, e, { method: "coinbase_wallet" }), j$4(e);
		}
	}
	updateConnectionPreference(e) {
		this.coinbaseWalletConfig = {
			...this.coinbaseWalletConfig,
			preference: {
				...this.coinbaseWalletConfig.preference,
				options: e
			}
		}, this.walletClientType = "smartWalletOnly" === e ? "coinbase_smart_wallet" : "coinbase_wallet", Wt = createCoinbaseWalletSDK({ ...this.coinbaseWalletConfig }), this.proxyProvider.setWalletProvider(Wt.getProvider());
	}
	constructor(e, t, i, n) {
		if (super("coinbase_wallet", e, t, i), this.connectorType = "coinbase_wallet", this.displayName = "Coinbase Wallet", this.proxyProvider = new U$5(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.coinbaseWalletConfig = {
			...n,
			appChainIds: [t.id].concat(e.map(((e) => e.id)))
		}, this.walletClientType = "smartWalletOnly" === this.coinbaseWalletConfig.preference?.options ? "coinbase_smart_wallet" : "coinbase_wallet", "coinbase_smart_wallet" === this.walletClientType && (this.displayName = "Coinbase Smart Wallet"), !Wt) {
			let e = "eoaOnly" !== this.coinbaseWalletConfig.preference?.options ? (this.coinbaseWalletConfig.appChainIds ?? []).filter(((e) => !Et.includes(e))) : [];
			e.length > 0 && !e.every(((e) => Z$2.has(e))) && console.info(`The configured chains are not supported by Coinbase Smart Wallet: ${e.join(", ")}`), Wt = createCoinbaseWalletSDK(this.coinbaseWalletConfig);
		}
		this.proxyProvider.setWalletProvider(Wt.getProvider());
	}
};
var Ut = ({ style: e, ...t } = {}) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.5,
	viewBox: "0 0 24 24",
	style: { ...e },
	...t,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
	})
}), Dt = ({ style: e, ...t } = {}) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "108",
	height: "108",
	viewBox: "0 0 108 108",
	fill: "none",
	style: {
		height: "28px",
		width: "28px",
		...e
	},
	...t,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)("rect", {
		width: "108",
		height: "108",
		rx: "23",
		fill: "#AB9FF2"
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
		fillRule: "evenodd",
		clipRule: "evenodd",
		d: "M46.5267 69.9229C42.0054 76.8509 34.4292 85.6182 24.348 85.6182C19.5824 85.6182 15 83.6563 15 75.1342C15 53.4305 44.6326 19.8327 72.1268 19.8327C87.768 19.8327 94 30.6846 94 43.0079C94 58.8258 83.7355 76.9122 73.5321 76.9122C70.2939 76.9122 68.7053 75.1342 68.7053 72.314C68.7053 71.5783 68.8275 70.7812 69.0719 69.9229C65.5893 75.8699 58.8685 81.3878 52.5754 81.3878C47.993 81.3878 45.6713 78.5063 45.6713 74.4598C45.6713 72.9884 45.9768 71.4556 46.5267 69.9229ZM83.6761 42.5794C83.6761 46.1704 81.5575 47.9658 79.1875 47.9658C76.7816 47.9658 74.6989 46.1704 74.6989 42.5794C74.6989 38.9885 76.7816 37.1931 79.1875 37.1931C81.5575 37.1931 83.6761 38.9885 83.6761 42.5794ZM70.2103 42.5795C70.2103 46.1704 68.0916 47.9658 65.7216 47.9658C63.3157 47.9658 61.233 46.1704 61.233 42.5795C61.233 38.9885 63.3157 37.1931 65.7216 37.1931C68.0916 37.1931 70.2103 38.9885 70.2103 42.5795Z",
		fill: "#FFFDF8"
	})]
});
function Mt(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var jt = 0;
async function zt(e, t) {
	try {
		k$3.rpcRequest("eth_requestAccounts", t);
		let i = await e.request({ method: "eth_requestAccounts" });
		return k$3.rpcResponse("eth_requestAccounts", t), i;
	} catch (i) {
		if (-32002 === i.code && i.message?.includes("Already processing")) {
			k$3.debug("eth_requestAccounts already processing, retrying after delay", { wallet: t }), await new Promise(((e) => setTimeout(e, 500))), k$3.rpcRequest("eth_requestAccounts", t);
			let i = await e.request({ method: "eth_requestAccounts" });
			return k$3.rpcResponse("eth_requestAccounts", t), i;
		}
		throw i;
	}
}
var Ot = class extends $$4 {
	async initialize() {
		k$3.debug("Initializing injected connector (EIP-6963)", { wallet: this.walletClientType }), await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		if (k$3.connectionStart(this.walletClientType, "injected", { showPrompt: e.showPrompt }), e.showPrompt && await this.promptConnection(), !await this.isConnected()) return k$3.debug("Not connected after prompt", { wallet: this.walletClientType }), null;
		let t = await this.getConnectedWallet();
		return t && k$3.connectionSuccess(this.walletClientType), t;
	}
	get walletBranding() {
		return {
			name: this.providerDetail.info.name,
			icon: this.providerDetail.info.icon,
			id: this.providerDetail.info.rdns
		};
	}
	disconnect() {
		console.warn(`Programmatic disconnect with ${this.providerDetail.info.name} is not yet supported.`);
	}
	async promptConnection() {
		k$3.debug("Prompting connection via eth_requestAccounts", { wallet: this.walletClientType });
		try {
			let e = await zt(this.proxyProvider, this.walletClientType);
			if (!e || 0 === e.length || !e[0]) throw new n$2("Unable to retrieve accounts");
			await this.syncAccounts([e[0]]);
		} catch (e) {
			throw k$3.connectionFailed(this.walletClientType, e, { method: "injected" }), j$4(e);
		}
	}
	constructor(e, t, i, n, s) {
		super(s || "unknown", e, t, i), this.connectorType = "injected", this.proxyProvider = new U$5(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.providerDetail = n;
		let r = n.provider;
		this.proxyProvider.setWalletProvider(r);
	}
};
var Rt = "__private_" + jt++ + "__walletBranding";
var Lt = class extends $$4 {
	async initialize() {
		k$3.debug("Initializing legacy injected connector", { wallet: this.walletClientType }), await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		if (k$3.connectionStart(this.walletClientType, "injected (legacy)", { showPrompt: e.showPrompt }), e.showPrompt && await this.promptConnection(), !await this.isConnected()) return k$3.debug("Not connected after prompt", { wallet: this.walletClientType }), null;
		let t = await this.getConnectedWallet();
		return t && k$3.connectionSuccess(this.walletClientType), t;
	}
	get walletBranding() {
		return Mt(this, Rt)[Rt] ?? {
			name: "Browser Extension",
			icon: Ut,
			id: "extension"
		};
	}
	disconnect() {
		k$3.debug("Disconnect requested (not supported for legacy injected)", { wallet: this.walletClientType });
	}
	async promptConnection() {
		k$3.debug("Prompting connection via eth_requestAccounts (legacy)", { wallet: this.walletClientType });
		try {
			let e = await zt(this.proxyProvider, this.walletClientType);
			if (!e || 0 === e.length || !e[0]) throw new n$2("Unable to retrieve accounts");
			await this.syncAccounts([e[0]]);
		} catch (e) {
			throw k$3.connectionFailed(this.walletClientType, e, { method: "injected (legacy)" }), j$4(e);
		}
	}
	constructor(e, t, i, n, s) {
		super(s ?? "unknown", e, t, i), Object.defineProperty(this, Rt, {
			writable: !0,
			value: void 0
		}), this.connectorType = "injected", this.proxyProvider = new U$5(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.proxyProvider.setWalletProvider(n), "metamask" === s ? Mt(this, Rt)[Rt] = {
			name: "MetaMask",
			icon: O$4,
			id: "io.metamask"
		} : "phantom" === s && (Mt(this, Rt)[Rt] = {
			name: "Phantom",
			icon: Dt,
			id: "phantom"
		});
	}
};
var Ft = class extends Ot {
	disconnect() {
		console.warn("MetaMask does not support programmatic disconnect.");
	}
	async promptConnection() {
		k$3.debug("Prompting connection via MetaMask", { wallet: this.walletClientType });
		try {
			import_lib.isMobile || (k$3.rpcRequest("wallet_requestPermissions", this.walletClientType), await this.proxyProvider.request({
				method: "wallet_requestPermissions",
				params: [{ eth_accounts: {} }]
			}), k$3.rpcResponse("wallet_requestPermissions", this.walletClientType)), k$3.rpcRequest("eth_requestAccounts", this.walletClientType);
			let e = await this.proxyProvider.request({ method: "eth_requestAccounts" });
			if (k$3.rpcResponse("eth_requestAccounts", this.walletClientType), !e || 0 === e.length || !e[0]) throw new n$2("Unable to retrieve accounts");
			await this.syncAccounts([e[0]]);
		} catch (e) {
			throw k$3.connectionFailed(this.walletClientType, e, { method: "metamask" }), j$4(e);
		}
	}
};
var qt = class extends $$4 {
	async initialize() {
		k$3.debug("Initializing WalletConnect V2 connector", { wallet: this.walletClientType });
		let e = await this.createProvider();
		if (this.provider = e, this.proxyProvider.setWalletProvider(e), this.subscribeListeners(), e.session) {
			let e = this.walletProvider?.session?.peer.metadata;
			k$3.debug("Restoring existing WalletConnect session", {
				peerName: e?.name,
				accountsCount: this.walletProvider?.accounts?.length
			}), this.walletProvider?.session?.peer.metadata.url && (this.walletEntry = T$4(this.walletProvider?.session?.peer.metadata.url), this.walletClientType = this.walletEntry?.slug || "unknown"), this.connected = !0, await this.syncAccounts();
		}
		this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		k$3.connectionStart(this.walletClientType, "wallet_connect_v2", { showPrompt: e.showPrompt }), e.showPrompt && await this.promptConnection();
		let t = await this.getConnectedWallet();
		return t && k$3.connectionSuccess(this.walletClientType), t;
	}
	async isConnected() {
		return !!this.walletProvider?.connected;
	}
	get walletBranding() {
		let e = this.walletProvider?.session?.peer.metadata.icons?.[0];
		return {
			name: W$5(this.walletProvider?.session?.peer.metadata.name || "") || "WalletConnect",
			icon: "string" == typeof e ? e : q$2,
			id: this.walletProvider?.session?.peer.metadata.name.toLowerCase() || "wallet_connect_v2"
		};
	}
	async resetConnection(e) {
		let t = this.walletClientType;
		k$3.debug("Resetting WalletConnect connection for new wallet", {
			previousWallet: t,
			newWallet: e
		}), this.walletProvider && this.walletProvider.connected && (await this.walletProvider.disconnect(), this.walletProvider.signer.session = void 0, this.walletClientType = e, this.redirectUri = void 0, this.fallbackUniversalRedirectUri = void 0, f$7(), this.onDisconnect());
	}
	async promptConnection() {
		if (this.provider) return k$3.debug("Prompting WalletConnect connection", { wallet: this.walletClientType }), new Promise(((e, t) => {
			(async () => {
				k$3.debug("Enabling WalletConnect provider", {
					wallet: this.walletClientType,
					timeoutMs: this.proxyProvider.rpcTimeoutDuration
				});
				let t = "", i = await Promise.race([this.walletProvider?.enable(), this.proxyProvider.walletTimeout().then((() => {}))]);
				if (i?.length && (t = i[0], k$3.debug("WalletConnect accounts received", {
					address: t,
					accountsCount: i.length
				})), !t || "" === t) throw new n$2("Unable to retrieve address");
				this.walletProvider?.session?.peer.metadata.url && (this.walletEntry = T$4(this.walletProvider?.session?.peer.metadata.url), this.walletClientType = this.walletEntry?.slug || "unknown", k$3.debug("Identified wallet from session", { wallet: this.walletClientType }), this.proxyProvider.rpcTimeoutDuration = N$4(this.rpcConfig, this.walletClientType)), this.connected = !0, await this.syncAccounts(i), e();
			})().catch(((e) => {
				k$3.connectionFailed(this.walletClientType, e, { method: "wallet_connect_v2" }), t(e ? j$4(e) : new n$2("Unknown error during connection"));
			}));
		}));
		k$3.warn("WalletConnect provider not initialized");
	}
	disconnect() {
		this.walletProvider?.disconnect().then((() => this.onDisconnect())).catch((() => console.warn("Unable to disconnect WalletConnect provider")));
	}
	get walletProvider() {
		return this.proxyProvider.walletProvider;
	}
	setWalletProvider(e) {
		this.proxyProvider.setWalletProvider(e);
	}
	async createProvider() {
		k$3.debug("Creating WalletConnect EthereumProvider", {
			chainsCount: this.chains.length,
			defaultChainId: this.defaultChain.id
		});
		let e = {};
		for (let t of this.chains) {
			let i = D$3(t.id, this.chains, this.rpcConfig, this.privyAppId);
			i && (e[t.id] = i);
		}
		let t = this.shouldEnforceDefaultChainOnConnect ? [this.defaultChain.id] : [], i = this.chains.map(((e) => e.id));
		k$3.debug("Initializing WalletConnect EthereumProvider", {
			requiredChains: t.join(", ") || "none",
			optionalChainsCount: i.length
		});
		let n = await G.init({
			projectId: this.walletConnectCloudProjectId,
			chains: t,
			optionalChains: i,
			optionalEvents: P,
			optionalMethods: A,
			rpcMap: e,
			showQrModal: !1,
			metadata: {
				description: this.privyAppName,
				name: this.privyAppName,
				url: window.location.origin,
				icons: []
			}
		});
		return n.on("display_uri", ((e) => {
			if (k$3.debug("WalletConnect URI generated", {
				wallet: this.walletClientType,
				isMobile: import_lib.isMobile,
				hasWalletEntry: !!this.walletEntry
			}), k$3.debug("Aborting WalletConnect pairing attempt"), n.signer.abortPairingAttempt(), m$4(), !this.showPrivyQrModal) throw new n$2("WalletConnect modal not available - Privy handles wallet connections through its own UI");
			if (import_lib.isMobile && this.walletEntry) {
				let { redirect: t, href: i } = c$3(e, this.walletEntry), n = t.startsWith("http");
				k$3.debug("Opening mobile wallet via deep link", {
					wallet: this.walletEntry.name,
					redirectType: n ? "universal" : "native"
				}), w$4(t, "_self"), l$2({
					href: i,
					name: this.walletEntry.metadata?.shortName || this.walletEntry.name
				});
				let s = u$2(e, this.walletEntry);
				return this.redirectUri = t, this.fallbackUniversalRedirectUri = s?.redirect, this.showPrivyQrModal({
					native: t,
					universal: t
				});
			}
			if (k$3.debug("Displaying WalletConnect QR code", { wallet: this.walletEntry?.name || "generic" }), this.redirectUri = void 0, this.walletEntry) {
				let t = u$2(e, this.walletEntry);
				this.fallbackUniversalRedirectUri = t?.redirect;
			}
			this.showPrivyQrModal({
				native: e,
				universal: void 0
			});
		})), n.on("connect", (() => {
			let e = n.session?.peer.metadata;
			k$3.debug("WalletConnect session established", {
				peerName: e?.name,
				peerIcon: e?.icons?.[0] ? "present" : "none"
			}), n.session?.peer.metadata.url && (this.walletEntry = T$4(n.session?.peer.metadata.url), this.walletClientType = this.walletEntry?.slug || "unknown");
		})), n;
	}
	async enableProvider() {
		return this.walletProvider?.connected ? Promise.resolve(this.walletProvider.accounts) : await this.walletProvider?.enable();
	}
	setWalletEntry(e, t) {
		this.walletEntry = e, this.showPrivyQrModal = t;
	}
	constructor({ walletConnectCloudProjectId: e, rpcConfig: t, chains: i, defaultChain: n, shouldEnforceDefaultChainOnConnect: s, privyAppId: r, privyAppName: o, walletClientType: c }) {
		super(c || "unknown", i, n, t), this.connectorType = "wallet_connect_v2", this.privyAppId = r, this.privyAppName = o, this.walletConnectCloudProjectId = e, this.rpcConfig = t, this.shouldEnforceDefaultChainOnConnect = s, this.proxyProvider = new U$5(void 0, this.rpcTimeoutDuration), c && (this.walletEntry = x$4(c), this.walletClientType = c);
	}
};
var Bt = class extends eventemitter3_default {
	get wallets() {
		let e = /* @__PURE__ */ new Set();
		return this.walletConnectors.flatMap(((e) => e.wallets)).sort(((e, t) => e.connectedAt && t.connectedAt ? t.connectedAt - e.connectedAt : 0)).filter(((t) => {
			let i = `${t.address}${t.walletClientType}${t.connectorType}${t.meta.id}`;
			return !e.has(i) && (e.add(i), !0);
		}));
	}
	async initialize(e) {
		if (k$3.info("Starting connector initialization", { reInit: e ?? !1 }), this.initialized && !e) return;
		if (e && this.removeAllConnectors(), this.externalWalletConfig.disableAllExternalWallets) return void k$3.info("All external wallets disabled, skipping initialization");
		let t = T$5({
			store: this.store,
			walletList: this.walletList,
			externalWalletConfig: this.externalWalletConfig,
			walletChainType: this.walletChainType
		}).then(((e) => {
			k$3.info("Detected injected providers", {
				count: e.length,
				wallets: e.map(((e) => e.type)).join(", ")
			}), e.forEach((({ type: e, eip6963InjectedProvider: t, legacyInjectedProvider: i }) => {
				this.createEthereumWalletConnector({
					connectorType: "injected",
					walletClientType: e,
					providers: {
						eip6963InjectedProvider: t,
						legacyInjectedProvider: i
					}
				});
			}));
		}));
		for (let e of (this.walletList.includes("coinbase_wallet") && this.createEthereumWalletConnector({
			connectorType: "coinbase_wallet",
			walletClientType: "coinbase_wallet"
		}), this.walletList.includes("base_account") && this.createEthereumWalletConnector({
			connectorType: "base_account",
			walletClientType: "base_account"
		}), Object.values(q$3))) !e.isInstalled && this.walletList.includes(e.client) && (["ethereum-only", "ethereum-and-solana"].includes(this.walletChainType) && e.chainTypes.includes("ethereum") && this.createEthereumWalletConnector({
			connectorType: "null",
			walletClientType: e.client,
			walletConfig: e
		}), ["ethereum-and-solana", "solana-only"].includes(this.walletChainType) && e.chainTypes.includes("solana") && this.addSolanaWalletConnector(new D$4({
			id: e.client,
			name: e.name
		})));
		let i = this.walletList.includes("wallet_connect_qr_solana") || I$3(this.walletList) && "ethereum-only" !== this.walletChainType, n = this.externalWalletConfig.walletConnect.enabled && (this.walletList.includes("wallet_connect_qr") || I$3(this.walletList)) && "solana-only" !== this.walletChainType, s = this.externalWalletConfig.solana.connectors?.get() || [], a = async (e) => {
			await e.initializeProvider({
				walletConnectCloudProjectId: this.walletConnectCloudProjectId,
				privyAppName: this.privyAppName
			});
			let t = await e.hideSolanaSessionsFromSignClient();
			try {
				this.ethereumWalletConnectInitPromise || (this.ethereumWalletConnectInitPromise = this.initEthereumWalletConnect()), await this.ethereumWalletConnectInitPromise;
			} finally {
				await e.unhideSolanaSessionsInSignClient(t);
			}
			await e.restoreSession();
		}, r = async (e) => {
			let s = e.find(((e) => "walletconnect_solana" === e.walletBranding?.id))?.wallet ?? null;
			!n || i && s ? i && !n && s ? await s.initialize({
				walletConnectCloudProjectId: this.walletConnectCloudProjectId,
				privyAppName: this.privyAppName
			}) : i && n && s && await a(s) : this.ethereumWalletConnectInitPromise || (this.ethereumWalletConnectInitPromise = this.initEthereumWalletConnect());
		};
		r(s), s.filter(((e) => i || "walletconnect_solana" !== e.walletBranding?.id)).forEach(this.addSolanaWalletConnector), this.externalWalletConfig.solana.connectors?._setOnConnectorsUpdated?.(((e) => {
			r(e), e?.filter(((e) => i || "walletconnect_solana" !== e.walletBranding?.id)).forEach(this.addSolanaWalletConnector);
		})), await t, this.initialized = !0;
	}
	findWalletConnector(e, t, i) {
		return "wallet_connect_v2" === e ? this.walletConnectors.filter(L$3).find(((t) => t.connectorType === e && (!i || t.wallets.some(((e) => e.address === i))))) ?? null : this.walletConnectors.filter(L$3).find(((n) => n.connectorType === e && n.walletClientType === t && (!i || n.wallets.some(((e) => e.address === i))))) ?? null;
	}
	findSolanaWalletConnector(e) {
		return this.walletConnectors.filter(F$3).find(((t) => "unknown" === t.walletClientType ? t.walletBranding.id === e : t.walletClientType === e)) ?? null;
	}
	onInitialized(e) {
		k$3.connectorInit(e.connectorType, e.walletClientType, { walletsCount: e.wallets.length }), e.wallets.forEach(((e) => {
			let t = this.storedConnections.find(((t) => t.address === e.address && t.connectorType === e.connectorType && ("solana" === e.type && "unknown" === t.walletClientType && "unknown" === e.walletClientType ? e.meta.id === t.id : t.walletClientType === e.walletClientType)));
			t && (e.connectedAt = t.connectedAt);
		})), this.emit("walletsUpdated"), this.emit("connectorInitialized");
	}
	onWalletsUpdated(e) {
		e.initialized && this.emit("walletsUpdated");
	}
	initEthereumWalletConnect() {
		return this.createEthereumWalletConnector({
			connectorType: "wallet_connect_v2",
			walletClientType: "unknown"
		}).then(((e) => {
			if (e) return new Promise(((t) => {
				if (e.initialized) return void t();
				let i = setTimeout((() => t()), 5e3);
				e.once("initialized", (() => {
					clearTimeout(i), t();
				}));
			}));
		}));
	}
	async createEthereumWalletConnector({ connectorType: e, walletClientType: t, providers: i, walletConfig: n }) {
		k$3.debug("Creating Ethereum wallet connector", {
			connector: e,
			wallet: t
		});
		let s = this.findWalletConnector(e, t);
		if (s && L$3(s)) return k$3.debug("Found existing connector, reusing", {
			connector: e,
			wallet: t
		}), s instanceof qt && s.resetConnection(t), s;
		let a = (() => "injected" !== e ? "coinbase_wallet" === e ? new Nt(this.chains, this.defaultChain, this.rpcConfig, this.externalWalletConfig.coinbaseWallet.config) : "base_account" === e ? new xt(this.chains, this.defaultChain, this.rpcConfig, this.externalWalletConfig.baseAccount.config, this.setBaseAccountSdk) : "null" !== e ? new qt({
			walletConnectCloudProjectId: this.walletConnectCloudProjectId,
			rpcConfig: this.rpcConfig,
			chains: this.chains,
			defaultChain: this.defaultChain,
			shouldEnforceDefaultChainOnConnect: this.shouldEnforceDefaultChainOnConnect,
			privyAppId: this.privyAppId,
			privyAppName: this.privyAppName,
			walletClientType: t
		}) : n ? new A$5({
			id: n.client,
			name: n.name,
			defaultChain: this.defaultChain,
			walletClientType: n.client
		}) : null : "metamask" === t && i?.eip6963InjectedProvider ? new Ft(this.chains, this.defaultChain, this.rpcConfig, i?.eip6963InjectedProvider, "metamask") : "metamask" === t && i?.legacyInjectedProvider ? new Lt(this.chains, this.defaultChain, this.rpcConfig, i?.legacyInjectedProvider, "metamask") : "phantom" === t && i?.legacyInjectedProvider ? new Lt(this.chains, this.defaultChain, this.rpcConfig, i?.legacyInjectedProvider, "phantom") : i?.legacyInjectedProvider && "unknown_browser_extension" === t ? new Lt(this.chains, this.defaultChain, this.rpcConfig, i?.legacyInjectedProvider) : i?.eip6963InjectedProvider ? new Ot(this.chains, this.defaultChain, this.rpcConfig, i?.eip6963InjectedProvider, t) : void 0)();
		return a ? (k$3.connectorCreated(e, t), this.addWalletConnector(a)) : k$3.debug("No connector created", {
			connector: e,
			wallet: t
		}), a || null;
	}
	addWalletConnector(e) {
		k$3.debug("Adding wallet connector", {
			connector: e.connectorType,
			wallet: e.walletClientType
		}), this.walletConnectors.push(e), e.on("initialized", (() => this.onInitialized(e))), e.on("walletsUpdated", (() => this.onWalletsUpdated(e))), e.initialize().catch(((t) => {
			k$3.error("Failed to initialize connector", t, {
				connector: e.connectorType,
				wallet: e.walletClientType
			});
		}));
	}
	setWalletList(e) {
		this.walletList = e, this.initialized && this.initialize(!0).catch(console.error);
	}
	removeAllConnectors() {
		for (let e of this.walletConnectors) e.removeAllListeners();
		this.walletConnectors = [];
	}
	constructor(e, t, i, n, s, a, r, o, l, c, h, d, p) {
		super(), this.ethereumWalletConnectInitPromise = null, this.addSolanaWalletConnector = async (e) => {
			let t = this.findSolanaWalletConnector(e.walletClientType);
			if (!t || "null" === t.connectorType) {
				if ("null" === t?.connectorType) {
					let e = this.walletConnectors.indexOf(t);
					this.walletConnectors.splice(e, 1);
				}
				this.addWalletConnector(e);
			}
		}, k$3.setEnabled(p ?? !1), k$3.info("ConnectorManager initializing", {
			walletChainType: d || void 0,
			walletListCount: r.length
		}), this.privyAppId = e, this.walletConnectCloudProjectId = t, this.rpcConfig = i, this.chains = n, this.defaultChain = s, this.walletConnectors = [], this.initialized = !1, this.store = a, this.walletList = r, this.shouldEnforceDefaultChainOnConnect = o, this.externalWalletConfig = l, this.privyAppName = c, this.walletChainType = d || "ethereum-only", this.setBaseAccountSdk = h, this.storedConnections = Z$3();
	}
};
var Vt = create((() => ({ identityToken: null })));
function $t() {
	let { identityToken: e } = Vt();
	return { identityToken: e };
}
var Ht = [
	a$3,
	s$2,
	sa$1
];
var Qt = class {
	async get(e, t) {
		try {
			return await this.baseFetch(e, t);
		} catch (e) {
			throw o(e);
		}
	}
	async post(e, t, i) {
		try {
			return await this.baseFetch(e, {
				method: "POST",
				...t ? { body: t } : {},
				...i
			});
		} catch (e) {
			throw o(e);
		}
	}
	async delete(e, t) {
		try {
			return await this.baseFetch(e, {
				method: "DELETE",
				...t
			});
		} catch (e) {
			throw o(e);
		}
	}
	constructor({ appId: e, appClientId: t, client: i, defaults: n }) {
		this.appId = e, this.appClientId = t, this.clientAnalyticsId = i.clientAnalyticsId, this.sdkVersion = p$4, this.client = i, this.defaults = n, this.fallbackApiUrl = i.fallbackApiUrl, this.baseFetch = ofetch.create({
			baseURL: this.defaults.baseURL,
			timeout: this.defaults.timeout,
			retry: 3,
			retryDelay: 500,
			retryStatusCodes: [
				408,
				409,
				425,
				500,
				502,
				503,
				504
			],
			credentials: "include",
			onRequest: async ({ request: e, options: t }) => {
				let i = new Headers(t.headers);
				i.set("privy-app-id", this.appId), this.appClientId && i.set("privy-client-id", this.appClientId), i.set("privy-ca-id", this.clientAnalyticsId || ""), i.set("privy-client", `react-auth:${this.sdkVersion}`);
				let n = Ht.includes(e.toString());
				if (!i.has("authorization")) {
					let e = await this.client.getAccessToken({ disableAutoRefresh: n });
					null !== e && i.set("authorization", `Bearer ${e}`);
				}
				t.headers = i, t.retryDelay && "number" == typeof t.retryDelay && (t.retryDelay = 3 * t.retryDelay);
			},
			onRequestError: ({ error: e }) => {
				if (e instanceof DOMException && "AbortError" === e.name) throw new a$2();
			}
		});
	}
};
var Gt = (e) => ({
	rpId: e.rp_id,
	challenge: e.challenge,
	allowCredentials: e.allow_credentials?.map(((e) => ({
		id: e.id,
		type: e.type,
		transports: e.transports
	}))) || [],
	timeout: e.timeout,
	extensions: {
		appid: e.extensions?.app_id,
		credProps: e.extensions?.cred_props,
		hmacCreateSecret: e.extensions?.hmac_create_secret
	},
	userVerification: e.user_verification
}), Jt = Symbol("cross-tab-user-sync-plugin");
var Yt = class {
	async authenticate() {
		if (!this.api) throw new r("Auth flow has no API instance");
		try {
			return await this.api.post(ia$1, { token: this.meta.token });
		} catch (e) {
			throw o(e);
		}
	}
	async link() {
		if (!this.api) throw new r("Auth flow has no API instance");
		try {
			return await this.api.post(ta$2, { token: this.meta.token });
		} catch (e) {
			throw o(e);
		}
	}
	constructor(e) {
		this.meta = { token: e };
	}
};
function Zt(e) {
	return e ? { "privy-ui": "t" } : void 0;
}
var Kt = class {
	async authenticate() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.email || !this.meta.emailCode) throw new r("Email and email code must be set prior to calling authenticate.");
		try {
			return await this.api.post(b$6, {
				email: this.meta.email,
				code: this.meta.emailCode,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw o(e);
		}
	}
	async link() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.email || !this.meta.emailCode) throw new r("Email and email code must be set prior to calling authenticate.");
		try {
			return await this.api.post(j$5, {
				email: this.meta.email,
				code: this.meta.emailCode
			});
		} catch (e) {
			throw o(e);
		}
	}
	async sendCodeEmail({ email: e, captchaToken: t, withPrivyUi: i }) {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (e && (this.meta.email = e), t && (this.meta.captchaToken = t), !this.meta.email) throw new r("Email must be set when initialzing authentication.");
		let n = Zt(i);
		try {
			return await this.api.post(y$5, {
				email: this.meta.email,
				token: this.meta.captchaToken
			}, { headers: { ...n } });
		} catch (e) {
			throw o(e);
		}
	}
	constructor({ email: e, captchaToken: t, disableSignup: i }) {
		this.meta = {
			email: e,
			captchaToken: t,
			disableSignup: i ?? !1
		};
	}
};
var Xt = class extends Kt {
	async link() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.email || !this.meta.emailCode || !this.meta.oldAddress) throw new r("Email, email code, and an old email address must be set prior to calling update.");
		try {
			return await this.api.post(q$4, {
				oldAddress: this.meta.oldAddress,
				newAddress: this.meta.email,
				code: this.meta.emailCode
			});
		} catch (e) {
			throw o(e);
		}
	}
	constructor(e, t, i) {
		super({
			email: t,
			captchaToken: i
		}), this.meta = {
			email: t,
			captchaToken: i,
			oldAddress: e,
			disableSignup: !1
		};
	}
};
var ei = class {
	getOrCreateGuestCredential(e) {
		let i = E$3(e);
		if (z$7()) {
			if (B$4.get(i)) return B$4.get(i);
			{
				let e = encode(L$4(32));
				return B$4.put(i, e), e;
			}
		}
		return encode(L$4(32));
	}
	async authenticate() {
		if (!this.api) throw new r("Auth flow has no API instance");
		try {
			return await this.api.post(ea$2, { guest_credential: this.meta.guestCredential });
		} catch (e) {
			throw o(e);
		}
	}
	async link() {
		throw Error("Linking is not supported for the guest flow");
	}
	constructor(e) {
		this.meta = { guestCredential: this.getOrCreateGuestCredential(e) };
	}
};
function ti() {
	return "undefined" != typeof window && "chrome-extension:" === window.location.protocol && "chrome" in window;
}
function ii() {
	if (!ti()) return;
	return window.chrome?.runtime?.id;
}
function ni() {
	if (!ti()) return !1;
	return "function" == typeof window.chrome?.identity?.launchWebAuthFlow;
}
function si() {
	if (!ti()) return;
	return window.chrome?.runtime?.lastError?.message;
}
async function ai(e) {
	return new Promise(((t, i) => {
		ni() ? window.chrome.identity.launchWebAuthFlow({
			url: e,
			interactive: !0
		}, (async (e) => {
			try {
				let i = si();
				if (i || !e) {
					let e = `WebAuthFlow failed: ${i || "Response URI missing"}`;
					throw Error(e);
				}
				let n = new URL(e), s = ii();
				if (!s) throw Error("Invalid extension context");
				if ("chrome-extension:" === n.protocol) {
					if (n.hostname !== s) throw Error("Invalid responseUri origin");
				} else {
					if ("https:" !== n.protocol) throw Error("Invalid responseUri protocol");
					{
						let e = n.hostname.split(".");
						if (3 !== e.length || "chromiumapp" !== e[1] || "org" !== e[2] || e[0] !== s) throw Error("Invalid responseUri origin");
					}
				}
				let a = n.searchParams.get("privy_oauth_state"), r = n.searchParams.get("privy_oauth_code");
				if (!a || !r) throw Error("Invalid responseUri - missing required parameters");
				t({
					privyOAuthState: a,
					privyOAuthCode: r
				});
			} catch (e) {
				i(e);
			}
		})) : i(Error("Chrome identity API not available"));
	}));
}
var ri = class {
	addCaptchaToken(e) {
		this.meta.captchaToken = e;
	}
	isActive() {
		return !!(this.meta.authorizationCode && this.meta.stateCode && this.meta.provider);
	}
	async authenticate() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.authorizationCode || !this.meta.stateCode) throw new r("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling authenticate.");
		if ("undefined" === this.meta.authorizationCode) throw new r("User denied confirmation during OAuth flow");
		let e = g$2();
		try {
			let t = await this.api.post(H$2, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: e,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
			return B$4.del(D$2), B$4.del(x$3), B$4.del(B$3), t;
		} catch (e) {
			let t = o(e);
			if (t.privyErrorCode) throw new r(t.message || "Invalid code during OAuth flow.", void 0, t.privyErrorCode);
			if ("User denied confirmation during OAuth flow" === t.message) throw new r("Invalid code during oauth flow.", void 0, i$3.OAUTH_USER_DENIED);
			throw new r("Invalid code during OAuth flow.", void 0, i$3.UNKNOWN_AUTH_ERROR);
		}
	}
	async link() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.authorizationCode || !this.meta.stateCode) throw new r("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling link.");
		if ("undefined" === this.meta.authorizationCode) throw new r("User denied confirmation during OAuth flow");
		let e = B$4.get(D$2);
		if (!e) throw new r("Authentication error.");
		try {
			let t = await this.api.post(I$4, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: e
			});
			return B$4.del(D$2), t;
		} catch (e) {
			throw o(e);
		}
	}
	async getAuthorizationUrl() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.provider) throw new r("Provider must be set when initializing OAuth authentication.");
		let e = v$6();
		B$4.put(D$2, e);
		let t = k$4();
		B$4.put(A$4, t);
		let i = await y$6(e);
		this.meta.withPrivyUi || B$4.put("privy:headless_oauth", !0), this.meta.disableSignup ? B$4.put(B$3, !0) : B$4.del(B$3);
		let n = Zt(this.meta.withPrivyUi), s = window.location.href, a = function() {
			let e = ii();
			if (e) return `https://${e}.chromiumapp.org`;
		}();
		a && (s = a);
		try {
			return await this.api.post(G$5, {
				provider: this.meta.provider,
				redirect_to: this.meta.customOAuthRedirectUrl || s,
				token: this.meta.captchaToken,
				code_challenge: i,
				state_code: t
			}, { headers: { ...n } });
		} catch (e) {
			throw o(e);
		}
	}
	constructor(e) {
		this.meta = e;
	}
};
var oi = class {
	execute(e) {
		return null === this.promise && (this.promise = (async () => {
			try {
				return await this.fn(e);
			} finally {
				this.promise = null;
			}
		})()), this.promise;
	}
	constructor(e) {
		this.promise = null, this.fn = e;
	}
};
var li = ({ address: e, chainId: t, nonce: i }) => `${window.location.host} wants you to sign in with your Ethereum account:\n${e}\n\nBy signing, you are proving you own this wallet and logging in. This does not initiate a transaction or cost any fees.\n\nURI: ${window.location.origin}\nVersion: 1\nChain ID: ${t}\nNonce: ${i}\nIssued At: ${(/* @__PURE__ */ new Date()).toISOString()}\nResources:\n- https://privy.io`;
var ci = class {
	get meta() {
		return {
			connectorType: this.wallet?.connectorType,
			walletClientType: this.wallet?.walletClientType,
			chainId: this.wallet?.chainId,
			address: this.wallet?.address,
			disableSignup: this._meta.disableSignup
		};
	}
	async authenticate() {
		if (!this.client) throw new r("SiweFlow has no client instance");
		try {
			if (this.preparedMessage && this.signature) return await this.client.authenticateWithSiweInternal({
				message: this.preparedMessage,
				signature: this.signature,
				chainId: this.wallet?.chainId,
				walletClientType: this.walletClientType ?? this.wallet?.walletClientType,
				connectorType: this.connectorType ?? this.wallet?.connectorType,
				mode: this._meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
			if (!this.wallet) throw new r("SiweFlow has no wallet instance");
			let { message: e, signature: t } = await this.sign();
			return await this.client.authenticateWithSiweInternal({
				message: e,
				signature: t,
				chainId: this.wallet.chainId,
				walletClientType: this.wallet.walletClientType,
				connectorType: this.wallet.connectorType,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw o(e);
		}
	}
	async link() {
		if (!this.client) throw new r("SiweFlow has no client instance");
		try {
			if (!this.wallet) throw new r("SiweFlow has no wallet instance");
			let { message: e, signature: t } = await this.sign();
			return await this.client.linkWithSiweInternal({
				message: e,
				signature: t,
				chainId: this.wallet.chainId,
				walletClientType: this.wallet.walletClientType,
				connectorType: this.wallet.connectorType
			});
		} catch (e) {
			throw o(e);
		}
	}
	async sign() {
		if (!this.client) throw new r("SiweFlow has no client instance");
		if (await this.buildMessage(), !this.preparedMessage) throw new r("Could not prepare SIWE message");
		if (!this.wallet) throw new r("SiweFlow has no wallet instance");
		let e = await this.wallet.sign(this.preparedMessage);
		return {
			message: this.preparedMessage,
			signature: e
		};
	}
	async _getNonceOnce() {
		if (!this.client) throw new r("SiweFlow has no client instance");
		if (!this.wallet) throw new r("UI SiweFlow has no wallet instance");
		return await this.client.generateSiweNonce({
			address: this.wallet.address,
			captchaToken: this.captchaToken
		});
	}
	async buildMessage() {
		if (!this.client) throw new r("SiweFlow has no client instance");
		if (!this.wallet) throw new r("SiweFlow has no wallet instance");
		let e = this.wallet.address, t = this.wallet.chainId.replace("eip155:", "");
		return this.nonce || (this.nonce = await this.getNonceOnce.execute()), this.preparedMessage = li({
			address: e,
			chainId: t,
			nonce: this.nonce
		}), this.preparedMessage;
	}
	constructor(e, t, i, n = !1, s) {
		this._meta = { disableSignup: !1 }, this.getNonceOnce = new oi(this._getNonceOnce.bind(this)), this.wallet = t, this.captchaToken = i, this.client = e, this._meta.disableSignup = n, this.preparedMessage = s?.message, this.signature = s?.signature, this.walletClientType = s?.walletClientType, this.connectorType = s?.connectorType;
	}
};
var hi = class {
	async authenticate() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.phoneNumber || !this.meta.smsCode) throw new r("phone number and sms code must be set prior to calling authenticate.");
		try {
			return await this.api.post(D$5, {
				phoneNumber: this.meta.phoneNumber,
				code: this.meta.smsCode,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw o(e);
		}
	}
	async link() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.phoneNumber || !this.meta.smsCode) throw new r("phone number and sms code must be set prior to calling authenticate.");
		try {
			return await this.api.post(B$6, {
				phoneNumber: this.meta.phoneNumber,
				code: this.meta.smsCode
			});
		} catch (e) {
			throw o(e);
		}
	}
	async sendSmsCode({ phoneNumber: e, captchaToken: t, withPrivyUi: i }) {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (e && (this.meta.phoneNumber = e), t && (this.meta.captchaToken = t), !this.meta.phoneNumber) throw new r("phone nNumber must be set when initialzing authentication.");
		let n = Zt(i);
		try {
			return await this.api.post(A$6, {
				phoneNumber: this.meta.phoneNumber,
				token: this.meta.captchaToken
			}, { headers: { ...n } });
		} catch (e) {
			throw o(e);
		}
	}
	constructor({ phoneNumber: e, captchaToken: t, disableSignup: i }) {
		this.meta = {
			phoneNumber: e,
			captchaToken: t,
			disableSignup: i ?? !1
		};
	}
};
var di = class extends hi {
	async link() {
		if (!this.api) throw new r("Auth flow has no API instance");
		if (!this.meta.phoneNumber || !this.meta.smsCode || !this.meta.oldPhoneNumber) throw new r("Phone number, sms code, and an old phone number must be set prior to calling update.");
		try {
			return await this.api.post(E$5, {
				old_phone_number: this.meta.oldPhoneNumber,
				new_phone_number: this.meta.phoneNumber,
				code: this.meta.smsCode
			});
		} catch (e) {
			throw o(e);
		}
	}
	constructor(e, t, i) {
		super({
			phoneNumber: t,
			captchaToken: i
		}), this.meta = {
			phoneNumber: t,
			captchaToken: i,
			oldPhoneNumber: e,
			disableSignup: !1
		};
	}
};
function pi() {
	return !(import_lib.isSafari && window.location.origin.startsWith("http://localhost"));
}
var ui, wi = ((ui = {}).PRIVY = "privy_access_token", ui.CUSTOMER = "customer_access_token", ui);
var yi = class {
	get token() {
		return this.privyAccessToken || this.customerAccessToken;
	}
	getToken(e) {
		return "privy_access_token" === e ? this.privyAccessToken : this.customerAccessToken;
	}
	get customerAccessToken() {
		return this._getToken(_$3);
	}
	get privyAccessToken() {
		return this._getToken(w$3);
	}
	_getToken(e) {
		try {
			let t = B$4.get(e);
			return "string" == typeof t ? kt.throwIfNotWellFormedJwt(t) : null;
		} catch (e) {
			return console.error(e), this.destroyLocalState(), null;
		}
	}
	get refreshToken() {
		try {
			let e = B$4.get(m$3);
			return "string" == typeof e ? e : null;
		} catch (e) {
			return console.error(e), this.destroyLocalState(), null;
		}
	}
	getProviderAccessToken(e) {
		try {
			let t = B$4.get(M$5(e));
			if ("string" != typeof t) return null;
			{
				let i = new kt(t);
				return i.isExpired() ? (B$4.del(M$5(e)), null) : i.value;
			}
		} catch (e) {
			return console.error(e), null;
		}
	}
	get mightHaveServerCookies() {
		try {
			let e = api.get(F$2);
			return void 0 !== e && e.length > 0;
		} catch (e) {
			console.error(e);
		}
		return !1;
	}
	hasRefreshCredentials(e = "privy_access_token") {
		let t = "string" == typeof this.getToken(e), i = "string" == typeof this.refreshToken && this.refreshToken !== "deprecated";
		return this.mightHaveServerCookies || t && i;
	}
	hasActiveAccessToken(e) {
		let t = kt.parse(this.getToken(e));
		return null !== t && !t.isExpired(30);
	}
	authenticate(e) {
		return this.authenticateOnce.execute(e);
	}
	link(e) {
		return this.linkOnce.execute(e);
	}
	refresh() {
		return this.refreshOnce.execute();
	}
	destroy() {
		return this.destroyOnce.execute();
	}
	storeProviderAccessToken(e, t) {
		"string" == typeof t ? B$4.put(M$5(e), t) : B$4.del(M$5(e));
	}
	updateIdentityToken(e) {
		"string" == typeof e ? this.storeIdentityToken(e) : this.clearIdentityToken();
	}
	async _authenticate(e) {
		try {
			let t = await e.authenticate(), { user: n, is_new_user: s, oauth_tokens: a } = t;
			this.handleTokenResponse(t);
			let r = a ? {
				provider: a.provider,
				accessToken: a.access_token,
				accessTokenExpiresInSeconds: a.access_token_expires_in_seconds,
				refreshToken: a.refresh_token,
				refreshTokenExpiresInSeconds: a.refresh_token_expires_in_seconds,
				scopes: a.scopes
			} : void 0;
			return this._trackAuthenticateEvents(e, s), {
				user: b$5(n),
				isNewUser: s,
				oAuthTokens: r
			};
		} catch (e) {
			throw console.warn("Error authenticating session"), E$4(e);
		}
	}
	_trackAuthenticateEvents(e, t) {
		let i = function(e) {
			return e instanceof Kt ? "email" : e instanceof hi ? "sms" : e instanceof ci ? "siwe" : e instanceof ei ? "guest" : e instanceof Yt ? "custom_auth" : e instanceof ri ? e.meta.provider : null;
		}(e);
		i && this.client && this.client.createAnalyticsEvent({
			eventName: "sdk_authenticate",
			payload: {
				method: i,
				isNewUser: t
			}
		}), "siwe" === i && this.client && this.client.createAnalyticsEvent({
			eventName: "sdk_authenticate_siwe",
			payload: {
				connectorType: e.meta.connectorType,
				walletClientType: e.meta.walletClientType
			}
		});
	}
	async _link(e) {
		try {
			let t = await e.link(), n = t.oauth_tokens, s = n ? {
				provider: n.provider,
				accessToken: n.access_token,
				accessTokenExpiresInSeconds: n.access_token_expires_in_seconds,
				refreshToken: n.refresh_token,
				refreshTokenExpiresInSeconds: n.refresh_token_expires_in_seconds,
				scopes: n.scopes
			} : void 0;
			return {
				user: b$5(t),
				oAuthTokens: s
			};
		} catch (e) {
			throw console.warn("Error linking account"), E$4(e);
		}
	}
	async _refresh() {
		if (!this.api) throw new r("Session has no API instance");
		if (!this.client) throw new r("Session has no PrivyClient instance");
		await this.client.getAccessToken({ disableAutoRefresh: !0 });
		let e = this.token, t = this.refreshToken;
		if (this.client.useServerCookies && !this.mightHaveServerCookies && this.token && window.location.origin === this.client.apiUrl) return this.destroyLocalState(), null;
		try {
			let n;
			if (!(e && t || this.mightHaveServerCookies)) return null;
			{
				let i = {};
				e && (i.authorization = `Bearer ${e}`), n = await this.api.post(a$3, t ? { refresh_token: t } : {}, { headers: i });
			}
			return this.handleTokenResponse(n), b$5(n.user);
		} catch (e) {
			if (e instanceof s$1 && e.privyErrorCode === i$3.MISSING_OR_INVALID_TOKEN) return console.warn("Unable to refresh tokens - token is missing or no longer valid"), this.destroyLocalState(), null;
			throw E$4(e);
		}
	}
	handleTokenResponse(e) {
		e.session_update_action && "set" !== e.session_update_action ? "clear" === e.session_update_action ? this.destroyLocalState() : "ignore" === e.session_update_action && (e.token && (this.storeCustomerAccessToken(e.token), this.storePrivyAccessToken(e.privy_access_token)), e.identity_token && this.storeIdentityToken(e.identity_token)) : this._storeAllTokens(e);
	}
	_storeAllTokens(e) {
		this.storeRefreshToken(e.refresh_token), this.storeCustomerAccessToken(e.token), this.storePrivyAccessToken(e.privy_access_token), e.identity_token && this.storeIdentityToken(e.identity_token);
	}
	async _destroy() {
		try {
			await this.api?.post(s$2, { refresh_token: this.refreshToken });
		} catch (e) {
			console.warn("Error destroying session");
		}
		this.destroyLocalState();
	}
	destroyLocalState() {
		this.storeRefreshToken(null), this.storeCustomerAccessToken(null), this.storePrivyAccessToken(null), this.clearIdentityToken();
	}
	storeCustomerAccessToken(e) {
		if ("string" == typeof e) {
			let t = B$4.get(_$3);
			if (B$4.put("privy:token", e), !this.client?.useServerCookies) {
				let t = kt.parse(e)?.expiration;
				api.set(b$4, e, {
					sameSite: "Strict",
					secure: pi(),
					expires: t ? /* @__PURE__ */ new Date(1e3 * t) : void 0
				});
			}
			t !== e && this.client?.onStoreCustomerAccessToken?.(e);
		} else B$4.del(_$3), api.remove(b$4), this.client?.onDeleteCustomerAccessToken?.();
	}
	storeRefreshToken(e) {
		"string" == typeof e ? (B$4.put(m$3, e), this.client?.useServerCookies || api.set("privy-session", "t", {
			sameSite: "Strict",
			secure: pi(),
			expires: 30
		})) : (B$4.del(m$3), api.remove(v$5), api.remove(F$2));
	}
	storePrivyAccessToken(e) {
		"string" == typeof e ? B$4.put(w$3, e) : B$4.del(w$3);
	}
	storeIdentityToken(e) {
		if (Vt.setState({ identityToken: e }), this.client?.useServerCookies) return;
		B$4.put(k$2, e);
		let t = kt.parse(e)?.expiration;
		api.set(y$3, e, {
			sameSite: "Strict",
			secure: pi(),
			expires: t ? /* @__PURE__ */ new Date(1e3 * t) : void 0
		});
	}
	clearIdentityToken() {
		B$4.del(k$2), Vt.setState({ identityToken: null }), api.remove(y$3);
	}
	constructor() {
		this.authenticateOnce = new oi((async (e) => this._authenticate(e))), this.linkOnce = new oi((async (e) => this._link(e))), this.refreshOnce = new oi(this._refresh.bind(this)), this.destroyOnce = new oi(this._destroy.bind(this));
	}
};
var mi, gi;
var fi = 0, Ci = "__private_" + fi++ + "__getOrGenerateClientAnalyticsId";
var vi = class {
	getAppId() {
		return this.appId;
	}
	initializeConnectorManager({ walletConnectCloudProjectId: e, rpcConfig: t, chains: i, defaultChain: n, store: s, walletList: a, shouldEnforceDefaultChainOnConnect: r, externalWalletConfig: o, appName: l, walletChainType: c, setBaseAccountSdk: h, connectorsDebugLogs: d }) {
		this.connectors || (this.connectors = new Bt(this.appId, e, t, i, n, s, a, r, o, l, h, c, d));
	}
	generateApi() {
		let e = new Qt({
			appId: this.appId,
			appClientId: this.appClientId,
			client: this,
			defaults: {
				baseURL: this.apiUrl,
				timeout: this.timeout
			}
		});
		return this.session.api = e, e;
	}
	updateApiUrl(e) {
		this.apiUrl = e || this.fallbackApiUrl, this.api = this.generateApi(), e && (this.useServerCookies = !0);
	}
	authenticate() {
		if (!this.authFlow) throw new r("No auth flow in progress.");
		return this.session.authenticate(this.authFlow);
	}
	async link() {
		if (!this.authFlow) throw new r("No auth flow in progress.");
		let { oAuthTokens: e } = await this.session.link(this.authFlow);
		return {
			user: await this.getAuthenticatedUser(),
			oAuthTokens: e
		};
	}
	storeProviderAccessToken(e, t) {
		this.session.storeProviderAccessToken(e, t);
	}
	getProviderAccessToken(e) {
		return this.session.getProviderAccessToken(e);
	}
	async logout() {
		await this.session.destroy(), this.authFlow = void 0;
	}
	clearProviderAcccessTokens(e) {
		e.linkedAccounts.filter(((e) => "cross_app" === e.type)).forEach(((e) => {
			this.storeProviderAccessToken(e.providerApp.id, null);
		}));
	}
	startAuthFlow(e) {
		return e.api = this.api, this.authFlow = e, this.authFlow;
	}
	async initMfaSmsVerification() {
		try {
			await this.api.post(Z$4, { action: "verify" });
		} catch (e) {
			throw o(e);
		}
	}
	async initMfaPasskeyVerification() {
		try {
			return Gt((await this.api.post($$5, {})).options);
		} catch (e) {
			throw o(e);
		}
	}
	async getCrossAppProviderDetails(e) {
		try {
			return this._cachedProviderAppDetails[e] || (this._cachedProviderAppDetails[e] = await this.api.get(`/api/v1/apps/${e}/cross-app/details`)), this._cachedProviderAppDetails[e];
		} catch (e) {
			console.error("Error fetching cross app provider details", e);
		}
	}
	async acceptTerms() {
		try {
			return b$5(await this.api.post(aa$1, {}));
		} catch (e) {
			throw E$4(e);
		}
	}
	async unlinkEmail(e) {
		try {
			let t = await this.api.post(x$5, { address: e });
			return await this.getAuthenticatedUser() ?? b$5(t);
		} catch (e) {
			throw E$4(e);
		}
	}
	async unlinkPhone(e) {
		try {
			let t = await this.api.post(C$7, { phoneNumber: e });
			return await this.getAuthenticatedUser() ?? b$5(t);
		} catch (e) {
			throw E$4(e);
		}
	}
	async unlinkEthereumWallet(e) {
		try {
			let t = await this.api.post(n$3, { address: e });
			return await this.getAuthenticatedUser() ?? b$5(t);
		} catch (e) {
			throw E$4(e);
		}
	}
	async unlinkSolanaWallet(e) {
		try {
			let t = await this.api.post(l$3, { address: e });
			return await this.getAuthenticatedUser() ?? b$5(t);
		} catch (e) {
			throw E$4(e);
		}
	}
	async unlinkOAuth(e, t) {
		try {
			let n = await this.api.post(J$5, {
				provider: e,
				subject: t
			});
			return await this.getAuthenticatedUser() ?? b$5(n);
		} catch (e) {
			throw E$4(e);
		}
	}
	async unlinkFarcaster(e) {
		try {
			let t = await this.api.post(_$5, { fid: e });
			return await this.getAuthenticatedUser() ?? b$5(t);
		} catch (e) {
			throw E$4(e);
		}
	}
	async unlinkTelegram(e) {
		try {
			let t = await this.api.post(W$6, { telegram_user_id: e });
			return await this.getAuthenticatedUser() ?? b$5(t);
		} catch (e) {
			throw E$4(e);
		}
	}
	async revokeDelegatedWallet() {
		try {
			await this.api.post(ra$1, {});
		} catch (e) {
			throw E$4(e);
		}
	}
	async createAnalyticsEvent({ eventName: e, payload: t, timestamp: i, options: n }) {
		if ("undefined" != typeof window) try {
			this.clientAnalyticsId || console.warn("No client analytics id set, refusing to send analytics event"), await this.api.post(sa$1, {
				event_name: e,
				client_id: this.clientAnalyticsId,
				payload: {
					...t || {},
					clientTimestamp: i ? i.toISOString() : (/* @__PURE__ */ new Date()).toISOString()
				}
			}, {
				retry: -1,
				keepalive: n?.keepAlive ?? !1
			});
		} catch (e) {
			console.log("Unable to submit event. This is not an issue.");
		}
	}
	async signMoonpayOnRampUrl(e) {
		try {
			return this.api.post(pa$1, e);
		} catch (e) {
			throw E$4(e);
		}
	}
	async initCoinbaseOnRamp(e) {
		try {
			return this.api.post(na$1, e);
		} catch (e) {
			throw E$4(e);
		}
	}
	async getCoinbaseOnRampStatus({ partnerUserId: e }) {
		try {
			return this.api.get(`${va$1}?partnerUserId=${e}`);
		} catch (e) {
			throw E$4(e);
		}
	}
	async getAuthenticatedUser() {
		return this.session.hasRefreshCredentials() ? this.session.refresh() : null;
	}
	async getAccessToken(e) {
		return await this.getPrivyAccessToken(e) || await this.getCustomerAccessToken(e);
	}
	async getCustomerAccessToken(e) {
		return await this._getToken(wi.CUSTOMER, e);
	}
	async getPrivyAccessToken(e) {
		return await this._getToken(wi.PRIVY, e);
	}
	async _getToken(e, t) {
		if (!this.session.getToken(e)) return null;
		if (this.session.hasActiveAccessToken(e)) return this.session.hasRefreshCredentials(e) ? _t.parse(this.session.getToken(e))?.appId !== this.appId ? (await this.logout(), null) : this.session.getToken(e) : (this.session.destroyLocalState(), null);
		if (t?.disableAutoRefresh || !this.session.hasRefreshCredentials(e)) return null;
		{
			let t = n$4(Jt);
			if (t) {
				let i = async () => (await this.session.refresh(), this.session.getToken(e));
				return await t.withRefreshLock({
					onLeader: i,
					onFollowerReleased: async () => this.session.hasActiveAccessToken(e) ? this.session.getToken(e) : i()
				});
			}
			return await this.session.refresh(), this.session.getToken(e);
		}
	}
	async getUsdTokenPrice(e) {
		try {
			return (await this.api.get(`/api/v1/token_price?chainId=${e.id}&tokenSymbol=${e.nativeCurrency.symbol}`)).usd;
		} catch (t) {
			console.error(`Unable to fetch token price for chain with id ${e.id}`);
			return;
		}
	}
	async getUsdPriceForSol() {
		try {
			return (await this.api.get("/api/v1/token_price?chainId=0&tokenSymbol=SOL")).usd;
		} catch (e) {
			console.error("Unable to fetch token price for SOL");
			return;
		}
	}
	async getSplTokenMetadata({ mintAddress: e, cluster: t }) {
		try {
			return await this.api.get(`/api/v1/spl_token_info?mint_address=${e}&cluster=${t}`);
		} catch (i) {
			console.error(`Unable to fetch token metadata for ${t}:${e}`);
			return;
		}
	}
	async requestFarcasterSignerStatus(e) {
		try {
			return await this.api.post("/api/v1/farcaster/signer/status", { ed25519_public_key: e });
		} catch (e) {
			throw console.error("Unable to fetch Farcaster signer status"), e;
		}
	}
	async generateSiweNonce({ address: e, captchaToken: t }) {
		try {
			return (await this.api.post(i$5, {
				address: e,
				token: t
			})).nonce;
		} catch (e) {
			throw E$4(e);
		}
	}
	async authenticateWithSiweInternal({ message: e, signature: t, chainId: i, walletClientType: n, connectorType: s, mode: a }) {
		return await this.api.post(t$1, {
			message: e,
			signature: t,
			chainId: i,
			walletClientType: n,
			connectorType: s,
			mode: a
		});
	}
	async linkWithSiweInternal({ message: e, signature: t, chainId: i, walletClientType: n, connectorType: s }) {
		return await this.api.post(e$1, {
			message: e,
			signature: t,
			chainId: i,
			walletClientType: n,
			connectorType: s
		});
	}
	async linkSmartWallet({ message: e, signature: t, smartWalletType: n, smartWalletVersion: s }) {
		try {
			return b$5(await this.api.post(p$5, {
				message: e,
				signature: t,
				smart_wallet_type: n,
				smart_wallet_version: s
			}));
		} catch (e) {
			throw E$4(e);
		}
	}
	async linkWithSiwe({ message: e, signature: t, chainId: n, walletClientType: s, connectorType: a }) {
		try {
			return b$5(await this.linkWithSiweInternal({
				message: e,
				signature: t,
				chainId: n,
				walletClientType: s,
				connectorType: a
			}));
		} catch (e) {
			throw E$4(e);
		}
	}
	async generateSiwsNonce({ address: e, captchaToken: t }) {
		try {
			return (await this.api.post(r$2, {
				address: e,
				token: t
			})).nonce;
		} catch (e) {
			throw E$4(e);
		}
	}
	async authenticateWithSiwsInternal({ message: e, signature: t, walletClientType: i, connectorType: n, mode: s, messageType: a = "plain" }) {
		return await this.api.post(o$2, {
			message: e,
			signature: t,
			walletClientType: i,
			connectorType: n,
			mode: s,
			message_type: a
		});
	}
	async authenticateWithSiws({ message: e, signature: t, walletClientType: n, connectorType: s, mode: a, messageType: r = "plain" }) {
		let o = await this.authenticateWithSiwsInternal({
			message: e,
			signature: t,
			walletClientType: n,
			connectorType: s,
			mode: a,
			messageType: r
		});
		this.session.handleTokenResponse(o);
		let l = b$5(o.user);
		if (!l) throw Error("Authentication failed - no user returned");
		return {
			user: l,
			isNewUser: o.is_new_user || !1
		};
	}
	async sendAccountTransferRequest({ nonce: e, account: t, accountType: n, externalWalletMetadata: s, telegramAuthResult: a, telegramWebAppData: r, farcasterEmbeddedAddress: o, oAuthUserInfo: l }) {
		try {
			let c, h;
			switch (n) {
				case "email":
					c = z$8, h = {
						nonce: e,
						email: t
					};
					break;
				case "sms":
					c = F$4, h = {
						nonce: e,
						phoneNumber: t
					};
					break;
				case "siwe":
					if (c = "/api/v1/siwe/transfer", !s) throw Error("Wallet parameters must be defined");
					h = {
						nonce: e,
						address: t,
						...s
					};
					break;
				case "farcaster":
					c = f$8, h = {
						nonce: e,
						farcaster_id: t,
						farcaster_embedded_address: o
					};
					break;
				case "telegram":
					c = X$4, h = {
						nonce: e,
						telegram_auth_result: a,
						telegram_web_app_data: r
					};
					break;
				case "siws":
					c = c$4, h = {
						nonce: e,
						address: t,
						...s
					};
					break;
				case "custom":
				case "guest":
				case "passkey": throw Error("Invalid transfer account type");
				default: c = K$4, h = {
					nonce: e,
					userInfo: l
				};
			}
			let d = await this.api.post(c, h);
			return await this.getAuthenticatedUser() ?? b$5(d);
		} catch (e) {
			throw E$4(e);
		}
	}
	async linkWithSiwsInternal({ message: e, signature: t, walletClientType: i, connectorType: n, messageType: s = "plain" }) {
		return await this.api.post(u$3, {
			message: e,
			signature: t,
			walletClientType: i,
			connectorType: n,
			message_type: s
		});
	}
	async linkWithSiws({ message: e, signature: t, walletClientType: n, connectorType: s, messageType: a = "plain" }) {
		try {
			return b$5(await this.linkWithSiwsInternal({
				message: e,
				signature: t,
				walletClientType: n,
				connectorType: s,
				messageType: a
			}));
		} catch (e) {
			throw E$4(e);
		}
	}
	async updateUserAndIdToken() {
		try {
			let e = await this.api.get(oa$1);
			return this.session.updateIdentityToken(e.identity_token), b$5(e.user);
		} catch (e) {
			throw E$4(e);
		}
	}
	async scanTransaction(e) {
		try {
			return await this.api.post(ua$1, e);
		} catch (e) {
			throw E$4(e);
		}
	}
	constructor({ apiUrl: e = d$3, appId: t, appClientId: i, timeout: n = u$1 }) {
		Object.defineProperty(this, Ci, { value: Ti }), this._cachedProviderAppDetails = {}, this.apiUrl = e, this.fallbackApiUrl = this.apiUrl, this.useServerCookies = e !== "https://auth.privy.io" && e.startsWith("https://privy."), this.timeout = n, this.appId = t, this.appClientId = i, this.clientAnalyticsId = function(e, t) {
			if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
			return e;
		}(this, Ci)[Ci](), mi || (mi = new yi()), this.session = mi, this.api = this.generateApi(), this.session.client = this;
	}
};
function Ti() {
	if ("undefined" == typeof window) return null;
	try {
		let e = B$4.get(C$5);
		if ("string" == typeof e && e.length > 0) return e;
	} catch (e) {}
	let e = crypto.randomUUID();
	try {
		return B$4.put(C$5, e), e;
	} catch (t) {
		return e;
	}
}
function Ai() {
	if (!gi) throw new r("No global PrivyClient instance found. Please ensure you have initialized the PrivyProvider.");
	return gi;
}
async function ki() {
	return await gi?.updateUserAndIdToken(), gi?.useServerCookies ? Vt.getState().identityToken : Promise.resolve(B$4.get("privy:id_token") || null);
}
function _i(e) {
	gi || (gi = new vi({
		appId: e.appId,
		appClientId: e.clientId,
		apiUrl: e.apiUrl
	}));
}
async function bi() {
	let e = Ai();
	return e ? e.getAccessToken() : Promise.resolve(B$4.get("privy:pat") || B$4.get("privy:token") || null);
}
async function Ii(e, t$2, i, n) {
	let s = t(e), { chain: a, authorizationList: r, ...o } = await (async () => n ? await n() : await t$2.prepareTransactionRequest({
		...s,
		account: {
			address: i,
			type: "json-rpc"
		}
	}))();
	return {
		...o,
		type: i$2[o.type],
		authorizationList: e.authorizationList
	};
}
var Si = async ({ wallet: e$2 }) => {
	let t = await e$2.getEthereumProvider();
	return toAccount({
		address: e$2.address,
		sign: async ({ hash: i }) => {
			if ("privy" !== e$2.walletClientType) throw new e({
				error: "Unprefixed signing is not supported by external wallets.",
				code: "unsupported_wallet_type"
			});
			return await t.request({
				method: "secp256k1_sign",
				params: [i]
			});
		},
		signMessage: async ({ message: i }) => {
			let n;
			if ("string" == typeof i) n = i;
			else {
				if ("string" != typeof i.raw) throw new e({
					error: "signMessage only supports string messages or {raw: Hex} format",
					code: "invalid_input"
				});
				n = i.raw;
			}
			return await t.request({
				method: "personal_sign",
				params: [n, e$2.address]
			});
		},
		signTypedData: async (i) => await t.request({
			method: "eth_signTypedData_v4",
			params: [e$2.address, i]
		}),
		signTransaction: async (e) => await t.request({
			method: "eth_signTransaction",
			params: [e]
		}),
		signAuthorization: async (i) => {
			if ("privy" !== e$2.walletClientType) throw new e({
				error: "EIP-7702 authorization signing is not supported by external wallets.",
				code: "unsupported_wallet_type"
			});
			let n = {
				chainId: i.chainId,
				address: i.contractAddress ?? i.address,
				nonce: i.nonce
			}, s = hashAuthorization(n), a = parseSignature(await t.request({
				method: "secp256k1_sign",
				params: [s]
			}));
			return {
				...n,
				...a
			};
		}
	});
};
//#endregion
export { ri as A, hi as C, ni as D, li as E, privateKeyToAccount as M, oi as O, ei as S, kt as T, ai as _, Gt as a, ci as b, Jt as c, Si as d, Ut as f, _i as g, Zt as h, Dt as i, vi as j, qt as k, Kt as l, Yt as m, Ai as n, Ii as o, Xt as p, Bt as r, It as s, $t as t, Pt as u, bi as v, ki as w, di as x, bt as y };

//# sourceMappingURL=toViemAccount-CybvjOUy-Dd5WAK-D.js.map