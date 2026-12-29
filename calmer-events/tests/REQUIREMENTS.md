# Calmer events: requirements and tests

The testable requirements in the [Calmer Events spec](https://arronei.github.io/JavaScript-Additions/calmer-events/spec/),
section by section, with the subtests that check them. Where a file's subtests all check a requirement, only the file is
named.

How it's checked:

- **automated** (testharness.js)
- **none** (no test yet)

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| CE-1 | #idl | `addEventListener()` reads `debounce` and `throttle`, in Web IDL's order | options.html "the feature can be detected with a getter, as the spec's example does", "the options are read once each, …" | automated | covered |
| CE-2 | #idl | A wait is a number, or an object with a `wait` | debounce.html and throttle.html, the first subtests; options.html "functions work as options objects" | automated | covered |
| CE-3 | #idl | A wait that is negative, isn't finite, or is out of range throws, and so do null and an object with no `wait` | options.html "… throws a TypeError, and adds nothing" | automated | covered |
| CE-4 | #idl | Waits are converted to an integer, and long ones work | options.html "… works as a wait", "a wait that truncates to 0 is 0" | automated | covered |
| CE-5 | #idl | `edge` is one of three values | options.html "an edge that doesn't exist throws…", "an edge with capital letters throws…", "edge: null throws…", "edge is converted to a string" | automated | covered |
| CE-6 | #reading-options | Both options together throw | options.html "both debounce and throttle throws…", "both, when both are zero throws…" | automated | covered |
| CE-7 | #reading-options | `passive: false` with a limit throws, and `passive: true` doesn't | options.html "passive: false with debounce throws…", "passive: false with throttle throws…", "passive: true is allowed" | automated | covered |
| CE-8 | #reading-options | The default edge is `"trailing"` for `debounce`, and `"both"` for `throttle` | debounce.html and throttle.html, the first subtests | automated | covered |
| CE-9 | #reading-options | An option that is undefined is a missing one, and with neither there is no limit | options.html "an option that is undefined is a missing one" | automated | covered |
| CE-10 | #reading-options | The options are checked even if no listener is added | options.html "the options are checked even if nothing would be added" | automated | covered |
| CE-11 | #reading-options | A listener with a limit is passive, in every call | prevent-default.html | automated | covered |
| CE-12 | #reading-options | Adding the same callback again does nothing, whatever the limits | options.html "adding the same callback again does nothing, whatever the limit", "adding a callback that has no limit again with one does nothing" | automated | covered |
| CE-13 | #when-an-event-comes | With `debounce`, every event starts the wait again | debounce.html "debounce: each event starts the wait again", "debounce, edge: "leading": ignored events start the wait again too" | automated | covered |
| CE-14 | #when-an-event-comes | The listener runs at once, at the end, or both, as the edge says | debounce.html and throttle.html | automated | covered |
| CE-15 | #when-an-event-comes | A delayed call gets the latest event | debounce.html and throttle.html | automated | covered |
| CE-16 | #when-an-event-comes | An event that is stopped before the listener doesn't count | debounce.html "an event that is stopped before it reaches the listener does not count" | automated | covered |
| CE-17 | #when-an-event-comes | Each listener has a limit of its own, shared by the events of its target's descendants | debounce.html "each listener has a limit of its own", "events from different descendants share the limit of a listener on their parent"; options.html "capture works with a limit, and makes a separate listener" | automated | covered |
| CE-18 | #when-an-event-comes | The timer starts before the listener runs | debounce.html "an event dispatched by the listener itself is part of the burst"; throttle.html "throttle: the new period starts before the delayed call runs" | automated | covered |
| CE-19 | #when-the-time-is-up | A call never comes before the wait is over, and comes in a later task | debounce.html, throttle.html; debounce.html "debounce: 0 runs the listener once in a later task" | automated | covered |
| CE-20 | #when-the-time-is-up | With `throttle`, a delayed call starts a new period | throttle.html "throttle: a delayed call starts a new period", "…: calls keep coming during a long burst, and are never closer than the wait" | automated | covered |
| CE-21 | #when-the-time-is-up | A target with a waiting call is kept alive | none: needs garbage collection at a known moment | none | gap |
| CE-22 | #when-the-time-is-up | Limits work in workers | documents.html "limits work in a worker" | automated | covered |
| CE-23 | #delayed-calls | In a delayed call, the event's `type`, `target`, `currentTarget`, `eventPhase`, `relatedTarget`, and `composedPath()` are as they were | delayed-calls.html, the subtests about them | automated | partly: touch lists, and the older names of animation events, aren't tested |
| CE-24 | #delayed-calls | Outside a closed shadow tree, a delayed call doesn't reveal what is inside | delayed-calls.html "outside a closed shadow tree, a delayed call does not reveal what is inside" | automated | covered |
| CE-25 | #delayed-calls | After the call, the event is as it was before | delayed-calls.html "after a delayed call, the event is as it was before", "stopping propagation in a delayed call does not affect a later dispatch" | automated | covered |
| CE-26 | #delayed-calls | The event can't be dispatched or initialized during the call | delayed-calls.html "an event cannot be dispatched or initialized again during its delayed call" | automated | covered |
| CE-27 | #delayed-calls | `window.event` is the event, except in a shadow tree | delayed-calls.html "window.event is the event during a delayed call, except in a shadow tree", "window.event goes by where the listener was when the event reached it", "an event dispatched during a delayed call is window.event for its own listeners" | automated | covered |
| CE-28 | #delayed-calls | An exception is reported | delayed-calls.html "an exception in a listener is reported, at once or delayed" | automated | covered |
| CE-29 | #delayed-calls | `handleEvent` is looked up when the listener runs | delayed-calls.html "handleEvent is looked up when the listener runs" | automated | covered |
| CE-30 | #removing | Removing the listener, or aborting its signal, drops the waiting call | removing.html, the first four subtests, "aborting the signal removes the listener even if another listener stops the abort event", "an abort event from script removes nothing" | automated | covered |
| CE-31 | #removing | A callback that is added again is a new listener | removing.html "a callback that is removed and added again starts fresh", "the wait of a removed listener does not affect the one added after it" | automated | covered |
| CE-32 | #removing | With `once`, the listener is removed just before it first runs | removing.html, the three subtests that start with "once" | automated | covered |
| CE-33 | #removing | Removing an element from the document leaves the waiting call | removing.html "a waiting call still comes after its elements leave the document" | automated | covered |
| CE-34 | #leaving | A waiting call is lost with its document | documents.html "a waiting call is lost when its document goes away" | automated | covered |
| CE-35 | #leaving | The wait stops while the page is kept for the Back button, and goes on after | none yet | none | gap |
| CE-36 | #delayed-calls | Timing info is recorded for a delayed call | none: the Long Animation Frames API decides what is shown | none | gap |

| CE-37 | #when-an-event-comes | A listener starts fresh once its node has moved to another document, with no old call waiting | documents.html "a listener starts fresh when its node moves to another document, so a timer of a document that is gone does not hold it", "when a listener starts fresh in another document, an older waiting call is dropped" | automated | covered |
| CE-38 | #delayed-calls | A later listener that stops the event doesn't affect the delayed call | delayed-calls.html "a later listener that stops the event does not stop the delayed call, or show in cancelBubble" | automated | covered |
| CE-39 | #reading-options | In a worklet, a limit throws a `NotSupportedError` | none yet | none | gap |
| CE-40 | #delayed-calls | The dispatch flag stays unset, so `intercept()` on a `NavigateEvent` throws in a delayed call | none yet | none | gap |

Summary: 40 requirements.

- 34 are covered by automated tests
- 1 partly
- 5 are gaps

## Independent review

On 2026-12-25, a reviewer who hadn't written any of this checked the spec, the polyfill, both demos, the tests, and the
READMEs. The review made 28 findings, and all of them were acted on:

- **Spec:** a throttled listener could stop for good when its node moved out of a frame that was then removed. The
  limit now starts fresh in the new document.

  Delayed calls set the dispatch flag, which other standards read as "the event can still be acted on", so they now
  have a flag of their own. Worklets have no timers, and a limit there now throws.

  The spec now says that a late timer makes a burst longer. Several notes were wrong or too broad.
- **Polyfill:** a script could stop or fake the removal of a listener by its signal, signals from another frame
  threw, and `window.event` was wrong in two cases. Those are fixed. What script can't do is in
  [its notes](../polyfill/#where-the-polyfill-differs-from-the-spec).
- **Tests:** "a waiting call is lost when its document goes away" couldn't fail, and is fixed. Twelve subtests were added, and
  the worker test now works with the polyfill.
- **Demos:** the polyfill demo's code would not have done what the demo does. The demo now also lets touch users
  scroll, and moves less when the user asks for less motion.

Not checked: any browser other than Chromium, the Back button's page cache, garbage collection, background tabs, real touch
input, and screen readers. The fixes themselves weren't reviewed independently.

### Broken implementations

The reviewer broke copies of the polyfill in 91 ways that a browser engineer might plausibly get wrong. The tests caught 84 as
they stood. After the fixes, those 91 and six more were run against the corrected polyfill, with the changes adapted to it. The
tests catch 96 of the 97.

| # | Broken implementation | Caught by |
| --- | --- | --- |
| 1 | Debounce does not restart the wait for later events | "debounce: each event starts the wait again", and 1 more |
| 2 | Debounce restarts the wait only when edge is not leading | "debounce, edge: "leading": ignored events start the wait again too" |
| 3 | Throttle restarts the wait at every event (acts as debounce) | "throttle, edge: "leading": calls keep coming during a long burst, and are never closer than the wait" |
| 4 | Delayed call gets the first waiting event, not the latest | "debounce, a number: the listener runs once after the burst, with the latest event", and 14 more |
| 5 | Debounce defaults to "both" | "debounce, a number: the listener runs once after the burst, with the latest event", and 49 more |
| 6 | Throttle defaults to "leading" | "an exception in a listener is reported, at once or delayed", and 3 more |
| 7 | Throttle defaults to "trailing" | "an exception in a listener is reported, at once or delayed", and 16 more |
| 8 | "both" also delays the leading event, so a lone event runs twice | "debounce, edge: "both": the listener runs at the start, and at the end if more events came", and 4 more |
| 9 | A throttled delayed call starts no new period | "throttle, edge: "both": calls keep coming during a long burst, and are never closer than the wait", and 2 more |
| 10 | A debounced delayed call starts a new wait too | nothing at first; now "debounce, edge: "both": an event right after the delayed call starts a new burst at once" |
| 11 | The new throttle period starts after the delayed call runs | "throttle: the new period starts before the delayed call runs" |
| 12 | A throttle timer that ends with nothing waiting starts again | "an exception in a listener is reported, at once or delayed", and 5 more |
| 13 | The timer starts after the leading call runs | "an event dispatched by the listener itself is part of the burst" |
| 14 | Removing the listener leaves the waiting call | "removeEventListener() drops a waiting call, with {"debounce":100}", and 3 more |
| 15 | Aborting the signal removes the listener but leaves the waiting call | "aborting the signal drops a waiting call, with {"debounce":100}", and 2 more |
| 16 | The signal is ignored | "aborting the signal drops a waiting call, with {"debounce":100}", and 3 more |
| 17 | A signal that is already aborted still adds the listener | "aborting the signal drops a waiting call, with {"debounce":100}", and 3 more |
| 18 | `once` removes the listener at the first event, dropping the delayed call | "after a delayed call, the event is as it was before", and 1 more |
| 19 | `once` removes the listener at the first event, but keeps that delayed call | "once with debounce: the listener runs once, with the last event of the first burst" |
| 20 | `once` is ignored in a delayed call | "once with debounce: the listener runs once, with the last event of the first burst", and 1 more |
| 21 | `once` is ignored in a leading call | "once with throttle: the listener runs at once, and nothing waits" |
| 22 | `once` in a delayed call removes the listener after it runs | "once: the listener is removed before it runs" |
| 23 | `once` with "both" removes the listener at the leading call but keeps later events waiting | "once with throttle: the listener runs at once, and nothing waits" |
| 24 | Both options together: debounce wins | "both debounce and throttle throws a TypeError, and adds nothing", and 2 more |
| 25 | Passive: false is accepted and preventDefault() works in a leading call | "passive: false with debounce throws a TypeError, and adds nothing", and 1 more |
| 26 | Passive: false is accepted, and ignored | "passive: false with debounce throws a TypeError, and adds nothing", and 1 more |
| 27 | A listener with a limit is not passive by default | "preventDefault() does nothing in a call at the leading edge, with {"debounce":{"wait":3600000,"edge":"leading"}}", and 1 more |
| 28 | preventDefault() works in a delayed call | "preventDefault() does nothing in a delayed call, and defaultPrevented stays false" |
| 29 | returnValue = false works in a delayed call | "preventDefault() does nothing in a delayed call, and defaultPrevented stays false" |
| 30 | defaultPrevented is a snapshot from when the event reached the listener | "a delayed call sees that a later listener prevented the default action" |
| 31 | Adding the same callback again replaces the limit | "adding the same callback again does nothing, whatever the limit" |
| 32 | The limit is part of what identifies a listener, so the callback is added twice | "adding the same callback again does nothing, whatever the limit" |
| 33 | Options are not checked when the callback is null | "the options are checked even if nothing would be added" |
| 34 | Options are not checked when the signal is aborted | "the options are checked even if nothing would be added", and 1 more |
| 35 | No [EnforceRange]: a negative wait is 0 | "a negative wait throws a TypeError, and adds nothing", and 2 more |
| 36 | No [EnforceRange]: NaN and Infinity are 0 | "NaN throws a TypeError, and adds nothing", and 3 more |
| 37 | Wait is a double: fractions are kept, and -0.9 throws | "a wait that truncates to 0 is 0" |
| 38 | Wait is unsigned long: over 2^32 - 1 throws | "the longest wait works as a wait" |
| 39 | A long wait overflows a 32-bit timer and ends at once | "the longest wait works as a wait", and 1 more |
| 40 | Null is a missing option | "null throws a TypeError, and adds nothing", and 1 more |
| 41 | A wait of 0 means no limit | "debounce: 0 runs the listener once in a later task", and 2 more |
| 42 | An object without a wait gets a default of 0 | "null throws a TypeError, and adds nothing", and 3 more |
| 43 | An unknown edge is ignored | "an edge that doesn't exist throws a TypeError, and adds nothing", and 2 more |
| 44 | Edge is matched without regard to case | "an edge with capital letters throws a TypeError, and adds nothing" |
| 45 | Wait is read before edge | "the options are read once each, capture first and the rest in alphabetical order" |
| 46 | Throttle is read right after debounce, not last | "the options are read once each, capture first and the rest in alphabetical order" |
| 47 | Target and srcElement are not restored in a delayed call | "inside a shadow tree, target is the same as without a limit, for an event that is not composed", and 2 more |
| 48 | srcElement is not restored | "inside a shadow tree, target is the same as without a limit, for an event that is not composed", and 1 more |
| 49 | currentTarget is not restored | "target, currentTarget, eventPhase, composedPath(), and this are the same as without a limit", and 9 more |
| 50 | eventPhase is always AT_TARGET in a delayed call | "target, currentTarget, eventPhase, composedPath(), and this are the same as without a limit", and 4 more |
| 51 | relatedTarget is not restored | "relatedTarget is the element in the shadow tree" |
| 52 | Touch lists are not restored | nothing: no page can tell in Chromium with an event made by script, and real touches were not tried |
| 53 | composedPath() is empty in a delayed call | "target, currentTarget, eventPhase, composedPath(), and this are the same as without a limit", and 6 more |
| 54 | composedPath() is worked out as seen from the target, showing closed trees | "outside a closed shadow tree, a delayed call does not reveal what is inside", and 1 more |
| 55 | The event is copied: state is kept once per event, so a second dispatch overwrites the first | "an event that is dispatched twice has the right target in each delayed call", and 1 more |
| 56 | The event is not put back after a delayed call | "after a delayed call, the event is as it was before", and 2 more |
| 57 | The event is not put back when the listener throws | "an exception in a listener is reported, at once or delayed" |
| 58 | The dispatch flag is not set during a delayed call: the event can be dispatched again | "an event cannot be dispatched or initialized again during its delayed call" |
| 59 | The dispatch flag is left set after a delayed call | "after a delayed call, the event is as it was before", and 2 more |
| 60 | stopPropagation() in a delayed call sticks, and stops a later dispatch | "stopping propagation in a delayed call does not affect a later dispatch", and 1 more |
| 61 | cancelBubble stays false after stopPropagation() in a delayed call | "stopping propagation in a delayed call does not affect a later dispatch" |
| 62 | A later listener stopping the event cancels the delayed call | nothing at first; now "a later listener that stops the event does not stop the delayed call, or show in cancelBubble" |
| 63 | An event prevented by a later listener cancels the delayed call | "a delayed call sees that a later listener prevented the default action" |
| 64 | window.event is not set in a delayed call | "window.event is the event during a delayed call, except in a shadow tree", and 1 more |
| 65 | window.event is also set in a shadow tree | "window.event is the event during a delayed call, except in a shadow tree", and 1 more |
| 66 | window.event is left set after a delayed call | "window.event is the event during a delayed call, except in a shadow tree", and 2 more |
| 67 | Whether the listener is in a shadow tree is worked out when the call runs | nothing at first; now "window.event goes by where the listener was when the event reached it" |
| 68 | `this` is undefined in a delayed call | "target, currentTarget, eventPhase, composedPath(), and this are the same as without a limit", and 5 more |
| 69 | handleEvent is looked up when the listener is added | "handleEvent is looked up when the listener runs" |
| 70 | handleEvent is looked up when the event reaches the listener | "window.event is the event during a delayed call, except in a shadow tree", and 2 more |
| 71 | `this` is the target, not the object, for a handleEvent in a delayed call | "handleEvent is looked up when the listener runs" |
| 72 | An exception in a delayed call is swallowed | "an exception in a listener is reported, at once or delayed" |
| 73 | An exception in a listener stops its timer and removes it | "an exception in a listener is reported, at once or delayed" |
| 74 | The limit is shared by all listeners on a target | "capture works with a limit, and makes a separate listener" |
| 75 | Each event target inside the listener’s target has a limit of its own | "events from different descendants share the limit of a listener on their parent" |
| 76 | Capture and bubble listeners with the same callback share a limit | "capture works with a limit, and makes a separate listener", and 1 more |
| 77 | A debounced call with wait 0 runs in a microtask | "debounce: 0 runs the listener once in a later task" |
| 78 | A wait of 0 with debounce runs in the event itself | "debounce: 0 runs the listener once in a later task", and 1 more |
| 79 | An event that was stopped before the listener still counts | "an event that is stopped before it reaches the listener does not count", and 3 more |
| 80 | A callback added again after removal inherits the running period | "a callback that is removed and added again starts fresh" |
| 81 | A delayed call is dropped if its target left the document | "limits work in a worker", and 1 more |
| 82 | A wait goes on, and the call runs, after the frame’s document is gone | nothing at first; now "a waiting call is lost when its document goes away" |
| 83 | A delayed call starts with cancelBubble true if a later listener stopped the event | nothing at first; now "a later listener that stops the event does not stop the delayed call, or show in cancelBubble" |
| 84 | removeEventListener() finds the listener only when the limit option is given again | "removeEventListener() drops a waiting call, with {"debounce":100}", and 4 more |
| 85 | removeEventListener() reads and checks the limit options | "removeEventListener() goes by capture, and does not look at the limit" |
| 86 | Throttle never sends a last call when only one extra event came | "an exception in a listener is reported, at once or delayed", and 2 more |
| 87 | The wait is measured from the first event’s timeStamp of the burst for debounce trailing with 0 events lost (maxWait of 3 waits) | "debounce: each event starts the wait again" |
| 88 | Type is not restored | "type and target are as they were even if the event was initialized again while the call waited" |
| 89 | The signal of a second add that does nothing removes the first listener when it aborts | nothing at first; now "the signal of a second add that does nothing does not remove the first listener" |
| 90 | composedPath() returns the same array each time in a delayed call | nothing at first; now "composedPath() gives a new array each time in a delayed call" |
| 91 | Removing a listener runs its waiting call at once | "removeEventListener() drops a waiting call, with {"debounce":100}", and 7 more |
| 92 | A waiting call with a target that is not connected at the event never comes, as if its document were not active | "window.event is the event during a delayed call, except in a shadow tree", and 2 more |
| 93 | A timer of another document still holds the listener | "when a listener starts fresh in another document, an older waiting call is dropped" |
| 94 | A fresh start leaves the old waiting call | "when a listener starts fresh in another document, an older waiting call is dropped" |
| 95 | Removal goes by the abort event | "aborting the signal removes the listener even if another listener stops the abort event", and 2 more |
| 96 | A dispatch in a delayed call sees the outer window.event | "an event dispatched during a delayed call is window.event for its own listeners" |
| 97 | initEvent() works in a delayed call | nothing at first; now "an event cannot be dispatched or initialized again during its delayed call" |
