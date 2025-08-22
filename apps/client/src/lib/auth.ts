export type User = {
  id: string;
  email: string;
  role: "ADMIN" | "EDITOR" | "VIEWER";
};

export async function fetchMe(): Promise<User | null> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/me`, {
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}
