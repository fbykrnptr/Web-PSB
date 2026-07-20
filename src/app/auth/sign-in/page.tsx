"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Loader2, Info } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Footer from "@/app/components/santri/layout/footer";

export default function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(""); 
  const [errors, setErrors] = useState<Record<string, string>>({}); // State untuk validasi kolom merah

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // --- VALIDASI INLINE SEBELUM KIRIM ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = "Email wajib diisi";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Format email tidak valid";
    }
    
    if (!password) {
      newErrors.password = "Kata sandi wajib diisi";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrorMsg(""); 
    setErrors({});

    const res = await signIn("credentials", {
      email: email,
      password: password,
      redirect: false, 
    });

    if (res?.error) {
      setErrorMsg("Email atau Kata Sandi yang Anda masukkan salah.");
      setLoading(false);
    } else {
      const response = await fetch('/api/auth/session');
      const session = await response.json();

      if (session?.user?.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/santri/pendaftaran");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 font-sans text-left">
      <div className="w-full max-w-[500px] flex flex-col items-center">
        <div className="w-full flex items-center gap-0 mb-[-20px] justify-center sm:ml-[-8px]">
          <div className="p-2 flex-shrink-0 translate-y-[-50px] translate-x-[133px]">
            <Image
              src="/image/logo.png"
              alt="Logo"
              width={83}
              height={83}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col ml-[10px] translate-x-[-50px] space-y-[-6px] ">
            <p className=" text-[14px] font-black text-[#1E3A5F] ">
              PSB RUMAH TAHFIDZ AR-RAHMAN
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-3" noValidate>
          
          {/* ALERT ERROR GAYA INSTAGRAM */}
          {errorMsg && (
            <div className="flex items-center gap-3 p-4 mb-4 border border-neutral-300 rounded-2xl animate-in fade-in zoom-in duration-200">
              <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full">
                <Info size={18} className="text-[#dc1a0c]" />
              </div>
              <p className="text-neutral-800 text-sm font-medium">
                {errorMsg}
              </p>
            </div>
          )}

          {/* Kolom Email */}
          <div className="space-y-1">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
              className={`w-full px-6 py-4 border text-md font-medium transition-all rounded-2xl focus:outline-none ${
                errors.email ? "border-red-500 bg-red-50" : "border-neutral-300 hover:border-gray-500 text-gray-800"
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.email}</p>}
          </div>

          {/* Kolom Kata Sandi */}
          <div className="space-y-1 relative group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Kata Sandi"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: "" });
              }}
              className={`w-full px-6 py-4 border text-md font-medium transition-all rounded-2xl focus:outline-none ${
                errors.password ? "border-red-500 bg-red-50" : "border-neutral-300 hover:border-gray-500 text-gray-700"
              }`}
            />
            {password.length > 0 && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-[28px] -translate-y-1/2 text-gray-800 hover:text-gray-800 transition-all duration-200"
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            )}
            {errors.password && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#244063] hover:bg-[#162c46] text-white text-md font-bold rounded-full transition-all active:scale-[0.98] mt-1 flex items-center justify-center"
          > 
            {loading ? <Loader2 size={25} className="animate-spin" /> : "Masuk"}
          </button>

        </form>

        <Link
          href="/auth/forgot-password"
          className="w-full py-4 mt-3 text-md bg-white hover:bg-neutral-200 text-neutral-800 font-medium rounded-full text-center transition-all"
        >
          Lupa kata sandi?
        </Link>

        <div className="w-full flex items-center my-6">
          <div className="flex-1 "></div>
        </div>

        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/santri/pendaftaran" })}
          className="w-full py-4 bg-white border border-neutral-300 rounded-full flex items-center justify-center gap-3 hover:bg-neutral-200 transition-all mb-3 group"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span className="text-neutral-800 font-medium">Masuk dengan Google</span>
        </button>

        <Link
          href="/auth/sign-up"
          className="w-full py-4 bg-white border border-neutral-300 rounded-full text-md font-bold text-center text-[#1E3A5F] hover:bg-neutral-200 transition-all"
        >
          Buat akun baru
        </Link>

        {/* Footer tanpa background putih kotak */}
        <div className="mt-8 bg-transparent w-full [&_*]:bg-transparent">
          <Footer />
        </div>
      </div>
    </div>
  );
}