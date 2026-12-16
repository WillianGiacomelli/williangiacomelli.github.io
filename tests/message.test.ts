import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pt } from '../src/content/pt.ts';
import { buildMessage, mailtoUrl, whatsappUrl } from '../src/lib/message.ts';

const template = pt.contact.message;
const topic = 'Quero falar sobre uma vaga.';

test('uses only the greeting and the topic when the form is empty', () => {
  assert.equal(buildMessage(template, { topic, name: '', body: '  ' }), 'Olá, Willian! Quero falar sobre uma vaga.');
});

test('adds the name and the message', () => {
  assert.equal(
    buildMessage(template, { topic, name: ' Ana Souza ', body: 'Podemos falar amanhã?' }),
    'Olá, Willian! Sou Ana Souza. Quero falar sobre uma vaga.\n\nPodemos falar amanhã?',
  );
});

test('keeps replacement patterns typed in the name', () => {
  assert.match(buildMessage(template, { topic, name: '$& Cia', body: '' }), /Sou \$& Cia\./);
});

test('whatsapp link survives special characters, line breaks and emoji', () => {
  const text = 'C# & .NET?\n100% remoto 🚀 #1 + x=1';
  const url = new URL(whatsappUrl('5511900000000', text));
  assert.equal(url.origin + url.pathname, 'https://wa.me/5511900000000');
  assert.equal(url.searchParams.get('text'), text);
});

test('email link carries subject and body', () => {
  assert.equal(mailtoUrl('a@b.dev', 'Olá & oi', 'um\ndois'), 'mailto:a@b.dev?subject=Ol%C3%A1%20%26%20oi&body=um%0D%0Adois');
});
