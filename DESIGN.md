---
name: Dolity
description: Classic terminal-blue personal portfolio and resume system pairing a machine monospace voice with IBM Plex Sans Thai prose.
colors:
  cobalt-accent: "#1e48c7"
  cobalt-ink: "#ffffff"
  slate-ground: "#f1f4f9"
  paper-surface: "#ffffff"
  tint-surface: "#e8edf5"
  terminal-ink: "#0d1420"
  muted-ink: "#5a6577"
  hairline-border: "#d3dae6"
typography:
  display:
    fontFamily: "IBM Plex Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "IBM Plex Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "IBM Plex Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "IBM Plex Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "2px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-accent}"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-ghost:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.terminal-ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  panel:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.terminal-ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  row-item:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.terminal-ink}"
    padding: "16px 8px"
  nav-link:
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
---

# Design System: Dolity

## Overview

**Creative North Star: "The Blue-Phosphor Terminal"**

Dolity uses a Classic Terminal Blue visual system grounded in the cobalt "D" brand mark rather than stereotypical acid-green-on-black terminal tropes. It pairs crisp, high-contrast light and dark modes with a deliberate two-voice structure: a machine voice in monospace for commands, paths, and navigation symbols, and a human voice in Thai and English for prose and headings.

The system is minimal and speed-focused. Surfaces rely on `1px` hairline borders and restrained tonal shifts instead of decorative gradients or heavy elevation, while interactions respond in `150ms`. Motion is strictly rationed to a single staggered entrance on the home hero and one blinking block cursor, preserving immediate scanability for recruiters and paper-ready fidelity for the resume.

**Key Characteristics:**
- **Two-Voice Vernacular:** Machine metadata (`$`, `▸`, `↗`, `⌘K`, paths, dates) is strictly monospace and untranslated; human prose uses `IBM Plex Sans Thai`.
- **Dual-Mode Terminal Polarity:** Cool slate-paper light mode (`#f1f4f9`) by default, paired with a deep midnight-blue dark mode (`#070b14`).
- **Fast, Minimal Interactions:** `150ms` color and border transitions with zero decorative blur blobs or ambient clutter.
- **Print-Native Resume Parity:** High-contrast black-on-white `@media print` overrides built into the core token layer.

## Colors

A restrained Classic Terminal Blue palette built on cool neutral surfaces and a single cobalt-blue accent that scales between light and dark polarities.

### Primary
- **Cobalt Accent** (`#1e48c7` light / `#5b8cff` dark): Used for the single primary action button per view, the `$` prompt prefix, the blinking `▊` caret, `::selection` highlight, `2px` `:focus-visible` outlines, and active/hover border states.
- **Cobalt Ink** (`#ffffff` light / `#061024` dark): High-contrast foreground text inside primary filled buttons and text selections.

### Neutral
- **Slate Ground** (`#f1f4f9` light / `#070b14` dark): Page canvas background (`--bg`) and sticky header backdrop (`85%` opacity with backdrop blur).
- **Paper Surface** (`#ffffff` light / `#0d1526` dark): Elevated container background (`--surface`) for terminal `Panel` bodies and ghost buttons.
- **Tint Surface** (`#e8edf5` light / `#121d33` dark): Secondary surface (`--surface-2`) for `Panel` title bars, `Row` hover states, and the brand mark container.
- **Terminal Ink** (`#0d1420` light / `#dce4f2` dark): Primary body copy, headings, and active navigation labels.
- **Muted Ink** (`#5a6577` light / `#7e8aa3` dark): Secondary descriptions, inactive navigation links, command prompt lines, and directory metadata.
- **Hairline Border** (`#d3dae6` light / `#1b2740` dark): `1px` structural dividers on `Panel`, `Row` bottom borders, `Button` outlines, and window control dots.

### Named Rules
**The One-Accent Rule.** Cobalt Accent is the only chromatic color in the system; reserve it for the single primary CTA per view, focus rings, and machine-voice indicators (`$`, `▸`, `▊`) so every interactive signal reads unmistakably. The one documented exception is tech-stack badges, whose tint comes from their own brand mark (see Tech Badges).
**The Print Polarity Override Rule.** Print styles must re-declare all palette tokens on both `:root` and `:root[data-theme]` to `#000000` ink on `#ffffff` paper so dark-mode visitors never print pale grey text.

