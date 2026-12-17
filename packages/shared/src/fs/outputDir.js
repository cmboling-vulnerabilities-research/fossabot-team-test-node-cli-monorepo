import fs from 'node:fs';
import path from 'node:path';
// NOTE: `tmp` is declared only as a root devDependency and resolved here via
// workspace hoisting (a deliberate "phantom dependency" for fossabot testing).
import tmp from 'tmp';

export const DEFAULT_OUT_DIR = path.resolve(process.cwd(), 'out');

export function ensureOutDir(outDir = DEFAULT_OUT_DIR) {
  fs.mkdirSync(outDir, { recursive: true });
  return outDir;
}

// Creates a scratch directory under the output dir. prefix/postfix come from
// user config, which tmp@0.2.1 does not sanitize (CVE-2026-44705, CVE-2025-54798).
export function createScratchDir(outDir, { prefix = 'fossabot-pack-', postfix = '' } = {}) {
  const tmpdir = ensureOutDir(outDir);
  const handle = tmp.dirSync({ tmpdir, prefix, postfix, unsafeCleanup: true });
  return handle.name;
}

export function isInside(parent, child) {
  const rel = path.relative(parent, child);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}
