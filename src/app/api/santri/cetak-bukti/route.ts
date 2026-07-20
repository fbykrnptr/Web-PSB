import { NextResponse } from "next/server";
import { db } from "@/app/lib/db"; 
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; 

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.id) { 
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const [rows]: any = await db.execute(
      `SELECT 
        b.nama_lengkap, 
        b.jenis_kelamin,
        s.jenis_seleksi, 
        s.status_seleksi,
        s.id as no_pendaftaran
       FROM biodata b
       JOIN seleksi s ON b.user_id = s.user_id
       WHERE b.user_id = ? 
       LIMIT 1`,
      [session.user.id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Data tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}