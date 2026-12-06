// 3.7 Muelle: un valor que persigue un objetivo con rigidez y amortiguación.
// Se actualiza en el bucle único y se da de baja al asentarse, para no seguir
// calculando para siempre a 0,0001 px.
import { subscribe } from './loop.js';

export function createSpring({ stiffness = 170, damping = 26, mass = 1, initial = 0, onUpdate }) {
  let value = initial;
  let target = initial;
  let velocity = 0;
  let unsub = null;

  const step = (_now, deltaMs) => {
    const dt = deltaMs / 1000;
    const force = -stiffness * (value - target) - damping * velocity;
    velocity += (force / mass) * dt;
    value += velocity * dt;
    if (Math.abs(velocity) < 0.01 && Math.abs(value - target) < 0.01) {
      value = target;
      velocity = 0;
      unsub?.();
      unsub = null;
    }
    onUpdate(value);
  };

  return {
    set(next) {
      target = next;
      if (!unsub) unsub = subscribe(step);
    },
    jump(next) {
      value = target = next;
      velocity = 0;
      onUpdate(value);
    },
    kick(v) {
      velocity += v;
      if (!unsub) unsub = subscribe(step);
    },
    stop() {
      unsub?.();
      unsub = null;
    },
    get value() { return value; },
  };
}
