"use client";

import React from "react";
import { FileText, Download } from "lucide-react";

export default function PanduanPage() {
  const pdfPath = "/panduan.pdf"; // Sesuaikan nama file di folder public

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
            <FileText size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Panduan Penggunaan</h1>
            <p className="text-sm text-gray-500">Pelajari cara penggunaan sistem pendaftaran</p>
          </div>
        </div>
        
        {/* Tombol Download Cadangan */}
        <a 
          href={pdfPath} 
          download 
          className="flex items-center gap-2 bg-[#1e3a8a] hover:bg-blue-900 text-white px-4 py-2 rounded-2xl text-sm font-bold transition-all shadow-md"
        >
          <Download size={18} />
          Download PDF
        </a>
      </div>

      {/* Container PDF */}
      <div className="bg-white border border-gray-200 rounded-[32px] overflow-hidden shadow-sm h-[75vh]">
        <iframe
          src={`${pdfPath}#toolbar=0`} // #toolbar=0 untuk menyembunyikan menu bawaan browser kalau mau lebih rapi
          className="w-full h-full border-none"
          title="Panduan Penggunaan"
        />
      </div>
    </div>
  );
}