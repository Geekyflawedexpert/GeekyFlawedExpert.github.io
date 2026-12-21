# Abhav Singh — portfolio

A static portfolio for GitHub Pages. No build step or runtime dependencies.

## Preview

Run `python3 -m http.server 8000` from this directory, then open http://localhost:8000.

## Content

- `index.html`: biography, projects, experience, toolkit, and contact links.
- `styles.css`: responsive retro arcade design, pixel illustrations, optional animations, and print styles.
- `script.js`: accessible project filtering, motion preference, scroll progress, section navigation, a keyboard-accessible five-star mini game, and copyright year. All content and navigation remain available without JavaScript.
- `resume.pdf`: existing downloadable résumé. Replace this file when updating the résumé.
- `images/image.png`: existing portrait.

Project summaries were checked against the public Reroute, Startup-Outreach, and Cold_mailing READMEs on 21 December 2026. Planned features are identified as planned. Prior research and experience come from the existing portfolio; the Bank of Baroda entry records its start date without assuming the internship is still current.

Google Fonts are optional; system font fallbacks work if they are unavailable. The site uses no analytics, visitor counters, third-party JavaScript, or backend.

Deploy using the repository's existing GitHub Pages configuration (main branch, root).

Motion follows the system reduced-motion preference and can be disabled using the Motion button; the preference is stored locally when storage is available. The mini game uses no timer, sound, or external service.

Project cards open native modal briefings with keyboard focus management, Escape and backdrop dismissal, and source links where available. The heading button covers each card while repository links remain separate controls. Without JavaScript, card summaries and source links stay available.
