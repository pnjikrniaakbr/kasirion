"use client";

/**
 * app/page.tsx
 * Halaman Utama Kasirion-BSC (Usaha XYZ)
 * Tata Letak: Left Fixed Sidebar + Topbar Minimalis + Bento Executive Dashboard.
 * Palet Warna: Matte Obsidian (#111318) & Deep Slate-Charcoal (#181B23).
 *
 * Mengintegrasikan:
 * 1. Single subscription Firestore live data hub
 * 2. Pure KPI calculation engine (12 KPI & Strategy Map worst-child aggregation)
 * 3. 5 Menu Navigasi: Dasbor Eksekutif, Strategy Map BSC, 12 Indikator KPI, Layar Kasir, Riwayat Transaksi
 * 4. Baris 1: Asymmetric Bento Overview (Donut chart 4 perspektif, Rata-rata omzet harian, Akurasi kas, CSAT, Tren mingguan)
 * 5. Baris 2: Strategy Map React Flow (Simetris h-[820px] 4 swimlane horizontal bands)
 * 6. Baris 3: Split Bento Bawah (Tabel transaksi real-time + Kecepatan kasir vs antrean)
 * 7. Baris 4: Grid 12 Kartu KPI (K01–K12) dengan toggle rumus
 * 8. Modul Blind Closing & Scenario Simulator
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar, type NavTabId } from "@/components/layout/Sidebar";
import { BentoOverviewRow } from "@/components/dashboard/BentoOverviewRow";
import { StrategyMapCanvas } from "@/components/strategy-map/StrategyMapCanvas";
import { SplitBentoRow } from "@/components/dashboard/SplitBentoRow";
import { KpiScorecardGrid } from "@/components/dashboard/KpiScorecardGrid";
import { PosTerminal } from "@/components/pos/PosTerminal";
import { BlindClosingModal } from "@/components/closing/BlindClosingModal";
import { ScenarioSimulatorModal } from "@/components/simulator/ScenarioSimulatorModal";
import { KasirionLogoSvg } from "@/components/ui/VisualAssets";
import { OpeningSplash } from "@/components/ui/OpeningSplash";
import { LoginScreen } from "@/components/auth/LoginScreen";
import {
  subscribeAllAppData,
  isUsingFirestore,
} from "@/lib/firestore-service";
import {
  calculateAllKpis,
  calculateStrategicObjectives,
  calculatePerspectiveSummaries,
} from "@/lib/kpi-calculator";
import { seedDemoData, reseedDemoData } from "@/lib/demo-seeder";
import type { AppData, PerspectiveId } from "@/types/bsc";
import { formatRupiah } from "@/lib/utils";
import { toast } from "sonner";
import {
  ArrowRight,
  Layers,
  History,
  CheckCircle2,
  XCircle,
  CreditCard,
  Banknote,
  RotateCcw,
  Menu,
  LogOut,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<NavTabId>("dashboard");
  const [selectedPerspective, setSelectedPerspective] = useState<PerspectiveId | "all">("all");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  // State Auth & Opening Splash
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [showSplash, setShowSplash] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState<boolean>(false);

  // State Data Aplikasi Terpusat
  const [appData, setAppData] = useState<AppData>({
    products: [],
    transactions: [],
    shifts: [],
    incidents: [],
    staffMetrics: [],
  });

  // 1. Inisialisasi Subskripsi Real-Time Firestore (Single Subscription Hub) & Cek Sesi Auth
  useEffect(() => {
    setIsMounted(true);

    // Cek status sesi login pengelola di localStorage
    try {
      const auth = localStorage.getItem("kasirion_authenticated");
      if (auth === "true") {
        setIsAuthenticated(true);
      }
    } catch {
      // Fallback jika mode private/incognito memblokir localStorage
    }

    // Cek apakah opening splash sudah pernah tampil di sesi browser ini
    try {
      const hasSeenSplash = sessionStorage.getItem("kasirion_splash_viewed");
      if (!hasSeenSplash) {
        setShowSplash(true);
      }
    } catch {
      // Fallback jika mode private/incognito memblokir sessionStorage
    }

    const unsubscribe = subscribeAllAppData((data) => {
      // Jika data masih kosong pada pemuatan awal, otomatis isi data demo 7 hari
      if (
        data.products.length === 0 &&
        data.transactions.length === 0 &&
        data.shifts.length === 0
      ) {
        seedDemoData().then((seeded) => {
          setAppData(seeded);
        });
      } else {
        setAppData(data);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Scroll ke atas saat beralih tab
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab]);

  // 2. Mesin Kalkulasi Murni 12 KPI & Agregasi Status Sasaran Strategis (Memoized)
  const kpiResults = useMemo(() => {
    return calculateAllKpis(appData);
  }, [appData]);

  const objectives = useMemo(() => {
    return calculateStrategicObjectives(kpiResults);
  }, [kpiResults]);

  const summaries = useMemo(() => {
    return calculatePerspectiveSummaries(kpiResults);
  }, [kpiResults]);

  // Hitung jumlah KPI berstatus Waspada / Kritis
  const warningKpiCount = useMemo(() => {
    return Object.values(kpiResults).filter(
      (k) => k.status === "YELLOW" || k.status === "RED"
    ).length;
  }, [kpiResults]);

  // Handler Selesai Opening Splash
  const handleSplashFinish = () => {
    try {
      sessionStorage.setItem("kasirion_splash_viewed", "true");
    } catch {
      // Ignore
    }
    setShowSplash(false);
  };

  // Handler Reset Data Demonstrasi
  const handleResetDemoData = async () => {
    setIsResetting(true);
    try {
      const refreshed = await reseedDemoData();
      setAppData(refreshed);
      toast.success("Data Demonstrasi Berhasil Dipulihkan!", {
        description:
          "Seluruh 12 KPI berstatus Tercapai (100% Hijau, Optimal) siap dipresentasikan.",
      });
    } catch (err) {
      console.error("Gagal reset demo:", err);
      toast.error("Gagal memulihkan data demonstrasi.");
    } finally {
      setIsResetting(false);
    }
  };

  // Listener tombol Escape untuk menutup dialog konfirmasi logout
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showLogoutConfirm) {
        setShowLogoutConfirm(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showLogoutConfirm]);

  // Handler Keluar Sesi Pengelola
  const handleConfirmLogout = () => {
    setShowLogoutConfirm(false);
    try {
      localStorage.removeItem("kasirion_authenticated");
    } catch {
      // Ignore
    }
    setIsAuthenticated(false);
    toast.success("Berhasil keluar dari akun Pengelola.");
  };

  if (!isMounted) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#111318]">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-400 border-t-transparent" />
          <span className="text-xs font-bold tracking-wide">Memuat Kasirion-BSC...</span>
        </div>
      </div>
    );
  }

  // 0. Animasi Opening / Entrance Layar Pertama (Tampil paling awal sebelum Layar Login / Dasbor)
  if (showSplash) {
    return <OpeningSplash onFinish={handleSplashFinish} />;
  }

  // Jika belum terautentikasi, tampilkan Layar Masuk (LoginScreen)
  if (!isAuthenticated) {
    return (
      <LoginScreen
        onLoginSuccess={() => {
          setIsAuthenticated(true);
          toast.success("Selamat datang kembali di Kasirion.");
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-charcoal-canvas flex flex-col font-sans text-slate-100 selection:bg-teal-500/30 selection:text-white">
      {/* 1. Left Fixed Floating Capsule Sidebar & Mobile Responsive Drawer */}
      <Sidebar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onLogout={() => setShowLogoutConfirm(true)}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        warningKpiCount={warningKpiCount}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
      />

      {/* 2. Area Konten Utama (Tersinkronisasi lg:pl-[106px] saat sempit, lg:pl-[280px] saat luas) */}
      <div
        className={`${
          isSidebarCollapsed ? "lg:pl-[106px]" : "lg:pl-[280px]"
        } flex flex-col min-h-screen transition-all duration-300 ease-in-out`}
      >
        {/* Tombol Hamburger Menu Mobile (lg:hidden) */}
        <div className="lg:hidden px-4 pt-4 pb-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2.5 rounded-2xl bg-gradient-to-r from-[#0D9488] to-[#0F766E] border border-white/20 text-white shadow-lg hover:brightness-110 transition-all cursor-pointer flex items-center gap-2"
            aria-label="Buka Menu Navigasi"
          >
            <Menu className="h-5 w-5" />
            <span className="text-xs font-bold">Menu</span>
          </button>
          <div className="flex items-center gap-2">
            <KasirionLogoSvg className="h-7 w-7 object-contain" />
            <span className="text-base font-black text-white tracking-tight">Kasirion</span>
          </div>
        </div>

        {/* Konten Halaman Berdasarkan Tab Aktif (Membentang Penuh Mengikuti Layar) */}
        <main className="flex-1 w-full max-w-none px-6 lg:px-8 py-6 space-y-6">
          {/* ===================================================================
              VIEW 1: DASBOR EKSEKUTIF (BENTO RHYTHM & STAGGERED ENTRANCE)
          =================================================================== */}
          {activeTab === "dashboard" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Header Editorial Bersih Dasbor Eksekutif */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]"
              >
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Dasbor Eksekutif
                  </h2>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">
                    Executive Balanced Scorecard &amp; Smart POS
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab("pos")}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs transition-all cursor-pointer shadow-sm"
                  >
                    <span>Buka Layar Kasir</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>

              {/* BARIS 1: Asymmetric Bento Overview (Grid 12 Kolom) */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="space-y-3"
              >
                <BentoOverviewRow
                  appData={appData}
                  summaries={summaries}
                  kpiResults={kpiResults}
                />
              </motion.section>

              {/* BARIS 2: Peta Strategi Sebab-Akibat (StrategyMapCanvas Lega) */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.04] text-teal-400 border border-white/[0.08]">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                        Strategy Map Sebab-Akibat (React Flow)
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        Diagram kausalitas: Pembelajaran &rarr; Proses Internal &rarr; Pelanggan &rarr; Finansial
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Tercapai
                    </span>
                    <span className="flex items-center gap-1.5 text-amber-400">
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      Waspada
                    </span>
                    <span className="flex items-center gap-1.5 text-rose-400">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      Kritis
                    </span>
                  </div>
                </div>

                <StrategyMapCanvas
                  kpiResults={kpiResults}
                  objectives={objectives}
                />
              </motion.section>

              {/* BARIS 3: Split Bento Bawah (Grid 12 Kolom) */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="space-y-3"
              >
                <SplitBentoRow
                  appData={appData}
                  kpiResults={kpiResults}
                />
              </motion.section>

              {/* BARIS 4: Grid 12 Kartu KPI (K01–K12) dengan Toggle Rumus */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.32 }}
                className="space-y-3"
              >
                <KpiScorecardGrid
                  kpiResults={kpiResults}
                  selectedPerspective={selectedPerspective}
                  onSelectPerspective={setSelectedPerspective}
                />
              </motion.section>
            </motion.div>
          )}

          {/* ===================================================================
              VIEW 2: STRATEGY MAP BSC (TAMPILAN PENUH)
          =================================================================== */}
          {activeTab === "strategy-map" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-xl font-black text-white">Strategy Map Balanced Scorecard</h2>
                  <p className="text-xs text-slate-400">
                    Alur kausalitas 4 perspektif &bull; Sentuh atau hover pada node untuk menyorot jalur relasi
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Tercapai
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-400">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    Waspada
                  </span>
                  <span className="flex items-center gap-1.5 text-rose-400">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    Kritis
                  </span>
                </div>
              </div>

              <StrategyMapCanvas
                kpiResults={kpiResults}
                objectives={objectives}
              />
            </div>
          )}

          {/* ===================================================================
              VIEW 3: 12 INDIKATOR KPI (RINCIAN MATEMATIS K01–K12)
          =================================================================== */}
          {activeTab === "kpis" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <KpiScorecardGrid
                kpiResults={kpiResults}
                selectedPerspective={selectedPerspective}
                onSelectPerspective={setSelectedPerspective}
              />
            </div>
          )}

          {/* ===================================================================
              VIEW 4: LAYAR KASIR POS (MODE OPERASIONAL KASIR)
          =================================================================== */}
          {activeTab === "pos" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Strip Dampak Operasional POS terhadap KPI */}
              <div className="rounded-2xl border border-white/[0.06] bg-[#181B23] p-3.5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-teal-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Dampak Operasional Langsung POS:
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {/* K01 */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#111318] border border-white/[0.06]">
                    <span className="text-slate-400 font-bold">K01 (Selisih):</span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      {kpiResults.K01?.formattedValue}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        kpiResults.K01?.status === "GREEN"
                          ? "bg-emerald-400"
                          : kpiResults.K01?.status === "YELLOW"
                          ? "bg-amber-400"
                          : "bg-rose-500"
                      }`}
                    />
                  </div>

                  {/* K03 */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#111318] border border-white/[0.06]">
                    <span className="text-slate-400 font-bold">K03 (Durasi):</span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      {kpiResults.K03?.formattedValue}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        kpiResults.K03?.status === "GREEN"
                          ? "bg-emerald-400"
                          : kpiResults.K03?.status === "YELLOW"
                          ? "bg-amber-400"
                          : "bg-rose-500"
                      }`}
                    />
                  </div>

                  {/* K04 */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#111318] border border-white/[0.06]">
                    <span className="text-slate-400 font-bold">K04 (QRIS):</span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      {kpiResults.K04?.formattedValue}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        kpiResults.K04?.status === "GREEN"
                          ? "bg-emerald-400"
                          : kpiResults.K04?.status === "YELLOW"
                          ? "bg-amber-400"
                          : "bg-rose-500"
                      }`}
                    />
                  </div>

                  {/* K09 */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#111318] border border-white/[0.06]">
                    <span className="text-slate-400 font-bold">K09 (CSAT):</span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      {kpiResults.K09?.formattedValue}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        kpiResults.K09?.status === "GREEN"
                          ? "bg-emerald-400"
                          : kpiResults.K09?.status === "YELLOW"
                          ? "bg-amber-400"
                          : "bg-rose-500"
                      }`}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab("strategy-map")}
                  className="text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Lihat di Strategy Map</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Pos Terminal Component */}
              <PosTerminal
                products={appData.products}
                onOpenBlindClosing={() => setActiveTab("closing")}
                onTransactionCompleted={() => {
                  // Selesai
                }}
              />
            </div>
          )}

          {/* ===================================================================
              VIEW 5: RIWAYAT TRANSAKSI (LOG REAL-TIME LENGKAP)
          =================================================================== */}
          {activeTab === "transactions" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-white">Log Transaksi Kasir Real-Time</h2>
                  <p className="text-xs text-slate-400">
                    Seluruh riwayat pembayaran kasir yang terekam pada Cloud Firestore
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-400 font-bold">
                  Total: {appData.transactions.length} Transaksi
                </span>
              </div>

              <div className="bento-card p-5">
                <div className="w-full">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/[0.06] text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="pb-3">Attempt ID</th>
                        <th className="pb-3">Waktu</th>
                        <th className="pb-3">Daftar Item</th>
                        <th className="pb-3">Metode Bayar</th>
                        <th className="pb-3 text-right">Durasi (s)</th>
                        <th className="pb-3 text-right">Antrean (s)</th>
                        <th className="pb-3 text-right">Total Nominal</th>
                        <th className="pb-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                      {appData.transactions.map((tx) => {
                        const d = new Date(tx.createdAt);
                        const dateStr = d.toLocaleString("id-ID", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        });

                        return (
                          <tr key={tx.id} className="hover:bg-white/[0.02]">
                            <td className="py-3 font-mono text-[11px] text-slate-400">
                              {tx.attemptId.substring(0, 14)}...
                            </td>
                            <td className="py-3 font-mono text-[11px] text-slate-300">
                              {dateStr}
                            </td>
                            <td className="py-3 font-medium text-slate-200">
                              {tx.items.map((i) => `${i.name} (x${i.qty})`).join(", ")}
                            </td>
                            <td className="py-3">
                              <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-bold text-slate-300">
                                {tx.paymentMethod === "QRIS" ? (
                                  <CreditCard className="h-3 w-3 text-teal-400" />
                                ) : (
                                  <Banknote className="h-3 w-3 text-emerald-400" />
                                )}
                                {tx.paymentMethod}
                              </span>
                            </td>
                            <td className="py-3 font-mono text-right text-slate-300 tabular-nums">
                              {tx.durationSeconds}s
                            </td>
                            <td className="py-3 font-mono text-right text-slate-300 tabular-nums">
                              {tx.queueWaitSeconds}s
                            </td>
                            <td className="py-3 font-mono font-bold text-right text-white tabular-nums">
                              {formatRupiah(tx.totalAmount)}
                            </td>
                            <td className="py-3 text-center">
                              {tx.paymentStatus === "SUCCESS" ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                                  <CheckCircle2 className="h-3 w-3" />
                                  Sukses
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-400 border border-rose-500/30">
                                  <XCircle className="h-3 w-3" />
                                  Gagal
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================
              VIEW 6: TUTUP KASIR (BLIND CLOSING KANVAS PENUH)
          =================================================================== */}
          {activeTab === "closing" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <BlindClosingModal
                transactions={appData.transactions}
                onShiftClosed={() => {
                  // Notifikasi & refresh otomatis via real-time subscription
                }}
              />
            </div>
          )}

          {/* ===================================================================
              VIEW 7: UJI SKENARIO BISNIS (KANVAS PENUH)
          =================================================================== */}
          {activeTab === "simulator" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <ScenarioSimulatorModal
                products={appData.products}
                staffMetrics={appData.staffMetrics}
                onDataMutated={() => {
                  // Notifikasi & refresh otomatis via real-time subscription
                }}
              />
            </div>
          )}
        </main>

        {/* Footer Minimalis */}
        <footer className="w-full border-t border-white/[0.06] bg-[#181B23] py-4 mt-12">
          <div className="w-full max-w-none px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <KasirionLogoSvg className="h-4 w-4" />
              <span className="text-xs text-slate-500">&copy; 2026 Kasirion. All rights reserved.</span>
            </div>
            <div className="text-xs text-slate-500">
              Smart POS &amp; Executive Analytics &bull; v2.0
            </div>
          </div>
        </footer>
      </div>

      {/* Dialog Konfirmasi Keluar (Logout Confirmation Modal) */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
            onClick={() => setShowLogoutConfirm(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-dialog-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-full max-w-sm rounded-2xl bg-[#181B23] border border-white/[0.10] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)] flex flex-col items-center text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Ikon LogOut dalam Lingkaran Aksen Merah Lembut */}
              <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center shadow-inner">
                <LogOut className="h-6 w-6" />
              </div>

              {/* Judul & Keterangan Singkat */}
              <div className="space-y-1.5">
                <h3
                  id="logout-dialog-title"
                  className="text-base font-extrabold text-white tracking-tight"
                >
                  Keluar dari Kasirion?
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  Sesi Pengelola akan diakhiri dan Anda perlu masuk kembali untuk mengakses dasbor.
                </p>
              </div>

              {/* 2 Tombol Sejajar: Batal & Ya, Keluar */}
              <div className="grid grid-cols-2 gap-3 w-full pt-1">
                <button
                  type="button"
                  onClick={() => setShowLogoutConfirm(false)}
                  className="w-full py-2.5 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.10] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-semibold transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmLogout}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
                >
                  Ya, Keluar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
