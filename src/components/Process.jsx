import SectionHead from "./SectionHead";

const STEPS = [
  { step: "01_DISCOVERY", title: "Descubrimiento", text: "Entendemos tu negocio y tus objetivos, y definimos las secciones y el contenido de tu sitio.", dur: "inicio" },
  { step: "02_DESIGN", title: "Diseño", text: "Diseñamos la imagen y la experiencia de tu sitio y la revisamos contigo antes de programar.", dur: "revisión contigo" },
  { step: "03_BUILD", title: "Desarrollo", text: "Programamos tu sitio por etapas y te mostramos avances para que los revises y opines.", dur: "avances por etapa" },
  { step: "04_DEPLOY", title: "Publicación & continuidad", text: "Publicamos tu sitio en tu dominio y lo mantenemos seguro, respaldado y actualizado.", dur: "continuo" },
];

export default function Process({ idx = "02" }) {
  return (
    <section className="sec" id="proceso">
      <div className="wrap sec-inner">
        <SectionHead idx={idx} title="Proceso · Pipeline" sub="De la idea a tu sitio publicado, paso a paso." />
        <div className="pipe">
          {STEPS.map((s) => (
            <div className="pnode reveal" key={s.step}>
              <div className="step">{s.step}</div>
              <div className="bar"><i></i></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="dur">{s.dur}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
