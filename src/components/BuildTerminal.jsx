import { useEffect, useState } from "react";
import { createSleeper } from "../lib/sleeper";

const LINES = [
  { text: "> npm run build scalegridtech.com", kind: "t-cmd" },
  { text: "✓ diseño ........... listo", kind: "t-ok" },
  { text: "✓ landing_pages .... listo", kind: "t-ok" },
  { text: "◌ contenido ........ en progreso", kind: "t-wip" },
];
const START_PCT = 78;

// Terminal de la página "próximamente". El servidor la dibuja completa (la leen
// buscadores y se ve sin JS); en el navegador escribe las líneas y avanza la barra
// en bucle, sin llegar nunca al 100 %.
export default function BuildTerminal() {
  const [typed, setTyped] = useState(LINES.map((l) => l.text));
  const [pct, setPct] = useState(START_PCT);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const sleeper = createSleeper();
    const wait = sleeper.wait;

    (async () => {
      await wait(1200);
      while (alive) {
        setTyped(LINES.map(() => ""));
        setPct(0);
        for (let i = 0; i < LINES.length && alive; i++) {
          for (let c = 1; c <= LINES[i].text.length && alive; c++) {
            setTyped((t) => t.map((s, j) => (j === i ? LINES[i].text.slice(0, c) : s)));
            await wait(35);
          }
          await wait(250);
        }
        const target = 80 + Math.floor(Math.random() * 11);
        for (let p = 0; p <= target && alive; p += 2) {
          setPct(p);
          await wait(45);
        }
        await wait(2500);
      }
    })();

    return () => {
      alive = false;
      sleeper.cancel();
    };
  }, []);

  return (
    <div className="term" role="img" aria-label="Terminal: compilando el nuevo sitio de ScaleGrid Tech, contenido en progreso">
      <div className="term-bar" aria-hidden="true"><i></i><i></i><i></i><span>scalegrid@build</span></div>
      <div className="term-body" aria-hidden="true">
        {LINES.map((l, i) => <div className={l.kind} key={l.text}>{typed[i] || " "}</div>)}
        {/* Barra con elementos (no caracteres de bloque): se ve igual con cualquier fuente. */}
        <div className="pbar">
          <span className="pbar-track"><span className="pbar-fill" style={{ width: `${pct}%` }}></span></span>
          <span>{`${pct}%`}</span>
          <span className="caret"></span>
        </div>
      </div>
    </div>
  );
}
