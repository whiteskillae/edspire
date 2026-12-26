export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://edspire-m7bm.onrender.com/api/v1";

export interface StudentUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  preferredProgramme: string;
  experienceLevel: string;
  goals: string;
  avatar: string;
  profileCompleted: boolean;
  role: "student" | "staff" | "admin";
}

const TOKEN_KEY = "edspir_auth_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
  return data as T;
}
