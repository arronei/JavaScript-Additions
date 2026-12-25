# Daily patches

[Project Incubator](https://github.com/arronei/project-incubator) writes Chromium patches for proposals, so you
can build a browser that runs a proposal natively, without its polyfill, and run the proposal's tests against it. Each
patch lives with its proposal, in the proposal's `patch/` folder. This page says how the patches are made and how to
use them.

**There are no JavaScript patches yet.** Patches for other proposals are on the
[HTML Additions](https://arronei.github.io/HTML-Additions/daily-patch/) and
[CSS Additions](https://arronei.github.io/CSS-Additions/daily-patch/) daily patches pages.

## Patches are provided as is

The patches are experiments. **They come with no guarantee that they build, work correctly, or are secure.** They are
written and reviewed by AI, not by Chromium's reviewers. Use them in a separate test build, not in the browser you rely
on or in a product.

## Get a patch

Each proposal on the [home page](../) that has a patch links to the patch's own page. It says:

- the Chromium revision the patch was made against,
- whether it has been built and tested, and how each check went,
- which parts of the proposal it implements, and which it doesn't yet,
- how to apply it, build it, and turn it on, and
- what changed since the last version.

Proposals that are still being drafted don't get a patch until their design settles.

## What "daily" means

Project Incubator looks for new and changed proposals every day, but not every patch changes, or is built, every day.
Go by the date and Chromium revision shown with each patch:

- **Written, not built or tested yet**: the patch is published as soon as it's written. It may not compile. This is
  also what a patch says after it has been updated for a changed spec, until it is built again.
- **Last verified**: the patch was built and tested on that date, on the Chromium revision shown. It isn't a promise that
  the patch is free of bugs, or that it applies to a newer Chromium.

A patch implements the proposal as its spec was when the patch was written. The spec may have changed since, so check
the patch's page before reporting a difference between the two. The
[dashboard](https://arronei.github.io/project-incubator/) shows where every patch stands, and Project Incubator's
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what the checks cover and what they
don't.

## Build and test it

The patch's page has these steps with its own revision and flag filled in. In short:

1. [Check out Chromium](https://www.chromium.org/developers/how-tos/get-the-code/). A first build takes hours and needs
   about 100 GB of disk.
2. In `src`, start a branch at the revision the patch's page names, and sync:

   ```sh
   git fetch origin <revision>
   git checkout -b try-patch <revision>
   gclient sync
   ```

3. Apply the patch, in the folder that the patch's page names. The JavaScript engine, V8, is a repository of its own in
   `src/v8`, so a patch for the language applies there, and one for a web API applies in `src`:

   ```sh
   git am -3 path/to/<proposal>.patch
   ```

4. Build Chromium, from `src`:

   ```sh
   autoninja -C out/Default chrome
   ```

5. Open the proposal's demo, or run its tests from a checkout of this repository, with the flag that the patch's page
   names. [Tests](../tests/) says more about running them:

   ```sh
   # A feature of the language, in V8
   CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--js-flags=--<flag> node tools/run-tests.mjs <proposal>
   # A web API, in Blink
   CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=<flag> node tools/run-tests.mjs <proposal>
   ```

## Report a problem

Report problems with a patch, or with a proposal's design or spec, in this repository's
[issues](https://github.com/arronei/JavaScript-Additions/issues). For a patch, put "patch" and the proposal's name in the title,
and say which Chromium revision you used.
