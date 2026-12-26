# Tests

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. They're written in [web-platform-tests](https://web-platform-tests.org/) format, so
they can move into WPT as they are:

- `*.https.html` tests need a secure context.
- `*-manual.html` tests are run by a person, and say on the page what to do and what should happen.
- Tests that use `testdriver.js` send trusted input, such as pointer moves and key presses.
- A proposal's `tests/resources/` folder has helpers and data that its tests share.

## Run them without WPT

`tools/run-tests.mjs` runs every automated test in headless Chrome without a WPT checkout. It serves the repository
with a small stand-in for the WPT server, which has pinned copies of the WPT files the tests use. It needs Node 22 or later and Chrome or Chromium.

```sh
node tools/run-tests.mjs                     # the browser alone; set CHROME to a build with the features
node tools/run-tests.mjs --polyfill          # with each proposal's polyfill, against its polyfill/expected-failures.json
node tools/run-tests.mjs --baseline          # in a stock browser: which subtests pass without the feature
node tools/run-tests.mjs <proposal>                  # one proposal, or a file
```

Set `CHROME` to the browser's path and `CHROME_ARGS` to extra arguments, such as `--no-sandbox`. Manual tests are
skipped. [Tools](../tools/#run-testsmjs) says more.

## Run them in web-platform-tests

Put this repository inside a WPT checkout, start its server, and open a test:

```sh
git clone https://github.com/web-platform-tests/wpt
git clone https://github.com/arronei/JavaScript-Additions wpt/javascript-additions
cd wpt
./wpt make-hosts-file | sudo tee -a /etc/hosts
./wpt serve
# then open http://web-platform.test:8000/javascript-additions/<proposal>/tests/<test>.html
```

Or run them in a browser with `./wpt run <browser> javascript-additions/`.

Manual tests need no WPT server: open one from this site, or from a local copy, and follow what it says.

## Polyfill tests

Each polyfill has its own page of self-checking tests, `polyfill/test.html`. Open one in a browser, or run them all
in headless Chrome:

```sh
node tools/run-polyfill-tests.mjs
```

[Tools](../tools/#run-polyfill-testsmjs) says more. These tests, the conformance tests with each polyfill, and a build of every spec run on each push.

## Each proposal's tests

Each page lists the proposal's test files and what they check. The requirements list says which tests check each
requirement in the spec, and which requirements have no test.

### Events

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Calmer events](../calmer-events/) | [Tests](../calmer-events/tests/) | [What the spec requires](../calmer-events/tests/REQUIREMENTS.md) |

### Forms

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Forms as objects](../form-objects/) | [Tests](../form-objects/tests/) | [What the spec requires](../form-objects/tests/REQUIREMENTS.md) |

### Elements

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Watching for elements](../watch-selector/) | [Tests](../watch-selector/tests/) | [What the spec requires](../watch-selector/tests/REQUIREMENTS.md) |
| [SelectorObserver](../selector-observer/) | [Tests](../selector-observer/tests/) | [What the spec requires](../selector-observer/tests/REQUIREMENTS.md) |

### Storage

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Expiring storage](../expiring-storage/) | [Tests](../expiring-storage/tests/) | [What the spec requires](../expiring-storage/tests/REQUIREMENTS.md) |
