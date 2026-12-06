// 3.5 Progreso: un número de 0 a 1 que dice cuánto ha avanzado un elemento
// por su recorrido. Es lo único que necesita una animación ligada al scroll.
//
// Un rango se define con dos puntos: [borde del elemento, línea de la pantalla].
// Línea de la pantalla: 0 = arriba, 1 = abajo, 0.5 = centro.
export const RANGES = {
  // Desde que asoma por abajo hasta que sale por arriba.
  through: { from: ['top', 1], to: ['bottom', 0] },
  // Sección "pegada" (sticky): desde que su borde superior toca arriba hasta
  // que su borde inferior toca abajo. Es la que usa el montaje del cuadro.
  pinned: { from: ['top', 0], to: ['bottom', 1] },
  // Desde que su borde superior cruza el centro hasta que lo cruza el inferior.
  centre: { from: ['top', 0.5], to: ['bottom', 0.5] },
};

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function edgeY(top, height, edge) {
  if (edge === 'top') return top;
  if (edge === 'bottom') return top + height;
  return top + height / 2;
}

// Posición de scroll en la que el borde del elemento toca la línea de la pantalla.
export function scrollAt(top, height, vh, [edge, line]) {
  return edgeY(top, height, edge) - vh * line;
}

export function progress(scrollY, vh, top, height, range = RANGES.through) {
  const a = scrollAt(top, height, vh, range.from);
  const b = scrollAt(top, height, vh, range.to);
  if (b === a) return scrollY >= b ? 1 : 0;
  return clamp01((scrollY - a) / (b - a));
}

// Para el panel de depuración: nombre -> último progreso.
export const debugProgress = new Map();
