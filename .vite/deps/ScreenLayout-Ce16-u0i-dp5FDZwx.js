import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { u as y } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as w } from "./Screen-CdOj1bUg-Dc8mhwF2.js";
//#region node_modules/@privy-io/react-auth/dist/esm/ScreenLayout-Ce16-u0i.mjs
var import_jsx_runtime = require_jsx_runtime();
var n = ({ primaryCta: n, secondaryCta: i, helpText: d, footerText: o, watermark: c = !0, children: s, ...m }) => {
	let h = n || i ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [n && (() => {
		let { label: e, ...r } = n, a = r.variant || "primary";
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(y, {
			...r,
			variant: a,
			style: {
				width: "100%",
				...r.style
			},
			children: e
		});
	})(), i && (() => {
		let { label: e, ...r } = i, a = r.variant || "secondary";
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(y, {
			...r,
			variant: a,
			style: {
				width: "100%",
				...r.style
			},
			children: e
		});
	})()] }) : null;
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(w, {
		id: m.id,
		className: m.className,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Header, { ...m }),
			s ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Body, { children: s }) : null,
			d || h || c ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(w.Footer, { children: [
				d ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.HelpText, { children: d }) : null,
				h ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Actions, { children: h }) : null,
				c ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Watermark, {}) : null
			] }) : null,
			o ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.FooterText, { children: o }) : null
		]
	});
};
//#endregion
export { n as t };

//# sourceMappingURL=ScreenLayout-Ce16-u0i-dp5FDZwx.js.map