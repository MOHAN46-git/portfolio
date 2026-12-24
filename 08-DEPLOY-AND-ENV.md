# 08 Deploy and Environment

## Environment variables (`.env.local`, never committed)
- `RESEND_API_KEY`: Resend API key
- `CONTACT_TO_EMAIL`: where contact messages are sent
- `CONTACT_FROM_EMAIL`: verified sender (use `onboarding@resend.dev` in V1 testing)
- Phase 2 only: `FIREBASE_*` config and `FIREBASE_ADMIN_*` service credentials

Set the same keys in Vercel → Project → Settings → Environment Variables.

## Git and deploy
1. `git init`, commit scaffold, push to a GitHub repo.
2. Import repo in Vercel. Framework preset: Next.js.
3. Every push to `main` deploys. Use branches for changes, merge after preview check.

## Pre-deploy checklist
- `npm run build` passes locally.
- `.env.local` not committed (check `.gitignore`).
- All media paths in content exist in `public/`.
- Hero clip under 3 MB. Posters under 200 KB.
- Lighthouse run on the preview URL.

## Rollback
Vercel → Deployments → promote a previous deployment.
