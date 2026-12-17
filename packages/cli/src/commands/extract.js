import path from 'node:path';
import { prepareContext } from '../context.js';

export async function run({ args, argv, print }) {
  const archive = args._[1];
  if (!archive) throw new Error('usage: fossabot-pack extract <archive.tgz|archive.zip> [--out dir]');
  const ctx = await prepareContext({ args, argv });
  const dest = path.join(ctx.outDir, 'extracted', path.basename(archive));
  const entries = await ctx.host.extract(path.resolve(archive), dest, ctx);
  print({ dest, entries: entries.length });
  return 0;
}

export default { run, summary: 'Extract a (possibly nested) tar/zip archive into the output dir.' };
