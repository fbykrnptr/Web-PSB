"use client";

import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import Image from "next/image";

export default function CetakBuktiPendaftaranLengkap() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/santri/cetak-pendaftaran")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
        setTimeout(() => {
          window.print();
        }, 800);
      });
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!data) return <div className="p-20 text-center">Data pendaftaran tidak ditemukan.</div>;


  return (
    <div className="bg-white min-h-screen text-black p-0 font-serif leading-tight">
      <style jsx global>{`
        @media print {
          @page { size: A4; margin: 10mm; }
          .no-print { display: none; }
        }
      `}</style>

      <div className="max-w-[190mm] mx-auto p-6 border border-gray-100 print:border-none">
        {/* KOP SURAT */}
        <div className="flex items-center border-b-4 border-black pb-2 mb-6 text-center">
          <div className="w-20 h-20  flex items-center justify-center text-[10px] mr-1">
            <Image src="/image/logo.png" alt="Logo" width={70} height={70} className="object-contain scale-150 ml-5" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">PENERIMAAN SANTRI BARU (PSB)</h1>
            <h1 className="text-2xl font-bold"> RUMAH TAHFIZH AR-RAHMAN TA. 2026/2027</h1>

            <p className="text-[13px] ">Duo Baleh Koto, Tanjuang Alam, Kec. Tanjuang Baru, Kab. Tanah Datar,</p>
            <p className="text-[13px] ">Sumatera Barat, Indonesia 27281. Telp. (0342) 1234567 | Email: psb@rumahtahfizharrahman.id.</p>
            
          </div>
        </div>

        <h2 className="text-center text-2xl font-bold  mb-4 ">FORMULIR PENDAFTARAN SANTRI BARU</h2>

        {/* BIODATA SANTRI */}
        <section className="mb-4">
          <h3 className=" px-2 py-1 text-2xl font-bold mb-2">Data Pribadi Calon Santri</h3>
          <div className=" gap-x-8 text-xl ml-2">
            <div className="space-y-1">
                <p className="flex">
                    <span className="w-90 shrink-0">Nama Pendaftar</span>
                    <span className="mr-5">:</span>
                    <span className="">{data.nama_lengkap}</span>
                </p>
                <p className="flex">
                    <span className="w-90 shrink-0">NIK</span>
                    <span className="mr-5">:</span>
                    <span>{data.nik}</span>
                </p>

                <p className="flex">
                    <span className="w-90 shrink-0">Jenis Kelamin</span>
                    <span className="mr-5">:</span>
                    <span>{data.jenis_kelamin === 'P' ? 'Perempuan' : 'Laki-laki'}</span>
                </p>


                <p className="flex">
                    <span className="w-90 shrink-0">Tempat, Tanggal Lahir</span>
                    <span className="mr-5">:</span>
                    <span>{data.tempat_lahir}, {data.tanggal_lahir ? new Date(data.tanggal_lahir).toLocaleDateString('id-ID') : "-"}</span>
                </p>
                
                <p className="flex">
                    <span className="w-90 shrink-0">Email</span>
                    <span className="mr-5">:</span>
                    <span className="break-all">{data.email}</span>
                </p>
                </div>
                <p className="flex">
                    <span className="w-90 shrink-0">Alamat</span>
                    <span className="mr-5">:</span>
                    <span>{data.alamat || "-"}, {data.kabupaten_kota || "-"}, {data.propinsi || "-"} </span>
                </p>
                
                <p className="flex">
                    <span className="w-90 shrink-0">Kode Pos</span>
                    <span className="mr-5">:</span>
                    <span>{data.kode_pos || "-"}</span>
                </p>
                            <div className="space-y-1">
                <p className="flex">
                    <span className="w-90 shrink-0">No. Telepon</span>
                    <span className="mr-5">:</span>
                    <span>{data.no_telepon || "-"}</span>
                </p>
                <p className="flex">
                    <span className="w-90 shrink-0">Email</span>
                    <span className="mr-5">:</span>
                    <span className="break-all">{data.email}</span>
                </p>
                
                </div>
            </div>
        </section>

        {/* II. DATA ORANG TUA */}
        <section className="mb-4">
          <h3 className=" px-2 py-1 text-2xl font-bold  mb-2">Data Orang Tua</h3>
          <div className="gap-x-8 text-xl ml-2">
            {/* DATA AYAH */}
            <div className="space-y-1">
  
  
                <p className="flex items-start">
                    <span className="w-90 shrink-0">Nama Ayah</span>
                    <span className="mr-5">:</span>
                    <span className="">{data.nama_lengkap_ayah || "-" }</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Status Ayah</span>
                    <span className="mr-5">:</span>
                    <span className="">{data.status_ayah || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">NIK Ayah</span>
                    <span className="mr-5">:</span>
                    <span>{data.nik_ayah || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">NPWP Ayah</span>
                    <span className="mr-5">:</span>
                    <span>{data.npwp_ayah || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Pendidikan Ayah</span>
                    <span className="mr-5">:</span>
                    <span>{data.pendidikan_terakhir_ayah || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Pekerjaan Ayah</span>
                    <span className="mr-5">:</span>
                    <span>{data.pekerjaan_ayah || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Jabatan/Profesi Ayah</span>
                    <span className="mr-5">:</span>
                    <span>{data.jabatan_profesi_ayah || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Perusahaan/Lembaga Ayah</span>
                    <span className="mr-5">:</span>
                    <span>{data.perusahaan_lembaga_ayah || "-"}</span>
                </p>
                </div>
                            {/* DATA IBU */}
                            <div className="space-y-1">
                            <p className="flex items-start">
                    <span className="w-90 shrink-0">Nama Ibu</span>
                    <span className="mr-5">:</span>
                    <span className="">{data.nama_lengkap_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Status Ibu</span>
                    <span className="mr-5">:</span>
                    <span className="">{data.status_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">NIK Ibu</span>
                    <span className="mr-5">:</span>
                    <span>{data.nik_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">NPWP Ibu</span>
                    <span className="mr-5">:</span>
                    <span>{data.npwp_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Pendidikan Ibu</span>
                    <span className="mr-5">:</span>
                    <span>{data.pendidikan_terakhir_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Pekerjaan Ibu</span>
                    <span className="mr-5">:</span>
                    <span>{data.pekerjaan_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Jabatan/Profesi Ibu</span>
                    <span className="mr-5">:</span>
                    <span>{data.jabatan_profesi_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Perusahaan/Lembaga Ibu</span>
                    <span className="mr-5">:</span>
                    <span>{data.perusahaan_lembaga_ibu || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Jumlah Tanggungan</span>
                    <span className="mr-5">:</span>
                    <span>{data.jumlah_tanggungan || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Penanggung Jawab Biaya Pendidikan</span>
                    <span className="mr-5">:</span>
                    <span>{data.penanggung_jawab || "-"}</span>
                </p>
            </div>
          </div>


          {/* III. DATA WALI (Hanya Tampil Jika Ada) */}
        {data.nama_lengkap_wali && (
          <section className="mb-4">
            <h3 className="px-2 py-1 text-2xl font-bold  mb-2">III. Data Wali</h3>
            <div className="gap-x-8 text-xl ml-2">
               <p className="flex items-start">
                    <span className="w-90 shrink-0">Nama Wali</span>
                    <span className="mr-5">:</span>
                    <span className="">{data.nama_lengkap_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Hubungan Wali</span>
                    <span className="mr-5">:</span>
                    <span className="">{data.hubungan_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">NIK  Wali</span>
                    <span className="mr-5">:</span>
                    <span>{data.nik_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">NPWP  Wali</span>
                    <span className="mr-5">:</span>
                    <span>{data.npwp_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Pendidikan  Wali</span>
                    <span className="mr-5">:</span>
                    <span>{data.pendidikan_terakhir_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Pekerjaan  Wali</span>
                    <span className="mr-5">:</span>
                    <span>{data.pekerjaan_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Jabatan/Profesi  Wali</span>
                    <span className="mr-5">:</span>
                    <span>{data.jabatan_profesi_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Perusahaan/Lembaga  Wali</span>
                    <span className="mr-5">:</span>
                    <span>{data.perusahaan_lembaga_wali || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Jumlah Tanggungan</span>
                    <span className="mr-5">:</span>
                    <span>{data.jumlah_tanggungan || "-"}</span>
                </p>

                <p className="flex items-start">
                    <span className="w-90 shrink-0">Penanggung Jawab Biaya Pendidikan</span>
                    <span className="mr-5">:</span>
                    <span>{data.penanggung_jawab || "-"}</span>
                </p>
                            </div>
                        </section>
                        )}

                        {/* KONTAK ORTU */}
                        <div className="space-y-1 text-xl ml-2 ">
                            <p className="flex">
                    <span className="w-90 shrink-0">Alamat</span>
                    <span className="mr-5">:</span>
                    <span>{data.ortu_alamat || "-"}, {data.ortu_kabupaten_kota || "-"}, {data.ortu_propinsi || "-"} </span>
                </p>
                
                <p className="flex">
                    <span className="w-90 shrink-0">Kode Pos</span>
                    <span className="mr-5">:</span>
                    <span>{data.ortu_kodepos || "-"}</span>
                </p>
                            
                <p className="flex">
                    <span className="w-90 shrink-0">No. Telepon</span>
                    <span className="mr-5">:</span>
                    <span>{data.ortu_telp_rumah || "-"}</span>
                </p>

                <p className="flex">
                    <span className="w-90 shrink-0">No. HP</span>
                    <span className="mr-5">:</span>
                    <span>{data.ortu_hp || "-"}</span>
                </p>
          </div>
          
        </section>

        
        {/* IV. JALUR SELEKSI */}
        <section className="mb-6">
          <h3 className="px-2 py-1 text-2xl font-bold  mb-2 capitalize">Jalur Seleksi {data.jenis_seleksi}</h3>
          <div className="text-xl ml-2">
            
            
            {/* SECTION IV: DATA PRESTASI */}
        {data.jenis_seleksi === "prestasi" && data.list_prestasi?.length > 0 && (
        <section className="mb-8">
            
            <div className="ml-0 border-t border-black border-r  border-l">
            <table className="w-full text-xl ">
                <thead>
                <tr className=" font-bold text-left">
                    <th className="border-b border-r border-black p-2 w-[5%]">No</th>
                    <th className="border-b border-r border-black p-2 w-[40%]">Kegiatan</th>
                    <th className="border-b border-r border-black p-2">Jenis</th>
                    <th className="border-b border-r border-black p-2">Tingkat</th>
                    <th className="border-b border-r border-black p-2">Tahun</th>
                    <th className="border-b border-black p-2">Pencapaian</th>
                </tr>
                </thead>
                <tbody>
                {data.list_prestasi.map((item: any, index: number) => (
                    <tr key={index} className="text-left">
                    <td className="border-b border-r border-black p-2">{index + 1}</td>
                    <td className="border-b border-r border-black p-2 text-left  font-medium">
                        {item.nama_kegiatan}
                    </td>
                    <td className="border-b border-r border-black p-2">{item.jenis}</td>
                    <td className="border-b border-r border-black p-2">{item.tingkat}</td>
                    <td className="border-b border-r border-black p-2">{item.tahun}</td>
                    <td className="border-b border-black p-2 ">{item.pencapaian}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
            <p className="mt-8 ml-0 text-[14px] text-justify ">
            FORMULIR INI ADALAH BUKTI ANDA TERDAFTAR SEBAGAI CALON SANTRI BARU MELALUI SISTEM PENDAFTARAN SANTRI SECARA ONLINE. FORMULIR INI
            BUKAN MERUPAKAN BUKTI BAHWA ANDA TELAH DITETAPKAN SEBAGAI SANTRI BARU RUMAH TAHFIZH AR-RAHMAN.</p>
            <p className="mt-4 ml-0 text-xl text-justify ">
            Proses penerimaan sebagai santri baru Rumah Tahfizh ar-Rahman dilakukan melalui proses verifikasi.</p>
            <p className="mt-4 ml-0 text-xl text-justify ">
                Jika terdapat kesalahan data silahkan perbaiki data terlebih dahulu, kemudian cetak kembali.
            </p>
            </section>
            )}     
          </div>
        </section>
      </div>
    </div>
  );
}