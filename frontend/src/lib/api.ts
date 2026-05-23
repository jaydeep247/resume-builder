function resolveApiBaseUrl() {
  const configured = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4001").replace(/\/$/, "");

  if (typeof window === "undefined") {
    return configured;
  }

  try {
    const url = new URL(configured);
    if (url.hostname === "backend") {
      url.hostname = window.location.hostname || "localhost";
    }
    return url.toString().replace(/\/$/, "");
  } catch {
    return configured;
  }
}

const API_BASE_URL = resolveApiBaseUrl();

export function apiUrl(path: string) {
  return `${API_BASE_URL}${path}`;
}

export { API_BASE_URL };