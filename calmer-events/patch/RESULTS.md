# Calmer events patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 9/9 web test files (the proposal's 7 and the patch's 2) and 4/4 unit tests on Chromium dc3b9634bb, built with every other patch, with every experimental feature on. The unit tests ran with a local edit that isn't in this patch: it sets the network state before the test page starts, because of a startup crash that comes from another patch.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/calmer-events`.

Ran 2026-12-26 02:36 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Memory safety

**Pending**: The AddressSanitizer check hasn't been run yet. It comes with a later full build.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: 434 existing Chromium tests (DOM events, touch events, the navigate event and form submission) give the same results with every proposal on and with every proposal off. In both, 8 fail that Chromium expects to pass, and 1 passes that it expects to fail.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-26 02:43 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Performance

**Passed**: blink_perf.events, 3 pages: -0.1% overall with the feature on, medians of 5 runs of each, in the same build. The runs with it off also had every other JavaScript Additions feature off. Not compared with a build without the patch.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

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

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
