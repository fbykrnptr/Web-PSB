"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Eye, EyeOff } from "lucide-react";

export default function ResetPasswordPage() {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) return alert("Kata sandi tidak cocok!");
    // Logika UPDATE password di MySQL
    alert("Kata sandi berhasil diubah!");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-white p-6 pt-12 font-sans">
      <div className="w-full max-w-[400px]">
        {/* Tombol Kembali */}
        <Link href="/auth/sign-in" className="flex items-center text-gray-700 mb-10">
          <ChevronLeft size={20} />
          <span className="ml-1 font-medium">Kembali</span>
        </Link>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Lupa Kata Sandi</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Masukkan kata sandi baru Anda di bawah ini untuk menyelesaikan proses pengaturan ulang. 
          Pastikan kata sandi tersebut kuat dan aman.
        </p>

        <form onSubmit={handleReset} className="space-y-6">
          {/* Kata Sandi Baru */}
          <div className="space-y-2 relative">
            <label className="text-gray-800 font-semibold text-xl">Kata Sandi Baru</label>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Kata Sandi Baru"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-100 transition-all"
              required
            />
            {password.length > 0 && (
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-6 top-[54px] -translate-y-1/2 text-gray-400"
              >
                {showPass ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            )}
          </div>

          {/* Konfirmasi Kata Sandi */}
          <div className="space-y-2 relative">
            <label className="text-gray-800 font-semibold text-[15px]">Konfirmasi Kata Sandi</label>
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Konfirmasi Kata Sandi"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-gray-100 transition-all"
              required
            />
            {confirmPassword.length > 0 && (
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-6 top-[54px] -translate-y-1/2 text-gray-400"
              >
                {showConfirm ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#BCBCBC] hover:bg-[#A8A8A8] text-white font-semibold rounded-full shadow-md transition-all active:scale-[0.98]"
          >
            Selesai
          </button>
        </form>
      </div>
    </div>
  );
}