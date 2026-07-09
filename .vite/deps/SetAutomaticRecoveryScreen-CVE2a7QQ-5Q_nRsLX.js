import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { v as g$1 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, an as _, bn as l, dn as k, dt as require_lib, x as k$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as g$2 } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { l as u, r as T, s as k$2 } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as ForwardRef } from "./ExclamationTriangleIcon-b7VoIo-L.js";
import { t as ForwardRef$1 } from "./LockClosedIcon-DgspD0V1.js";
import { t as r$1 } from "./Subtitle-CV-2yKE4-BvYjHrHj.js";
import { t as e$1 } from "./Title-BnzYV3Is-Dfs8kdvi.js";
//#region node_modules/@privy-io/react-auth/dist/esm/SetAutomaticRecoveryScreen-CVE2a7QQ.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
require_lib();
var g = gt.div`
  && {
    border-width: 4px;
  }

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  aspect-ratio: 1;
  border-style: solid;
  border-color: ${(e) => e.$color ?? "var(--privy-color-accent)"};
  border-radius: 50%;
`, w = { component: () => {
	let { user: d } = k(), { client: w, walletProxy: j, refreshSessionAndUser: x, closePrivyModal: b } = l(), I = g$2(), { entropyId: T$1, entropyIdVerifier: k$3 } = I.data?.recoverWallet ?? {}, [C, M] = (0, import_react.useState)(!1), [S, A] = (0, import_react.useState)(null), [P, U] = (0, import_react.useState)(null);
	function W() {
		if (!C) {
			if (P) return I.data?.setWalletPassword?.onFailure(P), void b();
			if (!S) return I.data?.setWalletPassword?.onFailure(Error("User exited set recovery flow")), void b();
		}
	}
	I.onUserCloseViaDialogOrKeybindRef.current = W;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, P ? { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: W }, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, {
			$color: "var(--privy-color-error)",
			style: { alignSelf: "center" },
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {
				height: 38,
				width: 38,
				stroke: "var(--privy-color-error)"
			})
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
			style: { marginTop: "0.5rem" },
			children: "Something went wrong"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k$1, { style: { minHeight: "2rem" } }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k$2, {
			onClick: () => U(null),
			children: "Try again"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] } : { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(T, { onClose: W }, "header"),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, { style: {
			width: "3rem",
			height: "3rem",
			alignSelf: "center"
		} }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$1, {
			style: { marginTop: "0.5rem" },
			children: "Automatically secure your account"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(r$1, {
			style: { marginTop: "1rem" },
			children: "When you log into a new device, you’ll only need to authenticate to access your account. Never get logged out if you forget your password."
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k$1, { style: { minHeight: "2rem" } }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k$2, {
			loading: C,
			disabled: !(!C && !S),
			onClick: () => async function() {
				M(!0);
				try {
					let e = await w.getAccessToken(), r = _(d, T$1);
					if (!e || !j || !r) return;
					if (!(await j.setRecovery({
						accessToken: e,
						entropyId: T$1,
						entropyIdVerifier: k$3,
						existingRecoveryMethod: r.recoveryMethod,
						recoveryMethod: "privy"
					})).entropyId) throw Error("Unable to set recovery on wallet");
					let o = await x();
					if (!o) throw Error("Unable to set recovery on wallet");
					let t = _(o, r.address);
					if (!t) throw Error("Unabled to set recovery on wallet");
					A(!!o), setTimeout((() => {
						I.data?.setWalletPassword?.onSuccess(t), b();
					}), g$1);
				} catch (e) {
					U(e);
				} finally {
					M(!1);
				}
			}(),
			children: S ? "Success" : "Confirm"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {})
	] });
} };
//#endregion
export { w as SetAutomaticRecoveryScreen, w as default };

//# sourceMappingURL=SetAutomaticRecoveryScreen-CVE2a7QQ-5Q_nRsLX.js.map