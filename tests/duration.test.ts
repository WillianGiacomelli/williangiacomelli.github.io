import assert from 'node:assert/strict';
import { test } from 'node:test';
import { duration } from '../src/lib/duration.ts';

test('years and months', () => {
  assert.equal(duration('2024-03', new Date(2026, 11, 16), 'pt'), '2 anos e 9 meses');
  assert.equal(duration('2024-03', new Date(2026, 11, 16), 'en'), '2 years and 9 months');
});

test('singular and whole years', () => {
  assert.equal(duration('2024-03', new Date(2025, 3, 1), 'pt'), '1 ano e 1 mês');
  assert.equal(duration('2024-03', new Date(2027, 2, 1), 'en'), '3 years');
});

test('less than a year', () => {
  assert.equal(duration('2024-03', new Date(2024, 4, 1), 'en'), '2 months');
});
