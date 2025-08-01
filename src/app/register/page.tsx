// app/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const r = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    if (res.ok) r.push("/(auth)/login");
    else alert("Gagal daftar");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 rounded-2xl border p-6 shadow">
        <h1 className="text-2xl font-semibold text-center">Daftar</h1>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full rounded-xl border px-3 py-2" placeholder="Nama" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="w-full rounded-xl border px-3 py-2" placeholder="email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="w-full rounded-xl border px-3 py-2" placeholder="password (min 6)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="w-full rounded-xl bg-black px-4 py-2 font-medium text-white">Buat Akun</button>
        </form>
      </div>
    </div>
  );
}
