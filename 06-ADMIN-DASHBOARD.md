# 06 Admin Dashboard (Phase 2)

Not built in Version 1. Build after Version 3 is live, unless the owner asks earlier.

## Purpose
The owner edits every field from `docs/05` in a web admin, with no code changes. Every change appears on the public site after save.

## Access
- Route: `/admin`, protected by Firebase Auth (email and password), single owner account.
- Server checks the session on every admin request. Admin endpoints are never exposed on the public site.

## Screens

1. **Dashboard:** counts for projects, team projects, contributions, hackathons, certificates, and unread messages.
2. **Profile (landing page):** edit fields 1 to 12 and 26 (name, role, pitch, summary, availability, location, email, GitHub, LinkedIn, Reddit, Peerlist, X, resume upload).
3. **Coding scores:** a table of platforms with score and link. Buttons: add platform, edit, delete, reorder. Every platform is editable, including the five listed in the brief.
4. **Education:** add, edit, delete, reorder entries.
5. **Projects:** list with search and category filter. Create, edit, delete, toggle featured, upload screenshots.
6. **Team projects:** list, create, edit, delete.
7. **Open contributions:** list, create, edit, delete, set status.
8. **Hackathons:** list, create, edit, delete, add placement.
9. **Skills and proofs:** manage skill groups and items. Upload certificates, link each proof to skills.
10. **Contact:** edit email, WhatsApp, LinkedIn, GitHub, X, Peerlist, Reddit.
11. **Resume:** upload a PDF, replace it, preview the current file.
12. **Messages:** contact form submissions, mark read, delete.
13. **Settings:** section order, show or hide sections, accent colour choice, SEO title and description.

## Rules for every screen
- Form validation runs before save, with the field name and error shown inline.
- Save shows success or error. Nothing fails silently.
- Delete asks for confirmation.
- Unsaved changes warn before leaving the page.
- Uploads accept only PDF, PNG, JPG, WebP, MP4, and WebM, with a size limit (images 5 MB, video 10 MB, PDF 10 MB).

## Data
- Firestore collections match `docs/05`.
- Public pages read cached data and refresh after an admin save.
- All writes are server actions that validate with zod.

## Public site behaviour
## Visibility rule (applies to every field)
- If a field has no value in the admin, it is hidden on the public page. No label, no empty box, no placeholder text.
- If a section has no visible items, the whole section is hidden, including its nav link.
- A link or button appears only when its URL is filled in.
- Coding scores, proofs, and contact channels follow the same rule: only entries with a value are shown.
- Hidden sections are removed from the navbar, so the menu only lists sections with content.
- Placeholder text ("Alex Rivera", example.com) exists only in the development files, never in the admin's live data.

Admin hint: each empty field shows a grey "Hidden on site until filled" note, so the owner knows what is not yet visible.
