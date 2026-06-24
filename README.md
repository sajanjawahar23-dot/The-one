# ReLoop — Turning Waste Into Worth

## Setup
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Demo Logins
| Type | Institution | ID | Password |
|---|---|---|---|
| School | Vidya Mandir Estancia | VME2026 | demo123 |
| Corporate | TEA TIDES | TT2026 | demo456 |

## Deploy to Vercel
1. Upload all files to GitHub (every file at root — no subfolders needed)
2. Import repo in Vercel → Framework: Vite → Build: `npm run build` → Output: `dist`
3. Deploy

## Note on flat structure
All source files are intentionally at the project root (no src/ subfolder).
This allows direct upload via GitHub's web interface without losing folder structure.
`vite.config.js` and `tailwind.config.js` are configured accordingly.
