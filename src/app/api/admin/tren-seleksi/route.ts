import { db } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [rows]: any = await db.query(`
      SELECT 
        DATE_FORMAT(created_at, '%Y-%m-%d') as tanggal,
        DAYNAME(created_at) as hari,
        SUM(CASE WHEN jenis_seleksi = 'reguler' THEN 1 ELSE 0 END) as reguler,
        SUM(CASE WHEN jenis_seleksi = 'prestasi' THEN 1 ELSE 0 END) as prestasi
      FROM seleksi
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
      GROUP BY tanggal
      ORDER BY tanggal ASC
    `);

    const dayMap: any = {
      'Sunday': 'Min', 'Monday': 'Sen', 'Tuesday': 'Sel', 
      'Wednesday': 'Rab', 'Thursday': 'Kam', 'Friday': 'Jum', 'Saturday': 'Sab'
    };

    const chartData = rows.map((row: any) => ({
      name: dayMap[row.hari] || row.hari,
      reguler: Number(row.reguler),
      prestasi: Number(row.prestasi)
    }));

    return NextResponse.json(chartData);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal ambil tren" }, { status: 500 });
  }
}