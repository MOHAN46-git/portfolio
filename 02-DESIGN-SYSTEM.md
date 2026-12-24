# 02 Design System

## Colour tokens (Tailwind names in tailwind.config.ts)
| Token | Hex | Use |
|---|---|---|
| bg | #000000 | Page background |
| surface | #0a0a0a | Cards, panels, status surfaces |
| accent | #8E3B3B | Muted deep red: primary actions, selection handles, dots, monogram, highlights |
| text | #fafafa | Headings, primary body |
| muted | #a1a1aa | Captions, labels, secondary body, nav links |
| line | #232831 | Subtle borders and dividers |
| grid | rgba(142, 59, 59, 0.14) | Low-opacity red grid lines for `HeroGrid` and canvas accents |

Rules:
- Dark theme only. No bright or glowing neon colours.
- Accent (`#8E3B3B`) replaces the previous sage accent everywhere.
- Use colours only from the design tokens in `tailwind.config.ts`.

## Typography
- Display: **Anton** or **Oswald** (one condensed heavy display face, loaded via `next/font/google`) for headings and hero numerals. Use `font-display`.
- Body & labels: **Inter** (loaded via `next/font/google`). Use `tabular-nums` for metrics, years, counts, and tags. Use `font-body`.
- No third typeface.

## Spacing and layout
- Section padding: 96 px vertical desktop, 24 px horizontal mobile.
- Max content width: 1280 px centred for text blocks.
- Radius: 12 px cards, 8 px buttons, 999 px pills/chips.
- Borders: 1 px subtle `line` or faint red (`accent/20`). Corner selection handles appear on hover for `CanvasCard`.

## Components to build
- `AgentCursor` — multiplayer-style cursor badge with `pointer-events-none`, muted red accent tag
- `CanvasCard` — interactive surface with faint red border and corner selection handles on hover
- `HeroGrid` — CSS 3D perspective grid with radial red glow and linear fade mask (no images)
- `TechMarquee` — pure CSS `translateX(-50%)` infinite loop with red dot separators
- `Preloader` — black overlay with red "MK" monogram and 4 orbiting `AgentCursor` components
- `Navbar` — floating pill navigation bar
- `Counter` — tabular-number metric count-up component
