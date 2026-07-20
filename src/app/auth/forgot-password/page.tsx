"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Eye, EyeOff, Loader2, CheckCircle2, Info } from "lucide-react";
import { useRouter } from "next/navigation";
import Footer from "@/app/components/santri/layout/footer";
import Swal from "sweetalert2";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1); 
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); 
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); 
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(""); // State untuk inline error
  const router = useRouter();

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        setUserId(data.id);
        setStep(2);
      } else {
        setErrorMsg(data.error || "Email tidak terdaftar di sistem");
      }
    } catch (err) {
      setErrorMsg("Terjadi kesalahan koneksi ke server");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (newPassword !== confirmPassword) {
      setErrorMsg("Konfirmasi kata sandi tidak cocok!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, newPassword }),
      });

      if (res.ok) {
        (Swal as any).fire({
          title: 'Berhasil!',
          text: 'Kata sandi Anda telah berhasil diperbarui.',
          icon: 'success',
          iconColor: '#257047',
          confirmButtonColor: '#244063',
          confirmButtonText: 'Masuk Sekarang',
          didOpen: () => {
            const popup = (Swal as any).getPopup();
            const title = (Swal as any).getTitle();
            const confirmBtn = (Swal as any).getConfirmButton();
            if (popup) popup.style.borderRadius = '1.5rem';
            if (title) { title.style.color = '#000000'; title.style.fontWeight = 'bold'; }
            if (confirmBtn) confirmBtn.style.borderRadius = '99px';
          }
        }).then(() => {
          router.push("/auth/sign-in");
        });
      } else {
        setErrorMsg("Gagal mengubah kata sandi. Silakan coba lagi.");
      }
    } catch (err) {
      setErrorMsg("Terjadi kesalahan sistem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-6 font-sans">
      <div className="w-full max-w-[500px]">
        <Link href="/auth/sign-in" className="flex items-center translate-x-[-5px] text-gray-900 mb-6 hover:text-gray-800">
          <ChevronLeft size={20} />
          <span className="ml-1 font-bold"></span>
        </Link>

        {/* ALERT ERROR INLINE (GAYA INSTAGRAM) */}
        {errorMsg && (
          <div className="flex items-center gap-3 p-4 mb-6 border border-neutral-300 rounded-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center  rounded-full">
              <Info size={18} className="text-[#dc1a0c]" />
            </div>
            <p className="text-neutral-800 text-sm ">
              {errorMsg}
            </p>
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleVerifyEmail} className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-neutral-800 mb-0">Verifikasi Akun</h1>
              <p className="text-md text-neutral-600 mb-3">Masukkan email yang terdaftar pada sistem.</p>
              <label className="text-md font-semibold text-neutral-800">Email</label>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-6 py-4 mt-0 border border-neutral-300 rounded-2xl placeholder:text-md focus:outline-none transition-all text-gray-800 hover:border-gray-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              disabled={loading}
              className="w-full py-4 bg-[#1f4c85] hover:bg-[#1e3a5f] text-white font-bold rounded-full flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : "Lanjutkan"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-neutral-800 mb-1">Kata Sandi Baru</h1>
              <p className="text-md text-neutral-800 mb-6">Silakan masukkan kata sandi baru untuk akun <span className="font-bold text-[#1f4c85]">{email}</span></p>
              
              <label className="text-md font-bold text-neutral-800">Kata Sandi Baru</label>
              <div className="relative mt-0 mb-4">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Kata Sandi Baru"
                  className="w-full px-6 py-4 border border-neutral-300 rounded-2xl placeholder:text-md placeholder:text-neutral-400 outline-none hover:border-neutral-500"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                {newPassword.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-800 transition-all duration-200"
                  >
                    {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                )}
              </div>

              <label className="text-md font-bold text-neutral-800">Konfirmasi Kata Sandi</label>
              <div className="relative mt-0">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Konfirmasi Kata Sandi"
                  className="w-full px-6 py-4 border border-neutral-300 rounded-2xl placeholder:text-md placeholder:text-neutral-400 outline-none hover:border-neutral-500"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                {confirmPassword.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-800 transition-all duration-200"
                  >
                    {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                )}
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full py-4 bg-[#244063] hover:bg-[#162c46] text-white font-bold rounded-full flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : "Simpan"}
            </button>
          </form>
        )}

        <div className="w-full bg-white mt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}