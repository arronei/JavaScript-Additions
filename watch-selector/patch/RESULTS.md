# Watching for elements patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 117/117 proposal tests; web_tests: All 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/watch-selector`.

Ran 2027-01-01 23:22 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.3 minutes.

21 tests: 21 passed.

<details markdown="1"><summary>21 passed</summary>

- `watch-selector/tests/before-layout.html` (1/1 subtests)
- `watch-selector/tests/callbacks.html` (16/16 subtests)
- `watch-selector/tests/exceptions.html` (1/1 subtests)
- `watch-selector/tests/idl.html` (9/9 subtests)
- `watch-selector/tests/reporting.html` (15/15 subtests)
- `watch-selector/tests/scheduling.html` (2/2 subtests)
- `watch-selector/tests/selectors.html` (49/49 subtests)
- `watch-selector/tests/shadow-trees.html` (4/4 subtests)
- `watch-selector/tests/states.html` (14/14 subtests)
- `watch-selector/tests/stopping.html` (6/6 subtests)
- `wpt_internal/watch-selector/exceptions.html`
- `wpt_internal/watch-selector/states.html`
- `wpt_internal/watch-selector/idl.html`
- `wpt_internal/watch-selector/shadow-trees.html`
- `wpt_internal/watch-selector/scheduling.html`
- `wpt_internal/watch-selector/stopping.html`
- `wpt_internal/watch-selector/selectors.html`
- `wpt_internal/watch-selector/edge-cases.html`
- `wpt_internal/watch-selector/callbacks.html`
- `wpt_internal/watch-selector/reporting.html`
- `wpt_internal/watch-selector/before-layout.html`

</details>

## Memory safety

**Passed**: 258 tests ran as expected, 5 didn't: 5 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:22 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 5.2 minutes.

266 tests: 258 passed, 3 skipped, 5 known failures.

### Didn't pass or didn't run

- `external/wpt/resize-observer/observer-in-cross-origin-frame.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Cross-origin observer responds to explicitly set physical size
  +  assert_equals: expected 200 but got 284
  +[FAIL] When size is viewport-dependant, cross-origin observer responds to viewport size changes
  +  assert_equals: expected 150 but got 200
  +Harness: the test ran to completion.</pre>

  </details>
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +eventAttribute
  +eventFire
  +fitPriority
  +hitArea
  +imagePlaceholder
  +outlineRadius
  +overflowItems
  +positionAvoid
  +ratingPreview
  +scrollSync
  +scrollSyncAxis
  +scrollSyncMode
  +scrollSyncName
  +scrollSyncScope
  +selection
  +switchPosition</pre>

  </details>
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    property activatesElement
  +    property autoCurrent
  +    property bindAttrs
  +    property closeOpenable
  +    property highlight
  +    property lineNumbers
  +    property lineStart
  +    property markLines
  +    property onrestore
  +    property openOpenable
  +    property openable
  +    property openableGroup
  +    property scrollSync
  +    property scrollSyncAxis
  +    property scrollSyncMode
  +    property template
  +    property templateElement
  +    property templateKey
  +    property toggleOpenable
  +html element axis
  +    property type
  +html element branch
  +    property disabled
  +    property items
  +    property level
  +    property open
  +    property parentItem
  +    property isToggle
  +    property pressed
  +    property toggleGroupName
  +html element chart
  +    property horizontal
  +    property stacked
  +    property type
  +html element collector
  +    property checkValidity
  +    property disabled
  +    property form
  +    property formatter
  +    property labels
  ... and 122 more lines</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    event-attribute
  +    event-fire
  +    fit-priority
  +    hit-area
  +    image-placeholder
  +    outline-radius
  +    overflow-items
  +    position-avoid
  +    rating-preview
  +    scroll-sync-axis
  +    scroll-sync-mode
  +    scroll-sync-name
  +    scroll-sync-scope
  +    selection
  +    switch-position
  +    scroll-sync
  +        scroll-sync-axis
  +        scroll-sync-mode
  +        scroll-sync-name</pre>

  </details>
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `external/wpt/html/webappapis/animation-frames/cancel-handle-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html`: **skipped**. Chromium's NeverFixTests skips it: Servo browser specific ('external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html [ Skip ]')
- `external/wpt/resize-observer/scrollbars.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>258 passed</summary>

