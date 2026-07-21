// Thin client for the CodeIgniter 4 REST API.
// Base URL comes from Vite env (VITE_API_URL). If it's unset or the request
// fails, callers fall back to local seed data so the site still works.

const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const hasApi = () => BASE.length > 0;

const TOKEN_KEY = "sg_admin_token";
const getToken = () => (typeof window !== "undefined" ? window.localStorage.getItem(TOKEN_KEY) : null);
const setToken = (t) => window.localStorage.setItem(TOKEN_KEY, t);
const clearToken = () => window.localStorage.removeItem(TOKEN_KEY);

async function request(path, options = {}) {
  if (!hasApi()) throw new Error("API_NOT_CONFIGURED");
  const headers = { "Content-Type": "application/json", Accept: "application/json", ...(options.headers || {}) };
  if (options.auth) {
    const t = getToken();
    if (t) headers.Authorization = `Bearer ${t}`;
  }
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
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

// ── Admin API (Shield token auth) ────────────────────────────────────────────

export async function adminLogin(email, password) {
  const data = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  if (data?.token) setToken(data.token);
  return data;
}

export async function adminLogout() {
  try {
    await request("/api/auth/logout", { method: "POST", auth: true });
  } catch { /* ignore */ }
  clearToken();
}

export function adminMe() {
  return request("/api/auth/me", { auth: true });
}

const list = (resource) => request(`/api/admin/${resource}`, { auth: true }).then((d) => d?.data ?? []);
const createItem = (resource, body) => request(`/api/admin/${resource}`, { method: "POST", auth: true, body: JSON.stringify(body) }).then((d) => d?.data);
const updateItem = (resource, id, body) => request(`/api/admin/${resource}/${id}`, { method: "PATCH", auth: true, body: JSON.stringify(body) }).then((d) => d?.data);
const deleteItem = (resource, id) => request(`/api/admin/${resource}/${id}`, { method: "DELETE", auth: true });

export const adminArticles = {
  list: () => list("articles"),
  create: (b) => createItem("articles", b),
  update: (id, b) => updateItem("articles", id, b),
  remove: (id) => deleteItem("articles", id),
};
export const adminPortfolio = {
  list: () => list("portfolio"),
  create: (b) => createItem("portfolio", b),
  update: (id, b) => updateItem("portfolio", id, b),
  remove: (id) => deleteItem("portfolio", id),
};
export const adminLeads = {
  list: () => list("leads"),
  update: (id, b) => updateItem("leads", id, b),
  remove: (id) => deleteItem("leads", id),
};

export { hasApi, getToken, clearToken, BASE as API_BASE };
