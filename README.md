# Spandan Patel - Portfolio

My portfolio website: https://spandan-patel.github.io

It uses an MVC structure. GitHub builds it into plain HTML files and publishes it on every push to `main`. It needs Node.js 20 or newer. Run `npm install` once after cloning.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Preview at http://localhost:3000. Refresh the page to see changes. |
| `npm run build` | Checks that the site builds, and writes the pages to `dist/`. Optional, GitHub does this on every push. |

## Structure

```
data/               Content: text, jobs, projects and code snippets
app/
  models/           Load the content from data/
  views/            HTML templates
  controllers/      Pass model data to a view
  core/             Helpers: escaping, code highlighting, file reading
  routes.js         Which controller renders which page
assets/             CSS, JavaScript, images, video and resume
build.js            Writes the .html files to dist/ (not committed)
server.js           Local preview
.github/workflows/  Builds and publishes the site on GitHub
```

## Common edits

| Change | Where |
|---|---|
| Remove a job from the timeline | Delete its `{ ... }` entry in `data/experience.json`, or add `"visible": false` to hide it |
| Add an image to a job | Put it in `assets/img/` and add `"image": "file-name.png"` to the job in `data/experience.json` |
| About text, job titles, skills, contact links, resume file | `data/site.json` |
| Colour theme | `theme` in `data/site.json`: blue, ocean, forest, sunset, purple, rose, amber, teal, indigo or sand |
| Edit a project | `data/projects/<name>.json`, with its code in `data/snippets/<name>/` |
| Add a project | Add a new file to `data/projects/`. `my-game.json` becomes `my-game.html`. |
| Add a tool icon | `data/tools.json`, with an `icon` name from [Iconify](https://icon-sets.iconify.design) (`devicon`, `logos` or `simple-icons` set) or a short text `badge` |

## Text formatting

These work in the about text (`data/site.json`) and in project paragraphs and lists:

| Write | Result |
|---|---|
| `<bold>text</bold>` | Bold text |
| `<themeColor>text</themeColor>` | Text in the theme colour |
| `[text](https://...)` | Link |

To support a new tag, add it to `STYLE_TAGS` in `app/core/html.js`.

`%f` in the about text shows the years of experience, calculated from the visible jobs in `data/experience.json`. Dates must look like `September 2026` or `Present`. Overlapping jobs count once, and gaps between jobs do not count.

## Dark mode

The button in the bottom right corner switches dark mode on and off, and the browser remembers the choice. Its colours are built from the current colour theme in the "Dark mode" part of `assets/css/styles.css`, so it works with every theme.

## Publishing

Push to `main`. The progress is in the Actions tab on GitHub. This needs one setting, once: **Settings > Pages > Source > GitHub Actions**.
