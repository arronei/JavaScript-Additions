// A polyfill for Expiring Web Storage: setItem(key, value, { maxAge, expires }) on localStorage and sessionStorage.
// The spec is in ../spec/. It exists to show that the spec's behavior can be built and is useful, and isn't meant as a
// production library. It does nothing when the browser supports the options itself.
//
// Each limit is kept in the same storage as its item, in a companion item whose key is PREFIX plus the item's key. The
// page doesn't see the companions: window.localStorage and window.sessionStorage return proxies that hide them.
(() => {
  'use strict';
  const PREFIX = 'expiring-storage:';
  // A companion holds this just before an expired item is removed. Other documents see it in a storage event, and
  // know that the next event for the item is an expiry, which the page mustn't hear about. If the page ends before
  // the item is removed, the item still counts as expired.
  const EXPIRED = 'expired';

  const proto = Storage.prototype;
  const native = {
    getItem: proto.getItem,
    setItem: proto.setItem,
    removeItem: proto.removeItem,
    clear: proto.clear,
    key: proto.key,
    length: Object.getOwnPropertyDescriptor(proto, 'length').get,
  };
  const call = (name, storage, ...args) => native[name].apply(storage, args);

  // Feature detection, as in the spec's #example-detection. Storage can be blocked, and then there is nothing to do.
  let supported = false;
  try {
    const key = `${PREFIX}test`;
    sessionStorage.setItem(key, '', { get maxAge() { supported = true; return 0; } });
    sessionStorage.removeItem(key);
  } catch {}
  if (supported) return;

  const proxies = new WeakMap(); // The browser's Storage object → its proxy.
  const natives = new WeakMap(); // The proxy → the browser's Storage object.
  // Anything else, such as a Storage object of a frame or a value that isn't one, is passed on as it is, so the
  // browser's own method throws the error for a wrong `this`.
  const unwrap = (object) => natives.get(object) ?? object;

  // #limits

  // The moment the item expires, or null if it has no limit. A companion that isn't a number wasn't written here.
  function expiryTime(storage, key) {
    const time = call('getItem', storage, PREFIX + key);
    if (time === EXPIRED) return 0;
    return time === null || time === '' || Number.isNaN(Number(time)) ? null : Number(time);
  }

  // Every key in the storage, with the companions' keys apart.
  function allKeys(storage) {
    const items = [];
    const companions = [];
    for (let i = 0, length = call('length', storage); i < length; i++) {
      const key = call('key', storage, i);
      if (key !== null) (key.startsWith(PREFIX) ? companions : items).push(key);
    }
    return { items, companions };
  }

  // #removing-expired-items, for one item.
  function removeIfExpired(storage, key) {
    const time = expiryTime(storage, key);
    if (time === null || time > Date.now()) return;
    call('setItem', storage, PREFIX + key, EXPIRED);
    call('removeItem', storage, key);
    call('removeItem', storage, PREFIX + key);
  }

  // #removing-expired-items. Returns the keys of the items that are left.
  function removeExpiredItems(storage) {
    for (const companion of allKeys(storage).companions) removeIfExpired(storage, companion.slice(PREFIX.length));
    return allKeys(storage).items;
  }

  // #idl: what Web IDL does to convert the options.

  function toOptions(value) {
    if (value === undefined || value === null) return { maxAge: null, expires: null };
    if (typeof value !== 'object' && typeof value !== 'function') {
      throw new TypeError("Failed to execute 'setItem' on 'Storage': The provided value is not of type 'StorageItemOptions'.");
    }
    const number = (name) => {
      const member = value[name];
      if (member === undefined || member === null) return null;
      const converted = +member;
      if (!Number.isFinite(converted)) {
        throw new TypeError(`Failed to execute 'setItem' on 'Storage': '${name}' is not a finite number.`);
      }
      return converted;
    };
    // Web IDL reads a dictionary's members in alphabetical order.
    const expires = number('expires');
    let maxAge = number('maxAge');
    if (maxAge !== null) {
      maxAge = Math.trunc(maxAge);
      if (!Number.isSafeInteger(maxAge)) {
        throw new TypeError("Failed to execute 'setItem' on 'Storage': 'maxAge' is outside the range of a long long.");
      }
    }
    return { maxAge, expires };
  }

  // #setting

  function storeItem(storage, key, value, time) {
    removeIfExpired(storage, key);
    if (time !== null && time <= Date.now()) {
      removeItem(storage, key);
      return;
    }
    // The limit goes first, so that the item is never there without it. It is put back if the item doesn't fit.
    const companion = PREFIX + key;
    const before = call('getItem', storage, companion);
    try {
      if (time === null) call('removeItem', storage, companion);
      else call('setItem', storage, companion, String(time));
      call('setItem', storage, key, value);
    } catch (error) {
      if (before === null) call('removeItem', storage, companion);
      else call('setItem', storage, companion, before);
      throw error;
    }
  }

  function removeItem(storage, key) {
    removeIfExpired(storage, key);
    call('removeItem', storage, key);
    call('removeItem', storage, PREFIX + key);
  }

  // The members of Storage. Each keeps its name, length, and enumerability. Called with too few arguments, or on
  // something that isn't a Storage object, the browser's own method runs, and throws.

  const isStorage = (object) => {
    try { call('length', object); return true; } catch { return false; }
  };
  const methods = {
    setItem(key, value) {
      const storage = unwrap(this);
      if (arguments.length < 2 || !isStorage(storage)) return call('setItem', storage, ...arguments);
      key = `${key}`;
      value = `${value}`;
      const { maxAge, expires } = toOptions(arguments[2]);
      if (maxAge !== null && expires !== null) {
        throw new TypeError("Failed to execute 'setItem' on 'Storage': maxAge and expires can't both be given.");
      }
      storeItem(storage, key, value, maxAge === null ? expires : Date.now() + maxAge * 1000);
    },
    getItem(key) {
      const storage = unwrap(this);
      if (!arguments.length || !isStorage(storage)) return call('getItem', storage, ...arguments);
      key = `${key}`;
      removeIfExpired(storage, key);
      return call('getItem', storage, key);
    },
    removeItem(key) {
      const storage = unwrap(this);
      if (!arguments.length || !isStorage(storage)) return call('removeItem', storage, ...arguments);
      removeItem(storage, `${key}`);
    },
    clear() {
      const storage = unwrap(this);
      if (!isStorage(storage)) return call('clear', storage);
      // With no items left, the browser's clear() would still fire an event if there were companions.
      if (removeExpiredItems(storage).length) call('clear', storage);
    },
    key(index) {
      const storage = unwrap(this);
      if (!arguments.length || !isStorage(storage)) return call('key', storage, ...arguments);
      return removeExpiredItems(storage)[index >>> 0] ?? null;
    },
  };
  for (const [name, value] of Object.entries(methods)) {
    Object.defineProperty(proto, name, { value, writable: true, enumerable: true, configurable: true });
  }
  Object.defineProperty(proto, 'length', {
    get: Object.getOwnPropertyDescriptor({
      get length() {
        const storage = unwrap(this);
        return isStorage(storage) ? removeExpiredItems(storage).length : call('length', storage);
      },
    }, 'length').get,
    enumerable: true,
    configurable: true,
  });

  // The named properties, such as localStorage.draft. As for any Storage object, a member of the interface or of
  // Object.prototype wins over an item with the same name when it's read, but setting it always stores an item.

  const isItemName = (name) => typeof name === 'string' && !(name in proto);
  const handler = {
    get(storage, name, receiver) {
      if (!isItemName(name)) return Reflect.get(storage, name, typeof name === 'string' ? receiver : storage);
      return methods.getItem.call(storage, name) ?? undefined;
    },
    has(storage, name) {
      return isItemName(name) ? methods.getItem.call(storage, name) !== null : Reflect.has(storage, name);
    },
    set(storage, name, value, receiver) {
      if (typeof name !== 'string') return Reflect.set(storage, name, value);
      if (unwrap(receiver) !== storage) return Reflect.set(proto, name, value, receiver);
      storeItem(storage, name, `${value}`, null);
      return true;
    },
    deleteProperty(storage, name) {
      if (!isItemName(name)) return Reflect.deleteProperty(storage, name);
      removeItem(storage, name);
      return true;
    },
    defineProperty(storage, name, descriptor) {
      if (typeof name !== 'string') return Reflect.defineProperty(storage, name, descriptor);
      if (!('value' in descriptor)) return false;
      storeItem(storage, name, `${descriptor.value}`, null);
      return true;
    },
    ownKeys(storage) {
      return [...removeExpiredItems(storage).filter(isItemName), ...Object.getOwnPropertySymbols(storage)];
    },
    getOwnPropertyDescriptor(storage, name) {
      if (typeof name !== 'string') return Reflect.getOwnPropertyDescriptor(storage, name);
      const value = isItemName(name) ? methods.getItem.call(storage, name) : null;
      return value === null ? undefined : { value, writable: true, enumerable: true, configurable: true };
    },
  };

  function wrap(storage) {
    if (storage === null) return null;
    if (!proxies.has(storage)) {
      const proxy = new Proxy(storage, handler);
      proxies.set(storage, proxy);
      natives.set(proxy, storage);
    }
    return proxies.get(storage);
  }

  for (const name of ['localStorage', 'sessionStorage']) {
    const descriptor = Object.getOwnPropertyDescriptor(window, name) ?? Object.getOwnPropertyDescriptor(Window.prototype, name);
    Object.defineProperty(window, name, {
      ...descriptor,
      get() { return wrap(descriptor.get.call(window)); },
    });
  }

  // The storage event: storageArea is the object the page knows, and the companions' events, and those of items that
  // expired, are stopped before the page's listeners hear them. This listener is first, if the polyfill loads first.

  const storageArea = Object.getOwnPropertyDescriptor(StorageEvent.prototype, 'storageArea');
  Object.defineProperty(StorageEvent.prototype, 'storageArea', {
    ...storageArea,
    get() { return wrap(storageArea.get.call(this)); },
  });

  // Pages can make storage events too, and give them the object they know.
  const { initStorageEvent } = StorageEvent.prototype;
  StorageEvent.prototype.initStorageEvent = function (...args) {
    if (args.length > 7) args[7] = unwrap(args[7]);
    return initStorageEvent.apply(this, args);
  };
  window.StorageEvent = new Proxy(StorageEvent, {
    construct(target, [type, init, ...rest], newTarget) {
      if (natives.has(init?.storageArea)) init = Object.create(init, { storageArea: { value: unwrap(init.storageArea) } });
      return Reflect.construct(target, type === undefined && init === undefined ? [] : [type, init, ...rest], newTarget);
    },
  });
  Object.defineProperty(StorageEvent.prototype, 'constructor', { value: StorageEvent, writable: true, configurable: true });

  const expiring = new Map([['localStorage', new Set()], ['sessionStorage', new Set()]]);
  addEventListener('storage', (event) => {
    if (!event.isTrusted || event.key === null) return;
    const keys = expiring.get(event.storageArea === window.localStorage ? 'localStorage' : 'sessionStorage');
    if (event.key.startsWith(PREFIX)) {
      event.stopImmediatePropagation();
      const key = event.key.slice(PREFIX.length);
      if (event.newValue === EXPIRED) keys.add(key);
      else keys.delete(key);
    } else if (event.newValue === null && keys.has(event.key)) {
      event.stopImmediatePropagation();
    }
  }, true);

  // Items that expired while no page of the site was open.
  for (const name of ['localStorage', 'sessionStorage']) {
    try { removeExpiredItems(unwrap(window[name])); } catch {}
  }
})();
