import { useState } from "react";
import SectionHead from "./SectionHead";
import { HOME_FAQ } from "../content/faq";

export default function Faq({ idx = "05", title = "Preguntas frecuentes", sub = "Lo que necesitas saber antes de empezar.", questions = HOME_FAQ }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="sec" id="faq">
      <div className="wrap sec-inner">
        <SectionHead idx={idx} title={title} sub={sub} />
        <div className="faq reveal">
          {questions.map(([q, a], i) => {
            const open = openIdx === i;
            return (
              <div className={`qa${open ? " open" : ""}`} key={q}>
                <button onClick={() => setOpenIdx(open ? null : i)}>
                  <span><span className="qmark">Q{i + 1}</span> <span>{q}</span></span>
                  <span className="ico"></span>
                </button>
                <div className="ans" style={open ? { maxHeight: "400px" } : undefined}><p>{a}</p></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
