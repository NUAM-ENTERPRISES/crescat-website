/** Match Vite `base` for React Router (no trailing slash). */
export function getRouterBasename() {
  const base = import.meta.env.BASE_URL ?? "/";
  if (base === "/" || base === "") return undefined;
  return base.endsWith("/") ? base.slice(0, -1) : base;
}