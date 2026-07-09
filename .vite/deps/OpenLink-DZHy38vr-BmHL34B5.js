import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/OpenLink-DZHy38vr.mjs
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var n = (e) => {
	let [n, i] = (0, import_react.useState)(!1);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(t, {
		color: e.color,
		href: e.url,
		target: "_blank",
		rel: "noreferrer noopener",
		onClick: () => {
			i(!0), setTimeout((() => i(!1)), 1500);
		},
		justOpened: n,
		children: e.text
	});
};
var t = gt.a`
  display: flex;
  align-items: center;
  gap: 6px;

  && {
    margin: 8px 2px;
    font-size: 14px;
    color: ${(o) => o.justOpened ? "var(--privy-color-foreground)" : o.color || "var(--privy-color-foreground-3)"};
    font-weight: ${(o) => o.justOpened ? "medium" : "normal"};
    transition: color 350ms ease;

    :focus,
    :active {
      background-color: transparent;
      border: none;
      outline: none;
      box-shadow: none;
    }

    :hover {
      color: ${(o) => o.justOpened ? "var(--privy-color-foreground)" : "var(--privy-color-foreground-2)"};
    }

    :active {
      color: 'var(--privy-color-foreground)';
      font-weight: medium;
    }

    @media (max-width: 440px) {
      margin: 12px 2px;
    }
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;
//#endregion
export { n as t };

//# sourceMappingURL=OpenLink-DZHy38vr-BmHL34B5.js.map