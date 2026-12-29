import { Experience } from '../models/Experience.js';
import { Project } from '../models/Project.js';
import { Site } from '../models/Site.js';
import { homeView } from '../views/home/index.js';

export const HomeController = {
  index() {
    const experience = Experience.all();
    return homeView({
      site: Site.get(),
      experience,
      duration: Experience.duration(experience),
      projects: Project.all(),
    });
  },
};
