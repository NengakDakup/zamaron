import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, bn as l, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { c as m, l as u, r as T$1, t as $$1 } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as ForwardRef } from "./ExclamationCircleIcon-DNzRhjJm.js";
import { t as ForwardRef$1 } from "./ExclamationTriangleIcon-b7VoIo-L.js";
import { t as ForwardRef$2 } from "./Square2StackIcon-DJZTMk7X.js";
import { t as ForwardRef$3 } from "./WalletIcon-CYQxKLVs.js";
import { t as d } from "./Address-Wk5-LLxD-Dp1TIAdM.js";
import { t as i$1 } from "./StackedContainer-B2vaEl56-DQX3_w2G.js";
import { t as e$1 } from "./capitalizeFirstLetter-DmLYqXsO-Vjj2lsRF.js";
//#region node_modules/@privy-io/react-auth/dist/esm/LinkConflictScreen-De2XJsPC.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var v = gt.span`
  && {
    width: 82px;
    height: 82px;
    border-width: 4px;
    border-style: solid;
    border-color: ${(e) => e.color ?? "var(--privy-color-accent)"};
    border-bottom-color: transparent;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    animation: rotation 1.2s linear infinite;
    transition: border-color 800ms;
    border-bottom-color: ${(e) => e.color ?? "var(--privy-color-accent)"};
  }
