import { useState } from "react";
import { CONTACT_EMAIL } from "../config";

export const SERVICES = [
  "Sitio corporativo", "Landing page", "Tienda en línea", "Sitio para negocio local",
  "Portafolio o sitio personal", "Micrositio o evento", "Blog o sitio de contenido",
  "Hosting y mantenimiento", "Otro",
];
const WHEN = ["Lo antes posible", "En 1 a 2 meses", "En más de 2 meses", "Solo estoy explorando"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// El formulario guarda cada solicitud en Firestore (colección "contactos").
export default function Contact({ service, onServiceChange }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  const done = (form) => {
    form.reset();
    onServiceChange(SERVICES[0]);
    setSent(true);
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    const name = f.name.trim();
    const email = f.email.trim();
    const message = f.message.trim();

    if (!name || !EMAIL_RE.test(email) || !message) {
      setSent(false);
      setError("Completa nombre, correo válido y mensaje.");
      return;
    }
    setError(null);

    // Honeypot: los bots llenan el campo oculto; fingimos éxito sin guardar nada.
    if (f.website) {
      done(form);
      return;
    }

    setSending(true);
    try {
      // Firestore se carga solo al enviar, para no pesar en la carga inicial.
      const { saveContact } = await import("../lib/firebase");
      await saveContact({ name, company: f.company.trim(), email, service: f.service, when: f.when, message });
      done(form);
    } catch (err) {
      console.error("No se pudo enviar el formulario:", err);
      setSent(false);
      setError(<>No pudimos enviar tu mensaje. Escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="sec" id="contacto" style={{ borderBottom: 0 }}>
      <div className="wrap sec-inner">
        <div className="contact-grid">
          <div className="contact-l reveal">
            <h2>Hablemos de tu próximo sitio.</h2>
            <p className="lead">Cuéntanos qué necesitas construir. Te respondemos con una propuesta inicial y un estimado de tiempos.</p>
            <div className="cinfo">
              <div className="row"><span className="ic">@</span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
              <div className="row"><span className="ic">#</span><span>Respuesta en menos de 24 h hábiles</span></div>
              <div className="row"><span className="ic">⊚</span><span>Ciudad de México · Remoto global</span></div>
            </div>
          </div>

          <form className="reveal" noValidate onSubmit={handleSubmit}>
            <div className="two">
              <div className="field"><label htmlFor="f_name">Nombre</label><input id="f_name" name="name" required maxLength={100} type="text" placeholder="jane_doe" /></div>
              <div className="field"><label htmlFor="f_company">Empresa o negocio</label><input id="f_company" name="company" maxLength={120} type="text" placeholder="acme_inc" /></div>
            </div>
            <div className="field"><label htmlFor="f_email">Correo</label><input id="f_email" name="email" required maxLength={254} type="email" placeholder="jane@acme.com" /></div>
            <div className="two">
              <div className="field"><label htmlFor="f_service">Servicio</label>
                <select id="f_service" name="service" value={service} onChange={(e) => onServiceChange(e.target.value)}>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="field"><label htmlFor="f_when">¿Cuándo quieres lanzar?</label>
                <select id="f_when" name="when">
                  {WHEN.map((w) => <option key={w}>{w}</option>)}
                </select>
              </div>
            </div>
            <div className="field"><label htmlFor="f_msg">Mensaje</label><textarea id="f_msg" name="message" required maxLength={5000} placeholder="// describe tu proyecto"></textarea></div>

            {/* Honeypot anti-spam: oculto para personas, los bots lo llenan */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
              <label htmlFor="f_website">No llenar</label><input id="f_website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }} disabled={sending}>
              {sending ? "enviando…" : "enviar_solicitud()"}
            </button>
            <div className={`ok${sent ? " show" : ""}`}>✓ <span>¡Mensaje recibido! Te respondemos en menos de 24 h hábiles.</span></div>
            {error && <div className="form-err">✕ <span>{error}</span></div>}
          </form>
        </div>
      </div>
    </section>
  );
}
