# Bhushan Patil — Personal Portfolio

Static personal site for Bhushan Patil (AI engineer and builder, founder of TruckNet AI). Built with plain HTML, CSS, and minimal vanilla JavaScript so it deploys directly from `main` to GitHub Pages with no build step or package manager required.

## Structure

- `index.html` — Semantic page markup, SEO/Open Graph tags, case studies, and inline SVG system diagrams
- `style.css` — 12-column CSS Grid, 8px spacing scale, light-first palette with `prefers-color-scheme: dark` support, and responsive rules (`360px` to `1440px+`)
- `script.js` — Subtle reduced-motion-safe hero entrance, screenshot slot fallback handling, and active nav section state
- `assets/profile-speaking.jpg` — Hero portrait photo
- `assets/favicon.svg` — Site icon
- `assets/projects/` — Directory for real project screenshots (`trucknet.png`, `fieldpulse.png`, `intelliconstruct.png`, `kisanmitra.png`)

## Local Preview

Serve the repository root with any static HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Editing Content

All copy lives directly in `index.html`. Edit sections semantically (`#about`, `#work`, `#journey`, `#skills`, `#contact`) without needing a build step.

## Swapping Project Screenshots & CV

Save landscape PNG screenshots (16:10 aspect ratio recommended, e.g. `1600×1000`) inside `assets/projects/` with these filenames:

- `assets/projects/trucknet.png`
- `assets/projects/fieldpulse.png`
- `assets/projects/intelliconstruct.png`
- `assets/projects/kisanmitra.png`

Then add each added filename (for example `"trucknet.png"`) to `assets/projects/manifest.json`. Keeping unpopulated slots out of `manifest.json` prevents 404 console errors while preserving clean fallback frames until your screenshots are ready.

To activate the quiet CV link in the footer, place a PDF at `assets/cv.pdf` (or remove the link in `<footer>` in `index.html` if not needed).
