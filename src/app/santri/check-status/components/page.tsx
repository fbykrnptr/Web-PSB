"use client";

import React from "react";
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  User, 
  Hash, 
  MapPin, 
  ChevronRight,
  AlertCircle, 
  XCircle,
  Download 
} from "lucide-react";

interface CekStatusContentProps {
  data: any;
}

export default function CekStatusContent({ data }: CekStatusContentProps) {
  if (!data) return null;
  const rawAdminStatus = data.status_administrasi || data.status_verifikasi_admin || "proses";
  const statusAdmin = rawAdminStatus.toLowerCase();
  const statusSeleksi = (data.status_seleksi || "").toLowerCase();
  const isSeleksiFinal = statusSeleksi === 'lolos' || statusSeleksi === 'tidak lolos';

  return (
    <div className="min-h-fit p-2 font-sans bg-white">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

        {/* KOLOM KIRI */}
        <div className="lg:col-span-1 space-y-6">
          {/* Kotak Informasi Pendaftar */}
          <div className="bg-white rounded-[32px] p-9 shadow-sm border border-gray-200">
            <h2 className="text-[17px] font-bold text-neutral-800 mb-4 flex items-center gap-2">
              Informasi Pendaftar
            </h2>
            <div className="space-y-3 mb-8">
              <InfoRow label="Nama" value={data.nama_lengkap}  />
              <InfoRow 
                label="No. Pendaftaran" 
                value={`PSB2026-${data.user_id?.toString().padStart(3, '0')}`} 
                isMono 
              />
              <InfoRow label="Seleksi" value={data.jenis_seleksi || "Belum Memilih"} isBadge />
            </div>

            {/* Area Tombol */}
            <div className="space-y-4">
              <button 
                onClick={() => window.open('/santri/cetak-pendaftaran', '_blank')}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-neutral-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all group cursor-pointer"
              >
                <Download size={16} className="text-[#255fa4]" />
                <span className="text-[12px] font-medium text-neutral-800 group-hover:text-[#255fa4]">
                  Cetak Formulir Pendaftaran
                </span>
              </button>

              <button 
                onClick={() => window.open('/santri/cetak-bukti', '_blank')}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-neutral-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all group cursor-pointer"
              >
                <Download size={16} className="text-[#255fa4]" />
                <span className="text-[12px] font-medium text-neutral-800 group-hover:text-[#255fa4]">
                  Cetak Hasil Pengumuman
                </span>
              </button>
            </div>
          </div>

          {/* ALERT STATUS - Sekarang di LUAR kotak informasi */}
          <div className={`w-full rounded-2xl px-4 py-3  text-neutral-800 bg-neutral-200 flex items-start gap-3 transition-colors duration-500 shadow-sm border ${statusAdmin === 'ditolak' ? 'bg-rose-50 border-rose-200' : 'bg-neutral-100 border-neutral-200'}`}>
            <AlertCircle className={`mt-0.5 opacity-90 ${statusAdmin === 'ditolak' ? 'text-rose-600' : 'text-[#1e3a5f]'}`} size={16} />
            <p className="text-[11px] font-medium leading-relaxed">
              {statusAdmin === 'ditolak' 
                ? "Ada kesalahan pada berkas Anda. Silakan hubungi panitia."
                : "Pastikan data benar. Jika ada kendala, hubungi panitia."}
            </p>
          </div>
        </div>

        {/* KOLOM KANAN: Riwayat Proses */}
        <div className="lg:col-span-2 bg-white rounded-[32px] p-8 border border-neutral-200 relative overflow-hidden shadow-sm">
          <h2 className="text-[17px] font-bold text-neutral-800 mb-10 flex items-center gap-2">
            Riwayat Proses
          </h2>

          <div className="space-y-12 relative">
            <div className="absolute left-[18px] top-2 bottom-2 w-1 bg-gray-200 rounded-full"></div>

            <TimelineItem 
              title="VERIFIKASI ADMINISTRASI"
              details={[
                 "Pengecekan Berkas",
                 statusAdmin === 'lengkap' 
                   ? "Berkas Lengkap" 
                   : statusAdmin === 'ditolak'
                     ? "Berkas ditolak. Silakan hubungi panitia."
                     : "Menunggu verifikasi"
              ]}
              status={statusAdmin === 'lengkap' ? 'completed' : statusAdmin === 'ditolak' ? 'failed' : 'active'}
            />

            <TimelineItem 
              title={`SELEKSI ${data.jenis_seleksi?.toUpperCase() || ""}`}
              details={
                data.jenis_seleksi?.toLowerCase() === 'prestasi'
                  ? ["Verifikasi Prestasi", "Prestasi Valid", "Selesai"]
                  : ["Proses Penilaian", "Selesai"]
              }
              status={isSeleksiFinal ? 'completed' : (statusAdmin === 'lengkap' ? 'active' : 'pending')}
            />

            <TimelineItem 
              title="PENGUMUMAN"
              details={[
                statusSeleksi === 'lolos' 
                  ? "Selamat! Anda dinyatakan Lulus dan Diterima" 
                  : statusSeleksi === 'tidak lolos' 
                    ? "Anda dinyatakan tidak lulus dan belum diterima" 
                    : "Menunggu "
              ]}
              status={isSeleksiFinal ? 'completed' : 'pending'}
              isNegative={statusSeleksi === 'tidak lolos'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Komponen Pendukung
function InfoRow({ label, value, isMono, isBadge, icon }: any) {
  return (
    <div className="grid grid-cols-[140px_1fr] items-center py-1">
      <span className="text-[13px] text-neutral-800 flex items-center gap-2">
        {icon} {label}
      </span>
      <span className={`text-[13px] font-medium text-neutral-800 px-8 ${isBadge ? 'capitalize  px-8 py-0.5 rounded-lg w-fit' : ''}`}>
        {value}
      </span>
    </div>
  );
}

function TimelineItem({ title, details, status, isNegative }: any) {
  const isCompleted = status === 'completed';
  const isActive = status === 'active';
  const isFailed = status === 'failed';

  return (
    <div className={`flex gap-8 group relative transition-all duration-500 ${isActive ? 'scale-[1.01]' : ''}`}>
      <div className={`relative z-10 w-12 h-12 flex items-center justify-center rounded-2xl shadow-sm border-4 border-gray-50 transition-all
        ${isCompleted ? (isNegative ? 'bg-rose-500' : 'bg-[#257047]') : isFailed ? 'bg-rose-600' : isActive ? 'bg-amber-400 animate-pulse' : 'bg-gray-100'}`}>
        
        {isCompleted ? (
          <CheckCircle2 className="text-white" size={24} />
        ) : isFailed ? (
          <XCircle className="text-white" size={24} />
        ) : isActive ? (
          <Clock className="text-white" size={24} />
        ) : (
          <Circle className="text-gray-300" size={24} />
        )}
      </div>

      <div className="flex-1">
        <h3 className={`font-bold text-[13px] mb-2 ${isActive ? 'text-[#255fa4]' : isFailed ? 'text-rose-600' : 'text-neutral-800 uppercase'}`}>
          {title}
        </h3>
        <ul className="space-y-1">
          {Array.isArray(details) ? (
            details.map((text: string, i: number) => (
              <li key={i} className={`flex items-center gap-2 text-[12px] font-medium ${isFailed ? 'text-rose-400' : 'text-neutral-500'}`}>
                <ChevronRight size={10} /> {text}
              </li>
            ))
          ) : (
            <li className="text-[12px] text-neutral-500">{details}</li>
          )}
        </ul>
      </div>
    </div>
  );
}