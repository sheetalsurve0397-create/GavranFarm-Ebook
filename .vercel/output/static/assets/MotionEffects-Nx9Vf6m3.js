//#region \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
//#endregion
//#region node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var ctor = payload._result, thenable = ctor();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
//#endregion
//#region node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/not-found.js
/** Determine if a value is a TanStack Router not-found error. */
function isNotFound(obj) {
	return obj?.isNotFound === true;
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/redirect.js
/**
* Create a redirect Response understood by TanStack Router.
*
* Use from route `loader`/`beforeLoad` or server functions to trigger a
* navigation. If `throw: true` is set, the redirect is thrown instead of
* returned. External `href` values are classified as full-document
* navigations when the router resolves the redirect.
*
* @param opts Options for the redirect. Common fields:
* - `href`: absolute URL for external redirects.
* - `statusCode`: HTTP status code to use (defaults to 307).
* - `headers`: additional headers to include on the Response.
* - Standard navigation options like `to`, `params`, `search`, `replace`,
*   and `reloadDocument` for internal redirects.
* @returns A Response augmented with router navigation options.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/redirectFunction
*/
function redirect(opts) {
	opts.statusCode = opts.statusCode || opts.code || 307;
	const headers = new Headers(opts.headers);
	if (opts.href && headers.get("Location") === null) headers.set("Location", opts.href);
	const response = new Response(null, {
		status: opts.statusCode,
		headers
	});
	response.options = opts;
	if (opts.throw) throw response;
	return response;
}
/** Check whether a value is a TanStack Router redirect Response. */
function isRedirect(obj) {
	return obj instanceof Response && !!obj.options;
}
/** Parse a serialized redirect object back into a redirect Response. */
function parseRedirect(obj) {
	if (obj !== null && typeof obj === "object" && obj.isSerializedRedirect) return redirect(obj);
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/ssr/ssr-match-id.js
function dehydrateSsrMatchId(id) {
	return id.replaceAll("/", "#");
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/utils.js
/**
* Return the last element of an array.
* Intended for non-empty arrays used within router internals.
*/
function last(arr) {
	return arr[arr.length - 1];
}
/**
* Apply a value-or-updater to a previous value.
* Accepts either a literal value or a function of the previous value.
*/
function functionalUpdate(updater, previous) {
	if (typeof updater === "function") return updater(previous);
	return updater;
}
var hasOwn = Object.prototype.hasOwnProperty;
function hasKeys(obj) {
	for (const key in obj) if (hasOwn.call(obj, key)) return true;
	return false;
}
var createNull = () => Object.create(null);
var nullReplaceEqualDeep = (prev, next) => replaceEqualDeep(prev, next, true);
function replaceEqualDeep(prev, next, _nullProto, _depth = 0) {
	if (prev === next) return prev;
	if (_depth++ > 500) return next;
	const array = Array.isArray(prev) && Array.isArray(next);
	if (!array && !(isPlainObject(prev) && isPlainObject(next))) return next;
	const prevKeys = Object.keys(prev);
	const previousCount = prevKeys.length;
	const nextKeys = Object.keys(next);
	const length = nextKeys.length;
	if (array ? previousCount !== prev.length || length !== next.length || previousCount && last(prevKeys) !== `${previousCount - 1}` || length && last(nextKeys) !== `${length - 1}` : previousCount !== Object.getOwnPropertyNames(prev).length || length !== Object.getOwnPropertyNames(next).length || Object.getOwnPropertySymbols(next).length) return next;
	let i = 0;
	let child;
	let previous;
	let key;
	if (array) {
		for (; i < length; i++) {
			key = i;
			previous = prev[key];
			child = next[key];
			child = previous === child ? previous : typeof previous === "object" ? replaceEqualDeep(previous, child, _nullProto, _depth) : child;
			if (child !== previous) break;
		}
		if (i === length && previousCount === length) return prev;
	} else {
		let equal = previousCount === length;
		let unchanged = true;
		for (; i < length; i++) {
			key = nextKeys[i];
			previous = prev[key];
			const incoming = next[key];
			child = previous === incoming ? previous : typeof previous === "object" ? replaceEqualDeep(previous, incoming, _nullProto, _depth) : incoming;
			equal &&= child === previous && (prevKeys[i] === key || hasOwn.call(prev, key));
			unchanged &&= Object.is(child, incoming);
			prevKeys[i] = child;
		}
		if (equal) return Object.getOwnPropertySymbols(prev).length ? next : prev;
		if (unchanged) return next;
	}
	const copy = array ? nextKeys.fill(0) : _nullProto ? createNull() : {};
	for (let j = 0; j < length; j++) {
		key = array ? j : nextKeys[j];
		if (array) {
			previous = prev[key];
			if (j > i) {
				child = next[key];
				child = previous === child ? previous : typeof previous === "object" ? replaceEqualDeep(previous, child, _nullProto, _depth) : child;
			}
			copy[key] = j < i ? previous : child;
		} else copy[key] = prevKeys[j];
	}
	return copy;
}
function isPlainObject(o) {
	if (!o || typeof o !== "object") return false;
	return (Object.getPrototypeOf(o)?.constructor ?? Object) === Object;
}
/**
* Perform a deep equality check optimized for router state comparisons.
*
* - `partial`: `b` may omit keys that `a` has (arrays stay length-exact).
* - `explicitUndefined`: keys holding `undefined` take part in the comparison
*   instead of being ignored.
*
* Internal: the flags are positional so hot callers pass no options object.
*/
function deepEqual(a, b, partial, explicitUndefined) {
	if (a === b) return true;
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return false;
		for (let i = 0, l = a.length; i < l; i++) {
			const av = a[i];
			const bv = b[i];
			if (av !== bv && !deepEqual(av, bv, partial, explicitUndefined)) return false;
		}
		return true;
	}
	if (isPlainObject(a) && isPlainObject(b)) {
		if (partial) {
			for (const k in b) if (explicitUndefined || b[k] !== void 0) {
				if (!deepEqual(a[k], b[k], partial, explicitUndefined)) return false;
			}
			return true;
		}
		let aCount = 0;
		if (explicitUndefined) aCount = Object.keys(a).length;
		else for (const k in a) if (a[k] !== void 0) aCount++;
		for (const k in b) if (explicitUndefined || b[k] !== void 0) {
			if (aCount-- === 0 || !deepEqual(a[k], b[k], partial, explicitUndefined)) return false;
		}
		return aCount === 0;
	}
	return false;
}
/**
* Heuristically detect dynamic import "module not found" errors
* across major browsers for lazy route component handling.
*/
function isModuleNotFoundError(error) {
	if (typeof error?.message !== "string") return false;
	return error.message.startsWith("Failed to fetch dynamically imported module") || error.message.startsWith("error loading dynamically imported module") || error.message.startsWith("Importing a module script failed");
}
/**
* Re-encode characters that are unsafe in URL paths.
* Includes ASCII control characters (0x00-0x1F, 0x7F) and a subset of the
* WHATWG URL "path percent-encode set" (", <, >, `, {, }).
*
* Space (0x20) is intentionally excluded — decodeURI decodes %20 to space
* and the router stores decoded spaces in location.pathname. The existing
* encodePathLikeUrl already handles re-encoding spaces for outgoing URLs.
*
* These characters are decoded by decodeURI but must remain percent-encoded
* in paths to match how upstream layers (CDNs, edge middleware, browsers)
* interpret the URL, preventing infinite redirect loops and path mismatches.
*/
var PATH_UNSAFE_RE = /[\x00-\x1f\x7f"<>`{}]/g;
function sanitizePathSegment(segment) {
	return segment.replace(PATH_UNSAFE_RE, (ch) => "%" + ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
}
function decodeSegment(segment) {
	let decoded;
	try {
		decoded = decodeURI(segment);
	} catch {
		decoded = segment.replaceAll(/%[0-9A-F]{2}/gi, (match) => {
			try {
				return decodeURI(match);
			} catch {
				return match;
			}
		});
	}
	return sanitizePathSegment(decoded);
}
/**
* Default list of URL protocols to allow in links, redirects, and navigation.
* Any absolute URL protocol not in this list is treated as dangerous by default.
*/
var DEFAULT_PROTOCOL_ALLOWLIST = [
	"http:",
	"https:",
	"mailto:",
	"tel:"
];
/**
* Extract the explicit URL scheme, including its colon, using WHATWG
* normalization rules. This does not validate the rest of the URL.
*
* Returning `undefined` means "no explicit scheme", not "safe URL";
* protocol-relative URLs such as "//evil.example" require a separate check.
*/
function getUrlScheme(url) {
	if (url[0] === "/") return;
	if (!url.includes(":")) return;
	return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(url)?.[1]?.replace(/[\t\n\r]/g, "").toLowerCase();
}
var protocolRelativePrefixRegex = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
/**
* Check if a URL string uses a protocol that is not in the allowlist or is
* protocol-relative (e.g. "//evil.example"), which can navigate to another host.
* Returns true for blocked protocols like javascript:, blob:, and data:, as
* well as slash/backslash variants of protocol-relative URLs.
*
* Scheme parsing normalizes:
* - Mixed case (JavaScript: → javascript:)
* - Whitespace/control characters (java\nscript: → javascript:)
* - Leading whitespace
*
* For relative URLs without a protocol-relative prefix, returns false.
*
* @param url - The URL string to check
* @param allowlist - Set of protocols to allow
* @returns true if the URL uses a protocol that is not allowed or can escape
* the current origin through a protocol-relative URL
*/
function isDangerousProtocol(url, allowlist) {
	if (!url) return false;
	if (protocolRelativePrefixRegex.test(url)) return true;
	const scheme = getUrlScheme(url);
	return scheme ? !allowlist.has(scheme) : false;
}
var HTML_ESCAPE_LOOKUP = {
	"&": "\\u0026",
	">": "\\u003e",
	"<": "\\u003c",
	"\u2028": "\\u2028",
	"\u2029": "\\u2029"
};
var HTML_ESCAPE_REGEX = /[&><\u2028\u2029]/g;
/**
* Escape HTML special characters in a string to prevent XSS attacks
* when embedding strings in script tags during SSR.
*
* This is essential for preventing XSS vulnerabilities when user-controlled
* content is embedded in inline scripts.
*/
function escapeHtml(str) {
	return str.replace(HTML_ESCAPE_REGEX, (match) => HTML_ESCAPE_LOOKUP[match]);
}
function decodePath(path) {
	if (!path) return path;
	let result = path;
	if (/[%\\\x00-\x1f\x7f]/.test(path)) {
		const re = /%25|%5C/gi;
		let cursor = 0;
		let match;
		result = "";
		while (null !== (match = re.exec(path))) {
			result += decodeSegment(path.slice(cursor, match.index)) + match[0];
			cursor = re.lastIndex;
		}
		result += decodeSegment(cursor ? path.slice(cursor) : path);
	}
	return result;
}
/**
* Encodes a path the same way `new URL()` would, but without the overhead of full URL parsing.
*
* This function encodes:
* - Whitespace characters (spaces → %20, tabs → %09, etc.)
* - Non-ASCII/Unicode characters (emojis, accented characters, etc.)
*
* It preserves:
* - Already percent-encoded sequences (won't double-encode %2F, %25, etc.)
* - ASCII special characters valid in URL paths (@, $, &, +, etc.)
* - Forward slashes as path separators
*
* Used to generate proper href values for SSR without constructing URL objects.
*
* @example
* encodePathLikeUrl('/path/file name.pdf') // '/path/file%20name.pdf'
* encodePathLikeUrl('/path/日本語') // '/path/%E6%97%A5%E6%9C%AC%E8%AA%9E'
* encodePathLikeUrl('/path/already%20encoded') // '/path/already%20encoded' (preserved)
*/
function encodePathLikeUrl(path) {
	if (!/[\s\u0080-\uFFFF]/.test(path)) return path;
	return path.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent);
}
function arraysEqual(a, b) {
	if (a === b) return true;
	if (a.length !== b.length) return false;
	for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
	return true;
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/path.js
/** Remove repeated slashes from a path string. */
function cleanPath(path) {
	return path.replace(/\/{2,}/g, "/");
}
/** Trim leading slashes (except preserving root '/'). */
function trimPathLeft(path) {
	return path === "/" ? path : path.replace(/^\/+/, "");
}
/** Trim trailing slashes (except preserving root '/'). */
function trimPathRight(path) {
	const len = path.length;
	return len > 1 && path[len - 1] === "/" ? path.replace(/\/+$/, "") : path;
}
/** Trim both leading and trailing slashes. */
function trimPath(path) {
	return trimPathRight(trimPathLeft(path));
}
/** Remove a trailing slash from value when appropriate for comparisons. */
function removeTrailingSlash(value, basepath) {
	if (value?.endsWith("/") && value !== "/" && value !== `${basepath}/`) return value.slice(0, -1);
	return value;
}
/**
* Resolve a destination path against a base, honoring trailing-slash policy
* and supporting relative segments (`.`/`..`) and absolute `to` values.
*
* Internal: parameters are positional so the router's hot callers pass no
* options object.
*/
function resolvePath(base, to, trailingSlash = "never", cache) {
	if (to.includes("//")) to = cleanPath(to);
	if (to.startsWith("/")) {
		if (to.length === 1 || trailingSlash === "preserve") return to;
		if (trailingSlash === "always") return to.endsWith("/") ? to : `${to}/`;
		return to.endsWith("/") ? to.slice(0, -1) : to;
	}
	const isBase = to === ".";
	let key;
	if (cache) {
		key = isBase ? base : base + "\0" + to;
		const cached = cache.get(key);
		if (cached) return cached;
	}
	let baseSegments;
	if (isBase) baseSegments = base.split("/");
	else {
		if (base.includes("//")) base = cleanPath(base);
		baseSegments = base.split("/");
		while (baseSegments.length > 1 && last(baseSegments) === "") baseSegments.pop();
		const toSegments = to.split("/");
		for (let index = 0, length = toSegments.length; index < length; index++) {
			const value = toSegments[index];
			if (value === "") {
				if (!index) baseSegments = [value];
				else if (index === length - 1) baseSegments.push(value);
			} else if (value === "..") if (baseSegments.length > 1) baseSegments.pop();
			else baseSegments = [""];
			else if (value === ".") {} else baseSegments.push(value);
		}
	}
	if (baseSegments.length > 1) {
		if (last(baseSegments) === "") {
			if (trailingSlash === "never") baseSegments.pop();
		} else if (trailingSlash === "always") baseSegments.push("");
	}
	const joined = baseSegments.join("/");
	const result = (isBase ? cleanPath(joined) : joined) || "/";
	if (key && cache) cache.set(key, result);
	return result;
}
/**
* Create a pre-compiled decode config from allowed characters.
* Created once for the router's fixed encoding configuration.
*/
function compileDecodeCharMap(pathParamsAllowedCharacters) {
	const charMap = new Map(pathParamsAllowedCharacters.map((char) => [encodeURIComponent(char), char]));
	const regex = new RegExp([...charMap.keys()].join("|").replace(/[.*()]/g, "\\$&"), "g");
	return (encoded) => encoded.replace(regex, (match) => charMap.get(match) ?? match);
}
/** A splat is missing when it has no value; `0` and `false` are stringified like any other param. */
function isMissingSplat(value) {
	return value == null || value === "";
}
function encodeParam(key, value, decoder) {
	if (typeof value !== "string") return "" + (value ?? void 0);
	const splat = key === "_splat";
	if (splat && (!value || /^[a-zA-Z0-9\-._~!/]*$/.test(value))) return value;
	let encoded = encodeURIComponent(value);
	if (splat) encoded = encoded.replaceAll("%2F", "/");
	return decoder ? decoder(encoded) : encoded;
}
/** Substitute current values into parsed segments, optionally collecting raw params. */
function interpolatePath(path, segments, params, decoder, usedParams) {
	const trailingSlash = path.endsWith("/") ? "/" : "";
	let joined = "";
	for (const part of segments) {
		if (typeof part === "string") {
			joined += part;
			continue;
		}
		const [kind, key, prefix, rawSuffix] = part;
		const splat = kind === 2;
		const suffix = splat && rawSuffix !== void 0 ? rawSuffix + trailingSlash : rawSuffix;
		let paramValue = params[key];
		if (kind === 3 && paramValue == null) continue;
		if (usedParams) {
			usedParams[key] = paramValue;
			if (splat) usedParams["*"] = paramValue;
		}
		if (splat && isMissingSplat(paramValue)) {
			if (prefix === "/" && !suffix) continue;
			paramValue = "";
		}
		joined += prefix + encodeParam(key, paramValue, decoder) + (suffix || "");
	}
	return joined + trailingSlash || "/";
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/sieve-cache.js
/**
* A fixed-capacity cache using the SIEVE eviction algorithm
* (https://cachemon.github.io/SIEVE-website/).
*
* Entries live in the Map's FIFO insertion order; a hit only flips a `visited`
* bit instead of relinking the entry, which makes `get` (by far the hottest
* operation here) one `Map.get` plus a boolean store. Eviction sweeps a `hand`
* from the oldest entry towards the newest, clearing `visited` bits until it
* finds an unvisited entry to drop, so entries touched since the last sweep
* survive one more round. This keeps LRU-like hit ratios while being
* scan-resistant.
*/
function createSieveCache(max) {
	const cache = /* @__PURE__ */ new Map();
	let hand;
	let newest;
	return {
		get(key) {
			const entry = cache.get(key);
			if (!entry) return;
			entry.visited = true;
			return entry.value;
		},
		set(key, value) {
			const existing = cache.get(key);
			if (existing) {
				existing.value = value;
				return;
			}
			if (cache.size >= max) {
				let node = hand?.next().value;
				while (!node || node.visited) {
					if (node) node.visited = false;
					else hand = cache.values();
					node = hand.next().value;
				}
				if (node === newest) hand = void 0;
				cache.delete(node.key);
			}
			const entry = {
				key,
				value,
				visited: false
			};
			newest = entry;
			cache.set(key, entry);
		},
		clear() {
			cache.clear();
			hand = void 0;
			newest = void 0;
		}
	};
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/invariant.js
function invariant() {
	throw new Error("Invariant failed");
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/new-process-route-tree.js
var SEGMENT_TYPE_INDEX = 4;
var SEGMENT_TYPE_PATHLESS = 5;
function getParamNames(data) {
	const cached = data.names;
	if (cached) return cached;
	const keys = [];
	for (const segment of data) if (typeof segment !== "string") keys.push(segment[1]);
	return data.names = keys;
}
/** Parse one segment for matching and retain the same record for interpolation. */
function parseSegment(path, start, end) {
	const part = path.slice(start, end);
	if (part.charCodeAt(0) === 36) return part.length === 1 ? [
		2,
		"_splat",
		"",
		void 0
	] : [
		1,
		part.slice(1),
		"",
		""
	];
	const open = part.indexOf("{");
	if (open >= 0) {
		const close = part.indexOf("}", open);
		const optional = part.charCodeAt(open + 1) === 45;
		const nameStart = open + (optional ? 3 : 2);
		if (close >= 0 && part.charCodeAt(nameStart - 1) === 36 && (!optional || nameStart < close)) {
			const key = part.slice(nameStart, close);
			return [
				optional ? 3 : key ? 1 : 2,
				key || "_splat",
				part.slice(0, open),
				path.slice(start + close + 1, key ? end : path.length)
			];
		}
	}
	return part;
}
function parseSegments(defaultCaseSensitive, route, start, node, dynamicListsToSort, parentInterpolation) {
	let cursor = start;
	const path = route.fullPath ?? route.from;
	const options = route.options;
	const length = path.length;
	const literalEnd = path.endsWith("/") ? length - 1 : length;
	const caseSensitive = options?.caseSensitive ?? defaultCaseSensitive;
	const parseParams = options?.params?.parse ?? options?.parseParams;
	let interpolation;
	let literalStart = parentInterpolation ? start - 1 : 0;
	if (!node || path.includes("$")) {
		interpolation = parentInterpolation?.slice() ?? [];
		const tail = last(interpolation);
		if (tail && typeof tail !== "string" && tail[0] === 2) {
			interpolation[interpolation.length - 1] = [
				tail[0],
				tail[1],
				tail[2],
				tail[3] === void 0 ? void 0 : tail[3] + path.substring(start - (path[start - 2] === "/" ? 2 : 1), literalEnd)
			];
			literalStart = length;
		}
	}
	while (cursor < length) {
		const start = cursor;
		const next = path.indexOf("/", start);
		let end = next === -1 ? length : next;
		const segment = parseSegment(path, start, end);
		cursor = end + 1;
		let nextNode;
		if (typeof segment === "string") {
			if (!node) continue;
			let name = segment;
			let staticChildren;
			if (caseSensitive) staticChildren = node.static ??= /* @__PURE__ */ new Map();
			else {
				name = segment.toLowerCase();
				staticChildren = node.staticInsensitive ??= /* @__PURE__ */ new Map();
			}
			const existingNode = staticChildren.get(name);
			if (existingNode) nextNode = existingNode;
			else {
				const next = createSegmentNode(node);
				nextNode = next;
				staticChildren.set(name, next);
			}
		} else {
			const kind = segment[0];
			let prefix = segment[2];
			let suffix = segment[3] ?? "";
			if (kind === 2) {
				end = length;
				cursor = end + 1;
			}
			if (interpolation && literalStart < end) {
				if (literalStart < start - 1) interpolation.push(path.slice(literalStart, start - 1));
				segment[2] = "/" + prefix;
				if (kind === 2 && segment[3] !== void 0 && literalEnd < length) segment[3] = suffix.slice(0, -1);
				interpolation.push(segment);
				literalStart = end;
			}
			if (!node) continue;
			const actuallyCaseSensitive = caseSensitive && !!(prefix || suffix);
			if (!caseSensitive) {
				prefix = prefix.toLowerCase();
				suffix = suffix.toLowerCase();
			}
			const siblings = kind === 1 ? node.dynamic ??= [] : kind === 3 ? node.optional ??= [] : node.wildcard ??= [];
			const existingNode = kind !== 2 && !parseParams && siblings.find((s) => !s.parse && s.caseSensitive === actuallyCaseSensitive && s.prefix === prefix && s.suffix === suffix);
			if (existingNode) nextNode = existingNode;
			else {
				const next = createSegmentNode(node, kind, actuallyCaseSensitive, prefix, suffix);
				nextNode = next;
				siblings.push(next);
				if (siblings.length === 2) dynamicListsToSort?.push(siblings);
			}
		}
		node = nextNode;
	}
	if (interpolation && literalStart < literalEnd) interpolation.push(path.slice(literalStart, literalEnd));
	const segmentData = interpolation?.slice();
	if (!node) return segmentData;
	if (parseParams && route.children && !route.isRoot && route.id && route.id.charCodeAt(route.id.lastIndexOf("/") + 1) === 95) {
		const pathlessNode = createSegmentNode(node, SEGMENT_TYPE_PATHLESS);
		(node.pathless ??= []).push(pathlessNode);
		node = pathlessNode;
	}
	const isLeaf = (route.path || !route.children) && !route.isRoot;
	if (isLeaf && literalEnd < length) {
		const indexNode = createSegmentNode(node, SEGMENT_TYPE_INDEX);
		node.index = indexNode;
		node = indexNode;
	}
	node.parse = parseParams ?? null;
	node.priority = options?.params?.priority ?? 0;
	if (!node.route) {
		node.data = segmentData;
		if (isLeaf) node.route = route;
	}
	return [
		node,
		cursor,
		segmentData
	];
}
function sortDynamic(a, b) {
	if (a.parse && !b.parse) return -1;
	if (!a.parse && b.parse) return 1;
	if (a.parse && b.parse && (a.priority || b.priority)) return b.priority - a.priority;
	if (a.prefix && b.prefix && a.prefix !== b.prefix) {
		if (a.prefix.startsWith(b.prefix)) return -1;
		if (b.prefix.startsWith(a.prefix)) return 1;
	}
	if (a.suffix && b.suffix && a.suffix !== b.suffix) {
		if (a.suffix.endsWith(b.suffix)) return -1;
		if (b.suffix.endsWith(a.suffix)) return 1;
	}
	if (a.prefix && !b.prefix) return -1;
	if (!a.prefix && b.prefix) return 1;
	if (a.suffix && !b.suffix) return -1;
	if (!a.suffix && b.suffix) return 1;
	if (a.caseSensitive && !b.caseSensitive) return -1;
	if (!a.caseSensitive && b.caseSensitive) return 1;
	return 0;
}
function createSegmentNode(parent, kind = 0, caseSensitive, prefix, suffix) {
	return {
		kind,
		depth: parent ? parent.depth + 1 : 0,
		pathless: null,
		index: null,
		static: null,
		staticInsensitive: null,
		dynamic: null,
		optional: null,
		wildcard: null,
		route: null,
		data: void 0,
		parent,
		parse: null,
		priority: 0,
		caseSensitive,
		prefix,
		suffix
	};
}
function processRouteMasks(routeList, processedTree) {
	const segmentTree = createSegmentNode();
	const dynamicListsToSort = [];
	function visit(route, start, parentNode, parentInterpolation) {
		const [node, cursor, segments] = parseSegments(false, route, start, parentNode, dynamicListsToSort, parentInterpolation);
		if (route.children) for (const child of route.children) visit(child, cursor, node, segments);
	}
	for (const route of routeList) visit(route, 1, segmentTree);
	for (const nodes of dynamicListsToSort) nodes.sort(sortDynamic);
	processedTree.masksTree = segmentTree;
	processedTree.flatCache = createSieveCache(1e3);
}
/**
* Take an arbitrary list of routes, create a tree from them (if it hasn't been created already), and match a path against it.
*/
function findFlatMatch(path, processedTree) {
	path ||= "/";
	const cached = processedTree.flatCache.get(path);
	if (cached !== void 0) return cached;
	const result = findMatch(path, processedTree.masksTree);
	processedTree.flatCache.set(path, result);
	return result;
}
/**
* @deprecated keep until v2 so that `router.matchRoute` can keep not caring about the actual route tree
*/
function findSingleMatch(from, caseSensitive, fuzzy, path, processedTree) {
	from ||= "/";
	path ||= "/";
	const key = caseSensitive ? `case\0${from}` : from;
	let tree = processedTree.singleCache.get(key);
	if (!tree) {
		tree = createSegmentNode();
		parseSegments(caseSensitive, { from }, 1, tree);
		processedTree.singleCache.set(key, tree);
	}
	return findMatch(path, tree, fuzzy);
}
function findRouteMatch(path, processedTree, fuzzy = false) {
	const key = fuzzy ? path : `nofuzz\0${path}`;
	const cached = processedTree.matchCache.get(key);
	if (cached !== void 0) return cached;
	path ||= "/";
	let result;
	try {
		result = findMatch(path, processedTree.segmentTree, fuzzy);
	} catch (err) {
		if (err instanceof URIError) result = null;
		else throw err;
	}
	if (result) result.branch = buildRouteBranch(result.route);
	processedTree.matchCache.set(key, result);
	return result;
}
/**
* Processes a route tree into a segment trie for efficient path matching.
* Also builds lookup maps for routes by ID and by trimmed full path.
*/
function processRouteTree(routeTree, caseSensitive = false) {
	const segmentTree = createSegmentNode();
	const dynamicListsToSort = [];
	const routesById = {};
	const routesByPath = {};
	let index = 0;
	function visit(route, start, parentNode, parentInterpolation) {
		route.init(index);
		if (route.id in routesById) invariant();
		routesById[route.id] = route;
		if (index !== 0 && route.path) {
			const trimmedFullPath = trimPathRight(route.fullPath);
			if (!routesByPath[trimmedFullPath] || route.fullPath.endsWith("/")) routesByPath[trimmedFullPath] = route;
		}
		index++;
		const [node, cursor, segments] = parseSegments(caseSensitive, route, start, parentNode, dynamicListsToSort, parentInterpolation);
		route._interpolation = segments;
		if (route.children) for (const child of route.children) visit(child, cursor, node, segments);
	}
	visit(routeTree, 1, segmentTree);
	for (const nodes of dynamicListsToSort) nodes.sort(sortDynamic);
	return {
		processedTree: {
			segmentTree,
			singleCache: createSieveCache(1e3),
			matchCache: createSieveCache(1e3),
			flatCache: null,
			masksTree: null
		},
		routesById,
		routesByPath
	};
}
function findMatch(path, segmentTree, fuzzy = false) {
	const parts = path.split("/");
	const leaf = getNodeMatch(path, parts, segmentTree, fuzzy);
	if (!leaf) return null;
	const [rawParams] = extractParams(path, parts, leaf);
	return {
		route: leaf.node.route,
		rawParams
	};
}
/**
* This function is "resumable":
* - the `leaf` input can contain `extract` and `rawParams` properties from a previous `extractParams` call
* - the returned `state` can be passed back as `extract` in a future call to continue extracting params from where we left off
*
* Inputs are *not* mutated.
*/
function extractParams(path, parts, leaf) {
	const list = buildBranch(leaf.node);
	const names = leaf.node.data && getParamNames(leaf.node.data);
	const rawParams = Object.create(null);
	/** which segment of the path we're currently processing */
	let partIndex = leaf.extract?.part ?? 0;
	/** which node of the route tree branch we're currently processing */
	let nodeIndex = leaf.extract?.node ?? 0;
	/** index of the 1st character of the segment we're processing in the path string */
	let pathIndex = leaf.extract?.path ?? 0;
	/** Next original parameter name, independent of pathless/static nodes. */
	let paramIndex = leaf.extract?.param ?? 0;
	for (; nodeIndex < list.length; partIndex++, nodeIndex++, pathIndex++) {
		const node = list[nodeIndex];
		if (node.kind === SEGMENT_TYPE_INDEX) break;
		if (node.kind === SEGMENT_TYPE_PATHLESS) {
			partIndex--;
			pathIndex--;
			continue;
		}
		const part = parts[partIndex];
		const currentPathIndex = pathIndex;
		if (part) pathIndex += part.length;
		if (node.kind === 1 || node.kind === 3) {
			const name = names[paramIndex++];
			if (node.kind === 3 && leaf.skipped & 1 << nodeIndex) {
				partIndex--;
				pathIndex = currentPathIndex - 1;
				continue;
			}
			const value = node.suffix || node.prefix ? part.substring(node.prefix.length, part.length - node.suffix.length) : part;
			if (value || node.kind === 1) rawParams[name] = decodeURIComponent(value);
		} else if (node.kind === 2) {
			const n = node;
			const value = path.substring(currentPathIndex + n.prefix.length, path.length - n.suffix.length);
			const splat = decodeURIComponent(value);
			rawParams["*"] = splat;
			rawParams._splat = splat;
			break;
		}
	}
	if (leaf.rawParams) Object.assign(rawParams, leaf.rawParams);
	return [rawParams, {
		part: partIndex,
		node: nodeIndex,
		path: pathIndex,
		param: paramIndex
	}];
}
function buildRouteBranch(route) {
	const list = [route];
	while (route.parentRoute) {
		route = route.parentRoute;
		list.push(route);
	}
	list.reverse();
	return list;
}
function buildBranch(node) {
	const list = Array(node.depth + 1);
	do {
		list[node.depth] = node;
		node = node.parent;
	} while (node);
	return list;
}
function getNodeMatch(path, parts, segmentTree, fuzzy) {
	if (path === "/" && segmentTree.index) return {
		node: segmentTree.index,
		skipped: 0
	};
	const trailingSlash = !last(parts);
	const pathIsIndex = trailingSlash && path !== "/";
	const partsLength = parts.length - (trailingSlash ? 1 : 0);
	const stack = [{
		node: segmentTree,
		index: 1,
		skipped: 0,
		statics: 0,
		dynamics: 0,
		optionals: 0
	}];
	let bestFuzzy = null;
	let bestMatch = null;
	while (stack.length) {
		const frame = stack.pop();
		const { node, index, skipped, statics, dynamics, optionals } = frame;
		let { extract, rawParams } = frame;
		if (node.kind === 2 && node.route && !isFrameMoreSpecific(bestMatch, frame)) continue;
		if (node.parse) {
			if (!validateParseParams(path, parts, frame)) continue;
			rawParams = frame.rawParams;
			extract = frame.extract;
		}
		if (fuzzy && node.route && node.kind !== SEGMENT_TYPE_INDEX && isFrameMoreSpecific(bestFuzzy, frame)) bestFuzzy = frame;
		const isBeyondPath = index === partsLength;
		if (isBeyondPath) {
			if (node.route && (!pathIsIndex || node.kind === SEGMENT_TYPE_INDEX || node.kind === 2) && isFrameMoreSpecific(bestMatch, frame)) bestMatch = frame;
			if (!node.optional && !node.wildcard && !node.index && !node.pathless) continue;
		}
		const part = isBeyondPath ? void 0 : parts[index];
		let lowerPart;
		if (isBeyondPath && node.index) {
			const indexFrame = {
				node: node.index,
				index,
				skipped,
				statics,
				dynamics,
				optionals,
				extract,
				rawParams
			};
			let indexValid = true;
			if (node.index.parse) {
				if (!validateParseParams(path, parts, indexFrame)) indexValid = false;
			}
			if (indexValid) {
				if (!dynamics && !optionals && !skipped && isPerfectStaticMatch(statics, partsLength)) return indexFrame;
				if (isFrameMoreSpecific(bestMatch, indexFrame)) bestMatch = indexFrame;
			}
		}
		if (node.wildcard) for (let i = node.wildcard.length - 1; i >= 0; i--) {
			const segment = node.wildcard[i];
			const { prefix, suffix } = segment;
			if (prefix) {
				if (isBeyondPath) continue;
				if (!(segment.caseSensitive ? part : lowerPart ??= part.toLowerCase()).startsWith(prefix)) continue;
			}
			if (suffix) {
				if (isBeyondPath) continue;
				const end = parts.slice(index).join("/");
				const suffixPart = end.slice(-suffix.length);
				if ((segment.caseSensitive ? suffixPart : suffixPart.toLowerCase()) !== suffix || end.length - suffix.length < prefix.length) continue;
			}
			stack.push({
				node: segment,
				index: partsLength,
				skipped,
				statics,
				dynamics,
				optionals,
				extract,
				rawParams
			});
		}
		if (node.optional) {
			const nextSkipped = skipped | 1 << node.depth + 1;
			for (let i = node.optional.length - 1; i >= 0; i--) {
				const segment = node.optional[i];
				stack.push({
					node: segment,
					index,
					skipped: nextSkipped,
					statics,
					dynamics,
					optionals,
					extract,
					rawParams
				});
			}
			if (!isBeyondPath) for (let i = node.optional.length - 1; i >= 0; i--) {
				const segment = node.optional[i];
				const { prefix, suffix } = segment;
				if (prefix || suffix) {
					const casePart = segment.caseSensitive ? part : lowerPart ??= part.toLowerCase();
					if (prefix && !casePart.startsWith(prefix)) continue;
					if (suffix && casePart.indexOf(suffix, casePart.length - suffix.length) < prefix.length) continue;
				}
				stack.push({
					node: segment,
					index: index + 1,
					skipped,
					statics,
					dynamics,
					optionals: optionals + segmentScore(partsLength, index),
					extract,
					rawParams
				});
			}
		}
		if (!isBeyondPath && node.dynamic && part) for (let i = node.dynamic.length - 1; i >= 0; i--) {
			const segment = node.dynamic[i];
			const { prefix, suffix } = segment;
			if (prefix || suffix) {
				const casePart = segment.caseSensitive ? part : lowerPart ??= part.toLowerCase();
				if (prefix && !casePart.startsWith(prefix)) continue;
				if (suffix && casePart.indexOf(suffix, casePart.length - suffix.length) < prefix.length) continue;
			}
			stack.push({
				node: segment,
				index: index + 1,
				skipped,
				statics,
				dynamics: dynamics + segmentScore(partsLength, index),
				optionals,
				extract,
				rawParams
			});
		}
		if (!isBeyondPath && node.staticInsensitive) {
			const match = node.staticInsensitive.get(lowerPart ??= part.toLowerCase());
			if (match) stack.push({
				node: match,
				index: index + 1,
				skipped,
				statics: statics + segmentScore(partsLength, index),
				dynamics,
				optionals,
				extract,
				rawParams
			});
		}
		if (!isBeyondPath && node.static) {
			const match = node.static.get(part);
			if (match) stack.push({
				node: match,
				index: index + 1,
				skipped,
				statics: statics + segmentScore(partsLength, index),
				dynamics,
				optionals,
				extract,
				rawParams
			});
		}
		if (node.pathless) for (let i = node.pathless.length - 1; i >= 0; i--) {
			const segment = node.pathless[i];
			stack.push({
				node: segment,
				index,
				skipped,
				statics,
				dynamics,
				optionals,
				extract,
				rawParams
			});
		}
	}
	if (bestMatch) return bestMatch;
	if (fuzzy && bestFuzzy) {
		let sliceIndex = bestFuzzy.index;
		for (let i = 0; i < bestFuzzy.index; i++) sliceIndex += parts[i].length;
		const splat = sliceIndex === path.length ? "/" : path.slice(sliceIndex);
		bestFuzzy.rawParams ??= Object.create(null);
		bestFuzzy.rawParams["**"] = decodeURIComponent(splat);
		return bestFuzzy;
	}
	return null;
}
function segmentScore(partsLength, index) {
	return 2 ** (partsLength - index - 1);
}
function isPerfectStaticMatch(statics, partsLength) {
	return statics === 2 ** (partsLength - 1) - 1;
}
function validateParseParams(path, parts, frame) {
	let rawParams;
	let state;
	try {
		[rawParams, state] = extractParams(path, parts, frame);
	} catch {
		return null;
	}
	frame.rawParams = rawParams;
	frame.extract = state;
	if (!frame.node.parse) return true;
	try {
		if (frame.node.parse(rawParams) === false) return null;
	} catch {}
	return true;
}
function isFrameMoreSpecific(prev, next) {
	if (!prev) return true;
	return next.statics > prev.statics || next.statics === prev.statics && (next.dynamics > prev.dynamics || next.dynamics === prev.dynamics && (next.optionals > prev.optionals || next.optionals === prev.optionals && ((next.node.kind === SEGMENT_TYPE_INDEX) > (prev.node.kind === SEGMENT_TYPE_INDEX) || next.node.kind === SEGMENT_TYPE_INDEX === (prev.node.kind === SEGMENT_TYPE_INDEX) && next.node.depth > prev.node.depth)));
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/scroll-restoration.js
function getSafeSessionStorage() {
	try {
		return sessionStorage;
	} catch {
		return;
	}
}
var storageKey = "tsr-scroll-restoration-v1_3";
var safeSessionStorage = getSafeSessionStorage();
function createScrollRestorationCache() {
	try {
		return JSON.parse(safeSessionStorage?.getItem("tsr-scroll-restoration-v1_3") || "{}");
	} catch {
		return {};
	}
}
var scrollRestorationCache = /* @__PURE__ */ createScrollRestorationCache();
var scrollRestorationIdAttribute = "data-scroll-restoration-id";
/**
* The default `getKey` function for `useScrollRestoration`.
* It returns the `key` from the location state or the `href` of the location.
*
* The `location.href` is used as a fallback to support the use case where the location state is not available like the initial render.
*/
var defaultGetScrollRestorationKey = (location) => {
	return location.state.__TSR_key || location.href;
};
function getScrollRestorationSelector(element) {
	const attrId = element.getAttribute(scrollRestorationIdAttribute);
	if (attrId) return `[${scrollRestorationIdAttribute}="${attrId}"]`;
	let selector = "";
	let el = element;
	let parent;
	while (parent = el.parentNode) {
		let index = 1;
		let sibling = el;
		while (sibling = sibling.previousElementSibling) index++;
		const part = `${el.localName}:nth-child(${index})`;
		selector = selector ? `${part} > ${selector}` : part;
		el = parent;
	}
	return selector;
}
var ignoreScroll = false;
var windowScrollTarget = "window";
function getElement(selector) {
	try {
		return typeof selector === "function" ? selector() : document.querySelector(selector);
	} catch {}
}
function getScrollToTopElements(scrollToTopSelectors) {
	const elements = /* @__PURE__ */ new Set();
	for (const selector of scrollToTopSelectors) {
		if (selector === windowScrollTarget) continue;
		const element = getElement(selector);
		if (element) elements.add(element);
	}
	return elements;
}
function setupScrollRestoration(router, force) {
	const shouldSetupScrollRestoration = force ?? router.options.scrollRestoration;
	const scroll = router._scroll;
	if (shouldSetupScrollRestoration) scroll.e = true;
	const getKey = router.options.getScrollRestorationKey || defaultGetScrollRestorationKey;
	const trackedScrollTargets = /* @__PURE__ */ new Set();
	const snapshotCurrentScrollTargets = (restoreKey) => {
		const keyEntry = scrollRestorationCache[restoreKey] ||= {};
		for (const target of trackedScrollTargets) if (target === document) keyEntry[windowScrollTarget] = {
			scrollX,
			scrollY
		};
		else if (target.isConnected) keyEntry[getScrollRestorationSelector(target)] = {
			scrollX: target.scrollLeft,
			scrollY: target.scrollTop
		};
	};
	if (shouldSetupScrollRestoration && !scroll.s) {
		scroll.s = true;
		ignoreScroll = false;
		history.scrollRestoration = "manual";
		document.addEventListener("scroll", (event) => {
			if (ignoreScroll) return;
			trackedScrollTargets.add(event.target);
		}, true);
		router.subscribe("onBeforeLoad", (event) => {
			if (event.fromLocation) snapshotCurrentScrollTargets(getKey(event.fromLocation));
			trackedScrollTargets.clear();
		});
		addEventListener("pagehide", () => {
			history.scrollRestoration = "auto";
			snapshotCurrentScrollTargets(getKey(router.stores.resolvedLocation.get() ?? router.stores.location.get()));
			try {
				safeSessionStorage?.setItem(storageKey, JSON.stringify(scrollRestorationCache));
			} catch {}
		});
		addEventListener("pageshow", (event) => {
			if (event.persisted) history.scrollRestoration = "manual";
		});
	}
	if (scroll.r) return;
	scroll.r = true;
	router.subscribe("onRendered", (event) => {
		const behavior = router.options.scrollRestorationBehavior;
		const scrollToTopSelectors = router.options.scrollToTopSelectors;
		const shouldResetScroll = scroll.n;
		const hashNavigation = scroll.h;
		let scrollToTopElements;
		trackedScrollTargets.clear();
		scroll.n = true;
		scroll.h = false;
		if (typeof router.options.scrollRestoration === "function" && !router.options.scrollRestoration({ location: router.latestLocation })) return;
		const cacheKey = getKey(event.toLocation);
		const fromCacheKey = event.fromLocation && getKey(event.fromLocation);
		if (scroll.e && fromCacheKey && fromCacheKey !== cacheKey) {
			const fromElementEntries = scrollRestorationCache[fromCacheKey];
			if (fromElementEntries) {
				let toElementEntries = scrollRestorationCache[cacheKey];
				for (const elementSelector in fromElementEntries) {
					if (elementSelector === windowScrollTarget) {
						if (shouldResetScroll) continue;
					} else {
						const element = getElement(elementSelector);
						if (!element) continue;
						if (shouldResetScroll && scrollToTopSelectors) {
							scrollToTopElements ??= getScrollToTopElements(scrollToTopSelectors);
							if (scrollToTopElements.has(element)) continue;
						}
					}
					if (!toElementEntries) toElementEntries = scrollRestorationCache[cacheKey] = {};
					toElementEntries[elementSelector] ??= fromElementEntries[elementSelector];
				}
			}
		}
		ignoreScroll = true;
		try {
			const hash = event.toLocation.hash;
			const hashScrollIntoViewOptions = event.toLocation.state.__hashScrollIntoViewOptions ?? true;
			let windowRestored = false;
			if (shouldResetScroll) {
				if (!hash && scrollToTopSelectors) scrollToTopElements ??= getScrollToTopElements(scrollToTopSelectors);
				const skipWindowRestore = hash && hashScrollIntoViewOptions && hashNavigation;
				const elementEntries = scroll.e ? scrollRestorationCache[cacheKey] : void 0;
				if (elementEntries) for (const elementSelector in elementEntries) {
					const { scrollX, scrollY } = elementEntries[elementSelector];
					if (elementSelector === windowScrollTarget) {
						if (skipWindowRestore) continue;
						scrollTo({
							top: scrollY,
							left: scrollX,
							behavior
						});
						windowRestored = true;
					} else {
						const element = getElement(elementSelector);
						if (element) {
							element.scrollLeft = scrollX;
							element.scrollTop = scrollY;
							scrollToTopElements?.delete(element);
						}
					}
				}
				if (!hash) {
					const scrollOptions = {
						top: 0,
						left: 0,
						behavior
					};
					if (!windowRestored) scrollTo(scrollOptions);
					if (scrollToTopElements) for (const element of scrollToTopElements) element.scrollTo(scrollOptions);
				}
			}
			if (!windowRestored && hash && hashScrollIntoViewOptions) document.getElementById(hash)?.scrollIntoView(hashScrollIntoViewOptions);
		} finally {
			ignoreScroll = false;
		}
	});
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/qss.js
/**
* Program is a reimplementation of the `qss` package:
* Copyright (c) Luke Edwards luke.edwards05@gmail.com, MIT License
* https://github.com/lukeed/qss/blob/master/license.md
*
* This reimplementation uses modern browser APIs
* (namely URLSearchParams) and TypeScript while still
* maintaining the original functionality and interface.
*
* Update: this implementation has also been mangled to
* fit exactly our use-case (single value per key in encoding).
*/
/**
* Encodes an object into a query string.
* @param obj - The object to encode into a query string.
* @param stringify - An optional custom stringify function.
* @returns The encoded query string.
* @example
* ```
* // Example input: encode({ token: 'foo', key: 'value' })
* // Expected output: "token=foo&key=value"
* ```
*/
function encode(obj, stringify = String) {
	let result;
	for (const key in obj) {
		const val = obj[key];
		if (val !== void 0) (result ||= new URLSearchParams()).set(key, stringify(val));
	}
	return result ? result.toString() : "";
}
/**
* Converts a string value to its appropriate type (string, number, boolean).
* @param mix - The string value to convert.
* @returns The converted value.
* @example
* // Example input: toValue("123")
* // Expected output: 123
*/
function toValue(str) {
	if (!str) return "";
	if (str === "false") return false;
	if (str === "true") return true;
	return +str * 0 === 0 && +str + "" === str ? +str : str;
}
/**
* Decodes a query string into an object.
* @param str - The query string to decode.
* @returns The decoded key-value pairs in an object format.
* @example
* // Example input: decode("token=foo&key=value")
* // Expected output: { "token": "foo", "key": "value" }
*/
function decode(str) {
	const searchParams = new URLSearchParams(str);
	const result = Object.create(null);
	for (const [key, value] of searchParams.entries()) {
		const previousValue = result[key];
		if (previousValue == null) result[key] = toValue(value);
		else if (Array.isArray(previousValue)) previousValue.push(toValue(value));
		else result[key] = [previousValue, toValue(value)];
	}
	return result;
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/searchParams.js
var jsonStart = /^(?:\s|["[{\d-]|fa|nu|tr)/;
/** Default `parseSearch` that strips leading '?' and JSON-parses values. */
var defaultParseSearch = parseSearchWith(JSON.parse);
/** Default `stringifySearch` using JSON.stringify for complex values. */
var defaultStringifySearch = stringifySearchWith(JSON.stringify, JSON.parse);
/**
* Build a `parseSearch` function using a provided JSON-like parser.
*
* The returned function strips a leading `?`, decodes values, and attempts to
* JSON-parse string values using the given `parser`.
*
* @param parser Function to parse a string value (e.g. `JSON.parse`).
* @returns A `parseSearch` function compatible with `Router` options.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/custom-search-param-serialization
*/
function parseSearchWith(parser) {
	const isJsonParser = parser === JSON.parse;
	return (searchStr) => {
		if (searchStr[0] === "?") searchStr = searchStr.slice(1);
		const query = decode(searchStr);
		for (const key in query) {
			const value = query[key];
			if (typeof value === "string") {
				if (isJsonParser && !jsonStart.test(value)) continue;
				try {
					query[key] = parser(value);
				} catch (_err) {}
			}
		}
		return query;
	};
}
/**
* Build a `stringifySearch` function using a provided serializer.
*
* Non-primitive values are serialized with `stringify`. If a `parser` is
* supplied, string values that are parseable are re-serialized to ensure
* symmetry with `parseSearch`.
*
* @param stringify Function to serialize a value (e.g. `JSON.stringify`).
* @param parser Optional parser to detect parseable strings.
* @returns A `stringifySearch` function compatible with `Router` options.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/custom-search-param-serialization
*/
function stringifySearchWith(stringify, parser) {
	const isJsonParser = parser === JSON.parse;
	function stringifyValue(val) {
		if (val && typeof val === "object") try {
			return stringify(val);
		} catch (_err) {}
		else if (parser && typeof val === "string") {
			if (isJsonParser && !jsonStart.test(val)) return val;
			try {
				parser(val);
				return stringify(val);
			} catch (_err) {}
		}
		return val;
	}
	return (search) => {
		const searchStr = encode(search, stringifyValue);
		return searchStr ? `?${searchStr}` : "";
	};
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/root.js
/** Stable identifier used for the root route in a route tree. */
var rootRouteId = "__root__";
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/rewrite.js
/** Create a rewrite pair that strips/adds a basepath on input/output. */
function rewriteBasepath(basepath, caseSensitive, rewrite) {
	const trimmedBasepath = trimPath(basepath);
	const normalizedBasepath = `/${trimmedBasepath}`;
	const checkBasepath = caseSensitive ? normalizedBasepath : normalizedBasepath.toLowerCase();
	const checkBasepathWithSlash = `${checkBasepath}/`;
	const basepathRewrite = {
		input: ({ url }) => {
			const pathname = caseSensitive ? url.pathname : url.pathname.toLowerCase();
			if (pathname === checkBasepath) url.pathname = "/";
			else if (pathname.startsWith(checkBasepathWithSlash)) url.pathname = url.pathname.slice(normalizedBasepath.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = cleanPath(`/${trimmedBasepath}${url.pathname}`);
			return url;
		}
	};
	return rewrite ? {
		input: ({ url }) => executeRewriteInput(rewrite, basepathRewrite.input({ url })),
		output: ({ url }) => basepathRewrite.output({ url: executeRewriteOutput(rewrite, url) })
	} : basepathRewrite;
}
/** Execute a location input rewrite if provided. */
function executeRewriteInput(rewrite, url) {
	const res = rewrite?.input?.({ url });
	if (res) {
		if (typeof res === "string") return new URL(res);
		else if (res instanceof URL) return res;
	}
	return url;
}
/** Execute a location output rewrite if provided. */
function executeRewriteOutput(rewrite, url) {
	const res = rewrite?.output?.({ url });
	if (res) {
		if (typeof res === "string") return new URL(res);
		else if (res instanceof URL) return res;
	}
	return url;
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/stores.js
/** SSR non-reactive createMutableStore */
function createNonReactiveMutableStore(initialValue) {
	let value = initialValue;
	return {
		get() {
			return value;
		},
		set(nextOrUpdater) {
			value = functionalUpdate(nextOrUpdater, value);
		}
	};
}
/** SSR non-reactive createReadonlyStore */
function createNonReactiveReadonlyStore(read) {
	return { get() {
		return read();
	} };
}
function createRouterStores(initialLocation, config) {
	const { createMutableStore, createReadonlyStore, batch } = config;
	const byRoute = /* @__PURE__ */ new Map();
	const status = createMutableStore("idle");
	const location = createMutableStore(initialLocation);
	const resolvedLocation = createMutableStore(void 0);
	const ids = createMutableStore([]);
	const matches = createReadonlyStore(() => ids.get().map((id) => byRoute.get(id).get()));
	const __store = createReadonlyStore(() => ({
		status: status.get(),
		isLoading: status.get() === "pending",
		matches: matches.get(),
		location: location.get(),
		resolvedLocation: resolvedLocation.get()
	}));
	function getMatchStore(routeId) {
		let matchStore = byRoute.get(routeId);
		if (!matchStore) {
			matchStore = createMutableStore(void 0);
			byRoute.set(routeId, matchStore);
		}
		return matchStore;
	}
	const store = {
		status,
		location,
		resolvedLocation,
		ids,
		matches,
		byRoute,
		__store,
		getMatchStore,
		setMatches
	};
	function setMatches(nextMatches) {
		const previousIds = ids.get();
		const nextIds = nextMatches.map((match) => match.routeId);
		batch(() => {
			if (!arraysEqual(previousIds, nextIds)) ids.set(nextIds);
			for (const id of previousIds) if (!nextIds.includes(id)) byRoute.get(id).set(() => void 0);
			for (const nextMatch of nextMatches) {
				const matchStore = getMatchStore(nextMatch.routeId);
				if (matchStore.get() !== nextMatch) matchStore.set(nextMatch);
			}
		});
	}
	return store;
}
//#endregion
//#region node_modules/@tanstack/history/dist/esm/index.js
var stateIndexKey = "__TSR_index";
var popStateEvent = "popstate";
var beforeUnloadEvent = "beforeunload";
/**
* Turn protocol-relative inputs such as "//evil.example" into paths
* such as "/evil.example", keeping navigation on the current origin.
*
* For HTTP(S) URLs, WHATWG parsing ignores leading C0 controls and spaces,
* removes tabs/newlines, and treats backslashes as slashes, so inputs like
* "/\evil.example" also need normalization. This only allocates when those
* rules would make the input protocol-relative.
*/
var protocolRelativePrefix = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
function normalizeProtocolRelative(url) {
	const match = protocolRelativePrefix.exec(url);
	return match ? "/" + url.slice(match[0].length) : url;
}
function normalizeHref(href) {
	if (/[\x00-\x1f\x7f]/.test(href)) href = href.replace(/[\x00-\x1f\x7f]/g, (character) => "	\n\r".includes(character) ? "" : encodeURIComponent(character));
	return normalizeProtocolRelative(href);
}
function createHistory(opts) {
	let location = opts.getLocation();
	const subscribers = /* @__PURE__ */ new Set();
	const notify = (action) => {
		location = opts.getLocation();
		subscribers.forEach((subscriber) => subscriber({
			location,
			action
		}));
	};
	const handleIndexChange = (action) => {
		if (opts.notifyOnIndexChange ?? true) notify(action);
		else location = opts.getLocation();
	};
	const tryNavigation = async (args) => {
		const blockers = args.navigateOpts?.ignoreBlocker ? void 0 : opts.getBlockers?.();
		if (typeof document !== "undefined" && blockers?.length && (args.type === "PUSH" || args.type === "REPLACE")) for (const blocker of blockers) {
			const nextLocation = parseHref(args.path, args.state);
			if (await blocker.blockerFn({
				currentLocation: location,
				nextLocation,
				action: args.type
			})) {
				opts.onBlocked?.();
				return;
			}
		}
		args.task();
	};
	return {
		get location() {
			return location;
		},
		get length() {
			return opts.getLength();
		},
		subscribers,
		subscribe: (cb) => {
			subscribers.add(cb);
			return () => {
				subscribers.delete(cb);
			};
		},
		push: (path, state, navigateOpts) => {
			const currentIndex = location.state[stateIndexKey];
			state = assignKeyAndIndex(currentIndex + 1, state);
			tryNavigation({
				task: () => {
					opts.pushState(path, state);
					notify({ type: "PUSH" });
				},
				navigateOpts,
				type: "PUSH",
				path,
				state
			});
		},
		replace: (path, state, navigateOpts) => {
			const currentIndex = location.state[stateIndexKey];
			state = assignKeyAndIndex(currentIndex, state);
			tryNavigation({
				task: () => {
					opts.replaceState(path, state);
					notify({ type: "REPLACE" });
				},
				navigateOpts,
				type: "REPLACE",
				path,
				state
			});
		},
		go: (index, navigateOpts) => {
			tryNavigation({
				task: () => {
					opts.go(index, navigateOpts?.ignoreBlocker ?? false);
					handleIndexChange({
						type: "GO",
						index
					});
				},
				navigateOpts,
				type: "GO"
			});
		},
		back: (navigateOpts) => {
			tryNavigation({
				task: () => {
					opts.back(navigateOpts?.ignoreBlocker ?? false);
					handleIndexChange({ type: "BACK" });
				},
				navigateOpts,
				type: "BACK"
			});
		},
		forward: (navigateOpts) => {
			tryNavigation({
				task: () => {
					opts.forward(navigateOpts?.ignoreBlocker ?? false);
					handleIndexChange({ type: "FORWARD" });
				},
				navigateOpts,
				type: "FORWARD"
			});
		},
		canGoBack: () => location.state[stateIndexKey] !== 0,
		createHref: (str) => opts.createHref(str),
		block: (blocker) => {
			if (!opts.setBlockers) return () => {};
			const blockers = opts.getBlockers?.() ?? [];
			opts.setBlockers([...blockers, blocker]);
			return () => {
				const blockers = opts.getBlockers?.() ?? [];
				opts.setBlockers?.(blockers.filter((b) => b !== blocker));
			};
		},
		flush: () => opts.flush?.(),
		destroy: () => opts.destroy?.(),
		notify,
		_getBlockers: () => opts.getBlockers?.() ?? []
	};
}
function assignKeyAndIndex(index, state) {
	const key = createRandomKey();
	return {
		...state,
		key,
		__TSR_key: key,
		[stateIndexKey]: index
	};
}
/**
* Creates a history object that can be used to interact with the browser's
* navigation. This is a lightweight API wrapping the browser's native methods.
* It is designed to work with TanStack Router, but could be used as a standalone API as well.
* IMPORTANT: This API implements history throttling via a microtask to prevent
* excessive calls to the history API. In some browsers, calling history.pushState or
* history.replaceState in quick succession can cause the browser to ignore subsequent
* calls. This API smooths out those differences and ensures that your application
* state will *eventually* match the browser state. In most cases, this is not a problem,
* but if you need to ensure that the browser state is up to date, you can use the
* `history.flush` method to immediately flush all pending state changes to the browser URL.
* @param opts
* @param opts.getHref A function that returns the current href (path + search + hash)
* @param opts.createHref A function that takes a path and returns a href (path + search + hash)
* @returns A history instance
*/
function createBrowserHistory(opts) {
	const win = opts?.window ?? (typeof document !== "undefined" ? window : void 0);
	const originalPushState = win.history.pushState;
	const originalReplaceState = win.history.replaceState;
	let blockers = [];
	const _getBlockers = () => blockers;
	const _setBlockers = (newBlockers) => blockers = newBlockers;
	const createHref = (path) => normalizeHref(opts?.createHref ? opts.createHref(path) : path);
	const parseLocation = opts?.parseLocation ?? (() => parseHref(`${win.location.pathname}${win.location.search}${win.location.hash}`, win.history.state));
	if (!win.history.state?.__TSR_key && !win.history.state?.key) {
		const addedKey = createRandomKey();
		win.history.replaceState({
			[stateIndexKey]: 0,
			key: addedKey,
			__TSR_key: addedKey
		}, "");
	}
	let currentLocation = parseLocation();
	let rollbackLocation;
	let nextPopIsGo = false;
	let ignoreNextPop = false;
	let skipBlockerNextPop = false;
	let ignoreNextBeforeUnload = false;
	const getLocation = () => currentLocation;
	let next;
	const flush = () => {
		if (!next) return;
		history._ignoreSubscribers = true;
		(next[2] ? win.history.pushState : win.history.replaceState)(next[1], "", next[0]);
		history._ignoreSubscribers = false;
		next = void 0;
		rollbackLocation = void 0;
	};
	const queueHistoryAction = (isPush, destHref, state) => {
		const href = opts?.createHref ? createHref(destHref) : void 0;
		const hasPendingAction = !!next;
		if (!hasPendingAction) rollbackLocation = currentLocation;
		currentLocation = parseHref(destHref, state);
		next = [
			href ?? currentLocation.href,
			state,
			next?.[2] || isPush
		];
		if (!hasPendingAction) queueMicrotask(() => flush());
	};
	const onPushPop = (type) => {
		currentLocation = parseLocation();
		history.notify({ type });
	};
	const onPushPopEvent = async () => {
		ignoreNextBeforeUnload = false;
		if (ignoreNextPop) {
			ignoreNextPop = false;
			return;
		}
		const nextLocation = parseLocation();
		const delta = nextLocation.state[stateIndexKey] - currentLocation.state[stateIndexKey];
		const isForward = delta === 1;
		const isBack = delta === -1;
		const isGo = !isForward && !isBack || nextPopIsGo;
		nextPopIsGo = false;
		const action = isGo ? "GO" : isBack ? "BACK" : "FORWARD";
		const notify = isGo ? {
			type: "GO",
			index: delta
		} : { type: isBack ? "BACK" : "FORWARD" };
		if (skipBlockerNextPop) skipBlockerNextPop = false;
		else {
			const blockers = _getBlockers();
			if (typeof document !== "undefined" && blockers.length) {
				for (const blocker of blockers) if (await blocker.blockerFn({
					currentLocation,
					nextLocation,
					action
				})) {
					ignoreNextPop = true;
					win.history.go(-delta);
					history.notify(notify);
					return;
				}
			}
		}
		currentLocation = parseLocation();
		history.notify(notify);
	};
	const onBeforeUnload = (e) => {
		if (ignoreNextBeforeUnload) {
			ignoreNextBeforeUnload = false;
			return;
		}
		let shouldBlock = false;
		const blockers = _getBlockers();
		if (typeof document !== "undefined" && blockers.length) for (const blocker of blockers) {
			const shouldHaveBeforeUnload = blocker.enableBeforeUnload ?? true;
			if (shouldHaveBeforeUnload === true) {
				shouldBlock = true;
				break;
			}
			if (typeof shouldHaveBeforeUnload === "function" && shouldHaveBeforeUnload() === true) {
				shouldBlock = true;
				break;
			}
		}
		if (shouldBlock) {
			e.preventDefault();
			return e.returnValue = "";
		}
	};
	const history = createHistory({
		getLocation,
		getLength: () => win.history.length,
		pushState: (href, state) => queueHistoryAction(true, href, state),
		replaceState: (href, state) => queueHistoryAction(false, href, state),
		back: (ignoreBlocker) => {
			if (ignoreBlocker) {
				skipBlockerNextPop = true;
				ignoreNextBeforeUnload = true;
			}
			return win.history.back();
		},
		forward: (ignoreBlocker) => {
			if (ignoreBlocker) {
				skipBlockerNextPop = true;
				ignoreNextBeforeUnload = true;
			}
			win.history.forward();
		},
		go: (n, ignoreBlocker) => {
			nextPopIsGo = true;
			if (ignoreBlocker) {
				skipBlockerNextPop = true;
				ignoreNextBeforeUnload = true;
			}
			win.history.go(n);
		},
		createHref,
		flush,
		destroy: () => {
			win.history.pushState = originalPushState;
			win.history.replaceState = originalReplaceState;
			win.removeEventListener(beforeUnloadEvent, onBeforeUnload, { capture: true });
			win.removeEventListener(popStateEvent, onPushPopEvent);
		},
		onBlocked: () => {
			if (rollbackLocation && currentLocation !== rollbackLocation) currentLocation = rollbackLocation;
		},
		getBlockers: _getBlockers,
		setBlockers: _setBlockers,
		notifyOnIndexChange: false
	});
	history._ignoreNextBeforeUnload = (href) => {
		ignoreNextBeforeUnload = false;
		try {
			href = new URL(href, win.document.baseURI).href;
			ignoreNextBeforeUnload = /^https?:/.test(href) && (!href.includes("#") || href.split("#")[0] !== win.location.href.split("#")[0]);
		} catch {}
	};
	win.addEventListener(beforeUnloadEvent, onBeforeUnload, { capture: true });
	win.addEventListener(popStateEvent, onPushPopEvent);
	win.history.pushState = function(...args) {
		const res = originalPushState.apply(win.history, args);
		if (!history._ignoreSubscribers) onPushPop("PUSH");
		return res;
	};
	win.history.replaceState = function(...args) {
		const res = originalReplaceState.apply(win.history, args);
		if (!history._ignoreSubscribers) onPushPop("REPLACE");
		return res;
	};
	return history;
}
function parseHref(href, state) {
	const sanitizedHref = normalizeHref(href);
	const hashIndex = sanitizedHref.indexOf("#");
	const searchIndex = sanitizedHref.indexOf("?");
	if (!state) {
		const key = createRandomKey();
		state = {
			[stateIndexKey]: 0,
			key,
			__TSR_key: key
		};
	}
	return {
		href: sanitizedHref,
		pathname: sanitizedHref.slice(0, hashIndex > -1 ? searchIndex > -1 ? Math.min(hashIndex, searchIndex) : hashIndex : searchIndex > -1 ? searchIndex : sanitizedHref.length),
		hash: hashIndex > -1 ? sanitizedHref.slice(hashIndex) : "",
		search: searchIndex > -1 ? sanitizedHref.slice(searchIndex, hashIndex === -1 ? void 0 : hashIndex) : "",
		state
	};
}
function createRandomKey() {
	return (Math.random() + 1).toString(36).slice(7);
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/router.js
function isExternalUrl(url, origin) {
	return url.protocol !== "http:" && url.protocol !== "https:" || url.origin !== origin || !!url.username || !!url.password;
}
function getUrlPath(url) {
	return url.pathname + url.search + url.hash;
}
function routeNeedsLoad(route) {
	return route.options.loader || route.options.beforeLoad || route.lazyFn || route.options.component?.preload || route.options.pendingComponent?.preload;
}
/**
* Convert an unknown error into a minimal, serializable object.
* Includes name and message (and stack in development).
*/
function defaultSerializeError(err) {
	if (err instanceof Error) return {
		name: err.name,
		message: err.message
	};
	return { data: err };
}
/**
* Compute whether path, href or hash changed between previous and current
* resolved locations.
*/
function getLocationChangeInfo(location, resolvedLocation) {
	return {
		fromLocation: resolvedLocation,
		toLocation: location,
		pathChanged: resolvedLocation?.pathname !== location.pathname,
		hrefChanged: resolvedLocation?.href !== location.href,
		hashChanged: resolvedLocation?.hash !== location.hash
	};
}
/**
* Return only state owned by the application, excluding volatile history
* bookkeeping. Mask payloads (`__tempLocation`/`__tempKey`) are kept: they
* distinguish otherwise-identical locations.
*/
function _getUserHistoryState({ key: _key, __TSR_key: _tsrKey, __TSR_index: _tsrIndex, __hashScrollIntoViewOptions: _hashScroll, ...state }) {
	return state;
}
function lifecycleEnd(matches) {
	return matches.findIndex((match) => match.status === "error" || match.status === "notFound" || match._notFound) + 1;
}
/** Run route lifecycle callbacks in leave/enter/stay phases. */
function runRouteLifecycle(router, previous, matches, previousEnd, nextEnd, owner) {
	if (previousEnd) previous = previous.slice(0, previousEnd);
	if (nextEnd) matches = matches.slice(0, nextEnd);
	for (const match of previous) {
		if (owner && router._tx !== owner) return;
		if (!matches.some((candidate) => candidate.routeId === match.routeId)) router.routesById[match.routeId].options.onLeave?.(match);
	}
	for (const match of matches) {
		if (owner && router._tx !== owner) return;
		router.routesById[match.routeId].options[previous.some((candidate) => candidate.routeId === match.routeId) ? "onStay" : "onEnter"]?.(match);
	}
}
/**
* Core, framework-agnostic router engine that powers TanStack Router.
*
* Provides navigation, matching, loading, preloading, caching and event APIs
* used by framework adapters (React/Solid). Prefer framework helpers like
* `createRouter` in app code.
*
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/RouterType
*/
var RouterCore = class {
	/**
	* @deprecated Use the `createRouter` function instead
	*/
	constructor(options, getStoreConfig) {
		this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`;
		this._scroll = { n: true };
		this.subscribers = /* @__PURE__ */ new Set();
		this._cache = /* @__PURE__ */ new Map();
		this._committed = [];
		this.startTransition = async (fn) => {
			fn();
			return false;
		};
		this.update = (newOptions) => {
			const prevOptions = this.options;
			this.options = {
				...prevOptions,
				...newOptions
			};
			this.isServer = this.options.isServer ?? false ?? typeof document === "undefined";
			this.staticLocations = /* @__PURE__ */ new WeakMap();
			this.protocolAllowlist = new Set(this.options.protocolAllowlist);
			if (!this.history || this.options.history && this.options.history !== this.history) if (!this.options.history) this.history = createBrowserHistory();
			else this.history = this.options.history;
			this.origin = this.options.origin;
			if (!this.origin) if (window?.origin && window.origin !== "null") this.origin = window.origin;
			else this.origin = "http://localhost";
			const nextBasepath = this.options.basepath ?? "/";
			const nextRewriteOption = this.options.rewrite;
			const rewriteChanged = this.basepath !== nextBasepath || prevOptions?.rewrite !== nextRewriteOption || prevOptions?.caseSensitive !== this.options.caseSensitive;
			if (rewriteChanged) {
				this.basepath = nextBasepath;
				this.rewrite = nextBasepath !== "/" && trimPath(nextBasepath) ? rewriteBasepath(nextBasepath, this.options.caseSensitive, nextRewriteOption) : nextRewriteOption;
			}
			if (this.history) this.updateLatestLocation();
			if (this.options.routeTree !== this.routeTree || false) {
				this.routeTree = this.options.routeTree;
				let processRouteTreeResult;
				processRouteTreeResult = this.buildRouteTree();
				this.setRoutes(processRouteTreeResult);
			}
			if (!this.stores) {
				if (this.latestLocation) {
					const config = this.getStoreConfig(this);
					this.batch = config.batch;
					this.stores = createRouterStores(this.latestLocation, config);
					setupScrollRestoration(this);
				}
			} else if (rewriteChanged) this.stores.location.set(this.latestLocation);
		};
		this.updateLatestLocation = () => {
			this.latestLocation = this.parseLocation(this.history.location, this.latestLocation);
		};
		this.buildRouteTree = () => {
			const result = processRouteTree(this.routeTree, this.options.caseSensitive);
			if (this.options.routeMasks) processRouteMasks(this.options.routeMasks, result.processedTree);
			return {
				...result,
				resolvePathCache: createSieveCache(1e3)
			};
		};
		this.subscribe = (eventType, fn) => {
			const listener = {
				eventType,
				fn
			};
			this.subscribers.add(listener);
			return () => {
				this.subscribers.delete(listener);
			};
		};
		this.emit = (routerEvent) => {
			for (const listener of this.subscribers) if (listener.eventType === routerEvent.type) try {
				listener.fn(routerEvent);
			} catch (e) {
				console.error(e);
			}
		};
		this.parseLocation = (locationToParse, previousLocation) => {
			const parse = ({ pathname, search, hash, href }, state) => {
				if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(pathname)) {
					const parsedSearch = this.options.parseSearch(search);
					const searchStr = this.options.stringifySearch(parsedSearch);
					return {
						href: pathname + searchStr + hash,
						publicHref: pathname + searchStr + hash,
						pathname: decodePath(pathname),
						external: false,
						searchStr,
						search: nullReplaceEqualDeep(previousLocation?.search, parsedSearch),
						hash: decodePath(hash.slice(1)),
						state: replaceEqualDeep(previousLocation?.state, state)
					};
				}
				const url = executeRewriteInput(this.rewrite, new URL(href, this.origin));
				const parsedSearch = this.options.parseSearch(url.search);
				const searchStr = this.options.stringifySearch(parsedSearch);
				url.search = searchStr;
				return {
					href: url.href.replace(url.origin, ""),
					publicHref: href,
					pathname: decodePath(normalizeProtocolRelative(url.pathname)),
					external: !!this.rewrite && isExternalUrl(url, this.origin),
					searchStr,
					search: nullReplaceEqualDeep(previousLocation?.search, parsedSearch),
					hash: decodePath(url.hash.slice(1)),
					state: replaceEqualDeep(previousLocation?.state, state)
				};
			};
			const location = parse(locationToParse, locationToParse.state);
			const { __tempLocation, __tempKey } = location.state;
			if (__tempLocation && (!__tempKey || __tempKey === this.tempLocationKey)) {
				const parsedTempLocation = parse(__tempLocation, {
					...__tempLocation.state,
					__tempLocation: void 0,
					key: location.state.key,
					__TSR_key: location.state.__TSR_key
				});
				parsedTempLocation.maskedLocation = location;
				return parsedTempLocation;
			}
			return location;
		};
		this.matchRoutes = (pathnameOrNext, locationSearchOrOpts, opts) => {
			if (typeof pathnameOrNext === "string") return this.matchRoutesInternal({
				pathname: pathnameOrNext,
				search: locationSearchOrOpts
			}, opts);
			return this.matchRoutesInternal(pathnameOrNext, locationSearchOrOpts);
		};
		this.getMatchedRoutes = (pathname) => {
			const rawParams = Object.create(null);
			const match = findRouteMatch(trimPathRight(pathname), this.processedTree, true);
			if (match) Object.assign(rawParams, match.rawParams);
			return [
				match?.branch || [this.routesById["__root__"]],
				rawParams,
				match?.route
			];
		};
		this.buildLocation = (opts) => {
			{
				const cached = this.staticLocations.get(opts);
				if (cached) return cached;
			}
			let usedCurrent = false;
			const build = (dest = {}) => {
				if (dest.href) {
					const parsed = parseHref(dest.href, {});
					dest = {
						...dest,
						to: executeRewriteInput(this.rewrite, new URL(parsed.pathname, this.origin)).pathname,
						search: this.options.parseSearch(parsed.search),
						hash: parsed.hash.slice(1)
					};
				}
				const currentLocation = opts._fromLocation || this._pendingLocation || this.latestLocation;
				let lightweight;
				const current = () => {
					usedCurrent = true;
					return currentLocation;
				};
				const currentMatch = () => lightweight ??= this.matchRoutesLightweight(current());
				const to = dest.to ? `${dest.to}` : ".";
				const nextTo = resolvePath(to[0] === "/" ? "" : dest.unsafeRelative === "path" ? current().pathname : dest.from ?? currentMatch()[1], to, this.options.trailingSlash, this.resolvePathCache);
				const destRoute = this.routesByPath[trimPathRight(nextTo)];
				const isTemplate = nextTo.includes("$");
				let destRoutes;
				if (destRoute) destRoutes = destRoute._branch ??= buildRouteBranch(destRoute);
				else if (isTemplate) destRoutes = [];
				else {
					const [matchedRoutes, rawParams, foundRoute] = this.getMatchedRoutes(nextTo);
					destRoutes = matchedRoutes;
					if (this.options.notFoundRoute && (!foundRoute || foundRoute.path !== "/" && rawParams["**"])) destRoutes = [...destRoutes, this.options.notFoundRoute];
				}
				const interpolation = isTemplate ? destRoute?._interpolation ?? parseSegments(false, { fullPath: nextTo }, 0) : void 0;
				let nextParams;
				for (const route of destRoutes) {
					const fn = route.options.params?.stringify ?? route.options.stringifyParams;
					if (fn) {
						const fromParams = currentMatch()[3];
						nextParams ??= resolveNextParams(dest.params, fromParams);
						if (!hasKeys(nextParams)) break;
						if (nextParams === fromParams) nextParams = Object.assign(createNull(), nextParams);
						try {
							Object.assign(nextParams, fn(nextParams));
						} catch {}
					}
				}
				nextParams ??= resolveNextParams(dest.params, needsInheritedParams(dest.params, interpolation) ? currentMatch()[3] : EMPTY_RECORD);
				const nextPathname = opts.leaveParams ? nextTo : normalizeProtocolRelative(decodePath(interpolation ? interpolatePath(nextTo, interpolation, nextParams, this.pathParamsDecoder) : nextTo));
				const middlewares = getSearchMiddlewares(destRoutes, opts._includeValidateSearch);
				const fromSearch = () => {
					let search = currentMatch()[2];
					if (opts._includeValidateSearch && this.options.search?.strict) {
						const validatedSearch = {};
						destRoutes.forEach((route) => {
							if (route.options.validateSearch) try {
								Object.assign(validatedSearch, validateSearch(route.options.validateSearch, {
									...validatedSearch,
									...search
								}));
							} catch {}
						});
						search = validatedSearch;
					}
					return search;
				};
				const nextSearch = middlewares.length ? applySearchMiddleware(middlewares, fromSearch(), dest) : dest.search === true ? fromSearch() : typeof dest.search === "function" ? dest.search(fromSearch()) : dest.search || EMPTY_RECORD;
				const searchStr = this.options.stringifySearch(nextSearch);
				const hash = dest.hash === true ? current().hash : typeof dest.hash === "function" ? dest.hash(current().hash) : dest.hash || void 0;
				const hashStr = hash ? `#${hash}` : "";
				const nextState = !dest.state ? EMPTY_RECORD : dest.state === true ? current().state : typeof dest.state === "function" ? dest.state(current().state) : dest.state;
				const fullPath = `${nextPathname}${searchStr}${hashStr}`;
				let href;
				let publicHref;
				let external = false;
				if (this.rewrite) {
					const url = new URL(fullPath, this.origin);
					const origin = url.origin;
					const rewrittenUrl = executeRewriteOutput(this.rewrite, url);
					href = getUrlPath(url);
					if (isExternalUrl(rewrittenUrl, origin)) {
						publicHref = rewrittenUrl.href;
						external = true;
					} else publicHref = normalizeProtocolRelative(getUrlPath(rewrittenUrl));
				} else {
					href = encodePathLikeUrl(fullPath);
					publicHref = href;
				}
				return {
					publicHref,
					href,
					pathname: nextPathname,
					search: nextSearch,
					searchStr,
					state: nextState,
					hash: hash ?? "",
					external,
					unmaskOnReload: dest.unmaskOnReload
				};
			};
			const next = build(opts);
			if (opts.mask) next.maskedLocation = build({
				from: opts.from,
				...opts.mask
			});
			else if (this.options.routeMasks) {
				const match = findFlatMatch(next.pathname, this.processedTree);
				if (match) {
					const params = Object.assign(createNull(), match.rawParams);
					const { from: _from, params: maskParams, ...maskProps } = match.route;
					const nextParams = resolveNextParams(maskParams, params);
					next.maskedLocation = build({
						from: opts.from,
						...maskProps,
						params: nextParams
					});
				}
			}
			if (!usedCurrent && opts._fromLocation) this.staticLocations.set(opts, next);
			return next;
		};
		this.commitLocation = async ({ viewTransition, ignoreBlocker, ...next }) => {
			const nextLocation = next.maskedLocation ?? next;
			if (nextLocation.external && true) return documentNavigation(this, nextLocation.publicHref, {
				replace: next.replace,
				ignoreBlocker
			});
			let historyAction;
			const isSameLocation = trimPathRight(this.latestLocation.href) === trimPathRight(next.href) && deepEqual(_getUserHistoryState(next.state), _getUserHistoryState(this.latestLocation.state));
			const previousCommitPromise = this._commitPromise;
			let resolve;
			const commitPromise = new Promise((done) => {
				resolve = done;
			});
			commitPromise.resolve = () => {
				resolve();
				previousCommitPromise?.resolve();
			};
			this._commitPromise = commitPromise;
			if (isSameLocation) this.load();
			else {
				let { maskedLocation, hashScrollIntoView, ...nextHistory } = next;
				if (maskedLocation) {
					nextHistory = {
						...maskedLocation,
						state: {
							...maskedLocation.state,
							__tempKey: void 0,
							__tempLocation: {
								...nextHistory,
								search: nextHistory.searchStr,
								state: {
									...nextHistory.state,
									__tempKey: void 0,
									__tempLocation: void 0,
									__TSR_key: void 0,
									key: void 0
								}
							}
						}
					};
					if (nextHistory.unmaskOnReload ?? this.options.unmaskOnReload ?? false) nextHistory.state.__tempKey = this.tempLocationKey;
				}
				nextHistory.state = {
					...nextHistory.state,
					__hashScrollIntoViewOptions: hashScrollIntoView ?? this.options.defaultHashScrollIntoView ?? true
				};
				this.shouldViewTransition = viewTransition;
				historyAction = next.replace ? "REPLACE" : "PUSH";
				this.history[historyAction === "REPLACE" ? "replace" : "push"](nextHistory.publicHref, nextHistory.state, { ignoreBlocker });
				if (!this.history.subscribers.size) this.load({ action: { type: historyAction } });
			}
			this._scroll.n = next.resetScroll ?? true;
			return this._commitPromise;
		};
		this.buildAndCommitLocation = ({ replace, resetScroll, hashScrollIntoView, viewTransition, ignoreBlocker, ...rest } = {}) => {
			const location = this.buildLocation({
				...rest,
				_includeValidateSearch: true
			});
			this._pendingLocation = location;
			const commitPromise = this.commitLocation({
				...location,
				viewTransition,
				replace,
				resetScroll,
				hashScrollIntoView,
				ignoreBlocker
			});
			queueMicrotask(() => {
				if (this._pendingLocation === location) this._pendingLocation = void 0;
			});
			return commitPromise;
		};
		this.navigate = async ({ to, reloadDocument, href, publicHref, ...rest }) => {
			const hrefScheme = href ? getUrlScheme(href) : void 0;
			if (hrefScheme || reloadDocument) {
				if (to !== void 0 || !href) {
					const location = this.buildLocation({
						to,
						...rest
					});
					const publicLocation = location.maskedLocation ?? location;
					href ??= publicLocation.publicHref;
					publicHref ??= publicLocation.publicHref;
				}
				const reloadHref = !hrefScheme && publicHref ? publicHref : href;
				return documentNavigation(this, reloadHref, rest);
			}
			return this.buildAndCommitLocation({
				...rest,
				href,
				to,
				_isNavigate: true
			});
		};
		this.load = async (opts) => {
			this.updateLatestLocation();
			if (opts?.action) this._scroll.h = opts.action.type === "PUSH" || opts.action.type === "REPLACE";
			await loadClientRoute(this, opts);
		};
		this.startViewTransition = (fn) => {
			const shouldViewTransition = this.shouldViewTransition ?? this.options.defaultViewTransition;
			this.shouldViewTransition = void 0;
			if (shouldViewTransition && typeof document.startViewTransition === "function") {
				let startViewTransitionParams;
				if (typeof shouldViewTransition === "object" && window.CSS?.supports?.("selector(:active-view-transition-type(a))")) {
					const next = this.latestLocation;
					const prevLocation = this.stores.resolvedLocation.get();
					const resolvedViewTransitionTypes = typeof shouldViewTransition.types === "function" ? shouldViewTransition.types(getLocationChangeInfo(next, prevLocation)) : shouldViewTransition.types;
					if (resolvedViewTransitionTypes === false) return fn();
					startViewTransitionParams = {
						update: fn,
						types: resolvedViewTransitionTypes
					};
				} else startViewTransitionParams = fn;
				return document.startViewTransition(startViewTransitionParams).updateCallbackDone;
			}
			return fn();
		};
		this.invalidate = (opts) => {
			const committedMatches = this._committed;
			const filter = opts?.filter;
			const preloads = this._preloads;
			const invalidIds = /* @__PURE__ */ new Set();
			const consider = (match) => {
				if (!filter || filter(match)) invalidIds.add(match.id);
			};
			committedMatches.forEach(consider);
			this._cache.forEach(consider);
			preloads?.forEach((matches) => matches.forEach(consider));
			this._tx?.[3].forEach(consider);
			const abort = [];
			for (const [controller, matches] of preloads ?? []) if (matches.some((match) => invalidIds.has(match.id))) {
				preloads.delete(controller);
				abort.push(controller);
			}
			const invalidate = (d) => {
				if (invalidIds.has(d.id)) {
					const route = this.routesById[d.routeId];
					const next = {
						...d,
						invalid: true,
						...(opts?.forcePending || d.status === "error" || d.status === "notFound") && routeNeedsLoad(route) ? {
							status: "pending",
							error: void 0
						} : void 0
					};
					d._flight = void 0;
					return next;
				}
				return d;
			};
			this._committed = committedMatches.map(invalidate);
			for (const [id, match] of this._cache) if (invalidIds.has(id)) {
				match.invalid = true;
				if (opts?.forcePending) match.status = "pending";
			}
			for (const id of invalidIds) {
				const flight = this._flights?.get(id);
				this._flights?.delete(id);
				if (flight && !flight[2]) abort.push(flight[1]);
			}
			for (const controller of abort) controller.abort();
			this.shouldViewTransition = false;
			return this.load({ sync: opts?.sync });
		};
		this.resolveRedirect = (redirect) => {
			const options = redirect.options;
			let href = redirect.headers.get("Location") || options.href;
			if (!href) {
				const location = this.buildLocation(options);
				href = (location.maskedLocation ?? location).publicHref || "/";
			}
			let scheme;
			if (protocolRelativePrefixRegex.test(href) || (scheme = getUrlScheme(href)) && !this.protocolAllowlist.has(scheme)) throw new Error("Redirect blocked: unsafe protocol");
			if (scheme === "http:" || scheme === "https:") {
				const url = new URL(href);
				if (url.pathname.startsWith("//")) href = url.href;
				else if (!isExternalUrl(url, this.origin)) {
					href = getUrlPath(url);
					scheme = void 0;
				}
			}
			if (scheme) options.reloadDocument = true;
			options.href = href;
			redirect.headers.set("Location", href);
			return redirect;
		};
		this.clearCache = (opts) => {
			const cached = this._cache;
			const preloads = this._preloads;
			const filter = opts?.filter;
			const discarded = [];
			const discardedIds = [];
			for (const [id, match] of cached) if (!filter || filter(match)) {
				discardedIds.push(id);
				discarded.push(match);
			}
			const abort = [];
			for (const [controller, matches] of preloads ?? []) if (!filter || matches.some(filter)) {
				abort.push(controller);
				discarded.push(...matches);
			}
			for (const id of discardedIds) cached.delete(id);
			for (const controller of abort) preloads.delete(controller);
			for (const match of discarded) {
				const flight = match._flight;
				match._flight = void 0;
				if (flight && !--flight[2]) {
					if (this._flights?.get(match.id) === flight) this._flights.delete(match.id);
					abort.push(flight[1]);
				}
			}
			for (const controller of abort) controller.abort();
		};
		this.loadRouteChunk = loadRouteChunk;
		this.preloadRoute = (opts) => preloadClientRoute(this, opts);
		this.matchRoute = (location, opts) => {
			const matchLocation = {
				...location,
				to: location.to ? resolvePath(location.from || "", location.to, this.options.trailingSlash, this.resolvePathCache) : void 0,
				params: location.params || {},
				leaveParams: true
			};
			const next = this.buildLocation(matchLocation);
			const isPending = this.stores.status.get() === "pending";
			if (opts?.pending && !isPending) return false;
			const baseLocation = opts?.pending ?? !isPending ? this.latestLocation : this.stores.resolvedLocation.get() || this.stores.location.get();
			const match = findSingleMatch(next.pathname, opts?.caseSensitive ?? false, opts?.fuzzy ?? false, baseLocation.pathname, this.processedTree);
			if (!match) return false;
			if (location.params) {
				if (!deepEqual(match.rawParams, location.params, true)) return false;
			}
			if (opts?.includeSearch ?? true) return deepEqual(baseLocation.search, next.search, true) ? match.rawParams : false;
			return match.rawParams;
		};
		this.getStoreConfig = getStoreConfig;
		if (options.pathParamsAllowedCharacters?.length) this.pathParamsDecoder = compileDecodeCharMap(options.pathParamsAllowedCharacters);
		this.update({
			defaultPreloadDelay: 50,
			defaultPendingMs: 1e3,
			defaultPendingMinMs: 500,
			context: void 0,
			...options,
			caseSensitive: options.caseSensitive ?? false,
			notFoundMode: options.notFoundMode ?? "fuzzy",
			stringifySearch: options.stringifySearch ?? defaultStringifySearch,
			parseSearch: options.parseSearch ?? defaultParseSearch,
			protocolAllowlist: options.protocolAllowlist ?? DEFAULT_PROTOCOL_ALLOWLIST
		});
		self.__TSR_ROUTER__ = this;
	}
	isShell() {
		return !!this.options.isShell;
	}
	get state() {
		return this.stores.__store.get();
	}
	setRoutes(caches) {
		Object.assign(this, caches);
		this.lightweightCache = /* @__PURE__ */ new WeakMap();
		this.staticLocations = /* @__PURE__ */ new WeakMap();
		const notFoundRoute = this.options.notFoundRoute;
		if (notFoundRoute) {
			notFoundRoute.init(99999999999);
			if (this.routesById[notFoundRoute.id] !== notFoundRoute) notFoundRoute._interpolation = parseSegments(false, notFoundRoute, 0);
			this.routesById[notFoundRoute.id] = notFoundRoute;
		}
	}
	matchRoutesInternal(next, opts) {
		const [initialMatchedRoutes, rawParams, foundRoute] = this.getMatchedRoutes(next.pathname);
		let matchedRoutes = initialMatchedRoutes;
		let isGlobalNotFound = false;
		if (foundRoute ? foundRoute.path !== "/" && rawParams["**"] : trimPathRight(next.pathname)) if (this.options.notFoundRoute) matchedRoutes = [...matchedRoutes, this.options.notFoundRoute];
		else isGlobalNotFound = true;
		const _notFoundRouteId = isGlobalNotFound ? findGlobalNotFoundRouteId(this.options.notFoundMode, matchedRoutes) : void 0;
		const matches = new Array(matchedRoutes.length);
		const committed = this._committed;
		const previousAt = (route, index) => {
			const match = committed[index];
			return match?.routeId === route.id ? match : route === this.options.notFoundRoute ? committed.find((candidate) => candidate.routeId === route.id) : void 0;
		};
		let strictParams;
		for (let index = 0; index < matchedRoutes.length; index++) {
			const route = matchedRoutes[index];
			const parentMatch = matches[index - 1];
			let preMatchSearch;
			let strictMatchSearch;
			let searchError;
			{
				const parentSearch = parentMatch?.search ?? next.search;
				const parentStrictSearch = parentMatch?._strictSearch ?? void 0;
				try {
					const strictSearch = validateSearch(route.options.validateSearch, { ...parentSearch }) ?? void 0;
					preMatchSearch = {
						...parentSearch,
						...strictSearch
					};
					strictMatchSearch = {
						...parentStrictSearch,
						...strictSearch
					};
				} catch (err) {
					let searchParamError = err;
					if (!(err instanceof SearchParamError)) searchParamError = new SearchParamError(err.message, { cause: err });
					if (opts?.throwOnError) throw searchParamError;
					preMatchSearch = parentSearch;
					strictMatchSearch = {};
					searchError = searchParamError;
				}
			}
			let loaderDeps = "";
			let loaderDepsHash = "";
			try {
				loaderDeps = route.options.loaderDeps?.({ search: preMatchSearch }) ?? "";
				loaderDepsHash = loaderDeps ? JSON.stringify(loaderDeps) || "" : "";
			} catch (cause) {
				if (opts?.throwOnError) throw cause;
				searchError ??= cause;
			}
			const usedParams = createNull();
			const interpolatedPath = route._interpolation ? interpolatePath(route.fullPath, route._interpolation, rawParams, this.pathParamsDecoder, usedParams) : route.fullPath;
			const matchId = route.id + interpolatedPath + loaderDepsHash;
			const previousMatch = previousAt(route, index);
			const existingMatch = this._cache.get(matchId) ?? (previousMatch?.id === matchId ? previousMatch : void 0);
			strictParams = existingMatch?._strictParams ?? Object.assign(usedParams, strictParams);
			let paramsError;
			if (!existingMatch) try {
				extractStrictParams(route, strictParams);
			} catch (err) {
				if (isNotFound(err) || isRedirect(err)) paramsError = err;
				else paramsError = new PathParamError(err.message, { cause: err });
				if (opts?.throwOnError) throw paramsError;
			}
			const cause = previousMatch ? "stay" : "enter";
			let match;
			if (existingMatch) match = {
				...existingMatch,
				cause,
				search: previousMatch ? nullReplaceEqualDeep(previousMatch.search, preMatchSearch) : nullReplaceEqualDeep(existingMatch.search, preMatchSearch),
				_strictSearch: strictMatchSearch,
				searchError
			};
			else {
				const status = routeNeedsLoad(route) ? "pending" : "success";
				match = {
					id: matchId,
					ssr: route.options.ssr,
					index,
					routeId: route.id,
					params: previousMatch?.params ?? strictParams,
					_strictParams: strictParams,
					pathname: interpolatedPath,
					updatedAt: Date.now(),
					search: previousMatch ? nullReplaceEqualDeep(previousMatch.search, preMatchSearch) : preMatchSearch,
					_strictSearch: strictMatchSearch,
					searchError,
					status,
					isFetching: false,
					error: void 0,
					paramsError,
					context: {},
					abortController: opts?._controller ?? new AbortController(),
					cause,
					loaderDeps: previousMatch ? replaceEqualDeep(previousMatch.loaderDeps, loaderDeps) : loaderDeps,
					invalid: false,
					preload: false,
					staticData: route.options.staticData || {},
					fullPath: route.fullPath
				};
			}
			const _notFound = _notFoundRouteId === route.id;
			if (match._notFound && !_notFound) match.error = void 0;
			match._notFound = _notFound;
			matches[index] = match;
		}
		for (let index = 0; index < matches.length; index++) {
			const match = matches[index];
			match.params = match.cause === "stay" ? nullReplaceEqualDeep(match.params, strictParams) : strictParams;
			if (opts?._controller) match.context = {};
		}
		return matches;
	}
	/**
	* Lightweight route matching for buildLocation.
	* Only computes fullPath, accumulated search, and params - skipping expensive
	* operations like AbortController, loaderDeps, and full match objects.
	*/
	matchRoutesLightweight(location) {
		const lastRouteId = last(this.stores.ids.get());
		const lastStateMatch = lastRouteId ? this.stores.byRoute.get(lastRouteId).get() : void 0;
		const lastStateMatchId = lastStateMatch?.id;
		const cached = this.lightweightCache.get(location);
		if (cached && cached[0] === lastStateMatchId) return cached[1];
		const [matchedRoutes, rawParams] = this.getMatchedRoutes(location.pathname);
		const lastRoute = last(matchedRoutes);
		const accumulatedSearch = { ...location.search };
		for (const route of matchedRoutes) try {
			Object.assign(accumulatedSearch, validateSearch(route.options.validateSearch, accumulatedSearch));
		} catch {}
		const canReuseParams = lastStateMatch && lastStateMatch.routeId === lastRoute.id && lastStateMatch.pathname === location.pathname;
		let params;
		if (canReuseParams) params = lastStateMatch.params;
		else {
			const strictParams = rawParams;
			for (const route of matchedRoutes) try {
				extractStrictParams(route, strictParams);
			} catch {}
			params = strictParams;
		}
		const result = [
			matchedRoutes,
			lastRoute.fullPath,
			accumulatedSearch,
			params
		];
		this.lightweightCache.set(location, [lastStateMatchId, result]);
		return result;
	}
};
async function documentNavigation(router, href, { replace, ignoreBlocker }) {
	if (isDangerousProtocol(href, router.protocolAllowlist)) return;
	if (!ignoreBlocker) {
		const blockers = router.history._getBlockers();
		for (const blocker of blockers) if (blocker?.blockerFn) {
			if (await blocker.blockerFn({
				currentLocation: router.history.location,
				nextLocation: router.history.location,
				action: replace ? "REPLACE" : "PUSH"
			})) return;
		}
	}
	router.history._ignoreNextBeforeUnload?.(href);
	if (replace) window.location.replace(href);
	else window.location.href = href;
}
/** Error thrown when search parameter validation fails. */
var SearchParamError = class extends Error {};
/** Error thrown when path parameter parsing/validation fails. */
var PathParamError = class extends Error {};
function validateSearch(validateSearch, input) {
	if (validateSearch == null) return {};
	if ("~standard" in validateSearch) {
		const result = validateSearch["~standard"].validate(input);
		if (result instanceof Promise) throw new SearchParamError("Async validation not supported");
		if (result.issues) throw new SearchParamError(JSON.stringify(result.issues, void 0, 2), { cause: result });
		return result.value;
	}
	if ("parse" in validateSearch) return validateSearch.parse(input);
	if (typeof validateSearch === "function") return validateSearch(input);
	return {};
}
function resolveNextParams(spec, base) {
	if (spec === void 0 || spec === true) return base;
	const next = Object.create(null);
	if (spec === false || spec === null) return next;
	if (typeof spec === "function") {
		Object.assign(next, base);
		return Object.assign(next, spec(next));
	}
	return Object.assign(next, base, spec);
}
function needsInheritedParams(spec, interpolation) {
	if (typeof spec === "function") return true;
	if (!interpolation || spec === false || spec === null) return false;
	return spec === void 0 || spec === true || interpolation.some((part) => typeof part !== "string" && !hasOwn.call(spec, part[1]));
}
var EMPTY_RECORD = Object.freeze({});
function getSearchMiddlewares(destRoutes, includeValidateSearch) {
	const middlewares = [];
	for (let i = 0; i < destRoutes.length; i++) {
		const routeOptions = destRoutes[i].options;
		if ("search" in routeOptions) {
			if (routeOptions.search?.middlewares) middlewares.push(...routeOptions.search.middlewares);
		} else if (routeOptions.preSearchFilters || routeOptions.postSearchFilters) {
			const legacyMiddleware = ({ search, next }) => {
				const result = next(routeOptions.preSearchFilters ? routeOptions.preSearchFilters.reduce((prev, next) => next(prev), search) : search);
				return routeOptions.postSearchFilters ? routeOptions.postSearchFilters.reduce((prev, next) => next(prev), result) : result;
			};
			middlewares.push(legacyMiddleware);
		}
		const routeValidateSearch = routeOptions.validateSearch;
		if (includeValidateSearch && routeValidateSearch) {
			const validate = ({ search, next, meta }) => {
				const result = next(search);
				try {
					const validated = validateSearch(routeValidateSearch, result);
					if (meta && validated) {
						for (const key in validated) if (!(key in result)) (meta.defaulted ||= /* @__PURE__ */ new Map()).set(key, validated[key]);
					}
					return {
						...result,
						...validated
					};
				} catch {}
				return result;
			};
			middlewares.push(validate);
		}
	}
	return middlewares;
}
function applySearchMiddleware(middlewares, search, dest) {
	const applyNext = (index, currentSearch, meta) => {
		if (index >= middlewares.length) {
			if (!dest.search) return {};
			if (dest.search === true) return currentSearch;
			const result = functionalUpdate(dest.search, currentSearch);
			if (meta) meta.explicit = result;
			return result;
		}
		const next = (newSearch, collectMeta) => {
			if (collectMeta) {
				const nextMeta = meta || {};
				return {
					search: applyNext(index + 1, newSearch, nextMeta),
					meta: nextMeta
				};
			}
			return applyNext(index + 1, newSearch, meta);
		};
		return middlewares[index]({
			search: currentSearch,
			next,
			meta
		});
	};
	return applyNext(0, search);
}
function findGlobalNotFoundRouteId(notFoundMode, routes) {
	if (notFoundMode !== "root") {
		let fallback;
		for (let i = routes.length - 1; i >= 0; i--) {
			const route = routes[i];
			if (route.options.notFoundComponent) return route.id;
			fallback ||= route.children && route.id;
		}
		if (fallback) return fallback;
	}
	return rootRouteId;
}
function extractStrictParams(route, accumulatedParams) {
	const parseParams = route.options.params?.parse ?? route.options.parseParams;
	if (parseParams) Object.assign(accumulatedParams, parseParams(accumulatedParams));
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/load-client.js
function preloadComponent(route, type) {
	return route.options[type]?.preload?.();
}
function loadComponents(route, onPendingReady) {
	const component = preloadComponent(route, "component");
	let pending = preloadComponent(route, "pendingComponent");
	if (onPendingReady) if (pending) pending = pending.then(onPendingReady);
	else onPendingReady();
	if (component && pending) return Promise.all([component, pending]).then(() => {});
	return component ?? pending;
}
function loadRouteChunk(route, componentType, onPendingReady) {
	const afterLazy = () => componentType === false ? void 0 : componentType ? preloadComponent(route, componentType) : loadComponents(route, onPendingReady);
	const current = route._lazy;
	if (current) return current === true ? afterLazy() : current.then(afterLazy);
	if (!route.lazyFn) return afterLazy();
	const promise = route.lazyFn().then((lazyRoute) => {
		{
			const { id: _id, ...options } = lazyRoute.options;
			Object.assign(route.options, options);
			route._lazy = true;
		}
	}, (error) => {
		route._lazy = void 0;
		throw error;
	});
	route._lazy = promise;
	return promise.then(afterLazy);
}
/** Return the structural lane through the first terminal render boundary. */
function _getRenderedMatches(matches) {
	const end = matches.findIndex((match) => match.status !== "success" || match._notFound) + 1;
	return end && end < matches.length ? matches.slice(0, end) : matches;
}
/**
* Truthy when the transaction publishing `location` leaves `routeId` out of its
* matches, so subscribers scoped to that route can skip the publication: the
* route unmounts when the transaction commits, and a transaction that ends
* otherwise is superseded or redirected by a newer publication. Only valid
* synchronously inside the publication: the transaction's matches are emptied
* at commit and before following a redirect. Publications without a matching
* transaction (hydration) and scopes without a route never depart.
*/
function _isRouteDeparting(router, routeId, location) {
	const tx = router._tx;
	return routeId && tx?.[2] === location && !tx[3].some((match) => match.routeId === routeId);
}
/** Return the lane whose document assets belong to the current presentation. */
function _getAssetMatches(matches) {
	let end = matches.length;
	for (let index = 0; index < end; index++) {
		const match = matches[index];
		if (match._assetEnd !== void 0) {
			end = Math.min(end, Math.max(index + 1, match._assetEnd));
			continue;
		}
		if (match.status !== "success" || match._notFound) {
			end = index + 1;
			break;
		}
	}
	return end < matches.length ? matches.slice(0, end) : matches;
}
var SUCCESS = 0;
var ERROR = 1;
var NOT_FOUND = 2;
var REDIRECTED = 3;
var CANCELED_OUTCOME = [4];
function isControl(result) {
	return typeof result[0] === "number";
}
function waitFor(value, signal) {
	if (signal.aborted) return Promise.race([Promise.reject(signal), value]);
	return new Promise((resolve, reject) => {
		const abort = () => reject(signal);
		signal.addEventListener("abort", abort, { once: true });
		Promise.resolve(value).then(resolve, reject).then(() => signal.removeEventListener("abort", abort));
	});
}
function getRoute(router, match) {
	return router.routesById[match.routeId];
}
function normalize(value, rejected, routeId) {
	if (isRedirect(value)) return [REDIRECTED, value];
	if (isNotFound(value)) {
		value.routeId ||= routeId;
		return [NOT_FOUND, value];
	}
	if (!rejected) return [SUCCESS, value];
	if (typeof value?.then === "function") value = new Error("A Promise was thrown", { cause: value });
	return [ERROR, value];
}
function normalizeError(route, cause) {
	let outcome = normalize(cause, true, route.id);
	if (outcome[0] !== ERROR) return outcome;
	try {
		route.options.onError?.(outcome[1]);
	} catch (onErrorCause) {
		outcome = normalize(onErrorCause, true, route.id);
	}
	return outcome;
}
function normalizeLaneError(router, lane, route, cause, options) {
	if (options[0].signal.aborted) return CANCELED_OUTCOME;
	return materializeRedirect(router, lane, route, normalizeError(route, cause), options);
}
async function contextualize(router, lane, options, end, planSuccessfulLane, retainedEnd) {
	const [location, matches] = lane;
	const signal = options[0].signal;
	const preload = !!options[3];
	for (let index = options[6] ?? 0; index < end; index++) {
		const match = matches[index];
		const route = getRoute(router, match);
		match.abortController = options[0];
		const parentContext = matches[index - 1]?.context ?? router.options.context ?? {};
		const common = {
			params: match.params,
			location,
			navigate: (opts) => router.navigate({
				...opts,
				_fromLocation: location
			}),
			buildLocation: router.buildLocation,
			cause: preload ? "preload" : match.cause,
			abortController: options[0],
			preload,
			matches,
			routeId: route.id
		};
		try {
			const routeContext = match._ctx ||= route.options.context ? route.options.context({
				...common,
				deps: match.loaderDeps,
				context: parentContext
			}) || {} : void 0;
			match.context = {
				...parentContext,
				...routeContext
			};
		} catch (cause) {
			releaseFlight(router, match);
			return [index, normalizeLaneError(router, lane, route, cause, options)];
		}
		if (signal.aborted) return [index, CANCELED_OUTCOME];
		const validationError = match.paramsError ?? match.searchError;
		if (validationError !== void 0) {
			releaseFlight(router, match);
			return [index, normalizeLaneError(router, lane, route, validationError, options)];
		}
		const beforeLoad = route.options.beforeLoad;
		if (!beforeLoad) continue;
		const previousStatus = match.status;
		if (index >= retainedEnd) {
			match.status = "pending";
			options[7]?.();
		}
		try {
			setFetching(router, match, "beforeLoad", options[0]);
			const value = beforeLoad({
				...common,
				search: match.search,
				context: match.context,
				...router.options.additionalContext
			});
			const result = await (typeof value?.then === "function" ? waitFor(value, signal) : value);
			if (signal.aborted) return [index, CANCELED_OUTCOME];
			const outcome = materializeRedirect(router, lane, route, normalize(result, false, route.id), options);
			if (outcome[0] !== SUCCESS) {
				releaseFlight(router, match);
				return [index, outcome];
			}
			match.context = {
				...match.context,
				...result
			};
		} catch (cause) {
			releaseFlight(router, match);
			return [index, normalizeLaneError(router, lane, route, cause, options)];
		} finally {
			match.status = previousStatus;
			setFetching(router, match, false, options[0]);
		}
	}
	planSuccessfulLane();
}
function releaseOwnedFlight(router, match, flight) {
	if (!flight || --flight[2]) return;
	if (router._flights?.get(match.id) === flight) {
		const current = router._tx;
		if (current && !current[0].signal.aborted && !current[3].includes(match) && current[3].some((candidate) => candidate.id === match.id) && current[3].some((candidate) => candidate.isFetching === "beforeLoad")) return;
		router._flights.delete(match.id);
	}
	return flight[1];
}
function releaseFlight(router, match) {
	const flight = match._flight;
	match._flight = void 0;
	releaseOwnedFlight(router, match, flight)?.abort();
}
/**
* Not passing in a `next` ownership recipient
* is equivalent to discarding the match resources
*/
function transferMatchResources(router, previous, next, deferSameIdFlight) {
	const abort = [];
	for (const match of previous) if (!next?.includes(match)) {
		const flight = match._flight;
		match._flight = void 0;
		if (deferSameIdFlight && flight?.[2] === 1 && router._flights?.get(match.id) === flight && next?.some((candidate) => candidate.id === match.id)) flight[2] = 0;
		else {
			const controller = releaseOwnedFlight(router, match, flight);
			if (controller) abort.push(controller);
		}
	}
	for (const controller of abort) controller.abort();
}
function acquireMatchResources(matches) {
	for (const match of matches) {
		const flight = match._flight;
		if (flight) flight[2]++;
	}
}
function setFetching(router, match, value, owner) {
	match.isFetching = value;
	if (owner && router._tx?.[0] !== owner) return;
	const store = router.stores.byRoute.get(match.routeId);
	const presented = store?.get();
	if (presented?.id === match.id) store.set({
		...presented,
		isFetching: value
	});
}
function getLoaderContext(router, lane, match, route, controller, parentMatchPromise, preload) {
	const location = lane[0];
	return {
		params: match.params,
		location,
		navigate: (opts) => router.navigate({
			...opts,
			_fromLocation: location
		}),
		cause: preload ? "preload" : match.cause,
		abortController: controller,
		preload,
		deps: match.loaderDeps,
		parentMatchPromise,
		context: match.context,
		route,
		...router.options.additionalContext
	};
}
async function loadResource(router, lane, match, route, loader, parentMatchPromise, options) {
	const owner = options[0];
	const signal = owner.signal;
	if (signal.aborted) return CANCELED_OUTCOME;
	if (!loader) return [SUCCESS, void 0];
	let flight = match._flight;
	setFetching(router, match, "loader", owner);
	try {
		if (!flight) {
			const controller = new AbortController();
			flight = [
				Promise.resolve().then(() => loader(getLoaderContext(router, lane, match, route, controller, parentMatchPromise, !!options[3]))).then((value) => normalize(value, false, route.id), (cause) => normalize(cause, true, route.id)).then((result) => {
					if (result[0] !== SUCCESS && router._flights?.get(match.id) === flight) {
						router._flights.delete(match.id);
						if (!flight[2]) controller.abort();
					}
					return result[0] === ERROR && flight[2] ? normalizeError(route, result[1]) : result;
				}),
				controller,
				1
			];
			(router._flights ??= /* @__PURE__ */ new Map()).set(match.id, flight);
		}
		match._flight = flight;
		match.abortController = flight[1];
		return materializeRedirect(router, lane, route, await waitFor(flight[0], signal), options);
	} catch (cause) {
		if (cause !== signal || !signal.aborted) throw cause;
		releaseFlight(router, match);
		return CANCELED_OUTCOME;
	} finally {
		setFetching(router, match, false, owner);
	}
}
function settleInto(match, result, preload) {
	if (result[0] === REDIRECTED) return;
	match.status = "success";
	match.error = void 0;
	if (result[0] === SUCCESS) {
		match.loaderData = result[1];
		match.invalid = false;
		match.updatedAt = Date.now();
		match.preload = preload;
	} else match.invalid = true;
}
function cacheLoaderMatch(router, match, planned) {
	const current = router._cache.get(match.id);
	if (current !== planned || router._committed.some((candidate) => candidate.id === match.id && candidate._flight === match._flight)) return;
	const cached = {
		...match,
		_notFound: void 0,
		context: {}
	};
	if (cached._flight) cached._flight[2]++;
	router._cache.set(match.id, cached);
	if (current) releaseFlight(router, current);
}
function getParentSnapshot(match, outcome) {
	if (outcome[0] === ERROR || outcome[0] === NOT_FOUND) return {
		...match,
		status: outcome[0] === ERROR ? "error" : "notFound",
		error: outcome[1],
		_flight: void 0
	};
	return match;
}
function createLoaderTask(router, lane, index, tasks, semanticParent, options, retainedEnd) {
	const match = lane[1][index];
	const route = getRoute(router, match);
	const preload = !!options[3];
	const plannedCacheMatch = router._cache.get(match.id);
	let configured;
	let reload = false;
	let reloadFailure;
	try {
		if (match.status === "success") {
			configured = route.options.shouldReload;
			if (typeof configured === "function") configured = configured(getLoaderContext(router, lane, match, route, options[0], semanticParent, preload));
			if (options[0].signal.aborted) reloadFailure = CANCELED_OUTCOME;
		}
		if (!reloadFailure) if (match.status !== "success") reload = true;
		else {
			const staleAge = preload || match.preload ? route.options.preloadStaleTime ?? router.options.defaultPreloadStaleTime ?? 3e4 : route.options.staleTime ?? router.options.defaultStaleTime ?? 0;
			reload = !!(match.invalid || configured || configured === void 0 && Date.now() - match.updatedAt >= staleAge && (options[5] || match.cause === "enter" || options[2].some((candidate) => candidate.routeId === match.routeId && candidate.id !== match.id)));
		}
	} catch (cause) {
		match.invalid = true;
		releaseFlight(router, match);
		reloadFailure = normalizeLaneError(router, lane, route, cause, options);
	}
	const routeLoader = route.options.loader;
	const isLoaderFn = typeof routeLoader === "function";
	const loader = isLoaderFn ? routeLoader : routeLoader?.handler;
	const preloadable = !preload || route.options.preload !== false;
	let donor = preloadable && routeLoader && true ? router._flights?.get(match.id) : void 0;
	if (donor === match._flight || reloadFailure) donor = void 0;
	else if (donor && !reload && !preload && configured === void 0) reload = true;
	else if (!reload) donor = void 0;
	const background = !!(routeLoader && reload && match.status === "success" && !preload && !options[4] && ((isLoaderFn ? void 0 : routeLoader.staleReloadMode) ?? router.options.defaultStaleReloadMode) !== "blocking");
	const loaded = reload && preloadable;
	const blocking = loaded && !background && (match.status !== "success" || !!routeLoader);
	const onReady = index >= retainedEnd ? options[7] : void 0;
	const onLazyReady = route.lazyFn && route._lazy !== true ? onReady : void 0;
	if (loaded && !routeLoader) {
		match.invalid = false;
		match.updatedAt = Date.now();
	}
	if (donor) donor[2]++;
	if (blocking) {
		const acceptedFlight = match._flight;
		match._flight = donor;
		releaseOwnedFlight(router, match, acceptedFlight)?.abort();
		if (index >= retainedEnd) match.status = "pending";
		onReady?.();
	}
	if (!loaded) match.isFetching = false;
	const outcome = !reloadFailure && blocking ? loadResource(router, lane, match, route, loader, semanticParent, options).then((result) => {
		settleInto(match, result, preload);
		if (result[0] === SUCCESS) {
			if (routeLoader && !options[0].signal.aborted) cacheLoaderMatch(router, match, plannedCacheMatch);
			if (index >= retainedEnd) match.status = "pending";
		}
		return result;
	}) : Promise.resolve(reloadFailure ?? [SUCCESS, match.loaderData]);
	const chunkFailure = (async () => {
		try {
			const chunk = loadRouteChunk(route, void 0, onLazyReady);
			if (chunk) await waitFor(chunk, options[0].signal);
		} catch (cause) {
			if (!lane[1].some((candidate, candidateIndex) => candidateIndex <= index && (candidate.status === "error" || candidate.status === "notFound" || candidate._notFound))) return [index, normalizeLaneError(router, lane, route, cause, options)];
		}
		const result = await outcome;
		if (blocking && result[0] === SUCCESS && match.status === "pending" && !options[0].signal.aborted) {
			match.status = "success";
			onReady?.();
		}
	})();
	tasks.push([
		index,
		outcome,
		chunkFailure
	]);
	if (!background) return outcome.then((result) => getParentSnapshot(match, result));
	const candidate = {
		...match,
		status: "pending",
		preload: false,
		_flight: donor
	};
	match.invalid = false;
	match.isFetching = "loader";
	const backgroundOutcome = loadResource(router, lane, candidate, route, loader, semanticParent, options).then((result) => {
		match.isFetching = false;
		settleInto(candidate, result, false);
		return result;
	});
	(lane[2] ??= []).push([
		index,
		backgroundOutcome,
		chunkFailure,
		candidate
	]);
	return backgroundOutcome.then((result) => getParentSnapshot(candidate, result));
}
async function getNotFoundBoundary(router, matches, indexed, signal, fallback = 0) {
	const cause = indexed?.[1][1];
	let index = cause?.routeId ? matches.findIndex((match) => match.routeId === cause.routeId) : indexed?.[0] ?? matches.length - 1;
	if (index < 0) index = 0;
	for (let i = index; i >= 0; i--) {
		const route = getRoute(router, matches[i]);
		try {
			const loading = loadRouteChunk(route, false);
			if (loading) await waitFor(loading, signal);
		} catch (cause) {
			if (cause === signal && signal.aborted) throw cause;
		}
		if (route.options.notFoundComponent) return i;
	}
	return cause?.routeId ? index : fallback;
}
function discardBackground(router, lane) {
	if (lane[2]) {
		transferMatchResources(router, lane[2].map((task) => task[3]));
		lane[2] = void 0;
	}
}
async function settleTasks(tasks, serialFailure, redirectTasks, gate) {
	let loaderFailure;
	try {
		await Promise.all(tasks.map((task) => task[1].then(async (outcome) => {
			const taskIndex = task[0];
			if (gate && taskIndex >= await gate) return;
			if (outcome[0] >= REDIRECTED) throw [taskIndex, outcome];
			if (!loaderFailure && outcome[0] !== SUCCESS) {
				loaderFailure = [taskIndex, outcome];
				await Promise.all((redirectTasks ?? []).map((nextTask) => {
					if (nextTask[0] <= taskIndex) return;
					return nextTask[1].then((nextOutcome) => {
						if (nextOutcome[0] === REDIRECTED) throw [nextTask[0], nextOutcome];
					});
				}));
			}
		})));
	} catch (cause) {
		return cause;
	}
	return serialFailure ?? loaderFailure;
}
function materializeRedirect(router, lane, route, outcome, options, failed) {
	while (outcome[0] === REDIRECTED) {
		const redirect = outcome[1];
		const redirectOptions = redirect.options;
		try {
			if (redirectOptions.href || redirect.headers.has("Location")) {
				router.resolveRedirect(redirect);
				if (redirectOptions.reloadDocument) return outcome;
			}
			if (redirectOptions.reloadDocument ? options[3] : options[1] >= 20) return outcome;
			const location = router.buildLocation({
				...redirectOptions,
				_fromLocation: lane[0],
				_includeValidateSearch: true
			});
			const publicLocation = location.maskedLocation ?? location;
			if (publicLocation.external) {
				const resolved = redirect.clone();
				resolved.options = { ...redirectOptions };
				resolved.headers.set("Location", publicLocation.publicHref);
				router.resolveRedirect(resolved);
				return options[3] ? [REDIRECTED, resolved] : [
					REDIRECTED,
					resolved,
					publicLocation
				];
			}
			return [
				REDIRECTED,
				redirect,
				location
			];
		} catch (cause) {
			outcome = failed ? [ERROR, cause] : normalizeError(route, cause);
			failed = true;
		}
	}
	return outcome;
}
async function reduceLane(router, lane, tasks, controller, settlement, onReady) {
	const matches = lane[1];
	let failure = await settlement;
	let redirectLimitExceeded = false;
	const plannedBoundary = matches.findIndex((match) => match._notFound);
	const boundaryOf = (found) => found[1][0] === NOT_FOUND ? getNotFoundBoundary(router, matches, found, controller.signal) : found[0];
	let readinessEnd = plannedBoundary < 0 ? matches.length : plannedBoundary;
	if ((failure?.[1][0] ?? 0) >= REDIRECTED) readinessEnd = 0;
	else if (failure) {
		readinessEnd = failure[2] ??= await boundaryOf(failure);
		for (const task of tasks) {
			if (task[0] >= readinessEnd) break;
			const outcome = await task[1];
			if (outcome[0] !== SUCCESS && outcome[0] < REDIRECTED && !("loaderData" in matches[task[0]])) {
				failure = [task[0], outcome];
				readinessEnd = failure[2] = await boundaryOf(failure);
				break;
			}
		}
	}
	for (const task of tasks) {
		if (task[0] >= readinessEnd) break;
		const chunkFailure = await task[2];
		if (!chunkFailure) continue;
		failure = chunkFailure;
		break;
	}
	if ((failure?.[1][0] ?? 0) >= REDIRECTED) {
		const outcome = failure[1];
		if (outcome[0] !== REDIRECTED || outcome[1].options.reloadDocument || outcome[2]) {
			discardBackground(router, lane);
			return outcome;
		}
		redirectLimitExceeded = true;
		failure = [0, [ERROR, /* @__PURE__ */ new Error("Too many redirects")]];
	}
	const boundary = failure ? failure[2] ?? await boundaryOf(failure) : plannedBoundary;
	if (boundary >= 0) {
		const outcome = failure?.[1];
		const kind = outcome?.[0];
		const match = matches[boundary];
		const cause = outcome?.[1];
		const install = () => {
			if (outcome) {
				match._notFound = void 0;
				if (kind === ERROR) match.status = "error";
				else {
					cause.routeId = match.routeId;
					if (match.routeId === router.routeTree.id) {
						match.status = "success";
						match._notFound = true;
					} else match.status = "notFound";
				}
				match.error = cause;
				match.isFetching = false;
			}
		};
		install();
		if (!outcome) onReady?.();
		const route = getRoute(router, match);
		try {
			await waitFor(outcome ? Promise.resolve().then(() => loadRouteChunk(route, kind === ERROR ? "errorComponent" : "notFoundComponent")) : Promise.all([loadRouteChunk(route), loadRouteChunk(route, "notFoundComponent")]), controller.signal);
		} catch (cause) {
			if (cause === controller.signal && controller.signal.aborted) {
				discardBackground(router, lane);
				return CANCELED_OUTCOME;
			}
		}
		if (!outcome) match.status = "success";
		else if (redirectLimitExceeded) {
			controller.abort();
			await Promise.all([
				...tasks.map((task) => task[1]),
				...tasks.map((task) => task[2]),
				...(lane[2] ?? []).map((task) => task[1])
			]);
			discardBackground(router, lane);
			transferMatchResources(router, matches);
			install();
		}
	}
	return lane;
}
async function projectLane(router, lane, signal, start = 0, end = lane[1].length) {
	const matches = lane[1];
	for (let index = start; index < end; index++) {
		const match = matches[index];
		const routeOptions = getRoute(router, match).options;
		if (routeOptions.head || routeOptions.scripts) try {
			const context = {
				ssr: router.options.ssr,
				matches,
				match,
				params: match.params,
				loaderData: match.loaderData
			};
			const [head, scripts] = await waitFor(Promise.all([routeOptions.head?.(context), routeOptions.scripts?.(context)]), signal);
			match.meta = head?.meta;
			match.links = head?.links;
			match.headScripts = head?.scripts;
			match.styles = head?.styles;
			match.scripts = scripts;
		} catch (cause) {
			if (cause === signal && signal.aborted) break;
			console.error(cause);
		}
		if (match.status !== "success" || match._notFound) break;
	}
	return lane;
}
async function executeClientLane(router, location, matches, options) {
	const matched = [location, matches];
	const signal = options[0].signal;
	let reduced;
	try {
		const presented = router.stores.matches.get();
		let plannedBoundary = matches.findIndex((match) => match._notFound);
		if (router.options.notFoundMode !== "root" && plannedBoundary >= 0) {
			const boundary = await getNotFoundBoundary(router, matches, void 0, signal, plannedBoundary);
			matches[plannedBoundary]._notFound = void 0;
			matches[boundary]._notFound = true;
			plannedBoundary = boundary;
		}
		let end = plannedBoundary < 0 ? matches.length : plannedBoundary + 1;
		let retainedEnd = 0;
		while (retainedEnd < end && retainedEnd !== plannedBoundary) {
			const match = matches[retainedEnd];
			const committed = options[2][retainedEnd];
			const visible = presented[retainedEnd];
			if (committed?.id !== match.id || committed.status !== "success" || match.preload || visible?.id !== match.id || visible.status !== "success") break;
			retainedEnd++;
			if (committed._notFound || visible._notFound) break;
		}
		const tasks = [];
		const start = options[6] ?? 0;
		let semanticParent = start ? Promise.resolve(matches[start - 1]) : void 0;
		const planSuccessfulLane = () => {
			for (let index = start; index < end; index++) {
				if (signal.aborted) break;
				semanticParent = createLoaderTask(router, matched, index, tasks, semanticParent, options, retainedEnd);
			}
		};
		const failure = await contextualize(router, matched, options, end, planSuccessfulLane, retainedEnd);
		if (failure) {
			options[4] = true;
			end = failure[0];
			if (failure[1][0] === NOT_FOUND) {
				const boundary = await getNotFoundBoundary(router, matches, failure, signal);
				failure[2] = boundary;
				end = Math.min(end, boundary + 1);
			} else if (failure[1][0] >= REDIRECTED) end = 0;
			planSuccessfulLane();
		}
		if (!signal.aborted && !options[3]) {
			const abort = [];
			for (const [id, flight] of router._flights ?? []) if (!flight[2]) {
				router._flights.delete(id);
				abort.push(flight[1]);
			}
			for (const controller of abort) controller.abort();
		}
		const reduction = reduceLane(router, matched, tasks, options[0], settleTasks(tasks, failure, matched[2]), options[7]);
		if (matched[2]?.length) matched[3] = settleTasks(matched[2], void 0, void 0, reduction.then((foreground) => isControl(foreground) ? 0 : _getRenderedMatches(matches).length, () => 0));
		reduced = await reduction;
	} catch (cause) {
		discardBackground(router, matched);
		if (cause === signal && signal.aborted) return CANCELED_OUTCOME;
		throw cause;
	}
	if (isControl(reduced)) return reduced;
	return projectLane(router, reduced, signal, options[6] === matches.length ? options[6] : 0);
}
/**
* Waits for `pendingMs`, then presents the complete lane. Rendering applies the
* selected boundary cutoff while retaining every match's structural state.
* A replacement load for the same match keeps the timer; choosing a different
* match resets it. `pendingMinMs` starts after the fallback renders.
*/
function offerPending(router, tx) {
	if (router._tx !== tx) return;
	const matches = tx[3];
	const presented = router.stores.matches.get();
	let session = router._pending;
	for (let index = 0; index < matches.length; index++) {
		const match = matches[index];
		const success = match.status === "success" && !match._notFound;
		const presentedPending = presented[index]?.id === match.id && presented[index]?.status === "pending";
		if (success && !presentedPending) continue;
		const route = getRoute(router, match);
		const delay = success || match.invalid ? 0 : route.options.pendingMs ?? router.options.defaultPendingMs;
		const component = route.options.pendingComponent ?? router.options.defaultPendingComponent;
		if (!component || typeof delay !== "number" || delay === Infinity) {
			if (session) {
				session[0] = tx;
				session[2] = 0;
				session[4] = true;
			}
			return;
		}
		const min = route.options.pendingMinMs ?? router.options.defaultPendingMinMs ?? 0;
		let tookOver = false;
		if (session?.[1] === match.id) {
			tookOver = session[0] !== tx;
			session[0] = tx;
		} else {
			clearTimeout(session?.[3]);
			router._pending = session = void 0;
		}
		if (!session) router._pending = session = [
			tx,
			match.id,
			presentedPending ? Date.now() + min : tx[4] + delay,
			void 0,
			presentedPending || void 0,
			component
		];
		if (session[4] && !tookOver && session[5] === component) return;
		session[5] = component;
		if (!session[4]) {
			clearTimeout(session[3]);
			const remaining = session[2] - Date.now();
			if (remaining > 0) {
				session[3] = setTimeout(() => offerPending(router, tx), remaining);
				return;
			}
			session[2] = 0;
		}
		const offered = matches.map((match) => ({
			...match,
			_flight: void 0
		}));
		offered[index].status = "pending";
		const ack = session[4] = router.startTransition(() => router.stores.setMatches(offered), offered).then((rendered) => {
			if (rendered && router._pending === session && session[4] === ack && !session[2]) session[2] = Date.now() + min;
			return rendered;
		});
		return;
	}
}
/**
* Cancels pending UI timing unless the current successor can take over the
* same boundary that remains painted.
*/
function finishPending(router, tx) {
	const session = router._pending;
	if (router._tx === tx || !router._tx?.[3].some((match) => match.id === session?.[1])) {
		clearTimeout(session?.[3]);
		router._pending = void 0;
	}
}
async function awaitPendingMinimum(router, tx) {
	const session = router._pending;
	if (!session) return;
	clearTimeout(session[3]);
	const remaining = session[2] - Date.now();
	if (!session[4] || remaining <= 0 || !_getRenderedMatches(tx[3]).some((match) => match.id === session[1])) return;
	let timer;
	try {
		await waitFor(new Promise((resolve) => {
			timer = setTimeout(resolve, remaining);
		}), tx[0].signal);
	} catch {}
	clearTimeout(timer);
}
function publishMatches(router, matches) {
	router._committed = matches;
	router.stores.setMatches(matches);
}
function commitMatches(router, tx, matches, resolvedPrefix) {
	const previous = router._committed;
	const previousEnd = router._lifecycleEnd;
	const previousCached = router._cache;
	for (const match of matches) {
		match.preload = false;
		if (resolvedPrefix) match._assetEnd = void 0;
	}
	const cut = _getRenderedMatches(matches).length;
	const cached = /* @__PURE__ */ new Map();
	{
		const now = Date.now();
		const superseded = /* @__PURE__ */ new Set();
		for (let index = 0; index < matches.length; index++) {
			const match = matches[index];
			if (index < cut || match.status === "success") superseded.add(match.id);
		}
		for (const match of [...previous, ...previousCached.values()]) {
			if (match.status !== "success" || superseded.has(match.id)) continue;
			const route = getRoute(router, match);
			if (!route.options.loader || now - match.updatedAt >= (match.preload ? route.options.preloadGcTime ?? router.options.defaultPreloadGcTime ?? 3e5 : route.options.gcTime ?? router.options.defaultGcTime ?? 3e5)) continue;
			cached.set(match.id, previousCached.get(match.id) === match ? match : {
				...match,
				_flight: void 0,
				isFetching: false,
				context: {}
			});
		}
	}
	tx[3] = [];
	router._cache = cached;
	const nextEnd = router._lifecycleEnd = lifecycleEnd(matches);
	publishMatches(router, matches);
	transferMatchResources(router, [...previousCached.values(), ...previous].filter((match) => match._flight && cached.get(match.id) !== match), matches);
	runRouteLifecycle(router, previous, matches, previousEnd, nextEnd, tx);
}
/**
* Resolve once the router has settled on a transaction other than `owner`.
* Each transaction's completion follows its current successor, so all waiters
* share the same chain instead of polling every successor independently.
*/
async function awaitCurrent(router, owner) {
	let current = router._tx;
	while (current && current !== owner) {
		owner = current;
		await current[5];
		current = router._tx;
	}
}
function followRedirect(router, tx, outcome) {
	const options = outcome[1].options;
	const location = outcome[2];
	if (!location) return router.navigate({
		...options,
		replace: true,
		ignoreBlocker: true
	});
	if (options.reloadDocument) return router.navigate({
		href: (location.maskedLocation ?? location).publicHref,
		reloadDocument: true,
		replace: true,
		ignoreBlocker: true
	});
	location._redirects = tx[1] + 1;
	router._pendingLocation = location;
	const committed = router.commitLocation({
		...location,
		viewTransition: options.viewTransition,
		replace: true,
		resetScroll: options.resetScroll,
		hashScrollIntoView: options.hashScrollIntoView,
		ignoreBlocker: true
	});
	queueMicrotask(() => {
		if (router._pendingLocation === location) router._pendingLocation = void 0;
	});
	return committed;
}
async function runBackground(router, tx, base, tasks, settlement) {
	const next = base.map((match) => ({ ...match }));
	acquireMatchResources(next);
	for (const task of tasks) {
		releaseFlight(router, next[task[0]]);
		next[task[0]] = task[3];
	}
	const lane = [tx[2], next];
	let reduced;
	try {
		reduced = await reduceLane(router, lane, tasks, tx[0], settlement);
	} catch (cause) {
		transferMatchResources(router, next);
		throw cause;
	}
	if (isControl(reduced)) {
		transferMatchResources(router, next);
		if (reduced[0] === REDIRECTED && router._tx === tx && router._committed === base) await followRedirect(router, tx, reduced);
		return;
	}
	await projectLane(router, reduced, tx[0].signal);
	if (router._tx !== tx || router._committed !== base) {
		transferMatchResources(router, next);
		return;
	}
	for (const match of next) {
		const cached = router._cache.get(match.id);
		if (cached?._flight && cached._flight === match._flight) {
			router._cache.delete(match.id);
			releaseFlight(router, cached);
		}
	}
	publishMatches(router, next);
	transferMatchResources(router, base, next);
}
async function runClientTransaction(router, tx, forceStaleReload, onReady, sync, resolvedPrefix) {
	const result = await executeClientLane(router, tx[2], tx[3], [
		tx[0],
		tx[1],
		router._committed,
		void 0,
		sync,
		forceStaleReload,
		resolvedPrefix,
		onReady
	]);
	if (isControl(result)) {
		const follow = result[0] === REDIRECTED && router._tx === tx;
		if (!follow || result[1].options.reloadDocument) finishPending(router, tx);
		transferMatchResources(router, tx[3]);
		tx[3] = [];
		if (!follow) return;
		if (router._tx !== tx) {
			finishPending(router, tx);
			return;
		}
		await followRedirect(router, tx, result);
		return;
	}
	const matches = result[1];
	if (router._tx === tx) await awaitPendingMinimum(router, tx);
	if (router._tx !== tx) {
		finishPending(router, tx);
		transferMatchResources(router, matches);
		discardBackground(router, result);
		return;
	}
	const toLocation = tx[2];
	const changeInfo = getLocationChangeInfo(toLocation, router.stores.resolvedLocation.get());
	const background = result[2];
	await router.startViewTransition(async () => {
		if (router._tx === tx) await awaitPendingMinimum(router, tx);
		if (router._tx !== tx) {
			finishPending(router, tx);
			transferMatchResources(router, matches);
			discardBackground(router, result);
			return;
		}
		const commit = () => {
			finishPending(router, tx);
			commitMatches(router, tx, matches, resolvedPrefix);
			if (router._tx !== tx) return;
			router.emit({
				type: "onLoad",
				...changeInfo
			});
			if (router._tx === tx) router.emit({
				type: "onBeforeRouteMount",
				...changeInfo
			});
		};
		const rendered = await router.startTransition(commit, matches);
		if (router._tx !== tx) {
			discardBackground(router, result);
			return;
		}
		if (background?.length) runBackground(router, tx, matches, background, result[3]).catch(console.error);
		router.batch(() => {
			router.stores.resolvedLocation.set(toLocation);
			router.stores.status.set("idle");
			if (router._tx === tx) router.emit({
				type: "onResolved",
				...changeInfo
			});
			if (rendered && router._tx === tx) router.emit({
				type: "onRendered",
				...changeInfo
			});
		});
		if (router._tx !== tx) return;
		router._commitPromise?.resolve();
		router._commitPromise = void 0;
	});
}
async function loadClientRoute(router, opts) {
	const previousOwner = router._tx;
	const resolvedLocation = router.stores.resolvedLocation.get();
	const previousLocation = resolvedLocation ?? router.stores.location.get();
	const location = router.latestLocation;
	const pendingLocation = router._pendingLocation;
	const redirects = pendingLocation?.href === location.href ? pendingLocation._redirects ?? 0 : 0;
	const handoff = router._handoff;
	const hydrationController = handoff?.[0]();
	const preflight = new AbortController();
	const previousPreflight = router._preflight;
	router._preflight = preflight;
	if (!hydrationController) handoff?.[1]();
	previousPreflight?.abort();
	if (!preflight.signal.aborted) {
		const changeInfo = getLocationChangeInfo(location, resolvedLocation);
		router.emit({
			type: "onBeforeNavigate",
			...changeInfo
		});
		if (!preflight.signal.aborted) router.emit({
			type: "onBeforeLoad",
			...changeInfo
		});
	}
	if (preflight.signal.aborted) {
		await awaitCurrent(router, previousOwner);
		return;
	}
	const sameHref = previousLocation.href === location.href;
	let controller = preflight;
	const matches = router.matchRoutes(location, { _controller: preflight });
	acquireMatchResources(matches);
	const resolvedPrefix = hydrationController ? handoff[1](matches) : void 0;
	if (resolvedPrefix) controller = hydrationController;
	else hydrationController?.abort();
	if (preflight.signal.aborted) {
		transferMatchResources(router, matches);
		await awaitCurrent(router, previousOwner);
		return;
	}
	router._preflight = void 0;
	let settle;
	const run = () => runClientTransaction(router, tx, sameHref, () => offerPending(router, tx), opts?.sync, resolvedPrefix);
	const done = opts?.sync ? new Promise((resolve) => settle = resolve) : Promise.resolve().then(run);
	const tx = [
		controller,
		redirects,
		location,
		matches,
		Date.now(),
		done.then(() => awaitCurrent(router, tx))
	];
	router._tx = tx;
	if (previousOwner) {
		for (const match of router.stores.matches.get()) {
			if (router._tx !== tx) break;
			if (match.isFetching) setFetching(router, match, false);
		}
		previousOwner[0].abort();
		transferMatchResources(router, previousOwner[3], tx[3], true);
	}
	if (router._tx !== tx) {
		transferMatchResources(router, tx[3]);
		tx[3] = [];
		settle?.();
		await awaitCurrent(router, tx);
		return;
	}
	router.batch(() => {
		router.stores.status.set("pending");
		router.stores.location.set(location);
	});
	if (resolvedPrefix || !router._committed.length && matches[0]?.status !== "success" && !matches.some((match) => match._notFound)) offerPending(router, tx);
	settle?.(run());
	await tx[5];
}
async function preloadClientRoute(router, opts) {
	let location = router.buildLocation(opts);
	for (let redirects = 0;; redirects++) {
		const base = router._committed;
		const controller = new AbortController();
		let matches;
		let active;
		let result;
		try {
			try {
				matches = router.matchRoutes(location, { _controller: controller });
				acquireMatchResources(matches);
				active = (router._preloads ??= /* @__PURE__ */ new Map()).set(controller, matches);
				result = await executeClientLane(router, location, matches, [
					controller,
					redirects,
					base,
					true
				]);
			} finally {
				if (active) {
					active = active.delete(controller);
					transferMatchResources(router, matches);
				}
				controller.abort();
			}
			if (!isControl(result)) return result[1];
			if (!active || result.length < 3 || false) return;
			location = result[2];
		} catch (cause) {
			if (!isNotFound(cause)) console.error(cause);
			return;
		}
	}
}
async function hydrate(router) {
	const tsr = window.$_TSR;
	const adapters = router.options.serializationAdapters;
	if (adapters?.length) {
		tsr.t = new Map(adapters.map((adapter) => [adapter.key, adapter.fromSerializable]));
		tsr.buffer.forEach((script) => script());
	}
	tsr.initialized = true;
	const dehydratedRouter = tsr.router;
	router.ssr = { manifest: dehydratedRouter.manifest };
	router.options.ssr = { nonce: document.querySelector("meta[property=\"csp-nonce\"]")?.content };
	const dehydratedMatches = dehydratedRouter.matches;
	const controller = new AbortController();
	const previousPreflight = router._preflight;
	router._preflight = controller;
	previousPreflight?.abort();
	const isCurrent = () => router._preflight === controller;
	let location;
	let candidates;
	let handoffHistoryHref;
	let handoffHistoryState;
	try {
		await waitFor(router.options.hydrate?.(dehydratedRouter.dehydratedData), controller.signal);
		if (!isCurrent()) return;
		const historyLocation = router.history.location;
		handoffHistoryHref = historyLocation.href;
		handoffHistoryState = historyLocation.state;
		router.updateLatestLocation();
		location = router.latestLocation;
		router.stores.location.set(location);
		candidates = router.matchRoutes(location, { _controller: controller });
	} catch (cause) {
		if (isCurrent()) router._preflight = void 0;
		controller.abort(cause);
		if (cause !== controller.signal) throw cause;
	}
	if (!isCurrent()) return;
	const committed = [];
	let pendingBoundary;
	let verifiedAssetEnd = 0;
	const retryFrom = (index) => {
		verifiedAssetEnd = Math.min(verifiedAssetEnd, index + 1);
		const removed = committed.splice(index);
		for (const match of removed) if (getRoute(router, match).options.loader && (match.status === "success" || !match.invalid && "loaderData" in match)) cacheLoaderMatch(router, {
			...match,
			status: "success",
			error: void 0,
			preload: true
		}, router._cache.get(match.id));
		transferMatchResources(router, removed);
	};
	const shared = dehydratedMatches.length > candidates.length ? candidates.findIndex((match) => match._notFound) + 1 : dehydratedMatches.length;
	let isTerminal = false;
	for (let index = 0; index < shared; index++) {
		const candidate = candidates[index];
		const dehydrated = dehydratedMatches[index];
		if (dehydrated.i !== dehydrateSsrMatchId(candidate.id)) {
			pendingBoundary ??= index;
			break;
		}
		verifiedAssetEnd = index + 1;
		const route = getRoute(router, candidate);
		if ("l" in dehydrated || dehydrated.s === "success" && dehydrated.e === void 0 && route.options.loader) candidate.loaderData = dehydrated.l;
		candidate.status = dehydrated.s;
		candidate.ssr = dehydrated.ssr;
		route.options.ssr = candidate.ssr;
		candidate.updatedAt = dehydrated.u;
		candidate.error = dehydrated.e;
		candidate._notFound ||= dehydrated.g;
		if (candidate.status === "error" || candidate.status === "notFound" || candidate._notFound) {
			isTerminal = true;
			committed.push(candidate);
			if (candidate.ssr === false || candidate.ssr === "data-only") pendingBoundary ??= index;
			break;
		}
		if (candidate.status === "pending") {
			pendingBoundary ??= index;
			break;
		}
		committed.push(candidate);
		if (candidate.ssr === "data-only") pendingBoundary ??= index;
	}
	if (!isTerminal && committed.length === shared && shared < candidates.length) pendingBoundary = shared;
	const chunks = committed.map(async (match) => {
		try {
			const route = getRoute(router, match);
			await (match._notFound ? Promise.all([loadRouteChunk(route), loadRouteChunk(route, "notFoundComponent")]) : loadRouteChunk(route, match.status === "error" ? "errorComponent" : match.status === "notFound" ? "notFoundComponent" : void 0));
			return true;
		} catch {
			return false;
		}
	});
	let chunkFailure = 0;
	try {
		while (chunkFailure < chunks.length && await waitFor(chunks[chunkFailure], controller.signal)) chunkFailure++;
	} catch {
		return;
	}
	if (!isCurrent()) return;
	if (chunkFailure < committed.length) retryFrom(chunkFailure);
	const contextEnd = Math.max(pendingBoundary === committed.length ? committed.length + 1 : committed.length, chunkFailure < chunks.length ? chunkFailure : verifiedAssetEnd);
	for (let index = 0; index < contextEnd; index++) {
		const match = candidates[index];
		const route = getRoute(router, match);
		const parentContext = candidates[index - 1]?.context ?? router.options.context ?? {};
		let routeContext;
		if (route.options.context) {
			try {
				routeContext = match._ctx = route.options.context({
					deps: match.loaderDeps,
					params: match.params,
					context: parentContext,
					location,
					navigate: (opts) => router.navigate({
						...opts,
						_fromLocation: location
					}),
					buildLocation: router.buildLocation,
					cause: match.cause,
					abortController: controller,
					preload: false,
					matches: candidates,
					routeId: route.id
				}) || {};
			} catch {
				if (!isCurrent()) return;
				if (match.status !== "error" && match.status !== "notFound" && !match._notFound) {
					pendingBoundary = Math.min(pendingBoundary ?? index, index);
					retryFrom(index);
					break;
				}
			}
			if (!isCurrent()) return;
		}
		match.context = {
			...parentContext,
			...routeContext,
			...committed[index] && dehydratedMatches[index].b
		};
	}
	await projectLane(router, [location, candidates], controller.signal, 0, verifiedAssetEnd);
	if (!isCurrent()) return;
	const needsClientLoad = pendingBoundary !== void 0 || committed.length < shared;
	const committedMatches = isTerminal && committed.length === shared ? candidates : committed;
	let presented = needsClientLoad ? candidates : committedMatches;
	let dataOnlyAssetEnd;
	if (needsClientLoad && pendingBoundary !== void 0) {
		const boundary = presented[pendingBoundary];
		dataOnlyAssetEnd = boundary.ssr === "data-only" && verifiedAssetEnd > pendingBoundary + 1 ? verifiedAssetEnd : void 0;
		presented = presented.slice();
		presented[pendingBoundary] = {
			...boundary,
			status: "pending",
			ssr: boundary.ssr === "data-only" ? "data-only" : false,
			_assetEnd: dataOnlyAssetEnd
		};
	}
	const claim = () => {
		const historyLocation = router.history.location;
		return needsClientLoad && !router._tx && historyLocation.href === handoffHistoryHref && historyLocation.state === handoffHistoryState && router._committed === committedMatches && committedMatches.length && !controller.signal.aborted ? controller : void 0;
	};
	const handoff = [claim, (matches) => {
		if (router._handoff !== handoff) return;
		router._handoff = void 0;
		const prefix = committedMatches.length;
		if (!matches || !claim() || committedMatches.some((match, index) => match.id !== matches[index]?.id)) {
			controller.abort();
			return;
		}
		let handoffAssetEnd = dataOnlyAssetEnd;
		if (handoffAssetEnd !== void 0) {
			for (let index = prefix; index < handoffAssetEnd; index++) if (candidates[index]?.id !== matches[index]?.id) {
				handoffAssetEnd = index > pendingBoundary + 1 ? index : void 0;
				break;
			}
		}
		const clones = committedMatches.map((match) => ({ ...match }));
		if (handoffAssetEnd !== void 0) clones[pendingBoundary]._assetEnd = handoffAssetEnd;
		transferMatchResources(router, matches.splice(0, prefix, ...clones));
		for (let index = prefix; index < matches.length; index++) {
			const match = matches[index];
			const hydrated = candidates[index];
			if (hydrated?.id === match.id && hydrated._ctx) match._ctx = hydrated._ctx;
			match.abortController = controller;
		}
		return prefix;
	}];
	router._committed = committedMatches;
	router._lifecycleEnd = lifecycleEnd(committedMatches);
	router._handoff = handoff;
	router._preflight = void 0;
	router.batch(() => {
		router.stores.setMatches(presented);
		router.stores.status.set("idle");
		if (!needsClientLoad) router.stores.resolvedLocation.set(router.stores.location.get());
	});
}
//#endregion
//#region node_modules/@tanstack/router-core/dist/esm/link.js
var preloadWarning = "Error preloading route! ☝️";
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
//#endregion
//#region node_modules/react/jsx-runtime.js
var require_jsx_runtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
}));
//#endregion
//#region node_modules/@tanstack/react-router/dist/esm/routerContext.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var routerContext = import_react.createContext(null);
//#endregion
//#region node_modules/@tanstack/react-router/dist/esm/useRouter.js
/**
* Access the current TanStack Router instance from React context.
* Must be used within a `RouterProvider`.
*
* Options:
* - `warn`: Log a warning if no router context is found (default: true).
*
* @returns The registered router instance.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterHook
*/
function useRouter(opts) {
	const value = import_react.useContext(routerContext);
	if (!value);
	return value;
}
//#endregion
//#region node_modules/@tanstack/react-router/dist/esm/matchContext.js
function createLinkScope(router, routeId) {
	const store = router.stores.location;
	const listeners = /* @__PURE__ */ new Set();
	let source;
	let unsubscribe;
	const update = (location) => {
		if (!_isRouteDeparting(router, routeId, location)) {
			source = location;
			listeners.forEach((listener) => listener());
		}
	};
	return [() => source ?? store.get(), (listener) => {
		if (!listeners.size) {
			source = store.get();
			unsubscribe = store.subscribe(update).unsubscribe;
		}
		listeners.add(listener);
		return () => {
			listeners.delete(listener);
			if (!listeners.size) {
				unsubscribe();
				source = void 0;
			}
		};
	}];
}
var matchContext = import_react.createContext(void 0);
var dummyMatchContext = import_react.createContext(void 0);
//#endregion
//#region node_modules/@tanstack/react-router/dist/esm/link.js
var import_jsx_runtime = require_jsx_runtime();
function useStableValues(...values) {
	const ref = import_react.useRef(values);
	const stable = ref.current;
	values.forEach((value, index) => {
		if (!deepEqual(stable[index], value, false, true)) stable[index] = value;
	});
	return ref.current;
}
function preloadLink(router, options) {
	router.preloadRoute(options).catch((err) => {
		console.warn(err);
		console.warn(preloadWarning);
	});
}
function resolveExternalLink(to, protocolAllowlist) {
	const scheme = typeof to === "string" && getUrlScheme(to);
	if (!scheme) return;
	if (!protocolAllowlist.has(scheme)) return null;
	return to;
}
function resolveIsActive(location, next, activeOptions, basepath) {
	const currentPath = removeTrailingSlash(location.pathname, basepath);
	const nextPath = removeTrailingSlash(next.pathname, basepath);
	if (activeOptions?.exact ? currentPath !== nextPath : !(currentPath.startsWith(nextPath) && (currentPath.length === nextPath.length || currentPath[nextPath.length] === "/"))) return false;
	if (activeOptions?.includeSearch ?? true) {
		if (!deepEqual(location.search, next.search, !activeOptions?.exact, activeOptions?.explicitUndefined)) return false;
	}
	return !activeOptions?.includeHash || location.hash === next.hash;
}
function useLinkProps(options, forwardedRef, host) {
	const router = useRouter();
	const innerRef = import_react.useRef(null);
	const mergedRef = import_react.useCallback((element) => {
		innerRef.current = element;
		if (typeof forwardedRef === "function") return forwardedRef(element);
		if (forwardedRef) forwardedRef.current = element;
	}, [forwardedRef]);
	const { activeOptions, to, preload: userPreload, preloadDelay: userPreloadDelay, disabled, target, onClick, onBlur, onFocus, onMouseEnter, onMouseLeave, onTouchStart } = options;
	const [stableSearch, stableParams, stableActiveOptions] = useStableValues(options.search, options.params, activeOptions);
	const routeId = import_react.useContext(matchContext);
	const scope = (router.stores._linkScopes ??= {})[routeId] ??= createLinkScope(router, routeId);
	const [dest, getLinkState, getHydrationState] = import_react.useMemo(() => {
		const directExternalLink = resolveExternalLink(to, router.protocolAllowlist);
		if (directExternalLink !== void 0) {
			const state = [directExternalLink ?? void 0];
			return [options, () => state];
		}
		const dest = { ...options };
		let source;
		let state;
		let hydrationState;
		const getLinkState = () => {
			const location = scope[0]();
			if (location !== source) {
				dest._fromLocation = location;
				const next = router.buildLocation(dest);
				const href = getHrefOption(next, router, disabled);
				const isActive = disabled || href && !getUrlScheme(href) ? resolveIsActive(location, next, stableActiveOptions, router.basepath) : void 0;
				if (!state || state[0] !== href || state[1] !== isActive) state = [href, isActive];
				source = location;
			}
			return state;
		};
		return [
			dest,
			getLinkState,
			stableActiveOptions?.includeHash && (() => {
				const state = getLinkState();
				return state[1] ? hydrationState ??= [state[0], false] : state;
			})
		];
	}, [
		router,
		scope,
		options.from,
		options.hash,
		options.href,
		to,
		stableSearch,
		stableParams,
		options.state,
		options.mask,
		options.unsafeRelative,
		stableActiveOptions,
		disabled
	]);
	const [href, isActive] = import_react.useSyncExternalStore(scope[1], getLinkState, getHydrationState || getLinkState);
	const externalLink = isActive === void 0 && href;
	const linkDisabled = disabled || href === void 0;
	const hasRenderFetched = import_react.useRef(false);
	const preload = options.reloadDocument || externalLink || linkDisabled ? false : userPreload ?? router.options.defaultPreload;
	const preloadDelay = userPreloadDelay ?? router.options.defaultPreloadDelay ?? 0;
	const enqueuePreload = import_react.useCallback((e) => {
		const isIntersecting = e?.isIntersecting;
		if (!(isIntersecting ?? preload === "intent")) {
			if (isIntersecting === false) cancelPreload(innerRef);
			return;
		}
		if (!preloadDelay) {
			preloadLink(router, dest);
			return;
		}
		innerRef.t ??= setTimeout(() => {
			innerRef.t = void 0;
			preloadLink(router, dest);
		}, preloadDelay);
	}, [
		router,
		dest,
		innerRef,
		preload,
		preloadDelay
	]);
	import_react.useEffect(() => {
		if (!preload) return;
		if (preload === "render" && !hasRenderFetched.current) {
			hasRenderFetched.current = true;
			preloadLink(router, dest);
		}
		let active = true;
		let observer;
		if (preload === "viewport" && innerRef.current && typeof IntersectionObserver === "function") {
			observer = new IntersectionObserver((entries) => {
				if (active) enqueuePreload(entries.pop());
			}, { rootMargin: "100px" });
			observer.observe(innerRef.current);
		}
		return () => {
			active = false;
			observer?.disconnect();
			cancelPreload(innerRef);
		};
	}, [
		router,
		dest,
		preload,
		enqueuePreload,
		innerRef
	]);
	const props = collectElementProps(options, host);
	props.ref = forwardedRef ? mergedRef : innerRef;
	if (externalLink) {
		props.href = externalLink;
		return props;
	}
	const handleClick = (e) => {
		const effectiveTarget = target ?? e.currentTarget.getAttribute("target");
		if (!linkDisabled && !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && (!effectiveTarget || effectiveTarget === "_self") && e.button === 0) {
			e.preventDefault();
			cancelPreload(innerRef);
			router.navigate({
				...options,
				_fromLocation: dest._fromLocation
			});
		}
	};
	const handleTouchStart = () => {
		if (preload === "intent") preloadLink(router, dest);
	};
	const handleLeave = () => {
		if (preload === "intent") cancelPreload(innerRef);
	};
	props.onClick = composeHandlers(onClick, handleClick);
	props.onBlur = composeHandlers(onBlur, handleLeave);
	props.onFocus = composeHandlers(onFocus, enqueuePreload);
	props.onMouseEnter = composeHandlers(onMouseEnter, enqueuePreload);
	props.onMouseLeave = composeHandlers(onMouseLeave, handleLeave);
	props.onTouchStart = composeHandlers(onTouchStart, handleTouchStart);
	return applyLinkState(props, options, isActive, href, linkDisabled, host);
}
var STATIC_EMPTY_OBJECT = {};
var STATIC_ACTIVE_OBJECT = { className: "active" };
var ROUTER_OPTION_KEYS = /* @__PURE__ */ new Set([
	"to",
	"params",
	"search",
	"hash",
	"state",
	"mask",
	"from",
	"unsafeRelative",
	"reloadDocument",
	"preload",
	"preloadDelay",
	"preloadIntentProximity",
	"hashScrollIntoView",
	"replace",
	"startTransition",
	"resetScroll",
	"viewTransition",
	"ignoreBlocker",
	"activeProps",
	"inactiveProps",
	"activeOptions",
	"_asChild"
]);
function collectElementProps(options, host) {
	const props = {};
	for (const key in options) {
		if (ROUTER_OPTION_KEYS.has(key) || key === "type" && host !== void 0 || key === "disabled" && host === "a") continue;
		props[key] = options[key];
	}
	return props;
}
function applyLinkState(props, options, isActive, href, linkDisabled, host) {
	const { activeProps, inactiveProps, className, style, target } = options;
	const stateProps = functionalUpdate(isActive ? activeProps : inactiveProps, {}) ?? (isActive ? STATIC_ACTIVE_OBJECT : STATIC_EMPTY_OBJECT);
	Object.assign(props, stateProps);
	props.href = href;
	if (host !== "a") props.disabled = linkDisabled;
	props.target = target;
	const stateStyle = stateProps.style;
	if (style || stateStyle) props.style = style && stateStyle ? {
		...style,
		...stateStyle
	} : style || stateStyle;
	const stateClassName = stateProps.className;
	if (className || stateClassName) props.className = className ? stateClassName ? `${className} ${stateClassName}` : className : stateClassName;
	if (linkDisabled) {
		props.role = "link";
		props["aria-disabled"] = true;
	}
	if (isActive) {
		props["data-status"] = "active";
		props["aria-current"] = "page";
	}
	return props;
}
var cancelPreload = (ref) => {
	clearTimeout(ref.t);
	ref.t = void 0;
};
var composeHandlers = (first, second) => {
	if (!first) return second;
	return (event) => event.defaultPrevented || (first(event), event.defaultPrevented || second(event));
};
function getHrefOption(next, router, disabled) {
	if (disabled) return;
	const location = next.maskedLocation ?? next;
	const href = location.external ? location.publicHref : router.history.createHref(location.publicHref) || "/";
	if ((location.external || href !== location.publicHref) && isDangerousProtocol(href, router.protocolAllowlist)) return;
	return href;
}
/**
* A strongly-typed anchor component for declarative navigation.
* Handles path, search, hash and state updates with optional route preloading
* and active-state styling.
*
* Props:
* - `preload`: Controls route preloading (eg. 'intent', 'render', 'viewport', true/false)
* - `preloadDelay`: Delay in ms before preloading on focus, hover, or viewport entry
* - `activeProps`/`inactiveProps`: Additional props merged when link is active/inactive
* - `resetScroll`/`hashScrollIntoView`: Control scroll behavior on navigation
* - `viewTransition`/`startTransition`: Use View Transitions/React transitions for navigation
* - `ignoreBlocker`: Bypass registered blockers
*
* @returns An anchor-like element that navigates without full page reloads.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/linkComponent
*/
var Link = import_react.memo(import_react.forwardRef((props, ref) => {
	const host = props._asChild || "a";
	const linkProps = useLinkProps(props, ref, host);
	const children = typeof props.children === "function" ? props.children({ isActive: linkProps["data-status"] === "active" }) : props.children;
	return import_react.createElement(host, linkProps, children);
}), areLinkPropsEqual);
function areLinkPropsEqual(prev, next) {
	let extraKeys = 0;
	for (const key in next) {
		extraKeys++;
		if (prev[key] === next[key]) continue;
		if (!ROUTER_OPTION_KEYS.has(key) || !deepEqual(prev[key], next[key], false, true)) return false;
	}
	for (const _key in prev) extraKeys--;
	return extraKeys === 0;
}
//#endregion
//#region src/content/ebook-additions.ts
var INTRO_SIGN = "— टीम GavRan Farm (gavranfarm.in)";
var ADDITIONS = {
	0: [
		{ h: "1. बॉयलर आणि गावरान कोंबडीतील महत्त्वाचा फरक:" },
		{ ul: [
			"पोषणमूल्य: गावरान चिकनमध्ये चरबी (Fat) अत्यंत कमी असते आणि प्रथिने (Protein) व लोह (Iron) भरपूर प्रमाणात असते.",
			"चव आणि पोत: गावरान कोंबड्या मोकळ्या जागेत फिरत असल्याने त्यांचे मांस घट्ट आणि चविष्ट असते, तर बॉयलरचे मांस मऊ असते.",
			"औषधी गुणधर्म: अँटिबायोटिक्स आणि केमिकल खाद्याचा वापर न केल्यामुळे लहान मुले, आजारी व्यक्ती आणि फिटनेस प्रेमींकडून गावरान अंडी व मांसाला विशेष पसंती मिळते."
		] },
		{ h: "2. नवीन शेतकऱ्यांनी टाळावयाच्या 5 सामान्य चुका:" },
		{ ul: [
			"अपुरा अभ्यास: कोणतेही प्रशिक्षण न घेता थेट 500 ते 1,000 पिल्ले टाकणे.",
			"खाद्याचे चुकीचे नियोजन: फक्त महागड्या कंपनीच्या खाद्यावर अवलंबून राहणे (हिरवा चारा व अझोला न वापरणे).",
			"लसीकरणाकडे दुर्लक्ष: 'मानमोडी' सारख्या रोगाची लस वेळेत न दिल्याने पूर्ण बॅच धोक्यात येणे.",
			"बाजारपेठेचा अभाव: माल तयार झाल्यावर तो कुठे विकायचा याचा विचार करणे.",
			"स्वच्छतेचा अभाव: शेडमधील तूस ओले राहिल्याने रोगांचा प्रादुर्भाव होणे."
		] }
	],
	1: [
		{ h: "1. प्रमुख जातींची तुलनात्मक माहिती (वजन आणि उत्पादन):" },
		{ ul: [
			"अस्सल गावरान: 1 किलो वजन होण्यासाठी सुमारे 5 ते 5.5 महिने लागतात. वार्षिक अंडी उत्पादन 150 ते 180 नग.",
			"सोनाली: 3.5 ते 4 महिन्यांत 1.2 ते 1.5 किलो वजन भरते. अंडी उत्पादन सुमारे 180 ते 200 नग.",
			"कावेरी / वनराजा: 3 ते 3.5 महिन्यांत 1.5 ते 2 किलोपर्यंत वजन भरते. मांसासाठी अत्यंत फायदेशीर.",
			"कडकनाथ: 5 ते 6 महिन्यांत 1.2 ते 1.5 किलो वजन भरते. याच्या अंड्यांना ₹25 ते ₹30 प्रति नग आणि मांसाला ₹600 ते ₹800 प्रति किलो असा उच्चांकी दर मिळतो."
		] },
		{ h: "2. पिल्ले खरेदी करताना घ्यायची काळजी:" },
		{ ul: [
			"पिल्लांचे डोळे चमकदार आणि गोलाकार असावेत.",
			"पिल्ले सुस्त किंवा एका कोपऱ्यात बसलेली नसावीत; ती चपळ असावीत.",
			"पिल्लांच्या नाभीचा भाग (Navel) पूर्णपणे सुकलेला असावा.",
			"पिल्लांच्या पायांना किंवा चोचीला कोणतीही इजा नसावी."
		] }
	],
	2: [
		{ h: "1. कोंबड्यांच्या संख्येनुसार शेडचे आकारमान (फुटांमध्ये):" },
		{ ul: [
			"100 कोंबड्यांसाठी: 20 फूट लांब × 10 फूट रुंद (एकूण 200 चौ. फूट).",
			"200 कोंबड्यांसाठी: 20 फूट लांब × 20 फूट रुंद (एकूण 400 चौ. फूट).",
			"500 कोंबड्यांसाठी: 50 फूट लांब × 20 फूट रुंद (एकूण 1,000 चौ. फूट)."
		] },
		{ h: "2. शेडची रचना आणि महत्त्वाची मापे:" },
		{ ul: [
			"छताची उंची: शेडची मध्यभागी उंची 10 ते 12 फूट आणि बाजूच्या भिंतींची उंची 7 ते 8 फूट ठेवावी, जेणेकरून हवा खेळती राहील.",
			"बाजूची भिंत: जमिनीपासून 1.5 ते 2 फूट उंचीपर्यंत विटांचे बांधकाम करावे आणि त्यावर लोखंडी जाळी (1 इंच × 1 इंच आकाराची) लावावी.",
			"छताचा उतार (Overhang): पावसाचे पाणी शेडमध्ये येऊ नये म्हणून छताचे पत्रे भिंतीबाहेर किमान 2.5 ते 3 फूट पुढे काढावेत."
		] },
		{ h: "3. खाद्याची आणि पाण्याची भांडी (प्रति 100 पक्षी प्रमाण):" },
		{ ul: ["लहान पिल्ले (0 ते 4 आठवडे): 3 छोटे ड्रिंकर्स (पाण्याची भांडी) आणि 3 छोटे फिडर्स (खाद्याची भांडी).", "मोठ्या कोंबड्या (5 आठवड्यांनंतर): 4 मोठे ड्रिंकर्स आणि 4 मोठे फिडर्स."] }
	],
	3: [
		{ h: "1. ब्रूडिंग काळातील आठवड्यानुसार तापमान वेळापत्रक:" },
		{ ul: [
			"पहिला आठवडा: 32°C ते 35°C (90°F ते 95°F).",
			"दुसरा आठवडा: 29°C ते 32°C (85°F ते 90°F).",
			"तिसरा आठवडा: 26°C ते 29°C (80°F ते 85°F).",
			"चौथा आठवडा: 24°C ते 26°C (सामान्य खोलीचे तापमान)."
		] },
		{ h: "2. पिल्लांच्या हालचालींवरून तापमान ओळखण्याची सोपी पद्धत:" },
		{ ul: [
			"थंडी वाजत असल्यास: पिल्ले बल्बच्या अगदी खाली एकमेकांच्या अंगावर दाटीवाटीने गोळा होतात आणि मोठ्याने आवाज करतात.",
			"उष्णता जास्त झाल्यास: पिल्ले बल्बपासून लांब कोपऱ्यात जाऊन बसतात, पंख पसरतात आणि तोंडाने श्वास घेतात (धापा टाकतात).",
			"योग्य तापमान असल्यास: पिल्ले संपूर्ण जागेत समान रीतीने पसरून शांतपणे खाद्य खातात व पाणी पितात."
		] },
		{ h: "3. पेपर ब्रूडिंग (Paper Brooding) तंत्र:" },
		{ ul: ["पहिल्या 3 ते 4 दिवसांसाठी तूस किंवा भुशावर स्वच्छ वर्तमानपत्रे (News Paper) पसरावीत. यामुळे पिल्ले भुसा खात नाहीत आणि त्यांना पेपरवर टाकलेले खाद्य सहज दिसते. दररोज वरचा खराब झालेला पेपर काढून टाकावा."] }
	],
	4: [
		{ h: "1. घरच्या घरी कमी खर्चात संतुलित खाद्य (Feed Formula - 100 किलोसाठी):" },
		{ ul: [
			"मका भरडा (Maize): 45 किलो (ऊर्जेसाठी उत्तम).",
			"सोयाबीन पेंड (Soybean Meal): 25 किलो (प्रथिनांसाठी).",
			"तांदळाचा कोंडा किंवा गव्हाचा भुसा: 15 किलो.",
			"शेंगदाणा किंवा सूर्यफूल पेंड: 10 किलो.",
			"खनिज मिश्रण (Mineral Mixture) व मीठ: 2.5 किलो (खनिज मिश्रण 2 किलो + मीठ 500 ग्रॅम).",
			"शिंपल्यांचा चुरा (Shell Grit / Calcite): 2.5 किलो (कॅल्शियमसाठी)."
		] },
		{ h: "2. अझोला (Azolla) उत्पादनाची सोपी पद्धत:" },
		{ ul: ["जमिनीवर 6 फूट × 4 फूट आकाराचा खड्डा करून त्यात प्लास्टिक कागद (Silpaulin) अंथरावा. त्यात सुपीक माती, शेण आणि पाणी टाकून अझोलाचे बियाणे सोडावे.", "7 ते 10 दिवसांत अझोला तयार होतो. दररोज सकाळी काढलेला अझोला स्वच्छ पाण्याने धुऊन कोंबड्यांना खाण्यास द्यावा; यामुळे खाद्याचा खर्च 20% पर्यंत कमी होतो."] },
		{ h: "3. वयानुसार प्रति पक्षी रोजचे खाद्य प्रमाण:" },
		{ ul: [
			"1 ते 4 आठवडे: 15 ते 30 ग्रॅम प्रति दिवस.",
			"5 ते 12 आठवडे: 40 ते 70 ग्रॅम प्रति दिवस.",
			"13 ते 20 आठवडे: 80 ते 100 ग्रॅम प्रति दिवस.",
			"अंडी देणाऱ्या कोंबड्या: 100 ते 110 ग्रॅम प्रति दिवस."
		] }
	],
	5: [
		{ h: "1. मुक्त संचार जागेचे (Run Area) आदर्श नियोजन:" },
		{ ul: ["एका कोंबडीला शेडबाहेर फिरण्यासाठी किमान 4 ते 5 चौरस फूट मोकळी जागा असावी (100 कोंबड्यांसाठी 400 ते 500 चौ. फूट).", "मुक्त संचार क्षेत्राचे दोन भाग (Rotation System) करावेत. एका भागात कोंबड्या चरत असताना दुसऱ्या भागात मेथी घास किंवा बरसीम उगवून द्यावे. दर 15 दिवसांनी कोंबड्यांची जागा बदलावी."] },
		{ h: "2. कोंबड्यांच्या सुरक्षिततेसाठी खास उपाय:" },
		{ ul: ["आकाशातील शत्रूंपासून बचाव: घार किंवा ससाणा यांपासून पिल्लांचे संरक्षण करण्यासाठी मोकळ्या जागेवर वरून जुने मासेमारीचे जाळे (Nylon Net) किंवा नारळाच्या झावळ्या टाकाव्यात.", "धूळ स्नान (Dust Bath): मुक्त संचार परिसरात एका कोपऱ्यात वाळू, लाकडी राख आणि थोडी हळद मिसळून खड्डा तयार करावा. कोंबड्या या मातीत लोळतात, ज्यामुळे त्यांच्या अंगावरील उवा आणि गोचीड नैसर्गिकरीत्या नष्ट होतात."] }
	],
	6: [
		{ h: "1. लसीकरण करताना पाळावयाचे 5 सुवर्ण नियम:" },
		{ ul: [
			"पाणी बंद ठेवणे: लसीकरणापूर्वी किमान 2 तास आधी पाण्याची भांडी काढून ठेवावीत, जेणेकरून लस मिसळलेले पाणी पक्षी 1 तासाच्या आत पिऊन संपवतील.",
			"क्लोरिनमुक्त पाणी: नळाचे क्लोरिनयुक्त पाणी वापरू नये. विहिरीचे स्वच्छ किंवा उकळून थंड केलेले पाणी वापरावे. प्रति लिटर पाण्यात 5 ग्रॅम स्किम्ड मिल्क पावडर मिसळल्यास लसीची क्षमता टिकून राहते.",
			"थंड साखळी (Cold Chain): लस खरेदी केल्यापासून देईपर्यंत बर्फाच्या बॉक्समध्ये (2°C ते 8°C) ठेवावी.",
			"अँटी-स्ट्रेस औषध: लसीकरणानंतर पुढील 2 दिवस पाण्यात जीवनसत्त्वे (Multivitamins / B-Complex) द्यावीत.",
			"रिकाम्या बाटल्यांची विल्हेवाट: रिकाम्या बाटल्या जमिनीत खोल पुरा किंवा जाळून टाका."
		] },
		{ h: "2. दर 3 महिन्यांनी बूस्टर डोस:" },
		{ ul: ["वय 3 महिने पूर्ण झाल्यानंतर दर 3 महिन्यांनी एकदा 'लासोटा' (Lasota) लसीचा बूस्टर डोस पिण्याच्या पाण्यातून देत राहावा."] }
	],
	7: [
		{ h: "1. इतर महत्त्वाचे आजार आणि त्यांची ओळख:" },
		{ ul: [
			"देवी रोग (Fowl Pox): तुऱ्यावर, डोळ्यांभोवती काळे फोड किंवा खपल्या येतात. उपाय: 6 व्या आठवड्यात 'फाऊल पॉक्स' लस देणे आणि फोडांवर हळद व खोबरेल तेल लावणे.",
			"सर्दी व श्वसनविकार (CRD): कोंबडी शिंकते, नाकातून पाणी येते आणि श्वास घेताना घरघर आवाज येतो. उपाय: शेडमध्ये हवा खेळती ठेवणे आणि पशुवैद्यकाच्या सल्ल्याने औषध देणे.",
			"जंत (Worms): कोंबड्या भरपूर खातात पण वजन वाढत नाही आणि अंडी उत्पादन घटते. उपाय: दर 2 ते 3 महिन्यांनी जंतनाशक औषध (Deworming) द्यावे."
		] },
		{ h: "2. कडक जैवसुरक्षा (Biosecurity) चेकलिस्ट:" },
		{ ul: [
			"नवीन खरेदी केलेले पक्षी थेट जुन्या कोंबड्यांमध्ये सोडू नका; त्यांना किमान 14 दिवस वेगळ्या जागेत (Quarantine) ठेवा.",
			"शेडमधील पाण्याची आणि खाद्याची भांडी दररोज स्वच्छ धुवावीत.",
			"एका बॅचची विक्री झाल्यावर नवीन पिल्ले आणण्यापूर्वी शेड किमान 15 दिवस रिकामे ठेवून स्वच्छ धुऊन घ्यावे."
		] }
	],
	8: [
		{ h: "1. उन्हाळा - विशेष टिप्स:" },
		{ ul: ["शेडच्या पत्र्यावर पांढरा चुना (White Paint) मारल्यास आतील तापमान 3°C ते 4°C ने कमी राहते.", "पाण्याची टाकी सावलीत ठेवावी आणि पाईपला गोणपाट गुंडाळावे."] },
		{ h: "2. पावसाळा - विशेष टिप्स:" },
		{ ul: ["दर 3-4 दिवसांनी तूस खाली-वर (Raking) करावे आणि ओलावा जाणवल्यास चुन्याची पावडर मिसळावी.", "खाद्य भिंतीला चिकटून ठेवू नका; लाकडी फळ्यांवर ठेवावे आणि बुरशी टाळण्यासाठी 'टॉक्सिन बाइंडर' (Toxin Binder) वापरावे."] },
		{ h: "3. हिवाळा - विशेष टिप्स:" },
		{ ul: ["प्लॅस्टिकचे पडदे लावताना वरच्या बाजूला 6 इंच जागा हवा खेळती राहण्यासाठी मोकळी ठेवावी. सकाळी ऊन पडल्यावर पडदे उघडावेत."] }
	],
	9: [
		{ h: "1. अंडी उत्पादनातील समस्या आणि उपाय:" },
		{ ul: [
			"अंड्यांचे कवच पातळ येणे: कॅल्शियम व व्हिटॅमिन डी-3 च्या कमतरतेमुळे होते. शिंपल्यांचा चुरा व सूर्यप्रकाश द्यावा.",
			"कोंबड्यांनी स्वतःचीच अंडी खाणे (Egg Eating): दिवसातून 3 वेळा अंडी गोळा करावीत आणि घरटी अंधारी ठेवावीत.",
			"खुडूकपणा (Broodiness) कमी करणे: अंड्यांवर बसणाऱ्या कोंबडीला 3-4 दिवस वेगळ्या हवाशीर पिंजऱ्यात ठेवल्यास तिचा खुडूकपणा मोडतो."
		] },
		{ h: "2. अंडी साठवणूक आणि स्वच्छता:" },
		{ ul: ["अंडी कधीही पाण्याने धुऊ नयेत; कोरड्या कापडाने पुसून घ्यावीत.", "अंडी नेहमी टोकदार बाजू खाली आणि रुंद बाजू वर (Broad end up) अशा पद्धतीने ट्रेमध्ये ठेवावीत."] }
	],
	10: [
		{ h: "1. घरगुती रोगप्रतिकारक काढा (Immunity Booster - 100 कोंबड्यांसाठी):" },
		{ ul: ["साहित्य: 10 ग्रॅम हळद, 20 ग्रॅम लसूण, 20 ग्रॅम आले, 20-25 तुळशीची पाने आणि 10 ग्रॅम काळी मिरी.", "कृती: हे सर्व साहित्य ठेचून 2 लिटर पाण्यात उकळावे. 1 लिटर पाणी उरल्यावर गाळून थंड करावे आणि महिन्यातून सलग 3 दिवस सकाळच्या पाण्यातून द्यावे."] },
		{ h: "2. इतर प्रभावी घरगुती उपाय:" },
		{ ul: [
			"जंतनाशक: महिन्यातून एकदा कडुलिंबाची पाने वाटून किंवा पपईच्या बियांची पावडर खाद्यात द्यावी.",
			"लिव्हर टॉनिक: कांद्याचा रस आणि गुळाचे पाणी दिल्याने भूक वाढते.",
			"जखमांवर उपचार: जखमेवर हळद आणि खोबरेल तेलाची पेस्ट लावावी."
		] }
	],
	11: [
		{ h: "1. ग्राहकांचा विश्वास जिंकण्यासाठी 'फार्म व्हिजिट':" },
		{ ul: ["आठवड्याच्या शेवटी (शनिवार-रविवार) ग्राहकांना कुटुंबासह फार्मला भेट देण्यासाठी आमंत्रित करा. प्रत्यक्ष फार्म पाहिल्यावर ग्राहक कायमचे जोडले जातात."] },
		{ h: "2. विक्री वाढवण्यासाठी पॅकेजिंग व सबस्क्रिप्शन:" },
		{ ul: [
			"सबस्क्रिप्शन मॉडेल: कुटुंबांना दर आठवड्याला 12 किंवा 30 अंडी घरपोच देण्याची मासिक योजना (Monthly Subscription) सुरू करा.",
			"लेबलवर काय असावे?: अंड्यांच्या बॉक्सवर '100% अस्सल गावरान, अँटिबायोटिक-मुक्त, मुक्त संचार पद्धतीने उत्पादित (Free-Range)' असे ठळकपणे लिहा.",
			"हॉटेल व कॅटरर्ससोबत करार: महामार्गावरील ढाबे, हॉटेल्स आणि घरगुती जेवण बनवणारे (Cloud Kitchens) यांना नियमित पुरवठा करण्याचा करार करा."
		] }
	],
	12: [
		{ h: "1. 500 गावरान कोंबड्यांच्या बॅचचे आर्थिक गणित (मांस विक्रीसाठी - 4.5 ते 5 महिने):" },
		{ table: "roi500" },
		{ h: "2. 'अंडी + मांस' दुहेरी उत्पन्नाचे मॉडेल:" },
		{ ul: ["500 पिल्लांमधून 250 मादी अंडी उत्पादनासाठी ठेवल्यास व 225 नर 5 व्या महिन्यात विकल्यास सुरुवातीचा खर्च निघून जातो. पुढे 1 वर्षात 250 मादींपासून मिळणारी 37,500 ते 40,000 अंडी (सरासरी ₹15 दराने ₹5,62,500 उत्पन्न) हा निव्वळ नफा असतो."] },
		{ h: "3. नफा वाढवण्याचे 3 आर्थिक मंत्र:" },
		{ ul: [
			"रोख व्यवहार (Cash Sales): उधारीवर माल देणे शक्यतो टाळा.",
			"कमीत कमी मरतूक: मरतूक 5% पेक्षा कमी ठेवल्यास नफ्यात 10% ते 15% वाढ होते.",
			"स्वतःची पिल्ले निर्मिती: स्वतःच्या फार्मवरील अंडी उबवून पिल्ले तयार केल्यास प्रति पिल्लू ₹20 ते ₹25 खर्च वाचतो."
		] }
	],
	13: [
		{ h: "1. अंडी निवडताना आणि साठवताना घ्यायची काळजी:" },
		{ ul: ["अंड्यांची साठवणूक: फ्रिजमध्ये ठेवू नका; 15°C ते 18°C तापमानात साठवावीत आणि दिवसातून दोनदा बाजू पलटावी.", "नर-मादी गुणोत्तर: फलित अंडी (Fertile Eggs) मिळण्यासाठी दर 8 ते 10 मादी कोंबड्यांमागे 1 निरोगी कोंबडा असावा."] },
		{ h: "2. इन्क्युबेटर मशीन (Incubator) चालवण्याचे महत्त्वाचे टप्पे:" },
		{ ul: [
			"पहिले 18 दिवस (Setter Period): तापमान 37.5°C (99.5°F) आणि आर्द्रता 55% ते 60% ठेवावी. दिवसातून 3 ते 4 वेळा अंडी फिरवावीत.",
			"शेवटचे 3 दिवस (19 वा ते 21 वा दिवस): अंडी फिरवणे बंद करावे आणि आर्द्रता वाढवून 65% ते 70% करावी.",
			"पिल्ले बाहेर आल्यानंतर: पंख पूर्णपणे सुकेपर्यंत (6 ते 8 तास) त्यांना इन्क्युबेटरमध्येच राहू द्या आणि नंतर ब्रूडरमध्ये सोडा."
		] }
	],
	14: [
		{ h: "1. शासकीय योजनांसाठी लागणारी आवश्यक कागदपत्रे:" },
		{ ul: [
			"ओळखपत्रे: आधार कार्ड, पॅन कार्ड, रहिवासी दाखला आणि बँक पासबुक झेरॉक्स.",
			"जागेची कागदपत्रे: जमिनीचा 7/12 आणि 8-अ उतारा (किंवा भाडेकरारनामा - Rent Agreement).",
			"प्रकल्प अहवाल (Project Report): सीए (CA) किंवा पशुवैद्यकीय अधिकाऱ्यांनी प्रमाणित केलेला अहवाल.",
			"प्रशिक्षण प्रमाणपत्र: शासकीय कुक्कुटपालन प्रशिक्षण केंद्राचे प्रमाणपत्र."
		] },
		{ h: "2. स्मार्ट रेकॉर्ड कीपिंग — दैनंदिन नोंदवहीत काय लिहावे?" },
		{ ul: ["पक्षी संख्या (सुरुवातीची संख्या, आजची मरतूक, शिल्लक पक्षी), खाद्य नोंद (किलोमध्ये), अंडी उत्पादन, औषधोपचार व लसीकरण खर्च, आणि विक्री नोंद (संख्या, दर व रक्कम)."] }
	]
};
var ROI500 = [
	[
		"1. पिल्लांची खरेदी (500 पिल्ले × ₹35)",
		"₹ 17,500",
		false
	],
	[
		"2. खाद्य खर्च (मुक्त संचार + अझोला वापरून प्रति पक्षी सरासरी ₹160)",
		"₹ 80,000",
		false
	],
	[
		"3. लसीकरण, औषधे, वीज व तूस खर्च",
		"₹ 10,000",
		false
	],
	[
		"एकूण उत्पादन खर्च (Total Expense)",
		"₹ 1,07,500",
		true
	],
	[
		"विक्री उत्पन्न (475 कोंबड्या जिवंत धरून — सरासरी 1.3 किलो वजन × ₹300/किलो)",
		"₹ 1,85,250",
		false
	],
	[
		"निव्वळ नफा (Net Profit - एका बॅचमधून)",
		"₹ 77,750",
		true
	]
];
var CONCLUSION_TITLE = "समारोप: यशाचा मूलमंत्र";
var CONCLUSION = [
	"मित्रांनो, या 15 धड्यांमधून तुम्ही गावरान कुक्कुटपालनाची संपूर्ण ए-टू-झेड (A-to-Z) माहिती घेतली आहे. कोणताही व्यवसाय रातोरात मोठा होत नाही; त्यासाठी संयम, कष्ट आणि बारकाईने निरीक्षण करण्याची वृत्ती लागते.",
	"सुरुवातीला लहान प्रमाणात (100 ते 200 पिल्लांपासून) सुरुवात करा. प्रत्येक दिवसाचा हिशोब ठेवा, स्वच्छता आणि लसीकरणाचे नियम काटेकोरपणे पाळा आणि खाद्याचा खर्च कमी करण्यासाठी मुक्त संचार व अझोलाचा वापर करा. एकदा का तुमच्या उत्पादनाचा दर्जा आणि शुद्धता ग्राहकांच्या पसंतीस उतरली, की तुम्हाला बाजारपेठेची कधीच चिंता राहणार नाही.",
	"तुमच्या या प्रवासात GavRan Farm सदैव तुमच्या सोबत आहे. या मार्गदर्शिकेचा वापर करून तुम्ही तुमच्या शेतीला एक भक्कम आर्थिक आधार द्याल, हीच सदिच्छा!"
];
//#endregion
//#region src/content/ebook-expansion.ts
var EXPANSIONS = {
	0: [
		{ h: "3. बॉयलर vs अस्सल गावरान व्यवसाय — 7 महत्त्वाच्या बाबींची तुलना:" },
		{ customTable: {
			headers: [
				"तुलनेचा निकष",
				"बॉयलर व्यवसाय",
				"अस्सल गावरान व्यवसाय"
			],
			rows: [
				[
					"1. सुरुवातीचे भांडवल (Investment)",
					"दाटी, तापमान नियंत्रण व जास्त खाद्यासाठी सुविधा मोठ्या प्रमाणात लागतात.",
					"बांबू-पत्र्याचा शेड, मुक्त संचार व घरगुती पूरक चार्यामुळे लहान प्रमाणात सुरुवात शक्य."
				],
				[
					"2. खाद्य खर्च (Feed Cost)",
					"वेगवान वाढीसाठी पूर्णपणे संतुलित वाणिज्यिक खाद्यावर अवलंबन.",
					"संतुलित खाद्यासोबत मुक्त संचार, अझोला व हिरवा चारा मर्यादित पूरक म्हणून वापरल्यास खर्च कमी करता येतो."
				],
				[
					"3. वाढ व विक्रीचा कालावधी",
					"साधारण 35 ते 45 दिवसांत विक्रीयोग्य वजन.",
					"जात व व्यवस्थापनानुसार साधारण 4.5 ते 5.5 महिन्यांत 1 ते 1.5 किलो वजन."
				],
				[
					"4. मरतूकची जोखीम (Mortality Risk)",
					"दाटी, ब्रूडिंग किंवा खाद्य-पाणी व्यवस्थापनातील चुकामुळे बॅचवर जलद परिणाम.",
					"मुक्त संचार व कमी दाटीत तुलनेने अधिक सहनशीलता; तरी लसीकरण व जैवसुरक्षा आवश्यकच."
				],
				[
					"5. बाजारभाव (Market Price)",
					"मोठ्या पुरवठ्यामुळे सामान्यतः कमी व स्पर्धात्मक दर; दलाल व बाजारचा काळ महत्त्वाचा.",
					"चव, देशी मांसाची मागणी व थेट ग्राहकांमुळे प्रीमियम दर मिळण्याची संधी; स्थानिक मागणी आधी तपासावी."
				],
				[
					"6. शेल्फ लाइफ (Shelf Life)",
					"प्रक्रिया केलेले मांस 0°C ते 4°C मध्ये स्वच्छ भांड्यात मर्यादित काळच साठवावे.",
					"साठवण नियम बॉयलरसारखेच; गावरान म्हणून जास्त काळ सुरक्षित राहते असे समजू नका. थेट ग्राहक विक्रीमुळे जलद विक्री शक्य."
				],
				[
					"7. नफ्याची शक्यता (Profit Margin)",
					"वजन, FCR, पिल्ले-खाद्य दर व मोठ्या प्रमाणातील विक्रीवर अवलंबून सामान्यतः कमी मार्जिन.",
					"प्रीमियम दर, कमी खाद्य गळती व अंडी-मांस दुहेरी उत्पन्नामुळे चांगले मार्जिन शक्य; नफा हमखास नसतो."
				]
			]
		} },
		{ note: "वरील तुलना सामान्य व्यवस्थापनासाठी आहे. दर, मरतूक, खाद्य व विक्रीचा कालावधी प्रत्येक भागात बदलतो; गुंतवणुकीपूर्वी स्थानिक खरेदी-विक्री दरांची नोंद घ्या." },
		{ h: "4. सुरुवात करण्यापूर्वीची 10 गुणांची स्व-परीक्षा (Self-Checklist):" },
		{ customTable: {
			headers: [
				"✓",
				"स्व-परीक्षण प्रश्न",
				"‘होय’ म्हणजे काय तयार असावे?"
			],
			rows: [
				[
					"1",
					"मी कुक्कुटपालनाचे प्रशिक्षण घेतले किंवा अनुभवी पालकाकडून शिकलो आहे का?",
					"ब्रूडिंग, लसीकरण, खाद्य व आजार ओळख यांचे प्रात्यक्षिक."
				],
				[
					"2",
					"पहिल्या बॅचसाठी 100 ते 200 पिल्लांचे ध्येय ठरवले आहे का?",
					"अनुभव घेण्यासाठी व्यवस्थापन करता येईल इतकी संख्या."
				],
				[
					"3",
					"पिल्ले येण्यापूर्वी शेड व मुक्त संचार जागा तयार आहे का?",
					"कोरडा शेड, कुंपण, सावली, पाणी व सुरक्षितता."
				],
				[
					"4",
					"विश्वासार्ह हॅचरी निवडली आहे का?",
					"जात, लसीकरण, पिल्ले देण्याची तारीख व संपर्क लेखी."
				],
				[
					"5",
					"किमान 5 महिन्यांचा खर्च सांभाळण्याची तयारी आहे का?",
					"पिल्ले, खाद्य, लस, वीज, मजुरी व आणीबाणीची रक्कम."
				],
				[
					"6",
					"जवळच्या पशुवैद्यकाचा संपर्क उपलब्ध आहे का?",
					"लसीकरण व आणीबाणी उपचारांसाठी नाव व संपर्क."
				],
				[
					"7",
					"माल कोणाला व कोणत्या दरात विकणार हे ठरवले आहे का?",
					"किमान 5 संभाव्य ग्राहक/दुकाने व त्यांचे अंदाजे दर."
				],
				[
					"8",
					"दररोज वेळ देणे शक्य आहे का?",
					"सकाळ-संध्याकाळ पाणी, खाद्य, स्वच्छता व निरीक्षणाची व्यवस्था."
				],
				[
					"9",
					"नोंदी ठेवण्याची सोपी पद्धत तयार आहे का?",
					"वही किंवा अॅपमध्ये मरतूक, खाद्य, खर्च व विक्रीचे नमुने."
				],
				[
					"10",
					"नुकसान किंवा उशीर झाल्यास पर्यायी नियोजन आहे का?",
					"आणीबाणी निधी, छोटी बॅच व उधार न देण्याचे ठरलेले नियम."
				]
			]
		} },
		{ note: "10 पैकी 8 किंवा अधिक प्रश्नांची उत्तरे ‘होय’ असल्यास लहान नमुना बॅच सुरू करण्याचे नियोजन करा. उरलेल्या तयारीशिवाय मोठी बॅच टाळा." }
	],
	1: [
		{ h: "3. शुद्ध गावरान कोंबडी व कोंबडा ओळखण्याच्या 8 शारिरीक खुणा (तुरा, डोळे, पाय, पंख, नखे):" },
		{ customTable: {
			headers: [
				"अंग / खूण",
				"निरोग्य, चपळ गावरान पक्ष्यात काय दिसावे?",
				"खरेदीपूर्वी तपासणी"
			],
			rows: [
				[
					"1. तुरा (Comb)",
					"कोंबड्याचा तुरा ताटलीसारखा किंवा जातीनुसार स्वाभाविक, घट्ट व निरोगी रंगाचा; कोंबड्याचा तुरा तुलनेने मोठा.",
					"फिकटपणा, काळे-निळे भाग, फोड किंवा अति सूज नसावी."
				],
				[
					"2. डोळे",
					"गोलाकार, चमकदार, पूर्ण उघडे व सावधगिरी दाखवणारे.",
					"पाणी, सूज, अर्धवट बंद डोळे किंवा सतत शिंक नसावी."
				],
				[
					"3. पाय व पायाच्या बोटे",
					"लांब, मजबूत, समान पडलेले; गावरान कोंबड्याला उभे राहून व चालताना तोल.",
					"लंगडणे, सुजलेली सांधे, वाकडी बोटे किंवा तळव्यावर मोठे फोड नसावेत."
				],
				[
					"4. पंख",
					"शरीराशी घट्ट बसलेले, स्वच्छ व व्यवस्थित पिसे; उड्डाणासाठी समान वाढ.",
					"सतत गळणारी, चघळलेली किंवा एका बाजूने लंबणारी पंखे टाळा."
				],
				[
					"5. नखे",
					"नैसर्गिक वक्रता, मजबूत व जमिनीत खणण्यास उपयुक्त; दोन्ही पायांवर समान वाढ.",
					"तुटलेली, रक्तासह कापलेली किंवा चालण्यात अडथळा निर्माण करणारी नखे नसावीत."
				],
				[
					"6. चोच व नाकाचे भोक",
					"चोच घट्ट बंद होते, नाकाची भोके स्वच्छ व श्वास सुरळीत.",
					"वाकडी चोच, पाणी, घाण किंवा घरघर आवाज नसावा."
				],
				[
					"7. शरीराची बांधणी",
					"छाती रुंद, पाठीची रेषा समतल, पोट न फुगलेले व पंखपोटात स्नायुंची वाढ.",
					"हाडे अतिवर आलेली, शरीर सुस्त किंवा वजनाच्या तुलनेत पक्षी हलका नसावा."
				],
				[
					"8. चाल व वर्तन",
					"चपळ चाल, लवकर प्रतिसाद, किडे-चारा शोधण्याची उत्सुकता व समूहात सक्रिय सहभाग.",
					"एका कोपऱ्यात बसणे, डोळे मिटणे किंवा इतरांपासून दूर राहणे टाळा."
				]
			]
		} },
		{ note: "फक्त रंग किंवा एकच खूण पाहून शुद्ध जात ठरत नाही. पालक पक्षी, बॅचचा इतिहास, लसीकरण नोंद व विश्वासार्ह पुरवठादार एकत्र तपासा." },
		{ h: "4. कडकनाथ व सोनाली पिल्लांमधील फसवणूक कशी ओळखावी?" },
		{ customTable: {
			headers: [
				"तपासण्याची बाब",
				"अस्सल कडकनाथची अपेक्षित खूण",
				"सोनालीची अपेक्षित खूण"
			],
			rows: [
				[
					"त्वचा व पाय",
					"त्वचा, तळपाय व पायांचा रंग काळा/करडा; वाढल्यावर मांस व हाडांनाही काळपटपणा.",
					"त्वचा व पाय सामान्यतः पिवळसर/करडे; संपूर्ण काळे मांस अपेक्षित नाही."
				],
				[
					"पिसे व पिल्लाचा रंग",
					"पिसे काळे किंवा काळपट; पिल्लाचा रंग काळसर असू शकतो पण प्रत्येक काळे पिल्लू कडकनाथ नसते.",
					"सोनेरी-तपकिरी पिसे; पिल्ले सामान्यतः तपकिरी/पिवळसर छटेची."
				],
				[
					"शरीर व वाढ",
					"मजबूत, काटक; 5 ते 6 महिन्यांत सुमारे 1.2 ते 1.5 किलो.",
					"चपळ, सोनेरी; 3.5 ते 4 महिन्यांत सुमारे 1.2 ते 1.5 किलो."
				],
				[
					"कागदपत्रे व पालक",
					"हॅचरीची जात नोंद, पालक पक्ष्यांचे फोटो/प्रत्यक्ष भेट व बॅच तपशील.",
					"सोनालीच्या पालक बॅचची नोंद, पिल्ले देणाऱ्याचा पत्ता व आधीच्या ग्राहकांचा संदर्भ."
				],
				[
					"फसवणूक टाळण्याची खात्री",
					"पाय कापडाने पुसल्यावर रंग उठणे, अनैसर्गिक एकसारखा रंग किंवा केवळ ‘काळे पिसे’ हा दावा असल्यास शंका घ्या.",
					"इतर तपकिरी क्रॉसला सोनाली म्हणून विकल्यास वाढ व अंडी उत्पादन बदलते; कमी दराच्या लोभापेक्षा पालक व नोंद तपासा."
				]
			]
		} },
		{ ul: ["पिल्ले घेण्यापूर्वी त्याच फार्मवरील पालक कोंबडा-कोंबड्या पाहा आणि खरेदी पावतीवर जात, संख्या, वय, तारीख व दिलेली लस लेखी घ्या.", "पिल्ल्याच्या रंगावरून अंतिम निदान करू नका; संकरित पिल्लेही काळी किंवा तपकिरी असू शकतात. विश्वासार्ह उत्पादक, पालक बॅच व लेखी नोंद हीच खरी सुरक्षा आहे."] }
	],
	2: [
		{ h: "4. 100 व 500 कोंबड्यांच्या शेडसाठी साहित्याची यादी व अंदाजे खर्च तक्ता:" },
		{ customTable: {
			headers: [
				"साहित्य / काम",
				"100 कोंबड्या — 200 चौ. फूट",
				"500 कोंबड्या — 1,000 चौ. फूट"
			],
			rows: [
				[
					"बांबू / लाकूड / स्टँड",
					"अंदाजे ₹8,000",
					"अंदाजे ₹25,000"
				],
				[
					"लोखंडी जाळी व कुंपण",
					"अंदाजे ₹6,000",
					"अंदाजे ₹18,000"
				],
				[
					"छताचे पत्रे व फिटिंग",
					"अंदाजे ₹12,000",
					"अंदाजे ₹40,000"
				],
				[
					"तूस / भुसा",
					"अंदाजे ₹1,000",
					"अंदाजे ₹4,000"
				],
				[
					"ड्रिंकर्स, फिडर्स व घरटी",
					"अंदाजे ₹2,500",
					"अंदाजे ₹8,000"
				],
				[
					"बांधकाम मजुरी",
					"अंदाजे ₹6,000",
					"अंदाजे ₹20,000"
				],
				[
					"दारे, कडी-कुलूप व इतर",
					"अंदाजे ₹1,500",
					"अंदाजे ₹5,000"
				],
				[
					"एकूण अंदाजे खर्च",
					"₹37,000",
					"₹1,20,000"
				]
			],
			boldLastRow: true
		} },
		{ note: "हे केवळ नमुना अंदाज आहेत. स्थानिक साहित्याचा दर, जागा, कुंपणाची लांबी, वाहतूक व मजुरीनुसार खर्च बदलतो. काम सुरू करण्यापूर्वी किमान तीन पुरवठादारांचे लेखी कोटेशन घ्या." },
		{ h: "5. उंदिर, मुंगूस व साप यांपासून शेड सुरक्षित ठेवण्याचे 6 उपाय:" },
		{ ul: [
			"जमिनीजवळ मजबूत जाळी: शेडच्या खालच्या भागात 1 इंच × 1 इंच पेक्षा लहान भोकांची गॅल्व्हनाइज्ड जाळी लावा; जाळी जमिनीत 6 ते 12 इंच खोल घाडा.",
			"भोके व दरवाजे बंद: दररोज भिंत, छत, दाराच्या आत-बाहेरच्या फाटा तपासा. रात्री दारावर कडी-कुलूप लावा आणि फाटा लगेच दुरुस्त करा.",
			"खाद्याची सुरक्षित साठवणूक: खाद्य लाकडी फळ्यांवर, झाकण असलेल्या धातूच्या ड्रममध्ये ठेवा. रात्री फिडरभोवती उरलेले खाद्य व पडलेले धान्य गोळा करा.",
			"परिसरात ग्रास व कचरा नको: शेडभोवती 3 फूट जागा गवतमुक्त ठेवा; जुने पोते, लाकूड, दगड व पाणी साचणारी भांडी हलवा, ज्यामुळे साप-उंदरांना लपण्याची जागा मिळणार नाही.",
			"साप सापडल्यास सुरक्षित मदत: साप पकडण्याचा किंवा मारण्याचा प्रयत्न करू नका. पक्षी व माणसे दूर ठेवून प्रशिक्षित सर्पमित्र/स्थानिक यंत्रणेला बोलावा; घरगुती विषारी औषधे शेडमध्ये टाकू नका.",
			"मानवसुरक्षित उंदीर नियंत्रण: बंद, पिल्ले-मुलांपासून दूर असलेल्या बेइट स्टेशनमध्येच अधिकृत उंदीरनाशक वापरा किंवा यांत्रिक सापळे तपासा. मृत उंदीर हातमोजे घालून विल्हेवाट लावा; अंडी-मांसात विष न येण्याची काळजी घ्या."
		] }
	],
	3: [
		{ h: "4. पहिले 7 दिवस (Day 1 to Day 7) ब्रूडिंगचे तास-दर-तास वेळापत्रक:" },
		{ customTable: {
			headers: [
				"दिवस",
				"सकाळी 6–10",
				"दुपारी 10–4",
				"संध्याकाळ 4–8",
				"रात्री 8–6"
			],
			rows: [
				[
					"दिवस 1",
					"ब्रूडर आधीच 32°C ते 35°C; पिल्ले मोजा, गूळ/इलेक्ट्रोलाईट पाणी व पेपरवर खाद्य द्या.",
					"दर 2 तासांनी पिल्ले पसरले आहेत का पाहा; पाणी-खाद्य शिकवा, सुस्त पिल्ले जवळ आणा.",
					"तापमान व पाणी भरा; मृत/दुर्बल पिल्ल्यांची नोंद व वेगळी काळजी.",
					"दर 2 ते 3 तासांनी बल्ब, वारा व दाटी तपासा; पिल्ले शांत पसरलेली असावीत."
				],
				[
					"दिवस 2",
					"वरचा घाण कागद काढा, ताजे पाणी व कमी-कमी खाद्य द्या.",
					"दर 2 तासांनी निरीक्षण; ड्रिंकर्स स्वच्छ व सोपे पोहोचता येतात का पाहा.",
					"खाद्याचा वापर व विष्ठा पाहा; ओले तूस/कागद लगेच काढा.",
					"तापमान स्थिर ठेवा; पिल्ले बल्बखाली दाटत असल्यास वारा व तापमान तपासा."
				],
				[
					"दिवस 3",
					"पेपरवर नवीन खाद्य; पिल्ले खाणारी संख्या व मरतूक नोंदवा.",
					"बल्बपासून दूर जाणारी पिल्ले असल्यास उष्णता/उंची तपासा.",
					"पाण्याची भांडी धुवा; भुसा खाणारी पिल्ले असल्यास पेपर योग्य पसरवा.",
					"दर 2 ते 3 तासांनी निरीक्षण; रात्रीची थंडी लागू न देण्यासाठी पडद्यांची बाजू पाहा."
				],
				[
					"दिवस 4",
					"हवामानानुसार पेपर हळूहळू कमी करण्याची तयारी; खाद्य व पाणी रोज वजन करून नोंदवा.",
					"शेडच्या वेगवेगळ्या भागात तापमान मोजा; हवा खेळती ठेवा.",
					"पिल्ले समान पसरत आहेत का व पाय-नाभी निरोगी आहे का पाहा.",
					"बल्ब/वीजपुरवठा तपासा; पर्यायी उष्णतेची तयारी ठेवा."
				],
				[
					"दिवस 5",
					"लासोटा F1 लसीचे नियोजन व लसीची थंड साखळी तपासा.",
					"पशुवैद्यकीय सल्ल्यानुसार लस द्या; पाणी व प्रतिक्रिया नोंदवा.",
					"शांत वातावरण व सल्ल्यानुसार जीवनसत्त्वे; खाद्य-पाणी पुरेसे ठेवा.",
					"लसीनंतर सुस्तपणा जास्त का हे पाहा; तीव्र लक्षणांत तातडीने पशुवैद्यकाला संपर्क करा."
				],
				[
					"दिवस 6",
					"पिल्लांची चपळता, पंखवाढ व सरासरी जागेचा वापर पाहा.",
					"ब्रूडरचा घेर हळूहळू वाढवता येतो का तपासा; तापमान 32°C पेक्षा जास्त नसावे.",
					"खाद्य व पाण्याचा रोजचा हिशोब; मरतूक नोंद आणि कारणांचे निरीक्षण.",
					"वारा रोखून वरची हवा खेळती ठेवा; रात्री तापमानाची नोंद घ्या."
				],
				[
					"दिवस 7",
					"पहिल्या आठवड्याचा आढावा: जिवंत संख्या, खाद्य, पाणी व मरतूक %.",
					"दुसऱ्या आठवड्यासाठी बल्ब उंचावण्याची तयारी; लक्षणे पाहून 29°C ते 32°C कडे जा.",
					"पुढील लसीची तारीख नोंदवहीत लिहा; भांडी व शेड स्वच्छ करा.",
					"पिल्ले समान पसरलेली आहेत हेच खरे निकष; केवळ थर्मामीटरवर अवलंबून राहू नका."
				]
			]
		} },
		{ note: "वेळा दैनंदिन तपासणीसाठी नमुना आहेत; पहिल्या आठवड्यात दर 2 ते 3 तासांनी पिल्ल्यांच्या हालचाली पाहा. लसीचा दिवस बॅच व पशुवैद्यकीय वेळापत्रकानुसार बदलू शकतो." },
		{ h: "5. ब्रूडरमध्ये बल्ब किती वॅटचा व किती उंचीवर लावावा याचा तक्ता:" },
		{ customTable: {
			headers: [
				"पिल्लांचे वय",
				"100 पिल्लांसाठी सामान्य सुरुवात",
				"बल्बाची अंदाजे उंची",
				"लक्षात ठेवावे"
			],
			rows: [
				[
					"पहिला आठवडा",
					"2 × 100 वॅट उष्णता बल्ब",
					"पिल्ल्यांपासून 18 ते 24 इंच",
					"ब्रूडिंग जागा 32°C ते 35°C; पिल्ले दाटत असल्यास उष्णता कमी किंवा वारा जास्त."
				],
				[
					"दुसरा आठवडा",
					"2 × 60 वॅट किंवा 1 × 100 वॅट",
					"24 ते 30 इंच",
					"29°C ते 32°C; पिल्ले बल्बपासून दूर असल्यास उंची वाढवा/उष्णता कमी करा."
				],
				[
					"तिसरा आठवडा",
					"1 × 60 वॅट, हवामानानुसार",
					"30 ते 36 इंच",
					"26°C ते 29°C; रात्रीच्या तापमानानुसार वापर बदलावा."
				],
				[
					"चौथा आठवडा",
					"थंडीत 1 × 60 वॅट; उबदार वातावरणात गरज नसू शकते",
					"36 इंच किंवा गरजेनुसार",
					"24°C ते 26°C; पिल्ले शांत व समान पसरलेली असणे महत्त्वाचे."
				]
			]
		} },
		{ note: "वॅट व उंची हे फक्त सुरुवातीचे निकष आहेत; शेडचा आकार, हंगाम, बल्बचा प्रकार व पिल्ले संख्येनुसार बदल करा. बल्ब पिल्ले, तूस किंवा पाणी यांना स्पर्श करणार नाही याची व आगीची काळजी घ्या." }
	],
	4: [
		{ h: "4. वयानुसार आठवडा निहाय (Week 1 to Week 20) खाद्य व पाण्याचे अचूक प्रमाण तक्ता (प्रति 100 पक्षी):" },
		{ customTable: {
			headers: [
				"आठवडा",
				"खाद्य / दिवस (किलो)",
				"पाणी / दिवस (लिटर)",
				"मुख्य नोंद"
			],
			rows: [
				[
					"1",
					"1.5",
					"3 ते 4",
					"पेपरवर थोडे-थोडे खाद्य; पाणी 24 तास"
				],
				[
					"2",
					"2",
					"4 ते 5",
					"स्टार्टर; भांडी सर्व पिल्लांपर्यंत"
				],
				[
					"3",
					"2.5",
					"5 ते 6",
					"खाद्याचा वापर रोज नोंदवा"
				],
				[
					"4",
					"3",
					"6 ते 7",
					"स्टार्टर; तूस कोरडे ठेवा"
				],
				[
					"5",
					"4",
					"8 ते 9",
					"ग्रोअरची हळूहळू सुरुवात"
				],
				[
					"6",
					"4.5",
					"9 ते 11",
					"पूरक हिरवा चारा मर्यादित"
				],
				[
					"7",
					"5",
					"10 ते 12",
					"फिडर पाठीच्या उंचीवर"
				],
				[
					"8",
					"5.5",
					"11 ते 13",
					"साप्ताहिक वजन नोंद"
				],
				[
					"9",
					"6",
					"12 ते 14",
					"ग्रोअर; खाद्य गळती तपासा"
				],
				[
					"10",
					"6.5",
					"13 ते 15",
					"मुक्त संचार व पाणी नियमित"
				],
				[
					"11",
					"7",
					"14 ते 16",
					"वजन व दाटी तपासा"
				],
				[
					"12",
					"7",
					"14 ते 16",
					"खाद्याचा दर्जा स्थिर ठेवा"
				],
				[
					"13",
					"7.5",
					"15 ते 18",
					"वाढीनुसार प्रमाण बदलावे"
				],
				[
					"14",
					"8",
					"16 ते 19",
					"घरटी व कॅल्शियमची तयारी"
				],
				[
					"15",
					"8.5",
					"17 ते 20",
					"प्रकाशाची वेळ स्थिर ठेवा"
				],
				[
					"16",
					"9",
					"18 ते 21",
					"ग्रोअर ते लेअर संक्रमणाचे नियोजन"
				],
				[
					"17",
					"9",
					"18 ते 21",
					"लेअर खाद्य हळूहळू सुरू"
				],
				[
					"18",
					"9.5",
					"19 ते 22",
					"शिंपल्यांचा चुरा वेगळा उपलब्ध"
				],
				[
					"19",
					"10",
					"20 ते 24",
					"अंडी उत्पादनाचे निरीक्षण"
				],
				[
					"20",
					"10",
					"20 ते 25",
					"लेअर; दररोज अंडी आच्छादन नोंदवा"
				]
			]
		} },
		{ note: "हे प्रति 100 जिवंत पक्ष्यांसाठी सुरुवातीचे अंदाज आहेत. जात, वजन, उत्पादन, हवामान व खाद्याच्या पोषणमूल्यानुसार प्रमाण बदलते. उन्हाळ्यात पाणी अधिक लागू शकते; प्रत्यक्ष वापर व पक्ष्यांची अवस्था पाहून समायोजन करा. खाद्य 1 ते 4 आठवड्यांतील मर्यादा धड्यातील मूळ तक्त्याशी जुळवून ठेवले आहे." },
		{ h: "5. शेवगा पाला, मेथी घास व मुरघास (Hydroponic Fodder) तयार करण्याची सोपी पद्धत:" },
		{ customTable: {
			headers: [
				"चारा",
				"तयार करण्याची सोपी पद्धत",
				"कोंबड्यांना देण्याची काळजी"
			],
			rows: [
				[
					"शेवगा पाला",
					"सुरक्षित कुंपणाजवळ शेवग्याच्या रोपांची लागवड करा. नवीन फांद्या व कोवळा पाला नियमित कापा, स्वच्छ धुवा आणि बारीक चिरून थोड्या प्रमाणात खाद्यात मिसळा.",
					"पहिल्यांदा 5 ते 10 पक्ष्यांना द्या; पचन सुरळीत असल्यास वाढीव खाद्याच्या 5 ते 10% पूरक म्हणून वापरा. कठीण सालीच्या फांद्या देऊ नका."
				],
				[
					"मेथी घास",
					"स्वच्छ मेथी 8 ते 12 तास भिजवा. गाळून ओली रूमालात 1 ते 2 दिवस अंकुरवा; नंतर मऊ जमिनी किंवा स्वच्छ ट्रेमध्ये पसरवा. 8 ते 12 दिवसांत 6 ते 8 इंच झाल्यावर वरून कापा.",
					"रोज कापलेला चारा ताजा द्या. बुरशी, दुर्गंधी किंवा किटकनाशक फवारलेला चारा वापरू नका; मूळ धान्य संतुलित खाद्याची जागा घेत नाही."
				],
				[
					"मुरघास (Hydroponic Fodder)",
					"स्वच्छ मका/ज्वारी/गहू 12 तास भिजवून अंकुरवा. स्वच्छ ट्रेमध्ये पातळ थरात पसरवा, दिवसातून 2 ते 3 वेळा थोडे पाणी द्या; 7 ते 9 दिवसांत हिरवा मुरघास तयार होतो.",
					"पाणी साचू देऊ नका, ट्रे दररोज तपासा. बुरशीचा एकही भाग असल्यास संपूर्ण ट्रे वापरू नका. थोड्या प्रमाणात पूरक द्या; संपूर्ण संतुलित खाद्याचा पर्याय नाही."
				]
			]
		} },
		{ h: "6. खाद्य-पाणी देण्यापूर्वीची दैनिक चेकलिस्ट:" },
		{ ul: [
			"खाद्यात दुर्गंधी, बुरशी, उंदीरांचा त्रास किंवा ओलावा नाही का ते तपासा; जुना साठा आधी वापरा.",
			"प्रति 100 पक्षी ठरलेले दैनिक खाद्य व पाणी वजन/माप करून नोंदवा; उरलेले खाद्य पुढील दिवसाच्या गणितात धरा.",
			"ड्रिंकर्स स्वच्छ धुवा आणि सर्व पक्ष्यांना एकाच वेळी पोहोचता येतील अशा अंतरावर ठेवा.",
			"हिरवा चारा व मुरघास फक्त पूरक म्हणून द्या; प्रथिने, ऊर्जा, खनिजे व कॅल्शियम संतुलित खाद्यातून मिळतात का ते पाहा.",
			"खाद्य किंवा पाणी अचानक कमी झाल्यास आजार, गळती, दाटी, उष्णता किंवा खाद्याचा दर्जा लगेच तपासा."
		] }
	],
	5: [
		{ h: "3. मुक्त संचार जागेत लावण्यायोग्य 7 औषधी व पौष्टिक झाडे-झुडपे (शेवगा, तुती, हादगा, कडुलिंब):" },
		{ customTable: {
			headers: [
				"झाड / झुडूप",
				"कोंबड्यांसाठी उपयोग",
				"लागवड व वापराची सोपी पद्धत"
			],
			rows: [
				[
					"शेवगा (Moringa)",
					"प्रथिने, कॅल्शियम व जीवनसत्त्वे; सावली आणि अंडी उत्पादनासाठी पोषक पाला.",
					"कुंपणाच्या कडेला 8 ते 10 फूट अंतरावर लावा. कोवळा पाला वाढीव खाद्याच्या 5 ते 10% मर्यादेत चिरून द्या."
				],
				[
					"तुती (Mulberry)",
					"पौष्टिक पाला, दाट सावली आणि उन्हाळ्यात थंडावा.",
					"जाळीपासून थोडे आत लावा. खुड कापणी करून नवी फांदी व पाला येण्यास प्रोत्साहन द्या."
				],
				[
					"हादगा (Agathi)",
					"प्रथिनायुक्त पाला; वेगाने वाढणारी सावली.",
					"हवा खेळती राहील अशा ठिकाणी लावा. कठीण सालीच्या वाढलेल्या फांद्या टाळून कोवळा पाला मर्यादित प्रमाणात द्या."
				],
				[
					"कडुलिंब (Neem)",
					"दाट सावली; कुंपणाभोवती नैसर्गिक कीटक-प्रतिबंधक वातावरण तयार करण्यास मदत.",
					"शेडपासून सुरक्षित अंतरावर लावा. पाने थेट भरपूर खाऊ घालण्याऐवजी सावलीसाठी वापरा."
				],
				[
					"बरसीम (Berseem)",
					"हिरवा चारा, मातीतील नत्र सुधारणा आणि rotational grazing साठी उपयुक्त.",
					"दोन भागांपैकी बंद भागात पेरणी करा; 6 ते 8 इंच वाढल्यावर मर्यादित वेळ चरण्यास सोडा."
				],
				[
					"मेथी घास",
					"जीवनसत्त्वे व खनिजे; कमी पाण्यात लवकर तयार होणारा हिरवा चारा.",
					"सलग कापणीसाठी दर 10 ते 15 दिवसांनी नवीन ओळ पेरा. रोपे उखडण्याऐवजी वरून कापा."
				],
				[
					"परस भागेतील कडूलिंब-तुळस मिश्रित कुंपणरेषा",
					"वाऱ्याचा वेग कमी करणे, सावली आणि नैसर्गिक सुगंधी वातावरण.",
					"तुळस लहान झुडूप म्हणून कुंपणाजवळ लावा; पक्ष्यांनी संपूर्ण झाड उखडू नये म्हणून प्रथम लहान जाळीने संरक्षण करा."
				]
			]
		} },
		{ h: "4. कोंबड्यांचे पंख कापणे (Wing Clipping) केव्हा आणि कसे करावे?" },
		{ ul: [
			"कधी करावे: 6 ते 8 आठवड्यांनंतर कोंबड्या कुंपण ओलांडून बाहेर पडत असल्यासच विचार करा. खूप लहान पिल्लांना किंवा निरोग्य, कुंपणात राहणाऱ्या कोंबड्यांना नियमित कापण्याची गरज नाही.",
			"कोणते पंख कापावेत: फक्त एका पंखावरील बाहेरची 8 ते 10 प्राथमिक उड्डाण पिसे (Primary Flight Feathers) कापावी. दोन्ही पंख कापल्यास कोंबडी उड्डाणाचा तोल सांभाळू शकते.",
			"कशी कापावी: स्वच्छ, धारदार कात्री घ्या. पंख पसरवून बाहेरची पिसे त्यांच्या लांबीच्या सुमारे निम्मीपेक्षा थोडी जास्त न कापता, त्वचा व रक्तवाहिन्यांपासून दूर ठेवून कापा.",
			"रक्तयुक्त नवीन पिसे टाळा: अद्याप वाढणाऱ्या पिसांना रक्तपुरवठा असतो. अशी पिसे कापल्यास रक्तस्त्राव होऊ शकतो; अनुभव नसल्यास प्रशिक्षित व्यक्तीची मदत घ्या.",
			"कापणीनंतर: कोंबडीला जमिनीवर सोडून हालचाल पाहा. रक्त आल्यास स्वच्छ दाब द्या आणि पशुवैद्यकाचा सल्ला घ्या. पिसे पुन्हा येतात, म्हणून पंखपालट (Moulting) नंतर पुन्हा तपासणी आवश्यक ठरते.",
			"सुरक्षित पर्याय: शक्य असल्यास कुंपणाची उंची वाढवणे, वरची जाळी लावणे आणि पळून जाण्याची कारणे दूर करणे हा पंख कापण्याहून चांगला दीर्घकालीन उपाय आहे."
		] },
		{ h: "5. मुक्त संचाराचा दैनंदिन व आठवड्याचा दिनक्रम:" },
		{ customTable: {
			headers: [
				"वेळ / वारंवारता",
				"करू नये असलेली किंवा करण्याची कामे",
				"नोंदीसाठी निरीक्षण"
			],
			rows: [
				[
					"सकाळी 7 ते 9",
					"रात्रीचे घरटे, पाणी व खाद्य तपासून निरोगी कोंबड्या मोकळ्या जागेत सोडा.",
					"आजारी कोंबडी, अंडी, खाद्य व पाणी"
				],
				[
					"दुपारी 12 ते 3",
					"उन्हाळ्यात सावली व थंड पाणी द्या; पावसाळ्यात ओले ठिकाण बंद करा.",
					"धापा, सुस्तपणा, पाण्याची उपलब्धता"
				],
				[
					"संध्याकाळी 4 ते 5",
					"सर्व कोंबड्या शेडमध्ये घ्या; दारे व जाळी बंद करा.",
					"एकूण संख्या आणि दुखापत"
				],
				[
					"दर आठवड्याला",
					"जाळीचे तुटलेले भाग, कुंपणाचे खड्डे आणि सावलीची झाडे तपासा.",
					"दुरुस्तीची नोंद"
				],
				[
					"दर 15 दिवसांनी",
					"चरण्याचे दोन क्षेत्रे बदला; बंद क्षेत्रात घास पेरणी व स्वच्छता करा.",
					"क्षेत्र A/B ची तारीख"
				]
			]
		} }
	],
	6: [
		{ h: "3. लसीकरण नोंद वहीचा नमुना तक्ता (तारीख, बॅच, लसीचे नाव, कंपनी, बॅच नंबर, पुढील तारीख):" },
		{ customTable: {
			headers: [
				"तारीख",
				"बॅच",
				"लसीचे नाव",
				"कंपनी",
				"बॅच नंबर",
				"पुढील तारीख"
			],
			rows: [
				[
					"05/07/2026",
					"A-01",
					"लासोटा F1",
					"नमुना नोंद",
					"L-______",
					"21 वा दिवस"
				],
				[
					"12/07/2026",
					"A-01",
					"गंबोरो",
					"नमुना नोंद",
					"G-______",
					"28 वा दिवस"
				],
				[
					"19/07/2026",
					"A-01",
					"लासोटा बूस्टर",
					"नमुना नोंद",
					"LB-______",
					"3 महिन्यांनी"
				],
				[
					"____/____/____",
					"______",
					"______",
					"______",
					"______",
					"____/____/____"
				]
			]
		} },
		{ note: "वहीमध्ये पक्षीसंख्या, लस देणाऱ्याचे नाव, वापरलेले पाणी, लसीची मुदत संपण्याची तारीख आणि लसीनंतरची प्रतिक्रिया ही नोंदही ठेवा. वरील तारखा केवळ नमुना आहेत." },
		{ h: "4. लस दिल्यानंतर पक्ष्यांमध्ये दिसणारी सामान्य लक्षणे व तातडीची काळजी:" },
		{ customTable: {
			headers: [
				"दिसणारी लक्षणे",
				"कधी दिसू शकतात",
				"तातडीची काळजी व कधी पशुवैद्यकाला दाखवावे"
			],
			rows: [
				[
					"थोडी सुस्तपणा, पंख बिथडलेले",
					"लसीनंतर काही तास ते 24 तास",
					"शेड शांत, कोरडे व योग्य तापमानात ठेवा; स्वच्छ पाणी व पशुवैद्यकाच्या सल्ल्याने जीवनसत्त्वे द्या. 24 तासांपेक्षा जास्त कायम राहिल्यास तपासणी करा."
				],
				[
					"खाद्य व पाणी कमी घेणे",
					"पहिल्या 12 ते 24 तासांत",
					"भांडी सर्वांपर्यंत पोहोचतात का पाहा; मरतूक, धापा किंवा अनेक पक्ष्यांत तीव्र सुस्तपणा असल्यास लगेच पशुवैद्यकाला संपर्क करा."
				],
				[
					"इंजेक्शनच्या जागी थोडी सूज",
					"1 ते 3 दिवस",
					"जागा स्वच्छ ठेवा आणि ठिणगी न चोळता निरीक्षण करा. वाढती सूज, अंगावर फोड किंवा पक्षी चालू शकत नसल्यास उपचार घ्या."
				],
				[
					"डोळ्यात पाणी येणे किंवा हलकी शिंक",
					"थेंब लसीनंतर अल्पावधी",
					"थंड व धूळ टाळा. घरघर आवाज, तोंडाने श्वास किंवा लक्षणे वाढल्यास तातडीचे पशुवैद्यकीय मार्गदर्शन घ्या."
				],
				[
					"मोठ्या प्रमाणात मरतूक किंवा तीव्र प्रतिक्रिया",
					"कोणत्याही वेळी",
					"हे सामान्य लक्षण नाही. लसीची बाटली, बॅच नंबर व नोंदी जपून त्वरित पशुवैद्यकाला संपर्क करा; आजारी पक्षी वेगळे करा."
				]
			]
		} },
		{ h: "5. लसीकरणाच्या दिवशी तयारीची चेकलिस्ट:" },
		{ ul: [
			"लसीचे नाव, पक्ष्यांचे वय, मुदत संपण्याची तारीख व साठवण तापमान 2°C ते 8°C आहे का ते तपासा.",
			"आधीच्या रात्रीपासून पक्ष्यांच्या आरोग्याचे निरीक्षण करा; आजारी बॅचवर लसीकरणाबाबत पशुवैद्यकाचा सल्ला घ्या.",
			"पुरेसे स्वच्छ ड्रिंकर्स, क्लोरिनमुक्त पाणी, बर्फाचा बॉक्स व रिकाम्या बाटल्यांसाठी सुरक्षित संकलन पेटी तयार ठेवा.",
			"लस मिसळल्यानंतर ती थेट सूर्यप्रकाशात ठेवू नका आणि निर्मात्याच्या सूचनेनुसार ठरलेल्या वेळेत वापर संपवा.",
			"काम पूर्ण झाल्यावर हात, भांडी व शेडच्या प्रवेशजागेची स्वच्छता करून नोंदवही लगेच भरा."
		] }
	],
	7: [
		{ h: "3. विष्ठेच्या रंगावरून आजार ओळखण्याचा त्वरित संदर्भ तक्ता:" },
		{ customTable: {
			headers: [
				"विष्ठेचा रंग / स्वरूप",
				"शक्य कारणे",
				"तातडीचा उपाय"
			],
			rows: [
				[
					"पांढरी पातळ विष्ठा",
					"काही वेळा युरेट्सचे सामान्य पांढरे भाग; सतत पातळ विष्ठा असल्यास श्वसनविकार, किडनी त्रास किंवा मानमोडीसारख्या रोगांची शक्यता.",
					"पाणी, खाद्य व इतर लक्षणे पाहा. सुस्तपणा, घरघर आवाज किंवा अनेक पक्ष्यांत पातळ विष्ठा असल्यास नमुना तपासणीसाठी पशुवैद्यकाला दाखवा."
				],
				[
					"हिरवी विष्ठा",
					"भूक न लागणे, यकृत/पित्ताशय विकार, मानमोडी किंवा इतर संसर्गाची शक्यता.",
					"पक्षी वेगळा करा, खाद्य-पाणी नोंद करा आणि त्वरित पशुवैद्यकीय तपासणी करा. रंगावरून स्वतः औषध सुरू करू नका."
				],
				[
					"लाल किंवा रक्तमिश्रित विष्ठा",
					"कॉक्सिडिओसिस, आतड्यांची जखम किंवा तीव्र जंत संसर्ग.",
					"ओले तूस काढा, आजारी पक्षी वेगळे करा आणि लगेच पशुवैद्यकीय निदान व उपचार घ्या. मरतूक झाल्यास मृतदेह तपासणी उपयुक्त ठरते."
				],
				[
					"पिवळी विष्ठा",
					"पचनाचा त्रास, यकृत विकार, सॅल्मोनेलासारख्या संसर्गाची किंवा काही खाद्य बदलांची शक्यता.",
					"खाद्यात अचानक बदल झाला का तपासा; सुस्तपणा, फुगलेले पोट किंवा मरतूक असल्यास लगेच तपासणी करा."
				],
				[
					"काळी / डिंक विष्ठा",
					"काही फळे किंवा खाद्यामुळेही होऊ शकते; पण दुर्गंधी, रक्त किंवा सुस्तपणा असल्यास आतड्यांचा त्रास शक्य.",
					"खाद्याचा इतिहास लक्षात घ्या; लक्षणे 24 तासांत कमी न झाल्यास किंवा रक्त दिसल्यास पशुवैद्यकाचा सल्ला घ्या."
				]
			]
		} },
		{ note: "विष्ठेच्या रंगावरून अंतिम निदान होत नाही. पक्ष्यांचे वय, लसीकरण, खाद्य, मरतूक आणि इतर लक्षणे एकत्र पाहूनच पशुवैद्यक निदान करतात." },
		{ h: "4. पशुवैद्यकीय प्राथमिक उपचार पेटीत (First-Aid Box) ठेवायची 10 आवश्यक औषधे व साहित्य:" },
		{ customTable: {
			headers: [
				"क्र.",
				"औषध / साहित्य",
				"वापर व काळजी"
			],
			rows: [
				[
					"1",
					"इलेक्ट्रोलाईट पावडर",
					"प्रवास, उष्णता किंवा तणावात पाण्यातून; लेबलप्रमाणेच प्रमाण वापरा."
				],
				[
					"2",
					"मल्टीव्हिटॅमिन / B-Complex",
					"लसीकरण किंवा तणावानंतर पशुवैद्यकाच्या सल्ल्याने."
				],
				[
					"3",
					"प्रोबायोटिक",
					"खाद्य बदल किंवा पचन खचल्यास पचन सुधारण्यासाठी; मुदत संपण्याची तारीख पाहा."
				],
				[
					"4",
					"पोविडोन-आयोडीन",
					"बाहेरील छोट्या जखमेच्या आसपास दिलेल्या सूचनांनुसार; डोळे व आतली अवयवे टाळा."
				],
				[
					"5",
					"क्लोरेहेक्सिडीन घोळ",
					"स्वच्छतेच्या मर्यादित वापरासाठी; पिण्याच्या पाण्यात मिसळू नका."
				],
				[
					"6",
					"कॉक्सिडिओसिसवरील शिफरसी औषध",
					"रक्ती विष्ठेत निदानानंतर पशुवैद्यकाच्या सल्ल्यानेच; प्रमाण व withdrawal period पाळा."
				],
				[
					"7",
					"जंतनाशक औषध",
					"दर 2 ते 3 महिन्यांनी नव्हे, तर तपासणी व पशुवैद्यकीय सल्ल्यानुसार."
				],
				[
					"8",
					"कॅल्शियम + व्हिटॅमिन D3",
					"पातळ अंडी कवचाच्या त्रासात; जास्त प्रमाण टाळा."
				],
				[
					"9",
					"स्टायप्टिक पावडर / रक्त थांबवणारे साहित्य",
					"नख किंवा पंख कापताना छोट्या रक्तस्त्रावासाठी; जास्त रक्तस्त्रावात पशुवैद्यकाला जा."
				],
				[
					"10",
					"निर्जंतुकीकरणासाठी विहित घोळ",
					"शेड व भांडींसाठी; पक्ष्यांवर थेट फवारणी करण्यापूर्वी लेबल वाचा."
				]
			]
		} },
		{ ul: ["पेटीत सापडणारे इतर साहित्य: डिजिटल थर्मामीटर, ड्रॉपर/सिरिंज, रुई, गॉज, कात्री, हातमोजे, टॉर्च, मास्क, मापन चमचे आणि जवळच्या पशुवैद्यकाचा संपर्क क्रमांक.", "सर्व औषधे मूळ पाकिटात, सुक्या व काळोखाच्या जागी ठेवा. मुदत संपलेली औषधे वापरू नका आणि मांस/अंडी विक्रीपूर्वी औषधाची प्रतीक्षा-अवधी (Withdrawal Period) नोंदवहीत लिहा."] }
	],
	8: [
		{ h: "4. महिनानिहाय (जानेवारी ते डिसेंबर) वार्षिक फार्म व्यवस्थापन कॅलेंडर तक्ता:" },
		{ customTable: {
			headers: [
				"महिना",
				"महाराष्ट्रातील हवामान व मुख्य कामे",
				"आरोग्य, खाद्य व विक्री नियोजन"
			],
			rows: [
				[
					"जानेवारी",
					"रात्रीचे पडदे, कोमट पाणी आणि ब्रूडरचे तापमान तपासा; सकाळी हवा खेळती ठेवा.",
					"ऊर्जादायक खाद्य, नवीन बॅचची लसीकरण नोंद; उन्हाळ्यापूर्वी ग्राहक यादी तयार करा."
				],
				[
					"फेब्रुवारी",
					"दिवसा पडदे उघडा; दगडी-दाटलीची झाडे व सावलीचे नियोजन सुरू करा.",
					"खाद्य साठा वाढवण्यापूर्वी कोरडी जागा व दुकानातील दर तपासा."
				],
				[
					"मार्च",
					"छतावर पांढरा अस्तर, जाळीची दुरुस्ती व अतिरिक्त ड्रिंकर्स तयार करा.",
					"इलेक्ट्रोलाईट व व्हिटॅमिन साठा; उन्हाळ्यात मरतूक कमी करण्याचे नियोजन."
				],
				[
					"एप्रिल",
					"दुपारी थंड पाणी, फवारणी/छतावर गवत; खाद्य सकाळी लवकर व संध्याकाळी द्या.",
					"अंडी उत्पादन व पाणी वापर दररोज नोंदवा; दुपारी पक्षी हलवू नका."
				],
				[
					"मे",
					"सर्वात जास्त उष्णतेत सावली, हवा खेळती व पाण्याची टाकी झाकून ठेवा.",
					"लिंबू-मीठ/इलेक्ट्रोलाईट पशुवैद्यकीय सल्ल्याने; उष्माघाताची निदर्शने पाहा."
				],
				[
					"जून",
					"पावसापूर्वी गटारे, छताचे गळतीचे भाग व ओल्या भिंती दुरुस्त करा.",
					"कोरडा भुसा व टॉक्सिन बाइंडरचा साठा; खाद्य पळ्यांवर ठेवा."
				],
				[
					"जुलै",
					"पावसाचे पाणी शेडजवळ साचू न द्या; ओले तूस लगेच बदला.",
					"कॉक्सिडिओसिस व बुरशीचे निरीक्षण; पाण्याची भांडी दररोज धुवा."
				],
				[
					"ऑगस्ट",
					"तूस रोज उलथापालथ करा; कुंपणातील पाणी साचलेली जागा बंद करा.",
					"अंड्यांची स्वच्छता व विक्री पॅकिंग कोरडे ठेवा; जंत तपासणीचा सल्ला घ्या."
				],
				[
					"सप्टेंबर",
					"पावसाळ्यानंतर शेडची दुरुस्ती व मुक्त संचार क्षेत्रात घास पेरणी करा.",
					"बॅच नोंदी, उत्पन्न-खर्च ताळेबंद व पुढील बॅचच्या पिल्लांची ऑर्डर तपासा."
				],
				[
					"ऑक्टोबर",
					"उष्ण दुपार व थंड रात्रीसाठी पडद्यांची तयारी; दिवसाच्या प्रकाशाची नोंद घ्या.",
					"सणासुदीच्या मागणीसाठी सबस्क्रिप्शन व अग्रिम ऑर्डर घ्या."
				],
				[
					"नोव्हेंबर",
					"वारा रोखणारे पडदे लावा पण वरची हवा खेळती जागा मोकळी ठेवा.",
					"कोमट पाणी व प्रकाशाचे 14 ते 16 तास नियोजन; ब्रूडर दुरुस्ती करा."
				],
				[
					"डिसेंबर",
					"रात्री थंडीविरुद्ध संरक्षण, सकाळी उन्हात पडदे उघडणे व कोरडे तूस.",
					"वार्षिक नफा-तोटा, मरतूक, लसीकरण व ग्राहक नोंदींचा आढावा; पुढील वर्षाचे ध्येय ठरवा."
				]
			]
		} },
		{ h: "5. ऋतु बदलताना दररोज तपासण्याच्या पाच गोष्टी:" },
		{ ul: [
			"सकाळी व दुपारी शेडचे प्रत्यक्ष तापमान नोंदवा; केवळ बाहेरच्या हवामानावर अवलंबून राहू नका.",
			"पाण्याचा वापर घटल्यास किंवा अचानक वाढल्यास आजार, गळती किंवा उष्णतेची तपासणी करा.",
			"तूसचा ओलावा, दुर्गंधी व अमोनियाचा त्रास रोज नाकाने व पायांखाली जाणवून तपासा.",
			"खाद्याच्या पोत्यांवर पेरणीची तारीख लिहा; जुना साठा आधी वापरा आणि कोणताही बुरशीला चिकटलेला भाग देऊ नका.",
			"प्रत्येक महिन्याच्या शेवटी प्रति पक्षी खाद्य, मरतूक, अंडी टक्केवारी व नफा यांची तुलना मागील महिन्याशी करा."
		] }
	],
	9: [
		{ h: "3. कोंबड्या अंडी देणे अचानक का थांबवतात? (8 मुख्य कारणे व उपाय):" },
		{ customTable: {
			headers: [
				"मुख्य कारण",
				"ओळख",
				"उपाय"
			],
			rows: [
				[
					"प्रकाश कमी पडणे",
					"दिवस लहान होणे, शेडमध्ये सतत अंधार.",
					"नैसर्गिक + कृत्रिम असे एकूण 14 ते 16 तास स्थिर प्रकाश द्या; रोजची वेळ अचानक बदलू नका."
				],
				[
					"खाद्यात प्रथिने व ऊर्जेची कमतरता",
					"वजन घट, पिसे बिथडलेली, खाद्य लवकर संपणे.",
					"वयानुसार संतुलित लेअर खाद्य द्या; खाद्याचे वजन व प्रति पक्षी वापर तपासा."
				],
				[
					"कॅल्शियम व D3 ची कमतरता",
					"पातळ कवच, तुटक अंडी, नंतर उत्पादन घट.",
					"शिंपल्यांचा चुरा व योग्य लेअर खाद्य द्या; सूर्यप्रकाश व पशुवैद्यकीय सल्ल्याने D3 पूरवठा."
				],
				[
					"पाण्याची उपलब्धता कमी",
					"रिकामे ड्रिंकर्स, गरम पाणी, गळती.",
					"24 तास स्वच्छ थंड पाणी व पुरेसे ड्रिंकर्स ठेवा; उन्हाळ्यात दिवसातून अनेकदा तपासा."
				],
				[
					"तणाव किंवा अचानक बदल",
					"नवीन पक्षी, कुत्र्यांचा त्रास, शेड बदल, मोठा आवाज.",
					"शांत वातावरण ठेवा; नवीन पक्षी 14 दिवस वेगळे ठेवा आणि बदल हळूहळू करा."
				],
				[
					"आजार, जंत किंवा उवा-गोचीड",
					"सुस्तपणा, विष्ठा बदल, वजन घट, अंगावर चटके.",
					"आजारी पक्षी वेगळा करून पशुवैद्यकीय तपासणी करा; स्वच्छता व नियोजित जंत/परजीवी नियंत्रण करा."
				],
				[
					"खुडूकपणा किंवा पंखपालट",
					"घरट्यात सतत बसणे किंवा पिसे गळणे.",
					"खुडूक कोंबडीचे वेगळे व्यवस्थापन करा; पंखपालटीत पौष्टिक खाद्य, कमी तणाव व विश्रांती द्या."
				],
				[
					"वय जास्त होणे",
					"दीर्घकालीन उत्पादनानंतर आच्छादन टक्केवारी हळूहळू घटणे.",
					"वय व उत्पादन नोंदींवरून आर्थिक निर्णय घ्या; निरोग्य व उत्पादक कोंबड्यांचे पुनर्भरण नियोजन करा."
				]
			]
		} },
		{ h: "4. वयानुसार अंडी उत्पादनाचा आलेख (20 ते 72 आठवडे टक्केवारी तक्ता):" },
		{ customTable: {
			headers: [
				"वय (आठवडे)",
				"अंदाजे दिवसाचे अंडी आच्छादन",
				"100 कोंबड्यांसाठी अंदाजे अंडी / आठवडा"
			],
			rows: [
				[
					"20",
					"5%",
					"35"
				],
				[
					"22",
					"20%",
					"140"
				],
				[
					"24",
					"45%",
					"315"
				],
				[
					"26",
					"65%",
					"455"
				],
				[
					"28",
					"80%",
					"560"
				],
				[
					"30 ते 36",
					"85 ते 90% (शिखर)",
					"595 ते 630"
				],
				[
					"38 ते 44",
					"80 ते 85%",
					"560 ते 595"
				],
				[
					"45 ते 52",
					"70 ते 80%",
					"490 ते 560"
				],
				[
					"53 ते 60",
					"60 ते 70%",
					"420 ते 490"
				],
				[
					"61 ते 68",
					"50 ते 60%",
					"350 ते 420"
				],
				[
					"69 ते 72",
					"40 ते 50%",
					"280 ते 350"
				]
			]
		} },
		{ note: "हा आदर्श नमुना आलेख आहे. जात, प्रकाश, आरोग्य, खाद्य, तापमान, खुडूकपणा व मरतूकनुसार प्रत्यक्ष उत्पादन बदलते. आठवड्याचे अंदाजे अंडी = जिवंत मादी × आच्छादन % × 7." },
		{ h: "5. अंडी उत्पादन सुधारण्यासाठी दर आठवड्याचे विश्लेषण:" },
		{ ul: [
			"आच्छादन % = त्या दिवसची अंडी ÷ जिवंत मादी × 100. ही नोंद रोज ठेवा आणि आठवड्याची सरासरी काढा.",
			"एका आठवड्यात उत्पादन 10% पेक्षा जास्त घटल्यास प्रकाश, पाणी, खाद्य, वजन, आजार व तणाव या क्रमाने तपासा.",
			"फुटकी व पातळ कवचाची अंडी वेगळी नोंदवा; फक्त एकूण अंडी मोजल्यास दर्जाची गळती दिसत नाही.",
			"दर आठवड्याला 10 ते 15 कोंबड्यांचे वजन करून सरासरी काढा; वजन वाढत नसल्यास उत्पादन वाढवण्याचे कृती आराखडा बदला."
		] }
	],
	10: [
		{ h: "3. 5 घरगुती हर्बल टॉनिक कृती (100 पक्ष्यांसाठी अंदाजे प्रमाण):" },
		{ customTable: {
			headers: [
				"टॉनिक",
				"साहित्य व अचूक माप",
				"कृती व देण्याची पद्धत"
			],
			rows: [
				[
					"लिव्हर टॉनिक",
					"आले 50 ग्रॅम + गूळ 200 ग्रॅम + पाणी 5 लिटर",
					"आले वाटून 5 लिटर पाण्यात उकळवा, घोळ 2 लिटर राहिल्यावर गाळा. थंड झाल्यावर गूळ विरघळवा. 20 लिटर पिण्याच्या पाण्यात मिसळून सकाळी द्या; त्या दिवशी वापर संपवा."
				],
				[
					"कॅल्शियम टॉनिक",
					"स्वच्छ उकळलेल्या शिंपल्यांचा बारीक चुरा 500 ग्रॅम + लिंबू रस 100 मिली",
					"शिंपले उकळवून, वाळवून, बारीक करा. लिंबू रसात 12 तास भिजवा; 10 किलो खाद्यात समान मिसळा. हा घरगुती पूरक आहे; संतुलित लेअर खाद्याचा पर्याय नाही."
				],
				[
					"जंतनाशक काढा",
					"कडुलिंबाची कोवळी पाने 100 ग्रॅम + पपईच्या कोरड्या बिया 50 ग्रॅम + पाणी 3 लिटर",
					"पाने वाटा, बिया बारीक करा, 3 लिटर पाण्यात मिसळून 12 तास भिजवा व गाळा. 10 किलो खाद्यात घोळ शिंपडा; महिन्यातून एकदाच. गाभण कोंबड्यांसाठी पशुवैद्यकाचा सल्ला घ्या."
				],
				[
					"उष्माघात प्रतिबंधक काढा",
					"कोरफडीचा गर 200 मिली + गूळ 200 ग्रॅम + मीठ 20 ग्रॅम + पाणी 20 लिटर",
					"कोरफड स्वच्छ धुऊन गर काढा. गूळ व मीठ पाण्यात विरघळवून कोरफड मिसळा. उष्ण दिवसात सकाळी ताजा द्या; उरलेला घोळ दुसऱ्या दिवशी वापरू नका."
				],
				[
					"अंडी वाढवणारा काढा",
					"शेवगा पाला 500 ग्रॅम + हळद 50 ग्रॅम + लसूण 50 ग्रॅम + पाणी 4 लिटर",
					"सर्व साहित्य वाटून 4 लिटर पाण्यात उकळवा, 2 लिटर राहिल्यावर गाळून थंड करा. 10 किलो खाद्यात मिसळून आठवड्यातून 2 दिवस द्या. प्रकाश, पाणी व लेअर खाद्यही योग्य ठेवा."
				]
			]
		} },
		{ note: "हे घरगुती पूरक उपाय आहेत, पशुवैद्यकीय निदान व औषधांचा पर्याय नाहीत. कोणतीही नवीन कृती आधी 10 पक्ष्यांवर एक दिवस देऊन सहनशीलता पाहा; त्रास दिसल्यास थांबवा." },
		{ h: "4. हर्बल उपचार देताना सुरक्षितता व नोंदीचे नियम:" },
		{ ul: [
			"वापरलेली वनस्पती योग्य ओळखा; किटकनाशक फवारलेली, बुरशी लागलेली किंवा रस्त्याच्या कडेची दूषित पाने वापरू नका.",
			"प्रत्येक कृतीची तारीख, साहित्याचे वजन, बॅच, दिलेले प्रमाण व परिणाम नोंदवहीत लिहा.",
			"एकाच वेळी अनेक काढे मिसळू नका. आजारी पक्ष्यांना केवळ हर्बल उपायांवर ठेवू नका; मरतूक किंवा तीव्र लक्षणांत तातडीने पशुवैद्यकाला संपर्क करा.",
			"काढ्याची भांडी वाटण्यापूर्वी व नंतर स्वच्छ धुवा. पाण्यात दिलेला घोळ ताजा वापरा आणि उरलेला घोळ पुढील दिवसासाठी ठेवू नका.",
			"अँटिबायोटिक किंवा इतर औषधे चालू असल्यास हर्बल मिश्रण देण्यापूर्वी पशुवैद्यकाचा सल्ला घ्या."
		] }
	],
	11: [
		{ h: "3. WhatsApp वर ग्राहकांना पाठवण्यासाठी 3 तयार जाहिरात मेसेज नमुने:" },
		{ customTable: {
			headers: ["नमुना", "तयार संदेश"],
			rows: [
				["नवीन ग्राहक", "नमस्कार! GavRan Farm कडून मुक्त संचार पद्धतीने संगोपित गावरान कोंबड्यांची ताजी अंडी उपलब्ध आहेत. 6 अंडी किंवा 12 अंड्यांचे बॉक्स, गावरान फार्मची माहिती व पॅकिंगची तारीख लेबलवर दिली जाते. आपल्याला किती अंडी हवेत आणि कोणत्या दिवशी घेणे सोयीचे आहे, कृपया कळवा. अधिक माहिती: gavranfarm.in"],
				["सबस्क्रिप्शन", "आता दर आठवड्याला ताजी गावरान अंडी घरपोच मिळवा! 12 किंवा 30 अंड्यांची मासिक योजना निवडा. पॅकिंगची तारीख, वाटपाचा दिवस आणि बदलाची सोय आगाऊ निश्चित केली जाते. सदस्यत्वासाठी आपले नाव, क्षेत्र आणि आठवड्यातील अंड्यांची संख्या पाठवा: gavranfarm.in"],
				["पुनः ऑर्डर", "नमस्कार, गेल्या आठवड्यातील GavRan Farm ची अंडी आवडलीत का? या आठवड्याची ताजी बॅच तयार आहे. आपली ऑर्डर निश्चित करण्यासाठी '6 अंडी', '12 अंडी' किंवा '30 अंडी' असे उत्तर द्या. आपल्या अभिप्रायाने आम्हाला दर्जा सुधारण्यास मदत होते. धन्यवाद!"]
			]
		} },
		{ h: "4. अंड्यांच्या बॉक्सवर छापण्यासाठी आदर्श लेबल मजकूर (FSSAI व पोषणमूल्य माहिती):" },
		{ customTable: {
			headers: ["लेबलचा भाग", "छापायचा मजकूर / नोंद"],
			rows: [
				["ब्रँड व उत्पादन", "GavRan Farm | मुक्त संचार गावरान अंडी | नग संख्या: 6 / 12 / 30"],
				["उत्पादक व संपर्क", "GavRan Farm, मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा, महाराष्ट्र | gavranfarm.in | support@gavranfarm.in"],
				["बॅच व तारखा", "पॅकिंग तारीख: ____/____/____ | बॅच क्रमांक: ______ | उत्तम वापर: स्थानिक नियम व साठवण परिस्थितीनुसार नमूद करा"],
				["FSSAI नोंदणी", "FSSAI नोंदणी/परवाना क्रमांक: ______________ (लागू असल्यास व वैध नोंदणी मिळाल्यानंतरच छापा)"],
				["पोषणमूल्य माहिती", "प्रति 100 ग्रॅम सामान्य अंदाज: ऊर्जा 143 kcal, प्रथिने 12.6 ग्रॅम, एकूण चरबी 9.5 ग्रॅम, सैच्युरेटेड चरबी 3.1 ग्रॅम, कार्बोहायड्रेट 0.7 ग्रॅम, साखर 0.4 ग्रॅम, सोडियम 142 मिलिग्रॅम. मूल्ये अंदाजे असून प्रयोगशाळा अहवालानुसार अंतिम करा."],
				["साठवण व वापर", "कोरड्या, स्वच्छ, थंड जागी ठेवा. फुटकी किंवा दुर्गंधीयुक्त अंडे वापरू नका. पूर्ण शिजवून सेवन करा."],
				["ग्राहक विश्वास", "मुक्त संचार पद्धतीने संगोपित | वजन/आकारात नैसर्गिक फरक शक्य | अधिक माहिती: gavranfarm.in"]
			]
		} },
		{ note: "FSSAI नोंदणी, निव्वळ वजन, उत्पादकाचा पत्ता, तारीख व लागू दावे हे प्रत्यक्ष नियम व प्रयोगशाळा अहवालानुसार अंतिम करा. वैध क्रमांकाशिवाय FSSAI लोगो किंवा क्रमांक वापरू नका." },
		{ h: "5. विक्री नोंद व ग्राहक सेवा:" },
		{ ul: [
			"प्रत्येक ऑर्डरची तारीख, ग्राहकाचे क्षेत्र, नग संख्या, दर, वाटप स्थिती आणि अभिप्राय नोंदवा.",
			"व्हिडिओ किंवा फोटो पाठवताना प्रत्यक्ष फार्मचे चित्र द्या; अतिरंजित आरोग्यदावे करू नका.",
			"तुटलेल्या अंड्याची तक्रार आल्यास फोटो घेऊन पुढील वाटपात समायोजन करण्याचे स्पष्ट नियम आगाऊ सांगा."
		] }
	],
	12: [
		{ h: "4. 250 कोंबड्यांचे 'अंडी + मांस' मिश्र मॉडेल (12 महिन्यांचा संपूर्ण उत्पन्न-खर्च ताळेबंद):" },
		{ customTable: {
			headers: [
				"तपशील",
				"गणित",
				"अंदाजे रक्कम (₹)"
			],
			rows: [
				[
					"पिल्ले खरेदी",
					"250 × ₹35",
					"8,750"
				],
				[
					"सुरुवातीचे वाढ खाद्य",
					"250 × सरासरी ₹160",
					"40,000"
				],
				[
					"अंडी उत्पादन काळातील खाद्य",
					"125 मादी × 110 ग्रॅम × 240 दिवस = 3,300 किलो × ₹32",
					"1,05,600"
				],
				[
					"लसीकरण व औषधे",
					"वार्षिक अंदाज",
					"12,500"
				],
				[
					"तूस, वीज व दुरुस्ती",
					"वार्षिक अंदाज",
					"7,500"
				],
				[
					"पॅकिंग व वाहतूक",
					"वार्षिक अंदाज",
					"9,000"
				],
				[
					"एकूण खर्च",
					"वरील सर्व खर्च",
					"1,83,350"
				],
				[
					"नर विक्री",
					"115 नर × 1.3 किलो × ₹300",
					"44,850"
				],
				[
					"अंडी विक्री",
					"125 मादी × 150 अंडी × ₹15",
					"2,81,250"
				],
				[
					"काढणी केलेल्या मादींची विक्री",
					"120 × 1.2 किलो × ₹220",
					"31,680"
				],
				[
					"खत विक्री",
					"वार्षिक अंदाज",
					"5,000"
				],
				[
					"एकूण उत्पन्न",
					"मांस + अंडी + काढणी + खत",
					"3,62,780"
				],
				[
					"अंदाजे निव्वळ नफा",
					"₹3,62,780 − ₹1,83,350",
					"1,79,430"
				]
			],
			boldLastRow: true
		} },
		{ note: "हा अंदाजाचा नमुना आहे: 250 पिल्लांत 125 मादी व 125 नर धरलेले असून 10 नरांना मरतूक/काढणी धरली आहे. अंडी उत्पादन, दर, खाद्य किंमत, मरतूक व काढणीचे प्रमाण बदलल्यास नफा बदलतो. शेड बांधणीचे भांडवली खर्च व कौटुंबिक मजुरी यात धरलेले नाहीत." },
		{ h: "5. खर्च कमी करण्याचे 7 सुवर्ण नियम:" },
		{ ul: [
			"खाद्याची गळती थांबवा: फिडर पक्ष्यांच्या पाठीच्या उंचीवर ठेवा, अर्धेपेक्षा जास्त भरू नका आणि रोज वजन करून नोंद ठेवा.",
			"हिरवा चारा नियोजित करा: अझोला, शेवगा व मेथी घास हे संतुलित खाद्याचा पर्याय नसून मर्यादित पूरक म्हणून वापरा.",
			"मरतूक कमी करा: योग्य ब्रूडिंग, वेळेत लसीकरण व आजारी पक्षी वेगळा करणे ही सर्वात मोठी बचत आहे.",
			"घरगुती पिल्ले निर्मिती: फलित अंडी व उबवणीचे यश नोंदवून दर्जेदार पिल्ले तयार करा; खराब उबवणीचा छुपा खर्चही धरा.",
			"थेट विक्री वाढवा: दलालांचा तोटा टाळून नियमित ग्राहक, सबस्क्रिप्शन व हॉटेल पुरवठा करा.",
			"सामूहिक खरेदी करा: जवळच्या शेतकऱ्यांसोबत खाद्य, लस व पॅकिंग साहित्य मोठ्या प्रमाणात घेऊन वाहतूक व दर कमी करा.",
			"रोजचा हिशोब करा: प्रति अंडे खर्च, प्रति किलो वजन खर्च, FCR व रोख शिलक पाहून नुकसानीचे काम लगेच थांबवा."
		] },
		{ h: "6. महिन्याच्या शेवटी तपासण्याचे आर्थिक सूत्र:" },
		{ ul: [
			"प्रति अंडे खर्च = त्या महिन्याचा एकूण चालू खर्च ÷ विक्रीयोग्य अंडी.",
			"FCR = वाढीसाठी वापरलेले एकूण खाद्य (किलो) ÷ वाढलेले एकूण जिवंत वजन (किलो).",
			"निव्वळ नफा = एकूण विक्री उत्पन्न − पिल्ले, खाद्य, औषधे, वीज, मजुरी, वाहतूक व दुरुस्तीचा एकूण खर्च."
		] }
	],
	13: [
		{ h: "3. इनक्युबेटरमधील अंडी खराब होण्याची (Dead-in-Shell) 8 तांत्रिक कारणे व दुरुस्ती:" },
		{ customTable: {
			headers: [
				"तांत्रिक कारण",
				"कसे ओळखावे",
				"दुरुस्ती"
			],
			rows: [
				[
					"तापमान सतत जास्त किंवा कमी",
					"पिल्ले लवकर/उशिरा निघणे, अपूर्ण वाढ.",
					"अचूक थर्मामीटरने मशीनच्या वेगवेगळ्या भागात तापमान तपासा; सेटर काळात 37.5°C जवळ स्थिर ठेवा."
				],
				[
					"आर्द्रता योग्य नसणे",
					"कवचातील हवेचा भाग खूप मोठा/लहान; पिल्ले कोरडी किंवा चिकट.",
					"पहिले 18 दिवस 55 ते 60%, शेवटचे 3 दिवस 65 ते 70% आर्द्रता ठेवा; अंड्याचे वजन घट नोंदवा."
				],
				[
					"अंडी न फिरवणे",
					"गर्भ कवचाला चिकटलेला दिसणे.",
					"19 व्या दिवसापर्यंत दिवसातून किमान 3 वेळा समान प्रमाणात फिरवा; शेवटचे 3 दिवस फिरवणे थांबवा."
				],
				[
					"हवा खेळती नसणे",
					"शेवटच्या टप्प्यात गर्भ मरणे, मशीनमध्ये दमटपणा.",
					"व्हेंट्स स्वच्छ व उघडे ठेवा; अंडी अतिदाट ठेवू नका आणि वारंवार दार उघडू नका."
				],
				[
					"जुनी किंवा चुकीची साठवलेली अंडी",
					"उबवणी यश घटणे, सुरुवातीचा गर्भ नष्ट होणे.",
					"7 दिवसांपेक्षा जुनी नसलेली, 15°C ते 18°C मध्ये ठेवलेली अंडी निवडा; मशीनमध्ये घालण्यापूर्वी हळूहळू खोलीच्या तापमानात आणा."
				],
				[
					"फलित नसलेली किंवा दुर्बल अंडी",
					"7 व्या दिवशी नसलेले रक्तवाहिन्या/गर्भ; पातळ कवच.",
					"नर-मादी गुणोत्तर 1:8 ते 1:10 ठेवा; 7 व 14 व्या दिवशी candling करून निर्जंतुक पद्धतीने खराब अंडी काढा."
				],
				[
					"जंतुसंसर्ग व अशुद्धी",
					"फुटलेली, स्फोट झालेली अंडी किंवा दुर्गंधी.",
					"मशीन प्रत्येक बॅचनंतर धुऊन निर्जंतुक करा; हात स्वच्छ करा; फुटकी किंवा खूप घाण अंडी घालू नका."
				],
				[
					"वीज खंडित होणे किंवा दार वारंवार उघडणे",
					"तापमानात मोठी उतार-चढाव, उबवणी विलंब.",
					"इन्व्हर्टर/जनरेटरची सोय करा; तापमान नोंद अलार्म ठेवा आणि lockdown काळात दार उघडणे टाळा."
				]
			]
		} },
		{ h: "4. खुडूक कोंबडीसाठी आदर्श घरटे (Nest) तयार करण्याची पद्धत:" },
		{ ul: [
			"आकार: एका गावरान कोंबडीसाठी सुमारे 14 इंच लांब × 14 इंच रुंद × 14 इंच उंच घरटे घ्या; कोंबडी आरामात बसू व वळू शकली पाहिजे.",
			"जागा: शेडच्या शांत, अंधाऱ्या, कोरड्या व प्राण्यांपासून सुरक्षित कोपऱ्यात घरटे ठेवा. पावसाचे पाणी किंवा थेट सूर्यप्रकाश पडू नये.",
			"आधार: लाकडी पेटी किंवा मजबूत टोपली वापरा; अंडी गडगडून बाहेर पडू नयेत म्हणून पुढील बाजूला 4 ते 5 इंच कडा ठेवा.",
			"अंथरुण: 3 ते 4 इंच कोरडे, स्वच्छ मऊ गवत किंवा तूस अंथरा. ओले, बुरशी लागलेले किंवा किटकनाशकाचा वास असलेले साहित्य वापरू नका.",
			"अंडी ठेवणे: एका वेळी 12 ते 15 समान आकाराची ताजी फलित अंडी ठेवा. कोंबडी बसल्यानंतर तिला कमीत कमी वेळा हटवा.",
			"पाणी व खाद्य: घरट्याजवळ पण अंड्यांवर उडणार नाहीत अशा अंतरावर ठेवा. रोज कोंबडी खाते-पिते व थोडा व्यायाम करते का पाहा.",
			"स्वच्छता: फुटलेले अंडे लगेच काढून घरटे स्वच्छ करा; 7 व 14 व्या दिवशी कोंबडी उठल्यावर candling करा.",
			"पिल्ले निघाल्यावर: 21 व्या दिवसाजवळ घरट्याभोवती लहान सुरक्षित जाळी लावा; पिल्ले उंचावरून पडू नयेत व इतर कोंबड्या मारू नयेत याची काळजी घ्या."
		] }
	],
	14: [
		{ h: "3. राष्ट्रीय पशुधन अभियान (NLM - 50% अनुदान) अर्ज प्रक्रिया — टप्प्याटप्प्याने:" },
		{ ul: [
			"पहिला टप्पा — पात्रता तपासा: NLM च्या त्या वर्षीच्या अधिकृत मार्गदर्शक तत्त्वांमध्ये ग्रामीण कुक्कुटपालन घटक, पात्र अर्जदार, कमाल प्रकल्प खर्च व 50% भांडवली अनुदानाची अट तपासा. प्रत्येक घटक व राज्यातील प्रक्रिया वेगळी असू शकते.",
			"दुसरा टप्पा — स्थानिक चर्चा: जिल्हा पशुसंवर्धन अधिकारी किंवा राज्य नोडल यंत्रणेकडून सध्याचे घटक, उपलब्ध जागा, प्रशिक्षण व अर्जाची मुदत समजावून घ्या.",
			"तिसरा टप्पा — प्रकल्प अहवाल: पक्षीसंख्या, शेड, अंडी/मांस उत्पादन, खर्च, कर्जाचा हिस्सा, स्व-योगदान, उत्पन्न व कर्ज परतफेड यांचे वास्तववादी गणित तयार करा.",
			"चौथा टप्पा — कागदपत्रे जोडा: आधार, पॅन, बँक तपशील, 7/12 व 8-अ किंवा भाडेकरारनामा, प्रशिक्षण प्रमाणपत्र, कोटेशन व आवश्यक NOC जोडा.",
			"पाचवा टप्पा — ऑनलाइन अर्ज: NLM च्या अधिकृत पोर्टलवर नोंदणी करून माहिती भरा, कागदपत्रे अपलोड करा आणि अर्ज क्रमांक जपा. केवळ अधिकृत पोर्टलच वापरा.",
			"सहावा टप्पा — तपासणी व मंजुरी: राज्य/जिल्हा समितीची तपासणी, आवश्यक असल्यास बँकेची कर्ज मंजुरी व अधिकृत मंजुरी पत्र मिळाल्यानंतरच खर्च सुरू करा.",
			"सातवा टप्पा — अमलबजावणी व अनुदान: मंजूर कोटेशन व अटींनुसार काम पूर्ण करा, बिले-बँक व्यवहार जपा, तपासणीसाठी फार्म तयार ठेवा. अनुदान थेट मिळण्याची किंवा आगाऊ मिळण्याची शाश्वती समजू नका."
		] },
		{ note: "NLM च्या अटी वेळोवेळी बदलू शकतात. 50% अनुदान म्हणजे सर्व अर्जदारांना आपोआप अनुदान मिळते असे नाही; पात्रता, घटक, मर्यादा, मंजुरी व उपलब्ध निधी अधिकृत मार्गदर्शक तत्त्वांनुसारच निश्चित होतात." },
		{ h: "4. बँक प्रोजेक्ट रिपोर्ट कसा तयार करावा:" },
		{ customTable: {
			headers: [
				"अहवालातील भाग",
				"काय लिहावे",
				"पुरावा / कागदपत्र"
			],
			rows: [
				[
					"अर्जदार व अनुभव",
					"नाव, पत्ता, शिक्षण, प्रशिक्षण, कुक्कुटपालनाचा अनुभव.",
					"ओळखपत्र, प्रशिक्षण प्रमाणपत्र"
				],
				[
					"प्रकल्पाचे स्वरूप",
					"जात, पक्षीसंख्या, अंडी/मांस उद्दिष्ट, बॅचचा कालावधी.",
					"तांत्रिक आराखडा"
				],
				[
					"जागा व शेड",
					"जमीन, पूर्व-पश्चिम शेड, मुक्त संचार, पाणी व वीज.",
					"7/12, 8-अ/भाडेपट्टा, नकाशा"
				],
				[
					"भांडवली खर्च",
					"शेड, जाळी, उपकरणे, इनक्युबेटर इत्यादींचा तपशील.",
					"दोन-तीन दुकानांचे कोटेशन"
				],
				[
					"चालू खर्च",
					"पिल्ले, खाद्य, लस, औषधे, मजुरी, वीज, वाहतूक.",
					"बाजारदराचे अंदाज"
				],
				[
					"उत्पन्न व नफा",
					"मरतूक धरून अंडी/वजन उत्पादन, विक्री दर, नफा व खराब परिस्थितीचे गणित.",
					"12 महिन्यांचा अंदाजपत्रक ताळेबंद"
				],
				[
					"कर्ज व परतफेड",
					"एकूण खर्च, स्व-योगदान, कर्ज, व्याज, EMI व परतफेडीचा स्रोत.",
					"बँक तपशील, रोख प्रवाह"
				],
				[
					"जोखीम व जैवसुरक्षा",
					"लसीकरण, विमा, मरतूक नियंत्रण, पाणी व कचरा व्यवस्थापन.",
					"लसीकरण व सुरक्षा आराखडा"
				]
			]
		} },
		{ h: "5. GavRan Farm Smart App द्वारे दैनंदिन नफा-तोटा कसा तपासावा:" },
		{ ul: [
			"पहिली पायरी: नवीन बॅच तयार करताना सुरुवातीची तारीख, पिल्ले संख्या, प्रति पिल्लू किंमत व जात नोंदवा.",
			"दररोज: मरतूक, खाद्य किलो व रक्कम, अंडी संख्या, विक्री रक्कम व इतर खर्च त्याच दिवशी भरा.",
			"लसीकरण: पुढील लसीची तारीख व आठवडे नोंदवा; झालेले लसीकरण 'पूर्ण' करताना खर्चही जोडा.",
			"अंडी उत्पादन: जिवंत मादींची संख्या योग्य ठेवा, म्हणजे दैनिक आच्छादन % अचूक येईल.",
			"FCR: वाढीच्या बॅचमध्ये साप्ताहिक सरासरी वजन व एकूण खाद्य भरा; वाढलेले वजन व खाद्य यांच्या नोंदींवरून FCR तपासा.",
			"नफा-तोटा: अहवालात एकूण उत्पन्न वजा एकूण खर्च पाहा. शेडसारखे भांडवली खर्च व रोजचे चालू खर्च वेगळे दिसतात का ते निश्चित करा.",
			"साप्ताहिक आढावा: मरतूक %, प्रति पक्षी खाद्य, अंडी आच्छादन, प्रति अंडे खर्च व रोख शिलक मागील आठवड्याशी तुलना करा.",
			"सुरक्षितता: महिन्याच्या शेवटी नोंदींची बॅकअप कॉपी ठेवा आणि अहवालातील आकडे वहीतील मूळ नोंदींशी जुळवा."
		] }
	]
};
var FAQ_TITLE = "शेतकऱ्यांचे नेहमी विचारले जाणारे 20 व्यावहारिक प्रश्न व अचूक उत्तरे (FAQ)";
var FAQS = [
	["1. गावरान कुक्कुटपालन सुरू करण्यासाठी परवाना आवश्यक आहे का?", "छोट्या घरगुती बॅचसाठी नियम वेगळे असू शकतात; व्यावसायिक फार्मसाठी स्थानिक ग्रामपंचायत/नगरपालिका, पशुसंवर्धन विभाग, प्रदूषण नियंत्रण व इतर लागू नियम तपासा. अंडी पॅकिंग व विक्रीसाठी FSSAI नोंदणीची गरज आहे का ते उत्पादन व विक्री स्वरूपानुसार अधिकृत यंत्रणेकडून निश्चित करा."],
	["2. किती पिल्लांपासून सुरुवात करावी?", "प्रशिक्षण घेऊन 100 ते 200 पिल्लांपासून सुरुवात करा. पहिल्या बॅचचा मरतूक, खाद्य, विक्री व रोख प्रवाह समजल्यावरच 500 किंवा अधिक पक्ष्यांकडे जा."],
	["3. शेडमधील दुर्गंधी कशी कमी करावी?", "पाण्याची गळती थांबवा, ओले तूस लगेच काढा, 3 ते 4 इंच कोरडा भुसा ठेवा, दररोज उलथापालथ करा आणि हवा खेळती ठेवा. दाटी योग्य ठेवा; केवळ सुगंधी पदार्थाने वास झाकण्याऐवजी ओलावा व अमोनियाचे मूळ कारण दूर करा."],
	["4. कोंबड्या एकमेकांचे पंख का उपटतात (Cannibalism)?", "दाटी, खाद्य-पाण्याची कमतरता, प्रथिनांची कमतरता, जास्त प्रकाश/उष्णता, उवा-गोचीड किंवा रक्त दिसणे ही कारणे असू शकतात. दुखापत झालेली कोंबडी वेगळी करा, जागा व भांडी वाढवा, संतुलित खाद्य द्या आणि तीव्र प्रकरणात पशुवैद्यकाचा सल्ला घ्या."],
	["5. हिवाळ्यात पिल्लांचे ब्रूडिंग कसे करावे?", "पिल्ले येण्याच्या 24 तास आधी ब्रूडर चालू करा; पहिल्या आठवड्यात 32°C ते 35°C ठेवा. वारा थेट लागू न देता वरची हवा खेळती ठेवा, कोरडे तूस व कोमट पाणी द्या आणि पिल्ले एका जागी दाटतात का ते पाहून तापमान बदला."],
	["6. किती वेळात गावरान कोंबडी विक्रीसाठी तयार होते?", "जात, खाद्य व व्यवस्थापनानुसार साधारण 4.5 ते 5.5 महिन्यांत 1 ते 1.5 किलो वजन होऊ शकते. ठरलेल्या वजनावर व ताज्या वजन नोंदीवर विक्रीचा निर्णय घ्या."],
	["7. अंडी उत्पादन कधी सुरू होते?", "अस्सल गावरान कोंबडी साधारण 5 ते 5.5 महिन्यांत अंडी देण्यास सुरुवात करते. सुधारित देशी जातींत लवकर सुरुवात होऊ शकते. 14 ते 16 तास प्रकाश, संतुलित लेअर खाद्य व पुरेसे पाणी ठेवा."],
	["8. अंडी कशी साठवावीत?", "अंडी पाण्याने धुू नका; कोरड्या कापडाने पुसा, टोकदार बाजू खाली ठेवा आणि स्वच्छ कोरड्या जागी साठवा. उबवणीसाठी 7 दिवसांपेक्षा जुनी नसलेली अंडी 15°C ते 18°C मध्ये ठेवणे चांगले."],
	["9. अझोला किती खाऊ घालावा?", "अझोला हा पूरक चारा आहे, संपूर्ण खाद्य नाही. स्वच्छ धुऊन छोट्या प्रमाणात सुरुवात करा आणि एकूण खाद्याच्या लहान टक्केवारीत मिसळा. पक्ष्यांचे वजन, विष्ठा व अंडी उत्पादन पाहून प्रमाण ठरवा."],
	["10. लसीकरणाच्या दिवशी पाणी का बंद ठेवावे?", "पाण्यातून लस देताना निर्मात्याच्या सूचनेनुसार लस मिसळलेले पाणी पक्षी ठरलेल्या वेळेत पितील म्हणून थोडा तृषा-व्यवस्थापन केले जाते. उष्णता, वय व पशुवैद्यकीय सल्ला लक्षात घ्या; लहान पिल्लांना जास्त वेळ पाणी नाकारू नका."],
	["11. मानमोडीची लक्षणे दिसल्यास काय करावे?", "आजारी पक्षी वेगळे करा, बाहेरील पक्षी व माणसांची ये-जा थांबवा आणि लगेच पशुवैद्यकाला संपर्क करा. लस हा प्रतिबंधात्मक उपाय आहे; संसर्ग झाल्यावर स्वतः औषधे देण्याऐवजी निदान व निर्जंतुकीकरणावर भर द्या."],
	["12. कॉक्सिडिओसिस कसा टाळावा?", "तूस कोरडे ठेवा, ड्रिंकर्सभोवती ओलावा टाळा, दाटी कमी करा, भांडी स्वच्छ धुवा आणि वयानुसार लसीकरण/औषध नियोजन पशुवैद्यकीय सल्ल्याने करा. रक्ती विष्ठा दिसल्यास विलंब न करता उपचार घ्या."],
	["13. कडकनाथची खरी ओळख कशी करावी?", "फक्त काळे पिसे पुरेसे नाहीत; मांस, त्वचा, हाडे व अंगांचा काळा रंग, जातीचा इतिहास व विश्वासार्ह हॅचरीचा दाखला तपासा. खरेदीपूर्वी पालक पक्षी पाहा आणि लेखी बॅच माहिती घ्या."],
	["14. अंडी फुटणे कसे कमी करावे?", "पुरेसी अंधारी घरटी, मऊ अंथरुण, कॅल्शियम पूरवठा, दिवसातून 3 वेळा अंडी गोळा करणे व पक्ष्यांतील तणाव कमी करणे उपयुक्त आहे. अंडी खाणाऱ्या कोंबडीची वर्तन लवकर ओळखा."],
	["15. इनक्युबेटरमध्ये उबवणी यश किती मिळते?", "दर्जेदार फलित अंडी व योग्य व्यवस्थापनात चांगले यश मिळू शकते, पण ठरलेली टक्केवारी अंडी, मशीन व काळानुसार बदलते. प्रत्येक बॅचमध्ये ठेवलेली अंडी, निघालेली पिल्ले व निरोगी पिल्ले यांची नोंद ठेवून उबवणी % मोजा."],
	["16. खुडूक कोंबडीचा खुडूकपणा कसा मोडावा?", "अंडी उत्पादनासाठी ठेवलेली कोंबडी अंधारी घरट्यात सतत बसत असल्यास तिला 3 ते 4 दिवस स्वच्छ, हवाशीर, सुरक्षित वेगळ्या जागेत पाणी-खाद्यासह ठेवण्याची पद्धत वापरली जाते. पिल्ले उबवण्याची इच्छा असल्यास तिला त्रास न देता वेगळे नियोजन करा."],
	["17. गावरान अंड्यांचा विक्री दर कसा ठरवावा?", "प्रति अंडे उत्पादन खर्च, पॅकिंग, वाहतूक, तुटकी/नुकसान, स्थानिक बाजारदर व योग्य नफा एकत्र धरून दर ठरवा. दर सतत न बदलता ग्राहकांना नग संख्या व सेवा स्पष्ट सांगा."],
	["18. 100 कोंबड्यांना किती शेड व मुक्त संचार जागा लागते?", "शेडमध्ये सुमारे 200 चौ. फूट आणि मुक्त संचारासाठी किमान 400 ते 500 चौ. फूट जागा ठेवणे चांगले. वाढीव उत्पादन, हवामान व जातीनुसार जागा वाढवा; दाटी कमी ठेवा."],
	["19. अनुदान मिळण्यासाठी आधी शेड बांधावा का?", "नाही. योजनेच्या अधिकृत अटी व मंजुरी प्रक्रिया न पाहता आधी खर्च करू नका. प्रकल्प अहवाल, अर्ज, तपासणी व मंजुरीच्या सूचना मिळाल्यानंतरच मंजूर कामे करा; अनुदानाची शाश्वती धरून कर्ज घेऊ नका."],
	["20. दररोज नोंदी ठेवल्याचा खरा फायदा काय?", "मरतूक, खाद्य गळती, घटलेले अंडी उत्पादन व वाढता खर्च लवकर दिसतो. प्रति पक्षी खर्च, FCR, प्रति अंडे खर्च व रोख शिलक समजल्यामुळे अंदाजाने नव्हे तर आकड्यांवरून विक्री व पुढील बॅचचा निर्णय घेता येतो."]
];
//#endregion
//#region src/content/ebook.ts
var BRAND = {
	site: "gavranfarm.in",
	name: "GavRan Farm",
	title: "गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत",
	subtitle: "(15 धड्यांची संपूर्ण व्यावहारिक मार्गदर्शिका)",
	author: "GavRan Farm Team",
	authorEn: "GavRan Farm Team",
	address: "मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा, महाराष्ट्र",
	whatsapp: "+91 9185266472",
	waNumber: "919185266472",
	price: 99,
	upiId: ""
};
var BREEDS = [
	["अस्सल स्थानिक गावरान (Pure Desi)", "महाराष्ट्रातील वातावरणाशी पूर्णपणे जुळवून घेणारी जात. चवीला सर्वोत्तम, उत्तम रोगप्रतिकारक शक्ती आणि मुक्त संचारासाठी आदर्श."],
	["सोनाली (Sonali)", "दिसायला हुबेहूब अस्सल गावरानसारखी, सोनेरी रंगाची व अत्यंत चपळ जात. कमी खाद्यात झपाट्याने वाढते, अंडी आणि मांस या दोन्ही उद्देशांसाठी व्यावसायिक शेतकऱ्यांची पहिली पसंती."],
	["सातपुडा (Satpuda)", "नंदुरबार/सातपुडा भागातील प्रसिद्ध गावरान जात. दिसायला आकर्षक, वजन चांगले वाढते आणि वर्षाला सुमारे 160 ते 180 अंडी देते."],
	["कावेरी (Kaveri)", "कमी खर्चात व घरगुती खाद्यावर झपाट्याने वाढणारी जात. अंडी आणि मांस या दोन्ही उद्देशांसाठी (Dual Purpose) उत्तम."],
	["वनराजा (Vanaraja)", "मुक्त संचारासाठी विकसित केलेली सुधारित देशी जात. दिसायला हुबेहूब गावरानसारखी असून प्रतिकूल परिस्थितीतही टिकून राहते."],
	["ग्रामप्रिया (Gramapriya)", "प्रामुख्याने अंडी उत्पादनासाठी उत्तम जात. कमी वयात अंडी देण्यास सुरुवात करते आणि वर्षाला 180 ते 200 पर्यंत अंडी देते."],
	["गिरिराज (Giriraja)", "आकाराने मोठी व वजनदार जात. मांस उत्पादनासाठी शेतकऱ्यांची पहिली पसंती."],
	["कडकनाथ (Kadaknath)", "काळ्या रंगाचे मांस, हाडे व रक्त असलेली औषधी गुणधर्मयुक्त जात. याच्या मांस आणि अंड्यांना बाजारात सर्वात जास्त (प्रीमियम) दर मिळतो."],
	["असील (Aseel)", "अत्यंत काटक, झुंजार आणि मजबूत बांध्याची अस्सल देशी जात. या जातीची रोगप्रतिकारक शक्ती सर्वाधिक असते."],
	["सुवर्णधारा व स्वरनाथ (Suvarnadhara / Swarnadhara)", "ग्रामीण भागातील परसबागेतील आणि मुक्त संचार पद्धतीतील अंडी उत्पादनासाठी अतिशय उपयुक्त जाती."]
];
var VACCINES = [
	[
		"1 ला दिवस",
		"मॅरेक्स (Marek's)",
		"मानेत इंजेक्शन (हॅचरीमध्येच दिले जाते)"
	],
	[
		"5 ते 7 वा दिवस",
		"लासोटा (Lasota - F1)",
		"डोळ्यात किंवा नाकात 1 थेंब"
	],
	[
		"12 ते 14 वा दिवस",
		"गंबोरो (IBD / Gumboro)",
		"डोळ्यात 1 थेंब किंवा पिण्याच्या पाण्यातून"
	],
	[
		"21 वा दिवस",
		"लासोटा बूस्टर (Lasota Booster)",
		"पिण्याच्या पाण्यातून"
	],
	[
		"28 वा दिवस",
		"गंबोरो बूस्टर (IBD Booster)",
		"पिण्याच्या पाण्यातून"
	],
	[
		"6 ते 8 वा आठवडा",
		"फाऊल पॉक्स (देवी रोग - Fowl Pox)",
		"पंखाच्या पडद्यात टोचणे"
	],
	[
		"8 ते 10 वा आठवडा",
		"आर2बी (R2B - मानमोडी)",
		"त्वचेखाली इंजेक्शन (अत्यंत महत्त्वाचे)"
	]
];
var ROI = [
	[
		"1. पिल्लांची खरेदी (100 पिल्ले × ₹35)",
		"₹ 3,500",
		false
	],
	[
		"2. खाद्य खर्च (मुक्त संचार + अझोला वापरून प्रति पक्षी सरासरी ₹160)",
		"₹ 16,000",
		false
	],
	[
		"3. लसीकरण, औषधे, वीज व तूस खर्च",
		"₹ 2,000",
		false
	],
	[
		"एकूण उत्पादन खर्च (Total Expense)",
		"₹ 21,500",
		true
	],
	[
		"विक्री उत्पन्न (95 कोंबड्या जिवंत धरून — सरासरी 1.3 किलो वजन × ₹300/किलो दराने)",
		"₹ 37,050",
		true
	],
	[
		"निव्वळ नफा (Net Profit - एका बॅचमधून)",
		"₹ 15,550",
		true
	]
];
var CHAPTERS = [
	{
		title: "गावरान कुक्कुटपालन व्यवसाय परिचय व संधी",
		blocks: [{ p: "महाराष्ट्रात अस्सल गावरान कोंबड्या आणि गावरान अंड्यांना वर्षभर मोठी मागणी असते. बॉयलर कोंबड्यांच्या तुलनेत गावरान कोंबडीचे मांस चविष्ट, पौष्टिक आणि आरोग्यासाठी उत्तम असल्याने शहरी व ग्रामीण भागात याला दुप्पट दर मिळतो." }, { ul: ["व्यवसायाचे फायदे: कमी भांडवलात सुरुवात शक्य, रोगप्रतिकारक शक्ती जास्त असल्याने मरतूक कमी, घरगुती व नैसर्गिक खाद्यावर वाढ होते आणि वर्षाकाठी एक कोंबडी साधारण 150 ते 180 अंडी देते.", "महत्त्वाची टीप: सुरुवात करताना मोठ्या प्रमाणावर न करता 100 ते 200 पिल्लांपासून अनुभवासाठी सुरुवात करावी."] }]
	},
	{
		title: "अस्सल गावरान व सुधारित देशी जातींची निवड",
		blocks: [
			{ p: "यशस्वी कुक्कुटपालनाचा पाया म्हणजे शुद्ध आणि दर्जेदार जातीची निवड. बाजारात गावरानच्या नावाखाली अनेकदा क्रॉस (संकरित) पिल्ले विकली जातात, जी नंतर अंडी देत नाहीत किंवा अपेक्षित वजन पकडत नाहीत. हवामान आणि उद्दिष्टानुसार खालील जातींची निवड करावी:" },
			{ table: "breeds" },
			{ ul: ["ओळख कशी पटवावी: अस्सल गावरान कोंबडी चपळ असते, तिचे पाय लांब व मजबूत असतात, पंख शरीराशी घट्ट असतात आणि तिची रोगप्रतिकारक शक्ती उत्तम असते. नेहमी खात्रीशीर हॅचरी किंवा विश्वासार्ह फार्ममधूनच पिल्ले घ्यावीत."] }
		]
	},
	{
		title: "कमी खर्चात शेड बांधणी व दिशा नियोजन",
		blocks: [{ p: "गावरान कोंबड्यांसाठी महागड्या सिमेंटच्या शेडची गरज नसते. उपलब्ध लाकूड, बांबू, लोखंडी जाळी आणि पत्र्याचा वापर करून कमी खर्चात मजबूत शेड उभारता येते." }, { ul: [
			"शेडची दिशा: शेड नेहमी पूर्व-पश्चिम दिशेने बांधावे, जेणेकरून उन्हाचे थेट किरण आत येणार नाहीत आणि हवा खेळती राहील.",
			"जागेचे प्रमाण: एका पूर्ण वाढ झालेल्या गावरान कोंबडीला शेडमध्ये किमान 1.5 ते 2 चौरस फूट जागा लागते. शेडच्या भोवती मुक्त संचारासाठी जाळीचे कुंपण (Run Area) असणे गरजेचे आहे.",
			"जमीन (Litter): जमिनीवर 3 ते 4 इंच जाडीचा लाकडी भुसा (Sawdust) किंवा भाताचे तूस पसरावे, जेणेकरून ओलावा राहणार नाही."
		] }]
	},
	{
		title: "पिल्ले आणण्यापूर्वीची तयारी व ब्रूडिंग व्यवस्थापन",
		blocks: [{ p: "पिल्लांचे पहिले 21 दिवस (ब्रूडिंग काळ) अत्यंत महत्त्वाचे असतात. या काळात योग्य उष्णता मिळाल्यास पुढील मरतूक पूर्णपणे थांबते." }, { ul: ["पिल्ले येण्यापूर्वी: शेड स्वच्छ धुऊन चुना मारावा व जंतुनाशक फवारणी करावी. पिल्ले येण्याच्या 24 तास आधी ब्रूडर (बल्ब किंवा शेगडी) चालू करून तापमान 32°C ते 35°C पर्यंत ठेवावे.", "पहिल्या दिवसाचे पाणी: पिल्ले आल्याबरोबर त्यांना साधे पाणी न देता गूळ व हळद मिश्रित पाणी (1 लिटर पाण्यात 10 ग्रॅम गूळ + चिमूटभर हळद) किंवा इलेक्ट्रोलाईट पाणी द्यावे. यामुळे प्रवासाचा थकवा दूर होतो."] }]
	},
	{
		title: "वयानुसार संतुलित खाद्य व पाण्याचे नियोजन",
		blocks: [{ p: "कुक्कुटपालनातील 65% ते 70% खर्च खाद्यावर होतो. त्यामुळे खाद्याचे योग्य नियोजन केल्यास नफा दुप्पट होऊ शकतो." }, { ul: [
			"0 ते 4 आठवडे: 'प्री-स्टार्टर' किंवा 'स्टार्टर' मॅश/क्रंबल खाद्य द्यावे (यामध्ये 20-22% प्रोटीन असते).",
			"5 ते 16 आठवडे: 'ग्रोअर' खाद्य द्यावे. यासोबत खर्च कमी करण्यासाठी अझोला (Azolla), शेवग्याचा पाला, मेथी घास, उकडलेले धान्य आणि किचन वेस्ट यांचा वापर सुरू करावा.",
			"17 आठवड्यांनंतर (अंडी उत्पादनासाठी): 'लेअर' खाद्य आणि कॅल्शियमसाठी शिंपल्यांचा चुरा (Shell Grit) द्यावा.",
			"पाणी: कोंबड्यांना 24 तास स्वच्छ, ताजे आणि निर्जंतुक पाणी उपलब्ध असावे."
		] }]
	},
	{
		title: "मुक्त संचार पद्धत (Free-Range Farming)",
		blocks: [{ p: "गावरान कोंबडी बंदिस्त ठेवल्यास तिला तणाव येतो आणि खाद्याचा खर्च वाढतो. मुक्त संचार पद्धत हा गावरान पालनाचा आत्मा आहे." }, { ul: ["फायदे: कोंबड्या शेतात फिरून किडे, अळ्या, हिरवे गवत आणि खडे खातात, ज्यामुळे खाद्याचा खर्च 30% ते 40% वाचतो.", "नियोजन: सकाळी 9 ते संध्याकाळी 5 वाजेपर्यंत कोंबड्यांना कुंपणाच्या मोकळ्या जागेत सोडावे. सावलीसाठी शेतात शेवगा, तुती किंवा फळझाडे लावावीत आणि शिकारी प्राण्यांपासून (कुत्रे, मुंगूस, घार) बचावासाठी 6 फूट उंच जाळी लावावी."] }]
	},
	{
		title: "संपूर्ण लसीकरण वेळापत्रक (Vaccination Schedule)",
		blocks: [
			{ p: "गावरान कोंबड्यांमध्ये 'मानमोडी' (Ranikhet) हा सर्वात घातक आजार आहे. वेळेत लसीकरण केल्यास संपूर्ण बॅच सुरक्षित राहते." },
			{ table: "vaccine" },
			{ note: "टीप: लसीकरण नेहमी सकाळी थंड वेळी करावे आणि लस थंड (Ice Box मध्ये) ठेवावी." }
		]
	},
	{
		title: "प्रमुख आजार, लक्षणे व प्रतिबंधात्मक उपाय (Biosecurity)",
		blocks: [{ p: "कुक्कुटपालनात आजार आल्यावर उपचार करण्यापेक्षा तो येऊच नये यासाठी काळजी घेणे (जैवसुरक्षा) सर्वात महत्त्वाचे असते." }, { ul: [
			"मानमोडी (Ranikhet Disease): कोंबडी मान वाकडी करते, हिरवी-पांढरी पातळ विष्ठा करते, श्वास घेण्यास त्रास होतो. उपाय: वेळेवर Lasota व R2B लस देणे हाच यावर एकमेव खात्रीशीर उपाय आहे.",
			"गंबोरो (IBD): पिल्ले सुस्त होऊन पंख खाली टाकतात आणि रोगप्रतिकारक शक्ती कमी होते. उपाय: स्वच्छता आणि वेळेत लसीकरण.",
			"रक्ती हगवण (Coccidiosis): विष्ठेतून रक्त पडते, शेडमधील तूस ओले राहिल्यास हा आजार होतो. उपाय: शेडमधील लिटर (भुसा) नेहमी कोरडे ठेवावे.",
			"जैवसुरक्षा नियम: शेडच्या दाराशी चुन्याची पावडर किंवा जंतुनाशक पाण्याचा ट्रे ठेवावा, बाहेरच्या व्यक्तींना विनाकारण शेडमध्ये प्रवेश देऊ नये आणि आजारी पक्षी दिसताच त्याला वेगळे करावे."
		] }]
	},
	{
		title: "ऋतुमानानुसार व्यवस्थापन (उन्हाळा, पावसाळा, हिवाळा)",
		blocks: [{ p: "बदलत्या हवामानानुसार व्यवस्थापनात थोडे बदल केल्यास कोंबड्यांची वाढ व अंडी उत्पादन टिकून राहते." }, { ul: [
			"उन्हाळा: तापमान वाढल्यास कोंबड्यांना उष्माघात (Heat Stroke) होऊ शकतो. शेडच्या पत्र्यावर गवत/तरटाचे पोते टाकून त्यावर पाणी शिंपडावे. दुपारच्या वेळी पाण्यात ग्लुकोज किंवा लिंबू-मीठ द्यावे आणि खाद्य सकाळी लवकर किंवा संध्याकाळी द्यावे.",
			"पावसाळा: शेडमध्ये पावसाचे पाणी किंवा ओलावा येणार नाही याची काळजी घ्यावी. ओले तूस लगेच बदलून कोरडा भुसा टाकावा आणि पाण्यात जंतुनाशक औषध वापरावे.",
			"हिवाळा: थंडीपासून बचावासाठी शेडच्या जाळ्यांना रात्रीच्या वेळी प्लॅस्टिकचे पडदे किंवा पोती लावावीत. कोंबड्यांना कोमट पाणी द्यावे आणि खाद्यात ऊर्जेसाठी मक्याचे प्रमाण थोडे वाढवावे."
		] }]
	},
	{
		title: "अंडी उत्पादन वाढवण्याचे शास्त्रशुद्ध तंत्र",
		blocks: [{ p: "अस्सल गावरान कोंबडी वयाच्या 5 ते 5.5 महिन्यांत अंडी द्यायला सुरुवात करते. योग्य व्यवस्थापनामुळे वर्षाला एका कोंबडीपासून 160 ते 180 अंडी मिळवता येतात." }, { ul: [
			"प्रकाशाचे नियोजन (Lighting): अंडी देणाऱ्या कोंबड्यांना दिवसातून किमान 14 ते 16 तास प्रकाश मिळणे गरजेचे असते. दिवसाचा 12 तासांचा नैसर्गिक सूर्यप्रकाश आणि संध्याकाळी 6 ते 9 या वेळेत शेडमध्ये बल्ब लावून कृत्रिम प्रकाश द्यावा.",
			"कॅल्शियम व खनिजे: अंड्याचे कवच मजबूत राहण्यासाठी खाद्यात शिंपल्यांचा चुरा (Shell Grit) किंवा कॅल्शियम टॉनिक नियमित द्यावे.",
			"खुराडे / घरटी (Nesting Boxes): शेडच्या एका कोपऱ्यात अंधाऱ्या जागी लाकडी पेट्या किंवा टोपल्यांमध्ये मऊ गवत घालून ठेवावे, जेणेकरून कोंबड्या तिथेच सुरक्षित अंडी देतील व अंडी फुटणार नाहीत."
		] }]
	},
	{
		title: "नैसर्गिक व हर्बल औषधोपचार",
		blocks: [{ p: "केमिकल व अँटिबायोटिक्सचा वापर टाळून घरगुती औषधी वनस्पतींचा वापर केल्यास कोंबड्यांची रोगप्रतिकारक शक्ती नैसर्गिकरीत्या वाढते आणि मांस/अंडी 100% केमिकल-मुक्त राहतात." }, { ul: [
			"हळद आणि लसूण: महिन्यातून 3-4 दिवस पाण्यात किंवा खाद्यात ठेचलेला लसूण व हळद दिल्यास पोटाचे विकार आणि जंत होत नाहीत.",
			"कोरफड (Aloe Vera): कोरफडीचा गर पाण्यात मिसळून दिल्यास पचनक्रिया सुधारते आणि उन्हाळ्यात थंडावा मिळतो.",
			"शेवग्याचा पाला (Moringa): शेवग्याच्या पानांमध्ये भरपूर प्रोटीन आणि जीवनसत्त्वे असतात, ज्यामुळे खाद्याचा खर्च वाचतो आणि पक्षी निरोगी राहतात.",
			"कडुलिंब व तुळस: सर्दी, खोकला आणि श्वसनाच्या त्रासावर तुळशीची पाने व कडुलिंबाचा रस अत्यंत गुणकारी ठरतो."
		] }]
	},
	{
		title: "ब्रँडिंग, मार्केटिंग व थेट ग्राहक जोडणी",
		blocks: [{ p: "उत्पादन घेण्याइतकेच महत्त्वाचे ते योग्य दरात विकणे असते. दलालांना कमी दरात माल विकण्यापेक्षा थेट ग्राहकांपर्यंत पोहोचल्यास नफा दुप्पट होतो." }, { ul: [
			"थेट विक्री (Direct-to-Consumer): तुमच्या गावातील, जवळच्या शहरातील (उदा. सातारा, कराड, पुणे, मुंबई) सोसायट्या, हॉटेल्स, चिकन शॉप्स आणि आरोग्याबद्दल जागरूक असणाऱ्या ग्राहकांचे WhatsApp ग्रुप तयार करा.",
			"पॅकेजिंग व ब्रँडिंग: गावरान अंडी सुटी विकण्यापेक्षा 6 किंवा 12 अंड्यांच्या आकर्षक बॉक्समध्ये (तुमच्या GavRan Farm च्या लेबलसह) पॅक करून विकल्यास प्रति अंडे ₹15 ते ₹20 पर्यंत दर सहज मिळतो.",
			"सोशल मीडियाचा वापर: तुमच्या फार्मवरील मोकळ्या रानात चरणाऱ्या कोंबड्यांचे छोटे व्हिडिओ (Reels) Instagram आणि WhatsApp स्टेटसवर टाका. ग्राहकांना शुद्धतेचा विश्वास पटला की ते स्वतःहून ऑर्डर देतात."
		] }]
	},
	{
		title: "100 ते 500 कोंबड्यांचे अचूक आर्थिक गणित (ROI & Budget)",
		blocks: [
			{ p: "नवीन शेतकऱ्यांसाठी 100 गावरान पिल्लांच्या एका बॅचचे (साधारण 4.5 ते 5 महिन्यांचे) अंदाजे आर्थिक गणित खालीलप्रमाणे आहे:" },
			{ table: "roi" },
			{ note: "टीप: जर तुम्ही या कोंबड्या अंडी उत्पादनासाठी ठेवल्या, तर पुढील 1 वर्षात 50 मादी कोंबड्यांपासून सुमारे 7,500 ते 8,000 अंडी मिळतात, ज्यातून ₹1,00,000 पेक्षा जास्त अतिरिक्त उत्पन्न मिळू शकते. 500 कोंबड्यांच्या बॅचसाठी हेच प्रमाण 5 पटीने वाढते!" }
		]
	},
	{
		title: "अंडी उबवणी व पिल्ले निर्मिती तंत्र (Hatching & Broody Hen Management)",
		blocks: [{ p: "व्यवसाय वाढल्यानंतर दरवेळी बाहेरून ₹35 ते ₹45 दराने पिल्ले विकत घेणे खर्चिक ठरते. आपल्याच फार्मवरील अंड्यांपासून पिल्ले तयार केल्यास उत्पादनाचा खर्च निम्म्याहून कमी होतो." }, { ul: [
			"नैसर्गिक पद्धत (खुडूक कोंबडीद्वारे): अस्सल गावरान कोंबडी एका वेळी 12 ते 15 अंडी उत्तम प्रकारे उबवते. अंडी उबवणीस ठेवताना ती ताजी (7 दिवसांपेक्षा जुनी नसावीत), स्वच्छ आणि मध्यम आकाराची निवडावीत. उबवणीचा काळ 21 दिवसांचा असतो.",
			"कृत्रिम पद्धत (Incubator Machine): मोठ्या प्रमाणावर पिल्ले हवी असल्यास 50 ते 200 अंड्यांचे छोटे इन्क्युबेटर मशीन वापरता येते. यामध्ये तापमान 37.5°C (99.5°F) आणि आर्द्रता (Humidity) 55% ते 65% ठेवणे गरजेचे असते.",
			"अंड्यांची तपासणी (Candling): अंडी उबवणीस ठेवल्यानंतर 7 व्या आणि 14 व्या दिवशी मोबाईल टॉर्चच्या प्रकाशात अंडी तपासून फलित नसलेली (खराब) अंडी बाजूला काढावीत."
		] }]
	},
	{
		title: "शासकीय योजना, कर्ज, परवाने व स्मार्ट रेकॉर्ड कीपिंग",
		blocks: [{ p: "कुक्कुटपालन व्यवसाय कायदेशीर आणि सुसूत्रपणे चालवण्यासाठी आवश्यक कागदपत्रे आणि दैनंदिन नोंदी ठेवणे अत्यंत गरजेचे आहे." }, { ul: [
			"आवश्यक परवाने: व्यावसायिक स्तरावर (500+ पक्षी) फार्म सुरू करताना स्थानिक ग्रामपंचायतीचा ना-हरकत दाखला (NOC) आणि पशुसंवर्धन विभागाची नोंदणी करून घ्यावी.",
			"शासकीय अनुदान व कर्ज: राष्ट्रीय पशुधन अभियान (NLM), प्रधानमंत्री मुद्रा योजना (Mudra Loan) आणि जिल्हा पशुसंवर्धन विभागाच्या योजनांद्वारे शेड व पक्षी खरेदीसाठी अनुदान आणि कमी व्याजदरात बँक कर्ज उपलब्ध होते.",
			"दैनंदिन हिशोब व तंत्रज्ञानाची साथ: कोणत्या बॅचला किती खाद्य लागले, लसीकरण कधी केले आणि नफा किती झाला याचा रोजचा हिशोब वहीत किंवा GavRan Farm Smart App सारख्या डिजिटल अॅपवर ठेवल्यास व्यवसायातील गळती थांबून नफा निश्चित वाढतो."
		] }]
	}
];
for (const [k, extra] of Object.entries(ADDITIONS)) {
	const ch = CHAPTERS[Number(k)];
	if (!ch) continue;
	if (Number(k) === 1) ch.blocks.splice(ch.blocks.length - 1, 0, ...extra);
	else ch.blocks.push(...extra);
}
for (const [k, extra] of Object.entries(EXPANSIONS)) CHAPTERS[Number(k)]?.blocks.push(...extra);
//#endregion
//#region src/hooks/use-ebook-unlock.ts
var EBOOK_LICENSE_STORAGE_KEY = "gavranfarm_ebook_license";
var GAVRAN_UNLOCKED_KEY = "gavran_ebook_unlocked";
var CUSTOMER_NAME_STORAGE_KEY = "gavran_customer_name";
var CUSTOMER_MOBILE_STORAGE_KEY = "gavran_customer_mobile";
var PENDING_ACTIVATION_KEY = "pendingActivation";
var PENDING_ACTIVATION_PLAN_KEY = "pendingActivationPlan";
var MANUAL_UNLOCK_PROMPT_KEY = "manualUnlockPrompt";
var APP_PRO_STORAGE_KEY = "gavranfarm:pro:v1";
var LEGACY_UNLOCK_STORAGE_KEY = "gavranfarm_ebook_unlocked";
var LICENSE_EVENT = "gavranfarm:license-updated";
function normalizeMobile(raw) {
	return raw.replace(/[\s-]/g, "").trim();
}
function isValidMobile(raw) {
	return /^\d{10}$/.test(normalizeMobile(raw));
}
function isValidEmail(raw) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}
function computeYearlyProCode(mobile) {
	const normalized = normalizeMobile(mobile);
	return `PRO${Number.parseInt(normalized.slice(-4), 10) * 3}`;
}
function isMonthlyProCode(raw) {
	return /^GF\d+$/i.test(raw.trim());
}
function isValidYearlyProCode(raw) {
	const match = /^PRO(\d{1,6})$/i.exec(raw.trim());
	if (!match) return false;
	const num = Number.parseInt(match[1] ?? "", 10);
	return Number.isFinite(num) && num >= 0 && num <= 29997 && num % 3 === 0;
}
function isValidRazorpayPaymentId(raw) {
	return /^pay_[A-Za-z0-9]{6,}$/.test(raw.trim());
}
function isValidPaymentId(raw) {
	const id = raw.trim();
	if (!/^[A-Za-z0-9_-]+$/.test(id)) return false;
	if (isValidRazorpayPaymentId(id)) return true;
	return id.length >= 8;
}
function isRazorpayReferrer(referrer = typeof document !== "undefined" ? document.referrer : "") {
	if (typeof referrer !== "string" || !referrer.trim()) return false;
	try {
		const host = new URL(referrer).hostname.toLowerCase();
		return host === "razorpay.com" || host.endsWith(".razorpay.com") || host === "rzp.io" || host.endsWith(".rzp.io");
	} catch {
		return /razorpay\.com|rzp\.io/i.test(referrer);
	}
}
function validateLicenseRecord(data) {
	if (!data || typeof data !== "object") return null;
	const record = data;
	const mobile = typeof record.mobile === "string" ? normalizeMobile(record.mobile) : "";
	const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
	if (record.planType === "yearly_pro") {
		const isUrlPro799 = typeof record.paymentId === "string" && record.paymentId.trim() === "PRO799";
		if (!isValidMobile(mobile) && !isValidEmail(email) && !isUrlPro799) return null;
		if (typeof record.paymentId !== "string" || !record.paymentId.trim()) return null;
		return {
			name: typeof record.name === "string" ? record.name.trim() : "",
			mobile: isValidMobile(mobile) ? mobile : "",
			email: isValidEmail(email) ? email : void 0,
			paymentId: record.paymentId.trim(),
			planType: "yearly_pro",
			unlockedAt: typeof record.unlockedAt === "string" ? record.unlockedAt : ""
		};
	}
	if (!(record.planType === "ebook" && typeof record.paymentId === "string" && record.paymentId.trim() === "EBOOK99")) {
		if (typeof record.mobile !== "string" || !isValidMobile(record.mobile)) return null;
		if (typeof record.paymentId !== "string" || !isValidPaymentId(record.paymentId)) return null;
	}
	if (typeof record.paymentId !== "string") return null;
	return {
		name: typeof record.name === "string" ? record.name.trim() : "",
		mobile: isValidMobile(mobile) ? mobile : "",
		email: isValidEmail(email) ? email : void 0,
		paymentId: record.paymentId.trim(),
		planType: record.planType === "ebook" ? "ebook" : void 0,
		unlockedAt: typeof record.unlockedAt === "string" ? record.unlockedAt : ""
	};
}
function readActiveAppYearlyProLicense() {
	try {
		const raw = window.localStorage.getItem(APP_PRO_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed.plan !== "yearly") return null;
		if (parsed.ebookUnlocked === false) return null;
		if (typeof parsed.expiresAt === "string") {
			const exp = Date.parse(parsed.expiresAt);
			if (Number.isFinite(exp) && exp <= Date.now()) return null;
		}
		const mobile = typeof parsed.mobile === "string" && isValidMobile(parsed.mobile) ? normalizeMobile(parsed.mobile) : "";
		const email = typeof parsed.email === "string" && isValidEmail(parsed.email) ? parsed.email.trim().toLowerCase() : void 0;
		const code = typeof parsed.code === "string" && parsed.code.trim() ? parsed.code.trim() : "YEARLY-PRO";
		if (!mobile && !email && !code) return null;
		return {
			name: typeof parsed.name === "string" ? parsed.name.trim() : "Yearly PRO Member",
			mobile,
			email,
			paymentId: code,
			planType: "yearly_pro",
			unlockedAt: typeof parsed.activatedAt === "string" ? parsed.activatedAt : (/* @__PURE__ */ new Date()).toISOString()
		};
	} catch {
		return null;
	}
}
function readStoredLicense() {
	try {
		window.localStorage.removeItem(LEGACY_UNLOCK_STORAGE_KEY);
		const raw = window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY);
		if (raw) {
			const valid = validateLicenseRecord(JSON.parse(raw));
			if (valid) return valid;
		}
		if (window.localStorage.getItem("gavran_ebook_unlocked") === "true") {
			const savedName = window.localStorage.getItem("gavran_customer_name")?.trim() || "PRO वाचक";
			const savedMobile = window.localStorage.getItem("gavran_customer_mobile")?.trim() || "";
			return {
				name: savedName,
				mobile: isValidMobile(savedMobile) ? normalizeMobile(savedMobile) : "",
				paymentId: "PRO799",
				planType: "yearly_pro",
				unlockedAt: ""
			};
		}
		return readActiveAppYearlyProLicense();
	} catch {
		return null;
	}
}
function buildUnlockWhatsAppUrl(license) {
	const lines = [
		"नमस्कार GavRan Farm Team,",
		license.planType === "yearly_pro" ? "मी ₹799 वार्षिक PRO प्लॅनद्वारे मोफत गावरान कुक्कुटपालन ई-बुक अनलॉक केले आहे." : "मी ₹99 चे गावरान कुक्कुटपालन ई-बुक अनलॉक केले आहे.",
		`नाव: ${license.name || "नमूद केलेले नाही"}`
	];
	if (license.mobile) lines.push(`मोबाईल नंबर: ${license.mobile}`);
	if (license.email) lines.push(`ईमेल: ${license.email}`);
	if (license.planType === "yearly_pro" && license.paymentId) lines.push(`PRO कोड: ${license.paymentId}`);
	else if (license.paymentId && isValidRazorpayPaymentId(license.paymentId)) lines.push(`Payment ID: ${license.paymentId}`);
	return `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
function saveLicense(nextLicense) {
	try {
		window.localStorage.setItem(GAVRAN_UNLOCKED_KEY, "true");
		if (nextLicense.name) window.localStorage.setItem(CUSTOMER_NAME_STORAGE_KEY, nextLicense.name);
		if (nextLicense.mobile) window.localStorage.setItem(CUSTOMER_MOBILE_STORAGE_KEY, nextLicense.mobile);
		window.localStorage.setItem(EBOOK_LICENSE_STORAGE_KEY, JSON.stringify(nextLicense));
		window.localStorage.removeItem(LEGACY_UNLOCK_STORAGE_KEY);
		window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
		window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
		window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
	} catch {
		return {
			ok: false,
			error: "ब्राउझर स्टोरेज उपलब्ध नाही. कृपया नॉर्मल मोडमध्ये प्रयत्न करा."
		};
	}
	window.dispatchEvent(new Event(LICENSE_EVENT));
	return {
		ok: true,
		license: nextLicense
	};
}
function verifyYearlyProLocally(input) {
	const { mobile, email, proCode } = input;
	if (proCode && isMonthlyProCode(proCode)) return {
		ok: false,
		error: "हा मासिक PRO (₹99) कोड आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे."
	};
	if (proCode && /^PRO/i.test(proCode)) {
		if (mobile) {
			const expected = computeYearlyProCode(mobile);
			if (proCode.toUpperCase() !== expected) return {
				ok: false,
				error: "हा PRO कोड तुमच्या मोबाईल नंबरशी जुळत नाही. कृपया app.gavranfarm.in मधील ₹799 वार्षिक PRO कोड तपासा."
			};
			return saveLicense({
				name: input.name?.trim() || "Yearly PRO Member",
				mobile,
				email: email || void 0,
				paymentId: expected,
				planType: "yearly_pro",
				unlockedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
		}
		if (isValidYearlyProCode(proCode)) return saveLicense({
			name: input.name?.trim() || "Yearly PRO Member",
			mobile: "",
			email: email || void 0,
			paymentId: proCode.toUpperCase(),
			planType: "yearly_pro",
			unlockedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		return {
			ok: false,
			error: "अवैध PRO अनलॉक कोड! कृपया app.gavranfarm.in मधील वैध वार्षिक PRO कोड (उदा. PRO9630) टाका."
		};
	}
	if (proCode && /^pay_[A-Za-z0-9]{6,}$/.test(proCode)) return saveLicense({
		name: input.name?.trim() || "Yearly PRO Member",
		mobile,
		email: email || void 0,
		paymentId: proCode,
		planType: "yearly_pro",
		unlockedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	return {
		ok: false,
		error: "तुमचा ₹799 वार्षिक PRO प्लॅन डेटाबेसमध्ये सापडला नाही. कृपया नोंदणीकृत मोबाईल/ईमेल सोबत PRO अनलॉक कोड (उदा. PRO...) किंवा Payment ID टाका."
	};
}
var clientHydrated = false;
function normalizeUnlockParam(rawParam) {
	if (typeof rawParam !== "string") return null;
	const normalized = rawParam.trim().replace(/\/+$/, "").toLowerCase();
	if (normalized === "pro799" || normalized === "ebook") return normalized;
	return null;
}
function capturePendingUrlUnlock() {
	if (typeof window === "undefined") return null;
	const kind = normalizeUnlockParam(new URLSearchParams(window.location.search).get("unlock"));
	if (!kind) return null;
	try {
		const cleanUrl = `${window.location.pathname}${window.location.hash || ""}`;
		window.history.replaceState({}, document.title, cleanUrl);
	} catch {}
	if (!readStoredLicense()) {
		try {
			if (isRazorpayReferrer()) {
				window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
				window.sessionStorage.setItem(PENDING_ACTIVATION_KEY, "true");
				window.sessionStorage.setItem(PENDING_ACTIVATION_PLAN_KEY, kind);
			} else {
				window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
				window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
				window.sessionStorage.setItem(MANUAL_UNLOCK_PROMPT_KEY, "true");
			}
		} catch {}
		window.dispatchEvent(new Event(LICENSE_EVENT));
	}
	return kind;
}
function syncUrlUnlockToStorage() {
	return capturePendingUrlUnlock();
}
function readPendingActivationState() {
	if (typeof window === "undefined") return {
		pending: false,
		plan: "pro799"
	};
	try {
		return {
			pending: window.sessionStorage.getItem(PENDING_ACTIVATION_KEY) === "true",
			plan: window.sessionStorage.getItem("pendingActivationPlan") === "ebook" ? "ebook" : "pro799"
		};
	} catch {
		return {
			pending: false,
			plan: "pro799"
		};
	}
}
function readManualUnlockPromptState() {
	if (typeof window === "undefined") return false;
	try {
		return window.sessionStorage.getItem(MANUAL_UNLOCK_PROMPT_KEY) === "true";
	} catch {
		return false;
	}
}
function useEbookUnlock(_initialUnlockParam) {
	const [license, setLicense] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined" && clientHydrated) return readStoredLicense();
		return null;
	});
	const [pendingActivation, setPendingActivation] = (0, import_react.useState)(false);
	const [pendingPlan, setPendingPlan] = (0, import_react.useState)("pro799");
	const [manualUnlockRequired, setManualUnlockRequired] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		clientHydrated = true;
		const sync = () => {
			const stored = readStoredLicense();
			setLicense(stored);
			if (stored) {
				try {
					window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
					window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
					window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
				} catch {}
				setPendingActivation(false);
				setManualUnlockRequired(false);
			} else {
				const nextPending = readPendingActivationState();
				setPendingActivation(nextPending.pending);
				setPendingPlan(nextPending.plan);
				setManualUnlockRequired(readManualUnlockPromptState());
			}
		};
		const capturedPlan = capturePendingUrlUnlock();
		sync();
		window.addEventListener("storage", sync);
		window.addEventListener(LICENSE_EVENT, sync);
		if (capturedPlan) return () => {
			window.removeEventListener("storage", sync);
			window.removeEventListener(LICENSE_EVENT, sync);
		};
		const params = new URLSearchParams(window.location.search);
		let cancelled = false;
		const proMobile = params.get("pro_mobile")?.trim() ?? "";
		const proEmail = params.get("pro_email")?.trim() ?? "";
		const proCode = params.get("pro_code")?.trim() ?? "";
		if (!readStoredLicense() && (proMobile || proEmail || proCode)) (async () => {
			if (typeof fetch === "function") try {
				const res = await fetch("/api/verify-pro-unlock", {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({
						mobile: proMobile || void 0,
						email: proEmail || void 0,
						proCode: proCode || void 0
					})
				});
				if ((res.headers.get("content-type") ?? "").includes("application/json")) {
					const data = await res.json();
					if (!cancelled && res.ok && data.ok) {
						const saved = saveLicense({
							name: data.name || "Yearly PRO Member",
							mobile: data.mobile || (isValidMobile(proMobile) ? normalizeMobile(proMobile) : ""),
							email: data.email || (isValidEmail(proEmail) ? proEmail.toLowerCase() : void 0),
							paymentId: data.code || proCode || "YEARLY-PRO",
							planType: "yearly_pro",
							unlockedAt: (/* @__PURE__ */ new Date()).toISOString()
						});
						if (saved.ok) setLicense(saved.license);
						return;
					}
				}
			} catch {}
			if (!cancelled && proCode) {
				const fallback = verifyYearlyProLocally({
					mobile: isValidMobile(proMobile) ? normalizeMobile(proMobile) : "",
					email: isValidEmail(proEmail) ? proEmail.toLowerCase() : "",
					proCode
				});
				if (fallback.ok) setLicense(fallback.license);
			}
		})();
		return () => {
			cancelled = true;
			window.removeEventListener("storage", sync);
			window.removeEventListener(LICENSE_EVENT, sync);
		};
	}, []);
	const dismissPendingActivation = (0, import_react.useCallback)(() => {
		try {
			window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
			window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
		} catch {}
		setPendingActivation(false);
		window.dispatchEvent(new Event(LICENSE_EVENT));
	}, []);
	const dismissManualUnlockRequired = (0, import_react.useCallback)(() => {
		try {
			window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
		} catch {}
		setManualUnlockRequired(false);
		window.dispatchEvent(new Event(LICENSE_EVENT));
	}, []);
	const activateEbook = (0, import_react.useCallback)((input) => {
		const cleanName = input.name.trim();
		if (cleanName.length < 2) return {
			ok: false,
			error: "कृपया तुमचे पूर्ण नाव लिहा."
		};
		const cleanMobile = normalizeMobile(input.mobile);
		if (!isValidMobile(cleanMobile)) return {
			ok: false,
			error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)."
		};
		const currentPending = readPendingActivationState();
		const planKind = currentPending.pending ? currentPending.plan : pendingPlan;
		const isPro = planKind === "pro799";
		const saved = saveLicense({
			name: cleanName,
			mobile: cleanMobile,
			paymentId: isPro ? "PRO799" : "EBOOK99",
			planType: isPro ? "yearly_pro" : "ebook",
			unlockedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		if (!saved.ok) return saved;
		try {
			window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
			window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
		} catch {}
		setPendingActivation(false);
		setLicense(saved.license);
		if (typeof fetch === "function") fetch("/api/activate-ebook", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				name: cleanName,
				mobile: cleanMobile,
				plan: planKind
			}),
			keepalive: true
		}).catch(() => {});
		return saved;
	}, [pendingPlan]);
	const unlockEbook = (0, import_react.useCallback)((input) => {
		const cleanName = input.name.trim();
		if (cleanName.length < 2) return {
			ok: false,
			error: "कृपया तुमचे पूर्ण नाव लिहा (उदा. रमेश पाटील)."
		};
		const mobile = normalizeMobile(input.mobile);
		if (!isValidMobile(mobile)) return {
			ok: false,
			error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)."
		};
		const rawPaymentId = input.paymentId?.trim() ?? "";
		if (!isValidRazorpayPaymentId(rawPaymentId)) return {
			ok: false,
			error: "कृपया वैध Razorpay Payment ID टाका (उदा. pay_Q1xYz9AbCdEf12)."
		};
		const saved = saveLicense({
			name: cleanName,
			mobile,
			paymentId: rawPaymentId,
			planType: "ebook",
			unlockedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		if (saved.ok) {
			setManualUnlockRequired(false);
			setPendingActivation(false);
			setLicense(saved.license);
			if (typeof fetch === "function") fetch("/api/activate-ebook", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					name: cleanName,
					mobile,
					plan: "ebook",
					paymentId: rawPaymentId
				}),
				keepalive: true
			}).catch(() => {});
		}
		return saved;
	}, []);
	const unlockWithYearlyPro = (0, import_react.useCallback)(async (input) => {
		const mobile = input.mobile ? normalizeMobile(input.mobile) : "";
		const email = input.email ? input.email.trim().toLowerCase() : "";
		const proCode = input.proCode ? input.proCode.trim() : "";
		if (mobile && !isValidMobile(mobile)) return {
			ok: false,
			error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)."
		};
		if (email && !isValidEmail(email)) return {
			ok: false,
			error: "कृपया वैध ईमेल पत्ता टाका (उदा. name@gmail.com)."
		};
		if (!mobile && !email && !proCode) return {
			ok: false,
			error: "कृपया तुमचा नोंदणीकृत मोबाईल नंबर, ईमेल किंवा वार्षिक PRO अनलॉक कोड टाका."
		};
		if (proCode && isMonthlyProCode(proCode)) return {
			ok: false,
			error: "हा मासिक PRO (₹99) कोड आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे."
		};
		if (typeof fetch === "function") try {
			const res = await fetch("/api/verify-pro-unlock", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					mobile: mobile || void 0,
					email: email || void 0,
					proCode: proCode || void 0
				})
			});
			if ((res.headers.get("content-type") ?? "").includes("application/json")) {
				const data = await res.json();
				if (res.ok && data.ok) {
					const saved = saveLicense({
						name: input.name?.trim() || data.name || "Yearly PRO Member",
						mobile: data.mobile || mobile,
						email: data.email || email || void 0,
						paymentId: data.code || proCode || "YEARLY-PRO",
						planType: "yearly_pro",
						unlockedAt: (/* @__PURE__ */ new Date()).toISOString()
					});
					if (saved.ok) setLicense(saved.license);
					return saved;
				}
				if (!res.ok && data.error) return {
					ok: false,
					error: data.error
				};
			}
		} catch {}
		const localResult = verifyYearlyProLocally({
			name: input.name,
			mobile,
			email,
			proCode
		});
		if (localResult.ok) setLicense(localResult.license);
		return localResult;
	}, []);
	return {
		unlocked: license !== null,
		license,
		pendingActivation,
		pendingPlan,
		manualUnlockRequired,
		dismissPendingActivation,
		dismissManualUnlockRequired,
		activateEbook,
		unlockEbook,
		unlockWithYearlyPro
	};
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
//#endregion
//#region node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
	return false;
};
//#endregion
//#region node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => (0, import_react.createElement)("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Crown = createLucideIcon("crown", [["path", {
	d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
	key: "1vdc57"
}], ["path", {
	d: "M5 21h14",
	key: "11awu3"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var KeyRound = createLucideIcon("key-round", [["path", {
	d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
	key: "1s6t7t"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "w0ekpg"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lock = createLucideIcon("lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageCircle = createLucideIcon("message-circle", [["path", {
	d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
	key: "1sd12s"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldAlert = createLucideIcon("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]);
//#endregion
//#region src/components/UnlockModal.tsx
function UnlockModal({ onClose, onOpenPayment, blockedDirectUnlock = false }) {
	const { unlockEbook, unlockWithYearlyPro } = useEbookUnlock();
	const [mode, setMode] = (0, import_react.useState)("ebook");
	const [name, setName] = (0, import_react.useState)("");
	const [mobile, setMobile] = (0, import_react.useState)("");
	const [paymentId, setPaymentId] = (0, import_react.useState)("");
	const [proMobile, setProMobile] = (0, import_react.useState)("");
	const [proEmail, setProEmail] = (0, import_react.useState)("");
	const [proCode, setProCode] = (0, import_react.useState)("");
	const [verifyingPro, setVerifyingPro] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [unlockedLicense, setUnlockedLicense] = (0, import_react.useState)(null);
	const handleModeSwitch = (nextMode) => {
		setMode(nextMode);
		setError(null);
	};
	const handleEbookSubmit = (e) => {
		e.preventDefault();
		const result = unlockEbook({
			name,
			mobile,
			paymentId
		});
		if (!result.ok) {
			setError(result.error);
			return;
		}
		setError(null);
		setUnlockedLicense(result.license);
	};
	const handleProSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		setVerifyingPro(true);
		try {
			const result = await unlockWithYearlyPro({
				mobile: proMobile,
				email: proEmail,
				proCode
			});
			if (!result.ok) {
				setError(result.error);
				return;
			}
			setUnlockedLicense(result.license);
		} finally {
			setVerifyingPro(false);
		}
	};
	const licensedLabel = unlockedLicense ? unlockedLicense.mobile || unlockedLicense.email || unlockedLicense.paymentId : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "ई-बुक अनलॉक करा (Unlock E-Book)",
		className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full max-w-md rounded-2xl bg-card p-6 font-marathi shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: unlockedLicense ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-success/15 text-success",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							className: "size-8",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-extrabold text-success",
						children: unlockedLicense.planType === "yearly_pro" ? "वार्षिक PRO द्वारे ई-बुक मोफत अनलॉक झाले!" : "ई-बुक यशस्वीरित्या अनलॉक झाले!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "धडा 1 ते 15 तुमच्या या डिव्हाइसवर कायमस्वरूपी सेव्ह झाले आहेत."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 rounded-xl border border-success/30 bg-success/10 p-3 text-left text-xs font-semibold text-foreground",
						children: [
							unlockedLicense.planType === "yearly_pro" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-1 inline-flex items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
									className: "size-3",
									"aria-hidden": "true"
								}), "₹799 वार्षिक PRO प्लॅन — मोफत ई-बुक ॲक्सेस"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Licensed to: ", licensedLabel] }),
							unlockedLicense.name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5",
								children: ["नाव: ", unlockedLicense.name]
							}),
							unlockedLicense.email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5",
								children: ["ईमेल: ", unlockedLicense.email]
							}),
							unlockedLicense.planType === "yearly_pro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5",
								children: ["PRO कोड: ", unlockedLicense.paymentId]
							}) : unlockedLicense.paymentId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5",
								children: ["Payment ID: ", unlockedLicense.paymentId]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: buildUnlockWhatsAppUrl(unlockedLicense),
						target: "_blank",
						rel: "noopener noreferrer",
						className: "mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-success px-4 py-3 text-sm font-bold text-primary-foreground shadow-lg transition hover:opacity-90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
							className: "size-4 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"नाव व मोबाईल WhatsApp (",
							BRAND.whatsapp,
							") वर पाठवा"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "mt-3 w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:opacity-90",
						children: "धडा 2 ते 15 वाचा →"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
						className: "size-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "पेमेंटनंतर सुरक्षित अनलॉक" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-xl font-extrabold text-primary",
					children: "ई-बुक अनलॉक करा (Unlock E-Book)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-secondary p-1",
					role: "tablist",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": mode === "ebook",
						onClick: () => handleModeSwitch("ebook"),
						className: `rounded-lg px-2.5 py-2 text-xs font-bold transition ${mode === "ebook" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
						children: "📘 ₹99 ई-बुक पेमेंट"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": mode === "yearly_pro",
						onClick: () => handleModeSwitch("yearly_pro"),
						className: `inline-flex items-center justify-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold transition ${mode === "yearly_pro" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
							className: "size-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹799 वार्षिक PRO (मोफत)" })]
					})]
				}),
				mode === "ebook" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					blockedDirectUnlock && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "note",
						className: "mt-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs font-semibold text-amber-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
							className: "mt-0.5 size-4 shrink-0 text-amber-700",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "पेमेंट पूर्ण झाल्यावर तुमच्या पावतीवर किंवा SMS/ईमेलवर आलेला Razorpay Payment ID (pay_...) टाकून सर्व 15 धडे लगेच अनलॉक करा." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs leading-relaxed text-muted-foreground",
						children: [
							"पेमेंट पूर्ण झाल्यानंतर तुमचे ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: "पूर्ण नाव"
							}),
							",",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: "10 अंकी मोबाईल नंबर"
							}),
							" आणि",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: "Razorpay Payment ID (pay_...)"
							}),
							" टाकून सर्व 15 धडे कायमचे अनलॉक करा."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						noValidate: true,
						onSubmit: handleEbookSubmit,
						className: "mt-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-foreground",
								children: ["पूर्ण नाव (Full Name) *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "तुमचे पूर्ण नाव लिहा (उदा. रमेश पाटील)",
									required: true,
									className: "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-foreground",
								children: ["10 अंकी मोबाईल नंबर *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									inputMode: "numeric",
									maxLength: 10,
									value: mobile,
									onChange: (e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10)),
									placeholder: "उदा. 9876543210",
									required: true,
									className: "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-foreground",
								children: [
									"Razorpay Payment ID (pay_...) *",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: paymentId,
										onChange: (e) => setPaymentId(e.target.value),
										placeholder: "उदा. pay_Q1xYz9AbCdEf12",
										required: true,
										className: "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm font-normal focus:border-primary focus:outline-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-[11px] font-normal text-muted-foreground",
										children: "Razorpay पावती / ईमेल / SMS मधील pay_ ने सुरू होणारा Payment ID टाका."
									})
								]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "alert",
								className: "flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs font-semibold text-destructive",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
									className: "mt-0.5 size-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "flex w-full items-center justify-center gap-2 rounded-xl bg-success px-4 py-3 text-base font-bold text-primary-foreground shadow-lg transition hover:opacity-90",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
									className: "size-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ई-बुक अनलॉक करा (Unlock E-Book)" })]
							})
						]
					}),
					onOpenPayment ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenPayment,
						className: "mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "size-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "पेमेंट बाकी आहे? आधी ₹99 पेमेंट करा →" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: RAZORPAY_LINKS.ebook,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "size-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "पेमेंट बाकी आहे? आधी ₹99 पेमेंट करा →" })]
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs leading-relaxed text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-primary",
							children: "⭐ app.gavranfarm.in ₹799 वार्षिक PRO सदस्य:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-muted-foreground",
							children: [
								"तुम्ही ₹799 वार्षिक PRO प्लॅन घेतलेला असल्यास तुम्हाला हे संपूर्ण ई-बुक",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "100% मोफत"
								}),
								" आहे. नोंदणीकृत मोबाईल नंबर, ईमेल किंवा PRO अनलॉक कोड टाका."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						noValidate: true,
						onSubmit: handleProSubmit,
						className: "mt-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-foreground",
								children: ["नोंदणीकृत मोबाईल नंबर (Registered Mobile)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									inputMode: "numeric",
									maxLength: 10,
									value: proMobile,
									onChange: (e) => setProMobile(e.target.value.replace(/\D/g, "").slice(0, 10)),
									placeholder: "उदा. 9876543210",
									className: "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-foreground",
								children: ["नोंदणीकृत ईमेल (Registered Email)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									value: proEmail,
									onChange: (e) => setProEmail(e.target.value),
									placeholder: "उदा. farmer@gmail.com",
									className: "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm font-semibold text-foreground",
								children: [
									"वार्षिक PRO अनलॉक कोड (PRO Code)",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: proCode,
										onChange: (e) => setProCode(e.target.value),
										placeholder: "उदा. PRO9630",
										className: "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm font-normal focus:border-primary focus:outline-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-[11px] font-normal text-muted-foreground",
										children: "app.gavranfarm.in मधील तुमचा वार्षिक PRO कोड (PRO...) टाका."
									})
								]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "alert",
								className: "flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs font-semibold text-destructive",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
									className: "mt-0.5 size-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: verifyingPro,
								className: "flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-bold text-primary-foreground shadow-lg transition hover:opacity-90 disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
									className: "size-4 shrink-0 text-gold",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: verifyingPro ? "पडताळणी सुरू आहे..." : "PRO प्लॅनद्वारे मोफत अनलॉक करा" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: RAZORPAY_LINKS.app,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
							className: "size-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "वार्षिक PRO प्लॅन घ्या (₹799 + मोफत ई-बुक) →" })]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "mt-3 w-full text-sm text-muted-foreground underline",
					children: "बंद करा"
				})
			] })
		})
	});
}
//#endregion
//#region src/components/BuyModal.tsx
var RAZORPAY_LINKS = {
	ebook: "https://rzp.io/rzp/MX0J38J",
	app: "https://rzp.io/rzp/BAm70719",
	"app-monthly": "https://rzp.io/rzp/zVJKFZk"
};
var wa = (text) => `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(text)}`;
function BuyModal({ product, onClose }) {
	const [name, setName] = (0, import_react.useState)("");
	const [showUnlock, setShowUnlock] = (0, import_react.useState)(false);
	const paymentUrl = RAZORPAY_LINKS[product.id];
	const isEbook = product.id === "ebook";
	if (showUnlock) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnlockModal, {
		onClose,
		onOpenPayment: () => setShowUnlock(false)
	});
	const receipt = wa(`नमस्कार GavRan Farm Team,\nमी "${product.name}" साठी ₹${product.price} पेमेंट पूर्ण केले आहे${name ? ` (नाव: ${name})` : ""}. पावती (Screenshot) सोबत पाठवत आहे. कृपया पुढील ॲक्सेस द्या.`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Razorpay पेमेंट",
		className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground",
					children: "सुरक्षित ऑनलाइन पेमेंट (Razorpay)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-xl font-bold text-primary",
					children: isEbook ? "₹99 भरून संपूर्ण ई-बुक अनलॉक करा" : product.name
				}),
				isEbook && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-sm text-muted-foreground",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-3xl font-extrabold",
					children: isEbook ? "₹99" : `₹${product.price}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-xl border border-dashed border-primary/40 bg-secondary p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold text-primary",
						children: "💳 UPI, कार्ड, नेटबँकिंग किंवा वॉलेटने सुरक्षित पेमेंट करा."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-muted-foreground",
						children: ["मदतीसाठी WhatsApp: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-foreground",
							children: BRAND.whatsapp
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: paymentUrl,
					target: "_blank",
					rel: "noreferrer",
					className: "mt-4 block rounded-xl bg-success px-4 py-3.5 text-center text-lg font-bold text-primary-foreground shadow-lg hover:opacity-90",
					children: isEbook ? "🔒 ₹99 भरून पेमेंट करा →" : `🔒 Razorpay वर ₹${product.price} भरा →`
				}),
				isEbook && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowUnlock(true),
					className: "mt-3 block w-full rounded-xl border-2 border-primary bg-primary/10 px-4 py-2.5 text-center text-sm font-bold text-primary transition hover:bg-primary/20",
					children: "🔓 पेमेंट झाले आहे? ई-बुक अनलॉक करा (Unlock E-Book) →"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm",
					children: ["पेमेंटनंतर पावती पाठवण्यासाठी तुमचे नाव (ऐच्छिक):", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "तुमचे पूर्ण नाव लिहा",
						className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: receipt,
					target: "_blank",
					rel: "noreferrer",
					className: "mt-3 block rounded-lg border border-success bg-success/10 px-4 py-2.5 text-center text-sm font-bold text-success hover:bg-success/20",
					children: "पेमेंट पूर्ण झाले • WhatsApp वर पावती पाठवा"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "mt-4 w-full text-sm text-muted-foreground underline",
					children: "बंद करा"
				})
			]
		})
	});
}
//#endregion
//#region src/components/MotionEffects.tsx
var MARQUEE_TEXT = "15 व्यावहारिक धडे ✦ अस्सल गावरान जाती ✦ संपूर्ण लसीकरण वेळापत्रक ✦ 100 पिल्लांचे नफा गणित ✦ फक्त ₹99 ✦";
function MarqueeStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "ई-बुक मुख्य वैशिष्ट्ये",
		className: "marquee-wrap overflow-hidden border-y-2 border-[#F59E0B]/70 bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] py-3.5 text-[#133322] shadow-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "marquee-track items-center gap-8 text-sm font-extrabold tracking-wide sm:text-base",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 whitespace-nowrap px-4",
					children: MARQUEE_TEXT
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "shrink-0 whitespace-nowrap px-4",
					children: MARQUEE_TEXT
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "shrink-0 whitespace-nowrap px-4",
					children: MARQUEE_TEXT
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "shrink-0 whitespace-nowrap px-4",
					children: MARQUEE_TEXT
				})
			]
		})
	});
}
function Reveal({ children, delayMs = 0, className = "" }) {
	const ref = (0, import_react.useRef)(null);
	const [hiddenPending, setHiddenPending] = (0, import_react.useState)(false);
	const [visible, setVisible] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el || typeof window === "undefined") return;
		if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
		if (typeof IntersectionObserver === "undefined") return;
		if (el.getBoundingClientRect().top <= window.innerHeight * .95) return;
		setHiddenPending(true);
		setVisible(false);
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) {
				setVisible(true);
				observer.disconnect();
				break;
			}
		}, {
			threshold: .06,
			rootMargin: "0px 0px -24px 0px"
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	const revealClass = hiddenPending ? visible ? "reveal-ready reveal-visible" : "reveal-ready" : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		style: hiddenPending && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : void 0,
		className: `${revealClass} ${className}`.trim(),
		children
	});
}
//#endregion
export { isNotFound as $, useRouter as A, rootRouteId as B, CONCLUSION as C, Link as D, ROI500 as E, RouterCore as F, trimPathRight as G, invariant as H, defaultSerializeError as I, hasKeys as J, deepEqual as K, getLocationChangeInfo as L, require_jsx_runtime as M, _getAssetMatches as N, dummyMatchContext as O, hydrate as P, redirect as Q, createNonReactiveMutableStore as R, FAQ_TITLE as S, INTRO_SIGN as T, cleanPath as U, encode as V, trimPathLeft as W, replaceEqualDeep as X, isModuleNotFoundError as Y, parseRedirect as Z, BREEDS as _, UnlockModal as a, VACCINES as b, Lock as c, CircleCheck as d, require_react as et, createLucideIcon as f, BRAND as g, useEbookUnlock as h, RAZORPAY_LINKS as i, routerContext as j, matchContext as k, KeyRound as l, syncUrlUnlockToStorage as m, Reveal as n, __toESM as nt, ShieldAlert as o, buildUnlockWhatsAppUrl as p, escapeHtml as q, BuyModal as r, MessageCircle as s, MarqueeStrip as t, __commonJSMin as tt, Crown as u, CHAPTERS as v, CONCLUSION_TITLE as w, FAQS as x, ROI as y, createNonReactiveReadonlyStore as z };
