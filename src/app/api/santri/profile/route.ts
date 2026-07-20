import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; 
import { db } from "@/app/lib/db"; 

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const [rows]: any = await db.execute(
      `SELECT 
        d.pas_foto
       FROM users u
       LEFT JOIN dokumen d ON u.id = d.user_id
       WHERE u.id = ?`,
      [userId]
    );

    if (rows && rows.length > 0) {
      return NextResponse.json({
        nama_lengkap: rows[0].nama_lengkap,
        pas_foto: rows[0].pas_foto || null,
        jenis_seleksi: rows[0].jenis_seleksi || null 
      });
    }

    return NextResponse.json({ 
      nama_lengkap: session.user.name,
      pas_foto: null,
      jenis_seleksi: null 
    });

  } catch (error: any) {
    console.error("DETEKSI ERROR API:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}