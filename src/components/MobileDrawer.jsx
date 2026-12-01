import { useEffect, useState } from "react";
import Brand from "./Brand";
import { SERVICE_PAGES } from "../content/services";

const LINKS = [
  ["/cotizador/", "Cotizador 3D"],
  ["/#proceso", "Proceso"],
  ["/#planes", "Planes"],
  ["/#incluye", "Qué incluye"],
  ["#contacto", "Contacto"],
];

const num = (i) => String(i + 1).padStart(2, "0");

export default function MobileDrawer({ open, onClose }) {
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <div className={`drawer${open ? " open" : ""}`}>
      <div className="dtop">
        <Brand onClick={onClose} />
        <button className="dclose" aria-label="Cerrar" onClick={onClose}>✕</button>
      </div>
      <a href="/" onClick={onClose}><span>{num(0)}</span><span>Inicio</span></a>

      {/* Servicios se despliega para mostrar las landings de cada servicio */}
      <button type="button" className="dgroup" aria-expanded={servicesOpen} aria-controls="drawer-servicios" onClick={() => setServicesOpen((o) => !o)}>
        <span>{num(1)}</span><span>Servicios</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {servicesOpen && (
        <div className="dsub" id="drawer-servicios">
          {SERVICE_PAGES.map((p) => <a key={p.slug} href={`/${p.slug}/`} onClick={onClose}>{p.name}</a>)}
          <a href="/#servicios" onClick={onClose}>Ver todos los servicios →</a>
        </div>
      )}

      {LINKS.map(([href, label], i) => (
        <a key={href} href={href} onClick={onClose}>
          <span>{num(i + 2)}</span><span>{label}</span>
        </a>
      ))}
      <a href="#contacto" className="btn btn-primary dbtn" onClick={onClose}>Contáctanos</a>
    </div>
  );
}
