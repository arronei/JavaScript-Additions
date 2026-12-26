# Try Calmer events in Chromium

This folder holds a Chromium patch that implements [Calmer events](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`calmer-events.patch`](calmer-events.patch) · <a href="calmer-events.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/JavaScript-Additions/diff/?patch=calmer-events), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | Verified 2026-12-26: it applied, built, and passed 9 of 9 tests |
| Runtime flag | `CalmerEvents` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 9/9 web test files (the proposal's 7 and the patch's 2) and 4/4 unit tests on Chromium dc3b9634bb, built with every other patch, with every experimental feature on. The unit tests ran with a local edit that isn't in this patch: it sets the network state before the test page starts, because of a startup crash that comes from another patch. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: The AddressSanitizer check hasn't been run yet. It comes with a later full build. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 434 existing Chromium tests (DOM events, touch events, the navigate event and form submission) give the same results with every proposal on and with every proposal off. In both, 8 fail that Chromium expects to pass, and 1 passes that it expects to fail. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.events, 3 pages: -0.1% overall with the feature on, medians of 5 runs of each, in the same build. The runs with it off also had every other JavaScript Additions feature off. Not compared with a build without the patch. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

`debounce` and `throttle` options for `addEventListener()` make a listener run less often: after a burst of events ends, or at most once in each period.

- **API:** `addEventListener(type, listener, { debounce })` or `{ throttle }`, with a wait in milliseconds or `{ wait, edge }`, where `edge` is `"leading"`, `"trailing"` or `"both"`.
- **One limit per listener:** each registered listener has a timer of its own (`core/dom/events/event_rate_limiter.{h,cc}`), made only when a limit is given. `once` removes the listener when it first runs.
- **Delayed calls:** the event's type, target, `currentTarget`, `relatedTarget`, phase, path, touch lists and pointer event lists are copied when it reaches the listener, applied for the call, and put back after it.
- **Not a dispatch:** in a delayed call the event can't be dispatched or initialized again, and `NavigateEvent.intercept()` and `SubmitEvent.respondWith()` throw, because the dispatch is over: `Event::IsBeingDispatched()` is false, and `HasDispatchState()` is for code that needs the phase and path.
- **Always passive:** limited listeners never block scrolling, also in the compositor's touch and wheel regions.
- **Lifetime:** a waiting call keeps its target alive. It is dropped when the listener is removed or its document goes away. If its node has moved to another document, the first event there also drops it, and the listener starts fresh. The wait stops while a page is frozen, for example in the back/forward cache.
- **Worklets:** the options throw `NotSupportedError`.
- **Cost without a limit:** one null check of a field in an object that the loop has just read, and nothing else for each listener that runs. Adding a listener checks two flags, and only if options are given. In 3 pages of `blink_perf.events`, turning it and the other JavaScript Additions on or off makes no measurable difference (-0.1% overall, medians of 5 runs).

### Not implemented yet

- **Speed against Chromium without the patch** isn't measured. The null check and the larger listener are there with the feature on and off, so the comparison above doesn't show their cost.
- **Memory:** every registered listener grows by one compressed pointer, which is up to 8 bytes with alignment, also without a limit.
- **SVG `use`:** each instance of an element in a `use` tree has a limit of its own. If the tree is built again, its waiting calls are dropped and its listeners start fresh.
- **Coalesced and predicted events** are shared with the event, not copied. If script dispatches the same `PointerEvent` on another node before the wait ends, their targets in the delayed call are the new node.
- **`InputEvent.getTargetRanges()`** is empty in a delayed call, as it is after any dispatch.
- **Long animation frames:** a delayed call reports the event's original time, so `firstUIEventTimestamp` can be earlier than the frame by the whole wait.
- **Hidden pages:** the timer is throttled as other timers are, so delayed calls can be late there.
- **Not covered by a test:** the back/forward cache itself. A unit test covers freezing a page, which it uses.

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
git fetch origin dc3b9634bb4664b52211370ae928274251ffc280
git checkout -b incubator/calmer-events dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/calmer-events.patch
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
- `third_party/blink/renderer/bindings/core/v8/js_event_listener.cc`
- `third_party/blink/renderer/bindings/core/v8/js_event_listener.h`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/dom/build.gni`
- `third_party/blink/renderer/core/dom/events/add_event_listener_options.idl`
- `third_party/blink/renderer/core/dom/events/add_event_listener_options_resolved.h`
- `third_party/blink/renderer/core/dom/events/custom_event.cc`
- `third_party/blink/renderer/core/dom/events/event.cc`
- `third_party/blink/renderer/core/dom/events/event.h`
- `third_party/blink/renderer/core/dom/events/event_dispatch_state.cc`
- `third_party/blink/renderer/core/dom/events/event_dispatch_state.h`
- `third_party/blink/renderer/core/dom/events/event_listener_map.cc`
- `third_party/blink/renderer/core/dom/events/event_path.h`
- `third_party/blink/renderer/core/dom/events/event_rate_limit.h`
- `third_party/blink/renderer/core/dom/events/event_rate_limit_options.idl`
- `third_party/blink/renderer/core/dom/events/event_rate_limiter.cc`
- `third_party/blink/renderer/core/dom/events/event_rate_limiter.h`
- `third_party/blink/renderer/core/dom/events/event_rate_limiter_test.cc`
- `third_party/blink/renderer/core/dom/events/event_target.cc`
- `third_party/blink/renderer/core/dom/events/event_target.h`
- `third_party/blink/renderer/core/dom/events/event_target.idl`
- `third_party/blink/renderer/core/dom/events/registered_event_listener.cc`
- `third_party/blink/renderer/core/dom/events/registered_event_listener.h`
- `third_party/blink/renderer/core/events/composition_event.cc`
- `third_party/blink/renderer/core/events/keyboard_event.cc`
- `third_party/blink/renderer/core/events/message_event.cc`
- `third_party/blink/renderer/core/events/mouse_event.cc`
- `third_party/blink/renderer/core/events/text_event.cc`
- `third_party/blink/renderer/core/events/ui_event.cc`
- `third_party/blink/renderer/modules/storage/storage_event.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/calmer-events/README.md`
- `third_party/blink/web_tests/wpt_internal/calmer-events/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/calmer-events/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/calmer-events/debounce.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/delayed-calls.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/documents.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/edge-cases.https.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/options.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/prevent-default.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/removing.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/resources/calmer.js`
- `third_party/blink/web_tests/wpt_internal/calmer-events/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/resources/worker.js`
- `third_party/blink/web_tests/wpt_internal/calmer-events/resources/worklet.js`
- `third_party/blink/web_tests/wpt_internal/calmer-events/throttle.html`
- `third_party/blink/web_tests/wpt_internal/calmer-events/worklet.https.html`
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
out/Default/chrome --enable-blink-features=CalmerEvents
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=CalmerEvents node tools/run-tests.mjs calmer-events
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/calmer-events/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=CalmerEvents wpt_internal/calmer-events
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/JavaScript-Additions/issues) with "calmer-events patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/JavaScript-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Calmer events](https://github.com/arronei/JavaScript-Additions/tree/main/calmer-events) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
