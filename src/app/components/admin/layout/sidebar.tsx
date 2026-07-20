"use client";

import { signOut } from "next-auth/react";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard,      
  Users, 
  UserCheck,   
  Sheet, 
  Power,
  Info
} from "lucide-react";



export default function SidebarAdmin() {
  const pathname = usePathname();

  // Menu utama (Atas)
  const menuItems = [
    { 
      name: "Dasbor", 
      path: "/admin/dashboard", 
      icon: (active: boolean) => <LayoutDashboard size={20} strokeWidth={2} fill={active ? "white" : "none"} /> 
    },
    { 
      name: "Pendaftar", 
      path: "/admin/data-pendaftar", 
      icon: (active: boolean) => <Users size={20} strokeWidth={2} fill={active ? "white" : "none"} /> 
    },
    { 
      name: "Penetapan", 
      path: "/admin/kelola-seleksi", 
      icon: (active: boolean) => <UserCheck size={20} strokeWidth={2} /> 
    },
    {
      name: "Informasi", 
      path: "/admin/kelola-informasi", 
      icon: (active: boolean) => <Info size={20} strokeWidth={2} /> 
    },
  ];

  // Menu Laporan (Bawah)
  const reportItem = { 
    name: "Rekap", 
    path: "/api/admin/laporan", 
    icon: (active: boolean) => <Sheet size={20} strokeWidth={2} />
  };

  return (
    <aside className="w-[260px] bg-white border-r rounded-r-[40px] border-gray-100 flex flex-col fixed h-full z-50 shadow-sm">
      
      <div className="p-3 flex items-center border-b border-gray-50">
        <Image src="/image/logo.png" alt="Logo" width={60} height={60} className="object-contain" />
        <div className="flex flex-col translate-y-1">
          <span className="text-2xl font-bold text-neutral-800  leading-none">ADMIN PSB</span>
          <span className="text-[12px] text-neutral-600  font-medium ">Rumah Tahfidz Ar-Rahman</span>
        </div>
      </div>

      <div className="flex-1 px-4 flex flex-col justify-between py-6 overflow-y-auto translate-y-[-10px]">
        {/* Navigasi Atas */}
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
        
        {/* Navigasi Bawah (Laporan & Keluar) */}
        <nav className="space-y-2 border-t border-gray-50 pt-4 translate-y-[-316px]">
          {/* Laporan - Sekarang berjarak dari atas dan dekat dengan Keluar */}
          <Link 
            href={reportItem.path} 
            className={`w-full flex items-center gap-4 px-5 py-3  rounded-xl transition-all group ${
              pathname === reportItem.path 
                ? "bg-[#1e3a5f] text-white shadow-lg font-semibold" 
                : "text-neutral-800 hover:bg-neutral-200 hover:text-[#255fa4]"
            }`}
          >
            <div className="transition-transform group-hover:scale-110">
              {reportItem.icon(pathname === reportItem.path)}
            </div>
            <span className="text-[15px]">{reportItem.name}</span>
          </Link>

          <button 
            onClick={() => signOut({ callbackUrl: "/auth/sign-in" })} 
            className="w-full flex items-center gap-4 px-5 py-3 rounded-xl text-neutral-800 hover:bg-neutral-200 hover:text-[#f51b0d] transition-all duration-300 group"
          >
            <div className="transition-transform duration-300 group-hover:scale-110">
              <Power size={18} strokeWidth={2} />
            </div>
            <span className="text-[15px]">Keluar</span>
          </button>
        </nav>
      </div>
    </aside>
  );
}