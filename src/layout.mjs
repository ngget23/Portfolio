import { esc } from './ui.mjs';

const nav = [
  ['/projects/', 'Projects'],
  ['/engineering/', 'Engineering'],
  ['/notes/', 'Notes'],
  ['/open-source/', 'Open source'],
  ['/about/', 'About'],
];

export function layout({ path, title, description, body }) {
  const links = nav.map(([href, label]) => {
    const current = `/${path}`.startsWith(href) ? ' aria-current="page"' : '';
    return `<li><a href="${href}"${current}>${label}</a></li>`;
  }).join('');
  const fullTitle = path === '' ? 'Ademide Adejumo · Software engineer' : `${title} · Ademide Adejumo`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#101214">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css">
<script src="/assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="/">Ademide Adejumo</a>
    <nav aria-label="Main"><ul>${links}</ul></nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap">
    <p>Built by Ademide Adejumo. Claims on this site are limited to what code, tests and public pages show.</p>
    <ul>
      <li><a href="https://github.com/ngget23">GitHub</a></li>
      <li><a href="https://novawebco.space">Nova Web Co.</a></li>
      <li><a href="/demos/">Website demos</a></li>
    </ul>
  </div>
</footer>
</body>
</html>
`;
}
