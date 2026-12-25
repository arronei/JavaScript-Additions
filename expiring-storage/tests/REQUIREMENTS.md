# Expiring storage: requirements and tests

The testable requirements in the [Expiring Web Storage spec](https://arronei.github.io/JavaScript-Additions/expiring-storage/spec/),
section by section, with the subtests that check them. Where a file's subtests all check a requirement, only the file is
named.

How it's checked: **automated** (testharness.js), **manual** (a person), or **untestable** (nothing a page can see).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| ES-1 | #limits | An item with no expiry time has no limit | storing-again.html "storing an item with no limit removes its limit"; options.html "with no options, or null ones, an item has no limit" | automated | covered |
| ES-2 | #limits | Every `Storage` object with the same backing map shares the limits | documents.html "…: an item expires in every document of the origin", "…: a limit outlives the document that set it", "…: another document can remove a limit" | automated | covered |
| ES-3 | #limits | Limits on `localStorage` items survive the user agent exiting, and time passes while it isn't running | manual/restart-manual.html | manual | covered |
| ES-4 | #limits | Anything that removes an item removes its limit | storing-again.html "removing an item removes its limit", "clear() removes the limits"; other-methods.html "the delete operator removes an item and its limit" | automated | partly: clearing the site's data isn't tested |
| ES-5 | #limits | An expiry time doesn't count toward the quota | none: quotas differ between browsers | none | gap |
| ES-6 | #limits | The current time is the clock that `Date.now()` reads | limits.html "…: an item with expires is gone at that moment" | automated | partly: a page can't change the clock |
| ES-7 | #removing-expired-items | An item whose time is at or before now is removed | limits.html; options.html "expires now stores nothing, and removes the item that was there" | automated | covered |
| ES-8 | #removing-expired-items | Items with a later limit, or none, stay | limits.html "…: each item has its own limit" | automated | covered |
| ES-9 | #removing-expired-items | Expiry doesn't broadcast | events.html "no event fires when an item expires" | automated | covered |
| ES-10 | #removing-expired-items | Expired items should be removed from the underlying storage soon, without a visit | none | untestable | should |
| ES-11 | #removing-expired-items | A user agent may remove an item sooner | none | untestable | may |
| ES-12 | #idl | `setItem()` takes an optional third argument, and reads `maxAge` and `expires` from it | idl.html "the feature can be detected with a getter, as the spec's example does"; options.html "the arguments are converted in order, …" | automated | covered |
| ES-13 | #idl | `setItem()` keeps its name, length, and required arguments | idl.html "setItem() has two required arguments", "setItem() still needs a key, a value, and a Storage object" (guards) | automated | covered |
| ES-14 | #idl | The named property setter still works | idl.html "items still work as properties" (guard) | automated | covered |
| ES-15 | #idl | Values that aren't finite, or are out of range, throw a `TypeError` | options.html "maxAge: NaN throws…", and the five like it for `maxAge` and `expires` | automated | covered |
| ES-16 | #idl | A third argument that isn't an object, null, or undefined throws | options.html "a number in place of the options throws…", and the same for a string and a boolean | automated | covered |
| ES-17 | #idl | A `Date` works as `expires` | limits.html "…: expires can be a Date" | automated | covered |
| ES-18 | #setting | Both options together throw | options.html "both maxAge and expires throws…", "both, when both are zero throws…" | automated | covered |
| ES-19 | #setting | `maxAge` is in seconds | limits.html "…: an item with maxAge: 1 is gone after one second" | automated | covered |
| ES-20 | #setting | A limit that has passed removes the item, and fires the event for removing it | options.html "… stores nothing, and removes the item that was there" (six); events.html "a limit that has already passed fires the event for removing the item" | automated | covered |
| ES-21 | #setting | Storing the same value replaces the limit, and fires no event | storing-again.html "storing an item with a later limit…", "storing an item with a sooner limit…"; events.html "changing only an item's limit fires no event" | automated | covered |
| ES-22 | #setting | When the value can't be stored, the limit is unchanged | storing-again.html "a value that doesn't fit leaves the item's limit as it was" | automated | covered |
| ES-23 | #setting | Storing over an expired item broadcasts null as the old value | events.html "storing over an expired item gives null as the old value", "storing an expired item's value again fires an event" | automated | covered |
| ES-24 | #setting | Setting a property stores the item with no limit | storing-again.html "storing an item with no limit removes its limit" | automated | covered |
| ES-25 | #setting | The value and its limit are stored together | none: needs the browser to end between two writes | untestable | must |
| ES-26 | #other-methods | `length`, `key()`, `getItem()`, and the property names leave out expired items | other-methods.html; limits.html | automated | covered |
| ES-27 | #other-methods | Removing an expired item fires no event | events.html "removing an expired item fires no event" | automated | covered |
| ES-28 | #other-methods | Clearing a storage with only expired items fires no event | events.html "clearing a storage whose items have all expired fires no event" | automated | covered |
| ES-29 | #changes | A new window's copy of `sessionStorage` has the limits, and they are its own | documents.html "a new window's copy of sessionStorage has the limits too, and they are its own" | automated | covered |

Summary: 29 requirements. 22 are covered by automated tests, 1 by the manual test, 2 partly, 1 is a gap, and 3 are
untestable.
