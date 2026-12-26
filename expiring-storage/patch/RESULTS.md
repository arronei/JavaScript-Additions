# Expiring storage patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 76/76 proposal tests; web_tests: All 8 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/expiring-storage`.

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

16 tests: 15 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/expiring-storage/manual/restart-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>15 passed</summary>

- `expiring-storage/tests/documents.html` (7/7 subtests)
- `expiring-storage/tests/events.html` (11/11 subtests)
- `expiring-storage/tests/idl.html` (4/4 subtests)
- `expiring-storage/tests/limits.html` (11/11 subtests)
- `expiring-storage/tests/options.html` (24/24 subtests)
- `expiring-storage/tests/other-methods.html` (9/9 subtests)
- `expiring-storage/tests/storing-again.html` (10/10 subtests)
- `wpt_internal/expiring-storage/other-methods.html`
- `wpt_internal/expiring-storage/idl.html`
- `wpt_internal/expiring-storage/edge-cases.html`
- `wpt_internal/expiring-storage/events.html`
- `wpt_internal/expiring-storage/documents.html`
- `wpt_internal/expiring-storage/limits.html`
- `wpt_internal/expiring-storage/storing-again.html`
- `wpt_internal/expiring-storage/options.html`

</details>

## Memory safety

**Passed**: All 87 tests ran as expected.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

90 tests: 86 passed, 3 skipped, 1 flaky.

### Didn't pass or didn't run

- `external/wpt/webstorage/event_case_sensitive.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] localStorage storage events fire even when only the case of the value changes.
    assert_unreached: got at least 1, expected only 0 events Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/webstorage/storage_session-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/webstorage/storage_local-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/expiring-storage/manual/restart-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>86 passed</summary>

- `external/wpt/webstorage/event_session_storagearea.html`
- `external/wpt/webstorage/missing_arguments.window.html`
- `external/wpt/webstorage/sessionStorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/localstorage-about-blank-3P-iframe-opens-3P-window.partitioned.html`
- `external/wpt/webstorage/storage_session_window_reopen.window.html`
- `external/wpt/webstorage/event_local_newvalue.html`
- `external/wpt/webstorage/symbol-props.window.html`
- `external/wpt/webstorage/storage_clear.window.html`
- `external/wpt/webstorage/event_local_oldvalue.html`
- `external/wpt/webstorage/event_local_key.html`
- `external/wpt/webstorage/storage_session_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/storage_key_empty_string.window.html`
- `external/wpt/webstorage/storage_key.window.html`
- `external/wpt/webstorage/storage_session_window_open.window.html`
- `external/wpt/webstorage/event_constructor.window.html`
- `external/wpt/webstorage/storage_getitem.window.html`
- `external/wpt/webstorage/event_session_oldvalue.html`
- `external/wpt/webstorage/storage_local_window_open.window.html`
- `external/wpt/webstorage/storage_supported_property_names.window.html`
- `external/wpt/webstorage/event_local_removeitem.html`
- `external/wpt/webstorage/localstorage-share-data-unrelated-origins.html`
- `external/wpt/webstorage/storage_indexing.window.html`
- `external/wpt/webstorage/storage_set_value_enumerate.window.html`
- `external/wpt/webstorage/event_local_url.html`
- `external/wpt/webstorage/event_no_duplicates.html`
- `external/wpt/webstorage/event_session_url.html`
- `external/wpt/webstorage/event_local_storagearea.html`
- `external/wpt/webstorage/event_session_newvalue.html`
- `external/wpt/webstorage/storage_in.window.html`
- `external/wpt/webstorage/storage_functions_not_overwritten.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=srcdoc`
- `external/wpt/webstorage/event_session_removeitem.html`
- `external/wpt/webstorage/storage_session_quota_independent_from_local.window.html`
- `external/wpt/webstorage/storage_session_window_noopener.window.html`
- `external/wpt/webstorage/storage_setitem.window.html`
- `external/wpt/webstorage/storage_removeitem.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=blank`
- `external/wpt/webstorage/event_setattribute.html`
- `external/wpt/webstorage/event_basic.html`
- `external/wpt/webstorage/storage_enumerate.window.html`
- `external/wpt/webstorage/event_initstorageevent.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=origin`
- `external/wpt/webstorage/storage_builtins.window.html`
- `external/wpt/webstorage/defineProperty.window.html`
- `external/wpt/webstorage/event_local_window_open_oldvalue.html`
- `external/wpt/webstorage/localstorage-cross-origin-iframe.https.window.html`
- `external/wpt/webstorage/event_session_window_open_scope.html`
- `external/wpt/webstorage/storage_length.window.html`
- `external/wpt/webstorage/storage_string_conversion.window.html`
- `external/wpt/webstorage/document-domain.html`
- `external/wpt/webstorage/localstorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/set.window.html`
- `external/wpt/webstorage/event_session_key.html`
- `external/wpt/webstorage/storage_local_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/storage_local_quota_independent_from_session.window.html`
- `external/wpt/webstorage/event_body_attribute.html`
- `wpt_internal/expiring-storage/storing-again.html`
- `wpt_internal/expiring-storage/limits.html`
- `wpt_internal/expiring-storage/documents.html`
- `wpt_internal/expiring-storage/options.html`
- `wpt_internal/expiring-storage/other-methods.html`
- `wpt_internal/expiring-storage/idl.html`
- `wpt_internal/expiring-storage/edge-cases.html`
- `wpt_internal/expiring-storage/events.html`
- `storage/domstorage/localstorage/missing-arguments.html`
- `storage/domstorage/localstorage/delete-removal.html`
- `storage/domstorage/localstorage/window-open.html`
- `storage/domstorage/localstorage/simple-usage.html`
- `storage/domstorage/localstorage/string-conversion.html`
- `storage/domstorage/localstorage/index-get-and-set.html`
- `storage/domstorage/localstorage/enumerate-with-length-and-key.html`
- `storage/domstorage/sessionstorage/string-conversion.html`
- `storage/domstorage/sessionstorage/index-get-and-set.html`
- `storage/domstorage/sessionstorage/window-open.html`
- `storage/domstorage/sessionstorage/simple-usage.html`
- `storage/domstorage/sessionstorage/delete-removal.html`
- `storage/domstorage/clear.html`
- `storage/domstorage/events/basic-body-attribute.html`
- `storage/domstorage/events/case-sensitive.html`
- `storage/domstorage/events/basic-setattribute.html`
- `storage/domstorage/events/basic.html`
- `storage/domstorage/storage-functions-not-overwritten.html`
- `storage/domstorage/complex-keys.html`
- `storage/domstorage/window-attributes-exist.html`
- `storage/domstorage/complex-values.html`
- `storage/domstorage/remove-item.html`

</details>

## Regressions

**Passed**: All 79 tests ran as expected.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-26 06:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

81 tests: 79 passed, 2 skipped.

### Didn't pass or didn't run

- `external/wpt/webstorage/storage_local-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/webstorage/storage_session-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>79 passed</summary>

