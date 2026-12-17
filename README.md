# +togym — Gym Management Marketing Site

An animated marketing website for **+togym**, a gym management SaaS platform. It introduces the product, shows a sample gym dashboard, and guides gym owners toward a product walkthrough.

## What the site does

- Presents +togym with a responsive landing page, brand styling, and a dark theme with a light-theme option.
- Shows the platform's core workflows: member management, check-ins, billing, class scheduling, trainer activity, and business reporting.
- Uses a three-step, scroll-driven product story to connect the page copy to a full dashboard preview.
- Adds GSAP and ScrollTrigger transitions, scroll progress, and reveal animations. Reduced-motion preferences are respected.
- Displays the supplied athlete cutout in the hero and an interactive, auto-rotating 3D dumbbell near the final call to action.
- Includes pricing information as a walkthrough request rather than publishing fixed plan prices.
- Uses illustrative dashboard figures to demonstrate the product; replace them with approved production data before launch.

## Run the site

This is a static site with no build step or package installation required. Open `index.html` directly for a local preview, or publish the repository root to GitHub Pages or another static host.

The page loads GSAP, ScrollTrigger, the `<model-viewer>` component, and web fonts from CDNs. An internet connection is needed for those external resources. The 3D model is in `assets/togym-dumbbell.glb`; `assets/togym-dumbbell-data.js` provides the local-file preview fallback.

## Main files

- `index.html` — page content, navigation, product story, pricing, and calls to action.
- `styles.css` — responsive layout, dark and light themes, typography, and animation styling.
- `app.js` — theme toggle, mobile navigation, scroll state, GSAP animations, and 3D model loading.
- `assets/` — logos, dashboard preview, athlete imagery, and the 3D model.

## Before launch

- Replace the sample dashboard metrics and member details with approved, accurate product data.
- Set the recipient in the walkthrough `mailto:` links in `index.html`.
- Confirm that the external CDN resources and the model asset are available on the chosen host.
