import { DEFAULT_URL, pluginRegistry } from '@fossabot-test/plugins';
import { normalizeSources } from '../args/sources.js';
import { prepareContext } from '../context.js';

export async function run({ args, argv, print }) {
  const ctx = await prepareContext({ args, argv });
  const urls = [...normalizeSources(args._.slice(1)), ...ctx.sources];
  const files = [];
  for (const url of urls.length ? urls : [DEFAULT_URL]) {
    files.push(await pluginRegistry.invoke('fetch', 'download', url, ctx, { strategy: args.strategy }));
  }
  print({ files });
  return 0;
}

export default { run, summary: 'Download one or more URLs (default https://example.com/).' };
