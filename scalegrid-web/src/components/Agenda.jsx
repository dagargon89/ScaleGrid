import { useLang } from "../context/LanguageContext.jsx";

// Scheduling embed. Works with Calendly or Cal.com via a plain iframe of
// VITE_AGENDA_URL (both providers allow iframe embedding). Hidden if unset.
export default function Agenda() {
  const { T } = useLang();
  const url = import.meta.env.VITE_AGENDA_URL || "";
  if (!url) return null;

  return (
    <section className="sec" id="agenda">
      <div className="wrap sec-inner">
        <div className="sechead reveal">
          <span className="idx">[ cal ]</span>
          <h2>{T("agenda_title")}</h2>
          <span className="sub">{T("agenda_sub")}</span>
        </div>
        <div className="agenda-embed reveal">
          <iframe
            src={url}
            title={T("agenda_title")}
            loading="lazy"
            frameBorder="0"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