- `external/wpt/html/webappapis/animation-frames/callback-timestamp.html`
- `external/wpt/html/webappapis/animation-frames/callback-invoked.html`
- `external/wpt/html/webappapis/animation-frames/same-dispatch-time.html`
- `external/wpt/html/webappapis/animation-frames/cancel-invoked.html`
- `external/wpt/html/webappapis/animation-frames/callback-exception.html`
- `external/wpt/html/webappapis/animation-frames/cancel-pending.html`
- `external/wpt/html/webappapis/animation-frames/callback-multicalls.html`
- `external/wpt/html/webappapis/animation-frames/nested-raf-not-sync.html`
- `external/wpt/html/webappapis/animation-frames/callback-cross-realm-report-exception.html`
- `external/wpt/html/webappapis/animation-frames/callback-handle.html`
- `external/wpt/html/webappapis/animation-frames/no-interference-timers.html`
- `external/wpt/resize-observer/observe-019.html`
- `external/wpt/resize-observer/observe-001.html`
- `external/wpt/resize-observer/observe-014.html`
- `external/wpt/resize-observer/entry-size-arrays-cached.html`
- `external/wpt/resize-observer/notify.html`
- `external/wpt/resize-observer/observe-018.html`
- `external/wpt/resize-observer/zoom.html`
- `external/wpt/resize-observer/observe-020.html`
- `external/wpt/resize-observer/observe-006.html`
- `external/wpt/resize-observer/scrollbars-2.html`
- `external/wpt/resize-observer/observe-004.html`
- `external/wpt/resize-observer/fragments.html`
- `external/wpt/resize-observer/devicepixel2.html`
- `external/wpt/resize-observer/observe-012.html`
- `external/wpt/resize-observer/zoom-fractional.html`
- `external/wpt/resize-observer/svg.html`
- `external/wpt/resize-observer/calculate-depth-for-node.html`
- `external/wpt/resize-observer/observe-011.html`
- `external/wpt/resize-observer/observe-008.html`
- `external/wpt/resize-observer/observe-015.html`
- `external/wpt/resize-observer/eventloop.html`
- `external/wpt/resize-observer/idlharness.window.html`
- `external/wpt/resize-observer/observe-007.html`
- `external/wpt/resize-observer/observe-003.html`
- `external/wpt/resize-observer/multiple-observers-with-mutation-crash.html`
- `external/wpt/resize-observer/ordering.html`
- `external/wpt/resize-observer/change-layout-in-error.html`
- `external/wpt/resize-observer/svg-with-css-box-001.html`
- `external/wpt/resize-observer/callback-cross-realm-report-exception.html`
- `external/wpt/resize-observer/iframe-same-origin.html`
- `external/wpt/resize-observer/devicepixel.html`
- `external/wpt/resize-observer/observe-010.html`
- `external/wpt/resize-observer/observe-002.html`
- `external/wpt/resize-observer/observe-013.html`
- `external/wpt/resize-observer/observe-017.html`
- `external/wpt/resize-observer/observe-009.html`
- `external/wpt/resize-observer/svg-with-css-box-002.svg`
- `external/wpt/resize-observer/observe-016.html`
- `external/wpt/resize-observer/observe-005.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/has-with-host-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/dom/abort/abort-signal-any.any.html`
- `external/wpt/dom/abort/crashtests/timeout-close.html`
- `external/wpt/dom/abort/crashtests/any-on-abort.html`
- `external/wpt/dom/abort/reason-constructor.html`
- `external/wpt/dom/abort/abort-signal-any.any.worker.html`
- `external/wpt/dom/abort/abort-signal-any-crash.html`
- `external/wpt/dom/abort/abort-signal-timeout.html`
- `external/wpt/dom/abort/timeout.any.html`
- `external/wpt/dom/abort/AbortSignal.any.worker.html`
- `external/wpt/dom/abort/event.any.worker.html`
- `external/wpt/dom/abort/timeout.any.worker.html`
- `external/wpt/dom/abort/event.any.html`
- `external/wpt/dom/abort/AbortSignal.any.html`
- `wpt_internal/watch-selector/before-layout.html`
- `wpt_internal/watch-selector/edge-cases.html`
- `wpt_internal/watch-selector/idl.html`
- `wpt_internal/watch-selector/scheduling.html`
- `wpt_internal/watch-selector/callbacks.html`
- `wpt_internal/watch-selector/reporting.html`
- `wpt_internal/watch-selector/selectors.html`
- `wpt_internal/watch-selector/shadow-trees.html`
- `wpt_internal/watch-selector/states.html`
- `wpt_internal/watch-selector/stopping.html`
- `wpt_internal/watch-selector/exceptions.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/intl-number-format.html`
- `webexposed/intl-duration-format.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/wake-lock.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/feature-policy-features.html`
- `webexposed/permissions-attribute.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/web-animations-api.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/global-interface-listing-dedicated-worker.html`

