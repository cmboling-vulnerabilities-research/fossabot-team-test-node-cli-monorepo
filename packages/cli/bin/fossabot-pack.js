#!/usr/bin/env node
// WARNING: intentionally vulnerable test fixture for FOSSA fossabot. Do not deploy.
import { main } from '../src/main.js';

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code ?? 0;
  },
  (err) => {
    process.stderr.write(`fossabot-pack: ${err.message}\n`);
    process.exitCode = 1;
  },
);
