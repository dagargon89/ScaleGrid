// ScaleGrid Tech — landing estática (sin backend).
// Textos: js/i18n.js (copia de los diccionarios del frontend React).

// ── Configuración ────────────────────────────────────────────────────────────
const CONTACT_EMAIL = "hola@scalegrid.studio";
const WHATSAPP_NUMBER = ""; // con lada país, sin +. Ej: "525500000000". Vacío = botón oculto.
const AGENDA_URL = "";      // Calendly o Cal.com. Vacío = sección oculta.

// Textos propios de la landing (no existían en el frontend original).
const EXTRA = {
  es: {
    per_month: "USD/mes",
    f_msg_ph: "// describe tu proyecto",
    f_mail_ok: "Abrimos tu correo con el mensaje listo. Si no se abrió, escríbenos a " + CONTACT_EMAIL + ".",
    f_required: "Completa nombre, correo válido y mensaje.",
    wa_msg: "Hola ScaleGrid Tech, me gustaría hablar sobre un proyecto.",
  },
  en: {
    per_month: "USD/mo",
    f_msg_ph: "// describe your project",
    f_mail_ok: "We opened your email app with the message ready. If it didn't open, write to " + CONTACT_EMAIL + ".",
    f_required: "Please fill in name, a valid email and message.",
    wa_msg: "Hi ScaleGrid Tech, I'd like to talk about a project.",
  },
};

// Casos de portafolio (copiados de src/data/cases.js).
const CASES = [
  { img: "img_38904d3d.jpg", cat: "corp", n: 1, v1: "+214%", v2: "1.2s" },
  { img: "img_6fa8ca8b.jpg", cat: "mvp", n: 2, v1: { es: "6 sem", en: "6 wks" }, v2: "$0→1M" },
  { img: "img_69438953.jpg", cat: "corp", n: 3, v1: "99.9%", v2: { es: "5 idiomas", en: "5 languages" } },
  { img: "img_967111d1.jpg", cat: "mvp", n: 4, v1: "+12k", v2: "4.8★" },
  { img: "img_0698f0ca.jpg", cat: "corp", n: 5, v1: "+180%", v2: "0.9s" },
  { img: "img_18ad70ce.jpg", cat: "mvp", n: 6, v1: { es: "8 sem", en: "8 wks" }, v2: "+9k" },
];

// ── i18n ─────────────────────────────────────────────────────────────────────
const DICTS = { es: window.SG_ES || {}, en: window.SG_EN || {} };
let lang = readInitialLang();

function readInitialLang() {
  try {
    const saved = localStorage.getItem("sg_lang");
    if (saved === "es" || saved === "en") return saved;
  } catch { /* storage bloqueado */ }
  return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
}

function T(key) {
  return EXTRA[lang][key] ?? DICTS[lang][key] ?? EXTRA.es[key] ?? DICTS.es[key] ?? key;
}
const pick = (v) => (typeof v === "object" ? v[lang] : v);

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = T(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-lang]").forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
  renderCases();
  updateWhatsApp();
  try { localStorage.setItem("sg_lang", lang); } catch { /* ignore */ }
}

// ── Portafolio ───────────────────────────────────────────────────────────────
let filter = "all";

function renderCases() {
  const grid = document.getElementById("workGrid");
  grid.innerHTML = CASES.map((c) => `
    <article class="case reveal in${filter !== "all" && filter !== c.cat ? " hide" : ""}" data-cat="${c.cat}">
      <div class="thumb" style="background-image:url(assets/images/${c.img})">
        <span class="pill">${T(`case${c.n}_meta`)}</span>
      </div>
      <div class="body">
        <h3>${T(`case${c.n}_t`)}</h3>
        <p>${T(`case${c.n}_d`)}</p>
        <div class="res">
          <div><b>${pick(c.v1)}</b><span>${T(`case${c.n}_r1`)}</span></div>
          <div><b>${pick(c.v2)}</b><span>${T(`case${c.n}_r2`)}</span></div>
        </div>
      </div>
    </article>`).join("");
}

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b === btn));
    renderCases();
  });
});

// ── Drawer móvil ─────────────────────────────────────────────────────────────
const drawer = document.getElementById("drawer");
const setDrawer = (open) => {
  drawer.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
};
document.getElementById("menuOpen").addEventListener("click", () => setDrawer(true));
drawer.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", () => setDrawer(false)));

// ── Idioma ───────────────────────────────────────────────────────────────────
document.querySelectorAll("[data-lang]").forEach((b) => {
  b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    applyLang();
    animateHero();
  });
});

// ── FAQ ──────────────────────────────────────────────────────────────────────
document.querySelectorAll("#faqList .qa").forEach((qa) => {
  qa.querySelector("button").addEventListener("click", () => {
    const willOpen = !qa.classList.contains("open");
    document.querySelectorAll("#faqList .qa").forEach((o) => {
      o.classList.remove("open");
      o.querySelector(".ans").style.maxHeight = "";
    });
    if (willOpen) {
      qa.classList.add("open");
      qa.querySelector(".ans").style.maxHeight = "400px";
    }
  });
});

