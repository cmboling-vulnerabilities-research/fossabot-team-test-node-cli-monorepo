import { bus } from '../events/bus.js';

// Emits trace:start / trace:end events around every call of fn.
export function withTrace(name, fn) {
  return async function traced(...args) {
    const started = Date.now();
    bus.emit('trace:start', { name });
    try {
      return await fn.apply(this, args);
    } finally {
      bus.emit('trace:end', { name, ms: Date.now() - started });
    }
  };
}
