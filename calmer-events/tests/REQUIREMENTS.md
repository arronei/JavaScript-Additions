# Calmer events: requirements and tests

The testable requirements in the [Calmer Events spec](https://arronei.github.io/JavaScript-Additions/calmer-events/spec/),
section by section, with the subtests that check them. Where a file's subtests all check a requirement, only the file is
named.

How it's checked: **automated** (testharness.js), or **untestable** (nothing a page can see).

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
| CE-13 | #when-an-event-comes | With `debounce`, every event starts the wait again | debounce.html "debounce: each event starts the wait again", "debounce, edge: \"leading\": ignored events start the wait again too" | automated | covered |
| CE-14 | #when-an-event-comes | The listener runs at once, at the end, or both, as the edge says | debounce.html and throttle.html | automated | covered |
| CE-15 | #when-an-event-comes | A delayed call gets the latest event | debounce.html and throttle.html | automated | covered |
| CE-16 | #when-an-event-comes | An event that is stopped before the listener doesn't count | debounce.html "an event that is stopped before it reaches the listener does not count" | automated | covered |
| CE-17 | #when-an-event-comes | Each listener has a limit of its own, shared by the events of its target's descendants | debounce.html "each listener has a limit of its own", "events from different descendants share the limit of a listener on their parent"; options.html "capture works with a limit, and makes a separate listener" | automated | covered |
| CE-18 | #when-an-event-comes | The timer starts before the listener runs | debounce.html "an event dispatched by the listener itself is part of the burst"; throttle.html "throttle: the new period starts before the delayed call runs" | automated | covered |
| CE-19 | #when-the-time-is-up | A call never comes before the wait is over, and comes in a later task | debounce.html, throttle.html; debounce.html "debounce: 0 runs the listener once in a later task" | automated | covered |
| CE-20 | #when-the-time-is-up | With `throttle`, a delayed call starts a new period | throttle.html "throttle: a delayed call starts a new period", "…: calls keep coming during a long burst, and are never closer than the wait" | automated | covered |
| CE-21 | #when-the-time-is-up | A target with a waiting call is kept alive | none: needs garbage collection at a known moment | none | gap |
| CE-22 | #when-the-time-is-up | Limits work in workers | documents.html "limits work in a worker" | automated | covered |
| CE-23 | #delayed-calls | In a delayed call, the event's `target`, `currentTarget`, `eventPhase`, `relatedTarget`, and `composedPath()` are as they were | delayed-calls.html, the subtests about them | automated | partly: touch lists, and the older names of animation events, aren't tested |
| CE-24 | #delayed-calls | Outside a closed shadow tree, a delayed call doesn't reveal what is inside | delayed-calls.html "outside a closed shadow tree, a delayed call does not reveal what is inside" | automated | covered |
| CE-25 | #delayed-calls | After the call, the event is as it was before | delayed-calls.html "after a delayed call, the event is as it was before", "stopping propagation in a delayed call does not affect a later dispatch" | automated | covered |
| CE-26 | #delayed-calls | The event can't be dispatched or initialized during the call | delayed-calls.html "an event cannot be dispatched or initialized again during its delayed call" | automated | covered |
| CE-27 | #delayed-calls | `window.event` is the event, except in a shadow tree | delayed-calls.html "window.event is the event during a delayed call, except in a shadow tree" | automated | covered |
| CE-28 | #delayed-calls | An exception is reported | delayed-calls.html "an exception in a listener is reported, at once or delayed" | automated | covered |
| CE-29 | #delayed-calls | `handleEvent` is looked up when the listener runs | delayed-calls.html "handleEvent is looked up when the listener runs" | automated | covered |
| CE-30 | #removing | Removing the listener, or aborting its signal, drops the waiting call | removing.html, the first four subtests | automated | covered |
| CE-31 | #removing | A callback that is added again is a new listener | removing.html "a callback that is removed and added again starts fresh", "the wait of a removed listener does not affect the one added after it" | automated | covered |
| CE-32 | #removing | With `once`, the listener is removed just before it first runs | removing.html, the three subtests that start with "once" | automated | covered |
| CE-33 | #removing | Removing an element from the document leaves the waiting call | removing.html "a waiting call still comes after its elements leave the document" | automated | covered |
| CE-34 | #leaving | A waiting call is lost with its document | documents.html "a waiting call is lost when its document goes away" | automated | covered |
| CE-35 | #leaving | The wait stops while the page is kept for the Back button, and goes on after | none yet | none | gap |
| CE-36 | #delayed-calls | Timing info is recorded for a delayed call | none: the Long Animation Frames API decides what is shown | none | gap |

Summary: 36 requirements. 32 are covered by automated tests, 1 partly, and 3 are gaps.
