import { parseArgs } from './args/parseArgs.js';
import { loadCommand } from './commands/index.js';
import { checkEngine } from './engineCheck.js';

function printer(json) {
  return (value) => {
    const text = typeof value === 'string' && !json ? value : JSON.stringify(value, null, 2);
    process.stdout.write(`${text}\n`);
  };
}

export async function main(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);
  const engine = checkEngine(args.engine);
  if (!engine.ok) throw new Error(`node ${engine.current} does not satisfy ${engine.range}`);
  const name = args.help ? 'help' : String(args._[0] ?? 'help');
  const command = await loadCommand(name);
  return command.run({ args, argv, print: printer(args.json) });
}
