# Republic of Valen

A modern *Suzerain*-inspired narrative political RPG built as a **Progressive Web App (PWA)** for deployment on **Vercel**.

## Premise
Step into **Echelon**, enter **The Pinnacle**, and lead the **Republic of Valen** across a four-year presidential term—managing your three-person Inner Circle (**Arthur Kestrel**, **Clara Mbeki**, **Nadia Lind**), your marriage with **First Lady Miriam**, and an **eight-Ministry Cabinet** (*Interior, Foreign Affairs, Finance, Minerals & Energy, ICT, War, Education, Public Service*).

## Project Structure
- `docs/story-bible.md` — Worldbuilding, characters, 8 Ministries, major story pillars, and 4-Act arc.
- `docs/act-1-script.md` — Interactive Prologue and Act I dialogue script.
- `src/types/game.ts` — Core TypeScript interfaces for the branching dialogue engine, metrics, Inner Circle, and Cabinet.
- `vite.config.ts` & `vercel.json` — PWA manifest, Workbox offline caching, and Vercel SPA routing.

## Local Development
```bash
npm install
npm run dev
```

## Production Build (Vercel)
```bash
npm run build
```
