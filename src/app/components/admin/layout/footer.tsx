import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <p className="text-[12px] text-neutral-800  font-medium text-center">
        &copy; {currentYear} Rumah Tahfizh Ar-rahman.Seluruh Hak Cipta Dilindungi.
      </p>
    </footer>
  );
}