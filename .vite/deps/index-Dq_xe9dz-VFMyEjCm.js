import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { O as gt } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
//#region node_modules/@privy-io/react-auth/dist/esm/index-Dq_xe9dz.mjs
var import_jsx_runtime = require_jsx_runtime();
var t = ({ size: r, centerIcon: t }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n, {
	$size: r,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(o, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(a, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(d, {}),
		t ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(s, { children: t }) : null
	] })
});
var n = gt.div`
  --spinner-size: ${(i) => i.$size ? i.$size : "96px"};

  display: inline-flex;
  justify-content: center;
  align-items: center;

  @media all and (display-mode: standalone) {
    margin-bottom: 30px;
  }
`, o = gt.div`
  position: relative;
  height: var(--spinner-size);
  width: var(--spinner-size);

  opacity: 1;
  animation: fadein 200ms ease;
`, s = gt.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  svg,
  img {
    width: calc(var(--spinner-size) * 0.4);
    height: calc(var(--spinner-size) * 0.4);
    border-radius: var(--privy-border-radius-full);
  }
`, a = gt.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: var(--spinner-size);
  height: var(--spinner-size);

  && {
    border: 4px solid var(--privy-color-border-default);
    border-radius: 50%;
  }
`, d = gt.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: var(--spinner-size);
  height: var(--spinner-size);
  animation: spin 1200ms linear infinite;

  && {
    border: 4px solid;
    border-color: var(--privy-color-icon-subtle) transparent transparent transparent;
    border-radius: 50%;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
//#endregion
export { t };

//# sourceMappingURL=index-Dq_xe9dz-VFMyEjCm.js.map