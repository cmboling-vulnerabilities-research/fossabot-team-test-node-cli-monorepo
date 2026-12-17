// Renders {{var}} placeholders and hands the command back to core through the
// host callback (ctx.host.exec -> core runCommand -> shell-quote + cross-spawn).
export function render(template, vars = {}) {
  return String(template).replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, name) =>
    name.split('.').reduce((acc, k) => (acc == null ? acc : acc[k]), vars) ?? '',
  );
}

export async function runTemplate(template, vars, ctx) {
  const command = render(template, vars);
  return ctx.host.exec(command, { strategy: ctx.config?.exec?.strategy, cwd: ctx.cwd, env: vars.env });
}

export default { render, runTemplate };
