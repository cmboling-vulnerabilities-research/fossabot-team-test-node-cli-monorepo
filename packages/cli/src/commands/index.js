import { createRegistry } from '@fossabot-test/shared';

// Commands are looked up by name and loaded with dynamic import().
export const commands = createRegistry('commands', {
  pack: () => import('./pack.js'),
  extract: () => import('./extract.js'),
  fetch: () => import('./fetch.js'),
  inspect: () => import('./inspect.js'),
  exec: () => import('./exec.js'),
  help: () => import('./help.js'),
});

export async function loadCommand(name) {
  return commands.get(commands.has(name) ? name : 'help');
}
