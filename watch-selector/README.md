# Watching for elements

**Stage 0: Proposal.** [What the stages mean](../process/)

`watchSelector()` runs a function for each element that matches a selector, whether it's on the page already or added
later:

```js
document.watchSelector(".tooltip", (element, signal) => {
  element.addEventListener("pointerenter", showTip, { signal });
});

// States work too. This runs each time a menu opens, and the signal aborts when it closes.
document.watchSelector(".menu:popover-open", (menu, signal) => {
  window.addEventListener("resize", () => place(menu), { signal });
});
```

- Each element comes with an `AbortSignal`. It aborts when the element is removed or stops matching, so listeners and
  requests that were given the signal clean themselves up.
- Every selector that `querySelectorAll()` takes works, including states such as `:checked` and `:popover-open`, which
  `MutationObserver` never reports.
- Watchers are updated once per frame, before the page is painted. An element that is only moved isn't reported, and
  neither is one that comes and goes within a frame.
- Documents, shadow roots, and elements have the method. It reports what is inside them, but not what is in the shadow
  trees of the elements there.
- Pass a signal as `{ signal }` to stop watching. That aborts the signal of every element too.
- Pages in background tabs wait until they are shown.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=watch-selector), and the [patch file](patch/watch-selector.patch). |

| Demo | What it's for |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported, 11 checks read NOT SUPPORTED, and the one check of behavior the feature mustn't change reads UNCHANGED. |
| [Polyfill demo](polyfill/demo.html) | Watch a list that changes, checked boxes, and an open popover in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Watching for elements](https://github.com/arronei/JavaScript-Additions/tree/main/watch-selector) by Arron Eicholz
