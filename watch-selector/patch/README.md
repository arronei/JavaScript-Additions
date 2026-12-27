# Try Watching for elements in Chromium

This folder holds a Chromium patch that implements [Watching for elements](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`watch-selector.patch`](watch-selector.patch) · <a href="watch-selector.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/JavaScript-Additions/diff/?patch=watch-selector), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-27: it applied, built, and passed 117 of 117 tests |
| Runtime flag | `WatchSelector` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 117/117 proposal tests; web_tests: All 11 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 256 tests ran as expected, 6 didn't: 4 of them also fail without the feature. New failures: webexposed/element-instance-property-listing.html, webexposed/global-interface-listing.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 245 tests ran as expected, 6 didn't: 4 of them also fail without the feature. New failures: webexposed/element-instance-property-listing.html, webexposed/global-interface-listing.html | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

`watchSelector()` on `Document`, `ShadowRoot` and `Element` calls back for each element that matches a selector, now or later, with an `AbortSignal` that aborts when the element stops matching.

- **API:** `root.watchSelector(selectors, callback, { signal })`, with any selector that `querySelectorAll()` takes.
- **Timing:** each page checks once per frame, after the animation frame callbacks and before style and layout. A change that draws nothing still causes a frame.
- **Lifetime:** a watcher doesn't keep its root alive, and it stops when its signal aborts or its document goes away.
- **Shared code:** `core/dom/selector_watch.{h,cc}` keeps one list, in creation order, of watchers and observers, and is byte-identical in the `watchSelector()` and `SelectorObserver` patches, so either applies alone and both stack.
- **What causes a check:** hooks in the existing style invalidation calls (class, ID, attribute, pseudo-class state), child list changes, `designMode`, moves between documents and document shutdown. Each compares the change with the names and states in the selector, and asks for a frame.
- **Feature off:** the hooks only read one static flag, which is set when script first watches a selector.
- **Bindings:** the method is `[Unscopable]`. The bindings generator now leaves an unscopable name out of `@@unscopables` while its runtime feature is off.

### Not implemented yet

- **Cost of a check:** a change that a selector can depend on makes that selector search its whole root again in the next frame, as `querySelectorAll()` does. There is no invalidation per element, so any element added or removed in the document causes a search for each watched root in it.
- **States whose changes nothing in Blink announces** (a few pseudo-classes outside `CSSSelector::SupportsPseudoStateChange()`) are checked in every frame that happens, and don't cause a frame.
- **SVG:** a change to an attribute's `baseVal` is noticed only where Blink already invalidates style for it.
- **Many watchers on a large page can be slow:** each watcher that a change can affect searches its whole root again, so the cost of a frame grows with the number of watchers times the number of elements. `benchmark.html`, next to this patch, measures it, with `:has()` compared to simple selectors.
- **WPT:** `external/wpt/dom/idlharness.window.js` gets three new failures (`Document`, `Element` and `ShadowRoot`: `@@unscopables`), because WPT's copy of the DOM IDL doesn't have `watchSelector()`. The patch records them in that test's expected results.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
git checkout -b incubator/watch-selector 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/watch-selector.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other JavaScript Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable JavaScript Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/bindings/scripts/bind_gen/codegen_expr.py`
- `third_party/blink/renderer/bindings/scripts/bind_gen/interface.py`
- `third_party/blink/renderer/core/css/selector_query.cc`
- `third_party/blink/renderer/core/css/selector_query.h`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/dom/build.gni`
- `third_party/blink/renderer/core/dom/container_node.cc`
- `third_party/blink/renderer/core/dom/container_node.h`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/scripted_animation_controller.cc`
- `third_party/blink/renderer/core/dom/selector_watch.cc`
- `third_party/blink/renderer/core/dom/selector_watch.h`
- `third_party/blink/renderer/core/dom/selector_watcher.cc`
- `third_party/blink/renderer/core/dom/selector_watcher.h`
- `third_party/blink/renderer/core/dom/tree_scope_adopter.cc`
- `third_party/blink/renderer/core/dom/watch_selector.idl`
- `third_party/blink/renderer/core/dom/watch_selector_callback.idl`
- `third_party/blink/renderer/core/dom/watch_selector_options.idl`
- `third_party/blink/renderer/core/page/page_animator.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/external/wpt/dom/idlharness.window_exclude=Node-expected.txt`
- `third_party/blink/web_tests/webexposed/element-instance-property-listing-expected.txt`
- `third_party/blink/web_tests/webexposed/global-interface-listing-expected.txt`
- `third_party/blink/web_tests/wpt_internal/watch-selector/README.md`
- `third_party/blink/web_tests/wpt_internal/watch-selector/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/watch-selector/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/watch-selector/before-layout.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/callbacks.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/exceptions.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/idl.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/reporting.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/resources/watch.js`
- `third_party/blink/web_tests/wpt_internal/watch-selector/scheduling.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/selectors.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/shadow-trees.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/states.html`
- `third_party/blink/web_tests/wpt_internal/watch-selector/stopping.html`
- `tools/metrics/histograms/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable JavaScript Additions**, set it to Enabled, and restart. That one switch turns on every JavaScript Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=WatchSelector
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=WatchSelector node tools/run-tests.mjs watch-selector
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/watch-selector/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=WatchSelector wpt_internal/watch-selector
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/JavaScript-Additions/issues) with "watch-selector patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/JavaScript-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Watching for elements](https://github.com/arronei/JavaScript-Additions/tree/main/watch-selector) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
