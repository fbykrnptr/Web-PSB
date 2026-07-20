"use client";

import React, { useState, useEffect, useRef } from "react";
import { UserCircle } from "lucide-react";
import { useSession } from "next-auth/react"; 

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const { data: session } = useSession();
  const [userData, setUserData] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/santri/profile"); 
        const data = res.ok ? await res.json() : null;
        if (data) {
          setUserData(data);
        }
      } catch (error) {
        console.error("Gagal mengambil profil:", error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="sticky top-7 z-30 -mx-4 px-4 translate-y-[-9.5px]">
      <div className="absolute   rounded-b-2xl inset-x-3 inset-y-0 bg-gray-100 z-[-1] before:content-[''] before:absolute before:bottom-full before:left-0 before:w-full before:h-4 before:bg-gray-100" />
      
      <div className="bg-white shadow-lg/3 backdrop-blur-3xl rounded-2xl p-2 flex justify-between items-center ">
        <h1 className="text-2xl font-bold text-neutral-800  ml-4">{title}</h1>

        <div className="relative mr-3" ref={dropdownRef}>
          
          {/* Avatar */}
          <div 
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer overflow-hidden  bg-white hover:scale-105 transition-all"
          >
            {userData?.pas_foto ? (
              <img 
                src={`/uploads/${userData.pas_foto}`} 
                alt="User" 
                className="w-full h-full aspect-square object-cover object-top" 
              />
            ) : (
              <UserCircle size={48} className="text-neutral-300 w-full h-full" strokeWidth={1} />
            )}
          </div>
          {isOpen && (
            <div className="absolute top-full mt-4 right-0 w-72 bg-white rounded-4xl shadow-lg border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
              <div className="p-8 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4 overflow-hidden border border-gray-100 bg-gray-50 shadow-sm">
                   {userData?.pas_foto ? (
                    <img 
                      src={`/uploads/${userData.pas_foto}`} 
                      alt="Profile" 
                      className="w-full h-full aspect-square object-cover object-top" 
                    />
                  ) : (
                    <UserCircle size={88} className="text-neutral-200 w-full h-full" strokeWidth={1} />
                  )}
                </div>

                {/* Nama Lengkap */}
                <h2 className="text-gray-800 font-bold text-[16px] leading-tight uppercase text-center w-full px-2">
                  {userData?.nama_lengkap || session?.user?.name || "SANTRI"}
                </h2>
                
                {/* Email */}
                <p className="mt-0.5 text-[10px] text-gray-700 font-medium truncate w-full text-center px-4">
                  {session?.user?.email || "email@santri.com"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}