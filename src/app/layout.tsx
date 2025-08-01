import "./globals.css";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth_helper/auth";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body>
        <header className="p-4 border-b flex justify-between">
          <div className="flex gap-4">
            <Link href="/">Home</Link>
            <Link href="/posts">Posts</Link>
          </div>
          <div>
            {session?.user ? (
              <form action="/api/auth/signout" method="post">
                <span className="mr-4">Hi, {session.user.name ?? session.user.email}</span>
                <button type="submit">Logout</button>
              </form>
            ) : (
              <Link href="/api/auth/signin">Login</Link>
            )}
          </div>
        </header>
        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}
