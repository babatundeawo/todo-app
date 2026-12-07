<h1 align="center">Doable</h1>
<p align="center">A calm, private to-do list that works offline and installs like an app.</p>

<p align="center">
  <a href="https://github.com/babatundeawo/todo-app/actions/workflows/deploy.yml"><img alt="Deploy" src="https://github.com/babatundeawo/todo-app/actions/workflows/deploy.yml/badge.svg"></a>
</p>

<p align="center"><a href="https://babatundeawo.github.io/todo-app/">Live site</a> · <a href="https://github.com/babatundeawo/todo-app/issues">Report an issue</a></p>

## About

Doable does one job well: add tasks, tick them off, delete them. Tasks are stored only in your browser. Nothing is uploaded.

## Features

- Add, complete and delete tasks, with undo on delete
- Filter by All, To do and Done; clear completed in one tap
- Progress ring that fills as you finish tasks
- Light and dark themes, remembered between visits
- Installable on Android and iOS; works offline
- Keyboard accessible, with visible focus and reduced-motion support

## Tech stack

Plain HTML, CSS and JavaScript. No framework, no build step, no third-party requests. Deployed with GitHub Actions to GitHub Pages.

## Project structure

```
site/        The published website
  index.html, styles.css, app.js, theme.js
  sw.js, manifest.webmanifest, offline.html, 404.html
  icons/     App and favicon icons
docs/        Deployment guide
.github/     Deploy workflow and Dependabot config
```

## Security

No accounts, no server, no secrets. See the Content Security Policy in `site/index.html`.
