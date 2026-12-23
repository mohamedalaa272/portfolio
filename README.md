# mohamedalaa272.github.io — portfolio

Personal portfolio site for Mohamed Alaa, IT Help Desk Specialist.

Plain HTML, CSS and JavaScript. No framework, no build step, no external requests:
fonts are self-hosted in `fonts/`, the photo lives in `img/`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. All content lives here. |
| `styles.css` | All styling, including the visible grid and the print rules. |
| `script.js` | Optional extras only: highlights the current section in the nav and turns the contact form into a mailto link. The page works without it. |
| `cv.pdf` | The CV the Download button points at. |
| `cv.html` | Print source for `cv.pdf`. Regenerate with `google-chrome --headless --print-to-pdf=cv.pdf cv.html`. |
| `fonts/` | Barlow Condensed and IBM Plex Sans, self-hosted woff2. |
| `img/` | Profile photo, WebP with a JPEG fallback. |

## Editing

Open `index.html` in a browser to preview. Upload changed files to this repository and
GitHub Pages serves them from the `main` branch root.

To update the CV, edit `cv.html` and regenerate `cv.pdf` so the download matches the page.
