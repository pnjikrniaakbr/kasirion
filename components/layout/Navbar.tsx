"use client";

/**
 * components/layout/Navbar.tsx
 * Floating Dark Glass Executive Navbar untuk Kasirion-BSC (Usaha XYZ)
 * Desain Midnight Obsidian & Luminous Glass dengan animasi pill tab aktif layoutId.
 */

import React from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Store,
  Lock,
  Sliders,
  RotateCcw,
  Wifi,
  Database,
} from "lucide-react";

interface NavbarProps {
  activeTab: "dashboard" | "pos";
  onChangeTab: (tab: "dashboard" | "pos") => void;
  isFirestoreActive: boolean;
  onOpenBlindClosing: () => void;
  onOpenSimulator: () => void;
  onResetDemoData: () => void;
  isResetting?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onChangeTab,
  isFirestoreActive,
  onOpenBlindClosing,
  onOpenSimulator,
  onResetDemoData,
  isResetting = false,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-2xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand & Identitas Kasirion */}
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold text-white tracking-tight">
                  Kasirion
                </h1>
                {/* Indikator Status Koneksi Realtime */}
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                    isFirestoreActive
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                      : "bg-blue-500/15 text-blue-300 border-blue-500/30"
                  }`}
                  title={
                    isFirestoreActive
                      ? "Terhubung langsung ke Cloud Firestore SDK"
                      : "Mode Reaktif In-Memory Store"
                  }
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isFirestoreActive
                        ? "bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]"
                        : "bg-blue-400"
                    }`}
                  />
                  {isFirestoreActive ? (
                    <>
                      <Wifi className="h-3 w-3" />
                      <span>Firestore Live</span>
                    </>
                  ) : (
                    <>
                      <Database className="h-3 w-3" />
                      <span>Mode Lokal</span>
                    </>
                  )}
                </div>
              </div>
              <p className="text-[11px] font-medium text-slate-400">
                PSSI Balanced Scorecard &bull; Kuadran Factory POS
              </p>
            </div>
          </div>

          {/* Tab Switcher Floating Glass dengan Animasi Framer Motion layoutId */}
          <div className="flex items-center p-1 rounded-xl bg-slate-900/90 border border-white/10 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => onChangeTab("dashboard")}
              className={`relative flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "dashboard"
                  ? "text-white font-extrabold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {activeTab === "dashboard" && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 rounded-lg bg-blue-600/30 shadow-[0_0_12px_rgba(59,130,246,0.3)] border border-blue-400/40"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                />
              )}
              <LayoutDashboard className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Dasbor BSC</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeTab("pos")}
              className={`relative flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "pos"
                  ? "text-white font-extrabold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {activeTab === "pos" && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 rounded-lg bg-blue-600/30 shadow-[0_0_12px_rgba(59,130,246,0.3)] border border-blue-400/40"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                />
              )}
              <Store className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Layar Kasir (POS)</span>
            </button>
          </div>

          {/* Quick Actions Header */}
          <div className="flex items-center gap-2">
            {/* Tombol Tutup Shift Blind Closing */}
            <button
              type="button"
              onClick={onOpenBlindClosing}
              className="hidden sm:flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-[#1F2430] hover:bg-[#262D3D] border border-white/[0.15] hover:border-amber-400/50 text-slate-100 font-semibold text-xs tracking-wide transition-all duration-200 active:scale-[0.99] cursor-pointer"
              title="Eksekusi SOP Blind Closing Kasir (K01, K05, K10)"
            >
              <Lock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Tutup Shift Kasir (Blind Closing SOP)</span>
            </button>

            {/* Tombol Uji Skenario */}
            <button
              type="button"
              onClick={onOpenSimulator}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-purple-500/30 bg-purple-500/15 text-xs font-bold text-purple-300 hover:bg-purple-500/25 hover:border-purple-500/50 shadow-2xs transition-all cursor-pointer"
              title="Buka panel simulasi skenario downtime, stok, dan staf"
            >
              <Sliders className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Uji Skenario</span>
            </button>

            {/* Tombol Reset Data Demo */}
            <button
              type="button"
              onClick={onResetDemoData}
              disabled={isResetting}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-slate-900/80 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 hover:border-white/20 transition-all cursor-pointer disabled:opacity-50"
              title="Reset data ke benchmark awal (10 Hijau, 2 Kuning)"
            >
              <RotateCcw
                className={`h-3.5 w-3.5 text-slate-400 ${
                  isResetting ? "animate-spin" : ""
                }`}
              />
              <span className="hidden lg:inline">Reset Demo</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
