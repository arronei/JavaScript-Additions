'use strict';

// Helpers for the tests of calmer events.
//
// Timers can be late, so no test relies on a call coming soon. Where a test needs the first wait to still be going, it
// dispatches its events in one go, or uses a wait that is much longer than the test.

const WAIT = 100;
const LONG = 60 * 60 * 1000; // Never ends during a test.

const sleep = (t, time) => new Promise((resolve) => t.step_timeout(resolve, time));

// A listener that keeps the `detail` of each event it gets, in `calls`.
function recorder() {
  const calls = [];
  const listener = (event) => { calls.push(event.detail); };
  return { calls, listener };
}

const send = (target, detail, type = 'test') => target.dispatchEvent(new CustomEvent(type, { detail }));

// Dispatches one event for each detail, with nothing in between.
function burst(target, ...details) {
  for (const detail of details) send(target, detail);
}

const waitForCalls = (t, calls, count) =>
  t.step_wait(() => calls.length >= count, `${count} call(s)`, 5000, 5);

// Waits until well after a wait that has started has ended.
const settle = (t, wait = WAIT) => sleep(t, wait * 3);

const listen = (target, options, listener = recorder()) => {
  target.addEventListener('test', listener.listener, options);
  return listener.calls;
};
