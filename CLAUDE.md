# Isabella Lombino — Product Design Portfolio

Static site (plain HTML + CSS, minimal vanilla JS) hosted on GitHub Pages from the `main` branch root.
Live at https://isabellalombino.com (custom domain set via the `CNAME` file).

## Project structure

- `index.html` — Home page
- Links to the home page use `index.html` explicitly (not `./`), so they also work when previewing files locally. The header name goes to `index.html` (`#top` on the home page itself).
- `about.html` — About page (header "About" links here on every page). The home "Let’s make something useful" section has `id="contact"`; the header "Contact" link on every page goes there (`index.html#contact`).
- `work/*.html` — case study pages (e.g. `work/bevi.html`). Use `../` for all asset/page paths.
- `css/styles.css` — all styles for every page; design tokens live in `:root` at the top
- `js/main.js` — header scroll shadow, mobile menu, case-study password popup
- `files/` — downloadable documents (resume PDF: `files/Lombino_Isabella_Resume.pdf`, copied from `assets/`; header "Resume" and the About page link open it in a new tab). Re-copy here when the resume changes.
- `images/` — web-optimized images actually used by the site; one subfolder per case study (`images/bevi/`)
- `assets/` — original source assets (full-size, incl. `.HEIC` originals — not referenced by the site). **Git-ignored**; export web-sized copies into `images/`. One subfolder per case study (`assets/bevi/`).
- `design/` — Figma screenshots, **private, git-ignored**. Use as the visual reference when building pages.

## Style guide

Always use the CSS variables below — never hard-code colors, fonts, or font sizes.

### Typography

| Role       | Font               | Weight  | Size (desktop) | Variable       |
| ---------- | ------------------ | ------- | -------------- | -------------- |
| XL         | Libre Caslon Text  | Regular | 80px           | `--fs-xl`      |
| Headings   | Libre Caslon Text  | Regular | 32px           | `--fs-heading` |
| Lead       | Jost               | Regular | 24px           | `--fs-lead`    |
| Body       | Jost               | Regular | 20px           | `--fs-body`    |
| Case study title | Libre Caslon Text | Regular | 52px      | `--fs-title`   |
| Case study heading | Libre Caslon Text | Regular | 38px    | `--fs-section` |
| Results stat | Libre Caslon Text | Regular | 96px          | `--fs-stat`    |
| Label (uppercase) | Jost       | Regular | 14px           | `--fs-label`   |
| Small      | Jost               | Regular | 16px           | `--fs-small`   |

- Font families: `--font-serif` (Libre Caslon Text), `--font-sans` (Jost). Loaded from Google Fonts. `<strong>` uses Jost 500 (`--font-weight-medium`); load that weight only on pages that use it (case studies).
- Sizes scale down fluidly on small screens via `clamp()` (XL → 48px, headings → 28px, lead → 20px, body → 18px, small → 14px, case study title → 36px, case study heading → 28px, stat → 64px on mobile).

### Colors

| Token              | Value     | Use                                  |
| ------------------ | --------- | ------------------------------------ |
| `--color-bg`       | `#FBFBFB` | Page background                      |
| `--color-text`     | `#000000` | Text                                 |
| `--color-accent`   | `#4961FF` | Links, rules, "Product Designer" tag, eyebrow labels |
| `--color-text-muted` | `#6B6B6B` | Secondary text (footer copyright) |
| `--color-rule`     | `#E2E2E2` | Hairline dividers (footer rule)      |
| `--color-bevi-sky` | `#D3E4F8` | Bevi case study hero band (matches its banner) |
| `--gradient-start` | `#F6F6F6` | Card gradient start                  |
| `--gradient-end`   | `#F6F6FF` | Card gradient end                    |

`--gradient-card` combines the two (135°) and is used as the card background everywhere.

### Spacing & layout

