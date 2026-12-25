'use strict';
// In a web-platform-tests checkout, this does nothing.
if (location.search.includes('polyfill')) importScripts('../../polyfill/calmer-events.js');

const target = new EventTarget();
const calls = [];
target.addEventListener('test', (event) => {
  calls.push(event.detail);
  if (calls.length === 2) postMessage(calls);
}, { throttle: 100 });
for (const detail of [1, 2, 3]) target.dispatchEvent(new CustomEvent('test', { detail }));
setTimeout(() => { if (calls.length !== 2) postMessage(calls); }, 1000);
