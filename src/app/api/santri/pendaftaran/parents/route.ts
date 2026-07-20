import { NextResponse } from "next/server";
import { db } from "@/app/lib/db"; 
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user) {
      return NextResponse.json({ message: "Anda belum login!" }, { status: 401 });
    }

    const userId = session.user.id; 
    const body = await req.json();

    const sql = `
      INSERT INTO orang_tua (
        user_id, nama_lengkap_ayah, pekerjaan_ayah, jabatan_profesi_ayah, 
        perusahaan_lembaga_ayah, pendidikan_terakhir_ayah, status_ayah, nik_ayah, npwp_ayah,
        nama_lengkap_ibu, pekerjaan_ibu, jabatan_profesi_ibu, perusahaan_lembaga_ibu, 
        pendidikan_terakhir_ibu, status_ibu, nik_ibu, npwp_ibu,
        nama_lengkap_wali, pekerjaan_wali, jabatan_profesi_wali, perusahaan_lembaga_wali, 
        pendidikan_terakhir_wali, hubungan_wali, nik_wali, npwp_wali,
        alamat, negara, propinsi, kabupaten_kota, kode_pos, 
        jumlah_tanggungan, no_telepon, no_hp, penanggung_jawab
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        nama_lengkap_ayah = VALUES(nama_lengkap_ayah),
        pekerjaan_ayah = VALUES(pekerjaan_ayah),
        jabatan_profesi_ayah = VALUES(jabatan_profesi_ayah),
        perusahaan_lembaga_ayah = VALUES(perusahaan_lembaga_ayah),
        pendidikan_terakhir_ayah = VALUES(pendidikan_terakhir_ayah),
        status_ayah = VALUES(status_ayah),
        nik_ayah = VALUES(nik_ayah),
        npwp_ayah = VALUES(npwp_ayah),
        nama_lengkap_ibu = VALUES(nama_lengkap_ibu),
        pekerjaan_ibu = VALUES(pekerjaan_ibu),
        jabatan_profesi_ibu = VALUES(jabatan_profesi_ibu),
        perusahaan_lembaga_ibu = VALUES(perusahaan_lembaga_ibu),
        pendidikan_terakhir_ibu = VALUES(pendidikan_terakhir_ibu),
        status_ibu = VALUES(status_ibu),
        nik_ibu = VALUES(nik_ibu),
        npwp_ibu = VALUES(npwp_ibu),
        nama_lengkap_wali = VALUES(nama_lengkap_wali),
        pekerjaan_wali = VALUES(pekerjaan_wali),
        jabatan_profesi_wali = VALUES(jabatan_profesi_wali),
        perusahaan_lembaga_wali = VALUES(perusahaan_lembaga_wali),
        pendidikan_terakhir_wali = VALUES(pendidikan_terakhir_wali),
        hubungan_wali = VALUES(hubungan_wali),
        nik_wali = VALUES(nik_wali),
        npwp_wali = VALUES(npwp_wali),
        alamat = VALUES(alamat),
        negara = VALUES(negara),
        propinsi = VALUES(propinsi),
        kabupaten_kota = VALUES(kabupaten_kota),
        kode_pos = VALUES(kode_pos),
        jumlah_tanggungan = VALUES(jumlah_tanggungan),
        no_telepon = VALUES(no_telepon),
        no_hp = VALUES(no_hp),
        penanggung_jawab = VALUES(penanggung_jawab)
    `;

    const values = [
      userId, body.nama_lengkap_ayah, body.pekerjaan_ayah, body.jabatan_profesi_ayah,
      body.perusahaan_lembaga_ayah, body.pendidikan_terakhir_ayah, body.status_ayah, body.nik_ayah, body.npwp_ayah,
      body.nama_lengkap_ibu, body.pekerjaan_ibu, body.jabatan_profesi_ibu, body.perusahaan_lembaga_ibu,
      body.pendidikan_terakhir_ibu, body.status_ibu, body.nik_ibu, body.npwp_ibu,
      body.nama_lengkap_wali, body.pekerjaan_wali, body.jabatan_profesi_wali, body.perusahaan_lembaga_wali,
      body.pendidikan_terakhir_wali, body.hubungan_wali, body.nik_wali, body.npwp_wali,
      body.alamat, body.negara, body.propinsi, body.kabupaten_kota, body.kode_pos,
      body.jumlah_tanggungan, body.no_telepon, body.no_hp, body.penanggung_jawab
    ];

    await db.query(sql, values);

    return NextResponse.json({ message: "Data Orang Tua Berhasil Disimpan!" });
  } catch (error: any) {
    console.error("DATABASE_ERROR:", error);
    return NextResponse.json({ message: "Gagal simpan: " + error.message }, { status: 500 });
  }
}