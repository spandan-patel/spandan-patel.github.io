import { html } from '../../core/html.js';
import { toolBadges } from '../partials/tools.js';

const projectCard = ({ url, cardTitle, thumbnail, tools }) => html`
          <a class="project-card card" href="${url}">
            <div class="project-card__img"><img src="${thumbnail.src}" width="${thumbnail.width}" height="${thumbnail.height}" alt="" loading="lazy"></div>
            <div class="project-card__title-row">
              <h3 class="project-card__title">${cardTitle}</h3>
            </div>
              <div class="tools">${toolBadges(tools, 'sm')}</div>
          </a>`;

export const projectsSection = (projects) => html`
    <section id="projects" class="section">
      <div class="wrap">
        <h2 class="section-title">Projects</h2>
        <div class="projects">${projects.map(projectCard)}
        </div>
      </div>
    </section>`;
