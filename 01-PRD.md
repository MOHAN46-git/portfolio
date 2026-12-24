# 01 Product Requirements

## Purpose
Pitch the owner as an Agentic AI engineer to recruiters, clients, and collaborators through a live multiplayer design-canvas experience. The page must make one strong impression in under 30 seconds and let a viewer reach projects, resume, and contact in one scroll.

## Primary users
- **Viewers:** recruiters, hiring managers, clients. Want proof quickly: projects, outcomes, stack, resume, contact.
- **Owner (admin):** edits content and media without code (Phase 2).

## Sections (in order)
1. **Preloader:** black overlay, red "MK" monogram, 4 orbiting `AgentCursor` components, fades out on ready.
2. **Navbar (floating pill):** name/monogram, anchor links (About, Projects, Experience, Toolkit, Contact), mobile-friendly compact state.
3. **Hero:** `HeroGrid` CSS 3D perspective background with radial red glow, role headline, pitch, availability badge, NOW status card (building ReCircuit), 3 hero metrics, and primary CTAs.
4. **TechMarquee:** continuous horizontal ticker of technologies with red dot separators.
5. **About:** short bio and 3 principle `CanvasCard` entries with corner selection handles on hover.
6. **Projects:** row-based layout for ReCircuit, SafePay, Student-Teacher Appointment System, and 1 placeholder slot, each with a single outcome badge and interactive case study dialog.
7. **Experience:** vertical timeline (2026 and 2025 entries) with `Counter` metrics.
8. **Mantra:** focused typographic quote panel.
9. **Toolkit:** 6 domain groups displayed in a responsive grid.
10. **Contact and Footer:** email with copy button, short form (name, email, message), social links, location, resume download, back to top, and a circular swarm of `AgentCursor` components in the footer.

## Visibility rule
Any field left empty in content/admin is hidden on the public page. Sections with no items, and links with no URL, are hidden too, including their navbar links.

## Functional requirements
- FR1: Hero displays the CSS 3D `HeroGrid` with no raster images, plus the NOW status card and 3 tabular-number metrics.
- FR2: `AgentCursor` components float across the canvas with `pointer-events-none`, capped at 3–4 on mobile, and cluster into a circular swarm in the footer.
- FR3: Project rows display a single outcome badge and open an accessible case study dialog (problem, role, approach, outcome, stack, links).
- FR4: `Counter` numbers animate once when entering the viewport and show final values under reduced motion.
- FR5: Contact form validates input, sends via Resend, shows success or error, rejects bots with a honeypot field.
- FR6: Loading state plays the orbiting-cursor `Preloader` (monogram + 4 `AgentCursor`s).
- FR7: Error state plays the 4-second crash-landing clip and shows "Couldn't load this section" with Retry.
- FR8: Resume downloads from `/public/resume.pdf`.
- FR9: SEO metadata, Open Graph image, favicon, sitemap, robots.
- FR10: Empty fields and sections are hidden on the public page (see visibility rule).

## Non-functional requirements
- NFR1: Lighthouse Performance 90+ on desktop, 75+ on mobile (V3).
- NFR2: Animate only `transform` and `opacity`. No layout-triggering animations.
- NFR3: Works on Chrome, Safari, Firefox, and iOS Safari.
- NFR4: Keyboard navigable. Visible focus states. Contrast meets WCAG AA for body text.
- NFR5: App wrapped in `<MotionConfig reducedMotion="user">`.

## Out of scope (V1)
Admin dashboard, blog, live AI demo, multi-language, light theme.
