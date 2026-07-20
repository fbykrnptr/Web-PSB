"use client";

import React, { useState, useEffect } from "react";
import { PlusCircle, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";

import Sidebar from "@/app/components/santri/layout/sidebar";
import Header from "@/app/components/santri/layout/header";
import Footer from "@/app/components/santri/layout/footer";
import RegulerContent from "./components/reguler";
import PrestasiContent from "./components/prestasi";

export default function SeleksiPage() {
  const { data: session, status: sessionStatus } = useSession();
  const [activeTab, setActiveTab] = useState("reguler");
  const [jalurDipilih, setJalurDipilih] = useState<"none" | "reguler" | "prestasi">("none");
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const userId = session?.user?.id;

  useEffect(() => {
    const fetchStatus = async () => {
      if (sessionStatus === "loading") return;

      try {
 
        const res = await fetch("/api/santri/cek-status");
        const result = await res.json();
        
        if (res.ok && result) {
          setData(result);
          if (result.jenis_seleksi === "reguler") setJalurDipilih("reguler");
          else if (result.jenis_seleksi === "prestasi") setJalurDipilih("prestasi");
        }
      } catch (error) {
        console.error("Gagal mengambil data seleksi:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, [sessionStatus]);

  const handlePilihJalur = async (jalur: "reguler" | "prestasi") => {
    if (!userId) return alert("Sesi habis, silakan login ulang");

    try {
      const res = await fetch("/api/santri/seleksi/reguler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          user_id: userId, 
          jenis: jalur 
        }),
      });

      if (res.ok) {
        
        window.location.reload(); 
      } else {
        alert("Gagal menyimpan pilihan jalur.");
      }
    } catch (error) {
      alert("Terjadi kesalahan koneksi.");
    }
  };

  if (loading || sessionStatus === "loading") {
    return (
      <div className="flex h-screen items-center justify-center ">
        <div className="flex flex-col items-center gap-3">
            <Loader2 className="animate-spin text-[#2A67B1]" size={40} />
            <p className="text-sm font-bold text-gray-400 italic">Memuat Data Seleksi...</p>
        </div>
      </div>
    );
  }


  
  return (
    <div className="flex h-screen bg-gray-100/80 font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 ml-[260px] overflow-y-auto">
        <main className="p-7 flex flex-col gap-4 min-h-screen">
          <Header title="Seleksi" />
          <div className="bg-white rounded-[32px] p-6  shadow-lg/6 min-h-[565px]">
            
            <div className="relative flex   bg-neutral-200  rounded-2xl w-full max-w-xl mx-auto mb-7 translate-y-2 ">
              <div className={`absolute  top-[-1px]  bottom-[-1px]  w-[calc(51%-6px)] bg-[#1E3A5F]  rounded-xl shadow-md transition-all duration-500 ${activeTab === "prestasi" ? "translate-x-full" : "translate-x-0"}`} />
              <button onClick={() => setActiveTab("reguler")} className={`relative z-10 flex-1 py-3 text-[14px]  transition-all ${activeTab === "reguler" ? "text-white font-bold" : "text-neutral-800"}`}>Reguler</button>
              <button onClick={() => setActiveTab("prestasi")} className={`relative z-10 flex-1 py-3 text-[14px]  transition-all ${activeTab === "prestasi" ? "text-white font-bold" : "text-neutral-800"}`}>Prestasi</button>
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
              {activeTab === "reguler" ? (
                <div className="space-y-6">
                  {jalurDipilih === "prestasi" ? (
                    <LockedState message="Anda sudah terdaftar di Seleksi Prestasi." />
                  ) : (
                    <>
                  
                      <RegulerContent 
                        isSelected={jalurDipilih === "reguler"} 
                        statusAdministrasi={data?.status_administrasi} 
                        dataSeleksi={data} 
                      />
                

                      {jalurDipilih === "none" && (
                        <div className="flex justify-center mt-8">
                          <button onClick={() => handlePilihJalur("reguler")} className="px-10 py-3 bg-[#1f4c85] hover:bg-[#1e3a5f] text-white font-bold rounded-2xl shadow-lg  transition-all">Daftar</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {jalurDipilih === "reguler" ? (
                    <LockedState message="Anda sudah terdaftar di Seleksi Reguler." />
                  ) : jalurDipilih === "none" ? (
                    <div className="flex flex-col items-center py-16 bg-gray-50 rounded-3x">
                      <PlusCircle size={48} className="text-gray-700 mb-4" />
                      <p className="mb-6 text-gray-800 font-semibold text-center">Silakan pilih jalur ini jika ingin mendaftar Seleksi Prestasi.</p>
                      <button onClick={() => handlePilihJalur("prestasi")} className="px-10 py-3 bg-[#244063] hover:bg-[#162c46] text-white font-bold rounded-2xl shadow-lg  transition-all">Daftar</button>
                    </div>
                  ) : (
                    <PrestasiContent userId={userId || ""} />
                  )}
                </div>
              )}
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}


function LockedState({ message }: { message: string }) {
  return (
    <div className="text-center py-20  ">
      <p className="text-neutral-800 font-bold  text-[13px]s">{message}</p>
    </div>
  );
}