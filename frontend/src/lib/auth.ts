import { apiUrl } from "./api";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthSession = {
  user: AuthUser;
  token: string;
};

export type AuthInput = {
  name?: string;
  email: string;
  password: string;
};

const AUTH_STORAGE_KEY = "lumina-auth";

async function requestAuth(path: string, body: AuthInput): Promise<AuthSession> {
  let response: Response;

  try {
    response = await fetch(apiUrl(path), {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Unable to reach the backend. Make sure the API is running on the configured port.");
  }

  const payload = (await response.json().catch(() => null)) as
    | { user?: AuthUser; token?: string; error?: string }
    | null;

  if (!response.ok) {
    throw new Error(payload?.error ?? "Authentication request failed");
  }

  if (!payload?.user || !payload?.token) {
    throw new Error("Authentication response was incomplete");
  }

  return { user: payload.user, token: payload.token };
}

export function registerUser(input: Required<Pick<AuthInput, "name" | "email" | "password">>) {
  return requestAuth("/api/auth/register", input);
}

export function loginUser(input: Pick<AuthInput, "email" | "password">) {
  return requestAuth("/api/auth/login", input);
}

export function saveSession(session: AuthSession) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}
