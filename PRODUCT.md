# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Hiring managers, technical leads, and recruiters evaluating Jakkrit Faijampa (Dodo)'s engineering background, resume, and shipped work.
- **Secondary:** Visitors and fellow developers exploring the live subdomain tools, `/uses` setup, or `/now` updates.

## Product Purpose

`dolity.me` is the personal portfolio and resume hub of Jakkrit Faijampa (Dodo), a Software Engineer based in Khon Kaen, Thailand. It exists to present a shareable, print-ready resume and point to live, self-hosted applications as concrete proof of engineering execution. Success means a recruiter or hiring manager can quickly evaluate experience, inspect real running products on subdomains, and reach out or print the resume without friction.

## Positioning

A personal engineering portfolio and resume first, backed by live, self-hosted web applications on subdomains (`shorturl.dolity.me`, `bill.dolity.me`, etc.) that visitors can open and try immediately as proof of work—rather than static mockups or a multi-person studio brand.

## Operating Context

- **Resume handoff:** `/th/resume` and `/en/resume` are shared in job applications and printed to PDF directly from the browser (`@media print` styles).
- **Product showcase:** `/products` and `/products/[slug]` summarize tech stacks and link out to live subdomain apps where the actual functionality runs.
- **Context & support:** `/about`, `/uses`, `/now` (non-indexed), and `/support` (non-indexed) provide personal context and a single support/contact entry point.
- **Navigation & discovery:** Header links, footer, `NextSteps`, and a `⌘K` / `Ctrl K` command palette share a single route registry (`NAV_SECTIONS`).

## Capabilities and Constraints

- **Static-first marketing/portfolio site:** No user accounts, no forms, and no backend data on `dolity.me` itself. All content pages are prerendered via Astro 6 + Tailwind CSS 4 on Cloudflare Workers (only `/` 301-redirect and `404` run on the worker).
- **Strict bilingual parity:** Thai (`th`) is the default locale with `prefixDefaultLocale: true` (`/th/...` and `/en/...` both prefixed; bare paths redirect to `/th/...`). Every page and content entry must exist in both locales.
- **Content sources:** Resume collections (`experience`, `education`, `certifications`, `now`) live in Markdown under `src/content/`; structured bilingual data (`products-catalog.ts`, `resume-tech-stack.ts`, `workbench.ts`) lives in `src/data/`.
- **Privacy & analytics:** GA4 (gtag) with Consent Mode v2 (ad signals permanently denied; `analytics_storage` denied by default in `CONSENT_DENY_REGIONS` including TH, EEA, UK/CH).
- **Verification gate:** `bun run check` (`astro check`) is the project's verification gate; no automated test suite or linter is configured.

## Brand Commitments

- **Name & identity:** `Dolity` (`dolity.me`), representing solo engineer Jakkrit Faijampa (Dodo / โดโด้).
- **Voice:** Strictly first-person singular (`ผม` in Thai, `I` in English)—never `เรา` or `we`.
- **Visual & typographic rules (existing codebase):** Terminal-inspired developer vernacular (`$` prompts, `Panel`, `Row`), light/dark theme toggle, `IBM Plex Mono` for machine/code labels and `IBM Plex Sans Thai` for human prose in both locales.

## Evidence on Hand

- **Resume content:** `src/content/{experience,education,certifications}/{th,en}/*.md` (Woxa Group, AlphaMetrics, Mahasarakham University, and 4 certifications).
- **Live products catalog:** `src/data/products-catalog.ts` (Yorbo at `shorturl.dolity.me`, Hanbo at `bill.dolity.me`, Phiboon Tour, and Dolity itself) with logos in `public/`.
- **Personal assets:** `public/profile_dlt_dev.png`, `public/dolity-brand-no-bg.png`, `public/qr-bmc.png`.
- **Absences:** No fabricated testimonials, client logos, user counts, or studio team claims.

## Product Principles

1. **Proof over pitch:** Let real, running subdomain apps and concrete resume history carry credibility instead of marketing hype.
2. **Solo authenticity:** Speak consistently as one engineer (`ผม` / `I`); never imply a company or team that does not exist.
3. **Bilingual completeness:** Thai and English are equal first-class surfaces—never ship a page, route, or copy key in only one language.
4. **Zero-friction static delivery:** Keep `dolity.me` fast, prerendered, and free of accounts or forms; route interactive product behavior to its dedicated subdomain.
5. **Paper-ready resume:** Preserve printability as a core requirement for the resume surface.
