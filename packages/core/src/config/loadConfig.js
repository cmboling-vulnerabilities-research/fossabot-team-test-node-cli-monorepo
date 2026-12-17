import fs from 'node:fs/promises';
import path from 'node:path';
import { parserFor } from './parsers/index.js';
import { resolveIncludes } from './resolveIncludes.js';

// loadConfig -> parseConfigText -> resolveIncludes -> resolveNode -> resolveInclude
// -> loadConfig (or the remote-include plugin, which calls parseConfigText again).
export async function loadConfig(file, opts = {}) {
  const abs = path.resolve(opts.baseDir ?? process.cwd(), file);
  const seen = opts.seen ?? new Set();
  if (seen.has(abs)) throw new Error(`config include cycle at ${abs}`);
  seen.add(abs);
  const text = await fs.readFile(abs, 'utf8');
  return parseConfigText(text, path.extname(abs), { ...opts, baseDir: path.dirname(abs), seen });
}

export async function parseConfigText(text, format, opts = {}) {
  const doc = parserFor(format).parse(text) ?? {};
  return resolveIncludes(doc, { ...opts, seen: opts.seen ?? new Set() });
}
