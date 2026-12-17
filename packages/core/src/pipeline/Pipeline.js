import { bus, withTimeout, withTrace } from '@fossabot-test/shared';
import { compose } from './compose.js';
import { createHooks } from './hooks.js';

export const traceMiddleware = (ctx, next) => withTrace(`step:${ctx.currentStep}`, next)();
export const timeoutMiddleware = (ms) => (ctx, next) => withTimeout(next, ms, `step:${ctx.currentStep}`)();

export class Pipeline {
  constructor({ hooks = createHooks(), middleware = [traceMiddleware] } = {}) {
    this.hooks = hooks;
    this.middleware = [...middleware];
    this.steps = [];
  }

  use(mw) {
    this.middleware.push(mw);
    return this;
  }

  step(name, fn) {
    this.steps.push({ name, fn });
    return this;
  }

  async run(ctx) {
    ctx.results ??= {};
    for (const { name, fn } of this.steps) {
      ctx.currentStep = name;
      await bus.emitAsync('step:before', { step: name, ctx });
      await compose(this.middleware)(ctx, async () => {
        await this.hooks.run('before', name, ctx);
        ctx.results[name] = await fn(ctx);
        await this.hooks.run('after', name, ctx);
      });
      await bus.emitAsync('step:after', { step: name, ctx });
    }
    return ctx.results;
  }
}
