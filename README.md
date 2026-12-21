# Abhav Singh | portfolio

A static portfolio for GitHub Pages. No build step or runtime dependencies.

## Preview

Run `python3 -m http.server 8000` from this directory, then open http://localhost:8000.

## Content

- `index.html`: biography, projects, experience, toolkit, and contact links.
- `styles.css`: responsive retro arcade design, pixel illustrations, optional animations, and print styles.
- `script.js`: accessible project filtering, motion preference, scroll progress, section navigation, a keyboard and touch star game with a shared map sprite, and copyright year. All content and navigation remain available without JavaScript.
- `resume.pdf`: existing downloadable résumé. Replace this file when updating the résumé.
- `images/image.png`: existing portrait.

Project summaries were checked against the public Reroute, Startup-Outreach, and Cold_mailing READMEs on 21 December 2026. Planned features are identified as planned. Prior research and experience come from the existing portfolio; the Bank of Baroda entry records its start date without assuming the internship is still current.

Google Fonts are optional; system font fallbacks work if they are unavailable. The site uses no analytics, visitor counters, third-party JavaScript, or backend.

Deploy using the repository's existing GitHub Pages configuration (main branch, root).

Motion follows the system reduced-motion preference and can be disabled using the Motion button; the preference is stored locally when storage is available. The mini game uses no timer, sound, or external service.

Project cards open native modal briefings with keyboard focus management, Escape and backdrop dismissal, and source links where available. The heading button covers each card while repository links remain separate controls. Without JavaScript, card summaries and source links stay available.

## Visuals and playable notes

`playground.js` renders six small educational demos in the main-page arcade and project panels: an alternative-action chooser, fictional company deduplication/filtering, a preset email draft, a pooled versus within-bank plot, long call/put expiry payoffs, and a deterministic two-step route choice. They make no network requests and do not run the original applications or reproduce research findings. Sample data and limitations are labelled in the interface.

`assets/projects/reroute-*.jpg` are actual screenshots of the public Reroute app run locally with sample intake answers, captured 21 December 2026. The five SVG covers are original concept illustrations, not screenshots. Screenshot selection and full-size links are available in the Reroute panel. Longer notes in each panel are expandable.

The desktop project layout uses unequal spans, staggered positions, and slight cartridge rotations. Tablet offsets are smaller; mobile returns to a single readable column.
