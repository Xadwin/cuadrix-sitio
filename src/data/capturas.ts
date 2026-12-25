// Capturas reales de Cuadrix 0.1.11 (scripts/capturas.mjs las recorta desde capturas-app/).
// Los clientes que aparecen son de ejemplo: los datos reales de los despachos no se publican.
export type Captura = { anchos: number[]; w: number; h: number };

export const capturas: Record<string, Captura> = {
  inicio: { anchos: [1800, 1100, 700], w: 1800, h: 1126 },
  correos: { anchos: [1000, 600], w: 1000, h: 491 },
  nueva: { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  solicitud: { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  "correo-entrada": { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  calendario: { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  "calendario-exogena": { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  "nueva-exogena": { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  factura: { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  "factura-pdf": { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  registro: { anchos: [1400, 900, 600], w: 1400, h: 1325 },
  planes: { anchos: [2000, 1200, 700], w: 2000, h: 700 },
  nube: { anchos: [1400, 900, 600], w: 1400, h: 617 },
  ayuda: { anchos: [1600, 1000, 700], w: 1600, h: 1001 },
  notificaciones: { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  campana: { anchos: [1000, 600], w: 1000, h: 574 },
  tutorial: { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
  "tutorial-notificaciones": { anchos: [2000, 1200, 800], w: 2000, h: 1251 },
};

export function fuente(nombre: string) {
  const c = capturas[nombre];
  const media = c.anchos[1] ?? c.anchos[0];
  return {
    src: `capturas/${nombre}-${media}.webp`,
    srcSet: c.anchos.map((a) => `capturas/${nombre}-${a}.webp ${a}w`).join(", "),
    width: c.w,
    height: c.h,
  };
}