</details>

## Regressions

**Passed**: 247 tests ran as expected, 5 didn't: 4 of them also fail without the feature. 1 is flaky in Chromium with or without the patch.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:22 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 2 minutes.

255 tests: 247 passed, 3 skipped, 4 known failures, 1 flaky in Chromium.

### Didn't pass or didn't run

- `external/wpt/resize-observer/observer-in-cross-origin-frame.sub.html`: **flaky in Chromium** (FAIL FAIL FAIL FAIL). Fails now and then with or without this patch: 98 of 100 runs with the feature on, 95 of 100 with it off, 83 of 100 in plain Chromium. Checked January 1, 2027. It fails less often in plain Chromium. That can come from the build, which has no debug checks when it's Google's, or from patch code that also runs with the features off.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Cross-origin observer responds to explicitly set physical size
  +  assert_equals: expected 200 but got 284
  +[FAIL] When size is viewport-dependant, cross-origin observer responds to viewport size changes
  +  assert_equals: expected 150 but got 200
  +Harness: the test ran to completion.</pre>

  </details>
- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    event-attribute
  +    event-fire
  +    fit-priority
  +    hit-area
  +    image-placeholder
  +    outline-radius
  +    overflow-items
  +    position-avoid
  +    rating-preview
  +    scroll-sync-axis
  +    scroll-sync-mode
  +    scroll-sync-name
  +    scroll-sync-scope
  +    selection
  +    switch-position
  +    scroll-sync
  +        scroll-sync-axis
  +        scroll-sync-mode
  +        scroll-sync-name</pre>

  </details>
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +eventAttribute
  +eventFire
  +fitPriority
  +hitArea
  +imagePlaceholder
  +outlineRadius
  +overflowItems
  +positionAvoid
  +ratingPreview
  +scrollSync
  +scrollSyncAxis
  +scrollSyncMode
  +scrollSyncName
  +scrollSyncScope
  +selection
  +switchPosition</pre>

  </details>
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +    property activatesElement
  +    property autoCurrent
  +    property bindAttrs
  +    property closeOpenable
  +    property highlight
  +    property lineNumbers
  +    property lineStart
  +    property markLines
  +    property onrestore
  +    property openOpenable
  +    property openable
  +    property openableGroup
  +    property scrollSync
  +    property scrollSyncAxis
  +    property scrollSyncMode
  +    property template
  +    property templateElement
  +    property templateKey
  +    property toggleOpenable
  +html element axis
  +    property type
  +html element branch
  +    property disabled
  +    property items
  +    property level
  +    property open
  +    property parentItem
  +    property isToggle
  +    property pressed
  +    property toggleGroupName
  +html element chart
  +    property horizontal
  +    property stacked
  +    property type
  +html element collector
  +    property checkValidity
  +    property disabled
  +    property form
  +    property formatter
  +    property labels
  ... and 122 more lines</pre>

  </details>
