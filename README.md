# +togym — Gym Management SaaS

A React marketing site for +togym, a gym operations platform. The landing page turns the product story into a cinematic, scroll-driven journey, then presents an interactive dashboard preview built from individual React components.

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL when the development server starts. Create a production build with `npm run build`, or preview the build with `npm run preview`.

## Experience

- A pinned, 16-beat hero changes its copy as the visitor scrolls through the gym-management story.
- GSAP and ScrollTrigger choreograph the athlete artwork, purple pull trail, dashboard entrance, progress indicator, and transitions between story beats.
- The supplied GLB dumbbell is rendered with Three.js, responds to scroll progress, and loads when the 3D moment enters the story. A procedural dumbbell is used if the model cannot load.
- The white dashboard is made from React UI parts instead of a flattened screenshot. Its reporting-period buttons update sample revenue and check-in figures and the chart; the member search filters the example rows.
- Platform, feature, and contact sections continue the black, purple, and white-app visual system.
- The layout adapts to smaller screens and respects reduced-motion preferences.

## Product content

Dashboard names and figures are illustrative examples based on the supplied product reference, not live customer or account data. The request-demo link opens an email draft and is not connected to a booking service. No subscription prices are published.

## Project structure

- `src/App.jsx` — page composition.
- `src/components/HeroJourney.jsx` — pinned 16-scene scroll story.
- `src/components/DashboardPreview.jsx` — interactive dashboard, chart, and example member list.
- `src/components/DumbbellScene.jsx` — Three.js GLB scene and fallback model.
- `src/components/Sections.jsx` — platform, feature, workflow, contact, and footer sections.
- `src/styles.css` — theme, responsive layout, and dashboard styling.
- `assets/hero-character.png` — supplied isolated athlete artwork.
- `assets/togym-dumbbell.glb` — supplied 3D dumbbell model.

The page loads Barlow Condensed and DM Sans from Google Fonts; a connection is needed for those web fonts. The React, GSAP, and Three.js packages are installed through npm and bundled by Vite.
