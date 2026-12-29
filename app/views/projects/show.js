import { html, richText } from '../../core/html.js';
import { layout } from '../layouts/main.js';
import { toolBadges } from '../partials/tools.js';
import { renderBlock } from './blocks.js';

export const projectView = ({ site, project }) => layout({
  site,
  title: `${project.title} — ${site.name}`,
  description: `${project.title}. Made with ${project.tools.map((tool) => tool.name).join(', ')} by ${site.name}.`,
  content: html`
  <main class="page">
    <h1 class="page__title">${project.title}</h1>

    <div class="card panel panel--center" style="max-width: 1040px">
      <div class="video-embed" data-youtube-id="${project.youtubeId}" data-title="${project.title} demo"></div>
    </div>

    <h3>Tools &amp; languages</h3>
    <div class="tools" data-reveal>${toolBadges(project.tools)}</div>
${project.facts.map(({ label, value }) => html`
    <h3>${label}</h3>
    <p class="purpose">${richText(value)}</p>`)}
${project.blocks.map(renderBlock)}
  </main>`,
});
