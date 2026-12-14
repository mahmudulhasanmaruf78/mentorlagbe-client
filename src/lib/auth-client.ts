import { createAuthClient } from "better-auth/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const authClient = createAuthClient({
  baseURL: API_URL,
  fetchOptions: {
    credentials: "include",
  },
});

export async function syncJwtToken(): Promise<string | null> {
  try {
    const res = await fetch(`${API_URL}/api/auth/jwt`, {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.token && typeof window !== "undefined") {
      localStorage.setItem("mentorlagbe_jwt", data.token);
      localStorage.setItem("mentorlagbe_user", JSON.stringify(data.user));
    }
    return data.token || null;
  } catch {
    return null;
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("mentorlagbe_jwt");
}

export function clearStoredAuth() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("mentorlagbe_jwt");
  localStorage.removeItem("mentorlagbe_user");
}
