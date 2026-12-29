import { html } from '../../core/html.js';
import { icons } from '../partials/icons.js';
import { toolBadges } from '../partials/tools.js';

const jobPhoto = (image) => image && html`
              <img class="tl-card__photo" src="${image.src}" width="${image.width}" height="${image.height}" alt="" loading="lazy">`;

// Image and link are both optional. With a link, the image is clickable too.
function jobMedia({ link, image }) {
  if (!link) return jobPhoto(image);
  const isExternal = link.url.startsWith('http');
  return html`
              <a class="tl-card__link" href="${link.url}"${isExternal && html` target="_blank" rel="noopener"`}>${jobPhoto(image)}
                <span class="tl-card__more">${link.label} ${icons.external}</span>
              </a>`;
}

// Cards alternate left and right automatically
const jobRow = (job, i) => html`
          <div class="tl-row tl-row--${i % 2 ? 'right' : 'left'}">
            <div class="tl-dot" aria-hidden="true"></div>
            <article class="tl-card card">
              <span class="tl-card__date">${job.start} – ${job.end} <span data-start-month="${job.startMonth}" data-end-month="${job.endMonth}"></span></span>
              <div>
                <h3 class="tl-card__role">${job.role}</h3>
                <p class="tl-card__company">${job.company} · ${job.location}</p>
              </div>
              <div class="tools">${toolBadges(job.tools)}</div>${jobMedia(job)}
            </article>
          </div>`;

export const experienceSection = (jobs) => html`
    <section id="experience" class="section section--alt">
      <div class="wrap">
        <h2 class="section-title">Experience</h2>
        <div class="timeline">
          <div class="timeline__line" aria-hidden="true"></div>${jobs.map(jobRow)}
        </div>
      </div>
    </section>`;
