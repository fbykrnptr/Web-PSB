"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Sidebar from "@/app/components/santri/layout/sidebar";
import Header from "@/app/components/santri/layout/header";
import Footer from "@/app/components/santri/layout/footer";

import BiographyForm from "./components/biography";
import ParentsForm from "./components/parents";
import DocumentForm from "./components/documents";
import PaymentForm from "./components/payment";

export default function PendaftaranPage() {
  // 1. Sesuaikan default state dengan nama yang ada di daftar tab agar sinkron (Pakai "Biodata")
  const [activeTab, setActiveTab] = useState("Biodata");
  const [isFinished, setIsFinished] = useState(false);
  const [santriId, setSantriId] = useState("1"); 
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Bersihkan memori tab lama agar selalu mulai dari depan
    localStorage.removeItem("registration_active_tab");
    setActiveTab("Biodata");
    setIsMounted(true);
  }, []);

  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    localStorage.setItem("registration_active_tab", tabName);
  };

  // Tampilan loading sangat singkat agar tidak terjadi Hydration Error (Merah)
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center">
        <div className="animate-pulse font-bold text-neutral-400 text-sm">Menyiapkan Formulir...</div>
      </div>
    );
  }

  // HANYA ADA SATU RETURN UTAMA
  return (
    <div className="flex h-screen bg-neutral-100 font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-1 ml-[262px] overflow-y-auto">
        <main className="p-7 space-y-[-1px] flex flex-col gap-4 min-h-screen">
          <Header title="Pendaftaran" />

          <div className="bg-white rounded-[32px] p-6.5 h-fit shadow-lg/3 overflow-hidden mb-2">
            {!isFinished && (
              <div className="flex gap-10">
                {["Biodata", "Orang Tua", "Dokumen", "Pembayaran"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => handleTabChange(tab)}
                    className={`pb-4 text-[14px] relative transition-colors duration-300 outline-none ${
                      activeTab === tab 
                      ? "text-neutral-800 font-bold" 
                      : "text-neutral-500 hover:text-neutral-800"
                    }`}
                  >
                    <span className="relative z-10">{tab}</span>
                    
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="underline"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1e3a5f] rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8 mb-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  {/* Pastikan nama tab di sini sama persis dengan yang di array map atas */}
                  {activeTab === "Biodata" && <BiographyForm onNext={() => handleTabChange("Orang Tua")} />}
                  {activeTab === "Orang Tua" && <ParentsForm onNext={() => handleTabChange("Dokumen")} />}
                  {activeTab === "Dokumen" && <DocumentForm onNext={() => handleTabChange("Pembayaran")} userId={santriId} />}
                  {activeTab === "Pembayaran" && <PaymentForm onFinish={() => window.location.href = "/santri/check-status"} userId={santriId} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}