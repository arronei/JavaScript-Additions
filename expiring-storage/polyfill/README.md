# Expiring storage polyfill

A working JavaScript implementation of [Expiring Web Storage](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [expiring-storage.js](expiring-storage.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports the options natively. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): store items with a limit, and watch them expire. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests of the polyfill. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="expiring-storage.js"></script>
<script>
  localStorage.setItem("draft", text, { maxAge: 3600 });
</script>
```

Load it before any script that uses storage, on every page of the site that does.

## How it works

Each limit is kept in the same storage as its item, in a companion item named `expiring-storage:` and the item's key.
`window.localStorage` and `window.sessionStorage` return a `Proxy` around the browser's own object, which hides the
companions and checks the limit whenever an item is read. When an expired item is found, it and its companion are
removed. The polyfill also looks for expired items when it loads.

A `storage` event listener that runs before the page's own stops the events for companions, and for items that were
removed because they expired.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
node tools/run-polyfill-tests.mjs expiring-storage
```

All 13 tests pass in Chromium.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 1.1 In user agents without this specification | the feature detection at the top |
| 2.1 Expiry times | `expiryTime` and the companions |
| 2.2 Removing expired items | `removeIfExpired`, `removeExpiredItems` |
| 2.3 Expiry is silent | the `storage` listener |
| 3.1 The `options` argument | `toOptions` |
| 3.2 Setting an item | `methods.setItem`, `storeItem`, and the proxy's `set` and `defineProperty` traps |
| 3.4 The other methods | the rest of `methods`, the `length` getter, `removeItem`, and the other proxy traps |

## Where the polyfill differs from the spec

1. **Removal from the disk** waits until a page with the polyfill loads or uses the storage. The spec asks the browser
   to remove expired items even if the site is never visited again, which script can't do.
2. **Pages without the polyfill**, and other tools that read the storage, see expired items that haven't been removed
   yet, and the companions. If such a page stores an item that has a limit, the old limit stays.
3. **The item and its limit** are two writes. The limit goes first, so if the page is ended in between, a new item is
   lost instead of kept with no limit, but an item that was there keeps its old value with the new limit.
4. **Limits count toward the quota**, at some 40 characters for each item plus its key. When the storage is
   full, replacing a big value with a small one that has a limit can throw, because the limit is written first.
5. **Keys that start with `expiring-storage:`** are the polyfill's own. A page can't list an item with such a key, and one
   whose value is a number, or `expired`, sets a limit on another item.
6. **`event.stopImmediatePropagation()`** hides events only from listeners added after the polyfill loads.
7. **A frame's storage**, reached as `frame.contentWindow.localStorage`, is the browser's own object unless the frame
   loads the polyfill too.
8. **`length`, `key()`, and listing the keys** read every key each time. A browser can keep the soonest limit, and
   search only once it has passed.

None of these makes a conformance test fail, because the tests load the polyfill in every page they open:
[expected-failures.json](expected-failures.json) is empty.

## Notes for browser engines

- **Storage.** Add an optional expiry time to each entry of the local and session storage databases, written in the
  same transaction as the value.
- **Reading.** Keep the soonest expiry time of each storage area in memory. Until it has passed, nothing needs a
  search, so pages that set no limits pay for one comparison.
- **Several processes.** Compare the time in the process that reads, so an item can't be seen after its limit while a
  removal is on its way from another process.
- **Removing.** Sweep expired entries on a slow timer and soon after startup, for every origin, not only for those that
  are open.
- **Events.** Don't send `storage` events, or anything a page can see, for the sweep.
- **Copies.** Copy the limits when session storage is copied to a new window, and when a tab is duplicated or restored.
