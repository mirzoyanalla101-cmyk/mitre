// 3.6 Curvas de aceleración, escritas a mano. t va de 0 a 1.
export const linear = (t) => t;
export const easeInQuad = (t) => t * t;
export const easeOutCubic = (t) => 1 - (1 - t) ** 3;
export const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

// Bézier cúbica como en CSS: cubic-bezier(x1, y1, x2, y2).
// La curva está definida por t, pero nos dan x (el tiempo), así que hay que
// encontrar el t que da ese x (Newton y, si falla, bisección) y devolver y.
export function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const slopeX = (t) => (3 * ax * t + 2 * bx) * t + cx;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-6) return sampleY(t);
      const d = slopeX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    let lo = 0, hi = 1;
    t = x;
    while (hi - lo > 1e-6) {
      if (sampleX(t) < x) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return sampleY(t);
  };
}

export const easeOut = cubicBezier(0.22, 1, 0.36, 1); // igual que --ease-out

// Por qué aplicar easing a un valor ligado al scroll se siente raro:
// en una transición, el easing reparte el movimiento en el TIEMPO. Con scroll
// no hay tiempo: la posición la decide el dedo. Si el progreso 0→1 pasa por
// una curva, el mismo gesto de scroll mueve la pieza mucho al principio y casi
// nada al final, y al invertir el sentido la sensación cambia. Por eso en el
// montaje el progreso global es lineal, y el easing solo se aplica DENTRO de
// cada tramo corto (cada tubo que llega), donde se nota como "asentarse".
export function segment(p, start, end, ease = linear) {
  if (p <= start) return 0;
  if (p >= end) return 1;
  return ease((p - start) / (end - start));
}
