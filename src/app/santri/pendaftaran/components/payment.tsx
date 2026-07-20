"use client";


import Swal from 'sweetalert2';
import React, { useState, useEffect } from "react";
import { AlertCircle, Eye, CheckCircle, Loader2 } from "lucide-react";

interface PaymentFormProps {
  onFinish: () => void;

  userId: string;
}

export default function PaymentForm({ onFinish, userId }: PaymentFormProps) {
  const [evidence, setEvidence] = useState<File | null>(null);
  const [dbEvidence, setDbEvidence] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [bankData, setBankData] = useState({
    nama_bank: "Memuat...",
    nomor_rekening: "...",
    atas_nama: "...",
    nominal_pendaftaran: "..."
  });

  useEffect(() => {
    const fetchPaymentData = async () => {
      try {
  
        const resStatus = await fetch(`/api/santri/cek-status`);
        const dataStatus = await resStatus.json();

        if (dataStatus && !dataStatus.message) {
          setDbEvidence(dataStatus.bukti_pembayaran || null);
        }
        
        const resConfig = await fetch('/api/admin/konfigurasi-pembayaran');
        const dataConfig = await resConfig.json();
        
        if (dataConfig && !dataConfig.message) {
          setBankData({
            nama_bank: dataConfig.nama_bank,
            nomor_rekening: dataConfig.nomor_rekening,
            atas_nama: dataConfig.atas_nama,
            nominal_pendaftaran: dataConfig.nominal_pendaftaran
          });
        }
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      }
    };

    fetchPaymentData();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setEvidence(e.target.files[0]);
    }
  };

  const handleViewFile = () => {
    if (evidence) {
      const fileUrl = URL.createObjectURL(evidence);
      window.open(fileUrl, "_blank");
    } else if (dbEvidence) {
      window.open(`/uploads/payments/${dbEvidence}`, "_blank");
    }
  };

  const kirimBukti = async () => {
    if (!evidence && !dbEvidence) return alert("Pilih berkas dulu!");
    
    setLoading(true);
    const formData = new FormData();
    
    if (evidence) {
      formData.append("bukti_pembayaran", evidence);
    }

    try {
      const res = await fetch("/api/santri/pendaftaran/payment", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        // Notifikasi pendaftaran selesai total
        (Swal as any).fire({
          title: 'Pendaftaran Selesai!',
          text: 'Data Anda telah berhasil dikirim. Silakan cek status pendaftaran secara berkala.',
          icon: 'success',
          iconColor: '#064e3b', // Warna Emerald-900
          confirmButtonColor: '#244063',
          confirmButtonText: 'Lihat Status Pendaftaran',
          
          didOpen: () => {
            const popup = (Swal as any).getPopup();
            const title = (Swal as any).getTitle();
            const confirmButton = (Swal as any).getConfirmButton();
            
            if (popup) {
              popup.style.borderRadius = '1.5rem'; // Rounded 3xl
            }
            if (title) {
              title.style.color = '#000000'; // Hitam Pekat
              title.style.fontWeight = 'bold';
            }
            if (confirmButton) {
              confirmButton.style.borderRadius = '99px'; // Tombol Lonjong
              confirmButton.style.fontWeight = 'bold'; // Teks Bold
              confirmButton.style.paddingLeft = '2rem';
              confirmButton.style.paddingRight = '2rem';
            }
          }
        }).then((result: any) => {
          if (result.isConfirmed) {
            window.location.href = "/santri/check-status";
          }
        });
      }
    } catch (error) {
      // Notifikasi error disamakan juga desainnya
      (Swal as any).fire({
        title: 'Terjadi Kesalahan',
        text: 'Gagal menghubungi server. Periksa koneksi internet atau database Anda.',
        icon: 'error',
        iconColor: '#e11d48',
        confirmButtonColor: '#e11d48',
        confirmButtonText: 'Coba Lagi',
        
        didOpen: () => {
          const popup = (Swal as any).getPopup();
          const title = (Swal as any).getTitle();
          const confirmButton = (Swal as any).getConfirmButton();
          
          if (popup) popup.style.borderRadius = '1.5rem';
          if (title) {
            title.style.color = '#000000';
            title.style.fontWeight = 'bold';
          }
          if (confirmButton) {
            confirmButton.style.borderRadius = '99px';
            confirmButton.style.fontWeight = 'bold';
          }
        }
      });
    } finally {
      setLoading(false);
    }
  };


  
  return (
    <div className="w-full animate-in fade-in duration-300">
      <div className="space-y-6">
        
        <div className="space-y-0.5">
          <h4 className="text-[14px] font-bold text-neutral-800">Informasi Pembayaran</h4>
          <p className="text-md text-neutral-600">
            Silakan melakukan transfer biaya pendaftaran sesuai ketentuan berikut:
          </p>
        </div>

        <div className="py-6 border-y border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-1">
              <label className="text-[14px] text-neutral-800 font-bold">Bank Tujuan</label>
              <p className="text-md text-neutral-600 font-medium">{bankData.nama_bank}</p>
            </div>
            <div className="space-y-1">
              <label className="text-[14px] text-neutral-800 font-bold">Nomor Rekening</label>
              <p className="text-text-md font-medium text-neutral-600 tracking-tight">{bankData.nomor_rekening}</p>
            </div>
            <div className="space-y-1">
              <label className="text-[14px] text-neutral-800 font-bold">Atas Nama</label>
              <p className="text-md text-neutral-600 font-medium">{bankData.atas_nama}</p>
            </div>
            <div className="space-y-1">
              <label className="text-[14px] text-neutral-800 font-bold">Nominal</label>
              <p className="text-md text-neutral-600 font-medium">Rp{bankData.nominal_pendaftaran}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-2">
          <div className="md:col-span-7 space-y-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="text-[14px] font-bold text-neutral-800">Unggah Bukti Pembayaran</h4>
                {dbEvidence && !evidence && (
                  <span className="flex items-center gap-1 text-md bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                   
                  </span>
                )}
              </div>
              <p className="text-md text-neutral-600">Format: PDF, JPG, atau PNG (Maks. 2MB)</p>
            </div>

            <div className="relative group">
              <input
                type="file"
                id="pembayaran-file"
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png"
              />
              
              <div className={`flex items-stretch w-125 border rounded-2xl overflow-hidden min-h-[48px] transition-all ${
                (evidence || dbEvidence) ? "border-neutral-300 bg-neutral-50/10" : "border-neutral-300 bg-white"
              }`}>
                <label
                  htmlFor="pembayaran-file"
                  className="flex items-center justify-center px-6 border-r border-neutral-300 bg-white cursor-pointer text-neutral-600 hover:bg-neutral-200/90 text-md shrink-0"
                >
                  <span className="text-md">{dbEvidence ? "Ganti Berkas" : "Pilih Berkas"}</span>
                </label>

                <div className="flex-1 flex items-center px-4 min-w-0">
                  <span className={`text-md truncate ${(evidence || dbEvidence) ? "text-neutral-800 text-md" : "text-neutral-600"}`}>
                    {evidence ? evidence.name : (dbEvidence ? dbEvidence : "Belum ada berkas dipilih")}
                  </span>
                </div>

                {(evidence || dbEvidence) && (
                  <button
                    type="button"
                    onClick={handleViewFile}
                    className="flex items-center justify-center px-5 bg-[#244063] hover:bg-[#162c46] text-white transition-all font-bold text-md border-l border-white/20 shrink-0 gap-2"
                  >
                   Lihat
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-5 w-[700px] translate-x-[-270px]  bg-neutral-200 rounded-2xl p-1.5 ">
            <div className="flex gap-3 ml-1">
              <AlertCircle size={20} className="text-[#1e3a5f] shrink-0 mt-0.5" />
              <p className="text-[12.3px] text-neutral-800 ">
                Harap segera menyelesaikan proses transfer pembayaran dan mengunggah bukti transfer dalam waktu maksimal  <span className="font-bold text-neutral-800">3x24 jam</span>.sejak pendaftaran dilakukan agar proses verifikasi dapat segera diproses.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-8 mb-3 mt-33">
          <button
            type="button"
            onClick={kirimBukti}
            disabled={loading}
            className={`px-5 py-3 rounded-full font-bold text-mdtransition-all shadow-md active:scale-[0.97] flex items-center gap-2 ${
              (evidence || dbEvidence) && !loading
              ? "bg-[#244063] hover:bg-[#162c46] text-white " 
              : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
            }`}
          >
            {loading ? <><Loader2 className="animate-spin" size={16} /> Selesai</> : "Selesai"}
          </button>
        </div>
      </div>
    </div>
  );
}