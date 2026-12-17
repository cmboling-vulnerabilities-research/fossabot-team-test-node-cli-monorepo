import fs from 'node:fs';
import path from 'node:path';
import AdmZip from 'adm-zip';
import { bus } from '@fossabot-test/shared';
import { extractNested } from './dispatch.js';

// adm-zip@0.5.1: extractAllTo() (CVE-2026-39244, CVE-2026-77301,
// CVE-2026-102282 and related decompression/duplicate-entry advisories).
export async function extract(file, dest, ctx, depth = 0) {
  fs.mkdirSync(dest, { recursive: true });
  const zip = new AdmZip(file);
  zip.extractAllTo(dest, /* overwrite */ true);
  const entries = zip.getEntries().map((e) => path.join(dest, e.entryName));
  await bus.emitAsync('archive:extracted', { kind: 'zip', file, dest, entries, depth, ctx });
  return [...entries, ...(await extractNested(entries, dest, ctx, depth))];
}

export default { extract };
