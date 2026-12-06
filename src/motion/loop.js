// 3.1 Un único bucle requestAnimationFrame para toda la web.
// Lo que necesita un fotograma se suscribe; el bucle se para del todo
// cuando no queda nadie suscrito.
//
// Pestaña oculta: el navegador deja de llamar a requestAnimationFrame.
// Al volver, el primer delta sería enorme (segundos), así que lo limitamos
// para que una animación larga no "salte" al final.
const MAX_DELTA = 100;

const subscribers = new Set();
let rafId = null;
let last = 0;

export const stats = { frameTime: 0, worst: 0 };

function frame(now) {
  const raw = last ? now - last : 16.7;
  last = now;
  stats.frameTime = stats.frameTime * 0.9 + raw * 0.1; // media suavizada
  if (raw < MAX_DELTA) stats.worst = Math.max(stats.worst, raw);
  const delta = Math.min(raw, MAX_DELTA);
  for (const fn of [...subscribers]) fn(now, delta);
  if (subscribers.size > 0) {
    rafId = requestAnimationFrame(frame);
  } else {
    rafId = null;
    last = 0;
  }
}

export function subscribe(fn) {
  subscribers.add(fn);
  if (rafId === null) rafId = requestAnimationFrame(frame);
  return () => subscribers.delete(fn);
}

export const subscriberCount = () => subscribers.size;
export const resetWorst = () => { stats.worst = 0; };
