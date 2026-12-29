// One small view per block type used in data/projects/*.json
import { highlight, languageLabel } from '../../core/highlight.js';
import { html, richText } from '../../core/html.js';

const items = (list) => list.map((item) => html`
      <li>${richText(item)}</li>`);

const blocks = {
  heading: ({ text }) => html`
    <h3>${text}</h3>`,

  paragraph: ({ text }) => html`
    <p>${richText(text)}</p>`,

  bullets: (block) => html`
    <ul class="bullets">${items(block.items)}
    </ul>`,

  steps: (block) => html`
    <ol class="steps">${items(block.items)}
    </ol>`,

  image: ({ image, alt }) => html`
    <div class="card panel panel--media">
      <img src="${image.src}" width="${image.width}" height="${image.height}" alt="${alt}" loading="lazy">
    </div>`,

  code: ({ code, language }) => html`
    <div class="card panel">
      <div class="code-block">
        <div class="code-block__bar"><span>${languageLabel(language)}</span><span class="code-block__dots" aria-hidden="true"><span></span><span></span><span></span></span></div>
<pre tabindex="0"><code>${highlight(code, language)}</code></pre>
      </div>
    </div>`,

  table: ({ columns, groups }) => html`
    <div class="card panel panel--table">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><td colspan="2"></td>${columns.map((column) => html`<th scope="col">${column}</th>`)}</tr>
          </thead>${groups.map((group) => html`
          <tbody>${group.rows.map((row, i) => html`
            <tr>${i === 0 && html`<th scope="rowgroup" rowspan="${group.rows.length}">${group.label}</th>`}<th scope="row">${row.label}</th>${row.cells.map((cell) => html`<td>${cell}</td>`)}</tr>`)}
          </tbody>`)}
        </table>
      </div>
    </div>`,
};

export function renderBlock(block) {
  if (!blocks[block.type]) throw new Error(`Unknown block type "${block.type}"`);
  return blocks[block.type](block);
}
