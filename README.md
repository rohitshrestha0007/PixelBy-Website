# PIXELBY Website

**Your Idea, Our Design.**

The official website of **PIXELBY**, a digital marketing and creative agency based in Kathmandu, Nepal.

**Live website:** <https://p1xelby.github.io/pixelby.github.io/>

**Designed and developed by Rohit.**

---

## Table of contents

1. [What this website is for](#1-what-this-website-is-for)
2. [Credits](#2-credits)
3. [Features](#3-features)
4. [Technology used](#4-technology-used)
5. [Project structure](#5-project-structure)
6. [How the files are bound together](#6-how-the-files-are-bound-together)
7. [Setup: publishing on GitHub Pages](#7-setup-publishing-on-github-pages)
8. [Proof: checking that every file is live](#8-proof-checking-that-every-file-is-live)
9. [Preview on your own computer](#9-preview-on-your-own-computer)
10. [Updating the website](#10-updating-the-website)
11. [Troubleshooting](#11-troubleshooting)
12. [Browser support and accessibility](#12-browser-support-and-accessibility)
13. [Copyright](#13-copyright)

---

## 1. What this website is for

PIXELBY helps startups, entrepreneurs, small businesses and established brands stand out online through strategy, design and content. This website is the agency's online home. It lets visitors:

- **Learn about PIXELBY:** who the agency is, its mission, vision and values.
- **Explore the services:** Digital Marketing, Social Media Management, Graphic Design and Branding, Content Creation, and Video Production, each with clear deliverables.
- **Compare packages and prices:** monthly packages for education consultancies (Graphics Design Package, Content Growth Package), video packages, and a **price builder** that calculates a custom quote.
- **See real work:** a portfolio of social media designs created for education clients. Client names, logos, contact details and students' faces are **blurred to protect their privacy**.
- **Understand the process:** a clear seven-step way of working (Discover, Research, Strategize, Create, Review, Execute, Optimize).
- **Read insights:** articles on marketing goals, social media, branding and content planning.
- **Get in touch:** by email or Instagram, with answers to common questions.

---

## 2. Credits

| Role | Person |
|---|---|
| Website design (UI and UX) | **Rohit** |
| Front-end development (HTML, CSS, JavaScript) | **Rohit** |
| Glass effects, animations and interactive features | **Rohit** |
| 3D logo integration | **Rohit** |
| Deployment on GitHub Pages | **Rohit** |

All design and development work on this website was carried out by **Rohit**, and credit for the website belongs to Rohit.

The PIXELBY name, logo and the portfolio designs belong to PIXELBY.

---

## 3. Features

**Design**
- Modern **bento grid** layout: content is arranged in rounded tiles of different sizes.
- **Glass effects:** frosted see-through tiles, light-catching glass edges, a reflection that follows the mouse, and a **liquid glass** header that bends the content behind it (Chrome and Edge).
- A slowly moving purple colour background that the glass blurs.
- Dark theme in PIXELBY's brand colours: black `#09090D`, purple `#7625E8`, light purple `#A66AFF` and yellow `#FFC93C`.

**Animations**
- Logo intro with a camera "flash" on the first visit.
- Smooth page transitions between pages.
- Headlines that slide up word by word.
- Numbers and prices that count up.
- Tiles that grow into place while scrolling.
- **Stacking service cards** on the Services page (desktop).
- **Pinned horizontal work gallery** on the home page (swipe on phones).
- Pixel particles that follow the cursor in key areas.

**Interactive features**
- **Quick search:** press `Ctrl + K` (or `Cmd + K` on Mac, or `/`) to search pages, services, packages, articles and contact actions.
- Interactive **3D logo**: drag to rotate, click to spin.
- **Work filter** by category, with a full-size image viewer.
- **Package price builder** with a live total.
- **Team flip cards** and an **FAQ accordion**.
- Copy-email button, floating Instagram button and a "back to top" button with a scroll progress ring.

---

## 4. Technology used

| Part | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (Grid, Flexbox, custom properties, `backdrop-filter`, scroll-driven animations, View Transitions) |
| Behaviour | Plain JavaScript (no framework, no build step) |
| 3D logo | three.js (bundled into one file) |
| Liquid glass | SVG displacement filter |
| Fonts | Space Grotesk, Inter, JetBrains Mono, Silkscreen (self-hosted `.woff2`) |
| Images | WebP and SVG |
| Hosting | GitHub Pages |

Because there is no framework or build step, the website works as soon as the files are uploaded.

---

## 5. Project structure

```
pixelby.github.io/                      (repository root)
│
├── index.html                          All page content: Home, Services, Packages, Work, About,
│                                       Industries, Process, Team, Insights, Contact, FAQ, legal pages
├── README.md                           This file
├── .nojekyll                           Tells GitHub Pages to serve every file exactly as it is
│
├── css/
│   ├── fonts.css                       Font definitions (points to assets/fonts/)
│   ├── base.css                        Core design system: layout, cards, forms, packages, team cards
│   ├── bento.css                       Bento look: tiles, header capsule, hero, buttons, typography
│   └── glass.css                       Glass effects, animations, gallery, stacking cards, search box
│
├── js/
│   ├── boot.js                         Runs first: switches on scripted styles, plays the logo intro once
│   ├── router.js                       Shows one page at a time from the address (#services, #work ...)
│   ├── main.js                         Menu, reveals, accordion, work filter, lightbox, price builder,
│   │                                   team cards, cursor, and loads the 3D logo when needed
│   ├── effects.js                      Glass reflections, headline reveals, count-up, stacking cards,
│   │                                   horizontal gallery, quick search, pixel particles
│   └── logo3d.js                       Interactive 3D logo (loaded only when the device supports it)
│
└── assets/
    ├── fonts/
    │   ├── inter-variable.woff2
    │   ├── space-grotesk-variable.woff2
    │   ├── jetbrains-mono-400.woff2
    │   ├── jetbrains-mono-500.woff2
    │   └── silkscreen-400.woff2
    └── images/
        ├── brand/                      favicon.png, logo-full.webp, logo-hero.webp, logo-small.webp
        ├── packages/                   graphics-design-package-poster.webp,
        │                               content-growth-package-poster.webp,
        │                               visual-content-packages-poster.webp
        ├── blog/                       article-cover-1.svg ... article-cover-5.svg
        └── work/
            ├── study-abroad/           14 portfolio designs (client details blurred)
            └── education-counselling/  4 portfolio designs (client details blurred)
```

**Total:** 1 HTML file, 4 CSS files, 5 JavaScript files, 5 fonts and 30 images.

---

## 6. How the files are bound together

`index.html` is the centre of the website. It connects ("binds") every other file using **relative paths**, meaning paths that start from where `index.html` sits.

```
                           index.html
                               │
     ┌─────────────────────────┼──────────────────────────────┐
     │ in <head>               │ in <body>                    │ at the end of <body>
     ▼                         ▼                              ▼
 js/boot.js              assets/images/...              js/router.js
 css/fonts.css ──► assets/fonts/*.woff2                 js/main.js ──► js/logo3d.js
 css/base.css                                           js/effects.js
 css/bento.css
 css/glass.css
```

### 6.1 Stylesheets (in `<head>`)

```html
<script src="js/boot.js"></script>
<link rel="stylesheet" href="css/fonts.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/bento.css">
<link rel="stylesheet" href="css/glass.css">
```

**The order matters.** Each stylesheet builds on the one before it:
`fonts.css` → `base.css` (core design) → `bento.css` (new look) → `glass.css` (glass and motion).

### 6.2 Fonts (inside `css/fonts.css`)

```css
@font-face {
  font-family: 'Inter';
  src: url('../assets/fonts/inter-variable.woff2') format('woff2');
}
```

`../` means "go up one folder". `fonts.css` is inside `css/`, so it goes up to the root and then into `assets/fonts/`.

### 6.3 Images (inside `index.html`)

```html
<img src="assets/images/brand/logo-hero.webp" alt="PIXELBY logo ...">
<button data-lightbox="assets/images/work/study-abroad/study-in-japan.webp">...</button>
```

`src` shows the image on the page. `data-lightbox` is the full-size image opened by the image viewer.

### 6.4 Scripts (at the end of `<body>`)

```html
<script src="js/router.js"></script>
<script src="js/main.js"></script>
<script src="js/effects.js"></script>
```

They load at the end so the page content appears first.
- `router.js` must come before `main.js`, because the other scripts react to page changes.
- `main.js` loads `js/logo3d.js` by itself, only on devices that support 3D (WebGL).

### 6.5 The golden rule

> **Every file must be in exactly the folder shown in Section 5, with exactly the same name.**
> GitHub Pages is **case-sensitive**: `Logo-Hero.webp` and `logo-hero.webp` are different files. If a file sits in the wrong folder, the link breaks and that part of the site will not show.

---

## 7. Setup: publishing on GitHub Pages

These steps assume the files are uploaded **one by one** through the GitHub website.

### Step 1: Open the repository

Go to <https://github.com/p1xelby/pixelby.github.io> and make sure you are signed in with an account that can edit it.

### Step 2: Upload the root files

1. Click **Add file > Upload files**.
2. Upload `index.html`, `README.md` and `.nojekyll`.
3. Click **Commit changes**.

> `.nojekyll` is an empty file whose name starts with a dot, so your computer may hide it. If it will not upload, create it on GitHub: **Add file > Create new file**, type `.nojekyll` as the name, leave it empty, and commit.

### Step 3: Create folders and upload files into them

GitHub has no "new folder" button. **A folder is created by typing its name with a `/` in the file name.**

**Method A: upload into a folder**
1. Click **Add file > Create new file**.
2. In the name box, type `css/` (the slash turns `css` into a folder), then type a temporary name such as `temp.txt`, and commit.
3. Open the new `css` folder, click **Add file > Upload files**, and upload `fonts.css`, `base.css`, `bento.css` and `glass.css`.
4. Delete `temp.txt` afterwards.

**Method B: drag whole folders (fastest)**
Drag the `css`, `js` and `assets` folders straight from your computer into the **Upload files** page. GitHub keeps the folder structure automatically.

Repeat until every file is in its correct place:

| Upload these files | Into this folder |
|---|---|
| `index.html`, `README.md`, `.nojekyll` | repository root |
| `fonts.css`, `base.css`, `bento.css`, `glass.css` | `css/` |
| `boot.js`, `router.js`, `main.js`, `effects.js`, `logo3d.js` | `js/` |
| the 5 `.woff2` font files | `assets/fonts/` |
| `favicon.png`, `logo-full.webp`, `logo-hero.webp`, `logo-small.webp` | `assets/images/brand/` |
| the 3 package poster `.webp` files | `assets/images/packages/` |
| `article-cover-1.svg` to `article-cover-5.svg` | `assets/images/blog/` |
| the 14 study abroad designs | `assets/images/work/study-abroad/` |
| the 4 education counselling designs | `assets/images/work/education-counselling/` |

### Step 4: Switch on GitHub Pages

1. Open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait 1 to 2 minutes. GitHub shows the address of the live site.

### Step 5: Open the live site

Visit <https://p1xelby.github.io/pixelby.github.io/> and press `Ctrl + F5` to load the newest version.

---

## 8. Proof: checking that every file is live

**Live website:** <https://p1xelby.github.io/pixelby.github.io/>

Each file below should open in the browser. A file that shows **404** is missing or in the wrong folder.

**Stylesheets**
- <https://p1xelby.github.io/pixelby.github.io/css/fonts.css>
- <https://p1xelby.github.io/pixelby.github.io/css/base.css>
- <https://p1xelby.github.io/pixelby.github.io/css/bento.css>
- <https://p1xelby.github.io/pixelby.github.io/css/glass.css>

**Scripts**
- <https://p1xelby.github.io/pixelby.github.io/js/boot.js>
- <https://p1xelby.github.io/pixelby.github.io/js/router.js>
- <https://p1xelby.github.io/pixelby.github.io/js/main.js>
- <https://p1xelby.github.io/pixelby.github.io/js/effects.js>
- <https://p1xelby.github.io/pixelby.github.io/js/logo3d.js>

**Sample assets**
- <https://p1xelby.github.io/pixelby.github.io/assets/fonts/inter-variable.woff2>
- <https://p1xelby.github.io/pixelby.github.io/assets/images/brand/logo-hero.webp>
- <https://p1xelby.github.io/pixelby.github.io/assets/images/work/study-abroad/study-in-japan.webp>

**Pages of the live site**
- Home: <https://p1xelby.github.io/pixelby.github.io/#home>
- Services: <https://p1xelby.github.io/pixelby.github.io/#services>
- Packages: <https://p1xelby.github.io/pixelby.github.io/#packages>
- Work: <https://p1xelby.github.io/pixelby.github.io/#work>
- Team: <https://p1xelby.github.io/pixelby.github.io/#team>
- Contact: <https://p1xelby.github.io/pixelby.github.io/#contact>

### Check everything at once

1. Open the live site in Chrome.
2. Press `F12` to open **Developer Tools** and choose the **Network** tab.
3. Press `Ctrl + F5` to reload.
4. Every file should show status **200**. Any line in red with **404** is a file to fix.

---

## 9. Preview on your own computer

Double-clicking `index.html` mostly works. However, the 3D logo and some browser features need a real web address, so a small local server is better:

```bash
# inside the folder that contains index.html
python -m http.server 8000
```

Then open <http://localhost:8000>. Press `Ctrl + C` in the terminal to stop it.

---

## 10. Updating the website

| I want to change... | Edit this |
|---|---|
| Text, prices, services, articles, team | `index.html` (use `Ctrl + F` to find the text) |
| Brand colours | the `:root` block at the top of `css/base.css` and `css/bento.css` |
| Glass strength, blur or animations | `css/glass.css` |
| Quick search or gallery behaviour | `js/effects.js` |
| Add a portfolio design | Put the image in `assets/images/work/...`, copy one `<figure class="project-card work-item">` block in `index.html`, then change its image path, caption and category |

To edit a file on GitHub: open it, click the **pencil icon**, make the change and click **Commit changes**. The live site updates within 1 to 2 minutes.

---

## 11. Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| The page shows plain text with no design | CSS files are missing or not in `css/` | Check the stylesheet links in Section 8 |
| Images are missing | Wrong folder or a different upper/lower case name | Compare with the table in Step 3 |
| Fonts look plain | `.woff2` files are not in `assets/fonts/` | Check the font link in Section 8 |
| Menu, search or animations do not work | A file in `js/` is missing | Check the script links in Section 8 |
| 3D logo does not appear | `js/logo3d.js` is missing, or the device has no WebGL | The normal logo image shows instead; this is expected on some devices |
| Old version still shows | Browser cache | Press `Ctrl + F5`, or wait a few minutes for GitHub Pages |
| Whole site shows 404 | GitHub Pages is off, or `index.html` is not in the root | Repeat Step 4 |

---

## 12. Browser support and accessibility

- Works in current **Chrome, Edge, Firefox and Safari**, on desktop and mobile.
- **Liquid glass** needs Chrome or Edge. Other browsers show frosted glass instead.
- **Smooth page transitions** need a modern browser. Older browsers use a simple shutter effect.
- Respects **"reduce motion"** (calm version with simple fades) and **"reduce transparency"** (solid tiles instead of glass).
- Keyboard friendly: skip link, visible focus outlines, and a quick search that works fully with the keyboard.
- Screen reader friendly: descriptive image text, labelled buttons and correct heading order.
- Phones use lighter blur effects to keep scrolling smooth.

---

## 13. Copyright

© 2026 PIXELBY. All rights reserved.

Website designed and developed by **Rohit**.
