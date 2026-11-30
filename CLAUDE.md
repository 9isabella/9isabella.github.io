# Isabella Lombino — Product Design Portfolio

Static site (plain HTML + CSS, minimal vanilla JS) hosted on GitHub Pages from the `main` branch root.
A custom domain will be connected later (add a `CNAME` file at the repo root when that happens).

## Project structure

- `index.html` — Home page
- `css/styles.css` — all styles; design tokens live in `:root` at the top
- `js/main.js` — mobile menu toggle only
- `images/` — web-optimized images actually used by the site
- `assets/` — original source assets (full-size, incl. `.HEIC` originals — not referenced by the site). **Git-ignored**; export web-sized copies into `images/`.
- `design/` — Figma screenshots, **private, git-ignored**. Use as the visual reference when building pages.

## Style guide

Always use the CSS variables below — never hard-code colors, fonts, or font sizes.

### Typography

| Role     | Font               | Weight  | Size (desktop) | Variable       |
| -------- | ------------------ | ------- | -------------- | -------------- |
| XL       | Libre Caslon Text  | Regular | 80px           | `--fs-xl`      |
| Headings | Libre Caslon Text  | Regular | 32px           | `--fs-heading` |
| Body     | Jost               | Regular | 20px           | `--fs-body`    |

- Font families: `--font-serif` (Libre Caslon Text), `--font-sans` (Jost). Loaded from Google Fonts.
- Sizes scale down fluidly on small screens via `clamp()` (XL → 48px, headings → 28px, body → 18px on mobile).

### Colors

| Token              | Value     | Use                                  |
| ------------------ | --------- | ------------------------------------ |
| `--color-bg`       | `#FBFBFB` | Page background                      |
| `--color-text`     | `#000000` | Text                                 |
| `--color-accent`   | `#4961FF` | Links, rules, "Product Designer" tag |
| `--gradient-start` | `#F6F6F6` | Card gradient start                  |
| `--gradient-end`   | `#F6F6FF` | Card gradient end                    |

`--gradient-card` combines the two (135°) and is used as the project card background.

### Spacing & layout

- 8px-based spacing scale: `--space-1` (4px) through `--space-10` (160px).
- 12-column grid (`.grid`), `--grid-gap` 24px, max width `--container-max` (1440px), page margin `--page-margin` (24px mobile → 60px desktop).
- Photography is allowed to break the grid (bleed past the page margin, overlap in collages).
- Photos are shown in black & white via CSS `filter: grayscale(1)`; keep the originals in color.
- Breakpoints: `48rem` (768px) for hero/CTA layouts, `56rem` (896px) for side-by-side project cards.

### Patterns

- Accent rule: 4px tall, `--color-accent`, rounded ends.
- Section opener: short accent rule (`.accent-rule--short`, 110px mobile / 205px desktop) followed by a serif heading (`.section-title`). Use it to start every major section.
- Hero fills the first screen on desktop so the next section starts cleanly below the fold.
- Text links ("Explore case study →"): Jost, accent color, arrow nudges right on hover.
- Project cards alternate image left / image right on desktop; image always on top on mobile.
