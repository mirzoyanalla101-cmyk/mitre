// 3.9 Movimiento reducido, en un solo sitio.
// Regla: las animaciones narrativas saltan a su estado final; las de respuesta
// se acortan pero no desaparecen. Se escuchan los CAMBIOS de la preferencia.
const mq = typeof window !== 'undefined'
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : null;

let reduced = mq ? mq.matches : false;
const listeners = new Set();

mq?.addEventListener('change', (e) => {
  reduced = e.matches;
  listeners.forEach((fn) => fn(reduced));
});

export const prefersReduced = () => reduced;

export function onReducedChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Para animaciones de respuesta hechas en JS.
export const responsiveDuration = (ms) => (reduced ? Math.min(ms, 80) : ms);
