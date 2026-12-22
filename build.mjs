// Static site generator: content in src/, output in dist/. No dependencies.
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout } from './src/layout.mjs';
import { pages } from './src/pages/index.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');

await rm(out, { recursive: true, force: true });
for (const page of pages) {
  const file = join(out, page.path.endsWith('.html') ? page.path : `${page.path}index.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, layout(page));
}
await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
// The original website demos are copied byte for byte so their URLs keep working.
for (const dir of ['sites', 'demo sites']) {
  await cp(join(root, dir), join(out, dir), { recursive: true });
}
console.log(`Built ${pages.length} pages into dist/`);
