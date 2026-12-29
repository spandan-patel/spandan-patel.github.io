import { html } from '../../core/html.js';

const LINKS = [['home', 'Home'], ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['contact', 'Contact']];

export function navbar({ site, isHome }) {
  const link = ([id, label]) => isHome
    ? html`<a class="nav-link" href="#${id}" data-section-link="${id}">${label}</a>`
    : html`<a class="nav-link${id === 'projects' ? ' is-current' : ''}" href="index.html#${id}">${label}</a>`;

  return html`
  <header class="navbar${isHome ? '' : ' navbar--always'}">
    <nav aria-label="Main">
      <a class="brand" href="${isHome ? '#home' : 'index.html'}">
        <span class="brand__name">${site.name}</span>
      </a>
      <div class="nav-links">
        ${LINKS.map(link)}
      </div>
    </nav>
    <a class="btn navbar__resume" href="${site.resume}" target="_blank" rel="noopener">Resume</a>
  </header>`;
}
