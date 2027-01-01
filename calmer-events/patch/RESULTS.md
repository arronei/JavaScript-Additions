# Calmer events patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 107/107 proposal tests; web_tests: All 9 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/calmer-events`.

Ran 2027-01-01 06:09 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

16 tests: 16 passed.

<details markdown="1"><summary>16 passed</summary>

- `calmer-events/tests/debounce.html` (13/13 subtests)
- `calmer-events/tests/delayed-calls.html` (21/21 subtests)
- `calmer-events/tests/documents.html` (4/4 subtests)
- `calmer-events/tests/options.html` (36/36 subtests)
- `calmer-events/tests/prevent-default.html` (5/5 subtests)
- `calmer-events/tests/removing.html` (17/17 subtests)
- `calmer-events/tests/throttle.html` (11/11 subtests)
- `wpt_internal/calmer-events/edge-cases.https.html`
- `wpt_internal/calmer-events/prevent-default.html`
- `wpt_internal/calmer-events/removing.html`
- `wpt_internal/calmer-events/debounce.html`
- `wpt_internal/calmer-events/throttle.html`
- `wpt_internal/calmer-events/worklet.https.html`
- `wpt_internal/calmer-events/documents.html`
- `wpt_internal/calmer-events/delayed-calls.html`
- `wpt_internal/calmer-events/options.html`

</details>

## Memory safety

**Passed**: 433 tests ran as expected, 10 didn't: 9 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 23:46 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

454 tests: 415 passed, 11 skipped, 1 unexpected pass, 18 expected failures, 9 known failures.

### Didn't pass or didn't run

