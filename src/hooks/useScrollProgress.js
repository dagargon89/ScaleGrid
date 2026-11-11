import { useEffect } from "react";

// Escribe en el elemento la variable CSS --p (0 → 1) según su avance por la
// pantalla: 0 cuando su borde superior está en `start` (fracción del alto de
// la ventana) y 1 cuando llega a `end`. El CSS decide qué hacer con --p.
// Sin JS o con "reducir movimiento" --p no se define y el CSS usa 1 (estado final).
export function useScrollProgress(ref, start = 1, end = 0.35) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const p = (vh * start - el.getBoundingClientRect().top) / (vh * (start - end));
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, start, end]);
}
