// before/after hooks keyed by step name ("*" matches every step).
export function createHooks() {
  const table = { before: new Map(), after: new Map() };

  function add(phase, step, fn) {
    if (!table[phase].has(step)) table[phase].set(step, []);
    table[phase].get(step).push(fn);
  }

  return {
    before: (step, fn) => add('before', step, fn),
    after: (step, fn) => add('after', step, fn),
    async run(phase, step, ctx) {
      for (const fn of [...(table[phase].get('*') ?? []), ...(table[phase].get(step) ?? [])]) {
        await fn(ctx, step);
      }
    },
  };
}
