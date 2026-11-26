"use client";

/**
 * components/auth/LoginScreen.tsx
 * Layar Masuk Eksekutif & Sistem POS Kasirion (Usaha XYZ).
 *
 * Palet Warna:
 * - Latar Belakang: Matte Obsidian (#111318)
 * - Kartu Kaca Gelap: Deep Slate-Charcoal (#181B23)
 * - Garis Tepi: border-white/[0.08]
 * - Aksen Utama: Muted Teal (#14B8A6) & Gradasi Biru-Teal
 *
 * Fitur:
 * 1. Form autentikasi kredensial pengelola.
 * 2. Tombol cepat "Isi Kredensial Demo".
 * 3. Modal/Popup verifikasi kaca gelap interaktif (Loading -> Ceklist Berhasil / Silang Gagal).
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  KeyRound,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

type AuthStatus = "idle" | "loading" | "success" | "error";

const DEFAULT_EMAIL = "pengelola@kasirion.id";
const DEFAULT_PASSWORD = "kasirion2026";

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDemoFilled, setIsDemoFilled] = useState<boolean>(false);
  const [authStatus, setAuthStatus] = useState<AuthStatus>("idle");

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Mengisi Kredensial Demo Secara Cepat
  const handleFillDemo = () => {
    if (authStatus !== "idle") return;
    setEmail(DEFAULT_EMAIL);
    setPassword(DEFAULT_PASSWORD);
    setErrorMessage(null);
    setIsDemoFilled(true);
    setTimeout(() => setIsDemoFilled(false), 2000);
  };

  // Validasi & Verifikasi Kredensial dengan Animasi Popup
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authStatus !== "idle") return;
    setErrorMessage(null);

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setErrorMessage("Silakan lengkapi email dan kata sandi.");
      return;
    }

    // Tahap 1: Loading (~800 ms)
    setAuthStatus("loading");

    timerRef.current = setTimeout(() => {
      const isCorrect =
        cleanEmail === DEFAULT_EMAIL && cleanPassword === DEFAULT_PASSWORD;

      if (isCorrect) {
        try {
          localStorage.setItem("kasirion_authenticated", "true");
        } catch {
          // Fallback jika localStorage diblokir di private window
        }

        // Tahap 2A: Sukses
        setAuthStatus("success");

        // Tahan ~750 ms agar animasi centang terlihat jelas sebelum ke dasbor
        timerRef.current = setTimeout(() => {
          onLoginSuccess();
        }, 750);
      } else {
        // Tahap 2B: Gagal
        setAuthStatus("error");

        // Tahan ~1.2 detik lalu kembalikan ke kondisi idle
        timerRef.current = setTimeout(() => {
          setAuthStatus("idle");
          setErrorMessage(
            "Email atau kata sandi tidak cocok. Gunakan kredensial demo pengelola yang tersedia."
          );
        }, 1200);
      }
    }, 800);
  };

  const handleDismissErrorPopup = () => {
    if (authStatus === "error") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setAuthStatus("idle");
      setErrorMessage(
        "Email atau kata sandi tidak cocok. Gunakan kredensial demo pengelola yang tersedia."
      );
    }
  };

  const isFormLocked = authStatus !== "idle";

  return (
    <div className="relative min-h-screen w-full bg-[#111318] flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none font-sans">
      {/* Pendar Pencahayaan Halus Latar Belakang */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-teal-500/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-sky-500/10 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Kartu Masuk Deep Slate-Charcoal (#181B23) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md rounded-3xl bg-[#181B23] border border-white/[0.08] shadow-[0_24px_64px_rgba(0,0,0,0.65)] p-6 sm:p-8"
      >
        {/* Header Identitas & Logo Kasirion */}
        <div className="flex flex-col items-center text-center space-y-3 mb-6">
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] shadow-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-kasirion.svg"
              alt="Logo Kasirion"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
          </div>

          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Kasirion
            </h1>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              Masuk ke Dasbor Eksekutif &amp; Sistem POS
            </p>
          </div>
        </div>

        {/* Notifikasi Pesan Kesalahan Form */}
        {errorMessage && authStatus === "idle" && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs flex items-start gap-2.5"
            role="alert"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
            <span className="leading-relaxed">{errorMessage}</span>
          </motion.div>
        )}

        {/* Formulir Autentikasi */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Input Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-slate-300"
            >
              Email Pengelola
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4 w-4" />
              </div>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pengelola@kasirion.id"
                autoComplete="username"
                required
                disabled={isFormLocked}
                className="w-full rounded-xl bg-[#111318] border border-white/[0.08] pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400/40 focus:border-teal-400 transition-all font-medium disabled:opacity-50"
              />
            </div>
          </div>

          {/* Input Kata Sandi */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-slate-300"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="h-4 w-4" />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                disabled={isFormLocked}
                className="w-full rounded-xl bg-[#111318] border border-white/[0.08] pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400/40 focus:border-teal-400 transition-all font-medium disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={isFormLocked}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Tombol Isi Kredensial Demo Cepat */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleFillDemo}
              disabled={isFormLocked}
              className="w-full py-2 px-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] text-xs font-semibold text-teal-400 hover:text-teal-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
              title="Isi otomatis email dan kata sandi demo"
            >
              {isDemoFilled ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Kredensial Demo Terisi</span>
                </>
              ) : (
                <>
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>Isi Kredensial Demo</span>
                </>
              )}
            </button>
          </div>

          {/* Tombol Masuk Utama */}
          <button
            type="submit"
            disabled={isFormLocked}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#0D9488] to-[#14B8A6] hover:brightness-110 active:brightness-95 text-white font-bold text-xs shadow-[0_4px_20px_rgba(13,148,136,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span>Masuk ke Kasirion</span>
            <LogIn className="h-4 w-4" />
          </button>
        </form>
      </motion.div>

      {/* POPUP VERIFIKASI LOGIN INTERAKTIF (Loading -> Ceklist Berhasil / Silang Gagal) */}
      <AnimatePresence>
        {authStatus !== "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={handleDismissErrorPopup}
          >
            <motion.div
              key={authStatus}
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                x: authStatus === "error" ? [0, -6, 6, -4, 4, 0] : 0,
              }}
              exit={{ opacity: 0, scale: 0.92, y: -8 }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
                x: authStatus === "error" ? { duration: 0.4 } : undefined,
              }}
              className="w-full max-w-sm rounded-3xl bg-[#181B23] border border-white/[0.10] shadow-[0_24px_64px_rgba(0,0,0,0.75)] p-7 flex flex-col items-center text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* STATUS 1: LOADING */}
              {authStatus === "loading" && (
                <>
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    {/* Cincin spinner bercahaya Muted Teal (#14B8A6) */}
                    <div className="absolute inset-0 rounded-full border-4 border-teal-500/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-[#14B8A6] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
                    <div className="w-8 h-8 rounded-full bg-teal-500/10 blur-sm pointer-events-none" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-black text-white tracking-tight">
                      Memverifikasi Kredensial...
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      Menyiapkan sesi Pengelola Kasirion
                    </p>
                  </div>
                </>
              )}

              {/* STATUS 2A: LOGIN BERHASIL */}
              {authStatus === "success" && (
                <>
                  <div className="w-16 h-16 rounded-full bg-teal-500/20 border border-teal-400/60 text-[#2DD4BF] flex items-center justify-center shadow-[0_0_24px_rgba(20,184,166,0.35)]">
                    {/* Animasi gambar garis SVG (pathLength: 0 -> 1) */}
                    <svg
                      className="w-8 h-8 text-[#2DD4BF]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <motion.path
                        d="M20 6L9 17L4 12"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                      />
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-black text-white tracking-tight">
                      Login Berhasil
                    </h3>
                    <p className="text-xs text-teal-300 font-medium">
                      Membuka Dasbor Eksekutif...
                    </p>
                  </div>
                </>
              )}

              {/* STATUS 2B: LOGIN GAGAL */}
              {authStatus === "error" && (
                <>
                  <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-500/60 text-rose-400 flex items-center justify-center shadow-[0_0_24px_rgba(244,63,94,0.35)]">
                    {/* Ikon Silang (✕) */}
                    <svg
                      className="w-8 h-8 text-rose-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <motion.path
                        d="M18 6L6 18M6 6l12 12"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-black text-white tracking-tight">
                      Login Gagal
                    </h3>
                    <p className="text-xs text-rose-300 font-medium">
                      Email atau kata sandi tidak sesuai
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