`;
function b(o) {
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: "24",
		height: "24",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		...o,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "10"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "12",
				y1: "8",
				y2: "12"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "12.01",
				y1: "16",
				y2: "16"
			})
		]
	});
}
var w = ({ onTransfer: e, isTransferring: o, transferSuccess: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, { ...t ? {
	success: !0,
	children: "Success!"
} : {
	warn: !0,
	loading: o,
	onClick: e,
	children: "Transfer and delete account"
} }), T = gt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding-bottom: 16px;
`, k = gt.div`
  display: flex;
  flex-direction: column;
  && p {
    font-size: 14px;
  }
  width: 100%;
  gap: 16px;
`, C = gt.div`
  display: flex;
  cursor: pointer;
  align-items: center;
  width: 100%;
  border: 1px solid var(--privy-color-foreground-4) !important;
  border-radius: var(--privy-border-radius-md);
  padding: 8px 10px;
  font-size: 14px;
  font-weight: 500;
  gap: 8px;
`, A = gt(ForwardRef)`
  position: relative;
  width: ${({ $iconSize: e }) => `${e}px`};
  height: ${({ $iconSize: e }) => `${e}px`};
  color: var(--privy-color-foreground-3);
  margin-left: auto;
`, j = gt(ForwardRef$2)`
  position: relative;
  width: 15px;
  height: 15px;
  color: var(--privy-color-foreground-3);
  margin-left: auto;
`, S = gt.ol`
  display: flex;
  flex-direction: column;
  font-size: 14px;
  width: 100%;
  text-align: left;
`, I = gt.li`
  font-size: 14px;
  list-style-type: auto;
  list-style-position: outside;
  margin-left: 1rem;
  margin-bottom: 0.5rem; /* Adjust the margin as needed */

  &:last-child {
    margin-bottom: 0; /* Remove margin from the last item */
  }
`, W = gt.div`
  position: relative;
  width: 60px;
  height: 60px;
  margin: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
var M = () => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, { $iconSize: 60 }) });
var $ = ({ address: t, onClose: i, onRetry: a, onTransfer: l, isTransferring: d$1, transferSuccess: u$1 }) => {
	let { defaultChain: m } = le(), h = m.blockExplorers?.default.url ?? "https://etherscan.io";
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T$1, {
			onClose: i,
			backFn: a
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(T, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(M, {}), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("h3", { children: "Check account assets before transferring" }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("p", { children: "Before transferring, ensure there are no assets in the other account. Assets in that account will not transfer automatically and may be lost." }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(S, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("p", { children: " To check your balance, you can:" }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I, { children: "Log out and log back into the other account, or " }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(I, { children: [
					"Copy your wallet address and use a",
					" ",
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)("u", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("a", {
						target: "_blank",
						href: h,
						children: "block explorer"
					}) }),
					" ",
					"to see if the account holds any assets."
				] })
			] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(C, {
				onClick: () => navigator.clipboard.writeText(t).catch(console.error),
				children: [
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$3, {
						color: "var(--privy-color-foreground-1)",
						strokeWidth: 2,
						height: "28px",
						width: "28px"
					}),
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {
						address: t,
						showCopyIcon: !1
					}),
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)(j, {})
				]
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
				onTransfer: l,
				isTransferring: d$1,
				transferSuccess: u$1
			})
		] })] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
}, z = { component: () => {
	let { initiateAccountTransfer: e, closePrivyModal: o } = l(), { data: t, navigate: n, lastScreen: a, setModalData: s } = g(), [c, l$1] = (0, import_react.useState)(void 0), [d, u] = (0, import_react.useState)(!1), [p, f] = (0, import_react.useState)(!1), g$1 = async () => {
		try {
			if (!t?.accountTransfer?.nonce || !t?.accountTransfer?.account) throw Error("missing account transfer inputs");
			f(!0), await e({
				nonce: t?.accountTransfer?.nonce,
				account: t?.accountTransfer?.account,
				accountType: t?.accountTransfer?.linkMethod,
				externalWalletMetadata: t?.accountTransfer?.externalWalletMetadata,
				telegramWebAppData: t?.accountTransfer?.telegramWebAppData,
				telegramAuthResult: t?.accountTransfer?.telegramAuthResult,
				farcasterEmbeddedAddress: t?.accountTransfer?.farcasterEmbeddedAddress,
				oAuthUserInfo: t?.accountTransfer?.oAuthUserInfo
			}), u(!0), f(!1), setTimeout(o, 1e3);
		} catch (e) {
			s({ errorModalData: {
				error: e,
				previousScreen: a || "LinkConflictScreen"
			} }), n("ErrorScreen", !0);
		}
	};
	return c ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)($, {
		address: c,
		onClose: o,
		onRetry: () => l$1(void 0),
		onTransfer: g$1,
		isTransferring: p,
		transferSuccess: d
	}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(E, {
		onClose: o,
		onInfo: () => l$1(t?.accountTransfer?.embeddedWalletAddress),
		onContinue: () => l$1(t?.accountTransfer?.embeddedWalletAddress),
		onTransfer: g$1,
		isTransferring: p,
		transferSuccess: d,
		data: t
	});
} }, E = ({ onClose: n, onContinue: i, onInfo: d, onTransfer: p, transferSuccess: m$1, isTransferring: h, data: g }) => {
	if (!g?.accountTransfer?.linkMethod || !g?.accountTransfer?.displayName) return;
	let x = {
		method: g?.accountTransfer?.linkMethod,
		handle: g?.accountTransfer?.displayName,
		disclosedAccount: g?.accountTransfer?.embeddedWalletAddress ? {
			type: "wallet",
			handle: g?.accountTransfer?.embeddedWalletAddress
		} : void 0
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T$1, { closeable: !0 }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(T, { children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(v, { color: "var(--privy-color-error)" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, {
				height: 38,
				width: 38,
				stroke: "var(--privy-color-error)"
			})] }) }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k, { children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("h3", { children: [function(e) {
					switch (e) {
						case "sms": return "Phone number";
						case "email": return "Email address";
						case "siwe": return "Wallet address";
						case "siws": return "Solana wallet address";
						case "linkedin": return "LinkedIn profile";
						case "google":
						case "apple":
						case "discord":
						case "github":
						case "instagram":
						case "spotify":
						case "tiktok":
						case "line":
						case "twitch":
						case "twitter":
						case "telegram":
						case "farcaster": return `${e$1(e.replace("_oauth", ""))} profile`;
						default: return e.startsWith("privy:") ? "Cross-app account" : e;
					}
				}(x.method), " is associated with another account"] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Do you want to transfer",
					/*#__PURE__*/ (0, import_jsx_runtime.jsx)("b", { children: x.handle ? ` ${x.handle}` : "" }),
					" to this account instead? This will delete your other account."
				] }),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(L, {
					onClick: d,
					disclosedAccount: x.disclosedAccount
				})
			] }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k, {
				style: {
					gap: 12,
					marginTop: 12
				},
				children: [g?.accountTransfer?.embeddedWalletAddress ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(m, {
					onClick: i,
					children: "Continue"
				}) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w, {
					onTransfer: p,
					transferSuccess: m$1,
					isTransferring: h
				}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)($$1, {
					onClick: n,
					children: "No thanks"
				})]
			})
		] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
};
function L({ disclosedAccount: o, onClick: t }) {
	return o ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(C, {
		onClick: t,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$3, {
				color: "var(--privy-color-foreground-1)",
				strokeWidth: 2,
				height: "28px",
				width: "28px"
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {
				address: o.handle,
				showCopyIcon: !1
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, {
				width: 15,
				height: 15,
				color: "var(--privy-color-foreground-3)",
				style: { marginLeft: "auto" }
			})
		]
	}) : null;
}
//#endregion
export { z as LinkConflictScreen, z as default, E as LinkConflictScreenView };

//# sourceMappingURL=LinkConflictScreen-De2XJsPC-CzuxABIY.js.map