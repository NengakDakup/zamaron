import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { t as g } from "./modal-context-DgAaueFS-BRehGnUW.js";
import { r as T } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
//#region node_modules/@privy-io/react-auth/dist/esm/FundWalletMethodHeader-DljE1Q7X.mjs
var import_jsx_runtime = require_jsx_runtime();
function t({ title: t }) {
	let { currentScreen: r, navigateBack: i, navigate: o, data: d, setModalData: u } = g();
	/*#__PURE__*/ return (0, import_jsx_runtime.jsx)(T, {
		title: t,
		backFn: "ManualTransferScreen" === r ? i : r === d?.funding?.methodScreen ? d.funding.comingFromSendTransactionScreen ? () => o("SendTransactionScreen") : void 0 : d?.funding?.methodScreen ? () => {
			let n = d.funding;
			n.usingDefaultFundingMethod && (n.usingDefaultFundingMethod = !1), u({
				funding: n,
				solanaFundingData: d?.solanaFundingData
			}), o(n.methodScreen);
		} : void 0
	});
}
//#endregion
export { t };

//# sourceMappingURL=FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js.map