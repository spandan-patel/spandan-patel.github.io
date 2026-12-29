// Tool and language badges (data/tools.json)
import { readJson } from '../core/files.js';
import { Icon } from './Icon.js';

export const Tool = {
  findMany(ids) {
    const tools = readJson('tools.json');
    return ids.map((id) => {
      if (!tools[id]) throw new Error(`Unknown tool "${id}". Add it to data/tools.json.`);
      const { icon, ...tool } = tools[id];
      return { id, ...tool, logo: icon ? Icon.find(icon) : null };
    });
  },
};
