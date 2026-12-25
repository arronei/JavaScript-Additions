# JavaScript Additions logo: design guide

<!-- For people and tools working on this repository. Nothing on the site links to this page. -->

<img src="logo.svg" alt="JavaScript Additions logo" width="192" height="192">

The logo is `.JS()` in near-black with a blue plus, on a yellow tile. The dot and parentheses are how a method is called, and the plus stands for additions. The yellow is a calmer version of `#f7df1e`, the one in the JavaScript logo.

## Files

| File | Looks like | Use it for |
| --- | --- | --- |
| [logo.svg](logo.svg) | <img src="logo.svg" alt="The logo" width="64" height="64"> | Everywhere, unless a row below fits better. It works on light and dark backgrounds. |
| [logo-on-yellow.svg](logo-on-yellow.svg) | <img src="logo-on-yellow.svg" alt="The logo with a dark border" width="64" height="64"> | Yellow backgrounds, such as the home page header. The thin dark border keeps the tile visible. |
| [favicon.svg](favicon.svg) | <img src="favicon.svg" alt="The browser tab icon" width="32" height="32"> | Browser tabs, and anything smaller than 32 pixels. It leaves out the dot and parentheses so that the letters can be larger. |
| [favicon-32.png](favicon-32.png) | <img src="favicon-32.png" alt="The browser tab icon as a PNG" width="32" height="32"> | Browsers that can't use an SVG icon. It is `favicon.svg` at 32 pixels, so export it again when that changes. |

## Colors

| Color | Value | Used for |
| --- | --- | --- |
| Yellow | `#efcb2e` | The tile, and the home page header |
| Blue | `#1261a0` | The plus, and nothing else |
| Near-black | `#141414` | The letters, the dot, the parentheses, and the border |

## Lettering

The letters are DINish Condensed Heavy, the font of the CSS logo. They are saved as shapes, so nobody needs the font to see
the logo. The name beside the logo is set in Schibsted Grotesk, weight 800.

## Sizes and positions

These are for a tile of 1000 by 1000 units. The SVG files are 64 units wide and scale the drawing by 0.064.

| Part | Measurements |
| --- | --- |
| Tile | Top left corner square, the other three rounded with a radius of 160 |
| Letters | 238 high, standing on a line 837 from the top |
| Dot | 52 square, on the same line as the letters |
| Parentheses | Lines 59 thick, centered 718 from the top |
| Plus | 260 wide and high, lines 92 thick, centered at 790 across and 250 down |
| Dark border | 31 thick, inside the tile's edge |

The HTML Additions and CSS Additions logos have the same tile, plus, letter height and line thickness, so the three look like
a set. The colors differ because white and gold don't show up on yellow. When one of these measurements changes here, the
other logos have to change too. Each repository keeps its own files.

## Do and don't

- Show the full logo at 32 pixels or larger. Below that, use the browser tab icon.
- Leave some empty space around it.
- Keep the plus blue and the tile yellow.
- Don't stretch it, or add shadows, gradients or outlines. The only border is the one in `logo-on-yellow.svg`.

## Where it is used

- The home page header: `index.html`
- The browser tab icon of the home page only: `index.html`. Other pages have none, on purpose.
- The top of the main `README.md`

## Where it comes from

It is adapted from the [CSS logo](https://github.com/CSS-Next/logo.css), which is
[CC0](https://creativecommons.org/publicdomain/zero/1.0/). This is the logo of JavaScript Additions, not an official logo for JavaScript.
