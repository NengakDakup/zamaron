import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { zt as wl } from "./index-D-3aiQ0j-1MTGw9An.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as ChevronDown } from "./chevron-down-7cMLt7H8.js";
import { t as n$1 } from "./ScreenLayout-Ce16-u0i-dp5FDZwx.js";
//#region node_modules/@privy-io/react-auth/dist/esm/SelectSourceAsset-BSIZrvmo.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var c = ({ currency: o = "usd", value: a, onChange: s, inputMode: c = "decimal", autoFocus: p }) => {
	let [m, h] = (0, import_react.useState)("0"), g = (0, import_react.useRef)(null), v = a ?? m, y = wl[o]?.symbol ?? "$", b = (0, import_react.useCallback)(((e) => {
		let r = e.target.value, o = (r = r.replace(/[^\d.]/g, "")).split(".");
		o.length > 2 && (r = o[0] + "." + o.slice(1).join("")), 2 === o.length && o[1].length > 2 && (r = `${o[0]}.${o[1].slice(0, 2)}`), r.length > 1 && "0" === r[0] && "." !== r[1] && (r = r.slice(1)), ("" === r || "." === r) && (r = "0"), s ? s(r) : h(r);
	}), [s]), w = (0, import_react.useCallback)(((e) => {
		!([
			"Delete",
			"Backspace",
			"Tab",
			"Escape",
			"Enter",
			".",
			"ArrowLeft",
			"ArrowRight",
			"ArrowUp",
			"ArrowDown",
			"Home",
			"End"
		].includes(e.key) || (e.ctrlKey || e.metaKey) && [
			"a",
			"c",
			"v",
			"x"
		].includes(e.key.toLowerCase())) && (e.key >= "0" && e.key <= "9" || e.preventDefault());
	}), []), x = (0, import_react.useMemo)((() => (v.includes("."), v)), [v]);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(f, {
		onClick: () => g.current?.focus(),
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, { children: y }),
			x,
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
				ref: g,
				type: "text",
				inputMode: c,
				value: x,
				onChange: b,
				onKeyDown: w,
				autoFocus: p,
				placeholder: "0",
				style: {
					width: 1,
					height: "1rem",
					opacity: 0,
					alignSelf: "center",
					fontSize: "1rem"
				}
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u, {
				style: { opacity: 0 },
				children: y
			})
		]
	});
}, p = ({ selectedAsset: t, onEditSourceAsset: n }) => {
	let { icon: i } = wl[t];
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(m, {
		onClick: n,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, { children: i }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(g, { children: t.toLocaleUpperCase() }),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(v, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ChevronDown, {}) })
		]
	});
};
var f = gt.span`
  background-color: var(--privy-color-background);
  width: 100%;
  text-align: center;
  border: none;
  font-kerning: none;
  font-feature-settings: 'calt' off;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  cursor: pointer;

  &:focus {
    outline: none !important;
    border: none !important;
    box-shadow: none !important;
  }

  && {
    color: var(--privy-color-foreground);
    font-size: 3.75rem;
    font-style: normal;
    font-weight: 600;
    line-height: 5.375rem;
  }
`, u = gt.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;
  font-size: 1rem;
  font-style: normal;
  font-weight: 600;
  line-height: 1.5rem;
  margin-top: 0.75rem;
`, m = gt.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: auto;
  gap: 0.5rem;
  border: 1px solid var(--privy-color-border-default);
  border-radius: var(--privy-border-radius-full);

  && {
    margin: auto;
    padding: 0.5rem 1rem;
  }
`, h = gt.div`
  svg {
    width: 1rem;
    height: 1rem;
    border-radius: var(--privy-border-radius-full);
    overflow: hidden;
    border: solid 0.1px var(--privy-color-border-default);
  }
`, g = gt.span`
  color: var(--privy-color-foreground);
  font-kerning: none;
  font-feature-settings: 'calt' off;
  font-size: 0.875rem;
  font-style: normal;
  font-weight: 500;
  line-height: 1.375rem;
`, v = gt.div`
  color: var(--privy-color-foreground);

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`;
var y = ({ opts: o, isLoading: t, onSelectSource: n }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$1, {
	showClose: !1,
	showBack: !0,
	onBack: () => n(o.source.selectedAsset),
	title: "Select currency",
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(b, { children: o.source.assets.map(((o) => {
		let { icon: i, name: l } = wl[o];
		/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(w, {
			onClick: () => n(o),
			disabled: t,
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(x, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(k, { children: i }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(C, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(S, { children: l }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(A, { children: o.toLocaleUpperCase() })] })] })
		}, o);
	})) })
});
var b = gt.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  max-height: 20.875rem;
  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`, w = gt.button`
  border-color: var(--privy-color-border-default);
  border-width: 1px;
  border-radius: var(--privy-border-radius-mdlg);
  border-style: solid;
  display: flex;

  && {
    padding: 0.75rem 1rem;
  }
`, x = gt.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
`, k = gt.div`
  svg {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: var(--privy-border-radius-full);
    overflow: hidden;
    border: solid 0.1px var(--privy-color-border-default);
  }
`, C = gt.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.125rem;
`, S = gt.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.25rem;
`, A = gt.span`
  color: var(--privy-color-foreground-3);
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
`;
//#endregion
export { p as n, y as r, c as t };

//# sourceMappingURL=SelectSourceAsset-BSIZrvmo-B-sUaED8.js.map