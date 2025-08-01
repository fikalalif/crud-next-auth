// app/api/register/route.ts
import { NextResponse } from "next/server";
import { db } from "../../auth_helper/db";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email & password wajib" }, { status: 400 });
    }

    const exist = await db.user.findUnique({ where: { email } });
    if (exist) return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 400 });

    const hash = await bcrypt.hash(password, 10);
    await db.user.create({
      data: { name, email, passwordHash: hash },
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
