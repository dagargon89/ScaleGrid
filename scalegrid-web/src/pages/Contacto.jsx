import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { PageHero } from "./Servicios.jsx";
import Agenda from "../components/Agenda.jsx";
import { useSeo } from "../hooks/useSeo.js";
import { sendContact, hasApi } from "../lib/api.js";

const initial = { name: "", company: "", email: "", service: "", budget: "", message: "" };

export default function Contacto() {
  const { T, lang } = useLang();
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error
  useReveal([lang]);
  useSeo({ title: T("contact_title"), description: T("contact_lead") });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const payload = { ...form, service: form.service || T("f_opt1"), budget: form.budget || T("f_b1"), lang };
    try {
      if (hasApi()) {
        await sendContact(payload);
      } else if (import.meta.env.DEV) {
        // Dev-only demo: simulate a successful submit when no backend is set.
        await new Promise((r) => setTimeout(r, 600));
      } else {
        // Production build without an API URL: never fake success and lose the
        // lead — surface an error instead.
        setStatus("error");
        return;
      }
      setStatus("ok");
      setForm(initial);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHero tag="hero_tag" title="contact_h" lead="contact_lead" />

      <section className="sec" style={{ borderBottom: 0 }}>
        <div className="wrap sec-inner">
          <div className="contact-grid">
            <div className="contact-l reveal">
              <h2>{T("contact_title")}</h2>
              <p className="lead">{T("contact_sub")}</p>
              <div className="cinfo">
                <div className="row"><span className="ic">@</span>hola@scalegrid.studio</div>
                <div className="row"><span className="ic">#</span>+52 (55) 0000 0000</div>
                <div className="row"><span className="ic">⊚</span><span>{T("contact_loc")}</span></div>
                <div className="row"><span className="ic">↗</span>linkedin.com/company/scalegrid</div>
              </div>
            </div>

            <form className="reveal" onSubmit={handleSubmit}>
              <div className="two">
                <div className="field"><label>{T("f_name")}</label><input required type="text" placeholder="jane_doe" value={form.name} onChange={set("name")} /></div>
                <div className="field"><label>{T("f_company")}</label><input type="text" placeholder="acme_inc" value={form.company} onChange={set("company")} /></div>
              </div>
              <div className="field"><label>{T("f_email")}</label><input required type="email" placeholder="jane@acme.com" value={form.email} onChange={set("email")} /></div>
              <div className="two">
                <div className="field"><label>{T("f_service")}</label>
                  <select value={form.service} onChange={set("service")}>
                    <option>{T("f_opt1")}</option><option>{T("f_opt2")}</option><option>{T("f_opt3")}</option>
                  </select>
                </div>
                <div className="field"><label>{T("f_budget")}</label>
                  <select value={form.budget} onChange={set("budget")}>
                    <option>{T("f_b1")}</option><option>{T("f_b2")}</option><option>{T("f_b3")}</option>
                  </select>
                </div>
              </div>
              <div className="field"><label>{T("f_msg")}</label><textarea required placeholder="// describe tu proyecto" value={form.message} onChange={set("message")}></textarea></div>

              {status !== "ok" && (
                <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }} disabled={status === "sending"}>
                  {status === "sending" ? T("f_sending") : T("f_send")}
                </button>
              )}
              {status === "ok" && <div className="ok show" id="ok">✓ <span>{T("f_ok")}</span></div>}
              {status === "error" && <div className="form-err">✕ <span>{T("f_err")}</span></div>}

              <p className="form-privacy mono">
                {T("f_privacy_pre")}<Link to="/aviso-privacidad">{T("f_privacy_link")}</Link>.
              </p>
            </form>
          </div>
        </div>
      </section>

      <Agenda />
    </>
  );
}
