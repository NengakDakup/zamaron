import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { V as n$1, q as E$2 } from "./context-CwQoLGKR-k5GKgxbg.js";
import { $t as u$6, An as import_react$1, Bn as p$2, Cn as L$2, Dn as m$2, En as l$4, Fn as u$4, Hn as d$1, In as a$6, Ln as n$3, Mn as K$1, Nn as V$2, On as n$4, Pn as Y$1, Qt as i$3, Rn as o$4, Sn as E$3, Tn as i$2, Un as l$3, Vn as o$5, Xt as c$3, Yt as le, Zt as c$4, _n as T$2, an as i$1, bn as H$2, cn as I, dn as T$3, en as N$1, fn as p$3, gn as x$1, hn as k$4, in as k$5, jn as A, kn as o$6, ln as K$2, mn as S$2, nn as f$2, on as G$2, pn as y$3, rn as u$5, sn as H$1, tn as x$2, un as R$2, vn as k$3, wn as a$5, xn as y$2, yn as o$7, zn as n$2 } from "./index-D-3aiQ0j-1MTGw9An.js";
import { r as http, u as createPublicClient } from "./_esm-RR3wDLH9.js";
import { O as gt$1, Wt as n$5 } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as require_react_dom } from "./react-dom-Cyjoxxc5.js";
import { _ as autoUpdate, g as size, h as shift, l as useInnerOffset, m as offset, n as inner, o as useFloating, p as flip, u as useInteractions } from "./floating-ui.react-D5rmpwYm.js";
import { l as u$7, s as k$6 } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as ForwardRef } from "./ChevronDownIcon-BHypLY8Y.js";
import { t as ForwardRef$1 } from "./WalletIcon-CYQxKLVs.js";
import { t as e$2 } from "./ErrorMessage-D8VaAP5m-qRWbjV2u.js";
import { n as c$5, u as s$5 } from "./Layouts-BlFm53ED-DqL0MfBQ.js";
import { t as t$2 } from "./FundWalletMethodHeader-DljE1Q7X-DD67XpB3.js";
import { t as e$3 } from "./getChainName-DjpPdUSc-CACj8aHk.js";
import { t as n$6 } from "./getErc20Balance-CiyFDFQT-DVisiZZi.js";
import { i as s$6, n as n$7, t as e$4 } from "./Value-tcJV9e0L-BogrkLN4.js";
import { t as r$2 } from "./Subtitle-CV-2yKE4-BvYjHrHj.js";
import { t as e$5 } from "./Title-BnzYV3Is-Dfs8kdvi.js";
import { t as n$8 } from "./Chip-D2-wZOHJ-jen2KaJn.js";
import { n as w$2 } from "./TransferOrBridgeLoadingScreen-BpWspIMo-BAT93ayk.js";
import { n as e$6, t as d$2 } from "./shared-FM0rljBt-DUpHa2dk.js";
import { t as t$3 } from "./formatErc20TokenAmount-BuPk9xcy-CiDy4JrN.js";
import { t as c$6 } from "./ethers-BwspWcmN-By8HhHeX.js";
import { l as p$4, n as c$7, o as l$5, t as a$7, u as s$7 } from "./styles-BN0iUUfS-Beu-BU_E.js";
//#region node_modules/react-aria/dist/private/utils/domHelpers.mjs
var $d447af545b77c9f1$export$b204af158042fbac = (el) => {
	return el?.ownerDocument ?? document;
};
var $d447af545b77c9f1$export$f21a1ffae260145a = (el) => {
	if (el && "window" in el && el.window === el) return el;
	return $d447af545b77c9f1$export$b204af158042fbac(el).defaultView || window;
};
/**
* Type guard that checks if a value is a Node. Verifies the presence and type of the nodeType
* property.
*/ function $d447af545b77c9f1$var$isNode(value) {
	return value !== null && typeof value === "object" && "nodeType" in value && typeof value.nodeType === "number";
}
function $d447af545b77c9f1$export$af51f0f06c0f328a(node) {
	return $d447af545b77c9f1$var$isNode(node) && node.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in node;
}
//#endregion
//#region node_modules/react-stately/dist/private/flags/flags.mjs
var $6a20a7989e6c817a$var$_shadowDOM = false;
function $6a20a7989e6c817a$export$98658e8c59125e6a() {
	return $6a20a7989e6c817a$var$_shadowDOM;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs
function $23f2114a1b82827e$export$4282f70798064fe0(node, otherNode) {
	if (!$6a20a7989e6c817a$export$98658e8c59125e6a()) return otherNode && node ? node.contains(otherNode) : false;
	if (!node || !otherNode) return false;
	let currentNode = otherNode;
	while (currentNode !== null) {
		if (currentNode === node) return true;
		if (currentNode.tagName === "SLOT" && currentNode.assignedSlot) currentNode = currentNode.assignedSlot.parentNode;
		else if ($d447af545b77c9f1$export$af51f0f06c0f328a(currentNode)) currentNode = currentNode.host;
		else currentNode = currentNode.parentNode;
	}
	return false;
}
var $23f2114a1b82827e$export$cd4e5573fbe2b576 = (doc = document) => {
	if (!$6a20a7989e6c817a$export$98658e8c59125e6a()) return doc.activeElement;
	let activeElement = doc.activeElement;
	while (activeElement && "shadowRoot" in activeElement && activeElement.shadowRoot?.activeElement) activeElement = activeElement.shadowRoot.activeElement;
	return activeElement;
};
function $23f2114a1b82827e$export$e58f029f0fbfdb29(event) {
	if ($6a20a7989e6c817a$export$98658e8c59125e6a() && event.target instanceof Element && event.target.shadowRoot) {
		if ("composedPath" in event) return event.composedPath()[0] ?? null;
		else if ("composedPath" in event.nativeEvent) return event.nativeEvent.composedPath()[0] ?? null;
	}
	return event.target;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs
function $1969ac565cfec8d0$export$de79e2c695e052f3(element) {
	if ($1969ac565cfec8d0$var$supportsPreventScroll()) element.focus({ preventScroll: true });
	else {
		let scrollableElements = $1969ac565cfec8d0$var$getScrollableElements(element);
		element.focus();
		$1969ac565cfec8d0$var$restoreScrollPosition(scrollableElements);
	}
}
var $1969ac565cfec8d0$var$supportsPreventScrollCached = null;
function $1969ac565cfec8d0$var$supportsPreventScroll() {
	if ($1969ac565cfec8d0$var$supportsPreventScrollCached == null) {
		$1969ac565cfec8d0$var$supportsPreventScrollCached = false;
		try {
			document.createElement("div").focus({ get preventScroll() {
				$1969ac565cfec8d0$var$supportsPreventScrollCached = true;
				return true;
			} });
		} catch {}
	}
	return $1969ac565cfec8d0$var$supportsPreventScrollCached;
}
function $1969ac565cfec8d0$var$getScrollableElements(element) {
	let parent = element.parentNode;
	let scrollableElements = [];
	let rootScrollingElement = document.scrollingElement || document.documentElement;
	while (parent instanceof HTMLElement && parent !== rootScrollingElement) {
		if (parent.offsetHeight < parent.scrollHeight || parent.offsetWidth < parent.scrollWidth) scrollableElements.push({
			element: parent,
			scrollTop: parent.scrollTop,
			scrollLeft: parent.scrollLeft
		});
		parent = parent.parentNode;
	}
	if (rootScrollingElement instanceof HTMLElement) scrollableElements.push({
		element: rootScrollingElement,
		scrollTop: rootScrollingElement.scrollTop,
		scrollLeft: rootScrollingElement.scrollLeft
	});
	return scrollableElements;
}
function $1969ac565cfec8d0$var$restoreScrollPosition(scrollableElements) {
	for (let { element, scrollTop, scrollLeft } of scrollableElements) {
		element.scrollTop = scrollTop;
		element.scrollLeft = scrollLeft;
	}
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var $c4867b2f328c2698$export$e5c5a5f917a5871c = typeof document !== "undefined" ? import_react.useLayoutEffect : () => {};
//#endregion
//#region node_modules/react-aria/dist/private/interactions/utils.mjs
function $a92dc41f639950be$export$525bc4921d56d4a(nativeEvent) {
	let event = nativeEvent;
	event.nativeEvent = nativeEvent;
	event.isDefaultPrevented = () => event.defaultPrevented;
	event.isPropagationStopped = () => event.cancelBubble;
	event.persist = () => {};
	return event;
}
function $a92dc41f639950be$export$c2b7abe5d61ec696(event, target) {
	Object.defineProperty(event, "target", { value: target });
	Object.defineProperty(event, "currentTarget", { value: target });
}
function $a92dc41f639950be$export$715c682d09d639cc(onBlur) {
	let stateRef = (0, import_react.useRef)({
		isFocused: false,
		observer: null
	});
	$c4867b2f328c2698$export$e5c5a5f917a5871c(() => {
		const state = stateRef.current;
		return () => {
			if (state.observer) {
				state.observer.disconnect();
				state.observer = null;
			}
		};
	}, []);
	return (0, import_react.useCallback)((e) => {
		let eventTarget = $23f2114a1b82827e$export$e58f029f0fbfdb29(e);
		if (eventTarget instanceof HTMLButtonElement || eventTarget instanceof HTMLInputElement || eventTarget instanceof HTMLTextAreaElement || eventTarget instanceof HTMLSelectElement) {
			stateRef.current.isFocused = true;
			let target = eventTarget;
			let onBlurHandler = (e) => {
				stateRef.current.isFocused = false;
				if (target.disabled) {
					let event = $a92dc41f639950be$export$525bc4921d56d4a(e);
					onBlur?.(event);
				}
				if (stateRef.current.observer) {
					stateRef.current.observer.disconnect();
					stateRef.current.observer = null;
				}
			};
			target.addEventListener("focusout", onBlurHandler, { once: true });
			stateRef.current.observer = new MutationObserver(() => {
				if (stateRef.current.isFocused && target.disabled) {
					stateRef.current.observer?.disconnect();
					let relatedTargetEl = target === $23f2114a1b82827e$export$cd4e5573fbe2b576() ? null : $23f2114a1b82827e$export$cd4e5573fbe2b576();
					target.dispatchEvent(new FocusEvent("blur", { relatedTarget: relatedTargetEl }));
					target.dispatchEvent(new FocusEvent("focusout", {
						bubbles: true,
						relatedTarget: relatedTargetEl
					}));
				}
			});
			stateRef.current.observer.observe(target, {
				attributes: true,
				attributeFilter: ["disabled"]
			});
		}
	}, [onBlur]);
}
var $a92dc41f639950be$export$fda7da73ab5d4c48 = false;
//#endregion
//#region node_modules/react-aria/dist/private/utils/platform.mjs
function $2add3ce32c6007eb$var$testUserAgent(re) {
	if (typeof window === "undefined" || window.navigator == null) return false;
	let brands = window.navigator["userAgentData"]?.brands;
	return Array.isArray(brands) && brands.some((brand) => re.test(brand.brand)) || re.test(window.navigator.userAgent);
}
function $2add3ce32c6007eb$var$testPlatform(re) {
	return typeof window !== "undefined" && window.navigator != null ? re.test(window.navigator["userAgentData"]?.platform || window.navigator.platform) : false;
}
function $2add3ce32c6007eb$var$cached(fn) {
	let res = null;
	return () => {
		if (res == null) res = fn();
		return res;
	};
}
var $2add3ce32c6007eb$export$9ac100e40613ea10 = $2add3ce32c6007eb$var$cached(function() {
	return $2add3ce32c6007eb$var$testPlatform(/^Mac/i);
});
var $2add3ce32c6007eb$export$7bef049ce92e4224 = $2add3ce32c6007eb$var$cached(function() {
	return $2add3ce32c6007eb$var$testPlatform(/^iPad/i) || $2add3ce32c6007eb$export$9ac100e40613ea10() && navigator.maxTouchPoints > 1;
});
var $2add3ce32c6007eb$export$78551043582a6a98 = $2add3ce32c6007eb$var$cached(function() {
	return $2add3ce32c6007eb$var$testUserAgent(/AppleWebKit/i) && !$2add3ce32c6007eb$export$6446a186d09e379e();
});
var $2add3ce32c6007eb$export$6446a186d09e379e = $2add3ce32c6007eb$var$cached(function() {
	return $2add3ce32c6007eb$var$testUserAgent(/Chrome/i);
});
var $2add3ce32c6007eb$export$a11b0059900ceec8 = $2add3ce32c6007eb$var$cached(function() {
	return $2add3ce32c6007eb$var$testUserAgent(/Android/i);
});
var $2add3ce32c6007eb$export$b7d78993b74f766d = $2add3ce32c6007eb$var$cached(function() {
	return $2add3ce32c6007eb$var$testUserAgent(/Firefox/i);
});
//#endregion
//#region node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs
function $b5c62b033c25b96d$export$60278871457622de(event) {
	if (event.pointerType === "" && event.isTrusted) return true;
	if ($2add3ce32c6007eb$export$a11b0059900ceec8() && event.pointerType) return event.type === "click" && event.buttons === 1;
	return event.detail === 0 && !event.pointerType;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/openLink.mjs
function $caaf0dd3060ed57c$export$95185d699e05d4d7(target, modifiers, setOpening = true) {
	let { metaKey, ctrlKey, altKey, shiftKey } = modifiers;
	if ($2add3ce32c6007eb$export$b7d78993b74f766d() && window.event?.type?.startsWith("key") && target.target === "_blank") if ($2add3ce32c6007eb$export$9ac100e40613ea10()) metaKey = true;
	else ctrlKey = true;
	let event = $2add3ce32c6007eb$export$78551043582a6a98() && $2add3ce32c6007eb$export$9ac100e40613ea10() && !$2add3ce32c6007eb$export$7bef049ce92e4224() && true ? new KeyboardEvent("keydown", {
		keyIdentifier: "Enter",
		metaKey,
		ctrlKey,
		altKey,
		shiftKey
	}) : new MouseEvent("click", {
		metaKey,
		ctrlKey,
		altKey,
		shiftKey,
		detail: 1,
		bubbles: true,
		cancelable: true
	});
	$caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening = setOpening;
	$1969ac565cfec8d0$export$de79e2c695e052f3(target);
	target.dispatchEvent(event);
	$caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening = false;
}
$caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening = false;
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs
var $8f5a2122b0992be3$var$currentModality = null;
var $8f5a2122b0992be3$export$901e90a13c50a14e = /* @__PURE__ */ new Set();
var $8f5a2122b0992be3$export$d90243b58daecda7 = /* @__PURE__ */ new Map();
var $8f5a2122b0992be3$var$hasEventBeforeFocus = false;
var $8f5a2122b0992be3$var$hasBlurredWindowRecently = false;
var $8f5a2122b0992be3$var$FOCUS_VISIBLE_INPUT_KEYS = {
	Tab: true,
	Escape: true
};
function $8f5a2122b0992be3$var$triggerChangeHandlers(modality, e) {
	for (let handler of $8f5a2122b0992be3$export$901e90a13c50a14e) handler(modality, e);
}
/**
* Helper function to determine if a KeyboardEvent is unmodified and could make keyboard focus
* styles visible.
*/ function $8f5a2122b0992be3$var$isValidKey(e) {
	return !(e.metaKey || !$2add3ce32c6007eb$export$9ac100e40613ea10() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function $8f5a2122b0992be3$var$handleKeyboardEvent(e) {
	$8f5a2122b0992be3$var$hasEventBeforeFocus = true;
	if (!$caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening && $8f5a2122b0992be3$var$isValidKey(e)) {
		$8f5a2122b0992be3$var$currentModality = "keyboard";
		$8f5a2122b0992be3$var$triggerChangeHandlers("keyboard", e);
	}
}
function $8f5a2122b0992be3$var$handlePointerEvent(e) {
	$8f5a2122b0992be3$var$currentModality = "pointer";
	"pointerType" in e && e.pointerType;
	if (e.type === "mousedown" || e.type === "pointerdown") {
		$8f5a2122b0992be3$var$hasEventBeforeFocus = true;
		$8f5a2122b0992be3$var$triggerChangeHandlers("pointer", e);
	}
}
function $8f5a2122b0992be3$var$handleClickEvent(e) {
	if (!$caaf0dd3060ed57c$export$95185d699e05d4d7.isOpening && $b5c62b033c25b96d$export$60278871457622de(e)) {
		$8f5a2122b0992be3$var$hasEventBeforeFocus = true;
		$8f5a2122b0992be3$var$currentModality = "virtual";
	}
}
function $8f5a2122b0992be3$var$handleFocusEvent(e) {
	let ownerWindow = $d447af545b77c9f1$export$f21a1ffae260145a($23f2114a1b82827e$export$e58f029f0fbfdb29(e));
	let ownerDocument = $d447af545b77c9f1$export$b204af158042fbac($23f2114a1b82827e$export$e58f029f0fbfdb29(e));
	if ($23f2114a1b82827e$export$e58f029f0fbfdb29(e) === ownerWindow || $23f2114a1b82827e$export$e58f029f0fbfdb29(e) === ownerDocument || $a92dc41f639950be$export$fda7da73ab5d4c48 || !e.isTrusted) return;
	if (!$8f5a2122b0992be3$var$hasEventBeforeFocus && !$8f5a2122b0992be3$var$hasBlurredWindowRecently) {
		$8f5a2122b0992be3$var$currentModality = "virtual";
		$8f5a2122b0992be3$var$triggerChangeHandlers("virtual", e);
	}
	$8f5a2122b0992be3$var$hasEventBeforeFocus = false;
	$8f5a2122b0992be3$var$hasBlurredWindowRecently = false;
}
function $8f5a2122b0992be3$var$handleWindowBlur() {
	if ($a92dc41f639950be$export$fda7da73ab5d4c48) return;
	$8f5a2122b0992be3$var$hasEventBeforeFocus = false;
	$8f5a2122b0992be3$var$hasBlurredWindowRecently = true;
}
/**
* Setup global event listeners to control when keyboard focus style should be visible.
*/ function $8f5a2122b0992be3$var$setupGlobalFocusEvents(element) {
	if (typeof window === "undefined" || typeof document === "undefined") return;
	const windowObject = $d447af545b77c9f1$export$f21a1ffae260145a(element);
	const documentObject = $d447af545b77c9f1$export$b204af158042fbac(element);
	if ($8f5a2122b0992be3$export$d90243b58daecda7.get(windowObject)) return;
	let focus = windowObject.HTMLElement.prototype.focus;
	Reflect.defineProperty(windowObject.HTMLElement.prototype, "focus", {
		configurable: true,
		writable: true,
		value: function() {
			$8f5a2122b0992be3$var$hasEventBeforeFocus = true;
			focus.apply(this, arguments);
		}
	});
	documentObject.addEventListener("keydown", $8f5a2122b0992be3$var$handleKeyboardEvent, true);
	documentObject.addEventListener("keyup", $8f5a2122b0992be3$var$handleKeyboardEvent, true);
	documentObject.addEventListener("click", $8f5a2122b0992be3$var$handleClickEvent, true);
	windowObject.addEventListener("focus", $8f5a2122b0992be3$var$handleFocusEvent, true);
	windowObject.addEventListener("blur", $8f5a2122b0992be3$var$handleWindowBlur, false);
	if (typeof PointerEvent !== "undefined") {
		documentObject.addEventListener("pointerdown", $8f5a2122b0992be3$var$handlePointerEvent, true);
		documentObject.addEventListener("pointermove", $8f5a2122b0992be3$var$handlePointerEvent, true);
		documentObject.addEventListener("pointerup", $8f5a2122b0992be3$var$handlePointerEvent, true);
	}
	windowObject.addEventListener("beforeunload", () => {
		$8f5a2122b0992be3$var$tearDownWindowFocusTracking(element);
	}, { once: true });
	$8f5a2122b0992be3$export$d90243b58daecda7.set(windowObject, { focus });
}
var $8f5a2122b0992be3$var$tearDownWindowFocusTracking = (element, loadListener) => {
	const windowObject = $d447af545b77c9f1$export$f21a1ffae260145a(element);
	const documentObject = $d447af545b77c9f1$export$b204af158042fbac(element);
	if (loadListener) documentObject.removeEventListener("DOMContentLoaded", loadListener);
	if (!$8f5a2122b0992be3$export$d90243b58daecda7.has(windowObject)) return;
	Reflect.defineProperty(windowObject.HTMLElement.prototype, "focus", {
		configurable: true,
		writable: true,
		value: $8f5a2122b0992be3$export$d90243b58daecda7.get(windowObject).focus
	});
	documentObject.removeEventListener("keydown", $8f5a2122b0992be3$var$handleKeyboardEvent, true);
	documentObject.removeEventListener("keyup", $8f5a2122b0992be3$var$handleKeyboardEvent, true);
	documentObject.removeEventListener("click", $8f5a2122b0992be3$var$handleClickEvent, true);
	windowObject.removeEventListener("focus", $8f5a2122b0992be3$var$handleFocusEvent, true);
	windowObject.removeEventListener("blur", $8f5a2122b0992be3$var$handleWindowBlur, false);
	if (typeof PointerEvent !== "undefined") {
		documentObject.removeEventListener("pointerdown", $8f5a2122b0992be3$var$handlePointerEvent, true);
		documentObject.removeEventListener("pointermove", $8f5a2122b0992be3$var$handlePointerEvent, true);
		documentObject.removeEventListener("pointerup", $8f5a2122b0992be3$var$handlePointerEvent, true);
	}
	$8f5a2122b0992be3$export$d90243b58daecda7.delete(windowObject);
};
function $8f5a2122b0992be3$export$2f1888112f558a7d(element) {
	const documentObject = $d447af545b77c9f1$export$b204af158042fbac(element);
	let loadListener;
	if (documentObject.readyState !== "loading") $8f5a2122b0992be3$var$setupGlobalFocusEvents(element);
	else {
		loadListener = () => {
			$8f5a2122b0992be3$var$setupGlobalFocusEvents(element);
		};
		documentObject.addEventListener("DOMContentLoaded", loadListener);
	}
	return () => $8f5a2122b0992be3$var$tearDownWindowFocusTracking(element, loadListener);
}
if (typeof document !== "undefined") $8f5a2122b0992be3$export$2f1888112f558a7d();
function $8f5a2122b0992be3$export$b9b3dfddab17db27() {
	return $8f5a2122b0992be3$var$currentModality !== "pointer";
}
var $8f5a2122b0992be3$var$nonTextInputTypes = new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
/**
* If this is attached to text input component, return if the event is a focus event (Tab/Escape
* keys pressed) so that focus visible style can be properly set.
*/ function $8f5a2122b0992be3$var$isKeyboardFocusEvent(isTextInput, modality, e) {
	let eventTarget = e ? $23f2114a1b82827e$export$e58f029f0fbfdb29(e) : void 0;
	let document1 = $d447af545b77c9f1$export$b204af158042fbac(eventTarget);
	let ownerWindow = $d447af545b77c9f1$export$f21a1ffae260145a(eventTarget);
	const IHTMLInputElement = typeof ownerWindow !== "undefined" ? ownerWindow.HTMLInputElement : HTMLInputElement;
	const IHTMLTextAreaElement = typeof ownerWindow !== "undefined" ? ownerWindow.HTMLTextAreaElement : HTMLTextAreaElement;
	const IHTMLElement = typeof ownerWindow !== "undefined" ? ownerWindow.HTMLElement : HTMLElement;
	const IKeyboardEvent = typeof ownerWindow !== "undefined" ? ownerWindow.KeyboardEvent : KeyboardEvent;
	let activeElement = $23f2114a1b82827e$export$cd4e5573fbe2b576(document1);
	isTextInput = isTextInput || activeElement instanceof IHTMLInputElement && !$8f5a2122b0992be3$var$nonTextInputTypes.has(activeElement.type) || activeElement instanceof IHTMLTextAreaElement || activeElement instanceof IHTMLElement && activeElement.isContentEditable;
	return !(isTextInput && modality === "keyboard" && e instanceof IKeyboardEvent && !$8f5a2122b0992be3$var$FOCUS_VISIBLE_INPUT_KEYS[e.key]);
}
function $8f5a2122b0992be3$export$ec71b4b83ac08ec3(fn, deps, opts) {
	$8f5a2122b0992be3$var$setupGlobalFocusEvents();
	(0, import_react.useEffect)(() => {
		if (opts?.enabled === false) return;
		let handler = (modality, e) => {
			if (!$8f5a2122b0992be3$var$isKeyboardFocusEvent(!!opts?.isTextInput, modality, e)) return;
			fn($8f5a2122b0992be3$export$b9b3dfddab17db27());
		};
		$8f5a2122b0992be3$export$901e90a13c50a14e.add(handler);
		return () => {
			$8f5a2122b0992be3$export$901e90a13c50a14e.delete(handler);
		};
	}, deps);
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useFocus.mjs
function $1e74c67db218ce67$export$f8168d8dd8fd66e6(props) {
	let { isDisabled, onFocus: onFocusProp, onBlur: onBlurProp, onFocusChange } = props;
	const onBlur = (0, import_react.useCallback)((e) => {
		if ($23f2114a1b82827e$export$e58f029f0fbfdb29(e) === e.currentTarget) {
			if (onBlurProp) onBlurProp(e);
			if (onFocusChange) onFocusChange(false);
			return true;
		}
	}, [onBlurProp, onFocusChange]);
	const onSyntheticFocus = $a92dc41f639950be$export$715c682d09d639cc(onBlur);
	const onFocus = (0, import_react.useCallback)((e) => {
		let eventTarget = $23f2114a1b82827e$export$e58f029f0fbfdb29(e);
		const ownerDocument = $d447af545b77c9f1$export$b204af158042fbac(eventTarget);
		const activeElement = ownerDocument ? $23f2114a1b82827e$export$cd4e5573fbe2b576(ownerDocument) : $23f2114a1b82827e$export$cd4e5573fbe2b576();
		if (eventTarget === e.currentTarget && eventTarget === activeElement) {
			if (onFocusProp) onFocusProp(e);
			if (onFocusChange) onFocusChange(true);
			onSyntheticFocus(e);
		}
	}, [
		onFocusChange,
		onFocusProp,
		onSyntheticFocus
	]);
	return { focusProps: {
		onFocus: !isDisabled && (onFocusProp || onFocusChange || onBlurProp) ? onFocus : void 0,
		onBlur: !isDisabled && (onBlurProp || onFocusChange) ? onBlur : void 0
	} };
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs
function $48a7d519b337145d$export$4eaf04e54aa8eed6() {
	let globalListeners = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	let addGlobalListener = (0, import_react.useCallback)((eventTarget, type, listener, options) => {
		let fn = options?.once ? (...args) => {
			globalListeners.current.delete(listener);
			listener(...args);
		} : listener;
		globalListeners.current.set(listener, {
			type,
			eventTarget,
			fn,
			options
		});
		eventTarget.addEventListener(type, fn, options);
	}, []);
	let removeGlobalListener = (0, import_react.useCallback)((eventTarget, type, listener, options) => {
		let fn = globalListeners.current.get(listener)?.fn || listener;
		eventTarget.removeEventListener(type, fn, options);
		globalListeners.current.delete(listener);
	}, []);
	let removeAllGlobalListeners = (0, import_react.useCallback)(() => {
		globalListeners.current.forEach((value, key) => {
			removeGlobalListener(value.eventTarget, value.type, key, value.options);
		});
	}, [removeGlobalListener]);
	(0, import_react.useEffect)(() => {
		return removeAllGlobalListeners;
	}, [removeAllGlobalListeners]);
	return {
		addGlobalListener,
		removeGlobalListener,
		removeAllGlobalListeners
	};
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs
function $2c9edc598a03d523$export$420e68273165f4ec(props) {
	let { isDisabled, onBlurWithin, onFocusWithin, onFocusWithinChange } = props;
	let state = (0, import_react.useRef)({ isFocusWithin: false });
	let { addGlobalListener, removeAllGlobalListeners } = $48a7d519b337145d$export$4eaf04e54aa8eed6();
	let onBlur = (0, import_react.useCallback)((e) => {
		if (!$23f2114a1b82827e$export$4282f70798064fe0(e.currentTarget, $23f2114a1b82827e$export$e58f029f0fbfdb29(e))) return;
		if (state.current.isFocusWithin && !$23f2114a1b82827e$export$4282f70798064fe0(e.currentTarget, e.relatedTarget)) {
			state.current.isFocusWithin = false;
			removeAllGlobalListeners();
			if (onBlurWithin) onBlurWithin(e);
			if (onFocusWithinChange) onFocusWithinChange(false);
		}
	}, [
		onBlurWithin,
		onFocusWithinChange,
		state,
		removeAllGlobalListeners
	]);
	let onSyntheticFocus = $a92dc41f639950be$export$715c682d09d639cc(onBlur);
	let onFocus = (0, import_react.useCallback)((e) => {
		if (!$23f2114a1b82827e$export$4282f70798064fe0(e.currentTarget, $23f2114a1b82827e$export$e58f029f0fbfdb29(e))) return;
		let eventTarget = $23f2114a1b82827e$export$e58f029f0fbfdb29(e);
		const ownerDocument = $d447af545b77c9f1$export$b204af158042fbac(eventTarget);
		const activeElement = $23f2114a1b82827e$export$cd4e5573fbe2b576(ownerDocument);
		if (!state.current.isFocusWithin && activeElement === eventTarget) {
			if (onFocusWithin) onFocusWithin(e);
			if (onFocusWithinChange) onFocusWithinChange(true);
			state.current.isFocusWithin = true;
			onSyntheticFocus(e);
			let currentTarget = e.currentTarget;
			addGlobalListener(ownerDocument, "focus", (e) => {
				let eventTarget = $23f2114a1b82827e$export$e58f029f0fbfdb29(e);
				if (state.current.isFocusWithin && !$23f2114a1b82827e$export$4282f70798064fe0(currentTarget, eventTarget)) {
					let nativeEvent = new ownerDocument.defaultView.FocusEvent("blur", { relatedTarget: eventTarget });
					$a92dc41f639950be$export$c2b7abe5d61ec696(nativeEvent, currentTarget);
					onBlur($a92dc41f639950be$export$525bc4921d56d4a(nativeEvent));
				}
			}, { capture: true });
		}
	}, [
		onFocusWithin,
		onFocusWithinChange,
		onSyntheticFocus,
		addGlobalListener,
		onBlur
	]);
	if (isDisabled) return { focusWithinProps: {
		onFocus: void 0,
		onBlur: void 0
	} };
	return { focusWithinProps: {
		onFocus,
		onBlur
	} };
}
//#endregion
//#region node_modules/react-aria/dist/private/focus/useFocusRing.mjs
function $0c4a58759813079a$export$4e328f61c538687f(props = {}) {
	let { autoFocus = false, isTextInput, within } = props;
	let state = (0, import_react.useRef)({
		isFocused: false,
		isFocusVisible: autoFocus || $8f5a2122b0992be3$export$b9b3dfddab17db27()
	});
	let [isFocused, setFocused] = (0, import_react.useState)(false);
	let [isFocusVisibleState, setFocusVisible] = (0, import_react.useState)(() => state.current.isFocused && state.current.isFocusVisible);
	let updateState = (0, import_react.useCallback)(() => setFocusVisible(state.current.isFocused && state.current.isFocusVisible), []);
	let onFocusChange = (0, import_react.useCallback)((isFocused) => {
		state.current.isFocused = isFocused;
		state.current.isFocusVisible = $8f5a2122b0992be3$export$b9b3dfddab17db27();
		setFocused(isFocused);
		updateState();
	}, [updateState]);
	$8f5a2122b0992be3$export$ec71b4b83ac08ec3((isFocusVisible) => {
		state.current.isFocusVisible = isFocusVisible;
		updateState();
	}, [isTextInput, isFocused], {
		enabled: isFocused,
		isTextInput
	});
	let { focusProps } = $1e74c67db218ce67$export$f8168d8dd8fd66e6({
		isDisabled: within,
		onFocusChange
	});
	let { focusWithinProps } = $2c9edc598a03d523$export$420e68273165f4ec({
		isDisabled: !within,
		onFocusWithinChange: onFocusChange
	});
	return {
		isFocused,
		isFocusVisible: isFocusVisibleState,
		focusProps: within ? focusWithinProps : focusProps
	};
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useHover.mjs
var $e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents = false;
var $e969f22b6713ca4a$var$hoverCount = 0;
function $e969f22b6713ca4a$var$setGlobalIgnoreEmulatedMouseEvents() {
	$e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents = true;
	setTimeout(() => {
		$e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents = false;
	}, 500);
}
function $e969f22b6713ca4a$var$handleGlobalPointerEvent(e) {
	if (e.pointerType === "touch") $e969f22b6713ca4a$var$setGlobalIgnoreEmulatedMouseEvents();
}
function $e969f22b6713ca4a$var$setupGlobalTouchEvents() {
	let ownerDocument = $d447af545b77c9f1$export$b204af158042fbac(null);
	if (typeof ownerDocument === "undefined") return;
	if ($e969f22b6713ca4a$var$hoverCount === 0) {
		if (typeof PointerEvent !== "undefined") ownerDocument.addEventListener("pointerup", $e969f22b6713ca4a$var$handleGlobalPointerEvent);
	}
	$e969f22b6713ca4a$var$hoverCount++;
	return () => {
		$e969f22b6713ca4a$var$hoverCount--;
		if ($e969f22b6713ca4a$var$hoverCount > 0) return;
		if (typeof PointerEvent !== "undefined") ownerDocument.removeEventListener("pointerup", $e969f22b6713ca4a$var$handleGlobalPointerEvent);
	};
}
function $e969f22b6713ca4a$export$ae780daf29e6d456(props) {
	let { onHoverStart, onHoverChange, onHoverEnd, isDisabled } = props;
	let [isHovered, setHovered] = (0, import_react.useState)(false);
	let state = (0, import_react.useRef)({
		isHovered: false,
		ignoreEmulatedMouseEvents: false,
		pointerType: "",
		target: null
	}).current;
	(0, import_react.useEffect)($e969f22b6713ca4a$var$setupGlobalTouchEvents, []);
	let { addGlobalListener, removeAllGlobalListeners } = $48a7d519b337145d$export$4eaf04e54aa8eed6();
	let { hoverProps, triggerHoverEnd } = (0, import_react.useMemo)(() => {
		let triggerHoverStart = (event, pointerType) => {
			state.pointerType = pointerType;
			if (isDisabled || pointerType === "touch" || state.isHovered || !$23f2114a1b82827e$export$4282f70798064fe0(event.currentTarget, $23f2114a1b82827e$export$e58f029f0fbfdb29(event))) return;
			state.isHovered = true;
			let target = event.currentTarget;
			state.target = target;
			addGlobalListener($d447af545b77c9f1$export$b204af158042fbac($23f2114a1b82827e$export$e58f029f0fbfdb29(event)), "pointerover", (e) => {
				if (state.isHovered && state.target && !$23f2114a1b82827e$export$4282f70798064fe0(state.target, $23f2114a1b82827e$export$e58f029f0fbfdb29(e))) triggerHoverEnd(e, e.pointerType);
			}, { capture: true });
			if (onHoverStart) onHoverStart({
				type: "hoverstart",
				target,
				pointerType
			});
			if (onHoverChange) onHoverChange(true);
			setHovered(true);
		};
		let triggerHoverEnd = (event, pointerType) => {
			let target = state.target;
			state.pointerType = "";
			state.target = null;
			if (pointerType === "touch" || !state.isHovered || !target) return;
			state.isHovered = false;
			removeAllGlobalListeners();
			if (onHoverEnd) onHoverEnd({
				type: "hoverend",
				target,
				pointerType
			});
			if (onHoverChange) onHoverChange(false);
			setHovered(false);
		};
		let hoverProps = {};
		if (typeof PointerEvent !== "undefined") {
			hoverProps.onPointerEnter = (e) => {
				if ($e969f22b6713ca4a$var$globalIgnoreEmulatedMouseEvents && e.pointerType === "mouse") return;
				triggerHoverStart(e, e.pointerType);
			};
			hoverProps.onPointerLeave = (e) => {
				if (!isDisabled && $23f2114a1b82827e$export$4282f70798064fe0(e.currentTarget, $23f2114a1b82827e$export$e58f029f0fbfdb29(e))) triggerHoverEnd(e, e.pointerType);
			};
		}
		return {
			hoverProps,
			triggerHoverEnd
		};
	}, [
		onHoverStart,
		onHoverChange,
		onHoverEnd,
		isDisabled,
		state,
		addGlobalListener,
		removeAllGlobalListeners
	]);
	(0, import_react.useEffect)(() => {
		if (isDisabled) triggerHoverEnd({ currentTarget: state.target }, state.pointerType);
	}, [isDisabled]);
	return {
		hoverProps,
		isHovered
	};
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-active-press.js
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
function E$1(e) {
	let t = e.width / 2, n = e.height / 2;
	return {
		top: e.clientY - n,
		right: e.clientX + t,
		bottom: e.clientY + n,
		left: e.clientX - t
	};
}
function P$1(e, t) {
	return !(!e || !t || e.right < t.left || e.left > t.right || e.bottom < t.top || e.top > t.bottom);
}
function w$1({ disabled: e = !1 } = {}) {
	let t = (0, import_react.useRef)(null), [n, l] = (0, import_react.useState)(!1), r = p$2(), o = o$4(() => {
		t.current = null, l(!1), r.dispose();
	}), f = o$4((s) => {
		if (r.dispose(), t.current === null) {
			t.current = s.currentTarget, l(!0);
			{
				let i = l$3(s.currentTarget);
				r.addEventListener(i, "pointerup", o, !1), r.addEventListener(i, "pointermove", (c) => {
					if (t.current) l(P$1(E$1(c), t.current.getBoundingClientRect()));
				}, !1), r.addEventListener(i, "pointercancel", o, !1);
			}
		}
	});
	return {
		pressed: n,
		pressProps: e ? {} : {
			onPointerDown: f,
			onPointerUp: o,
			onClick: o
		}
	};
}
//#endregion
//#region node_modules/@headlessui/react/dist/internal/id.js
var e$1 = (0, import_react.createContext)(void 0);
function u$3() {
	return (0, import_react.useContext)(e$1);
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/bugs.js
function s$4(l) {
	let e = l.parentElement, t = null;
	for (; e && !a$5(e);) E$3(e) && (t = e), e = e.parentElement;
	let i = (e == null ? void 0 : e.getAttribute("disabled")) === "";
	return i && r$1(t) ? !1 : i;
}
function r$1(l) {
	if (!l) return !1;
	let e = l.previousElementSibling;
	for (; e !== null;) {
		if (E$3(e)) return !1;
		e = e.previousElementSibling;
	}
	return !0;
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/label/label.js
var L$1 = (0, import_react.createContext)(null);
L$1.displayName = "LabelContext";
function C$1() {
	let n = (0, import_react.useContext)(L$1);
	if (n === null) {
		let l = /* @__PURE__ */ new Error("You used a <Label /> component, but it is not inside a relevant parent.");
		throw Error.captureStackTrace && Error.captureStackTrace(l, C$1), l;
	}
	return n;
}
function N(n) {
	var a, e, o;
	let l = (e = (a = (0, import_react.useContext)(L$1)) == null ? void 0 : a.value) != null ? e : void 0;
	return ((o = n == null ? void 0 : n.length) != null ? o : 0) > 0 ? [l, ...n].filter(Boolean).join(" ") : l;
}
function V$1({ inherit: n = !1 } = {}) {
	let l = N(), [a, e] = (0, import_react.useState)([]), o = n ? [l, ...a].filter(Boolean) : a;
	return [o.length > 0 ? o.join(" ") : void 0, (0, import_react.useMemo)(() => function(t) {
		let p = o$4((i) => (e((u) => [...u, i]), () => e((u) => {
			let d = u.slice(), f = d.indexOf(i);
			return f !== -1 && d.splice(f, 1), d;
		}))), b = (0, import_react.useMemo)(() => ({
			register: p,
			slot: t.slot,
			name: t.name,
			props: t.props,
			value: t.value
		}), [
			p,
			t.slot,
			t.name,
			t.props,
			t.value
		]);
		return import_react.createElement(L$1.Provider, { value: b }, t.children);
	}, [e])];
}
var G$1 = "label";
function U$1(n, l) {
	var y;
	let a = (0, import_react$1.useId)(), e = C$1(), o = u$3(), T = a$6(), { id: t = `headlessui-label-${a}`, htmlFor: p = o != null ? o : (y = e.props) == null ? void 0 : y.htmlFor, passive: b = !1, ...i } = n, u = y$2(l);
	n$2(() => e.register(t), [t, e.register]);
	let d = o$4((s) => {
		let g = s.currentTarget;
		if (!(s.target !== s.currentTarget && L$2(s.target)) && (m$2(g) && s.preventDefault(), e.props && "onClick" in e.props && typeof e.props.onClick == "function" && e.props.onClick(s), m$2(g))) {
			let r = document.getElementById(g.htmlFor);
			if (r) {
				let E = r.getAttribute("disabled");
				if (E === "true" || E === "") return;
				let x = r.getAttribute("aria-disabled");
				if (x === "true" || x === "") return;
				(l$4(r) && (r.type === "file" || r.type === "radio" || r.type === "checkbox") || r.role === "radio" || r.role === "checkbox" || r.role === "switch") && r.click(), r.focus({ preventScroll: !0 });
			}
		}
	}), f = n$3({
		...e.slot,
		disabled: T || !1
	}), c = {
		ref: u,
		...e.props,
		id: t,
		htmlFor: p,
		onClick: d
	};
	return b && ("onClick" in c && (delete c.htmlFor, delete c.onClick), "onClick" in i && delete i.onClick), K$1()({
		ourProps: c,
		theirProps: i,
		slot: f,
		defaultTag: p ? G$1 : "div",
		name: e.name || "Label"
	});
}
var j = Y$1(U$1);
Object.assign(j, {});
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-element-size.js
function h$2(i) {
	if (i === null) return {
		width: 0,
		height: 0
	};
	let { width: t, height: e } = i.getBoundingClientRect();
	return {
		width: t,
		height: e
	};
}
function w(i, t, e = !1) {
	let [r, f] = (0, import_react.useState)(() => h$2(t));
	return n$2(() => {
		if (!t || !i) return;
		let n = o$5();
		return n.requestAnimationFrame(function s() {
			n.requestAnimationFrame(s), f((u) => {
				let o = h$2(t);
				return o.width === u.width && o.height === u.height ? u : o;
			});
		}), () => {
			n.dispose();
		};
	}, [t, i]), e ? {
		width: `${r.width}px`,
		height: `${r.height}px`
	} : r;
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/mouse.js
var g = ((f) => (f[f.Left = 0] = "Left", f[f.Right = 2] = "Right", f))(g || {});
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-handle-toggle.js
function s$3(t) {
	let r = (0, import_react.useRef)(null);
	return {
		onPointerDown: o$4((e) => {
			r.current = e.pointerType, !s$4(e.currentTarget) && e.pointerType === "mouse" && e.button === g.Left && (e.preventDefault(), t(e));
		}),
		onClick: o$4((e) => {
			r.current !== "mouse" && (s$4(e.currentTarget) || t(e));
		})
	};
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-quick-release.js
var H = ((e) => (e[e.Ignore = 0] = "Ignore", e[e.Select = 1] = "Select", e[e.Close = 2] = "Close", e))(H || {});
var S$1 = {
	Ignore: { kind: 0 },
	Select: (r) => ({
		kind: 1,
		target: r
	}),
	Close: { kind: 2 }
}, M$1 = 200, f$1 = 5;
function L(r, { trigger: n, action: T, close: e, select: p }) {
	let l = (0, import_react.useRef)(null), i = (0, import_react.useRef)(null), u = (0, import_react.useRef)(null);
	i$1(r && n !== null, "pointerdown", (t) => {
		o$6(t == null ? void 0 : t.target) && n != null && n.contains(t.target) && (i.current = t.x, u.current = t.y, l.current = t.timeStamp);
	}), i$1(r && n !== null, "pointerup", (t) => {
		var s, m;
		let c = l.current;
		if (c === null || (l.current = null, !i$2(t.target)) || Math.abs(t.x - ((s = i.current) != null ? s : t.x)) < f$1 && Math.abs(t.y - ((m = u.current) != null ? m : t.y)) < f$1) return;
		let a = T(t);
		switch (a.kind) {
			case 0: return;
			case 1:
				t.timeStamp - c > M$1 && (p(a.target), e());
				break;
			case 2:
				e();
				break;
		}
	}, { capture: !0 });
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-resolve-button-type.js
function e(t, u) {
	return (0, import_react.useMemo)(() => {
		var n;
		if (t.type) return t.type;
		let r = (n = t.as) != null ? n : "button";
		if (typeof r == "string" && r.toLowerCase() === "button" || (u == null ? void 0 : u.tagName) === "BUTTON" && !u.hasAttribute("type")) return "button";
	}, [
		t.type,
		t.as,
		u
	]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-tracked-pointer.js
function t$1(e) {
	return [e.screenX, e.screenY];
}
function u$2() {
	let e = (0, import_react.useRef)([-1, -1]);
	return {
		wasMoved(r) {
			let n = t$1(r);
			return e.current[0] === n[0] && e.current[1] === n[1] ? !1 : (e.current = n, !0);
		},
		update(r) {
			e.current = t$1(r);
		}
	};
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-tree-walker.js
function F$1(c, { container: e, accept: t, walk: r }) {
	let o = (0, import_react.useRef)(t), l = (0, import_react.useRef)(r);
	(0, import_react.useEffect)(() => {
		o.current = t, l.current = r;
	}, [t, r]), n$2(() => {
		if (!e || !c) return;
		let n = l$3(e);
		if (!n) return;
		let f = o.current, p = l.current, i = Object.assign((m) => f(m), { acceptNode: f }), u = n.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, i, !1);
		for (; u.nextNode();) p(u.currentNode);
	}, [
		e,
		c,
		o,
		l
	]);
}
//#endregion
//#region node_modules/@headlessui/react/dist/internal/floating.js
var y$1 = (0, import_react.createContext)({
	styles: void 0,
	setReference: () => {},
	setFloating: () => {},
	getReferenceProps: () => ({}),
	getFloatingProps: () => ({}),
	slot: {}
});
y$1.displayName = "FloatingContext";
var $$1 = (0, import_react.createContext)(null);
$$1.displayName = "PlacementContext";
function ye$1(e) {
	return (0, import_react.useMemo)(() => e ? typeof e == "string" ? { to: e } : e : null, [e]);
}
function Fe() {
	return (0, import_react.useContext)(y$1).setReference;
}
function be() {
	return (0, import_react.useContext)(y$1).getReferenceProps;
}
function Te() {
	let { getFloatingProps: e, slot: t } = (0, import_react.useContext)(y$1);
	return (0, import_react.useCallback)((...n) => Object.assign({}, e(...n), { "data-anchor": t.anchor }), [e, t]);
}
function Re(e = null) {
	e === !1 && (e = null), typeof e == "string" && (e = { to: e });
	let t = (0, import_react.useContext)($$1), n = (0, import_react.useMemo)(() => e, [JSON.stringify(e, (l, o) => {
		var u;
		return (u = o == null ? void 0 : o.outerHTML) != null ? u : o;
	})]);
	n$2(() => {
		t?.(n != null ? n : null);
	}, [t, n]);
	let r = (0, import_react.useContext)(y$1);
	return (0, import_react.useMemo)(() => [r.setFloating, e ? r.styles : {}], [
		r.setFloating,
		e,
		r.styles
	]);
}
var D$1 = 4;
function Ae({ children: e, enabled: t = !0 }) {
	let [n, r] = (0, import_react.useState)(null), [l, o] = (0, import_react.useState)(0), u = (0, import_react.useRef)(null), [f, s] = (0, import_react.useState)(null);
	ce(f);
	let i = t && n !== null && f !== null, { to: F = "bottom", gap: E = 0, offset: A = 0, padding: c = 0, inner: h } = ge(n, f), [a, p = "center"] = F.split(" ");
	n$2(() => {
		i && o(0);
	}, [i]);
	let { refs: b, floatingStyles: S, context: g } = useFloating({
		open: i,
		placement: a === "selection" ? p === "center" ? "bottom" : `bottom-${p}` : p === "center" ? `${a}` : `${a}-${p}`,
		strategy: "absolute",
		transform: !1,
		middleware: [
			offset({
				mainAxis: a === "selection" ? 0 : E,
				crossAxis: A
			}),
			shift({ padding: c }),
			a !== "selection" && flip({ padding: c }),
			a === "selection" && h ? inner({
				...h,
				padding: c,
				overflowRef: u,
				offset: l,
				minItemsVisible: D$1,
				referenceOverflowThreshold: c,
				onFallbackChange(P) {
					var L, N;
					if (!P) return;
					let d = g.elements.floating;
					if (!d) return;
					let M = parseFloat(getComputedStyle(d).scrollPaddingBottom) || 0, I = Math.min(D$1, d.childElementCount), W = 0, B = 0;
					for (let m of (N = (L = g.elements.floating) == null ? void 0 : L.childNodes) != null ? N : []) if (n$4(m)) {
						let x = m.offsetTop, k = x + m.clientHeight + M, H = d.scrollTop, U = H + d.clientHeight;
						if (x >= H && k <= U) I--;
						else {
							B = Math.max(0, Math.min(k, U) - Math.max(x, H)), W = m.clientHeight;
							break;
						}
					}
					I >= 1 && o((m) => {
						let x = W * I - B + M;
						return m >= x ? m : x;
					});
				}
			}) : null,
			size({
				padding: c,
				apply({ availableWidth: P, availableHeight: d, elements: M }) {
					Object.assign(M.floating.style, {
						overflow: "auto",
						maxWidth: `${P}px`,
						maxHeight: `min(var(--anchor-max-height, 100vh), ${d}px)`
					});
				}
			})
		].filter(Boolean),
		whileElementsMounted: autoUpdate
	}), [w = a, V = p] = g.placement.split("-");
	a === "selection" && (w = "selection");
	let G = (0, import_react.useMemo)(() => ({ anchor: [w, V].filter(Boolean).join(" ") }), [w, V]), { getReferenceProps: Q, getFloatingProps: X } = useInteractions([useInnerOffset(g, {
		overflowRef: u,
		onChange: o
	})]), Y = o$4((P) => {
		s(P), b.setFloating(P);
	});
	return import_react.createElement($$1.Provider, { value: r }, import_react.createElement(y$1.Provider, { value: {
		setFloating: Y,
		setReference: b.setReference,
		styles: S,
		getReferenceProps: Q,
		getFloatingProps: X,
		slot: G
	} }, e));
}
function ce(e) {
	n$2(() => {
		if (!e) return;
		let t = new MutationObserver(() => {
			let n = window.getComputedStyle(e).maxHeight, r = parseFloat(n);
			if (isNaN(r)) return;
			let l = parseInt(n);
			isNaN(l) || r !== l && (e.style.maxHeight = `${Math.ceil(r)}px`);
		});
		return t.observe(e, {
			attributes: !0,
			attributeFilter: ["style"]
		}), () => {
			t.disconnect();
		};
	}, [e]);
}
function ge(e, t) {
	var o, u, f;
	let n = O$1((o = e == null ? void 0 : e.gap) != null ? o : "var(--anchor-gap, 0)", t), r = O$1((u = e == null ? void 0 : e.offset) != null ? u : "var(--anchor-offset, 0)", t), l = O$1((f = e == null ? void 0 : e.padding) != null ? f : "var(--anchor-padding, 0)", t);
	return {
		...e,
		gap: n,
		offset: r,
		padding: l
	};
}
function O$1(e, t, n = void 0) {
	let r = p$2(), l = o$4((s, i) => {
		if (s == null) return [n, null];
		if (typeof s == "number") return [s, null];
		if (typeof s == "string") {
			if (!i) return [n, null];
			let F = J$1(s, i);
			return [F, (E) => {
				let A = q$1(s);
				{
					let c = A.map((h) => window.getComputedStyle(i).getPropertyValue(h));
					r.requestAnimationFrame(function h() {
						r.nextFrame(h);
						let a = !1;
						for (let [b, S] of A.entries()) {
							let g = window.getComputedStyle(i).getPropertyValue(S);
							if (c[b] !== g) {
								c[b] = g, a = !0;
								break;
							}
						}
						if (!a) return;
						let p = J$1(s, i);
						F !== p && (E(p), F = p);
					});
				}
				return r.dispose;
			}];
		}
		return [n, null];
	}), o = (0, import_react.useMemo)(() => l(e, t)[0], [e, t]), [u = o, f] = (0, import_react.useState)();
	return n$2(() => {
		let [s, i] = l(e, t);
		if (f(s), !!i) return i(f);
	}, [e, t]), u;
}
function q$1(e) {
	let t = /var\((.*)\)/.exec(e);
	if (t) {
		let n = t[1].indexOf(",");
		if (n === -1) return [t[1]];
		let r = t[1].slice(0, n).trim(), l = t[1].slice(n + 1).trim();
		return l ? [r, ...q$1(l)] : [r];
	}
	return [];
}
function J$1(e, t) {
	let n = document.createElement("div");
	t.appendChild(n), n.style.setProperty("margin-top", "0px", "important"), n.style.setProperty("margin-top", e, "important");
	let r = parseFloat(window.getComputedStyle(n).marginTop) || 0;
	return t.removeChild(n), r;
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/calculate-active-index.js
function u$1(l) {
	throw new Error("Unexpected object: " + l);
}
var c$2 = ((i) => (i[i.First = 0] = "First", i[i.Previous = 1] = "Previous", i[i.Next = 2] = "Next", i[i.Last = 3] = "Last", i[i.Specific = 4] = "Specific", i[i.Nothing = 5] = "Nothing", i))(c$2 || {});
function f(l, n) {
	let t = n.resolveItems();
	if (t.length <= 0) return null;
	let r = n.resolveActiveIndex(), s = r != null ? r : -1;
	switch (l.focus) {
		case 0:
			for (let e = 0; e < t.length; ++e) if (!n.resolveDisabled(t[e], e, t)) return e;
			return r;
		case 1:
			s === -1 && (s = t.length);
			for (let e = s - 1; e >= 0; --e) if (!n.resolveDisabled(t[e], e, t)) return e;
			return r;
		case 2:
			for (let e = s + 1; e < t.length; ++e) if (!n.resolveDisabled(t[e], e, t)) return e;
			return r;
		case 3:
			for (let e = t.length - 1; e >= 0; --e) if (!n.resolveDisabled(t[e], e, t)) return e;
			return r;
		case 4:
			for (let e = 0; e < t.length; ++e) if (n.resolveId(t[e], e, t) === l.id) return e;
			return r;
		case 5: return null;
		default: u$1(l);
	}
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/element-movement.js
var c$1 = {
	Idle: { kind: "Idle" },
	Tracked: (e) => ({
		kind: "Tracked",
		position: e
	}),
	Moved: { kind: "Moved" }
};
function a$2(e) {
	let t = e.getBoundingClientRect();
	return `${t.x},${t.y}`;
}
function p$1(e, t, i) {
	let n = o$5();
	if (t.kind === "Tracked") {
		let o = function() {
			d !== a$2(e) && (n.dispose(), i());
		};
		let { position: d } = t, s = new ResizeObserver(o);
		s.observe(e), n.add(() => s.disconnect()), n.addEventListener(window, "scroll", o, { passive: !0 }), n.addEventListener(window, "resize", o);
	}
	return () => n.dispose();
}
//#endregion
//#region node_modules/@headlessui/react/dist/utils/get-text-value.js
var a$1 = /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;
function o$1(e) {
	var l, n;
	let i = (l = e.innerText) != null ? l : "", t = e.cloneNode(!0);
	if (!n$4(t)) return i;
	let u = !1;
	for (let f of t.querySelectorAll("[hidden],[aria-hidden],[role=\"img\"]")) f.remove(), u = !0;
	let r = u ? (n = t.innerText) != null ? n : "" : i;
	return a$1.test(r) && (r = r.replace(a$1, "")), r;
}
function F(e) {
	let i = e.getAttribute("aria-label");
	if (typeof i == "string") return i.trim();
	let t = e.getAttribute("aria-labelledby");
	if (t) {
		let u = t.split(" ").map((r) => {
			let l = document.getElementById(r);
			if (l) {
				let n = l.getAttribute("aria-label");
				return typeof n == "string" ? n.trim() : o$1(l).trim();
			}
			return null;
		}).filter(Boolean);
		if (u.length > 0) return u.join(", ");
	}
	return o$1(e).trim();
}
//#endregion
//#region node_modules/@headlessui/react/dist/hooks/use-text-value.js
function s$2(c) {
	let t = (0, import_react.useRef)(""), r = (0, import_react.useRef)("");
	return o$4(() => {
		let e = c.current;
		if (!e) return "";
		let u = e.innerText;
		if (t.current === u) return r.current;
		let n = F(e).trim().toLowerCase();
		return t.current = u, r.current = n, n;
	});
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/menu/menu-machine.js
var y = Object.defineProperty;
var M = (e, i, t) => i in e ? y(e, i, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: t
}) : e[i] = t;
var S = (e, i, t) => (M(e, typeof i != "symbol" ? i + "" : i, t), t);
var P = ((t) => (t[t.Open = 0] = "Open", t[t.Closed = 1] = "Closed", t))(P || {}), D = ((t) => (t[t.Pointer = 0] = "Pointer", t[t.Other = 1] = "Other", t))(D || {}), C = ((o) => (o[o.OpenMenu = 0] = "OpenMenu", o[o.CloseMenu = 1] = "CloseMenu", o[o.GoToItem = 2] = "GoToItem", o[o.Search = 3] = "Search", o[o.ClearSearch = 4] = "ClearSearch", o[o.RegisterItems = 5] = "RegisterItems", o[o.UnregisterItems = 6] = "UnregisterItems", o[o.SetButtonElement = 7] = "SetButtonElement", o[o.SetItemsElement = 8] = "SetItemsElement", o[o.SortItems = 9] = "SortItems", o[o.MarkButtonAsMoved = 10] = "MarkButtonAsMoved", o))(C || {});
function x(e, i = (t) => t) {
	let t = e.activeItemIndex !== null ? e.items[e.activeItemIndex] : null, n = G$2(i(e.items.slice()), (s) => s.dataRef.current.domRef.current), r = t ? n.indexOf(t) : null;
	return r === -1 && (r = null), {
		items: n,
		activeItemIndex: r
	};
}
var k$1 = {
	[1](e) {
		if (e.menuState === 1) return e;
		let i = e.buttonElement ? c$1.Tracked(a$2(e.buttonElement)) : e.buttonPositionState;
		return {
			...e,
			activeItemIndex: null,
			pendingFocus: { focus: c$2.Nothing },
			menuState: 1,
			buttonPositionState: i
		};
	},
	[0](e, i) {
		return e.menuState === 0 ? e : {
			...e,
			__demoMode: !1,
			pendingFocus: i.focus,
			menuState: 0,
			buttonPositionState: c$1.Idle
		};
	},
	[2]: (e, i) => {
		var s, l, a, I, f$3;
		if (e.menuState === 1) return e;
		let t = {
			...e,
			searchQuery: "",
			activationTrigger: (s = i.trigger) != null ? s : 1,
			__demoMode: !1
		};
		if (i.focus === c$2.Nothing) return {
			...t,
			activeItemIndex: null
		};
		if (i.focus === c$2.Specific) return {
			...t,
			activeItemIndex: e.items.findIndex((d) => d.id === i.id)
		};
		if (i.focus === c$2.Previous) {
			let d = e.activeItemIndex;
			if (d !== null) {
				let o = e.items[d].dataRef.current.domRef, c = f(i, {
					resolveItems: () => e.items,
					resolveActiveIndex: () => e.activeItemIndex,
					resolveId: (u) => u.id,
					resolveDisabled: (u) => u.dataRef.current.disabled
				});
				if (c !== null) {
					let u = e.items[c].dataRef.current.domRef;
					if (((l = o.current) == null ? void 0 : l.previousElementSibling) === u.current || ((a = u.current) == null ? void 0 : a.previousElementSibling) === null) return {
						...t,
						activeItemIndex: c
					};
				}
			}
		} else if (i.focus === c$2.Next) {
			let d = e.activeItemIndex;
			if (d !== null) {
				let o = e.items[d].dataRef.current.domRef, c = f(i, {
					resolveItems: () => e.items,
					resolveActiveIndex: () => e.activeItemIndex,
					resolveId: (u) => u.id,
					resolveDisabled: (u) => u.dataRef.current.disabled
				});
				if (c !== null) {
					let u = e.items[c].dataRef.current.domRef;
					if (((I = o.current) == null ? void 0 : I.nextElementSibling) === u.current || ((f$3 = u.current) == null ? void 0 : f$3.nextElementSibling) === null) return {
						...t,
						activeItemIndex: c
					};
				}
			}
		}
		let n = x(e), r = f(i, {
			resolveItems: () => n.items,
			resolveActiveIndex: () => n.activeItemIndex,
			resolveId: (d) => d.id,
			resolveDisabled: (d) => d.dataRef.current.disabled
		});
		return {
			...t,
			...n,
			activeItemIndex: r
		};
	},
	[3]: (e, i) => {
		let n = e.searchQuery !== "" ? 0 : 1, r = e.searchQuery + i.value.toLowerCase(), l = (e.activeItemIndex !== null ? e.items.slice(e.activeItemIndex + n).concat(e.items.slice(0, e.activeItemIndex + n)) : e.items).find((I) => {
			var f;
			return ((f = I.dataRef.current.textValue) == null ? void 0 : f.startsWith(r)) && !I.dataRef.current.disabled;
		}), a = l ? e.items.indexOf(l) : -1;
		return a === -1 || a === e.activeItemIndex ? {
			...e,
			searchQuery: r
		} : {
			...e,
			searchQuery: r,
			activeItemIndex: a,
			activationTrigger: 1
		};
	},
	[4](e) {
		return e.searchQuery === "" ? e : {
			...e,
			searchQuery: "",
			searchActiveItemIndex: null
		};
	},
	[5]: (e, i) => {
		let t = e.items.concat(i.items.map((r) => r)), n = e.activeItemIndex;
		return e.pendingFocus.focus !== c$2.Nothing && (n = f(e.pendingFocus, {
			resolveItems: () => t,
			resolveActiveIndex: () => e.activeItemIndex,
			resolveId: (r) => r.id,
			resolveDisabled: (r) => r.dataRef.current.disabled
		})), {
			...e,
			items: t,
			activeItemIndex: n,
			pendingFocus: { focus: c$2.Nothing },
			pendingShouldSort: !0
		};
	},
	[6]: (e, i) => {
		let t = e.items, n = [], r = new Set(i.items);
		for (let [s, l] of t.entries()) if (r.has(l.id) && (n.push(s), r.delete(l.id), r.size === 0)) break;
		if (n.length > 0) {
			t = t.slice();
			for (let s of n.reverse()) t.splice(s, 1);
		}
		return {
			...e,
			items: t,
			activationTrigger: 1
		};
	},
	[7]: (e, i) => e.buttonElement === i.element ? e : {
		...e,
		buttonElement: i.element
	},
	[8]: (e, i) => e.itemsElement === i.element ? e : {
		...e,
		itemsElement: i.element
	},
	[9]: (e) => e.pendingShouldSort ? {
		...e,
		...x(e),
		pendingShouldSort: !1
	} : e,
	[10](e) {
		return e.buttonPositionState.kind !== "Tracked" ? e : {
			...e,
			buttonPositionState: c$1.Moved
		};
	}
};
var h$1 = class h$1 extends T$2 {
	constructor(t) {
		super(t);
		S(this, "actions", {
			registerItem: k$3(() => {
				let t = [], n = /* @__PURE__ */ new Set();
				return [(r, s) => {
					n.has(s) || (n.add(s), t.push({
						id: r,
						dataRef: s
					}));
				}, () => (n.clear(), this.send({
					type: 5,
					items: t.splice(0)
				}))];
			}),
			unregisterItem: k$3(() => {
				let t = [];
				return [(n) => t.push(n), () => this.send({
					type: 6,
					items: t.splice(0)
				})];
			})
		});
		S(this, "selectors", {
			activeDescendantId(t) {
				var s;
				let n = t.activeItemIndex, r = t.items;
				return n === null || (s = r[n]) == null ? void 0 : s.id;
			},
			isActive(t, n) {
				var l;
				let r = t.activeItemIndex, s = t.items;
				return r !== null ? ((l = s[r]) == null ? void 0 : l.id) === n : !1;
			},
			shouldScrollIntoView(t, n) {
				return t.__demoMode || t.menuState !== 0 || t.activationTrigger === 0 ? !1 : this.isActive(t, n);
			},
			didButtonMove(t) {
				return t.buttonPositionState.kind === "Moved";
			}
		});
		this.on(5, () => {
			this.disposables.requestAnimationFrame(() => {
				this.send({ type: 9 });
			});
		});
		{
			let n = this.state.id, r = x$1.get(null);
			this.disposables.add(r.on(k$4.Push, (s) => {
				!r.selectors.isTop(s, n) && this.state.menuState === 0 && this.send({ type: 1 });
			})), this.on(0, () => r.actions.push(n)), this.on(1, () => r.actions.pop(n));
		}
		this.disposables.group((n) => {
			this.on(1, (r) => {
				r.buttonElement && (n.dispose(), n.add(p$1(r.buttonElement, r.buttonPositionState, () => {
					this.send({ type: 10 });
				})));
			});
		});
	}
	static new({ id: t, __demoMode: n = !1 }) {
		return new h$1({
			id: t,
			__demoMode: n,
			menuState: n ? 0 : 1,
			buttonElement: null,
			itemsElement: null,
			items: [],
			searchQuery: "",
			activeItemIndex: null,
			activationTrigger: 1,
			pendingShouldSort: !1,
			pendingFocus: { focus: c$2.Nothing },
			buttonPositionState: c$1.Idle
		});
	}
	reduce(t, n) {
		return u$4(n.type, k$1, t, n);
	}
};
//#endregion
//#region node_modules/@headlessui/react/dist/components/menu/menu-machine-glue.js
var a = (0, import_react.createContext)(null);
function p(t) {
	let n = (0, import_react.useContext)(a);
	if (n === null) {
		let e = /* @__PURE__ */ new Error(`<${t} /> is missing a parent <Menu /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(e, s$1), e;
	}
	return n;
}
function s$1({ id: t, __demoMode: n = !1 }) {
	let e = (0, import_react.useMemo)(() => h$1.new({
		id: t,
		__demoMode: n
	}), []);
	return c$3(() => e.dispose()), e;
}
//#endregion
//#region node_modules/@headlessui/react/dist/components/menu/menu.js
var Ze = import_react.Fragment;
function et(m, y) {
	let l = (0, import_react$1.useId)(), { __demoMode: a$8 = !1, ...p } = m, s = s$1({
		id: l,
		__demoMode: a$8
	}), [n, M, f] = S$2(s, (d) => [
		d.menuState,
		d.itemsElement,
		d.buttonElement
	]), _ = y$2(y), o = x$1.get(null);
	k$5(S$2(o, (0, import_react.useCallback)((d) => o.selectors.isTop(d, l), [o, l])), [f, M], (d, T) => {
		var P;
		s.send({ type: C.CloseMenu }), H$1(T, I.Loose) || (d.preventDefault(), (P = s.state.buttonElement) == null || P.focus());
	});
	let I$1 = o$4(() => {
		s.send({ type: C.CloseMenu });
	}), b = n$3({
		open: n === P.Open,
		close: I$1
	}), i = { ref: _ }, g = K$1();
	return import_react.createElement(Ae, null, import_react.createElement(a.Provider, { value: s }, import_react.createElement(c$4, { value: u$4(n, {
		[P.Open]: i$3.Open,
		[P.Closed]: i$3.Closed
	}) }, g({
		ourProps: i,
		theirProps: p,
		slot: b,
		defaultTag: Ze,
		name: "Menu"
	}))));
}
var tt = "button";
function ot(m, y) {
	let l = p("Menu.Button"), a = (0, import_react$1.useId)(), { id: p$5 = `headlessui-menu-button-${a}`, disabled: s = !1, autoFocus: n = !1, ...M } = m, f = (0, import_react.useRef)(null), _ = be(), o = y$2(y, f, Fe(), o$4((t) => l.send({
		type: C.SetButtonElement,
		element: t
	}))), F = o$4((t) => {
		switch (t.key) {
			case o$7.Space:
			case o$7.Enter:
			case o$7.ArrowDown:
				t.preventDefault(), t.stopPropagation(), l.send({
					type: C.OpenMenu,
					focus: { focus: c$2.First }
				});
				break;
			case o$7.ArrowUp:
				t.preventDefault(), t.stopPropagation(), l.send({
					type: C.OpenMenu,
					focus: { focus: c$2.Last }
				});
				break;
		}
	}), I = o$4((t) => {
		switch (t.key) {
			case o$7.Space:
				t.preventDefault();
				break;
		}
	}), [b, i, g] = S$2(l, (t) => [
		t.menuState,
		t.buttonElement,
		t.itemsElement
	]);
	L(b === P.Open, {
		trigger: i,
		action: (0, import_react.useCallback)((t) => {
			if (i != null && i.contains(t.target)) return S$1.Ignore;
			let S = t.target.closest("[role=\"menuitem\"]:not([data-disabled])");
			return n$4(S) ? S$1.Select(S) : g != null && g.contains(t.target) ? S$1.Ignore : S$1.Close;
		}, [i, g]),
		close: (0, import_react.useCallback)(() => l.send({ type: C.CloseMenu }), []),
		select: (0, import_react.useCallback)((t) => t.click(), [])
	});
	let T = s$3((t) => {
		var S;
		s || (b === P.Open ? ((0, import_react_dom.flushSync)(() => l.send({ type: C.CloseMenu })), (S = f.current) == null || S.focus({ preventScroll: !0 })) : (t.preventDefault(), l.send({
			type: C.OpenMenu,
			focus: { focus: c$2.Nothing },
			trigger: D.Pointer
		})));
	}), { isFocusVisible: P$2, focusProps: L$3 } = $0c4a58759813079a$export$4e328f61c538687f({ autoFocus: n }), { isHovered: O, hoverProps: v } = $e969f22b6713ca4a$export$ae780daf29e6d456({ isDisabled: s }), { pressed: D$3, pressProps: U } = w$1({ disabled: s }), H = n$3({
		open: b === P.Open,
		active: D$3 || b === P.Open,
		disabled: s,
		hover: O,
		focus: P$2,
		autofocus: n
	}), G = V$2(_(), {
		ref: o,
		id: p$5,
		type: e(m, f.current),
		"aria-haspopup": "menu",
		"aria-controls": g == null ? void 0 : g.id,
		"aria-expanded": b === P.Open,
		disabled: s || void 0,
		autoFocus: n,
		onKeyDown: F,
		onKeyUp: I
	}, T, L$3, v, U);
	return K$1()({
		ourProps: G,
		theirProps: M,
		slot: H,
		defaultTag: tt,
		name: "Menu.Button"
	});
}
var nt = "div", rt = A.RenderStrategy | A.Static;
function at(m, y) {
	let l = (0, import_react$1.useId)(), { id: a = `headlessui-menu-items-${l}`, anchor: p$6, portal: s = !1, modal: n = !0, transition: M = !1, ...f } = m, _ = ye$1(p$6), o = p("Menu.Items"), [F, I] = Re(_), b = Te(), [i, g] = (0, import_react.useState)(null), d = y$2(y, _ ? F : null, o$4((e) => o.send({
		type: C.SetItemsElement,
		element: e
	})), g), [T, P$3] = S$2(o, (e) => [e.menuState, e.buttonElement]), L = u$5(P$3), O = u$5(i);
	_ && (s = !0);
	let v = u$6(), [D, U] = N$1(M, i, v !== null ? (v & i$3.Open) === i$3.Open : T === P.Open);
	p$3(D, P$3, () => {
		o.send({ type: C.CloseMenu });
	});
	let H = S$2(o, (e) => e.__demoMode);
	f$2(H ? !1 : n && T === P.Open, O);
	y$3(H ? !1 : n && T === P.Open, { allowed: (0, import_react.useCallback)(() => [P$3, i], [P$3, i]) });
	let S = S$2(o, o.selectors.didButtonMove) ? !1 : D;
	(0, import_react.useEffect)(() => {
		let e = i;
		e && T === P.Open && (d$1(e) || e.focus({ preventScroll: !0 }));
	}, [T, i]), F$1(T === P.Open, {
		container: i,
		accept(e) {
			return e.getAttribute("role") === "menuitem" ? NodeFilter.FILTER_REJECT : e.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT;
		},
		walk(e) {
			e.setAttribute("role", "none");
		}
	});
	let z = p$2(), le$1 = o$4((e) => {
		var N, Y, Z;
		switch (z.dispose(), e.key) {
			case o$7.Space: if (o.state.searchQuery !== "") return e.preventDefault(), e.stopPropagation(), o.send({
				type: C.Search,
				value: e.key
			});
			case o$7.Enter:
				if (e.preventDefault(), e.stopPropagation(), o.state.activeItemIndex !== null) {
					let { dataRef: de } = o.state.items[o.state.activeItemIndex];
					(Y = (N = de.current) == null ? void 0 : N.domRef.current) == null || Y.click();
				}
				o.send({ type: C.CloseMenu }), K$2(o.state.buttonElement);
				break;
			case o$7.ArrowDown: return e.preventDefault(), e.stopPropagation(), o.send({
				type: C.GoToItem,
				focus: c$2.Next
			});
			case o$7.ArrowUp: return e.preventDefault(), e.stopPropagation(), o.send({
				type: C.GoToItem,
				focus: c$2.Previous
			});
			case o$7.Home:
			case o$7.PageUp: return e.preventDefault(), e.stopPropagation(), o.send({
				type: C.GoToItem,
				focus: c$2.First
			});
			case o$7.End:
			case o$7.PageDown: return e.preventDefault(), e.stopPropagation(), o.send({
				type: C.GoToItem,
				focus: c$2.Last
			});
			case o$7.Escape:
				e.preventDefault(), e.stopPropagation(), (0, import_react_dom.flushSync)(() => o.send({ type: C.CloseMenu })), (Z = o.state.buttonElement) == null || Z.focus({ preventScroll: !0 });
				break;
			case o$7.Tab:
				e.preventDefault(), e.stopPropagation(), (0, import_react_dom.flushSync)(() => o.send({ type: C.CloseMenu })), R$2(o.state.buttonElement, e.shiftKey ? T$3.Previous : T$3.Next);
				break;
			default:
				e.key.length === 1 && (o.send({
					type: C.Search,
					value: e.key
				}), z.setTimeout(() => o.send({ type: C.ClearSearch }), 350));
				break;
		}
	}), pe = o$4((e) => {
		switch (e.key) {
			case o$7.Space:
				e.preventDefault();
				break;
		}
	}), ie = n$3({ open: T === P.Open }), ue = V$2(_ ? b() : {}, {
		"aria-activedescendant": S$2(o, o.selectors.activeDescendantId),
		"aria-labelledby": S$2(o, (e) => {
			var N;
			return (N = e.buttonElement) == null ? void 0 : N.id;
		}),
		id: a,
		onKeyDown: le$1,
		onKeyUp: pe,
		role: "menu",
		tabIndex: T === P.Open ? 0 : void 0,
		ref: d,
		style: {
			...f.style,
			...I,
			"--button-width": w(D, P$3, !0).width
		},
		...x$2(U)
	}), me = K$1();
	return import_react.createElement(le, {
		enabled: s ? m.static || D : !1,
		ownerDocument: L
	}, me({
		ourProps: ue,
		theirProps: f,
		slot: ie,
		defaultTag: nt,
		features: rt,
		visible: S,
		name: "Menu.Items"
	}));
}
var st = import_react.Fragment;
function lt(m, y) {
	let l = (0, import_react$1.useId)(), { id: a = `headlessui-menu-item-${l}`, disabled: p$7 = !1, ...s } = m, n = p("Menu.Item"), M = S$2(n, (t) => n.selectors.isActive(t, a)), f = (0, import_react.useRef)(null), _ = y$2(y, f), o = S$2(n, (t) => n.selectors.shouldScrollIntoView(t, a));
	n$2(() => {
		if (o) return o$5().requestAnimationFrame(() => {
			var t, S;
			(S = (t = f.current) == null ? void 0 : t.scrollIntoView) == null || S.call(t, { block: "nearest" });
		});
	}, [o, f]);
	let F = s$2(f), I = (0, import_react.useRef)({
		disabled: p$7,
		domRef: f,
		get textValue() {
			return F();
		}
	});
	n$2(() => {
		I.current.disabled = p$7;
	}, [I, p$7]), n$2(() => (n.actions.registerItem(a, I), () => n.actions.unregisterItem(a)), [I, a]);
	let b = o$4(() => {
		n.send({ type: C.CloseMenu });
	}), i = o$4((t) => {
		if (p$7) return t.preventDefault();
		n.send({ type: C.CloseMenu }), K$2(n.state.buttonElement);
	}), g = o$4(() => {
		if (p$7) return n.send({
			type: C.GoToItem,
			focus: c$2.Nothing
		});
		n.send({
			type: C.GoToItem,
			focus: c$2.Specific,
			id: a
		});
	}), d = u$2(), T = o$4((t) => d.update(t)), P = o$4((t) => {
		d.wasMoved(t) && (p$7 || M || n.send({
			type: C.GoToItem,
			focus: c$2.Specific,
			id: a,
			trigger: D.Pointer
		}));
	}), L = o$4((t) => {
		d.wasMoved(t) && (p$7 || M && n.state.activationTrigger === D.Pointer && n.send({
			type: C.GoToItem,
			focus: c$2.Nothing
		}));
	}), [O, v] = V$1(), [D$4, U] = H$2(), H = n$3({
		active: M,
		focus: M,
		disabled: p$7,
		close: b
	}), G = {
		id: a,
		ref: _,
		role: "menuitem",
		tabIndex: p$7 === !0 ? void 0 : -1,
		"aria-disabled": p$7 === !0 ? !0 : void 0,
		"aria-labelledby": O,
		"aria-describedby": D$4,
		disabled: void 0,
		onClick: i,
		onFocus: g,
		onPointerEnter: T,
		onMouseEnter: T,
		onPointerMove: P,
		onMouseMove: P,
		onPointerLeave: L,
		onMouseLeave: L
	}, w = K$1();
	return import_react.createElement(v, null, import_react.createElement(U, null, w({
		ourProps: G,
		theirProps: s,
		slot: H,
		defaultTag: st,
		name: "Menu.Item"
	})));
}
var pt = "div";
function it(m, y) {
	let [l, a] = V$1(), p = m, s = {
		ref: y,
		"aria-labelledby": l,
		role: "group"
	}, n = K$1();
	return import_react.createElement(a, null, n({
		ourProps: s,
		theirProps: p,
		slot: {},
		defaultTag: pt,
		name: "Menu.Section"
	}));
}
var ut = "header";
function mt(m, y) {
	let l = (0, import_react$1.useId)(), { id: a = `headlessui-menu-heading-${l}`, ...p } = m, s = C$1();
	n$2(() => s.register(a), [a, s.register]);
	let n = {
		id: a,
		ref: y,
		role: "presentation",
		...s.props
	};
	return K$1()({
		ourProps: n,
		theirProps: p,
		slot: {},
		defaultTag: ut,
		name: "Menu.Heading"
	});
}
var dt = "div";
function Tt(m, y) {
	let l = m, a = {
		ref: y,
		role: "separator"
	};
	return K$1()({
		ourProps: a,
		theirProps: l,
		slot: {},
		defaultTag: dt,
		name: "Menu.Separator"
	});
}
var ct = Y$1(et), ft = Y$1(ot), yt = Y$1(at), gt = Y$1(lt), Pt = Y$1(it), Et = Y$1(mt), Mt = Y$1(Tt), lo = Object.assign(ct, {
	Button: ft,
	Items: yt,
	Item: gt,
	Section: Pt,
	Heading: Et,
	Separator: Mt
});
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/BridgeNetworkSelectionView-BXhF9Ght.mjs
var import_jsx_runtime = require_jsx_runtime();
var U = ({ chains: o, appId: t, address: s, rpcConfig: c }) => Promise.all(o.map((async (o) => {
	let l = await createPublicClient({
		chain: o,
		transport: http(n$5(o, c, t))
	}).getBalance({ address: s }).catch((() => 0n)), d = null, h = E$2[o.id];
	if (h) {
		let { balance: e } = await n$6({
			address: s,
			chain: o,
			rpcConfig: c,
			appId: t,
			erc20Address: h
		});
		d = e;
	}
	return {
		balance: l,
		erc20Balance: d,
		erc20Address: h,
		chain: o
	};
}))), W = ({ balance: e, className: r, chain: a }) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(d$2, {
	className: r,
	$state: void 0,
	children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, {
		balance: e,
		chain: a
	})
}), z = ({ balance: e, chain: r }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Q, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(q, { chainId: "object" == typeof r ? r.id : "solana" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$7, { children: "object" == typeof r ? r.name : e$3(r) })] }), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(n$8, {
	isLoading: !1,
	isPulsing: !1,
	color: "gray",
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef$1, {}) }), e]
})] });
var Q = gt$1.div`
  display: flex;
  align-items: center;
`, V = gt$1.div`
  height: 0.75rem;
  width: 0.75rem;
  margin-right: 0.2rem;
`, q = gt$1(w$2)`
  height: 1.25rem;
  width: 1.25rem;
  display: inline-block;
  margin-right: 0.5rem;
  border-radius: 4px;
`;
var K = ({ options: e, onSelect: r, selected: a, className: o }) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(lo, {
	as: O,
	children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ft, {
		as: X,
		children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, {
			balance: a.balance,
			chain: a.chain
		}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(J, { height: 16 })]
	}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(yt, {
		as: Y,
		className: o,
		children: e.map(((e, a) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(gt, {
			as: G,
			onClick: () => r(a),
			children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(z, {
				balance: e.balance,
				chain: e.chain
			})
		}, a)))
	})]
});
var O = gt$1.div`
  width: 100%;
  position: relative;
`, Y = gt$1.div`
  width: 100%;
  margin-top: 0.5rem;
  position: absolute;
  background-color: var(--privy-color-background);
  border-radius: var(--privy-border-radius-md);
  overflow-x: hidden;
  overflow-y: auto;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  max-height: 11.75rem;

  && {
    border: solid 1px var(--privy-color-foreground-4);
  }

  z-index: 1;
`, G = gt$1.button`
  width: 100%;
  display: flex;
  justify-content: space-between;

  && {
    padding: 1rem;
  }

  :not(:last-child) {
    border-bottom: solid 1px var(--privy-color-foreground-4);
  }

  :hover {
    background: var(--privy-color-background-2);
  }
`, J = gt$1(ForwardRef)`
  height: 1rem;
  margin-left: 0.5rem;
`, X = gt$1.button`
  ${e$6}

  /* Push the chip all the way to the right */
  span {
    margin-left: auto;
  }

  ${J} {
    transition: rotate 100ms ease-in;
  }

  &[aria-expanded='true'] {
    ${J} {
      rotate: -180deg;
    }
  }
`;
var Z = ({ displayName: e, errorMessage: r, configuredFundingChain: a, formattedBalance: i, fundingAmount: n, fundingCurrency: b, fundingAmountInUsd: w, options: C, selectedOption: k, isPreparing: N, isSubmitting: B, addressToFund: T, fundingWalletAddress: S, onSubmit: A, onSelect: I, onAmountChange: $ }) => {
	let E = (0, import_react.useRef)(null);
	/*#__PURE__*/ return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$2, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$5, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$5, { children: "Transfer from another network" }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(r$2, { children: [
			"You need more funds on the",
			" ",
			"object" == typeof a ? a.name : e$3(a),
			" ",
			"network. Bridge from another blockchain network."
		] }),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(a$7, {
			style: { marginTop: "2rem" },
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(p$4, {
				onClick: () => E.current?.focus(),
				children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s$7, {
					ref: E,
					value: n,
					onChange: (e) => {
						let r = e.target.value;
						if (/^[0-9.]*$/.test(r) && r.split(".").length - 1 <= 1) {
							let e = /\.$/.test(r) ? "." : "", a = Number(r.replace(/\.$/, "") || "0");
							if (Number.isNaN(a)) return void $("0");
							$(a.toString() + e);
						}
					}
				}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(c$7, { children: b })]
			}), w && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(l$5, { children: w })]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$6, {
			style: { marginTop: "1.5rem" },
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$4, { children: "From" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$4, { children: n$1(S) })]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(K, {
			selected: {
				chain: k.chain,
				balance: k.isErc20Quote ? t$3({
					amount: k.erc20Balance ?? 0n,
					decimals: 6
				}) + " USDC" : c$6(k.balance, k.chain.nativeCurrency.symbol, 3, !0)
			},
			options: C.map((({ chain: e, balance: r, isErc20Quote: a, erc20Balance: o }) => ({
				chain: e,
				balance: a ? t$3({
					amount: o ?? 0n,
					decimals: 6
				}) + " USDC" : c$6(r, e.nativeCurrency.symbol, 3, !0)
			}))),
			onSelect: I
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(s$6, {
			style: { marginTop: "1.5rem" },
			children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$4, { children: "To" }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$4, { children: n$1(T) })]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(W, {
			chain: a,
			balance: i
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(e$2, {
			style: { marginTop: "1rem" },
			children: r
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(k$6, {
			style: { marginTop: "1rem" },
			loading: B || N,
			disabled: N || B,
			onClick: A,
			children: ["Confirm with ", e]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(s$5, {}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)(u$7, {})
	] });
};
//#endregion
export { Z as n, U as t };

//# sourceMappingURL=BridgeNetworkSelectionView-BXhF9Ght-D9E7aIBo.js.map