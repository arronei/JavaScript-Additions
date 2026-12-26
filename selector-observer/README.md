# SelectorObserver

**Stage 0: Proposal.** [What the stages mean](../process/)

Tells a page when elements start or stop matching CSS selectors, with every change in one call.

```js
const observer = new SelectorObserver((changes) => {
  for (const { target, selector, matches } of changes) {
    // target started or stopped matching selector.
  }
});

observer.observe(board, ".todo", { subtree: true }); // board, and everything inside it
observer.observe(board, ".done", { subtree: true });
observer.observe(form, ":invalid");                  // just this form
```

- Any selector works, including states such as `:popover-open` and `:invalid`, which `MutationObserver` can't see.
- Checks run once per frame, before the page is drawn. An element that comes and goes in between, or moves inside the
  target, isn't reported.
- Elements that already match are reported at the first check.
- What stopped matching comes before what started.
- `unobserve()` and `disconnect()` stop it at once, and report nothing.
- It builds on Keith Cirkel's 2024 [SelectorObserver proposal](https://github.com/whatwg/dom/issues/1285), and defines
  what that leaves open. The spec lists
  [the differences](https://arronei.github.io/JavaScript-Additions/selector-observer/spec/#alt-prior-art).
- It overlaps with [`watchSelector()`](../watch-selector/), a method that is a separate proposal. The spec
  [compares them](https://arronei.github.io/JavaScript-Additions/selector-observer/spec/#watch-selector).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior, and one check by eye. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=selector-observer), and the [patch file](patch/selector-observer.patch). |

| Demo | What it's for |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported, all 10 automated checks read NOT SUPPORTED, and the check by eye is disabled. |
| [Polyfill demo](polyfill/demo.html) | Move cards on a board whose counts keep themselves right, and see each call, in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [SelectorObserver](https://github.com/arronei/JavaScript-Additions/tree/main/selector-observer) by Arron Eicholz
