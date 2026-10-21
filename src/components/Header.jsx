import Brand from "./Brand";

export default function Header({ onMenuOpen }) {
  return (
    <header id="top">
      <div className="wrap nav">
        <Brand />
        <nav className="navlinks">
          <a href="/#servicios">servicios</a>
          <a href="/#planes">planes</a>
          <a href="/#incluye">incluye</a>
          <a href="/#faq">faq</a>
        </nav>
        <div className="nav-right">
          <a href="#contacto" className="btn btn-primary">contactanos()</a>
          <button className="menu-toggle" aria-label="Menú" onClick={onMenuOpen}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
