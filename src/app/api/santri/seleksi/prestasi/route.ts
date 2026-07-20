import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const user_id = formData.get("user_id") as string;
    const nama_kegiatan = formData.get("nama_kegiatan") as string;
    const jenis = formData.get("jenis") as string;
    const tingkat = formData.get("tingkat") as string;
    const tahun = formData.get("tahun") as string;
    const pencapaian = formData.get("pencapaian") as string;
    const file = formData.get("file_prestasi") as File;

    // Validasi Data
    if (!user_id || !nama_kegiatan || !file) {
      return NextResponse.json({ message: "Data atau File tidak lengkap" }, { status: 400 });
    }

    // Proses Simpan File 
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileName = `${user_id}-${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
    const uploadPath = path.join(process.cwd(), "public/uploads/prestasi", fileName);

    await writeFile(uploadPath, buffer);

    await db.execute(
      "INSERT INTO prestasi (user_id, nama_kegiatan, jenis, tingkat, tahun, pencapaian, file_prestasi) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [user_id, nama_kegiatan, jenis, tingkat, tahun, pencapaian, fileName]
    );

    await db.execute(`
      INSERT INTO seleksi (user_id, jenis_seleksi, status_seleksi) 
      VALUES (?, 'prestasi', 'proses') 
      ON DUPLICATE KEY UPDATE jenis_seleksi = 'prestasi'
    `, [user_id]);

    return NextResponse.json({ message: "Prestasi berhasil disimpan!" });

  } catch (error: any) {
    console.error("Error Simpan Prestasi:", error.message);
    return NextResponse.json({ message: "Gagal menyimpan: " + error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) return NextResponse.json([], { status: 400 });

    const [rows]: any = await db.execute(
      "SELECT * FROM prestasi WHERE user_id = ? ORDER BY id DESC",
      [userId]
    );

    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ message: "ID diperlukan" }, { status: 400 });

    await db.execute("DELETE FROM prestasi WHERE id = ?", [id]);
    return NextResponse.json({ message: "Berhasil dihapus" });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}