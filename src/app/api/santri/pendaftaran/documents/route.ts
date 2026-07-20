import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Sesi habis, silakan login lagi" }, { status: 401 });
    }

    const userId = Number(session.user.id);
    const formData = await req.formData();

    // Folder upload
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const fileKeys = ["akta_kelahiran", "kartu_keluarga", "ktp_ayah", "ktp_ibu", "pas_foto"];
    const savedFilenames: Record<string, string> = {};

    for (const key of fileKeys) {
      const formKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase()); 
      const file = formData.get(key) || formData.get(formKey);

      if (file && (file as File).size > 0) {
        const fileObj = file as File;
        const ext = path.extname(fileObj.name);
        
        const fileName = `${key}_${userId}_${Date.now()}${ext}`;
        const buffer = Buffer.from(await fileObj.arrayBuffer());
        
        await writeFile(path.join(uploadDir, fileName), buffer);
        savedFilenames[key] = fileName;
      }
    }

    if (Object.keys(savedFilenames).length === 0) {
      return NextResponse.json({ message: "Tidak ada berkas yang dipilih" }, { status: 400 });
    }

    // --- LOGIKA CEK DULU BARU UPDATE/INSERT (LEBIH AMAN DARI DUPLIKAT) ---
    const [existing]: any = await db.query("SELECT user_id FROM dokumen WHERE user_id = ?", [userId]);

    if (existing.length > 0) {
      // Jika sudah ada, lakukan UPDATE
      const setClause = Object.keys(savedFilenames)
        .map((key) => `${key} = ?`)
        .join(", ");
      
      const updateValues = [...Object.values(savedFilenames), userId];
      await db.query(`UPDATE dokumen SET ${setClause} WHERE user_id = ?`, updateValues);
    } else {
      // Jika belum ada, lakukan INSERT
      const cols = ["user_id", ...Object.keys(savedFilenames)];
      const placeholders = cols.map(() => "?").join(", ");
      const insertValues = [userId, ...Object.values(savedFilenames)];
      
      await db.query(`INSERT INTO dokumen (${cols.join(", ")}) VALUES (${placeholders})`, insertValues);
    }

    return NextResponse.json({ message: "Dokumen berhasil diperbarui!" });

  } catch (error: any) {
    console.error("DATABASE_ERROR:", error);
    return NextResponse.json({ message: "Gagal: " + error.message }, { status: 500 });
  }
}