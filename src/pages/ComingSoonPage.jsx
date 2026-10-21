import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Brand from "../components/Brand";
import BuildTerminal from "../components/BuildTerminal";
import Contact from "../components/Contact";
import { SERVICE_PAGES } from "../content/services";
import { CONTACT_EMAIL } from "../config";
import logo from "../assets/images/logo.png";

gsap.registerPlugin(SplitText);

// Página única mientras el sitio está en construcción (COMING_SOON en config.js).
export default function ComingSoonPage({ service, onServiceChange }) {
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const split = new SplitText(titleRef.current, { type: "words", wordsClass: "split-word", tag: "span" });
      gsap.from(split.words, { y: 40, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out" });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <header id="top">
        <div className="wrap nav">
          <Brand />
          <a href="#contacto" className="btn btn-primary soon-cta">contactanos()</a>
        </div>
      </header>

      <main>
        <section className="hero soon-hero" id="hero">
          <div className="grid"></div>
          <div className="glow"></div>
          <div className="wrap soon-inner">
            <div className="soon-copy">
              <span className="tagline">// nuevo_sitio · en_construcción</span>
              <h1 ref={titleRef}>Estamos construyendo nuestro nuevo sitio.</h1>
              <p className="lead">Mientras lo terminamos, seguimos trabajando: diseñamos y desarrollamos landing pages, sitios corporativos y tiendas en línea. Cuéntanos tu proyecto y te respondemos en menos de 24 h hábiles.</p>
              <ul className="soon-chips">
                {SERVICE_PAGES.map((p) => <li key={p.slug}>{p.name}</li>)}
              </ul>
              <div className="hero-cta">
                <a href="#contacto" className="btn btn-primary">Cotiza tu proyecto →</a>
              </div>
            </div>
            <div className="soon-visual">
              <img className="soon-dragon" src={logo} alt="" aria-hidden="true" />
              <BuildTerminal />
            </div>
          </div>
        </section>

        <Contact service={service} onServiceChange={onServiceChange} />
      </main>

      <footer className="soon-foot">
        <div className="wrap">
          <span suppressHydrationWarning>© {new Date().getFullYear()} ScaleGrid Tech · Ciudad Juárez, Chihuahua</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </footer>
    </>
  );
}
