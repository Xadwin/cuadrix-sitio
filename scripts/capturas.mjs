// Convierte las capturas reales de Cuadrix (capturas-app/*.png, a 2x) en WebP recortados y en varios anchos.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "capturas-app/";
const OUT = "public/capturas/";
mkdirSync(OUT, { recursive: true });

const lista = [
  { nombre: "inicio", src: "01b-inicio-con-avisos.png", anchos: [1800, 1100, 700] },
  { nombre: "correos", src: "09-correo-entrada.png", crop: { left: 528, top: 48, width: 2128, height: 1044 }, anchos: [1000, 600] },
  { nombre: "nueva", src: "11-nueva.png", anchos: [2000, 1200, 800] },
  { nombre: "solicitud", src: "02-solicitud.png", anchos: [2000, 1200, 800] },
  { nombre: "correo-entrada", src: "09-correo-entrada.png", anchos: [2000, 1200, 800] },
  { nombre: "calendario", src: "05b-calendario-tabla.png", anchos: [2000, 1200, 800] },
  { nombre: "calendario-exogena", src: "05c-calendario-exogena.png", anchos: [2000, 1200, 800] },
  { nombre: "nueva-exogena", src: "11b-nueva-exogena.png", anchos: [2000, 1200, 800] },
  { nombre: "factura", src: "08-factura.png", anchos: [2000, 1200, 800] },
  { nombre: "factura-pdf", src: "08b-factura-pdf.png", anchos: [2000, 1200, 800] },
  { nombre: "registro", src: "00-registro.png", crop: { left: 1000, top: 120, width: 1500, height: 1420 }, anchos: [1400, 900, 600] },
  { nombre: "planes", src: "10-planes.png", crop: { left: 474, top: 0, width: 2226, height: 1000 }, anchos: [2000, 1200, 700] },
  { nombre: "nube", src: "09b-configuracion-completa.png", crop: { left: 528, top: 5966, width: 2128, height: 938 }, anchos: [1400, 900, 600] },
  { nombre: "ayuda", src: "12-ayuda.png", anchos: [1600, 1000, 700] },
  { nombre: "notificaciones", src: "14-notificaciones.png", anchos: [2000, 1200, 800] },
  { nombre: "campana", src: "14-notificaciones.png", crop: { left: 0, top: 0, width: 2160, height: 1240 }, anchos: [1000, 600] },
  { nombre: "tutorial", src: "13b-tutorial-correo.png", anchos: [2000, 1200, 800] },
  { nombre: "tutorial-notificaciones", src: "13c-tutorial-notificaciones.png", anchos: [2000, 1200, 800] },
];

for (const c of lista) {
  for (const w of c.anchos) {
    let img = sharp(SRC + c.src);
    if (c.crop) img = img.extract(c.crop);
    const info = await img.resize({ width: w }).webp({ quality: 82, effort: 5 }).toFile(`${OUT}${c.nombre}-${w}.webp`);
    console.log(`${c.nombre}-${w}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
  }
}
// la imagen para compartir (1200x630) sale de la pantalla de Inicio real
await sharp(SRC + "01b-inicio-con-avisos.png").extract({ left: 0, top: 0, width: 2880, height: 1512 }).resize(1200, 630).jpeg({ quality: 84 }).toFile("public/share.jpg");
console.log("share.jpg");
