# Ovra

An editorial product landing page for Ovra, a fictional ceramic pendant lamp. The page tells the product story through a sequence of four full-screen scenes: the lamp and price, the design concept, the construction and specifications, and the preorder call to action.

## Preview locally

This is a static site with no build step or package installation. Open index.html directly in a browser to preview it.

If you prefer a local web server and have Python installed, run this from the project directory:

~~~bash
python -m http.server 8000
~~~

Then open [http://localhost:8000](http://localhost:8000). The artwork is loaded from the image URLs specified in the project brief through the Higgsfield image resizer, so the browser needs an internet connection to display the lamp renders. Inter and Inter Tight are embedded in index.html.

## Experience

- Four viewport-sized scenes with custom one-section navigation instead of native page scrolling.
- Wheel, trackpad, keyboard, and touch input with queued section steps and eased transitions.
- The hero introduces the wordmark in staggered vertical strips, then drops in four ceramic lamp finishes on their cords.
- Giant section words assemble and leave in staggered strips using the Web Animations API.
- A measured, responsive layout adapts between the 1440 × 810 landscape frame and 390 × 844 portrait frame.
- The exploded lamp scene presents product construction details and six concise specifications.
- The final scene counts the displayed price down to $249 and invites visitors to preorder.
- Reduced-motion preferences skip the entrance, strip, stagger, and scroll-tween effects.
- Shared logo, social marks, buttons, line-art lamps, and cords are drawn with inline SVG and CSS.

## Structure

- index.html — the complete page, including its styles, layout, section input, and animation logic.
- README.md — project overview and local run instructions.

## Notes

Ovra is a visual product concept. The preorder price and technical specifications are presentation content for this landing-page prototype and are not connected to a checkout or inventory service.
