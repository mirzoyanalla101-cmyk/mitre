// 3.2 Un único listener de scroll, pasivo, que solo guarda la posición.
// Nadie más escucha el scroll: todos leen `scroll.y` en su fotograma.
// Además "despierta" a quien esté esperando, para que las piezas ligadas al
// scroll se den de baja del bucle cuando la página está quieta.
export const scroll = { y: 0, vh: 0 };

const wakers = new Set();
let started = false;

export function onScrollWake(fn) {
  wakers.add(fn);
  return () => wakers.delete(fn);
}

export function startScroll() {
  if (started || typeof window === 'undefined') return;
  started = true;
  scroll.y = window.scrollY;
  scroll.vh = window.innerHeight;
  window.addEventListener('scroll', () => {
    scroll.y = window.scrollY;
    wakers.forEach((fn) => fn());
  }, { passive: true });
  window.addEventListener('resize', () => {
    scroll.vh = window.innerHeight;
    wakers.forEach((fn) => fn());
  }, { passive: true });
}
