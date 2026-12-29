// Name, intro, skills and contact links (data/site.json)
import { readJson } from '../core/files.js';
import { Tool } from './Tool.js';

export const Site = {
  get() {
    const site = readJson('site.json');
    return { ...site, skills: Tool.findMany(site.skills) };
  },
};
