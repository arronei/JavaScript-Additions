# Calmer events

**Stage 0: Proposal.** [What the stages mean](../process/)

Debouncing and throttling, built in to `addEventListener()`:

```js
// Search once typing has stopped for 300 milliseconds.
search.addEventListener("input", runSearch, { debounce: 300 });

// Update right away, then at most every 100 milliseconds, ending with the latest event.
window.addEventListener("scroll", updateBar, { throttle: 100 });

// Save on the first click, and ignore the rest until clicks have stopped for half a second.
button.addEventListener("click", save, { debounce: { wait: 500, edge: "leading" } });
```

- `edge` is `"leading"`, `"trailing"`, or `"both"`: run at the start of the burst, at its end, or both. The default is
  `"trailing"` for `debounce` and `"both"` for `throttle`.
- In a delayed call, `event.currentTarget` and `event.target` are still right. In a wrapper around `setTimeout()`,
  `currentTarget` is null, and in a shadow tree `target` is wrong or null.
- `preventDefault()` does nothing in a listener with a limit, as in a passive one, because it would miss some events. Add a
  second listener, with no limit, to prevent the default action.
- Removing the listener, or aborting its `signal`, drops a call that is waiting. With `once`, the listener is removed when
  it first runs.
- A waiting call is lost if the user leaves the page. The spec shows
  [how to save before that](https://arronei.github.io/JavaScript-Additions/calmer-events/spec/#leaving).
- The limit belongs to the listener, so a listener on a form has one limit for all its fields.
- Using both options, or `passive: false` with either, is an error.
- Browsers without the feature ignore the options, and run the listener for every event.
- Left for later, each with a sketch in the spec: a limit for any function, running a waiting call early, and a longest wait.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=calmer-events), and the [patch file](patch/calmer-events.patch). |

| Demo | What it's for |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported, 14 checks read NOT SUPPORTED, and the one check of behavior the feature mustn't change reads UNCHANGED. |
| [Polyfill demo](polyfill/demo.html) | Type or move the pointer, and see when listeners with and without a limit run, in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Calmer events](https://github.com/arronei/JavaScript-Additions/tree/main/calmer-events) by Arron Eicholz
