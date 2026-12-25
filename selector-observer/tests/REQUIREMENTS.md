# SelectorObserver: requirements and tests

The testable requirements in the [Selector Observer spec](https://arronei.github.io/JavaScript-Additions/selector-observer/spec/),
section by section, with the subtests that check them.

How it's checked: **automated** (testharness.js), or **untestable** (nothing a page can see).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| SO-1 | #matching | Nothing matches while the target isn't connected | matching.html "nothing matches while the target is not in a document" | automated | covered |
| SO-2 | #matching | The target itself is watched, and what is inside it only with `subtree` | matching.html "without subtree, only the target is watched", "with subtree, the target is watched too, and comes first", "elements outside the target are not reported" | automated | covered |
| SO-3 | #matching | Selectors match in the whole document, and `:scope` is the target | matching.html ":scope is the target", "a selector can depend on elements outside the target" | automated | covered |
| SO-4 | #matching | Selectors for pseudo-elements never match | matching.html "a selector for a pseudo-element never matches" | automated | covered |
| SO-5 | #matching | Shadow trees are watched only from inside | matching.html "a shadow tree is watched from its root, and not from outside" | automated | covered |
| SO-6 | #matching | Any selector works, states included | states.html | automated | covered |
| SO-7 | #matching | Visited links are hidden as in `querySelectorAll()` | states.html "visited links are hidden as in querySelectorAll()" | automated | partly: the time a check takes isn't tested |
| SO-8 | #checking | Elements that already match are reported at the first check | matching.html "elements that already match are reported" | automated | covered |
| SO-9 | #checking | Elements that start or stop matching are reported once | matching.html "elements that are added and removed are reported", "an attribute that changes is noticed", "an element that comes back is reported again" | automated | covered |
| SO-10 | #checking | What stopped comes first, over all the registrations | entries.html "changes to several selectors come in one call, and what stopped comes first", "an element that moves between two targets stops first, then starts" | automated | covered |
| SO-11 | #checking | Entries are in the order of the registrations, then tree order | entries.html "changes to several selectors…", "the elements of one observe() call are in tree order" | automated | covered |
| SO-12 | #checking | One call has every change | entries.html "many elements come in one call", "changes to several selectors…" | automated | covered |
| SO-13 | #checking | No call when nothing changed | matching.html "elements that already match are reported"; timing.html "what changes and changes back between two checks is not reported", "an element that moves inside the target is not reported" | automated | covered |
| SO-14 | #checking | The callback's arguments and `this` | entries.html "the callback gets the changes and the observer" | automated | covered |
| SO-15 | #checking | Exceptions are reported | timing.html "an exception in a callback is reported, and stops nothing" | automated | covered |
| SO-16 | #checking | Observers are checked in the order they were created, one after the other | timing.html "observers are checked in the order they were created, and later ones see what earlier ones did" | automated | covered |
| SO-17 | #checking | An observer created during the checks waits for the next frame | timing.html "an observer that a callback creates waits for the next frame" | automated | covered |
| SO-18 | #checking | Changes made after an observer's check wait for the next frame | timing.html "what an observer's own callback changes waits for the next frame" | automated | covered |
| SO-19 | #checking | Only registrations whose target is in the document being drawn are checked | matching.html "a document in a frame can be observed from outside"; timing.html "a document that is never shown is never checked" | automated | partly: a hidden page isn't tested |
| SO-20 | #idl | The interfaces and their members | idl.html "the interfaces exist", "the members of the interfaces", "the constructors", "the methods return undefined" | automated | covered |
| SO-21 | #idl | Arguments are converted by Web IDL's rules | idl.html "arguments of the wrong type throw a TypeError", "the arguments are converted in order" | automated | covered |
| SO-22 | #observing | A target that can never match throws a `TypeError`, before the selector is parsed | idl.html "a target that can never match throws a TypeError", "an invalid selector throws a SyntaxError" | automated | covered |
| SO-23 | #observing | An invalid selector throws a `SyntaxError` | idl.html "an invalid selector throws a SyntaxError", "a call that throws changes nothing" | automated | covered |
| SO-24 | #observing | Observing the same target and selector again only changes `subtree` | stopping.html "observing the same target and selector again changes nothing", "observing again can change subtree" | automated | covered |
| SO-25 | #stopping | `unobserve()` removes one selector, or all of them for a target | stopping.html, the six subtests with `unobserve()` in their names | automated | covered |
| SO-26 | #stopping | `disconnect()` removes everything, and the observer can be used again | stopping.html "disconnect() stops everything, and drops changes that were not reported" | automated | covered |
| SO-27 | #stopping | Both take effect at once, and report nothing | stopping.html "a callback can stop a later observer in the same frame", "an observer can stop itself in its callback", and those above | automated | covered |
| SO-28 | #entries | An entry has the element, the selector as given, and the direction, and keeps them | entries.html "the callback gets the changes and the observer", "an entry has the selector exactly as it was given" | automated | covered |
| SO-29 | #entries | Each `observe()` call is reported on its own | entries.html "an element in two targets gives two entries" | automated | covered |
| SO-30 | #lifetime | An observer isn't collected while a target is alive, and doesn't keep targets alive | none: needs control of garbage collection | untestable | must |
| SO-31 | #changes | Checks run after animation frame callbacks, in the same frame | timing.html "a change made in an animation frame callback is reported in the same frame", "the callback never runs inside observe(), or in a microtask" | automated | covered |
| SO-32 | #changes | Checks run before layout and resize observers | timing.html "checks run before layout, so resize observers see what a callback changed" | automated | covered |
| SO-33 | #changes | A change that draws nothing is still reported | timing.html "a change that draws nothing is reported too" | automated | covered |

Summary: 33 requirements. 30 are covered by automated tests, 2 partly, and 1 is untestable.
