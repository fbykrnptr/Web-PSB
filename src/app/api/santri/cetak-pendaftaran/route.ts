import { NextResponse } from "next/server";
import { db } from "@/app/lib/db"; 
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; 

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const [mainData]: any = await db.execute(
      `SELECT 
        b.user_id, b.nama_lengkap, b.tempat_lahir, b.tanggal_lahir, b.jenis_kelamin, b.alamat, b.negara, b.propinsi, b.kabupaten_kota, b.kode_pos, b.no_telepon, b.email, b.nik,
        o.nama_lengkap_ayah, o.pekerjaan_ayah, o.jabatan_profesi_ayah, o.perusahaan_lembaga_ayah, 
        o.pendidikan_terakhir_ayah, o.status_ayah, o.nik_ayah, o.npwp_ayah,
        o.nama_lengkap_ibu, o.pekerjaan_ibu, o.jabatan_profesi_ibu, o.perusahaan_lembaga_ibu, 
        o.pendidikan_terakhir_ibu, o.status_ibu, o.nik_ibu, o.npwp_ibu,
        o.nama_lengkap_wali, o.pekerjaan_wali, o.jabatan_profesi_wali, o.perusahaan_lembaga_wali, 
        o.pendidikan_terakhir_wali, o.hubungan_wali, o.nik_wali, o.npwp_wali,  
        o.alamat AS ortu_alamat, o.negara AS ortu_negara, o.propinsi AS ortu_propinsi, 
        o.kabupaten_kota AS ortu_kabupaten_kota, o.kode_pos AS ortu_kodepos, 
        o.jumlah_tanggungan, o.no_telepon AS ortu_telp_rumah, o.no_hp AS ortu_hp, 
        o.penanggung_jawab,
        s.jenis_seleksi,
        p.nama_kegiatan, p.jenis, p.tingkat, p.tahun, p.pencapaian
       FROM biodata b
       LEFT JOIN orang_tua o ON b.user_id = o.user_id
       LEFT JOIN seleksi s ON b.user_id = s.user_id
       LEFT JOIN prestasi p ON b.user_id = p.user_id
       WHERE b.user_id = ? LIMIT 1`, [session.user.id]
    );

    if (mainData.length === 0) return NextResponse.json({ message: "Data Kosong" }, { status: 404 });

    const [prestasiData]: any = await db.execute(
      `SELECT nama_kegiatan, jenis, tingkat, tahun, pencapaian 
       FROM prestasi WHERE user_id = ?`, [session.user.id]
    );

    return NextResponse.json({
      ...mainData[0],
      list_prestasi: prestasiData 
    });
  } catch (error) {
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}