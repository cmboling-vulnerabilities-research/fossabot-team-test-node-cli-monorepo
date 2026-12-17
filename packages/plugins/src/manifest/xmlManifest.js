import fs from 'node:fs/promises';
import xml2js from 'xml2js';
import { bus } from '@fossabot-test/shared';

// xml2js@0.4.23: parseString() allows prototype pollution via element names
// such as __proto__ (CVE-2023-0842).
export function parseXml(text) {
  return new Promise((resolve, reject) => {
    xml2js.parseString(text, { explicitArray: false, mergeAttrs: true }, (err, result) =>
      err ? reject(err) : resolve(result),
    );
  });
}

export async function inspect(file, ctx) {
  const doc = await parseXml(await fs.readFile(file, 'utf8'));
  const root = doc?.[Object.keys(doc ?? {})[0]] ?? {};
  const metadata = typeof root === 'object' ? root : { value: root };
  await bus.emitAsync('manifest:parsed', { kind: 'xml', file, metadata, ctx });
  return metadata;
}

export default { inspect };
