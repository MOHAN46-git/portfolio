# Antigravity Brief: Scroll-Driven AI Portfolio

Read this file first. Then follow `docs/` in numeric order. Build in the phases listed in `docs/07-BUILD-TASKS.md`.

## Goal
A dark, cinematic, scroll-driven portfolio for an Agentic AI engineer. It pitches the owner's projects, skills, and experience. Version 1 uses placeholder content. Version 3 uses real content. An admin dashboard (Phase 2) lets the owner edit all content without code changes.

## Versions
- **Version 1 (development):** placeholder content ("Alex Rivera"), full layout and motion, placeholder media.
- **Version 2 (optional):** refinements only, if Version 1 review finds issues.
- **Version 3 (production):** real content and media, custom domain, production email, SEO.

## Stack (fixed, do not substitute without asking)
- Next.js 15 (App Router), TypeScript (strict), Tailwind CSS 3, Framer Motion 11
- Fonts: Space Grotesk (headings), Inter (body) via `next/font/google`
- Email: Resend via a Next.js route handler
- Data: typed files in `content/` (Version 1 and 3). Firestore is optional for Phase 2 (admin and view tracking)
- Hosting: Vercel, auto-deploy from GitHub `main`
- Analytics: Vercel Analytics

## Non-negotiables
1. Dark theme only. No bright or glowing colours. Maximum three colours plus neutrals.
2. Two typefaces only.
3. Respect `prefers-reduced-motion`: disable scroll scrubbing and reveals, show poster frames instead.
4. Animate only `transform` and `opacity`. No layout-triggering animation.
5. All copy and media come from `content/` (or Firestore later). No hardcoded personal text in components.
6. Page must feel fast: LCP under 2.5 s on a mid-range phone, no layout shift.

## Files already built (Version 1, stage 1)
`portfolio/` contains the scaffold: layout, theme tokens, hero scroll scrub, navbar, progress bar, placeholder sections, and `content/profile.ts`. Continue from there. Do not restart the scaffold.
