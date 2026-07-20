"use client";

import React, { useState, useEffect } from "react";
import SidebarAdmin from "@/app/components/admin/layout/sidebar";
import HeaderAdmin from "@/app/components/admin/layout/header";
import Footer from "@/app/components/santri/layout/footer";
import { 
  Eye, X, FileText, Loader2, Award, CheckCircle2, Ban, Hash, Users, Clock, Trophy, ChevronLeft, ChevronRight, Search, CheckCircle
} from "lucide-react";
import Swal from "sweetalert2";

function StatCard({ title, value, desc, icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-[24px] border border-slate-200 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all">
      <div>
        <p className="text-[14px] font-bold text-gray-800 mb-1">{title}</p>
        <h3 className="text-[25px] font-black text-gray-800 tracking-tighter mb-1">{value}</h3>
      </div>
      <div className={`w-15 h-15 rounded-2xl flex items-center justify-center ${color} shadow-sm group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
    </div>
  );
}

export default function KelolaSeleksiPage() {
  const [dataSeleksi, setDataSeleksi] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSantri, setSelectedSantri] = useState<any>(null);
  const [updating, setUpdating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterJenis, setFilterJenis] = useState("Semua");
  
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [regulerScores, setRegulerScores] = useState({ diniyah: 0, quran: 0, wawancara: 0 });

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/kelola-seleksi?update=${Date.now()}`);
      const data = await res.json();
      if (res.ok) {
        const uniqueData = Array.isArray(data) 
          ? Array.from(new Map(data.map(item => [item.user_id, item])).values())
          : [];
        setDataSeleksi(uniqueData);
      }
    } catch (e) {
      console.error("Gagal memuat data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedSantri) {
      setRegulerScores({
        diniyah: selectedSantri.nilai_diniyah || 0,
        quran: selectedSantri.nilai_quran || 0,
        wawancara: selectedSantri.nilai_wawancara || 0
      });
    }
  }, [selectedSantri]);

  const filteredData = dataSeleksi.filter(item => {
    const matchesSearch = item.nama_santri?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.user_id?.toString().includes(searchTerm);
    const matchesJenis = filterJenis === "Semua" ? true : item.jenis === filterJenis.toLowerCase();
    return matchesSearch && matchesJenis;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleUpdateRegulerStep = async (stepType: string, status: string) => {
    setUpdating(true);
    const scoreValue = stepType === 'diniyah' ? regulerScores.diniyah : 
                       stepType === 'quran' ? regulerScores.quran : 
                       regulerScores.wawancara;

    try {
      const res = await fetch("/api/admin/update-seleksi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: selectedSantri.user_id, type: stepType, status: status, nilai: scoreValue }),
      });

      if (res.ok) {
        await fetchData(); 
        setSelectedSantri((prev: any) => ({
          ...prev,
          [`nilai_${stepType}`]: scoreValue,
          [`status_${stepType}`]: status
        }));
      }
    } finally {
      setUpdating(false);
    }
  };

  const handleKeputusanFinal = async (statusFinal: string) => {
    if (!selectedSantri) return;

    (Swal as any).fire({
      title: 'Konfirmasi Penetapan',
      text: `Tentukan hasil akhir untuk ${selectedSantri.nama_santri} sebagai: ${statusFinal.toUpperCase()}?`,
      icon: 'question',
      iconColor: '#257047',
      showCancelButton: true,
      confirmButtonColor: '#257047',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, Tetapkan',
      cancelButtonText: 'Batal',
      didOpen: () => {
        const popup = (Swal as any).getPopup();
        const title = (Swal as any).getTitle();
        const confirmBtn = (Swal as any).getConfirmButton();
        if (popup) popup.style.borderRadius = '1.5rem';
        if (title) { title.style.color = '#000000'; title.style.fontWeight = 'bold'; }
        if (confirmBtn) confirmBtn.style.borderRadius = '99px';
      }
    }).then(async (result: any) => {
      if (result.isConfirmed) {
        setUpdating(true);
        try {
          const res = await fetch("/api/admin/update-seleksi", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: selectedSantri.user_id, type: "final", status: statusFinal.toLowerCase(), nilai: 0 }),
          });

          if (res.ok) {
            (Swal as any).fire({
              title: 'Berhasil!',
              text: 'Status kelulusan santri telah diperbarui.',
              icon: 'success',
              iconColor: '#257047',
              confirmButtonColor: '#257047',
              didOpen: () => { if ((Swal as any).getPopup()) (Swal as any).getPopup().style.borderRadius = '1.5rem'; }
            });
            setSelectedSantri(null);
            fetchData(); 
          }
        } catch (error) {
           (Swal as any).fire({ title: 'Gagal!', text: 'Terjadi kesalahan sistem.', icon: 'error' });
        } finally {
          setUpdating(false);
        }
      }
    });
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="flex h-screen bg-neutral-100 overflow-hidden">
      <SidebarAdmin />
      <div className="flex-1 ml-[260px] overflow-y-auto">
        <main className="p-7 space-y-3 shadow-lg/3">
          <HeaderAdmin title="Penetapan" />

          <div className="bg-white rounded-[24px] shadow-lg/3 border border-neutral-200 overflow-hidden">
            <div className="p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center justify-between min-w-[180px] px-4 py-2.5 border border-neutral-300 rounded-xl text-[12px] font-medium text-neutral-600 hover:bg-neutral-200 transition-all shadow-lg/3 group">
                    <span>{filterJenis === "Semua" ? "Semua Jalur" : filterJenis}</span>
                    <svg className={`transition-transform duration-200 ${isFilterOpen ? 'rotate-180' : ''} text-gray-400`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                  {isFilterOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsFilterOpen(false)}></div>
                      <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl shadow-xl z-20 overflow-hidden py-1">
                        {["Semua", "Reguler", "Prestasi"].map((option) => (
                          <button key={option} onClick={() => { setFilterJenis(option); setCurrentPage(1); setIsFilterOpen(false); }} className={`w-full text-left px-4 py-2.5 text-[12px] font-medium transition-colors ${filterJenis === option ? "bg-neutral-200 text-neutral-800" : "text-neutral-600 hover:bg-neutral-200"}`}>{option === "Semua" ? "Semua Jalur" : option}</button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                  <input className="pl-11 pr-4 py-2.5 border border-neutral-300 rounded-xl text-[12px] font-medium outline-none w-64 transition-all" placeholder="Cari nama..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} />
                </div>
              </div>
            </div>

            <div className="px-6 pb-2"> 
              <div className="overflow-x-auto border border-neutral-200 rounded-[20px] overflow-hidden">
                <table className="w-full text-left ">
                  <thead className="bg-neutral-200/80">
                    <tr className="text-gray-800 text-[13px] font-bold border-b border-slate-200">
                      <th className="px-6 py-5">No.</th>
                      <th className="px-6 py-5">No. Pendaftar</th>
                      <th className="px-6 py-5">Nama Santri</th>
                      <th className="px-6 py-5">Seleksi</th>
                      <th className="px-6 py-5 text-center">Status</th>
                      <th className="px-6 py-5 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {loading ? (
                      <tr><td colSpan={6} className="px-6 py-10  text-center text-slate-400 animate-pulse font-bold">Memuat data...</td></tr>
                    ) : currentData.length > 0 ? currentData.map((item, index) => (
                      <tr key={item.user_id} className="hover:bg-neutral-200/80  transition-all group">
                        <td className="px-6 py-4 text-[12px] font-medium text-neutral-600">{indexOfFirstItem + index + 1}</td>
                        <td className="px-6 py-4 text-[12px] font-medium text-neutral-600">PSB2026-{item.user_id?.toString().padStart(3, '0')}</td>
                        <td className="px-6 py-4 text-[12px] font-medium text-neutral-600">{item.nama_santri}</td>
                        <td className="px-2.5 py-4 text-[12px] ">
                          {/* SELEKSI: PRESTASI UNGU, REGULER BIRU */}
                          <span className={`px-4 py-1.5 rounded-xl capitalize text-[12px] ${item.jenis === 'prestasi' ? ' text-purple-600  ' : ' text-blue-600 '}`}>
                            {item.jenis}
                          </span>
                        </td>
                        <td className="px-6 py-4 translate-x-17 text-left text-[12px]">
                          {/* STATUS WARNA SESUAI SCREENSHOT & PERMINTAAN */}
                          <span className={`px-4 py-1.5 rounded-xl capitalize text-[12px] ${
                            item.status?.toLowerCase() === 'lolos' ? ' text-[#059669]' : 
                            item.status?.toLowerCase() === 'tidak lolos' ? ' text-[#e11d48]' : 
                            ' text-[#ffab00]'
                          }`}>
                            {item.status || 'PROSES'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => setSelectedSantri(item)} className="px-3 py-1.5 bg-neutral-200 text-neutral-600 rounded-lg text-[11px] font-medium hover:bg-[#1e3a5f] hover:text-white transition-all">Lihat</button>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={6} className="px-6 py-10 text-center text-slate-400 font-bold italic text-sm">Data tidak ditemukan.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-white flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-neutral-800 font-medium">Menampilkan</span>
                <div className="relative">
                  <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center justify-between w-20 px-4 py-2 hover:bg-neutral-200 bg-white border border-neutral-300 rounded-xl text-[12px] font-medium text-neutral-800 shadow-sm group">
                    {itemsPerPage}
                    <svg className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''} text-neutral-600`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                  {isDropdownOpen && (
                    <div className="absolute bottom-full mb-2 left-0 w-full bg-white border border-neutral-100 rounded-2xl shadow-xl z-20 overflow-hidden py-1">
                      {[8, 10, 20].map((option) => (
                        <button key={option} onClick={() => { setItemsPerPage(option); setCurrentPage(1); setIsDropdownOpen(false); }} className={`w-full text-left px-4 py-2.5 text-[12px] ${itemsPerPage === option ? "bg-neutral-200 text-neutral-800" : "text-neutral-600 hover:bg-neutral-200"}`}>{option}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="text-[12px] font-medium text-neutral-800">Menampilkan {filteredData.length === 0 ? 0 : indexOfFirstItem + 1} hingga {Math.min(indexOfLastItem, filteredData.length)} dari {filteredData.length}</div>
              <div className="flex items-center gap-2">
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)} className="p-2.5 text-neutral-400 hover:text-[#1e3a5f] rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed"><ChevronLeft size={18} strokeWidth={2.5} /></button>
                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, i) => (
                    <button key={i} onClick={() => setCurrentPage(i + 1)} className={`w-10 h-10 flex items-center justify-center rounded-xl text-[13px] ${currentPage === i + 1 ? "bg-[#1e3a5f] text-white font-medium" : "font-bold text-neutral-400 hover:text-[#1e3a5f]"}`}>{i + 1}</button>
                  ))}
                </div>
                <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(prev => prev + 1)} className="p-2.5 text-slate-400 hover:text-gray-800 rounded-xl transition-all disabled:opacity-30"><ChevronRight size={18} strokeWidth={2.5} /></button>
              </div>
            </div>
          </div>
          <Footer />
        </main>
      </div>

      {selectedSantri && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] flex items-center justify-center p-4 text-left">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-5 flex justify-end">
              <button onClick={() => setSelectedSantri(null)} className="p-2 text-neutral-700 hover:bg-neutral-200 rounded-xl transition-all"><X size={20} /></button>
            </div>
            
            <div className="p-5 space-y-6 max-h-[60vh] overflow-y-auto">
                {selectedSantri.jenis === 'prestasi' && (
                  <div className="space-y-4">
                    {selectedSantri.semua_prestasi?.map((p: any, i: number) => (
                        <div key={i} className="p-6 rounded-3xl border border-neutral-300 space-y-4 text-left">
                            <div className="flex items-center gap-2 text-neutral-800 font-bold text-[15px]">Prestasi {i + 1}</div>
                            <div className="grid grid-cols-2 gap-4 text-[12px] font-medium text-left">
                                <div><label className="text-[13px] font-bold text-neutral-800 mb-1 block">Kegiatan</label><p>{p.nama_kegiatan}</p></div>
                                <div><label className="text-[13px] font-bold text-neutral-800 mb-1 block">Jenis</label><p>{p.jenis}</p></div>
                                <div><label className="text-[13px] font-bold text-neutral-800 mb-1 block">Tingkat</label><p>{p.tingkat}</p></div>
                                <div><label className="text-[13px] font-bold text-neutral-800 mb-1 block">Tahun</label><p>{p.tahun}</p></div>
                                <div><label className="text-[13px] font-bold text-neutral-800 mb-1 block">Pencapaian</label><p>{p.pencapaian}</p></div>
                            </div>
                            <a href={`/uploads/prestasi/${p.file_prestasi}`} target="_blank" className="mt-2 flex items-center justify-center gap-2 w-full py-3 border border-neutral-200 rounded-2xl text-[12px] text-white bg-[#1f4c85] hover:bg-[#1e3a5f] transition-all">Lihat Sertifikat</a>
                        </div>
                    ))}
                  </div>
                )}

                {selectedSantri.jenis === 'reguler' && (
                  <div className="space-y-4">
                    <AssessmentRow label="Tes Diniyah" score={regulerScores.diniyah} status={selectedSantri.status_diniyah} onChange={(val: any) => setRegulerScores({...regulerScores, diniyah: parseInt(val) || 0})} onSave={(stat: any) => handleUpdateRegulerStep('diniyah', stat)} disabled={updating} />
                    <AssessmentRow label="Baca Al-Qur'an" score={regulerScores.quran} status={selectedSantri.status_quran} onChange={(val:any) => setRegulerScores({...regulerScores, quran: parseInt(val) || 0})} onSave={(stat: any) => handleUpdateRegulerStep('quran', stat)} disabled={updating} />
                    <AssessmentRow label="Wawancara" score={regulerScores.wawancara} status={selectedSantri.status_wawancara} onChange={(val:any) => setRegulerScores({...regulerScores, wawancara: parseInt(val) || 0})} onSave={(stat: any) => handleUpdateRegulerStep('wawancara', stat)} disabled={updating} />
                  </div>
                )}
            </div>

            <div className="p-5 grid grid-cols-2 gap-4">
                <button disabled={updating} onClick={() => handleKeputusanFinal('tidak lolos')} className="py-4 bg-white border-2 border-red-100 text-neutral-800 rounded-2xl font-bold text-[13px] hover:bg-[#dc1a0c] hover:text-white transition-all">Gagal Seleksi</button>
                <button disabled={updating} onClick={() => handleKeputusanFinal('lolos')} className="py-4 bg-[#1f4c85] text-white rounded-2xl font-bold text-[13px] hover:bg-[#1e3a5f] transition-all">Lolos Seleksi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AssessmentRow({ label, score, status, onChange, onSave, disabled }: any) {
  return (
    <div className="p-5 border border-neutral-300 rounded-[24px] bg-white shadow-sm flex items-center justify-between text-left">
      <div className="space-y-3 flex-1 text-left">
        <label className="text-[13px] font-bold text-neutral-800 block">{label}</label>
        <div className="flex items-center gap-3">
          <input type="number" value={score} onChange={(e) => onChange(e.target.value)} className="pl-4 pr-3 py-2 w-20 border border-neutral-300 rounded-xl text-sm font-bold outline-none" />
          <span className={`text-[10px] font-bold px-2 py-1 rounded-md tracking-wider uppercase ${status === 'SELESAI' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>{status || 'BELUM'}</span>
        </div>
      </div>
      <button disabled={disabled} onClick={() => onSave('SELESAI')} className="px-4 py-2 bg-[#1f4c85]/10 text-[#1f4c85] rounded-xl text-[11px] font-bold hover:bg-[#1e3a5f] hover:text-white transition-all border border-[#1f4c85]/20">Verifikasi</button>
    </div>
  );
}