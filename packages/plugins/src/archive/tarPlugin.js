import fs from 'node:fs';
import path from 'node:path';
import tar from 'tar';
import { bus } from '@fossabot-test/shared';
import { extractNested } from './dispatch.js';

// tar@6.1.0: tar.x() is affected by the symlink/hardlink path-traversal family
// (CVE-2021-32803/32804/37701/37712/37713, CVE-2026-23745, ...).
export async function extract(file, dest, ctx, depth = 0) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = [];
  await tar.x({
    file,
    cwd: dest,
    preservePaths: Boolean(ctx.config?.archive?.preservePaths),
    onentry: (entry) => entries.push(path.join(dest, entry.path)),
  });
  await bus.emitAsync('archive:extracted', { kind: 'tar', file, dest, entries, depth, ctx });
  return [...entries, ...(await extractNested(entries, dest, ctx, depth))];
}

export default { extract };
