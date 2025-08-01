// app/posts/[id]/edit/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditPostPage() {
  const { id } = useParams<{ id: string }>();
  const r = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/posts/${id}`);
      if (res.ok) {
        const p = await res.json();
        setTitle(p.title);
        setContent(p.content || "");
      }
    })();
  }, [id]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify({ title, content, published: true }),
    });
    if (res.ok) r.push("/posts");
    else alert("Gagal update");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Edit Post</h1>
      <form onSubmit={save} className="space-y-3 rounded-2xl border p-4">
        <input className="w-full rounded-xl border px-3 py-2" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="w-full rounded-xl border px-3 py-2" value={content} onChange={(e) => setContent(e.target.value)} />
        <button className="rounded-xl bg-black px-4 py-2 font-medium text-white">Simpan</button>
      </form>
    </div>
  );
}
