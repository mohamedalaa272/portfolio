# mohamedalaa272.github.io — portfolio

Personal portfolio site for Mohamed Alaa, IT Help Desk Specialist.

Plain HTML, CSS and JavaScript. No framework, no build step, no external requests:
the font is self-hosted in `fonts/`, the photo lives in `img/`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. All content lives here. |
| `styles.css` | All styling: the cream page, the white card, the type scale, the motion. |
| `script.js` | Optional extras only: highlights the current section in the nav and keeps the footer year current. The page works without it. |
| `cv.pdf` | The CV the Download buttons point at. |
| `cv.html` | Print source for `cv.pdf`. Regenerate with `google-chrome --headless --print-to-pdf=cv.pdf cv.html`. |
| `fonts/` | Bitter variable (self-hosted woff2) plus its OFL licence. |
| `img/` | Portrait, 800 × 800 JPEG, shown whole at the top of the card. |

## Layout

One white card on a cream page. The portrait runs full width at the top of the
card, then the name, the role, the icon links, the intro and the sections, all
on one spacing scale and one type scale. The card is 800 px wide on desktop.

## Editing

Open `index.html` in a browser to preview. Upload changed files to this repository and
GitHub Pages serves them from the `main` branch root.

To update the CV, edit `cv.html` and regenerate `cv.pdf` so the download matches the page.
