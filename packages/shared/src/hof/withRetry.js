// Retries an async function with linear backoff.
export function withRetry(fn, { attempts = 3, delayMs = 50, label = fn.name } = {}) {
  return async function retried(...args) {
    let lastError;
    for (let i = 1; i <= attempts; i += 1) {
      try {
        return await fn.apply(this, args);
      } catch (err) {
        lastError = err;
        if (i < attempts) await new Promise((r) => setTimeout(r, delayMs * i));
      }
    }
    throw new Error(`${label || 'operation'} failed after ${attempts} attempts: ${lastError?.message}`);
  };
}
