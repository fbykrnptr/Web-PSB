import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export async function POST(req: Request) {
  try {
    const { userId, newPassword } = await req.json();

    if (!userId || !newPassword) {
      return NextResponse.json({ error: "Data tidak lengkap" }, { status: 400 });
    }

    await db.execute(
      "UPDATE users SET password = ? WHERE id = ?",
      [newPassword, userId]
    );

    return NextResponse.json({ message: "Password berhasil diubah" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal memperbarui kata sandi" }, { status: 500 });
  }
}