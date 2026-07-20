"use client";

import { signOut } from "next-auth/react";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Form,      
  UserCheck, 
  Activity,   
  Power
} from "lucide-react";

// Icon Internal
const IconPanduan = ({ isFilled }: { isFilled: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={isFilled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="7" y1="8" x2="17" y2="8" stroke={isFilled ? "white" : "currentColor"} />
    <line x1="7" y1="12" x2="17" y2="12" stroke={isFilled ? "white" : "currentColor"} />
    <line x1="7" y1="16" x2="13" y2="16" stroke={isFilled ? "white" : "currentColor"} />
  </svg>
);

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Pendaftaran", path: "/santri/pendaftaran", icon: (active: boolean) => <Form size={20} strokeWidth={2} /> },
    { name: "Seleksi", path: "/santri/seleksi", icon: (active: boolean) => <UserCheck size={20} strokeWidth={2} fill={active ? "currentColor" : "none"} /> },
    { name: "Cek Status", path: "/santri/check-status", icon: (active: boolean) => <Activity size={20} strokeWidth={2} fill={active ? "currentColor" : "none"} /> },
  ];

  // Logika tambahan untuk path Panduan
  const isPanduanActive = pathname === "/santri/panduan";

  return (
    <aside className="w-[260px] bg-white border-r rounded-r-[40px] border-gray-100 flex flex-col fixed h-full mt-2z-50 shadow-sm">
      <div className="p-3 flex items-center border-b border-gray-50 ">
        <Image src="/image/logo.png" alt="logo" width={60} height={60} className="object-contain" />
        <div className="flex flex-col translate-y-1">
          <span className="text-2xl font-bold text-neutral-800  leading-none">PSB</span>
          <span className="text-[12px] text-neutral-600  font-medium">Rumah Tahfidz Ar-Rahman</span>
        </div>
      </div>

      <div className="flex-1 px-4 space-y-8 overflow-y-auto mt-1.5">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.name} 
                href={item.path} 
                className={`w-full flex items-center gap-4 px-5 py-3 rounded-xl transition-all group ${
                  isActive 
                    ? "bg-[#1E3A5F]  text-white shadow-lg shadow-neutral-100 font-semibold" 
                    : "text-neutral-800 hover:bg-neutral-200 hover:text-[#1E3A5F]"
                }`}
              >
                <div className="transition-transform group-hover:scale-110">{item.icon(isActive)}</div>
                <span className="text-[15px]">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        
        <nav className="space-y-2">
          {/* Link Panduan - Menggunakan path folder yang baru kamu buat */}
          <Link 
  href="/panduan.pdf" // Ganti dengan nama file asli di folder public kamu
  target="_blank" // Supaya terbuka di tab baru menggunakan viewer bawaan
  rel="noopener noreferrer"
  className={`w-full flex items-center gap-4 px-5 py-3 rounded-xl mb-[-6px] transition-all duration-300 group ${
    pathname === "/panduan.pdf" // Opsional, biasanya tidak akan "active" karena beda tab
      ? "bg-[#1E3A5F] text-white shadow-lg" 
      : "text-neutral-800 hover:bg-neutral-200/60 hover:text-[#1E3A5F]"
  }`}
>
  <div className="transition-transform duration-300 group-hover:scale-110 ">
    <IconPanduan isFilled={false} />
  </div>
  <span className="text-[15px]">Panduan</span>
</Link>
          <button 
            onClick={() => signOut({ callbackUrl: "/auth/sign-in" })} 
            className="w-full flex items-center gap-4 px-5 py-3 rounded-xl text-neutral-800 hover:bg-neutral-200/60 hover:text-[#f51b0d] transition-all duration-300 mt-4 group"
          >
            <div className="transition-transform duration-300 group-hover:scale-110">
              <Power size={20} strokeWidth={2} />
            </div>

            <span className="text-[15px]  ">Keluar</span>
          </button>
        </nav>
      </div>
    </aside>
  );
}