# Expiring storage patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-31 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

75/76 proposal tests; web_tests: All 8 tests ran as expected.

Ran 2026-12-31 03:20 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

16 tests: 14 passed, 1 skipped, 1 failed.

#### Didn't pass or didn't run

- `expiring-storage/tests/events.html`: **failed** (10/11 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a limit that has already passed fires the event for removing the item
  assert_equals: one event for the item that was removed, and none when there was nothing to remove expected &quot;[[null,\&quot;value\&quot;],[\&quot;value\&quot;,null]]&quot; but got &quot;[[\&quot;marker\&quot;,null],[null,\&quot;value\&quot;],[\&quot;value\&quot;,null]]&quot;</pre>

  </details>
- `wpt_internal/expiring-storage/manual/restart-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>14 passed</summary>

- `expiring-storage/tests/documents.html` (7/7 subtests)
- `expiring-storage/tests/idl.html` (4/4 subtests)
- `expiring-storage/tests/limits.html` (11/11 subtests)
- `expiring-storage/tests/options.html` (24/24 subtests)
- `expiring-storage/tests/other-methods.html` (9/9 subtests)
- `expiring-storage/tests/storing-again.html` (10/10 subtests)
- `wpt_internal/expiring-storage/idl.html`
- `wpt_internal/expiring-storage/limits.html`
- `wpt_internal/expiring-storage/options.html`
- `wpt_internal/expiring-storage/documents.html`
- `wpt_internal/expiring-storage/events.html`
- `wpt_internal/expiring-storage/edge-cases.html`
- `wpt_internal/expiring-storage/storing-again.html`
- `wpt_internal/expiring-storage/other-methods.html`

</details>

### Security review: Passed

- No new IPC, mojom or browser-process code; the renderer writes through the existing `StorageArea` mojo interface, as `setItem()` does today.
- The stored string is page-controlled and same-origin; parsing it uses bounds-checked WTF calls (`starts_with`, `find`, `substr`, `subview`) and `StringToDouble`, which rejects trailing garbage. A malformed prefix is treated as a plain value.
- No integer overflow: `maxAge` is limited to 2^53 - 1 by `[EnforceRange]` and converted to `double` before multiplying; non-finite parsed times are rejected.
- No script runs during style or layout; the options dictionary is converted inside StorageArea::setItem (NativeValueTraits), so its getters can run page script, but before any storage access, and CanAccessStorage() is checked after them, so a window detached by a getter stores nothing.
- Nothing cross-origin: the limit applies within the origin's existing storage area. A limit is not a security boundary (the spec says so); the browser's own data-clearing policies are unchanged.
- Independent review (two passes): ok.
- The clock is read through `gin::V8Platform`, the same coarsened clock as `Date.now()`, so expiry exposes no finer timer.

Ran 2026-12-31 03:20 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 76/76 proposal tests; web_tests: All 8 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/expiring-storage`.

Ran 2026-12-30 07:30 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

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
- `wpt_internal/expiring-storage/idl.html`
- `wpt_internal/expiring-storage/storing-again.html`
- `wpt_internal/expiring-storage/edge-cases.html`
- `wpt_internal/expiring-storage/limits.html`
- `wpt_internal/expiring-storage/events.html`
- `wpt_internal/expiring-storage/other-methods.html`
- `wpt_internal/expiring-storage/documents.html`
- `wpt_internal/expiring-storage/options.html`

</details>

## Memory safety

**Passed**: All 87 tests ran as expected.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 23:46 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

90 tests: 87 passed, 3 skipped.

### Didn't pass or didn't run

- `wpt_internal/expiring-storage/manual/restart-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/webstorage/storage_local-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/webstorage/storage_session-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>87 passed</summary>

- `wpt_internal/expiring-storage/storing-again.html`
- `wpt_internal/expiring-storage/idl.html`
- `wpt_internal/expiring-storage/edge-cases.html`
- `wpt_internal/expiring-storage/events.html`
- `wpt_internal/expiring-storage/options.html`
- `wpt_internal/expiring-storage/documents.html`
- `wpt_internal/expiring-storage/other-methods.html`
- `wpt_internal/expiring-storage/limits.html`
- `external/wpt/webstorage/event_local_window_open_oldvalue.html`
- `external/wpt/webstorage/event_basic.html`
- `external/wpt/webstorage/sessionStorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/event_session_storagearea.html`
- `external/wpt/webstorage/storage_local_window_open.window.html`
- `external/wpt/webstorage/localstorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/event_local_oldvalue.html`
- `external/wpt/webstorage/defineProperty.window.html`
- `external/wpt/webstorage/storage_indexing.window.html`
- `external/wpt/webstorage/localstorage-cross-origin-iframe.https.window.html`
- `external/wpt/webstorage/event_setattribute.html`
- `external/wpt/webstorage/storage_set_value_enumerate.window.html`
- `external/wpt/webstorage/storage_setitem.window.html`
- `external/wpt/webstorage/localstorage-share-data-unrelated-origins.html`
- `external/wpt/webstorage/storage_session_window_reopen.window.html`
- `external/wpt/webstorage/event_local_newvalue.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=srcdoc`
- `external/wpt/webstorage/event_constructor.window.html`
- `external/wpt/webstorage/storage_builtins.window.html`
- `external/wpt/webstorage/event_local_key.html`
- `external/wpt/webstorage/storage_key.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=blank`
- `external/wpt/webstorage/storage_key_empty_string.window.html`
- `external/wpt/webstorage/storage_length.window.html`
- `external/wpt/webstorage/storage_functions_not_overwritten.window.html`
- `external/wpt/webstorage/localstorage-about-blank-3P-iframe-opens-3P-window.partitioned.html`
- `external/wpt/webstorage/event_local_url.html`
- `external/wpt/webstorage/event_session_url.html`
- `external/wpt/webstorage/storage_getitem.window.html`
- `external/wpt/webstorage/event_case_sensitive.html`
- `external/wpt/webstorage/storage_session_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/event_session_newvalue.html`
- `external/wpt/webstorage/event_session_window_open_scope.html`
- `external/wpt/webstorage/storage_string_conversion.window.html`
- `external/wpt/webstorage/event_body_attribute.html`
- `external/wpt/webstorage/event_session_key.html`
- `external/wpt/webstorage/storage_clear.window.html`
- `external/wpt/webstorage/storage_session_window_noopener.window.html`
- `external/wpt/webstorage/storage_supported_property_names.window.html`
- `external/wpt/webstorage/storage_in.window.html`
- `external/wpt/webstorage/storage_enumerate.window.html`
- `external/wpt/webstorage/storage_session_window_open.window.html`
- `external/wpt/webstorage/symbol-props.window.html`
- `external/wpt/webstorage/event_session_oldvalue.html`
- `external/wpt/webstorage/storage_local_quota_independent_from_session.window.html`
- `external/wpt/webstorage/event_session_removeitem.html`
- `external/wpt/webstorage/missing_arguments.window.html`
- `external/wpt/webstorage/event_local_removeitem.html`
- `external/wpt/webstorage/storage_local_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/event_no_duplicates.html`
- `external/wpt/webstorage/document-domain.html`
- `external/wpt/webstorage/storage_removeitem.window.html`
- `external/wpt/webstorage/event_initstorageevent.window.html`
- `external/wpt/webstorage/set.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=origin`
- `external/wpt/webstorage/storage_session_quota_independent_from_local.window.html`
- `external/wpt/webstorage/event_local_storagearea.html`
- `storage/domstorage/window-attributes-exist.html`
- `storage/domstorage/complex-keys.html`
- `storage/domstorage/clear.html`
- `storage/domstorage/complex-values.html`
- `storage/domstorage/storage-functions-not-overwritten.html`
- `storage/domstorage/remove-item.html`
- `storage/domstorage/events/basic.html`
- `storage/domstorage/events/case-sensitive.html`
- `storage/domstorage/events/basic-setattribute.html`
- `storage/domstorage/events/basic-body-attribute.html`
- `storage/domstorage/localstorage/window-open.html`
- `storage/domstorage/localstorage/string-conversion.html`
- `storage/domstorage/localstorage/simple-usage.html`
- `storage/domstorage/localstorage/enumerate-with-length-and-key.html`
- `storage/domstorage/localstorage/missing-arguments.html`
- `storage/domstorage/localstorage/delete-removal.html`
- `storage/domstorage/localstorage/index-get-and-set.html`
- `storage/domstorage/sessionstorage/index-get-and-set.html`
- `storage/domstorage/sessionstorage/simple-usage.html`
- `storage/domstorage/sessionstorage/window-open.html`
- `storage/domstorage/sessionstorage/string-conversion.html`
- `storage/domstorage/sessionstorage/delete-removal.html`

</details>

## Regressions

**Passed**: All 79 tests ran as expected.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-29 23:46 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

81 tests: 79 passed, 2 skipped.

### Didn't pass or didn't run

- `external/wpt/webstorage/storage_local-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/webstorage/storage_session-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>79 passed</summary>

- `external/wpt/webstorage/storage_clear.window.html`
- `external/wpt/webstorage/storage_removeitem.window.html`
- `external/wpt/webstorage/sessionStorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/storage_functions_not_overwritten.window.html`
- `external/wpt/webstorage/storage_enumerate.window.html`
- `external/wpt/webstorage/storage_session_window_open.window.html`
- `external/wpt/webstorage/storage_setitem.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=srcdoc`
- `external/wpt/webstorage/localstorage-about-blank-3P-iframe-opens-3P-window.partitioned.html`
- `external/wpt/webstorage/event_session_storagearea.html`
- `external/wpt/webstorage/symbol-props.window.html`
- `external/wpt/webstorage/event_basic.html`
- `external/wpt/webstorage/storage_local_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/storage_in.window.html`
- `external/wpt/webstorage/localstorage-basic-partitioned.sub.html`
- `external/wpt/webstorage/storage_supported_property_names.window.html`
- `external/wpt/webstorage/localstorage-cross-origin-iframe.https.window.html`
- `external/wpt/webstorage/storage_local_quota_independent_from_session.window.html`
- `external/wpt/webstorage/event_session_removeitem.html`
- `external/wpt/webstorage/event_no_duplicates.html`
- `external/wpt/webstorage/event_constructor.window.html`
- `external/wpt/webstorage/storage_key.window.html`
- `external/wpt/webstorage/event_session_key.html`
- `external/wpt/webstorage/event_local_key.html`
- `external/wpt/webstorage/event_initstorageevent.window.html`
- `external/wpt/webstorage/storage_builtins.window.html`
- `external/wpt/webstorage/event_local_storagearea.html`
- `external/wpt/webstorage/event_body_attribute.html`
- `external/wpt/webstorage/event_local_url.html`
- `external/wpt/webstorage/event_setattribute.html`
- `external/wpt/webstorage/event_session_url.html`
- `external/wpt/webstorage/event_local_removeitem.html`
- `external/wpt/webstorage/storage_session_window_noopener.window.html`
- `external/wpt/webstorage/storage_session_quota_independent_from_local.window.html`
- `external/wpt/webstorage/missing_arguments.window.html`
- `external/wpt/webstorage/storage_key_empty_string.window.html`
- `external/wpt/webstorage/storage_getitem.window.html`
- `external/wpt/webstorage/storage_indexing.window.html`
- `external/wpt/webstorage/storage_length.window.html`
- `external/wpt/webstorage/storage_set_value_enumerate.window.html`
- `external/wpt/webstorage/storage_local_window_open.window.html`
- `external/wpt/webstorage/event_session_window_open_scope.html`
- `external/wpt/webstorage/storage_session_setitem_quotaexceedederr.window.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=blank`
- `external/wpt/webstorage/event_local_newvalue.html`
- `external/wpt/webstorage/defineProperty.window.html`
- `external/wpt/webstorage/event_session_oldvalue.html`
- `external/wpt/webstorage/event_local_oldvalue.html`
- `external/wpt/webstorage/storage_session_window_reopen.window.html`
- `external/wpt/webstorage/document-domain.html`
- `external/wpt/webstorage/event_local_window_open_oldvalue.html`
- `external/wpt/webstorage/set.window.html`
- `external/wpt/webstorage/event_session_newvalue.html`
- `external/wpt/webstorage/inherited-origin.window.html?urlType=origin`
- `external/wpt/webstorage/localstorage-share-data-unrelated-origins.html`
- `external/wpt/webstorage/event_case_sensitive.html`
- `external/wpt/webstorage/storage_string_conversion.window.html`
- `storage/domstorage/localstorage/enumerate-with-length-and-key.html`
- `storage/domstorage/localstorage/string-conversion.html`
- `storage/domstorage/localstorage/index-get-and-set.html`
- `storage/domstorage/localstorage/simple-usage.html`
- `storage/domstorage/localstorage/delete-removal.html`
- `storage/domstorage/localstorage/window-open.html`
- `storage/domstorage/localstorage/missing-arguments.html`
- `storage/domstorage/clear.html`
- `storage/domstorage/events/basic.html`
- `storage/domstorage/events/basic-setattribute.html`
- `storage/domstorage/events/basic-body-attribute.html`
- `storage/domstorage/events/case-sensitive.html`
- `storage/domstorage/complex-keys.html`
- `storage/domstorage/storage-functions-not-overwritten.html`
- `storage/domstorage/window-attributes-exist.html`
- `storage/domstorage/complex-values.html`
- `storage/domstorage/remove-item.html`
- `storage/domstorage/sessionstorage/index-get-and-set.html`
- `storage/domstorage/sessionstorage/string-conversion.html`
- `storage/domstorage/sessionstorage/window-open.html`
- `storage/domstorage/sessionstorage/simple-usage.html`
- `storage/domstorage/sessionstorage/delete-removal.html`

</details>

## Performance

**Passed**: blink_perf.dom 0% overall (slowest story select_open_picker_html_1 1.7%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-30 16:13 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 44.1 minutes.

21 stories: 21 passed.

<details markdown="1"><summary>21 passed</summary>

- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.6%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.5%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (0.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-1.1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.3%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0.2%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (-0.1%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (0.8%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (0.9%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (0.1%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (1.7%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (0.3%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-1%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.1%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (-1.6%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.6%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.9%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (0.3%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0.2%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (0.8%)

</details>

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

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
