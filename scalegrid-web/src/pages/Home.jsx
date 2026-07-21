import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { useSeo } from "../hooks/useSeo.js";
import { useCases } from "../data/useCases.js";
import logoImg from "../assets/images/logo.png";

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

export default function Home() {
  const { T, lang } = useLang();
  const { cases } = useCases();
  const heroTitleRef = useRef(null);
  const heroLeadRef = useRef(null);
  const heroRef = useRef(null);
  const ctaBtnRef = useRef(null);

  useReveal([lang]);
  useSeo({});

  // Hero title reveal (words fly in) — re-runs on language change.
  useEffect(() => {
    if (!heroTitleRef.current) return;
    gsap.set(heroTitleRef.current, { opacity: 1 });
    const split = new SplitText(heroTitleRef.current, {
      type: "words",
      wordsClass: "split-word split-word++",
      tag: "span",
    });
    const animation = gsap.from(split.words, {
      y: -100, opacity: 0, rotation: "random(-80, 80)",
      stagger: 0.1, duration: 1, ease: "back.out(1.7)",
    });
    return () => { animation.kill(); split.revert(); };
  }, [lang]);

  // Hero lead scramble-in.
  useEffect(() => {
    if (!heroLeadRef.current) return;
    const animation = gsap.to(heroLeadRef.current, {
      scrambleText: { text: T("hero_lead"), chars: "upperAndLowerCase", revealDelay: 0.1, tweenLength: true },
      ease: "power2.out", duration: 3.2,
    });
    return () => { animation.kill(); };
  }, [lang, T]);

  // Magnetic hero CTA button.
  useEffect(() => {
    if (!ctaBtnRef.current || !heroRef.current) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const btn = ctaBtnRef.current;
    const hero = heroRef.current;
    const xTo = gsap.quickTo(btn, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.6, ease: "power3" });
    const onMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const currentX = gsap.getProperty(btn, "x") || 0;
      const currentY = gsap.getProperty(btn, "y") || 0;
      const origCenterX = rect.left - currentX + rect.width / 2;
      const origCenterY = rect.top - currentY + rect.height / 2;
      xTo(e.clientX - origCenterX);
      yTo(e.clientY - origCenterY);
    };
    const onMouseLeave = () => { xTo(0); yTo(0); };
    hero.addEventListener("mousemove", onMouseMove);
    hero.addEventListener("mouseleave", onMouseLeave);
    return () => {
      hero.removeEventListener("mousemove", onMouseMove);
      hero.removeEventListener("mouseleave", onMouseLeave);
      gsap.set(btn, { clearProps: "x,y" });
    };
  }, []);

  const preview = cases.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="hero">
        <div className="grid"></div>
        <div className="glow"></div>
        <div className="wrap hero-inner">
          <div className="hero-left">
            <span className="tagline">{T("hero_tag")}</span>
            <h1 ref={heroTitleRef} style={{ opacity: 0 }}>
              {T("hero_title_pre")}<span className="hl">{T("hero_hl")}</span>
            </h1>
            <p className="lead" ref={heroLeadRef}>{T("hero_lead")}</p>
            <div className="hero-cta">
              <Link ref={ctaBtnRef} to="/contacto" className="btn btn-primary">{T("hero_cta1")}</Link>
              <Link to="/portafolio" className="btn btn-ghost">{T("hero_cta2")}</Link>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-visual">
              <div className="ring r1"></div>
              <div className="ring r2"></div>
              <span className="chip a">CI/CD ✓ deploy</span>
              <span className="chip b">99.9% uptime</span>
              <span className="chip c">API · scale</span>
              <img src={logoImg} alt="ScaleGrid Tech Dragon" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST MARQUEE */}
      <div className="trust">
        <div className="row" id="marq">
          <span>NORTHWIND</span><span>VERTEX LABS</span><span>ATLAS FINTECH</span>
          <span>QUANTUM HEALTH</span><span>MERIDIAN</span><span>AXIOM</span><span>NOVADATA</span>
          <span>NORTHWIND</span><span>VERTEX LABS</span><span>ATLAS FINTECH</span>
          <span>QUANTUM HEALTH</span><span>MERIDIAN</span><span>AXIOM</span><span>NOVADATA</span>
        </div>
      </div>

      {/* SERVICES */}
      <section className="sec" id="servicios">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ 01 ]</span>
            <h2>{T("svc_title")}</h2>
            <span className="sub">{T("svc_sub")}</span>
          </div>
          <div className="svc-grid">
            <div className="svc primary reveal">
              <div className="top"><span className="num">SVC_01</span><span className="tag">{T("svc1_tag")}</span></div>
              <h3>{T("svc1_title")}</h3>
              <p>{T("svc1_desc")}</p>
              <ul><li>{T("svc1_a")}</li><li>{T("svc1_b")}</li><li>{T("svc1_c")}</li><li>{T("svc1_d")}</li></ul>
            </div>
            <div className="svc secondary reveal">
              <div className="top"><span className="num">SVC_02</span><span className="tag">{T("svc2_tag")}</span></div>
              <h3>{T("svc2_title")}</h3>
              <p>{T("svc2_desc")}</p>
              <ul><li>{T("svc2_a")}</li><li>{T("svc2_b")}</li><li>{T("svc2_c")}</li><li>{T("svc2_d")}</li></ul>
            </div>
          </div>
          <div className="caps">
            <div className="cap reveal"><span className="k">cap_01</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></div><h4>{T("cap1_t")}</h4><p>{T("cap1_d")}</p></div>
            <div className="cap reveal"><span className="k">cap_02</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></div><h4>{T("cap2_t")}</h4><p>{T("cap2_d")}</p></div>
            <div className="cap reveal"><span className="k">cap_03</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg></div><h4>{T("cap3_t")}</h4><p>{T("cap3_d")}</p></div>
            <div className="cap reveal"><span className="k">cap_04</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><h4>{T("cap4_t")}</h4><p>{T("cap4_d")}</p></div>
            <div className="cap reveal"><span className="k">cap_05</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg></div><h4>{T("cap5_t")}</h4><p>{T("cap5_d")}</p></div>
            <div className="cap reveal"><span className="k">cap_06</span><div className="ci"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.2-8.5"/><path d="M21 3v6h-6"/></svg></div><h4>{T("cap6_t")}</h4><p>{T("cap6_d")}</p></div>
          </div>
          <div className="reveal" style={{ marginTop: 26 }}>
            <Link to="/servicios" className="btn btn-ghost">{T("svc_see_all")}</Link>
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className="sec" id="stack">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ 02 ]</span>
            <h2>{T("stack_title")}</h2>
            <span className="sub">{T("stack_sub")}</span>
          </div>
          <div className="stack-grid">
            <div className="stk reveal"><span className="lbl">{T("stk1")}</span><ul><li>React / Next.js<span>SSR</span></li><li>TypeScript<span>type-safe</span></li><li>Astro<span>static</span></li><li>Tailwind<span>UI</span></li></ul></div>
            <div className="stk reveal"><span className="lbl">{T("stk2")}</span><ul><li>CodeIgniter 4<span>PHP</span></li><li>Node.js<span>API</span></li><li>Python<span>data</span></li><li>MySQL<span>SQL</span></li></ul></div>
            <div className="stk reveal"><span className="lbl">{T("stk3")}</span><ul><li>AWS / GCP<span>cloud</span></li><li>Docker<span>containers</span></li><li>Kubernetes<span>orchestr.</span></li><li>Cloudflare<span>edge</span></li></ul></div>
            <div className="stk reveal"><span className="lbl">{T("stk4")}</span><ul><li>GitHub Actions<span>ci/cd</span></li><li>Terraform<span>iac</span></li><li>Grafana<span>monitor</span></li><li>Redis<span>cache</span></li></ul></div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec" id="proceso">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ 03 ]</span>
            <h2>{T("proc_title")}</h2>
            <span className="sub">{T("proc_sub")}</span>
          </div>
          <div className="pipe">
            <div className="pnode reveal"><div className="step">01_DISCOVERY</div><div className="bar"><i></i></div><h3>{T("p1_t")}</h3><p>{T("p1_d")}</p><span className="dur">{T("p1_w")}</span></div>
            <div className="pnode reveal"><div className="step">02_DESIGN</div><div className="bar"><i></i></div><h3>{T("p2_t")}</h3><p>{T("p2_d")}</p><span className="dur">{T("p2_w")}</span></div>
            <div className="pnode reveal"><div className="step">03_BUILD</div><div className="bar"><i></i></div><h3>{T("p3_t")}</h3><p>{T("p3_d")}</p><span className="dur">{T("p3_w")}</span></div>
            <div className="pnode reveal"><div className="step">04_DEPLOY</div><div className="bar"><i></i></div><h3>{T("p4_t")}</h3><p>{T("p4_d")}</p><span className="dur">{T("p4_w")}</span></div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <div className="stats">
        <div className="wrap"><div className="stats-grid">
          <div className="stat reveal"><div className="n" data-count="80" data-suffix="+">0</div><div className="l">{T("impact1")}</div></div>
          <div className="stat reveal"><div className="n" data-count="99.9" data-suffix="%">0</div><div className="l">{T("impact2")}</div></div>
          <div className="stat reveal"><div className="n" data-count="214" data-suffix="%">0</div><div className="l">{T("impact3")}</div></div>
          <div className="stat reveal"><div className="n" data-count="12" data-suffix="+">0</div><div className="l">{T("impact4")}</div></div>
        </div></div>
      </div>

      {/* PORTFOLIO PREVIEW */}
      <section className="sec" id="portafolio">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ 04 ]</span>
            <h2>{T("work_title")}</h2>
            <span className="sub">{T("work_sub")}</span>
          </div>
          <div className="work-grid">
            {preview.map((c) => (
              <Link key={c.slug} to={`/portafolio/${c.slug}`} className="case reveal" data-cat={c.cat}>
                <div className="thumb" style={c.img ? { backgroundImage: `url(${c.img})` } : undefined}>
                  <span className="pill">{c.meta}</span>
                </div>
                <div className="body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="res">
                    <div><b>{c.m1v}</b><span>{c.m1l}</span></div>
                    <div><b>{c.m2v}</b><span>{c.m2l}</span></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="reveal" style={{ marginTop: 26 }}>
            <Link to="/portafolio" className="btn btn-ghost">{T("work_see_all")}</Link>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="sec" id="modelos">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ 05 ]</span>
            <h2>{T("models_title")}</h2>
            <span className="sub">{T("models_sub")}</span>
          </div>
          <div className="model-grid">
            <div className="model feat reveal">
              <span className="badge">{T("m1_badge")}</span>
              <h3>{T("m1_t")}</h3>
              <div className="price"><span>{T("m1_from")}</span> <b>$8k</b> USD</div>
              <p className="desc">{T("m1_d")}</p>
              <ul><li>{T("m1_a")}</li><li>{T("m1_b")}</li><li>{T("m1_c")}</li><li>{T("m1_d2")}</li></ul>
              <Link to="/contacto" className="btn btn-primary mbtn">{T("m_cta")}</Link>
            </div>
            <div className="model reveal">
              <span className="badge">{T("m2_badge")}</span>
              <h3>{T("m2_t")}</h3>
              <div className="price"><span>{T("m2_from")}</span> <b>$5k</b> USD</div>
              <p className="desc">{T("m2_d")}</p>
              <ul><li>{T("m2_a")}</li><li>{T("m2_b")}</li><li>{T("m2_c")}</li><li>{T("m2_d2")}</li></ul>
              <Link to="/contacto" className="btn btn-ghost mbtn">{T("m_cta2")}</Link>
            </div>
            <div className="model reveal">
              <span className="badge">{T("m3_badge")}</span>
              <h3>{T("m3_t")}</h3>
              <div className="price"><span>{T("m3_from")}</span> <b>$2k</b> USD/mes</div>
              <p className="desc">{T("m3_d")}</p>
              <ul><li>{T("m3_a")}</li><li>{T("m3_b")}</li><li>{T("m3_c")}</li><li>{T("m3_d2")}</li></ul>
              <Link to="/contacto" className="btn btn-ghost mbtn">{T("m_cta3")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ 06 ]</span>
            <h2>{T("tst_title")}</h2>
            <span className="sub">{T("tst_sub")}</span>
          </div>
          <div className="tst-grid">
            <div className="tst reveal"><p className="q">{T("tst1_q")}</p><div className="who"><div className="av">CM</div><div><b>Carla Méndez</b><span>{T("tst1_w")}</span></div></div></div>
            <div className="tst reveal"><p className="q">{T("tst2_q")}</p><div className="who"><div className="av">JR</div><div><b>Javier Ruiz</b><span>{T("tst2_w")}</span></div></div></div>
            <div className="tst reveal"><p className="q">{T("tst3_q")}</p><div className="who"><div className="av">LT</div><div><b>Laura Torres</b><span>{T("tst3_w")}</span></div></div></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" id="faq">
        <div className="wrap sec-inner">
          <div className="sechead reveal">
            <span className="idx">[ 07 ]</span>
            <h2>{T("faq_title")}</h2>
            <span className="sub">{T("faq_sub")}</span>
          </div>
          <Faq />
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta">
        <div className="glow"></div>
        <div className="wrap cta-inner reveal">
          <h2>{T("cta_title_pre")}<span className="hl">{T("cta_title_hl")}</span>{T("cta_title_post")}</h2>
          <p>{T("cta_sub")}</p>
          <div className="row">
            <Link to="/contacto" className="btn btn-primary">{T("cta_b1")}</Link>
            <Link to="/portafolio" className="btn btn-ghost">{T("cta_b2")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

const FAQ_DATA = [
  { q: "faq1_q", a: "faq1_a", num: "Q1" },
  { q: "faq2_q", a: "faq2_a", num: "Q2" },
  { q: "faq3_q", a: "faq3_a", num: "Q3" },
  { q: "faq4_q", a: "faq4_a", num: "Q4" },
  { q: "faq5_q", a: "faq5_a", num: "Q5" },
];

function Faq() {
  const { T } = useLang();
  const [open, setOpen] = useState(null);
  return (
    <div className="faq reveal">
      {FAQ_DATA.map((item, idx) => (
        <div key={idx} className={`qa${open === idx ? " open" : ""}`}>
          <button onClick={() => setOpen(open === idx ? null : idx)}>
            <span><span className="qmark">{item.num}</span> <span>{T(item.q)}</span></span>
            <span className="ico"></span>
          </button>
          <div className="ans" style={{ maxHeight: open === idx ? "400px" : undefined }}>
            <p>{T(item.a)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
