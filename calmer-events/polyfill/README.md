# Calmer events polyfill

A working JavaScript implementation of [Calmer Events](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [calmer-events.js](calmer-events.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports the options natively. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): see when listeners with and without a limit run. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests of the polyfill. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="calmer-events.js"></script>
<script>
  search.addEventListener("input", runSearch, { debounce: 300 });
</script>
```

Load it before any script that adds listeners. It works in a worker too, with `importScripts()`.

## How it works

It replaces `addEventListener()` and `removeEventListener()`. A listener with a limit goes to the browser as a wrapper,
which decides whether to call the page's callback now, later, or not at all.

When a call is delayed, the wrapper keeps a copy of what the event says, such as its `target` and `currentTarget`. During
the call, properties on the event object itself give those values. They are removed after it.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
node tools/run-polyfill-tests.mjs calmer-events
```

All 13 tests pass in Chromium.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 1.2 In user agents without this specification | the feature detection at the top |
| 2.1 Additions to `AddEventListenerOptions` | `toOptions`, `toLimit`, `toWait` |
| 2.2 Reading the options | `getRateLimit`, and the new `addEventListener()` |
| 3.1 When an event reaches the listener | `listener.wrapper`, `limitEvent` |
| 3.2 When the time is up | `startTimer`, `endWait` |
| 3.3 Delayed calls | `copyState`, `runDelayedCall`, and the new `dispatchEvent()` |
| 3.4 Removing a listener that is waiting | `remove` |

## Where the polyfill differs from the spec

1. **A callback that already has no limit** can be added again with one, and then runs twice for an event. A page can't
   ask which listeners there are, and the polyfill only knows the ones with a limit.
2. **Workers and frames** each need to load the polyfill themselves.
3. **Waits over 2<sup>31</sup> − 1 milliseconds**, some 25 days, are cut to that, the most `setTimeout()` can take.
4. **`document.open()`** removes every listener, and the polyfill doesn't notice. A waiting call still comes, and a
   callback that had a limit can't be added again until it is removed.
5. **`window.event`** is the delayed call's event in listeners that the browser itself runs during that call, for example
   for `element.click()`.
6. **A frozen event** can't be given its values back, so its delayed call is lost and an error is reported.
7. **A node that comes from a frame** loses its listeners with a limit when the frame goes away, because their wrappers
   belong to the frame.
8. **Short waits** can be stretched to 4 milliseconds, as `setTimeout()` does in long chains.
9. **Options that the polyfill doesn't know**, such as ones that browsers add later, are not passed on.
10. **Developer tools** show the wrapper in place of the page's function.

The first and the seventh each make a conformance test fail: see [expected-failures.json](expected-failures.json).

## Notes for browser engines

- **Cost.** A listener without a limit needs one check of a null pointer, so keep the limit, timer, and waiting call in
  a separate object that only limited listeners have.
- **Timers.** With `debounce`, don't cancel and post a task for each event. Remember when the last event came, and
  when the task runs, post it again for the time that is left.
- **Scrolling.** Treat a listener with a limit as passive everywhere, such as in the regions that make the compositor
  wait for touch and wheel listeners.
- **Memory.** The waiting call holds one event and its path. Trace them from the listener, and keep the target alive while the
  timer runs.
- **Pages in the back/forward cache.** Use a timer that stops with the page.
