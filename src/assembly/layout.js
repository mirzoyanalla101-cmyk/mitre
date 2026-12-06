// Datos compartidos por el montaje animado y el despiece estático.
import { frameGeometry } from '../geometry/frame.js';
import { tubesFor, viewBoxFor } from '../geometry/tubes.js';
import { BIKES } from '../data/bikes.js';

export const BIKE = BIKES[0];
export const GEO = frameGeometry(BIKE.geo);
export const { pts: PTS, tubes: TUBES, joints: JOINTS } = tubesFor(GEO);
export const VIEWBOX = viewBoxFor(GEO, 80);

const cx = JOINTS.reduce((s, j) => s + j.at.x, 0) / JOINTS.length;
const cy = JOINTS.reduce((s, j) => s + j.at.y, 0) / JOINTS.length;

// Dirección "hacia fuera" de cada tubo, para despiezarlo.
export function explodeOffset(tube, distance) {
  const mx = (tube.a.x + tube.b.x) / 2 - cx;
  const my = (tube.a.y + tube.b.y) / 2 - cy;
  const l = Math.hypot(mx, my) || 1;
  return { x: (mx / l) * distance, y: (my / l) * distance };
}

// Tramos del progreso 0→1 para cada paso (6 pasos, 1/6 cada uno).
export const STAGE = 1 / 6;
export const stageRange = (i) => [i * STAGE, (i + 1) * STAGE];
