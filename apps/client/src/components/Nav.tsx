"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Nav() {
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();
  useEffect(() => {
    (async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/me`, {
        credentials: "include",
      });
      if (res.ok) setRole((await res.json()).role);
    })();
  }, []);

  async function logout() {
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/logout`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });
    router.push("/login");
  }

  return (
    <nav className="flex gap-4 p-4 border-b">
      {/* <Link href="/dashboard">Home</Link> */}
      {/* <a href="/dashboard">Home</a> */}
      {role === "ADMIN" && (
        <>
          <Link href="/dashboard/users">Users</Link>
          <Link href="/dashboard/logs">Logs</Link>
        </>
      )}
      {(role === "EDITOR" || role === "ADMIN") && (
        <Link href="/dashboard/content">Content</Link>
      )}
      <Link href="/dashboard/view">Read-Only</Link>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
