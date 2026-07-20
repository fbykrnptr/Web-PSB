"use client";
import React from "react";
import { FileText, Eye } from "lucide-react";

export default function SectionDocuments({ data }: { data: any }) {
  // Daftar dokumen yang ingin ditampilkan
  const documentList = [
    { key: "akta_kelahiran", label: "Akta Kelahiran" },
    { key: "kartu_keluarga", label: "Kartu Keluarga" },
    { key: "ktp_ayah", label: "KTP Ayah" },
    { key: "ktp_ibu", label: "KTP Ibu" },
    { key: "pas_foto", label: "Pas Foto" },
  ];

  return (
    <div className="bg-white border border-neutral-300 p-6 rounded-[24px] ">
      <h3 className="text-[16px] font-bold text-neutral-800 mb-6">Dokumen</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documentList.map((doc) => (
          <div key={doc.key} className="border border-neutral-300 p-3 rounded-3xl flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="p-2">
                
              </div>
              <span className="text-[12px]  translate-x-[-15px] font-medium text-gray-800">{doc.label}</span>
            </div>

            {/* Jika data dokumen ada di database, tampilkan tombol Lihat */}
            {data[doc.key] ? (
              <button 
                onClick={() => window.open(`/uploads/${data[doc.key]}`, "_blank")}
                className="flex items-center gap-2 px-4 py-2 bg-[#1f4c85] hover:bg-[#1e3a5f] text-white rounded-2xl text-[12px] font- transition-all"
              >
                 Lihat
              </button>
            ) : (
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter bg-rose-50 px-3 py-1 rounded-md">
                Belum Diunggah
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}