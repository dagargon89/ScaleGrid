import { useState } from "react";
import Brand from "./Brand";
import { SERVICE_PAGES } from "../content/services";

// Menú desplegable de servicios. Se abre al pasar el cursor, con clic o con
// teclado; se cierra al salir, al perder el foco o con Escape.
function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div
      className={`navdrop${open ? " open" : ""}`}
      // Solo el ratón abre al pasar: en pantallas táctiles el toque ya dispara el clic.
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && close()}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={(e) => { if (e.key === "Escape") close(); }}
    >
      <button type="button" className="navdrop-btn" aria-expanded={open} aria-controls="menu-servicios"
        // Con ratón el menú ya se abrió al pasar el cursor: el clic no debe cerrarlo.
        onClick={(e) => setOpen((o) => (e.nativeEvent.pointerType === "mouse" ? true : !o))}
      >
        Servicios
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div className="navdrop-panel" id="menu-servicios">
        <div className="navdrop-grid">
          {SERVICE_PAGES.map((p) => (
            <a key={p.slug} href={`/${p.slug}/`} onClick={close}>
              <b>{p.name}</b>
              <span>{p.cardText}</span>
            </a>
          ))}
        </div>
        <a className="navdrop-all" href="/#servicios" onClick={close}>Ver todos los servicios →</a>
      </div>
    </div>
  );
}

export default function Header({ onMenuOpen }) {
  return (
    <header id="top">
      <div className="wrap nav">
        <Brand />
        <nav className="navlinks">
          <ServicesMenu />
          <a href="/cotizador/">Cotizador</a>
          <a href="/#planes">Planes</a>
          <a href="/#incluye">Incluye</a>
          <a href="/#faq">Preguntas</a>
        </nav>
        <div className="nav-right">
          <a href="#contacto" className="btn btn-primary">Contáctanos</a>
          <button className="menu-toggle" aria-label="Menú" onClick={onMenuOpen}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
