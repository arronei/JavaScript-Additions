// Shared by the tests of the Selector Observer spec.
'use strict';

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
// Resolves in an animation frame callback after at least one whole frame, so a check has run since the call.
const settle = async () => { for (let i = 0; i < 3; i++) await nextFrame(); };

// An element with the markup `html`, in the document until the test ends.
function fixture(t, html = '', parent = document.body) {
  const element = document.createElement('div');
  element.innerHTML = html;
  parent.append(element);
  t.add_cleanup(() => element.remove());
  return element;
}

// An entry as a string: + or -, the id of its target, and its selector.
const show = ({ target, selector, matches }) => `${matches ? '+' : '-'}${target.id} ${selector}`;

// An observer that keeps each call as a list of strings. next() waits for a check, and returns the calls since the last
// time it was used. The observer is disconnected when the test ends.
function record(t, callback = () => {}) {
  let calls = [];
  const observer = new SelectorObserver((changes, ...rest) => {
    calls.push(changes.map(show));
    callback(changes, ...rest);
  });
  t.add_cleanup(() => observer.disconnect());
  const next = async () => {
    await settle();
    const result = calls;
    calls = [];
    return result;
  };
  return { observer, next };
}
const SUBTREE = { subtree: true };
const assert_calls = (actual, expected, message) => assert_equals(JSON.stringify(actual), JSON.stringify(expected), message);
