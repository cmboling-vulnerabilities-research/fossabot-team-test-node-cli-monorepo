export { withRetry } from './withRetry.js';
export { withCache } from './withCache.js';
export { withTrace } from './withTrace.js';
export { withTimeout } from './withTimeout.js';

// Applies wrappers right-to-left: wrap(fn, a, b) === a(b(fn)).
export function wrap(fn, ...wrappers) {
  return wrappers.reduceRight((acc, w) => w(acc), fn);
}
