import { html } from '../../core/html.js';

// Shows the logo when the tool has one, otherwise its short text badge
export const toolBadges = (tools, size = '') => tools.map((tool) => html`
  <span class="tool${size && ` tool--${size}`}" role="img" aria-label="${tool.name}" title="${tool.name}">${
    tool.logo ? html`<img src="${tool.logo}" alt="">` : tool.badge}</span>`);