// ── Botones de modelos: preseleccionan el servicio en el formulario ──────────
document.querySelectorAll("[data-service]").forEach((a) => {
  a.addEventListener("click", () => { document.getElementById("f_service").value = a.dataset.service; });
});

// ── Formulario de contacto (mailto, sin backend) ─────────────────────────────
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = document.getElementById("formOk");
  const err = document.getElementById("formErr");
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailOk || !message) {
    err.style.display = "";
    ok.classList.remove("show");
    return;
  }
  err.style.display = "none";

  const lines = [
    `${T("f_name")}: ${name}`,
    `${T("f_company")}: ${form.company.value.trim() || "—"}`,
    `${T("f_email")}: ${email}`,
    `${T("f_service")}: ${T(form.service.value)}`,
    `${T("f_budget")}: ${T(form.budget.value)}`,
    "",
    message,
  ];
  const subject = `${T(form.service.value)} — ${name}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  ok.classList.add("show");
});

// ── WhatsApp + Agenda (opcionales) ───────────────────────────────────────────
function updateWhatsApp() {
  const fab = document.getElementById("waFab");
  const number = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  fab.style.display = number ? "" : "none";
  if (!number) return;
  fab.href = `https://wa.me/${number}?text=${encodeURIComponent(T("wa_msg"))}`;
  fab.setAttribute("aria-label", T("wa_aria"));
}

if (AGENDA_URL) {
  const sec = document.getElementById("agenda");
  const iframe = document.createElement("iframe");
  iframe.src = AGENDA_URL;
  iframe.title = T("agenda_title");
  iframe.loading = "lazy";
  iframe.setAttribute("frameborder", "0");
  sec.querySelector(".agenda-embed").appendChild(iframe);
  sec.style.display = "";
}

// ── Reveal on scroll + contadores (igual que useReveal.js) ───────────────────
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in), .pnode:not(.in)").forEach((el) => io.observe(el));

  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      cio.unobserve(el);
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const decimals = (String(target).split(".")[1] || "").length;
      const dur = 1400;
      const t0 = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals) + suffix;
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll("[data-count]").forEach((c) => cio.observe(c));
}

// ── Animaciones GSAP del hero (si la CDN no carga, el texto se muestra igual) ─
const heroTitle = document.getElementById("heroTitle");
const heroLead = document.getElementById("heroLead");
let heroAnims = [];

function animateHero() {
  heroAnims.forEach((a) => a());
  heroAnims = [];
  const g = window.gsap;
  if (!g || !window.SplitText || !window.ScrambleTextPlugin) {
    heroTitle.style.opacity = 1;
    return;
  }
  g.set(heroTitle, { opacity: 1 });
  const split = new window.SplitText(heroTitle, { type: "words", wordsClass: "split-word split-word++", tag: "span" });
  const titleAnim = g.from(split.words, {
    y: -100, opacity: 0, rotation: "random(-80, 80)",
    stagger: 0.1, duration: 1, ease: "back.out(1.7)",
  });
  const leadAnim = g.to(heroLead, {
    scrambleText: { text: T("hero_lead"), chars: "upperAndLowerCase", revealDelay: 0.1, tweenLength: true },
    ease: "power2.out", duration: 3.2,
  });
  heroAnims.push(() => { titleAnim.kill(); leadAnim.kill(); split.revert(); applyHeroText(); });
}
function applyHeroText() {
  heroTitle.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = T(el.dataset.i18n); });
  heroLead.textContent = T("hero_lead");
}

// Botón magnético del hero.
function initMagnetic() {
  const g = window.gsap;
  const btn = document.getElementById("heroCta");
  const hero = document.getElementById("hero");
  if (!g || !window.matchMedia("(hover: hover)").matches) return;
  const xTo = g.quickTo(btn, "x", { duration: 0.6, ease: "power3" });
  const yTo = g.quickTo(btn, "y", { duration: 0.6, ease: "power3" });
  hero.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left - (g.getProperty(btn, "x") || 0) + rect.width / 2;
    const cy = rect.top - (g.getProperty(btn, "y") || 0) + rect.height / 2;
    xTo(e.clientX - cx);
    yTo(e.clientY - cy);
  });
  hero.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
}

// ── Init ─────────────────────────────────────────────────────────────────────
document.getElementById("year").textContent = new Date().getFullYear();
if (window.gsap && window.SplitText && window.ScrambleTextPlugin) {
  window.gsap.registerPlugin(window.SplitText, window.ScrambleTextPlugin);
}
applyLang();
initReveal();
animateHero();
initMagnetic();
