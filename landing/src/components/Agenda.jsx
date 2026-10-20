import SectionHead from "./SectionHead";
import { AGENDA_URL } from "../config";

// Opcional: se muestra solo si AGENDA_URL está configurado en src/config.js.
export default function Agenda() {
  if (!AGENDA_URL) return null;
  return (
    <section className="sec" id="agenda">
      <div className="wrap sec-inner">
        <SectionHead idx="cal" title="Agenda una llamada" sub="Elige el horario que mejor te funcione." />
        <div className="agenda-embed reveal">
          <iframe src={AGENDA_URL} title="Agenda una llamada" loading="lazy" frameBorder="0" />
        </div>
      </div>
    </section>
  );
}
