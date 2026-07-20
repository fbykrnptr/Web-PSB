import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export async function GET() {
  try {
    const [rows]: any = await db.execute(`
      SELECT 
        s.id, 
        s.user_id, 
        COALESCE(b.nama_lengkap, 'Siswa Baru') AS nama_santri, 
        s.jenis_seleksi AS jenis, 
        s.status_seleksi AS status,
        s.created_at,
        -- Ambil data dari tabel reguler --
        r.status_diniyah, r.nilai_diniyah,
        r.status_quran, r.nilai_quran,
        r.status_wawancara, r.nilai_wawancara
      FROM seleksi s
      LEFT JOIN biodata b ON s.user_id = b.user_id
      LEFT JOIN reguler r ON s.user_id = r.user_id
      ORDER BY s.id DESC
      
    `);

    const dataLengkap = await Promise.all(rows.map(async (row: any) => {
      const [prestasi]: any = await db.execute(
        "SELECT id, nama_kegiatan, jenis, tingkat, tahun, pencapaian, file_prestasi FROM prestasi WHERE user_id = ?", 
        [row.user_id]
      );
      
      return { 
        ...row, 
        no_pendaftaran: `REG-00${row.user_id}`, 
        semua_prestasi: prestasi || [] 
      };
    }));

    return NextResponse.json(dataLengkap);
  } catch (error: any) {
    console.error("Kesalahan Database:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}