export const API = process.env.NEXT_PUBLIC_API_BASE!;
export async function api(path: string, init?: RequestInit) {
  return fetch(`${API}${path}`, { credentials: "include", ...init });
}
