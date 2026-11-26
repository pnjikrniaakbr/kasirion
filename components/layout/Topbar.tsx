"use client";

/**
 * components/layout/Topbar.tsx
 * Top Utility Bar minimalis (h-16) di atas area konten Kasirion-BSC.
 * Dilengkapi input pencarian berbentuk pill, chip status cepat KPI operasional (K01, K03, K04, K09),
 * lonceng notifikasi KPI Waspada/Kritis, dan chip profil Pengelola • Usaha XYZ.
 */

import React, { useState } from "react";
import { Search, Bell, Menu, User, AlertTriangle, AlertCircle, CheckCircle2, X } from "lucide-react";
import type { KpiId, KpiResult } from "@/types/bsc";

interface TopbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  kpiResults: Record<KpiId, KpiResult>;
  onOpenMobileMenu: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  searchQuery,
  onSearchChange,
  kpiResults,
  onOpenMobileMenu,
}) => {
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);

  // Filter KPI yang berstatus YELLOW (Waspada) atau RED (Kritis)
  const alertKpis = Object.values(kpiResults).filter(
    (kpi) => kpi.status === "YELLOW" || kpi.status === "RED"
  );

  // Metrik KPI Operasional Utama
  const k01 = kpiResults.K01;
  const k03 = kpiResults.K03;
  const k04 = kpiResults.K04;
  const k09 = kpiResults.K09;

  const getStatusDot = (status?: "GREEN" | "YELLOW" | "RED") => {
    if (status === "GREEN") return "bg-emerald-400";
    if (status === "YELLOW") return "bg-amber-400";
    return "bg-rose-400";
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-white/[0.06] bg-[#111318]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      {/* Sisi Kiri: Tombol Hamburger Mobile + Input Pencarian Pill */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          aria-label="Buka Menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search Pill Input */}
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari KPI (K01–K12) atau menu produk..."
            className="w-full rounded-full border border-white/[0.06] bg-[#181B23] py-1.5 pl-9 pr-8 text-xs text-slate-200 placeholder-slate-400 focus:border-teal-500/50 focus:outline-none focus:ring-2 focus:ring-teal-500/20 font-medium transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Sisi Kanan: Status KPI Cepat + Lonceng Notifikasi + Profil */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick KPI Status Chips (K01, K03, K04, K09) */}
        <div className="hidden xl:flex items-center gap-2">
          {/* K01 Selisih Kas */}
          {k01 && (
            <div className="flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-[#181B23] px-2.5 py-1 text-[11px] font-semibold text-slate-300">
              <span className={`h-1.5 w-1.5 rounded-full ${getStatusDot(k01.status)}`} />
              <span className="text-slate-400 font-bold">K01:</span>
              <span className="font-mono text-white tabular-nums">{k01.formattedValue}</span>
            </div>
          )}

          {/* K03 Durasi Transaksi */}
          {k03 && (
            <div className="flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-[#181B23] px-2.5 py-1 text-[11px] font-semibold text-slate-300">
              <span className={`h-1.5 w-1.5 rounded-full ${getStatusDot(k03.status)}`} />
              <span className="text-slate-400 font-bold">K03:</span>
              <span className="font-mono text-white tabular-nums">{k03.formattedValue}</span>
            </div>
          )}

          {/* K04 Sukses QRIS */}
          {k04 && (
            <div className="flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-[#181B23] px-2.5 py-1 text-[11px] font-semibold text-slate-300">
              <span className={`h-1.5 w-1.5 rounded-full ${getStatusDot(k04.status)}`} />
              <span className="text-slate-400 font-bold">K04:</span>
              <span className="font-mono text-white tabular-nums">{k04.formattedValue}</span>
            </div>
          )}

          {/* K09 CSAT */}
          {k09 && (
            <div className="flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-[#181B23] px-2.5 py-1 text-[11px] font-semibold text-slate-300">
              <span className={`h-1.5 w-1.5 rounded-full ${getStatusDot(k09.status)}`} />
              <span className="text-slate-400 font-bold">K09:</span>
              <span className="font-mono text-white tabular-nums">{k09.formattedValue}</span>
            </div>
          )}
        </div>

        {/* Lonceng Notifikasi Alert KPI */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotificationPopup(!showNotificationPopup)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.06] bg-[#181B23] text-slate-300 hover:border-white/[0.12] hover:text-white transition-all cursor-pointer"
            title="Peringatan Kinerja KPI"
          >
            <Bell className="h-4 w-4" />
            {alertKpis.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-black text-slate-950">
                {alertKpis.length}
              </span>
            )}
          </button>

          {/* Dropdown Notifikasi */}
          {showNotificationPopup && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/[0.08] bg-[#181B23] p-3 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                <span className="text-xs font-bold text-white">
                  Notifikasi KPI ({alertKpis.length} Peringatan)
                </span>
                <button
                  onClick={() => setShowNotificationPopup(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-2 space-y-1.5 max-h-60 overflow-y-auto">
                {alertKpis.length === 0 ? (
                  <div className="flex items-center gap-2 py-3 px-2 text-xs text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Semua 12 KPI berstatus Hijau (Tercapai).</span>
                  </div>
                ) : (
                  alertKpis.map((kpi) => (
                    <div
                      key={kpi.id}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.04] bg-[#111318] p-2.5 text-xs"
                    >
                      {kpi.status === "RED" ? (
                        <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                      )}
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-white">{kpi.code}</span>
                          <span
                            className={`rounded px-1 text-[10px] font-bold ${
                              kpi.status === "RED"
                                ? "bg-rose-500/20 text-rose-400"
                                : "bg-amber-500/20 text-amber-400"
                            }`}
                          >
                            {kpi.status === "RED" ? "Kritis" : "Waspada"}
                          </span>
                        </div>
                        <p className="text-[11px] font-medium text-slate-300 mt-0.5">
                          {kpi.name}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
                          Skor: <strong className="text-white">{kpi.formattedValue}</strong> (Target: {kpi.target})
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Chip Profil Pengelola */}
        <div className="flex items-center gap-2 rounded-full border border-white/[0.06] bg-[#181B23] py-1 pl-1.5 pr-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.04] text-teal-400 border border-white/[0.08] font-bold text-xs">
            <User className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-bold text-white whitespace-nowrap">
            Pengelola
          </span>
        </div>
      </div>
    </header>
  );
};
