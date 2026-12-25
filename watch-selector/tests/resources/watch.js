// Shared by the tests of the Watching for Elements spec.
'use strict';

// Resolves after the next frame: after its animation frame callbacks, and after the watchers were updated.
const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));

// An element with the markup `html` inside, in the document until the test ends.
function fixture(t, html = '') {
  const root = document.createElement('div');
  root.innerHTML = html;
  document.body.append(root);
  t.add_cleanup(() => root.remove());
  return root;
}

// Watches until the test ends. Returns a function that gives what happened since it was last called: "+a" when the
// element with the ID a is reported, and "-a" when its signal aborts.
function record(t, root, selectors, body = () => {}) {
  const log = [];
  const controller = new AbortController();
  root.watchSelector(selectors, (element, signal) => {
    log.push(`+${element.id}`);
    signal.addEventListener('abort', () => log.push(`-${element.id}`));
    body(element, signal);
  }, { signal: controller.signal });
  t.add_cleanup(() => controller.abort());
  return () => log.splice(0).join(' ');
}
