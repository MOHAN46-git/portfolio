# 07 Build Tasks

Work in order, one task at a time. Each task has acceptance criteria.

## Phase 1: Design-Canvas Build (Version 1)

### T1 Tokens, fonts, and MotionConfig
- Update `tailwind.config.ts` (`#000000`, `#0a0a0a`, `#8E3B3B`, `#fafafa`, `#a1a1aa`, low-opacity red grid token).
- Load condensed display face (`Anton` or `Oswald`) + `Inter` via `next/font/google`.
- Wrap app in `<MotionConfig reducedMotion="user">`.
- Accept: `npm run build` passes; no third typeface; only design tokens used.

### T2 Preloader
- Build `components/preloader.tsx` and `components/agent-cursor.tsx`.
- Black overlay, red `"MK"` monogram, 4 orbiting `AgentCursor` components, `exit` opacity fade.
- Accept: respects reduced motion; `pointer-events-none` on cursors; `npm run build` passes.

### T3 Navbar (floating pill)
- Update `components/navbar.tsx` to a floating pill navigation bar linking only to visible sections.
- Accept: responsive on mobile and desktop; keyboard navigable; `npm run build` passes.

### T4 HeroGrid
- Build `components/hero-grid.tsx` and update `components/hero.tsx`.
- CSS 3D perspective grid, radial red glow, linear fade mask, no raster images.
- Include NOW status card (building ReCircuit) and 3 `tabular-nums` hero metrics.
- Accept: no images in hero; crisp contrast; `npm run build` passes.

### T5 TechMarquee
- Build `components/tech-marquee.tsx` reading `content/marquee.ts`.
- Pure CSS `translateX(-50%)` infinite loop with red dot separators.
- Accept: smooth loop; pauses under reduced motion; `npm run build` passes.

### T6 About with CanvasCards
- Build `components/canvas-card.tsx` (corner selection handles on hover, `whileInView` `viewport={{ once: true, amount: 0.25 }}`).
- Update `components/about.tsx` with 3 principle cards from `content/about.ts`.
- Accept: handles reveal on hover; respects reduced motion; `npm run build` passes.

### T7 Projects rows
- Update `content/projects.ts` (ReCircuit, SafePay, Student-Teacher Appointment System, 1 placeholder slot) with a single `outcomeBadge` per project.
- Update `components/projects.tsx` to a clean row layout opening the accessible case study dialog.
- Accept: every project row shows one outcome badge; dialog opens/closes via keyboard; `npm run build` passes.

### T8 Experience timeline with Counter
- Build `components/counter.tsx` (`tabular-nums`, runs once on view).
- Update `content/experience.ts` (2026 and 2025 entries) and `components/experience.tsx`.
- Accept: counters animate once and hold final value under reduced motion; `npm run build` passes.

### T9 Mantra
- Create `content/mantra.ts` and `components/mantra.tsx`.
- Accept: displays quote cleanly with display typography; hidden if empty; `npm run build` passes.

### T10 Toolkit grid
- Create `content/toolkit.ts` (6 domain groups) and `components/toolkit.tsx`.
- Accept: responsive 6-group grid using `tabular-nums` tags where applicable; `npm run build` passes.

### T11 Contact and footer swarm
- Update `components/contact.tsx` and footer to cluster `AgentCursor` components into a circular swarm.
- Limit cursors to 3–4 on mobile; keep `pointer-events-none`.
- Accept: contact form still validates and posts to `/api/contact`; footer swarm renders cleanly; `npm run build` passes.

## Definition of done (every task)
- No TypeScript errors (`npm run build` passes).
- No console errors.
- Only `transform` and `opacity` animated.
- `prefers-reduced-motion` respected.
- Keyboard reachable and empty fields hidden.
