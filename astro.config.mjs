import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Sitio estático: cada página sale como un .html en la raíz de dist/ (index.html, descargar.html…),
// y scripts/relativas.mjs cambia /recursos/ por ./recursos/ para que funcione en cualquier carpeta.
export default defineConfig({
  integrations: [react()],
  build: { format: "file", assets: "recursos", inlineStylesheets: "never" },
  compressHTML: false,
  devToolbar: { enabled: false },
});
