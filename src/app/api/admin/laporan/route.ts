import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [rows]: any = await db.execute(`
      SELECT 
        b.user_id, b.nama_lengkap, b.jenis_kelamin,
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
        s.jenis_seleksi, s.status_seleksi,
        adm.status_administrasi
      FROM biodata b
      LEFT JOIN orang_tua o ON b.user_id = o.user_id
      LEFT JOIN seleksi s ON b.user_id = s.user_id
      LEFT JOIN (
        SELECT user_id, status_administrasi 
        FROM status_administrasi 
        WHERE id IN (SELECT MAX(id) FROM status_administrasi GROUP BY user_id)
      ) adm ON b.user_id = adm.user_id
      ORDER BY b.user_id ASC
    `);

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            @media print {
              @page { size: A3 landscape; margin: 5mm; }
              /* Memastikan warna background ikut terprint di browser tertentu */
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
            body { font-family: 'Arial Narrow', sans-serif; font-size: 8px; margin: 0; padding: 10px; color: #333; }
            .header { text-align: center; margin-bottom: 15px; border-bottom: 2px solid #2A67B1; padding-bottom: 5px; }
            
            table { width: 100%; border-collapse: collapse; table-layout: auto; }
            th, td { border: 1px solid #444; padding: 4px 3px; text-align: left; white-space: nowrap; }
            
            /* Header Utama (Judul Kolom) */
            th { background-color: #444; color: white; font-size: 7px; text-transform: uppercase; }
            
            /* Fill Biru untuk Baris Atas (Grup Data) */
            .section-header { 
              background-color: #2A67B1 !important; 
              color: white !important; 
              font-weight: bold; 
              text-align: center; 
              font-size: 9px;
              letter-spacing: 1px;
            }
            
            tr:nth-child(even) { background-color: #f2f2f2; }
            .status-badge { font-weight: bold; text-transform: uppercase; font-size: 7px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 style="margin:0;">REKAPITULASI DATA PENDAFTAR SANTRI BARU</h1>
            <h1>TAHUN AJARAN 2026/2027 </h1>
          </div>

          <table>
            <thead>
              <tr>
                <th colspan="3" class="section-header">DATA SANTRI</th>
                <th colspan="8" class="section-header">DATA AYAH</th>
                <th colspan="8" class="section-header">DATA IBU</th>
                <th colspan="5" class="section-header">DATA WALI & KONTAK</th>
                <th colspan="3" class="section-header">STATUS</th>
              </tr>
              <tr>
                <th>No</th>
                <th>ID</th>
                <th>Nama Santri</th>
                
                <th>Nama Ayah</th>
                <th>Status</th>
                <th>NIK</th>
                <th>NPWP</th>
                <th>Pendidikan</th>
                <th>Pekerjaan</th>
                <th>Jabatan</th>
                <th>Perusahaan/Lembaga</th>

                <th>Nama Ibu</th>
                <th>Status</th>
                <th>NIK</th>
                <th>NPWP</th>
                <th>Pendidikan</th>
                <th>Pekerjaan</th>
                <th>Jabatan</th>
                <th>Perusahaan/Lembaga</th>

                <th>Wali</th>
                <th>Hubungan</th>
                <th>Alamat Ortu</th>
                <th>HP Ortu</th>
                <th>Tanggungan</th>

                <th>Jalur</th>
                <th>Admin</th>
                <th>Seleksi</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row: any, index: number) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>${row.user_id}</td>
                  <td>${row.nama_lengkap}</td>

                  <td>${row.nama_lengkap_ayah || '-'}</td>
                  <td>${row.status_ayah || '-'}</td>
                  <td>${row.nik_ayah || '-'}</td>
                  <td>${row.npwp_ayah || '-'}</td>
                  <td>${row.pendidikan_terakhir_ayah || '-'}</td>
                  <td>${row.pekerjaan_ayah || '-'}</td>
                  <td>${row.jabatan_profesi_ayah || '-'}</td>
                  <td>${row.perusahaan_lembaga_ayah || '-'}</td>

                  <td>${row.nama_lengkap_ibu || '-'}</td>
                  <td>${row.status_ibu || '-'}</td>
                  <td>${row.nik_ibu || '-'}</td>
                  <td>${row.npwp_ibu || '-'}</td>
                  <td>${row.pendidikan_terakhir_ibu || '-'}</td>
                  <td>${row.pekerjaan_ibu || '-'}</td>
                  <td>${row.jabatan_profesi_ibu || '-'}</td>
                  <td>${row.perusahaan_lembaga_ibu || '-'}</td>

                  <td>${row.nama_lengkap_wali || '-'}</td>
                  <td>${row.hubungan_wali || '-'}</td>
                  <td>${row.ortu_alamat || '-'}, ${row.ortu_kabupaten_kota || '-'}</td>
                  <td>${row.ortu_hp || '-'}</td>
                  <td style="text-align:center;">${row.jumlah_tanggungan || '0'}</td>

                  <td>${row.jenis_seleksi || '-'}</td>
                  <td class="status-badge">${row.status_administrasi || 'proses'}</td>
                  <td>${row.status_seleksi || 'proses'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;

    return new NextResponse(htmlContent, {
      headers: { "Content-Type": "text/html" },
    });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}