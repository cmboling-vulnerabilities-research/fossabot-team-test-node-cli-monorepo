import path from 'node:path';
import { fetchText } from '../fetch/index.js';

// Handles config includes of the form { from: "https://...", format: "yaml" }.
// The text is fetched here and then handed back to core's parser via
// ctx.host.parseConfigText, which may recurse into further includes.
export async function include(spec, ctx) {
  const format = spec.format ?? (path.extname(new URL(spec.from).pathname) || '.json5');
  const text = await fetchText(spec.from, ctx, { strategy: spec.strategy });
  return ctx.host.parseConfigText(text, format, { baseDir: ctx.cwd, seen: ctx.seen });
}

export default { include };
