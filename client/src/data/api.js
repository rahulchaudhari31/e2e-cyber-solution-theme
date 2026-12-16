const apiBase = (import.meta.env.VITE_API_BASE || "").replace(/\/$/, "");

export const hasApi = Boolean(apiBase) || import.meta.env.DEV;

export function apiUrl(path) {
  return `${apiBase}${path.startsWith("/") ? path : `/${path}`}`;
}
