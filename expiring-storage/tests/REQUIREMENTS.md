# Expiring storage: requirements and tests

The testable requirements in the [Expiring Web Storage spec](https://arronei.github.io/JavaScript-Additions/expiring-storage/spec/),
section by section, with the subtests that check them. Where a file's subtests all check a requirement, only the file is
named.

How it's checked:

- **automated** (testharness.js)
- **manual** (a person)
- **untestable** (nothing a page can see)

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| ES-1 | #limits | An item with no expiry time has no limit | storing-again.html "storing an item with no limit removes its limit"; options.html "with no options, or null ones, an item has no limit" | automated | covered |
| ES-2 | #limits | Every `Storage` object with the same backing map shares the limits | documents.html "…: an item expires in every document of the origin", "…: a limit outlives the document that set it", "…: another document can remove a limit" | automated | covered |
| ES-3 | #limits | Limits on `localStorage` items survive the user agent exiting, and time passes while it isn't running | manual/restart-manual.html | manual | covered |
| ES-4 | #limits | Anything that removes an item removes its limit | storing-again.html "removing an item removes its limit", "clear() removes the limits"; other-methods.html "the delete operator removes an item and its limit" | automated | partly: these check that an item stored again has no old limit. A limit left with no item can't be seen, because storing the item replaces it. Clearing the site's data isn't tested |
| ES-5 | #limits | An expiry time doesn't count toward the quota | none: quotas differ between browsers | none | gap |
| ES-6 | #limits | The current time is the value that `Date.now()` returns | limits.html "…: an item with expires is gone at that moment", "an item is gone at its moment, not after it" | automated | partly: a page can't change the clock |
| ES-7 | #removing-expired-items | An item whose time is at or before now is removed | limits.html, for example "an item is gone at its moment, not after it"; other-methods.html "several items that expired at once are all left out"; options.html "expires now stores nothing, and removes the item that was there" | automated | covered |
| ES-8 | #removing-expired-items | Items with a later limit, or none, stay | limits.html "…: each item has its own limit" | automated | covered |
| ES-9 | #removing-expired-items | Expiry doesn't broadcast | events.html "no event fires when an item expires" | automated | covered |
| ES-10 | #removing-expired-items | Expired items should be removed from the underlying storage soon, without a visit | none | untestable | should |
| ES-11 | #removing-expired-items | A user agent may remove an item sooner | none | untestable | may |
| ES-12 | #idl | `setItem()` takes an optional third argument, and reads `maxAge` and `expires` from it | idl.html "the feature can be detected with a getter, as the spec's example does"; options.html "the arguments are converted in order, …" | automated | covered |
| ES-13 | #idl | `setItem()` keeps its name, length, and required arguments | idl.html "setItem() has two required arguments", "setItem() still needs a key, a value, and a Storage object" (guards) | automated | covered |
| ES-14 | #idl | The named property setter still works | idl.html "items still work as properties" (guard) | automated | covered |
| ES-15 | #idl | Values that aren't finite, or are out of range, throw a `TypeError` | options.html "maxAge: NaN throws…", and the seven like it for `maxAge` and `expires` | automated | covered |
| ES-16 | #idl | A third argument that isn't an object, null, or undefined throws | options.html "a number in place of the options throws…", and the same for a string and a boolean | automated | covered |
| ES-17 | #idl | A `Date` works as `expires` | limits.html "…: expires can be a Date" | automated | covered |
| ES-18 | #setting | Both options together throw | options.html "both maxAge and expires throws…", "both, when both are zero throws…" | automated | covered |
| ES-19 | #setting | `maxAge` is in seconds | limits.html "…: an item with maxAge: 1 is gone after one second" | automated | covered |
| ES-20 | #setting | A limit that has passed removes the item, and fires the event for removing it | options.html "… stores nothing, and removes the item that was there" (six); events.html "a limit that has already passed fires the event for removing the item" | automated | covered |
| ES-21 | #setting | Storing the same value replaces the limit, and fires no event | storing-again.html "storing an item with a later limit…", "storing an item with a sooner limit…", "setting a property to the value it already has removes the limit"; events.html "changing only an item's limit fires no event" | automated | covered |
| ES-22 | #setting | When the call throws, the item and its limit are unchanged | storing-again.html "a value that doesn't fit leaves the item and its limit", "a call that throws leaves the limit as it was" | automated | covered |
| ES-23 | #setting | Storing over an expired item broadcasts null as the old value, and over one whose limit hasn't passed, its value | events.html "an item whose limit has not passed is the old value in events", "storing over an expired item gives null as the old value", "storing an expired item's value again fires an event" | automated | covered |
| ES-24 | #setting | Setting a property stores the item with no limit | storing-again.html "storing an item with no limit removes its limit" | automated | covered |
| ES-25 | #setting | The value and its limit are stored together | none: needs the browser to end between two writes | untestable | must |
| ES-26 | #other-methods | `length`, `key()`, `getItem()`, and the property names leave out expired items | other-methods.html; limits.html | automated | covered |
| ES-27 | #other-methods | Removing an expired item fires no event | events.html "removing an expired item fires no event", "events after expiry: a passed limit, delete, and setting a property" | automated | covered |
| ES-28 | #other-methods | Clearing fires no event when every item has expired, and one event otherwise | events.html "clearing a storage whose items have all expired fires no event", "clearing a storage with an expired item and another fires one event" | automated | covered |
| ES-29 | #changes | A new window's copy of `sessionStorage` has the limits, and they are its own | documents.html "a new window's copy of sessionStorage has the limits too, and they are its own" | automated | covered |
| ES-30 | #limits | All the steps of one operation use the same current time | none: needs a limit to pass between two steps | untestable | must |

Summary: 30 requirements.

- 22 are covered by automated tests
- 1 by the manual test
- 2 partly
- 1 is a gap
- 4 are untestable

## Independent review

On 2026-12-25, a reviewer who hadn't written any of this, and wasn't told how it was designed, checked the spec, the
polyfill, both demos, the tests, and the READMEs. The review made 19 findings:

- **Polyfill:** two bugs. An expiry that was cut short left the item there for good, and `new StorageEvent()` threw when
  it was given `localStorage`. Both are fixed, and `polyfill/test.html` checks them. Two more differences from the spec
  are listed in the [polyfill's README](../polyfill/README.md).
- **Spec:** an example did the opposite of its text, and the rule for removing items from the disk was a "should" and a
  "must not" at once. Both are fixed. The feature detection now allows for storage that is blocked or full, and each
  operation reads the time once (ES-30).
- **Tests:** eleven broken implementations weren't caught, and one subtest could pass when the item was lost. Seven
  subtests were added and that one was rewritten.
- **Demos and wording:** the native demo's button stored items with no limit in browsers without the feature, and is now
  disabled there. The rest was wording and accessibility.

One point was left as it is: on wide screens, the polyfill demo's badge, which every demo shares, can cover part of the
page until it's scrolled.

Not checked: the manual test, several real processes, and any browser other than Chromium.

### Mutation check

The reviewer broke copies of the polyfill in 50 ways that a browser engineer might plausibly get wrong, and ran the
tests on each. The tests caught 36 as they stood.

With the new subtests they catch 48, and no page can tell the other two, 11 and 43, from a correct implementation.
After the fixes, the 14 that had survived and number 20, whose subtest was rewritten, were run again.

The other 35 were not, because their subtests didn't change.

| # | Broken implementation | Caught by |
| --- | --- | --- |
| 1 | `maxAge` taken as milliseconds | limits.html "…: an item with maxAge: 1 is gone after one second" |
| 2 | `setItem()` compares with `<`, so a limit of exactly now stores the item | events.html "a limit that has already passed fires the event for removing the item" |
| 3 | An item is kept at exactly its moment | nothing at first; now limits.html "an item is gone at its moment, not after it" |
| 4 | A limit that has passed stores nothing, and leaves the old item | 9 subtests, for example options.html "a negative maxAge stores nothing, and removes the item that was there" |
| 5 | `maxAge: 0` treated as no limit | 8 subtests, for example options.html "maxAge is converted to a number" |
| 6 | `expires: 0` treated as no limit | options.html "expires: 0 stores nothing, and removes the item that was there" |
| 7 | Storing the same value returns before the limit changes | 8 subtests, for example events.html "changing only an item's limit fires no event" |
| 8 | Storing with no limit keeps the old one | documents.html "…: another document can remove a limit", and others |
| 9 | Setting a property keeps the old limit | storing-again.html "storing an item with no limit removes its limit" |
| 10 | Setting a property to the same value keeps the old limit | nothing at first; now storing-again.html "setting a property to the value it already has removes the limit" |
| 11 | `removeItem()` leaves the limit behind | nothing: no page can tell, because storing the item again replaces or removes the limit |
| 12 | `clear()` removes the items one by one, and leaves the limits | nothing at first; now events.html "clearing a storage with an expired item and another fires one event" |
| 13 | Expiry fires a `storage` event | 4 subtests, for example events.html "no event fires when an item expires" |
| 14 | `length` counts expired items | other-methods.html "length leaves out expired items" |
| 15 | `key()` counts expired items | other-methods.html "key() leaves out expired items" |
| 16 | The property names include expired items | 3 subtests, for example other-methods.html "Object.keys() leaves out expired items" |
| 17 | `in` finds expired items | other-methods.html "the in operator doesn't find an expired item" |
| 18 | An expired item has a property descriptor | other-methods.html "an expired item has no property descriptor" |
| 19 | Reading a property returns an expired item | other-methods.html "an expired item is undefined as a property" |
| 20 | A value that doesn't fit leaves the new limit on the old item | storing-again.html "a value that doesn't fit leaves the item and its limit" |
| 21 | A value that doesn't fit removes the old item | nothing at first; now the same subtest, which was rewritten |
| 22 | With both options, `maxAge` wins | options.html "both maxAge and expires throws a TypeError, and stores nothing", and the one for zeros |
| 23 | The check for both options takes zero for missing | options.html "both, when both are zero throws a TypeError, and stores nothing" |
| 24 | `maxAge` without `[EnforceRange]`, so `NaN` and `Infinity` become 0 | 4 subtests, for example options.html "maxAge: NaN throws a TypeError, and stores nothing" |
| 25 | `expires` as an unrestricted double | 3 subtests, for example options.html "expires: NaN throws a TypeError, and stores nothing" |
| 26 | `maxAge` is rounded, not truncated | options.html "a maxAge that truncates to 0 stores nothing, and removes the item that was there" |
| 27 | The range of `maxAge` isn't checked | options.html "a maxAge over 2^53 - 1 throws a TypeError, and stores nothing" |
| 28 | `maxAge` is read before `expires` | options.html "the arguments are converted in order, and the options in alphabetical order" |
| 29 | A number, string, or boolean in place of the options is ignored | options.html, the three subtests for them |
| 30 | `setItem()` doesn't remove expired items first | events.html "storing over an expired item gives null as the old value", and one more |
| 31 | A limit that has passed fires an event for an item that had already expired | nothing at first; now events.html "events after expiry: a passed limit, delete, and setting a property" |
| 32 | `removeItem()` fires an event for an expired item | events.html "removing an expired item fires no event" |
| 33 | `clear()` fires an event when every item has expired | events.html "clearing a storage whose items have all expired fires no event" |
| 34 | `delete` fires an event for an expired item | nothing at first; now the same subtest as 31 |
| 35 | Setting a property over an expired item reports the old value | nothing at first; now the same subtest as 31 |
| 36 | A limit is known only to the document that set it | documents.html "…: an item expires in every document of the origin", and others |
| 37 | `sessionStorage` ignores limits | 17 subtests |
| 38 | A new window's copy of `sessionStorage` has no limits | documents.html "a new window's copy of sessionStorage has the limits too, and they are its own" |
| 39 | Removing expired items skips the item after each one removed | nothing at first; now other-methods.html "several items that expired at once are all left out" |
| 40 | Only one expired item is removed at a time | nothing at first; now the same subtest as 39 |
| 41 | The old limit is dropped before the options are read | 3 subtests, for example events.html "storing over an expired item gives null as the old value" |
| 42 | `maxAge` in milliseconds overflows 32 bits | options.html "very long limits work" |
| 43 | `maxAge` is capped at 400 days | nothing: the spec lets a user agent remove an item sooner, and no test can wait that long |
| 44 | The options are read before the key and the value | options.html "the arguments are converted in order, and the options in alphabetical order" |
| 45 | `setItem.length` is 3 | idl.html "setItem() has two required arguments" |
| 46 | Replacing an item whose limit hasn't passed reports null as the old value | nothing at first; now events.html "an item whose limit has not passed is the old value in events" |
| 47 | A sooner limit is ignored | 3 subtests, for example storing-again.html "storing an item with a sooner limit drops it sooner, also with the same value" |
| 48 | `clear()` fires no event of its own when some items have expired | nothing at first; now the same subtest as 12 |
| 49 | `expires` is cut to whole seconds | 32 subtests |
| 50 | A call that throws drops the old limit | nothing at first; now storing-again.html "a call that throws leaves the limit as it was" |
