const ITEMS = [
  "LANDING PAGES", "SITIOS CORPORATIVOS", "TIENDAS EN LÍNEA", "NEGOCIOS LOCALES",
  "PORTAFOLIOS", "MICROSITIOS Y EVENTOS", "BLOGS", "HOSTING", "MANTENIMIENTO",
];

// Banda móvil: la lista va duplicada para que el desplazamiento sea continuo.
export default function TrustBand() {
  return (
    <div className="trust">
      <div className="row">
        {[...ITEMS, ...ITEMS].map((item, i) => <span key={i}>{item}</span>)}
      </div>
    </div>
  );
}
