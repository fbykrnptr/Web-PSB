"use client";

import Swal from 'sweetalert2';
import React, { useState, useEffect, Fragment } from "react";
import { CalendarDays, ChevronDown, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { Listbox, Transition } from "@headlessui/react";
import { title } from 'process';

interface BiographyProps {
  onNext: () => void;
}

const wilayahIndonesia: any = {
  "Aceh": ["Banda Aceh", "Sabang", "Lhokseumawe", "Aceh Besar", "Aceh Tengah"],
  "Sumatera Utara": ["Medan", "Binjai", "Pematangsiantar", "Deli Serdang", "Karo"],
  "Sumatera Barat": ["Padang", "Bukittinggi", "Payakumbuh", "Pariaman", "Solok", "Sawahlunto", "Padang Panjang", "Agam", "Pasaman", "Tanah Datar", "Sijunjung", "Pesisir Selatan", "Kep. Mentawai", "Dharmasraya", "Solok Selatan", "Pasaman Barat", "Lima Puluh Kota"],
  "Riau": ["Pekanbaru", "Dumai", "Siak", "Bengkalis", "Indragiri Hilir"],
  "Kepulauan Riau": ["Batam", "Tanjung Pinang", "Bintan", "Karimun", "Natuna"],
  "Jambi": ["Jambi", "Sungai Penuh", "Muaro Jambi", "Merangin"],
  "Bengkulu": ["Bengkulu", "Rejang Lebong", "Muko-Muko"],
  "Sumatera Selatan": ["Palembang", "Prabumulih", "Lubuklinggau", "Ogan Ilir"],
  "Kepulauan Bangka Belitung": ["Pangkal Pinang", "Bangka", "Belitung"],
  "Lampung": ["Bandar Lampung", "Metro", "Lampung Selatan", "Pringsewu"],
  "DKI Jakarta": ["Jakarta Pusat", "Jakarta Utara", "Jakarta Barat", "Jakarta Selatan", "Jakarta Timur", "Kep. Seribu"],
  "Jawa Barat": ["Bandung", "Bekasi", "Depok", "Bogor", "Cimahi", "Tasikmalaya", "Cirebon", "Sukabumi", "Garut", "Karawang"],
  "Jawa Tengah": ["Semarang", "Surakarta", "Magelang", "Salatiga", "Pekalongan", "Tegal", "Banyumas", "Cilacap"],
  "DI Yogyakarta": ["Yogyakarta", "Sleman", "Bantul", "Kulon Progo", "Gunungkidul"],
  "Jawa Timur": ["Surabaya", "Malang", "Sidoarjo", "Gresik", "Kediri", "Madiun", "Banyuwangi", "Jember"],
  "Banten": ["Serang", "Tangerang", "Cilegon", "Tangerang Selatan", "Lebak", "Pandeglang"],
  "Bali": ["Denpasar", "Badung", "Gianyar", "Tabanan", "Buleleng"],
  "Nusa Tenggara Barat": ["Mataram", "Bima", "Lombok Barat", "Lombok Timur"],
  "Nusa Tenggara Timur": ["Kupang", "Ende", "Maumere", "Sikka"],
  "Kalimantan Barat": ["Pontianak", "Singkawang", "Kubu Raya"],
  "Kalimantan Tengah": ["Palangkaraya", "Sampit", "Pangkalan Bun"],
  "Kalimantan Selatan": ["Banjarmasin", "Banjarbaru", "Martapura"],
  "Kalimantan Timur": ["Samarinda", "Balikpapan", "Bontang", "Kutai Kartanegara"],
  "Kalimantan Utara": ["Tanjung Selor", "Tarakan", "Nunukan"],
  "Sulawesi Utara": ["Manado", "Bitung", "Tomohon"],
  "Gorontalo": ["Gorontalo", "Boalemo", "Bone Bolango"],
  "Sulawesi Tengah": ["Palu", "Donggala", "Luwuk"],
  "Sulawesi Barat": ["Mamuju", "Majene", "Polewali Mandar"],
  "Sulawesi Selatan": ["Makassar", "Gowa", "Maros", "Bone", "Parepare"],
  "Sulawesi Tenggara": ["Kendari", "Bau-Bau", "Kolaka"],
  "Maluku": ["Ambon", "Tual", "Maluku Tengah"],
  "Maluku Utara": ["Ternate", "Tidore", "Halmahera"],
  "Papua": ["Jayapura", "Biak", "Serui"],
  "Papua Barat": ["Manokwari", "Fakfak"],
  "Papua Selatan": ["Merauke", "Mappi"],
  "Papua Tengah": ["Nabire", "Mimika"],
  "Papua Pegunungan": ["Wamena", "Jayawijaya"],
  "Papua Barat Daya": ["Sorong", "Raja Ampat"]
};

const daftarNegara = [
  "Indonesia", "Malaysia", "Singapura", "Brunei", "Thailand", 
  "Arab Saudi", "Mesir", "Turki", "Jepang", "Korea Selatan", 
  "Australia", "Amerika Serikat", "Inggris", "Jerman", "Prancis", 
  "Belanda", "Qatar", "Uni Emirat Arab", "Yaman", "Palestina"
];

const opsiGender = [
  { label: "Laki-laki", value: "L" },
  { label: "Perempuan", value: "P" }
];

export default function BiographyForm({ onNext }: BiographyProps) {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [kabupatenOptions, setKabupatenOptions] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    user_id: "",
    nama_lengkap: "",
    tempat_lahir: "",
    tanggal_lahir: "",
    jenis_kelamin: "",
    alamat: "",
    negara: "",
    propinsi: "",
    kabupaten_kota: "",
    kode_pos: "",
    no_telepon: "",
    email: "",
    nik: ""
  });

  useEffect(() => {
    const fetchSavedData = async () => {
      const currentId = (session?.user as any)?.id;
      if (!currentId) return;

      try {
        const res = await fetch(`/api/santri/cek-status?userId=${currentId}`);
        const data = await res.json();
        
        if (data && !data.message) {
          setFormData({
            user_id: currentId,
            nama_lengkap: data.nama_lengkap || "",
            tempat_lahir: data.tempat_lahir || "",
            tanggal_lahir: data.tanggal_lahir ? data.tanggal_lahir.split('T')[0] : "",
            jenis_kelamin: data.jenis_kelamin || "",
            alamat: data.alamat || "",
            negara: data.negara || "Indonesia",
            propinsi: data.propinsi || "",
            kabupaten_kota: data.kabupaten_kota || "",
            kode_pos: data.kode_pos || "",
            no_telepon: data.no_telepon || "",
            email: data.email || "",
            nik: data.nik || ""
          });
        } else {
          setFormData(prev => ({ ...prev, user_id: currentId }));
        }
      } catch (error) {
        console.error("Gagal sinkronisasi data");
      } finally {
        setInitialLoading(false);
      }
    };

    if (session) {
      fetchSavedData();
    }
  }, [session]);

  useEffect(() => {
    if (formData.propinsi) {
      setKabupatenOptions(wilayahIndonesia[formData.propinsi] || []);
    } else {
      setKabupatenOptions([]);
    }
  }, [formData.propinsi]);

 const handleSave = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  console.log("Data yang akan dikirim ke server:", formData);

  try {
    const response = await fetch("/api/santri/pendaftaran/biography", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        user_id: formData.user_id || (session?.user as any)?.id 
      }),
    });

    if (response.ok) {
      (Swal as any).fire({
        title: 'Data Tersimpan!',
        text: 'Perubahan data Anda telah berhasil diperbarui.', // Tambahkan teks biar informatif
        icon: 'success',
        iconColor: '#064e3b',
        confirmButtonColor: '#244063',
        confirmButtonText: 'Lanjut',

        didOpen: () => {
          const popup = (Swal as any).getPopup();
          const confirmButton = (Swal as any).getConfirmButton();
          const title = (Swal as any).getTitle();

          if (popup) popup.style.borderRadius = '1.5rem';
          if (title) {
            title.style.color = '#000000';
            title.style.fontWeight = 'bold';
          }
          if (confirmButton) {
            confirmButton.style.borderRadius = '99px';
            confirmButton.style.paddingLeft = '2rem';
            confirmButton.style.paddingRight = '2rem';
            confirmButton.style.fontWeight = 'bold';
          }
        }
      }).then((result: any) => {
        if (result.isConfirmed) {
          // --- SOLUSI AGAR DATA BERUBAH ---
          // Gunakan ini jika kamu ingin pindah tab sambil memastikan data segar
          onNext(); 
          
          // Tambahkan ini jika saat kamu balik ke tab 'Biodata' datanya masih lama:
          // window.location.reload(); 
        }
      });
    }
  } catch (error: any) {
  // Notifikasi error yang disamakan desainnya
  (Swal as any).fire({
    title: 'Gagal Menyimpan!',
    text: 'Terjadi kesalahan saat menghubungi server. Pastikan XAMPP Anda aktif.',
    icon: 'error',
    iconColor: '#e11d48', // Warna merah rose untuk tanda silang
    confirmButtonColor: '#e11d48',
    confirmButtonText: 'Coba Lagi',

    didOpen: () => {
      const popup = (Swal as any).getPopup();
      const confirmButton = (Swal as any).getConfirmButton();
      const title = (Swal as any).getTitle();

      if (popup) {
        popup.style.borderRadius = '1.5rem'; // Tetap Rounded 3xl
      }

      if (title) {
        title.style.color = '#000000'; // Judul tetap Hitam Pekat
        title.style.fontWeight = 'bold';
      }

      if (confirmButton) {
        confirmButton.style.borderRadius = '99px'; // Tombol tetap Pill
        confirmButton.style.paddingLeft = '2rem';
        confirmButton.style.paddingRight = '2rem';
        confirmButton.style.fontWeight = 'bold'; // Teks tombol tetap Bold
      }
    }
  });
} finally {
  setLoading(false);
}
 };
    

  const baseInputStyle = "w-full px-6 py-4 border border-neutral-300 rounded-2xl focus:outline-none hover:border-gray-900 transition-all placeholder:text-gray-400 text-gray-700 bg-white";
  
  const CustomSelect = ({ label, value, options, onChange, placeholder, disabled = false }: any) => (
    <div className="col-span-12 md:col-span-6 space-y-2">
      <label className="text-neutral-800  font-bold text-[13px] ml-1">{label}</label>
      <Listbox value={value} onChange={onChange} disabled={disabled}>
        <div className="relative">
          <Listbox.Button className={`${baseInputStyle} flex justify-between items-center text-left disabled:bg-gray-50 disabled:cursor-not-allowed`}>
            <span className={value ? "text-gray-700" : "text-gray-400"}>
              {value || placeholder}
            </span>
            <ChevronDown size={18} className="text-neutral-800 " />
          </Listbox.Button>
          <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
            <Listbox.Options className="absolute z-[100] mt-2 max-h-60 w-full overflow-auto rounded-2xl bg-white py-2 shadow-lg border border-gray-100 focus:outline-none">
              {options.map((opt: any, idx: number) => {
                const isString = typeof opt === 'string';
                return (
                  <Listbox.Option
                    key={idx}
                    value={isString ? opt : opt.value}
                    className={({ active }) => `relative cursor-pointer select-none py-3 px-6 ${active ? 'bg-blue-50 text-blue-900' : 'text-gray-900'}`}
                  >
                    {isString ? opt : opt.label}
                  </Listbox.Option>
                );
              })}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );

  if (initialLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-20">
        <Loader2 className="animate-spin text-blue-600 mb-2" size={32} />
        <p className="text-gray-500 font-md">Menyinkronkan data</p>
      </div>
    );
  }



  return (
    <div className="animate-in fade-in duration-500">
      <form onSubmit={handleSave}>
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          
          <div className="col-span-12 space-y-2">
            <label className="text-neutral-800 font-bold text-md ml-1">Nama Lengkap</label>
            <input 
              required
              type="text" 
              placeholder="Nama Lengkap" 
              className={baseInputStyle}
              value={formData.nama_lengkap}
              onChange={(e) => setFormData({...formData, nama_lengkap: e.target.value})}
            />
          </div>

          <div className="col-span-12 md:col-span-4 space-y-2">
            <label className="text-neutral-800  font-bold text-md ml-1">Tempat Lahir</label>
            <input 
              type="text" 
              placeholder="Tempat Lahir" 
              className={baseInputStyle}
              value={formData.tempat_lahir}
              onChange={(e) => setFormData({...formData, tempat_lahir: e.target.value})}
            />
          </div>

          <div className="col-span-12 md:col-span-4 space-y-2">
            <label className="text-neutral-800  font-bold text-md ml-1">Tanggal Lahir</label>
            <div className="relative">
              <input 
                type="date" 
                className={`${baseInputStyle} block w-full`}
                value={formData.tanggal_lahir}
                onChange={(e) => setFormData({...formData, tanggal_lahir: e.target.value})}
              />
              <CalendarDays size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-800  pointer-events-none" />
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 space-y-2">
            <label className="text-neutral-800  font-bold text-mdml-1">Jenis Kelamin</label>
            <Listbox value={formData.jenis_kelamin} onChange={(val) => setFormData({...formData, jenis_kelamin: val})}>
              <div className="relative">
                <Listbox.Button className={`${baseInputStyle} flex justify-between items-center text-left`}>
                  <span className={formData.jenis_kelamin ? "text-gray-700" : "text-gray-400"}>
                    {opsiGender.find(g => g.value === formData.jenis_kelamin)?.label || "Jenis Kelamin"}
                  </span>
                  <ChevronDown size={18} className="text-neutral-800 " />
                </Listbox.Button>
                <Transition as={Fragment} leave="transition duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
                  <Listbox.Options className="absolute z-[100] mt-2 w-full overflow-auto rounded-2xl bg-white py-2 shadow-lg border border-gray-100 focus:outline-none">
                    {opsiGender.map((opt) => (
                      <Listbox.Option key={opt.value} value={opt.value} className={({ active }) => `cursor-pointer select-none py-3 px-6 ${active ? 'bg-blue-50 text-blue-900' : 'text-gray-900'}`}>
                        {opt.label}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </Transition>
              </div>
            </Listbox>
          </div>

          <div className="col-span-12 space-y-2">
            <label className="text-neutral-800  font-bold text-md ml-1">Alamat</label>
            <input 
              type="text" 
              placeholder="Nama jalan, RT/RW, No. Rumah" 
              className={baseInputStyle} 
              value={formData.alamat}
              onChange={(e) => setFormData({...formData, alamat: e.target.value})}
            />
          </div>

          <CustomSelect 
            label="Negara"
            value={formData.negara}
            options={daftarNegara}
            placeholder="Pilih Negara"
            onChange={(val: string) => setFormData({...formData, negara: val, propinsi: "", kabupaten_kota: ""})}
          />

          <CustomSelect 
            label="Provinsi"
            value={formData.propinsi}
            options={Object.keys(wilayahIndonesia).sort()}
            placeholder="Pilih Provinsi"
            disabled={formData.negara !== "Indonesia"}
            onChange={(val: string) => setFormData({...formData, propinsi: val, kabupaten_kota: ""})}
          />

          <CustomSelect 
            label="Kabupaten/Kota"
            value={formData.kabupaten_kota}
            options={kabupatenOptions.sort()}
            placeholder="Pilih Kabupaten/Kota"
            disabled={!formData.propinsi || formData.negara !== "Indonesia"}
            onChange={(val: string) => setFormData({...formData, kabupaten_kota: val})}
          />

          <div className="col-span-12 md:col-span-6 space-y-2">
            <label className="text-neutral-800  font-bold text-md ml-1">Kode Pos</label>
            <input 
              type="text" 
              maxLength={5} 
              placeholder="Kode Pos" 
              className={baseInputStyle} 
              value={formData.kode_pos}
              onChange={(e) => setFormData({...formData, kode_pos: e.target.value})}
            />
          </div>

          <div className="col-span-12 md:col-span-4 space-y-2">
            <label className="text-neutral-800  font-bold text-md ml-1">Nomor HP</label>
            <input 
              type="tel" 
              placeholder="Nomor HP" 
              className={baseInputStyle} 
              value={formData.no_telepon}
              onChange={(e) => setFormData({...formData, no_telepon: e.target.value})}
            />
          </div>

          <div className="col-span-12 md:col-span-4 space-y-2">
            <label className="text-neutral-800  font-bold text-md ml-1">Email</label>
            <input 
              type="email" 
              placeholder="Email" 
              className={baseInputStyle} 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="col-span-12 md:col-span-4 space-y-2">
            <label className="text-neutral-800  font-bold text-md ml-1">NIK</label>
            <input 
              type="text" 
              maxLength={16} 
              placeholder="NIK" 
              className={baseInputStyle} 
              value={formData.nik}
              onChange={(e) => setFormData({...formData, nik: e.target.value})}
            />
          </div>
        </div>

        <div className="flex justify-end mt-11 mb-3">
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3 bg-[#244063] hover:bg-[#162c46] text-white font-bold rounded-3xl transition-all shadow-md active:scale-[0.98] flex items-center gap-2"
          >
            {loading && <Loader2 className="animate-spin" size={18} />}
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}