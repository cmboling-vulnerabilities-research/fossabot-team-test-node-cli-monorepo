// Memoizes an async function on a key derived from its arguments.
export function withCache(fn, { key = (...args) => JSON.stringify(args), store = new Map() } = {}) {
  return async function cached(...args) {
    const k = key(...args);
    if (store.has(k)) return store.get(k);
    const value = await fn.apply(this, args);
    store.set(k, value);
    return value;
  };
}
