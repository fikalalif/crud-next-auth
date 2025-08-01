import { NextResponse } from "next/server";
import { db } from "../../auth_helper/db";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth_helper/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, content, published } = await req.json();
    if (!title) {
      return NextResponse.json({ error: "Judul wajib" }, { status: 400 });
    }

    const post = await db.post.create({
      data: {
        title,
        content: content || "",
        published: !!published,
        userId: session.user.id, // pastikan field di prisma pakai userId
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/posts ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
