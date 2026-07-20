import { NextResponse } from "next/server";
import { db } from "@/app/lib/db"; 

export async function GET() {
  try {
    const [rows] = await db.execute(`
      SELECT 
        -- DATA SANTRI
        b.id, 
        b.user_id, 
        b.nama_lengkap, 
        b.tempat_lahir,
        b.tanggal_lahir,
        b.jenis_kelamin, 
        b.alamat AS alamat_santri,
        b.negara AS negara_santri,
        b.propinsi AS propinsi_santri,
        b.kabupaten_kota AS kabupaten_kota_santri,
        b.kode_pos AS kode_pos_santri, 
        b.no_telepon AS no_telepon_santri,
        b.email, 
        b.nik AS nik_santri,
        b.created_at AS tgl_daftar,

        -- DATA ORANG TUA
        o.nama_lengkap_ayah, 
        o.pekerjaan_ayah, 
        o.jabatan_profesi_ayah, 
        o.perusahaan_lembaga_ayah, 
        o.pendidikan_terakhir_ayah, 
        o.status_ayah, 
        o.nik_ayah, 
        o.npwp_ayah,
        o.nama_lengkap_ibu, 
        o.pekerjaan_ibu, 
        o.jabatan_profesi_ibu, 
        o.perusahaan_lembaga_ibu, 
        o.pendidikan_terakhir_ibu, 
        o.status_ibu, 
        o.nik_ibu, 
        o.npwp_ibu,
        o.nama_lengkap_wali, 
        o.pekerjaan_wali, 
        o.jabatan_profesi_wali, 
        o.perusahaan_lembaga_wali, 
        o.pendidikan_terakhir_wali, 
        o.hubungan_wali, 
        o.nik_wali, 
        o.npwp_wali, 
        o.alamat AS alamat_ortu, 
        o.negara AS negara_ortu, 
        o.propinsi AS propinsi_ortu, 
        o.kabupaten_kota AS kabupaten_kota_ortu, 
        o.kode_pos AS kode_pos_ortu, 
        o.jumlah_tanggungan, 
        o.no_telepon AS telp_rumah_ortu, 
        o.no_hp AS hp_ortu, 
        o.penanggung_jawab,
        o.created_at AS tgl_daftar,

        -- DATA DOKUMEN
        d.akta_kelahiran,
        d.kartu_keluarga,
        d.ktp_ayah,
        d.ktp_ibu,
        d.pas_foto,
        d.created_at AS tgl_daftar,

        -- DATA PEMBAYARAN
        p.id AS payment_id,
        p.bukti_pembayaran,
        p.created_at AS tgl_bayar,


        b.user_id AS "USER ID", 
        b.nama_lengkap, 
        b.created_at AS tgl_daftar,
    

        -- TAMBAHKAN INI: AMBIL STATUS DARI TABEL STATUS_ADMINISTRASI
       IFNULL(sa_terbaru.status_administrasi, 'proses') AS status_verifikasi_admin

      FROM biodata b
      LEFT JOIN orang_tua o ON b.user_id = o.user_id
      LEFT JOIN dokumen d ON b.user_id = d.user_id
      LEFT JOIN pembayaran p ON b.user_id = p.user_id
      
      LEFT JOIN (
        SELECT user_id, status_administrasi 
        FROM status_administrasi 
        WHERE id IN (
          SELECT MAX(id) 
          FROM status_administrasi 
          GROUP BY user_id
        )
      ) sa_terbaru ON b.user_id = sa_terbaru.user_id
      ORDER BY b.id DESC
    `);
    

    return NextResponse.json(rows);
  } catch (error: any) {
    console.error("Admin API Error:", error.message);
    return NextResponse.json(
      { message: "Gagal mengambil data: " + error.message },
      { status: 500 }
    );
  }
}