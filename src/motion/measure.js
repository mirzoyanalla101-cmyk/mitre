// 3.3 Medidas cacheadas. Leer la posición de un elemento en cada fotograma
// provoca layout thrash (0.3). Medimos al montar, al cambiar el tamaño de la
// ventana y cuando cargan las fuentes, y durante el fotograma solo leemos caché.
//
// Ojo: medir siempre un elemento SIN transform (el contenedor), porque
// getBoundingClientRect incluye los transforms aplicados.
const cache = new Map();

export function measure(el) {
  const r = el.getBoundingClientRect();
  const m = { top: r.top + window.scrollY, height: r.height };
  cache.set(el, m);
  return m;
}

export const getMeasure = (el) => cache.get(el) || measure(el);
export const forget = (el) => cache.delete(el);

export function remeasureAll() {
  // Todas las lecturas seguidas, ninguna escritura entre medias.
  for (const el of cache.keys()) measure(el);
}

let started = false;
export function startMeasure() {
  if (started || typeof window === 'undefined') return;
  started = true;
  let timer;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(remeasureAll, 120);
  }, { passive: true });
  window.addEventListener('load', remeasureAll);
  if (document.fonts) document.fonts.ready.then(remeasureAll);
}
