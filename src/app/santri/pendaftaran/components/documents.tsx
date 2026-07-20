"use client";

import Swal from 'sweetalert2';
import React, { useState, useEffect } from "react";
import { Eye, Loader2, CheckCircle } from "lucide-react";

interface DocumentsFormProps {
  onNext: () => void;
  userId: string;
}

export default function DocumentsForm({ onNext, userId }: DocumentsFormProps) {
  const [loading, setLoading] = useState(false);
  
  // State files disesuaikan dengan nama kolom DB (akta_kelahiran)
  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    akta_kelahiran: null,
    kartu_keluarga: null,
    ktp_ayah: null,
    ktp_ibu: null,
    pas_foto: null,
  });

  const [dbFiles, setDbFiles] = useState<{ [key: string]: string | null }>({
    akta_kelahiran: null,
    kartu_keluarga: null,
    ktp_ayah: null,
    ktp_ibu: null,
    pas_foto: null,
  });

  useEffect(() => {
    const fetchExistingDocs = async () => {
      try {
        const res = await fetch(`/api/santri/cek-status?t=${Date.now()}`);
        const data = await res.json();

        if (data && !data.message) {
          setDbFiles({
            akta_kelahiran: data.akta_kelahiran || null,
            kartu_keluarga: data.kartu_keluarga || null,
            ktp_ayah: data.ktp_ayah || null,
            ktp_ibu: data.ktp_ibu || null,
            pas_foto: data.pas_foto || null,
          });
        }
      } catch (error) {
        console.error("Gagal mengambil data dokumen:", error);
      }
    };

    fetchExistingDocs();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    if (e.target.files && e.target.files[0]) {
      setFiles((prev) => ({ ...prev, [key]: e.target.files![0] }));
    }
  };

  const handleViewFile = (key: string) => {
    if (files[key]) {
      const fileUrl = URL.createObjectURL(files[key]!);
      window.open(fileUrl, "_blank");
    } else if (dbFiles[key]) {
      // Sesuaikan path folder jika perlu
      window.open(`/uploads/${dbFiles[key]}`, "_blank");
    }
  };

  const handleSave = async () => {
    setLoading(true);
    const formData = new FormData();

    // Gunakan userId dari props, pastikan dikirim sebagai string/number yang bersih
    if (userId) formData.append("user_id", userId.toString());

    // Pastikan key yang di-append SAMA PERSIS dengan fileKeys di API (snake_case)
    if (files.akta_kelahiran) formData.append("akta_kelahiran", files.akta_kelahiran);
    if (files.kartu_keluarga) formData.append("kartu_keluarga", files.kartu_keluarga);
    if (files.ktp_ayah) formData.append("ktp_ayah", files.ktp_ayah);
    if (files.ktp_ibu) formData.append("ktp_ibu", files.ktp_ibu);
    if (files.pas_foto) formData.append("pas_foto", files.pas_foto);

    try {
      const response = await fetch("/api/santri/pendaftaran/documents", {
        method: "POST",
        body: formData, // Jangan pakai headers Content-Type manual
      });

      const result = await response.json();

      if (response.ok) {
        // --- TAMBAHKAN INI: Refresh data dbFiles setelah berhasil simpan ---
        const resRefresh = await fetch(`/api/santri/cek-status?t=${Date.now()}`);
        const newData = await resRefresh.json();
        if (newData && !newData.message) {
          setDbFiles({
            akta_kelahiran: newData.akta_kelahiran || null,
            kartu_keluarga: newData.kartu_keluarga || null,
            ktp_ayah: newData.ktp_ayah || null,
            ktp_ibu: newData.ktp_ibu || null,
            pas_foto: newData.pas_foto || null,
          });
        }

        (Swal as any).fire({
          title: 'Berhasil!',
          text: 'Dokumen Anda telah berhasil diperbarui.',
          icon: 'success',
          confirmButtonColor: '#244063',
          confirmButtonText: 'Lanjut',
          didOpen: () => {
            const popup = (Swal as any).getPopup();
            if (popup) popup.style.borderRadius = '1.5rem';
          }
        }).then((res: any) => {
          if (res.isConfirmed) onNext();
        });
      } else {
        throw new Error(result.message || "Gagal menyimpan ke database");
      }
    } catch (error: any) {
      (Swal as any).fire({
        title: 'Gagal!',
        text: error.message,
        icon: 'error',
        confirmButtonColor: '#e11d48',
      });
    } finally {
      setLoading(false);
    }
  };

  const FileInput = ({ label, id }: { label: string; id: string }) => {
    const newFile = files[id];
    const oldFile = dbFiles[id];
    const hasAnyFile = !!newFile || !!oldFile;

    return (
      <div className="col-span-12 md:col-span-4 space-y-2 text-left">
        <label className="text-neutral-800 font-bold text-md ml-1">{label}</label>
        <div className="relative group">
          <input
            type="file"
            id={id}
            onChange={(e) => handleFileChange(e, id)}
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png"
          />
          
          <div className={`flex items-stretch w-full border rounded-2xl overflow-hidden min-h-[48px] transition-all ${
              hasAnyFile ? "border-neutral-300 bg-neutral-50/20" : "border-neutral-300 bg-white"
            }`}>
            <label htmlFor={id} className="flex items-center justify-center px-6 border-r border-neutral-300 transition-colors shrink-0 bg-white cursor-pointer text-neutral-600 hover:bg-neutral-200/90 font-medium">
              <span className="text-md">{oldFile ? "Ganti Berkas" : "Pilih Berkas"}</span>
            </label>

            <div className="flex-1 flex items-center px-4 min-w-0">
              <span className={`text-md truncate ${hasAnyFile ? "text-neutral-800 font-medium" : "text-neutral-400"}`}>
                {newFile ? newFile.name : (oldFile ? oldFile : "Belum ada berkas")}
              </span>
            </div>

            {hasAnyFile && (
              <button type="button" onClick={() => handleViewFile(id)} className="flex items-center justify-center px-5 bg-[#244063] hover:bg-[#162c46] text-white transition-all font-bold text-md gap-2 border-l border-white/20 shrink-0">
                <span>Lihat</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="animate-in fade-in duration-500 text-left">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <div className="col-span-12 mb-2">
            <h3 className="text-[14px] font-bold text-neutral-800 pl-1">Unggah Dokumen</h3>
            <p className="text-md text-neutral-600 ml-1 mt-1 font-normal">Format berkas: PDF, JPG, atau PNG (Maks. 2MB)</p>
          </div>

          <FileInput label="Akta Kelahiran" id="akta_kelahiran" />
          <FileInput label="Kartu Keluarga" id="kartu_keluarga" />
          <FileInput label="Pas Foto 3x4" id="pas_foto" />
          <FileInput label="KTP Ayah" id="ktp_ayah" />
          <FileInput label="KTP Ibu" id="ktp_ibu" />
        </div>

        <div className="flex justify-end mt-50 mb-5">
          <button type="button" onClick={handleSave} disabled={loading} className="px-5 py-3 bg-[#244063] hover:bg-[#162c46] text-white font-bold rounded-full transition-all shadow-lg active:scale-[0.97] flex items-center gap-2">
            {loading ? <Loader2 className="animate-spin" size={18} /> : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}