// Rejilla de tarjetas con ícono (servicios secundarios y "lo que incluye").
export default function CapGrid({ items }) {
  return (
    <div className="caps">
      {items.map(({ k, icon, title, text, price, href }) => (
        <div className="cap reveal" key={k}>
          <span className="k">{k}</span>
          <div className="ci">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{icon}</svg>
          </div>
          <h4>{title}</h4>
          <p>{text}</p>
          {price && <div className="cap-price">{price}</div>}
          {href && <a className="more" href={href}>Ver detalles →</a>}
        </div>
      ))}
    </div>
  );
}
