// Geometría de un cuadro en 2D, en milímetros. Eje y hacia ARRIBA, pedalier en (0,0).
// Es un diagrama correcto en el plano, no una simulación de cómo va la bici.
export const DEFAULTS = {
  headAngle: 72, seatAngle: 73, stack: 580, reach: 385, chainstay: 425,
  headTube: 150, bbDrop: 70, rake: 45, wheelRadius: 340,
};

const rad = (deg) => (deg * Math.PI) / 180;

export function frameGeometry(input = {}) {
  const g = { ...DEFAULTS, ...input };
  const ha = rad(g.headAngle);
  const sa = rad(g.seatAngle);
  const d = { x: Math.cos(ha), y: -Math.sin(ha) }; // bajando por el eje de dirección
  const n = { x: Math.sin(ha), y: Math.cos(ha) };  // perpendicular, hacia delante

  const bb = { x: 0, y: 0 };
  const htTop = { x: g.reach, y: g.stack };
  const htBottom = { x: htTop.x + g.headTube * d.x, y: htTop.y + g.headTube * d.y };

  // Largo de horquilla para que el eje delantero quede a la altura del trasero.
  const fork = (htBottom.y + g.rake * n.y - g.bbDrop) / Math.sin(ha);
  const frontAxle = {
    x: htBottom.x + fork * d.x + g.rake * n.x,
    y: g.bbDrop,
  };
  const forkCrownOffset = { x: htBottom.x + fork * d.x, y: htBottom.y + fork * d.y };

  const rearAxle = { x: -Math.sqrt(g.chainstay ** 2 - g.bbDrop ** 2), y: g.bbDrop };

  const seatLen = (g.stack - 20) / Math.sin(sa);
  const seatTop = { x: -seatLen * Math.cos(sa), y: seatLen * Math.sin(sa) };

  // Trail: distancia en el suelo entre donde el eje de dirección corta el suelo
  // y el punto de contacto de la rueda (justo debajo del eje).
  const ground = g.bbDrop - g.wheelRadius;
  const s = (htTop.y - ground) / Math.sin(ha);
  const steerGround = htTop.x + s * Math.cos(ha);
  const trail = steerGround - frontAxle.x;

  return {
    params: g,
    points: { bb, htTop, htBottom, frontAxle, rearAxle, seatTop, forkCrownOffset },
    ground,
    trail,
    wheelbase: frontAxle.x - rearAxle.x,
    frontCenter: frontAxle.x,
  };
}
