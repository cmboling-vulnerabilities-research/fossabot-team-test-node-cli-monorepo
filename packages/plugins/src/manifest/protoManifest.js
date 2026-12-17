import fs from 'node:fs/promises';
import protobuf from 'protobufjs';
import { bus } from '@fossabot-test/shared';

// protobufjs@6.11.2: parse() of a .proto with crafted `option` statements
// reaches util.setProperty (prototype pollution, CVE-2022-25878 /
// CVE-2023-36665) and code-gen gadgets (CVE-2026-41242).
export function parseProto(source) {
  return protobuf.parse(source, { keepCase: true });
}

function describe(ns, prefix = '') {
  const out = {};
  for (const nested of ns.nestedArray ?? []) {
    const name = prefix ? `${prefix}.${nested.name}` : nested.name;
    if (nested instanceof protobuf.Type) out[name] = Object.keys(nested.fields);
    if (nested.nestedArray) Object.assign(out, describe(nested, name));
  }
  return out;
}

export async function inspect(file, ctx) {
  const parsed = parseProto(await fs.readFile(file, 'utf8'));
  const metadata = {
    package: parsed.package ?? null,
    options: parsed.root.options ?? {},
    types: describe(parsed.root),
  };
  await bus.emitAsync('manifest:parsed', { kind: 'proto', file, metadata, ctx });
  return metadata;
}

export default { inspect };
