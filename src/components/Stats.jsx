// Banda de compromisos: los números se animan con useReveal ([data-count]).
// El HTML lleva el valor final para que lo lean buscadores y rastreadores.
const STATS = [
  { count: 24, suffix: " h", label: "para responder tu solicitud" },
  { count: 100, suffix: "%", label: "adaptado a celulares" },
  { count: 100, suffix: "%", label: "código y accesos tuyos" },
  { count: 4, suffix: "", label: "etapas claras de principio a fin" },
];

export default function Stats() {
  return (
    <div className="stats">
      <div className="wrap">
        <div className="stats-grid">
          {STATS.map((s) => (
            <div className="stat reveal" key={s.label}>
              <div className="n" data-count={s.count} data-suffix={s.suffix}>{`${s.count}${s.suffix}`}</div>
              <div className="l">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
