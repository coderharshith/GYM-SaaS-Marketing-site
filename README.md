# +togym — Gym Management Platform

A single-page marketing experience for +togym, a gym management SaaS platform. The site introduces a connected workspace for membership records, check-ins, billing and dues, class schedules, trainer operations, and business reporting. It uses the supplied dashboard and brand assets to present the product without changing the four-scene editorial layout.

## Preview locally

The site is static and has no build step or package installation. From this folder, start a local server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The page loads its 3D viewer from Google's model-viewer CDN, so an internet connection is needed for the dumbbell to render. The GLB model and the other visual assets are served locally.

## Experience

- Four viewport-sized scenes tell the product story: gym operations, a dashboard walkthrough, platform capabilities, and a demo call to action.
- Wheel, trackpad, keyboard, touch, and navigation controls move between scenes with eased, one-scene-at-a-time transitions.
- Large section words enter and leave in staggered vertical strips. The hero adds an animated athlete reveal and subtle scroll parallax.
- The dashboard screenshot fades into the walkthrough scene; the capability scene adds a dashboard visual and staged feature copy.
- The final scene loads and slowly rotates the supplied 3D dumbbell model, with a gentle floating motion and an animated example member count.
- The responsive layout uses separate measured layouts for landscape and portrait screens. Reduced-motion preferences skip the entrance and scroll-tween effects.
- Inter and Inter Tight are embedded in `index.html`; the +togym wordmark, athlete, dashboard, and model are stored in `assets/`.

## Product content

The page describes +togym as a gym operations workspace and highlights the product areas visible in the supplied dashboard: member profiles and plans, attendance, capacity, revenue, dues, trainer activity, schedules, and reports. The dashboard image and displayed figures are illustrative product-demo content; they are not live customer or account data. The request-demo action opens a prefilled email draft and is not connected to a booking service.

## Project files

- `index.html` — page markup, embedded styles, responsive positioning, and interaction/animation code.
- `assets/togym-logo-dark.png` — wordmark for the warm light canvas.
- `assets/hero-character.png` — supplied isolated athlete used in the hero.
- `assets/togym-dashboard-overview.png` — supplied gym dashboard demo image.
- `assets/togym-dumbbell.glb` — supplied rotating 3D dumbbell model.
- `README.md` — project overview and preview instructions.
