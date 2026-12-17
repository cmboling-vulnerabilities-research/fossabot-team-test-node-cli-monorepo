import path from 'node:path';
import globParent from 'glob-parent';

// Turns user-supplied input globs into the static base directories to scan.
// glob-parent@5.1.1 has a ReDoS in its enclosure regex (CVE-2020-28469).
export function globBase(pattern) {
  return globParent(pattern);
}

export function baseDirsFor(patterns, cwd = process.cwd()) {
  const dirs = new Set();
  for (const pattern of patterns) {
    dirs.add(path.resolve(cwd, globBase(pattern)));
  }
  return [...dirs];
}
