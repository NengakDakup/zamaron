import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, bn as l, dn as k$1, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g$1 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as e$1 } from "./esm-DOG1TTwl.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
import "./ExclamationTriangleIcon-b7VoIo-L.js";
import { t as j } from "./WalletInfoCard-CHPsZtT1-DfnrGrmN.js";
import { t as t$1 } from "./WarningBanner-D5LqDt95-jdVBKCci.js";
//#region node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletKeyExportScreen-CatuQZp1.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var y = ({ address: o, hideWalletAddress: i, accessToken: n, appConfigTheme: a, onClose: l, exportButtonProps: p, onBack: c }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	title: "Export wallet",
	subtitle: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		"Copy either your private key or seed phrase to export your wallet.",
		" ",
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("a", {
			href: "https://privy-io.notion.site/Transferring-your-account-9dab9e16c6034a7ab1ff7fa479b02828",
			target: "blank",
			rel: "noopener noreferrer",
			children: "Learn more"
		})
	] }),
	onClose: l,
	onBack: c,
	showBack: !!c,
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(f, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$1, {
			theme: a,
			children: "Never share your private key or seed phrase with anyone."
		}),
		!i && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(j, {
			title: "Your wallet",
			address: o,
			showCopyButton: !0
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
			style: { width: "100%" },
			children: n && p && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(v, {
				accessToken: n,
				dimensions: { height: "44px" },
				...p
			})
		})
	] })
});
var f = gt.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  text-align: left;
`;
function g({ chainType: e, imported: t, isUnifiedWallet: r }) {
	return !t && (r ? "ethereum" === e || "bitcoin-taproot" === e || "pearl" === e : "ethereum" === e);
}
function v(r) {
	let [a, l] = (0, import_react.useState)(r.dimensions.width), [d, s] = (0, import_react.useState)(!1), [p, c] = (0, import_react.useState)(void 0), m = (0, import_react.useRef)(null);
	(0, import_react.useEffect)((() => {
		if (m.current && void 0 === a) {
			let { width: e } = m.current.getBoundingClientRect();
			l(e);
		}
		let e = getComputedStyle(document.documentElement);
		c({
			background: e.getPropertyValue("--privy-color-background"),
			background2: e.getPropertyValue("--privy-color-background-2"),
			foreground3: e.getPropertyValue("--privy-color-foreground-3"),
			foregroundAccent: e.getPropertyValue("--privy-color-foreground-accent"),
			accent: e.getPropertyValue("--privy-color-accent"),
			accentDark: e.getPropertyValue("--privy-color-accent-dark"),
			success: e.getPropertyValue("--privy-color-success"),
			colorScheme: e.getPropertyValue("color-scheme")
		});
	}), []);
	let u = g({
		chainType: r.chainType,
		imported: r.imported,
		isUnifiedWallet: r.isUnifiedWallet
	});
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)("div", {
		ref: m,
		children: a && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(w, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("iframe", {
				style: {
					position: "absolute",
					zIndex: 1,
					opacity: d ? 1 : 0,
					transition: "opacity 50ms ease-in-out",
					pointerEvents: d ? "auto" : "none"
				},
				onLoad: () => setTimeout((() => s(!0)), 1500),
				width: a,
				height: r.dimensions.height,
				allow: "clipboard-write self *",
				src: x({
					origin: r.origin,
					appId: r.appId,
					appClientId: r.appClientId,
					walletId: r.walletId,
					entropyId: r.entropyId,
					entropyIdVerifier: r.entropyIdVerifier,
					hdWalletIndex: r.hdWalletIndex,
					chainType: r.chainType,
					accessToken: r.accessToken,
					clientAnalyticsId: r.clientAnalyticsId,
					width: a,
					palette: p,
					isUnifiedWallet: r.isUnifiedWallet,
					exportSeedPhrase: u
				})
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { children: "Loading..." }),
			u && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { children: "Loading..." })
		] })
	});
}
var I = { component: () => {
	let [t, r] = (0, import_react.useState)(null), { authenticated: n, user: a } = k$1(), { closePrivyModal: l$1, createAnalyticsEvent: d, clientAnalyticsId: s, client: h } = l(), f = le(), { data: g, onUserCloseViaDialogOrKeybindRef: v } = g$1(), { onFailure: I, onSuccess: x, origin: w, appId: k, appClientId: j, entropyId: b, entropyIdVerifier: W, walletId: C, hdWalletIndex: T, chainType: A, address: _, uiOptions: P, isUnifiedWallet: V, imported: S, showBackButton: B } = g.keyExport, U = (e) => {
		l$1({ shouldCallAuthOnSuccess: !1 }), I("string" == typeof e ? Error(e) : e);
	}, E = () => {
		l$1({ shouldCallAuthOnSuccess: !1 }), x(), d({
			eventName: "embedded_wallet_key_export_completed",
			payload: { walletAddress: _ }
		});
	};
	return (0, import_react.useEffect)((() => {
		if (!n) return U("User must be authenticated before exporting their wallet");
		h.getAccessToken().then(r).catch(U);
	}), [n, a]), v.current = E, /*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, {
		address: _,
		hideWalletAddress: P?.hideWalletAddress,
		accessToken: t,
		appConfigTheme: f.appearance.palette.colorScheme,
		onClose: E,
		isLoading: !t,
		onBack: B ? E : void 0,
		exportButtonProps: t ? {
			origin: w,
			appId: k,
			appClientId: j,
			clientAnalyticsId: s,
			entropyId: b,
			entropyIdVerifier: W,
			walletId: C,
			hdWalletIndex: T,
			isUnifiedWallet: V,
			imported: S,
			chainType: A
		} : void 0
	});
} };
function x({ origin: e, appId: t, appClientId: r, walletId: o, entropyId: i, entropyIdVerifier: n, hdWalletIndex: a, chainType: d, accessToken: s, clientAnalyticsId: p, width: c, palette: m, isUnifiedWallet: u, exportSeedPhrase: h }) {
	return e$1({
		origin: e,
		path: `/apps/${t}/embedded-wallets/export`,
		query: u ? {
			v: "1-unified",
			wallet_id: o,
			client_id: r,
			width: `${c}px`,
			caid: p,
			phrase_export: h,
			...m
		} : {
			v: "1",
			entropy_id: i,
			entropy_id_verifier: n,
			hd_wallet_index: a,
			chain_type: d,
			client_id: r,
			width: `${c}px`,
			caid: p,
			phrase_export: h,
			...m
		},
		hash: { token: s }
	});
}
var w = gt.div`
  overflow: visible;
  position: relative;
  overflow: none;
  height: 44px;
  display: flex;
  gap: 12px;
`, k = gt.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 16px;
  font-weight: 500;
  border-radius: var(--privy-border-radius-md);
  background-color: var(--privy-color-background-2);
  color: var(--privy-color-foreground-3);
`;
//#endregion
export { I as EmbeddedWalletKeyExportScreen, I as default, y as EmbeddedWalletKeyExportView, x as constructWalletExportIframeUrl, g as supportsSeedPhraseExport };

//# sourceMappingURL=EmbeddedWalletKeyExportScreen-CatuQZp1-DVBiCDgO.js.map