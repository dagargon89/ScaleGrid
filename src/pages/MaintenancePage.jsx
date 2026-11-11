import Brand from "../components/Brand";
import { CONTACT_EMAIL } from "../config";
import logo from "../assets/images/logo.png";

// Página única mientras el sitio está en mantenimiento (MAINTENANCE en config.js).
// No promete una hora de regreso: solo avisa y deja una forma de contacto.
export default function MaintenancePage() {
  return (
    <>
      <header id="top">
        <div className="wrap nav">
          <Brand />
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost soon-cta">Escríbenos</a>
        </div>
      </header>

      <main className="mt">
        <div className="wrap mt-inner">
          <span className="mt-pill"><i></i>En mantenimiento</span>
          <h1>Estamos haciendo mejoras. Volvemos pronto.</h1>
          <p>El sitio no está disponible por el momento. Si necesitas algo mientras tanto, escríbenos y te respondemos en menos de 24 h hábiles.</p>
          <div className="hero-cta">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary">{CONTACT_EMAIL}</a>
          </div>

          <div className="mt-card" role="img" aria-label="Aplicando mejoras al sitio">
            <div className="mt-logo" aria-hidden="true"><span></span><img src={logo} alt="" /></div>
            <div className="mt-status" aria-hidden="true">
              <b>Aplicando mejoras</b>
              <div className="mt-bar"><i></i></div>
            </div>
          </div>
        </div>
      </main>

      <footer className="soon-foot">
        <div className="wrap">
          <span suppressHydrationWarning>© {new Date().getFullYear()} ScaleGrid Tech · Ciudad Juárez, Chihuahua</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </footer>
    </>
  );
}
