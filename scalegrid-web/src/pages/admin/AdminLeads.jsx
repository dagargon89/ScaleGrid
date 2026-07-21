import { useEffect, useState } from "react";
import { useLang } from "../../context/LanguageContext.jsx";
import { adminLeads } from "../../lib/api.js";

const STATUSES = ["new", "read", "archived"];

export default function AdminLeads() {
  const { T, lang } = useLang();
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(null);

  const load = () => adminLeads.list().then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);

  const changeStatus = async (id, status) => {
    await adminLeads.update(id, { status });
    setItems((xs) => xs.map((x) => (x.id === id ? { ...x, status } : x)));
  };

  const del = async (id) => {
    if (!window.confirm(T("ad_confirm_del"))) return;
    await adminLeads.remove(id);
    setOpen(null);
    load();
  };

  const fmt = (d) => (d ? new Date(d.replace(" ", "T")).toLocaleString(lang === "en" ? "en-US" : "es-MX") : "");

  return (
    <div className="admin-page">
      <header className="admin-head">
        <span className="idx mono">// {T("ad_nav_leads")}</span>
        <h1>{T("ad_leads_title")}</h1>
      </header>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>{T("ad_date")}</th><th>{T("f_name")}</th><th>{T("f_email")}</th><th>{T("f_service")}</th><th>{T("ad_status")}</th><th>{T("ad_actions")}</th></tr></thead>
          <tbody>
            {items.length === 0 && <tr><td colSpan="6" className="admin-empty">{T("ad_empty")}</td></tr>}
            {items.map((l) => (
              <tr key={l.id} className={l.status === "new" ? "row-new" : ""}>
                <td className="mono nowrap">{fmt(l.created_at)}</td>
                <td>{l.name}</td>
                <td className="mono"><a href={`mailto:${l.email}`}>{l.email}</a></td>
                <td>{l.service || "-"}</td>
                <td>
                  <select className="admin-status-select" value={l.status} onChange={(e) => changeStatus(l.id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="admin-row-actions">
                  <button className="mono" onClick={() => setOpen(open === l.id ? null : l.id)}>ver</button>
                  <button className="mono danger" onClick={() => del(l.id)}>{T("ad_delete")}</button>
                </td>
              </tr>
            ))}
            {items.map((l) => (open === l.id ? (
              <tr key={`d-${l.id}`} className="admin-detail-row">
                <td colSpan="6">
                  <div className="admin-lead-detail">
                    <p><b>{l.company || "—"}</b> · {l.budget || "—"} · {l.lang}</p>
                    <p className="lead-msg">{l.message}</p>
                  </div>
                </td>
              </tr>
            ) : null))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
