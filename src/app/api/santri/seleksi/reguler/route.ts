import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export async function POST(req: Request) {
  try {
    const { user_id, jenis } = await req.json();

    if (!user_id || !jenis) {
      return NextResponse.json({ message: "Data tidak lengkap" }, { status: 400 });
    }

    const query = `
      INSERT INTO seleksi (user_id, jenis_seleksi, status_seleksi) 
      VALUES (?, ?, 'proses') 
      ON DUPLICATE KEY UPDATE 
        jenis_seleksi = VALUES(jenis_seleksi),
        status_seleksi = 'proses'
    `;

    await db.execute(query, [user_id, jenis]);

    return NextResponse.json({ message: "Berhasil menyimpan pilihan" });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}