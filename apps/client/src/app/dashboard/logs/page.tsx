"use client";
import RouteGuard from "@/components/RouteGuard";
import { useEffect, useState } from "react";

type LogItem = {
  _id: string;
  actor: string;
  target: string;
  action: string;
  at: string;
};

export default function LogsPage() {
  const [logs, setLogs] = useState([]);
  useEffect(() => {
    (async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/logs`, {
        credentials: "include",
      });
      if (res.ok) setLogs(await res.json());
    })();
  }, []);

  return (
    <RouteGuard allowed={["ADMIN"]}>
      <div className="p-6">
        <h1 className="text-xl mb-4">System Logs</h1>
        <ul className="bg-white rounded shadow divide-y">
          {logs.map((l: LogItem) => (
            <li key={l._id} className="p-3">
              <div className="text-sm">
                {new Date(l.at).toLocaleString()} — <b>{l.actor}</b> —{" "}
                {l.action} — <span className="text-gray-500">{l.target}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </RouteGuard>
  );
}
