# Try Forms as objects in Chromium

This folder holds a Chromium patch that implements [Forms as objects](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`form-objects.patch`](form-objects.patch) · <a href="form-objects.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/JavaScript-Additions/diff/?patch=form-objects), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 145 of 145 tests |
| Runtime flag | `FormObjects` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 145/145 proposal tests; web_tests: All 5 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: All 97 tests ran as expected. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 92 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.dom -0.2% overall (slowest story select_open_picker_html_1 1.5%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `form.toObject()` and `form.fillFrom(data)` to `HTMLFormElement`: reading a form into a plain object and filling it back.

- **API:** `toObject()` returns a new plain object; `fillFrom(data)` takes an object and returns `undefined`. Both are Web IDL methods gated with `[RuntimeEnabled=FormObjects]`, and work from `HTMLFormElement.prototype` when a control named `toObject` or `fillFrom` hides them.
- **Reading:** the entry list is built as for a JSON form submission (UTF-8, no submitter): `a[b]` is a key, `a[0]` an index, `a[]` always an array, array gaps are `null`, number and range inputs give numbers (or `null` when empty), and a checkbox with no `value` attribute gives `true` or `false`.
- **Reading:** a `formdata` event fires first; the listener sees an empty entry for each unchecked boolean checkbox and can delete or replace it, and entries it adds or replaces are strings. Calling `toObject()` from the listener throws `InvalidStateError`.
- **Reading:** chosen files are `File` objects, and the `File` that HTML makes for a file input with no file gives `null` (a look-alike file a listener adds stays a `File`); controls inside a `datalist` are left out, keys are defined as own properties (so `__proto__` is safe), and more than 1,000,000 array gaps throw a `RangeError`.
- **Reading:** a group of checkboxes with a `value`, radio buttons or `select`s (grouped by path, skipping disabled, unnamed and `datalist` controls) with nothing checked and no enabled option selected gives `[]` when a name ends in `[]` or a `select` has `multiple`, and `null` otherwise. Groups are worked out before `formdata` fires and added after all entries, only where the object has no value yet.
- **Filling:** all of the data is read first (own properties only, arrays by index up to their starting length), so a throwing getter changes nothing; controls are grouped by the keys of their names before the data is read, and judged by their state after.
- **Filling:** radio buttons, checkboxes and `select` options take the values that match them, then text controls take the rest in order; `null` clears (a single `select` only when it has a selected, enabled option), a value a field can't hold (bad number, date or color) is skipped, and a lone boolean checks or unchecks every checkbox of the name.
- **Filling:** `fillFrom()` has `[CEReactions]`, so custom element reactions (such as those of elements cloned into `selectedcontent`) run when it is done.
- **Filling:** values are set through the IDL setter paths (`value`, `checked`, `selected`), so controls become dirty, values are sanitized and validity updates, but no `input` or `change` event fires and user validity is untouched.
- **Filling:** hidden inputs, file inputs and form-associated custom elements are never changed but take their share of the values; buttons are ignored; disabled controls are filled unless an enabled control shares the name.

### Not implemented yet

- `toObject()` builds its own copy of HTML's entry-list loop (it needs each control's entries before `formdata` fires), so other patches that change `HTMLFormElement::ConstructEntryList()` (linked-form-controls, collector-element) aren't reflected in `toObject()` when stacked.
- A Proxy of an array is read as an object in `fillFrom()` (V8's `IsArray()` doesn't see through proxies as ECMAScript's `IsArray` does), and a revoked Proxy throws from `HasOwnProperty` rather than from `IsArray` (still a `TypeError`).
- The array-gap limit (1,000,000 in total) is arbitrary, as the spec allows.
- A control name with an unpaired surrogate doesn't match its entry, so a number input with such a name gives a string.
- Not built or run: written by reading only. "fillFrom() runs custom element reactions when it is done" should pass by reading: `option.selected` clones into `selectedcontent` synchronously, and the clones' upgrade and `connectedCallback` reactions are queued on `fillFrom()`'s `[CEReactions]` scope, which runs them only after every control is filled.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/form-objects 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/form-objects.patch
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
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/forms/form_objects.cc`
- `third_party/blink/renderer/core/html/forms/form_objects.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.cc`
- `third_party/blink/renderer/core/html/forms/html_form_element.h`
- `third_party/blink/renderer/core/html/forms/html_form_element.idl`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/webexposed/element-instance-property-listing-expected.txt`
- `third_party/blink/web_tests/webexposed/global-interface-listing-expected.txt`
- `third_party/blink/web_tests/wpt_internal/form-objects/README.md`
- `third_party/blink/web_tests/wpt_internal/form-objects/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/form-objects/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/form-objects/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/form-objects/fill-from.html`
- `third_party/blink/web_tests/wpt_internal/form-objects/idl.html`
- `third_party/blink/web_tests/wpt_internal/form-objects/resources/helpers.js`
- `third_party/blink/web_tests/wpt_internal/form-objects/round-trip.html`
- `third_party/blink/web_tests/wpt_internal/form-objects/to-object.html`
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
out/Default/chrome --enable-blink-features=FormObjects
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=FormObjects node tools/run-tests.mjs form-objects
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/form-objects/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=FormObjects wpt_internal/form-objects
```

## Changes since the last patch

Updated for the spec's design change (groups with nothing chosen are now in the object, and `fillFrom()` has `[CEReactions]`).

- **Reading:** groups of choice controls with nothing chosen give `[]` or `null`, added after all entries where the object has no value yet; this replaces the earlier open-issue behavior of leaving them out.
- **Reading:** only the `File` that HTML makes for an empty file input is `null`; the look-alike heuristic is gone.
- **Filling:** `null` or `[]` clears a single `select` only when it has a selected, enabled option.
- **Tests:** the proposal's tests are re-copied, and `edge-cases.html` covers the new rules.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/JavaScript-Additions/issues) with "form-objects patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/JavaScript-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Forms as objects](https://github.com/arronei/JavaScript-Additions/tree/main/form-objects) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
