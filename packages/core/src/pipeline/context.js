import path from 'node:path';
import { DEFAULT_OUT_DIR, ensureOutDir } from '@fossabot-test/shared';

export function createContext({ args = {}, host, config = {}, sources = [], globals = {} } = {}) {
  return {
    cwd: process.cwd(),
    outDir: ensureOutDir(path.resolve(args.out ?? DEFAULT_OUT_DIR)),
    args,
    globals,
    sources,
    config,
    host,
    state: {},
    results: {},
  };
}
