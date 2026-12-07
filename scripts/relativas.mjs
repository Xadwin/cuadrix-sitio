// Tras `astro build`: las rutas /recursos/… pasan a ./recursos/… para que el sitio funcione
// desde cualquier carpeta (un artefacto, GitHub Pages en un subdirectorio o un archivo abierto).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
let n = 0;
for (const f of readdirSync(DIST)) {
  if (!f.endsWith(".html")) continue;
  const p = join(DIST, f);
  const antes = readFileSync(p, "utf8");
  const despues = antes.replace(/(["'(=\s])\/recursos\//g, "$1./recursos/");
  if (despues !== antes) { writeFileSync(p, despues); n++; }
}
const js = readdirSync(join(DIST, "recursos")).filter((f) => f.endsWith(".js"));
const conRaiz = js.filter((f) => readFileSync(join(DIST, "recursos", f), "utf8").includes('"/recursos/'));
console.log(`relativas: ${n} páginas ajustadas; JS con rutas a la raíz: ${conRaiz.length ? conRaiz.join(", ") : "ninguno"}`);
