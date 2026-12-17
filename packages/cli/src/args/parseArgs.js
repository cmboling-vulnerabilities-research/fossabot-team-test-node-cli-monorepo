import minimist from 'minimist';

// minimist@1.2.5: prototype pollution via --__proto__.x / --constructor.prototype.x
// (CVE-2021-44906). Called on raw process.argv.
export function parseArgs(argv) {
  return minimist(argv, {
    string: ['config', 'out', 'set', 'source', 'strategy', 'engine', 'only'],
    boolean: ['help', 'json'],
    alias: { c: 'config', o: 'out', s: 'set', h: 'help' },
    '--': true,
  });
}

export function asList(value) {
  if (value === undefined) return [];
  return [].concat(value).flatMap((v) => String(v).split(',')).filter(Boolean);
}
