// Shared by the tests of the Forms as Objects spec.
'use strict';

// The form in the spec's introduction.
const INTRO = `<input name="name" value="Ada">
  <input type="number" name="age" value="36">
  <input type="checkbox" name="news" checked>
  <input name="address[city]" value="Paris">
  <input type="checkbox" name="tags[]" value="css" checked>
  <input type="checkbox" name="tags[]" value="js">`;

// A form with the markup `html`, in the document until the test ends.
function fixture(t, html) {
  const form = document.createElement('form');
  form.innerHTML = html;
  document.body.append(form);
  t.add_cleanup(() => form.remove());
  return form;
}

function setFiles(input, ...files) {
  const transfer = new DataTransfer();
  for (const file of files) transfer.items.add(file);
  input.files = transfer.files;
}

// The state of every control, in tree order: checked for checkboxes and radio buttons, the selected values for a
// select with multiple, and the value for the rest.
function state(form) {
  return [...form.elements].map((control) => {
    if (control.type === 'checkbox' || control.type === 'radio') return control.checked;
    if (control.type === 'select-multiple') return [...control.selectedOptions].map((option) => option.value);
    return control.value;
  });
}

// Collects the types of the events that reach `target`.
function record(target, types) {
  const events = [];
  for (const type of types) target.addEventListener(type, () => events.push(type), true);
  return events;
}
