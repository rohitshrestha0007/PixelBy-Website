# PIXELBY website

**Your Idea, Our Design.** The website of PIXELBY, a digital marketing and creative agency in Kathmandu, Nepal.

A fast, single-page website built with plain HTML, CSS and JavaScript. No framework and no build step: upload the files and it works.

## Folder structure

```
pixelby-website/
├── index.html                 All page content (every page lives here; the router shows one at a time)
├── css/
│   ├── fonts.css              Self-hosted font definitions
│   ├── base.css               Core design system: layout, components, forms, accordion, packages, team cards
│   ├── bento.css              Bento grid look: tiles, header capsule, hero, buttons, typography
│   └── glass.css              Glass effects and motion: frosted tiles, liquid glass, stacking cards, gallery, search
├── js/
│   ├── boot.js                Runs first: enables scripted styles, plays the logo intro once per visit
│   ├── router.js              Page navigation from the #hash, with smooth page transitions
│   ├── main.js                Menus, reveals, accordion, work filter, lightbox, package builder, team cards, cursor
│   ├── effects.js             Glass reflections, headline reveals, count-up, stacking cards, gallery, quick search
│   └── logo3d.js              Interactive 3D logo (bundled three.js), loaded only when needed
├── assets/
│   ├── fonts/                 Space Grotesk, Inter, JetBrains Mono, Silkscreen (woff2)
│   └── images/
│       ├── brand/             Logos and favicon
│       ├── packages/          Package posters
│       ├── work/              Portfolio designs (client details blurred)
│       └── blog/              Article cover images
└── .nojekyll                  Tells GitHub Pages to serve the files as they are
```

## Publish on GitHub Pages

1. Open the repository on GitHub, for example `p1xelby/pixelby.github.io`.
2. Click **Add file > Upload files**.
3. Drag in **everything inside** the `pixelby-website` folder: `index.html`, `README.md`, `.nojekyll` and the `css`, `js` and `assets` folders. Keep the folder structure as it is.
4. Click **Commit changes**.
5. In **Settings > Pages**, make sure the source is the `main` branch, root folder.
6. Wait 1 to 2 minutes, then refresh the site with `Ctrl + F5`.

> `.nojekyll` starts with a dot, so some computers hide it. If you cannot see it, GitHub still works without it.

Using Git instead:

```bash
git clone https://github.com/p1xelby/pixelby.github.io.git
# copy the contents of pixelby-website into the cloned folder, then:
git add .
git commit -m "Split website into organised files"
git push
```

## Preview on your computer

Opening `index.html` by double-clicking mostly works, but the 3D logo and some browser features need a real web address. Run a small local server in this folder instead:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Editing tips

| I want to change... | Edit this file |
|---|---|
| Text, prices, services, team, articles | `index.html` (search for the text) |
| Colours | `css/base.css` (top `:root` block) and `css/bento.css` |
| Glass strength or animations | `css/glass.css` |
| Add a portfolio design | Put the image in `assets/images/work/`, then copy one `<figure class="project-card work-item">` block in `index.html` and change the image path, caption and category |

## Features

- Bento grid layout with frosted and liquid glass effects (liquid glass in Chrome and Edge, frosted elsewhere)
- Smooth page transitions, headline reveals, count-up numbers, scroll animations
- Stacking service cards and a pinned horizontal work gallery
- Quick search: press `Ctrl + K` or `/`
- Interactive 3D logo, work filter with lightbox, package price builder, team flip cards, FAQ accordion
- Respects "reduce motion" and "reduce transparency" settings; keyboard and screen reader friendly
