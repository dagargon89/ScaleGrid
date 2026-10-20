import { useState } from "react";
import SectionHead from "./SectionHead";

const QUESTIONS = [
  ["¿Cuánto tarda en estar listo mi sitio?", "Depende del tipo de sitio y de su alcance: una landing page se entrega mucho más rápido que un sitio corporativo o una tienda en línea. Desde la primera reunión te damos un calendario claro con fechas de entrega."],
  ["¿Cuánto cuesta un sitio web?", "Cada proyecto se cotiza según lo que necesitas: tipo de sitio, número de secciones y funciones. Cuéntanos tu idea y te enviamos una propuesta sin costo ni compromiso."],
  ["¿Quién es dueño del sitio?", "Tú. Al finalizar te entregamos el 100% de la propiedad del código, los accesos y la documentación. Tendrás total independencia."],
  ["¿Podré actualizar el contenido yo mismo?", "Sí. En sitios corporativos, tiendas en línea y blogs incluimos un panel sencillo para que edites textos, imágenes y publicaciones sin saber programar."],
  ["¿Qué pasa después de publicar mi sitio?", "Puedes contratar el plan de hosting y mantenimiento: servidor, dominio, certificado SSL, respaldos, actualizaciones y horas de soporte para cambios. Así tu sitio se mantiene seguro y al día."],
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="sec" id="faq">
      <div className="wrap sec-inner">
        <SectionHead idx="05" title="Preguntas frecuentes" sub="Lo que necesitas saber antes de empezar." />
        <div className="faq reveal">
          {QUESTIONS.map(([q, a], i) => {
            const open = openIdx === i;
            return (
              <div className={`qa${open ? " open" : ""}`} key={q}>
                <button onClick={() => setOpenIdx(open ? null : i)}>
                  <span><span className="qmark">Q{i + 1}</span> <span>{q}</span></span>
                  <span className="ico"></span>
                </button>
                <div className="ans" style={open ? { maxHeight: "400px" } : undefined}><p>{a}</p></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
