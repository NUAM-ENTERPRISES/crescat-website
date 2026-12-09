import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

const githubPagesBase = "/crescat-website/";

/** GitHub Pages project repo only; root deploy uses `/` to avoid JS→HTML MIME errors on Netlify/Vercel/local. */
function resolveBase(mode) {
  if (mode !== "production") return "/";
  if (process.env.GITHUB_PAGES === "true") return githubPagesBase;
  return process.env.VITE_BASE_PATH ?? "/";
}

function devBaseRedirect() {
  return {
    name: "dev-base-redirect",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url ?? "";
        if (url.startsWith("/crescat-website")) {
          res.statusCode = 302;
          res.setHeader("Location", "/");
          res.end();
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const base = resolveBase(mode);

  return {
    base,
    plugins: [react(), tailwindcss(), mode === "development" ? devBaseRedirect() : undefined].filter(
      Boolean
    ),
    server: {
      proxy: {
        "/api": "http://localhost:5001",
      },
    },
    preview: {
      strictPort: true,
    },
  };
});