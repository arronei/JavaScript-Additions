# SelectorObserver polyfill

A working JavaScript implementation of [Selector Observer](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [selector-observer.js](selector-observer.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has a `SelectorObserver`. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): a board and a form, watched by two observers. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests of the polyfill. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="selector-observer.js"></script>
<script>
  const observer = new SelectorObserver((changes) => { … });
  observer.observe(document, ".tooltip", { subtree: true });
</script>
```

Load it before any script that uses it.

## How it works

While anything is observed, the polyfill calls `querySelectorAll()` or `matches()` for every registration in every
frame, and compares the result with the last one. There is no cheaper way for script to notice every state.

A check has to run after the page's animation frame callbacks and before the frame is drawn. The polyfill asks for an
animation frame, and in it starts to observe the root element with a `ResizeObserver`, whose callback runs at that point.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
node tools/run-polyfill-tests.mjs selector-observer
```

All 9 tests pass in Chromium.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 Model | the objects in `state.registrations`, and `active` |
| 2.1 Which elements match | `currentMatches` |
| 2.2 Checking for changes | `checkASelectorObserver`, `notifySelectorObservers`, `createEntry` |
| 3.1 to 3.3 The interface, observing, and stopping | `SelectorObserver` |
| 3.4 Entries | `SelectorObserverEntry` |
| 3.5 Lifetime | `active`, `observersOf`, `holding`, and `isDone` |
| 4 Changes to other standards | `schedule`, `check` |

## Where the polyfill differs from the spec

1. **Cost.** It searches the targets in every frame, even when nothing has changed. A browser only has to look when
   something that a selector depends on has changed.
2. **Timing.** Checks run after the browser has updated layout, not before. What a callback changes is still laid out
   and drawn in the same frame. Resize observers can hear about a size from before a callback changed it, and then about
   the new one. If the root element has no size, for example with `display: none`, checks run one frame later.
3. **Resize observers on the root element.** If a callback changes the size of the root element while the page observes
   that too, the page gets a "ResizeObserver loop" error event, and its callback runs in the next frame.
4. **Other documents.** A target in a frame is checked when the page that loaded the polyfill draws a frame, not when its
   own document does. Targets in several documents share one call.
5. **The first `observe()`.** When it's called in an animation frame callback, and nothing else is observed, the first check
   runs in the next frame, not in the same one. Asking the resize observer at once would cause a "ResizeObserver loop"
   error when `observe()` is called in a resize observer's callback.
6. **Microtasks between observers.** All checks run in one resize observer callback, so promise callbacks run after the last
   observer, not after each.

Two conformance tests fail because of 5 and 6. They're listed in [expected-failures.json](expected-failures.json).

## Notes for browser engines

- **Finding what changed.** Treat observed selectors like the selectors of a style sheet: put them in the rule sets that
  drive style invalidation, and mark a registration as needing a check when an invalidation set for it matches. With
  nothing marked, a frame costs nothing.
- **Checking.** `:has()`, `:nth-child()`, and sibling combinators can fall back to checking the whole target.
- **Asking for a frame.** A change that affects a registration has to schedule a frame, even if it draws nothing.
- **Matching.** Use the mode that `querySelectorAll()` uses, in which links count as unvisited.
- **Memory.** Hold targets weakly, and keep the observer alive from its targets, as for `MutationObserver`. The last
  matches have to be held strongly until the next check, so that elements that were removed can be reported, also when
  the target itself is gone.
- **Moves.** Compare sets of elements, not the list of insertions and removals, so a move reports nothing.
