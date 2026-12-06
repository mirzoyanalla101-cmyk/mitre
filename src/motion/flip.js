// 4.3 FLIP (First, Last, Invert, Play) para el elemento compartido cuando el
// navegador NO tiene View Transitions.
// First: medir dónde estaba (antes de navegar).
// Last: medir dónde está en la página nueva.
// Invert: aplicar el transform inverso para que parezca que no se ha movido.
// Play: animar el transform hasta cero. Solo transform: no hay layout.
import { prefersReduced } from './reducedMotion.js';

let pending = null; // { key, rect }

export function recordFirst(key, el) {
  if (el) pending = { key, rect: el.getBoundingClientRect() };
}

export function playFlip(key, el) {
  if (!pending || pending.key !== key || !el || prefersReduced()) {
    pending = null;
    return;
  }
  const first = pending.rect;
  pending = null;
  const last = el.getBoundingClientRect();
  if (!last.width || !last.height) return; // aún sin tamaño (imagen sin cargar)
  // Distinta proporción en cada extremo: escalamos en x e y por separado.
  const dx = first.left - last.left;
  const dy = first.top - last.top;
  const sx = first.width / last.width;
  const sy = first.height / last.height;
  el.animate(
    [
      { transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
      { transformOrigin: '0 0', transform: 'none' },
    ],
    { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
  );
}
