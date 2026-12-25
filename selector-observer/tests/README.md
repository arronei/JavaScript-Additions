# SelectorObserver: tests

Conformance tests for the [Selector Observer spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists the testable requirements in the spec, the subtests that check them, and what
  can't be tested. It also records the independent review, and the broken implementations that the tests catch.
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature.
  `node tools/run-tests.mjs --baseline selector-observer` checks that.

| Demo | What it is |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with a PASS, FAIL, or NOT SUPPORTED check for each behavior. |
| [Polyfill demo](../polyfill/demo.html) | A board and a form, on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Tests](../../tests/) says how. Select a
test to read it.

`resources/observer.js` has the helpers. `record()` makes an observer that keeps its calls as text, such as
`+a .x` for the element with the ID `a` starting to match `.x`.

| Test | What it checks |
| --- | --- |
| [matching.html](https://github.com/arronei/JavaScript-Additions/blob/main/selector-observer/tests/matching.html) | Elements that are there, come, go, and change. `subtree`, `:scope`, pseudo-elements, targets that aren't in a document, shadow trees, and frames. |
| [states.html](https://github.com/arronei/JavaScript-Additions/blob/main/selector-observer/tests/states.html) | Pseudo-classes, from `:checked` to `:has()`, for one element and for what is inside the target. `:hover` with a real pointer. Visited links. Uses `testdriver.js`. |
| [entries.html](https://github.com/arronei/JavaScript-Additions/blob/main/selector-observer/tests/entries.html) | The callback's arguments, what an entry has, and the order of entries. |
| [timing.html](https://github.com/arronei/JavaScript-Additions/blob/main/selector-observer/tests/timing.html) | Checks run in the same frame, after animation frame callbacks and before resize observers. What isn't reported, the order of observers, and exceptions. |
| [stopping.html](https://github.com/arronei/JavaScript-Additions/blob/main/selector-observer/tests/stopping.html) | `unobserve()`, `disconnect()`, and observing the same thing again. |
| [idl.html](https://github.com/arronei/JavaScript-Additions/blob/main/selector-observer/tests/idl.html) | The interfaces, and the arguments that throw. |

## With the polyfill

`node tools/run-tests.mjs --polyfill selector-observer` runs these tests against the polyfill. 82 of the 84
subtests pass. The [polyfill's README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) says why the
other two can't.
