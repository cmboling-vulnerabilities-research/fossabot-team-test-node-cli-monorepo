import { EventEmitter } from 'node:events';

// Process-wide event bus. core/events/listeners.js attaches the listeners
// that react to plugin events (and in turn call vulnerable APIs).
class PackBus extends EventEmitter {
  async emitAsync(event, payload) {
    const results = [];
    for (const listener of this.listeners(event)) {
      results.push(await listener(payload));
    }
    return results;
  }
}

export const bus = new PackBus();
bus.setMaxListeners(50);
