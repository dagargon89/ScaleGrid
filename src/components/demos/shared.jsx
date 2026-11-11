import { useEffect, useRef } from "react";

// Piezas compartidas por las aperturas interactivas (Showcase) de cada servicio.

// "Grupo Peña S.A." → "grupopenasa" para armar el dominio de ejemplo.
export const toDomain = (name) =>
  (name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "") || "tuempresa") + ".com";

export const Icon = ({ children, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

// Texto editable en su sitio. El DOM no se controla desde React (el cursor
// saltaría); solo se reescribe cuando el valor cambia desde fuera.
export function Editable({ as: Tag = "span", value, onChange, label, className = "" }) {
  const ref = useRef(null);
  const initial = useRef(value).current;
  useEffect(() => {
    if (ref.current && ref.current.textContent !== value) ref.current.textContent = value;
  }, [value]);
  return (
    <Tag
      ref={ref} className={`ms-edit ${className}`} contentEditable suppressContentEditableWarning
      role="textbox" aria-label={label} spellCheck={false}
      onInput={(e) => onChange(e.currentTarget.textContent)}
      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
      onPaste={(e) => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); }}
    >{initial}</Tag>
  );
}
