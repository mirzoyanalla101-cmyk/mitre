import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { scroll, onScrollWake } from '../motion/scroll.js';
import { remeasureAll } from '../motion/measure.js';

// 4.4 Restauración del scroll y del foco.
// - Ir hacia atrás/adelante (POP): vuelve a la posición donde estabas.
// - Navegar a una página nueva (PUSH): arriba del todo.
// - El foco va al <h1> de la página nueva, para lectores de pantalla y teclado.
const positions = new Map();

export default function ScrollManager() {
  const location = useLocation();
  const type = useNavigationType();
  const keyRef = useRef(location.key);
  const first = useRef(true);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    return onScrollWake(() => positions.set(keyRef.current, scroll.y));
  }, []);

  useLayoutEffect(() => {
    keyRef.current = location.key;
    if (first.current) { first.current = false; return; }
    const y = type === 'POP' ? positions.get(location.key) ?? 0 : 0;
    window.scrollTo(0, y);
    remeasureAll();
    const h1 = document.querySelector('main h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
    }
  }, [location.key, type]);

  return null;
}
