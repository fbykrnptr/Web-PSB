import React from "react";
import { User } from "lucide-react";

export default function SectionBiography({ data }: { data: any }) {
  const fv = (val: any) => (val === null || val === undefined || val === "" || String(val).toLowerCase() === "null" ? "—" : val);

  return (
    <section className=" bg-white p-6 rounded-[24px] border border-neutral-300">
      <h3 className="text-[16px]   font-bold text-neutral-800  mb-6 flex items-center gap-2">
       Biodata
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <InfoItem label="Nama Lengkap" val={data.nama_lengkap} />
        <InfoItem label="Jenis Kelamin" val={data.jenis_kelamin} />
        <InfoItem label="Tempat Lahir" val={data.tempat_lahir} />
        <InfoItem label="Tanggal Lahir" val={data.tanggal_lahir} />
        <InfoItem label="Email" val={data.email} />
        <InfoItem label="No. Telepon" val={data.no_telepon_santri || data.no_telepon} />
        <InfoItem label="User ID" val={data.user_id} />
        <InfoItem label="NIK" val={data.nik_santri || data.nik} />
        <div className="col-span-full  pt-4 mt-2">
          <InfoItem label="Alamat Domisili Santri" val={`${fv(data.alamat_santri)}, ${fv(data.kabupaten_kota_santri)}, ${fv(data.propinsi_santri)}, ${fv(data.kode_pos_santri)}, ${fv(data.negara_santri)} `} />
        </div>
      </div>
    </section>
  );
}

function InfoItem({ label, val }: { label: string, val: any }) {
  const fv = (v: any) => (v === null || v === undefined || v === "" || String(v).toLowerCase() === "null" ? "—" : v);
  return (
    <div>
      <p className="text-[13px] font-bold text-neutral-800  mb-1 leading-none">{label}</p>
      <p className="text-[12px] font-medium text-neutral-600  leading-tight">{fv(val)}</p>
    </div>
  );
}