// Project pages. Each data/projects/<slug>.json becomes <slug>.html
import path from 'node:path';
import { listData, readJson, readText } from '../core/files.js';
import { Image } from './Image.js';
import { Tool } from './Tool.js';

function loadBlock(block) {
  if (block.type === 'image') return { ...block, image: Image.find(block.src) };
  if (block.type === 'code') {
    return { ...block, language: path.extname(block.file).slice(1), code: readText(`snippets/${block.file}`).trimEnd() };
  }
  return block;
}

// These still get their own page, but no card in the Projects section.
// The internship is opened from its job in the Experience timeline instead.
const NOT_IN_PROJECTS = ['internship'];

function load(slug) {
  const data = readJson(`projects/${slug}.json`);
  return { ...data, slug, url: `${slug}.html`, thumbnail: Image.find(data.thumbnail), tools: Tool.findMany(data.tools) };
}

export const Project = {
  // Every project page, used by the routes
  slugs() {
    return listData('projects').filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
  },

  // The cards in the Projects section on the home page
  all() {
    return this.slugs()
      .filter((slug) => !NOT_IN_PROJECTS.includes(slug))
      .map(load)
      .sort((a, b) => a.order - b.order);
  },

  // One project with its images and code snippets loaded
  find(slug) {
    const project = load(slug);
    return { ...project, blocks: project.blocks.map(loadBlock) };
  },
};