- `external/wpt/resize-observer/scrollbars.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html`: **skipped**. Chromium's NeverFixTests skips it: Servo browser specific ('external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html [ Skip ]')
- `external/wpt/html/webappapis/animation-frames/cancel-handle-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>247 passed</summary>

- `external/wpt/resize-observer/observe-014.html`
- `external/wpt/resize-observer/svg.html`
- `external/wpt/resize-observer/entry-size-arrays-cached.html`
- `external/wpt/resize-observer/observe-012.html`
- `external/wpt/resize-observer/devicepixel2.html`
- `external/wpt/resize-observer/observe-007.html`
- `external/wpt/resize-observer/zoom.html`
- `external/wpt/resize-observer/idlharness.window.html`
- `external/wpt/resize-observer/ordering.html`
- `external/wpt/resize-observer/observe-011.html`
- `external/wpt/resize-observer/eventloop.html`
- `external/wpt/resize-observer/zoom-fractional.html`
- `external/wpt/resize-observer/observe-006.html`
- `external/wpt/resize-observer/change-layout-in-error.html`
- `external/wpt/resize-observer/fragments.html`
- `external/wpt/resize-observer/devicepixel.html`
- `external/wpt/resize-observer/observe-016.html`
- `external/wpt/resize-observer/callback-cross-realm-report-exception.html`
- `external/wpt/resize-observer/multiple-observers-with-mutation-crash.html`
- `external/wpt/resize-observer/notify.html`
- `external/wpt/resize-observer/observe-008.html`
- `external/wpt/resize-observer/observe-003.html`
- `external/wpt/resize-observer/iframe-same-origin.html`
- `external/wpt/resize-observer/observe-013.html`
- `external/wpt/resize-observer/observe-001.html`
- `external/wpt/resize-observer/observe-009.html`
- `external/wpt/resize-observer/observe-017.html`
- `external/wpt/resize-observer/observe-010.html`
- `external/wpt/resize-observer/observe-002.html`
- `external/wpt/resize-observer/observe-018.html`
- `external/wpt/resize-observer/observe-005.html`
- `external/wpt/resize-observer/observe-015.html`
- `external/wpt/resize-observer/svg-with-css-box-001.html`
- `external/wpt/resize-observer/scrollbars-2.html`
- `external/wpt/resize-observer/observe-004.html`
- `external/wpt/resize-observer/observe-020.html`
- `external/wpt/resize-observer/svg-with-css-box-002.svg`
- `external/wpt/resize-observer/observe-019.html`
- `external/wpt/resize-observer/calculate-depth-for-node.html`
- `external/wpt/html/webappapis/animation-frames/callback-invoked.html`
- `external/wpt/html/webappapis/animation-frames/cancel-invoked.html`
- `external/wpt/html/webappapis/animation-frames/nested-raf-not-sync.html`
- `external/wpt/html/webappapis/animation-frames/cancel-pending.html`
- `external/wpt/html/webappapis/animation-frames/callback-cross-realm-report-exception.html`
- `external/wpt/html/webappapis/animation-frames/callback-exception.html`
- `external/wpt/html/webappapis/animation-frames/callback-timestamp.html`
- `external/wpt/html/webappapis/animation-frames/callback-handle.html`
- `external/wpt/html/webappapis/animation-frames/callback-multicalls.html`
- `external/wpt/html/webappapis/animation-frames/no-interference-timers.html`
- `external/wpt/html/webappapis/animation-frames/same-dispatch-time.html`
- `external/wpt/dom/abort/event.any.html`
- `external/wpt/dom/abort/crashtests/timeout-close.html`
- `external/wpt/dom/abort/crashtests/any-on-abort.html`
- `external/wpt/dom/abort/AbortSignal.any.worker.html`
- `external/wpt/dom/abort/reason-constructor.html`
- `external/wpt/dom/abort/abort-signal-any.any.worker.html`
- `external/wpt/dom/abort/AbortSignal.any.html`
- `external/wpt/dom/abort/event.any.worker.html`
- `external/wpt/dom/abort/abort-signal-timeout.html`
- `external/wpt/dom/abort/abort-signal-any.any.html`
- `external/wpt/dom/abort/timeout.any.worker.html`
- `external/wpt/dom/abort/timeout.any.html`
- `external/wpt/dom/abort/abort-signal-any-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/has-with-host-ancestor.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/web-animations-api.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/intl-duration-format.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/intl-number-format.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/wake-lock.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/permissions-attribute.html`
- `webexposed/feature-policy-features.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, mojom or browser-process code.
- A root is held weakly. A watcher that waits for its last report is held until then, and all state is per similar-origin window agent and garbage collected.
- Callbacks and abort listeners run after the animation frame callbacks, never during style, layout or DOM changes. Each step after script checks that the document is still active and the watcher still running, as script can stop watchers or remove the frame.
- Nothing cross-origin: a script can watch only a root that it already has, with the selectors `querySelectorAll()` takes. `:visited` never matches.
- Independent review in two passes, by reading; the second covered the fixes made after the first. Their findings are fixed, except the cost per DOM change, which is listed as a gap.
- The last small fixes had no second reviewer: holding a root while its check waits, and missing includes (and new expected results for one WPT test).

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