## Typography

**Display Font:** `IBM Plex Sans Thai` (with `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** `IBM Plex Sans Thai` (with `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** `IBM Plex Mono` (with `ui-monospace, SFMono-Regular, Menlo, monospace`)

**Character:** A disciplined pairing where `IBM Plex Sans Thai` carries all human-readable headings, navigation, and bilingual prose with generous Thai line height, while `IBM Plex Mono` serves strictly as the machine's voice for Latin/symbol commands, paths, dates, and keyboard shortcuts.

### Hierarchy
- **Display** (`600`, `1.875rem` / `30px` on `sm:` and `1.5rem` / `24px` mobile, `1.2` line-height, `-0.025em` tracking): Top-level page `h1` headings paired beneath a `$ <command>` prompt.
- **Headline** (`600`, `1.5rem` / `24px` on `sm:` and `1.25rem` / `20px` mobile, `1.25` line-height, `-0.025em` tracking): Major section `h2` headings.
- **Title** (`600`, `1.125rem` / `18px`, `1.4` line-height): Sub-section `h3` headings and entry titles.
- **Body** (`400`, `1rem` / `16px`, `1.75` line-height, `68ch` max-width via `.prose-measure`): Bilingual prose paragraphs tuned for Thai glyph readability.
- **Label** (`500`, `0.875rem` / `14px` and `0.75rem` / `12px` mono, `1.4` line-height): `$` prompt lines, `Panel` title bars, `Row` metadata, and keyboard shortcut badges.

### Named Rules
**The Two-Voice Separation Rule.** Never render Thai prose in `IBM Plex Mono` (which lacks Thai glyphs) and never translate `$` command prompts; mono is reserved exclusively for machine syntax, paths, domains, dates, and directional glyphs (`▸`, `↗`, `⌘K`).

## Layout

Content lives inside a single centered width container (`SiteContainer`, `max-width: 72rem` / `1152px`) with responsive horizontal padding (`16px` mobile, `24px` `sm`, `32px` `lg`). Pages stack vertically in `Panel` windows and flat directory `Row` lists rather than multi-column card grids.

Navigation uses a sticky `56px` (`min-h-14`) header with `85%` translucent background blur, left-aligned `BrandLockup`, centered desktop links (`sm:flex`), and right-aligned utility controls (`⌘K`/`Ctrl K` command palette trigger, locale switcher, theme toggle). Long-form reading blocks constrain line length to `68ch`.

## Elevation & Depth

Surfaces are flat by default and rely on `1px` hairline borders (`--line`) and subtle tonal stepping (`--bg` → `--surface` → `--surface-2`) to separate hierarchy. Shadows are omitted from buttons, rows, and navigation links, appearing only on terminal `Panel` containers to anchor them above the page canvas.

### Shadow Vocabulary
- **Panel Ambient Shadow** (`box-shadow: 0 1px 2px rgb(13 20 32 / 0.06), 0 8px 24px -12px rgb(13 20 32 / 0.18)` light; `0 1px 2px rgb(0 0 0 / 0.4), 0 8px 24px -12px rgb(0 0 0 / 0.6)` dark): Applied solely to `Panel` terminal window containers.

### Named Rules
**The Hairline-First Rule.** Use `1px` borders and `--surface-2` tonal shifts to define interactive boundaries; never stack drop shadows on nested elements inside a `Panel`.

## Shapes

Geometry is crisp and technical with tight, restrained corner radii: `2px` on `:focus-visible` outlines (`outline-offset: 2px`), `6px` (`rounded-md`) on buttons, nav links, and brand mark badges, and `8px` (`rounded-lg`) on outer `Panel` windows. Directory rows (`Row`) are unrounded full-width horizontal bands separated by `1px` bottom borders.

## Components

Every component is built for instant `150ms` state feedback and zero decorative overhead.

### Buttons
- **Shape:** Tightly rounded rectangle (`6px` radius) with `1px` border and `8px 14px` padding (`px-3.5 py-2`), `14px` medium-weight text.
- **Primary:** Solid Cobalt Accent fill (`--accent`) with Cobalt Ink text (`--accent-ink`); hover reduces opacity to `90%`. Limited to one primary action per view.
- **Ghost:** Paper Surface background (`--surface`) with Hairline Border (`--line`) and Terminal Ink text (`--ink`); hover shifts border and text to Cobalt Accent (`--accent`). External links append a mono `↗` glyph.

### Panels
- **Corner Style:** Softly squared (`8px` radius) with `overflow-hidden` and `1px` Hairline Border (`--line`).
- **Title Bar:** `Tint Surface` (`--surface-2`) header strip with `8px 12px` padding, three `8px` muted window dots, and an untranslated monospace path label.
- **Body:** `Paper Surface` (`--surface`) with `20px` padding on mobile and `32px` on `sm:` screens (`p-5 sm:p-8`), carrying Panel Ambient Shadow.

### Directory Rows
- **Style:** Full-width horizontal flex row (`16px 8px` padding) with a `1px` bottom Hairline Border (`--line`), replacing multi-column card grids.
- **Behavior:** Prefix `▸` in Cobalt Accent shifts `2px` right on hover while the row background transitions to Tint Surface (`--surface-2`) over `150ms`.

### Navigation
- **Style:** Sticky top bar (`56px` height) with `6px` rounded links (`6px 10px` padding, `14px` text) in Muted Ink (`--muted`).
- **Active State:** Controlled via a `data-active` attribute (never JS class toggling) that switches text to Terminal Ink (`--ink`) with medium weight.

### Tech Badges
- **Style:** `12px` medium label with a `13px` SVG mark in `6px` rounded, `1px` border, `--surface-2` base (`px-2 py-0.5`).
- **Mark:** Brand badges use their Simple Icons mark; concept badges with no brand (Webhooks, cron, Payment/KYC, Web Push, uqr…) use a Heroicons 24/solid mark. Every badge carries a mark — the mono `·` is fallback only.
- **Order:** Badge rows group related tools, roughly framework → language → styling → platform/edge → state/data → testing → integrations, so related badges stay adjacent.
- **Brand tint:** Chromatic marks mix their own `--badge-c` into the surface (`12%` background, `42%` border, `45%` label, `76%` mark in light mode; mark and label brighten in dark mode). Monochrome marks (Better Auth, Bun, Express) inherit `--ink` instead of a brand hue.
- **Hover:** Lifts `1px`, deepens the brand tint and border, scales the mark `1.12×`, and adds a soft offset shadow (`150ms`); suppressed under `prefers-reduced-motion`.

### Signature Components
- **Prompt (`$ <command>`):** Mono command line prefixed with a Cobalt Accent `$` above a heading, acting as the section's semantic label rather than decorative eyebrow text.
- **Command Palette (`⌘K`):** Native `<dialog>` modal triggered by `⌘K` / `Ctrl K` / search icon, enabling instant keyboard navigation across pages and products.

## Do's and Don'ts

### Do:
- **Do** keep all `Panel` labels, `$` prompts, `▸` indicators, and `↗` external markers in `IBM Plex Mono` without translating command strings.
- **Do** limit each view to one `primary` Cobalt Accent button and use `ghost` buttons for all secondary actions.
- **Do** preserve `150ms` transition timing and disable all non-essential motion under `@media (prefers-reduced-motion: reduce)`.
- **Do** mark non-printable UI chrome with `data-print="hide"` and resume entries with `data-print="keep"`.

### Don't:
- **Don't** use `@apply` inside component `<style>` blocks; write plain CSS referencing global custom properties (`--bg`, `--surface`, `--accent`).
- **Don't** add decorative gradient blobs, neon glows, or rounded card grids where `Panel` and `Row` directory listings belong.
- **Don't** render Thai copy in `IBM Plex Mono` or use `transition:persist` on `SiteHeader` (which would freeze the previous locale's labels).
