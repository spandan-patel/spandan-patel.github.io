import { html, raw, richText } from '../../core/html.js';
import { layout } from '../layouts/main.js';
import { icons } from '../partials/icons.js';
import { contactSection } from './contact.js';
import { experienceSection } from './experience.js';
import { projectsSection } from './projects.js';
import { toolBadges } from '../partials/tools.js';

const hero = (site) => html`
    <section id="home" class="hero">
      <video class="hero__video" autoplay muted loop playsinline>
        <source src="${site.heroVideo}" type="video/mp4">
      </video>
      <div class="hero__overlay" aria-hidden="true"></div>
      <div class="wrap hero__inner">
        <div class="hero__text">
          <p class="hero__hello">Hello, I'm</p>
          <h1 class="hero__name">${site.name}</h1>
          <p class="hero__title"><span data-typed="${site.titles.join(', ')}">${site.titles[0]}</span><span class="caret" aria-hidden="true"></span></p>
        </div>
      </div>
      <a class="scroll-cue" href="#about" aria-label="Scroll to About">${icons.down}</a>
    </section>`;

// %f in the about text becomes the years of experience, filled in by assets/js/main.js
const aboutText = (text, { pastMonths, currentSince }) => raw(String(richText(text)).replaceAll('%f',
  `<span data-past-months="${pastMonths}" data-current-since="${currentSince ?? ''}"></span>`));

const about = (site, duration) => html`
    <section id="about" class="section">
      <div class="wrap about">
        <h2 class="section-title">About</h2>
        ${site.about.map((paragraph) => html`<p>${aboutText(paragraph, duration)}</p>`)}
        <a class="btn btn--lg" href="${site.resume}" download>${icons.download} Download resume</a>
      </div>
    </section>`;

export const homeView = ({ site, experience, duration, projects }) => layout({
  site,
  isHome: true,
  title: `${site.name} — Portfolio`,
  description: site.description,
  content: html`
  <main>${hero(site)}
${about(site, duration)}
${experienceSection(experience)}
${projectsSection(projects)}
${contactSection(site.contact)}
  </main>`,
});
