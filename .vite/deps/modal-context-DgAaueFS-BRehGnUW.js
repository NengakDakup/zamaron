import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le } from "./context-CwQoLGKR-k5GKgxbg.js";
import { yn as i$1 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/modal-context-DgAaueFS.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function s({ src: a, ...n }) {
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)("img", {
		src: a,
		...n,
		style: { display: "none" }
	});
}
var p = /*#__PURE__*/ (0, import_react.createContext)({
	currentScreen: null,
	lastScreen: null,
	navigate: i$1,
	navigateBack: i$1,
	resetNavigation: i$1,
	setModalData: i$1,
	onUserCloseViaDialogOrKeybindRef: void 0
}), u = (n) => {
	let l = le(), [c, u] = (0, import_react.useState)(n.initialScreen), g = (0, import_react.useRef)(null);
	(0, import_react.useEffect)((() => {
		n.open || (g.current = null);
	}), [n.open]), (0, import_react.useEffect)((() => {
		g.current = null;
	}), [n.initialScreen]);
	let m = {
		data: n.data,
		setModalData: n.setModalData,
		currentScreen: n.initialScreen,
		lastScreen: c,
		navigate: (e, a = !0) => {
			n.setInitialScreen(e), a && u(n.initialScreen);
		},
		navigateBack: () => {
			n.setInitialScreen(c);
		},
		resetNavigation: () => {
			n.setInitialScreen(null), u(null);
		},
		onUserCloseViaDialogOrKeybindRef: g
	};
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(p.Provider, {
		value: m,
		children: [("string" == typeof l.appearance.logo || "img" === l.appearance.logo?.type) && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { src: "string" == typeof l.appearance.logo ? l.appearance.logo : l.appearance.logo.props.src }), n.children]
	});
}, g = () => (0, import_react.useContext)(p);
//#endregion
export { u as n, g as t };

//# sourceMappingURL=modal-context-DgAaueFS-BRehGnUW.js.map