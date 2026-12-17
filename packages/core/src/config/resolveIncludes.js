import path from 'node:path';
import { pluginRegistry } from '@fossabot-test/plugins';
import { loadConfig } from './loadConfig.js';

export function deepMerge(target, source) {
  for (const [key, value] of Object.entries(source ?? {})) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      target[key] = deepMerge(target[key] && typeof target[key] === 'object' ? target[key] : {}, value);
    } else {
      target[key] = value;
    }
  }
  return target;
}

async function resolveInclude(spec, opts) {
  if (typeof spec === 'string') return loadConfig(spec, opts);
  if (spec && typeof spec.from === 'string') {
    // Crosses into @fossabot-test/plugins, which calls back into core.
    const pluginCtx = { ...(opts.pluginCtx ?? {}), seen: opts.seen, cwd: opts.baseDir };
    return pluginRegistry.invoke('config:remote-include', 'include', spec, pluginCtx);
  }
  throw new Error(`invalid include: ${JSON.stringify(spec)}`);
}

// Top-level `include: [...]` entries are merged underneath the document.
export async function resolveIncludes(doc, opts) {
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) return doc;
  const { include, ...rest } = doc;
  let merged = {};
  for (const spec of [].concat(include ?? [])) {
    merged = deepMerge(merged, await resolveInclude(spec, opts));
  }
  return resolveNode(deepMerge(merged, rest), opts);
}

// Nested `{ "$include": "file" }` nodes are replaced in place.
export async function resolveNode(node, opts) {
  if (Array.isArray(node)) return Promise.all(node.map((n) => resolveNode(n, opts)));
  if (!node || typeof node !== 'object') return node;
  if ('$include' in node) return resolveInclude(node.$include, { ...opts, baseDir: opts.baseDir ?? path.resolve('.') });
  for (const key of Object.keys(node)) node[key] = await resolveNode(node[key], opts);
  return node;
}
