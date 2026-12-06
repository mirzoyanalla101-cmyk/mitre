// 3.4 Un único IntersectionObserver para toda la web.
// Cada elemento registra un callback. Las piezas pesadas observan un
// "centinela" más grande que ellas (ver Sentinel en useScrollProgress) para
// enterarse antes de entrar en pantalla, sin necesitar un segundo observer.
const callbacks = new Map();
let io = null;

function getIO() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => entries.forEach((e) => callbacks.get(e.target)?.(e)),
      { threshold: [0, 0.15] }
    );
  }
  return io;
}

export function observe(el, fn) {
  callbacks.set(el, fn);
  getIO().observe(el);
  return () => {
    callbacks.delete(el);
    getIO().unobserve(el);
  };
}
