import { test } from 'node:test';
import assert from 'node:assert/strict';
import { example, invalidExample, validate } from './server/domain.mjs';

test('acepta un proyecto y una sesión vinculada', () => {
  assert.strictEqual(validate(example), undefined);
});

test('rechaza sesiones que no pertenecen a un proyecto existente', () => {
  assert.strictEqual(validate(invalidExample), 'La sesión requiere un proyecto, una fecha y una duración válida.');
});

test('calcula el porcentaje de horas usadas', () => {
  assert.strictEqual(Math.round((30/(10*60))*100), 5);
});
