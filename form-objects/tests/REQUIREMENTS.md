# Forms as objects: requirements and tests

The testable requirements in the [Forms as Objects spec](https://arronei.github.io/JavaScript-Additions/form-objects/spec/),
with the subtests that check them. Rows marked derived follow from HTML or from the spec's examples.

Summary: 41 requirements, all covered by automated tests. The tests have 145 subtests in 4 files. None passes in a
browser without the feature. With the polyfill 143 pass, and two are expected failures
[that script can't avoid](../polyfill/#expected-failures-in-the-conformance-tests). The tests had 91 subtests before the independent review of
2026-12-25, [below](#independent-review).

Not tested:

- The limit on an array's size is the browser's own. The test uses an index that no JavaScript array can have.
- That a `formdata` listener sees an entry with an empty value for each unchecked checkbox is a requirement of
  [JSON Form Submission](https://arronei.github.io/HTML-Additions/json-enctype/spec/#patch-construct-the-entry-list).
- Which colors a color input takes, other than `#rrggbb`, depends on the browser. The subtest for them passes without
  checking where the browser takes no others.

In the table, "…" stands for <code>toObject():&#32;</code> or <code>fillFrom():&#32;</code>.

| ID | Section | Requirement | Test and subtest |
| --- | --- | --- | --- |
| FO-1 | [#api](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#api) | `toObject()` and `fillFrom()` are methods of `HTMLFormElement`. | idl.html: "toObject() is a Web IDL method of HTMLFormElement", "fillFrom() is a Web IDL method of HTMLFormElement", and the two "throws a TypeError when called on something that isn't a form" |
| FO-2 | [#api](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#api) | `fillFrom()` requires an object, and returns `undefined`. | idl.html: "fillFrom() throws a TypeError when its argument isn't an object", "fillFrom() returns undefined" |
| FO-3 | [#shadowing](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#shadowing) | Derived from HTML: a control with a method's name hides it, and the prototype's method still works. | idl.html: "the methods work from the prototype when controls hide them" |
| FO-4 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | The entries are those of a JSON form submission, with their JSON values. | to-object.html: "toObject(): number and range give numbers", "…an empty number input gives null", "…a checkbox with no value attribute gives a boolean", "…a checkbox with a value gives its value, or null", "…text controls give strings", "…select gives its selected options", "…a radio group gives the checked value", "…a radio button with no value attribute gives "on"", "…dirname gives an entry of its own", "…a telephone number is a string", "…a _charset_ field gives the encoding", "…dirname does nothing on a type that has no direction", "…a gap is an item that is null, and -0 is 0" |
| FO-5 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | Controls that aren't submitted are left out. | to-object.html: "toObject(): controls that aren't submitted are left out", "…disabled options give nothing", "…controls inside a datalist are left out" |
| FO-6 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | The entries are in tree order. | to-object.html: "toObject(): unchecked checkboxes keep their place", "…a file input keeps its place", "toObject() reads form-associated custom elements, and fillFrom() doesn't fill them" |
| FO-7 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | Controls are the form's by form owner, in or out of a document. | to-object.html: "toObject() includes controls that the form attribute associates", "toObject() works on a form that isn't in a document" |
| FO-8 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | Constructing the entry list fires `formdata`, and its entries are used. | to-object.html: "toObject() fires formdata, and a listener's entries are in the object as strings", "…a formdata listener can delete or set the entry of an unchecked checkbox", "toObject() reads the controls before formdata listeners change them" |
| FO-9 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | Throws an `InvalidStateError` while the entry list is being constructed. | to-object.html: "toObject() throws an InvalidStateError inside a formdata listener" |
| FO-10 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | A file is a `File`, and a file input with no file gives null. Another file that looks the same stays a `File`. | to-object.html: "toObject() gives File objects, and null when no file is chosen", "…an empty, unnamed file that a formdata listener adds stays a File" |
| FO-11 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | Names are paths, and a name that isn't a path is one key. | to-object.html: "toObject(): names are paths", "…a name that isn't a path is one key", "…a repeated name gives an array", "…a name that ends in [] always gives an array", "…a value and an object at one key", "…an array and a key at one key", "…null is a value", "…a file beside an object makes an array", "…a plain name appends after a gap", "…gaps are left out when an array becomes an object" |
| FO-12 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | Empty items of arrays are null. | to-object.html: "toObject(): gaps in an array are null", "…a gap is an item that is null, and -0 is 0" |
| FO-13 | [#convert-a-form-value-to-javascript](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#convert-a-form-value-to-javascript) | Objects and arrays are new and plain, and keys are own properties. | to-object.html: "toObject() returns a new plain object that isn't live", "toObject() makes own properties for names such as __proto__" |
| FO-14 | [#convert-a-form-value-to-javascript](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#convert-a-form-value-to-javascript) | An array that is too large throws a `RangeError`. | to-object.html: "toObject() throws a RangeError for an index that no array can have" |
| FO-15 | [#to-object](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#to-object) | Reading doesn't validate or change the form. | to-object.html: "toObject() doesn't validate, submit, or change the form" |
| FO-16 | [#fill-from](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-from) | Only controls whose path is in the data change. | fill-from.html: "fillFrom(): fields that are in the object", "…keys with no control are ignored", "…the introduction example" |
| FO-17 | [#fill-from](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-from) | All of the data is read before any control changes. | fill-from.html: "fillFrom() changes nothing when reading the data throws", "fillFrom() reads each property once", "fillFrom() reads arrays by index, up to the length they start with" |
| FO-18 | [#fill-from](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-from) | File inputs, buttons, and elements that aren't inputs, textareas, or selects aren't fillable. | fill-from.html: "fillFrom() never changes a file input", "fillFrom(): buttons and output are not filled"; to-object.html: "toObject() reads form-associated custom elements, and fillFrom() doesn't fill them" |
| FO-19 | [#fill-from](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-from) | Read-only controls, disabled controls, controls inside a `datalist`, and forms outside a document, are filled. | fill-from.html: "fillFrom(): disabled and read-only controls are filled", "fillFrom() works on a form that isn't in a document", "…controls inside a datalist are filled" |
| FO-20 | [#look-up-a-path](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#look-up-a-path) | Paths are followed through own properties and array indexes only. | fill-from.html: "fillFrom(): nested paths and indexes", "…an object with index keys", "…a key of an array that isn't an index is ignored", "…a path through a value that isn't an object is ignored", "…inherited properties are ignored", "…a name that isn't a path is one key", "…a dot isn't part of a path", "…an index keeps all its digits", "…an array can be the data, but has no names", "…a function can be the data" |
| FO-21 | [#look-up-a-path](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#look-up-a-path) | An object at the end of a path gives the value under its empty key. | fill-from.html: "fillFrom(): a value under the empty key", "…an empty key that is inherited is ignored" |
| FO-22 | [#look-up-a-path](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#look-up-a-path) | `undefined`, functions, symbols, and other objects are nothing. | fill-from.html: "fillFrom(): undefined is the same as a missing key", "…objects, functions, and symbols are ignored", "…objects in an array are ignored" |
| FO-23 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | Radio buttons: the one that matches is checked; no match changes nothing; null or `[]` unchecks. | fill-from.html: "fillFrom(): a radio group ignores a value that no button has", "…numbers match values as strings", "…a radio button with no value attribute matches "on"", "…null unchecks", "…null in an array matches no choice", "…radio buttons named r and r[] are two groups" |
| FO-24 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | Checkboxes with a value: those listed are checked and the others unchecked. | fill-from.html: "fillFrom(): the items of an array are checked, and the others unchecked", "…a single value checks one of a group", "…an empty array unchecks a group", "…each item checks one checkbox" |
| FO-25 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | A Boolean sets every checkbox with the name, unless one has it as its value. | fill-from.html: "fillFrom(): a boolean checks a checkbox that has a value", "…a boolean matches a value of "true" or "false" first", "…a boolean sets every checkbox with the name", "…a boolean goes to the checkbox, not to a hidden input before it" |
| FO-26 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | A select with `multiple` selects the listed options and no others. One without selects the first option that matches, is left alone when none does, and is set to the empty string by null if it has a choice. | fill-from.html: "fillFrom(): a select with multiple selects the items of the array", "…a select ignores a value that no option has", "…null clears a select", "…null selects nothing in a select with no empty option", "…a disabled option can be selected", "…null leaves a select alone when only a disabled option is selected" |
| FO-27 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | The other controls take the items that are left, in order, and are cleared when there are none. | fill-from.html: "fillFrom(): a repeated name takes the items in order", "…controls past the end of the array are cleared", "…a single value fills the first of a repeated name", "…an item that is undefined leaves its control alone", "…choices take their items before text does", "…null in an array clears its control, also as the last item", "…names with one path share a value" |
| FO-28 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | Hidden inputs, file inputs, and custom elements take items but don't change. | fill-from.html: "fillFrom(): hidden inputs are not filled", "…null doesn't clear a hidden input", "…a hidden input takes its item, so the next control gets its own", "…a hidden input before a checkbox of the same name", "…a file input takes its item, so the next control gets its own", "…a file input takes an item for each of its files"; to-object.html: "toObject() reads form-associated custom elements, and fillFrom() doesn't fill them" |
| FO-29 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | A checkbox with no value takes a Boolean or null. | fill-from.html: "fillFrom(): a checkbox with no value attribute takes only a boolean", "…null unchecks", "…strings and numbers aren't booleans" |
| FO-30 | [#control-string](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#control-string) | Strings, Numbers, Booleans, and BigInts become text. Null clears. | fill-from.html: "fillFrom(): strings, numbers, booleans, and BigInts become text", "…null clears text", "…null clears a range to its default", "…an empty string clears" |
| FO-31 | [#can-hold](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#can-hold) | A value that the control's type can't hold is skipped. | fill-from.html: "fillFrom(): a value that the type can't hold is skipped", "…a range keeps a number within its limits", "…a month, week, or local date and time that isn't valid is skipped", "…a string that isn't a valid floating-point number is skipped", "…black is a color, and null clears to it", "…keywords and functions that aren't colors are skipped", "fillFrom() takes the colors that the color input takes" |
| FO-32 | [#set-the-value-of-a-control](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#set-the-value-of-a-control) | Values are set as the IDL setters set them. | fill-from.html: "fillFrom() sets values as the IDL setters do", "fillFrom() doesn't change the defaults" |
| FO-33 | [#not-filled](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#not-filled) | No events fire, and user validity doesn't change. | fill-from.html: "fillFrom() fires no events", "fillFrom() updates validity, but not user validity" |
| FO-34 | [#example-draft](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#example-draft) | Derived: what is read can be filled back, also through JSON. | round-trip.html: "an object that fills a form is read back the same", "a draft goes through JSON", "toObject() gives what the user typed and chose" |
| FO-35 | [#fill-a-group](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-a-group) | Disabled controls are left alone when an enabled one has the same name, and filled otherwise. | fill-from.html: "fillFrom(): disabled controls are left alone when an enabled one has the same name", "…controls that share a name and are all disabled are filled", "…disabled and read-only controls are filled" |
| FO-36 | [#fill-from](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#fill-from) | What a control is after the data is read decides how it is filled. | fill-from.html: "fillFrom() goes by what each control is after the data is read" |
| FO-37 | [#api](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#api) | Derived from Web IDL: the methods work on a form from another window. | fill-from.html: "the methods work on a form from another window" |
| FO-38 | [#nothing-chosen](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#nothing-chosen) | A group with nothing chosen has the value `[]` or null, after the other values. | to-object.html: "toObject(): a group with nothing chosen gives [] or null", "…groups with nothing chosen come last", "…a nested name with nothing chosen", "…a group is one path, so one choice in it is enough"; round-trip.html: "a draft with nothing chosen unchecks and deselects" |
| FO-39 | [#nothing-chosen](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#nothing-chosen) | Disabled controls, controls with no name, and controls in a `datalist` aren't in a group. | to-object.html: "toObject(): disabled controls and controls in a datalist make no empty group", "…an enabled group with nothing chosen beside a disabled choice" |
| FO-40 | [#nothing-chosen](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#nothing-chosen) | A value that the name already has is kept, and what is chosen counts before `formdata` fires. | to-object.html: "toObject(): another control with the name gives the value", "…nothing chosen for the start of another name", "…what is chosen before formdata counts, and a listener's entry replaces an empty group" |
| FO-41 | [#api](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#api) | `fillFrom()` has `[CEReactions]`: custom element reactions run when it is done, before it returns. | fill-from.html: "fillFrom() runs custom element reactions when it is done" |

## Independent review

On 2026-12-25 a reviewer who didn't write the proposal, a separate AI agent that was given the files and not the
reasoning behind them, reviewed the spec, the polyfill, the tests, both demos, and the documentation.

It read each algorithm against HTML, Web IDL, ECMAScript, and JSON Form Submission, tried odd inputs in Chromium 159,
and made its own broken copies of the polyfill to see whether the tests notice.

What it found, and what changed:

- **Values could move to the wrong control.** File inputs and custom elements didn't take their share of the values for a
  name, and disabled controls took one that they hadn't given, so filling a form from its own object could lose data.
  File inputs and custom elements now take their share, and disabled controls are left alone when an enabled one has the same name.
- **Data with getters could stop a fill halfway**, by changing a control's type while the data was read. The type is now checked after that.
- **Smaller spec fixes.** A Boolean now reaches a checkbox that has a hidden input before it. Radio buttons named `r` and
  `r[]` are filled as two groups. Errors from nested arrays are passed on. Several notes, the table of values, and one link were wrong or incomplete.
- **Names that can be read but not filled back**, such as two controls named `a` beside `a[b]`, were added to an open issue. The spec now has a
  [note](https://arronei.github.io/JavaScript-Additions/form-objects/spec/#clashing-names) that they aren't supported.
- **The polyfill** failed on forms from another window, controls that a `formdata` listener changes, controls in a
  `datalist`, arrays with their own iterator, `-0`, and color keywords. Those are fixed. What it can't do is in
  [its notes](../polyfill/#where-the-polyfill-differs-from-the-spec).
- **Two subtests couldn't fail**, "a key of an array that isn't an index is ignored" and "gaps in an array are null". The first now starts from
  another value, and a new subtest tells null from a hole.
- **Three checks in the native demo passed with methods that do nothing.** Now all 14 fail.
- **The polyfill demo** has a main landmark and named forms, shows what the form holds after filling, and says when the draft form is cleared.

### Broken implementations

The reviewer made 78 broken copies. Five turned out to behave the same as the original. The tests caught 37 of the other 73 and
missed 36. With the subtests added since, all 73 are caught, each by at least one subtest. They were run again on the corrected polyfill, with the
changes adapted to it. These are the ones that were missed:

| Broken implementation | Caught by |
| --- | --- |
| Reads `length` from an array | "a key of an array that isn't an index is ignored" |
| Uses an inherited empty key | "an empty key that is inherited is ignored" |
| null as the last item doesn't clear | "null in an array clears its control, also as the last item" |
| Months, weeks, and local dates and times aren't checked | "a month, week, or local date and time that isn't valid is skipped" |
| Numbers are checked with `Number()` | "a string that isn't a valid floating-point number is skipped" |
| Only `#rrggbb` colors are taken | "fillFrom() takes the colors that the color input takes" |
| Black is taken as invalid, or null leaves a color alone (2) | "black is a color, and null clears to it" |
| null selects the first option | "null selects nothing in a select with no empty option" |
| Controls are grouped by name, not path | "names with one path share a value" |
| Path keys are joined with a dot | "a dot isn't part of a path" |
| An index is held as a double | "an index keeps all its digits" |
| Gaps are holes | "a gap is an item that is null, and -0 is 0" |
| Any empty file, or any file with no name, is null (2) | "toObject() gives File objects, and null when no file is chosen" |
| A file goes under an object's empty key | "a file beside an object makes an array" |
| A null is taken as missing | "null is a value" |
| Also sets the `value` or `checked` attribute (2) | "fillFrom() doesn't change the defaults" |
| Disabled options are read | "disabled options give nothing" |
| "true", or 1 and 0, set a checkbox with no value (2) | "strings and numbers aren't booleans" |
| One item checks every checkbox with that value | "each item checks one checkbox" |
| A function isn't accepted as data | "a function can be the data" |
| A plain name fills a gap | "a plain name appends after a gap" |
| The data is read twice | "fillFrom() reads each property once" |
| Objects become text, anywhere or in arrays (2) | "objects in an array are ignored" |
| `_charset_` is empty | "a _charset_ field gives the encoding" |
| Disabled options aren't filled | "a disabled option can be selected" |
| A radio button that a getter removes is skipped | "fillFrom() goes by what each control is after the data is read" |
| Controls in a `datalist` aren't filled | "controls inside a datalist are filled" |
| A Boolean sets only the first checkbox | "a boolean sets every checkbox with the name" |
| An array isn't accepted as data | "an array can be the data, but has no names" |
| A telephone number becomes a number | "a telephone number is a string" |
| Gaps are kept when an array becomes an object | "gaps are left out when an array becomes an object" |

Fourteen more were made for the rules that the review changed, such as disabled controls that take items, a custom
element that takes none, and controls read after the `formdata` listeners. Each is caught.

Not covered by the review: browsers other than Chromium, a screen reader, and the links in the spec's "Earlier work" section.

The review came before two later changes to the design: groups with nothing chosen are now in the object, and
`fillFrom()` has `[CEReactions]`. For the
first, the polyfill was broken in 14 more ways, and the tests catch each one. They weren't reviewed independently.
