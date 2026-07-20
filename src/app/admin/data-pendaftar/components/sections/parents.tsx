import React from "react";
import { Users, Home, ShieldCheck, UsersRound, Phone, Smartphone, UserCheck } from "lucide-react";

export default function SectionParents({ data }: { data: any }) {
  const fv = (val: any) => (val === null || val === undefined || val === "" || String(val).toLowerCase() === "null" ? "—" : val);

  return (
    <div className="space-y-6">
      {/* BARIS 1: DATA AYAH & IBU */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start ">
        {/* DATA AYAH */}
        <div className="bg-white  p-6 rounded-[24px] border border-neutral-300">
          <h3 className="text-[16px] font-bold text-neutral-800   mb-8">Ayah</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-6">
            <InfoItem label="Nama Lengkap" val={data.nama_lengkap_ayah} />
            <InfoItem label="Pekerjaan" val={data.pekerjaan_ayah} />
            <InfoItem label="Jabatan/Profesi" val={data.jabatan_profesi_ayah} />
            <InfoItem label="Perusahaan/Lembaga" val={data.perusahaan_lembaga_ayah} />
            <InfoItem label="Pendidikan Terakhir" val={data.pendidikan_terakhir_ayah} />
            <InfoItem label="Status Hidup" val={data.status_ayah} />
            <InfoItem label="NIK Ayah" val={data.nik_ayah} />
            <InfoItem label="NPWP Ayah" val={data.npwp_ayah} />
          </div>
        </div>

        {/* DATA IBU */}
        <div className="bg-white  p-6 rounded-[24px] border border-neutral-300">
          <h3 className="text-[16px] font-bold text-neutral-800   mb-4">Ibu</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-6">
            <InfoItem label="Nama Lengkap" val={data.nama_lengkap_ibu} />
            <InfoItem label="Pekerjaan" val={data.pekerjaan_ibu} />
            <InfoItem label="Jabatan/Profesi" val={data.jabatan_profesi_ibu} />
            <InfoItem label="Instansi/Lembaga" val={data.perusahaan_lembaga_ibu} />
            <InfoItem label="Pendidikan Terakhir" val={data.pendidikan_terakhir_ibu} />
            <InfoItem label="Status Hidup" val={data.status_ibu} />
            <InfoItem label="NIK Ibu" val={data.nik_ibu} />
            <InfoItem label="NPWP Ibu" val={data.npwp_ibu} />
          </div>
        </div>
      </div>

      {/* BARIS 2: ALAMAT & TANGGUNGAN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white  border-neutral-300 p-6 rounded-[24px] border border-neutral-300 flex gap-4 items-start">
         
          <div className="flex-1">
            <p className="text-[13px] font-bold text-neutral-800  mb-1">Alamat Orang Tua</p>
            <p className="text-[12px] font-medium text-neutral-600   leading-relaxed">
              {`${fv(data.alamat_ortu)}, ${fv(data.kabupaten_kota_ortu || data.kab_kota_ortu)}, ${fv(data.propinsi_ortu)}, ${fv(data.kode_pos_ortu)}, ${fv(data.negara_ortu)} `}
            </p>
          </div>
        </div>

        <div className="bg-white  border-neutral-300 p-6 rounded-[24px] border border-neutral-300 flex gap-4 items-center">
          
          <div>
            <p className="text-[13px] font-bold text-gray-800  mb-1">Jumlah Tanggungan</p>
            <p className="text-[12px] font-medium text-gray-600 leading-none">{fv(data.jumlah_tanggungan)} Anak</p>
          </div>
        </div>
      </div>

      {/* BARIS BARU: KONTAK & PENANGGUNG JAWAB */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white  border-neutral-300 p-5 rounded-[24px] border border-neutral-300 flex gap-4 items-center">
        
          <InfoItem label="Nomor Telepon" val={data.telp_rumah_ortu} />
        </div>

        <div className="bg-white  border-neutral-300 p-5 rounded-[24px] border border-neutral-300 flex gap-4 items-center">
        
          <InfoItem label="Nomor HP" val={data.hp_ortu} />
        </div>

        <div className="bg-white  border-neutral-300 p-5 rounded-[24px] border border-neutral-300 flex gap-4 items-center">
         
          <InfoItem label="Penanggung Jawab" val={data.penanggung_jawab} />
        </div>
      </div>

      {/* BARIS 3: DATA WALI */}
      <div className="bg-white  border-neutral-300 p-6 rounded-[24px] border border-neutral-300">
        <div className="flex items-center gap-2 mb-8">
         
          <h3 className="text-[16px] font-bold text-neutral-800 ">Wali</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
          <InfoItem label="Nama Wali" val={data.nama_lengkap_wali} />
          <InfoItem label="Hubungan Wali" val={data.hubungan_wali} />
          <InfoItem label="NIK Wali" val={data.nik_wali} />
          <InfoItem label="No. HP Wali/Ortu" val={data.no_hp_wali} />
          <InfoItem label="Pekerjaan Wali" val={data.pekerjaan_wali} />
          <InfoItem label="NPWP Wali" val={data.npwp_wali} />
          <InfoItem label="Pendidikan Wali" val={data.pendidikan_terakhir_wali} />
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, val }: { label: string, val: any }) {
  const fv = (v: any) => (v === null || v === undefined || v === "" || String(v).toLowerCase() === "null" ? "—" : v);
  return (
    <div className="flex flex-col">
      <span className="text-[13px] font-bold text-neutral-800  mb-1">{label}</span>
      <span className="text-[12px] font-medium text-neutral-600 leading-tight">{fv(val)}</span>
    </div>
  );
}