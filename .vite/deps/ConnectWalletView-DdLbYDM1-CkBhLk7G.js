import { c as __toESM, t as require_react } from "./react-FyEs_KFe.js";
import { t as require_jsx_runtime } from "./jsx-runtime-DlQpZDRJ.js";
import { C as le$1, v as g } from "./context-CwQoLGKR-k5GKgxbg.js";
import { Dt as X$1, J as D$1, O as gt, Pt as k, S as oe, Yt as i, Z as I, Zt as n$1, bn as l, ct as q, dt as require_lib, et as M, h as U, it as S, nt as O, o as I$1, q as A, ut as z } from "./useActiveWallet-CvmN8neg-C96VpISj.js";
import { t as require_react_dom } from "./react-dom-Cyjoxxc5.js";
import { o as h, u as y } from "./ModalHeader-YbJk-YIQ-D-KrsxEa.js";
import { t as w } from "./Screen-CdOj1bUg-Dc8mhwF2.js";
import { n as ForwardRef } from "./esm-Bql265Uy.js";
import { t as m } from "./CopyableText-ChtfBWx4-Kw7_d72F.js";
import { t as n$2 } from "./Link-DJ5gq9Di-CpdbTwzZ.js";
import { t as C } from "./QrCode-BxAVhbx2-DUPHewxl.js";
import { n as e$1 } from "./EmailInputForm-Dgoii4vf-0zYGdvAm.js";
import { t as n$3 } from "./useI18n-xIkcAUSo-FMaVYayz.js";
import { t as e$2 } from "./WalletCards-DH1rqayz-GG89aPEU.js";
import { i as t$1, n as i$1, t as a$1 } from "./styles-DVyDvTdj-C6LXP8wH.js";
//#region node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom());
function createLazyMeasurementsView(count, flat, getItemKey) {
	const cache = new Array(count);
	return new Proxy(cache, { get(target, prop, receiver) {
		if (typeof prop === "string") {
			const c = prop.charCodeAt(0);
			if (c >= 48 && c <= 57) {
				const i = +prop;
				if (Number.isInteger(i) && i >= 0 && i < count) {
					let v = target[i];
					if (!v) {
						const s = flat[i * 2];
						v = target[i] = {
							index: i,
							key: getItemKey(i),
							start: s,
							size: flat[i * 2 + 1],
							end: s + flat[i * 2 + 1],
							lane: 0
						};
					}
					return v;
				}
			}
			if (prop === "length") return count;
		}
		return Reflect.get(target, prop, receiver);
	} });
}
//#endregion
//#region node_modules/@tanstack/virtual-core/dist/esm/utils.js
function memo(getDeps, fn, opts) {
	let deps = opts.initialDeps ?? [];
	let result;
	let isInitial = true;
	function memoizedFunction() {
		var _a;
		const debugEnabled = !!opts.key && !!((_a = opts.debug) == null ? void 0 : _a.call(opts));
		let depTime = 0;
		if (debugEnabled) depTime = Date.now();
		const newDeps = getDeps();
		if (!(newDeps.length !== deps.length || newDeps.some((dep, index) => deps[index] !== dep))) return result;
		deps = newDeps;
		let resultTime = 0;
		if (debugEnabled) resultTime = Date.now();
		result = fn(...newDeps);
		if (debugEnabled) {
			const depEndTime = Math.round((Date.now() - depTime) * 100) / 100;
			const resultEndTime = Math.round((Date.now() - resultTime) * 100) / 100;
			const resultFpsPercentage = resultEndTime / 16;
			const pad = (str, num) => {
				str = String(str);
				while (str.length < num) str = " " + str;
				return str;
			};
			console.info(`%c⏱ ${pad(resultEndTime, 5)} /${pad(depEndTime, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * resultFpsPercentage, 120))}deg 100% 31%);`, opts == null ? void 0 : opts.key);
		}
		if ((opts == null ? void 0 : opts.onChange) && !(isInitial && opts.skipInitialOnChange)) opts.onChange(result);
		isInitial = false;
		return result;
	}
	memoizedFunction.updateDeps = (newDeps) => {
		deps = newDeps;
	};
	return memoizedFunction;
}
function notUndefined(value, msg) {
	if (value === void 0) throw new Error(`Unexpected undefined${msg ? `: ${msg}` : ""}`);
	else return value;
}
var approxEqual = (a, b) => Math.abs(a - b) < 1.01;
var debounce = (targetWindow, fn, ms) => {
	let timeoutId;
	return function(...args) {
		targetWindow.clearTimeout(timeoutId);
		timeoutId = targetWindow.setTimeout(() => fn.apply(this, args), ms);
	};
};
//#endregion
//#region node_modules/@tanstack/virtual-core/dist/esm/index.js
var _isIOSResult;
var isIOSWebKit = () => {
	if (_isIOSResult !== void 0) return _isIOSResult;
	if (typeof navigator === "undefined") return _isIOSResult = false;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return _isIOSResult = true;
	const mtp = navigator.maxTouchPoints;
	return _isIOSResult = navigator.platform === "MacIntel" && mtp !== void 0 && mtp > 0;
};
var getRect = (element) => {
	const { offsetWidth, offsetHeight } = element;
	return {
		width: offsetWidth,
		height: offsetHeight
	};
};
var defaultKeyExtractor = (index) => index;
var defaultRangeExtractor = (range) => {
	const start = Math.max(range.startIndex - range.overscan, 0);
	const len = Math.min(range.endIndex + range.overscan, range.count - 1) - start + 1;
	const arr = new Array(len);
	for (let i = 0; i < len; i++) arr[i] = start + i;
	return arr;
};
var observeElementRect = (instance, cb) => {
	const element = instance.scrollElement;
	if (!element) return;
	const targetWindow = instance.targetWindow;
	if (!targetWindow) return;
	const handler = (rect) => {
		const { width, height } = rect;
		cb({
			width: Math.round(width),
			height: Math.round(height)
		});
	};
	handler(getRect(element));
	if (!targetWindow.ResizeObserver) return () => {};
	const observer = new targetWindow.ResizeObserver((entries) => {
		const run = () => {
			const entry = entries[0];
			if (entry == null ? void 0 : entry.borderBoxSize) {
				const box = entry.borderBoxSize[0];
				if (box) {
					handler({
						width: box.inlineSize,
						height: box.blockSize
					});
					return;
				}
			}
			handler(getRect(element));
		};
		instance.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(run) : run();
	});
	observer.observe(element, { box: "border-box" });
	return () => {
		observer.unobserve(element);
	};
};
var addEventListenerOptions = { passive: true };
var supportsScrollend = typeof window == "undefined" ? true : "onscrollend" in window;
var observeOffset = (instance, cb, readOffset) => {
	const element = instance.scrollElement;
	if (!element) return;
	const targetWindow = instance.targetWindow;
	if (!targetWindow) return;
	const registerScrollendEvent = instance.options.useScrollendEvent && supportsScrollend;
	let offset = 0;
	const fallback = registerScrollendEvent ? null : debounce(targetWindow, () => cb(offset, false), instance.options.isScrollingResetDelay);
	const createHandler = (isScrolling) => () => {
		offset = readOffset(element);
		fallback?.();
		cb(offset, isScrolling);
	};
	const handler = createHandler(true);
	const endHandler = createHandler(false);
	element.addEventListener("scroll", handler, addEventListenerOptions);
	if (registerScrollendEvent) element.addEventListener("scrollend", endHandler, addEventListenerOptions);
	return () => {
		element.removeEventListener("scroll", handler);
		if (registerScrollendEvent) element.removeEventListener("scrollend", endHandler);
	};
};
var observeElementOffset = (instance, cb) => observeOffset(instance, cb, (el) => {
	const { horizontal, isRtl } = instance.options;
	return horizontal ? el.scrollLeft * (isRtl && -1 || 1) : el.scrollTop;
});
var measureElement = (element, entry, instance) => {
	if (instance.options.useCachedMeasurements) {
		const index = instance.indexFromElement(element);
		const key = instance.options.getItemKey(index);
		return instance.itemSizeCache.get(key) ?? instance.options.estimateSize(index);
	}
	if (entry == null ? void 0 : entry.borderBoxSize) {
		const box = entry.borderBoxSize[0];
		if (box) return Math.round(box[instance.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	if (!entry) {
		const index = instance.indexFromElement(element);
		const key = instance.options.getItemKey(index);
		const cachedSize = instance.itemSizeCache.get(key);
		if (cachedSize !== void 0) return cachedSize;
	}
	return element[instance.options.horizontal ? "offsetWidth" : "offsetHeight"];
};
var scrollWithAdjustments = (offset, { adjustments = 0, behavior }, instance) => {
	var _a, _b;
	(_b = (_a = instance.scrollElement) == null ? void 0 : _a.scrollTo) == null || _b.call(_a, {
		[instance.options.horizontal ? "left" : "top"]: offset + adjustments,
		behavior
	});
};
var elementScroll = scrollWithAdjustments;
var Virtualizer = class {
	constructor(opts) {
		this.unsubs = [];
		this.scrollElement = null;
		this.targetWindow = null;
		this.isScrolling = false;
		this.scrollState = null;
		this.measurementsCache = [];
		this._flatMeasurements = null;
		this.itemSizeCache = /* @__PURE__ */ new Map();
		this.itemSizeCacheVersion = 0;
		this.laneAssignments = /* @__PURE__ */ new Map();
		this.pendingMin = null;
		this.prevLanes = void 0;
		this.lanesChangedFlag = false;
		this.lanesSettling = false;
		this.pendingScrollAnchor = null;
		this.scrollRect = null;
		this.scrollOffset = null;
		this.scrollDirection = null;
		this.scrollAdjustments = 0;
		this._iosDeferredAdjustment = 0;
		this._iosTouching = false;
		this._iosJustTouchEnded = false;
		this._iosTouchEndTimerId = null;
		this._intendedScrollOffset = null;
		this.elementsCache = /* @__PURE__ */ new Map();
		this.now = () => {
			var _a, _b, _c;
			return ((_c = (_b = (_a = this.targetWindow) == null ? void 0 : _a.performance) == null ? void 0 : _b.now) == null ? void 0 : _c.call(_b)) ?? Date.now();
		};
		this.observer = /* @__PURE__ */ (() => {
			let _ro = null;
			const get = () => {
				if (_ro) return _ro;
				if (!this.targetWindow || !this.targetWindow.ResizeObserver) return null;
				return _ro = new this.targetWindow.ResizeObserver((entries) => {
					entries.forEach((entry) => {
						const run = () => {
							const node = entry.target;
							const index = this.indexFromElement(node);
							if (!node.isConnected) {
								this.observer.unobserve(node);
								for (const [cacheKey, cachedNode] of this.elementsCache) if (cachedNode === node) {
									this.elementsCache.delete(cacheKey);
									break;
								}
								return;
							}
							if (this.shouldMeasureDuringScroll(index)) this.resizeItem(index, this.options.measureElement(node, entry, this));
						};
						this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(run) : run();
					});
				});
			};
			return {
				disconnect: () => {
					var _a;
					(_a = get()) == null || _a.disconnect();
					_ro = null;
				},
				observe: (target) => {
					var _a;
					return (_a = get()) == null ? void 0 : _a.observe(target, { box: "border-box" });
				},
				unobserve: (target) => {
					var _a;
					return (_a = get()) == null ? void 0 : _a.unobserve(target);
				}
			};
		})();
		this.range = null;
		this.setOptions = (opts2) => {
			var _a, _b;
			const merged = {
				debug: false,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: false,
				getItemKey: defaultKeyExtractor,
				rangeExtractor: defaultRangeExtractor,
				onChange: () => {},
				measureElement,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				anchorTo: "start",
				followOnAppend: false,
				scrollEndThreshold: 1,
				isScrollingResetDelay: 150,
				enabled: true,
				isRtl: false,
				useScrollendEvent: false,
				useAnimationFrameWithResizeObserver: false,
				laneAssignmentMode: "estimate",
				useCachedMeasurements: false
			};
			for (const key in opts2) {
				const v = opts2[key];
				if (v !== void 0) merged[key] = v;
			}
			const prevOptions = this.options;
			let anchor = null;
			let followOnAppend = null;
			let edgeKeysChanged = false;
			if (prevOptions !== void 0 && prevOptions.enabled && merged.enabled && merged.anchorTo === "end" && this.scrollElement !== null) {
				const prevCount = prevOptions.count;
				const nextCount = merged.count;
				const measurements = this.getMeasurements();
				const prevFirstKey = prevCount > 0 ? ((_a = measurements[0]) == null ? void 0 : _a.key) ?? prevOptions.getItemKey(0) : null;
				const prevLastKey = prevCount > 0 ? ((_b = measurements[prevCount - 1]) == null ? void 0 : _b.key) ?? prevOptions.getItemKey(prevCount - 1) : null;
				if (nextCount !== prevCount || prevCount > 0 && nextCount > 0 && (merged.getItemKey(0) !== prevFirstKey || merged.getItemKey(nextCount - 1) !== prevLastKey)) {
					edgeKeysChanged = true;
					const item = prevCount > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? measurements[0] : null;
					if (item) anchor = [item.key, this.getScrollOffset() - item.start];
					const behavior = merged.followOnAppend === true ? "auto" : merged.followOnAppend || null;
					if (behavior && nextCount > prevCount && this.isAtEnd(prevOptions.scrollEndThreshold) && (prevCount === 0 || merged.getItemKey(nextCount - 1) !== prevLastKey)) followOnAppend = behavior;
				}
			}
			this.options = merged;
			if (edgeKeysChanged) {
				this.pendingMin = 0;
				this.itemSizeCacheVersion++;
			}
			let anchorResolved = false;
			let anchorDelta = 0;
			if (anchor && this.scrollOffset !== null) {
				const [anchorKey, anchorOffset] = anchor;
				const newMeasurements = this.getMeasurements();
				const { count, getItemKey } = this.options;
				let idx = 0;
				while (idx < count && getItemKey(idx) !== anchorKey) idx++;
				if (idx < count) {
					const anchorItem = newMeasurements[idx];
					if (anchorItem) {
						const newOffset = anchorItem.start + anchorOffset;
						if (newOffset !== this.scrollOffset) {
							anchorDelta = newOffset - this.scrollOffset;
							this.scrollOffset = newOffset;
							anchorResolved = true;
						}
					}
				}
			}
			if (anchorResolved || followOnAppend) this.pendingScrollAnchor = [
				anchorResolved ? anchor[0] : null,
				anchorResolved ? anchor[1] : 0,
				followOnAppend,
				anchorDelta
			];
		};
		this.notify = (sync) => {
			var _a, _b;
			(_b = (_a = this.options).onChange) == null || _b.call(_a, this, sync);
		};
		this.maybeNotify = memo(() => {
			this.calculateRange();
			return [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			];
		}, (isScrolling) => {
			this.notify(isScrolling);
		}, {
			key: "maybeNotify",
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		});
		this.cleanup = () => {
			this.unsubs.filter(Boolean).forEach((d) => d());
			this.unsubs = [];
			this.observer.disconnect();
			if (this.rafId != null && this.targetWindow) {
				this.targetWindow.cancelAnimationFrame(this.rafId);
				this.rafId = null;
			}
			this.scrollState = null;
			this.scrollElement = null;
			this.targetWindow = null;
		};
		this._didMount = () => {
			return () => {
				this.cleanup();
			};
		};
		this._willUpdate = () => {
			var _a;
			const scrollElement = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== scrollElement) {
				this.cleanup();
				if (!scrollElement) {
					this.maybeNotify();
					return;
				}
				this.scrollElement = scrollElement;
				if (this.scrollElement && "ownerDocument" in this.scrollElement) this.targetWindow = this.scrollElement.ownerDocument.defaultView;
				else this.targetWindow = ((_a = this.scrollElement) == null ? void 0 : _a.window) ?? null;
				this.elementsCache.forEach((cached) => {
					this.observer.observe(cached);
				});
				this.unsubs.push(this.options.observeElementRect(this, (rect) => {
					this.scrollRect = rect;
					this.maybeNotify();
				}));
				this.unsubs.push(this.options.observeElementOffset(this, (offset, isScrolling) => {
					if (isScrolling && this._intendedScrollOffset === null && offset === this.scrollOffset) return;
					if (this._intendedScrollOffset !== null && Math.abs(offset - this._intendedScrollOffset) < 1.5) offset = this._intendedScrollOffset;
					this._intendedScrollOffset = null;
					this.scrollAdjustments = 0;
					const prevOffset = this.getScrollOffset();
					this.scrollDirection = isScrolling ? prevOffset === offset ? this.scrollDirection : prevOffset < offset ? "forward" : "backward" : null;
					this.scrollOffset = offset;
					this.isScrolling = isScrolling;
					this._flushIosDeferredIfReady();
					if (this.scrollState) this.scheduleScrollReconcile();
					this.maybeNotify();
				}));
				if ("addEventListener" in this.scrollElement) {
					const scrollEl = this.scrollElement;
					const onTouchStart = () => {
						this._iosTouching = true;
						this._iosJustTouchEnded = false;
						if (this._iosTouchEndTimerId !== null && this.targetWindow != null) {
							this.targetWindow.clearTimeout(this._iosTouchEndTimerId);
							this._iosTouchEndTimerId = null;
						}
					};
					const onTouchEnd = () => {
						this._iosTouching = false;
						if (!isIOSWebKit() || this.targetWindow == null) return;
						this._iosJustTouchEnded = true;
						this._iosTouchEndTimerId = this.targetWindow.setTimeout(() => {
							this._iosJustTouchEnded = false;
							this._iosTouchEndTimerId = null;
							this._flushIosDeferredIfReady();
						}, 150);
					};
					scrollEl.addEventListener("touchstart", onTouchStart, addEventListenerOptions);
					scrollEl.addEventListener("touchend", onTouchEnd, addEventListenerOptions);
					this.unsubs.push(() => {
						scrollEl.removeEventListener("touchstart", onTouchStart);
						scrollEl.removeEventListener("touchend", onTouchEnd);
						if (this._iosTouchEndTimerId !== null && this.targetWindow != null) {
							this.targetWindow.clearTimeout(this._iosTouchEndTimerId);
							this._iosTouchEndTimerId = null;
						}
					});
				}
				this._scrollToOffset(this.getScrollOffset(), {
					adjustments: void 0,
					behavior: void 0
				});
			}
			const anchor = this.pendingScrollAnchor;
			this.pendingScrollAnchor = null;
			if (anchor && this.scrollElement && this.options.enabled) {
				const [key, _offset, followOnAppend, anchorDelta] = anchor;
				if (key !== null && !followOnAppend) if (isIOSWebKit() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) {
					if (anchorDelta !== 0) this._iosDeferredAdjustment += anchorDelta;
				} else this._scrollToOffset(this.getScrollOffset(), {
					adjustments: void 0,
					behavior: void 0
				});
				if (followOnAppend) this.scrollToEnd({ behavior: followOnAppend });
			}
		};
		this._flushIosDeferredIfReady = () => {
			if (this._iosDeferredAdjustment === 0) return;
			if (this.isScrolling) return;
			if (this._iosTouching) return;
			if (this._iosJustTouchEnded) return;
			const cur = this.getScrollOffset();
			const max = this.getMaxScrollOffset();
			if (cur < 0 || cur > max) return;
			const delta = this._iosDeferredAdjustment;
			this._iosDeferredAdjustment = 0;
			this._scrollToOffset(cur, {
				adjustments: this.scrollAdjustments += delta,
				behavior: void 0
			});
		};
		this.rafId = null;
		this.getSize = () => {
			if (!this.options.enabled) {
				this.scrollRect = null;
				return 0;
			}
			this.scrollRect = this.scrollRect ?? this.options.initialRect;
			return this.scrollRect[this.options.horizontal ? "width" : "height"];
		};
		this.getScrollOffset = () => {
			if (!this.options.enabled) {
				this.scrollOffset = null;
				return 0;
			}
			this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset === "function" ? this.options.initialOffset() : this.options.initialOffset);
			return this.scrollOffset;
		};
		this.getFurthestMeasurement = (measurements, index) => {
			const furthestMeasurementsFound = /* @__PURE__ */ new Map();
			const furthestMeasurements = /* @__PURE__ */ new Map();
			for (let m = index - 1; m >= 0; m--) {
				const measurement = measurements[m];
				if (furthestMeasurementsFound.has(measurement.lane)) continue;
				const previousFurthestMeasurement = furthestMeasurements.get(measurement.lane);
				if (previousFurthestMeasurement == null || measurement.end > previousFurthestMeasurement.end) furthestMeasurements.set(measurement.lane, measurement);
				else if (measurement.end < previousFurthestMeasurement.end) furthestMeasurementsFound.set(measurement.lane, true);
				if (furthestMeasurementsFound.size === this.options.lanes) break;
			}
			return furthestMeasurements.size === this.options.lanes ? Array.from(furthestMeasurements.values()).sort((a, b) => {
				if (a.end === b.end) return a.index - b.index;
				return a.end - b.end;
			})[0] : void 0;
		};
		this.getMeasurementOptions = memo(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes,
			this.options.laneAssignmentMode
		], (count, paddingStart, scrollMargin, getItemKey, enabled, lanes, laneAssignmentMode) => {
			if (this.prevLanes !== void 0 && this.prevLanes !== lanes) this.lanesChangedFlag = true;
			this.prevLanes = lanes;
			this.pendingMin = null;
			return {
				count,
				paddingStart,
				scrollMargin,
				getItemKey,
				enabled,
				lanes,
				laneAssignmentMode
			};
		}, { key: false });
		this.getMeasurements = memo(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count, paddingStart, scrollMargin, getItemKey, enabled, lanes, laneAssignmentMode }, _itemSizeCacheVersion) => {
			const itemSizeCache = this.itemSizeCache;
			if (!enabled) {
				this.measurementsCache = [];
				this.itemSizeCache.clear();
				this.laneAssignments.clear();
				return [];
			}
			if (this.laneAssignments.size > count) {
				for (const index of this.laneAssignments.keys()) if (index >= count) this.laneAssignments.delete(index);
			}
			if (this.lanesChangedFlag) {
				this.lanesChangedFlag = false;
				this.lanesSettling = true;
				this.measurementsCache = [];
				this.itemSizeCache.clear();
				this.laneAssignments.clear();
				this.pendingMin = null;
			}
			if (this.measurementsCache.length === 0 && !this.lanesSettling) {
				this.measurementsCache = this.options.initialMeasurementsCache;
				this.measurementsCache.forEach((item) => {
					this.itemSizeCache.set(item.key, item.size);
				});
			}
			const min = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			this.pendingMin = null;
			if (this.lanesSettling && this.measurementsCache.length === count) this.lanesSettling = false;
			if (lanes === 1) {
				const gap = this.options.gap;
				const need = count * 2;
				let flat = this._flatMeasurements;
				if (!flat || flat.length < need) {
					const next = new Float64Array(need);
					if (flat && min > 0) next.set(flat.subarray(0, min * 2));
					flat = next;
					this._flatMeasurements = flat;
				}
				let runningStart;
				if (min === 0) runningStart = paddingStart + scrollMargin;
				else {
					const prevIdx = min - 1;
					runningStart = flat[prevIdx * 2] + flat[prevIdx * 2 + 1] + gap;
				}
				for (let i = min; i < count; i++) {
					const key = getItemKey(i);
					const measuredSize = itemSizeCache.get(key);
					const size = typeof measuredSize === "number" ? measuredSize : this.options.estimateSize(i);
					flat[i * 2] = runningStart;
					flat[i * 2 + 1] = size;
					runningStart += size + gap;
				}
				const view = createLazyMeasurementsView(count, flat, getItemKey);
				this.measurementsCache = view;
				return view;
			}
			const measurements = this.measurementsCache.slice(0, min);
			const laneLastIndex = new Array(lanes).fill(void 0);
			for (let m = 0; m < min; m++) {
				const item = measurements[m];
				if (item) laneLastIndex[item.lane] = m;
			}
			for (let i = min; i < count; i++) {
				const key = getItemKey(i);
				const cachedLane = this.laneAssignments.get(i);
				let lane;
				let start;
				const shouldCacheLane = laneAssignmentMode === "estimate" || itemSizeCache.has(key);
				if (cachedLane !== void 0 && this.options.lanes > 1) {
					lane = cachedLane;
					const prevIndex = laneLastIndex[lane];
					const prevInLane = prevIndex !== void 0 ? measurements[prevIndex] : void 0;
					start = prevInLane ? prevInLane.end + this.options.gap : paddingStart + scrollMargin;
				} else {
					const furthestMeasurement = this.options.lanes === 1 ? measurements[i - 1] : this.getFurthestMeasurement(measurements, i);
					start = furthestMeasurement ? furthestMeasurement.end + this.options.gap : paddingStart + scrollMargin;
					lane = furthestMeasurement ? furthestMeasurement.lane : i % this.options.lanes;
					if (this.options.lanes > 1 && shouldCacheLane) this.laneAssignments.set(i, lane);
				}
				const measuredSize = itemSizeCache.get(key);
				const size = typeof measuredSize === "number" ? measuredSize : this.options.estimateSize(i);
				const end = start + size;
				measurements[i] = {
					index: i,
					start,
					size,
					end,
					key,
					lane
				};
				laneLastIndex[lane] = i;
			}
			this.measurementsCache = measurements;
			return measurements;
		}, {
			key: "getMeasurements",
			debug: () => this.options.debug
		});
		this.calculateRange = memo(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes
		], (measurements, outerSize, scrollOffset, lanes) => {
			if (measurements.length === 0 || outerSize === 0) {
				this.range = null;
				return null;
			}
			this.range = calculateRangeImpl(measurements, outerSize, scrollOffset, lanes, lanes === 1 && this._flatMeasurements != null ? this._flatMeasurements : null);
			return this.range;
		}, {
			key: "calculateRange",
			debug: () => this.options.debug
		});
		this.getVirtualIndexes = memo(() => {
			let startIndex = null;
			let endIndex = null;
			const range = this.calculateRange();
			if (range) {
				startIndex = range.startIndex;
				endIndex = range.endIndex;
			}
			this.maybeNotify.updateDeps([
				this.isScrolling,
				startIndex,
				endIndex
			]);
			return [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				startIndex,
				endIndex
			];
		}, (rangeExtractor, overscan, count, startIndex, endIndex) => {
			return startIndex === null || endIndex === null ? [] : rangeExtractor({
				startIndex,
				endIndex,
				overscan,
				count
			});
		}, {
			key: "getVirtualIndexes",
			debug: () => this.options.debug
		});
		this.indexFromElement = (node) => {
			const attributeName = this.options.indexAttribute;
			const indexStr = node.getAttribute(attributeName);
			if (!indexStr) {
				console.warn(`Missing attribute name '${attributeName}={index}' on measured element.`);
				return -1;
			}
			return parseInt(indexStr, 10);
		};
		this.shouldMeasureDuringScroll = (index) => {
			var _a;
			if (!this.scrollState || this.scrollState.behavior !== "smooth") return true;
			const scrollIndex = this.scrollState.index ?? ((_a = this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)) == null ? void 0 : _a.index);
			if (scrollIndex !== void 0 && this.range) {
				const bufferSize = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2));
				const minIndex = Math.max(0, scrollIndex - bufferSize);
				const maxIndex = Math.min(this.options.count - 1, scrollIndex + bufferSize);
				return index >= minIndex && index <= maxIndex;
			}
			return true;
		};
		this.measureElement = (node) => {
			if (!node) {
				this.elementsCache.forEach((cached, key2) => {
					if (!cached.isConnected) {
						this.observer.unobserve(cached);
						this.elementsCache.delete(key2);
					}
				});
				return;
			}
			const index = this.indexFromElement(node);
			const key = this.options.getItemKey(index);
			const prevNode = this.elementsCache.get(key);
			if (prevNode !== node) {
				if (prevNode) this.observer.unobserve(prevNode);
				this.observer.observe(node);
				this.elementsCache.set(key, node);
			}
			if ((!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(index)) this.resizeItem(index, this.options.measureElement(node, void 0, this));
		};
		this.resizeItem = (index, size) => {
			var _a, _b;
			if (index < 0 || index >= this.options.count) return;
			let cachedSize;
			let itemStart;
			let key;
			const flat = this._flatMeasurements;
			if (this.options.lanes === 1 && flat !== null) {
				key = this.options.getItemKey(index);
				itemStart = flat[index * 2];
				cachedSize = flat[index * 2 + 1];
			} else {
				const item = this.measurementsCache[index];
				if (!item) return;
				key = item.key;
				itemStart = item.start;
				cachedSize = item.size;
			}
			const delta = size - (this.itemSizeCache.get(key) ?? cachedSize);
			if (delta !== 0) {
				const wasAtEnd = this.options.anchorTo === "end" && ((_a = this.scrollState) == null ? void 0 : _a.behavior) !== "smooth" && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold;
				const prevTotalSize = wasAtEnd ? this.getTotalSize() : 0;
				const shouldAdjustScroll = ((_b = this.scrollState) == null ? void 0 : _b.behavior) !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[index] ?? {
					index,
					key,
					start: itemStart,
					size: cachedSize,
					end: itemStart + cachedSize,
					lane: 0
				}, delta, this) : itemStart < this.getScrollOffset() + this.scrollAdjustments && (!this.itemSizeCache.has(key) || this.scrollDirection !== "backward"));
				if (this.pendingMin === null || index < this.pendingMin) this.pendingMin = index;
				this.itemSizeCache.set(key, size);
				this.itemSizeCacheVersion++;
				if (wasAtEnd) this.applyScrollAdjustment(this.getTotalSize() - prevTotalSize);
				else if (shouldAdjustScroll) this.applyScrollAdjustment(delta);
				this.notify(false);
			}
		};
		this.getVirtualItems = memo(() => [this.getVirtualIndexes(), this.getMeasurements()], (indexes, measurements) => {
			const virtualItems = [];
			for (let k = 0, len = indexes.length; k < len; k++) {
				const measurement = measurements[indexes[k]];
				virtualItems.push(measurement);
			}
			return virtualItems;
		}, {
			key: "getVirtualItems",
			debug: () => this.options.debug
		});
		this.getVirtualItemForOffset = (offset) => {
			const measurements = this.getMeasurements();
			if (measurements.length === 0) return;
			const flat = this._flatMeasurements;
			const useFlat = this.options.lanes === 1 && flat != null;
			return notUndefined(measurements[findNearestBinarySearch(0, measurements.length - 1, useFlat ? (i) => flat[i * 2] : (i) => notUndefined(measurements[i]).start, offset)]);
		};
		this.getMaxScrollOffset = () => {
			if (!this.scrollElement) return 0;
			if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
			else {
				const doc = this.scrollElement.document.documentElement;
				return this.options.horizontal ? doc.scrollWidth - this.scrollElement.innerWidth : doc.scrollHeight - this.scrollElement.innerHeight;
			}
		};
		this.getVirtualDistanceFromEnd = () => {
			return Math.max(this.getTotalSize() - this.getSize() - this.getScrollOffset(), 0);
		};
		this.getDistanceFromEnd = () => {
			return Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0);
		};
		this.isAtEnd = (threshold = this.options.scrollEndThreshold) => {
			return this.getDistanceFromEnd() <= threshold;
		};
		this.getOffsetForAlignment = (toOffset, align, itemSize = 0) => {
			if (!this.scrollElement) return 0;
			const size = this.getSize();
			const scrollOffset = this.getScrollOffset();
			if (align === "auto") align = toOffset >= scrollOffset + size ? "end" : "start";
			if (align === "center") toOffset += (itemSize - size) / 2;
			else if (align === "end") toOffset -= size;
			const maxOffset = this.getMaxScrollOffset();
			return Math.max(Math.min(maxOffset, toOffset), 0);
		};
		this.getOffsetForIndex = (index, align = "auto") => {
			index = Math.max(0, Math.min(index, this.options.count - 1));
			const size = this.getSize();
			const scrollOffset = this.getScrollOffset();
			const item = this.measurementsCache[index];
			if (!item) return;
			if (align === "auto") if (item.end >= scrollOffset + size - this.options.scrollPaddingEnd) align = "end";
			else if (item.start <= scrollOffset + this.options.scrollPaddingStart) align = "start";
			else return [scrollOffset, align];
			if (align === "end" && index === this.options.count - 1) return [this.getMaxScrollOffset(), align];
			const toOffset = align === "end" ? item.end + this.options.scrollPaddingEnd : item.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(toOffset, align, item.size), align];
		};
		this.scrollToOffset = (toOffset, { align = "start", behavior = "auto" } = {}) => {
			const offset = this.getOffsetForAlignment(toOffset, align);
			const now = this.now();
			this.scrollState = {
				index: null,
				align,
				behavior,
				startedAt: now,
				lastTargetOffset: offset,
				stableFrames: 0
			};
			this._scrollToOffset(offset, {
				adjustments: void 0,
				behavior
			});
			this.scheduleScrollReconcile();
		};
		this.scrollToIndex = (index, { align: initialAlign = "auto", behavior = "auto" } = {}) => {
			index = Math.max(0, Math.min(index, this.options.count - 1));
			const offsetInfo = this.getOffsetForIndex(index, initialAlign);
			if (!offsetInfo) return;
			const [offset, align] = offsetInfo;
			const now = this.now();
			this.scrollState = {
				index,
				align,
				behavior,
				startedAt: now,
				lastTargetOffset: offset,
				stableFrames: 0
			};
			this._scrollToOffset(offset, {
				adjustments: void 0,
				behavior
			});
			this.scheduleScrollReconcile();
		};
		this.scrollBy = (delta, { behavior = "auto" } = {}) => {
			const offset = this.getScrollOffset() + delta;
			const now = this.now();
			this.scrollState = {
				index: null,
				align: "start",
				behavior,
				startedAt: now,
				lastTargetOffset: offset,
				stableFrames: 0
			};
			this._scrollToOffset(offset, {
				adjustments: void 0,
				behavior
			});
			this.scheduleScrollReconcile();
		};
		this.scrollToEnd = ({ behavior = "auto" } = {}) => {
			if (this.options.count > 0) {
				this.scrollToIndex(this.options.count - 1, {
					align: "end",
					behavior
				});
				return;
			}
			this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior });
		};
		this.getTotalSize = () => {
			var _a;
			const measurements = this.getMeasurements();
			let end;
			if (measurements.length === 0) end = this.options.paddingStart;
			else if (this.options.lanes === 1) {
				const lastIdx = measurements.length - 1;
				const flat = this._flatMeasurements;
				if (flat != null) end = flat[lastIdx * 2] + flat[lastIdx * 2 + 1];
				else end = ((_a = measurements[lastIdx]) == null ? void 0 : _a.end) ?? 0;
			} else {
				const endByLane = Array(this.options.lanes).fill(null);
				let endIndex = measurements.length - 1;
				while (endIndex >= 0 && endByLane.some((val) => val === null)) {
					const item = measurements[endIndex];
					if (endByLane[item.lane] === null) endByLane[item.lane] = item.end;
					endIndex--;
				}
				end = Math.max(...endByLane.filter((val) => val !== null));
			}
			return Math.max(end - this.options.scrollMargin + this.options.paddingEnd, 0);
		};
		this.takeSnapshot = () => {
			const snapshot = [];
			if (this.itemSizeCache.size === 0) return snapshot;
			const m = this.getMeasurements();
			for (const item of m) if (item && this.itemSizeCache.has(item.key)) snapshot.push({
				index: item.index,
				key: item.key,
				start: item.start,
				size: item.size,
				end: item.end,
				lane: item.lane
			});
			return snapshot;
		};
		this._scrollToOffset = (offset, { adjustments, behavior }) => {
			this._intendedScrollOffset = offset + (adjustments ?? 0);
			this.options.scrollToFn(offset, {
				behavior,
				adjustments
			}, this);
		};
		this.measure = () => {
			this.pendingMin = null;
			this.itemSizeCache.clear();
			this.laneAssignments.clear();
			this.itemSizeCacheVersion++;
			this.notify(false);
		};
		this.setOptions(opts);
	}
	applyScrollAdjustment(delta, behavior) {
		if (delta === 0) return;
		if (this.options.debug) console.info("correction", delta);
		if (isIOSWebKit() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) this._iosDeferredAdjustment += delta;
		else {
			this._scrollToOffset(this.getScrollOffset(), {
				adjustments: this.scrollAdjustments += delta,
				behavior
			});
			if (this.scrollOffset !== null) {
				this.scrollOffset += this.scrollAdjustments;
				this.scrollAdjustments = 0;
			}
		}
	}
	scheduleScrollReconcile() {
		if (!this.targetWindow) {
			this.scrollState = null;
			return;
		}
		if (this.rafId != null) return;
		this.rafId = this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null;
			this.reconcileScroll();
		});
	}
	reconcileScroll() {
		if (!this.scrollState) return;
		if (!this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		const offsetInfo = this.scrollState.index != null ? this.getOffsetForIndex(this.scrollState.index, this.scrollState.align) : void 0;
		const targetOffset = offsetInfo ? offsetInfo[0] : this.scrollState.lastTargetOffset;
		const STABLE_FRAMES = 1;
		const targetChanged = targetOffset !== this.scrollState.lastTargetOffset;
		if (!targetChanged && approxEqual(targetOffset, this.getScrollOffset())) {
			this.scrollState.stableFrames++;
			if (this.scrollState.stableFrames >= STABLE_FRAMES) {
				if (this.getScrollOffset() !== targetOffset) this._scrollToOffset(targetOffset, {
					adjustments: void 0,
					behavior: "auto"
				});
				this.scrollState = null;
				return;
			}
		} else {
			this.scrollState.stableFrames = 0;
			if (targetChanged) {
				const viewport = this.getSize() || 600;
				const distance = Math.abs(targetOffset - this.getScrollOffset());
				const keepSmooth = this.scrollState.behavior === "smooth" && distance > viewport;
				this.scrollState.lastTargetOffset = targetOffset;
				if (!keepSmooth) this.scrollState.behavior = "auto";
				this._scrollToOffset(targetOffset, {
					adjustments: void 0,
					behavior: keepSmooth ? "smooth" : "auto"
				});
			}
		}
		this.scheduleScrollReconcile();
	}
};
var findNearestBinarySearch = (low, high, getCurrentValue, value) => {
	while (low <= high) {
		const middle = (low + high) / 2 | 0;
		const currentValue = getCurrentValue(middle);
		if (currentValue < value) low = middle + 1;
		else if (currentValue > value) high = middle - 1;
		else return middle;
	}
	if (low > 0) return low - 1;
	else return 0;
};
function findNearestBinarySearchFlat(flat, high, value) {
	let low = 0;
	while (low <= high) {
		const middle = (low + high) / 2 | 0;
		const currentValue = flat[middle * 2];
		if (currentValue < value) low = middle + 1;
		else if (currentValue > value) high = middle - 1;
		else return middle;
	}
	return low > 0 ? low - 1 : 0;
}
function calculateRangeImpl(measurements, outerSize, scrollOffset, lanes, flat) {
	const lastIndex = measurements.length - 1;
	if (measurements.length <= lanes) return {
		startIndex: 0,
		endIndex: lastIndex
	};
	if (lanes === 1 && flat !== null) {
		const startIndex2 = findNearestBinarySearchFlat(flat, lastIndex, scrollOffset);
		let endIndex2 = startIndex2;
		const limit = scrollOffset + outerSize;
		while (endIndex2 < lastIndex && flat[endIndex2 * 2] + flat[endIndex2 * 2 + 1] < limit) endIndex2++;
		return {
			startIndex: startIndex2,
			endIndex: endIndex2
		};
	}
	const getStart = (index) => measurements[index].start;
	let startIndex = findNearestBinarySearch(0, lastIndex, getStart, scrollOffset);
	let endIndex = startIndex;
	if (lanes === 1) while (endIndex < lastIndex && measurements[endIndex].end < scrollOffset + outerSize) endIndex++;
	else if (lanes > 1) {
		const endPerLane = Array(lanes).fill(0);
		while (endIndex < lastIndex && endPerLane.some((pos) => pos < scrollOffset + outerSize)) {
			const item = measurements[endIndex];
			endPerLane[item.lane] = item.end;
			endIndex++;
		}
		const startPerLane = Array(lanes).fill(scrollOffset + outerSize);
		while (startIndex >= 0 && startPerLane.some((pos) => pos >= scrollOffset)) {
			const item = measurements[startIndex];
			startPerLane[item.lane] = item.start;
			startIndex--;
		}
		startIndex = Math.max(0, startIndex - startIndex % lanes);
		endIndex = Math.min(lastIndex, endIndex + (lanes - 1 - endIndex % lanes));
	}
	return {
		startIndex,
		endIndex
	};
}
//#endregion
//#region node_modules/@tanstack/react-virtual/dist/esm/index.js
var useIsomorphicLayoutEffect = typeof document !== "undefined" ? import_react.useLayoutEffect : import_react.useEffect;
function useVirtualizerBase({ useFlushSync = true, directDomUpdates = false, directDomUpdatesMode = "transform", ...options }) {
	const rerender = import_react.useReducer((x) => x + 1, 0)[1];
	const directRef = import_react.useRef({
		enabled: directDomUpdates,
		mode: directDomUpdatesMode,
		container: null,
		lastSize: null,
		lastPositions: /* @__PURE__ */ new WeakMap(),
		prevRange: null
	});
	directRef.current.enabled = directDomUpdates;
	directRef.current.mode = directDomUpdatesMode;
	const applyDirectStyles = (instance2) => {
		const state = directRef.current;
		if (!state.enabled || !state.container) return;
		const totalSize = instance2.getTotalSize();
		if (totalSize !== state.lastSize) {
			state.lastSize = totalSize;
			const sizeAxis = instance2.options.horizontal ? "width" : "height";
			state.container.style[sizeAxis] = `${totalSize}px`;
		}
		const horizontal = !!instance2.options.horizontal;
		const useTransform = state.mode === "transform";
		const posAxis = horizontal ? "left" : "top";
		const scrollMargin = instance2.options.scrollMargin;
		const items = instance2.getVirtualItems();
		for (const item of items) {
			const next = item.start - scrollMargin;
			const el = instance2.elementsCache.get(item.key);
			if (!el) continue;
			if (state.lastPositions.get(el) === next) continue;
			state.lastPositions.set(el, next);
			if (useTransform) el.style.transform = horizontal ? `translate3d(${next}px, 0, 0)` : `translate3d(0, ${next}px, 0)`;
			else el.style[posAxis] = `${next}px`;
		}
	};
	const resolvedOptions = {
		...options,
		onChange: (instance2, sync) => {
			var _a;
			const state = directRef.current;
			let shouldRerender = true;
			if (state.enabled) {
				applyDirectStyles(instance2);
				const range = instance2.range;
				const prev = state.prevRange;
				shouldRerender = !prev || prev.isScrolling !== instance2.isScrolling || prev.startIndex !== (range == null ? void 0 : range.startIndex) || prev.endIndex !== (range == null ? void 0 : range.endIndex);
				if (shouldRerender) state.prevRange = range ? {
					startIndex: range.startIndex,
					endIndex: range.endIndex,
					isScrolling: instance2.isScrolling
				} : null;
			}
			if (shouldRerender) if (useFlushSync && sync) (0, import_react_dom.flushSync)(rerender);
			else rerender();
			(_a = options.onChange) == null || _a.call(options, instance2, sync);
		}
	};
	const [instance] = import_react.useState(() => {
		const v = new Virtualizer(resolvedOptions);
		return Object.assign(v, { containerRef: (node) => {
			const state = directRef.current;
			state.container = node;
			state.lastSize = null;
			if (node && state.enabled) {
				const total = v.getTotalSize();
				state.lastSize = total;
				const axis = v.options.horizontal ? "width" : "height";
				node.style[axis] = `${total}px`;
			}
		} });
	});
	instance.setOptions(resolvedOptions);
	useIsomorphicLayoutEffect(() => {
		return instance._didMount();
	}, []);
	useIsomorphicLayoutEffect(() => {
		return instance._willUpdate();
	});
	useIsomorphicLayoutEffect(() => {
		applyDirectStyles(instance);
	});
	return instance;
}
function useVirtualizer(options) {
	return useVirtualizerBase({
		observeElementRect,
		observeElementOffset,
		scrollToFn: elementScroll,
		...options
	});
}
//#endregion
//#region node_modules/@privy-io/react-auth/dist/esm/ConnectWalletView-DdLbYDM1.mjs
var import_lib = /* @__PURE__ */ __toESM(require_lib(), 1);
var Q = {
	phantom: { mobile: {
		native: "phantom://",
		universal: "https://phantom.app/ul/"
	} },
	solflare: { mobile: {
		native: void 0,
		universal: "https://solflare.com/ul/v1/"
	} },
	metamask: { image_url: {
		sm: O,
		md: O
	} }
};
var D = class D {
	static normalize(e) {
		return e.replace(/[-_]wallet$/, "").replace(/[-_]extension$/, "").toLowerCase();
	}
	isEth(e) {
		return e.chains.some(((e) => e.includes("eip155:")));
	}
	isSol(e) {
		return e.chains.some(((e) => e.includes("solana:")));
	}
	inAllowList(e, n) {
		if (!this.normalizedAllowList || 0 === this.normalizedAllowList.length || "listing" === n && this.includeWalletConnect) return !0;
		let t = D.normalize(e);
		return this.normalizedAllowList.some(((e) => t === D.normalize(e)));
	}
	inDenyList(e, n) {
		return "listing" === n && "rabby" === e || "agw" === D.normalize(e);
	}
	chainMatches(e) {
		return "ethereum-only" === this.chainFilter ? "ethereum" === e : "solana-only" !== this.chainFilter || "solana" === e;
	}
	getAllowListKey(e, n, t, l) {
		let i = D.normalize(e);
		for (let e of this.normalizedAllowList || []) if (i === D.normalize(e)) return e;
		if ("connector" === n) {
			if (("injected" === t || "solana_adapter" === t) && "ethereum" === l && this.detectedEth) return "detected_ethereum_wallets";
			if (("injected" === t || "solana_adapter" === t) && "solana" === l && this.detectedSol) return "detected_solana_wallets";
		}
		if ("listing" === n && this.includeWalletConnect) return "wallet_connect";
	}
	connectorOk(e) {
		return !!("null" !== e.connectorType && "walletconnect_solana" !== e.walletBranding.id && this.chainMatches(e.chainType) && (this.inAllowList(e.walletClientType, "connector") || ("injected" === e.connectorType || "solana_adapter" === e.connectorType) && ("ethereum" === e.chainType && this.detectedEth || "solana" === e.chainType && this.detectedSol)));
	}
	listingOk(e) {
		if (e.slug.includes("coinbase")) return !1;
		if ("ethereum-only" === this.chainFilter) {
			if (!this.isEth(e)) return !1;
		} else if ("solana-only" === this.chainFilter && !this.isSol(e)) return !1;
		return !(!this.inAllowList(e.slug, "listing") || this.inDenyList(e.slug, "listing"));
	}
	getWallets(e, n) {
		let t = /* @__PURE__ */ new Map(), l = (e) => {
			let n = t.get(e.id);
			if (n) {
				n.chainType !== e.chainType && (n.chainType = "multi");
				let t = new Set(n.chains);
				e.chains.forEach(((e) => t.add(e))), n.chains = Array.from(t), !n.icon && e.icon && (n.icon = e.icon), !n.url && e.url && (n.url = e.url), !n.listing && e.listing && (n.listing = e.listing), !n.allowListKey && e.allowListKey && (n.allowListKey = e.allowListKey);
			} else t.set(e.id, e);
		};
		e.filter(((e) => this.connectorOk(e))).forEach(((e) => {
			let n = D.normalize(e.walletClientType);
			l({
				id: n,
				label: e.walletBranding?.name ?? n,
				source: "connector",
				connector: e,
				chainType: e.chainType,
				icon: e.walletBranding?.icon,
				url: void 0,
				chains: ["ethereum" === e.chainType ? "eip155" : "solana"],
				allowListKey: this.getAllowListKey(e.walletClientType, "connector", e.connectorType, e.chainType)
			});
		}));
		let i = e.find(((e) => "wallet_connect_v2" === e.connectorType)), a = e.find(((e) => "walletconnect_solana" === e.walletBranding.id));
		n.filter(((e) => this.listingOk(e))).forEach(((n) => {
			let t = [...n.chains].filter(((e) => e.includes("eip155:") || e.includes("solana:")));
			if (e.some(((e) => D.normalize(e.walletClientType) === D.normalize(n.slug) && "ethereum" === e.chainType && "null" !== e.connectorType)) || i || n.mobile.native || n.mobile.universal || q[n.slug]?.chainTypes.includes("ethereum") || (t = t.filter(((e) => !e.includes("eip155:")))), e.some(((e) => D.normalize(e.walletClientType) === D.normalize(n.slug) && "solana" === e.chainType && "null" !== e.connectorType)) || a || n.mobile.native || n.mobile.universal || q[n.slug]?.chainTypes.includes("solana") || (t = t.filter(((e) => !e.includes("solana:")))), !t.length) return;
			let o = D.normalize(n.slug), c = Q[n.slug]?.image_url?.sm || n.image_url?.sm;
			t.some(((e) => e.includes("eip155:"))) && l({
				id: o,
				label: n.name || o,
				source: "listing",
				listing: n,
				chainType: "ethereum",
				icon: c,
				url: n.homepage,
				chains: t,
				allowListKey: this.getAllowListKey(n.slug, "listing")
			}), t.some(((e) => e.includes("solana:"))) && l({
				id: o,
				label: n.name || o,
				source: "listing",
				listing: n,
				chainType: "solana",
				icon: c,
				url: n.homepage,
				chains: t,
				allowListKey: this.getAllowListKey(n.slug, "listing")
			});
		})), this.includeWalletConnectQr && i && l({
			id: "wallet_connect_qr",
			label: "WalletConnect",
			source: "connector",
			connector: i,
			chainType: "ethereum",
			icon: "data:image/png;base64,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",
			url: void 0,
			chains: ["eip155"],
			allowListKey: "wallet_connect_qr"
		}), this.includeWalletConnectQrSolana && a && l({
			id: "wallet_connect_qr_solana",
			label: "WalletConnect",
			source: "connector",
			connector: a,
			chainType: "solana",
			icon: "data:image/png;base64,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",
			url: void 0,
			chains: ["solana"],
			allowListKey: "wallet_connect_qr_solana"
		});
		let o = Array.from(t.values());
		o.forEach(((e) => {
			let n = Q[e.listing?.slug || e.id];
			n?.image_url?.sm && (e.icon = n.image_url.sm);
		}));
		let r = /* @__PURE__ */ new Map();
		return this.normalizedAllowList?.forEach(((e, n) => {
			r.set(D.normalize(e), n);
		})), {
			wallets: o.slice().sort(((e, n) => {
				if (e.allowListKey && n.allowListKey) {
					let t = this.normalizedAllowList?.findIndex(((n) => D.normalize(n) === D.normalize(e.allowListKey))) ?? -1, l = this.normalizedAllowList?.findIndex(((e) => D.normalize(e) === D.normalize(n.allowListKey))) ?? -1;
					if (t !== l && t >= 0 && l >= 0) return t - l;
				}
				if (e.allowListKey && !n.allowListKey) return -1;
				if (!e.allowListKey && n.allowListKey) return 1;
				let t = D.normalize(e.id), l = D.normalize(n.id);
				"binance-defi" === t ? t = "binance" : "universalprofiles" === t ? t = "universal_profile" : "cryptocom-defi" === t ? t = "cryptocom" : "bitkeep" === t && (t = "bitget_wallet"), "binance-defi" === l ? l = "binance" : "universalprofiles" === l ? l = "universal_profile" : "cryptocom-defi" === l ? l = "cryptocom" : "bitkeep" === l && (l = "bitget_wallet");
				let i = r.has(t), a = r.has(l);
				return i && a ? r.get(t) - r.get(l) : i ? -1 : a ? 1 : "connector" === e.source && "listing" === n.source ? -1 : "listing" === e.source && "connector" === n.source ? 1 : e.label.toLowerCase().localeCompare(n.label.toLowerCase());
			})),
			walletCount: o.length
		};
	}
	constructor(e, n) {
		if (this.chainFilter = e, n && n.length > 0) {
			if (this.normalizedAllowList = n.map(String), this.normalizedAllowList.includes("binance")) {
				let e = this.normalizedAllowList.indexOf("binance");
				this.normalizedAllowList.splice(e + 1, 0, "binance-defi-wallet");
			}
			if (this.normalizedAllowList.includes("bitget_wallet")) {
				let e = this.normalizedAllowList.indexOf("bitget_wallet");
				this.normalizedAllowList.splice(e + 1, 0, "bitkeep");
			}
		}
		this.detectedEth = this.normalizedAllowList?.includes("detected_ethereum_wallets") ?? !1, this.detectedSol = this.normalizedAllowList?.includes("detected_solana_wallets") ?? !1, this.includeWalletConnect = this.normalizedAllowList?.includes("wallet_connect") ?? !1, this.includeWalletConnectQr = this.normalizedAllowList?.includes("wallet_connect_qr") ?? !1, this.includeWalletConnectQrSolana = this.normalizedAllowList?.includes("wallet_connect_qr_solana") ?? !1;
	}
};
var P = (t) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 32 32",
	xmlns: "http://www.w3.org/2000/svg",
	...t,
	children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m0 0h32v32h-32z",
			fill: "#5469d4"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m15.997 5.333-.143.486v14.106l.143.143 6.548-3.87z",
			fill: "#c2ccf4"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m15.996 5.333-6.548 10.865 6.548 3.87z",
			fill: "#fff"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m15.997 21.306-.08.098v5.025l.08.236 6.552-9.227z",
			fill: "#c2ccf4"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m15.996 26.665v-5.36l-6.548-3.867z",
			fill: "#fff"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m15.995 20.07 6.548-3.87-6.548-2.976v6.847z",
			fill: "#8698e8"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m9.448 16.2 6.548 3.87v-6.846z",
			fill: "#c2ccf4"
		})
	]
}), V = (t) => /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 32 32",
	xmlns: "http://www.w3.org/2000/svg",
	...t,
	children: [
		/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "a",
			gradientUnits: "userSpaceOnUse",
			x1: "7.233",
			x2: "24.766",
			y1: "24.766",
			y2: "7.234",
			children: [
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0",
					stopColor: "#9945ff"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("stop", {
					offset: ".2",
					stopColor: "#7962e7"
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)("stop", {
					offset: "1",
					stopColor: "#00d18c"
				})
			]
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			d: "m0 0h32v32h-32z",
			fill: "#10111a"
		}),
		/*#__PURE__*/ (0, import_jsx_runtime.jsx)("path", {
			clipRule: "evenodd",
			d: "m9.873 20.41a.645.645 0 0 1 .476-.21l14.662.012a.323.323 0 0 1 .238.54l-3.123 3.438a.643.643 0 0 1 -.475.21l-14.662-.012a.323.323 0 0 1 -.238-.54zm15.376-2.862a.322.322 0 0 1 -.238.54l-14.662.012a.642.642 0 0 1 -.476-.21l-3.122-3.44a.323.323 0 0 1 .238-.54l14.662-.012a.644.644 0 0 1 .475.21zm-15.376-9.738a.644.644 0 0 1 .476-.21l14.662.012a.322.322 0 0 1 .238.54l-3.123 3.438a.643.643 0 0 1 -.475.21l-14.662-.012a.323.323 0 0 1 -.238-.54z",
			fill: "url(#a)",
			fillRule: "evenodd"
		})
	]
});
function H({ enabled: e = !0, walletList: n, walletChainType: t }) {
	let l$1 = le$1(), { connectors: i } = l(), { listings: r, loading: c } = z(e), s = t ?? l$1.appearance.walletChainType, d = n ?? l$1.appearance?.walletList, h = (0, import_react.useMemo)((() => new D(s, d)), [s, d]), { wallets: m, walletCount: u } = (0, import_react.useMemo)((() => h.getWallets(i, r)), [
		h,
		i,
		r
	]), [p, w] = (0, import_react.useState)(""), g = (0, import_react.useMemo)((() => p ? m.filter(((e) => e.label.toLowerCase().includes(p.toLowerCase()))) : m), [p, m]), [f, v] = (0, import_react.useState)();
	return {
		selected: f,
		setSelected: v,
		search: p,
		setSearch: w,
		loadingListings: c,
		wallets: g,
		walletCount: u
	};
}
var R = (e) => !e || "string" != typeof e && (e instanceof A || e instanceof D$1);
var Y = ({ index: l, style: i, data: a, recent: o }) => {
	let r = a.wallets[l], { walletChainType: c, handleWalletClick: s } = a, { t: d } = n$3(), h = {
		...i,
		boxSizing: "border-box"
	};
	return r ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Z, {
		style: h,
		onClick: () => s(r),
		children: [
			r.icon && (r.connector && !R(r.connector) ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(a$1, { children: "string" == typeof r.icon ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1, { src: r.icon }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r.icon, { style: {
				width: "32px",
				height: "32px"
			} }) }) : "string" == typeof r.icon ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1, { src: r.icon }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(r.icon, { style: {
				width: "32px",
				height: "32px"
			} })),
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(te, { children: r.label }),
			o ? /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(t$1, { children: d("connectWallet.lastUsed") }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ee, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["ethereum-only" === c && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {}), "solana-only" === c && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {})] }) })] }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ee, { children: !("ethereum-only" === c || "solana-only" === c) && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [r.chains?.some(((e) => e.startsWith("eip155"))) && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {}), r.chains?.some(((e) => e.startsWith("solana"))) && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {})] }) })
		]
	}) : null;
};
var G = ({ className: h$1, customDescription: p, connectOnly: C$1, preSelectedWalletId: _, hideHeader: S$2, ...F }) => {
	let M$1 = le$1(), { t: G } = n$3(), { connectors: ae } = l(), oe$1 = F.walletChainType || M$1.appearance.walletChainType, re = F.walletList || M$1.appearance?.walletList, { onBack: ce, onClose: se, app: de } = F, { selected: he, setSelected: me, qrUrl: ue, setQrUrl: pe, connecting: we, uiState: ge, errorCode: fe, wallets: ye, walletCount: ve, handleConnect: be, handleBack: Ce, showSearchBar: Te, isInitialConnectView: _e, title: We, search: Le, setSearch: ze } = function({ onConnect: e, onBack: n, onClose: t, onConnectError: l$2, walletList: i, walletChainType: c, app: s }) {
		let h = le$1(), { connectors: m } = l(), { t: u } = n$3(), { wallets: p, walletCount: w, search: g$1, setSearch: f, selected: C, setSelected: T } = H({
			enabled: I(i ?? []),
			walletList: i,
			walletChainType: c
		}), [_, z] = (0, import_react.useState)(), [x, k$1] = (0, import_react.useState)(), [S$1, E] = (0, import_react.useState)(), [K, O] = (0, import_react.useState)(), U$1 = !C && !S$1 && !K, I$2 = U$1 && (w > 6 || g$1.length > 0), F = m.find(((e) => "wallet_connect_v2" === e.connectorType)), M = (0, import_react.useCallback)((async (n, t) => {
			if (!n) return;
			let i = t?.name ?? "Wallet";
			if (K?.connector !== n || "loading" !== _) {
				if (z("loading"), "string" == typeof n) return k.debug("Connecting wallet via deeplink", {
					wallet: i,
					url: n.length > 80 ? `${n.slice(0, 80)}...` : n
				}), O({
					connector: n,
					name: i,
					icon: t?.icon,
					id: t?.id,
					url: t?.url
				}), void window.open(n, "_blank");
				k.debug("Connecting wallet via connector", {
					wallet: i,
					connectorType: n.connectorType
				}), O({
					connector: n,
					name: t?.name ?? n.walletBranding.name ?? "Wallet",
					icon: t?.icon ?? n.walletBranding.icon,
					id: t?.id,
					url: t?.url
				});
				try {
					let t = await n.connect({ showPrompt: !0 });
					if (!t) return k.warn("Wallet connection returned null", {
						wallet: i,
						connectorType: n.connectorType
					}), z("error"), k$1(void 0), void l$2?.(new n$1("Unable to connect wallet"));
					k.debug("Wallet connection successful", {
						wallet: i,
						connectorType: n.connectorType
					}), S(t) && await U(t, h), z("success"), k$1(void 0), oe({
						address: t.address,
						client: t.walletClientType,
						appId: h.id
					}), setTimeout((() => {
						e({
							connector: n,
							wallet: t
						});
					}), g);
				} catch (e) {
					if (e?.message?.includes("already pending for origin") || e?.message?.includes("wallet_requestPermissions")) return void k.debug("Connection request already pending, maintaining loading state", { wallet: i });
					let t = e instanceof Error ? e.message : String(e?.message || "Unknown error");
					k.error("Wallet connection failed", e, {
						wallet: i,
						connectorType: n.connectorType,
						errorCode: e?.privyErrorCode
					}), z("error"), k$1(e?.privyErrorCode), l$2?.(e instanceof Error ? e : new n$1(t || "Unable to connect wallet"));
				}
			} else k.debug("Duplicate connection attempt prevented", { wallet: i });
		}), [
			h.id,
			e,
			K,
			_
		]), $ = (0, import_react.useCallback)((() => S$1 ? (z(void 0), k$1(void 0), O(void 0), void E(void 0)) : K ? (z(void 0), k$1(void 0), void O(void 0)) : C ? (z(void 0), k$1(void 0), O(void 0), void T(void 0)) : "error" === _ || "loading" === _ ? (z(void 0), k$1(void 0), void O(void 0)) : void n?.()), [
			S$1,
			K,
			C,
			_,
			n
		]);
		return {
			selected: C,
			setSelected: T,
			qrUrl: S$1,
			setQrUrl: E,
			connecting: K,
			uiState: _,
			errorCode: x,
			search: g$1,
			setSearch: f,
			wallets: p,
			walletCount: w,
			wc: F,
			isInitialConnectView: U$1,
			showSearchBar: I$2,
			title: (0, import_react.useMemo)((() => K?.connector === F && S$1 && import_lib.isMobile && K?.name ? u("connectWallet.goToWallet", { walletName: K.name }) : K?.connector === F && S$1 && K?.name ? u("connectWallet.scanToConnect", { walletName: K.name }) : S$1 && K?.name ? u(import_lib.isMobile ? "connectWallet.goToWallet" : "connectWallet.scanToConnect", { walletName: K.name }) : "string" == typeof K?.connector ? u("connectWallet.openOrInstall", { walletName: K.name }) : C && !K ? u("connectWallet.selectNetwork") : K ? null : u("connectWallet.selectYourWallet")), [
				K,
				S$1,
				C,
				F,
				u
			]),
			handleConnect: M,
			handleBack: $,
			onClose: t,
			onConnect: e,
			app: s
		};
	}({
		...F,
		walletList: re,
		walletChainType: oe$1
	}), xe = ae.find(((e) => "wallet_connect_v2" === e.connectorType)), ke = ae.find(((e) => "walletconnect_solana" === e.walletBranding.id)), Se = (0, import_react.useRef)(null), Ae = useVirtualizer({
		count: ye.length,
		getScrollElement: () => Se.current,
		estimateSize: () => 56,
		overscan: 6,
		gap: 5
	}), Ee = (0, import_react.useCallback)((async (e) => {
		let n = "solana-only" !== oe$1 && e.chains?.some(((e) => e.startsWith("eip155"))), t = "ethereum-only" !== oe$1 && e.chains?.some(((e) => e.startsWith("solana"))), l = (() => {
			let n = e.id;
			return q[n] || q[`${n}_wallet`];
		})(), i = (n) => {
			let t = D.normalize(e.id);
			return ae.find(((e) => D.normalize(e.walletClientType) === t && e.chainType === n && "wallet_connect_v2" !== e.connectorType && !("ethereum" === e.chainType && e instanceof A || "solana" === e.chainType && e instanceof D$1)));
		}, a = n ? i("ethereum") : void 0, o = t ? i("solana") : void 0;
		if (l && M({
			isMobile: import_lib.isMobile,
			walletConfig: l
		}) && !a && !o) return k.debug("Using install flow for wallets that do not support WalletConnect.", { wallet: e.id }), void await be(l.installLink, {
			name: e.label,
			icon: e.icon,
			id: e.id,
			url: e.url
		});
		let r = async () => {
			if (!xe || !e.listing) return !1;
			let n = Q[e.listing.slug] ? {
				...e.listing,
				...Q[e.listing.slug]
			} : e.listing;
			return xe.setWalletEntry(n, pe), await xe.resetConnection(e.id), await be(xe, {
				name: e.label,
				icon: e.icon,
				id: e.id,
				url: e.url
			}), !0;
		}, c = async () => !!ke && !!e.listing && (await ke.disconnect(), ke.wallet.setWalletEntry(e.listing, pe), await new Promise(((e) => setTimeout(e, 100))), await be(ke, {
			name: e.label,
			icon: e.icon,
			id: e.id,
			url: e.url
		}), !0), s = async (n) => {
			let t = ((e) => {
				if (l) return l.getMobileRedirect({
					isSolana: e,
					connectOnly: !!C$1,
					useUniversalLink: !1
				});
			})(n);
			return !!t && (await be(t, {
				name: e.label,
				icon: e.icon,
				id: e.id,
				url: e.url
			}), !0);
		};
		if (n && t) me(e);
		else {
			if (n && !t) {
				if (a && !R(a)) return k.debug("Attempting injected EVM connection", {
					wallet: e.id,
					connectorType: a.connectorType
				}), void await be(a, {
					name: e.label,
					icon: e.icon,
					id: e.id,
					url: e.url
				});
				if (import_lib.isMobile && l) {
					if (await s(!1) || await r()) return;
				} else if (await r() || await s(!1)) return;
			}
			if (t && !n) {
				if (o && !R(o)) return k.debug("Attempting injected Solana connection", {
					wallet: e.id,
					connectorType: o.connectorType
				}), void await be(o, {
					name: e.label,
					icon: e.icon,
					id: e.id,
					url: e.url
				});
				if (import_lib.isMobile) {
					if (await s(!0) || await c()) return;
				} else if (await c() || await s(!0)) return;
			}
			if (!R(e.connector)) {
				if (k.debug("Using fallback direct connector", {
					wallet: e.id,
					connectorType: e.connector?.connectorType
				}), xe && "wallet_connect_v2" === e.connector?.connectorType) if (await xe.resetConnection(e.id), "wallet_connect_qr" !== e.id && e.listing) {
					let n = Q[e.listing.slug] ? {
						...e.listing,
						...Q[e.listing.slug]
					} : e.listing;
					xe.setWalletEntry(n, pe);
				} else xe.setWalletEntry({
					id: "wallet_connect_qr",
					name: "WalletConnect",
					rdns: "",
					slug: "wallet-connect",
					homepage: "",
					chains: ["eip155"],
					mobile: {
						native: "",
						universal: void 0
					}
				}, pe);
				ke && "walletconnect_solana" === e.connector?.walletBranding.id && (await ke.disconnect(), "wallet_connect_qr_solana" !== e.id && e.listing ? ke.wallet.setWalletEntry(e.listing, pe) : ke.wallet.setWalletEntry({
					id: "wallet_connect_solana_qr",
					name: "WalletConnect",
					rdns: "",
					slug: "wallet-connect-solana",
					homepage: "",
					chains: ["solana"],
					mobile: {
						native: "",
						universal: void 0
					}
				}, pe), await new Promise(((e) => setTimeout(e, 100)))), await be(e.connector, {
					name: e.label,
					icon: e.icon,
					id: e.id,
					url: e.url
				});
				return;
			}
			e.url ? await be(e.url, {
				name: e.label,
				icon: e.icon,
				id: e.id,
				url: e.url
			}) : k.warn("No available connection method for wallet", { wallet: e.id });
		}
	}), [
		xe,
		ke,
		be,
		me,
		pe,
		oe$1,
		C$1,
		ae
	]);
	return (0, import_react.useEffect)((() => {
		if (!_) return;
		let e = ye.find((({ id: e }) => e === _));
		e && Ee(e).catch(console.error);
	}), [_]), /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(w, {
		className: h$1,
		children: [
			/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Header, {
				icon: S$2 && _e ? void 0 : we && !ue || ue && import_lib.isMobile && we?.icon ? we.icon : we ? void 0 : e$2,
				iconVariant: we && !ue || ue && import_lib.isMobile ? "loading" : void 0,
				iconLoadingStatus: we && !ue || ue && import_lib.isMobile ? {
					success: "success" === ge,
					fail: "error" === ge
				} : void 0,
				title: S$2 && _e ? void 0 : we && !ue ? G("connectWallet.waitingForWallet", { walletName: we.name }) : ue && import_lib.isMobile ? G("connectWallet.waitingForWallet", { walletName: we?.name ?? "connection" }) : We,
				subtitle: S$2 && _e ? void 0 : we && !ue && "string" == typeof we.connector ? G("connectWallet.installAndConnect", { walletName: we.name }) : we && !ue && "string" != typeof we.connector ? "error" === ge ? fe === i.NO_SOLANA_ACCOUNTS ? `The connected wallet has no Solana accounts. Please add a Solana account in ${we.name} and try again.` : G("connectWallet.tryConnectingAgain") : G("connectionStatus.connectOneWallet") : _e ? p ?? (de ? G("connectWallet.connectToAccount", { appName: de.name }) : null) : null,
				showBack: !!ce || !_e,
				showClose: !0,
				onBack: ce || Ce,
				onClose: se
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(w.Body, {
				ref: Se,
				$colorScheme: M$1.appearance.palette.colorScheme,
				style: { marginBottom: ue ? "0.5rem" : void 0 },
				children: [
					Te && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(J, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(e$1, {
						style: { background: "transparent" },
						children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(I$1, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ForwardRef, {}) }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)("input", {
							className: "login-method-button",
							type: "text",
							placeholder: G("connectWallet.searchPlaceholder", { count: String(ve) }),
							onChange: (e) => ze(e.target.value),
							value: Le
						})]
					}) }),
					ue && import_lib.isMobile && "loading" === ge && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: "1rem"
						},
						children: [/*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, {
							variant: "primary",
							onClick: () => window.open(ue.universal ?? ue.native, "_blank"),
							style: { width: "100%" },
							children: G("connectWallet.openInApp")
						}), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(le, {
							value: ue.universal ?? ue.native,
							iconOnly: !0,
							children: "Copy link"
						})]
					}),
					ue && !import_lib.isMobile && "loading" === ge && /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: "1rem"
						},
						children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(le, {
							value: ue.universal ?? ue.native,
							iconOnly: !0,
							children: G("connectWallet.copyLink")
						})
					}),
					ue && !import_lib.isMobile && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(C, {
						size: 280,
						url: ue.universal ?? ue.native,
						squareLogoElement: we?.icon ? "string" == typeof we.icon ? (e) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)("svg", {
							...e,
							children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("image", {
								href: we.icon,
								height: e.height,
								width: e.width
							})
						}) : we.icon : X$1
					}),
					ue && !import_lib.isMobile && we?.url && ("binance" === we.id || "binanceus" === we.id || "binance-defi" === we.id) && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(ie, { children: [/*#__PURE__*/ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Don't have ",
						we.name,
						"? "
					] }), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(n$2, {
						href: we.url,
						target: "_blank",
						size: "sm",
						children: "Download here"
					})] }),
					/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(X, { children: [
						we && !ue && "string" == typeof we.connector && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Z, {
							onClick: () => window.open(we.connector, "_blank"),
							children: [we.icon && ("string" == typeof we.icon ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1, { src: we.icon }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(we.icon, {})), /*#__PURE__*/ (0, import_jsx_runtime.jsx)(te, { children: we.name })]
						}),
						he?.chains.some(((e) => e.startsWith("eip155"))) && !we && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Z, {
							onClick: () => Ee({
								...he,
								chains: he.chains.filter(((e) => e.startsWith("eip155")))
							}),
							children: [
								he.icon && ("string" == typeof he.icon ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1, { src: he.icon }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(he.icon, {})),
								/*#__PURE__*/ (0, import_jsx_runtime.jsx)(te, { children: he.label }),
								/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ee, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(P, {}) })
							]
						}),
						he?.chains.some(((e) => e.startsWith("solana"))) && !we && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(Z, {
							onClick: () => Ee({
								...he,
								chains: he.chains.filter(((e) => e.startsWith("solana")))
							}),
							children: [
								he.icon && ("string" == typeof he.icon ? /*#__PURE__*/ (0, import_jsx_runtime.jsx)(i$1, { src: he.icon }) : /*#__PURE__*/ (0, import_jsx_runtime.jsx)(he.icon, {})),
								/*#__PURE__*/ (0, import_jsx_runtime.jsx)(te, { children: he.label }),
								/*#__PURE__*/ (0, import_jsx_runtime.jsx)(ee, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(V, {}) })
							]
						}),
						_e && /*#__PURE__*/ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!(ve > 0) && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(ne, { children: G("connectWallet.noWalletsFound") }), ve > 0 && !ue && /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
							style: {
								maxHeight: 56 * Math.min(ye.length, 5) + 5,
								width: "100%"
							},
							children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)("div", {
								style: {
									height: `${Ae.getTotalSize()}px`,
									width: "100%",
									position: "relative"
								},
								children: Ae.getVirtualItems().map(((e) => /*#__PURE__*/ (0, import_jsx_runtime.jsx)(Y, {
									index: e.index,
									style: {
										position: "absolute",
										top: 0,
										left: 0,
										height: `${e.size}px`,
										transform: `translateY(${e.start}px)`
									},
									data: {
										wallets: ye,
										walletChainType: oe$1,
										handleWalletClick: Ee
									}
								}, e.key)))
							})
						})] })
					] })
				]
			}),
			/*#__PURE__*/ (0, import_jsx_runtime.jsxs)(w.Footer, { children: [
				we && !ue && "string" != typeof we.connector && "error" === ge && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Actions, { children: /*#__PURE__*/ (0, import_jsx_runtime.jsx)(y, {
					style: {
						width: "100%",
						alignItems: "center"
					},
					variant: "error",
					onClick: () => be(we.connector, {
						name: we.name,
						icon: we.icon,
						id: we.id,
						url: we.url
					}),
					children: G("connectWallet.retry")
				}) }),
				!!(de && de.legal.privacyPolicyUrl && de.legal.termsAndConditionsUrl) && /*#__PURE__*/ (0, import_jsx_runtime.jsx)(h, {
					app: de,
					alwaysShowImplicitConsent: !0
				}),
				/*#__PURE__*/ (0, import_jsx_runtime.jsx)(w.Watermark, {})
			] })
		]
	});
};
var J = gt.div`
  position: sticky;
  // Offset by negative margin to account for focus outline
  margin-top: -3px;
  padding-top: 3px;
  top: -3px;
  z-index: 1;
  background: var(--privy-color-background);
  padding-bottom: calc(var(--screen-space) / 2);
`, X = gt.div`
  display: flex;
  flex-direction: column;
  gap: ${5}px;
`, Z = gt.button`
  && {
    gap: 0.5rem;
    align-items: center;
    display: flex;
    position: relative;
    text-align: left;
    font-weight: 500;
    transition: background 200ms ease-in;
    width: calc(100% - 4px);
    border-radius: var(--privy-border-radius-md);
    padding: 0.75em;
    border: 1px solid var(--privy-color-foreground-4);
    justify-content: space-between;
  }

  &:hover {
    background: var(--privy-color-background-2);
  }
`, ee = gt.span`
  display: flex;
  align-items: center;
  justify-content: end;
  position: relative;

  & > svg {
    border-radius: var(--privy-border-radius-full);
    stroke-width: 2.5;
    width: 100%;
    max-height: 1rem;
    max-width: 1rem;
    flex-shrink: 0;
  }

  & > svg:not(:last-child) {
    border-radius: var(--privy-border-radius-full);
    margin-right: -0.375rem;
  }
`, ne = gt.div`
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`, te = gt.span`
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--privy-color-foreground);
  font-weight: 400;
  flex: 1;
`, le = gt(m)`
  && {
    margin: 0.5rem auto 0 auto;
  }
`, ie = gt.div`
  text-align: center;
  margin-top: 1rem;
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--privy-color-foreground-3);
`;
//#endregion
export { Y as i, G as n, H as r, D as t };

//# sourceMappingURL=ConnectWalletView-DdLbYDM1-CkBhLk7G.js.map