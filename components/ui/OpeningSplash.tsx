"use client";

/**
 * components/ui/OpeningSplash.tsx
 * Animasi Opening / Entrance Layar Pertama Kasirion-BSC.
 * Tampil saat pertama kali dibuka atau browser di-refresh (menggunakan sessionStorage).
 * Memuat logo resmi /logo-kasirion.svg dengan animasi scale-in spring, kilau shimmer sweep,
 * tipografi Kasirion, subjudul, dan garis progres teal tipis.
 */

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KasirionLogoSvg } from "@/components/ui/VisualAssets";

interface OpeningSplashProps {
  onFinish?: () => void;
}

export const OpeningSplash: React.FC<OpeningSplashProps> = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState<boolean>(true);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  useEffect(() => {
    // Otomatis selesai setelah ~1.6 detik
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1600);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setIsVisible(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (onFinish) onFinish();
      }}
    >
      {isVisible && (
        <motion.div
          key="kasirion-opening-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -24,
            filter: "blur(10px)",
            transition: { duration: 0.4, ease: "easeInOut" },
          }}
          onClick={handleDismiss}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111318] select-none cursor-pointer overflow-hidden"
          role="dialog"
          aria-label="Memuat Kasirion"
        >
          {/* Pendar Cahaya Radial Muted Teal (#14B8A6) Halus di Tengah */}
          <div
            className="absolute w-[560px] h-[560px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(20, 184, 166, 0.16) 0%, rgba(20, 184, 166, 0) 70%)",
              filter: "blur(50px)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo Resmi dengan Animasi Spring Scale-In & Kilau Shimmer Sweep */}
            <motion.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="relative flex items-center justify-center p-3 mb-4 rounded-3xl bg-white/[0.02] border border-white/[0.06] shadow-2xl overflow-hidden"
            >
              <KasirionLogoSvg className="h-20 w-20 object-contain drop-shadow-2xl" />

              {/* Kilau Cahaya Menyapu (Shimmer Sweep) */}
              <motion.div
                initial={{ x: "-150%", opacity: 0 }}
                animate={{ x: "150%", opacity: [0, 0.8, 0] }}
                transition={{ duration: 1.0, delay: 0.35, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-teal-400/30 to-transparent skew-x-12 pointer-events-none"
              />
            </motion.div>

            {/* Tipografi Kasirion & Subjudul */}
            <motion.div
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
              className="text-center"
            >
              <h1 className="text-3xl font-black tracking-tight text-white">
                Kasirion
              </h1>
              <p className="text-xs font-semibold tracking-wide text-slate-400 mt-1">
                Smart POS &amp; Executive Analytics
              </p>
            </motion.div>

            {/* Garis Progres Tipis Teal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="w-48 h-1 bg-white/[0.08] rounded-full mt-6 overflow-hidden"
            >
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.25, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-teal-500 to-teal-300 rounded-full shadow-[0_0_8px_rgba(20,184,166,0.6)]"
              />
            </motion.div>

            {/* Petunjuk Klik / Lewati Ringkas */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.7 }}
              className="text-[10px] text-slate-400 mt-4 font-medium"
            >
              Klik di mana saja untuk melanjutkan
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
