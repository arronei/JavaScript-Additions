# Expiring storage: tests

Conformance tests for the [Expiring Web Storage spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists the testable requirements in the spec, the subtests that check them, and what
  can't be tested. It also records the independent review, and the broken implementations that the tests catch.
- [baseline-passes.json](baseline-passes.json) lists the three subtests that pass in a browser without the feature on
  purpose: they guard behavior that the feature mustn't change. `node tools/run-tests.mjs --baseline expiring-storage`
  checks that every other subtest fails there.

| Demo | What it is |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a PASS, FAIL, or NOT SUPPORTED check for each behavior. |
| [Polyfill demo](../polyfill/demo.html) | Items with a limit, on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it.

`resources/storage.js` has the helpers. The tests use real limits, most of them 0.4 seconds long. A test that checks
that an item is still there also waits for a control item with a limit to expire, so it can't pass in a browser without
the feature. `resources/frame.html` is a second document of the origin that records its `storage` events.

| Test | What it checks |
| --- | --- |
| [limits.html](https://github.com/arronei/JavaScript-Additions/blob/main/expiring-storage/tests/limits.html) | `maxAge` in seconds and `expires` as a number or a `Date`, in both storages. Each item has its own limit, and the two storages are apart. |
| [options.html](https://github.com/arronei/JavaScript-Additions/blob/main/expiring-storage/tests/options.html) | Limits that have already passed remove the item. Both options, numbers that aren't finite or are out of range, and arguments that aren't objects throw, and leave the item alone. Null and missing options set no limit. Conversions, and their order. |
| [storing-again.html](https://github.com/arronei/JavaScript-Additions/blob/main/expiring-storage/tests/storing-again.html) | Storing an item replaces or removes its limit, also with the same value and as a property. Removing and clearing drop limits. A value that doesn't fit leaves the old limit. |
| [other-methods.html](https://github.com/arronei/JavaScript-Additions/blob/main/expiring-storage/tests/other-methods.html) | `length`, `key()`, `Object.keys()`, `for`-`in`, properties, `in`, property descriptors, and `delete`. |
| [events.html](https://github.com/arronei/JavaScript-Additions/blob/main/expiring-storage/tests/events.html) | No event when an item expires, when only its limit changes, or when an expired item is removed or cleared. The old value is null after expiry. |
| [documents.html](https://github.com/arronei/JavaScript-Additions/blob/main/expiring-storage/tests/documents.html) | Limits apply in every document, outlive the one that set them, and are copied with `sessionStorage` to a new window. Uses `testdriver.js`. |
| [idl.html](https://github.com/arronei/JavaScript-Additions/blob/main/expiring-storage/tests/idl.html) | Feature detection, `setItem()`'s length and required arguments, and items as properties. |

## Manual tests

[manual/restart-manual.html](manual/restart-manual.html): limits survive quitting the browser, and time passes while it
is closed.

## With the polyfill

`node tools/run-tests.mjs --polyfill expiring-storage` runs these tests against the polyfill. All 76 subtests pass.
