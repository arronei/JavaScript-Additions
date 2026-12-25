# Watching for elements: tests

Conformance tests for the [Watching for Elements spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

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
| [idl.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/idl.html) | The method on documents, shadow roots, and elements, its arguments, and that it is unscopable. |
| [selectors.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/selectors.html) | Which selectors work and which throw, `:scope`, `:has()`, and selectors that depend on what is after or inside an element. |
| [states.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/states.html) | States such as `:checked`, `:popover-open`, `:modal`, `:focus`, `:hover`, and custom states. Uses `testdriver.js`. |
| [reporting.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/reporting.html) | Elements that are there, added, removed, changed, moved, and put back, and roots that aren't connected. |
| [callbacks.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/callbacks.html) | The callback's arguments, its place in the frame, the order of watchers, and callbacks that change the page. |
| [before-layout.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/before-layout.html) | Callbacks run before layout. |
| [scheduling.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/scheduling.html) | The first watcher, made during a frame, and a change that nothing else needs a frame for. |
| [exceptions.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/exceptions.html) | An exception in a callback is reported, and stops nothing. |
| [stopping.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/stopping.html) | The signal in the options, before, between, and during updates. |
| [shadow-trees.html](https://github.com/arronei/JavaScript-Additions/blob/main/watch-selector/tests/shadow-trees.html) | Shadow trees are apart, and a watcher in one follows whether its hosts are connected. |

`resources/watch.js` has the functions they share.

## With the polyfill

`node tools/run-tests.mjs --polyfill watch-selector` runs these tests against the polyfill, and 114 of the 117 subtests
pass. The others can't be done in script: see [the polyfill's notes](../polyfill/#expected-failures-in-the-conformance-tests).
