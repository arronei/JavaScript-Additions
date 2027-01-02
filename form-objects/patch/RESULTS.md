# Forms as objects patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 145/145 proposal tests; web_tests: All 5 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/form-objects`.

Ran 2027-01-01 23:23 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.2 minutes.

9 tests: 9 passed.

<details markdown="1"><summary>9 passed</summary>

- `form-objects/tests/fill-from.html` (81/81 subtests)
- `form-objects/tests/idl.html` (7/7 subtests)
- `form-objects/tests/round-trip.html` (4/4 subtests)
- `form-objects/tests/to-object.html` (53/53 subtests)
- `wpt_internal/form-objects/fill-from.html`
- `wpt_internal/form-objects/idl.html`
- `wpt_internal/form-objects/edge-cases.html`
- `wpt_internal/form-objects/round-trip.html`
- `wpt_internal/form-objects/to-object.html`

</details>

## Memory safety

**Passed**: All 97 tests ran as expected.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:23 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.6 minutes.

97 tests: 97 passed.

<details markdown="1"><summary>97 passed</summary>

- `wpt_internal/form-objects/idl.html`
- `wpt_internal/form-objects/round-trip.html`
- `wpt_internal/form-objects/fill-from.html`
- `wpt_internal/form-objects/to-object.html`
- `wpt_internal/form-objects/edge-cases.html`
- `external/wpt/xhr/formdata/set.any.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/has.any.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/delete-formelement.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`

</details>

## Regressions

**Passed**: All 92 tests ran as expected.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:23 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.6 minutes.

92 tests: 92 passed.

<details markdown="1"><summary>92 passed</summary>

- `external/wpt/html/semantics/forms/the-form-element/form-action.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-in-inactive-document-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-requestsubmit.html`
- `external/wpt/html/semantics/forms/the-form-element/form-check-validity-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-filter.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-attribute-form-owner.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-checkvalidity.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-matches.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-id-removal-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element-shadow.html`
- `external/wpt/html/semantics/forms/the-form-element/form-length.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-element.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-sameobject.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-nameditem-02.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission.html`
- `external/wpt/html/semantics/forms/the-form-element/form-elements-interfaces-01.html`
- `external/wpt/html/semantics/forms/the-form-element/form-autocomplete.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-submission-with-base-url.html`
- `external/wpt/html/semantics/forms/the-form-element/form-controls-nested-id-crash.html`
- `external/wpt/html/semantics/forms/the-form-element/form-action-reflection.html`
- `external/wpt/html/semantics/forms/the-form-element/form-indexed-property-names.html`
- `external/wpt/html/semantics/forms/the-form-element/form-nameditem.html`
- `external/wpt/html/semantics/forms/form-submission-0/construct-entry-list-disassociate-crash.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/FormDataEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/action-encoding.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-multiple-targets.html`
- `external/wpt/html/semantics/forms/form-submission-0/constructing-form-data-set.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-file.sub.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-entity-body.html`
- `external/wpt/html/semantics/forms/form-submission-0/SubmitEvent.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/historical.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-empty-file.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-invalid.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-data-set-usv.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-button-clicked-in-data-document.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault-click.html`
- `external/wpt/html/semantics/forms/form-submission-0/multipart-formdata.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-to-different-origin-frame.html`
- `external/wpt/html/semantics/forms/form-submission-0/text-plain.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-2.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-input-type-change.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-preventdefault.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submit-iframe-then-location-navigate.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-3.html`
- `external/wpt/html/semantics/forms/form-submission-0/submit-event-shadow-host.html`
- `external/wpt/html/semantics/forms/form-submission-0/submission-checks.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-default-action.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submitters.html`
- `external/wpt/html/semantics/forms/form-submission-0/request-submit-activation.html`
- `external/wpt/html/semantics/forms/form-submission-0/newline-normalization.html`
- `external/wpt/html/semantics/forms/form-submission-0/urlencoded2.window.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-form-submit.tentative.html`
- `external/wpt/html/semantics/forms/form-submission-0/getactionurl.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-submission-algorithm.html`
- `external/wpt/html/semantics/forms/form-submission-0/implicit-submission.optional.html`
- `external/wpt/html/semantics/forms/form-submission-0/url-encoded.html`
- `external/wpt/html/semantics/forms/form-submission-0/form-double-submit-requestsubmit.html`
- `external/wpt/html/semantics/forms/form-submission-0/jsurl-navigation-then-form-submit.html`
- `external/wpt/html/semantics/forms/form-submission-0/reparent-form-during-planned-navigation-task.html`
- `external/wpt/xhr/formdata/iteration.any.worker.html`
- `external/wpt/xhr/formdata/set.any.worker.html`
- `external/wpt/xhr/formdata/foreach.any.html`
- `external/wpt/xhr/formdata/delete.any.worker.html`
- `external/wpt/xhr/formdata/iteration.any.html`
- `external/wpt/xhr/formdata/append.any.worker.html`
- `external/wpt/xhr/formdata/constructor-formelement.html`
- `external/wpt/xhr/formdata/submitter-coordinate-value.html`
- `external/wpt/xhr/formdata/delete-formelement.html`
- `external/wpt/xhr/formdata/constructor-submitter-coordinate.html`
- `external/wpt/xhr/formdata/has-formelement.html`
- `external/wpt/xhr/formdata/delete.any.html`
- `external/wpt/xhr/formdata/constructor.any.worker.html`
- `external/wpt/xhr/formdata/foreach.any.worker.html`
- `external/wpt/xhr/formdata/append.any.html`
- `external/wpt/xhr/formdata/constructor.any.html`
- `external/wpt/xhr/formdata/get.any.worker.html`
- `external/wpt/xhr/formdata/constructor-submitter.html`
- `external/wpt/xhr/formdata/set.any.html`
- `external/wpt/xhr/formdata/get-formelement.html`
- `external/wpt/xhr/formdata/set-blob.any.html`
- `external/wpt/xhr/formdata/has.any.html`
- `external/wpt/xhr/formdata/has.any.worker.html`
- `external/wpt/xhr/formdata/get.any.html`
- `external/wpt/xhr/formdata/append-formelement.html`
- `external/wpt/xhr/formdata/set-formelement.html`
- `external/wpt/xhr/formdata/set-blob.any.worker.html`

