import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fuente } from "../data/capturas";

// Recorrido por las pantallas reales de Cuadrix 0.1.10. Cambia solo cuando el contador elige una
// pestaña (clic, flechas del teclado o un enlace #pantalla-…); nunca avanza solo.
type Pantalla = { id: string; img: string; pestana: string; texto: string; alt: string };

const pantallas: Pantalla[] = [
  {
    id: "nueva",
    img: "nueva",
    pestana: "Pedir documentos",
    texto: "Elija el cliente y una plantilla: «Cierre mensual», «Declaración de renta», «IVA bimestral» o «Información exógena». Antes de enviar ve el mensaje tal como le llegará.",
    alt: "La pantalla Nueva solicitud de Cuadrix: elegir el cliente, una plantilla de documentos y los documentos habituales",
  },
  {
    id: "solicitud",
    img: "solicitud",
    pestana: "Lo que falta",
    texto: "Cada solicitud marca lo que llegó y lo que falta. El recordatorio nombra solo los documentos pendientes y sale desde su correo o su WhatsApp.",
    alt: "Una solicitud de cierre mensual en Cuadrix: dos documentos recibidos por correo, dos pendientes y el recordatorio listo para enviar",
  },
  {
    id: "correo",
    img: "correo-entrada",
    pestana: "Correo de entrada",
    texto: "Cada 5 minutos Cuadrix lee en solo lectura las respuestas de sus clientes y guarda los adjuntos en la solicitud que corresponde.",
    alt: "El correo de entrada de Cuadrix: los últimos correos de los clientes, cada uno guardado en su solicitud",
  },
  {
    id: "notificaciones",
    img: "notificaciones",
    pestana: "Notificaciones",
    texto: "Lo que suben sus clientes, lo que llega por correo, las solicitudes completas o vencidas y los vencimientos DIAN quedan en la campana. Con Cuadrix abierto, también le sale un aviso de Windows.",
    alt: "Las notificaciones de Cuadrix: archivos que llegaron por correo y por el enlace del cliente, una solicitud completa y otra vencida",
  },
  {
    id: "calendario",
    img: "calendario",
    pestana: "Calendario DIAN",
    texto: "La retención y el IVA de enero de 2027 y la información exógena de 2026 quedan asignados a cada cliente según su NIT, con aviso 7 días antes.",
    alt: "El calendario de Cuadrix: retención en la fuente e IVA de enero de 2027 con la fecha de cada cliente según su NIT",
  },
  {
    id: "factura",
    img: "factura-pdf",
    pestana: "Facturas",
    texto: "Suba el PDF, el ZIP del correo, una foto o el XML de la factura electrónica: Cuadrix la lee en su equipo, sin internet y sin costo, desde el código QR de la DIAN. El XML trae además los productos.",
    alt: "Una factura electrónica en PDF leída por Cuadrix desde el código QR de la DIAN: emisor, receptor, NIT, CUFE, impuestos y total",
  },
];

export default function Recorrido() {
  const [activa, setActiva] = useState(0);
  const reducido = useReducedMotion();
  const p = pantallas[activa];
  const f = fuente(p.img);

  // un enlace #pantalla-calendario (el menú del sitio) abre esa pantalla
  useEffect(() => {
    const leer = () => {
      const i = pantallas.findIndex((x) => location.hash === `#pantalla-${x.id}`);
      if (i >= 0) setActiva(i);
    };
    leer();
    addEventListener("hashchange", leer);
    return () => removeEventListener("hashchange", leer);
  }, []);

  // las demás pantallas se cargan en segundo plano para que el cambio sea inmediato
  useEffect(() => {
    const precargar = () => pantallas.forEach((x) => {
      const im = new Image();
      im.sizes = "(min-width: 1280px) 1280px, 96vw";
      im.srcset = fuente(x.img).srcSet;
    });
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(precargar);
    else setTimeout(precargar, 1500);
  }, []);

  const suave = reducido ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 } as const;

  return (
    <div className="cx-tour">
      <div className="cx-tour__bar grid">
        {/* system.js mueve el foco con las flechas; aquí el foco y el clic eligen la pantalla */}
        <div className="cx-tour__tabs span-6" role="tablist" aria-label="Pantallas de Cuadrix">
          {pantallas.map((x, i) => {
            const on = i === activa;
            return (
              <button
                key={x.id}
                id={`pantalla-${x.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                className={on ? "cx-tab is-on" : "cx-tab"}
                onClick={() => setActiva(i)}
                onFocus={() => setActiva(i)}
              >
                {on && <motion.span className="cx-tab__pill" layoutId="cx-tab-pill" transition={suave} aria-hidden="true" />}
                <span className="cx-tab__name">{x.pestana}</span>
              </button>
            );
          })}
        </div>
        <div className="cx-tour__text span-6 start-7" aria-live="polite">
          <AnimatePresence initial={false} mode="wait">
            <motion.p
              key={p.id}
              initial={reducido ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducido ? undefined : { opacity: 0, y: -6 }}
              transition={reducido ? { duration: 0 } : { duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {p.texto}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <div className="cx-tour__frame" role="tabpanel" aria-labelledby={`pantalla-${p.id}`}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={p.id}
            className="cx-tour__img"
            src={f.src}
            srcSet={f.srcSet}
            sizes="(min-width: 1280px) 1280px, 96vw"
            width={f.width}
            height={f.height}
            alt={p.alt}
            loading="lazy"
            decoding="async"
            initial={reducido ? false : { opacity: 0, scale: 1.015, y: 12, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={reducido ? undefined : { opacity: 0, scale: 0.995, filter: "blur(4px)" }}
            transition={reducido ? { duration: 0 } : { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
