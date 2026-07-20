"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import React, { useState, useEffect } from "react";
import SidebarAdmin from "@/app/components/admin/layout/sidebar";
import HeaderAdmin from "@/app/components/admin/layout/header";
import Footer from "@/app/components/santri/layout/footer";

import { 
  Users, 
  ShieldCheck, 
  Clock, 
  UserCheck, 
  ShieldUser,
  SquareArrowOutUpRight,
  BadgeCheck,
  BadgeX,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const [data, setData] = useState({
    pendaftar: [],
    seleksi: [],
    infoSeleksi: [],
    loading: true
  });

  const fetchData = async () => {
    try {
      setData(prev => ({ ...prev, loading: true }));
      const [resPendaftar, resSeleksi, resInfo] = await Promise.all([
        fetch(`/api/admin/data-pendaftar?t=${Date.now()}`),
        fetch(`/api/admin/kelola-seleksi?t=${Date.now()}`),
        fetch(`/api/admin/kelola-informasi?t=${Date.now()}`)
      ]);

      const listPendaftar = await resPendaftar.json();
      const listSeleksi = await resSeleksi.json();
      const listInfo = await resInfo.json();

      setData({
        pendaftar: Array.isArray(listPendaftar) ? listPendaftar : [],
        seleksi: Array.isArray(listSeleksi) ? listSeleksi : [],
        infoSeleksi: Array.isArray(listInfo) ? listInfo : [],
        loading: false
      });
    } catch (error) {
      console.error("Gagal sinkronisasi dashboard:", error);
      setData(prev => ({ ...prev, loading: false }));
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

  const getDayOnly = (str: string) => {
    const match = str.match(/\d+/);
    return match ? match[0] : "-";
  };

  useEffect(() => { fetchData(); }, []);

  const stats = {
    total: data.pendaftar.length,
    verified: data.pendaftar.filter((i: any) => i.status_verifikasi_admin?.toLowerCase() === 'lengkap').length,
    pendingVerif: data.pendaftar.filter((i: any) => i.status_verifikasi_admin?.toLowerCase() !== 'lengkap' && i.status_verifikasi_admin?.toLowerCase() !== 'ditolak').length,
    jalurReguler: data.seleksi.filter((i: any) => i.jenis?.toLowerCase() === 'reguler').length,
    jalurPrestasi: data.seleksi.filter((i: any) => i.jenis?.toLowerCase() === 'prestasi').length,
    rejected: data.pendaftar.filter((i: any) => i.status_verifikasi_admin?.toLowerCase() === 'ditolak').length,
    lolosFinal: data.seleksi.filter((i: any) => i.status?.toLowerCase() === 'lolos').length,
    regulerTidakLolos: data.seleksi.filter((i: any) => i.jenis?.toLowerCase() === 'reguler' && i.status?.toLowerCase() === 'tidak lolos').length,
    prestasiTidakLolos: data.seleksi.filter((i: any) => i.jenis?.toLowerCase() === 'prestasi' && i.status?.toLowerCase() === 'tidak lolos').length,

    
  };

  console.log("Cek Tanggal Database:", data.pendaftar[0]?.created_at);

const now = new Date();
  const tenDaysAgo = new Date();
  tenDaysAgo.setDate(now.getDate() - 8);
  const timeLimit = tenDaysAgo.getTime();

  const extraStats = {
    // Menggunakan tgl_daftar sesuai output API kamu
    newRegistrants: data.pendaftar.filter((i: any) => {
      if (!i.tgl_daftar) return false;
      return new Date(i.tgl_daftar).getTime() >= timeLimit;
    }).length,

    newVerified: data.pendaftar.filter((i: any) => {
      const isLengkap = i.status_verifikasi_admin?.toLowerCase() === 'lengkap';
      if (!i.tgl_daftar) return false;
      return isLengkap && new Date(i.tgl_daftar).getTime() >= timeLimit;
    }).length,

    newPending: data.pendaftar.filter((i: any) => {
      const status = i.status_verifikasi_admin?.toLowerCase();
      const isPending = status !== 'lengkap' && status !== 'ditolak';
      if (!i.tgl_daftar) return false;
      return isPending && new Date(i.tgl_daftar).getTime() >= timeLimit;
    }).length,

    newRejected: data.pendaftar.filter((i: any) => {
      const isDitolak = i.status_verifikasi_admin?.toLowerCase() === 'ditolak';
      if (!i.tgl_daftar) return false;
      return isDitolak && new Date(i.tgl_daftar).getTime() >= timeLimit;
    }).length,
  };
  console.log("Isi satu data pendaftar:", data.pendaftar[0]);


  

  const chartData = [
    { name: 'Reguler', total : stats.jalurReguler, color: '#000000' },
    { name: 'Prestasi', total: stats.jalurPrestasi, color: '#000000' },
  ];

  const maxVal = Math.max(...chartData.map((d) => d.total), 0);
  const dynamicLimit = maxVal < 15 ? maxVal + 2 : Math.ceil(maxVal * 1.1);
  const isDetailed = maxVal <= 20;





  

  return (
    <div className="flex h-screen bg-neutral-100 overflow-auto">
      <SidebarAdmin />
      <div className="flex-1 ml-[260px] overflow-y-auto overflow-x-hidden">
        <main className="p-7  space-y-3">
          <HeaderAdmin title="Dasbor" />

          {/* ROW 1: STATS UTAMA */}
{/* ROW 1: STATS UTAMA */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-6 ">
  <StatBox 
    label="Total Pendaftar" 
    val={stats.total} 
    subLabel={`${extraStats.newRegistrants}+ dalam 8 hari terakhir`} 
    icon={<Users size={20}/>} 
    color="bg-[#1d416f]" 
    loading={data.loading} 
  />
  
  <StatBox 
    label="Terverifikasi" 
    val={stats.verified} 
    subLabel={`${extraStats.newVerified}+ dalam 8 hari terakhir`} 
    icon={<ShieldCheck size={20}/>} 
    color="bg-[#257047]" 
    loading={data.loading} 
  />
  
  <StatBox 
    label="Menunggu" 
    val={stats.pendingVerif} 
    subLabel={`${extraStats.newPending}+ dalam 8 hari terakhir`} 
    icon={<Clock size={20}/>} 
    color="bg-[#ffab00]" 
    loading={data.loading} 
  />
  
  <StatBox 
    label="Ditolak" 
    val={stats.rejected} 
    subLabel={`${extraStats.newRejected}+ dalam 8 hari terakhir`} 
    icon={<ShieldUser size={20}/>} 
    color="bg-[#dc1a0c]" 
    loading={data.loading} 
  />
</div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6.5">
            
            {/* COLUMN KIRI: Navigasi & Hasil Seleksi */}
<div className="space-y-6 translate-y-3.5">
  {/* NAVIGASI CEPAT */}
  <div className="bg-white p-6 rounded-4xl shadow-lg/3 space-y-4">
    <h4 className="font-bold text-neutral-800 text-[15px]">Navigasi Cepat</h4>
    <div className="grid gap-2">
      
      {/* KONFIGURASI 1: VERIFIKASI (HIJAU) */}
      <Link 
        href="/admin/data-pendaftar" 
        className="flex items-center gap-4 p-4 rounded-3xl hover:bg-cyan-100/60   transition-all group"
      >
        <div className="p-3 rounded-xl  text-[#257047]  group-hover:bg-[#257047] group-hover:text-white transition-colors">
          <ShieldUser size={23} strokeWidth={1.5}/>
        </div>
        <div>
          <p className="text-[13.5px] font-bold text-neutral-800">Verifikasi Pendaftar</p>
          <p className="text-[13.5px] text-neutral-600 ">{stats.pendingVerif} perlu dicek</p>
        </div>
      </Link>

      {/* KONFIGURASI 2: SELEKSI (BIRU) */}
      <Link 
        href="/admin/kelola-seleksi" 
        className="flex items-center gap-4 p-4 rounded-3xl hover:bg-blue-100/70  transition-all group"
      >
        <div className="p-3 rounded-xl  text-[#1e3a5f] group-hover:bg-[#1e3a5f] group-hover:text-white transition-colors">
          <UserCheck size={23} strokeWidth={1.5}/>
        </div>
        <div>
          <p className="text-[13.5px] font-bold text-neutral-800">Lihat Seleksi</p>
          <p className="text-[13.5px] text-neutral-600 ">Tambah nilai & hasil</p>
        </div>
      </Link>

    </div>
  

  {/* ... Lanjut ke HASIL SELEKSI FINAL ... */}
</div>


{/* HASIL SELEKSI FINAL */}
              <div className="bg-white p-6 rounded-4xl shadow-lg/3">
                <h4 className="font-bold text-neutral-800 text-[15px] mb-4">Hasil Seleksi Final</h4>
                <div className="space-y-5">
                  <div className="flex items-center justify-between p-3 bg-emerald-100/60 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="text-[#257047]/93"></div>
                      <span className="text-[13.5px] font-bold text-[#257047]/93">Lolos</span>
                    </div>
                    <span className="text-[13.5px] font-black text-[#257047]/93">{stats.lolosFinal}</span>
                  </div>
                  <div className="flex items-center translate-y-[-2px] justify-between p-3 bg-red-100/60 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="text-[#dc1a0c]"></div>
                      <span className="text-[13.5px] font-bold text-[#dc1a0c]">Gagal</span>
                    </div>
                    <span className="text-[13.5px] font-black text-[#dc1a0c]">{stats.rejected + (stats.regulerTidakLolos + stats.prestasiTidakLolos)}</span>
                  </div>
                </div>
              </div>
            

              
            </div>

            {/* COLUMN KANAN: Chart Tren (Span 2) */}
<div className="lg:col-span-2 bg-white p-8 rounded-4xl shadow-lg/3 translate-y-3.5">
  <div className="flex justify-between items-center mb-10">
    <h3 className="font-bold text-neutral-800 text-[15px]">Tren Jalur Seleksi</h3>
    <div className="flex gap-4 text-[13.5px] text-neutral-800 font-bold">
      <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-800"></div> Reguler</div>
      <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-800"></div> Prestasi</div>
    </div>
  </div>
  <div className="h-[310px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorReguler" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1e3a5f" stopOpacity={0.3}/><stop offset="95%" stopColor="#1e3a5f" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="1 1" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#000000', fontSize: 11, fontWeight: 600 }} />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#2F2F2F', fontSize: 12 }} 
          domain={[0, dynamicLimit]} 
          tickCount={isDetailed ? dynamicLimit + 1 : undefined} 
          allowDecimals={false} 
          interval={isDetailed ? 0 : "preserveStartEnd"} 
        />
        
        {/* TOOLTIP ROUNDED */}
        <Tooltip 
          contentStyle={{ 
            borderRadius: '16px', // Membuat kotak jadi rounded
            border: 'none',       // Menghilangkan border default yang kaku
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', // Memberi shadow halus
            padding: '10px 14px' 
            
          }} 
          itemStyle={{ fontWeight: 'bold' }} // Menebalkan teks di dalam tooltip
        />
        
        {/* AREA DENGAN GARIS ROUNDED */}
        <Area 
          type="monotone" 
          dataKey="total" 
          stroke="#1e3a5f" 
          strokeWidth={0} // Tebal garis agar rounded-nya terlihat
          strokeLinecap="round" // Ujung garis bulat
          strokeLinejoin="round" // Sudut garis bulat
          fill="url(#colorReguler)  " 
          activeDot={{ r: 6, strokeWidth: 0 }} // Titik saat hover juga rounded
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
</div>

            {/* BARIS BAWAH: PENDAFTAR TERAKHIR (Span 2) VS TINDAKAN & JADWAL (Span 1) */}
            
            {/* PENDAFTAR TERAKHIR */}
<div className="lg:col-span-2 space-y-6 translate-y-3 mb-6">
  <div className="bg-white rounded-4xl shadow-lg/3 overflow-hidden flex flex-col h-full">
    <div className="p-6 flex justify-between items-center">
      <h3 className="font-bold text-neutral-800 text-[15px]">Pendaftar Terakhir</h3>
      <Link href="/admin/data-pendaftar" className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-800/93 hover:text-blue-800">
        <SquareArrowOutUpRight size={18}/>
      </Link>
    </div>
    <div className="px-6 pb-6 flex-1">
      <div className="overflow-x-hidden rounded-4xl border border-neutral-200">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-neutral-200/60">
              <th className="px-4 py-4 text-left text-neutral-800 text-[13.5px]">Nama Santri</th>
              <th className="px-4 py-4 translate-x-[-20px] text-left text-neutral-800 text-[13.5px]">No.Pendaftaran</th>
              <th className="px-4 py-4 translate-x-[-30px] text-center text-neutral-800 text-[13.5px]">Tanggal</th>
              <th className="px-4 py-4 translate-x-[40px] text-left text-neutral-800 text-[13.5px]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {/* PROSES FILTER UNIQUE: Menghilangkan Data Double berdasarkan user_id */}
            {Array.from(new Map(data.pendaftar.map((item: any) => [item.user_id, item])).values())
              .slice(0, 8)
              .map((s: any) => {
                const status = s.status_verifikasi_admin?.toLowerCase();
                
                // WARNA SESUAI PERMINTAAN FEBY
                let statusColor = "text-[#ffab00]"; // Proses/Menunggu
                let statusLabel = "Menunggu";
                
                if (status === 'lengkap') { 
                  statusColor = "text-[#059669]"; // Terverifikasi/Lolos (Hijau)
                  statusLabel = "Terverifikasi"; 
                } else if (status === 'ditolak') { 
                  statusColor = "text-[#e11d48]"; // Ditolak (Merah)
                  statusLabel = "Ditolak"; 
                }

                return (
                  // Pakai s.user_id sebagai key agar tidak error di console
                  <tr key={s.user_id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-4 text-[13px] font-medium text-neutral-600 ">{s.nama_lengkap}</td>
                    <td className="px-4 py-4 translate-x-[-20px] ">
                      <span className="text-[13px] font-medium text-neutral-600 ">PSB-{s.user_id}</span>
                    </td>
                    <td className="px-4 py-4 translate-x-[-20px] text-center text-[13px] font-medium text-neutral-600 ">
                      {formatDate(s.tgl_daftar)}
                    </td>
                    <td className="px-4 py-4 translate-x-[40px] text-left">
                      <span className={`text-[13px] font ${statusColor}`}>
                        {statusLabel}
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>

            {/* GRUP KANAN: PERLU TINDAKAN (ATAS) & JADWAL (BAWAH) */}
            <div className="lg:col-span-1 flex flex-col gap-6 translate-y-3 mb-6">
              {/* PERLU TINDAKAN */}
              <div className="bg-white rounded-4xl p-6 text-neutral-800 shadow-lg/3">
                <h4 className="font-bold text-[15px] mb-4">Perlu Tindakan</h4>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl ">
                    <p className="text-[13.5px] text-neutral-800 font-bold">Verifikasi Berkas</p>
                    <p className="text-[13.5px] font-medium mt-1 text-neutral-600 ">Ada <span className="font-bold text-gray-800/93">{stats.pendingVerif} santri</span> menunggu verifikasi.</p>
                  </div>
                  <Link href="/admin/data-pendaftar" className="block w-full py-3 font-bold bg-[#257047] hover:bg-emerald-900 text-white text-center rounded-xl text-[13.5px]  transition-all">Proses Berkas</Link>
                </div>
              </div>

              {/* JADWAL SELEKSI */}
              <div className="bg-white p-6 rounded-4xl shadow-lg/3 flex-1">
                <h4 className="font-bold text-neutral-800 text-[15px] mb-1">Informasi Seleksi</h4>
                <div className="text-[13.5px] text-neutral-600 translate-x-99 translate-y-[-25px]">
                  <p> April</p>
                </div>
                
                <div className="space-y-5">
                  {data.loading ? (
                    <p className="text-center text-xs text-slate-400">Loading...</p>
                  ) : data.infoSeleksi.slice(0, 3).map((item: any) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#1e3a5f]/10 rounded-xl flex flex-col items-center justify-center">
                        <span className="text-[14px] font-black text-[#1e3a5f]">{getDayOnly(item.jadwal)}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-bold text-neutral-800">{item.judul}</p>
                        <p className="text-[13.5px] text-neutral-600 ">{item.metode}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/admin/kelola-informasi" className="block mt-6 text-center text-[13.5px] font-bold  text-white bg-[#244063] hover:bg-[#162c46] py-3 rounded-2xl">Kelola Informasi</Link>
              </div>
            </div>

          </div>
          <Footer />
        </main>
      </div>
    </div>
    
  );
}

function StatBox({ label, val, icon, color, loading, subLabel }: any) {
  return (
    <div className="bg-white p-6 rounded-4xl shadow-lg/3 flex items-center gap-5 h-full">
      {/* Icon Box */}
      <div className={`${color} w-14 h-14 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-lg shadow-gray-100`}>
        {icon}
      </div>

      {/* Teks Content */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline gap-2">
          <p className="text-3xl  translate-y-[5px] font-black text-neutral-800">
            {loading ? "..." : val}
          </p>
          <p className="text-[15px] translate-y-[1.5px]  font-bold text-neutral-800 ">
            {label}
          </p>
        </div>
        
        {/* Info Dinamis (subLabel) */}
        {!loading && (
          <p className="text-[13.5px]font-medium text-neutral-600 mt-1  py-0.5 px-2 rounded-md inline-block w-fit">
            {subLabel}
          </p>
        )}
      </div>
    </div>
  );
}