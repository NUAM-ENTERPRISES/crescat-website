# crescat-website

## GitHub Pages (fix “MIME type text/html” on JS)

That browser error means the server returned **HTML** (usually `index.html` or a 404 page) for a `.js` request. Common causes:

1. **Pages published the repo root without `vite build`** — `index.html` still points at `/src/main.jsx`, which does not exist on Pages.
2. **Wrong site URL** — project site: `https://nuam-enterprises.github.io/crescat-website/` (not the org root).
3. **`base` mismatch** — production build uses `base: /crescat-website/` in `vite.config.js` (must match the repo name).

### Deploy

1. **Settings → Pages → Build and deployment → Source:** **GitHub Actions** (not “Deploy from a branch”).
2. Push to `main` so **Deploy site to GitHub Pages** runs (build + upload `dist/`).
3. Cancel any stuck **pages-build-deployment** runs from the old setup.
4. Open the project URL above after the deploy job succeeds.

Local check: `npm run build && npx vite preview --base /crescat-website/`