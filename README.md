# Frontend Mentor - Results Summary Component

A responsive Results Summary Component built with semantic HTML5, CSS3, and Vanilla JavaScript for the [Frontend Mentor Results summary component challenge](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV).

## Overview

This component presents a user's overall test result alongside a dynamic breakdown across four categories (**Reaction**, **Memory**, **Verbal**, and **Visual**). It adapts smoothly from a vertically stacked mobile view to a centered two-column card layout on desktop screens and dynamically populates scores, icons, and the rounded average score from `data.json`.

### Screenshots

#### Desktop Design (`1440px`)

![Desktop design preview](./design/desktop-design.jpg)

#### Active / Hover State

![Active state preview](./design/active-states.jpg)

#### Mobile Design (`375px`)

![Mobile design preview](./design/mobile-design.jpg)

### Links

- **Repository URL:** [https://github.com/diparani925-creator/results-summary-component-](https://github.com/diparani925-creator/results-summary-component-)
- **Live Site URL:** [https://diparani925-creator.github.io/results-summary-component-/](https://diparani925-creator.github.io/results-summary-component-/)

## Built With

- **Semantic HTML5** — Structured with `<main>`, `<article>`, `<section>`, `<footer>`, proper heading hierarchy, and ARIA attributes (`aria-labelledby`, `aria-live`, `aria-hidden` for decorative icons).
- **CSS3**
  - Mobile-first responsive workflow
  - Flexbox and CSS Grid for card and row layouts
  - CSS custom properties for colors, gradients, typography, radii, and shadows
  - Locally hosted **Hanken Grotesk** font weights (`500`, `700`, `800`) via `@font-face`
- **Vanilla JavaScript**
  - Async `fetch` API loading `./data.json`
  - Safe DOM rendering using `createElement` and `textContent`
  - Dynamic calculation of the rounded overall average score

## Key Features

- **Mobile-first responsive design** — Stacks cleanly on small screens (`320px+` and `375px` design width) and switches to a balanced two-column card on desktop (`768px+`, up to `736px` card width on `1440px`).
- **Dynamic score rendering** — Fetches `data.json` to render each category's label, icon, tinted background theme, and score, and updates the total circular badge score automatically (`76` from `(80 + 92 + 61 + 72) / 4 = 76.25`).
- **Accessible interactive states** — Smooth gradient hover and `:focus-visible` transition on the **Continue** button, clear keyboard focus outline, active press feedback, and `@media (prefers-reduced-motion: reduce)` support.
- **Graceful error handling** — Displays a clear inline notice if `data.json` cannot be fetched (for example, when opening `index.html` directly over `file://`).

## Running Locally

Because `script.js` uses `fetch("./data.json")`, serve the project directory over a local HTTP server (instead of opening `index.html` via `file://`):

```bash
# Using Python
python -m http.server 4173

# Or using VS Code Live Server extension
```

Then open `http://localhost:4173/` in your browser.

## Project Structure

```text
├── assets/
│   ├── fonts/          # Hanken Grotesk variable & static font files
│   └── images/         # Category SVG icons and favicon
├── design/             # Desktop, mobile, and active-state design references
├── data.json           # Category score data consumed by script.js
├── index.html          # Semantic HTML markup
├── style.css           # Responsive styles and CSS custom properties
├── script.js           # Dynamic DOM rendering via fetch API
└── README.md           # Project documentation
```

## Author

- **Dipa Rani**
  - GitHub: [@diparani925-creator](https://github.com/diparani925-creator)
  - Live Site URL: [https://diparani925-creator.github.io/results-summary-component-/](https://diparani925-creator.github.io/results-summary-component-/)
