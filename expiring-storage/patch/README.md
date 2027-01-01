# Try Expiring storage in Chromium

This folder holds a Chromium patch that implements [Expiring storage](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`expiring-storage.patch`](expiring-storage.patch) · <a href="expiring-storage.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/JavaScript-Additions/diff/?patch=expiring-storage), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2027-01-01: it applied, built, and passed 76 of 76 tests |
| Runtime flag | `ExpiringStorage` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 76/76 proposal tests; web_tests: All 8 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: All 87 tests ran as expected. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 79 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom 0% overall (slowest story select_open_picker_html_1 1.7%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Items in `localStorage` and `sessionStorage` can be stored with a time limit, after which they are gone in every document.

- **API:** `setItem(key, value, { maxAge })` (seconds from now) or `setItem(key, value, { expires })` (milliseconds since the epoch, or a `Date`), through a new `StorageItemOptions` dictionary. The three-argument `setItem()` overload takes `any` and converts it to the dictionary only when `ExpiringStorage` is on; with it off the third argument is ignored, as before, and `setItem.length` stays 2.
- **Validation:** giving both options, a `maxAge` that isn't finite or is out of range (`[EnforceRange] long long`), a non-finite `expires`, or a third argument that isn't an object, null or undefined throws a `TypeError` and leaves the item alone.
- **Behavior:** a limit of zero or in the past removes the item; storing an item again replaces its limit, and storing it with no limit (also through a property) removes the limit.
- **Reading:** `getItem()`, `length`, `key()`, property access, `in`, `Object.keys()` and property descriptors leave out expired items, all with one clock reading per call: the current time is `Date.now()`'s value, read from the same clamped clock V8 uses, so a fractional `expires` passes at the next whole millisecond.
- **Events:** expiry fires no `storage` event; an expired item is `null` as the old value; a change of limit alone, or removing an expired item, fires nothing; `clear()` fires nothing when every item has expired.
- **Storage:** the expiry time is kept in front of the stored value (`U+0001`, time, `U+0001`, value; a value with no limit is stored exactly as given), so it persists across restarts, is shared by every document and process of the origin, is copied with `sessionStorage` to a new window, and is always written together with the value.

### Not implemented yet

- **Browser process:** the limit lives inside the stored value, because the browser-process storage (`components/services/storage/dom_storage`) isn't in this checkout. So:
  - expired items are removed only by a later write from a page of the origin (`setItem()` that hits the quota, `clear()`), not by the browser soon after they expire, nor at startup (spec: *should*, #removing-expired-items);
  - the expiry time counts toward the quota, about 15 to 25 characters per item with a limit (spec: *must not*, #limits);
  - DevTools' item list (`getDOMStorageItems`) shows decoded, live values, but its live `domStorageItemUpdated` events (`StorageNamespace::DidDispatchStorageEvent`) carry the raw prefixed values, and editing an item in DevTools removes its limit; extensions and browsing-data tools see the raw stored string.
- **Turning the flag off** after storing items with limits shows the raw prefixed values to pages, and the limits stop applying.
- **Ambiguous values:** a value stored with no limit that is shaped exactly like `U+0001<number>U+0001…` (by any build) is read as having that limit.
- **Events read the clock on arrival:** another document decides whether the old value had expired when the change reaches it, not when it was made, so an old value whose limit passed in between is reported as `null`, and a limit-only change can then fire an event.
- **Performance:** `length`, `key()` and the property names scan every item (linear), so a loop over `key()` is quadratic with the feature on. The perf check (`blink_perf.dom`) doesn't exercise Web Storage, so it won't show this.
- **Not tested:** limits surviving a browser restart (manual test only, skipped by the runner).
- **IDL differs from the spec:** the spec declares one `setItem(key, value, optional StorageItemOptions options = {})` and a separate two-argument named setter.
  - The patch keeps the existing `setter void setItem(key, value)` and adds an ungated `setItem(key, value, any options)` overload, converted to `StorageItemOptions` in C++ only when `ExpiringStorage` is on, so that a third argument is still ignored with the flag off.
  - With the flag on this isn't observable: `setItem.length` is 2, and undefined, null and other primitives convert as the dictionary would.
- **Clock:** the current time comes from `gin::V8Platform::Get()->CurrentClockTimeMilliseconds()`, the clamped clock V8's `Date.now()` reads, so it matches `Date.now()` in the same process.
  - Two documents in different processes can disagree by 1 ms near a millisecond boundary, because each process's clamper has its own secret.
  - There is no guard for a clock that goes back and no longest limit, as the spec now decides (#alt-clock, #alt-longest).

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
git checkout -b incubator/expiring-storage 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/expiring-storage.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other JavaScript Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable JavaScript Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/bindings/generated_in_modules.gni`
- `third_party/blink/renderer/modules/storage/BUILD.gn`
- `third_party/blink/renderer/modules/storage/DEPS`
- `third_party/blink/renderer/modules/storage/storage.idl`
- `third_party/blink/renderer/modules/storage/storage_area.cc`
- `third_party/blink/renderer/modules/storage/storage_area.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/README.md`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/documents.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/events.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/idl.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/limits.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/manual/restart-manual.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/options.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/other-methods.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/resources/frame.html`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/resources/storage.js`
- `third_party/blink/web_tests/wpt_internal/expiring-storage/storing-again.html`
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
out/Default/chrome --enable-blink-features=ExpiringStorage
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ExpiringStorage node tools/run-tests.mjs expiring-storage
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/expiring-storage/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ExpiringStorage wpt_internal/expiring-storage
```

## Changes since the last patch

Updated for the new spec and tests.

- **Clock:** the current time is now `Date.now()`'s value, read from gin's clamped clock (`gin::V8Platform::CurrentClockTimeMilliseconds()`), as #limits now says; `edge-cases.html` checks a fractional `expires` against it.
- **Tests:** the proposal's tests are copied again, byte for byte; `documents.html`, `events.html`, `limits.html` and `storing-again.html` now carry the long timeout themselves, so the patch no longer lists them in `SlowTests`.
- **Gaps:** lists the difference between the spec's IDL and the patch's ungated `any` overload.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/JavaScript-Additions/issues) with "expiring-storage patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/JavaScript-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Expiring storage](https://github.com/arronei/JavaScript-Additions/tree/main/expiring-storage) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
