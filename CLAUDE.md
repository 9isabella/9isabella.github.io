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
| Step title | Nanum Pen Script   | Regular | 60px           | `--fs-hand`    |
| Small      | Jost               | Regular | 16px           | `--fs-small`   |

- Font families: `--font-serif` (Libre Caslon Text), `--font-sans` (Jost), `--font-hand` (Nanum Pen Script — case study step headings only). Loaded from Google Fonts; only load Nanum Pen Script on pages that use it.
- Sizes scale down fluidly on small screens via `clamp()` (XL → 48px, headings → 28px, lead → 20px, body → 18px, step title → 28px, small → 14px on mobile).

### Colors

| Token              | Value     | Use                                  |
| ------------------ | --------- | ------------------------------------ |
| `--color-bg`       | `#FBFBFB` | Page background                      |
| `--color-text`     | `#000000` | Text                                 |
| `--color-accent`   | `#4961FF` | Links, rules, "Product Designer" tag, eyebrow labels |
| `--color-text-muted` | `#6B6B6B` | Secondary text (footer copyright) |
| `--color-rule`     | `#E2E2E2` | Hairline dividers (footer rule)      |
| `--gradient-start` | `#F6F6F6` | Card gradient start                  |
| `--gradient-end`   | `#F6F6FF` | Card gradient end                    |

`--gradient-card` combines the two (135°) and is used as the card background everywhere.

### Spacing & layout

- 8px-based spacing scale: `--space-1` (4px) through `--space-10` (160px).
- 12-column grid (`.grid`), `--grid-gap` 24px, max width `--container-max` (1440px), page margin `--page-margin` (24px mobile → 120px desktop).
- `--content-inset` (0 mobile → 60px desktop): extra indent used on case study pages for body content and step cards.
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

- Four-photo B&W collage (`.collage--about`, images in `images/about/`) in grid columns 1–6, text (accent rule, serif `h1`, body, "Get in touch →") in columns 7–12, from 1024px up; below that the text comes first and the collage stacks below it (text is first in the HTML; `grid-row: 1` puts both side by side on desktop).
- The frisbee photo bleeds left to the page edge (`left: -var(--page-margin)`). DOM order of the images = stacking order.

### Case study pages (see `work/bevi.html`)

- Hero: full-bleed banner image behind the serif title + meta from 1200px up (text kept left of the product in the banner); below 1200px the image sits below the text.
- `.eyebrow` (accent, uppercase) label + `.lead` statement for "The Problem", "Our Approach", "Our Results". Sections are unboxed and indented with `.cs-inset`; from 1200px up, lead text ends on the line at the end of grid column 9 (3/4 width). `--col-w` / `--content-w` (set on `.case-study`) give exact grid-column widths.
- `.cs-card` + `.cs-inset-card` = gradient card spanning grid columns 2–11 (one empty column each side) from 768px up; full width on phones. Used for the problem icons (below the problem statement) and each numbered step. Icon images should be trimmed to their visible content; add `.is-tall` to a tall, narrow icon so it reads the same size as the others. Step body text indents under the title only from 1024px up.
- Numbered steps (`.cs-step`): number in the hand-drawn ring (`images/step-circle.svg`) + `--font-hand` title; body text max ~920px.
- Screen sequences (`.cs-screens`): 4 across on desktop, 2 on tablet, 1 on mobile; 2px black border; caption below.
- Large UI screenshots (`.cs-feature-img`): rounded corners + soft shadow.
- Results: unboxed; text ends at grid column 7, photo spans columns 8–12 to the page margin, vertically centred; stacks on mobile.
- Ends with "← Back to home" (`.cs-pager`), left-aligned with the footer at the page margin. "Next project →" is commented out until more case studies exist.
- Case study links on the home page go through the password popup (temporary soft gate).
