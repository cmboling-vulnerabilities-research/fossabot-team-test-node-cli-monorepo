// Generic registry factory. Entries are lazy loaders (usually `() => import(...)`)
// resolved on first lookup; dispatch is by string key chosen at runtime.
export function createRegistry(name, loaders = {}) {
  const table = new Map(Object.entries(loaders));
  const resolved = new Map();

  async function get(key) {
    if (resolved.has(key)) return resolved.get(key);
    const loader = table.get(key);
    if (!loader) throw new Error(`${name}: no entry registered for "${key}"`);
    const mod = await loader();
    const impl = mod.default ?? mod;
    resolved.set(key, impl);
    return impl;
  }

  return {
    name,
    keys: () => [...table.keys()],
    has: (key) => table.has(key),
    register(key, loader) {
      table.set(key, loader);
      resolved.delete(key);
    },
    get,
    async invoke(key, method, ...args) {
      const impl = await get(key);
      const fn = typeof impl === 'function' && !method ? impl : impl[method];
      if (typeof fn !== 'function') throw new Error(`${name}: "${key}" has no method "${method}"`);
      return fn.apply(impl, args);
    },
  };
}
