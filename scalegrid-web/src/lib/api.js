// Thin client for the CodeIgniter 4 REST API.
// Base URL comes from Vite env (VITE_API_URL). If it's unset or the request
// fails, callers fall back to local seed data so the site still works.

const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const hasApi = () => BASE.length > 0;

async function request(path, options = {}) {
  if (!hasApi()) throw new Error("API_NOT_CONFIGURED");
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.messages?.error || data?.message || `HTTP_${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

/** POST a contact/lead. Returns the API payload; throws on failure. */
export function sendContact(payload) {
  return request("/api/contacts", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** GET published articles. Returns an array (may be empty). */
export async function fetchArticles() {
  const data = await request("/api/articles");
  return Array.isArray(data) ? data : data?.data ?? [];
}

/** GET a single article by slug. */
export async function fetchArticle(slug) {
  const data = await request(`/api/articles/${encodeURIComponent(slug)}`);
  return data?.data ?? data;
}

/** GET portfolio cases. Returns an array (may be empty). */
export async function fetchCases() {
  const data = await request("/api/portfolio");
  return Array.isArray(data) ? data : data?.data ?? [];
}

export { hasApi, BASE as API_BASE };
