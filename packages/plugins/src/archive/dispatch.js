import path from 'node:path';
import { createLogger } from '@fossabot-test/shared';
import { keyForFile, pluginRegistry } from '../registry.js';

const log = createLogger('archive');
export const MAX_DEPTH = 4;

// extractAny <-> tarPlugin.extract / zipPlugin.extract <-> extractNested are
// mutually recursive: archives inside archives are extracted depth-first.
export async function extractAny(file, dest, ctx, depth = 0) {
  const key = keyForFile(file);
  if (!key || !key.startsWith('archive:')) return [];
  if (depth > MAX_DEPTH) {
    log.warn('max nesting depth reached', { file });
    return [];
  }
  const plugin = await pluginRegistry.get(key);
  return plugin.extract(file, dest, ctx, depth);
}

export async function extractNested(entries, dest, ctx, depth) {
  const nested = [];
  for (const entry of entries) {
    if (!keyForFile(entry)?.startsWith('archive:')) continue;
    const childDest = path.join(dest, `${path.basename(entry)}.d`);
    nested.push(...(await extractAny(entry, childDest, ctx, depth + 1)));
  }
  return nested;
}

export default { extract: extractAny };
