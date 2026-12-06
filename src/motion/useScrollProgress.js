import { useEffect, useRef } from 'react';
import { subscribe } from './loop.js';
import { scroll, onScrollWake } from './scroll.js';
import { measure, getMeasure, forget } from './measure.js';
import { observe } from './observe.js';
import { progress, RANGES, debugProgress } from './progress.js';

const IDLE_FRAMES = 10; // fotogramas sin scroll antes de darse de baja

// Llama a onProgress(p) con p de 0 a 1 mientras el elemento está cerca.
// - Solo se suscribe al bucle cuando el centinela es visible Y hay scroll.
// - Nunca lee layout dentro del fotograma: usa la medida cacheada.
// - `sentinelRef`: elemento más grande (por ejemplo ±50vh) para despertar antes.
export function useScrollProgress(ref, { range = RANGES.through, name, sentinelRef, onProgress }) {
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const watched = sentinelRef?.current || el;
    measure(el);

    let near = false;
    let unsub = null;
    let last = -1;
    let idle = 0;
    let lastY = -1;

    const emit = () => {
      const { top, height } = getMeasure(el);
      const p = progress(scroll.y, scroll.vh, top, height, range);
      if (p !== last) {
        last = p;
        if (name) debugProgress.set(name, p);
        cb.current(p);
      }
    };

    const tick = () => {
      emit();
      if (scroll.y === lastY) idle += 1; else idle = 0;
      lastY = scroll.y;
      if (idle > IDLE_FRAMES) { unsub?.(); unsub = null; }
    };

    const wake = () => {
      if (near && !unsub) { idle = 0; unsub = subscribe(tick); }
    };

    const stopWake = onScrollWake(wake);
    const stopObs = observe(watched, (entry) => {
      near = entry.isIntersecting;
      if (near) { measure(el); wake(); }
      else { emit(); unsub?.(); unsub = null; } // deja la pieza en 0 o 1
    });

    emit();
    return () => {
      stopObs();
      stopWake();
      unsub?.();
      forget(el);
      if (name) debugProgress.delete(name);
    };
  }, [ref, sentinelRef, range, name]);
}
