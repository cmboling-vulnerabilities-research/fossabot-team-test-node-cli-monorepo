// Tiny leveled logger. Writes to stderr so stdout stays machine-readable.
const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };
const threshold = LEVELS[process.env.FOSSABOT_PACK_LOG ?? 'info'] ?? LEVELS.info;

function emit(level, scope, msg, extra) {
  if (LEVELS[level] < threshold) return;
  const suffix = extra === undefined ? '' : ` ${JSON.stringify(extra)}`;
  process.stderr.write(`[${level}] ${scope}: ${msg}${suffix}\n`);
}

export function createLogger(scope) {
  return {
    debug: (m, e) => emit('debug', scope, m, e),
    info: (m, e) => emit('info', scope, m, e),
    warn: (m, e) => emit('warn', scope, m, e),
    error: (m, e) => emit('error', scope, m, e),
  };
}
