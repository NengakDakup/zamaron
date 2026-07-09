import { t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import "./context-CwQoLGKR-k5GKgxbg.js";
import { O as gt, dt as require_lib } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { i as Dt } from "./toViemAccount-CybvjOUy-Dd5WAK-D.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { t as createLucideIcon } from "./createLucideIcon-DYaztylg.js";
import "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as n } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
/**
* @license lucide-react v0.554.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRightLeft = createLucideIcon("arrow-right-left", [
	["path", {
		d: "m16 3 4 4-4 4",
		key: "1x1c3m"
	}],
	["path", {
		d: "M20 7H4",
		key: "zbl0bi"
	}],
	["path", {
		d: "m8 21-4-4 4-4",
		key: "h9nckh"
	}],
	["path", {
		d: "M4 17h16",
		key: "g4d7ey"
	}]
]);
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/ConnectLedgerScreen-C4bqV_oX.mjs
var import_jsx_runtime = require_jsx_runtime();
require_react();
require_lib();
var s = (e) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("svg", {
	id: "Layer_1",
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "-0.625 12.48 397.647 399.546",
	width: "2500",
	height: "674",
	preserveAspectRatio: "none",
	...e,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("g", { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
		fill: "#333745",
		d: "M 333.9 12.8 L 150.9 12.8 L 150.9 258.4 L 396.5 258.4 L 396.5 76.7 C 396.6 42.2 368.4 12.8 333.9 12.8 Z M 94.7 12.8 L 64 12.8 C 29.5 12.8 0 40.9 0 76.8 L 0 107.5 L 94.7 107.5 L 94.7 12.8 Z M 0 165 L 94.7 165 L 94.7 259.7 L 0 259.7 L 0 165 Z M 301.9 410.6 L 332.6 410.6 C 367.1 410.6 396.6 382.5 396.6 346.6 L 396.6 316 L 301.9 316 L 301.9 410.6 Z M 150.9 316 L 245.6 316 L 245.6 410.7 L 150.9 410.7 L 150.9 316 Z M 0 316 L 0 346.7 C 0 381.2 28.1 410.7 64 410.7 L 94.7 410.7 L 94.7 316 L 0 316 Z"
	}) })
}), p = ({ onContinueWithLedger: o, onContinueWithoutLedger: r, title: p = "Phantom supports Ledger", subtitle: c = "Are you using a Ledger hardware wallet?\nContinue to sign with Ledger" }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	title: p,
	subtitle: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, { children: c }),
	primaryCta: {
		label: "Continue with Ledger",
		onClick: o
	},
	secondaryCta: {
		label: "Continue without Ledger",
		onClick: r
	},
	watermark: !0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(l, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(Dt, { style: {
			width: "48px",
			height: "48px"
		} }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ArrowRightLeft, {
			strokeWidth: 2,
			color: "var(--privy-color-icon-subtle)",
			width: 22,
			height: 22
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { style: {
			width: "48px",
			height: "48px"
		} })
	] })
});
function c() {
	let { data: e, setModalData: i, navigate: o } = g();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(p, {
		onContinueWithLedger: function() {
			i({
				...e,
				login: {
					...e?.login,
					isSigningInWithLedgerSolana: !0
				}
			}), o("ConnectionStatusScreen");
		},
		onContinueWithoutLedger: function() {
			i({
				...e,
				login: {
					...e?.login,
					isSigningInWithLedgerSolana: !1
				}
			}), o("ConnectionStatusScreen");
		}
	});
}
var a = { component: c };
var l = gt.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: var(--screen-space);
`, d = gt.span`
  white-space: pre-wrap;
`;
//#endregion
export { a as ConnectLedgerScreen, a as default, c as ConnectLedgerScreenComponent, p as ConnectLedgerScreenView };

//# sourceMappingURL=ConnectLedgerScreen-C4bqV_oX-BvN2YrdT.js.map