- `external/wpt/webstorage/event_session_newvalue.html`
- `external/wpt/webstorage/storage_local_window_open.window.html`
- `external/wpt/webstorage/event_no_duplicates.html`
- `external/wpt/webstorage/event_local_window_open_oldvalue.html`
- `external/wpt/webstorage/event_basic.html`
- `external/wpt/webstorage/event_session_url.html`
- `external/wpt/webstorage/storage_setitem.window.html`
- `external/wpt/webstorage/event_local_newvalue.html`
- `external/wpt/webstorage/event_local_url.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=srcdoc`
- `external/wpt/webstorage/event_local_key.html`
- `external/wpt/webstorage/storage_length.window.html`
- `external/wpt/webstorage/event_session_window_open_scope.html`
- `external/wpt/webstorage/event_session_oldvalue.html`
- `external/wpt/webstorage/storage_builtins.window.html`
- `external/wpt/webstorage/localstorage-cross-origin-iframe.https.window.html`
- `external/wpt/webstorage/document-domain.html`
- `external/wpt/webstorage/localstorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/storage_key_empty_string.window.html`
- `external/wpt/webstorage/storage_set_value_enumerate.window.html`
- `external/wpt/webstorage/event_session_storagearea.html`
- `external/wpt/webstorage/storage_functions_not_overwritten.window.html`
- `external/wpt/webstorage/sessionStorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/storage_in.window.html`
- `external/wpt/webstorage/set.window.html`
- `external/wpt/webstorage/defineProperty.window.html`
- `external/wpt/webstorage/event_constructor.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=origin`
- `external/wpt/webstorage/storage_session_window_open.window.html`
- `external/wpt/webstorage/event_session_key.html`
- `external/wpt/webstorage/localstorage-about-blank-3P-iframe-opens-3P-window.partitioned.html`
- `external/wpt/webstorage/event_local_removeitem.html`
- `external/wpt/webstorage/event_setattribute.html`
- `external/wpt/webstorage/storage_local_quota_independent_from_session.window.html`
- `external/wpt/webstorage/storage_key.window.html`
- `external/wpt/webstorage/storage_getitem.window.html`
- `external/wpt/webstorage/storage_clear.window.html`
- `external/wpt/webstorage/storage_session_quota_independent_from_local.window.html`
- `external/wpt/webstorage/storage_session_window_reopen.window.html`
- `external/wpt/webstorage/storage_session_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/event_initstorageevent.window.html`
- `external/wpt/webstorage/event_local_oldvalue.html`
- `external/wpt/webstorage/event_case_sensitive.html`
- `external/wpt/webstorage/storage_supported_property_names.window.html`
- `external/wpt/webstorage/localstorage-share-data-unrelated-origins.html`
- `external/wpt/webstorage/storage_removeitem.window.html`
- `external/wpt/webstorage/storage_indexing.window.html`
- `external/wpt/webstorage/event_local_storagearea.html`
- `external/wpt/webstorage/storage_string_conversion.window.html`
- `external/wpt/webstorage/storage_enumerate.window.html`
- `external/wpt/webstorage/symbol-props.window.html`
- `external/wpt/webstorage/storage_local_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/event_body_attribute.html`
- `external/wpt/webstorage/missing_arguments.window.html`
- `external/wpt/webstorage/storage_session_window_noopener.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=blank`
- `external/wpt/webstorage/event_session_removeitem.html`
- `storage/domstorage/localstorage/missing-arguments.html`
- `storage/domstorage/localstorage/enumerate-with-length-and-key.html`
- `storage/domstorage/localstorage/index-get-and-set.html`
- `storage/domstorage/localstorage/delete-removal.html`
- `storage/domstorage/localstorage/window-open.html`
- `storage/domstorage/localstorage/string-conversion.html`
- `storage/domstorage/localstorage/simple-usage.html`
- `storage/domstorage/complex-values.html`
- `storage/domstorage/window-attributes-exist.html`
- `storage/domstorage/remove-item.html`
- `storage/domstorage/storage-functions-not-overwritten.html`
- `storage/domstorage/events/basic.html`
- `storage/domstorage/events/case-sensitive.html`
- `storage/domstorage/events/basic-setattribute.html`
- `storage/domstorage/events/basic-body-attribute.html`
- `storage/domstorage/clear.html`
- `storage/domstorage/complex-keys.html`
- `storage/domstorage/sessionstorage/simple-usage.html`
- `storage/domstorage/sessionstorage/window-open.html`
- `storage/domstorage/sessionstorage/string-conversion.html`
- `storage/domstorage/sessionstorage/delete-removal.html`
- `storage/domstorage/sessionstorage/index-get-and-set.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, mojom or browser-process code; the renderer writes through the existing `StorageArea` mojo interface, as `setItem()` does today.
- The stored string is page-controlled and same-origin; parsing it uses bounds-checked WTF calls (`starts_with`, `find`, `substr`, `subview`) and `StringToDouble`, which rejects trailing garbage. A malformed prefix is treated as a plain value.
- No integer overflow: `maxAge` is limited to 2^53 - 1 by `[EnforceRange]` and converted to `double` before multiplying; non-finite parsed times are rejected.
- No script runs during style or layout; the options dictionary is converted inside StorageArea::setItem (NativeValueTraits), so its getters can run page script, but before any storage access, and CanAccessStorage() is checked after them, so a window detached by a getter stores nothing.
- Nothing cross-origin: the limit applies within the origin's existing storage area. A limit is not a security boundary (the spec says so); the browser's own data-clearing policies are unchanged.
- Independent review (two passes): ok.
- The clock is read through `gin::V8Platform`, the same coarsened clock as `Date.now()`, so expiry exposes no finer timer.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
