// middleware.ts (NextAuth v4)
import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/(auth)/login", // halaman login custom
  },
});

export const config = {
  matcher: ["/posts/:path*"], // proteksi semua route di /posts
};
