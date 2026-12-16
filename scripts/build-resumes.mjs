// Prints each résumé page of the built site to PDF, so the page and the file never differ.
// Needs Chrome. `CHROME_PATH` points to another Chromium browser.
import { execFile } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { focusIds, pdfPath, resumePath } from '../src/content/resume/index.ts';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const maxPages = 2;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const chrome = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((path) => path && existsSync(path));
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.');

const server = createServer((request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const file = join(dist, path.endsWith('/') ? `${path}index.html` : path);
  if (!existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

const print = async (lang, focus) => {
  const pdf = join(dist, pdfPath(lang, focus));
  const profile = mkdtempSync(join(tmpdir(), 'resume-'));
  await promisify(execFile)(chrome, [
    '--headless=new',
    '--no-sandbox',
    '--no-pdf-header-footer',
    `--user-data-dir=${profile}`,
    `--print-to-pdf=${pdf}`,
    `http://127.0.0.1:${server.address().port}${resumePath(lang, focus)}`,
  ]);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });

  const pages = readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  console.log(`${pages} pages  ${pdfPath(lang, focus)}`);
  if (pages < 1 || pages > maxPages) throw new Error(`${pdf} has ${pages} pages, the limit is ${maxPages}`);
};

try {
  mkdirSync(join(dist, 'cv'), { recursive: true });
  mkdirSync(join(dist, 'assets'), { recursive: true });
  await Promise.all(['en', 'pt'].flatMap((lang) => focusIds.map((focus) => print(lang, focus))));
  // The address of the résumé in the previous site, still shared in old links.
  copyFileSync(join(dist, pdfPath('pt', 'fullStack')), join(dist, 'assets/cv.pdf'));
} finally {
  server.close();
}
