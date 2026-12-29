# Watching for elements: requirements and tests

The testable requirements in the [Watching for Elements spec](https://arronei.github.io/JavaScript-Additions/watch-selector/spec/),
section by section, with the subtests that check them. Where a file's subtests all check a requirement, only the file is
named.

| ID | Section | Requirement | Test and subtest |
| --- | --- | --- | --- |
| WS-1 | #api | `Document`, `ShadowRoot`, and `Element` have `watchSelector()`, and nothing else does | idl.html "watchSelector() is a method of …" (three), "only documents, shadow roots, and elements have the method", "watchSelector() throws a TypeError when called on something else" |
| WS-2 | #api | Its arguments are converted as Web IDL says, and it returns `undefined` | idl.html "watchSelector() throws a TypeError for arguments of the wrong type", "the options and the signal are optional", "watchSelector() returns undefined"; selectors.html "the selector is converted to a string" |
| WS-3 | #api | It is unscopable | idl.html "watchSelector() is unscopable, …" |
| WS-4 | #watched-match | Matches are what `querySelectorAll()` finds in the root, with the root as `:scope` | selectors.html "can be watched: …"; reporting.html "an element's watcher reports only its descendants", "a document's watcher reports elements anywhere in it, and not in templates", "a document's watcher reports the root element, and what is in the head", "elements that aren't rendered are reported, and SVG elements" |
| WS-5 | #watched-match | Shadow trees are apart | shadow-trees.html "a watcher sees only its own tree …" (two) |
| WS-6 | #watched-match | Nothing matches while the root isn't connected, or its document isn't fully active | reporting.html "a watcher on an element reports while the element is connected", "a root can be in the document of a frame, but not in one with no window"; shadow-trees.html "a watcher in a shadow tree reports while its hosts are connected", "a custom element can watch its shadow tree from its constructor" |
| WS-7 | #watch-selector | An invalid selector throws a `SyntaxError`, before the signal is looked at | selectors.html "throws a SyntaxError: …", "an invalid selector throws, also with a signal that has aborted" |
| WS-8 | #watch-selector | A signal that has already aborted means no watcher | stopping.html "a signal that aborts before the first frame means no calls" |
| WS-9 | #watch-selector | The method doesn't call the callback itself | reporting.html "elements that are there already are reported in the next frame, in tree order" |
| WS-10 | #watch-selector | Each call makes a watcher of its own | reporting.html "each call makes a watcher of its own" |
| WS-11 | #watch-selector | A watcher doesn't keep its root alive, and lives as long as script could notice it | none: garbage collection can't be tested reliably |
| WS-12 | #stop-a-selector-watcher | Stopping is immediate, aborts every element's signal with the same reason, and ends the calls | stopping.html |
| WS-13 | #updating | Watchers are updated after the frame's animation frame callbacks | callbacks.html "callbacks run in the frame, after all of its animation frame callbacks", scheduling.html "a watcher made in an animation frame callback is updated in that frame" |
| WS-14 | #updating | Watchers are updated before styles and layout | before-layout.html |
| WS-15 | #updating | A frame isn't skipped as unnecessary when a watcher has something to report | scheduling.html "a change that nothing else needs a frame for is reported". With the polyfill it can't fail, because the polyfill asks for every frame |
| WS-16 | #update-the-selector-watchers | Watchers run in the order they were made, and one made during an update waits for the next | callbacks.html "watchers run in the order they were made, …", "a watcher that a callback makes starts in the next frame" |
| WS-17 | #update-the-selector-watchers | A watcher that was stopped during the update doesn't run | stopping.html "a callback can stop a later watcher before its turn" |
| WS-18 | #report-what-changed | The signal of an element that stopped matching aborts, with an `AbortError` | reporting.html "the signals of removed elements abort in the next frame", "elements start and stop matching when …" (two); callbacks.html "each element has its own signal, which aborts with an AbortError", "a listener added with the signal is removed when the element stops matching", "the signal of an element that a later callback removes aborts in the next update" |
| WS-19 | #report-what-changed | Signals abort before new elements are reported | callbacks.html "watchers run in the order they were made, and each aborts signals before it reports", "a match that an abort listener adds is reported in the same update", "an element that its own abort listener puts back is reported again in the same update" |
| WS-20 | #report-what-changed | An element that matches again by its turn keeps its signal | callbacks.html "an element that an abort listener puts back keeps its signal" |
| WS-21 | #report-what-changed | New matches are reported once each, in tree order | reporting.html "elements that are there already …", "elements that are added later are reported, in tree order" |
| WS-22 | #report-what-changed | An element that no longer matches by its turn isn't reported | callbacks.html "an element that an earlier callback removed isn't reported", "an element that an earlier callback made stop matching isn't reported", ":scope is still the root after a callback has run" |
| WS-23 | #report-what-changed | Each match has a signal of its own, and an element that comes back gets a new one | callbacks.html "each element has its own signal, …"; reporting.html "an element that comes back in a later frame is reported again, with a new signal" |
| WS-24 | #report-what-changed | The callback gets the element and the signal, with the root as `this` | callbacks.html "the callback gets the element and a signal, …" |
| WS-25 | #report-what-changed | An exception is reported, and the element counts as reported | exceptions.html |
| WS-26 | #report-what-changed | The watcher stops at once when a callback or an abort listener stops it | stopping.html "a callback can stop its own watcher", "a listener of an element's signal can stop the watcher" |
| WS-27 | #what-it-means | What moves, or comes and goes, within a frame isn't reported | reporting.html "an element that is moved within a frame isn't reported", "an element that comes and goes within a frame isn't reported"; states.html, the last step of each "a state can be watched: …" |
| WS-28 | #what-it-means | What a callback adds is found in the same frame by later watchers, and in the next by the others | callbacks.html "what a callback adds is found by later watchers …", "a callback that adds a match for its own watcher …" |
| WS-29 | #selectors | States can be watched | states.html |
| WS-30 | #security-privacy | `:visited` never matches | states.html "a visited link is reported as if it were not visited" |
| WS-31 | #what-it-means | Hidden pages wait | none: the test runner can't hide a page |
| WS-32 | #report-what-changed | Microtasks run after each callback | callbacks.html "microtasks run after each callback" |

## Independent review

On 2026-12-25 a reviewer who didn't write the proposal, a separate AI agent that was given the files and not the
reasoning behind them, reviewed the spec, the polyfill, the tests, both demos, and the documentation.

It couldn't reach the DOM, Web IDL, and Selectors standards or the pages linked from the earlier work section, so
those claims weren't checked again. It didn't test other browsers, screen readers, background tabs, or memory use.

What it found, and what changed:

- **A root in the document of a same-origin frame never reported anything**, though it was connected. It does now.
- **Matches that abort listeners add** are reported in the same update, which the spec's explanation didn't say.
- **Microtasks run after each callback**, by HTML's rules. The spec now says so, and a subtest checks it. The polyfill can't do it.
- **Several sentences in the spec were too broad**: what is set up before it is painted, when the first calls come, what
  "within a frame" means, and what happens when a frame is removed. One link was broken.
- **The polyfill broke on forms with controls named like DOM methods**, such as `matches`. It is fixed. That the first watcher
  can start a frame late is now listed as a difference.
- **The test for running before layout passed an implementation that ran after painting.** It is rewritten. A test for the root
  element never ran its check, and now does.
- **The polyfill demo lost the keyboard focus** when watching was stopped.

The reviewer ran the tests on 64 broken copies of the polyfill. They caught 54. Two of the others behave the same as the
original, and each of the remaining eight now has a subtest:

| Broken behavior that no test caught | Subtest that checks it now |
| --- | --- |
| Not unscopable on `ShadowRoot` | idl.html "watchSelector() is unscopable, …" |
| The selector is parsed before the callback's type is checked | idl.html "watchSelector() throws a TypeError for arguments of the wrong type" |
| Matches aren't looked for again after the signals abort | callbacks.html "a match that an abort listener adds is reported in the same update" |
| An element's second check looks only at the tree, not at the selector | callbacks.html "an element that an earlier callback made stop matching isn't reported" |
| An element's second check takes `:scope` as the element | callbacks.html ":scope is still the root after a callback has run" |
| The signal of an element that a callback removes aborts at once | callbacks.html "the signal of an element that a later callback removes aborts in the next update" |
| An element that its own abort listener puts back waits a frame | callbacks.html "an element that its own abort listener puts back is reported again in the same update" |
| A document's watcher ignores `<html>` and `<head>` | reporting.html "a document's watcher reports the root element, and what is in the head" |

The changes made after the review weren't reviewed again.
