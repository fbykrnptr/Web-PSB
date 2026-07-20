"use client";

import React, { useEffect, useState, useCallback } from "react";
import { 
Trash, X, Info, Upload, Trophy, Loader2, FileCheck
} from "lucide-react";
import Swal from "sweetalert2";

interface PrestasiProps {
  userId: string;
}

export default function Prestasi({ userId }: PrestasiProps) {
  const [listPrestasi, setListPrestasi] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    nama_kegiatan: "", 
    jenis: "", 
    tingkat: "", 
    tahun: new Date().getFullYear().toString(), 
    pencapaian: ""
  });

  const fetchPrestasi = useCallback(async () => {
    if (!userId) return;
    setFetching(true);
    try {
      const res = await fetch(`/api/santri/seleksi/prestasi?userId=${userId}`);
      const data = await res.json();

      if (data && !Array.isArray(data)) {
         setListPrestasi([data]);
      } else if (Array.isArray(data)) {
        setListPrestasi(data);
      } else {
        setListPrestasi([]);
      }
    } catch (error) {
      console.error("Gagal mengambil daftar prestasi:", error);
    } finally {
      setFetching(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchPrestasi();
  }, [fetchPrestasi]);

  const handleOpenModal = () => {
    setFormData({ 
      nama_kegiatan: "", 
      jenis: "", 
      tingkat: "", 
      tahun: new Date().getFullYear().toString(), 
      pencapaian: "" 
    });
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Custom style helper agar seragam (Warna Hijau #257047)
    const swalConfig = {
      didOpen: () => {
        const popup = (Swal as any).getPopup();
        const title = (Swal as any).getTitle();
        const confirmButton = (Swal as any).getConfirmButton();
        if (popup) popup.style.borderRadius = '1.5rem';
        if (title) { title.style.color = '#000000'; title.style.fontWeight = 'bold'; }
        if (confirmButton) { 
          confirmButton.style.borderRadius = '99px'; 
          confirmButton.style.fontWeight = 'bold'; 
        }
      }
    };

    // --- VALIDASI MANUAL BAHASA INDONESIA ---
    if (!formData.nama_kegiatan || !formData.jenis || !formData.tingkat || !formData.pencapaian) {
      (Swal as any).fire({
        title: "Data Belum Lengkap",
        text: "Mohon lengkapi semua formulir prestasi terlebih dahulu.",
        icon: "warning",
        iconColor: "#257047",
        confirmButtonColor: "#257047",
        ...swalConfig
      });
      return;
    }

    if (!selectedFile) {
      (Swal as any).fire({ 
        title: "Wajib unggah sertifikat!", 
        icon: "warning",
        iconColor: "#257047",
        confirmButtonColor: "#257047", 
        ...swalConfig 
      });
      return;
    }

    if (listPrestasi.length >= 3) {
      (Swal as any).fire({ 
        title: "Maksimal 3 prestasi.", 
        icon: "error", 
        confirmButtonColor: "#e11d48", 
        ...swalConfig 
      });
      return;
    }

    setLoading(true);
    const data = new FormData();
    data.append("user_id", userId);
    data.append("nama_kegiatan", formData.nama_kegiatan);
    data.append("jenis", formData.jenis);
    data.append("tingkat", formData.tingkat);
    data.append("tahun", formData.tahun);
    data.append("pencapaian", formData.pencapaian);
    data.append("file_prestasi", selectedFile);

    try {
      const res = await fetch("/api/santri/seleksi/prestasi", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (res.ok) {
        (Swal as any).fire({
          title: "Prestasi berhasil disimpan!",
          icon: "success",
          iconColor: "#257047",
          confirmButtonColor: "#257047",
          confirmButtonText: "Lanjut",
          ...swalConfig
        }).then(() => {
          setIsModalOpen(false);
          fetchPrestasi(); 
        });
      } else {
        (Swal as any).fire({
          title: "Gagal!",
          text: result.message || "Terjadi kesalahan server",
          icon: "error",
          confirmButtonColor: "#e11d48",
          ...swalConfig
        });
      }
    } catch (error) {
      (Swal as any).fire({
        title: "Error!",
        text: "Terjadi kesalahan koneksi atau format file tidak didukung.",
        icon: "error",
        confirmButtonColor: "#e11d48",
        ...swalConfig
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    (Swal as any).fire({
      title: "Hapus prestasi ini?",
      text: "Data yang dihapus tidak dapat dikembalikan!",
      icon: "warning",
      iconColor: "#e11d48",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Ya, Hapus!",
      cancelButtonText: "Batal",
      didOpen: () => {
        const popup = (Swal as any).getPopup();
        const title = (Swal as any).getTitle();
        const confirmBtn = (Swal as any).getConfirmButton();
        const cancelBtn = (Swal as any).getCancelButton();
        if (popup) popup.style.borderRadius = '1.5rem';
        if (title) { title.style.color = '#000000'; title.style.fontWeight = 'bold'; }
        if (confirmBtn) confirmBtn.style.borderRadius = '99px';
        if (cancelBtn) cancelBtn.style.borderRadius = '99px';
      }
    }).then(async (result: any) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`/api/santri/seleksi/prestasi?id=${id}`, { method: "DELETE" });
          if (res.ok) {
            fetchPrestasi();
            (Swal as any).fire({
              title: "Berhasil Dihapus",
              icon: "success",
              iconColor: "#257047",
              timer: 1500,
              showConfirmButton: false,
              didOpen: () => { if ((Swal as any).getPopup()) (Swal as any).getPopup().style.borderRadius = '1.5rem'; }
            });
          }
        } catch (error) {
          (Swal as any).fire({ title: "Gagal!", text: "Gagal menghapus.", icon: "error" });
        }
      }
    });
  };




  return (
    <div className="p-0 space-y-6 animate-in fade-in duration-500 translate-y-17">

      <div className="bg-white border border-gray-200 rounded-[24px] shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4 border border-neutral-100">
          <div className="flex items-center gap-3  bg-neutral-200 ml-[-0.5px] px-4 py-2 rounded-xl text-gray-800">
            <Info size={18} className="text-[#1e3a5f]" />
            <p className="text-[13px] font-medium text-neutral-800">Maksimal 3 prestasi terbaik Anda.</p>
          </div>
          <button 
            onClick={handleOpenModal}
            disabled={listPrestasi.length >= 3}
            className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#257047] bg- hover:bg-emerald-900 text-white px-4 py-3 rounded-2xl text-md font-bold hover:bg-[#1e3a5f] disabled:bg-gray-300 transition-all shadow-lg"
          >
            Tambah Prestasi
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-0 ">
            <thead className="bg-neutral-200 text-[13px]  text-neutral-800 font-bold">
              <tr>
                <th className="px-6 py-4 border-b border-gray-100">Nama Kegiatan</th>
                <th className="px-[-20px] py-4 translate-x-[-40px] border-b border-gray-100">Jenis</th>
                <th className="px-4 py-4 border-b border-gray-100">Tingkat</th>
                <th className="px-6 py-4 border-b translate-x-[37px]  border-gray-100">Tahun</th>
                <th className="px-6 py-4  translate-x-[85px] border-b border-gray-100">Pencapaian</th>
                <th className="px-6 py-4 text-right border-b border-gray-100"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {fetching ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center">
                    <Loader2 className="animate-spin mx-auto text-blue-500" />
                  </td>
                </tr>
              ) : listPrestasi.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-10  text-center text-gray-400 text-md">
                    Belum ada data prestasi.
                  </td>
                </tr>
              ) : (
                listPrestasi.map((item: any, idx: number) => (
                  <tr key={item.id || idx} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-4  text-neutral-600 text-[13px]">
                      {item.nama_kegiatan}
                    </td>
                    <td className="px-6 py-4  translate-x-[-60px] text-[13px] text-neutral-600 ">{item.jenis}</td>
                    <td className="px-6 py-4  text-[13px] text-neutral-600 ">{item.tingkat}</td>
                    
                    <td className="px-6 py-4 translate-x-[40px]  text-[13px] font-medium text-neutral-600 ">
                      {item.tahun}
                    </td>
                    <td className="px-6 py-4 translate-x-[85px]   text-[13px]  text-neutral-600 ">
                      {item.pencapaian}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-7">
                        <button
                          type="button"
                          onClick={() => window.open(`/uploads/prestasi/${item.file_prestasi}`, "_blank")}
                          className="p-2 text-neutral-950 hover:text-emerald-800 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <Trophy size={16} strokeWidth={1.2} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-neutral-950 hover:text-[#c11106] hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash size={16} strokeWidth={1.3} />
                        </button>
                      
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

  

      {isModalOpen && (
        <div className="fixed inset-0 z-[899080] flex items-center justify-end translate-y-29 mr-56 rounded-2xl ">
          <div className="bg-white w-full max-w-2xl rounded-4xl shadow-lg border border-neutral-300 overflow-hidden">
            <div className="p-3 md:p-3  flex justify-between items-center ">
              
              <button onClick={() => setIsModalOpen(false)} className="p-0 translate-y-5 translate-x-5 hover:bg-gray-200 rounded-full text-gray-800 transition-all">
                <X size={20}/>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="">
                  <label className="text-[12px] font-bold text-gray-800 ml-1">Nama Kegiatan</label>
                  <input className="w-full  border border-gray-200 rounded-2xl p-4 text-sm outline-none text-gray-700 hover:border-gray-500" 
                    value={formData.nama_kegiatan} 
                    onChange={e => setFormData({...formData, nama_kegiatan: e.target.value})} 
                    placeholder="Nama Kegiatan" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-gray-800 ml-1">Jenis</label>
                  <input className="w-full border border-gray-200 rounded-2xl p-4 text-sm outline-none text-gray-700 hover:border-gray-500" 
                    value={formData.jenis} 
                    onChange={e => setFormData({...formData, jenis: e.target.value})} 
                    placeholder="Jenis" />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-gray-800 ml-1">Tingkat</label>
                  <input className="w-full  border border-gray-200 rounded-2xl p-4 text-sm outline-none text-gray-700 hover:border-gray-500" 
                    value={formData.tingkat} 
                    onChange={e => setFormData({...formData, tingkat: e.target.value})} 
                    placeholder="Tingkat" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-gray-800 ml-1">Tahun</label>
                  <input type="number" className="w-full  border border-gray-200 rounded-2xl p-4 text-sm outline-none text-gray-700 hover:border-gray-500" 
                    value={formData.tahun} onChange={e => setFormData({...formData, tahun: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-gray-800 ml-1">Pencapaian</label>
                  <input className="w-full border border-gray-200 rounded-2xl p-4 text-sm outline-none text-gray-700 hover:border-gray-500" 
                    value={formData.pencapaian} onChange={e => setFormData({...formData, pencapaian: e.target.value})} placeholder="Pencapaian" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-gray-800 ml-1">Unggah Bukti Prestasi</label>
                <label className={`border rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer ${
                  selectedFile ? "border-blue-400 bg-blue-50/30" : "border-gray-200  hover:border-gray-400"
                }`}>
                   
                  <p className="text-[12px] font-medium text-gray-400">
                    {selectedFile ? selectedFile.name : "Format PDF/JPG (Maks 2MB)"}
                  </p>
                  <input type="file" className="hidden" accept="image/*,application/pdf" onChange={handleFileChange} />
                </label>
              </div>
              
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#244063] hover:bg-[#162c46] text-white font-bold py-4 rounded-2xl  disabled:bg-gray-300 transition-all flex justify-center items-center gap-2"
              >
                {loading ? <><Loader2 className="animate-spin" size={20} /> Menyimpan</> : "Simpan"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}