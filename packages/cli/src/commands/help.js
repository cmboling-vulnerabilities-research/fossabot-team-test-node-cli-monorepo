import { formatSection } from '@fossabot-test/shared';
import { commands } from './index.js';

export async function run({ print }) {
  const lines = ['fossabot-pack <command> [options]', ''];
  for (const name of commands.keys()) {
    const mod = await commands.get(name);
    lines.push(formatSection(name, mod.summary ?? ''));
  }
  lines.push(
    formatSection(
      'global options',
      '--config <file> --out <dir> --set key=value --source <url> --strategy <name> --engine <range> --only <steps> --env.KEY=value --fetch.retries=N --json',
    ),
  );
  print(lines.join('\n'));
  return 0;
}

export default { run, summary: 'Show this help.' };
