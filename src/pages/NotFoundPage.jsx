import { SERVICE_PAGES } from "../content/services";

// Página 404. Se muestra dentro del sitio (con encabezado y pie) para cualquier
// ruta desconocida; el build también la escribe en dist/404.html.
export default function NotFoundPage() {
  return (
    <section className="nf">
      <div className="wrap nf-inner">
        <div className="nf-code" aria-hidden="true">4<span>0</span>4</div>
        <span className="cs-eyebrow">Error 404</span>
        <h1>Esta página no existe.</h1>
        <p>Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.</p>
        <div className="hero-cta">
          <a href="/" className="btn btn-primary">Ir al inicio</a>
          <a href="/#contacto" className="btn btn-ghost">Contáctanos</a>
        </div>
        <nav className="nf-links" aria-label="Servicios">
          {SERVICE_PAGES.map((p) => <a key={p.slug} href={`/${p.slug}/`}>{p.name}</a>)}
        </nav>
      </div>
    </section>
  );
}
