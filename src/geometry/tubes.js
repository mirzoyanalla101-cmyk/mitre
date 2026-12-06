// Convierte la geometría en tubos con nombre, en coordenadas SVG (y hacia abajo).
const P = (p) => ({ x: p.x, y: -p.y });

export function tubesFor(geo) {
  const { bb, htTop, htBottom, frontAxle, rearAxle, seatTop, forkCrownOffset } = geo.points;
  const s = {
    bb: P(bb), htTop: P(htTop), htBottom: P(htBottom), frontAxle: P(frontAxle),
    rearAxle: P(rearAxle), seatTop: P(seatTop), crown: P(forkCrownOffset),
  };
  return {
    pts: s,
    tubes: [
      { id: 'seat', label: 'Tubo de sillín', a: s.bb, b: s.seatTop, w: 28 },
      { id: 'top', label: 'Tubo horizontal', a: s.seatTop, b: s.htTop, w: 28 },
      { id: 'down', label: 'Tubo diagonal', a: s.bb, b: s.htBottom, w: 32 },
      { id: 'head', label: 'Tubo de dirección', a: s.htTop, b: s.htBottom, w: 40 },
      { id: 'chainstay', label: 'Vainas', a: s.bb, b: s.rearAxle, w: 20 },
      { id: 'seatstay', label: 'Tirantes', a: s.seatTop, b: s.rearAxle, w: 16 },
    ],
    joints: [
      { id: 'bb', at: s.bb }, { id: 'seatTop', at: s.seatTop },
      { id: 'htTop', at: s.htTop }, { id: 'htBottom', at: s.htBottom },
      { id: 'rear', at: s.rearAxle },
    ],
  };
}

export function viewBoxFor(geo, pad = 40) {
  const { frontAxle, rearAxle } = geo.points;
  const r = geo.params.wheelRadius;
  const x0 = rearAxle.x - r - pad;
  const x1 = frontAxle.x + r + pad;
  const y0 = -(geo.params.stack + pad * 2);
  const y1 = -geo.ground + pad;
  return `${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1 - x0).toFixed(0)} ${(y1 - y0).toFixed(0)}`;
}

export const len = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
