"use client";
import RouteGuard from "@/components/RouteGuard";
import { useEffect, useState } from "react";

type UserItem = {
  _id: string;
  email: string;
  role: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/users`, {
      credentials: "include",
    });
    if (!res.ok) return setError((await res.json()).error || "Failed to load");
    setUsers(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function changeRole(id: string, role: string) {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/users/${id}/role`,
      {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      }
    );
    if (res.ok) load();
  }

  async function remove(id: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/users/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) load();
  }

  return (
    <RouteGuard allowed={["ADMIN"]}>
      <div className="p-6">
        <h1 className="text-xl mb-4">Manage Users</h1>
        {error && <div className="text-red-600">{error}</div>}
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="p-2">Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u: UserItem) => (
              <tr key={u._id} className="border-t text-center">
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.role}</td>
                <td className="p-2 flex gap-2 justify-center">
                  {["ADMIN", "EDITOR", "VIEWER"].map((r) => (
                    <button
                      key={r}
                      className="border rounded px-2 py-1"
                      onClick={() => changeRole(u._id, r)}
                    >
                      {r}
                    </button>
                  ))}
                  <button
                    className="border rounded px-2 py-1 text-red-600"
                    onClick={() => remove(u._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RouteGuard>
  );
}
