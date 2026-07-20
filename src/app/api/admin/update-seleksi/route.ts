import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export async function POST(req: Request) {
  try {
    const { userId, type, status, nilai } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: "User ID Kosong!" }, { status: 400 });
    }

    if (type === "final") {
      await db.execute(
        "UPDATE seleksi SET status_seleksi = ? WHERE user_id = ?",
        [status, userId]
      );

      const finalStatus = status.toUpperCase();
      const queryRegulerFinal = `
        INSERT INTO reguler (user_id, status_final) 
        VALUES (?, ?) 
        ON DUPLICATE KEY UPDATE status_final = VALUES(status_final)
      `;
      await db.execute(queryRegulerFinal, [userId, finalStatus]);
      return NextResponse.json({ success: true });
    }

    let columnNilai = "";
    let columnStatus = "";

    if (type === "diniyah") {
      columnNilai = "nilai_diniyah";
      columnStatus = "status_diniyah";
    } else if (type === "quran") {
      columnNilai = "nilai_quran";
      columnStatus = "status_quran";
    } else if (type === "wawancara") {
      columnNilai = "nilai_wawancara";
      columnStatus = "status_wawancara";
    }

    if (columnNilai) {
      const queryUpdateNilai = `
        INSERT INTO reguler (user_id, ${columnNilai}, ${columnStatus}) 
        VALUES (?, ?, 'SELESAI') 
        ON DUPLICATE KEY UPDATE 
          ${columnNilai} = VALUES(${columnNilai}),
          ${columnStatus} = 'SELESAI'
      `;
      
      await db.execute(queryUpdateNilai, [userId, nilai]);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Tipe seleksi tidak dikenal" }, { status: 400 });

  } catch (error: any) {
    console.error("LOG_ERROR:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}