- 8px-based spacing scale: `--space-1` (4px) through `--space-10` (160px).
- 12-column grid (`.grid`), `--grid-gap` 24px, max width `--container-max` (1440px), page margin `--page-margin` (24px mobile → 120px desktop).
- `--cs-section-gap` (64px mobile → 120px desktop): space between case study sections. `--cs-section-gap-lg` (96px → 160px) goes before the major sections.
- Photography is allowed to break the grid (bleed past the page margin, overlap in collages).
- Home page photos are shown in black & white via CSS `filter: grayscale(1)`; keep the originals in color.
- Breakpoints: `48rem` (768px) for hero/CTA layouts, `56rem` (896px) for side-by-side cards.

### Patterns

- Accent rule: 4px tall, `--color-accent`, rounded ends.
- Section opener (home): short accent rule (`.accent-rule--short`) followed by a serif heading (`.section-title`).
- Footer (same on every page): 1px `--color-rule` line at the page margins; links row (LinkedIn ↗, Email) and a small grey "© 2026 Isabella Lombino". Links left / copyright right from 768px up; stacked and left-aligned on mobile.
- Hero fills the first screen on desktop (home) so the next section starts cleanly below the fold.
- Text links ("Explore case study →"): Jost, accent color, arrow nudges right on hover.
- Project cards alternate image left / image right on desktop; image always on top on mobile.

### About page (`about.html`)

- Desktop (1024px+): three-photo B&W collage in grid columns 1–6 (mountains top-left, pasta bottom-left, portrait layered over both — the portrait is its own grid item sharing the collage cell), text (accent rule, serif `h1`, body, link row) in columns 7–12.
- Below 1024px: portrait as a 3:2 landscape banner at the top, then the text, then a two-photo collage (mountains + pasta overlapping). Images in `images/about/`.

### Case study pages (see `work/bevi.html`)

Layout reference: `design/bevi-redesign.html`. All `cs-*` classes are shared, so build new case studies from the same markup.

- Content sits in the normal `.container`, aligned with the header and footer.
- Hero (`.cs-hero`): a coloured band with meta, a serif title (`.cs-hero__title`) and tags joined by `·`, then the full-width banner image below. Each project gets a modifier class plus a colour token for its band (e.g. `.cs-hero--bevi` / `--color-bevi-sky`). On phones the banner is cropped to 2:1.
- `.cs-summary`: a label/value grid (`.eyebrow` labels), 2 across on phones and 4 on desktop, with a hairline rule below. It is followed by a serif `.cs-callout` whose accent label reads "Result:".
- Sections are `.cs-section`, spaced by `--cs-section-gap`. The major sections (The problem, Approach, Results) add `.cs-section--major` for more room (`--cs-section-gap-lg`, 96px → 160px).
- `.cs-split` (The problem, Approach): an accent rule (`.cs-rule`, 120px) and a serif `.cs-heading` on the left, with the text in the right 2/3 from 896px up. Stacked on smaller screens.
- `.cs-impacts`: problem icons (decorative, `alt=""`, visible labels), 2 across on phones and 4 from 768px. `.cs-outline` is the numbered step overview, stacked on phones and 3 across from 640px.
- Steps: `.eyebrow.cs-step-num` ("01"), then `h2.cs-heading.cs-step-title`, then `.cs-prose` paragraphs (max 760px).
- Screenshots use `.cs-shot` (hairline border, rounded, soft shadow) with a `.cs-caption` (small, muted).
  - `ol.cs-screens`: sequences, 2 across up to 1024px, then 4.
  - `figure.cs-figure`: a single large screen, capped at the text width (760px).
- Results: rule plus heading, then `.cs-results` (a big `.cs-stat` with text and a `.cs-checklist`), with a square photo beside it from 896px up and stacked below on phones.
- Ends with `.cs-pager` ("← Back to all work"). Its top rule plus the footer rule frame it. The "Next project" link (`.cs-pager__next`, styles ready) is commented out until more case studies exist.
- Case study links on the home page go through the password popup (temporary soft gate).
