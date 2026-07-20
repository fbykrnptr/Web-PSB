"use client";

import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import Image from "next/image";

export default function CetakSuratResmi() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/santri/cetak-bukti");
        const result = await res.json();
        if (res.ok) {
          setData(result);
        }
      } catch (error) {
        console.error("Gagal memuat data seleksi:", error);
      } finally {
        setLoading(false);
        setTimeout(() => {
          window.print();
        }, 800);
      }
    };
    fetchData();
  }, []);

  const isLulus = data?.status_seleksi?.toLowerCase() === 'lolos';

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
    if (!data) return <div className="p-20 text-center">Data pendaftaran tidak ditemukan.</div>;
  
  

  return (
    <div className="bg-white min-h-screen font-serif text-black leading-normal">
      <style jsx global>{`
        @media print {
          @page { size: A4; margin: 0; }
          body { background: white; -webkit-print-color-adjust: exact; }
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
        <h2 className="text-center text-2xl font-bold  mb-6 ">HASIL SELEKSI PENERIMAAN SANTRI BARU</h2>

        {/* --- SALAM & PEMBUKA --- */}
        <div className="text-xl space-y-4 mb-0">
          <p className="">Assalamu'alaikum warahmatullahi wabarakatuh,</p>
          <p className="text-justify ">
            Berdasarkan hasil seleksi administrasi, tes potensi akademik, dan wawancara pada rangkaian Penerimaan Santri Baru Tahun Ajaran 2026/2027, dengan ini Panitia menyampaikan bahwa:
          </p>
        </div>

        {/* --- TABEL DATA IDENTITAS --- */}
        <div className="mx-auto w-[90%] text-left p-5 mb-5">
          <table className="w-full text-xl translate-x-[-50px] leading-8 border-collapse">
            <tbody>
              <tr>
                {/* Gunakan w-64 atau sesuaikan dengan teks terpanjang (Nomor Pendaftaran) */}
                <td className="w-64 py-1 align-top">Nama</td>
                <td className="w-9 py-1 text-center align-top">:</td>
                <td className="py-1 ">
                  {data.nama_lengkap}
                </td>
              </tr>
              <tr>
                <td className="py-1 align-top">Nomor Pendaftaran</td>
                <td className="py-1 text-center align-top">:</td>
                <td className="py-1 ">
                  PSB2026-{data.no_pendaftaran?.toString().padStart(3, '0') || "000"}
                </td>
              </tr>
              <tr>
                <td className="py-1 align-top">Jenis Kelamin</td>
                <td className="py-1 text-center align-top">:</td>
                <td className="py-1">
                  {data.jenis_kelamin === 'P' ? 'Perempuan' : 'Laki-laki'}
                </td>
              </tr>
              <tr>
                <td className="py-1 align-top">Seleksi</td>
                <td className="py-1 text-center align-top">:</td>
                <td className="py-1 capitalize">
                  {data.jenis_seleksi}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* --- STATUS HASIL --- */}
        <div className="text-center mb-8">
          <p className="text-xl mb-[-1px]  ">Dinyatakan:</p>
          <h2 className={`text-2xl font-bold py-3 px-10 inline-block  ${
            isLulus 
              ? 'text-emerald-700 ' 
              : 'text-rose-700 '
          }`}>
            {isLulus ? 'LULUS / DITERIMA' : 'TIDAK LULUS'}
          </h2>
        </div>

        {/* --- KETERANGAN TAMBAHAN (DINAMIS) --- */}
        <div className="text-xl space-y-5 mb-15">
          {isLulus ? (
            <div className="space-y-6 ">
              <p>Selanjutnya, calon santri wajib melakukan daftar ulang dengan ketentuan sebagai berikut:</p>
             <ul className="list-decimal  ml-10 translate-x-[-32px] space-y-2 text-xl">
              <li className="flex items-start">
                <span className="w-32 shrink-0">Waktu</span>
                <span className="mr-2">:</span>
                <span>01 Mei s/d 05 Mei 2026</span>
              </li>
              <li className="flex items-start">
                <span className="w-32 shrink-0">Tempat</span>
                <span className="mr-2">:</span>
                <span>Kantor Sekretariat Rumah Tahfizh Ar-Rahman</span>
              </li>
              <li className="flex items-start">
                <span className="w-32 shrink-0">Persyaratan</span>
                <span className="mr-2">:</span>
                <span className="text-justify">Membawa kartu ini dan dokumen asli yang telah diunggah.</span>
              </li>
            </ul>
              
            </div>
          ) : (
            <p className="text-justify italic">
              Kami mengucapkan terima kasih atas partisipasi Anda. Jangan berkecil hati, tetap semangat dalam menghafal Al-Qur'an dan semoga sukses di kesempatan berikutnya.
            </p>
          )}
          <p className=" pt-4  text-xl">Wassalamu'alaikum warahmatullahi wabarakatuh.</p>
        </div>

        {/* --- TANDA TANGAN & STEMPEL --- */}
        <div className="flex justify-end pr-8">
          <div className="text-left relative">
            <p className="text-xl mb-2 ">Malang, 23 April 2026</p>
            <p className="text-xl  mb-20 ">Kepala Rumah Tahfizh Ar-Rahman,</p>
            
            {/* Simulasi Stempel Lingkaran */}
            <div className="absolute top-12 left-[39px] opacity-70 rotate-[-10deg] pointer-events-none">
              <div className="w-28 h-28 border-[3px] border-blue-700 rounded-full flex flex-col items-center justify-center p-2">
                <div className="text-[8px] font-bold text-blue-700 ">Kepala Rumah Tahfizh Ar-Rahman</div>
                <div className="text-[10px] font-black text-blue-700 uppercase my-1"></div>
                <div className="text-[7px] font-bold text-blue-700 ">Duo Baleh Koto</div>
              </div>
            </div>
            
            <p className="underline text-xl">Ustadzah Teti Ermi, S.Pd</p>
            <p className="text-xl">NIP. 20260423001</p>
          </div>
        </div>

      </div>

      <div className="no-print fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
        
      </div>
    </div>
  );
}