</details>

## Performance

**Passed**: blink_perf.dom -0.2% overall (slowest story select_open_picker_html_1 1.5%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

Ran 2026-12-31 15:39 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 44 minutes.

21 stories: 21 passed.

<details markdown="1"><summary>21 passed</summary>

- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0.2%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.8%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.1%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.3%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (-0%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.7%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (-0.2%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-1.4%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.2%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (-1.6%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (0.3%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (1.2%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.7%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (-0.2%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-0.2%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (0.4%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0.1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.3%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-1.7%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (1.5%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-0.1%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, no cross-origin access, no parsing in a privileged process: everything runs in the renderer on objects the page's script can already reach.
- Names are parsed with bounds-checked WTF `String` indexing; array indexes are kept as base-ten strings and converted to integers only after `CheckArraySizes()` caps their length at 10 digits and total gaps at 1,000,000, with `base::checked_cast` on every narrowing.
- Reading and converting are iterative, so deeply nested names can't exhaust the native stack.
- Script runs only where the spec says: `formdata` listeners (before the tree is built), and getters/proxy traps while `fillFrom()` reads the data, which happens before any control changes. Controls are held in `HeapVector<Member<>>`, so a getter that removes or retypes a control leaves no dangling pointer; each control's kind is re-read after the data is read.
- Object keys are defined with `CreateDataProperty`, so a control named `__proto__` can't change a prototype.
- A very long array in the data (e.g. `new Array(1e9)`) makes `fillFrom()` read every index into a `Vector`, which can run the renderer out of memory: the same as page script doing it, a safe crash of the page's own renderer.
- Not run: reviewed by reading only.
- Independent review: ok (compile risks checked against the base headers; re-entrancy, prototype pollution, gap limit, events and flag-off behaviour checked). The webexposed listings are updated.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
