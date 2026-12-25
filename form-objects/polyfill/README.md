# Forms as objects polyfill

A working JavaScript implementation of [Forms as Objects](../spec/index.bs). It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [form-objects.js](form-objects.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser has both methods. |
| [demo.html](demo.html) | The [polyfill demo](demo.html): a form and its object side by side, and a draft that is saved and restored. To check a browser's own implementation, use the [native demo (no polyfill)](../demo/). |
| [test.html](test.html) | Self-checking tests for the main behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="form-objects.js"></script>
<script>
  const data = form.toObject();
  form.fillFrom({ name: "Grace" });
</script>
```

## Run the tests

Open `test.html` in a browser, or run it headless from the repository's root:

```sh
node tools/run-polyfill-tests.mjs form-objects
```

The [conformance tests](../tests/) also run with the polyfill, and all of them pass:

```sh
node tools/run-tests.mjs --polyfill form-objects
```

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 The methods | `methods` |
| 3.1 The `toObject()` method | `toObject`, `constructTheEntryList`, `expectedEntries`, `isNoFile`, `convertAFormValue` |
| 3.1 Path of a name | `pathOf`, `parseAJSONPath` |
| JSON Form Submission: set a JSON value | `setAJSONValue`, `List` |
| 4.1 The `fillFrom()` method | `fillFrom`, `kindOf`, `lookUpAPath` |
| 4.2 Filling the controls that share a name | `fillAGroup`, `toControlValue`, `canHold` |

## Where the polyfill differs from the spec

1. **JSON values** are worked out from the controls, because a `FormData` object has only strings and files. Each
   control's entries are found in the `FormData` by name and value. An entry that a `formdata` listener changed keeps
   its string. If a listener replaces an entry with an equal one, the polyfill can't tell, and gives it the control's type.
2. **Unchecked checkboxes** with no `value` aren't in the `FormData` that a `formdata` listener sees. With the spec, the
   listener sees an entry with an empty value for each.
3. **Custom elements** can make any entries, so the polyfill takes those up to the next control's as theirs. An
   unchecked checkbox right after a custom element can come later in the object than the spec says when a listener
   also adds entries.
4. **Large arrays**: more than a million gaps in a form's arrays throw a `RangeError`. The spec lets each browser choose
   its limit.
5. **Colors**: a string that `CSS.supports()` accepts is given to the color input. A browser whose color input doesn't
   take every CSS color turns the others black.

## Notes for browser engines

- **Reading.** Build the entry list as for a JSON form submission, with typed values on the entries, and convert the
  same tree to JavaScript objects instead of text.
- **Object keys.** Define properties, and don't set them, so that a control named `__proto__` can't change a prototype.
- **Filling.** Read all of the data first. Getters and proxies in it can run script, which can change the form or throw.
- **Setting values.** Use the paths that the IDL setters use, so sanitization, dirty flags, radio button groups, and
  validity follow. Don't use the paths for user edits, which fire events and set user validity.
