import { createContext, createHost, loadConfig, registerListeners } from '@fossabot-test/core';
import { parseGlobals } from './args/globals.js';
import { normalizeSources } from './args/sources.js';

// Builds the shared execution context for a command. When --config is given
// the config is loaded up-front (pack re-loads it inside its pipeline).
export async function prepareContext({ args, argv, loadConfigNow = true }) {
  registerListeners();
  const host = createHost();
  const globals = parseGlobals(argv);
  const config = loadConfigNow && args.config ? await loadConfig(args.config, { pluginCtx: { host } }) : {};
  config.fetch = { ...(config.fetch ?? {}), ...globals.fetch };
  config.exec = { ...(config.exec ?? {}), ...globals.exec };
  return createContext({ args, host, config, globals, sources: normalizeSources(args.source) });
}
