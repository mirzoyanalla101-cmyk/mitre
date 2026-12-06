// Fase 2: contraste comprobado en código. Ejecutar con: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const tokens = Object.fromEntries(
  [...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]])
);

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [primer plano, fondo, mínimo, motivo]
const pairs = [
  ['ink', 'paper', 4.5, 'texto principal'],
  ['ink-soft', 'paper', 4.5, 'texto secundario'],
  ['ink', 'paper-deep', 4.5, 'texto en campos'],
  ['annotation', 'paper', 4.5, 'cotas (texto pequeño)'],
  ['ink-soft', 'paper-deep', 3, 'borde de campo interactivo'],
  ['focus', 'paper', 3, 'anillo de foco'],
];

for (const [fg, bg, min, why] of pairs) {
  test(`${fg} sobre ${bg} ≥ ${min}:1 (${why})`, () => {
    assert.ok(tokens[fg] && tokens[bg], `faltan tokens ${fg}/${bg}`);
    const ratio = contrast(tokens[fg], tokens[bg]);
    assert.ok(ratio >= min, `${ratio.toFixed(2)}:1 < ${min}:1`);
  });
}
