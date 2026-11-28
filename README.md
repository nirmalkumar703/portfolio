# Nirmalkumar V: Portfolio Website

A single-page portfolio built with plain HTML, CSS and JavaScript. No frameworks, no build step.

## Open the site

Double-click `index.html`. It opens in your browser with no server needed.

## Add your files

| File | What to do |
| --- | --- |
| `assets/resume.pdf` | Put your resume PDF here with exactly this name. The "Download resume" button points to it. |
| `assets/images/profile.jpg` | Put a square photo here. Until it exists, the hero shows an "NV" initials box. |

## Replace the placeholders

Search `index.html` for square brackets `[ ]`. These are the values still missing:

1. **Experience:** `[ADD 1 TO 2 LINES ON WHAT YOU DID]` under Google Student Ambassador.

Each project's "Know more" button opens its own page (`project-*.html`). "More projects" opens `more-projects.html`. "More certificates" opens `more-certificates.html`. Each "View certificate" button opens a `certificate-*.html` page showing the file from `assets/certificates/`. "View resume" opens `resume.html`, which embeds `assets/resume.pdf` (phones show `assets/resume.png` instead, so re-export that image if you replace the resume).

Two project demos say "Live demo: soon". When a demo is ready, replace that `<span class="link link--pending">` with:

```html
<a class="link" href="YOUR-DEMO-URL" target="_blank" rel="noopener noreferrer">Live demo</a>
```

## Change a color

Open `css/style.css` and edit the variables at the top, in `:root`. Each color is defined once and used everywhere else through `var(--name)`.

## Deploy for free

**GitHub Pages**
1. Push the `portfolio` folder contents to a GitHub repository.
2. Go to Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
4. Your site appears at `https://<your-username>.github.io/<repo-name>/` after a minute or two.

**Netlify**
1. Sign in at netlify.com and choose "Add new site", then "Deploy manually".
2. Drag the `portfolio` folder onto the page.
3. Netlify gives you a live link right away.
