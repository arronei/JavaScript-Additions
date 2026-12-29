# <img src="home/logo/logo.svg" alt="" width="64" height="64" align="absmiddle">&nbsp; JavaScript Additions

<!-- The site's home page is index.html, not this file. Its list is in _data/proposals.yml. Change a proposal in both. -->

Ideas for new JavaScript features, each with a spec, tests, a polyfill, and a demo.

**These are ideas, not finished designs.** Every proposal starts at [stage 0](process/), before any standards group is
considering it.

[See them with pictures and search](https://arronei.github.io/JavaScript-Additions/)

For proposals in the same style, see
[HTML Additions](https://github.com/arronei/HTML-Additions) and [CSS Additions](https://github.com/arronei/CSS-Additions).

## Events

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Calmer events](calmer-events/) | `debounce` and `throttle` options for `addEventListener()`. | [Demo](calmer-events/polyfill/demo.html) | [Patch](calmer-events/patch/) |

## Forms

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Forms as objects](form-objects/) | Reads a form into a plain object, and fills it back in. | [Demo](form-objects/polyfill/demo.html) | [Patch](form-objects/patch/) |

## Elements

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Watching for elements](watch-selector/) | Runs a function for each element that matches a selector, now or later. | [Demo](watch-selector/polyfill/demo.html) | [Patch](watch-selector/patch/) |
| [SelectorObserver](selector-observer/) | Tells a page when elements start or stop matching CSS selectors. | [Demo](selector-observer/polyfill/demo.html) | [Patch](selector-observer/patch/) |

## Storage

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Expiring storage](expiring-storage/) | A time limit for items in `localStorage` and `sessionStorage`. | [Demo](expiring-storage/polyfill/demo.html) | [Patch](expiring-storage/patch/) |

## Archived proposals

Ideas that are no longer worked on, and why each one stopped, are in the
[archive](https://arronei.github.io/JavaScript-Additions/archive/).

## Patches are provided as is

The patches are experiments, written and updated by [Web Platform Incubator](https://arronei.github.io/web-platform-incubator/).
**They come with no guarantee that they build, work correctly, or are secure.** Some are published before they have been
built or tested, and some are behind the current spec. Each patch's page says where it stands, and "last verified" only
means it was tested on the Chromium revision shown, not that it is free of bugs. Use them in a separate test build, not
in the browser you rely on or in a product.

If a patch breaks, that is useful to know too: please [open an issue](https://github.com/arronei/JavaScript-Additions/issues).

[Daily patches](daily-patch/) says how the patches are made and how to build one.

## Tests

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. [Tests](tests/) lists them
and says how to run them. To build the specs, see [Building the specs](tools/#building-the-specs).

## About these proposals

> These proposals are general ideas and musings from many years of working on the web platform and its browsers. In that
> time I have seen features shipped with poor or inadequate decisions, and some areas of the platform that never got the
> love or growth I think they deserve. My ideas may fall short too: they may have compatibility problems, or raise
> security, privacy, accessibility, or other concerns I have not thought of. They are here to start or continue a
> conversation about making the web better for users and developers alike. Please treat the specs, polyfills, demos,
> tests, and patches as exploratory work, the beginning of a future design. I hope some of them spark the right
> conversations and the right implementations in the future.

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [JavaScript Additions](https://github.com/arronei/JavaScript-Additions) by Arron Eicholz

Building one of these ideas from scratch isn't covered by the license, but a mention would still be appreciated.

Other people's work keeps its own license: Chromium's code in the patches, and the
[test files copied from web-platform-tests](resources/). Earlier versions of this repository keep the license they had.
