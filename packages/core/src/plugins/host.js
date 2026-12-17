import { pluginRegistry } from '@fossabot-test/plugins';
import { bus } from '@fossabot-test/shared';
import { loadConfig, parseConfigText } from '../config/loadConfig.js';
import { runCommand } from '../exec/runCommand.js';

// The host object is handed to plugins via ctx.host: it is the set of
// callbacks plugins use to re-enter core.
export function createHost() {
  const host = {
    exec: (command, opts) => runCommand(command, opts),
    loadConfig: (file, opts) => loadConfig(file, { ...opts, pluginCtx: { host } }),
    parseConfigText: (text, format, opts) => parseConfigText(text, format, { ...opts, pluginCtx: { host } }),
    extract: (file, dest, ctx) => pluginRegistry.invoke('archive:auto', 'extract', file, dest, ctx, 0),
    emit: (event, payload) => bus.emitAsync(event, payload),
  };
  return host;
}
