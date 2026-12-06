// 4.2 Transiciones entre páginas con la View Transitions API.
// El navegador hace una foto de la página vieja, nosotros cambiamos el DOM
// (flushSync obliga a React a hacerlo YA, dentro de la transición) y el
// navegador funde las dos. Sin soporte o con movimiento reducido: navegación
// normal e instantánea. Los elementos con el mismo `view-transition-name`
// en las dos páginas viajan de una posición a otra (elemento compartido).
import { flushSync } from 'react-dom';
import { prefersReduced } from './reducedMotion.js';

export const supportsViewTransitions = () =>
  typeof document !== 'undefined' && 'startViewTransition' in document;

export function navigateWithTransition(navigate, to) {
  if (!supportsViewTransitions() || prefersReduced()) {
    navigate(to);
    return;
  }
  document.startViewTransition(() => {
    flushSync(() => navigate(to));
  });
}
