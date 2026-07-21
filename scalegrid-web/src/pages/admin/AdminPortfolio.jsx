import { useEffect, useState } from "react";
import { useLang } from "../../context/LanguageContext.jsx";
import { adminPortfolio } from "../../lib/api.js";

const EMPTY = {
  slug: "", category: "corp", client: "", year: "", cover: "",
  title_es: "", title_en: "", summary_es: "", summary_en: "",
  challenge_es: "", challenge_en: "", solution_es: "", solution_en: "",
  results_es: "", results_en: "", stack: "",
  metric1_val: "", metric1_es: "", metric1_en: "",
  metric2_val: "", metric2_es: "", metric2_en: "",
  sort_order: 0, is_published: true,
};

const arr = (v) => (Array.isArray(v) ? v.join("\n") : (v || ""));

function toForm(c) {
  return {
    ...EMPTY, ...c,
    results_es: arr(c.results_es), results_en: arr(c.results_en), stack: arr(c.stack),
    is_published: (c.is_published ?? 1) ? true : false,
  };
}

export default function AdminPortfolio() {
  const { T } = useLang();
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");

  const load = () => adminPortfolio.list().then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setEditing((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setMsg("");
    const { id, ...body } = editing;
    // newline-separated → arrays for JSON columns
    ["results_es", "results_en", "stack"].forEach((k) => {
      body[k] = String(body[k] || "").split("\n").map((s) => s.trim()).filter(Boolean);
    });
    try {
      if (id) await adminPortfolio.update(id, body);
      else await adminPortfolio.create(body);
      setEditing(null);
      setMsg(T("ad_saved"));
      load();
    } catch (err) {
      setMsg(err?.data?.messages ? Object.values(err.data.messages).join(" · ") : (err?.message || "Error"));
    }
  };

  const del = async (id) => {
    if (!window.confirm(T("ad_confirm_del"))) return;
    await adminPortfolio.remove(id);
    load();
  };

  return (
    <div className="admin-page">
      <header className="admin-head">
        <span className="idx mono">// {T("ad_nav_portfolio")}</span>
        <h1>{T("ad_portfolio_title")}</h1>
        <button className="btn btn-primary" onClick={() => setEditing({ ...EMPTY })}>{T("ad_new")}</button>
      </header>

      {msg && <p className="admin-msg mono">{msg}</p>}

      {editing && (
        <form className="admin-form" onSubmit={save}>
          <div className="two">
            <div className="field"><label>slug</label><input required value={editing.slug} onChange={set("slug")} /></div>
            <div className="field"><label>cliente</label><input required value={editing.client} onChange={set("client")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>categoría (corp / mvp)</label><input value={editing.category} onChange={set("category")} /></div>
            <div className="field"><label>año</label><input value={editing.year} onChange={set("year")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>título ES</label><input required value={editing.title_es} onChange={set("title_es")} /></div>
            <div className="field"><label>título EN</label><input value={editing.title_en} onChange={set("title_en")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>resumen ES</label><textarea value={editing.summary_es} onChange={set("summary_es")} /></div>
            <div className="field"><label>resumen EN</label><textarea value={editing.summary_en} onChange={set("summary_en")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>reto ES</label><textarea value={editing.challenge_es} onChange={set("challenge_es")} /></div>
            <div className="field"><label>reto EN</label><textarea value={editing.challenge_en} onChange={set("challenge_en")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>solución ES</label><textarea value={editing.solution_es} onChange={set("solution_es")} /></div>
            <div className="field"><label>solución EN</label><textarea value={editing.solution_en} onChange={set("solution_en")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>resultados ES (uno por línea)</label><textarea value={editing.results_es} onChange={set("results_es")} /></div>
            <div className="field"><label>resultados EN (uno por línea)</label><textarea value={editing.results_en} onChange={set("results_en")} /></div>
          </div>
          <div className="field"><label>stack (uno por línea)</label><textarea value={editing.stack} onChange={set("stack")} /></div>
          <div className="two">
            <div className="field"><label>métrica 1 (valor / ES / EN)</label>
              <div className="mini3"><input value={editing.metric1_val} onChange={set("metric1_val")} placeholder="+214%" /><input value={editing.metric1_es} onChange={set("metric1_es")} placeholder="tráfico" /><input value={editing.metric1_en} onChange={set("metric1_en")} placeholder="traffic" /></div>
            </div>
            <div className="field"><label>métrica 2 (valor / ES / EN)</label>
              <div className="mini3"><input value={editing.metric2_val} onChange={set("metric2_val")} placeholder="1.2s" /><input value={editing.metric2_es} onChange={set("metric2_es")} placeholder="LCP" /><input value={editing.metric2_en} onChange={set("metric2_en")} placeholder="LCP" /></div>
            </div>
          </div>
          <div className="two">
            <div className="field"><label>orden</label><input type="number" value={editing.sort_order} onChange={set("sort_order")} /></div>
            <label className="admin-check"><input type="checkbox" checked={editing.is_published} onChange={set("is_published")} /> {T("ad_published")}</label>
          </div>
          <div className="admin-form-actions">
            <button type="submit" className="btn btn-primary">{T("ad_save")}</button>
            <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>{T("ad_cancel")}</button>
          </div>
        </form>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>slug</th><th>cliente</th><th>cat</th><th>{T("ad_status")}</th><th>{T("ad_actions")}</th></tr></thead>
          <tbody>
            {items.length === 0 && <tr><td colSpan="5" className="admin-empty">{T("ad_empty")}</td></tr>}
            {items.map((c) => (
              <tr key={c.id}>
                <td className="mono">{c.slug}</td>
                <td>{c.client}</td>
                <td className="mono">{c.category}</td>
                <td><span className={`tag-status ${c.is_published ? "on" : ""}`}>{c.is_published ? T("ad_published") : T("ad_draft")}</span></td>
                <td className="admin-row-actions">
                  <button className="mono" onClick={() => setEditing(toForm(c))}>{T("ad_edit")}</button>
                  <button className="mono danger" onClick={() => del(c.id)}>{T("ad_delete")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
