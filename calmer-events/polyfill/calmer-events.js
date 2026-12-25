// A polyfill for Calmer Events: addEventListener(type, callback, { debounce, throttle }).
// The spec is in ../spec/. It exists to show that the spec's behavior can be built and is useful, and isn't meant as a
// production library. It does nothing when the browser supports the options itself.
//
// A listener with a limit is added to the browser as a wrapper, which decides whether to call the page's callback now,
// later, or not at all. Listeners without a limit go to the browser untouched.
(() => {
  'use strict';

  // Feature detection, as in the spec's #example-detection.
  let supported = false;
  new EventTarget().addEventListener('test', null, { get debounce() { supported = true; return undefined; } });
  if (supported) return;

  const proto = EventTarget.prototype;
  const { addEventListener, removeEventListener, dispatchEvent } = proto;
  const { setTimeout, clearTimeout, reportError } = globalThis;
  const LONGEST_TIMEOUT = 2 ** 31 - 1; // setTimeout() takes anything longer as 0.

  // Event target → its listeners with a limit. #reading-options says what each one holds.
  const limited = new WeakMap();
  // The events whose delayed call is running. For them, the dispatch flag is set.
  const running = new Set();

  // #idl: what Web IDL does to convert the options.

  const fail = (message) => {
    throw new TypeError(`Failed to execute 'addEventListener' on 'EventTarget': ${message}`);
  };
  const isObject = (value) => (typeof value === 'object' && value !== null) || typeof value === 'function';

  // [EnforceRange] unsigned long long
  function toWait(value, name) {
    const number = +value;
    if (!Number.isFinite(number)) fail(`'${name}' is not a finite number.`);
    const integer = Math.trunc(number);
    if (integer < 0 || integer > Number.MAX_SAFE_INTEGER) fail(`'${name}' is outside the range of an unsigned long long.`);
    return integer + 0; // Not -0.
  }

  // The union of a number and an EventRateLimitOptions. Returns { wait, edge }.
  function toLimit(value, name) {
    if (value !== null && !isObject(value)) return { wait: toWait(value, name), edge: undefined };
    let edge = value?.edge;
    if (edge !== undefined) {
      edge = `${edge}`;
      if (!['leading', 'trailing', 'both'].includes(edge)) fail(`'${edge}' is not a valid value for 'edge'.`);
    }
    const wait = value?.wait;
    if (wait === undefined) fail(`'${name}' needs a 'wait'.`);
    return { wait: toWait(wait, 'wait'), edge };
  }

  // Reads every member once, in Web IDL's order: those of the inherited dictionary first, then alphabetically.
  function toOptions(value) {
    const options = { capture: !!value.capture };
    const debounce = value.debounce;
    if (debounce !== undefined) options.debounce = toLimit(debounce, 'debounce');
    options.once = !!value.once;
    const passive = value.passive;
    if (passive !== undefined) options.passive = !!passive;
    const signal = value.signal;
    if (signal !== undefined) {
      if (!(signal instanceof AbortSignal)) fail("member signal is not of type 'AbortSignal'.");
      options.signal = signal;
    }
    const throttle = value.throttle;
    if (throttle !== undefined) options.throttle = toLimit(throttle, 'throttle');
    return options;
  }

  // #reading-options

  function getRateLimit(options) {
    const { debounce, throttle, passive } = options;
    if (!debounce && !throttle) return null;
    if (debounce && throttle) fail("'debounce' and 'throttle' can't be used together.");
    if (passive === false) fail("a listener with 'debounce' or 'throttle' is always passive.");
    const { wait, edge } = debounce ?? throttle;
    return { kind: debounce ? 'debounce' : 'throttle', wait, edge: edge ?? (debounce ? 'trailing' : 'both') };
  }

  const find = (target, type, callback, capture) => limited.get(target)?.find((listener) =>
    listener.type === type && listener.callback === callback && listener.capture === capture);

  proto.addEventListener = {
    addEventListener(type, callback, options = undefined) {
      const target = this ?? globalThis;
      // Whatever the browser would throw for, it does. Without an object, there is no limit.
      if (arguments.length < 2 || !(target instanceof EventTarget) || (callback != null && !isObject(callback))) {
        return addEventListener.apply(target, arguments);
      }
      type = `${type}`;
      const isDictionary = isObject(options);
      const converted = isDictionary ? toOptions(options) : { capture: !!options };
      const limit = getRateLimit(converted);
      if (callback != null && find(target, type, callback, converted.capture)) return undefined;
      if (!limit) return addEventListener.call(target, type, callback, converted);
      const { capture, once, signal } = converted;
      if (callback == null || signal?.aborted) return undefined;

      const listener = { target, type, callback, capture, once, limit, timer: null, waiting: null };
      listener.wrapper = function (event) {
        if (!limitEvent(listener, event)) return undefined;
        if (once) remove(listener);
        return callCallback(callback, this, event); // The browser reports what it throws.
      };
      if (!limited.has(target)) limited.set(target, []);
      limited.get(target).push(listener);
      addEventListener.call(target, type, listener.wrapper, { capture, passive: true });
      if (signal) addEventListener.call(signal, 'abort', () => remove(listener), { once: true });
      return undefined;
    },
  }.addEventListener;

  proto.removeEventListener = {
    removeEventListener(type, callback, options = undefined) {
      const target = this ?? globalThis;
      if (arguments.length < 2 || !limited.has(target) || !isObject(callback)) {
        return removeEventListener.apply(target, arguments);
      }
      type = `${type}`;
      const capture = isObject(options) ? !!options.capture : !!options;
      const listener = find(target, type, callback, capture);
      if (listener) remove(listener);
      else removeEventListener.call(target, type, callback, capture);
      return undefined;
    },
  }.removeEventListener;

  // As during any dispatch, an event can't be dispatched again from its own delayed call.
  proto.dispatchEvent = {
    dispatchEvent(event) {
      if (running.has(event)) {
        throw new DOMException("Failed to execute 'dispatchEvent' on 'EventTarget': The event is already being dispatched.", 'InvalidStateError');
      }
      return dispatchEvent.apply(this ?? globalThis, arguments);
    },
  }.dispatchEvent;

  for (const name of ['addEventListener', 'removeEventListener', 'dispatchEvent']) {
    Object.defineProperty(proto[name], 'length', { value: name === 'dispatchEvent' ? 1 : 2, configurable: true });
  }

  // #removing
  function remove(listener) {
    const { target, type, wrapper, capture } = listener;
    const listeners = limited.get(target);
    const index = listeners.indexOf(listener);
    if (index === -1) return;
    listeners.splice(index, 1);
    removeEventListener.call(target, type, wrapper, capture);
    clearTimeout(listener.timer);
    listener.timer = null;
    listener.waiting = null;
  }

  // #when-an-event-comes. Returns whether to call the callback now.
  function limitEvent(listener, event) {
    const { kind, edge } = listener.limit;
    const first = listener.timer === null;
    if (first || kind === 'debounce') startTimer(listener);
    if (first && edge !== 'trailing') return true;
    if (edge !== 'leading') listener.waiting = { event, state: copyState(event) };
    return false;
  }

  // #when-the-time-is-up
  function startTimer(listener) {
    clearTimeout(listener.timer);
    listener.timer = setTimeout(endWait, Math.min(listener.limit.wait, LONGEST_TIMEOUT), listener);
  }

  function endWait(listener) {
    listener.timer = null;
    const call = listener.waiting;
    if (!call) return;
    listener.waiting = null;
    if (listener.limit.kind === 'throttle') startTimer(listener);
    runDelayedCall(listener, call);
  }

  // #delayed-calls. Properties of the event object itself stand in for its state while the delayed call runs.

  function copyState(event) {
    const path = event.composedPath();
    const state = {
      type: event.type,
      target: event.target,
      srcElement: event.target,
      currentTarget: event.currentTarget,
      eventPhase: event.eventPhase,
    };
    if ('relatedTarget' in event) state.relatedTarget = event.relatedTarget;
    for (const name of ['touches', 'targetTouches', 'changedTouches']) {
      if (name in event) state[name] = event[name];
    }
    return { state, path };
  }

  function runDelayedCall(listener, { event, state: { state, path } }) {
    const { target, callback } = listener;
    if (listener.once) remove(listener);
    let stopped = false;
    const stop = () => { stopped = true; };
    const stand = {
      composedPath: { value: () => [...path] },
      preventDefault: { value() {} },
      returnValue: { get: () => !event.defaultPrevented, set() {} },
      stopPropagation: { value: stop },
      stopImmediatePropagation: { value: stop },
      cancelBubble: { get: () => stopped, set(value) { if (value) stop(); } },
    };
    for (const [name, value] of Object.entries(state)) stand[name] = { value };
    const before = new Map();
    for (const name of Object.keys(stand)) {
      before.set(name, Object.getOwnPropertyDescriptor(event, name));
      Object.defineProperty(event, name, { ...stand[name], configurable: true });
    }
    // window.event is the event, except in a shadow tree. Its own accessor is put back after.
    const windowEvent = globalThis.window === globalThis && !(target instanceof Node && target.getRootNode() instanceof ShadowRoot) &&
      Object.getOwnPropertyDescriptor(window, 'event');
    if (windowEvent?.get) Object.defineProperty(window, 'event', { ...windowEvent, get: () => event });
    running.add(event);
    try {
      callCallback(callback, target, event);
    } catch (error) {
      reportError(error);
    } finally {
      running.delete(event);
      if (windowEvent?.get) Object.defineProperty(window, 'event', windowEvent);
      for (const [name, descriptor] of before) {
        delete event[name];
        if (descriptor) Object.defineProperty(event, name, descriptor);
      }
    }
  }

  // Web IDL's "call a user object's operation". An object's handleEvent is looked up at each call.
  function callCallback(callback, currentTarget, event) {
    if (typeof callback === 'function') return callback.call(currentTarget, event);
    const { handleEvent } = callback;
    if (typeof handleEvent !== 'function') throw new TypeError("The listener's 'handleEvent' is not a function.");
    return handleEvent.call(callback, event);
  }
})();
