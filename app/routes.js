// Maps each page of the site to the controller action that renders it.
import { HomeController } from './controllers/HomeController.js';
import { ProjectController } from './controllers/ProjectController.js';
import { Project } from './models/Project.js';

export function routes() {
  return new Map([
    ['index.html', () => HomeController.index()],
    ...Project.slugs().map((slug) => [`${slug}.html`, () => ProjectController.show(slug)]),
  ]);
}
