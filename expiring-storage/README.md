# Expiring storage

**Stage 0: Proposal.** [What the stages mean](../process/)

A time limit for items in `localStorage` and `sessionStorage`. Once it has passed, the item is gone, in every tab.

```js
// Keep the draft for an hour.
localStorage.setItem("draft", text, { maxAge: 3600 });

// Keep a notice until the event it is about is over.
localStorage.setItem("notice", "Doors open at 7", { expires: new Date("2030-06-01T22:00Z") });

localStorage.getItem("draft"); // the text, and null after an hour
```

- `maxAge` is in seconds, and `expires` is a moment, as in `cookieStore.set()`. Giving both is an error.
- Storing an item again replaces its limit. Storing it without one removes the limit.
- A limit of zero, or one in the past, removes the item.
- Expiry is silent: no `storage` event fires. A page that shows an item has to look again.
- Expired items are gone from `length`, `key()`, and `Object.keys()` too, and browsers should remove them from the disk
  even if the site is never visited again.
- **Browsers without the feature ignore the limit and keep the item forever.** The spec shows how to
  [check for support](https://arronei.github.io/JavaScript-Additions/expiring-storage/spec/#example-detection).
- Left for later, each with a sketch in the spec: reading an item's limit, limits that restart on each read, and other
  kinds of storage.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior, and one check by eye for what script can't do. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=expiring-storage), and the [patch file](patch/expiring-storage.patch). |

| Demo | What it's for |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported; 10 automated checks read NOT SUPPORTED, the check of behavior the feature mustn't change reads UNCHANGED, and the check by eye and its button are disabled. |
| [Polyfill demo](polyfill/demo.html) | Store items with a limit and watch them expire, in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Expiring storage](https://github.com/arronei/JavaScript-Additions/tree/main/expiring-storage) by Arron Eicholz
