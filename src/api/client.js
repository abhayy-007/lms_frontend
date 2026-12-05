const API_BASE = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/$/, "");
const TOKEN_STORAGE_KEY = "lms_auth_token";

export class ApiClientError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
  }
}

export function setFallbackToken(token) {
  if (token) {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export function getFallbackToken() {
  return sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

/**
 * Shared fetch wrapper for all API calls.
 * Always sends cookies (`credentials: "include"`) and attaches a Bearer token
 * fallback when present so cross-origin Netlify/Vercel setups remain reliable.
 */
export async function apiRequest(path, options = {}) {
  const { method = "GET", body, headers = {} } = options;
  const token = getFallbackToken();

  const requestHeaders = {
    ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: requestHeaders,
    credentials: "include",
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiClientError(
      data.error || `Request failed with status ${response.status}`,
      response.status
    );
  }
  return data;
}
