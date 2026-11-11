import { useEffect } from "react";
import Brand from "./Brand";

const LINKS = [
  ["/", "Inicio"],
  ["/#servicios", "Servicios"],
  ["/#proceso", "Proceso"],
  ["/#planes", "Planes"],
  ["/#incluye", "Qué incluye"],
  ["#contacto", "Contacto"],
];

export default function MobileDrawer({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <div className={`drawer${open ? " open" : ""}`}>
      <div className="dtop">
        <Brand onClick={onClose} />
        <button className="dclose" aria-label="Cerrar" onClick={onClose}>✕</button>
      </div>
      {LINKS.map(([href, label], i) => (
        <a key={href} href={href} onClick={onClose}>
          <span>{String(i + 1).padStart(2, "0")}</span><span>{label}</span>
        </a>
      ))}
      <a href="#contacto" className="btn btn-primary dbtn" onClick={onClose}>Contáctanos</a>
    </div>
  );
}
