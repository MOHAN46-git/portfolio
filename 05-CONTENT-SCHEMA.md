# 05 Content Schema

All content is stored as typed, Zod-validated TypeScript files in `content/`.

## Visibility rule (applies to every field)
- Any field left empty is hidden on the public page. No empty boxes, no labels, no placeholders.
- Any section with no visible items is hidden, including its navbar link.
- A link or button appears only when its URL is present.

## 1. profile.ts (Hero & identity)
- `name`, `monogram` (`"MK"`), `role`, `pitch`, `summary`, `availability` (`open_to_work` | `freelance` | `not_available`), `location`, `email`, `resumeFile`
- `nowStatus`: `{ label, project, description, status? }` (e.g., building **ReCircuit**)
- `heroMetrics`: array of 3 `{ value, suffix?, label }` (rendered with `tabular-nums`)

## 2. about.ts (About principles)
- `principles`: 3 entries of `{ number, title, description }` rendered as `CanvasCard` items

## 3. marquee.ts (TechMarquee)
- `items`: string[] of technologies and tools separated by red dots

## 4. projects.ts (Projects rows)
- Entries: **ReCircuit**, **SafePay**, **Student-Teacher Appointment System**, and **1 placeholder slot**
- Fields: `id`, `title`, `summary`, `problem`, `role`, `approach`, `outcome`, `outcomeBadge` (single concise badge), `category`, `tech`, `links`: `{ live?, github?, caseStudy? }`, `featured`

## 5. experience.ts (Experience timeline)
- Entries covering **2026** and **2025**
- Fields: `id`, `year`, `role`, `company`, `period`, `summary`, `highlights[]`, optional `metric`: `{ value, suffix?, label }`

## 6. mantra.ts (Mantra quote)
- `quote`: string
- `attribution?`: string

## 7. toolkit.ts (Toolkit grid)
- 6 domain groups: `{ name, items: string[] }`

## 8. contact.ts
- `email`, `whatsapp?`, `linkedin?`, `github?`, `x?`, `peerlist?`, `reddit?`
