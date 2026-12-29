import { html, raw } from '../../core/html.js';
import { icons } from './icons.js';

// Runs in <head>, before the page is drawn, so a saved dark mode never flashes white first
export const modeScript = raw(`<script>
    try { if (localStorage.getItem('mode') === 'dark') document.documentElement.setAttribute('data-mode', 'dark'); } catch (e) {}
  </script>`);

export const modeToggle = html`
  <button class="mode-toggle" type="button" aria-label="Dark theme" aria-pressed="false" title="Turn dark theme on or off">
    <span class="mode-toggle__moon">${icons.moon}</span>
    <span class="mode-toggle__sun">${icons.sun}</span>
  </button>`;
