// app/posts/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Post = {
  id: string;
  title: string;
  content: string;
  published: boolean;
  createdAt: string;
};

export default function PostsPage() {
  const [items, setItems] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const load = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const createPost = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ title, content, published: true }),
    });
    if (res.ok) {
      setTitle("");
      setContent("");
      await load();
    } else {
      alert("Gagal menambah post");
    }
  };

  const deletePost = async (id: string) => {
    if (!confirm("Hapus post ini?")) return;
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (res.ok) await load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Posts</h1>

      <form onSubmit={createPost} className="space-y-3 rounded-2xl border p-4">
        <input
          className="w-full rounded-xl border px-3 py-2"
          placeholder="Judul..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full rounded-xl border px-3 py-2"
          placeholder="Konten..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button className="rounded-xl bg-black px-4 py-2 font-medium text-white">Tambah</button>
      </form>

      <ul className="grid gap-3">
        {items.map((p) => (
          <li key={p.id} className="rounded-2xl border p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-600">{new Date(p.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex gap-2">
                <Link className="rounded-xl border px-3 py-1" href={`/posts/${p.id}/edit`}>
                  Edit
                </Link>
                <button onClick={() => deletePost(p.id)} className="rounded-xl border px-3 py-1">
                  Hapus
                </button>
              </div>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm">{p.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
