"use client";
import { useEffect, useState } from "react";

type Role = "ADMIN" | "EDITOR" | "VIEWER";

export default function RouteGuard({
  allowed,
  children,
  fallback,
}: {
  allowed: Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/me`, {
          credentials: "include",
        });
        if (!res.ok) {
          setRole(null);
          return;
        }
        const me = await res.json();
        setRole(me.role);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="p-6">Loading…</div>;
  if (!role)
    return (
      fallback ?? (
        <div className="p-6 text-red-600">Unauthorized. Please log in.</div>
      )
    );
  if (!allowed.includes(role))
    return (
      <div className="p-6 text-orange-600">
        Forbidden. Requires role: {allowed.join(" or ")}
      </div>
    );
  return <>{children}</>;
}
