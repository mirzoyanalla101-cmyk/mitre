import { useEffect, useState } from 'react';
import { stats, subscriberCount, resetWorst } from './loop.js';
import { debugProgress } from './progress.js';
import './devOverlay.css';

// 3.10 Panel de depuración: Shift + D lo abre y lo cierra.
// Muestra el tiempo de fotograma, el peor fotograma, cuántos suscriptores
// tiene el bucle y el progreso de cada animación ligada al scroll.
// Se lee 4 veces por segundo con un temporizador, no con el bucle,
// para no contarse a sí mismo como suscriptor.
const enabled =
  import.meta.env.DEV ||
  (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug'));

export default function DevOverlay() {
  const [open, setOpen] = useState(false);
  const [, force] = useState(0);

  useEffect(() => {
    if (!enabled) return undefined;
    const onKey = (e) => {
      if (e.shiftKey && e.key.toLowerCase() === 'd') setOpen((o) => !o);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const id = setInterval(() => force((n) => n + 1), 250);
    return () => clearInterval(id);
  }, [open]);

  if (!enabled || !open) return null;
  const subs = subscriberCount();

  return (
    <aside className="dev-overlay" aria-label="Panel de depuración">
      <p>Fotograma: {subs ? `${stats.frameTime.toFixed(1)} ms` : 'en reposo'}</p>
      <p>
        Peor: {stats.worst.toFixed(1)} ms{' '}
        <button type="button" onClick={resetWorst}>reiniciar</button>
      </p>
      <p>Suscriptores: {subs}</p>
      {[...debugProgress].map(([name, p]) => (
        <p key={name}>{name}: {p.toFixed(3)}</p>
      ))}
    </aside>
  );
}
