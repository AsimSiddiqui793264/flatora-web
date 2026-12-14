const BASE = import.meta.env.VITE_API_URL || "";
const KEY = "flatora_token";

export const getToken = () => localStorage.getItem(KEY);
export const setToken = (token) => (token ? localStorage.setItem(KEY, token) : localStorage.removeItem(KEY));
export const apiBase = BASE;

async function request(path, method = "GET", body) {
  const isForm = body instanceof FormData;
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: { ...(body && !isForm ? { "Content-Type": "application/json" } : {}), ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}) },
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(json.message || "Request failed"), { status: res.status });
  return json.data;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, "POST", body),
  put: (path, body) => request(path, "PUT", body),
  patch: (path, body) => request(path, "PATCH", body),
  delete: (path) => request(path, "DELETE"),
};
