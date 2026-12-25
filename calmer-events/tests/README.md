# Calmer events: tests

Conformance tests for the [Calmer Events spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists the testable requirements in the spec, the subtests that check them, and what
  isn't tested. It also records the independent review, and the broken implementations that the tests catch.
- [baseline-passes.json](baseline-passes.json) lists the subtests that pass in a browser without the feature on
  purpose. There are none: `node tools/run-tests.mjs --baseline calmer-events` checks that every subtest fails there.

| Demo | What it is |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a PASS, FAIL, or NOT SUPPORTED check for each behavior. |
| [Polyfill demo](../polyfill/demo.html) | Three listeners that get the same events, on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it.

`resources/calmer.js` has the helpers, `resources/frame.html` is a second document, and `resources/worker.js` a worker. Timers can be late, so the tests never rely on a call coming soon: they send a
burst of events in one go, or use a wait that is much longer than the test.

| Test | What it checks |
| --- | --- |
| [debounce.html](https://github.com/arronei/JavaScript-Additions/blob/main/calmer-events/tests/debounce.html) | One call for each burst, at each edge. Every event starts the wait again. Limits belong to the listener. |
| [throttle.html](https://github.com/arronei/JavaScript-Additions/blob/main/calmer-events/tests/throttle.html) | One call in each period, at each edge, also in a long burst. |
| [options.html](https://github.com/arronei/JavaScript-Additions/blob/main/calmer-events/tests/options.html) | Options that throw, conversions and their order, and adding the same callback again. |
| [prevent-default.html](https://github.com/arronei/JavaScript-Additions/blob/main/calmer-events/tests/prevent-default.html) | `preventDefault()` does nothing, in calls that are delayed and in ones that aren't. |
| [delayed-calls.html](https://github.com/arronei/JavaScript-Additions/blob/main/calmer-events/tests/delayed-calls.html) | The event during a delayed call and after it, shadow trees, `window.event`, and exceptions. |
| [removing.html](https://github.com/arronei/JavaScript-Additions/blob/main/calmer-events/tests/removing.html) | `removeEventListener()`, `signal`, and `once`. |
| [documents.html](https://github.com/arronei/JavaScript-Additions/blob/main/calmer-events/tests/documents.html) | A frame that goes away, nodes that move to another document, and a worker. |

## With the polyfill

`node tools/run-tests.mjs --polyfill calmer-events` runs these tests against the polyfill. 105 of the 107 subtests pass.
[The polyfill's notes](../polyfill/#where-the-polyfill-differs-from-the-spec) say why the other two can't.
