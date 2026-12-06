import { useEffect, useRef } from 'react';
import { observe } from './observe.js';
import './reveal.css';

// 4.5 Un único patrón de revelado. El contenido está en el HTML y se lee sin
// JavaScript. Solo se oculta (con opacity/transform, sin mover el layout) lo
// que empieza FUERA de la pantalla, así nada parpadea al cargar.
// mode: 'once' (se queda) | 'replay' (se vuelve a ocultar al salir).
export default function Reveal({ as: Tag = 'div', mode = 'once', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
    el.classList.add('reveal-pending');
    const stop = observe(el, (entry) => {
      if (entry.intersectionRatio >= 0.15) {
        el.classList.add('is-in');
        if (mode === 'once') stop();
      } else if (mode === 'replay' && !entry.isIntersecting) {
        el.classList.remove('is-in');
      }
    });
    return stop;
  }, [mode]);

  return <Tag ref={ref} {...rest}>{children}</Tag>;
}
