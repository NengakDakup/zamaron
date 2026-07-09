import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { in as create } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/PrivyPluginContext-DA-yS5vO.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var s = create((() => ({}))), o = ({ children: i, configPlugins: a }) => ((0, import_react.useEffect)((() => {
	if (a && 0 !== a.length) return s.setState(Object.fromEntries(a.map(((t) => [t.id, t])))), () => {
		s.setState(Object.fromEntries(a.map(((t) => [t.id, void 0]))));
	};
}), [a]), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: i })), n = (t) => s.getState()[t], d = () => (0, import_react.useCallback)(((t) => n(t)), []);
//#endregion
export { n, o as r, d as t };

//# sourceMappingURL=PrivyPluginContext-DA-yS5vO-BvnWOsE_.js.map