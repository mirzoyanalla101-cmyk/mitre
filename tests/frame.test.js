import { test } from 'node:test';
import assert from 'node:assert/strict';
import { frameGeometry } from '../src/geometry/frame.js';

const close = (a, b, eps = 0.5) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);

test('dirección vertical sin avance: trail 0', () => {
  close(frameGeometry({ headAngle: 90, rake: 0 }).trail, 0);
});
test('dirección vertical con 45 mm de avance: trail -45', () => {
  close(frameGeometry({ headAngle: 90, rake: 45 }).trail, -45);
});
test('los dos ejes quedan a la misma altura', () => {
  const g = frameGeometry({ headAngle: 71 });
  close(g.points.frontAxle.y, g.points.rearAxle.y, 1e-6);
});
test('trail típico de carretera (72°, 45 mm) ≈ 58 mm', () => {
  // r·cos(a) − rake / sin(a) = (340·cos72° − 45) / sin72°
  close(frameGeometry({ headAngle: 72, rake: 45 }).trail, (340 * Math.cos(72 * Math.PI / 180) - 45) / Math.sin(72 * Math.PI / 180), 0.01);
});
test('dirección más lanzada (menos grados) da más trail', () => {
  assert.ok(frameGeometry({ headAngle: 70 }).trail > frameGeometry({ headAngle: 73 }).trail);
});
test('vainas más largas alargan la distancia entre ejes lo mismo (aprox.)', () => {
  const a = frameGeometry({ chainstay: 420 }).wheelbase;
  const b = frameGeometry({ chainstay: 450 }).wheelbase;
  close(b - a, 30, 1);
});
