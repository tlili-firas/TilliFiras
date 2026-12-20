# Tlili Firas — Portfolio

React + Vite.

```bash
npm install     # once
npm run dev     # local dev server
npm run build   # production build -> dist/
```

## Where things live
- `src/data/projects.js`  add/edit projects (images, links, tech). Link = `null` -> "Coming soon".
- `src/data/skills.js`    skill icons (`null` = empty grid cell).
- `src/data/sections.js`  nav items.
- `src/components/`       one file per section / UI piece.
- `src/hooks/useActiveSection.js`  highlights the nav link of the visible section.
- `src/index.css`         all styles.
- `public/media/`         images. Put your CV at `public/Tlili_Firas_CV.pdf`.

## Vercel
Framework preset: Vite · Build command: `npm run build` · Output directory: `dist`
