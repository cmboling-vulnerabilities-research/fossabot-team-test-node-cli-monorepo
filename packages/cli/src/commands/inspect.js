import path from 'node:path';
import { keyForFile, pluginRegistry } from '@fossabot-test/plugins';
import { prepareContext } from '../context.js';

export async function run({ args, argv, print }) {
  const file = args._[1];
  const key = file && keyForFile(file);
  if (!key?.startsWith('manifest:')) throw new Error('usage: fossabot-pack inspect <manifest.xml|schema.proto>');
  const ctx = await prepareContext({ args, argv });
  print(await pluginRegistry.invoke(key, 'inspect', path.resolve(file), ctx));
  return 0;
}

export default { run, summary: 'Parse an XML or .proto release manifest and print its metadata.' };
