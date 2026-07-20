"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/app/components/santri/layout/sidebar";
import Header from "@/app/components/santri/layout/header";
import Footer from "@/app/components/santri/layout/footer";
import CekStatusContent from "./components/page"; 


export default function CekStatusPage() {
  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/santri/cek-status", { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        setStatusData(data);
        setLoading(false);
      })
      
      .catch((err) => {
        console.error("Gagal memuat status:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex h-screen bg-neutral-100 font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-1 ml-[260px] overflow-y-auto ">
        <main className="p-7 space-y-[-2px]  flex flex-col gap-4 min-h-screen ">
          <Header title="Cek Status" />

          <div className=" mb-2 bg-white  rounded-[32px]  p-5 h-167 shadow-lg/3 ">
            {loading ? (
              <div className="flex justify-center items-center min-h-[200px] text-gray-400 italic ">
                Menyinkronkan data...
              </div>
            ) : (
      
              <CekStatusContent data={statusData} />
            )}
          </div>
          
          <Footer />
        </main>
      </div>
    </div>
  );
}