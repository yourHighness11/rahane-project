"use client";
import RouteGuard from "@/components/RouteGuard";
import { useEffect, useState } from "react";

type PostItem = {
  _id: string;
  title: string;
  body: string;
};

export default function ContentPage() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  async function load() {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/content/posts`,
      { credentials: "include" }
    );
    if (res.ok) setPosts(await res.json());
  }
  useEffect(() => {
    load();
  }, []);

  async function create() {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/content/posts`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      }
    );
    if (res.ok) {
      setTitle("");
      setBody("");
      load();
    }
  }

  async function remove(id: string) {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/content/posts/${id}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );
    if (res.ok) load();
  }

  return (
    <RouteGuard allowed={["EDITOR", "ADMIN"]}>
      <div className="p-6">
        <h1 className="text-xl mb-4">Manage Content</h1>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-2">Create Post</h2>
            <input
              className="border p-2 rounded w-full mb-2"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="border p-2 rounded w-full mb-2"
              placeholder="Body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <button
              className="bg-black text-white px-3 py-2 rounded"
              onClick={create}
            >
              Create
            </button>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-2">Posts</h2>
            <ul className="divide-y">
              {posts.map((p: PostItem) => (
                <li key={p._id} className="py-2">
                  <div className="font-medium">{p.title}</div>
                  <div className="text-sm text-gray-600">{p.body}</div>
                  <button
                    className="text-red-600 text-sm"
                    onClick={() => remove(p._id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </RouteGuard>
  );
}
