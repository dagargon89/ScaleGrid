import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import logo from "../assets/images/logo.png";

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

export default function Hero() {
  const titleRef = useRef(null);
  const leadRef = useRef(null);

  // Animaciones del hero: título por palabras + texto "scramble".
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(titleRef.current, { type: "words", wordsClass: "split-word split-word++", tag: "span" });
      gsap.from(split.words, {
        y: -100, opacity: 0, rotation: "random(-80, 80)",
        stagger: 0.1, duration: 1, ease: "back.out(1.7)",
      });
      gsap.to(leadRef.current, {
        scrambleText: { text: leadRef.current.textContent, chars: "upperAndLowerCase", revealDelay: 0.1, tweenLength: true },
        ease: "power2.out", duration: 3.2,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="grid"></div>
      <div className="glow"></div>
      <div className="wrap hero-inner">
        <div className="hero-left">
          <span className="tagline">// estudio_desarrollo_web · agile-studio</span>
          <h1 ref={titleRef}>Infraestructura digital que <span className="hl">escala sin fricciones.</span></h1>
          <p className="lead" ref={leadRef}>Diseñamos y desarrollamos landing pages, sitios corporativos y tiendas en línea: rápidos, seguros y optimizados para aparecer en Google.</p>
          <div className="hero-cta">
            <a href="#contacto" className="btn btn-primary">Contáctanos →</a>
            <a href="#servicios" className="btn btn-ghost">Ver servicios</a>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-visual">
            <div className="ring r1"></div>
            <div className="ring r2"></div>
            <span className="chip a">SEO ✓ google</span>
            <span className="chip b">100% responsive</span>
            <span className="chip c">SSL · seguro</span>
            <img src={logo} alt="ScaleGrid Tech Dragon" />
          </div>
        </div>
      </div>
    </section>
  );
}
