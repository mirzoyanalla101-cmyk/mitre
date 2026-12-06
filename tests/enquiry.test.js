import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../api/enquiry.js';

const ok = { height: '178', inseam: '84', use: 'Gravel', city: 'Huesca', contact: 'ana@example.com' };

test('un envío correcto no tiene errores', () => assert.deepEqual(validate(ok).errors, []));
test('altura fuera de rango', () => assert.ok(validate({ ...ok, height: '300' }).errors.includes('height')));
test('uso que no está en la lista', () => assert.ok(validate({ ...ok, use: 'BMX' }).errors.includes('use')));
test('el campo opcional se recorta a 120 caracteres', () => {
  assert.equal(validate({ ...ok, current: 'x'.repeat(500) }).data.current.length, 120);
});
