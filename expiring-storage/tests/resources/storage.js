'use strict';

// Helpers for the tests of expiring storage. Each test uses keys of its own, and removes them when it's done.
//
// A test that checks that an item is still there must also show that the browser has the feature, or it would pass
// without it. Those tests store a control item with a limit, and wait for it with waitForExpiry().

const STORAGES = [['localStorage', window.localStorage], ['sessionStorage', window.sessionStorage]];

let keyCount = 0;
const keyPrefix = `wpt-${Math.random().toString(36).slice(2)}`;

// A key that no other test or earlier run uses.
function uniqueKey(t, name = 'item') {
  const key = `${keyPrefix}-${name}-${++keyCount}`;
  t.add_cleanup(() => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
  return key;
}

// How long the short limits last, in milliseconds. Long enough for a test to read the item before it expires.
const SHORT = 400;

// Stores an item that expires soon, and checks that it's there. Returns the moment it expires.
function storeShort(storage, key, value = 'value', length = SHORT) {
  const expires = Date.now() + length;
  storage.setItem(key, value, { expires });
  assert_equals(storage.getItem(key), value, 'precondition: the item is there before its limit');
  return expires;
}

// Resolves once Date.now() has passed a moment. Timers and the clock can disagree by a little, so it looks again.
async function waitUntil(moment) {
  while (Date.now() <= moment) await new Promise((resolve) => step_timeout(resolve, moment - Date.now() + 5));
}

// Waits for a moment, and checks that the item that was to expire then has. This is what fails in a browser without
// the feature.
async function waitForExpiry(storage, key, expires) {
  await waitUntil(expires);
  assert_equals(storage.getItem(key), null, 'the item with a limit has expired (#removing-expired-items)');
}

// Opens another document of the same origin, in a frame, that records its storage events in `events`. With ?polyfill
// in the test's URL the frame loads the polyfill first, as /resources/testharnessreport.js does for the test itself.
async function openFrame(t) {
  const frame = document.createElement('iframe');
  frame.src = `resources/frame.html${location.search.includes('polyfill') ? '?polyfill' : ''}`;
  const loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }));
  document.body.append(frame);
  t.add_cleanup(() => frame.remove());
  await loaded;
  return frame.contentWindow;
}

// Waits until a frame has had every storage event caused so far: it stores a marker, whose event comes last.
async function settle(t, win, storage) {
  const marker = uniqueKey(t, 'marker');
  storage.setItem(marker, 'marker');
  await t.step_wait(() => win.events.some((event) => event.key === marker), 'the marker\'s storage event', 3000, 10);
  return win.events.filter((event) => event.key !== marker);
}
