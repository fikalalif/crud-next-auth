// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Next CRUD + Auth</h1>
      <p className="text-gray-600">Demo sederhana menggunakan Next.js + MySQL + Prisma + Auth.js (Google & Credentials)</p>
      <Link className="inline-block rounded-xl border px-4 py-2" href="/posts">
        Buka Posts
      </Link>
    </div>
  );
}
