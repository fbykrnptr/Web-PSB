"use client";
import React from "react";
import { FileText, Printer, Download } from "lucide-react";

export default function LaporanAdmin() {
  const handleDownloadPDF = () => {
    window.open("/api/admin/laporan", "_blank");
  };

  return (
    <div className="p-8 bg-[#F1F3F6] min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Laporan Admin</h1>
        
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
              <FileText size={32} />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Rekapitulasi Data Pendaftar</h2>
     
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={handleDownloadPDF}
              className="flex items-center justify-center gap-3 bg-[#2A67B1] hover:bg-blue-700 text-white p-4 rounded-2xl transition-all font-medium"
            >
              <Printer size={20} />
              Cetak Laporan PDF
            </button>
            
            <button 
              className="flex items-center justify-center gap-3 border border-gray-200 hover:bg-gray-50 text-gray-700 p-4 rounded-2xl transition-all font-medium"
            >
              <Download size={20} />
              Simpan Sebagai Arsip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}