import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white rounded-2xl p-6  shadow-lg/7">
      <p className="text-[12px] text-neutral-600 font-medium text-center">
        &copy; {currentYear} Rumah Tahfidz Ar-Rahman. Seluruh Hak Cipta Dilindungi.
      </p>
    </footer>
  );
}