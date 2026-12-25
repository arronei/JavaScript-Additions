/**
 * Polyfill for `form.toObject()` and `form.fillFrom()`, as defined in ../spec/index.bs ("Forms as Objects").
 *
 * Load it once, before the scripts that use it:  <script src="form-objects.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side. README.md lists the
 * differences from the spec.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/JavaScript-Additions#license-and-credit
 */
(() => {
  'use strict';
  const proto = HTMLFormElement.prototype;
  if (typeof proto.toObject === 'function' && typeof proto.fillFrom === 'function') return; // Native support.

  // A control named "elements" hides form.elements, so read it with the prototype's getter. The getter also throws a
  // TypeError when it is called on something that isn't a form, as a Web IDL method does.
  const elementsGetter = Object.getOwnPropertyDescriptor(proto, 'elements').get;
  const elementsOf = (form) => [...elementsGetter.call(form)];

  // Controls and files can come from another window, whose interfaces aren't this one's, so check names, not instanceof.
  // form.elements holds only HTML elements, and a custom element is the only kind whose name has a hyphen.
  const nameOf = (control) => control.getAttribute('name') ?? '';
  const isCustom = (control) => control.localName.includes('-');
  const isFile = (value) => Object.prototype.toString.call(value) === '[object File]';

  // Parse a JSON path, from JSON Form Submission. Returns a list of {key, isIndex}, or null for failure. An index's
  // key has no leading zeros, so a[7] and a[007] are one path. A trailing [] sets append on the last step.
  function parseAJSONPath(name) {
    const first = /^[^[]+/.exec(name)?.[0];
    if (!first) return null;
    const steps = [{ key: first, isIndex: false, append: false }];
    let rest = name.slice(first.length);
    while (rest) {
      if (rest === '[]') {
        steps.at(-1).append = true;
        return steps;
      }
      const match = /^\[([^\]]+)\]/.exec(rest);
      if (!match) return null;
      const isIndex = /^[0-9]+$/.test(match[1]);
      steps.push({ key: isIndex ? String(BigInt(match[1])) : match[1], isIndex, append: false });
      rest = rest.slice(match[0].length);
    }
    return steps;
  }
  // One string for each path, whether or not the name ends in [].
  const idOf = (path) => JSON.stringify(path.map(({ key }) => key));
  const pathOf = (name) => parseAJSONPath(name) ?? [{ key: name, isIndex: false, append: false }];

  // Reading a form.

  const isCheckboxWithoutValue = (control) => control.type === 'checkbox' && !control.hasAttribute('value');

  const HAS_DIRNAME = new Set(['hidden', 'text', 'search', 'tel', 'url', 'email', 'password']);

  // The file that a file input with no file chosen submits.
  const isNoFile = (file) => file.name === '' && file.size === 0 && file.type === 'application/octet-stream';

  // The entries a control makes, in order, as { name, value, json }, where json is the entry's JSON value. An unchecked
  // checkbox with no value attribute makes no entry in a FormData, so it is { unchecked: true }. What a custom element
  // makes can't be known, so it is { unknown: true }.
  function expectedEntries(control) {
    const { localName, type, value } = control;
    const name = nameOf(control);
    if (control.matches(':disabled')) return [];
    if (isCustom(control)) return [{ unknown: true }];
    if (!name) return [];
    const entry = (json = value) => ({ name, value, json });
    const direction = control.dirName && (localName === 'textarea' || HAS_DIRNAME.has(type)) ? [{ name: control.dirName, value: control.matches(':dir(rtl)') ? 'rtl' : 'ltr' }] : [];
    if (localName === 'select') {
      return [...control.selectedOptions].filter((option) => !option.matches(':disabled')).map((option) => ({ name, value: option.value }));
    }
    if (localName === 'textarea') return [entry(), ...direction];
    if (localName !== 'input') return [];
    switch (type) {
      case 'checkbox':
        if (control.checked) return [entry(isCheckboxWithoutValue(control) ? true : value)];
        return isCheckboxWithoutValue(control) ? [{ name, unchecked: true }] : [];
      case 'radio': return control.checked ? [entry()] : [];
      case 'number': case 'range': return [entry(value === '' ? null : parseFloat(value) + 0)]; // Adding 0 turns -0 into 0.
      case 'file': return control.files.length ? Array(control.files.length).fill({ name, file: true }) : [{ name, file: true, json: null }];
      case 'submit': case 'image': case 'reset': case 'button': return [];
      case 'hidden': if (name.toLowerCase() === '_charset_') return [{ name, value: 'UTF-8' }]; // Falls through.
      default: return [entry(), ...direction];
    }
  }

  // HTML leaves out controls inside a <datalist>, but Chrome submits them. Where the browser does, their entries are
  // looked for, to be dropped.
  const SUBMITS_DATALIST = new FormData(Object.assign(document.createElement('form'),
    { innerHTML: '<datalist><input name="a"></datalist>' })).has('a');
  function expectedEntriesInForm(control) {
    const entries = expectedEntries(control);
    if (!control.closest('datalist')) return entries;
    return SUBMITS_DATALIST ? entries.filter((item) => !item.unchecked).map((item) => ({ ...item, drop: true })) : [];
  }

  // Construct the entry list with JSON values. FormData gives the entries, after the page's formdata listeners have
  // run; each control's own entries are then found in it, in order, to give them their JSON values. An entry that
  // no control explains, such as one a listener added or changed, keeps its value.
  function constructTheEntryList(form) {
    const expected = elementsOf(form).flatMap(expectedEntriesInForm); // First, since a listener can change the controls.
    const entries = [...new FormData(form)]; // Throws an InvalidStateError inside a formdata listener.
    const result = [];
    let position = 0;
    const find = ({ name, value, file, json }) => {
      for (let i = position; i < entries.length; i++) {
        if (entries[i][0] === name && (file ? isFile(entries[i][1]) && (json !== null || isNoFile(entries[i][1])) : entries[i][1] === value)) return i;
      }
      return -1;
    };
    const passTo = (end) => {
      result.push(...entries.slice(position, end));
      position = end;
    };
    for (const [i, item] of expected.entries()) {
      if (item.unchecked) {
        result.push([item.name, false]);
      } else if (item.unknown) {
        // A custom element's entries are the ones up to the next entry that another control explains.
        const next = expected.slice(i + 1).filter((later) => !later.unchecked && !later.unknown).map(find).find((index) => index !== -1);
        passTo(next ?? entries.length);
      } else {
        const index = find(item);
        if (index === -1) continue;
        passTo(index);
        if (!item.drop) result.push([item.name, item.json === undefined ? entries[index][1] : item.json, isFile(entries[index][1])]);
        position++;
      }
    }
    passTo(entries.length);
    return result;
  }

  // A list that can have gaps. Only the items that were set take room.
  class List {
    items = new Map(); // index (BigInt) -> value
    size = 0n; // One more than the largest index.
    constructor(...values) { for (const value of values) this.append(value); }
    get(key) { return this.items.get(BigInt(key)); }
    set(key, value) {
      const index = BigInt(key);
      this.items.set(index, value);
      if (index >= this.size) this.size = index + 1n;
    }
    append(value) { this.set(this.size, value); }
    toMap() {
      return new Map([...this.items].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([index, item]) => [String(index), item]));
    }
  }

  // Set a JSON value, from JSON Form Submission.
  function setAJSONValue(result, path, value, valueIsFile) {
    let container = result;
    for (let i = 0; i < path.length - 1; i++) {
      const nextIsIndex = path[i + 1].isIndex;
      let child = container.get(path[i].key);
      if (child === undefined) child = nextIsIndex ? new List() : new Map();
      else if (child instanceof List && !nextIsIndex) child = child.toMap();
      else if (!(child instanceof List) && !(child instanceof Map)) child = new Map([['', child]]);
      container.set(path[i].key, child);
      container = child;
    }
    let { key, append } = path.at(-1);
    let existing = container.get(key);
    if (existing instanceof Map && !valueIsFile) {
      [container, key, append] = [existing, '', false];
      existing = container.get(key);
    }
    if (existing === undefined) container.set(key, append ? new List(value) : value);
    else if (existing instanceof List) existing.append(value);
    else container.set(key, new List(existing, value));
  }

  // Groups with nothing chosen.

  const isChoice = (control) => control.localName === 'select' || (control.localName === 'input' &&
    (control.type === 'radio' || (control.type === 'checkbox' && control.hasAttribute('value'))));
  const hasAChoice = (control) => (control.localName === 'select'
    ? [...control.selectedOptions].some((option) => !option.matches(':disabled')) : control.checked);

  // The unchosen values of a form, as [path, value] pairs.
  function unchosenValues(form) {
    const groups = new Map(); // path, as a string -> { path, controls, givesArray }
    for (const control of elementsOf(form)) {
      const name = nameOf(control);
      if (!name || !isChoice(control) || control.matches(':disabled') || control.closest('datalist')) continue;
      const path = pathOf(name);
      const id = idOf(path);
      if (!groups.has(id)) groups.set(id, { path, controls: [], givesArray: false });
      const group = groups.get(id);
      group.controls.push(control);
      group.givesArray ||= path.at(-1).append || (control.localName === 'select' && control.multiple);
    }
    return [...groups.values()].filter(({ controls }) => !controls.some(hasAChoice))
      .map(({ path, givesArray }) => [path.map((step) => ({ ...step, append: false })), givesArray ? new List() : null]);
  }

  function hasAValueAt(result, path) {
    let item = result;
    for (const { key, isIndex } of path) {
      if (!(item instanceof Map) && !(item instanceof List && isIndex)) return false;
      item = item.get(key);
      if (item === undefined) return false;
    }
    return !(item instanceof Map) || item.has('');
  }

  // Convert a form value to JavaScript. The spec lets an implementation refuse an array that is too large for it;
  // this one refuses to fill in more than a million gaps.
  const MOST_GAPS = 1_000_000n;
  function convertAFormValue(value, budget) {
    if (value instanceof Map) {
      const object = {};
      for (const [key, item] of value) {
        // Not an assignment, which would run the setter of a key such as "__proto__".
        Object.defineProperty(object, key, { __proto__: null, value: convertAFormValue(item, budget), writable: true, enumerable: true, configurable: true });
      }
      return object;
    }
    if (value instanceof List) {
      budget.gaps -= value.size - BigInt(value.items.size);
      if (budget.gaps < 0n) throw new RangeError('The form has an array index that is too large.');
      const array = new Array(Number(value.size)).fill(null);
      for (const [index, item] of value.items) array[Number(index)] = convertAFormValue(item, budget);
      return array;
    }
    return value;
  }

  // Filling a form.

  const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const isObject = (value) => (typeof value === 'object' && value !== null) || typeof value === 'function';

  // Look up a path. Returns undefined when the data has no value there.
  function lookUpAPath(data, path) {
    let value = data;
    for (const { key, isIndex } of path) {
      if (!isObject(value) || (Array.isArray(value) && !isIndex) || !hasOwn(value, key)) return undefined;
      value = value[key];
    }
    // A name that is also the start of another name, such as "a" and "a[b]", has its value under the empty key.
    if (isObject(value) && !Array.isArray(value)) value = hasOwn(value, '') ? value[''] : undefined;
    if (Array.isArray(value)) {
      const items = []; // Not Array.from(), which would run the array's iterator.
      for (let i = 0, { length } = value; i < length; i++) items.push(value[i]);
      return items;
    }
    return toControlValue(value) !== undefined ? value : undefined;
  }

  // Convert to a control value: a string, null to clear the control, or undefined to leave it alone.
  function toControlValue(value) {
    if (value === null) return null;
    return ['string', 'number', 'boolean', 'bigint'].includes(typeof value) ? String(value) : undefined;
  }

  const FORMATTED = new Set(['date', 'month', 'week', 'time', 'datetime-local', 'number', 'range', 'color']);
  const FLOAT = /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][-+]?\d+)?$/;
  // CSS.supports() also accepts keywords and functions that aren't colors themselves.
  const isCSSColor = (string) => CSS.supports('color', string) &&
    !/^\s*(?:inherit|initial|unset|revert|revert-layer|revert-rule)\s*$|\b(?:var|env|attr|if|inherit)\(|(?:^|[^\w-])--/i.test(string);
  function canHold(control, string) {
    if (string === '' || !FORMATTED.has(control.type)) return true;
    if (control.type === 'range') return FLOAT.test(string) && Number.isFinite(Number(string));
    const probe = document.createElement('input');
    probe.type = control.type;
    probe.value = string;
    if (control.type === 'color') return probe.value !== '#000000' || isCSSColor(string);
    return probe.value !== '';
  }

  // What a control does when its group is filled, or null when it isn't fillable. "holder" takes items without changing.
  const kindOf = (control) => {
    if (isCustom(control)) return 'holder';
    if (control.localName === 'select') return control.multiple ? 'select-multiple' : 'select-one';
    if (control.localName === 'textarea') return 'text';
    if (control.localName !== 'input') return null; // Buttons, fieldsets, outputs, and objects.
    switch (control.type) {
      case 'submit': case 'image': case 'reset': case 'button': return null;
      case 'checkbox': return isCheckboxWithoutValue(control) ? 'boolean' : 'checkbox';
      case 'radio': return 'radio';
      case 'hidden': case 'file': return 'holder';
      default: return 'text';
    }
  };

  // Fill the controls of one path. |value| is a primitive, or an array that has already been copied.
  function fillAGroup(controls, value) {
    // Reading the data can have run script, so what each control is now is what counts.
    let group = controls.map((control) => ({ control, kind: kindOf(control) })).filter(({ kind }) => kind);
    const enabled = group.filter(({ control }) => !control.matches(':disabled'));
    if (enabled.length) group = enabled;

    const items = Array.isArray(value) ? [...value] : value === null ? [] : [value];
    const clear = items.length === 0;
    const take = (string) => {
      const index = items.findIndex((item) => item !== null && toControlValue(item) === string);
      if (index !== -1) items.splice(index, 1);
      return index !== -1;
    };

    // First the controls that offer choices, which take the items that match them.
    const ofKind = (wanted) => group.filter(({ kind }) => kind === wanted).map(({ control }) => control);
    const radioGroups = new Map(); // name -> radio buttons: "a" and "a[]" are one path, but two radio button groups
    for (const radio of ofKind('radio')) {
      if (!radioGroups.has(radio.name)) radioGroups.set(radio.name, []);
      radioGroups.get(radio.name).push(radio);
    }
    for (const radios of radioGroups.values()) {
      const chosen = radios.find((radio) => take(radio.value));
      if (chosen) chosen.checked = true;
      else if (clear) for (const radio of radios) radio.checked = false;
    }

    const boxes = ofKind('checkbox');
    const booleans = ofKind('boolean');
    const setsAll = typeof value === 'boolean' && boxes.length + booleans.length > 0 &&
      !boxes.some((box) => box.value === String(value));
    if (setsAll) {
      for (const box of [...boxes, ...booleans]) box.checked = value;
      items.length = 0;
    } else {
      for (const box of boxes) box.checked = take(box.value);
    }

    for (const { control, kind } of group) {
      if (kind === 'select-multiple') {
        for (const option of control.options) option.selected = take(option.value);
      } else if (kind === 'select-one') {
        if (items.length === 0) {
          if (hasAChoice(control)) control.value = '';
        } else {
          const option = [...control.options].find(({ value: string }) => take(string));
          if (option) option.selected = true;
        }
      }
    }

    // Then the others, which take the items that are left, in order.
    for (const { control, kind } of group) {
      if (kind === 'holder') {
        items.splice(0, control.type === 'file' ? Math.max(1, control.files.length) : 1);
        continue;
      }
      if (kind !== 'text' && (kind !== 'boolean' || setsAll)) continue;
      const item = items.length ? items.shift() : null;
      if (kind === 'boolean') {
        if (item === null) control.checked = false;
        else if (typeof item === 'boolean') control.checked = item;
      } else if (kind === 'text') {
        const string = toControlValue(item);
        if (string === null) control.value = '';
        else if (string !== undefined && canHold(control, string)) control.value = string;
      }
    }
  }

  // The methods, written as methods so that they aren't constructors, and enumerable, as Web IDL's are.
  const methods = {
    toObject() {
      const unchosen = unchosenValues(this); // First, since a formdata listener can change the controls.
      const result = new Map();
      for (const [name, value, valueIsFile = isFile(value)] of constructTheEntryList(this)) {
        setAJSONValue(result, pathOf(name), value, valueIsFile);
      }
      for (const [path, value] of unchosen) {
        if (!hasAValueAt(result, path)) setAJSONValue(result, path, value, false);
      }
      return convertAFormValue(result, { gaps: MOST_GAPS });
    },

    fillFrom(data) {
      const controls = elementsOf(this);
      if (arguments.length === 0) throw new TypeError("Failed to execute 'fillFrom' on 'HTMLFormElement': 1 argument required, but only 0 present.");
      if (!isObject(data)) throw new TypeError("Failed to execute 'fillFrom' on 'HTMLFormElement': parameter 1 is not of type 'object'.");
      const groups = new Map(); // path, as a string -> { path, members }
      for (const control of controls) {
        const name = nameOf(control);
        if (!name) continue;
        const path = pathOf(name);
        const id = idOf(path);
        if (!groups.has(id)) groups.set(id, { path, members: [] });
        groups.get(id).members.push(control);
      }
      // Read everything before changing anything, so data that throws leaves the form as it was.
      const work = [];
      for (const { path, members } of groups.values()) {
        const value = lookUpAPath(data, path);
        if (value !== undefined) work.push([members, value]);
      }
      for (const [members, value] of work) fillAGroup(members, value);
    },
  };
  for (const name of ['toObject', 'fillFrom']) {
    Object.defineProperty(proto, name, { __proto__: null, value: methods[name], writable: true, enumerable: true, configurable: true });
  }
})();
