# Watching for elements polyfill

A working JavaScript implementation of [Watching for Elements](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [watch-selector.js](watch-selector.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has the method. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): a list, checked boxes, and a popover, with a log of what the watchers saw. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests of the polyfill. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="watch-selector.js"></script>
<script>
  document.watchSelector(".tooltip", (element, signal) => {
    element.addEventListener("pointerenter", showTip, { signal });
  });
</script>
```

## How it works

While there are watchers, the polyfill looks at all of them in every frame: it queries each selector, and compares the
result with the elements it reported before. Nothing tells script that a state such as `:checked` has changed, so it
can't wait for something to happen first.

The moment is that of a `ResizeObserver`. An animation frame callback starts to observe the root element, which makes the
browser call the observer in the same frame, after every animation frame callback and before the page is painted.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
node tools/run-polyfill-tests.mjs watch-selector
```

All 10 tests pass in Chromium. The [conformance tests](../tests/) also run with the polyfill:

```sh
node tools/run-tests.mjs --polyfill watch-selector
```

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 The API | the checks at the start of `watchSelector`, and the loop at the end that adds it to the prototypes |
| 2.1 Watchers | `watchers`, `isInPage`, `queryMatches`, `isMatch` |
| 2.2 Starting to watch | `watchSelector`, `stopWatcher` |
| 3.1 Updating the watchers | `requestFrame`, `updateAll`, `updateWatcher` |

## Where the polyfill differs from the spec

1. **Resize observers** can run before the callbacks. The spec updates watchers before layout, and script has no such
   moment.
2. **Microtasks**, such as what follows an `await`, run after all the callbacks of an update. In a browser they run after
   each one.
3. **The first watcher**, when it's made in an animation frame callback, is updated in the next frame, not in the same one.
4. **It keeps the browser drawing frames** while anything is watched, and queries every selector in each. A browser looks
   only at what changed.
5. **A watcher keeps its root alive** until it is stopped.
6. **Stopping** is an ordinary `abort` listener on the signal, so listeners added before it run first, and
   `event.stopImmediatePropagation()` in one of them keeps the watcher going.
7. **Other windows.** Only elements of the window that loaded the polyfill have the method.

### Expected failures in the conformance tests

[expected-failures.json](expected-failures.json) lists three subtests, for the first three differences above:

- before-layout.html, "callbacks run before layout, so a resize observer sees only what they made of the element"
- callbacks.html, "microtasks run after each callback"
- scheduling.html, "a watcher made in an animation frame callback is updated in that frame"

## Notes for browser engines

- **Where.** Update watchers after the animation frame callbacks and before the style and layout update. Schedule a
  frame when a watcher is made, and when a change could affect a watched selector.
- **What to look at.** Collect the features of watched selectors (classes, IDs, attributes, and states) as style rules
  do, and use the same invalidation to mark elements whose match might have changed. Test only the marked elements and
  those that were added, and check those reported before that were removed.
- **Elements that aren't rendered.** Elements in a `display: none` subtree are reported too, so the marks can't rely on
  computed styles being up to date there.
- **`:has()`.** Its invalidation walks outward from each change. Measure this first.
- **Signals.** Create the `AbortController` and its signal when script first reads the callback's second argument, if the
  bindings allow it. Removing many listeners through signals is slow today.
- **Memory.** The document's list shouldn't keep a watcher's root alive. Trace from the root to its watchers instead.
