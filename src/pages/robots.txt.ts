import { SITIO } from "../data/sitio";
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);
