# Forms as objects

**Stage 0: Proposal.** [What the stages mean](../process/)

`form.toObject()` reads a form into a plain object, and `form.fillFrom()` fills the form from one:

```html
<form id="profile">
  <input name="name" value="Ada">
  <input type="number" name="age" value="36">
  <input type="checkbox" name="news" checked>
  <input name="address[city]" value="Paris">
  <input type="checkbox" name="tags[]" value="css" checked>
  <input type="checkbox" name="tags[]" value="js">
</form>
```

```js
profile.toObject();
// { name: "Ada", age: 36, news: true, address: { city: "Paris" }, tags: ["css"] }

profile.fillFrom({ name: "Grace", news: false, tags: ["css", "js"] });
```

- The names and types are those of [JSON form submission](https://arronei.github.io/HTML-Additions/json-enctype/):
  `a[b]` is a key, `a[0]` an index, and `a[]` always an array. Number inputs give numbers, and a checkbox with no
  `value` gives `true` or `false`.
- `fillFrom()` changes only the fields that are in the object. The value for a name is the whole of what its controls
  hold, so checkboxes that an array doesn't list are unchecked.
- `null` clears a field. A value that the field can't hold, such as `"abc"` for a number, is skipped.
- Filling fires no `input` or `change` events, as setting `value` from script doesn't.
- A chosen file is a `File` object, and `null` when none is chosen. File inputs are never filled.
- Disabled fields are filled, so a form can be disabled while its data loads, unless an enabled one has the same name.
- Hidden inputs are read but not filled, so an old draft can't bring back an expired security token.
- Passwords are read, as in `FormData`. Leave them out of a draft that you store.
- A control named `toObject` or `fillFrom` hides the method, as one named `submit` hides `form.submit()`.
- A group with nothing chosen is in the object too, so a restored draft can uncheck a box: `[]` for checkboxes whose name
  ends in `[]` and for `<select multiple>`, and `null` for the rest. JSON form submission leaves these out.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks the browser's own implementation, with a pass or fail for each behavior. |
| [polyfill/](polyfill/) | A working JavaScript implementation, the [polyfill demo](polyfill/demo.html), tests, and notes for browser engines. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. See [Tests](../tests/). |

| Demo | What it's for |
| --- | --- |
| [Native demo (no polyfill)](demo/) | Check whether a browser build implements the spec. It loads no polyfill. In stock Chromium a red banner says the feature isn't supported, 14 checks read NOT SUPPORTED, and the one check of behavior the feature mustn't change reads UNCHANGED. |
| [Polyfill demo](polyfill/demo.html) | Read, fill, and save a draft of a form in any browser, on the polyfill. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Forms as objects](https://github.com/arronei/JavaScript-Additions/tree/main/form-objects) by Arron Eicholz
