import { useEffect } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import { fuente } from "../data/capturas";

// La pantalla de Inicio real de Cuadrix entra una vez al cargar; luego llega la lista de correos
// recibidos y se marca lo que falta («Faltan 18 documentos»). Si la pantalla de Inicio cambia, ajustar .cx-mark en inicio.css.
// Sin JavaScript todo se ve quieto: solo html.cx-anim (que pone el script de la cabecera) lo oculta
// antes de la entrada, y html.cx-anim-ok lo muestra si este componente no llegara a cargar.
export default function HeroCaptura() {
  const reducido = useReducedMotion();
  const [raiz, animar] = useAnimate();
  const inicio = fuente("inicio");
  const correos = fuente("correos");

  useEffect(() => {
    const listo = () => document.documentElement.classList.add("cx-anim-ok");
    if (reducido) { listo(); return; }
    const resorte = { type: "spring", stiffness: 90, damping: 20, mass: 1 } as const;
    animar(".cx-ventana--main", { opacity: [0, 1], y: [64, 0], scale: [0.96, 1] }, { ...resorte, delay: 0.25 });
    animar(".cx-ventana--float", { opacity: [0, 1], y: [32, 0], x: [-16, 0] }, { ...resorte, delay: 0.75 });
    animar(".cx-mark", { opacity: [0, 1], scale: [1.08, 1] }, { delay: 1.15, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] })
      .then(listo);
  }, [reducido, animar]);

  return (
    <div className="cx-hero-shot" ref={raiz}>
      <div className="cx-ventana cx-ventana--main">
        <img
          src={inicio.src}
          srcSet={inicio.srcSet}
          sizes="(min-width: 1024px) 900px, 640px"
          width={inicio.width}
          height={inicio.height}
          alt="La pantalla de Inicio de Cuadrix: faltan 18 documentos de 7 clientes, una solicitud vencida y un vencimiento DIAN de la semana"
          fetchPriority="high"
          decoding="async"
        />
        <span className="cx-mark" aria-hidden="true" />
      </div>
      <div className="cx-ventana cx-ventana--float">
        <img
          src={correos.src}
          srcSet={correos.srcSet}
          sizes="440px"
          width={correos.width}
          height={correos.height}
          alt="Correo de entrada de Cuadrix: dos respuestas de clientes con sus archivos guardados en la solicitud"
          decoding="async"
        />
      </div>
    </div>
  );
}
