// Official tool logos from the Iconify npm packages (devDependencies in package.json).
// Browse them at https://icon-sets.iconify.design. Names look like "devicon:python".
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function loadSet(name) {
  try {
    return require(`@iconify-json/${name}/icons.json`);
  } catch {
    throw new Error(`Icon set "${name}" is not installed. Run "npm install", or add it with "npm install -D @iconify-json/${name}".`);
  }
}

export const Icon = {
  // Returns the logo as an image URL that is embedded in the page
  find(id) {
    const [setName, name] = id.split(':');
    const set = loadSet(setName);
    const icon = set.icons[name];
    if (!icon) throw new Error(`Icon "${id}" not found. Check the name at https://icon-sets.iconify.design.`);

    const { left = 0, top = 0, width = set.width ?? 16, height = set.height ?? 16, body } = icon;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${width} ${height}">${body}</svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  },
};
