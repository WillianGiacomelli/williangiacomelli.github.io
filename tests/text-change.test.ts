import assert from 'node:assert/strict';
import { test } from 'node:test';
import { textChange } from '../src/lib/text-change.ts';

test('finds the letters typed at the end', () => {
  assert.deepEqual(textChange('Hi, Wil', 'Hi, Will'), { before: 'Hi, Wil', inserted: 'l', after: '' });
});

test('finds a sentence added in the middle', () => {
  assert.deepEqual(textChange('Hi! Bye.', "Hi! I'm Ana. Bye."), { before: 'Hi! ', inserted: "I'm Ana. ", after: 'Bye.' });
});

test('inserts nothing when text is only removed', () => {
  assert.deepEqual(textChange('abcd', 'ad'), { before: 'a', inserted: '', after: 'd' });
});

test('does not count repeated letters twice', () => {
  assert.deepEqual(textChange('aa', 'aaa'), { before: 'aa', inserted: 'a', after: '' });
});

test('never splits an emoji', () => {
  assert.deepEqual(textChange('ok 🚀', 'ok 🚁'), { before: 'ok ', inserted: '🚁', after: '' });
});

test('always rebuilds the new text', () => {
  const next = "Olá, Willian! Sou Ana.\n\nPodemos falar amanhã?";
  const { before, inserted, after } = textChange('Olá, Willian! Quero falar.', next);
  assert.equal(before + inserted + after, next);
});
