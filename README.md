# Insightfy Design System — Conventions

## Brand

Insightfy is a B2B analytics platform. The visual language is **premium, restrained, and data-forward**: deep navy nights, OKLCH brand blues, and mint/teal accents against clean offwhite surfaces. Every design should feel like a Bloomberg terminal crossed with Apple — dense with signal, never cluttered.

## Palette

All tokens are OKLCH. Key values:

| Token | Use |
|---|---|
| `--color-ink` | Primary text (near-black) |
| `--color-brand` | Interactive accent (brand blue) |
| `--color-brand-deep` | Headings, emphasis |
| `--color-brand-soft` | On dark surfaces |
| `--color-mint` | CTA text, key numbers on dark |
| `--color-night` | Dark section backgrounds (`#0B0A1A`) |
| `--color-text-muted` | Secondary / metadata text |
| `--color-text-body` | Body copy |
| `--color-line` | Borders, dividers |
| `--color-surface` | Subtle card backgrounds |

## Typography

- **Display / headings**: Gambarino (serif-ish, editorial). Apply `font-display` class.
- **Body / UI**: Switzer (geometric sans, 400–800). Default body font.
- Letter-spacing on ALL-CAPS labels: `0.18em`–`0.24em` — always set this explicitly.
- Tabular numbers with `tabular-nums` whenever showing live data.

## Surface tones

Many components accept a `tone` prop (`'light' | 'dark'`):

- **Light** (default): white/offwhite backgrounds, ink text, `--color-brand-deep` accents.
- **Dark**: `--color-night` backgrounds, white text, `--color-mint` accents. Use `GrainOverlay` inside every dark section for texture depth.

## Scroll-coupled components

`Navbar`, `ROICalculator`, `BeforeAfterSlider`, and `Footer` are driven by scroll in the live app but render fully without it. Default props show a clean resting state:

- `Navbar`: `scrolled={false}` shows the unscrolled (transparent) bar; `scrolled={true}` shows the glass effect.
- `ROICalculator`: `revealed={true}` shows calculated values; `revealed={false}` shows zeroed state.
- `BeforeAfterSlider`: `progress` (0–1) controls the reveal position; `draggable={true}` enables the drag handle.
- `Footer`: `revealed={true}` shows the footer content. Pass `renderLink` to use a framework router Link.

## Logo

Always use `InsightfyLogo` — never recreate the mark. Pass a unique `gradientId` when multiple instances appear in one design. Use `tone="dark"` on dark backgrounds to lift the navy end of the gradient.

## Data and content

Use **realistic business metrics** in compositions — APAC conversion rates, revenue impacts, data volumes. Never lorem ipsum. The design agent should build with plausible numbers that a CFO or VP of Analytics would recognise.

# InsightfyUi (packages/insightfy-ui@0.1.0)

This design system is the published packages/insightfy-ui React library, bundled as a single
browser global. All 11 components are the real upstream code.

## Where things are

- `_ds_bundle.js` — the whole-DS bundle at the project root; loads every component to `window.InsightfyUi`. First line is a `/* @ds-bundle: … */` metadata header.
- `styles.css` — the single stylesheet entry: it `@import`s the tokens, fonts, and component styles (`_ds_bundle.css`). Link this one file.
- `components/<group>/<Name>/<Name>.prompt.md` (example JSX + variants), `<Name>.d.ts` (types), `<Name>.html` (variant grid).
- `tokens/*.css` — CSS custom properties, names verbatim from upstream.
- `fonts/` — `@font-face` files + `fonts.css` (when the package ships fonts).

For a specific component, `read_file("components/<group>/<Name>/<Name>.prompt.md")`.

## Loading

Add these two lines to your page once (React must be on the page first):

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

Components are then available at `window.InsightfyUi.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { AnimatedPercentage } = window.InsightfyUi;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<AnimatedPercentage />);
```

## Tokens

155 CSS custom properties from packages/insightfy-ui. Names are
preserved verbatim from upstream. They are declared inside `_ds_bundle.css` (this DS ships one compiled stylesheet rather than separate token files).

- **color** (69): `--color-red-50`, `--color-red-600`, `--color-indigo-100`, …
- **spacing** (5): `--tw-space-y-reverse`, `--tw-inset-shadow`, `--tw-inset-shadow-alpha`, …
- **typography** (16): `--font-sans`, `--font-mono`, `--font-weight-normal`, …
- **radius** (4): `--radius-sm`, `--radius-lg`, `--radius-xl`, …
- **shadow** (7): `--tw-shadow`, `--tw-shadow-alpha`, `--tw-ring-shadow`, …
- **other** (54): `--spacing`, `--container-5xl`, `--container-7xl`, …

## Components

### general
- `AnimatedPercentage` — Eased count-up number. immediate (reduced motion) skips the animation
- `BeforeAfterSlider`
- `ChapterMarker`
- `Footer`
- `GrainOverlay`
- `HeroInsightCard`
- `InsightfyLogo`
- `IntegrationsMarquee`
- `Navbar`
- `ROICalculator`
- `TiltCard`
