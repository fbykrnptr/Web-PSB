"use client";
import React, { useState } from "react"; 
import { X, Check, XCircle } from "lucide-react";
import SectionBiography from "./sections/biography";
import SectionParents from "./sections/parents";
import SectionDocuments from "./sections/documents";
import SectionPayment from "./sections/payment";



interface ModalDetailSantriProps {
  data: any;
  onClose: () => void;
  onSuccess: () => void; 
}

export default function ModalDetailSantri({ data, onClose, onSuccess }: ModalDetailSantriProps) {
  const [isUploading, setIsUploading] = useState(false);

  if (!data) return null;

const handleVerifikasi = async (statusBaru: string) => {
  try {
    const res = await fetch(`/api/admin/verifikasi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        id: data.user_id,  
        status: statusBaru 
      }),
    });

    if (res.ok) {
      if (onSuccess) await onSuccess(); 
      onClose();
    } else {
      const errorData = await res.json();
      alert("Gagal menyimpan: " + errorData.error);
    }
  } catch (error) {
    console.error("Gagal update status:", error);
  }
};

  return (
    <div className="fixed inset-0  z-[999] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-neutral-100 w-full max-w-6xl max-h-[95vh] rounded-[32px]  overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        
        {/* Header Modal */}
        <div className="p-6   flex justify-between items-center bg-white">
          <div className="flex items-center gap-4 translate-x-[7px]">
           
            <div>
              <h2 className="text-[20px] font-bold text-neutral-800 leading-none">{data.nama || data.nama_lengkap}</h2>
              <p className="text-[12px] text-neutral-600 font-medium mt-1 ">{data.email || data.email}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-neutral-200  rounded-xl transition-all">
            <X size={20}/>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-[#FBFBFC] space-y-8  ">
          <SectionBiography data={data} />
          <SectionParents data={data} />
          <SectionDocuments data={data} />
          <SectionPayment data={data} />
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-100 bg-white flex justify-end gap-3">
          

          <button 
            disabled={isUploading}
            onClick={() => handleVerifikasi('lengkap')}
            className="flex items-center gap-2 px-8 py-3 bg-[#257047] text-white rounded-xl text-[13px]  shadow-lg shadow-emerald-100 t hover:bg-emerald-900 transition-all disabled:opacity-50">
            {isUploading ? "Menyimpan" : "Terima"}
          </button>
          
          <button 
            disabled={isUploading}
            onClick={() => handleVerifikasi('ditolak')}
            className="flex items-center gap-2 px-8 py-3 bg-[#dc1a0c] text-white rounded-xl text-[13px]  shadow-lg shadow-rose-100  hover:bg-red-900 transition-all disabled:opacity-50">
            {isUploading ? "Proses..." : "Tolak"}
          </button>
          
        </div>
      </div>
    </div>
  );
}