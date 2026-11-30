import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE y BASE los inyecta el workflow de GitHub Actions (ver .github/workflows/deploy.yml).
// Para desarrollo local se usan los valores por defecto.
//  - Sitio de proyecto (usuario.github.io/mi-repo):  SITE=https://usuario.github.io  BASE=/mi-repo
//  - Sitio de usuario o dominio propio:               SITE=https://zimapanio.com      BASE=/
const site = process.env.SITE || "https://usuario.github.io";
const base = process.env.BASE || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [sitemap()],
});
