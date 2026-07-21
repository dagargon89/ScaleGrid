// Normalizes an article row coming from the CodeIgniter 4 API into the same
// shape used by the local seed (see data/articles.js), so both sources are
// interchangeable in the UI.
//
// Expected API row columns (bilingual):
//   slug, category, published_at, read_min, author,
//   title_es, title_en, excerpt_es, excerpt_en, body_es, body_en
// Body text uses blank lines to separate paragraphs.

function splitParagraphs(text) {
  if (Array.isArray(text)) return text;
  if (!text) return [];
  return String(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function normalizeArticle(row) {
  // Already in seed shape.
  if (row && row.es && row.en) return row;

  return {
    slug: row.slug,
    cat: row.category || row.cat || "general",
    date: row.published_at || row.date || "",
    readMin: Number(row.read_min ?? row.readMin ?? 5),
    author: row.author || "ScaleGrid Tech",
    cover: row.cover || null,
    es: {
      title: row.title_es || row.title || "",
      excerpt: row.excerpt_es || row.excerpt || "",
      body: splitParagraphs(row.body_es || row.body),
    },
    en: {
      title: row.title_en || row.title || "",
      excerpt: row.excerpt_en || row.excerpt || "",
      body: splitParagraphs(row.body_en || row.body),
    },
  };
}
