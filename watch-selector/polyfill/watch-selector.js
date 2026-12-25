// A polyfill for watchSelector(), from https://arronei.github.io/JavaScript-Additions/watch-selector/spec/
// It does nothing when the browser has the method.
(() => {
  'use strict';
  if ('watchSelector' in Document.prototype) return;

  // A control in a form can hide the form's own members, such as one named "matches", so these are called from the
  // prototypes.
  const { getRootNode, contains } = Node.prototype;
  const { matches: elementMatches } = Element.prototype;
  const queryAll = (root, selectors) => (root instanceof Document ? Document
    : root instanceof ShadowRoot ? DocumentFragment : Element).prototype.querySelectorAll.call(root, selectors);

  // Watchers, in the order they were made.

  const watchers = new Set();

  // Whether a node is in a document that a window shows. Compares node types, because the document can be of a frame.
  function isInPage(node) {
    const top = getRootNode.call(node, { composed: true });
    return top.nodeType === Node.DOCUMENT_NODE && top.defaultView !== null;
  }

  const queryMatches = ({ root, selectors }) => (isInPage(root) ? [...queryAll(root, selectors)] : []);

  // Whether an element is a match right now. matches() is much faster than a new query, but it takes :scope and & to
  // mean the element, not the root.
  function isMatch(watcher, element) {
    const { root, selectors } = watcher;
    if (/:|&/.test(selectors) && /scope|&|\\/i.test(selectors)) return queryMatches(watcher).includes(element);
    return root !== element && contains.call(root, element) && isInPage(root) && elementMatches.call(element, selectors);
  }

  function updateWatcher(watcher) {
    // The result of a query is right until a script runs. After that, elements are looked at one by one.
    let matches = queryMatches(watcher);
    const matchSet = new Set(matches);
    let scriptRan = false;
    for (const [element, controller] of [...watcher.controllers]) {
      if (watcher.stopped) return;
      if (scriptRan ? isMatch(watcher, element) : matchSet.has(element)) continue;
      watcher.controllers.delete(element);
      controller.abort();
      scriptRan = true;
    }
    if (watcher.stopped) return;
    if (scriptRan) matches = queryMatches(watcher);
    scriptRan = false;
    for (const element of matches) {
      if (watcher.controllers.has(element) || (scriptRan && !isMatch(watcher, element))) continue;
      const controller = new AbortController();
      watcher.controllers.set(element, controller);
      try {
        watcher.callback.call(watcher.root, element, controller.signal);
      } catch (error) {
        reportError(error);
      }
      if (watcher.stopped) return;
      scriptRan = true;
    }
  }

  function stopWatcher(watcher, reason) {
    watcher.stopped = true;
    watchers.delete(watcher);
    const controllers = [...watcher.controllers.values()];
    watcher.controllers.clear();
    for (const controller of controllers) controller.abort(reason);
  }

  // Once per frame. A resize observer that starts to observe an element is called in the same frame, after every
  // animation frame callback and before the page is painted, which is where the spec puts the update. Every frame
  // looks at every watcher, because nothing tells script that a state such as :checked has changed.

  function updateAll() {
    // The callbacks can change the size of the element. Still observing it would then cause a "ResizeObserver loop" error.
    frameEnd.disconnect();
    // Asks for the next frame first, so that an error can't stop the polyfill.
    requestFrame();
    for (const watcher of [...watchers]) if (!watcher.stopped) updateWatcher(watcher);
  }

  const frameEnd = new ResizeObserver(updateAll);
  let frameRequested = false;
  function requestFrame() {
    if (frameRequested || !watchers.size) return;
    frameRequested = true;
    requestAnimationFrame(() => {
      frameRequested = false;
      const target = document.documentElement;
      if (target?.getClientRects().length) frameEnd.observe(target);
      else updateAll(); // Nothing is rendered, so there is nothing to observe.
    });
  }

  // The method.

  const isWatchable = (node) => node instanceof Element || node instanceof Document || node instanceof ShadowRoot;

  const { watchSelector } = {
    watchSelector(selectors, callback, options = undefined) {
      if (!isWatchable(this)) throw new TypeError('Illegal invocation');
      if (arguments.length < 2) throw new TypeError(`2 arguments required, but only ${arguments.length} present.`);
      selectors = `${selectors}`;
      if (typeof callback !== 'function') throw new TypeError('The callback is not a function.');
      if (options != null && typeof options !== 'object' && typeof options !== 'function') {
        throw new TypeError('The options are not an object.');
      }
      const signal = options?.signal;
      if (signal !== undefined && !(signal instanceof AbortSignal)) {
        throw new TypeError('The signal is not an AbortSignal.');
      }
      document.createDocumentFragment().querySelector(selectors); // Throws a SyntaxError if they are invalid.
      if (signal?.aborted) return;
      const watcher = { root: this, selectors, callback, controllers: new Map(), stopped: false };
      watchers.add(watcher);
      signal?.addEventListener('abort', () => stopWatcher(watcher, signal.reason), { once: true });
      requestFrame();
    },
  };
  Object.defineProperty(watchSelector, 'length', { value: 2, configurable: true });

  for (const { prototype } of [Document, ShadowRoot, Element]) {
    Object.defineProperty(prototype, 'watchSelector',
      { value: watchSelector, writable: true, enumerable: true, configurable: true });
    // As with append(), a page's own watchSelector() still works in attributes such as onclick.
    if (!Object.hasOwn(prototype, Symbol.unscopables)) {
      Object.defineProperty(prototype, Symbol.unscopables, { value: Object.create(null), configurable: true });
    }
    prototype[Symbol.unscopables].watchSelector = true;
  }
})();
