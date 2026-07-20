"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, CheckCircle2, Loader2 } from "lucide-react";
import Footer from "@/app/components/santri/layout/footer";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = "Email wajib diisi";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Format email tidak valid (contoh: santri@gmail.com)";
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!password) {
      newErrors.password = "Kata sandi wajib diisi";
    } else if (password.length < 8) {
      newErrors.password = "Kata sandi minimal harus 8 karakter";
    } else if (!passwordRegex.test(password)) {
      newErrors.password = "Gunakan kombinasi huruf besar, huruf kecil, dan angka";
    }

    if (!firstName) newErrors.firstName = "Nama depan wajib diisi";
    if (!lastName) newErrors.lastName = "Nama belakang wajib diisi";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      if (response.ok) {
        setShowSuccessModal(true);
      } else {
        const data = await response.json();
        if (data.message?.toLowerCase().includes("email")) {
            setErrors({ email: "Email sudah digunakan, silakan pakai email lain." });
        } else {
            alert(data.message || "Gagal mendaftar");
        }
      }
    } catch (error) {
      alert("Terjadi kesalahan koneksi sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 font-sans text-left relative">
      <div className="w-full max-w-[500px] flex flex-col items-start bg-white">

        <h1 className="text-2xl font-bold text-gray-800 leading-tight mb-[1px]">
          Bergabung di Rumah Tahfidz Ar-Rahman
        </h1>

        <p className="text-md mb-6 leading-relaxed text-neutral-600">
          Daftarkan diri Anda untuk menjadi santri dan mulai perjalanan menghafal Al-Qur'an.
        </p>

        <form onSubmit={handleSignUp} className="w-full space-y-5" noValidate>
          {/* Email */}
          <div className="space-y-1">
            <label className="text-gray-800 font-semibold text-md">Email</label>
            <input
              type="email"
              placeholder="Email"
              className={`w-full px-6 py-4 border rounded-2xl focus:outline-none transition-all text-gray-800 ${
                errors.email ? "border-red-500 bg-red-50" : "border-neutral-300 hover:border-gray-500"
              }`}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.email}</p>}
          </div>

          {/* Kata Sandi */}
          <div className="space-y-1 relative">
            <label className="text-gray-800 font-semibold text-md">Kata Sandi</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Kata Sandi"
              className={`w-full px-6 py-4 border rounded-2xl focus:outline-none transition-all text-gray-800 ${
                errors.password ? "border-red-500 bg-red-50" : "border-neutral-300 hover:border-gray-500"
              }`}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: "" });
              }}
            />
            {password.length > 0 && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-[44px] -translate-y-1/2 text-gray-900"
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            )}
            {errors.password && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.password}</p>}
          </div>

          {/* Nama Depan & Belakang */}
          <div className="flex gap-4 w-full">
            <div className="flex-1 space-y-1">
              <label className="text-gray-800 font-semibold text-md">Nama Depan</label>
              <input
                type="text"
                placeholder="Nama Depan"
                className={`w-full px-6 py-4 border rounded-2xl focus:outline-none transition-all text-gray-800 ${
                  errors.firstName ? "border-red-500 bg-red-50" : "border-neutral-300 hover:border-gray-500"
                }`}
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  if (errors.firstName) setErrors({ ...errors, firstName: "" });
                }}
              />
              {errors.firstName && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.firstName}</p>}
            </div>
            <div className="flex-1 space-y-1">
              <label className="text-gray-800 font-semibold text-md">Nama Belakang</label>
              <input
                type="text"
                placeholder="Nama Belakang"
                className={`w-full px-6 py-4 border rounded-2xl focus:outline-none transition-all text-gray-800 ${
                  errors.lastName ? "border-red-500 bg-red-50" : "border-neutral-300 hover:border-gray-500"
                }`}
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  if (errors.lastName) setErrors({ ...errors, lastName: "" });
                }}
              />
              {errors.lastName && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.lastName}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#244063] hover:bg-[#162c46] text-white font-semibold rounded-full transition-all active:scale-[0.98] flex items-center justify-center"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : "Daftar"}
          </button>
        </form>

        <Link
          href="/auth/sign-in"
          className="w-full py-4 font-bold mt-4 bg-white border border-neutral-300 rounded-full hover:bg-[#e6eff3] text-center text-[#1e3a5f] text-md transition-all duration-200"
        >
          Saya sudah memiliki akun
        </Link>

        {/* Cara paksa: Menghilangkan background putih dari komponen Footer */}
<div className="mt-8 w-full select-none [&_*]:bg-transparent [&_div]:bg-transparent [&_footer]:bg-transparent">
  <Footer />
</div>
      </div>

      {/* Pop Up Sukses */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[3rem] p-8 max-w-[360px] w-full flex flex-col items-center text-center shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 size={48} className="text-[#257047]" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Pendaftaran Berhasil</h2>
            <p className="text-gray-600 mb-8">
              Akun Anda telah terdaftar. Silakan masuk untuk melanjutkan.
            </p>
            <Link
              href="/auth/sign-in"
              className="w-full py-4 bg-[#257047] hover:bg-[#1a4f32] text-white font-bold rounded-full text-center transition-all"
            >
              Halaman Masuk
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}