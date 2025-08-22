"use client";
import RouteGuard from "@/components/RouteGuard";
import { useEffect, useState } from "react";

type PostItem = {
  _id: string;
  title: string;
  body: string;
};

export default function ViewPage() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    (async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE}/content/posts`,
        { credentials: "include" }
      );
      if (res.ok) setPosts(await res.json());
    })();
  }, []);

  return (
    <RouteGuard allowed={["ADMIN", "EDITOR", "VIEWER"]}>
      <div className="p-6">
        <h1 className="text-xl mb-4">Read-only Content</h1>
        <ul className="bg-white rounded shadow divide-y">
          {posts.map((p: PostItem) => (
            <li key={p._id} className="p-3">
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-700">{p.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </RouteGuard>
  );
}
