import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ message: "Anda belum login" }, { status: 401 });
    }

    const userId = session.user.id; 

    const [rows]: any = await db.execute(`
      SELECT 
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
        d.akta_kelahiran, d.kartu_keluarga, d.ktp_ayah, d.ktp_ibu, d.pas_foto,
        p.id AS payment_id, p.bukti_pembayaran, p.created_at AS tgl_bayar,
        s.jenis_seleksi, s.status_seleksi,
        r.status_diniyah, r.nilai_diniyah,
        r.status_quran, r.nilai_quran,
        r.status_wawancara, r.nilai_wawancara
      FROM biodata b
      LEFT JOIN orang_tua o ON b.user_id = o.user_id
      LEFT JOIN dokumen d ON b.user_id = d.user_id
      LEFT JOIN pembayaran p ON b.user_id = p.user_id
      LEFT JOIN seleksi s ON b.user_id = s.user_id
      LEFT JOIN reguler r ON b.user_id = r.user_id 
      WHERE b.user_id = ?
    `, [userId]);

    const [statusAdmin]: any = await db.execute(`
      SELECT status_administrasi, catatan 
      FROM status_administrasi 
      WHERE user_id = ? 
      ORDER BY id DESC 
      LIMIT 1
    `, [userId]);

    if (rows.length === 0) {
      const [userRow]: any = await db.execute("SELECT nama_depan, nama_belakang FROM users WHERE id = ?", [userId]);
      return NextResponse.json({ 
        nama_lengkap: userRow[0] ? `${userRow[0].nama_depan} ${userRow[0].nama_belakang}` : "Santri",
        user_id: userId,
        status_verifikasi_admin: statusAdmin[0]?.status_administrasi || 'proses',
        status_administrasi: statusAdmin[0]?.status_administrasi || 'proses',
        status_seleksi: 'proses' 
      });
    }

    const [prestasiRows]: any = await db.execute("SELECT * FROM prestasi WHERE user_id = ?", [userId]);

    const dataLengkap = {
      ...rows[0], 
      status_administrasi: statusAdmin[0]?.status_administrasi || 'proses', 
      status_verifikasi_admin: statusAdmin[0]?.status_administrasi || 'proses', 
      catatan: statusAdmin[0]?.catatan || '',
      semua_prestasi: prestasiRows
    };

return NextResponse.json(dataLengkap); 

  } catch (error: any) {
    console.error("DEBUG ERROR:", error.message);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}