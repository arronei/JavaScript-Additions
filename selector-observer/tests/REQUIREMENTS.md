# SelectorObserver: requirements and tests

The testable requirements in the [Selector Observer spec](https://arronei.github.io/JavaScript-Additions/selector-observer/spec/),
section by section, with the subtests that check them.

How it's checked:

- **automated** (testharness.js)
- **untestable** (nothing a page can see)

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| SO-1 | #matching | Nothing matches while the target isn't connected, or is in a document that isn't fully active | matching.html "nothing matches while the target is not in a document", "a target that was removed is still observed when it comes back", "elements stop matching when their target moves to a document that is never drawn", "… when the frame they are in is removed" | automated | covered |
| SO-2 | #matching | The target itself is watched, and what is inside it only with `subtree` | matching.html "without subtree, only the target is watched", "with subtree, the target is watched too, and comes first", "elements outside the target are not reported" | automated | covered |
| SO-3 | #matching | Selectors match in the whole document, and `:scope` is a target that is an element | matching.html ":scope is the target", "a selector can depend on elements outside the target" | automated | covered |
| SO-4 | #matching | Selectors for pseudo-elements never match | matching.html "a selector for a pseudo-element never matches" | automated | covered |
| SO-5 | #matching | Shadow trees are watched only from inside | matching.html "a shadow tree is watched from its root, and not from outside" | automated | covered |
| SO-6 | #matching | Any selector works, states included, also for elements that aren't rendered | states.html; matching.html "elements that are not rendered are reported" | automated | covered |
| SO-7 | #matching | Visited links are hidden as in `querySelectorAll()` | states.html "visited links are hidden as in querySelectorAll()" | automated | partly: the time a check takes isn't tested |
| SO-8 | #checking | Elements that already match are reported at the first check | matching.html "elements that already match are reported" | automated | covered |
| SO-9 | #checking | Elements that start or stop matching are reported once | matching.html "elements that are added and removed are reported", "an attribute that changes is noticed", "an element that comes back is reported again" | automated | covered |
| SO-10 | #checking | What stopped comes first, over all the registrations | entries.html "changes to several selectors come in one call, and what stopped comes first", "an element that moves between two targets stops first, then starts" | automated | covered |
| SO-11 | #checking | Entries are in the order of the registrations, then tree order | entries.html "changes to several selectors…", "the elements of one observe() call are in tree order", "elements that stop are in the order of the last check, …"; stopping.html "observing again keeps the place in the order" | automated | covered |
| SO-12 | #checking | One call has every change | entries.html "many elements come in one call", "changes to several selectors…" | automated | covered |
| SO-13 | #checking | No call when nothing changed | matching.html "elements that already match are reported"; timing.html "what changes and changes back between two checks is not reported", "an element that moves inside the target is not reported" | automated | covered |
| SO-14 | #checking | The callback's arguments and `this` | entries.html "the callback gets the changes and the observer", "the changes are an ordinary array, new for each call" | automated | covered |
| SO-15 | #checking | Exceptions are reported | timing.html "an exception in a callback is reported, and stops nothing" | automated | covered |
| SO-16 | #checking | Observers are checked in the order they were created, one after the other | timing.html "observers are checked in the order they were created, and later ones see what earlier ones did", "a callback can start a later observer in the same frame, …", "microtasks run between two observers" | automated | covered |
| SO-17 | #checking | An observer created during the checks waits for the next frame | timing.html "an observer that a callback creates waits for the next frame" | automated | covered |
| SO-18 | #checking | Changes made after an observer's check wait for the next frame | timing.html "what an observer's own callback changes waits for the next frame", "what a callback observes with its own observer waits for the next frame" | automated | covered |
| SO-19 | #checking | Only registrations whose target is in the document being drawn are checked | matching.html "a document in a frame can be observed from outside", "a target that moves to another document is still observed"; timing.html "a document that is never shown is never checked" | automated | partly: a hidden page isn't tested |
| SO-20 | #idl | The interfaces and their members | idl.html "the interfaces exist", "the members of the interfaces", "the constructors", "the methods return undefined" | automated | covered |
| SO-21 | #idl | Arguments are converted by Web IDL's rules | idl.html "arguments of the wrong type throw a TypeError", "the arguments are converted in order", "the target is converted before the selector and the options"; matching.html "subtree is converted to a boolean" | automated | covered |
| SO-22 | #observing | A target that can never match throws a `TypeError`, before the selector is parsed | idl.html "a target that can never match throws a TypeError", "an invalid selector throws a SyntaxError" | automated | covered |
| SO-23 | #observing | An invalid selector throws a `SyntaxError` | idl.html "an invalid selector throws a SyntaxError", "a call that throws changes nothing" | automated | covered |
| SO-24 | #observing | Observing the same target and selector again only changes `subtree` | stopping.html "observing the same target and selector again changes nothing", "observing again can change subtree", "selectors that differ only as text are observed on their own" | automated | covered |
| SO-25 | #stopping | `unobserve()` removes one selector, or all of them for a target | stopping.html, the subtests with `unobserve()` in their names | automated | covered |
| SO-26 | #stopping | `disconnect()` removes everything, and the observer can be used again | stopping.html "disconnect() stops everything, and drops changes that were not reported" | automated | covered |
| SO-27 | #stopping | Both take effect at once, and report nothing | stopping.html "a callback can stop a later observer in the same frame", "an observer can stop itself in its callback", and those above | automated | covered |
| SO-28 | #entries | An entry has the element, the selector as given, and the direction, and keeps them | entries.html "the callback gets the changes and the observer", "an entry has the selector exactly as it was given" | automated | covered |
| SO-29 | #entries | Each `observe()` call is reported on its own | entries.html "an element in two targets gives two entries" | automated | covered |
| SO-30 | #lifetime | An observer isn't collected while a target is alive, and doesn't keep targets alive | none: needs control of garbage collection | untestable | must |
| SO-31 | #changes | Checks run after animation frame callbacks, in the same frame | timing.html "a change made in an animation frame callback is reported in the same frame", "the callback never runs inside observe(), or in a microtask", "observe() in an animation frame callback is checked in the same frame" | automated | covered |
| SO-32 | #changes | Checks run before layout and resize observers | timing.html "checks run before layout, so resize observers see what a callback changed" | automated | covered |
| SO-33 | #changes | A change that draws nothing is still reported | timing.html "a change that draws nothing is reported too" | automated | covered |

Summary: 33 requirements.

- 30 are covered by automated tests
- 2 partly
- 1 is untestable

## Independent review

On 2026-12-25, a reviewer who hadn't written any of this, and wasn't told how it was designed, checked the spec, the
polyfill, both demos, the tests, and the READMEs. The review made 20 findings:

- **Spec:** elements were never reported as stopped when their target moved into a document that is never drawn, or
  when the target was garbage-collected before the next check. Both are fixed.

  What the text said about `:scope`, about several documents, and about where the check goes in the HTML Standard is
  now exact, and two claims about what script can't do were wrong.

  The popover example started videos that the user had paused.
- **Polyfill:** it could keep a target alive through the observer's callback, and was slow with thousands of observers. Both
  are fixed. Three more differences from the spec are listed in the [polyfill's README](../polyfill/README.md).
- **Tests:** twelve broken implementations weren't caught, "in the same frame" could pass for the wrong reason, and one
  subtest could hang. Sixteen subtests were added, and two were changed.
- **Demos:** the polyfill demo now announces the counts, names its log, and doesn't lose the keyboard focus. The native
  demo's check by eye works with a keyboard too.

Garbage collection was checked by hand in Chromium, with `--expose-gc`, because a conformance test can't ask for it.

Not checked: hidden pages, the back/forward cache, how long a check takes with `:visited`, real assistive technology, and
any browser other than Chromium.

### Mutation check

The reviewer broke copies of the polyfill in 83 ways that a browser engineer might plausibly get wrong, and ran the tests on
each. The tests caught 71 as they stood. After the fixes, all 83 were run again on the new polyfill, with number 84, which is the
first bug in the spec, and the tests catch every one. "New" marks the subtests that were added for one that had survived.

| # | Broken implementation | Caught by |
| --- | --- | --- |
| 1 | Microtask check after observe() | timing.html "the callback never runs inside observe(), or in a microtask", and 4 more |
| 2 | First check runs synchronously in observe() | timing.html "the callback never runs inside observe(), or in a microtask", and 14 more |
| 3 | Checks run before the animation frame callbacks | timing.html "a change made in an animation frame callback is reported in the same frame" |
| 4 | Checks run in a task after the frame | timing.html "checks run before layout, so resize observers see what a callback changed", and 1 more |
| 5 | Checks run at the IntersectionObserver step, after resize observers | timing.html "checks run before layout, so resize observers see what a callback changed", and 1 more |
| 6 | Checks only every second frame | timing.html "observers are checked in the order they were created, and later ones see what earlier ones did" |
| 7 | Started comes before stopped | states.html ":hover is noticed when the user moves the pointer", and 4 more |
| 8 | Entries grouped by registration, so what stopped comes first only within each | entries.html "an element that moves between two targets stops first, then starts", and 1 more |
| 9 | One call per registration | states.html ":disabled is noticed, by an observer of the element and of what it is in", and 23 more |
| 10 | One call per element | entries.html "many elements come in one call", and 34 more |
| 11 | Separate calls for stopped and started | states.html ":hover is noticed when the user moves the pointer", and 4 more |
| 12 | Elements that already match at observe() are not reported | matching.html "without subtree, only the target is watched", and 35 more |
| 13 | Observing again adds a second registration | stopping.html "observing the same target and selector again changes nothing", and 4 more |
| 14 | Observing again forgets what matched (reports again) | stopping.html "observing the same target and selector again changes nothing", and 3 more |
| 15 | Observing again ignores the new subtree | stopping.html "observing again can change subtree", and 1 more |
| 16 | Identity of a registration includes subtree | stopping.html "observing again can change subtree", and 1 more |
| 17 | Observing again moves the registration to the end | stopping.html "observing again keeps the place in the order" (new) |
| 18 | Narrowing subtree drops the left-out elements silently | stopping.html "observing again can change subtree", and 1 more |
| 19 | Identity of a registration ignores white space and case in the selector | stopping.html "selectors that differ only as text are observed on their own" (new) |
| 20 | Disconnect() reports what matched as stopped | stopping.html "an observer can stop itself in its callback", and 1 more |
| 21 | Disconnect() delivers pending changes first | stopping.html "a callback can stop a later observer in the same frame", and 1 more |
| 22 | Unobserve() delivers pending changes first | stopping.html "unobserve() works for a target that is not in a document", and 1 more |
| 23 | Unobserve() with a selector removes every selector of the target | stopping.html "unobserve() with a selector stops only that one", and 2 more |
| 24 | Unobserve() without a selector removes nothing but the first registration | stopping.html "unobserve() without a selector stops every selector for that target, and no other target" |
| 25 | Unobserve() compares trimmed selectors | stopping.html "unobserve() ignores what is not observed, and compares selectors as text" |
| 26 | Unobserve(target, null) is as if left out | stopping.html "unobserve() with undefined or null as the selector" |
| 27 | Unobserve(target, undefined) is the selector "undefined" | stopping.html "unobserve() with undefined or null as the selector" |
| 28 | Unobserve() throws for an invalid selector | stopping.html "unobserve() ignores what is not observed, and compares selectors as text" |
| 29 | Unobserve() ignores a target that is not connected | stopping.html "unobserve() works for a target that is not in a document" (new) |
| 30 | Unobserve() takes effect only after the frame's checks | stopping.html "unobserve() without a selector stops every selector for that target, and no other target", and 3 more |
| 31 | Disconnect() makes the observer unusable | timing.html "a change that draws nothing is reported too", and 1 more |
| 32 | Disconnect() keeps remembered matches, so observing again reports nothing | stopping.html "disconnect() stops everything, and drops changes that were not reported" |
| 33 | With subtree, the target itself is not watched | matching.html "elements outside the target are not reported", and 3 more |
| 34 | Without subtree, descendants are watched too | matching.html "without subtree, only the target is watched", and 4 more |
| 35 | The target comes last | matching.html "with subtree, the target is watched too, and comes first", and 2 more |
| 36 | :scope is each element, not the target | matching.html ":scope is the target" |
| 37 | Targets that are not connected match | matching.html "a target that was removed is still observed when it comes back", and 2 more |
| 38 | Connected means in the light tree of a document (shadow trees fail) | matching.html "a shadow tree is watched from its root, and not from outside" |
| 39 | A target that is removed stops nothing | matching.html "a target that was removed is still observed when it comes back", and 3 more |
| 40 | A registration is dropped when its target is removed | matching.html "a target that was removed is still observed when it comes back" (new) |
| 41 | Subtree goes into open shadow trees | matching.html "a shadow tree is watched from its root, and not from outside" |
| 42 | An exception ends the checks of the frame | timing.html "an exception in a callback is reported, and stops nothing" |
| 43 | An exception stops the observer for good | timing.html "an exception in a callback is reported, and stops nothing" |
| 44 | An exception is swallowed | timing.html "an exception in a callback is reported, and stops nothing" |
| 45 | After an exception, the same changes are reported again | timing.html "an exception in a callback is reported, and stops nothing" |
| 46 | This is undefined | entries.html "the callback gets the changes and the observer" |
| 47 | The observer is not passed as the second argument | entries.html "the callback gets the changes and the observer" |
| 48 | The changes are a frozen array | entries.html "the changes are an ordinary array, new for each call" (new) |
| 49 | Matches is live, not the value at the check | matching.html "a document in a frame can be observed from outside", and 7 more |
| 50 | Entry.selector is trimmed | entries.html "an entry has the selector exactly as it was given", and 1 more |
| 51 | Observers are in the order of their first observe() | timing.html "observers are checked in the order they were created, and later ones see what earlier ones did", and 1 more |
| 52 | All observers are compared first, and callbacks run after | timing.html "observers are checked in the order they were created, and later ones see what earlier ones did", and 1 more |
| 53 | The same frame repeats until nothing changes (as resize observers do) | timing.html "what an observer's own callback changes waits for the next frame", and 3 more |
| 54 | Observers that had nothing observed when the checks began wait a frame | timing.html "a callback can start a later observer in the same frame, and an earlier one in the next" (new) |
| 55 | An observer created in a callback is checked in the same frame | timing.html "an observer that a callback creates waits for the next frame" |
| 56 | What a callback changes is taken as already seen | timing.html "what an observer's own callback changes waits for the next frame" |
| 57 | The remembered order is not updated when the same elements match | entries.html "elements that stop are in the order of the last check, also when that one reported nothing" (new) |
| 58 | Documents that are never shown are checked | timing.html "a document that is never shown is never checked", and 2 more |
| 59 | Only the observer's own document is checked | matching.html "a target that moves to another document is still observed", and 2 more |
| 60 | A registration keeps the document its target was in at `observe()` | matching.html "a target that moves to another document is still observed" (new), and 1 more |
| 61 | The selector is parsed before the target is checked | idl.html "an invalid selector throws a SyntaxError" |
| 62 | A document without subtree is accepted, and reports nothing | idl.html "a target that can never match throws a TypeError", and 2 more |
| 63 | A document without subtree turns subtree on | idl.html "a target that can never match throws a TypeError", and 2 more |
| 64 | Any DocumentFragment is accepted with subtree | idl.html "a target that can never match throws a TypeError" |
| 65 | A selector with a pseudo-element is refused | matching.html "a selector for a pseudo-element never matches" |
| 66 | An invalid selector replaces what was observed for the target | idl.html "a call that throws changes nothing" |
| 67 | Options that are not an object are accepted | idl.html "arguments of the wrong type throw a TypeError" |
| 68 | Subtree must be exactly true | matching.html "subtree is converted to a boolean" (new) |
| 69 | The options are read before the selector is converted | idl.html "the arguments are converted in order", and 1 more |
| 70 | The target is checked after the selector and options are converted | idl.html "the target is converted before the selector and the options" (new) |
| 71 | Checked only after DOM mutations (states are missed) | states.html "a form can be watched for :invalid", and 9 more |
| 72 | Elements that are not rendered (display: none) never match | matching.html "elements that are not rendered are reported" (new) |
| 73 | An element that moves inside the target is reported | timing.html "an element that moves inside the target is not reported" |
| 74 | An element in two registrations with one selector is reported once | entries.html "an element in two targets gives two entries", and 2 more |
| 75 | The callback is called with no changes | entries.html "many elements come in one call", and 69 more |
| 76 | Entries within a registration are in the order elements were added | entries.html "the elements of one observe() call are in tree order", and 9 more |
| 77 | Stopped elements are in reverse order | entries.html "the elements of one observe() call are in tree order", and 1 more |
| 78 | One registration for each selector, whatever the target | stopping.html "unobserve() without a selector stops every selector for that target, and no other target", and 6 more |
| 79 | An observer whose target is not connected when observed is never checked | matching.html "nothing matches while the target is not in a document" |
| 80 | One matched set is shared by all observers of a target and selector | stopping.html "after unobserve(), elements that match are reported again", and 6 more |
| 81 | One array of changes is reused for every call | entries.html "an entry has the selector exactly as it was given", and 2 more |
| 82 | A callback that observes with its own observer gets a second call in the same frame | timing.html "what a callback observes with its own observer waits for the next frame" (new) |
| 83 | The entry has the observed target, not the element | matching.html "elements that are added and removed are reported", and 56 more |
| 84 | A target in a document that is never shown is skipped, so nothing is reported as stopped | matching.html "elements stop matching when their target moves to a document that is never drawn", and 1 more |
