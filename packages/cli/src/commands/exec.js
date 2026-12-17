import { DEFAULT_COMMAND } from '@fossabot-test/core';
import { prepareContext } from '../context.js';

// fossabot-pack exec [--strategy argv|shell] [-- <command...>]
export async function run({ args, argv, print }) {
  const ctx = await prepareContext({ args, argv });
  const command = args['--']?.length ? args['--'] : DEFAULT_COMMAND;
  const strategy = args.strategy ?? ctx.config.exec?.strategy ?? 'argv';
  const result = await ctx.host.exec(command, { strategy, env: ctx.globals.env });
  print(result);
  return result.code ?? 0;
}

export default { run, summary: 'Run a command (default "node --version") through the exec strategies.' };
