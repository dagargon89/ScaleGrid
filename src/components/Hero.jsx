import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

const META = [
  { n: "24 h", l: "para responderte" },
  { n: "Desde $8,000", l: "MXN + IVA con factura" },
  { n: "100%", l: "código y accesos tuyos" },
];

export default function Hero() {
  const titleRef = useRef(null);
  const leadRef = useRef(null);
  const canvasRef = useRef(null);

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

  // Rejilla 3D: three.js se carga aparte para no pesar en la carga inicial.
  useEffect(() => {
    let dispose = null;
    let cancelled = false;
    import("../lib/heroGrid").then(({ startHeroGrid }) => {
      if (cancelled) return;
      dispose = startHeroGrid(canvasRef.current);
      if (dispose) canvasRef.current.classList.add("on");
    }).catch(() => {});
    return () => {
      cancelled = true;
      if (dispose) dispose();
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="grid"></div>
      <div className="glow"></div>
      <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true"></canvas>
      <div className="hero-scrim"></div>
      <div className="wrap hero-inner">
        <div className="hero-left">
          <span className="tagline">Estudio de desarrollo web · Precios claros</span>
          <h1 ref={titleRef}>Sitios web rápidos para <span className="hl">convertir visitas en clientes reales.</span></h1>
          <p className="lead" ref={leadRef}>Diseñamos landing pages y sitios corporativos con precios claros desde $8,000 MXN, opción bilingüe (ES / EN), factura CFDI y optimizados para Google y WhatsApp.</p>
          <div className="hero-cta">
            <a href="/cotizador/" className="btn btn-primary">Calcular precio en 2 min →</a>
            <a href="#planes" className="btn btn-ghost">Ver precios de referencia</a>
          </div>
          <div className="hero-meta">
            {META.map((m) => <div key={m.l}><b>{m.n}</b>{m.l}</div>)}
          </div>
        </div>
      </div>
      <span className="hero-hint">mueve el cursor → la rejilla responde</span>
    </section>
  );
}
