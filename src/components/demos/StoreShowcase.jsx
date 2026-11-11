import "../../styles/showcase-store.css";
import { useRef, useState } from "react";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { Icon, Editable, toDomain } from "./shared";

// Íconos de las tarjetas "¿Para quién es?", en el orden de page.audience.
export const audienceIcons = [
  <path d="M3 9l1.5-5h15L21 9M3 9v1a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9M3 9h18M5 13v8h14v-8M10 21v-5h4v5" />,
  <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M12 15.5s-3-1.8-3-4a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.2-3 4-3 4z" /></>,
  <><path d="M12 3 3 7.5v9L12 21l9-4.5v-9z" /><path d="M3 7.5 12 12l9-4.5M12 12v9M7.5 5.25l9 4.5" /></>,
];

// Landing de tiendas en línea: la imagen principal es una mini tienda que
// funciona (catálogo, carrito y compra simulada). Todo lo demás de la página
// reacciona a lo que el visitante hace en ella.
const BRANDS = [
  { name: "Terracota", color: "#C2410C" },
  { name: "Verde bosque", color: "#166534" },
  { name: "Azul", color: "#1D4ED8" },
  { name: "Vino", color: "#9F1239" },
  { name: "Grafito", color: "#334155" },
];

const DEVICES = [
  { id: "desktop", name: "Escritorio", width: "1080px", icon: <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> },
  { id: "tablet", name: "Tablet", width: "640px", icon: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M11 18h2" /></> },
  { id: "phone", name: "Celular", width: "350px", icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></> },
];

// Catálogo de demostración: nombres y precios inventados a propósito.
const BASE_PRODUCTS = [
  { id: "altura", name: "Café de altura", note: "Grano entero · 340 g", price: "260", art: "bag" },
  { id: "coldbrew", name: "Cold brew", note: "Botella · 500 ml", price: "85", art: "bottle" },
  { id: "taza", name: "Taza de cerámica", note: "Esmaltada · 300 ml", price: "190", art: "mug" },
  { id: "dripper", name: "Dripper de cerámica", note: "Para café filtrado", price: "380", art: "dripper" },
];
const DEFAULT_SHOP = "Café Norte";
const FIRST_ORDER = 1001;

const STATEMENT = "Tu catálogo, tu marca y tus clientes. Con carrito y pagos en línea. Abierta aunque tu negocio esté cerrado.".split(" ");

// Las "fotos" de producto son dibujos que toman el color de la marca.
const ART = {
  bag: (
    <>
      <ellipse className="a-s" cx="60" cy="108" rx="32" ry="4" />
      <path className="a-b" d="M37 30h46l5 71a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6z" />
      <rect className="a-d" x="35" y="20" width="50" height="12" rx="3" />
      <circle className="a-d" cx="60" cy="43" r="3" />
      <rect className="a-p" x="43" y="54" width="34" height="36" rx="4" />
      <ellipse className="a-b" cx="60" cy="67" rx="6" ry="8.5" transform="rotate(24 60 67)" />
      <path className="a-line" d="M62.5 59.5c-4 4-.5 8-5 15" />
      <rect className="a-l" x="50" y="81" width="20" height="3" rx="1.5" />
    </>
  ),
  bottle: (
    <>
      <ellipse className="a-s" cx="60" cy="108" rx="26" ry="4" />
      <path className="a-d" d="M51 30h18v9c0 7 11 10 11 22v40a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V61c0-12 11-15 11-22z" />
      <rect className="a-b" x="49" y="15" width="22" height="15" rx="3" />
      <rect className="a-p" x="40" y="66" width="40" height="26" />
      <circle className="a-b" cx="60" cy="76" r="5" />
      <rect className="a-l" x="50" y="85" width="20" height="3" rx="1.5" />
    </>
  ),
  mug: (
    <>
      <ellipse className="a-s" cx="57" cy="104" rx="36" ry="4.5" />
      <path className="a-hand" d="M79 54h6a11 11 0 0 1 0 22h-6" />
      <path className="a-b" d="M33 44h46v38a16 16 0 0 1-16 16H49a16 16 0 0 1-16-16z" />
      <rect className="a-d" x="33" y="44" width="46" height="7" />
      <path className="a-steam" d="M48 34c-4-5 4-8 0-14M64 34c-4-5 4-8 0-14" />
    </>
  ),
  dripper: (
    <>
      <ellipse className="a-s" cx="60" cy="106" rx="34" ry="4.5" />
      <path className="a-hand" d="M86 44h4a9 9 0 0 1 0 18h-9" />
      <path className="a-b" d="M30 36h60L72 78H48z" />
      <rect className="a-d" x="26" y="30" width="68" height="9" rx="4.5" />
      <path className="a-rib" d="M44 44l8 28M60 44v28M76 44l-8 28" />
      <rect className="a-d" x="36" y="78" width="48" height="7" rx="3.5" />
      <path className="a-l" d="M44 85h32v10a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6z" />
    </>
  ),
};
const Art = ({ kind }) => (
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">{ART[kind]}</svg>
);

const CartIcon = <><path d="M6 8h12l-1 12H7z" /><path d="M9 8V7a3 3 0 0 1 6 0v1" /></>;
const LockIcon = <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>;

const toNumber = (text) => Math.min(99999, parseInt(String(text).replace(/\D/g, ""), 10) || 0);
// Formato fijo (no toLocaleString) para que el prerenderizado y el navegador coincidan.
const money = (n) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
const toSlug = (name) =>
  name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "producto";

export default function StoreShowcase({ page, onQuote }) {
  const [shop, setShop] = useState(DEFAULT_SHOP);
  const [products, setProducts] = useState(BASE_PRODUCTS);
  const [cart, setCart] = useState({});
  const [panel, setPanel] = useState(null); // null | "cart" | "pay" | "done"
  const [orders, setOrders] = useState([]);
  const [added, setAdded] = useState({});
  const [focusId, setFocusId] = useState(BASE_PRODUCTS[0].id);
  const [brand, setBrand] = useState(BRANDS[0].color);
  const [dark, setDark] = useState(false);
  const [device, setDevice] = useState("desktop");

  const stageRef = useRef(null);
  const statementRef = useRef(null);
  useScrollProgress(stageRef, 1, 0.45);
  useScrollProgress(statementRef, 0.85, 0.3);

  const patch = (id, change) => {
    setFocusId(id);
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...change } : p)));
  };
  const add = (id) => {
    setFocusId(id);
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setAdded((a) => ({ ...a, [id]: (a[id] || 0) + 1 }));
  };
  const step = (id, delta) => {
    setCart((c) => {
      const qty = (c[id] || 0) + delta;
      const next = { ...c };
      if (qty > 0) next[id] = qty; else delete next[id];
      return next;
    });
    if (delta > 0) setAdded((a) => ({ ...a, [id]: (a[id] || 0) + 1 }));
  };

  const shownShop = shop.trim() || DEFAULT_SHOP;
  const domain = toDomain(shop);
  const nameOf = (p) => p.name.trim() || "Producto";
  const lines = products.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id], unit: toNumber(p.price) }));
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.qty * l.unit, 0);
  const focus = products.find((p) => p.id === focusId);
  const lastOrder = orders[orders.length - 1];
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalAdded = products.reduce((sum, p) => sum + (added[p.id] || 0), 0);
  const maxAdded = Math.max(1, ...products.map((p) => added[p.id] || 0));
  const width = DEVICES.find((d) => d.id === device).width;
  const path = { cart: "carrito", pay: "pago", done: "pedido-confirmado" }[panel] || "";

  const pay = (e) => {
    e.preventDefault();
    setOrders((list) => [...list, { n: FIRST_ORDER + list.length, total, count }]);
    setCart({});
    setPanel("done");
  };

  return (
    <>
      <section className="cs-hero" id="hero">
        <div className="wrap cs-hero-copy">
          <span className="cs-eyebrow">{page.name}</span>
          <h1>{page.h1}</h1>
          <p>{page.lead}</p>
          <div className="hero-cta">
            <a href="#contacto" className="btn btn-primary" onClick={onQuote}>Cotizar este servicio →</a>
            <a href="#incluye" className="btn btn-ghost">Qué incluye</a>
          </div>
        </div>

        <div className="cs-stage" ref={stageRef}>
          <div className="cs-light" aria-hidden="true"></div>
          <div className={`cs-browser${dark ? " dark" : ""}`} style={{ maxWidth: width, "--brand": brand }}>
            <div className="cs-bar">
              <span className="cs-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span className="cs-url"><Icon size={11}>{LockIcon}</Icon>{domain}/{path}</span>
            </div>

            <div className="st">
              <div className="st-nav">
                <span className="st-logo">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <rect className="a-b" width="24" height="24" rx="7" />
                    <ellipse cx="12" cy="12" rx="4.6" ry="6.6" transform="rotate(28 12 12)" fill="#fff" />
                    <path className="a-mark" d="M14.2 6.4c-3 3-.6 6-4.4 11.2" />
                  </svg>
                  <Editable value={shop} onChange={setShop} label="Nombre de la tienda" />
                </span>
                <button type="button" className={`st-cartbtn${count ? " full" : ""}`} aria-label={`Abrir carrito, ${count} ${count === 1 ? "producto" : "productos"}`} onClick={() => setPanel("cart")}>
                  <Icon size={17}>{CartIcon}</Icon>
                  <span>Carrito</span>
                  <b key={count}>{count}</b>
                </button>
              </div>

              <div className="st-body">
                <div className="st-banner">
                  <div className="st-banner-copy">
                    <span className="ms-pill">Tienda en línea</span>
                    <h3>Café de especialidad, directo a tu puerta.</h3>
                    <p>Elige, paga en línea y recibe tu pedido en casa.</p>
                  </div>
                  <svg className="st-banner-art" viewBox="0 0 300 200" aria-hidden="true" focusable="false">
                    <circle className="a-l" cx="170" cy="150" r="120" />
                    <g transform="translate(62 -6) scale(1.75)">{ART.bag}</g>
                    <g transform="translate(168 78) scale(1.08)">{ART.mug}</g>
                  </svg>
                </div>

                <div className="st-headrow">
                  <h4>Catálogo</h4>
                  <span>{products.length} productos · precios en MXN</span>
                </div>

                <ul className="st-grid">
                  {products.map((p) => (
                    <li key={p.id} className="st-card">
                      <div className="st-art"><Art kind={p.art} /></div>
                      <Editable as="b" value={p.name} label={`Nombre del producto: ${nameOf(p)}`} onChange={(v) => patch(p.id, { name: v })} />
                      <span className="st-note">{p.note}</span>
                      <div className="st-buy">
                        {/* Al salir del campo el precio se normaliza a solo dígitos. */}
                        <span className="st-price" onBlur={() => patch(p.id, { price: String(toNumber(p.price)) })}>
                          $<Editable value={p.price} label={`Precio de ${nameOf(p)} en pesos`} onChange={(v) => patch(p.id, { price: v })} />
                        </span>
                        <button type="button" className={`ms-btn st-add${cart[p.id] ? " in" : ""}`} aria-label={`Agregar ${nameOf(p)} al carrito`} onClick={() => add(p.id)}>
                          <Icon size={15}><path d="M12 5v14M5 12h14" /></Icon>
                          <span>Agregar</span>{cart[p.id] ? <em>{cart[p.id]}</em> : null}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {panel && (
                <>
                  <button type="button" className="st-scrim" aria-label="Cerrar carrito" onClick={() => setPanel(null)}></button>
                  <aside className="st-drawer" aria-label="Carrito de compras">
                    <div className="st-dhead">
                      <h4>{panel === "cart" ? "Tu carrito" : panel === "pay" ? "Pago" : "Pedido confirmado"}</h4>
                      <button type="button" className="st-x" aria-label="Cerrar carrito" onClick={() => setPanel(null)}>
                        <Icon size={16}><path d="M6 6l12 12M18 6 6 18" /></Icon>
                      </button>
                    </div>

                    {panel === "cart" && (lines.length === 0 ? (
                      <div className="st-empty">
                        <Icon size={26}>{CartIcon}</Icon>
                        <p>Tu carrito está vacío. Agrega un producto del catálogo.</p>
                        <button type="button" className="ms-link" onClick={() => setPanel(null)}>Ver catálogo →</button>
                      </div>
                    ) : (
                      <>
                        <ul className="st-lines">
                          {lines.map((l) => (
                            <li key={l.id}>
                              <div className="st-thumb"><Art kind={l.art} /></div>
                              <div className="st-line-copy"><b>{nameOf(l)}</b><span>{money(l.unit)} c/u</span></div>
                              <div className="st-qty">
                                <button type="button" aria-label={`Quitar uno de ${nameOf(l)}`} onClick={() => step(l.id, -1)}><Icon size={14}><path d="M5 12h14" /></Icon></button>
                                <span aria-label={`Cantidad: ${l.qty}`}>{l.qty}</span>
                                <button type="button" aria-label={`Agregar uno de ${nameOf(l)}`} onClick={() => step(l.id, 1)}><Icon size={14}><path d="M12 5v14M5 12h14" /></Icon></button>
                              </div>
                            </li>
                          ))}
                        </ul>
                        <div className="st-dfoot">
                          <div className="st-total"><span>Total</span><b>{money(total)} <small>MXN</small></b></div>
                          <button type="button" className="ms-btn" onClick={() => setPanel("pay")}>Ir a pagar</button>
                        </div>
                      </>
                    ))}

                    {panel === "pay" && (
                      <form className="st-pay" onSubmit={pay}>
                        <label>Nombre<input type="text" name="st-nombre" autoComplete="off" placeholder="Quien recibe" /></label>
                        <label>Correo<input type="text" name="st-correo" autoComplete="off" placeholder="Para enviar la confirmación" /></label>
                        <div className="st-method">
                          <Icon size={20}><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6.5 15h4" /></Icon>
                          <span>Tarjeta de ejemplo<small>•••• •••• •••• 0000</small></span>
                          <Icon size={15}>{LockIcon}</Icon>
                        </div>
                        <p className="st-fine">Pago simulado: aquí no se cobra nada ni se guardan datos.</p>
                        <div className="st-dfoot">
                          <div className="st-total"><span>Total</span><b>{money(total)} <small>MXN</small></b></div>
                          <button type="submit" className="ms-btn" disabled={count === 0}>Pagar {money(total)}</button>
                          <button type="button" className="ms-link" onClick={() => setPanel("cart")}>← Volver al carrito</button>
                        </div>
                      </form>
                    )}

                    {panel === "done" && lastOrder && (
                      <div className="st-done" role="status">
                        <i><Icon size={26}><path d="m5 12.5 4.5 4.5L19 7" /></Icon></i>
                        <b>¡Gracias por tu compra!</b>
                        <p>Pedido #{lastOrder.n} · {lastOrder.count} {lastOrder.count === 1 ? "producto" : "productos"} · {money(lastOrder.total)} MXN</p>
                        <p className="st-fine">Así termina una compra en tu tienda. Este pedido es solo de demostración.</p>
                        <button type="button" className="ms-btn" onClick={() => setPanel(null)}>Seguir comprando</button>
                      </div>
                    )}
                  </aside>
                </>
              )}
            </div>
          </div>

          <div className="cs-dock" role="toolbar" aria-label="Personalizar la tienda de ejemplo">
            <div className="cs-group">
              {BRANDS.map((b) => (
                <button key={b.color} type="button" className={`cs-dot${brand === b.color ? " on" : ""}`} style={{ "--c": b.color }}
                  aria-label={`Color ${b.name}`} aria-pressed={brand === b.color} onClick={() => setBrand(b.color)}></button>
              ))}
            </div>
            <div className="cs-group">
              <button type="button" className={`cs-opt${!dark ? " on" : ""}`} aria-label="Tema claro" aria-pressed={!dark} onClick={() => setDark(false)}>
                <Icon><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Icon>
              </button>
              <button type="button" className={`cs-opt${dark ? " on" : ""}`} aria-label="Tema oscuro" aria-pressed={dark} onClick={() => setDark(true)}>
                <Icon><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></Icon>
              </button>
            </div>
            <div className="cs-group">
              {DEVICES.map((d) => (
                <button key={d.id} type="button" className={`cs-opt${device === d.id ? " on" : ""}`} aria-label={d.name} aria-pressed={device === d.id} onClick={() => setDevice(d.id)}>
                  <Icon>{d.icon}</Icon>
                </button>
              ))}
            </div>
          </div>
          <p className="cs-caption">Es una tienda de ejemplo y funciona: agrega productos, completa la compra y haz clic en cualquier nombre o precio para cambiarlo.</p>
        </div>
      </section>

      <section className="cs-statement" ref={statementRef} style={{ "--n": STATEMENT.length }}>
        <p className="wrap">
          {STATEMENT.map((word, i) => <span key={i} style={{ "--i": i }}>{word} </span>)}
        </p>
      </section>

      <section className="cs-bento-sec">
        <div className="wrap">
          <div className="cs-head">
            <span className="cs-eyebrow">Lo que hay detrás</span>
            <h2>Cada pieza trabaja para que vendas.</h2>
            <p>Estas piezas siguen conectadas a la tienda de arriba: lo que hagas allá se refleja aquí.</p>
          </div>

          <div className="cs-bento" style={{ "--brand": brand }}>
            <article className="cs-tile wide">
              <div className="cs-tile-copy">
                <h3>Tus productos aparecen en Google.</h3>
                <p>Cada producto tiene su propia página, optimizada para que la encuentren al buscarlo.</p>
              </div>
              <div className="cs-serp" aria-hidden="true">
                <div className="cs-search"><Icon size={15}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>{nameOf(focus).toLowerCase()}</div>
                <div className="cs-result">
                  <span><i></i>{domain} › {toSlug(focus.name)}</span>
                  <b>{nameOf(focus)} | {shownShop}</b>
                  <em></em><em></em>
                </div>
              </div>
            </article>

            <article className="cs-tile">
              <div className="st-panel" aria-hidden="true">
                <div className="st-thumb"><Art kind={focus.art} /></div>
                <div className="st-fields">
                  <span>Nombre</span>
                  <div><b>{nameOf(focus)}</b><i></i></div>
                  <span>Precio</span>
                  <div><b>{money(toNumber(focus.price))} MXN</b></div>
                </div>
                <em><Icon size={12}><path d="m5 12 5 5 9-10" /></Icon>Guardado</em>
              </div>
              <h3>Tú administras tus productos.</h3>
              <p>Un panel sencillo para dar de alta productos y cambiar precios y fotos. Sin programar.</p>
            </article>

            <article className="cs-tile">
              <div className="st-charge" aria-hidden="true">
                <div className="st-cardart"><i></i><span>•••• •••• •••• 0000</span><Icon size={15}>{LockIcon}</Icon></div>
                <div className="st-charge-row"><span>{count === 0 ? "Carrito vacío" : `${count} en el carrito`}</span><b key={total}>{money(total)}</b></div>
              </div>
              <h3>Carrito y pagos en línea.</h3>
              <p>{count === 0 ? "Agrega algo al carrito de la tienda y mira aquí el total a cobrar." : "Tu cliente paga en la misma tienda. Elegimos contigo la opción de cobro que mejor se adapte a tu negocio."}</p>
            </article>

            <article className="cs-tile">
              <div className="st-open" aria-hidden="true">
                <span className="st-live"><i></i>Tienda abierta · 24 horas</span>
                <div className="cs-inbox">
                  <b key={orders.length}>{orders.length}</b>
                  <div className={lastOrder ? "on" : ""}><i></i><span>{lastOrder ? `Pedido #${lastOrder.n}` : "Nuevo pedido"}<small>{lastOrder ? `${money(lastOrder.total)} MXN · demo` : "Compra de esta demo"}</small></span></div>
                </div>
              </div>
              <h3>Vendes las 24 horas.</h3>
              <p>{orders.length === 0 ? "Completa una compra en la tienda de ejemplo y mira entrar el primer pedido." : "Así entra cada compra, aunque tu negocio esté cerrado."}</p>
            </article>

            <article className="cs-tile">
              <div className="cs-chart st-chart" aria-hidden="true">
                {products.map((p) => (
                  <div key={p.id}><i style={{ height: `${12 + ((added[p.id] || 0) / maxAdded) * 88}%` }}></i><span>{nameOf(p)}</span></div>
                ))}
              </div>
              <h3>Mide visitas y ventas.</h3>
              <p>Analítica configurada. En esta demo: {totalAdded} {totalAdded === 1 ? "producto" : "productos"} al carrito y {money(revenue)} en {orders.length} {orders.length === 1 ? "pedido" : "pedidos"}.</p>
            </article>

            <article className="cs-tile half">
              <div className="st-screens" aria-hidden="true">
                <div className="d1"><i></i><i></i><i></i><i></i></div>
                <div className="d2"><i></i><i></i><i></i><i></i></div>
                <div className="d3"><i></i><i></i></div>
              </div>
              <h3>Se adapta a cada pantalla.</h3>
              <p>Tu catálogo se ve y se compra bien en celulares, tablets y computadoras.</p>
            </article>

            <article className="cs-tile half">
              <div className="cs-lock" aria-hidden="true"><Icon size={16}>{LockIcon}</Icon>https://{domain}</div>
              <h3>Segura por defecto.</h3>
              <p>Certificado SSL y formularios protegidos, para ti y para quien te compra.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
