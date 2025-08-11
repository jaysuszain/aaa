# A2B (About2Be) — MVP

© Ahmed Zain. Confidential and proprietary.

## Quick start (local)
1. Install Node.js v18+
2. In this folder, run:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000

## Deploy to Vercel
- Create a new Vercel project and import this folder (GitHub/GitLab/Zip).
- Use default Next.js settings.
- Build command: `next build` (default)
- Output: `.next` (default)

## Stack
- Next.js (App Router), React 18
- Tailwind CSS
- Framer Motion, lucide-react

## Notes
- No user accounts; inputs are not stored.
- Location chip is manual in MVP; auto-detect can be added later.
- PDF export uses browser print for now.
