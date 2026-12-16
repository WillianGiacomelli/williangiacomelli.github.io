// Checks the built site: anchors, internal files, image alts, head tags, forbidden terms and scroll animations.
// With `--external` it also requests every outside link.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const root = process.platform === 'win32' ? dist.pathname.slice(1) : dist.pathname;
const site = 'https://williangiacomelli.dev.br';
const errors = [];
const external = new Set();

const pages = readdirSync(root, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('.html'));

const isFile = (path) => {
  const target = join(root, decodeURIComponent(path));
  return existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
};
const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&#38;', '&');

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  const fail = (message) => errors.push(`${page}: ${message}`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);

  ids.filter((id, index) => ids.indexOf(id) !== index).forEach((id) => fail(`repeated id ${id}`));

  for (const [, attribute, raw] of html.matchAll(/\s(href|src|srcset)="([^"]*)"/g)) {
    const urls = attribute === 'srcset' ? raw.split(',').map((item) => item.trim().split(' ')[0]) : [raw];
    for (const url of urls.map(decode)) {
      if (!url || url === '#') fail(`empty ${attribute}`);
      else if (url.startsWith('#')) ids.includes(url.slice(1)) || fail(`missing anchor ${url}`);
      else if (url.startsWith(site) || url.startsWith('/')) {
        const path = url.replace(site, '').split(/[?#]/)[0] || '/';
        if (!isFile(path)) fail(`missing file ${path}`);
      } else if (url.startsWith('http')) external.add(url);
    }
  }

  for (const [, path] of html.matchAll(new RegExp(`content="${site}([^"]*)"`, 'g'))) {
    if (!isFile(path || '/')) fail(`missing file ${path}`);
  }
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) /\salt(="|\s|>)/.test(image) || fail(`image without alt ${image}`);
  if ((html.match(/<title>[^<]+<\/title>/g) ?? []).length !== 1) fail('needs one title');
  if (!/<html lang="/.test(html)) fail('missing lang');

  const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  // IATec's systems serve Latin America only.
  const term = text.match(/\bEUA\b|\bUSA\b|\bthe US\b|United States|Estados Unidos/);
  if (term) fail(`forbidden term "${term[0]}"`);
}

// The minifier can merge `animation-timeline` into the `animation` shorthand, and browsers then drop the animation.
for (const file of readdirSync(join(root, '_astro')).filter((name) => name.endsWith('.css'))) {
  const merged = readFileSync(join(root, '_astro', file), 'utf8').match(/animation:[^;}]*(?:\bview\(|\bscroll\(|\s--)[^;}]*/);
  if (merged) errors.push(`${file}: scroll timeline inside the shorthand "${merged[0]}"`);
}

if (process.argv.includes('--external')) {
  for (const url of external) {
    const status = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20_000) })
      .then((response) => response.status)
      .catch((error) => error.name);
    console.log(status, url);
    if (status === 404 || status === 410 || typeof status === 'string') errors.push(`${status} ${url}`);
  }
}

if (!readFileSync(new URL('../src/site.ts', import.meta.url), 'utf8').match(/whatsapp: '\d{12,13}'/)) {
  console.warn('Warning: no WhatsApp number in src/site.ts. The contact form only offers email.');
}

console.log(`${pages.length} pages, ${external.size} external links, ${errors.length} problems`);
errors.forEach((error) => console.error(`- ${error}`));
process.exitCode = errors.length ? 1 : 0;
