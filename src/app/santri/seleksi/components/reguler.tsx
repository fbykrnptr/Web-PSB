"use client";

import React, { useEffect, useState } from "react";

interface RegulerProps {
  isSelected: boolean;
  statusAdministrasi?: string;
  dataSeleksi?: {
    status_diniyah: string;
    nilai_diniyah: number;
    status_quran: string;
    nilai_quran: number;
    status_wawancara: string;
    nilai_wawancara: number;
  } | null;
}

interface ApiSeleksiInfo {
  id: number;
  judul: string;
  deskripsi: string;
  jadwal: string;
  metode: string;
  tautan: string;
}

export default function RegulerContent({ isSelected, statusAdministrasi, dataSeleksi }: RegulerProps) {
  const isVerified = statusAdministrasi === 'terverifikasi';
  const [materiSeleksi, setMateriSeleksi] = useState<ApiSeleksiInfo[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const res = await fetch(`/api/admin/kelola-informasi?t=${Date.now()}`);
        if (res.ok) {
          const data = await res.json();
          setMateriSeleksi(data);
        }
      } catch (error) {
        console.error("Gagal sinkronisasi data admin:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, []);


  const getStatusInfo = (judul: string) => {
    let dbStatus = "";
    let nilai: number | null = null;
    let defaultLabel = "Menunggu Jadwal";

    if (judul.toLowerCase().includes("diniyah")) {
      dbStatus = dataSeleksi?.status_diniyah || "";
      nilai = dataSeleksi?.nilai_diniyah || null;
      defaultLabel = "Siap Ujian CBT";
    } else if (judul.toLowerCase().includes("quran") || judul.toLowerCase().includes("al-qur'an")) {
      dbStatus = dataSeleksi?.status_quran || "";
      nilai = dataSeleksi?.nilai_quran || null;
      defaultLabel = "Menunggu Antrean";
    } else if (judul.toLowerCase().includes("wawancara")) {
      dbStatus = dataSeleksi?.status_wawancara || "";
      nilai = dataSeleksi?.nilai_wawancara || null;
      defaultLabel = "Jadwal Belum Rilis";
    }
    const status = dbStatus.toUpperCase();
    if (status === 'SELESAI') {
      return { text: nilai !== null ? `Skor ${nilai}` : "Selesai", color: "text-[#257047] text-lg text-brightness" };
    } else if (status === 'DISKUALIFIKASI') {
      return { text: "Diskualifikasi", color: "text-red-600" };
    }
    
    return { 
      text: isVerified ? defaultLabel : "Menunggu Verifikasi", 
      color: isVerified ? "text-amber-600" : "text-gray-400" 
    };
  };
  
  if (loading) return <div className="p-10 text-center text-gray-500 font-medium">Memuat Informasi Seleksi...</div>;



  return (
    <div className="space-y-6 animate-in translate-y-10 min-h-[464px]  fade-in slide-in-from-bottom-4 duration-700">
      {materiSeleksi.map((info) => {
        const statusDetail = getStatusInfo(info.judul);

        return (
          <div key={info.id} className={`grid grid-cols-1 md:grid-cols-12 gap-5   transition-all duration-500 ${!isSelected ? 'opacity-50 grayscale' : 'opacity-100'}`}>
            
            <div className="md:col-span-6   border border-neutral-200 rounded-[24px] p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <h3 className="font-bold text-[14px] text-neutral-800">{info.judul}</h3>
              </div>
              <p className="text-md text-neutral-600 ">
                {info.deskripsi}
              </p>
            </div>

            <div className="md:col-span-6    border border-neutral-200 rounded-[24px] p-6 shadow-sm">
            <div className="flex items-center mb-4">
                <p className="font-bold text-[14px] text-neutral-800">Pelaksanaan {info.judul}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-y-9">
                <InfoItem label="Jadwal" value={info.jadwal} />
                 <div className="ml-4">
                <InfoItem label="Metode" value={info.metode} />
                </div>

                <div className="ml-5">
                <InfoItem label="Tautan" value={info.tautan} />
                </div>
                
                <div className="space-y-0 ml-25">
                  <span className="text-[13px]  font-bold  ">Status</span>
                  <div className="flex flex-col">
                    <p className={`text-[13px]  font-bold ${isSelected ? statusDetail.color : "text-neutral-800"}`}>
                      {!isSelected ? "Belum Seleksi" : statusDetail.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {materiSeleksi.length === 0 && (
        <div className="bg-white  p-10 rounded-[24px] border border-dashed border-gray-300 text-center text-gray-500 font-medium">
          Belum ada informasi seleksi.
        </div>
      )}
    </div>
  );
}



function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 ">
      <span className="text-[13px] font-bold ">{label}</span>
      <p className="text-[13px] text-neutral-600  leading-snug">{value}</p>
    </div>
  );
}