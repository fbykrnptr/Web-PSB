import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    console.log("Data diterima server:", body);

    const { 
      user_id, nama_lengkap, tempat_lahir, tanggal_lahir, 
      jenis_kelamin, alamat, negara, propinsi, 
      kabupaten_kota, kode_pos, no_telepon, email, nik 
    } = body;

    if (!user_id) {
      return NextResponse.json({ message: "Gagal: User ID tidak ditemukan!" }, { status: 400 });
    }

    const query = `
      INSERT INTO biodata (
        user_id, nama_lengkap, tempat_lahir, tanggal_lahir, 
        jenis_kelamin, alamat, negara, propinsi, 
        kabupaten_kota, kode_pos, no_telepon, email, nik
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        nama_lengkap = VALUES(nama_lengkap),
        tempat_lahir = VALUES(tempat_lahir),
        tanggal_lahir = VALUES(tanggal_lahir),
        jenis_kelamin = VALUES(jenis_kelamin),
        alamat = VALUES(alamat),
        negara = VALUES(negara),
        propinsi = VALUES(propinsi),
        kabupaten_kota = VALUES(kabupaten_kota),
        kode_pos = VALUES(kode_pos),
        no_telepon = VALUES(no_telepon),
        email = VALUES(email),
        nik = VALUES(nik)
    `;

    const [result] = await db.execute(query, [
      user_id, nama_lengkap, tempat_lahir, tanggal_lahir, 
      jenis_kelamin, alamat, negara, propinsi, 
      kabupaten_kota, kode_pos, no_telepon, email, nik
    ]);

    return NextResponse.json({ message: "Data berhasil disimpan" });
  } catch (error: any) {
    console.error("DATABASE ERROR DETAIL:", error.message); 
    return NextResponse.json({ message: "Database Error: " + error.message }, { status: 500 });
  }
}