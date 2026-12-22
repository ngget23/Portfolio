// Small HTML helpers shared by the pages.
export const esc = (s) => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const statuses = {
  live: 'Deployed',
  tested: 'Tested, not deployed',
  prototype: 'Prototype, test data',
  dev: 'In development',
  unpublished: 'Unpublished',
  planned: 'Not built',
};
export const status = (kind) => `<span class="status status-${kind}">${statuses[kind]}</span>`;

export const list = (items) => `<ul class="list">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

export const tags = (items) => `<ul class="tags">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

export const head = (title, lede, extra = '') => `<header class="page-head wrap">
  <h1>${title}</h1>
  <p class="lede">${lede}</p>
  ${extra}
</header>`;

export const section = (id, title, html) => `<section class="row wrap" id="${id}">
  <h2>${title}</h2>
  <div class="col">${html}</div>
</section>`;

export const table = (caption, headers, rows) => `<div class="table-scroll" tabindex="0" role="region" aria-label="${esc(caption)}"><table>
  <caption>${caption}</caption>
  <thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-label="${esc(headers[i])}">${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody>
</table></div>`;

export const figure = (src, alt, caption) => `<figure class="shot">
  <a href="${src}"><img src="${src}" alt="${esc(alt)}" width="1440" height="900" loading="lazy"></a>
  <figcaption>${caption}</figcaption>
</figure>`;

export const code = (source) => `<pre tabindex="0"><code>${esc(source.trim())}</code></pre>`;

// A diagram is an ordered list that reads fine without JavaScript. With
// JavaScript the details collapse into one panel driven by buttons.
export const diagram = ({ id, title, note, steps }) => `<figure class="diagram" data-diagram>
  <figcaption><strong>${title}</strong><span>${note}</span></figcaption>
  <ol class="flow">${steps.map((s, i) => `
    <li>
      <button type="button" aria-controls="${id}-${i}" disabled>${s.name}</button>
      <div class="detail" id="${id}-${i}">
        <p><strong>${s.name}.</strong> ${s.what}</p>
        ${s.fail ? `<p class="fail"><span>If it fails</span> ${s.fail}</p>` : ''}
      </div>
    </li>`).join('')}
  </ol>
  <div class="panel" aria-live="polite" hidden></div>
</figure>`;
