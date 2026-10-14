import { useEffect, useState } from "react";
import { useLang } from "../../context/LanguageContext.jsx";
import { adminArticles } from "../../lib/api.js";

const EMPTY = {
  slug: "", category: "general", author: "ScaleGrid Tech", read_min: 5,
  title_es: "", title_en: "", excerpt_es: "", excerpt_en: "",
  body_es: "", body_en: "", is_published: true,
};

// body stored with blank-line separated paragraphs; textarea shows raw text.
function toForm(a) {
  const es = a.es || {};
  const en = a.en || {};
  return {
    id: a.id,
    slug: a.slug || "", category: a.cat || a.category || "general",
    author: a.author || "ScaleGrid Tech", read_min: a.readMin || a.read_min || 5,
    title_es: a.title_es ?? es.title ?? "", title_en: a.title_en ?? en.title ?? "",
    excerpt_es: a.excerpt_es ?? es.excerpt ?? "", excerpt_en: a.excerpt_en ?? en.excerpt ?? "",
    body_es: a.body_es ?? (Array.isArray(es.body) ? es.body.join("\n\n") : ""),
    body_en: a.body_en ?? (Array.isArray(en.body) ? en.body.join("\n\n") : ""),
    is_published: (a.is_published ?? 1) ? true : false,
  };
}

export default function AdminArticles() {
  const { T } = useLang();
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null); // form object or null
  const [msg, setMsg] = useState("");

  const load = () => adminArticles.list().then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    setMsg("");
    const { id, ...body } = editing;
    try {
      if (id) await adminArticles.update(id, body);
      else await adminArticles.create(body);
      setEditing(null);
      setMsg(T("ad_saved"));
      load();
    } catch (err) {
      setMsg(err?.data?.messages ? Object.values(err.data.messages).join(" · ") : (err?.message || "Error"));
    }
  };

  const del = async (id) => {
    if (!window.confirm(T("ad_confirm_del"))) return;
    await adminArticles.remove(id);
    load();
  };

  const set = (k) => (e) => setEditing((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  return (
    <div className="admin-page">
      <header className="admin-head">
        <span className="idx mono">// {T("ad_nav_articles")}</span>
        <h1>{T("ad_articles_title")}</h1>
        <button className="btn btn-primary" onClick={() => setEditing({ ...EMPTY })}>{T("ad_new")}</button>
      </header>

      {msg && <p className="admin-msg mono">{msg}</p>}

      {editing && (
        <form className="admin-form" onSubmit={save}>
          <div className="two">
            <div className="field"><label>slug</label><input required value={editing.slug} onChange={set("slug")} placeholder="mi-articulo" /></div>
            <div className="field"><label>category</label><input value={editing.category} onChange={set("category")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>author</label><input value={editing.author} onChange={set("author")} /></div>
            <div className="field"><label>read_min</label><input type="number" min="1" value={editing.read_min} onChange={set("read_min")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>título ES</label><input required value={editing.title_es} onChange={set("title_es")} /></div>
            <div className="field"><label>título EN</label><input value={editing.title_en} onChange={set("title_en")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>extracto ES</label><textarea value={editing.excerpt_es} onChange={set("excerpt_es")} /></div>
            <div className="field"><label>extracto EN</label><textarea value={editing.excerpt_en} onChange={set("excerpt_en")} /></div>
          </div>
          <div className="two">
            <div className="field"><label>cuerpo ES (párrafos separados por línea en blanco)</label><textarea rows="8" value={editing.body_es} onChange={set("body_es")} /></div>
            <div className="field"><label>cuerpo EN</label><textarea rows="8" value={editing.body_en} onChange={set("body_en")} /></div>
          </div>
          <label className="admin-check"><input type="checkbox" checked={editing.is_published} onChange={set("is_published")} /> {T("ad_published")}</label>
          <div className="admin-form-actions">
            <button type="submit" className="btn btn-primary">{T("ad_save")}</button>
            <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>{T("ad_cancel")}</button>
          </div>
        </form>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>slug</th><th>título</th><th>{T("ad_status")}</th><th>{T("ad_actions")}</th></tr></thead>
          <tbody>
            {items.length === 0 && <tr><td colSpan="4" className="admin-empty">{T("ad_empty")}</td></tr>}
            {items.map((a) => (
              <tr key={a.id}>
                <td className="mono">{a.slug}</td>
                <td>{a.title_es}</td>
                <td><span className={`tag-status ${a.is_published ? "on" : ""}`}>{a.is_published ? T("ad_published") : T("ad_draft")}</span></td>
                <td className="admin-row-actions">
                  <button className="mono" onClick={() => setEditing(toForm(a))}>{T("ad_edit")}</button>
                  <button className="mono danger" onClick={() => del(a.id)}>{T("ad_delete")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
