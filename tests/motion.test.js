// Fase 3: progreso y easing comprobados con valores calculados a mano.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { progress, RANGES } from '../src/motion/progress.js';
import { linear, easeOutCubic, easeInOutCubic, cubicBezier, segment } from '../src/motion/easing.js';

const close = (a, b, eps = 1e-3) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);

// Elemento en top=1000, alto=3000; pantalla de 800.
const T = 1000, H = 3000, VH = 800;

test('pinned: empieza cuando el borde superior toca arriba (scroll 1000)', () => {
  assert.equal(progress(1000, VH, T, H, RANGES.pinned), 0);
});
test('pinned: termina cuando el borde inferior toca abajo (4000-800=3200)', () => {
  assert.equal(progress(3200, VH, T, H, RANGES.pinned), 1);
});
test('pinned: a mitad (2100) da 0.5', () => close(progress(2100, VH, T, H, RANGES.pinned), 0.5));
test('through: de 200 (asoma abajo) a 4000 (sale arriba); 2100 → 0.5', () => {
  close(progress(2100, VH, T, H, RANGES.through), 0.5);
  assert.equal(progress(0, VH, T, H, RANGES.through), 0);
  assert.equal(progress(9999, VH, T, H, RANGES.through), 1);
});
test('centre: de 600 a 3600; 2100 → 0.5', () => close(progress(2100, VH, T, H, RANGES.centre), 0.5));

test('easings: extremos 0 y 1', () => {
  for (const f of [linear, easeOutCubic, easeInOutCubic]) {
    assert.equal(f(0), 0);
    assert.equal(f(1), 1);
  }
});
test('easeOutCubic(0.5) = 0.875', () => close(easeOutCubic(0.5), 0.875));
test('easeInOutCubic(0.5) = 0.5', () => close(easeInOutCubic(0.5), 0.5));
test('cubicBezier(0,0,1,1) es lineal', () => {
  const f = cubicBezier(0, 0, 1, 1);
  [0.1, 0.3, 0.7].forEach((x) => close(f(x), x));
});
test('cubicBezier "ease" (0.25,0.1,0.25,1) en 0.5 ≈ 0.8024', () => {
  close(cubicBezier(0.25, 0.1, 0.25, 1)(0.5), 0.8024, 2e-3);
});
test('segment: tramo 0.2-0.4', () => {
  assert.equal(segment(0.1, 0.2, 0.4), 0);
  close(segment(0.3, 0.2, 0.4), 0.5);
  assert.equal(segment(0.5, 0.2, 0.4), 1);
});
