"use client";

import React, { useState, useEffect } from "react";
import SidebarAdmin from "@/app/components/admin/layout/sidebar";
import HeaderAdmin from "@/app/components/admin/layout/header";
import Footer from "@/app/components/santri/layout/footer";
import { Save, Globe, BookOpen, Mic, Calendar, Link as LinkIcon, Landmark, DollarSign, User } from "lucide-react";
import Swal from "sweetalert2";


export default function KelolaSeleksi() {
  const [paymentConfig, setPaymentConfig] = useState({
    nama_bank: "",
    nomor_rekening: "",
    atas_nama: "",
    nominal_pendaftaran: ""
  });

  const [seleksiData, setSeleksiData] = useState([
    { id: 1, judul: "Tes Diniyah", deskripsi: "", jadwal: "", metode: "", tautan: "" },
    { id: 2, judul: "Baca Al-Qur'an", deskripsi: "", jadwal: "", metode: "", tautan: "" },
    { id: 3, judul: "Wawancara", deskripsi: "", jadwal: "", metode: "", tautan: "" }
  ]);


  useEffect(() => {
    const loadData = async () => {
      try {
        const resSeleksi = await fetch('/api/admin/kelola-informasi');
        if (resSeleksi.ok) {
          const data = await resSeleksi.json();
          if (data && data.length > 0) setSeleksiData(data);
        }

        const resPayment = await fetch('/api/admin/konfigurasi-pembayaran');
      if (resPayment.ok) {
        const dataPay = await resPayment.json();
        if (dataPay) {

          setPaymentConfig({
            nama_bank: dataPay.nama_bank || "",
            nomor_rekening: dataPay.nomor_rekening || "",
            atas_nama: dataPay.atas_nama || "",
            nominal_pendaftaran: dataPay.nominal_pendaftaran || "" 
          });
        }
      }
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };
  loadData();
}, []);


  const handleChangeSeleksi = (index: number, field: string, value: string) => {
    const newData = [...seleksiData];
    newData[index] = { ...newData[index], [field]: value };
    setSeleksiData(newData);
  };

  // Helper untuk style Swal agar tidak menulis berulang
  const swalStyle = {
    didOpen: () => {
      const popup = (Swal as any).getPopup();
      const title = (Swal as any).getTitle();
      const confirmButton = (Swal as any).getConfirmButton();
      if (popup) popup.style.borderRadius = '1.5rem';
      if (title) { title.style.color = '#000000'; title.style.fontWeight = 'bold'; }
      if (confirmButton) { confirmButton.style.borderRadius = '99px'; confirmButton.style.fontWeight = 'bold'; }
    }
  };

  const handleUpdateSeleksi = async (index: number) => {
    const itemToUpdate = seleksiData[index];
    try {
      const res = await fetch('/api/admin/kelola-informasi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemToUpdate)
      });
      if (res.ok) {
        (Swal as any).fire({
          title: 'Berhasil!',
          text: `Informasi ${itemToUpdate.judul} telah diperbarui.`,
          icon: 'success',
          iconColor: '#257047',
          confirmButtonColor: '#257047',
          ...swalStyle
        });
      }
    } catch (error) {
      (Swal as any).fire({
        title: 'Gagal!',
        text: 'Gagal menyambungkan ke server.',
        icon: 'error',
        confirmButtonColor: '#e11d48',
        ...swalStyle
      });
    }
  };

  const handleUpdatePayment = async () => {
    try {
      const res = await fetch('/api/admin/konfigurasi-pembayaran', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentConfig)
      });
      if (res.ok) {
        (Swal as any).fire({
          title: 'Berhasil!',
          text: 'Informasi pembayaran telah berhasil diperbarui.',
          icon: 'success',
          iconColor: '#257047',
          confirmButtonColor: '#257047',
          ...swalStyle
        });
      }
    } catch (error) {
      (Swal as any).fire({
        title: 'Error!',
        text: 'Gagal memperbarui informasi pembayaran.',
        icon: 'error',
        confirmButtonColor: '#e11d48',
        ...swalStyle
      });
    }
  };
  
  return (
    <div className="flex h-screen bg-neutral-100 overflow-hidden">
      <SidebarAdmin />
      <div className="flex-1 ml-[260px] overflow-y-auto">
        <main className="p-7 space-y-3">
          <HeaderAdmin title="Informasi" />

          {/* Informasi Pembayaran*/}
          <div className="bg-white p-8 rounded-[32px]  shadow-lg/3 space-y-3 mb-6">
            <div className="flex items-center gap-3  pb-4 ">
             
              <h3 className="font-bold text-neutral-800 text-[15px] ">Informasi Pembayaran</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 translate-y-[-9px]">
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-neutral-800 ml-1">Nama Bank</label>
                <div className="relative">
                  
                  <input 
                    type="text "
                    className="w-full p-4 pl-4 border border-neutral-300 rounded-2xl text-[12px]  outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500"
                    value={paymentConfig.nama_bank}
                    placeholder="Nama Bank"
                    onChange={(e) => setPaymentConfig({...paymentConfig, nama_bank: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-neutral-800 ml-1">Nomor Rekening</label>
                <input 
                  type="text"
                  className="w-full p-4 border border-neutral-300   rounded-2xl text-[12px]  outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500"
                  value={paymentConfig.nomor_rekening}
                  placeholder="Nomor Rekening"
                  onChange={(e) => setPaymentConfig({...paymentConfig, nomor_rekening: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-neutral-800 ml-1">Atas Nama</label>
                <div className="relative">
                  
                  <input 
                    type="text"
                    className="w-full p-4 pl-4 border border-neutral-300   rounded-2xl text-[12px]  outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500"
                    value={paymentConfig.atas_nama}
                    placeholder="Atas Nama"
                    onChange={(e) => setPaymentConfig({...paymentConfig, atas_nama: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-neutral-800 ml-1">Nominal</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-800 text-[12px]">Rp</span>
                  <input 
                    type="text"
                    className="w-full p-4 pl-9 border border-neutral-300   rounded-2xl text-[12px] outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500"
                    value={paymentConfig.nominal_pendaftaran}
                    placeholder="Nominal"
                    onChange={(e) => setPaymentConfig({...paymentConfig, nominal_pendaftaran: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button 
                onClick={handleUpdatePayment}
                className="flex items-center gap-2 px-6 py-3 text-white rounded-3xl font-bold text-[13px] bg-[#244063] hover:bg-[#162c46] transition-all shadow-lg shadow-green-100 active:scale-95"
              >
                 Simpan
              </button>
            </div>
          </div>

          {/* Informasi Seleksi */}
          <div className="grid grid-cols-1 gap-6 mb-6">
            {seleksiData.map((item, index) => (
              <div key={item.id} className="bg-white p-8 rounded-[32px]  shadow-lg/3 space-y-3 mb-1">
                <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
                  
                  <h3 className="font-bold text-neutral-800 text-[15px]">{item.judul}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6  translate-y-[-9px]">
                  <div className="space-y-2">
                    <label className="text-[13px] font-bold text-neutral-800 ml-1 ">Deskripsi Materi</label>
                    <textarea 
                      className="w-full p-4 border border-neutral-300    rounded-2xl text-[12px] min-h-[120px] outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500"
                      value={item.deskripsi}
                      onChange={(e) => handleChangeSeleksi(index, 'deskripsi', e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[13px] font-bold text-neutral-800 ml-1">Jadwal Pelaksanaan</label>
                      <input 
                        type="text" 
                        className="w-full p-4 pl-4 border border-neutral-300   rounded-2xl text-[12px] outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500" 
                        value={item.jadwal} 
                        onChange={(e) => handleChangeSeleksi(index, 'jadwal', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[13px] font-bold text-neutral-800 ml-1">Metode Tes</label>
                      <input 
                        type="text" 
                        className="w-full p-4 pl-4 border border-neutral-300   rounded-2xl text-[12px] outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500" 
                        value={item.metode} 
                        onChange={(e) => handleChangeSeleksi(index, 'metode', e.target.value)}
                      />
                    </div>
                    <div className="col-span-full space-y-2">
                      <label className="text-[13px] font-bold text-neutral-800 ml-1">Informasi Tautan (Link)</label>
                      <div className="relative">
                      
                        <input 
                          type="text" 
                          className="w-full p-4 pl-4 border border-neutral-300   rounded-2xl text-[12px] outline-none  focus:outline-none  transition-all text-neutral-800 hover:border-gray-500" 
                          value={item.tautan} 
                          onChange={(e) => handleChangeSeleksi(index, 'tautan', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button 
                    onClick={() => handleUpdateSeleksi(index)}
                    className="flex items-center gap-2 px-6 py-3 text-white rounded-3xl font-bold text-[13px] bg-[#244063] hover:bg-[#162c46] transition-all shadow-lg shadow-blue-100 active:scale-95"
                  >
                    Simpan 
                  </button>
                </div>
              </div>
            ))}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}