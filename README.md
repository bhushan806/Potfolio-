# Bhushan Patil — Personal Portfolio

Static personal site for Bhushan Patil (AI engineer and builder, founder of TruckNet AI). Built with plain HTML, CSS, and minimal vanilla JavaScript so it deploys directly from `main` to GitHub Pages with no build step or package manager required.

## Structure

- `index.html` — Semantic page markup, SEO/Open Graph tags, case studies, and inline SVG system diagrams
- `style.css` — 12-column CSS Grid, 8px spacing scale, light-first palette with `prefers-color-scheme: dark` support, and responsive rules (`360px` to `1440px+`)
- `script.js` — Subtle reduced-motion-safe hero entrance, screenshot slot fallback handling, and active nav section state
- `assets/profile-speaking.jpg` — Hero portrait photo
- `assets/favicon.svg` — Site icon
- `assets/projects/` — Project screenshots (`trucknet.jpg`, `fieldpulse.jpg`, `intelliconstruct.jpg`, `kisanmitra.jpg`)

## Local Preview

Serve the repository root with any static HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Editing Content

All copy lives directly in `index.html`. Edit sections semantically (`#about`, `#work`, `#journey`, `#skills`, `#contact`) without needing a build step.

## Swapping Project Screenshots & CV

Replace any of the project screenshot images inside `assets/projects/` keeping the same filenames:

- `assets/projects/trucknet.jpg`
- `assets/projects/fieldpulse.jpg`
- `assets/projects/intelliconstruct.jpg`
- `assets/projects/kisanmitra.jpg`

If a screenshot file is ever removed or missing, the slot automatically falls back to a clean placeholder frame.

To activate the quiet CV link in the footer, place a PDF at `assets/cv.pdf` (or remove the link in `<footer>` in `index.html` if not needed).
