import fs from 'node:fs';
import path from 'node:path';
import { pluginRegistry, keyForFile } from '@fossabot-test/plugins';
import { baseDirsFor, bus, createScratchDir, formatSection } from '@fossabot-test/shared';
import { applyOverrides } from '../config/applyOverrides.js';
import { loadConfig } from '../config/loadConfig.js';
import { nextReleaseVersion } from '../version/compat.js';
import { Pipeline, timeoutMiddleware } from './Pipeline.js';

function listFiles(dirs) {
  const files = [];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      if (fs.statSync(full).isFile()) files.push(full);
    }
  }
  return files;
}

export const steps = {
  async config(ctx) {
    if (ctx.args.config) {
      const loaded = await loadConfig(ctx.args.config, { pluginCtx: { host: ctx.host, outDir: ctx.outDir, config: ctx.config } });
      // CLI globals (--fetch.*, --exec.*) win over file config.
      loaded.fetch = { ...(loaded.fetch ?? {}), ...(ctx.globals.fetch ?? {}) };
      loaded.exec = { ...(loaded.exec ?? {}), ...(ctx.globals.exec ?? {}) };
      ctx.config = loaded;
    }
    applyOverrides(ctx.config, ctx.args.set);
    await bus.emitAsync('config:loaded', { config: ctx.config, ctx });
    return { keys: Object.keys(ctx.config) };
  },

  async inputs(ctx) {
    const dirs = baseDirsFor(ctx.config.inputs ?? []);
    ctx.state.inputs = listFiles(dirs);
    return { dirs, files: ctx.state.inputs.length };
  },

  async sources(ctx) {
    const downloaded = [];
    for (const src of [...(ctx.config.sources ?? []), ...ctx.sources]) {
      const url = typeof src === 'string' ? src : src.url;
      if (url.startsWith('git+')) {
        downloaded.push(await pluginRegistry.invoke('vcs:git', 'cloneSource', url.slice(4), ctx));
      } else {
        downloaded.push(await pluginRegistry.invoke('fetch', 'download', url, ctx, { strategy: src.strategy }));
      }
    }
    return { downloaded };
  },

  async extract(ctx) {
    const extracted = [];
    for (const file of ctx.state.inputs ?? []) {
      if (!keyForFile(file)?.startsWith('archive:')) continue;
      const dest = path.join(ctx.outDir, 'extracted', path.basename(file));
      extracted.push(...(await ctx.host.extract(file, dest, ctx)));
    }
    ctx.state.extracted = extracted;
    return { entries: extracted.length };
  },

  async manifests(ctx) {
    const candidates = [...(ctx.state.inputs ?? []), ...(ctx.state.extracted ?? []), ...(ctx.config.manifests ?? [])];
    const parsed = [];
    for (const file of candidates) {
      const key = keyForFile(file);
      if (!key?.startsWith('manifest:')) continue;
      parsed.push(await pluginRegistry.invoke(key, 'inspect', path.resolve(file), ctx));
    }
    return { parsed: parsed.length };
  },

  async vcs(ctx) {
    return pluginRegistry.invoke('vcs:git', 'describe', ctx.config.vcs?.repo ?? ctx.cwd, ctx);
  },

  async release(ctx) {
    const release = ctx.config.release ?? {};
    const version = nextReleaseVersion(release.version ?? '1.0.0', release.bump);
    const command = release.command ?? 'node --version';
    const result = await pluginRegistry.invoke('template:command', 'runTemplate', command, { version, ...ctx.state }, ctx);
    return { version, exitCode: result.code };
  },

  async report(ctx) {
    const dir = createScratchDir(ctx.outDir, ctx.config.output ?? {});
    const body = Object.entries(ctx.results)
      .map(([k, v]) => formatSection(k, JSON.stringify(v)))
      .join('\n');
    const file = path.join(dir, 'report.txt');
    fs.writeFileSync(file, body);
    return { file };
  },
};

export function createPackPipeline({ only } = {}) {
  const pipeline = new Pipeline().use(timeoutMiddleware(120_000));
  for (const [name, fn] of Object.entries(steps)) {
    if (!only || only.includes(name)) pipeline.step(name, fn);
  }
  return pipeline;
}
