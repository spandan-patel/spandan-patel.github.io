import { Project } from '../models/Project.js';
import { Site } from '../models/Site.js';
import { projectView } from '../views/projects/show.js';

export const ProjectController = {
  show(slug) {
    return projectView({ site: Site.get(), project: Project.find(slug) });
  },
};
