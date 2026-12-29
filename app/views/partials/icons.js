import { raw } from '../../core/html.js';

const icon = (size, paths, width = 2.4) => raw(
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`
);

export const icons = {
  down: icon(22, '<path d="M12 5v14M6 13l6 6 6-6"/>'),
  download: icon(22, '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  external: icon(18, '<path d="M7 17L17 7M8 7h9v9"/>'),
  moon: icon(24, '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>', 2.2),
  sun: icon(24, '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>', 2.2),
  email: icon(36, '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>', 2),
  linkedin: icon(36, '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>', 2),
  github: icon(36, '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>', 2),
  twitter: icon(36, '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>', 2),
};
