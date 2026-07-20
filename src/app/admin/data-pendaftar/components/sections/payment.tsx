"use client";
import React from "react";
import { CreditCard, ExternalLink, Clock, CheckCircle2, XCircle } from "lucide-react";

export default function SectionPayment({ data }: { data: any }) {
  
  const uploadPath = "/uploads/payments/";

  return (
    <div className="bg-white  border border-neutral-300 p-6 rounded-[24px] shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[16px] font-bold text-neutral-800">
          Bukti Pembayaran
        </h3>
        
        {/* Status Badge */}
        {data.status_pembayaran ? (
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase ${
            data.status_pembayaran === 'Diterima' ? 'bg-emerald-50 text-emerald-600' : 
            data.status_pembayaran === 'Ditolak' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
          }`}>
            {data.status_pembayaran === 'Diterima' ? <CheckCircle2 size={12}/> : 
             data.status_pembayaran === 'Ditolak' ? <XCircle size={12}/> : <Clock size={12}/>}
            {data.status_pembayaran}
          </div>
        ) : (
          <span className="text-[12px] font-medium text-gray-800"></span>
        )}
      </div>

      {data.bukti_pembayaran ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sisi Kiri: Informasi */}
          <div className="space-y-4">
            
            <div className="p-4 bg-neutral-100 rounded-2xl border border-neutral-300">
              <p className="text-[13px] text-neutral-800 font-bold  mb-1">Tanggal Unggah</p>
              <p className="text-[12px] font-medium text-neutral-600">
                {data.tgl_bayar ? new Date(data.tgl_bayar).toLocaleString('id-ID') : '-'}
              </p>
            </div>
            <button 
              onClick={() => window.open(`${uploadPath}${data.bukti_pembayaran}`, "_blank")}
              className="w-full flex items-center justify-center gap-2 py-3  text-white rounded-xl text-[13px] bg-[#1f4c85] hover:bg-[#1e3a5f] hover:text-white transition-all"
            >
               Lihat 
            </button>
          </div>

          
        </div>
      ) : (
        <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-3xl bg-slate-50/30">
          <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-3">
            <CreditCard size={20} className="text-slate-300" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Santri belum mengunggah bukti</p>
        </div>
      )}
    </div>
  );
}