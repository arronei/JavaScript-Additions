# SelectorObserver patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 84/84 proposal tests; web_tests: All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/selector-observer`.

Ran 2027-01-01 23:22 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.4 minutes.

13 tests: 13 passed.

<details markdown="1"><summary>13 passed</summary>

- `selector-observer/tests/entries.html` (9/9 subtests)
- `selector-observer/tests/idl.html` (10/10 subtests)
- `selector-observer/tests/matching.html` (20/20 subtests)
- `selector-observer/tests/states.html` (17/17 subtests)
- `selector-observer/tests/stopping.html` (13/13 subtests)
- `selector-observer/tests/timing.html` (15/15 subtests)
- `wpt_internal/selector-observer/entries.html`
- `wpt_internal/selector-observer/edge-cases.html`
- `wpt_internal/selector-observer/timing.html`
- `wpt_internal/selector-observer/stopping.html`
- `wpt_internal/selector-observer/states.html`
- `wpt_internal/selector-observer/idl.html`
- `wpt_internal/selector-observer/matching.html`

</details>

## Memory safety

**Passed**: 254 tests ran as expected, 5 didn't: 5 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:22 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 5.2 minutes.

262 tests: 254 passed, 3 skipped, 5 known failures.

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
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, SelectorObserver on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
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
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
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
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, SelectorObserver on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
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
- `external/wpt/resize-observer/scrollbars.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html`: **skipped**. Chromium's NeverFixTests skips it: Servo browser specific ('external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html [ Skip ]')
- `external/wpt/html/webappapis/animation-frames/cancel-handle-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>254 passed</summary>

- `external/wpt/resize-observer/eventloop.html`
- `external/wpt/resize-observer/observe-016.html`
- `external/wpt/resize-observer/observe-019.html`
- `external/wpt/resize-observer/zoom-fractional.html`
- `external/wpt/resize-observer/devicepixel2.html`
- `external/wpt/resize-observer/observe-005.html`
- `external/wpt/resize-observer/observe-008.html`
- `external/wpt/resize-observer/zoom.html`
- `external/wpt/resize-observer/observe-018.html`
- `external/wpt/resize-observer/observe-010.html`
- `external/wpt/resize-observer/observe-006.html`
- `external/wpt/resize-observer/observe-009.html`
- `external/wpt/resize-observer/observe-003.html`
- `external/wpt/resize-observer/observe-020.html`
- `external/wpt/resize-observer/observe-011.html`
- `external/wpt/resize-observer/multiple-observers-with-mutation-crash.html`
- `external/wpt/resize-observer/observe-017.html`
- `external/wpt/resize-observer/calculate-depth-for-node.html`
- `external/wpt/resize-observer/observe-015.html`
- `external/wpt/resize-observer/notify.html`
- `external/wpt/resize-observer/iframe-same-origin.html`
- `external/wpt/resize-observer/scrollbars-2.html`
- `external/wpt/resize-observer/ordering.html`
- `external/wpt/resize-observer/observe-014.html`
- `external/wpt/resize-observer/fragments.html`
- `external/wpt/resize-observer/entry-size-arrays-cached.html`
- `external/wpt/resize-observer/callback-cross-realm-report-exception.html`
- `external/wpt/resize-observer/idlharness.window.html`
- `external/wpt/resize-observer/observe-013.html`
- `external/wpt/resize-observer/svg.html`
- `external/wpt/resize-observer/svg-with-css-box-001.html`
- `external/wpt/resize-observer/observe-004.html`
- `external/wpt/resize-observer/observe-001.html`
- `external/wpt/resize-observer/devicepixel.html`
- `external/wpt/resize-observer/observe-012.html`
- `external/wpt/resize-observer/observe-002.html`
- `external/wpt/resize-observer/change-layout-in-error.html`
- `external/wpt/resize-observer/svg-with-css-box-002.svg`
- `external/wpt/resize-observer/observe-007.html`
- `external/wpt/html/webappapis/animation-frames/callback-cross-realm-report-exception.html`
- `external/wpt/html/webappapis/animation-frames/cancel-pending.html`
- `external/wpt/html/webappapis/animation-frames/nested-raf-not-sync.html`
- `external/wpt/html/webappapis/animation-frames/callback-handle.html`
- `external/wpt/html/webappapis/animation-frames/callback-timestamp.html`
- `external/wpt/html/webappapis/animation-frames/callback-invoked.html`
- `external/wpt/html/webappapis/animation-frames/callback-multicalls.html`
- `external/wpt/html/webappapis/animation-frames/no-interference-timers.html`
- `external/wpt/html/webappapis/animation-frames/same-dispatch-time.html`
- `external/wpt/html/webappapis/animation-frames/callback-exception.html`
- `external/wpt/html/webappapis/animation-frames/cancel-invoked.html`
- `external/wpt/dom/abort/event.any.worker.html`
- `external/wpt/dom/abort/crashtests/timeout-close.html`
- `external/wpt/dom/abort/crashtests/any-on-abort.html`
- `external/wpt/dom/abort/abort-signal-any-crash.html`
- `external/wpt/dom/abort/reason-constructor.html`
- `external/wpt/dom/abort/timeout.any.worker.html`
- `external/wpt/dom/abort/AbortSignal.any.worker.html`
- `external/wpt/dom/abort/timeout.any.html`
- `external/wpt/dom/abort/abort-signal-any.any.html`
- `external/wpt/dom/abort/abort-signal-any.any.worker.html`
- `external/wpt/dom/abort/AbortSignal.any.html`
- `external/wpt/dom/abort/event.any.html`
- `external/wpt/dom/abort/abort-signal-timeout.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-host-ancestor.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/web-animations-api.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`
- `webexposed/intl-duration-format.html`
- `webexposed/permissions-attribute.html`
- `webexposed/feature-policy-features.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/wake-lock.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/intl-number-format.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/global-constructors-attributes-worker.html`
- `wpt_internal/selector-observer/edge-cases.html`
- `wpt_internal/selector-observer/states.html`
- `wpt_internal/selector-observer/timing.html`
- `wpt_internal/selector-observer/idl.html`
- `wpt_internal/selector-observer/stopping.html`
- `wpt_internal/selector-observer/entries.html`
- `wpt_internal/selector-observer/matching.html`

</details>

## Regressions

**Passed**: 247 tests ran as expected, 5 didn't: 5 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:22 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.7 minutes.

255 tests: 247 passed, 3 skipped, 5 known failures.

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
- `webexposed/css-properties-as-js-properties.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, SelectorObserver on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: eventAttribute, eventFire, fitPriority, hitArea, imagePlaceholder and 11 more, added by scrollsync-attribute, clearable-attribute.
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
- `webexposed/css-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only CSSRevealedPseudoClass, RevealAttribute, SelectorObserver on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: event-attribute, event-fire, fit-priority, hit-area, image-placeholder and 11 more, added by scroll-sync, event-state, fit-priority, clearable-attribute, hit-area, image-placeholder-attribute, obstacles, outline-radius, rating-input, switch-element.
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
- `webexposed/element-instance-property-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: activatesElement, autoCurrent, bindAttrs, closeOpenable, highlight and 88 more, added by collector-element, tabs-element-v2, filterable-select, json-templates, tree-element, openable-attribute, include-element, autosave-attribute, line-numbers, scrollsync-attribute, toggle-button, fielderror-element, format-attribute, link-delegation, matchvalue-attribute, pending-forms, relation-attribute, switch-element, autocurrent-attribute, chart-element, highlight-attribute, iframe-poster, select-multiple, toolbar-element.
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
- `external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html`: **skipped**. Chromium's NeverFixTests skips it: Servo browser specific ('external/wpt/html/webappapis/animation-frames/spurious-frame-callbacks-optimization.html [ Skip ]')
- `external/wpt/html/webappapis/animation-frames/cancel-handle-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/resize-observer/scrollbars.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>247 passed</summary>

- `external/wpt/html/webappapis/animation-frames/same-dispatch-time.html`
- `external/wpt/html/webappapis/animation-frames/nested-raf-not-sync.html`
- `external/wpt/html/webappapis/animation-frames/callback-exception.html`
- `external/wpt/html/webappapis/animation-frames/callback-handle.html`
- `external/wpt/html/webappapis/animation-frames/callback-cross-realm-report-exception.html`
- `external/wpt/html/webappapis/animation-frames/callback-timestamp.html`
- `external/wpt/html/webappapis/animation-frames/cancel-invoked.html`
- `external/wpt/html/webappapis/animation-frames/callback-invoked.html`
- `external/wpt/html/webappapis/animation-frames/no-interference-timers.html`
- `external/wpt/html/webappapis/animation-frames/callback-multicalls.html`
- `external/wpt/html/webappapis/animation-frames/cancel-pending.html`
- `external/wpt/resize-observer/observe-012.html`
- `external/wpt/resize-observer/observe-019.html`
- `external/wpt/resize-observer/eventloop.html`
- `external/wpt/resize-observer/change-layout-in-error.html`
- `external/wpt/resize-observer/notify.html`
- `external/wpt/resize-observer/multiple-observers-with-mutation-crash.html`
- `external/wpt/resize-observer/observe-005.html`
- `external/wpt/resize-observer/observe-002.html`
- `external/wpt/resize-observer/observe-018.html`
- `external/wpt/resize-observer/svg.html`
- `external/wpt/resize-observer/svg-with-css-box-001.html`
- `external/wpt/resize-observer/devicepixel.html`
- `external/wpt/resize-observer/ordering.html`
- `external/wpt/resize-observer/observe-003.html`
- `external/wpt/resize-observer/zoom.html`
- `external/wpt/resize-observer/observe-017.html`
- `external/wpt/resize-observer/observe-013.html`
- `external/wpt/resize-observer/observe-001.html`
- `external/wpt/resize-observer/observe-004.html`
- `external/wpt/resize-observer/callback-cross-realm-report-exception.html`
- `external/wpt/resize-observer/calculate-depth-for-node.html`
- `external/wpt/resize-observer/observe-020.html`
- `external/wpt/resize-observer/observe-007.html`
- `external/wpt/resize-observer/devicepixel2.html`
- `external/wpt/resize-observer/svg-with-css-box-002.svg`
- `external/wpt/resize-observer/observe-016.html`
- `external/wpt/resize-observer/zoom-fractional.html`
- `external/wpt/resize-observer/observe-011.html`
- `external/wpt/resize-observer/scrollbars-2.html`
- `external/wpt/resize-observer/idlharness.window.html`
- `external/wpt/resize-observer/fragments.html`
- `external/wpt/resize-observer/observe-008.html`
- `external/wpt/resize-observer/entry-size-arrays-cached.html`
- `external/wpt/resize-observer/observe-015.html`
- `external/wpt/resize-observer/observe-010.html`
- `external/wpt/resize-observer/observe-009.html`
- `external/wpt/resize-observer/observe-006.html`
- `external/wpt/resize-observer/iframe-same-origin.html`
- `external/wpt/resize-observer/observe-014.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/has-with-host-ancestor.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/dom/abort/crashtests/any-on-abort.html`
- `external/wpt/dom/abort/crashtests/timeout-close.html`
- `external/wpt/dom/abort/abort-signal-any.any.html`
- `external/wpt/dom/abort/reason-constructor.html`
- `external/wpt/dom/abort/abort-signal-any-crash.html`
- `external/wpt/dom/abort/timeout.any.html`
- `external/wpt/dom/abort/abort-signal-timeout.html`
- `external/wpt/dom/abort/timeout.any.worker.html`
- `external/wpt/dom/abort/AbortSignal.any.worker.html`
- `external/wpt/dom/abort/abort-signal-any.any.worker.html`
- `external/wpt/dom/abort/AbortSignal.any.html`
- `external/wpt/dom/abort/event.any.worker.html`
- `external/wpt/dom/abort/event.any.html`
- `webexposed/web-animations-api.html`
- `webexposed/event-target-in-prototype.html`
- `webexposed/permissions-attribute.html`
- `webexposed/global-constructors-attributes-worker.html`
- `webexposed/global-interface-listing-dedicated-worker.html`
- `webexposed/feature-policy-features-platform-specific.html`
- `webexposed/global-interface-listing-platform-specific-dedicated-worker.html`
- `webexposed/feature-policy-features.html`
- `webexposed/event-handler-content-attributes.html`
- `webexposed/wake-lock.html`
- `webexposed/internal-properties-should-not-be-exposed.html`
- `webexposed/webkit-focus-ring-exposed-to-quirks-mode.html`
- `webexposed/intl-date-time-format.html`
- `webexposed/nonstable-css-properties.html`
- `webexposed/intl-duration-format.html`
- `webexposed/intl-number-format.html`
- `webexposed/global-constructors-attributes.html`
- `webexposed/webkit-focus-ring-not-exposed-to-standards-mode.html`
- `webexposed/global-interface-listing-shared-worker.html`
- `webexposed/global-interface-listing-platform-specific.html`
- `webexposed/global-interface-listing-platform-specific-shared-worker.html`

</details>

## Performance

**Passed**: blink_perf.dom -0% overall (slowest story range_get_client_rects_deep_tree_html_1 1.4%); blink_perf.css 0.1% overall (slowest story LoadBootstrapBlog_html_1 10%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

Ran 2026-12-31 05:25 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 122.6 minutes.

168 stories: 166 passed, 2 slower.

### Didn't pass or didn't run

- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)`: **slower** (10%). More than 10% slower with the feature on.
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)`: **slower** (10%). More than 10% slower with the feature on.

<details markdown="1"><summary>166 passed</summary>

- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (-1.2%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.3%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (0.2%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (0.3%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (-0.4%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.3%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (0.1%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.7%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (0.9%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-1%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-1.2%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0.4%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.2%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-0.3%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (0%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (-0.1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.4%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-0.1%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (0.4%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (1.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (-0.8%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (0.1%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (-0.6%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-0.1%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (1.2%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (-0.1%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (-0.7%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (0.2%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (1.2%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (-0.4%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (0.2%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (-0.5%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (-13.2%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (0.3%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)` (-0.3%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (0.9%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (-1.5%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (-0.1%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (2.5%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (1.1%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (0%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (1.1%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (1.3%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.2%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (-0.2%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (0.5%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)` (-1.1%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-0.6%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (-1.4%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (0.5%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (1.6%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (-1.7%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)` (-1.1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (-0.5%)
- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (0.3%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (-1.1%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (0.9%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (0.2%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (0.4%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (Document::recalcStyle)` (-5.5%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (7.3%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (0.1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (1.1%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (0.2%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (-0.5%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (0.4%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (0.4%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)` (-0.6%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (0.1%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (-0.1%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (0.5%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (0.8%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (-4.8%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (4.4%)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (-0.6%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)` (-0.2%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (-0.7%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (1.3%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (0.5%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (1.2%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (0.6%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (-0.3%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (-0.2%)
- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)` (0.8%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (-0.5%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (0.8%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (-0.8%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (-1.6%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (0%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.4%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (-0.1%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (0.3%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (0.9%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (-1.5%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (0.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (1.2%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (0.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (-1.3%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (0%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (-1%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (0.7%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (3.3%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (-1.1%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (0.1%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)` (1.3%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (2.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (1.2%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (-0.1%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)` (-1.1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (-0.7%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (0.4%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (1.7%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (-0.8%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (-0%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (-0.8%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (0%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (-0.1%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (0.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (-0.7%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (-0.2%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (0.1%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (-0.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (0%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (7.9%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (-0.4%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (-0%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (-0.3%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (0.1%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-0.6%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (-9.3%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (0.4%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (-0.2%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (-1.5%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (0.1%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (-0.8%)
- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)` (-0.6%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (0.1%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (0.1%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::rebuildLayoutTree)` (0.6%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (-0%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)` (-1.3%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)` (6.1%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)` (-0.6%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (0.2%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (-0.5%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (-2.9%)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (-0.4%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)` (0.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (-0.8%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (0.9%)
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)` (-2.1%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (0.5%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (-1.2%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, mojom or browser-process code.
- Targets are held weakly. A registration that waits for its last report is held until then, and all state is per similar-origin window agent and garbage collected.
- The callback runs after the animation frame callbacks, never during style, layout or DOM changes. No script runs while an observer compares its matches.
- Nothing cross-origin: a script can observe only a node that it already has, with the selectors `querySelectorAll()` takes. `:visited` never matches.
- Independent review in two passes, by reading; the second covered the fixes made after the first. Their findings are fixed, except the cost per DOM change and the late removal of collected targets, which are listed as gaps.
- The last small fixes had no second reviewer: holding a root while its check waits, and missing includes.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
