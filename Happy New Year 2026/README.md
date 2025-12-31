
# Happy New Year 2026 — Animated Celebration

A small, lightweight web page that shows an animated transition from 2025 to 2026 with glowing text, a celebratory message, and confetti/sparkle effects.

## Files

- `index.html` — the page markup (Hindi language declared).
- `styles.css` — styles, animations and responsive rules.
- `script.js` — confetti, sparkle and burst animation logic.

## Run locally

1. Open `index.html` in your browser (double-click or drag into a browser window).
2. Or serve the folder and visit `http://localhost:8000` (recommended for some browsers):

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Quick customization

- Change the displayed year: edit the elements in `index.html` (`#year2025`, `#year2026`).
- Confetti colors: modify the `colors` array in `script.js`.
- Timings: adjust CSS animation delays in `styles.css` (for `#year2025`, `#year2026`, and `.message`) and the timeouts in `script.js`.
- Particle sizes/speeds: edit values inside `script.js` (velocity, count, distances).

## Mobile & accessibility

The page includes basic responsive rules in `styles.css` via media queries for smaller screens. The content is visual-first; add ARIA attributes or text alternatives if you need improved accessibility.

## Credits

- Google Fonts: Playfair Display & Montserrat (used via `index.html`).
- Font Awesome icons (loaded via CDN in `index.html`).

## License

MIT — feel free to reuse and modify for personal or educational projects.

---

Enjoy and Happy New Year!
