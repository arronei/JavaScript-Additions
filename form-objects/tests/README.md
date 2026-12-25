# Forms as objects: tests

Conformance tests for the [Forms as Objects spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists the testable requirements in the spec and the subtests that check them. It also records
  the [independent review](REQUIREMENTS.md#independent-review).
- [baseline-passes.json](baseline-passes.json) is empty: every subtest fails in a browser without the feature.

| Demo | What it is |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a PASS, FAIL, or NOT SUPPORTED check for each behavior. |
| [Polyfill demo](../polyfill/demo.html) | The feature running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it.

| Test | What it checks |
| --- | --- |
| [idl.html](https://github.com/arronei/JavaScript-Additions/blob/main/form-objects/tests/idl.html) | Both methods are Web IDL methods of `HTMLFormElement`, with brand checks. `fillFrom()` takes only an object. The methods work from the prototype when controls hide them. |
| [to-object.html](https://github.com/arronei/JavaScript-Additions/blob/main/form-objects/tests/to-object.html) | What each control gives, names as paths, arrays and their gaps, files, custom elements, the `formdata` event, names such as `__proto__`, and the errors. |
| [fill-from.html](https://github.com/arronei/JavaScript-Additions/blob/main/form-objects/tests/fill-from.html) | Which fields change, for each kind of control and value, repeated names, `null`, values that a field can't hold, and what is never filled. No events fire, and data that throws changes nothing. |
| [round-trip.html](https://github.com/arronei/JavaScript-Additions/blob/main/form-objects/tests/round-trip.html) | An object that fills a form is read back the same, also through JSON. A draft with nothing chosen unchecks and deselects. Typed text and clicks are read. Uses `testdriver.js`. |

`resources/helpers.js` has the functions they share.

## With the polyfill

`node tools/run-tests.mjs --polyfill form-objects` runs these tests against the polyfill, and 143 of the 145 subtests pass. The
others can't be done in script today: see [the polyfill's notes](../polyfill/#expected-failures-in-the-conformance-tests).
