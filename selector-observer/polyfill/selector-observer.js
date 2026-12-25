/**
 * Polyfill for `SelectorObserver`, as defined in ../spec/index.bs ("Selector Observer").
 *
 * Load it once, before the scripts that use it:  <script src="selector-observer.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side. README.md lists the
 * differences from the spec.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/JavaScript-Additions#license-and-credit
 */
(() => {
  'use strict';
  if (typeof window.SelectorObserver === 'function') return; // Native support.

  // Nodes can come from another window, whose interfaces aren't this one's, so use getters, not instanceof. The getter
  // throws a TypeError when it is called on something that isn't a node, as a Web IDL method does.
  const nodeType = Object.getOwnPropertyDescriptor(Node.prototype, 'nodeType').get;
  const typeOf = (node) => nodeType.call(node);
  const shadowHost = Object.getOwnPropertyDescriptor(ShadowRoot.prototype, 'host').get;
  const isShadowRoot = (node) => {
    try { return !!shadowHost.call(node); } catch { return false; }
  };

  // Observers with registrations: a weak reference to the state of each, by the order in which they were created.
  const active = new Map();
  let created = 0;

  // What keeps an observer alive is each of its targets, and what it still has to report as stopped. Its callback may
  // refer to a target, so nothing else may hold it, or the target could never be collected.
  const observersOf = new WeakMap(); // From a target to a set of states.
  const holding = new Set(); // The states with matched elements.

  // A registration holds its target weakly, so that observing a node doesn't keep it alive.
  const targetOf = (registration) => registration.target.deref();

  // Which elements match.

  // A document with no window, such as one that DOMParser made or a template's, is never drawn, and nothing in it matches.
  const isShown = (target) => !!(typeOf(target) === Node.DOCUMENT_NODE ? target : target.ownerDocument).defaultView;

  function currentMatches({ target: reference, selector, subtree }) {
    const target = reference.deref();
    if (!target?.isConnected || !isShown(target)) return [];
    const matches = subtree ? [...target.querySelectorAll(selector)] : [];
    if (typeOf(target) === Node.ELEMENT_NODE && target.matches(selector)) matches.unshift(target);
    return matches;
  }

  // Checking for changes.

  const sameList = (a, b) => a.length === b.length && a.every((item, i) => item === b[i]);

  function checkASelectorObserver(state) {
    const stopped = [];
    const started = [];
    for (const registration of [...state.registrations]) {
      const before = registration.matchedElements;
      const now = currentMatches(registration);
      if (sameList(before, now)) continue; // The usual case, in almost every frame.
      const was = new Set(before);
      const is = new Set(now);
      for (const element of before) if (!is.has(element)) stopped.push(createEntry(element, registration.selector, false));
      for (const element of now) if (!was.has(element)) started.push(createEntry(element, registration.selector, true));
      registration.matchedElements = now;
    }
    updateHolding(state);
    const changes = [...stopped, ...started];
    if (!changes.length) return;
    try {
      state.callback.call(state.observer, changes, state.observer);
    } catch (error) {
      reportError(error);
    }
  }

  const isDone = (registration) => !targetOf(registration) && !registration.matchedElements.length;
  let activeGrew = false;

  function notifySelectorObservers() {
    const last = created; // An observer that a callback creates waits for the next frame.
    let id = 0;
    let ids;
    do {
      // A callback can start a later observer, so look at the list again whenever it has grown.
      activeGrew = false;
      ids = [...active.keys()].filter((key) => key > id && key <= last).sort((a, b) => a - b);
      for (id of ids) {
        const state = active.get(id)?.deref();
        if (state) checkASelectorObserver(state);
        if (activeGrew) break;
      }
    } while (activeGrew);
    for (const [key, reference] of active) {
      const state = reference.deref();
      if (!state) active.delete(key);
      else if (state.registrations.some(isDone)) setRegistrations(state, state.registrations.filter((registration) => !isDone(registration)));
    }
  }

  // One check per frame, after every animation frame callback and before the frame is drawn. A resize observer runs at
  // that point of the frame. It reports on an element whenever it starts to observe it, if the element has a size. When
  // the root element has none, for example with display: none, the check runs in the next animation frame instead.
  let scheduled = false;
  const resizeObserver = new ResizeObserver(check);

  function check() {
    resizeObserver.disconnect();
    scheduled = false;
    notifySelectorObservers();
    schedule();
  }

  function schedule() {
    if (scheduled || !active.size) return;
    const thisCheck = scheduled = {};
    requestAnimationFrame(() => {
      if (document.documentElement) resizeObserver.observe(document.documentElement);
      requestAnimationFrame(() => {
        if (scheduled === thisCheck) check();
      });
    });
  }

  function setRegistrations(state, registrations) {
    for (const registration of state.registrations) observersOf.get(targetOf(registration))?.delete(state);
    state.registrations = registrations;
    for (const registration of registrations) {
      const target = targetOf(registration);
      if (!target) continue;
      if (!observersOf.has(target)) observersOf.set(target, new Set());
      observersOf.get(target).add(state);
    }
    updateHolding(state);
    if (!registrations.length) {
      active.delete(state.id);
    } else if (!active.has(state.id)) {
      active.set(state.id, new WeakRef(state));
      activeGrew = true;
    }
  }

  function updateHolding(state) {
    if (state.registrations.some(({ matchedElements }) => matchedElements.length)) holding.add(state);
    else holding.delete(state);
  }

  // The API.

  const states = new WeakMap();
  const stateOf = (observer) => {
    const state = states.get(observer);
    if (!state) throw new TypeError('Illegal invocation');
    return state;
  };
  const needArguments = (method, count, needed) => {
    if (count < needed) throw new TypeError(`${method}: ${needed} argument${needed > 1 ? 's' : ''} required, but only ${count} present.`);
  };

  class SelectorObserver {
    constructor(callback) {
      if (typeof callback !== 'function') throw new TypeError('SelectorObserver: the callback is not a function.');
      states.set(this, { id: ++created, observer: this, callback, registrations: [] });
    }

    observe(target, selector, options = undefined) {
      const state = stateOf(this);
      needArguments('observe()', arguments.length, 2);
      const type = typeOf(target);
      selector = `${selector}`;
      if (options != null && typeof options !== 'object' && typeof options !== 'function') {
        throw new TypeError('observe(): the options are not an object.');
      }
      const subtree = !!options?.subtree;

      if (type !== Node.ELEMENT_NODE && !(subtree && (type === Node.DOCUMENT_NODE || isShadowRoot(target)))) {
        throw new TypeError('observe(): this can never match. Observe an element, or a document or shadow root with { subtree: true }.');
      }
      document.createDocumentFragment().querySelector(selector); // Throws a SyntaxError when it isn't a selector.

      const existing = state.registrations.find((registration) => targetOf(registration) === target && registration.selector === selector);
      if (existing) {
        existing.subtree = subtree;
        return;
      }
      setRegistrations(state, [...state.registrations, { target: new WeakRef(target), selector, subtree, matchedElements: [] }]);
      schedule();
    }

    unobserve(target, selector = undefined) {
      const state = stateOf(this);
      needArguments('unobserve()', arguments.length, 1);
      typeOf(target);
      if (selector !== undefined) selector = `${selector}`;
      setRegistrations(state, state.registrations.filter((registration) => targetOf(registration) !== target ||
        (selector !== undefined && registration.selector !== selector)));
    }

    disconnect() {
      setRegistrations(stateOf(this), []);
    }
  }

  const entries = new WeakMap();
  const valueOf = (entry, name) => {
    if (!entries.has(entry)) throw new TypeError('Illegal invocation');
    return entries.get(entry)[name];
  };
  let creating = false;

  class SelectorObserverEntry {
    constructor() {
      if (!creating) throw new TypeError('Illegal constructor');
    }
    get target() { return valueOf(this, 'target'); }
    get selector() { return valueOf(this, 'selector'); }
    get matches() { return valueOf(this, 'matches'); }
  }

  function createEntry(target, selector, matches) {
    creating = true;
    const entry = new SelectorObserverEntry();
    creating = false;
    entries.set(entry, { target, selector, matches });
    return entry;
  }

  // Web IDL: members are enumerable, and each interface has a string tag.
  for (const [Interface, members] of [
    [SelectorObserver, ['observe', 'unobserve', 'disconnect']],
    [SelectorObserverEntry, ['target', 'selector', 'matches']],
  ]) {
    for (const member of members) Object.defineProperty(Interface.prototype, member, { enumerable: true });
    Object.defineProperty(Interface.prototype, Symbol.toStringTag, { value: Interface.name, configurable: true });
    Object.defineProperty(window, Interface.name, { value: Interface, writable: true, configurable: true });
  }
})();
