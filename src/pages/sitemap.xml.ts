import { PAGINAS, SITIO } from "../data/sitio";
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGINAS.map((p) => `  <url><loc>${SITIO}${p}</loc></url>`).join("\n")}
</urlset>
`, { headers: { "Content-Type": "application/xml" } });
