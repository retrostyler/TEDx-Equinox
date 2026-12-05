# TEDx Equinox — Event landing page prototype

A static frontend exercise for a 2023 TEDx event-themed landing page. This is historical portfolio work, not an official or current event announcement.

## What it demonstrates

- Responsive layout using HTML and CSS media queries.
- Lightweight vanilla JavaScript interactions: event countdown and carousel navigation.
- Typography, event branding and social navigation.

## Run locally

Open `index.html` in a browser, or serve the project from its root:

```bash
python -m http.server 8000
```

Open http://localhost:8000. No application dependencies or backend are required; the original page references externally hosted fonts and icons.

## Maintenance

The historical countdown is clamped at zero and stops after the event, rather than running a zero-delay interval or displaying negative time. The prototype includes placeholder content and is not a production registration system.

## Repository layout

- `index.html` — page structure
- `styles.css` — layout and responsive styling
- `app.js` — countdown and navigation
- `images/` — original project assets

TEDx branding and third-party assets belong to their respective owners. This repository is a project showcase, not a claim of affiliation or endorsement.
