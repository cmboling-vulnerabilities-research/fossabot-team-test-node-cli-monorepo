// Rejects if fn does not settle within ms milliseconds.
export function withTimeout(fn, ms = 30_000, label = fn.name) {
  return function timed(...args) {
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(`${label || 'operation'} timed out after ${ms}ms`)), ms);
      timer.unref?.();
    });
    return Promise.race([Promise.resolve(fn.apply(this, args)), timeout]).finally(() => clearTimeout(timer));
  };
}
