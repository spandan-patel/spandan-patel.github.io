import { html } from '../../core/html.js';
import { icons } from '../partials/icons.js';

export const contactSection = (contacts) => html`
    <section id="contact" class="section section--alt">
      <div class="wrap">
        <h2 class="section-title">Contact</h2>
        <div class="contact">${contacts.map(({ label, icon, url }) => html`
          <a class="contact__link" href="${url}"${url.startsWith('http') && html` target="_blank" rel="noopener"`}>
            <span class="contact__icon">${icons[icon]}</span>
            ${label}
          </a>`)}
        </div>
      </div>
    </section>`;
