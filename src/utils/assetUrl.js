/**
 * Build a URL for files in `public/` (e.g. `public/images/logo.png` → `images/logo.png`).
 * Use instead of hard-coded `/images/...` so assets work with Vite `base` on GitHub Pages.
 */
export function assetUrl(path) {
  const normalized = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${normalized}`;
}

export default assetUrl;