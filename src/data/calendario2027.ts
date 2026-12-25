// Fechas tributarias de 2027, copiadas de Cuadrix (cuadrix-app/cuadrix/src/lib/calendarioOficial.ts, que explica de dónde sale cada
// una y tiene las pruebas). Si cambian allá, se cambian aquí.
//  · Enero: «Calendario Tributario 2026» de la DIAN.
//  · Febrero a diciembre: Decreto 2229 de 2023, contadas por días hábiles. Se descuentan el día cívico del 16 de abril y el festivo del 12 de julio.
//  · Exógena: Resolución DIAN 000227 de 2025, art. 1.3.9.1.3, también contada por días hábiles.
export const DIGITOS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const f = (mes: string, ...d: number[]) => d.map((x) => `2027-${mes}-${String(x).padStart(2, "0")}`);
const ENE = f("01", 13, 14, 15, 18, 19, 20, 21, 22, 25, 26), FEB = f("02", 9, 10, 11, 12, 15, 16, 17, 18, 19, 22);
const MAR = f("03", 9, 10, 11, 12, 15, 16, 17, 18, 19, 23), ABR = f("04", 9, 12, 13, 14, 15, 19, 20, 21, 22, 23);
const MAY = f("05", 12, 13, 14, 17, 18, 19, 20, 21, 24, 25), JUN = f("06", 10, 11, 14, 15, 16, 17, 18, 21, 22, 23);
const JUL = f("07", 13, 14, 15, 16, 19, 21, 22, 23, 26, 27), AGO = f("08", 10, 11, 12, 13, 17, 18, 19, 20, 23, 24);
const SEP = f("09", 9, 10, 13, 14, 15, 16, 17, 20, 21, 22), OCT = f("10", 11, 12, 13, 14, 15, 19, 20, 21, 22, 25);
const NOV = f("11", 10, 11, 12, 16, 17, 18, 19, 22, 23, 24), DIC = f("12", 10, 13, 14, 15, 16, 17, 20, 21, 22, 23);

/** Lo que vence cada mes por el último dígito del NIT, para la tabla. */
export const MESES = [
  { mes: "Enero", fechas: ENE, que: "Retención de diciembre, IVA de noviembre-diciembre y de septiembre-diciembre" },
  { mes: "Febrero", fechas: FEB, que: "Retención de enero" },
  { mes: "Marzo", fechas: MAR, que: "Retención de febrero e IVA de enero-febrero" },
  { mes: "Abril", fechas: ABR, que: "Retención de marzo" },
  { mes: "Mayo", fechas: MAY, que: "Retención de abril, IVA de marzo-abril y de enero-abril" },
  { mes: "Junio", fechas: JUN, que: "Retención de mayo" },
  { mes: "Julio", fechas: JUL, que: "Retención de junio e IVA de mayo-junio" },
  { mes: "Agosto", fechas: AGO, que: "Retención de julio" },
  { mes: "Septiembre", fechas: SEP, que: "Retención de agosto, IVA de julio-agosto y de mayo-agosto" },
  { mes: "Octubre", fechas: OCT, que: "Retención de septiembre" },
  { mes: "Noviembre", fechas: NOV, que: "Retención de octubre e IVA de septiembre-octubre" },
  { mes: "Diciembre", fechas: DIC, que: "Retención de noviembre" },
];
export const RENTA_JURIDICAS = [
  { mes: "Mayo", fechas: MAY, que: "Declaración y primera cuota" },
  { mes: "Julio", fechas: JUL, que: "Segunda cuota" },
];
export const RENTA_GRANDES = [
  { mes: "Febrero", fechas: FEB, que: "Primera cuota" },
  { mes: "Abril", fechas: ABR, que: "Declaración y segunda cuota" },
  { mes: "Junio", fechas: JUN, que: "Tercera cuota" },
];
/** Renta de personas naturales, por los dos últimos dígitos: 01 y 02, 03 y 04… 99 y 00. */
export const RENTA_NATURALES = [...f("08", 10, 11, 12, 13, 17, 18, 19, 20, 23, 24, 25, 26, 27),
  ...f("09", 1, 2, 3, 6, 7, 8, 9, 10, 13, 14, 15, 16, 17, 20, 21, 22, 23, 24, 27, 28), ...f("10", 1, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 19, 20, 21, 22, 25, 26)];
export const EXOGENA = {
  /** Grandes contribuyentes, por el último dígito (1 a 0). */
  grandes: [...f("04", 26, 27), ...f("05", 3, 4, 5, 6, 7, 11, 12, 13)],
  /** Personas jurídicas y naturales, por los dos últimos dígitos (01 a 05, 06 a 10… 96 a 00). */
  demas: [...f("05", 14, 17, 18, 19, 20, 21, 24, 25, 26, 27, 28), ...f("06", 1, 2, 3, 4, 8, 9, 10, 11, 14)],
};

type Aplica = "todos" | "iva_bimestral" | "iva_cuatrimestral" | "juridica" | "gran";
const RET = "Retención en la fuente (F. 350)", BIM = "IVA bimestral (F. 300)", CUA = "IVA cuatrimestral (F. 300)";
/** Obligaciones por el último dígito, para la consulta por NIT. */
export const REGLAS: { obligacion: string; periodo: string; fechas: string[]; aplica: Aplica }[] = [
  ...([["Diciembre 2026", ENE], ["Enero 2027", FEB], ["Febrero 2027", MAR], ["Marzo 2027", ABR], ["Abril 2027", MAY], ["Mayo 2027", JUN], ["Junio 2027", JUL], ["Julio 2027", AGO],
    ["Agosto 2027", SEP], ["Septiembre 2027", OCT], ["Octubre 2027", NOV], ["Noviembre 2027", DIC]] as [string, string[]][]).map(([periodo, fechas]) => ({ obligacion: RET, periodo, fechas, aplica: "todos" as const })),
  ...([["Noviembre-diciembre 2026", ENE], ["Enero-febrero 2027", MAR], ["Marzo-abril 2027", MAY], ["Mayo-junio 2027", JUL], ["Julio-agosto 2027", SEP],
    ["Septiembre-octubre 2027", NOV]] as [string, string[]][]).map(([periodo, fechas]) => ({ obligacion: BIM, periodo, fechas, aplica: "iva_bimestral" as const })),
  ...([["Septiembre-diciembre 2026", ENE], ["Enero-abril 2027", MAY], ["Mayo-agosto 2027", SEP]] as [string, string[]][]).map(([periodo, fechas]) => ({ obligacion: CUA, periodo, fechas, aplica: "iva_cuatrimestral" as const })),
  ...RENTA_JURIDICAS.map((r) => ({ obligacion: `Renta, ${r.que.toLowerCase()}`, periodo: "Año gravable 2026", fechas: r.fechas, aplica: "juridica" as const })),
  ...RENTA_GRANDES.map((r) => ({ obligacion: `Renta, ${r.que.toLowerCase()}`, periodo: "Año gravable 2026", fechas: r.fechas, aplica: "gran" as const })),
];