- `external/wpt/touch-events/hover-state-after-tap-with-prior-mouse-position.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Cross-origin iframe: tap in iframe after mousemove in iframe does not revert hover on layout change
    assert_true: iframe #child-a should be hovered before tap expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/hover-state-caused-by-compatibility-mouse-events.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The compatibility mouse events should set :hover, but shouldn&#39;t be preserved after the target is replaced: The compatibility mouse events should be fired
    assert_equals: expected &quot;[{ type: \\&quot;mouseover\\&quot;, target: div.target },{ type: \\&quot;mousemove\\&quot;, target: div.target },{ type: \\&quot;mousedown\\&quot;, target: div.target },{ type: \\&quot;mouseup\\&quot;, target: div.target },{ type: \\&quot;click\\&quot;, target: div.target }]&quot; but got &quot;[{ type: \\&quot;mousemove\\&quot;, target: div.target },{ type: \\&quot;mousedown\\&quot;, target: div.target },{ type: \\&quot;mouseup\\&quot;, target: div.target },{ type: \\&quot;click\\&quot;, target: div.target }]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/mouseevents-after-touchend.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Single tap whose touchstart is consumed should not cause a click
    assert_equals: expected &quot;[ { type: touchend, target: child, changedTouches: 1, touches: 0 } ]&quot; but got &quot;[ { type: touchend, target: child, changedTouches: 1, touches: 0 }, { type: mousemove, target: child, detail: 0, button: 0, buttons: 0 }, { type: mousedown, target: child, detail: 1, button: 0, buttons: 1 }, { type: mouseup, target: child, detail: 1, button: 0, buttons: 0 }, { type: click, target: child, detail: 1, button: 0, buttons: 0 } ]&quot;
  [FAIL] Multi tap should not cause mouse events
    assert_equals: expected &quot;[ { type: touchend, target: child, changedTouches: 2, touches: 0 } ]&quot; but got &quot;[ { type: touchend, target: child, changedTouches: 1, touches: 1 }, { type: touchend, target: child, changedTouches: 1, touches: 0 }, { type: mousemove, target: child, detail: 0, button: 0, buttons: 0 }, { type: contextmenu, target: child, detail: 0, button: -1, buttons: 0 } ]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/touch-retargeting-dom-mutation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Disconnecting &lt;input&gt; then changing .type during multi-touch does not leak UA shadow DOM nodes
    assert_equals: Expected both active touches on light touchstart expected 2 but got 0
  [FAIL] Removing a light DOM touch target preserves it in event.touches
    assert_equals: Expected both active touches on light touchstart expected 2 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/Event-stopPropagation-cancel-bubbling.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] stopPropagation in a capture handler on EventTarget cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on Window cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on MessagePort cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture message handler on Window cancels bubble message handlers for postMessage()
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [46716:54744:1229/151207.050:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff79ed06f3a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff79ed2c0db+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff79ef39803+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff79ef392f6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7ff79ef99d30+b0] (D:\src\chromium\src\base\check.cc:205)
  STDERR: 	content_shell!logging::NotReachedNoreturnError::~NotReachedNoreturnError [0x7ff79ef9960b+b] (D:\src\chromium\src\base\check.cc:378)
  STDERR: 	content_shell!blink::NavigationApi::DispatchNavigateEvent [0x7ff7a76fbdbd+6c5d]
  STDERR: 	content_shell!blink::History::StateObjectAdded [0x7ff7a9230fc8+5d8]
  STDERR: 	content_shell!blink::History::pushState [0x7ff7a92307cc+50c]</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/traverseTo-detach.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] event is canceled when an iframe is detached
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/single-touch.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Verify touch events for a single touch drag operation
    assert_array_equals: unexpected event ordering lengths differ, expected array [&quot;target0:touchstart&quot;, &quot;target0:touchmove&quot;, &quot;target0:touchmove&quot;, &quot;target0:touchend&quot;] length 4, got [&quot;target0:touchstart&quot;, &quot;target0:touchmove&quot;, &quot;target0:touchend&quot;] length 3
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/touch-events/touch-retargeting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>415 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/touch-events/expose-legacy-touch-event-apis.html`
- `external/wpt/touch-events/multi-touch-touchmove.html`
- `external/wpt/touch-events/touchmove-within-slop.tentative.html`
- `external/wpt/touch-events/touch-action-document-crash.html`
- `external/wpt/touch-events/pinch-zoom-change.html`
- `external/wpt/touch-events/multi-touch-interactions.html`
- `external/wpt/touch-events/touch-globaleventhandler-interface.html`
- `external/wpt/touch-events/historical.html`
- `external/wpt/touch-events/touch-touchevent-constructor.html`
- `external/wpt/touch-events/idlharness.window.html`
- `external/wpt/touch-events/multi-touch-interfaces.html`
- `external/wpt/touch-events/single-touch-vertical-rl.html`
- `external/wpt/touch-events/single-tap-when-touchend-listener-use-sync-xhr.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `wpt_internal/calmer-events/removing.html`
- `wpt_internal/calmer-events/prevent-default.html`
- `wpt_internal/calmer-events/edge-cases.https.html`
- `wpt_internal/calmer-events/throttle.html`
- `wpt_internal/calmer-events/debounce.html`
- `wpt_internal/calmer-events/options.html`
- `wpt_internal/calmer-events/worklet.https.html`
- `wpt_internal/calmer-events/delayed-calls.html`
- `wpt_internal/calmer-events/documents.html`

</details>

## Regressions

**Passed**: 424 tests ran as expected, 10 didn't: 9 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-29 23:46 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

445 tests: 406 passed, 11 skipped, 1 unexpected pass, 18 expected failures, 9 known failures.

### Didn't pass or didn't run

- `external/wpt/touch-events/hover-state-caused-by-compatibility-mouse-events.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] The compatibility mouse events should set :hover, but shouldn&#39;t be preserved after the target is replaced: The compatibility mouse events should be fired
    assert_equals: expected &quot;[{ type: \\&quot;mouseover\\&quot;, target: div.target },{ type: \\&quot;mousemove\\&quot;, target: div.target },{ type: \\&quot;mousedown\\&quot;, target: div.target },{ type: \\&quot;mouseup\\&quot;, target: div.target },{ type: \\&quot;click\\&quot;, target: div.target }]&quot; but got &quot;[{ type: \\&quot;mousemove\\&quot;, target: div.target },{ type: \\&quot;mousedown\\&quot;, target: div.target },{ type: \\&quot;mouseup\\&quot;, target: div.target },{ type: \\&quot;click\\&quot;, target: div.target }]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when submitting a &lt;form&gt; element that navigates same-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-crossdocument-crossorigin-sameorigindomain.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] sourceElement when clicking on an &lt;a&gt; element that navigates cross-document targeting a same-origin-domain (but cross-origin) window
    Failed to read a named property &#39;navigation&#39; from &#39;Window&#39;: Blocked a frame with origin &quot;http://web-platform.test:8001&quot; from accessing a cross-origin frame.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/touch-retargeting-dom-mutation.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Disconnecting &lt;input&gt; then changing .type during multi-touch does not leak UA shadow DOM nodes
    assert_equals: Expected both active touches on light touchstart expected 2 but got 0
  [FAIL] Removing a light DOM touch target preserves it in event.touches
    assert_equals: Expected both active touches on light touchstart expected 2 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/hover-state-after-tap-with-prior-mouse-position.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Cross-origin iframe: tap in iframe after mousemove in iframe does not revert hover on layout change
    assert_true: iframe #child-a should be hovered before tap expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/mouseevents-after-touchend.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Single tap whose touchstart is consumed should not cause a click
    assert_equals: expected &quot;[ { type: touchend, target: child, changedTouches: 1, touches: 0 } ]&quot; but got &quot;[ { type: touchend, target: child, changedTouches: 1, touches: 0 }, { type: mousemove, target: child, detail: 0, button: 0, buttons: 0 }, { type: mousedown, target: child, detail: 1, button: 0, buttons: 1 }, { type: mouseup, target: child, detail: 1, button: 0, buttons: 0 }, { type: click, target: child, detail: 1, button: 0, buttons: 0 } ]&quot;
  [FAIL] Multi tap should not cause mouse events
    assert_equals: expected &quot;[ { type: touchend, target: child, changedTouches: 2, touches: 0 } ]&quot; but got &quot;[ { type: touchend, target: child, changedTouches: 1, touches: 1 }, { type: touchend, target: child, changedTouches: 1, touches: 0 }, { type: mousemove, target: child, detail: 0, button: 0, buttons: 0 }, { type: contextmenu, target: child, detail: 0, button: -1, buttons: 0 } ]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/Event-stopPropagation-cancel-bubbling.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] stopPropagation in a capture handler on EventTarget cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on Window cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on MessagePort cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture message handler on Window cancels bubble message handlers for postMessage()
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler-infinite.optional.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught RangeError: Maximum call stack size exceeded.</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/signal-abort-reentry-navigate-api-tracker.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/navigation-api/navigate-event/intercept-stops-ongoing-cross-document-navigation.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/navigation-api/navigate-event/reentry-from-focus-reset-navigate-api-tracker.html`: **expected failure** (CRASH). Chromium's test expectations already expect it to fail: CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [29220:3132:1229/150016.290:FATAL:third_party\blink\renderer\core\navigation_api\navigation_api.cc:797] Check failed: !ongoing_api_method_tracker_. 
  STDERR: 	base!base::debug::CollectStackTrace [0x7fff34426195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7fff34400e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7fff3425eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7fff3425ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::CheckLogMessage::~CheckLogMessage [0x7fff342291db+5b] (o:\base\check.cc:205)
  STDERR: 	base!logging::CheckNoreturnError::~CheckNoreturnError [0x7fff34228c4b+b] (o:\base\check.cc:373)
  STDERR: 	blink_core!blink::NavigationApi::DispatchNavigateEvent [0x7ffea5609ddd+38ad]
  STDERR: 	blink_core!blink::History::StateObjectAdded [0x7ffea3ede9b8+438]
  STDERR: 	blink_core!blink::History::pushState [0x7ffea3ede4dc+1cc]
  STDERR: 	blink_core!blink::V8History::InstallUnconditionalProperties [0x7ffea695b404+1374]
  STDERR: 	v8!Builtins_CallApiCallbackGeneric [0x7ffea16ed3a0+a0]
  STDERR: 	v8!Builtins_InterpreterEntryTrampoline [0x7ffea16eace9+169]</pre>

  </details>
- `external/wpt/navigation-api/navigate-event/traverseTo-detach.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] event is canceled when an iframe is detached
    assert_true: expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/touch-events/single-touch.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] Verify touch events for a single touch drag operation
    assert_array_equals: unexpected event ordering lengths differ, expected array [&quot;target0:touchstart&quot;, &quot;target0:touchmove&quot;, &quot;target0:touchmove&quot;, &quot;target0:touchend&quot;] length 4, got [&quot;target0:touchstart&quot;, &quot;target0:touchmove&quot;, &quot;target0:touchend&quot;] length 3
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/touch-events/touch-retargeting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin-sameorigindomain.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>406 passed</summary>

- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-crossdocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/open-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-sameorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-click-samedocument-sameorigin-crossorigindomain.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-samedocument-crossorigin-detached-handler.tentative.html`
- `external/wpt/navigation-api/navigate-event/cross-window/sourceElement-submit-samedocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/submit-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/cross-window/location-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-crossdocument-crossorigin.html`
- `external/wpt/navigation-api/navigate-event/cross-window/click-samedocument-crosssite.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/replaceState-inside-back-handler.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-reload.html`
- `external/wpt/navigation-api/navigate-event/intercept-resolve.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-back.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler-reject.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-same-document.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-single-handler.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/restore-after-bfcache.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-restore-callback-abort.html`
- `external/wpt/navigation-api/navigate-event/defer/tentative/defer-with-multiple-handlers-and-single-reject.html`
- `external/wpt/navigation-api/navigate-event/intercepted-navigation-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-navigates-top-and-same-doc-child-and-cross-doc-child.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-same-document.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-cross-origin.sub.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault-then-traverseTo.html`
- `external/wpt/navigation-api/navigate-event/intercept-same-document-history-back.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigate-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-cross-site-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-meta-refresh.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-cross-port.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-opaque-origin.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-onformdata-navigate-crash.html`
- `external/wpt/navigation-api/navigate-event/same-url-replace-cross-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-nested-navigateerror.html`
- `external/wpt/navigation-api/navigate-event/event-constructor.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigate-event-canintercept-should-compare-percent-encoded-username-and-password.html`
- `external/wpt/navigation-api/navigate-event/potentially-reset-focus-no-document-element-crash.html`
- `external/wpt/navigation-api/navigate-event/intercept-on-synthetic-event.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-origin-focus-without-user-activation.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-throws.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-replaceState-crash.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-back-forward.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document.html`
- `external/wpt/navigation-api/navigate-event/intercept-canceled-event.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop-after-intercept.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-cross-origin-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate-cross-site-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-same-document-preventDefault-multiple-windows.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-with-target.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-fragment.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-href.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-window-stop.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-requestSubmit.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-in-iframe-same-document-preventDefault-then-retry.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-window-stop-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-with-target.html`
- `external/wpt/navigation-api/navigate-event/intercept-and-navigate.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-does-not-fire-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-fragment-via-navigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-multiple-times-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-navigate.html`
- `external/wpt/navigation-api/navigate-event/sourceElement-shadow-tree.html`
- `external/wpt/navigation-api/navigate-event/intercept-detach-multiple.html`
- `external/wpt/navigation-api/navigate-event/cross-origin-traversal-redirect.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-returns-non-promise.html`
- `external/wpt/navigation-api/navigate-event/navigation-traverseTo-top-cancels-cross-document-child.html`
- `external/wpt/navigation-api/navigate-event/defaultPrevented-navigation-preempted.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-pushState.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-url.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-download.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-same-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-javascript.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-navigation-navigate.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-bfcache.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-traverse.html`
- `external/wpt/navigation-api/navigate-event/intercept-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-window-open-self.html`
- `external/wpt/navigation-api/navigate-event/navigate-svg-anchor-download-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-after-fragment.html`
- `external/wpt/navigation-api/navigate-event/dangling-navigate-event-after-bfcache-restore.html`
- `external/wpt/navigation-api/navigate-event/navigate-form.html`
- `external/wpt/navigation-api/navigate-event/intercept-after-dispatch.html`
- `external/wpt/navigation-api/navigate-event/navigate-to-srcdoc.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-userInitiated.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-cross-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/navigate-form-get-sourceElement.html`
- `external/wpt/navigation-api/navigate-event/document-open-after-replaceState.html`
- `external/wpt/navigation-api/navigate-event/intercept-popstate-no-handler.html`
- `external/wpt/navigation-api/navigate-event/navigatesuccess-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-replaceState.html`
- `external/wpt/navigation-api/navigate-event/navigate-iframe-location.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-after-detach.html`
- `external/wpt/navigation-api/navigate-event/navigate-anchor-same-origin-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-dynamic-index.html`
- `external/wpt/navigation-api/navigate-event/intercept-navigation-back.html`
- `external/wpt/navigation-api/navigate-event/navigate-destination-getState-reload.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-detached-iframe.tentative.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-cross-document.html`
- `external/wpt/navigation-api/navigate-event/navigation-back-same-document-preventDefault.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-detach-in-onnavigate.html`
- `external/wpt/navigation-api/navigate-event/intercept-handler-null-or-undefined.html`
- `external/wpt/navigation-api/navigate-event/navigate-navigation-back-same-document-in-iframe.html`
- `external/wpt/navigation-api/navigate-event/signal-abort-intercept.html`
- `external/wpt/navigation-api/navigate-event/intercept-cross-document-same-origin.html`
- `external/wpt/navigation-api/navigate-event/intercept-no-beforeunload.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-traversal-during-onnavigate-should-reject.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-go-0.html`
- `external/wpt/navigation-api/navigate-event/navigate-history-back-noop.html`
- `external/wpt/navigation-api/navigate-event/navigate-multiple-history-pushState.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/touch-events/touchmove-within-slop.tentative.html`
- `external/wpt/touch-events/multi-touch-touchmove.html`
- `external/wpt/touch-events/historical.html`
- `external/wpt/touch-events/touch-globaleventhandler-interface.html`
- `external/wpt/touch-events/expose-legacy-touch-event-apis.html`
- `external/wpt/touch-events/single-touch-vertical-rl.html`
- `external/wpt/touch-events/pinch-zoom-change.html`
- `external/wpt/touch-events/idlharness.window.html`
- `external/wpt/touch-events/touch-action-document-crash.html`
- `external/wpt/touch-events/multi-touch-interfaces.html`
- `external/wpt/touch-events/single-tap-when-touchend-listener-use-sync-xhr.html`
- `external/wpt/touch-events/touch-touchevent-constructor.html`
- `external/wpt/touch-events/multi-touch-interactions.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`

</details>

## Performance

**Passed**: blink_perf.events, 3 pages: -0.1% overall with the feature on, medians of 5 runs of each, in the same build. The runs with it off also had every other JavaScript Additions feature off. Not compared with a build without the patch.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-26 03:08 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, mojom or browser-process code.
- **Shadow trees:** a delayed call sees the retargeted target, path and touch lists that the listener would have seen at once, so it reveals nothing more. The event is put back after the call.
- **Lifetime:** all state is garbage collected. The timer's task holds the listener strongly only while a call waits, and is cancelled when the context is destroyed or the listener removed.
- **Script in a call:** the timer and the listener's removal are handled before the callback runs, so a callback can remove itself, dispatch events or remove its frame.
- **Callbacks from a document that is gone** or in the back/forward cache don't run.
- Two independent reviews, both by reading: no compile error, crash or leak found in the feature code. Their findings are fixed or listed as gaps.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
