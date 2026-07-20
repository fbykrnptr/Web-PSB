import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export async function POST(req: Request) {
  try {
    const { id, status } = await req.json(); 
    const catatan = status === 'lengkap' 
      ? 'Terverifikasi' 
      : 'Berkas Ditolak/Perlu Perbaikan';

    await db.execute(
      `INSERT INTO status_administrasi (user_id, status_administrasi, catatan) 
       VALUES (?, ?, ?)`,
      [id, status, catatan]
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Database Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}