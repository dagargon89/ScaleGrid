// ScaleGrid Tech — landing estática (sin backend). Contenido en español en index.html.

// ── Configuración ────────────────────────────────────────────────────────────
const CONTACT_EMAIL = "hola@scalegrid.studio";
const WHATSAPP_NUMBER = ""; // con lada país, sin +. Ej: "525500000000". Vacío = botón oculto.
const WHATSAPP_MSG = "Hola ScaleGrid Tech, me gustaría hablar sobre un sitio web.";
const AGENDA_URL = "";      // Calendly o Cal.com. Vacío = sección oculta.

// ── Drawer móvil ─────────────────────────────────────────────────────────────
const drawer = document.getElementById("drawer");
const setDrawer = (open) => {
  drawer.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
};
document.getElementById("menuOpen").addEventListener("click", () => setDrawer(true));
drawer.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", () => setDrawer(false)));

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

// ── Botones de planes: preseleccionan el servicio en el formulario ───────────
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
    `Nombre: ${name}`,
    `Empresa o negocio: ${form.company.value.trim() || "—"}`,
    `Correo: ${email}`,
    `Servicio: ${form.service.value}`,
    `¿Cuándo quiere lanzar?: ${form.when.value}`,
    "",
    message,
  ];
  const subject = `${form.service.value} — ${name}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  ok.classList.add("show");
});

// ── WhatsApp + Agenda (opcionales) ───────────────────────────────────────────
const waNumber = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
if (waNumber) {
  const fab = document.getElementById("waFab");
  fab.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(WHATSAPP_MSG)}`;
  fab.style.display = "";
}

if (AGENDA_URL) {
  const sec = document.getElementById("agenda");
  const iframe = document.createElement("iframe");
  iframe.src = AGENDA_URL;
  iframe.title = "Agenda una llamada";
  iframe.loading = "lazy";
  iframe.setAttribute("frameborder", "0");
  sec.querySelector(".agenda-embed").appendChild(iframe);
  sec.style.display = "";
}

// ── Reveal on scroll + contadores ────────────────────────────────────────────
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
function animateHero() {
  const heroTitle = document.getElementById("heroTitle");
  const heroLead = document.getElementById("heroLead");
  const g = window.gsap;
  if (!g || !window.SplitText || !window.ScrambleTextPlugin) {
    heroTitle.style.opacity = 1;
    return;
  }
  g.registerPlugin(window.SplitText, window.ScrambleTextPlugin);
  g.set(heroTitle, { opacity: 1 });
  const split = new window.SplitText(heroTitle, { type: "words", wordsClass: "split-word split-word++", tag: "span" });
  g.from(split.words, {
    y: -100, opacity: 0, rotation: "random(-80, 80)",
    stagger: 0.1, duration: 1, ease: "back.out(1.7)",
  });
  g.to(heroLead, {
    scrambleText: { text: heroLead.textContent, chars: "upperAndLowerCase", revealDelay: 0.1, tweenLength: true },
    ease: "power2.out", duration: 3.2,
  });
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
initReveal();
animateHero();
initMagnetic();
