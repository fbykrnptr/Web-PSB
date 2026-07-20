"use client";

import Swal from 'sweetalert2';
import React, { useState, useEffect, Fragment } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { Listbox, Transition } from "@headlessui/react";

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

const opsiStatusAyah = ["Hidup", "Almarhum"];
const opsiStatusIbu = ["Hidup", "Almarhumah"];
const opsiHubunganWali = ["Kakek/Nenek", "Paman/Bibi", "Saudara Kandung/Kakak", "Lainnya"];
const opsiPenanggungJawab = ["Ayah", "Ibu", "Wali"];

interface ParentFormProps {
  onNext: () => void;
}

export default function ParentForm({ onNext }: ParentFormProps) {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [formData, setFormData] = useState({
    nama_lengkap_ayah: "", pekerjaan_ayah: "", jabatan_profesi_ayah: "", perusahaan_lembaga_ayah: "", pendidikan_terakhir_ayah: "", status_ayah: "", nik_ayah: "", npwp_ayah: "",
    nama_lengkap_ibu: "", pekerjaan_ibu: "", jabatan_profesi_ibu: "", perusahaan_lembaga_ibu: "", pendidikan_terakhir_ibu: "", status_ibu: "", nik_ibu: "", npwp_ibu: "",
    nama_lengkap_wali: "", pekerjaan_wali: "", jabatan_profesi_wali: "", perusahaan_lembaga_wali: "", pendidikan_terakhir_wali: "", hubungan_wali: "", nik_wali: "", npwp_wali: "",
    alamat: "", negara: "", propinsi: "", kabupaten_kota : "", kode_pos: "", jumlah_tanggungan: "", no_telepon: "", no_hp: "", penanggung_jawab: ""
  });

  const [kabupatenOptions, setKabupatenOptions] = useState<string[]>([]);

  useEffect(() => {
    const fetchParentsData = async () => {
      try {
        const res = await fetch(`/api/santri/cek-status`);
        const data = await res.json();
        
        if (data && !data.message) {
          setFormData(prev => ({
            ...prev,
            nama_lengkap_ayah: data.nama_lengkap_ayah || "",
            pekerjaan_ayah: data.pekerjaan_ayah || "",
            jabatan_profesi_ayah: data.jabatan_profesi_ayah || "",
            perusahaan_lembaga_ayah: data.perusahaan_lembaga_ayah || "",
            pendidikan_terakhir_ayah: data.pendidikan_terakhir_ayah || "",
            status_ayah: data.status_ayah || "",
            nik_ayah: data.nik_ayah || "",
            npwp_ayah: data.npwp_ayah || "",
            nama_lengkap_ibu: data.nama_lengkap_ibu || "",
            pekerjaan_ibu: data.pekerjaan_ibu || "",
            jabatan_profesi_ibu: data.jabatan_profesi_ibu || "",
            perusahaan_lembaga_ibu: data.perusahaan_lembaga_ibu || "",
            pendidikan_terakhir_ibu: data.pendidikan_terakhir_ibu || "",
            status_ibu: data.status_ibu || "",
            nik_ibu: data.nik_ibu || "",
            npwp_ibu: data.npwp_ibu || "",
            nama_lengkap_wali: data.nama_lengkap_wali || "",
            pekerjaan_wali: data.pekerjaan_wali || "",
            jabatan_profesi_wali: data.jabatan_profesi_wali || "",
            perusahaan_lembaga_wali: data.perusahaan_lembaga_wali || "",
            pendidikan_terakhir_wali: data.pendidikan_terakhir_wali || "",
            hubungan_wali: data.hubungan_wali || "",
            nik_wali: data.nik_wali || "",
            npwp_wali: data.npwp_wali || "",
            alamat: data.ortu_alamat || "", 
            negara: data.ortu_negara || "Indonesia",
            propinsi: data.ortu_propinsi || "",
            kabupaten_kota: data.ortu_kabupaten_kota || "",
            kode_pos: data.ortu_kodepos || "",
            no_telepon: data.ortu_telp_rumah || "",
            no_hp: data.ortu_hp || "",
            jumlah_tanggungan: data.jumlah_tanggungan || "",
            penanggung_jawab: data.penanggung_jawab || ""
          }));
        }
      } catch (error) {
        console.error("Gagal ambil data ortu");
      } finally {
        setInitialLoading(false);
      }
    };
    fetchParentsData();
  }, []);

  useEffect(() => {
    if (formData.propinsi) {
      setKabupatenOptions(wilayahIndonesia[formData.propinsi] || []);
    } else {
      setKabupatenOptions([]);
    }
  }, [formData.propinsi]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/api/santri/pendaftaran/parents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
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


       
  const baseInputStyle = "w-full px-6 py-4 border border-neutral-300 rounded-2xl focus:outline-none hover:border-neutral-900 transition-all placeholder:text-gray-400 text-gray-700 bg-white";

  const SectionTitle = ({ title }: { title: string }) => (
    <div className="col-span-12 mt-8 mb-0 first:mt-0">
      <h3 className="text-[14px] font-bold text-neutral-800 pl-1">{title}</h3>
    </div>
  );

  const CustomSelect = ({ label, value, options, onChange, placeholder, disabled = false, gridClass = "col-span-12 md:col-span-6" }: any) => (
    <div className={`${gridClass} space-y-2`}>
      <label className="text-neutral-800 font-bold text-md ml-1">{label}</label>
      <Listbox value={value} onChange={onChange} disabled={disabled}>
        <div className="relative">
          <Listbox.Button className={`${baseInputStyle} flex justify-between items-center text-left disabled:bg-gray-50 disabled:cursor-not-allowed`}>
            <span className={value ? "text-gray-700" : "text-gray-400"}>
              {value || placeholder}
            </span>
            <ChevronDown size={18} className="text-neutral-800" />
          </Listbox.Button>
          <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
            <Listbox.Options className="absolute z-[110] mt-2 max-h-60 w-full overflow-auto rounded-2xl bg-white py-2 shadow-2xl border border-gray-100 focus:outline-none">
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
        <p className="text-gray-500 font-medium">Memuat data orang tua</p>
      </div>
    );
  }


  
  return (
    <div className="animate-in fade-in duration-500">
      <form onSubmit={handleSubmit} className="grid grid-cols-12 gap-x-6 gap-y-6" autoComplete="off">
        
        {/* DATA AYAH */}
        <SectionTitle title="Data Ayah" />
        <div className="col-span-12 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Nama Lengkap Ayah</label>
          <input type="text" name="nama_lengkap_ayah" value={formData.nama_lengkap_ayah} onChange={handleChange} placeholder="Nama Lengkap Ayah" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Pekerjaan Ayah</label>
          <input type="text" name="pekerjaan_ayah" value={formData.pekerjaan_ayah} onChange={handleChange} placeholder="Pekerjaan Ayah" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Jabatan/Profesi Ayah</label>
          <input type="text" name="jabatan_profesi_ayah" value={formData.jabatan_profesi_ayah} onChange={handleChange} placeholder="Jabatan/Profesi Ayah" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Perusahaan/Lembaga Ayah</label>
          <input type="text" name="perusahaan_lembaga_ayah" value={formData.perusahaan_lembaga_ayah} onChange={handleChange} placeholder="Perusahaan/Lembaga Ayah" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Pendidikan Terakhir Ayah</label>
          <input type="text" name="pendidikan_terakhir_ayah" value={formData.pendidikan_terakhir_ayah} onChange={handleChange} placeholder="Pendidikan Terakhir Ayah" className={baseInputStyle} />
        </div>

        <CustomSelect 
          label="Status Ayah"
          gridClass="col-span-12 md:col-span-4"
          value={formData.status_ayah}
          options={opsiStatusAyah}
          placeholder="Status Ayah"
          onChange={(val: string) => setFormData({...formData, status_ayah: val})}
        />

        <div className="col-span-12 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">NIK Ayah</label>
          <input type="text" name="nik_ayah" value={formData.nik_ayah} onChange={handleChange} maxLength={16} placeholder="NIK Ayah" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">NPWP Ayah</label>
          <input type="text" name="npwp_ayah" value={formData.npwp_ayah} onChange={handleChange} placeholder="NPWP Ayah" className={baseInputStyle} />
        </div>

        {/* DATA IBU */}
        <SectionTitle title="Data Ibu" />
        <div className="col-span-12 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Nama Lengkap Ibu</label>
          <input type="text" name="nama_lengkap_ibu" value={formData.nama_lengkap_ibu} onChange={handleChange} placeholder="Nama Lengkap Ibu" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Pekerjaan Ibu</label>
          <input type="text" name="pekerjaan_ibu" value={formData.pekerjaan_ibu} onChange={handleChange} placeholder="Pekerjaan Ibu" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Jabatan/Profesi Ibu</label>
          <input type="text" name="jabatan_profesi_ibu" value={formData.jabatan_profesi_ibu} onChange={handleChange} placeholder="Jabatan/Profesi Ibu" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Perusahaan/Lembaga Ibu</label>
          <input type="text" name="perusahaan_lembaga_ibu" value={formData.perusahaan_lembaga_ibu} onChange={handleChange} placeholder="Perusahaan/Lembaga Ibu" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Pendidikan Terakhir Ibu</label>
          <input type="text" name="pendidikan_terakhir_ibu" value={formData.pendidikan_terakhir_ibu} onChange={handleChange} placeholder="Pendidikan Terakhir Ibu" className={baseInputStyle} />
        </div>

        <CustomSelect 
          label="Status Ibu"
          gridClass="col-span-12 md:col-span-4"
          value={formData.status_ibu}
          options={opsiStatusIbu}
          placeholder="Status Ibu"
          onChange={(val: string) => setFormData({...formData, status_ibu: val})}
        />

        <div className="col-span-12 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">NIK Ibu</label>
          <input type="text" name="nik_ibu" value={formData.nik_ibu} onChange={handleChange} maxLength={16} placeholder="NIK Ibu" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">NPWP Ibu</label>
          <input type="text" name="npwp_ibu" value={formData.npwp_ibu} onChange={handleChange} placeholder="NPWP Ibu" className={baseInputStyle} />
        </div>

        {/* DATA WALI */}
        <SectionTitle title="Data Wali (Kosongkan jika tidak ada)" />
        <div className="col-span-12 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Nama Lengkap Wali</label>
          <input type="text" name="nama_lengkap_wali" value={formData.nama_lengkap_wali} onChange={handleChange} placeholder="Nama Lengkap Wali" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Pekerjaan Wali</label>
          <input type="text" name="pekerjaan_wali" value={formData.pekerjaan_wali} onChange={handleChange} placeholder="Pekerjaan Wali" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Jabatan/Profesi Wali</label>
          <input type="text" name="jabatan_profesi_wali" value={formData.jabatan_profesi_wali} onChange={handleChange} placeholder="Jabatan/Profesi Wali" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Perusahaan/Lembaga Wali</label>
          <input type="text" name="perusahaan_lembaga_wali" value={formData.perusahaan_lembaga_wali} onChange={handleChange} placeholder="Perusahaan/Lembaga Wali" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Pendidikan Terakhir Wali</label>
          <input type="text" name="pendidikan_terakhir_wali" value={formData.pendidikan_terakhir_wali} onChange={handleChange} placeholder="Pendidikan Terakhir Wali" className={baseInputStyle} />
        </div>

        <CustomSelect 
          label="Hubungan Wali"
          gridClass="col-span-12 md:col-span-4"
          value={formData.hubungan_wali}
          options={opsiHubunganWali}
          placeholder="Hubungan Wali"
          onChange={(val: string) => setFormData({...formData, hubungan_wali: val})}
        />

        <div className="col-span-12 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">NIK Wali</label>
          <input type="text" name="nik_wali" value={formData.nik_wali} onChange={handleChange} maxLength={16} placeholder="NIK Wali" className={baseInputStyle} />
        </div>
        <div className="col-span-12 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">NPWP Wali</label>
          <input type="text" name="npwp_wali" value={formData.npwp_wali} onChange={handleChange} placeholder="NPWP Wali" className={baseInputStyle} />
        </div>

        {/* ALAMAT & KONTAK */}
        <SectionTitle title="Alamat & Kontak Orang Tua/Wali" />
        <div className="col-span-12 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Alamat Lengkap</label>
          <input type="text" name="alamat" value={formData.alamat} onChange={handleChange} placeholder="Nama jalan, RT/RW, No. Rumah" className={baseInputStyle} />
        </div>

        <CustomSelect 
          label="Negara"
          value={formData.negara}
          options={daftarNegara}
          placeholder="Negara"
          onChange={(val: string) => setFormData({...formData, negara: val, propinsi: "", kabupaten_kota: ""})}
        />

        <CustomSelect 
          label="Provinsi"
          value={formData.propinsi}
          options={Object.keys(wilayahIndonesia).sort()}
          placeholder="Provinsi"
          disabled={formData.negara !== "Indonesia"}
          onChange={(val: string) => setFormData({...formData, propinsi: val, kabupaten_kota: ""})}
        />

        <CustomSelect 
          label="Kabupaten/Kota"
          value={formData.kabupaten_kota}
          options={kabupatenOptions.sort()}
          placeholder="Kabupaten/Kota"
          disabled={!formData.propinsi || formData.negara !== "Indonesia"}
          onChange={(val: string) => setFormData({...formData, kabupaten_kota: val})}
        />
        
        <div className="col-span-13 md:col-span-6 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Kode Pos</label>
          <input type="text" name="kode_pos" value={formData.kode_pos} onChange={handleChange} maxLength={5} placeholder="Kode Pos" className={baseInputStyle} />
        </div>
        <div className="col-span-13 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Jumlah Tanggungan</label>
          <input type="number" name="jumlah_tanggungan" value={formData.jumlah_tanggungan} onChange={handleChange} placeholder="Jumlah Tanggungan" className={baseInputStyle} />
        </div>
        <div className="col-span-13 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Nomor Telepon Rumah</label>
          <input type="tel" name="no_telepon" value={formData.no_telepon} onChange={handleChange} placeholder="Nomor Telepon" className={baseInputStyle} />
        </div>
        <div className="col-span-13 md:col-span-4 space-y-2">
          <label className="text-neutral-800 font-bold text-md ml-1">Nomor HP</label>
          <input type="tel" name="no_hp" value={formData.no_hp} onChange={handleChange} placeholder="Nomor HP" className={baseInputStyle} />
        </div>

        <CustomSelect 
          label="Penanggung Jawab Biaya Pendidikan"
          gridClass="col-span-12"
          value={formData.penanggung_jawab}
          options={opsiPenanggungJawab}
          placeholder="Pilih Penanggung Jawab"
          onChange={(val: string) => setFormData({...formData, penanggung_jawab: val})}
        />

        <div className="col-span-12 flex justify-end mt-10 mb-3">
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