"use client";

import React, { useState, useEffect } from "react";
import SidebarAdmin from "@/app/components/admin/layout/sidebar";
import HeaderAdmin from "@/app/components/admin/layout/header";
import Footer from "@/app/components/santri/layout/footer";
import ModalDetailSantri from "./components/detail";
import { 
  Search, 
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface Pendaftar {
  id: string | number;
  user_id: string | number;
  nama_lengkap: string;
  nik_santri: string;
  tgl_daftar: string;
  status_verifikasi_admin: string;
}

export default function DataPendaftarPage() {
  const [pendaftar, setPendaftar] = useState<Pendaftar[]>([]);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [selectedSantri, setSelectedSantri] = useState<Pendaftar | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  // PAGINATION STATES
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  useEffect(() => { 
    fetchPendaftar(); 
  }, []);

  const fetchPendaftar = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/data-pendaftar?t=${new Date().getTime()}`, { 
        cache: 'no-store',
        headers: { 'Pragma': 'no-cache', 'Cache-Control': 'no-cache' }
      });
      const data = await res.json();
      
      // Filter unik agar data tidak duplikat di tabel (Menghilangkan error key merah)
      const uniqueData = Array.isArray(data) 
        ? Array.from(new Map(data.map(item => [item.user_id, item])).values())
        : [];
        
      setPendaftar(uniqueData);
    } catch (error) { 
      console.error("Fetch Error:", error); 
    } finally { 
      setLoading(false); 
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  // FILTERING DATA
  const filteredData = pendaftar.filter(item => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = item.nama_lengkap?.toLowerCase().includes(searchLower) || item.nik_santri?.includes(searchTerm);
    if (filterStatus === "Semua") return matchesSearch;
    if (filterStatus === "Sudah") return matchesSearch && item.status_verifikasi_admin === "lengkap";
    if (filterStatus === "Ditolak") return matchesSearch && item.status_verifikasi_admin === "ditolak";
    if (filterStatus === "Belum") return matchesSearch && (item.status_verifikasi_admin !== "lengkap" && item.status_verifikasi_admin !== "ditolak");
    return matchesSearch;
  });

  // PAGINATION LOGIC
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div className="flex h-screen bg-neutral-100 overflow-hidden">
      <SidebarAdmin />
      
      <div className="flex-1 ml-[260px] overflow-y-auto">
        <main className="p-7 space-y-3">
          <HeaderAdmin title="Pendaftar" />

          {/* STATSCARD DIHAPUS, LANGSUNG KE TABEL */}

          <div className="bg-white rounded-[24px] shadow-lg/3 overflow-hidden mb-6 mt-4">
            {/* SEARCH & FILTER */}
            <div className="p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button 
                    onClick={() => setIsStatusOpen(!isStatusOpen)}
                    className="flex items-center justify-between min-w-[180px] px-4 py-2.5 border border-neutral-300 rounded-xl text-[12px] font-medium text-neutral-600 hover:bg-neutral-200 transition-all shadow-lg/3 group"
                  >
                    <span>
                      {filterStatus === "Semua" ? "Semua Status" : 
                       filterStatus === "Belum" ? "Menunggu Verifikasi" : 
                       filterStatus === "Sudah" ? "Sudah Terverifikasi" : "Data Ditolak"}
                    </span>
                    <svg className={`transition-transform duration-200 ${isStatusOpen ? 'rotate-180' : ''} text-neutral-500`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </button>

                  {isStatusOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsStatusOpen(false)}></div>
                      <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl shadow-xl z-20 overflow-hidden py-1">
                        {[
                          { label: "Semua Status", value: "Semua" },
                          { label: "Menunggu Verifikasi", value: "Belum" },
                          { label: "Sudah Terverifikasi", value: "Sudah" },
                          { label: "Data Ditolak", value: "Ditolak" }
                        ].map((option) => (
                          <button 
                            key={option.value} 
                            onClick={() => { 
                              setFilterStatus(option.value); 
                              setCurrentPage(1); 
                              setIsStatusOpen(false); 
                            }}
                            className={`w-full text-left px-4 py-2.5 text-[12px] font-medium transition-colors ${
                              filterStatus === option.value 
                              ? "bg-neutral-200 text-neutral-800" 
                              : "text-neutral-600 hover:bg-neutral-200"
                            }`}
                          > 
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                  <input 
                    className="pl-11 pr-4 py-2.5 border border-neutral-300 rounded-xl text-[12px] font-medium outline-none w-64 transition-all" 
                    placeholder="Cari..." 
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  />
                </div>
              </div>
            </div>

            {/* TABLE BODY */}
            <div className="px-6 pb-2 translate-y-[-3px]"> 
              <div className="overflow-x-auto border border-neutral-200 rounded-[20px] overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-neutral-200/80">
                    <tr className="text-neutral-800 text-[13px] font-bold">
                      <th className="px-6 py-5">No.</th>
                      <th className="px-6 py-5">No. Pendaftaran</th>
                      <th className="px-6 py-5">Nama Santri</th>
                      <th className="px-6 py-5">Tanggal Daftar</th>
                      <th className="px-6 translate-x-[-11px] py-5 text-center">Status</th>
                      <th className="px-6 py-5 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {loading ? (
                      <tr><td colSpan={6} className="px-6 py-10 text-center text-slate-400 animate-pulse font-bold">Memuat data...</td></tr>
                    ) : currentData.length > 0 ? currentData.map((item, index) => (
                      <tr key={item.user_id} className="hover:bg-neutral-200/80 transition-all group">
                        <td className="px-6 py-4 text-[12px] font-medium text-neutral-600">{indexOfFirstItem + index + 1}</td>
                        <td className="px-6 py-4 text-[12px] font-medium text-neutral-600 ">
                          PSB2026-{item.user_id?.toString().padStart(3, '0')}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[12px] font-medium text-neutral-600 ">{item.nama_lengkap}</span>
                        </td>
                        <td className="px-7 py-4 text-[12px] font-medium text-neutral-600">{formatDate(item.tgl_daftar)}</td>
                        <td className="px-6 translate-x-12 py-4 text-left">
                          <span className={`px-4 py-1.5 rounded-xl text-[12px] font-medium ${
                            item.status_verifikasi_admin === 'lengkap' ? 'text-emerald-600 ' : 
                            item.status_verifikasi_admin === 'ditolak' ? 'text-rose-600 ' : 
                            'text-[#ffab00]'
                          }`}>
                            {item.status_verifikasi_admin === 'lengkap' ? 'Terverifikasi' : item.status_verifikasi_admin === 'ditolak' ? 'Ditolak' : 'Menunggu'}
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

            {/* PAGINATION SECTION */}
            <div className="p-6 bg-white flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-neutral-800 font-medium">Menampilkan</span>
                <div className="relative">
                  <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center justify-between w-20 px-4 py-2 hover:bg-neutral-200 bg-white border border-neutral-300 rounded-xl text-[12px] font-medium text-neutral-800 transition-all shadow-sm group"
                  >
                    {itemsPerPage}
                    <svg className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''} text-neutral-600 group-hover:text-neutral-800`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </button>
                  {isDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)}></div>
                      <div className="absolute bottom-full mb-2 left-0 w-full bg-white border border-neutral-100 rounded-2xl shadow-xl z-20 overflow-hidden py-1">
                        {[8, 10, 20].map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              setItemsPerPage(option);
                              setCurrentPage(1);
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-[12px] font-medium transition-colors ${
                              itemsPerPage === option 
                              ? "bg-neutral-200 text-neutral-800" 
                              : "text-neutral-600 hover:bg-neutral-200"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="text-[12px] font-medium text-neutral-800">
                Menampilkan {filteredData.length === 0 ? 0 : indexOfFirstItem + 1} hingga {Math.min(indexOfLastItem, filteredData.length)} dari {filteredData.length} 
              </div>

              <div className="flex items-center gap-2">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="p-2.5 text-neutral-400 hover:text-[#1e3a5f] rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={18} strokeWidth={2.5} />
                </button>
                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, i) => (
                    <button 
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl text-[13px] transition-all ${
                        currentPage === i + 1 
                        ? "bg-[#1e3a5f] text-white font-medium shadow-lg shadow-blue-100" 
                        : "font-bold text-neutral-400 hover:text-[#1e3a5f]"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button 
                  disabled={currentPage === totalPages || totalPages === 0}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="p-2.5 text-neutral-400 hover:text-[#1e3a5f] rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={18} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
          <Footer />
        </main>
      </div>

      {selectedSantri && (
        <ModalDetailSantri 
          data={selectedSantri} 
          onClose={() => setSelectedSantri(null)} 
          onSuccess={async () => { await fetchPendaftar(); }} 
        />
      )}
    </div>
  );
}