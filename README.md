# Test Series by Karan

CGSSB (formerly CG Vyapam) exam preparation: chapter notes, story lessons for CG GK, instant-feedback practice, chapter / subject / full mock tests, a spaced-repetition mistake book, progress tracking and an admin panel.

- React + Vite + TypeScript, built to one `dist/index.html`.
- Logins and progress use the same Supabase project as Typing by Karan (tables `ts_state` and `ts_content`), so one username + password works on both sites.
- Content lives in `src/data/` (our own wording). Teacher-added questions and notes are stored in `ts_content`.

Deploy on Vercel: framework **Vite**, build `npm run build`, output `dist`.
