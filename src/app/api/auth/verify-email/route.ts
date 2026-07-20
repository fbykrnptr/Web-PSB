import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const [rows]: any = await db.execute("SELECT id FROM users WHERE email = ?", [email]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "Email tidak terdaftar di sistem" }, { status: 404 });
    }

    return NextResponse.json({ id: rows[0].id });
  } catch (error) {
    return NextResponse.json({ error: "Gagal verifikasi email" }, { status: 500 });
  }
}