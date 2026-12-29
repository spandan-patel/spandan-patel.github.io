// Jobs in the timeline (data/experience.json), in the order they are listed
import { readJson } from '../core/files.js';
import { Image } from './Image.js';
import { Tool } from './Tool.js';

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];

// "September 2026" -> months since year 0, so dates can be compared and subtracted
function monthNumber(date) {
  const [, name, year] = /^([a-z]+) (\d{4})$/i.exec(date.trim()) || [];
  const month = MONTHS.indexOf(name?.toLowerCase());
  if (month < 0) throw new Error(`Invalid date "${date}" in data/experience.json. Use a format like "September 2026" or "Present".`);
  return Number(year) * 12 + month;
}

const isCurrent = (job) => job.end.trim().toLowerCase() === 'present';

export const Experience = {
  // Total experience, split into finished months and the start of the current
  // job(s), so the browser can keep counting from today's date.
  // The start and end months both count. Overlapping jobs count once, gaps do not count.
  duration(jobs) {
    const current = jobs.filter(isCurrent).map((job) => monthNumber(job.start));
    const currentSince = current.length ? Math.min(...current) : null;

    const worked = new Set();
    for (const job of jobs.filter((j) => !isCurrent(j))) {
      const start = monthNumber(job.start);
      const end = monthNumber(job.end);
      if (end < start) throw new Error(`${job.company} ends before it starts in data/experience.json.`);
      for (let month = start; month <= end; month++) {
        if (currentSince === null || month < currentSince) worked.add(month);
      }
    }
    return { pastMonths: worked.size, currentSince };
  },

  all() {
    return readJson('experience.json')
      .filter((job) => job.visible !== false)
      .map((job) => ({
        ...job,
        startMonth: monthNumber(job.start),
        endMonth: isCurrent(job) ? null : monthNumber(job.end),
        tools: Tool.findMany(job.tools),
        image: job.image ? Image.find(job.image) : null,
      }));
  },
};
