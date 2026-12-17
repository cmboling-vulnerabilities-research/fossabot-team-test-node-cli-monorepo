import { bus, createLogger } from '@fossabot-test/shared';
import { mergeMetadata } from '../config/applyOverrides.js';
import { runCommand } from '../exec/runCommand.js';
import { checkCompat, satisfiesAll } from '../version/compat.js';

const log = createLogger('listeners');
let registered = false;

// Listeners attached to the shared bus. Plugins emit; core reacts, which is
// how plugin code ends up calling back into core's vulnerable dependencies.
export function registerListeners() {
  if (registered) return;
  registered = true;

  bus.on('config:loaded', ({ config }) => {
    const compat = checkCompat(config);
    if (!compat.ok) log.warn('packer version does not satisfy config', compat);
  });

  bus.on('archive:extracted', async ({ dest, ctx }) => {
    const hook = ctx.config?.hooks?.postExtract;
    if (hook) await runCommand(hook.replaceAll('{{dir}}', dest), { strategy: ctx.config?.exec?.strategy });
  });

  bus.on('manifest:parsed', ({ kind, metadata, ctx }) => {
    mergeMetadata(ctx.state, metadata, `manifest.${kind}`);
    const engines = metadata?.engines?.node ?? metadata?.engine;
    if (typeof engines === 'string') ctx.state.engineOk = satisfiesAll(process.version, [engines]);
  });

  bus.on('source:downloaded', async ({ file, ctx }) => {
    if (/\.(tgz|tar\.gz|tar|zip)$/i.test(file)) await ctx.host.extract(file, `${file}.d`, ctx);
  });

  bus.on('step:after', async ({ step, ctx }) => {
    const command = ctx.config?.hooks?.after?.[step];
    if (command) await ctx.host.exec(command, { strategy: ctx.config?.exec?.strategy });
  });
}
