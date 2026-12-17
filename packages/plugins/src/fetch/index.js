import fs from 'node:fs';
import path from 'node:path';
import { assertPublicHost, bus, ensureOutDir, withCache, withRetry, withTimeout, withTrace, wrap } from '@fossabot-test/shared';
import { pluginRegistry } from '../registry.js';

export const DEFAULT_URL = 'https://example.com/';

function strategyKey(ctx, override) {
  return `fetch:${override ?? ctx.config?.fetch?.strategy ?? 'node-fetch'}`;
}

function wrapped(impl, method, key, ctx) {
  const fetchCfg = ctx.config?.fetch ?? {};
  return wrap(
    (url) => impl[method](url, ctx),
    (fn) => withTrace(key, fn),
    (fn) => withRetry(fn, { attempts: fetchCfg.retries ?? 2, label: key }),
    (fn) => withTimeout(fn, fetchCfg.timeoutMs ?? 15_000, key),
  );
}

// Downloads url into <outDir>/downloads using the configured strategy.
export async function download(url = DEFAULT_URL, ctx, { strategy } = {}) {
  await assertPublicHost(url);
  const key = strategyKey(ctx, strategy);
  const impl = await pluginRegistry.get(key);
  const body = await wrapped(impl, 'fetchBuffer', key, ctx)(url);
  const dir = ensureOutDir(path.join(ctx.outDir, 'downloads'));
  const name = path.basename(new URL(url).pathname) || 'index.html';
  const file = path.join(dir, name);
  fs.writeFileSync(file, body);
  await bus.emitAsync('source:downloaded', { url, file, ctx });
  return file;
}

// Text fetch, cached per URL. Used by remote config includes.
export const fetchText = withCache(
  async (url, ctx, { strategy } = {}) => {
    await assertPublicHost(url);
    const key = strategyKey(ctx, strategy);
    const impl = await pluginRegistry.get(key);
    return wrapped(impl, 'fetchText', key, ctx)(url);
  },
  { key: (url, _ctx, opts) => `${opts?.strategy ?? ''}:${url}` },
);

export default { download, fetchText };
