import { createPackPipeline } from '@fossabot-test/core';
import { asList } from '../args/parseArgs.js';
import { prepareContext } from '../context.js';

// Full pipeline: config -> inputs -> sources -> extract -> manifests -> vcs -> release -> report.
export async function run({ args, argv, print }) {
  const ctx = await prepareContext({ args, argv, loadConfigNow: false });
  const only = asList(args.only);
  const results = await createPackPipeline({ only: only.length ? only : undefined }).run(ctx);
  print(results);
  return 0;
}

export default { run, summary: 'Run the full packaging pipeline for a release config.' };
