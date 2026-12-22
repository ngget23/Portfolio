import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
// Portfolio pages only: the demos are preserved as they were.
const pages = walk(dist).filter((f) => f.endsWith('.html') && !/\/(sites|demo sites)\//.test(f));
const read = (f) => readFileSync(f, 'utf8');
const target = (url) => join(dist, decodeURIComponent(url.endsWith('/') ? `${url}index.html` : url));

test('every internal link, asset and fragment resolves', () => {
  const broken = [];
  for (const page of pages) {
    const html = read(page);
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(url)) continue;
      const [path, hash] = url.split('#');
      const file = path ? target(path) : page;
      if (!existsSync(file)) broken.push(`${relative(dist, page)} -> ${url}`);
      else if (hash && !read(file).includes(`id="${hash}"`)) broken.push(`${relative(dist, page)} -> #${hash}`);
    }
  }
  assert.deepEqual(broken, []);
});

test('each page has one h1, a description, a language and unique ids', () => {
  for (const page of pages) {
    const html = read(page);
    const name = relative(dist, page);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, `${name}: h1`);
    assert.match(html, /<html lang="en">/, name);
    assert.match(html, /<meta name="description" content="[^"]+">/, name);
    for (const [img] of html.matchAll(/<img [^>]*>/g)) assert.match(img, / alt="[^"]+"/, name);
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${name}: duplicate id`);
  }
});

test('demo websites are copied unchanged', () => {
  for (const dir of ['sites', 'demo sites']) {
    for (const file of walk(join(root, dir))) {
      assert.ok(readFileSync(file).equals(readFileSync(join(dist, relative(root, file)))), file);
    }
  }
});

test('no private details appear in portfolio pages', () => {
  const banned = [/ngget23@/i, /gmail\.com/i, /rogu/i, /pickering/i, /yvoren/i, /460 medical/i, /sk-[a-z0-9]{16}/i, /[A-Z]:\\Users/];
  for (const page of pages) {
    for (const pattern of banned) assert.doesNotMatch(read(page), pattern, relative(dist, page));
  }
});
